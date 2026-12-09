// All Computer practicals, by unit. Each content file holds one module's practicals.
import type { Practical } from "./types";
import { FUNDAMENTALS_PRACTICALS } from "./content/fundamentals";
import { OS_PRACTICALS } from "./content/os";
import { OFFICE_PRACTICALS } from "./content/office";
import { INTERNET_PRACTICALS } from "./content/internet";
import { CITIZENSHIP_PRACTICALS } from "./content/citizenship";
import { COMPUTING_PRACTICALS } from "./content/computing";
import { EMERGING_PRACTICALS } from "./content/emerging";

export * from "./types";

export const PRACTICALS: Practical[] = [
  ...FUNDAMENTALS_PRACTICALS, ...OS_PRACTICALS, ...OFFICE_PRACTICALS,
  ...INTERNET_PRACTICALS, ...CITIZENSHIP_PRACTICALS, ...COMPUTING_PRACTICALS, ...EMERGING_PRACTICALS,
];

export const practicalsFor = (unit: string) => PRACTICALS.filter((p) => p.unit === unit);
export const practicalsForLesson = (unit: string, lesson: number) => PRACTICALS.filter((p) => p.unit === unit && p.lesson === lesson);
export const practicalOf = (unit: string, id: string) => PRACTICALS.find((p) => p.unit === unit && p.id === id);

/** Parses a saved `done` list, keeping only task ids the practical still has. */
export function doneIds(p: Practical, json: string | null | undefined): string[] {
  let raw: unknown = [];
  try { raw = JSON.parse(json ?? "[]"); } catch { raw = []; }
  const ids = new Set(p.tasks.map((t) => t.id));
  return Array.isArray(raw) ? [...new Set(raw.filter((x): x is string => typeof x === "string" && ids.has(x)))] : [];
}
