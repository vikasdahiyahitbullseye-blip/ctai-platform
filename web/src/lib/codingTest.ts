// Scratch Lab chapter tests: timing and marking of attempts (prisma/content/scratch/tests).
import type { CodingTestAttempt, PrismaClient } from "@prisma/client";
import { testFor, TEST_MINUTES } from "../../prisma/content/scratch/tests";
import { gradeList, publicOf } from "./codingPractice";
import { addXp } from "./progress";
import { XP } from "./gamification";

export { TEST_MINUTES };
/** Extra time for a slow connection when the browser hands in at the end. */
export const GRACE_MS = 60_000;

export const testQuestions = (cls: number, n: number) => testFor(cls, n);
export const publicTest = (cls: number, n: number) => publicOf(testFor(cls, n), `test.${cls}.${n}`);
export const deadlineOf = (a: Pick<CodingTestAttempt, "startedAt">) => new Date(a.startedAt.getTime() + TEST_MINUTES * 60_000);
export const isExpired = (a: Pick<CodingTestAttempt, "startedAt">, now = new Date()) => now.getTime() > deadlineOf(a).getTime() + GRACE_MS;

export function parseAnswers(json: string, len: number): (string | null)[] {
  let arr: unknown;
  try { arr = JSON.parse(json); } catch { arr = []; }
  const list = Array.isArray(arr) ? arr : [];
  return Array.from({ length: len }, (_, i) => (list[i] == null || list[i] === "" ? null : String(list[i]).slice(0, 40)));
}

/**
 * Marks an attempt and stores the score. The first attempt a student hands in earns XP (marks × XP per test mark);
 * retakes do not, so the first score stays the honest one.
 */
export async function finishAttempt(db: PrismaClient, a: CodingTestAttempt, answers: (string | null)[], late: boolean) {
  const qs = testFor(a.classLevel, a.chapter);
  const { score, total } = gradeList(qs, answers);
  const done = await db.codingTestAttempt.updateMany({
    where: { id: a.id, submittedAt: null },
    data: { answers: JSON.stringify(answers), submittedAt: new Date(), score, total, late },
  });
  if (done.count === 0) return; // already handed in (double click, or two tabs)
  const earlier = await db.codingTestAttempt.count({ where: { userId: a.userId, classLevel: a.classLevel, chapter: a.chapter, submittedAt: { not: null }, id: { not: a.id } } });
  if (earlier === 0) await addXp(db, a.userId, score * XP.TEST_PER_MARK, `Coding chapter test: Class ${a.classLevel} chapter ${a.chapter}`);
}

/** Summary of one student's attempts at a chapter test: first (counts), best, number handed in, and any open attempt. */
export function summarise(attempts: CodingTestAttempt[]) {
  const done = attempts.filter((a) => a.submittedAt).sort((x, y) => x.submittedAt!.getTime() - y.submittedAt!.getTime());
  return {
    first: done[0] ?? null,
    best: done.reduce<CodingTestAttempt | null>((b, a) => (!b || (a.score ?? 0) > (b.score ?? 0) ? a : b), null),
    count: done.length,
    open: attempts.find((a) => !a.submittedAt && !isExpired(a)) ?? null,
  };
}
