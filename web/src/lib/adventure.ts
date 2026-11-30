// Adventure map: every chapter is an island; stars show how well the student knows it (3 stars = mastered).
// The suggested island comes from src/lib/chapterMastery.ts.
import type { PrismaClient } from "@prisma/client";
import { chapterState, suggestChapter, type ChapterState } from "./chapterMastery";
import type { Evidence } from "./mastery";

/** All of a student's graded answers, newest first, with the chapter and difficulty of each question. */
export async function chapterEvidence(db: PrismaClient, userId: string, chapterIds?: string[]) {
  const rs = await db.response.findMany({
    where: { attempt: { userId }, correct: { not: null }, ...(chapterIds ? { question: { chapterId: { in: chapterIds } } } : {}) },
    select: { correct: true, createdAt: true, attemptId: true, question: { select: { chapterId: true, difficulty: true, skills: true } } },
    orderBy: { createdAt: "desc" },
  });
  return rs.map((r) => ({ correct: !!r.correct, difficulty: r.question.difficulty, at: r.createdAt, attemptId: r.attemptId, chapterId: r.question.chapterId, skills: r.question.skills }));
}

export async function adventure(db: PrismaClient, userId: string, classLevel: number) {
  const chapters = await db.chapter.findMany({
    where: { classLevel },
    include: { _count: { select: { questions: { where: { isPuzzle: false, status: "PUBLISHED", type: { not: "SHORT" } } } } } },
  });
  const ordered = [...chapters].sort((a, b) => ["CT", "AI"].indexOf(a.part) - ["CT", "AI"].indexOf(b.part) || a.number - b.number);
  const ev = await chapterEvidence(db, userId, ordered.map((c) => c.id));
  const byChapter = new Map<string, Evidence[]>();
  for (const e of ev) byChapter.set(e.chapterId, [...(byChapter.get(e.chapterId) ?? []), e]);
  const islands = ordered.map((c) => {
    const state: ChapterState = chapterState(byChapter.get(c.id) ?? []);
    return { id: c.id, part: c.part, number: c.number, title: c.title, questions: c._count.questions, answered: state.answered, stars: state.stars, state, available: c._count.questions > 0 };
  });
  const suggestion = suggestChapter(islands, ev);
  const totalStars = islands.reduce((a, i) => a + i.stars, 0);
  return { islands, next: suggestion?.chapter ?? null, suggestion, totalStars, maxStars: islands.filter((i) => i.available).length * 3 };
}
