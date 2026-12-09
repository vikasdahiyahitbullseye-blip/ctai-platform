"use server";
// Scratch Lab chapter tests: start an attempt, save answers as the student goes, and hand in.
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { requireLab } from "@/lib/labs";
import { chapterFor } from "@/lib/scratchCourse";
import { finishAttempt, isExpired, parseAnswers, testQuestions } from "@/lib/codingTest";
import { requireOwnCodingClass, studentSection } from "@/lib/student";
import { sectionAllows, testRef } from "@/lib/unlocks";

const pageOf = (a: { classLevel: number; chapter: number; id: string }) => `/student/coding/learn/${a.classLevel}/${a.chapter}/test/${a.id}`;

/** Opens the student's unfinished attempt, or starts a new one (a retake once a test has been handed in)
 *  if the test is open for the student's section. An attempt already under way can always be finished. */
export async function startCodingTest(cls: number, n: number) {
  const user = await requireUser("STUDENT");
  await requireLab(user, "scratch");
  const found = chapterFor(Number(cls), Number(n));
  if (!found) throw new Error("Chapter not found");
  await requireOwnCodingClass(user.id, found.course.cls);
  const where = { userId: user.id, classLevel: found.course.cls, chapter: found.chapter.n };
  const open = (await prisma.codingTestAttempt.findMany({ where: { ...where, submittedAt: null } }));
  for (const a of open) if (isExpired(a)) await finishAttempt(prisma, a, parseAnswers(a.answers, a.total), true);
  const live = open.find((a) => !isExpired(a));
  if (!live && !(await sectionAllows(prisma, await studentSection(user.id), "CODING_TEST", testRef(found.course.cls, found.chapter.n))))
    redirect(`/student/coding/learn/${found.course.cls}/${found.chapter.n}?closed=1`);
  const attempt = live ?? await prisma.codingTestAttempt.create({ data: { ...where, total: testQuestions(found.course.cls, found.chapter.n).length } });
  redirect(pageOf(attempt));
}

async function ownOpenAttempt(id: string) {
  const user = await requireUser("STUDENT");
  await requireLab(user, "scratch");
  const a = await prisma.codingTestAttempt.findUnique({ where: { id } });
  if (!a || a.userId !== user.id) throw new Error("Test not found");
  return a;
}

/** Saves the answers so far (called while the student works), until the time is up. */
export async function saveTestAnswers(id: string, answers: (string | null)[]) {
  const a = await ownOpenAttempt(id);
  if (a.submittedAt || isExpired(a) || !Array.isArray(answers)) return { ok: false };
  await prisma.codingTestAttempt.update({ where: { id }, data: { answers: JSON.stringify(parseAnswers(JSON.stringify(answers), a.total)) } });
  return { ok: true };
}

/** Hands the test in. After the time (plus a minute's grace) only the answers saved in time count. */
export async function submitCodingTest(id: string, answers: (string | null)[]) {
  const a = await ownOpenAttempt(id);
  if (!a.submittedAt) {
    const late = isExpired(a);
    const use = late || !Array.isArray(answers) ? parseAnswers(a.answers, a.total) : parseAnswers(JSON.stringify(answers), a.total);
    await finishAttempt(prisma, a, use, late);
  }
  revalidatePath(`/student/coding/learn/${a.classLevel}`);
  revalidatePath(`/student/coding/learn/${a.classLevel}/${a.chapter}`);
  redirect(pageOf(a));
}
