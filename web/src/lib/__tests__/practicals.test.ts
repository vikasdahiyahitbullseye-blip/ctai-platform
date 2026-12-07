import { describe, expect, it } from "vitest";
import { UNITS, unitKey } from "../../../prisma/content/computer";
import { PRACTICALS, doneIds, practicalOf } from "../practicals";
import { APP_KEYS } from "../practicals/types";

const units = new Map(UNITS.map((u) => [unitKey(u), u]));

describe("computer practicals", () => {
  it("have unique ids within each unit", () => {
    const seen = new Set<string>();
    for (const p of PRACTICALS) {
      const k = `${p.unit}/${p.id}`;
      expect(seen.has(k), k).toBe(false);
      seen.add(k);
    }
  });

  it("point at a real unit and lesson and a known app", () => {
    for (const p of PRACTICALS) {
      const u = units.get(p.unit);
      expect(u, p.id).toBeTruthy();
      expect(p.lesson >= 1 && p.lesson <= u!.lessons.length, p.id).toBe(true);
      expect(APP_KEYS).toContain(p.app);
    }
  });

  it("have at least 3 tasks with unique ids and text", () => {
    for (const p of PRACTICALS) {
      expect(p.tasks.length, p.id).toBeGreaterThanOrEqual(3);
      expect(new Set(p.tasks.map((t) => t.id)).size, p.id).toBe(p.tasks.length);
      for (const t of p.tasks) expect(t.text.length, `${p.id}/${t.id}`).toBeGreaterThan(8);
    }
  });

  it("only count saved task ids that exist", () => {
    const p = PRACTICALS[0];
    expect(practicalOf(p.unit, p.id)).toBe(p);
    expect(doneIds(p, JSON.stringify([p.tasks[0].id, "nope"]))).toEqual([p.tasks[0].id]);
    expect(doneIds(p, "not json")).toEqual([]);
  });
});

describe("practical screenshots", () => {
  it("exist for every practical, with files on disk", async () => {
    const { SHOTS } = await import("../practicals/shots");
    const fs = await import("fs");
    for (const p of PRACTICALS) {
      const s = SHOTS[`${p.unit}/${p.id}`];
      expect(s, p.id).toBeTruthy();
      for (const k of Object.keys(s!)) expect(fs.existsSync(`public/practicals/${p.unit}/${p.id}-${k}.webp`), `${p.id}-${k}`).toBe(true);
    }
  });
});
