// Scratch Lab practice: grading, answer text and option order. Answers never go to the browser before checking.
import { practiceFor, type PracticeQ } from "../../prisma/content/scratch/practice";

export type { PracticeQ };
/** What the browser gets: the question without its answer and explanation; options in display order. */
export type PublicQ = { i: number; type: PracticeQ["type"]; q: string; code?: string; options?: { label: string; value: number }[] };
export type CheckedQ = { i: number; correct: boolean; answered: boolean; answerText: string; why: string };

/** Small deterministic hash, so a question's options keep one shuffled order for everyone. */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Display order of an MCQ's options. Short lists (yes/no, A/B/C, outcome lists) keep their written order. */
export function optionOrder(q: PracticeQ & { type: "mcq" }, key: string): number[] {
  const idx = q.options.map((_, i) => i);
  if (q.options.length < 4) return idx;
  let seed = hash(key + q.q);
  for (let i = idx.length - 1; i > 0; i--) {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822519) >>> 0;
    const j = seed % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

/** Questions as the browser may see them. `key` makes each set's option order different (practice vs test). */
export function publicOf(qs: PracticeQ[], key: string): PublicQ[] {
  return qs.map((q, i) => ({
    i, type: q.type, q: q.q, ...(q.code ? { code: q.code } : {}),
    ...(q.type === "mcq" ? { options: optionOrder(q, `${key}.${i}`).map((v) => ({ label: q.options[v], value: v })) } : {}),
  }));
}

export const publicQuestions = (cls: number, n: number) => publicOf(practiceFor(cls, n), `${cls}.${n}`);

/** Reads a typed number: allows spaces, thousands commas, a leading minus sign or "−". */
export function parseNumber(s: string): number | null {
  const t = s.trim().replace(/[\s,]/g, "").replace(/^[−–]/, "-");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return Number(t);
}

export function answerText(q: PracticeQ): string {
  if (q.type === "mcq") return q.options[q.answer];
  if (q.type === "tf") return q.answer ? "True" : "False";
  return String(q.answer);
}

export function isCorrect(q: PracticeQ, given: string | null | undefined): boolean {
  if (given == null || given === "") return false;
  if (q.type === "mcq") return Number(given) === q.answer;
  if (q.type === "tf") return given === String(q.answer);
  const v = parseNumber(given);
  return v !== null && Math.abs(v - q.answer) < 1e-9;
}

/** What the student gave, as text (the option's words, True/False, or the typed number). */
export function givenText(q: PracticeQ, given: string | null | undefined): string {
  if (given == null || given === "") return "";
  if (q.type === "mcq") return q.options[Number(given)] ?? "";
  if (q.type === "tf") return given === "true" ? "True" : "False";
  return given;
}

export const grade = (cls: number, n: number, answers: (string | null)[]) => gradeList(practiceFor(cls, n), answers);

export function gradeList(qs: PracticeQ[], answers: (string | null)[]): { checked: CheckedQ[]; score: number; total: number } {
  const checked = qs.map((q, i) => ({ i, correct: isCorrect(q, answers[i]), answered: answers[i] != null && answers[i] !== "", answerText: answerText(q), why: q.why }));
  return { checked, score: checked.filter((c) => c.correct).length, total: qs.length };
}
