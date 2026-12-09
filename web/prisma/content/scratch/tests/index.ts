// Scratch Lab chapter tests: 10 questions per chapter (different from the practice questions), Classes 3–8.
import type { PracticeQ, ClassPractice } from "../practice/types";
import { T3 } from "./t3";
import { T4 } from "./t4";
import { T5 } from "./t5";
import { T6 } from "./t6";
import { T7 } from "./t7";
import { T8 } from "./t8";

export const TESTS: Record<number, ClassPractice> = { 3: T3, 4: T4, 5: T5, 6: T6, 7: T7, 8: T8 };
export const testFor = (cls: number, n: number): PracticeQ[] => TESTS[cls]?.[n] ?? [];
/** Minutes allowed for a chapter test. */
export const TEST_MINUTES = 15;
