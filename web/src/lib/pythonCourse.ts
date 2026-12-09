// The Python Lab course (Classes 6–8), and what the browser may see of it. Exercise model answers stay on the server
// until the student has solved the exercise; practice and test answers stay there until they are checked.
import { PYTHON_COURSE, PYTHON_CLASSES, levelFor, pyChapterFor } from "../../prisma/content/python";
import type { PyChapter, PyExercise } from "../../prisma/content/python";
import { gradeList, publicOf } from "./codingPractice";

export { PYTHON_COURSE, PYTHON_CLASSES, levelFor, pyChapterFor };
export type { PyChapter, PyLevel, PyExercise, PyExample } from "../../prisma/content/python";

export type PublicExercise = Omit<PyExercise, "solution">;
export function publicExercise(ex: PyExercise): PublicExercise {
  const copy: Partial<PyExercise> = { ...ex };
  delete copy.solution;
  return copy as PublicExercise;
}

export const pyPracticeQuestions = (ch: PyChapter, cls: number) => publicOf(ch.practice, `py.${cls}.${ch.n}`);
export const pyTestQuestions = (ch: PyChapter, cls: number) => publicOf(ch.test, `pytest.${cls}.${ch.n}`);
export const gradePyPractice = (ch: PyChapter, answers: (string | null)[]) => gradeList(ch.practice, answers);

/** "Level 1 · Class 6" */
export const levelName = (cls: number) => { const l = levelFor(cls); return l ? `Level ${l.level} · Class ${l.cls}` : `Class ${cls}`; };
