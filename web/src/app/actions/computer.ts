"use server";
// Computer modules: the super-admin's grants and class plan for a school, lesson practice, and unit tests.
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { audit, requireUser } from "@/lib/auth";
import { addXp } from "@/lib/progress";
import { XP } from "@/lib/gamification";
import { answerText, finishUnitAttempt, gradePractice, isCorrect, isExpired, lessonOf, lessonQuiz, studentUnit, teacherUnit, unitTest } from "@/lib/computer";
import { gradeList } from "@/lib/codingPractice";
import { doneIds, practicalOf } from "@/lib/practicals";
import { parseAnswers } from "@/lib/codingTest";
import { MODULE_KEYS, PLAN_CLASSES, STANDARD_PART, isPartKey, partLabel, type PartKey } from "../../../prisma/content/computer";

export type PlanResult = { ok?: boolean; error?: string; message?: string };

/**
 * Saves a school's Computer modules. Form fields: `m_<module>` = "on" for each granted module, and
 * `p_<class>_<module>` = a part key ("1A" … "3B") or "" for none. With `standard=1`, every granted module gets the
 * standard part for each class (Class 3 → 1-A … Class 8 → 3-B).
 */
export async function saveComputerPlan(schoolId: string, _: PlanResult, form: FormData): Promise<PlanResult> {
  const hq = await requireUser("SUPERADMIN");
  const school = await prisma.school.findUnique({ where: { id: schoolId } });
  if (!school || school.isHq) return { error: "School not found." };
  const granted = MODULE_KEYS.filter((m) => form.get(`m_${m}`) === "on");
  const standard = form.get("standard") === "1";
  const rows: { classLevel: number; module: string; part: PartKey }[] = [];
  for (const m of granted) for (const c of PLAN_CLASSES) {
    const v = String(form.get(`p_${c}_${m}`) ?? "");
    const part = standard ? STANDARD_PART[c] : isPartKey(v) ? v : null;
    if (part) rows.push({ classLevel: c, module: m, part });
  }
  await prisma.$transaction([
    prisma.schoolComputerModule.deleteMany({ where: { schoolId } }),
    prisma.computerClassPlan.deleteMany({ where: { schoolId } }),
    prisma.schoolComputerModule.createMany({ data: granted.map((module) => ({ schoolId, module })) }),
    prisma.computerClassPlan.createMany({ data: rows.map((r) => ({ schoolId, ...r })) }),
  ]);
  const summary = granted.length ? `${granted.join(", ")}; ${rows.map((r) => `C${r.classLevel} ${r.module} ${partLabel(r.part)}`).join(", ") || "no classes mapped"}` : "no modules";
  await audit(hq, "COMPUTER_PLAN_SAVED", `${school.name}: ${summary}`.slice(0, 900));
  revalidatePath(`/hq/schools/${schoolId}`);
  return { ok: true, message: standard ? "Saved with the standard plan." : "Saved." };
}

/** Checks a lesson's practice answers. Students' best scores are saved and new correct answers earn XP. */
export async function checkComputerPractice(unit: string, lesson: number, answers: (string | null)[]) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  const found = lessonOf(String(unit), Number(lesson));
  if (!found || !Array.isArray(answers)) throw new Error("Lesson not found");
  const { checked, score, total } = gradePractice(unit, lesson, answers.slice(0, 50).map((a) => (a == null ? null : String(a).slice(0, 40))));
  if (user.role !== "STUDENT") return { checked, score, total, best: score, xp: 0, saved: false };
  if (!(await studentUnit(user, unit))) throw new Error("This unit is not part of your class's plan.");
  const key = { userId_unit_lesson: { userId: user.id, unit, lesson } };
  const before = await prisma.computerPracticeResult.findUnique({ where: key });
  const best = Math.max(before?.best ?? 0, score);
  await prisma.computerPracticeResult.upsert({
    where: key,
    create: { userId: user.id, unit, lesson, total, best, last: score },
    update: { total, best, last: score, tries: { increment: 1 } },
  });
  const xp = (best - (before?.best ?? 0)) * XP.PRACTICE_CORRECT;
  await addXp(prisma, user.id, xp, `Computer practice: ${unit} lesson ${lesson}`);
  revalidatePath(`/student/computer/${unit}`);
  return { checked, score, total, best, xp, saved: true };
}

/** Who may use a lesson's quiz: a student whose class studies the unit, or a teacher/admin of a school that has it. */
async function quizUser(unit: string, lesson: number) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  if (!lessonQuiz(unit, lesson).length) throw new Error("Quiz not found");
  const ok = user.role === "STUDENT" ? !!(await studentUnit(user, unit)) : !!(await teacherUnit(user.schoolId, unit));
  if (!ok) throw new Error("This unit is not part of your school's plan.");
  return user;
}

/** Quiz: checks one answer and returns the right answer and the explanation. Nothing is saved. */
export async function checkQuizAnswer(unit: string, lesson: number, i: number, answer: string | null) {
  await quizUser(String(unit), Number(lesson));
  const q = lessonQuiz(unit, lesson)[Number(i)];
  if (!q) throw new Error("Question not found");
  const given = answer == null ? null : String(answer).slice(0, 40);
  return { correct: isCorrect(q, given), answerText: answerText(q), why: q.why };
}

