// Automatic checking for Kaushal Bodh logbooks: no teacher marking. Each logbook step is checked field by field,
// and the progress report (steps done, quiz, skill areas, band) is worked out from the saved entries.
import type { Field, Project, Skill } from "../../prisma/content/kaushal/types";
import { SKILLS } from "../../prisma/content/kaushal/types";

export type Step = { id: string; title: string; periods: number; skills: Skill[]; fields: Field[]; extra?: "others" | "time" | "think" };

/** The logbook steps of a project: each activity, then learning from others, the time log and Think and answer. */
export function stepsOf(p: Project): Step[] {
  const acts: Step[] = p.activities.map((a, i) => ({ id: `a${i + 1}`, title: `Activity ${i + 1}: ${a.title}`, periods: a.periods, skills: a.skills, fields: a.fields }));
  return [
    ...acts,
    {
      id: "others", title: "What did I learn from others?", periods: 2, skills: ["work", "reflect"], extra: "others", fields: [
        { kind: "text", id: "who", label: "Who did you learn from? (a classmate, an expert, a worker, a family member) Name their work.", min: 4 },
        { kind: "text", id: "what", label: "What did you learn from them, and how did you use it in your project?", min: 12 },
        { kind: "text", id: "respect", label: "What did you notice about the effort and skill of people who do this work every day?", min: 10 },
      ],
    },
    {
      id: "time", title: "What did I do and how long did it take?", periods: 1, skills: ["plan"], extra: "time", fields: [
        { kind: "table", id: "log", label: "List at least four things you did and the time each took.", cols: ["What I did", "Time taken (minutes)"], rows: 4, num: [1] },
        { kind: "text", id: "faster", label: "Which task took longer than you planned? What would you do differently next time?", min: 10 },
      ],
    },
    {
      id: "think", title: "Think and answer", periods: 2, skills: ["reflect", "work"], extra: "think",
      fields: p.think.map((q, i) => ({ kind: "text" as const, id: `t${i + 1}`, label: q, min: 10 })),
    },
  ];
}

/** A field as the browser sees it: no answers or explanations (they come back only with the check). */
export type PublicField = Field extends infer F ? (F extends Field ? Omit<F, "answer" | "why" | "tol"> : never) : never;
export function publicField(f: Field): PublicField {
  const rest: Record<string, unknown> = { ...f };
  delete rest.answer; delete rest.why; delete rest.tol;
  return rest as PublicField;
}

export type FileRef = { id: string; name: string };
export type Data = Record<string, unknown>;
export type FieldResult = { id: string; ok: boolean; msg: string };

const words = (s: string) => s.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const isNum = (s: unknown) => typeof s === "number" ? Number.isFinite(s) : typeof s === "string" && /^-?\d+(\.\d+)?$/.test(s.trim().replace(/,/g, ""));
const toNum = (s: unknown) => Number(String(s).trim().replace(/,/g, ""));

/** True when the text looks like a real answer: enough words, several different words, mostly letters. */
function realText(s: string, min: number) {
  const w = words(s);
  if (w.length < min) return `Write at least ${min} words (you have ${w.length}).`;
  const distinct = new Set(w.map((x) => x.toLowerCase())).size;
  if (distinct < Math.min(min, Math.ceil(w.length / 2))) return "Use your own words. Avoid repeating the same word.";
  const letters = s.replace(/[^\p{L}]/gu, "").length;
  if (letters < s.replace(/\s/g, "").length * 0.6) return "Write your answer in words.";
  if (w.some((x) => x.length > 25)) return "Some words look too long. Check your spelling and spaces.";
  return null;
}

