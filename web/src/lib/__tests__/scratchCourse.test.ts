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

describe("Coding Lab course", () => {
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

  it("finds chapters with neighbours", () => {
    const r = chapterFor(5, 1)!;
    expect(r.prev).toBeNull();
    expect(r.next?.n).toBe(2);
    expect(chapterFor(8, 14)!.next).toBeNull();
    expect(chapterFor(9, 1)).toBeNull();
  });
});
