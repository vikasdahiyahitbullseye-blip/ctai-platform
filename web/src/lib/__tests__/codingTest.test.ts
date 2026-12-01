import { describe, it, expect } from "vitest";
import type { CodingTestAttempt } from "@prisma/client";
import { deadlineOf, isExpired, parseAnswers, publicTest, summarise, testQuestions, TEST_MINUTES, GRACE_MS } from "../codingTest";
import { gradeList, givenText } from "../codingPractice";

const at = (o: Partial<CodingTestAttempt>): CodingTestAttempt => ({ id: "a", userId: "u", classLevel: 6, chapter: 3, answers: "[]", startedAt: new Date(0), submittedAt: null, score: null, total: 10, late: false, ...o });

describe("coding chapter tests", () => {
  it("times attempts with a minute's grace", () => {
    const a = at({ startedAt: new Date(1_000_000) });
    expect(deadlineOf(a).getTime()).toBe(1_000_000 + TEST_MINUTES * 60_000);
    expect(isExpired(a, new Date(deadlineOf(a).getTime() + GRACE_MS - 1))).toBe(false);
    expect(isExpired(a, new Date(deadlineOf(a).getTime() + GRACE_MS + 1))).toBe(true);
  });

  it("reads saved answers safely", () => {
    expect(parseAnswers("not json", 3)).toEqual([null, null, null]);
    expect(parseAnswers('["1", "", null, 5]', 3)).toEqual(["1", null, null]);
  });

  it("counts the first handed-in attempt, and finds the best and an open one", () => {
    const s = summarise([
      at({ id: "x", submittedAt: new Date(2000), score: 9 }),
      at({ id: "f", submittedAt: new Date(1000), score: 6 }),
      at({ id: "o", startedAt: new Date(), submittedAt: null }),
    ]);
    expect(s.first?.id).toBe("f");
    expect(s.best?.id).toBe("x");
    expect(s.count).toBe(2);
    expect(s.open?.id).toBe("o");
  });

  it("gives full marks for the right answers and none for blanks", () => {
    const qs = testQuestions(7, 6);
    expect(gradeList(qs, qs.map((q) => String(q.answer))).score).toBe(10);
    expect(gradeList(qs, qs.map(() => null)).score).toBe(0);
    expect(givenText(qs[0], null)).toBe("");
  });

  it("never sends test answers to the browser", () => {
    expect(JSON.stringify(publicTest(8, 8))).not.toMatch(/"answer"|"why"/);
  });
});