export function checkField(f: Field, v: unknown, data: Data = {}): FieldResult {
  const bad = (msg: string) => ({ id: f.id, ok: false, msg });
  const good = (msg = "Done.") => ({ id: f.id, ok: true, msg });
  switch (f.kind) {
    case "text": {
      const s = typeof v === "string" ? v : "";
      const problem = realText(s, f.min ?? 6);
      if (problem) return bad(problem);
      if (norm(s) === norm(f.label)) return bad("Answer the question instead of copying it.");
      const same = Object.entries(data).some(([k, o]) => k !== f.id && typeof o === "string" && words(o).length >= 4 && norm(o) === norm(s));
      if (same) return bad("This is the same as another answer. Each answer needs its own words.");
      return good();
    }
    case "choice": {
      if (typeof v !== "number" || v < 0 || v >= f.options.length) return bad("Pick one option.");
      if (f.answer != null && v !== f.answer) return bad("Not quite. Think again.");
      return good(f.answer != null && f.why ? `Right! ${f.why}` : "Done.");
    }
    case "number": {
      if (!isNum(v)) return bad("Enter a number.");
      const n = toNum(v);
      if (f.min != null && n < f.min) return bad("That looks too small. Check your work.");
      if (f.max != null && n > f.max) return bad("That looks too large. Check your work.");
      if (f.answer != null && Math.abs(n - f.answer) > (f.tol ?? 0)) return bad("Not quite. Check your working and try again.");
      return good(f.answer != null && f.why ? `Right! ${f.why}` : "Done.");
    }
    case "table": {
      const rows = Array.isArray(v) ? (v as unknown[]).filter((r): r is string[] => Array.isArray(r)) : [];
      const full = rows.filter((r) => f.cols.every((_, j) => typeof r[j] === "string" && r[j].trim().length > 0));
      const badNum = full.find((r) => (f.num ?? []).some((j) => !isNum(r[j])));
      if (badNum) return bad(`The "${f.cols[(f.num ?? []).find((j) => !isNum(badNum[j]))!]}" column needs numbers only.`);
      const distinct = new Set(full.map((r) => norm(r.join(" ")))).size;
      if (distinct < f.rows) return bad(`Fill at least ${f.rows} complete rows, all different (you have ${distinct}).`);
      return good();
    }
    case "checklist": {
      const ticks = Array.isArray(v) ? v : [];
      const n = f.items.filter((_, i) => ticks[i] === true).length;
      return n === f.items.length ? good() : bad(`Tick every item when it is done (${n} of ${f.items.length}).`);
    }
    case "photo": {
      const files = Array.isArray(v) ? v : [];
      return files.length > 0 ? good() : bad("Upload a photo of your work.");
    }
    case "tool": {
      const t = v as { done?: boolean } | undefined;
      return t?.done ? good("Done in the tool.") : bad("Finish this in the tool on this page.");
    }
  }
}

export function checkStep(step: Pick<Step, "fields">, data: Data) {
  const results = step.fields.map((f) => checkField(f, data[f.id], data));
  return { results, ok: results.every((r) => r.ok), done: results.filter((r) => r.ok).length, total: results.length };
}

// ---------- Progress report ----------
export const BANDS = [[90, "Advanced"], [70, "Proficient"], [40, "Developing"], [0, "Beginning"]] as const;
export const bandOf = (pct: number) => BANDS.find(([min]) => pct >= min)![1];
/** The quiz needs this share right for the project to count as complete. */
export const QUIZ_PASS = 0.6;

export type ProjectProgress = {
  steps: number; stepsDone: number; quizBest: number | null; quizTotal: number;
  pct: number; band: string; complete: boolean; skills: Record<Skill, number | null>;
};

/** Progress on one project from the ids of finished steps and the best quiz score. Steps count 80%, the quiz 20%. */
export function projectProgress(p: Project, doneSteps: string[], quizBest: number | null): ProjectProgress {
  const steps = stepsOf(p);
  const done = new Set(doneSteps);
  const stepsDone = steps.filter((s) => done.has(s.id)).length;
  const quizTotal = p.quiz.length;
  const quizShare = quizBest == null ? 0 : quizBest / quizTotal;
  const pct = Math.round((stepsDone / steps.length) * 80 + quizShare * 20);
  const skills = Object.fromEntries(SKILLS.map((k) => {
    const of = steps.filter((s) => s.skills.includes(k));
    return [k, of.length ? Math.round((of.filter((s) => done.has(s.id)).length / of.length) * 100) : null];
  })) as Record<Skill, number | null>;
  return { steps: steps.length, stepsDone, quizBest, quizTotal, pct, band: bandOf(pct), complete: stepsDone === steps.length && quizShare >= QUIZ_PASS, skills };
}
