// The Scratch Lab course: theory chapters for Classes 3–8 (block examples are scratchblocks text).
import type { ScratchClass, ScratchChapter } from "./types";
import { C3 } from "./c3";
import { C4 } from "./c4";
import { C5 } from "./c5";
import { C6 } from "./c6";
import { C7 } from "./c7";
import { C8 } from "./c8";
import { THEORY } from "./theory";

export type { ScratchClass, ScratchChapter };
// Each chapter carries its theory (the concept in depth and the steps in Scratch) from theory/.
export const SCRATCH_COURSE: ScratchClass[] = [C3, C4, C5, C6, C7, C8].map((c) => ({ ...c, chapters: c.chapters.map((ch) => ({ ...ch, theory: THEORY[c.cls]?.[ch.n] })) }));
export const COURSE_CLASSES = SCRATCH_COURSE.map((c) => c.cls);

export const courseFor = (cls: number | null | undefined) => SCRATCH_COURSE.find((c) => c.cls === cls) ?? null;
export function chapterFor(cls: number, n: number) {
  const course = courseFor(cls);
  const chapter = course?.chapters.find((c) => c.n === n);
  return course && chapter ? { course, chapter, prev: course.chapters.find((c) => c.n === n - 1) ?? null, next: course.chapters.find((c) => c.n === n + 1) ?? null } : null;
}
