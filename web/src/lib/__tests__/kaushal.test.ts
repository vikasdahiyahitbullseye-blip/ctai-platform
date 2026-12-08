import { describe, expect, it } from "vitest";
import { PROJECTS, projectKey, PARTS, GRADES } from "../../../prisma/content/kaushal";
import { checkField, checkStep, projectProgress, stepsOf } from "../kaushalCheck";
import { isCorrect } from "../codingPractice";

describe("Kaushal Bodh content", () => {
  it("has two projects per kind of work for each of Classes 6–8", () => {
    expect(PROJECTS.length).toBe(18);
    for (const g of GRADES) for (const part of PARTS) expect(PROJECTS.filter((p) => p.grade === g && p.part === part).length, `${g} ${part}`).toBe(2);
    expect(new Set(PROJECTS.map(projectKey)).size).toBe(18);
  });

  it("projects are complete: activities, fields, quiz and reflection", () => {
    for (const p of PROJECTS) {
      const k = projectKey(p);
      expect(p.activities.length, k).toBeGreaterThanOrEqual(5);
      expect(p.quiz.length, k).toBe(10);
      expect(p.think.length, k).toBeGreaterThanOrEqual(3);
      expect(p.goals.length && p.materials.length && p.safety.length && p.words.length, k).toBeTruthy();
      for (const a of p.activities) {
        expect(a.fields.length, `${k} ${a.title}`).toBeGreaterThan(0);
        expect(new Set(a.fields.map((f) => f.id)).size, `${k} ${a.title}`).toBe(a.fields.length);
        for (const f of a.fields) {
          if (f.kind === "choice" && f.answer != null) expect(f.answer < f.options.length, `${k} ${f.id}`).toBe(true);
          if (f.kind === "number" && f.answer != null) {
            expect(f.min == null || f.answer >= f.min, `${k} ${f.id}`).toBe(true);
            expect(checkField(f, String(f.answer)).ok, `${k} ${f.id}`).toBe(true);
          }
        }
      }
      for (const q of p.quiz) {
        if (q.type === "mcq") expect(q.answer < q.options.length, `${k} ${q.q}`).toBe(true);
        const right = q.type === "mcq" ? String(q.answer) : q.type === "tf" ? String(q.answer) : String(q.answer);
        expect(isCorrect(q, right), `${k} ${q.q}`).toBe(true);
      }
    }
  });
});

describe("automatic logbook checking", () => {
  it("text needs enough real words and no copying", () => {
    const f = { kind: "text" as const, id: "a", label: "What did you learn?", min: 6 };
    expect(checkField(f, "ok").ok).toBe(false);
    expect(checkField(f, "aaa aaa aaa aaa aaa aaa aaa").ok).toBe(false);
    expect(checkField(f, "I learnt that mulch keeps the soil moist").ok).toBe(true);
    expect(checkField(f, "I learnt that mulch keeps the soil moist", { b: "I learnt that mulch keeps the soil moist" }).ok).toBe(false);
  });
  it("tables need distinct complete rows and numbers where asked", () => {
    const f = { kind: "table" as const, id: "t", label: "", cols: ["Day", "Litres"], rows: 2, num: [1] };
    expect(checkField(f, [["Mon", "3"], ["Mon", "3"]]).ok).toBe(false);
    expect(checkField(f, [["Mon", "three"], ["Tue", "4"]]).ok).toBe(false);
    expect(checkField(f, [["Mon", "3"], ["Tue", "4"]]).ok).toBe(true);
  });
  it("choices, numbers, checklists, photos and tools", () => {
    expect(checkField({ kind: "choice", id: "c", label: "", options: ["a", "b"], answer: 1 }, 0).ok).toBe(false);
    expect(checkField({ kind: "choice", id: "c", label: "", options: ["a", "b"], answer: 1 }, 1).ok).toBe(true);
    expect(checkField({ kind: "number", id: "n", label: "", answer: 30 }, "30").ok).toBe(true);
    expect(checkField({ kind: "number", id: "n", label: "", min: 1 }, "0").ok).toBe(false);
    expect(checkField({ kind: "checklist", id: "l", label: "", items: ["x", "y"] }, [true, false]).ok).toBe(false);
    expect(checkField({ kind: "photo", id: "p", label: "" }, [{ id: "f", name: "a.jpg" }]).ok).toBe(true);
    expect(checkField({ kind: "tool", id: "x", label: "", tool: "circuit" }, { done: true }).ok).toBe(true);
  });
  it("progress counts steps and the quiz", () => {
    const p = PROJECTS[0];
    const steps = stepsOf(p);
    expect(steps.at(-1)!.id).toBe("think");
    expect(projectProgress(p, [], null).pct).toBe(0);
    const all = projectProgress(p, steps.map((s) => s.id), 10);
    expect(all.pct).toBe(100);
    expect(all.complete).toBe(true);
    expect(projectProgress(p, steps.map((s) => s.id), 5).complete).toBe(false);
    expect(checkStep(steps.at(-1)!, {}).ok).toBe(false);
  });
});

describe("Kaushal Bodh slides", () => {
  it("builds a deck for every project", async () => {
    const { buildKaushalDeck } = await import("../kaushalSlides");
    for (const p of PROJECTS) {
      const { buffer } = await buildKaushalDeck(projectKey(p));
      expect(buffer.subarray(0, 2).toString("latin1"), projectKey(p)).toBe("PK");
    }
  }, 60_000);
});
