// Computer modules: the catalogue of 7 modules × 6 parts, with lessons and tests where they are written.
import { MODULES, OUTLINE } from "./catalogue";
import { F1A, F1B, F2A } from "./fundamentals-1";
import { F2B, F3A, F3B } from "./fundamentals-2";
import { O1A, O1B, O2A, O2B, O3A, O3B } from "./os";
import { X1A, X1B, X2A, X2B, X3A, X3B } from "./office";
import { I1A, I1B, I2A, I2B, I3A, I3B } from "./internet";
import { D1A, D1B, D2A, D2B, D3A, D3B } from "./citizenship";
import { C1A, C1B, C2A, C2B, C3A, C3B } from "./computing";
import { E1A, E1B } from "./emerging-1";
import { E2A, E2B } from "./emerging-2";
import { E3A, E3B } from "./emerging-3";
import { PLUS } from "./plus";
import { MODULE_KEYS, PART_KEYS, partLabel, type CompLesson, type CompModule, type CompUnit, type LessonPlus, type ModuleKey, type PartKey, type PicKey } from "./types";

export { MODULES, MODULE_KEYS, PART_KEYS, partLabel };
export type { CompLesson, CompModule, CompUnit, ModuleKey, PartKey, PicKey };

type Written = Partial<Record<ModuleKey, Partial<Record<PartKey, { lessons: CompLesson[]; test: CompUnit["test"] }>>>>;
const WRITTEN: Written = {
  fundamentals: { "1A": F1A, "1B": F1B, "2A": F2A, "2B": F2B, "3A": F3A, "3B": F3B },
  os: { "1A": O1A, "1B": O1B, "2A": O2A, "2B": O2B, "3A": O3A, "3B": O3B },
  office: { "1A": X1A, "1B": X1B, "2A": X2A, "2B": X2B, "3A": X3A, "3B": X3B },
  internet: { "1A": I1A, "1B": I1B, "2A": I2A, "2B": I2B, "3A": I3A, "3B": I3B },
  citizenship: { "1A": D1A, "1B": D1B, "2A": D2A, "2B": D2B, "3A": D3A, "3B": D3B },
  computing: { "1A": C1A, "1B": C1B, "2A": C2A, "2B": C2B, "3A": C3A, "3B": C3B },
  emerging: { "1A": E1A, "1B": E1B, "2A": E2A, "2B": E2B, "3A": E3A, "3B": E3B },
};

/** A lesson with its second edition applied: extra ideas and steps, the new practice set and the quiz. */
function withPlus(l: CompLesson, plus?: LessonPlus): CompLesson {
  if (!plus) return l;
  const ideas = [...l.ideas];
  // Insert from the highest position down, so earlier positions still count only the original ideas.
  const extra = (plus.ideas ?? []).map((x, k) => ({ x, k, at: x.at ?? l.ideas.length }));
  for (const { x } of extra.sort((a, b) => b.at - a.at || b.k - a.k)) {
    const { at, ...idea } = x;
    ideas.splice(Math.min(at ?? l.ideas.length, l.ideas.length), 0, idea);
  }
  return { ...l, ideas, steps: [...(l.steps ?? []), ...(plus.steps ?? [])], practice: plus.practice, quiz: plus.quiz };
}

export const UNITS: CompUnit[] = MODULE_KEYS.flatMap((m) => PART_KEYS.map((p) => {
  const w = WRITTEN[m]?.[p], plus = PLUS[m]?.[p];
  return { module: m, part: p, ...OUTLINE[m][p], lessons: (w?.lessons ?? []).map((l, i) => withPlus(l, plus?.lessons[i])), test: plus?.test ?? w?.test ?? [] };
}));

/** "fundamentals-1A" ⇄ unit. */
export const unitKey = (u: Pick<CompUnit, "module" | "part">) => `${u.module}-${u.part}`;
export const unitByKey = (key: string) => UNITS.find((u) => unitKey(u) === key) ?? null;
export const moduleOf = (key: ModuleKey) => MODULES.find((m) => m.key === key)!;
export const isModuleKey = (s: string): s is ModuleKey => (MODULE_KEYS as readonly string[]).includes(s);
export const isPartKey = (s: string): s is PartKey => (PART_KEYS as readonly string[]).includes(s);

/** The standard plan: Class 3 → 1-A, 4 → 1-B, 5 → 2-A, 6 → 2-B, 7 → 3-A, 8 → 3-B. */
export const STANDARD_PART: Record<number, PartKey> = { 3: "1A", 4: "1B", 5: "2A", 6: "2B", 7: "3A", 8: "3B" };
export const PLAN_CLASSES = [3, 4, 5, 6, 7, 8] as const;
