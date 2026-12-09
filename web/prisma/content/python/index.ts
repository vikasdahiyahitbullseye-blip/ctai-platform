// Python Lab course: Class 6 → Level 1, Class 7 → Level 2, Class 8 → Level 3.
import type { PyChapter, PyLevel } from "./types";
import { C6 } from "./c6";
import { C7 } from "./c7";
import { C8 } from "./c8";

export type { PyChapter, PyLevel, PyExercise, PyExample } from "./types";
export const PYTHON_COURSE: PyLevel[] = [C6, C7, C8];
export const PYTHON_CLASSES = PYTHON_COURSE.map((l) => l.cls);
export const levelFor = (cls: number | null | undefined) => PYTHON_COURSE.find((l) => l.cls === cls) ?? null;
export function pyChapterFor(cls: number, n: number): { course: PyLevel; chapter: PyChapter; prev: PyChapter | null; next: PyChapter | null } | null {
  const course = levelFor(cls);
  const i = course?.chapters.findIndex((c) => c.n === n) ?? -1;
  if (!course || i < 0) return null;
  return { course, chapter: course.chapters[i], prev: course.chapters[i - 1] ?? null, next: course.chapters[i + 1] ?? null };
}
