// Second edition of the Computer modules: harder practice (15 per lesson), a 10-question quiz per lesson, a harder
// unit test, and more explanation with screen pictures. Applied over the first edition in index.ts.
import type { ModuleKey, PartKey, UnitPlus } from "./types";
import { F1A_PLUS, F1B_PLUS, F2A_PLUS } from "./plus-fundamentals-1";
import { F2B_PLUS, F3A_PLUS, F3B_PLUS } from "./plus-fundamentals-2";
import { O1A_PLUS, O1B_PLUS, O2A_PLUS } from "./plus-os-1";
import { O2B_PLUS, O3A_PLUS, O3B_PLUS } from "./plus-os-2";
import { X1A_PLUS, X1B_PLUS, X2A_PLUS } from "./plus-office-1";
import { X2B_PLUS, X3A_PLUS, X3B_PLUS } from "./plus-office-2";

export const PLUS: Partial<Record<ModuleKey, Partial<Record<PartKey, UnitPlus>>>> = {
  fundamentals: { "1A": F1A_PLUS, "1B": F1B_PLUS, "2A": F2A_PLUS, "2B": F2B_PLUS, "3A": F3A_PLUS, "3B": F3B_PLUS },
  os: { "1A": O1A_PLUS, "1B": O1B_PLUS, "2A": O2A_PLUS, "2B": O2B_PLUS, "3A": O3A_PLUS, "3B": O3B_PLUS },
  office: { "1A": X1A_PLUS, "1B": X1B_PLUS, "2A": X2A_PLUS, "2B": X2B_PLUS, "3A": X3A_PLUS, "3B": X3B_PLUS },
};
