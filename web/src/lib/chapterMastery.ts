// Chapter mastery and the "suggested next chapter" (docs/SPEC.md §9a). Pure functions, so they are easy to test and explain.
//
// Level in a chapter (where the next practice round starts): Easy → Medium → Hard, from the student's recent answers there.
// Mastered: enough recent work, a high weighted score, and Hard questions answered right.
// Suggestion: keep going in the chapter the student is working on until it is mastered, then the next chapter not yet mastered.
import { weighted, type Evidence } from "./mastery";

export type ChapterEvidence = Evidence & { chapterId: string };
export type Level = 1 | 2 | 3;
export const LEVEL_LABEL: Record<Level, string> = { 1: "Easy", 2: "Medium", 3: "Hard" };

export const RULES = {
  window: 20, // the most recent answers that count
  minAnswers: 12, // answers in the chapter before it can be mastered
  minRounds: 2, // …from at least this many practice rounds or tests
  masteryScore: 80, // weighted score (Hard answers count double, recent ones more)
  hardRight: 4, // Hard questions answered right among the recent answers
  hardAccuracy: 0.7, // and at least this share of the recent Hard answers right
  mediumAt: 60, // score from which rounds start at Medium
  hardAt: 75, // score from which rounds start at Hard
  minForLevel: 5, // answers needed before the level moves up from Easy
};

export type ChapterState = {
  answered: number;
  score: number | null;
  level: Level;
  hardRight: number;
  mastered: boolean;
  stars: 0 | 1 | 2 | 3;
};

/** A student's state in one chapter, from all their graded answers there. */
export function chapterState(evidence: Evidence[]): ChapterState {
  const recent = [...evidence].sort((a, b) => b.at.getTime() - a.at.getTime()).slice(0, RULES.window);
  const answered = evidence.length;
  const score = recent.length ? weighted(recent) : null;
  const hard = recent.filter((e) => e.difficulty >= 3);
  const hardRight = hard.filter((e) => e.correct).length;
  const rounds = new Set(recent.map((e) => e.attemptId)).size;
  const level: Level = answered < RULES.minForLevel || score === null || score < RULES.mediumAt ? 1 : score < RULES.hardAt ? 2 : 3;
  const mastered =
    answered >= RULES.minAnswers && rounds >= RULES.minRounds && (score ?? 0) >= RULES.masteryScore &&
    hardRight >= RULES.hardRight && hardRight / hard.length >= RULES.hardAccuracy;
  const stars = mastered ? 3 : answered >= 6 && (score ?? 0) >= 60 ? 2 : answered >= 3 ? 1 : 0;
  return { answered, score, level, hardRight, mastered, stars };
}

/** What a student still needs for mastery, in words a child can follow. Empty when mastered. */
export function masteryNeeds(s: ChapterState): string[] {
  if (s.mastered) return [];
  const out: string[] = [];
  if (s.answered < RULES.minAnswers) out.push(`answer ${RULES.minAnswers - s.answered} more question${RULES.minAnswers - s.answered === 1 ? "" : "s"}`);
  if ((s.score ?? 0) < RULES.masteryScore) out.push(`raise your score to ${RULES.masteryScore}% (now ${s.score ?? 0}%)`);
  if (s.hardRight < RULES.hardRight) out.push(`get ${RULES.hardRight - s.hardRight} more Hard question${RULES.hardRight - s.hardRight === 1 ? "" : "s"} right`);
  if (!out.length) out.push("keep your Hard answers right in another round");
  return out;
}

export type Suggestion<T> = { chapter: T; reason: "start" | "continue" | "advance"; mastered?: T } | null;

/**
 * The chapter to suggest. `ordered` is the book order (CT chapters, then AI); `recent` the student's latest answers, newest first.
 * The chapter the student is working on is where most of their last 15 answers are.
 */
export function suggestChapter<T extends { id: string; state: ChapterState; available: boolean }>(ordered: T[], recent: { chapterId: string }[]): Suggestion<T> {
  const open = ordered.filter((c) => c.available);
  const counts = new Map<string, number>();
  for (const r of recent.slice(0, 15)) counts.set(r.chapterId, (counts.get(r.chapterId) ?? 0) + 1);
  const current = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  const cur = open.find((c) => c.id === current);
  const firstOpen = open.find((c) => !c.state.mastered);
  if (!cur) return firstOpen ? { chapter: firstOpen, reason: "start" } : null;
  if (!cur.state.mastered) return { chapter: cur, reason: "continue" };
  const i = open.indexOf(cur);
  const after = open.slice(i + 1).find((c) => !c.state.mastered) ?? firstOpen;
  return after ? { chapter: after, reason: "advance", mastered: cur } : null;
}

/** The difficulty a new practice round starts at, from the student's recent answers to the questions it draws on. */
export function startLevel(evidence: Evidence[]): Level {
  return chapterState(evidence).level;
}
