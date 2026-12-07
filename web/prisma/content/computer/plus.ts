// Second edition of the Computer modules: harder practice (15 per lesson), a 10-question quiz per lesson, a harder
// unit test, and more explanation with screen pictures. Applied over the first edition in index.ts.
import type { ModuleKey, PartKey, UnitPlus } from "./types";

export const PLUS: Partial<Record<ModuleKey, Partial<Record<PartKey, UnitPlus>>>> = {};
