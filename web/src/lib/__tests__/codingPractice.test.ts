import { describe, it, expect } from "vitest";
import { grade, isCorrect, optionOrder, parseNumber, publicQuestions } from "../codingPractice";
import { PRACTICE } from "../../../prisma/content/scratch/practice";
import { mcq, num, tf } from "../../../prisma/content/scratch/practice/types";

describe("coding practice grading", () => {
  it("reads typed numbers", () => {
    expect(parseNumber(" 5,050 ")).toBe(5050);
    expect(parseNumber("−40")).toBe(-40);
    expect(parseNumber("-0.5")).toBe(-0.5);
    expect(parseNumber("12abc")).toBeNull();
    expect(parseNumber("")).toBeNull();
  });

  it("marks each type", () => {
    expect(isCorrect(num("q", 12, "w"), "12")).toBe(true);
    expect(isCorrect(num("q", 12, "w"), "12.0")).toBe(true);
    expect(isCorrect(num("q", 12, "w"), "13")).toBe(false);
    expect(isCorrect(tf("q", false, "w"), "false")).toBe(true);
    expect(isCorrect(tf("q", false, "w"), "true")).toBe(false);
    expect(isCorrect(mcq("q", ["a", "b"], 1, "w"), "1")).toBe(true);
    expect(isCorrect(mcq("q", ["a", "b"], 1, "w"), "0")).toBe(false);
    expect(isCorrect(mcq("q", ["a", "b"], 1, "w"), null)).toBe(false);
  });

  it("shuffles long option lists the same way every time, and keeps short ones", () => {
    const q = mcq("Which?", ["a", "b", "c", "d"], 0, "w") as Parameters<typeof optionOrder>[0];
    const o = optionOrder(q, "k");
    expect([...o].sort()).toEqual([0, 1, 2, 3]);
    expect(optionOrder(q, "k")).toEqual(o);
    expect(optionOrder(mcq("Yes?", ["Yes", "No"], 0, "w") as Parameters<typeof optionOrder>[0], "k")).toEqual([0, 1]);
  });

  it("spreads the right answers across positions once shuffled", () => {
    const pos = [0, 0, 0, 0];
    for (const [cls, chapters] of Object.entries(PRACTICE)) for (const [n, qs] of Object.entries(chapters)) {
      const pub = publicQuestions(Number(cls), Number(n));
      qs.forEach((q, i) => { if (q.type === "mcq" && q.options.length === 4) pos[pub[i].options!.findIndex((o) => o.value === q.answer)]++; });
    }
    const total = pos.reduce((a, b) => a + b, 0);
    for (const p of pos) expect(p / total).toBeGreaterThan(0.15);
  });

  it("never sends answers or explanations to the browser", () => {
    const json = JSON.stringify(publicQuestions(6, 3));
    expect(json).not.toMatch(/"answer"|"why"/);
  });

  it("grades a whole chapter", () => {
    const qs = PRACTICE[3][5];
    const right = qs.map((q) => (q.type === "mcq" ? String(q.answer) : String(q.answer)));
    expect(grade(3, 5, right).score).toBe(qs.length);
    const r = grade(3, 5, qs.map(() => null));
    expect(r.score).toBe(0);
    expect(r.checked.every((c) => !c.answered && c.answerText && c.why)).toBe(true);
  });
});
