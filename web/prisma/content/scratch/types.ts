// "Coding with Scratch" course, Classes 3–8. Chapters, concepts, the guided activity and the independent task follow
// the school's Scratch curriculum framework; the theory (learn, example scripts, points to remember, words, a quick
// check) is written for the platform. Example scripts use the scratchblocks text syntax (drawn as real blocks).
import type { ScratchTheory } from "./theory/types";

export type ScratchChapter = {
  n: number;
  title: string;
  /** Key concepts (from the curriculum framework). */
  concepts: string;
  /** One sentence: what the student will be able to do. */
  goal: string;
  /** "Learn it": short paragraphs (markdown). */
  learn: string[];
  /** Example scripts, drawn as Scratch blocks. */
  code?: { caption: string; blocks: string }[];
  /** Points to remember. */
  points: string[];
  /** Classroom / lab activity, done together (from the framework). */
  guided: string;
  /** Independent task (from the framework). */
  task: string;
  /** Steps to try in the Scratch Lab. */
  tryIt: string[];
  /** Words to know: [word, meaning]. */
  words: [string, string][];
  /** Quick check with answers. */
  check: { q: string; a: string }[];
  /** The concept in depth and how to build it in Scratch, step by step (theory/cX.ts). */
  theory?: ScratchTheory;
};
export type ScratchClass = { cls: number; theme: string; intro: string; chapters: ScratchChapter[] };
