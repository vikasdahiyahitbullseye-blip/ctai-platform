import { describe, expect, it } from "vitest";
import { CURRICULUM } from "../constants";
import { buildQuestions, qHash } from "../../../prisma/content/sync";

const keys = new Set(Object.entries(CURRICULUM).flatMap(([cls, parts]) => Object.entries(parts).flatMap(([part, titles]) => (titles as string[]).map((_, i) => `${cls}-${part}-${i + 1}`))));

describe("content sync", () => {
  const qs = buildQuestions(keys);
  it("gives every question a unique code, none of them in the studio's ST range", () => {
    expect(qs.length).toBeGreaterThan(10000);
    expect(new Set(qs.map((q) => q.code)).size).toBe(qs.length);
    expect(qs.some((q) => q.code.startsWith("ST"))).toBe(false);
  });
  it("builds the same bank every time (codes and hashes are stable)", () => {
    const again = buildQuestions(keys);
    expect(again.map((q) => `${q.code}:${qHash(q)}`)).toEqual(qs.map((q) => `${q.code}:${qHash(q)}`));
  });
});
