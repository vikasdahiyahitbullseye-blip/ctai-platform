// Step-by-step 3-D explanations, keyed by question code (help-book "HB-…", CBSE "CBSE-…"). See src/lib/visual3d.ts.
import type { Visual } from "../../../src/lib/visual3d";
import { PILOT } from "./pilot";
import { FOLDING } from "./folding";
import { SYMMETRY } from "./symmetry";
import { TURNING } from "./turning";

export const VISUALS: Record<string, Visual> = { ...PILOT, ...FOLDING, ...SYMMETRY, ...TURNING };
export const visualFor = (code: string | null | undefined): Visual | null => (code ? VISUALS[code] ?? null : null);
