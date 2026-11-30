import { describe, expect, it } from "vitest";
import { chapterState, masteryNeeds, suggestChapter, startLevel, RULES } from "../chapterMastery";
import { roundTarget } from "../attempts";
import type { Evidence } from "../mastery";

let t = 0;
/** n answers at a difficulty, right or wrong, spread over `rounds` attempts (newest last). */
const answers = (n: number, difficulty: number, correct: boolean | ((i: number) => boolean), rounds = 2): Evidence[] =>
  Array.from({ length: n }, (_, i) => ({ correct: typeof correct === "function" ? correct(i) : correct, difficulty, at: new Date(2026, 0, 1, 0, 0, ++t), attemptId: `r${i % rounds}` }));

describe("chapter mastery", () => {
  it("a new chapter starts at Easy and is not mastered", () => {
    const s = chapterState([]);
    expect(s).toMatchObject({ answered: 0, level: 1, mastered: false, stars: 0 });
    expect(masteryNeeds(s)[0]).toMatch(/answer 12 more questions/);
  });

  it("all-easy right answers move the level up but are not mastery", () => {
    const s = chapterState(answers(15, 1, true));
    expect(s.score).toBe(100);
    expect(s.level).toBe(3);
    expect(s.mastered).toBe(false); // no Hard questions answered yet
    expect(masteryNeeds(s).join(" ")).toMatch(/4 more Hard questions/);
  });

  it("strong work including Hard questions is mastery (3 stars)", () => {
    const s = chapterState([...answers(8, 2, true), ...answers(6, 3, (i) => i !== 0)]);
    expect(s.hardRight).toBe(5);
    expect(s.mastered).toBe(true);
    expect(s.stars).toBe(3);
    expect(masteryNeeds(s)).toEqual([]);
  });

  it("needs two rounds, enough answers and a high score", () => {
    expect(chapterState([...answers(8, 2, true, 1), ...answers(6, 3, true, 1)]).mastered).toBe(false); // one round
    expect(chapterState(answers(10, 3, true)).mastered).toBe(false); // fewer than 12 answers
    expect(chapterState([...answers(8, 2, (i) => i % 2 === 0), ...answers(6, 3, true)]).mastered).toBe(false); // score too low
  });

  it("levels follow the score", () => {
    expect(startLevel(answers(10, 2, (i) => i % 2 === 0))).toBe(1); // 50%
    expect(startLevel(answers(10, 2, (i) => i % 3 !== 0))).toBe(2); // ~66%
    expect(startLevel(answers(10, 2, true))).toBe(3);
    expect(startLevel(answers(4, 2, true))).toBe(1); // too few answers to move up
    expect(RULES.mediumAt).toBeLessThan(RULES.hardAt);
  });
});

describe("suggested chapter", () => {
  const mastered = chapterState([...answers(8, 2, true), ...answers(6, 3, true)]);
  const learning = chapterState(answers(6, 1, (i) => i % 2 === 0));
  const fresh = chapterState([]);
  const ch = (id: string, state = fresh, available = true) => ({ id, state, available });

  it("starts at the first chapter for a new student", () => {
    expect(suggestChapter([ch("a"), ch("b")], [])).toMatchObject({ chapter: { id: "a" }, reason: "start" });
  });

  it("keeps the student in the chapter they are working on until it is mastered", () => {
    const s = suggestChapter([ch("a", mastered), ch("b", learning), ch("c")], [{ chapterId: "b" }, { chapterId: "b" }]);
    expect(s).toMatchObject({ chapter: { id: "b" }, reason: "continue" });
  });

  it("suggests the next chapter once the current one is mastered, skipping mastered and empty ones", () => {
    const s = suggestChapter([ch("a", mastered), ch("b", mastered), ch("c", fresh, false), ch("d")], [{ chapterId: "a" }, { chapterId: "a" }]);
    expect(s).toMatchObject({ chapter: { id: "d" }, reason: "advance", mastered: { id: "a" } });
  });

  it("goes back to an earlier unmastered chapter after the last one, and stops when all are mastered", () => {
    expect(suggestChapter([ch("a"), ch("b", mastered)], [{ chapterId: "b" }])).toMatchObject({ chapter: { id: "a" }, reason: "advance" });
    expect(suggestChapter([ch("a", mastered), ch("b", mastered)], [{ chapterId: "b" }])).toBeNull();
  });

  it("uses where most recent answers are, so one stray answer elsewhere does not move the suggestion", () => {
    const recent = [{ chapterId: "c" }, { chapterId: "b" }, { chapterId: "b" }, { chapterId: "b" }];
    expect(suggestChapter([ch("a"), ch("b", learning), ch("c")], recent)?.chapter.id).toBe("b");
  });
});

describe("difficulty inside a round", () => {
  it("starts at the level and moves on runs of two", () => {
    expect(roundTarget(2, [])).toBe(2);
    expect(roundTarget(2, [true, true])).toBe(3);
    expect(roundTarget(3, [true, true, true, true])).toBe(3);
    expect(roundTarget(2, [false, false])).toBe(1);
    expect(roundTarget(2, [true, false, true, false])).toBe(2);
    expect(roundTarget(1, [true, null, true])).toBe(2); // a skip does not break the run
  });
});
