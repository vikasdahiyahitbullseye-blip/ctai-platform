// The feedback shown after an instant-feedback answer (practice and Puzzle of the Day): right or wrong, the correct
// answer, the worked solution and any 3-D explanation.
import type { Question } from "@prisma/client";
import { visualFor } from "./visuals";
import { formatAnswer } from "./scoring";

export function instantFeedback(q: Question, correct: boolean, xp: number) {
  return { correct, solution: q.solution, solutionFigures: q.solutionFigures, correctText: formatAnswer(q.type, JSON.parse(q.options), JSON.parse(q.answer)), xp, visual: visualFor(q.code, q.visual) };
}
export type InstantFeedback = ReturnType<typeof instantFeedback>;
