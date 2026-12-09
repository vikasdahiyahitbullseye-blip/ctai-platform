// Scratch Lab practice: 8 questions per chapter, Classes 3–8.
import type { PracticeQ, ClassPractice } from "./types";
import { P3 } from "./p3";
import { P4 } from "./p4";
import { P5 } from "./p5";
import { P6 } from "./p6";
import { P7 } from "./p7";
import { P8 } from "./p8";

export type { PracticeQ, ClassPractice };
export const PRACTICE: Record<number, ClassPractice> = { 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8 };
export const practiceFor = (cls: number, n: number): PracticeQ[] => PRACTICE[cls]?.[n] ?? [];
