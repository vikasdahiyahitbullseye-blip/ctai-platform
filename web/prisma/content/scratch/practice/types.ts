// Practice questions for the Scratch Lab course. `code` is a script in scratchblocks text, drawn as blocks above the question.
export type PracticeQ =
  | { type: "mcq"; q: string; code?: string; options: string[]; answer: number; why: string }
  | { type: "tf"; q: string; code?: string; answer: boolean; why: string }
  | { type: "num"; q: string; code?: string; answer: number; why: string };

/** Chapter number → its questions. */
export type ClassPractice = Record<number, PracticeQ[]>;

export const mcq = (q: string, options: string[], answer: number, why: string, code?: string): PracticeQ => ({ type: "mcq", q, options, answer, why, ...(code ? { code } : {}) });
export const tf = (q: string, answer: boolean, why: string, code?: string): PracticeQ => ({ type: "tf", q, answer, why, ...(code ? { code } : {}) });
export const num = (q: string, answer: number, why: string, code?: string): PracticeQ => ({ type: "num", q, answer, why, ...(code ? { code } : {}) });
