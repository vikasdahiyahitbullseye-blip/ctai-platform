// Second edition of the Computer modules: harder practice (15 per lesson), a 10-question quiz per lesson, a harder
// unit test, and more explanation with screen pictures. Applied over the first edition in index.ts.
import type { ModuleKey, PartKey, UnitPlus } from "./types";
import { F1A_PLUS, F1B_PLUS, F2A_PLUS } from "./plus-fundamentals-1";
import { F2B_PLUS, F3A_PLUS, F3B_PLUS } from "./plus-fundamentals-2";
import { O1A_PLUS, O1B_PLUS, O2A_PLUS } from "./plus-os-1";
import { O2B_PLUS, O3A_PLUS, O3B_PLUS } from "./plus-os-2";
import { X1A_PLUS, X1B_PLUS, X2A_PLUS } from "./plus-office-1";
import { X2B_PLUS, X3A_PLUS, X3B_PLUS } from "./plus-office-2";
import { I1A_PLUS, I1B_PLUS, I2A_PLUS } from "./plus-net-1";
import { I2B_PLUS, I3A_PLUS, I3B_PLUS } from "./plus-net-2";
import { D1A_PLUS, D1B_PLUS, D2A_PLUS } from "./plus-cit-1";
import { D2B_PLUS, D3A_PLUS, D3B_PLUS } from "./plus-cit-2";
import { C1A_PLUS, C1B_PLUS, C2A_PLUS } from "./plus-comp-1";
import { C2B_PLUS, C3A_PLUS, C3B_PLUS } from "./plus-comp-2";

export const PLUS: Partial<Record<ModuleKey, Partial<Record<PartKey, UnitPlus>>>> = {
  fundamentals: { "1A": F1A_PLUS, "1B": F1B_PLUS, "2A": F2A_PLUS, "2B": F2B_PLUS, "3A": F3A_PLUS, "3B": F3B_PLUS },
  os: { "1A": O1A_PLUS, "1B": O1B_PLUS, "2A": O2A_PLUS, "2B": O2B_PLUS, "3A": O3A_PLUS, "3B": O3B_PLUS },
  office: { "1A": X1A_PLUS, "1B": X1B_PLUS, "2A": X2A_PLUS, "2B": X2B_PLUS, "3A": X3A_PLUS, "3B": X3B_PLUS },
  internet: { "1A": I1A_PLUS, "1B": I1B_PLUS, "2A": I2A_PLUS, "2B": I2B_PLUS, "3A": I3A_PLUS, "3B": I3B_PLUS },
  citizenship: { "1A": D1A_PLUS, "1B": D1B_PLUS, "2A": D2A_PLUS, "2B": D2B_PLUS, "3A": D3A_PLUS, "3B": D3B_PLUS },
  computing: { "1A": C1A_PLUS, "1B": C1B_PLUS, "2A": C2A_PLUS, "2B": C2B_PLUS, "3A": C3A_PLUS, "3B": C3B_PLUS },
};
