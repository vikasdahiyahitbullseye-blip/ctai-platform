// New help-book questions for the New Edition, by class and chapter (one level harder than the CBSE questions).
import type { HQ } from "./types";
import { C3 } from "./c3";
import { C4 } from "./c4";
import { C5 } from "./c5";
import { C6 } from "./c6";
import { C7 } from "./c7";
import { C8 } from "./c8";

export const HARDER: Record<number, Record<number, HQ[]>> = { 3: C3, 4: C4, 5: C5, 6: C6, 7: C7, 8: C8 };
