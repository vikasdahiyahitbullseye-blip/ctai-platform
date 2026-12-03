// New help-book questions for the New Edition (one level harder than the CBSE handbook questions of each chapter).
// Pictures are HTML drawn for the printed book (see draw.ts).
export type Skill = "ABSTRACT" | "PATTERN" | "DECOMPOSITION" | "ALGORITHMIC" | "GENERALISATION" | "EVALUATION" | "LOGICAL";

export type HQ = {
  /** The CBSE question this one is modelled on (its number in the chapter, "P" for the Thinking Spot), or "extra" for another kind on the same topic. */
  for: number | "P" | "extra";
  skill: Skill;
  /** The question: paragraphs separated by a blank line; **bold** allowed. */
  stem: string;
  /** A picture drawn in HTML, shown before the last paragraph of the stem. */
  fig?: string;
  /** Options as text, or as HTML pictures when optHtml is true. */
  options: string[];
  optHtml?: boolean;
  answer: number;
  /** Worked solution in the CBSE Teacher Handbook style: lines, "- " bullets, "[fig:n]" for solution picture n. The closing "Hence, option … is the correct answer." is added. */
  solution: string;
  sfigs?: string[];
};