/** Quiz: marks the whole quiz (again, on the server) and saves a student's best and last score. New best marks earn XP. */
export async function finishComputerQuiz(unit: string, lesson: number, answers: (string | null)[]) {
  const user = await quizUser(String(unit), Number(lesson));
  if (!Array.isArray(answers)) throw new Error("Bad answers");
  const { score, total } = gradeList(lessonQuiz(unit, lesson), answers.slice(0, 50).map((a) => (a == null ? null : String(a).slice(0, 40))));
  if (user.role !== "STUDENT") return { score, total, best: score, xp: 0, saved: false };
  const key = { userId_unit_lesson: { userId: user.id, unit, lesson } };
  const before = await prisma.computerQuizResult.findUnique({ where: key });
  const best = Math.max(before?.best ?? 0, score);
  await prisma.computerQuizResult.upsert({ where: key, create: { userId: user.id, unit, lesson, total, best, last: score }, update: { total, best, last: score, tries: { increment: 1 } } });
  const xp = (best - (before?.best ?? 0)) * XP.PRACTICE_CORRECT;
  await addXp(prisma, user.id, xp, `Computer practice test: ${unit} lesson ${lesson}`);
  revalidatePath(`/student/computer/${unit}`);
  return { score, total, best, xp, saved: true };
}

const testPage = (a: { unit: string; id: string }) => `/student/computer/${a.unit}/test/${a.id}`;

/** Opens the student's unfinished attempt at a unit test, or starts a new one. */
export async function startComputerTest(unit: string) {
  const user = await requireUser("STUDENT");
  if (!(await studentUnit(user, unit)) || !unitTest(unit).length) redirect("/student/computer");
  const open = await prisma.computerTestAttempt.findMany({ where: { userId: user.id, unit, submittedAt: null } });
  for (const a of open) if (isExpired(a)) await finishUnitAttempt(prisma, a, parseAnswers(a.answers, a.total), true);
  const live = open.find((a) => !isExpired(a)) ?? await prisma.computerTestAttempt.create({ data: { userId: user.id, unit, total: unitTest(unit).length } });
  redirect(testPage(live));
}

async function ownAttempt(id: string) {
  const user = await requireUser("STUDENT");
  const a = await prisma.computerTestAttempt.findUnique({ where: { id } });
  if (!a || a.userId !== user.id) throw new Error("Test not found");
  return a;
}

export async function saveComputerTestAnswers(id: string, answers: (string | null)[]) {
  const a = await ownAttempt(id);
  if (a.submittedAt || isExpired(a) || !Array.isArray(answers)) return { ok: false };
  await prisma.computerTestAttempt.update({ where: { id }, data: { answers: JSON.stringify(parseAnswers(JSON.stringify(answers), a.total)) } });
  return { ok: true };
}

export async function submitComputerTest(id: string, answers: (string | null)[]) {
  const a = await ownAttempt(id);
  if (!a.submittedAt) {
    const late = isExpired(a);
    const use = late || !Array.isArray(answers) ? parseAnswers(a.answers, a.total) : parseAnswers(JSON.stringify(answers), a.total);
    await finishUnitAttempt(prisma, a, use, late);
  }
  revalidatePath(`/student/computer/${a.unit}`);
  redirect(testPage(a));
}

/**
 * Practicals: saves which tasks a student has finished (the union with what was saved before). Each newly
 * finished task earns XP, and finishing every task for the first time earns a bonus. Teachers just try them.
 */
export async function savePractical(unit: string, id: string, done: string[]) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  const p = practicalOf(String(unit), String(id));
  if (!p || !Array.isArray(done)) throw new Error("Practical not found");
  if (user.role !== "STUDENT") return { xp: 0, saved: false };
  if (!(await studentUnit(user, unit))) throw new Error("This unit is not part of your class's plan.");
  const key = { userId_unit_practical: { userId: user.id, unit, practical: id } };
  const before = await prisma.computerPracticalResult.findUnique({ where: key });
  const had = doneIds(p, before?.done);
  const all = [...new Set([...had, ...doneIds(p, JSON.stringify(done.slice(0, 100)))])];
  const complete = all.length === p.tasks.length;
  const firstComplete = complete && !before?.completedAt;
  await prisma.computerPracticalResult.upsert({
    where: key,
    create: { userId: user.id, unit, practical: id, done: JSON.stringify(all), total: p.tasks.length, completedAt: complete ? new Date() : null },
    update: { done: JSON.stringify(all), total: p.tasks.length, ...(firstComplete ? { completedAt: new Date() } : {}) },
  });
  const xp = (all.length - had.length) * XP.PRACTICE_CORRECT_WITH_HINT + (firstComplete ? XP.SET_COMPLETED : 0);
  await addXp(prisma, user.id, xp, `Computer practical: ${unit} ${p.title}`);
  revalidatePath(`/student/computer/${unit}`);
  return { xp, saved: true, complete };
}
