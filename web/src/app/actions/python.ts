"use server";
// Python Lab: practice answers, chapter tests and exercise results.
// Exercises are run and checked in the student's browser (Python runs there, not on the server). The server records
// the program and how many tests it passed, re-checks the code checks itself, and only then shows the model answer.
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { requireLab } from "@/lib/labs";
import { addXp } from "@/lib/progress";
import { XP } from "@/lib/gamification";
import { gradePyPractice, pyChapterFor } from "@/lib/pythonCourse";
import { failedChecks } from "@/lib/pythonCheck";
import { finishPyAttempt, parseAnswers, pyIsExpired, pyTestOf } from "@/lib/pythonTest";
import { requireOwnPythonClass, studentPythonClass, studentSection } from "@/lib/student";
import { sectionAllows, testRef } from "@/lib/unlocks";

function chapterOrThrow(cls: number, n: number) {
  const found = pyChapterFor(Number(cls), Number(n));
  if (!found) throw new Error("Chapter not found");
  return found;
}

async function ownClassOrThrow(userId: string, cls: number) {
  if ((await studentPythonClass(userId)) !== cls) throw new Error("These lessons are for another class.");
}

const refresh = (cls: number, n: number) => { revalidatePath(`/student/python/${cls}`); revalidatePath(`/student/python/${cls}/${n}`); };

/** Marks a chapter's practice questions. Students' best scores are saved; XP only for improving the best. */
export async function checkPythonPractice(cls: number, n: number, answers: (string | null)[]) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  await requireLab(user, "python");
  const { course, chapter } = chapterOrThrow(cls, n);
  if (!Array.isArray(answers)) throw new Error("No answers");
  const { checked, score, total } = gradePyPractice(chapter, answers.slice(0, 50).map((a) => (a == null ? null : String(a).slice(0, 40))));
  if (user.role !== "STUDENT") return { checked, score, total, best: score, xp: 0, saved: false };
  await ownClassOrThrow(user.id, course.cls);
  const key = { userId_classLevel_chapter: { userId: user.id, classLevel: course.cls, chapter: chapter.n } };
  const before = await prisma.pythonPracticeResult.findUnique({ where: key });
  const best = Math.max(before?.best ?? 0, score);
  await prisma.pythonPracticeResult.upsert({
    where: key,
    create: { userId: user.id, classLevel: course.cls, chapter: chapter.n, total, best, last: score },
    update: { total, best, last: score, tries: { increment: 1 } },
  });
  const xp = (best - (before?.best ?? 0)) * XP.PRACTICE_CORRECT;
  await addXp(prisma, user.id, xp, `Python practice: Class ${course.cls} chapter ${chapter.n}`);
  refresh(course.cls, chapter.n);
  return { checked, score, total, best, xp, saved: true };
}

/** Saves a student's program for an exercise after it was checked in the browser. Returns the model answer once solved. */
export async function savePythonExercise(cls: number, n: number, k: number, code: string, passed: number) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  await requireLab(user, "python");
  const { course, chapter } = chapterOrThrow(cls, n);
  const ex = chapter.exercises[Number(k)];
  if (!ex || typeof code !== "string") throw new Error("Exercise not found");
  const total = ex.tests.length;
  const program = code.slice(0, 20_000);
  const ok = Math.max(0, Math.min(total, Math.floor(Number(passed) || 0)));
  const solved = ok === total && failedChecks(program, ex.mustUse).length === 0;
  if (user.role !== "STUDENT") return { solved, solution: solved ? ex.solution : null, xp: 0, saved: false };
  await ownClassOrThrow(user.id, course.cls);
  const key = { userId_classLevel_chapter_exercise: { userId: user.id, classLevel: course.cls, chapter: chapter.n, exercise: Number(k) } };
  const before = await prisma.pythonExerciseResult.findUnique({ where: key });
  const firstSolve = solved && !before?.solvedAt;
  // Keep a solved program as the record: a later failing try changes the saved code only while it is unsolved.
  const data = before?.solvedAt && !solved ? { tries: { increment: 1 } } : { code: program, passed: ok, total, tries: { increment: 1 }, ...(firstSolve ? { solvedAt: new Date() } : {}) };
  await prisma.pythonExerciseResult.upsert({
    where: key,
    create: { userId: user.id, classLevel: course.cls, chapter: chapter.n, exercise: Number(k), code: program, passed: ok, total, solvedAt: solved ? new Date() : null },
    update: data,
  });
  const xp = firstSolve ? XP.PYTHON_EXERCISE : 0;
  await addXp(prisma, user.id, xp, `Python exercise: Class ${course.cls} chapter ${chapter.n} — ${ex.title}`);
  refresh(course.cls, chapter.n);
  return { solved: solved || !!before?.solvedAt, solution: solved || before?.solvedAt ? ex.solution : null, xp, saved: true };
}

const testPage = (a: { classLevel: number; chapter: number; id: string }) => `/student/python/${a.classLevel}/${a.chapter}/test/${a.id}`;

/** Opens the unfinished attempt, or starts a new one if the test is open for the student's section. */
export async function startPythonTest(cls: number, n: number) {
  const user = await requireUser("STUDENT");
  await requireLab(user, "python");
  const { course, chapter } = chapterOrThrow(cls, n);
  await requireOwnPythonClass(user.id, course.cls);
  const where = { userId: user.id, classLevel: course.cls, chapter: chapter.n };
  const open = await prisma.pythonTestAttempt.findMany({ where: { ...where, submittedAt: null } });
  for (const a of open) if (pyIsExpired(a)) await finishPyAttempt(prisma, a, parseAnswers(a.answers, a.total), true);
  const live = open.find((a) => !pyIsExpired(a));
  if (!live && !(await sectionAllows(prisma, await studentSection(user.id), "PYTHON_TEST", testRef(course.cls, chapter.n))))
    redirect(`/student/python/${course.cls}/${chapter.n}?closed=1`);
  const attempt = live ?? await prisma.pythonTestAttempt.create({ data: { ...where, total: pyTestOf(course.cls, chapter.n).length } });
  redirect(testPage(attempt));
}

async function ownOpenAttempt(id: string) {
  const user = await requireUser("STUDENT");
  await requireLab(user, "python");
  const a = await prisma.pythonTestAttempt.findUnique({ where: { id } });
  if (!a || a.userId !== user.id) throw new Error("Test not found");
  return a;
}

export async function savePythonTestAnswers(id: string, answers: (string | null)[]) {
  const a = await ownOpenAttempt(id);
  if (a.submittedAt || pyIsExpired(a) || !Array.isArray(answers)) return { ok: false };
  await prisma.pythonTestAttempt.update({ where: { id }, data: { answers: JSON.stringify(parseAnswers(JSON.stringify(answers), a.total)) } });
  return { ok: true };
}

export async function submitPythonTest(id: string, answers: (string | null)[]) {
  const a = await ownOpenAttempt(id);
  if (!a.submittedAt) {
    const late = pyIsExpired(a);
    const use = late || !Array.isArray(answers) ? parseAnswers(a.answers, a.total) : parseAnswers(JSON.stringify(answers), a.total);
    await finishPyAttempt(prisma, a, use, late);
  }
  refresh(a.classLevel, a.chapter);
  redirect(testPage(a));
}
