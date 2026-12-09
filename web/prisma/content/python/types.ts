// "Python Lab" course for Classes 6–8: one level per class (Class 6 → Level 1 … Class 8 → Level 3).
// All text, examples, exercises and questions are written for the platform.
import type { PracticeQ } from "../scratch/practice/types";
import type { PyMustUse, PyTest } from "../../../src/lib/pythonCheck";

export type { PracticeQ };
export { mcq, tf, num } from "../scratch/practice/types";

/** A program to run and change: `input` fills the Input box (one line for each input()). */
export type PyExample = { caption: string; code: string; input?: string[] };

/** An exercise checked in the browser: the program is run once per test, and its output must match. */
export type PyExercise = {
  title: string;
  /** What to make (markdown). */
  task: string;
  /** The code the student starts from. */
  starter: string;
  /** Each test gives the input lines and the expected output (prompts of input() are not part of it). */
  tests: PyTest[];
  /** Code checks: [regular expression, message when the program does not match it]. */
  mustUse?: PyMustUse[];
  hint: string;
  /** A model answer: shown to teachers, and to a student after they solve the exercise. */
  solution: string;
};

export type PyChapter = {
  n: number;
  title: string;
  concepts: string;
  goal: string;
  /** "Learn it": short paragraphs (markdown; `code` in backticks). */
  learn: string[];
  /** Programs to read, run and change. */
  examples: PyExample[];
  points: string[];
  words: [string, string][];
  mistakes: [string, string][];
  check: { q: string; a: string }[];
  exercises: PyExercise[];
  /** 8 practice questions, answered on the chapter page. */
  practice: PracticeQ[];
  /** 10 chapter-test questions, different from the practice questions. */
  test: PracticeQ[];
};

export type PyLevel = { cls: number; level: number; title: string; intro: string; chapters: PyChapter[] };

/** Code as written (backslashes kept, as in Python), without the first and last line breaks: py`print("Hi\n")`. */
export const py = (s: TemplateStringsArray, ...v: unknown[]) => String.raw(s, ...v).replace(/^\n/, "").replace(/\n[ \t]*$/, "");
