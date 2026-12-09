import { describe, it, expect } from "vitest";
import { PLUS } from "../../../prisma/content/computer/plus";
import { MODULES, MODULE_KEYS, PART_KEYS, STANDARD_PART, UNITS, unitByKey, unitKey } from "../../../prisma/content/computer";
import type { PracticeQ } from "../../../prisma/content/computer/types";

function wellFormed(q: PracticeQ, where: string) {
  expect(q.q.trim().length, where).toBeGreaterThan(5);
  expect(q.why.trim().length, `${where}: needs an explanation`).toBeGreaterThan(5);
  if (q.type === "mcq") {
    expect(q.options.length, where).toBeGreaterThanOrEqual(3);
    expect(new Set(q.options).size, `${where}: duplicate options`).toBe(q.options.length);
    expect(q.answer >= 0 && q.answer < q.options.length, where).toBe(true);
  }
  if (q.type === "num") expect(Number.isFinite(q.answer), where).toBe(true);
}

describe("Computer modules catalogue", () => {
  it("has 7 modules × 6 parts, each with an outline", () => {
    expect(MODULES.map((m) => m.key)).toEqual([...MODULE_KEYS]);
    expect(UNITS.length).toBe(42);
    for (const u of UNITS) {
      expect(u.title && u.summary, unitKey(u)).toBeTruthy();
      expect(u.topics.length, unitKey(u)).toBeGreaterThanOrEqual(3);
    }
    expect(new Set(UNITS.map(unitKey)).size).toBe(42);
    expect(unitByKey("fundamentals-1A")?.title).toBe("Meet the computer");
    expect(unitByKey("nope-1A")).toBeNull();
  });

  it("standard plan maps Classes 3–8 to the six parts in order", () => {
    expect([3, 4, 5, 6, 7, 8].map((c) => STANDARD_PART[c])).toEqual([...PART_KEYS]);
  });

  it("every unit is written and has full lessons, practice and a different unit test", () => {
    const written = UNITS.filter((u) => u.lessons.length);
    expect(written.length).toBe(UNITS.length);
    expect(written.length).toBe(42);
    for (const u of written) {
      const where = unitKey(u);
      expect(u.lessons.length, where).toBeGreaterThanOrEqual(3);
      // Second edition (in PLUS, or written in that shape): 15 practice + a 10-question one-at-a-time test per lesson; otherwise the first edition's 8.
      const second = !!PLUS[u.module]?.[u.part] || u.lessons.every((l) => l.quiz);
      const perLesson = second ? 15 : 8;
      const practiceTexts = new Set<string>();
      u.lessons.forEach((l, i) => {
        const w = `${where} L${i + 1}`;
        expect(l.ideas.length, w).toBeGreaterThanOrEqual(1);
        expect(l.words.length, w).toBeGreaterThanOrEqual(3);
        expect(l.activity.items.length, w).toBeGreaterThanOrEqual(2);
        expect(l.practice.length, w).toBe(perLesson);
        expect(new Set(l.practice.map((q) => q.q)).size, `${w}: repeated question`).toBe(perLesson);
        l.practice.forEach((q, j) => { wellFormed(q, `${w} Q${j + 1}`); practiceTexts.add(q.q); });
        if (second) {
          expect(l.quiz?.length, `${w}: quiz`).toBe(10);
          l.quiz!.forEach((q, j) => {
            wellFormed(q, `${w} quiz Q${j + 1}`);
            expect(practiceTexts.has(q.q), `${w} quiz Q${j + 1} repeats a practice question`).toBe(false);
          });
          expect(new Set(l.quiz!.map((q) => q.q)).size, `${w}: repeated quiz question`).toBe(10);
        }
        for (const s of l.ideas) if (s.table) for (const r of s.table) expect(r.length, `${w}: table row width`).toBe(s.table[0].length);
      });
      expect(u.test.length, where).toBe(10);
      u.test.forEach((q, j) => {
        wellFormed(q, `${where} test Q${j + 1}`);
        expect(practiceTexts.has(q.q), `${where} test Q${j + 1} repeats a practice question`).toBe(false);
        for (const l of u.lessons) expect(l.quiz?.some((x) => x.q === q.q) ?? false, `${where} test Q${j + 1} repeats a quiz question`).toBe(false);
      });
    }
  });
});
