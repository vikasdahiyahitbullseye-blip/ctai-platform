// Computer modules on the platform: which modules a school has, which part each class studies, and marking.
// The super-admin grants modules and maps parts to classes; students see only their class's parts.
import type { ComputerTestAttempt, PrismaClient } from "@prisma/client";
import { prisma } from "./db";
import { studentSection } from "./student";
import { gradeList, publicOf, isCorrect, answerText } from "./codingPractice";
export { isCorrect, answerText };
import { TEST_MINUTES } from "./codingTest";
import { addXp } from "./progress";
import { XP } from "./gamification";
import { MODULES, UNITS, isModuleKey, isPartKey, unitByKey, unitKey, type CompUnit, type ModuleKey, type PartKey } from "../../prisma/content/computer";

export { TEST_MINUTES };
export type PlanRow = { classLevel: number; module: ModuleKey; part: PartKey };

/** Granted modules and the class plan (only rows for granted modules). */
export async function schoolPlan(schoolId: string, db: PrismaClient = prisma) {
  const [grants, rows] = await Promise.all([
    db.schoolComputerModule.findMany({ where: { schoolId } }),
    db.computerClassPlan.findMany({ where: { schoolId } }),
  ]);
  const granted = MODULES.map((m) => m.key).filter((k) => grants.some((g) => g.module === k));
  const plan: PlanRow[] = rows
    .filter((r) => isModuleKey(r.module) && isPartKey(r.part) && granted.includes(r.module))
    .map((r) => ({ classLevel: r.classLevel, module: r.module as ModuleKey, part: r.part as PartKey }));
  return { granted, plan };
}

/** The units a class studies, in module order. */
export async function unitsForClass(schoolId: string, classLevel: number): Promise<CompUnit[]> {
  const { plan } = await schoolPlan(schoolId);
  const keys = new Set(plan.filter((r) => r.classLevel === classLevel).map((r) => `${r.module}-${r.part}`));
  return UNITS.filter((u) => keys.has(unitKey(u)));
}

/** True when the school has any Computer module, so the menu can show the section. */
export async function schoolHasComputer(schoolId: string) {
  return (await prisma.schoolComputerModule.count({ where: { schoolId } })) > 0;
}

/** A student's class level and the units they may open. */
export async function studentUnits(user: { id: string; schoolId: string }) {
  const section = await studentSection(user.id);
  if (!section) return { classLevel: null, units: [] as CompUnit[] };
  return { classLevel: section.classLevel, units: await unitsForClass(user.schoolId, section.classLevel) };
}

/** The unit if the student's class studies it, else null. */
export async function studentUnit(user: { id: string; schoolId: string }, key: string) {
  const { units } = await studentUnits(user);
  return units.find((u) => unitKey(u) === key) ?? null;
}

/** Units of the school's plan, with the classes studying each (for teachers). */
export async function schoolUnits(schoolId: string) {
  const { plan } = await schoolPlan(schoolId);
  return UNITS.map((u) => ({ unit: u, classes: plan.filter((r) => r.module === u.module && r.part === u.part).map((r) => r.classLevel).sort((a, b) => a - b) }))
    .filter((x) => x.classes.length > 0);
}

/** A unit a teacher may open: one in the school's plan. */
export async function teacherUnit(schoolId: string, key: string) {
  return (await schoolUnits(schoolId)).find((x) => unitKey(x.unit) === key) ?? null;
}

export const lessonOf = (key: string, n: number) => {
  const unit = unitByKey(key);
  const lesson = unit?.lessons[n - 1];
  return unit && lesson ? { unit, lesson } : null;
};

export const publicPractice = (key: string, n: number) => publicOf(lessonOf(key, n)?.lesson.practice ?? [], `computer.${key}.${n}`);
export const gradePractice = (key: string, n: number, answers: (string | null)[]) => gradeList(lessonOf(key, n)?.lesson.practice ?? [], answers);

// ---------- Lesson quiz (practice test, one question at a time) ----------
export const lessonQuiz = (key: string, n: number) => lessonOf(key, n)?.lesson.quiz ?? [];
export const publicQuiz = (key: string, n: number) => publicOf(lessonQuiz(key, n), `computer-quiz.${key}.${n}`);

// ---------- Unit tests ----------
export const GRACE_MS = 60_000;
export const unitTest = (key: string) => unitByKey(key)?.test ?? [];
export const publicUnitTest = (key: string) => publicOf(unitTest(key), `computer-test.${key}`);
export const deadlineOf = (a: Pick<ComputerTestAttempt, "startedAt">) => new Date(a.startedAt.getTime() + TEST_MINUTES * 60_000);
export const isExpired = (a: Pick<ComputerTestAttempt, "startedAt">, now = new Date()) => now.getTime() > deadlineOf(a).getTime() + GRACE_MS;

/** Marks an attempt. The first attempt handed in earns XP; retakes do not. */
export async function finishUnitAttempt(db: PrismaClient, a: ComputerTestAttempt, answers: (string | null)[], late: boolean) {
  const { score, total } = gradeList(unitTest(a.unit), answers);
  const done = await db.computerTestAttempt.updateMany({ where: { id: a.id, submittedAt: null }, data: { answers: JSON.stringify(answers), submittedAt: new Date(), score, total, late } });
  if (done.count === 0) return;
  const earlier = await db.computerTestAttempt.count({ where: { userId: a.userId, unit: a.unit, submittedAt: { not: null }, id: { not: a.id } } });
  if (earlier === 0) await addXp(db, a.userId, score * XP.TEST_PER_MARK, `Computer unit test: ${a.unit}`);
}

export function summariseUnit(attempts: ComputerTestAttempt[]) {
  const done = attempts.filter((a) => a.submittedAt).sort((x, y) => x.submittedAt!.getTime() - y.submittedAt!.getTime());
  return {
    first: done[0] ?? null,
    best: done.reduce<ComputerTestAttempt | null>((b, a) => (!b || (a.score ?? 0) > (b.score ?? 0) ? a : b), null),
    count: done.length,
    open: attempts.find((a) => !a.submittedAt && !isExpired(a)) ?? null,
  };
}
