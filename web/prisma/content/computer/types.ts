// Computer modules: six modules, each in six parts (Level 1-A … 3-B). A super-admin grants modules to a school and
// chooses which part each class studies. Text is original; the topics follow the usual Class 3–8 computer syllabus.
import type { PracticeQ } from "../scratch/practice/types";

export type { PracticeQ };
export const MODULE_KEYS = ["fundamentals", "os", "office", "internet", "citizenship", "computing"] as const;
export type ModuleKey = (typeof MODULE_KEYS)[number];
export const PART_KEYS = ["1A", "1B", "2A", "2B", "3A", "3B"] as const;
export type PartKey = (typeof PART_KEYS)[number];

/** "1A" → "Level 1-A". */
export const partLabel = (p: PartKey) => `Level ${p[0]}-${p[1]}`;

/** Names of the diagrams drawn by components/ComputerPics.tsx. */
export type PicKey = "ipo" | "parts" | "io" | "softwareTree" | "units" | "memoryTree" | "generations" | "cpu" | "binary" | "ports"
  | "desktop" | "titlebar" | "explorer" | "ribbon" | "sheet" | "url" | "email" | "flowchart" | "topology" | "htmlPage";

export type CompLesson = {
  title: string;
  /** What the student will be able to do, one sentence. */
  goal: string;
  /** The concept, in short sections. Text may use **bold** and *italic*. */
  ideas: { h: string; body: string[]; pic?: PicKey; table?: string[][] }[];
  /** "Do it on the computer": numbered steps for Windows 11 / MS Office, when the lesson has hands-on work. */
  steps?: { h: string; items: string[] }[];
  /** Key words and their meanings. */
  words: [string, string][];
  /** Common mistakes or mix-ups, each with the right idea. */
  mistakes?: [string, string][];
  /** A class or lab activity. */
  activity: { h: string; items: string[] };
  /** 8 practice questions. */
  practice: PracticeQ[];
};

export type CompUnit = {
  module: ModuleKey;
  part: PartKey;
  title: string;
  summary: string;
  topics: string[];
  /** Empty until the unit is written; the unit then shows as "coming soon". */
  lessons: CompLesson[];
  /** 10-question unit test, different from the practice questions. */
  test: PracticeQ[];
};

export type CompModule = { key: ModuleKey; title: string; icon: string; blurb: string };
