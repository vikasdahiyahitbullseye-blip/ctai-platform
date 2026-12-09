import { describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { PYTHON_COURSE, levelFor, pyChapterFor, publicExercise, pyPracticeQuestions, gradePyPractice } from "../pythonCourse";
import { codeOnly, failedChecks, firstDifference, friendlyError, normalise, sameOutput } from "../pythonCheck";
import { inputLines } from "../pythonRun";
import { isOpen, testRef } from "../unlocks";

describe("Python Lab course", () => {
  it("has one level for each of Classes 6, 7 and 8", () => {
    expect(PYTHON_COURSE.map((l) => [l.cls, l.level])).toEqual([[6, 1], [7, 2], [8, 3]]);
    expect(levelFor(5)).toBeNull();
    expect(pyChapterFor(7, 3)?.chapter.title).toBe("if and else");
    expect(pyChapterFor(7, 3)?.prev?.n).toBe(2);
    expect(pyChapterFor(6, 99)).toBeNull();
  });

  for (const lv of PYTHON_COURSE) for (const ch of lv.chapters) {
    it(`Class ${lv.cls} chapter ${ch.n} (${ch.title}) is complete and consistent`, () => {
      expect(ch.learn.length).toBeGreaterThanOrEqual(4);
      expect(ch.examples.length).toBeGreaterThanOrEqual(2);
      expect(ch.exercises).toHaveLength(3);
      expect(ch.practice).toHaveLength(8);
      expect(ch.test).toHaveLength(10);
      for (const q of [...ch.practice, ...ch.test]) {
        if (q.type === "mcq") { expect(q.answer).toBeGreaterThanOrEqual(0); expect(q.answer).toBeLessThan(q.options.length); expect(new Set(q.options).size).toBe(q.options.length); }
        expect(q.why.length).toBeGreaterThan(5);
        expect((q.q.match(/`/g) ?? []).length % 2).toBe(0);
      }
      const practiceQs = new Set(ch.practice.map((q) => q.q + (q.code ?? "")));
      for (const q of ch.test) expect(practiceQs.has(q.q + (q.code ?? ""))).toBe(false);
      for (const ex of ch.exercises) {
        expect(ex.tests.length).toBeGreaterThan(0);
        for (const [re] of ex.mustUse ?? []) expect(() => new RegExp(re, "m")).not.toThrow();
        expect(failedChecks(ex.solution, ex.mustUse)).toEqual([]);
        const usesInput = /\binput\s*\(/.test(ex.solution);
        for (const t of ex.tests) expect((t.input?.length ?? 0) > 0).toBe(usesInput);
      }
    });
  }

  it("keeps model answers and practice answers out of what the browser gets", () => {
    const ch = pyChapterFor(8, 5)!.chapter;
    const pub = publicExercise(ch.exercises[0]);
    expect("solution" in pub).toBe(false);
    expect(pub.tests.length).toBe(ch.exercises[0].tests.length);
    const qs = pyPracticeQuestions(ch, 8);
    expect(JSON.stringify(qs)).not.toContain('"answer"');
    expect(JSON.stringify(qs)).not.toContain('"why"');
  });

  it("marks practice answers", () => {
    const ch = pyChapterFor(6, 1)!.chapter;
    const right = ch.practice.map((q) => String(q.answer));
    expect(gradePyPractice(ch, right).score).toBe(8);
    expect(gradePyPractice(ch, ch.practice.map(() => null)).score).toBe(0);
  });
});

describe("Python output checking", () => {
  it("ignores spaces at line ends and blank lines, but not spaces at the start", () => {
    expect(normalise("a  \r\n\n b\n")).toEqual(["a", " b"]);
    expect(sameOutput("Total: 5\n", "Total: 5   \n\n")).toBe(true);
    expect(sameOutput("  *\n ***", "*\n***")).toBe(false);
    expect(sameOutput("a\nb", "a")).toBe(false);
  });

  it("names the first different line", () => {
    expect(firstDifference("1\n2\n3", "1\n2\n4")).toEqual({ line: 3, expected: "3", got: "4" });
    expect(firstDifference("1\n2", "1")).toEqual({ line: 2, expected: "2", got: "(nothing more)" });
    expect(firstDifference("x", "x")).toBeNull();
  });

  it("code checks skip comments and strings", () => {
    expect(codeOnly('print("for ever")  # for loop')).toBe('print("")  ');
    expect(failedChecks('print("for")\n# for i in range(3)', [["\\bfor\\b", "Use a for loop."]])).toEqual(["Use a for loop."]);
    expect(failedChecks("for i in range(3):\n    print(i)", [["\\bfor\\b", "Use a for loop."]])).toEqual([]);
  });

  it("explains errors in plain words", () => {
    const e = friendlyError({ type: "NameError", msg: "name 'scroe' is not defined", line: 3 });
    expect(e.title).toBe("NameError on line 3: name 'scroe' is not defined");
    expect(e.hint).toMatch(/spelling/);
    expect(friendlyError({ type: "Timeout", msg: "", line: null }).title).toBe("Too slow");
  });

  it("turns the Input box into lines", () => {
    expect(inputLines("12\r\n30\n")).toEqual(["12", "30"]);
    expect(inputLines("")).toEqual([]);
    expect(inputLines("a\n\nb")).toEqual(["a", "", "b"]);
  });

  it("Python Lab tests use the sections' test switch", () => {
    const managed = { id: "s", testsAlwaysOpen: false, projectsAlwaysOpen: true };
    expect(isOpen(managed, "PYTHON_TEST", testRef(7, 2), [])).toBe(false);
    expect(isOpen(managed, "PYTHON_TEST", testRef(7, 2), ["7.2"])).toBe(true);
    expect(isOpen({ ...managed, testsAlwaysOpen: true }, "PYTHON_TEST", testRef(7, 2), [])).toBe(true);
  });
});

const python = ["python3", "python"].find((c) => spawnSync(c, ["--version"]).status === 0);
describe.skipIf(!python)("Python Lab content run with real Python", () => {
  it("every model answer passes its tests, every example runs, and every number answer is right", () => {
    const r = spawnSync("npx", ["tsx", "scripts/check-python-lab.ts"], { encoding: "utf8", shell: process.platform === "win32" });
    expect(r.stdout).toMatch(/, 0 problems\./);
  }, 60_000);
});
