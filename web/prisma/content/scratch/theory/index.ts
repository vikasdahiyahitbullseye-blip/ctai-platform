// Chapter theory of the Scratch Lab course, by class and chapter number.
import type { ScratchTheory } from "./types";
import { T3 } from "./c3";
import { T4 } from "./c4";
import { T5 } from "./c5";
import { T6 } from "./c6";
import { T7 } from "./c7";
import { T8 } from "./c8";

export type { ScratchTheory };
export const THEORY: Record<number, Record<number, ScratchTheory>> = { 3: T3, 4: T4, 5: T5, 6: T6, 7: T7, 8: T8 };
