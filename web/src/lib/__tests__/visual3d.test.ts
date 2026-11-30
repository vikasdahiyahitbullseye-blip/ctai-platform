import { describe, expect, it } from "vitest";
import { VISUALS } from "../visuals";
import { checkVisual } from "../visual3d";
import { HELPBOOK } from "../../../prisma/content/helpbook";
import { cbseQuestions } from "../../../prisma/content/cbse";

const codes = new Set([
  ...HELPBOOK.map((r) => `HB-${r.c}-CT-${String(r.ch).padStart(2, "0")}-${r.label}`),
  ...cbseQuestions().map((q) => q.code),
]);

describe("3-D explanations", () => {
  it("are attached to real questions", () => {
    expect(Object.keys(VISUALS).length).toBeGreaterThanOrEqual(25);
    for (const code of Object.keys(VISUALS)) expect(codes.has(code), code).toBe(true);
  });
  it("are well formed: steps with words, unique ids, panels hinged to panels that exist", () => {
    for (const [code, v] of Object.entries(VISUALS)) expect(checkVisual(v), code).toEqual([]);
  });
  it("have 3 to 8 steps each", () => {
    for (const [code, v] of Object.entries(VISUALS)) {
      expect(v.steps.length, code).toBeGreaterThanOrEqual(3);
      expect(v.steps.length, code).toBeLessThanOrEqual(8);
    }
  });
});
