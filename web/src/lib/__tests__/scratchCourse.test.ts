import { describe, it, expect } from "vitest";
// @ts-expect-error — scratchblocks ships no types for its syntax module
import { parse } from "scratchblocks/syntax/index.js";
import { SCRATCH_COURSE, chapterFor } from "../../../prisma/content/scratch";

type Node = { info?: { category?: string; selector?: string }; children?: Node[]; scripts?: Node[]; blocks?: Node[]; isBlock?: boolean };

/** Every block in a parsed document, including blocks nested in inputs and C-blocks. */
function blocksOf(n: unknown, out: Node[] = []): Node[] {
  if (!n || typeof n !== "object") return out;
  const node = n as Node & Record<string, unknown>;
  if (node.isBlock) out.push(node);
  for (const k of ["scripts", "blocks", "children"] as const) for (const c of (node[k] as unknown[] | undefined) ?? []) blocksOf(c, out);
  return out;
}

describe("Scratch Lab course", () => {
  it("has the document's classes and chapter counts", () => {
    expect(SCRATCH_COURSE.map((c) => [c.cls, c.chapters.length])).toEqual([[3, 12], [4, 12], [5, 14], [6, 14], [7, 14], [8, 14]]);
    for (const c of SCRATCH_COURSE) expect(c.chapters.map((ch) => ch.n)).toEqual(c.chapters.map((_, i) => i + 1));
  });

  it("every chapter has theory, an activity, a task and a check", () => {
    for (const c of SCRATCH_COURSE) for (const ch of c.chapters) {
      const where = `Class ${c.cls} ch ${ch.n}`;
      expect(ch.learn.length, where).toBeGreaterThanOrEqual(2);
      expect(ch.points.length, where).toBeGreaterThanOrEqual(2);
      expect(ch.tryIt.length, where).toBeGreaterThanOrEqual(2);
      expect(ch.check.length, where).toBeGreaterThanOrEqual(1);
      expect(ch.words.length, where).toBeGreaterThanOrEqual(1);
      expect(ch.guided && ch.task && ch.goal && ch.concepts, where).toBeTruthy();
    }
  });

  it("every block example is real Scratch 3 blocks", () => {
    let n = 0;
    for (const c of SCRATCH_COURSE) for (const ch of c.chapters) for (const ex of ch.code ?? []) {
      const blocks = blocksOf(parse(ex.blocks, { languages: ["en"] }));
      expect(blocks.length, `Class ${c.cls} ch ${ch.n}`).toBeGreaterThan(0);
      const bad = blocks.filter((b) => b.info?.category === "obsolete" || !b.info?.category).map((b) => JSON.stringify(b.info));
      expect(bad, `Class ${c.cls} ch ${ch.n}: ${ex.caption}`).toEqual([]);
      n++;
    }
    expect(n).toBeGreaterThan(50);
  });

  it("every chapter has theory with real Scratch 3 blocks", () => {
    for (const c of SCRATCH_COURSE) for (const ch of c.chapters) {
      const where = `Class ${c.cls} ch ${ch.n}`;
      const t = ch.theory;
      expect(t, where).toBeTruthy();
      if (!t) continue;
      expect(t.ideas.length, where).toBeGreaterThanOrEqual(2);
      expect(t.steps.length, where).toBeGreaterThanOrEqual(5);
      expect(t.palette.length, where).toBeGreaterThanOrEqual(2);
      expect(t.mistakes.length, where).toBeGreaterThanOrEqual(2);
      const scripts = [...t.ideas.map((s) => s.blocks), ...t.steps.map((s) => s.blocks), ...t.palette.map((p) => p.block)].filter(Boolean) as string[];
      for (const code of scripts) {
        const blocks = blocksOf(parse(code, { languages: ["en"] }));
        expect(blocks.length, `${where}: ${code}`).toBeGreaterThan(0);
        const bad = blocks.filter((b) => b.info?.category === "obsolete" || !b.info?.category).map((b) => JSON.stringify(b.info));
        expect(bad, `${where}: ${code}`).toEqual([]);
      }
    }
  });

  it("finds chapters with neighbours", () => {
    const r = chapterFor(5, 1)!;
    expect(r.prev).toBeNull();
    expect(r.next?.n).toBe(2);
    expect(chapterFor(8, 14)!.next).toBeNull();
    expect(chapterFor(9, 1)).toBeNull();
  });
});

import { PRACTICE } from "../../../prisma/content/scratch/practice";

describe("Scratch Lab practice questions", () => {
  it("every chapter has at least 8 well-formed questions", () => {
    let total = 0;
    for (const c of SCRATCH_COURSE) for (const ch of c.chapters) {
      const qs = PRACTICE[c.cls]?.[ch.n] ?? [];
      const where = `Class ${c.cls} ch ${ch.n}`;
      expect(qs.length, where).toBeGreaterThanOrEqual(8);
      expect(new Set(qs.map((q) => q.q + (q.code ?? ""))).size, `${where}: duplicate question`).toBe(qs.length);
      for (const q of qs) {
        expect(q.q.trim() && q.why.trim(), where).toBeTruthy();
        if (q.type === "mcq") {
          expect(q.options.length, `${where}: ${q.q}`).toBeGreaterThanOrEqual(2);
          expect(new Set(q.options).size, `${where}: ${q.q}`).toBe(q.options.length);
          expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${where}: ${q.q}`).toBe(true);
        }
        if (q.type === "num") expect(Number.isFinite(q.answer), `${where}: ${q.q}`).toBe(true);
        if (q.code) {
          const bad = blocksOf(parse(q.code, { languages: ["en"] })).filter((b) => b.info?.category === "obsolete" || !b.info?.category);
          expect(bad.map((b) => JSON.stringify(b.info)), `${where}: ${q.q}`).toEqual([]);
        }
        total++;
      }
    }
    expect(total).toBe(640);
  });
});

import { TESTS } from "../../../prisma/content/scratch/tests";

describe("Scratch Lab chapter tests", () => {
  it("every chapter has a 10-question test, well formed and different from its practice", () => {
    let total = 0;
    for (const c of SCRATCH_COURSE) for (const ch of c.chapters) {
      const qs = TESTS[c.cls]?.[ch.n] ?? [];
      const where = `Class ${c.cls} ch ${ch.n} test`;
      expect(qs.length, where).toBe(10);
      const practice = new Set((PRACTICE[c.cls]?.[ch.n] ?? []).map((q) => q.q + (q.code ?? "")));
      expect(new Set(qs.map((q) => q.q + (q.code ?? ""))).size, `${where}: duplicate`).toBe(10);
      for (const q of qs) {
        expect(practice.has(q.q + (q.code ?? "")), `${where}: same as practice: ${q.q}`).toBe(false);
        expect(q.q.trim() && q.why.trim(), where).toBeTruthy();
        if (q.type === "mcq") {
          expect(new Set(q.options).size, `${where}: ${q.q}`).toBe(q.options.length);
          expect(q.options.length >= 2 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${where}: ${q.q}`).toBe(true);
        }
        if (q.type === "num") expect(Number.isFinite(q.answer), `${where}: ${q.q}`).toBe(true);
        if (q.code) {
          const bad = blocksOf(parse(q.code, { languages: ["en"] })).filter((b) => b.info?.category === "obsolete" || !b.info?.category);
          expect(bad.map((b) => JSON.stringify(b.info)), `${where}: ${q.q}`).toEqual([]);
        }
        total++;
      }
    }
    expect(total).toBe(800);
  });
});
