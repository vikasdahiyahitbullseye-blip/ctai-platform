// Python Lab chapter tests: the same timing and marking rules as the Scratch Lab tests (src/lib/codingTest.ts).
import type { PrismaClient, PythonTestAttempt } from "@prisma/client";
import { pyChapterFor } from "./pythonCourse";
import { gradeList } from "./codingPractice";
import { addXp } from "./progress";
import { XP } from "./gamification";
import { TEST_MINUTES, GRACE_MS, parseAnswers } from "./codingTest";

export { TEST_MINUTES, parseAnswers };
export const pyTestOf = (cls: number, n: number) => pyChapterFor(cls, n)?.chapter.test ?? [];
export const pyDeadlineOf = (a: Pick<PythonTestAttempt, "startedAt">) => new Date(a.startedAt.getTime() + TEST_MINUTES * 60_000);
export const pyIsExpired = (a: Pick<PythonTestAttempt, "startedAt">, now = new Date()) => now.getTime() > pyDeadlineOf(a).getTime() + GRACE_MS;

/** Marks an attempt; the first attempt handed in earns XP, retakes do not. */
export async function finishPyAttempt(db: PrismaClient, a: PythonTestAttempt, answers: (string | null)[], late: boolean) {
  const { score } = gradeList(pyTestOf(a.classLevel, a.chapter), answers);
  const done = await db.pythonTestAttempt.updateMany({
    where: { id: a.id, submittedAt: null },
    data: { answers: JSON.stringify(answers), submittedAt: new Date(), score, late },
  });
  if (done.count === 0) return;
  const earlier = await db.pythonTestAttempt.count({ where: { userId: a.userId, classLevel: a.classLevel, chapter: a.chapter, submittedAt: { not: null }, id: { not: a.id } } });
  if (earlier === 0) await addXp(db, a.userId, score * XP.TEST_PER_MARK, `Python chapter test: Class ${a.classLevel} chapter ${a.chapter}`);
}

/** First (counts), best, number handed in, and any open attempt. */
export function summarisePy(attempts: PythonTestAttempt[]) {
  const done = attempts.filter((a) => a.submittedAt).sort((x, y) => x.submittedAt!.getTime() - y.submittedAt!.getTime());
  return {
    first: done[0] ?? null,
    best: done.reduce<PythonTestAttempt | null>((b, a) => (!b || (a.score ?? 0) > (b.score ?? 0) ? a : b), null),
    count: done.length,
    open: attempts.find((a) => !a.submittedAt && !pyIsExpired(a)) ?? null,
  };
}
