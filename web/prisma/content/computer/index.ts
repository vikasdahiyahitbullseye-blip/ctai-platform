// Computer modules: the catalogue of 6 modules × 6 parts, with lessons and tests where they are written.
import { MODULES, OUTLINE } from "./catalogue";
import { F1A, F1B, F2A } from "./fundamentals-1";
import { F2B, F3A, F3B } from "./fundamentals-2";
import { MODULE_KEYS, PART_KEYS, partLabel, type CompLesson, type CompModule, type CompUnit, type ModuleKey, type PartKey, type PicKey } from "./types";

export { MODULES, MODULE_KEYS, PART_KEYS, partLabel };
export type { CompLesson, CompModule, CompUnit, ModuleKey, PartKey, PicKey };

type Written = Partial<Record<ModuleKey, Partial<Record<PartKey, { lessons: CompLesson[]; test: CompUnit["test"] }>>>>;
const WRITTEN: Written = {
  fundamentals: { "1A": F1A, "1B": F1B, "2A": F2A, "2B": F2B, "3A": F3A, "3B": F3B },
};

export const UNITS: CompUnit[] = MODULE_KEYS.flatMap((m) => PART_KEYS.map((p) => ({
  module: m, part: p, ...OUTLINE[m][p], lessons: WRITTEN[m]?.[p]?.lessons ?? [], test: WRITTEN[m]?.[p]?.test ?? [],
})));

/** "fundamentals-1A" ⇄ unit. */
export const unitKey = (u: Pick<CompUnit, "module" | "part">) => `${u.module}-${u.part}`;
export const unitByKey = (key: string) => UNITS.find((u) => unitKey(u) === key) ?? null;
export const moduleOf = (key: ModuleKey) => MODULES.find((m) => m.key === key)!;
export const isModuleKey = (s: string): s is ModuleKey => (MODULE_KEYS as readonly string[]).includes(s);
export const isPartKey = (s: string): s is PartKey => (PART_KEYS as readonly string[]).includes(s);

/** The standard plan: Class 3 → 1-A, 4 → 1-B, 5 → 2-A, 6 → 2-B, 7 → 3-A, 8 → 3-B. */
export const STANDARD_PART: Record<number, PartKey> = { 3: "1A", 4: "1B", 5: "2A", 6: "2B", 7: "3A", 8: "3B" };
export const PLAN_CLASSES = [3, 4, 5, 6, 7, 8] as const;
