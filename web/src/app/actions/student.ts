"use server";
import { instantFeedback } from "@/lib/instantFeedback";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { nextPracticeQuestion, saveAnswer, submitAttempt } from "@/lib/attempts";
import { toClient } from "@/lib/questions";
import type { AnswerValue } from "@/lib/scoring";
import { studentSection, puzzleOfTheDay } from "@/lib/student";
import { XP } from "@/lib/gamification";

async function ownAttempt(attemptId: string) {
  const user = await requireUser("STUDENT");
  const attempt = await prisma.attempt.findUnique({ where: { id: attemptId }, include: { assessment: true } });
  if (!attempt || attempt.userId !== user.id) throw new Error("Not found");
  return { user, attempt };
}

export async function startPractice(form: FormData) {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  if (!section) throw new Error("Not enrolled");
  const chapterId = String(form.get("chapterId") ?? "");
  const skill = String(form.get("skill") ?? "") || undefined;
  const source = form.get("source") === "CBSE" ? ("CBSE" as const) : undefined;
  const chapters = chapterId
    ? [chapterId]
    : (await prisma.chapter.findMany({ where: { classLevel: section.classLevel }, select: { id: true } })).map((c) => c.id);
  const chTitle = chapterId ? (await prisma.chapter.findUnique({ where: { id: chapterId } }))?.title ?? "Practice" : "Skill practice";
  const title = source ? `CBSE exercises: ${chTitle}` : chTitle;
  const a = await prisma.assessment.create({ data: { kind: "PRACTICE", title, classLevel: section.classLevel, blueprint: JSON.stringify({ chapterIds: chapters, skill, source }) } });
  const attempt = await prisma.attempt.create({ data: { userId: user.id, assessmentId: a.id } });
  redirect(`/student/play/${attempt.id}`);
}

/** "Try again" from the solved-questions page: a practice round made of the chosen questions (one, or all the wrong ones). */
export async function retryQuestions(form: FormData) {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  if (!section) throw new Error("Not enrolled");
  const ids = form.getAll("questionId").map(String).filter(Boolean).slice(0, 30);
  if (!ids.length) redirect("/student/solved");
  // Only questions this student has already answered can be retried.
  const seen = await prisma.response.findMany({ where: { questionId: { in: ids }, attempt: { userId: user.id } }, select: { questionId: true, question: { select: { chapterId: true } } } });
  const ok = ids.filter((id) => seen.some((s) => s.questionId === id));
  if (!ok.length) redirect("/student/solved");
  const chapterIds = [...new Set(seen.map((s) => s.question.chapterId))];
  const title = ok.length === 1 ? "Try again" : `Try again: ${ok.length} questions`;
  const a = await prisma.assessment.create({ data: { kind: "PRACTICE", title, classLevel: section.classLevel, blueprint: JSON.stringify({ chapterIds, questionIds: ok }) } });
  const attempt = await prisma.attempt.create({ data: { userId: user.id, assessmentId: a.id } });
  redirect(`/student/play/${attempt.id}`);
}

export async function nextQuestion(attemptId: string) {
  await ownAttempt(attemptId);
  const q = await nextPracticeQuestion(prisma, attemptId);
  return q ? toClient(q, { withHint: true }) : null;
}

export async function answerInstant(attemptId: string, questionId: string, answer: AnswerValue, usedHint: boolean) {
  const { attempt } = await ownAttempt(attemptId);
  if (attempt.assessment.kind !== "PRACTICE" && attempt.assessment.kind !== "PUZZLE") throw new Error("Not an instant-feedback attempt");
  const q = await prisma.question.findUniqueOrThrow({ where: { id: questionId } });
  if (attempt.assessment.kind === "PUZZLE" && attempt.submittedAt) {
    // One try only: a puzzle that is already answered (say, in another tab) keeps its first answer.
    const r = await prisma.response.findUnique({ where: { attemptId_questionId: { attemptId, questionId } } });
    return instantFeedback(q, !!r?.correct, 0);
  }
  const res = (await saveAnswer(prisma, attemptId, questionId, answer, { usedHint })) as { correct: boolean };
  const xp = attempt.assessment.kind === "PUZZLE"
    ? (res.correct ? XP.PUZZLE_SOLVED : 0)
    : XP.PRACTICE_ATTEMPT + (res.correct ? (usedHint ? XP.PRACTICE_CORRECT_WITH_HINT : XP.PRACTICE_CORRECT) : 0);
  return instantFeedback(q, res.correct, xp);
}

/** Skips a practice question: it counts towards the round but not as right or wrong, and earns no XP. */
export async function skipInstant(attemptId: string, questionId: string) {
  const { attempt } = await ownAttempt(attemptId);
  if (attempt.assessment.kind !== "PRACTICE") throw new Error("Only practice questions can be skipped");
  await saveAnswer(prisma, attemptId, questionId, null, { skip: true });
  return { ok: true };
}

/** Reopens a question the student skipped earlier in this practice round. */
export async function skippedQuestion(attemptId: string, questionId: string) {
  const { attempt } = await ownAttempt(attemptId);
  if (attempt.assessment.kind !== "PRACTICE" || attempt.submittedAt) return null;
  const r = await prisma.response.findUnique({ where: { attemptId_questionId: { attemptId, questionId } }, include: { question: true } });
  if (!r || r.answer !== null || r.correct !== null) return null;
  return toClient(r.question, { withHint: true });
}

export async function saveTestAnswer(attemptId: string, questionId: string, answer: AnswerValue) {
  const { attempt } = await ownAttempt(attemptId);
  if (attempt.submittedAt) return { ok: false };
  const onPaper = await prisma.assessmentItem.findFirst({ where: { assessmentId: attempt.assessmentId, questionId } });
  if (!onPaper) throw new Error("Question not in this test");
  await saveAnswer(prisma, attemptId, questionId, answer);
  return { ok: true };
}

export async function finishAttempt(attemptId: string) {
  await ownAttempt(attemptId);
  const { newBadges } = await submitAttempt(prisma, attemptId);
  redirect(`/student/result/${attemptId}${newBadges.length ? `?badges=${newBadges.join(",")}` : ""}`);
}

export async function startAssigned(assessmentId: string) {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  const assigned = section && (await prisma.assessmentAssignment.findFirst({ where: { assessmentId, sectionId: section.id } }));
  if (!assigned) throw new Error("Not assigned to you");
  const existing = await prisma.attempt.findFirst({ where: { userId: user.id, assessmentId }, orderBy: { startedAt: "desc" } });
  if (existing?.submittedAt) redirect(`/student/result/${existing.id}`);
  const attempt = existing ?? (await prisma.attempt.create({ data: { userId: user.id, assessmentId } }));
  redirect(`/student/play/${attempt.id}`);
}

export async function startPuzzle() {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  if (!section) throw new Error("Not enrolled");
  const p = await puzzleOfTheDay(section.classLevel);
  if (!p) redirect("/student");
  const existing = await prisma.attempt.findFirst({ where: { userId: user.id, assessmentId: p.assessment.id } });
  if (existing?.submittedAt) redirect(`/student/result/${existing.id}`);
  const attempt = existing ?? (await prisma.attempt.create({ data: { userId: user.id, assessmentId: p.assessment.id } }));
  redirect(`/student/play/${attempt.id}`);
}
