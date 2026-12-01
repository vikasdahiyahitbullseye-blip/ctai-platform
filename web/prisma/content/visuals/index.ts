// Step-by-step 3-D explanations, keyed by question code (help-book "HB-…", CBSE "CBSE-…"). See src/lib/visual3d.ts.
import type { Visual } from "../../../src/lib/visual3d";
import { PILOT } from "./pilot";
import { FOLDING } from "./folding";
import { SYMMETRY } from "./symmetry";
import { TURNING } from "./turning";
import { SOLIDS } from "./solids";
import { fromRecipe } from "./recipes";

export const VISUALS: Record<string, Visual> = { ...PILOT, ...FOLDING, ...SYMMETRY, ...TURNING, ...SOLIDS };
/** The 3-D explanation of a question: a hand-made one by its code, else one built from its stored recipe (generated questions). */
export const visualFor = (code: string | null | undefined, recipe?: string | null): Visual | null => (code && VISUALS[code]) || fromRecipe(recipe);
