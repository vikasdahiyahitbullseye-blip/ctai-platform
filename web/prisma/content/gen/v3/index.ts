// Balanced top-up of the live question bank (see core.ts). For each chapter it looks at what the live bank already
// has and adds questions until:
//   • Easy, Medium and Hard have the same number of questions (at least 40 each, so 120+ per chapter);
//   • every skill of the chapter has its equal share (CT: the four CBSE skills; AI: AI concepts, data, ethics);
//   • True/False, Fill-in-the-blank and Numeric questions each reach a minimum (the rest are 4-option MCQs, as in
//     the CBSE handbooks);
//   • at least 45% of the chapter's questions have a picture (40% in AI chapters).
import { kindFits } from "./cbseKinds";
import type { SeedQuestion } from "../../types";
import { R } from "../util";
import { type D, type Engine, type QType, type Theme, render, supports } from "./core";
import { themes } from "./themes";
import { PATTERN_ENGINES } from "./pattern";
import { ABSTRACT_ENGINES } from "./abstract";
import { DECOMP_ENGINES } from "./decompose";
import { ALGO_ENGINES } from "./algorithm";
import { AI_ENGINES, aiShort } from "./ai";
import { KIND_ENGINES } from "./kinds";
import prevCounts from "./prevCounts.json";

export const ENGINES: Engine[] = [...PATTERN_ENGINES, ...ABSTRACT_ENGINES, ...DECOMP_ENGINES, ...ALGO_ENGINES, ...AI_ENGINES, ...KIND_ENGINES];
export const CT_SKILLS = ["ABSTRACT", "PATTERN", "DECOMPOSITION", "ALGORITHMIC"];
export const AI_SKILLS = ["AI_CONCEPT", "DATA", "ETHICS"];
export const MIN_PER_LEVEL = 40;
export const TYPE_MIN: Record<string, number> = { TRUE_FALSE: 16, FILL_BLANK: 16, NUMERIC: 14 };
export const PIC_SHARE: Record<"CT" | "AI", number> = { CT: 0.45, AI: 0.4 };
export const SHORT_MIN = 10;
/** Every filter choice (type, picture, skill) of a chapter should offer at least this many questions. */
export const FILTER_MIN = 12;

export type ChapterStats = { d: Record<number, number>; skills: Record<string, number>; types: Record<string, number>; pics: number; short: number };

const norm = (x: string) => x.toLowerCase().replace(/\*\*|`/g, "").replace(/\s+/g, " ").trim();

function hash(s: string) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

export const enginesFor = (t: Theme, skill?: string) => // the original v3 engines (the CBSE-kind engines are picked by fittingEngines)
  ENGINES.filter((e) => !e.at && (e.part ?? "CT") === t.part && (!skill || e.skill === skill) && (e.tags.includes("any") || e.tags.some((x) => t.tags.includes(x))) && (e.min ?? 0) <= t.cls && (e.max ?? 99) >= t.cls);

/** Questions per chapter in the live bank before generated questions were limited to the CBSE kinds; no chapter may
 * end up with fewer (the strict kind rule removes questions, new CBSE-kind engines make up for them). */
export const PREV_COUNTS: Record<string, number> = prevCounts;

/** The engines whose kind of question this chapter's CBSE handbook asks (cbseKinds.ts). */
export const fittingEngines = (t: Theme) => ENGINES.filter((e) => (e.part ?? "CT") === t.part && (e.min ?? 0) <= t.cls && (e.max ?? 99) >= t.cls && kindFits(e.id, t.cls, t.part, t.ch));

/** New questions for every chapter, given what each chapter already has (`have`, keyed "<class>-<part>-<chapter>"). */
export function generateBalanced(have: Record<string, ChapterStats>): Record<number, SeedQuestion[]> {
  const out: Record<number, SeedQuestion[]> = {};
  for (const t of themes()) {
    const st: ChapterStats = structuredClone(have[t.key] ?? { d: {}, skills: {}, types: {}, pics: 0, short: 0 });
    const fit = fittingEngines(t);
    if (!fit.length) continue;
    const allSkills = t.part === "AI" ? AI_SKILLS : CT_SKILLS;
    // only the skills the fitting engines practise can be balanced
    const skills = allSkills.filter((s) => fit.some((e) => e.skill === s));
    const haveNow = [1, 2, 3].reduce((a, d) => a + (st.d[d] ?? 0), 0) + (st.short ?? 0);
    const floor = Math.ceil(Math.max(0, (PREV_COUNTS[t.key] ?? 0) - (st.short ?? 0) - (t.part === "AI" ? Math.max(0, SHORT_MIN + 2 - (st.short ?? 0)) : 0)) / 3);
    const level = Math.max(MIN_PER_LEVEL, floor, ...[1, 2, 3].map((d) => st.d[d] ?? 0));
    const total = level * 3;
    const perSkill = Math.ceil(total / Math.max(1, skills.length));
    const canPic = fit.some((e) => e.pic !== "never");
    const picTarget = canPic ? Math.ceil(total * PIC_SHARE[t.part] * 0.6) : 0;
    const r = R(hash(`v3k:${t.key}`));
    const ctx = { cls: t.cls, theme: t, r };
    const seen = new Set<string>();
    const list: SeedQuestion[] = [];
    const used: Record<string, number> = {};
    const cap = Math.max(10, Math.ceil((total - haveNow) / Math.max(1, fit.length)) + 6);
    const count = (q: Omit<SeedQuestion, "ch" | "part">) => {
      st.d[q.d] = (st.d[q.d] ?? 0) + 1;
      for (const s2 of q.skills) st.skills[s2] = (st.skills[s2] ?? 0) + 1;
      st.types[q.type] = (st.types[q.type] ?? 0) + 1;
      if (q.figure || q.optionFigures) st.pics++;
    };
    // A difficulty whose engines run out of new questions is set aside ("stuck"); once every difficulty has reached its
    // level (or is stuck), the chapter is still filled up to its previous size with whatever difficulties can be made.
    const stuck: Record<number, number> = {};
    const size = () => [1, 2, 3].reduce((a, d) => a + (st.d[d] ?? 0), 0) + (st.short ?? 0);
    const goal = Math.max(PREV_COUNTS[t.key] ?? 0, 0) - (t.part === "AI" ? Math.max(0, SHORT_MIN + 2 - (st.short ?? 0)) : 0);
    const dDef = () => {
      const open = ([1, 2, 3] as D[]).filter((d) => (stuck[d] ?? 0) < 25);
      const def = open.map((d) => [d, level - (st.d[d] ?? 0)] as const).filter(([, n]) => n > 0);
      if (def.length) return def;
      // all levels reached (or stuck) but the chapter is still smaller than before: add to the smallest open level
      if (size() < goal && open.length) return open.map((d) => [d, 1 + level - (st.d[d] ?? 0)] as const);
      return [];
    };
    let stall = 0;
    for (let guard = 0; guard < 6000 && dDef().length && stall < 600; guard++) {
      const def = dDef();
      const d = [...def].sort((a, b) => b[1] - a[1] || (r() < 0.5 ? -1 : 1))[0][0] as D;
      const sDef = skills.map((s2) => [s2, perSkill - (st.skills[s2] ?? 0)] as const).filter(([, n]) => n > 0);
      const skill = sDef.length ? [...sDef].sort((a, b) => b[1] - a[1] || (r() < 0.5 ? -1 : 1))[0][0] : null;
      const tDef = Object.entries(TYPE_MIN).map(([k, n]) => [k, n - (st.types[k] ?? 0)] as const).filter(([, n]) => n > 0);
      const slots = Math.max(1, def.reduce((a, [, n]) => a + n, 0));
      const tNeed = tDef.reduce((a, [, n]) => a + n, 0);
      const want: QType = tDef.length && r() < tNeed / slots ? ([...tDef].sort((a, b) => b[1] - a[1])[0][0] as QType) : "MCQ";
      const wantPic = canPic && st.pics < picTarget;
      let engines = fit.filter((e) => (used[e.id] ?? 0) < cap);
      if (!engines.length) engines = fit;
      if (skill && engines.some((e) => e.skill === skill)) engines = engines.filter((e) => e.skill === skill);
      if (wantPic && engines.some((e) => e.pic !== "never")) engines = engines.filter((e) => e.pic !== "never");
      let made = false;
      for (let a = 0; a < 40 && !made; a++) {
        // widen the choice if the preferred engines keep failing (they may have run out of new questions)
        const pool = a < 15 ? engines : a < 28 ? fit.filter((e2) => (used[e2.id] ?? 0) < cap).concat(engines) : fit;
        const e = pool[Math.floor(r() * pool.length)];
        const p = e.make(ctx, d, wantPic);
        if (!p || p.d !== d) continue;
        const order: QType[] = a < 25 ? [want, "MCQ"] : ["MCQ", "TRUE_FALSE", "FILL_BLANK", "NUMERIC"];
        for (const ty of order) {
          if (!supports(p, ty)) continue;
          const q = render(p, ty);
          if (!q) continue;
          const key = `${q.type}|${norm(q.stem)}|${(q.options ?? []).map(norm).sort().join("|")}|${JSON.stringify(q.figure ?? "")}|${JSON.stringify(q.optionFigures ?? "")}`;
          if (seen.has(key)) continue;
          seen.add(key);
          count(q);
          list.push({ ...q, ch: t.ch, part: t.part, family: e.id });
          used[e.id] = (used[e.id] ?? 0) + 1;
          made = true;
          break;
        }
      }
      stall = made ? 0 : stall + 1;
      if (!made) stuck[d] = (stuck[d] ?? 0) + 1; else stuck[d] = 0;
    }
    // Top-up: every filter choice a teacher can pick (each question type, with a picture, each skill the chapter's
    // kinds practise) gets at least FILTER_MIN questions, using extra questions of the same CBSE kinds.
    const has = (q: Omit<SeedQuestion, "ch" | "part">, need: string) => (need === "PIC" ? !!(q.figure || q.optionFigures) : need in TYPE_MIN ? q.type === need : q.skills.includes(need));
    const tally = (need: string) => (need === "PIC" ? st.pics : need in TYPE_MIN ? st.types[need] ?? 0 : st.skills[need] ?? 0);
    for (const need of [...Object.keys(TYPE_MIN), "PIC", ...allSkills]) {
      for (let tries = 0; tally(need) < FILTER_MIN && tries < 900; tries++) {
        const e = fit[Math.floor(r() * fit.length)];
        const d = ([1, 2, 3] as D[]).sort((a, b) => (st.d[a] ?? 0) - (st.d[b] ?? 0) || (r() < 0.5 ? -1 : 1))[tries % 2 ? Math.floor(r() * 3) : 0];
        const p = e.make(ctx, d, need === "PIC");
        if (!p || p.d !== d) continue;
        for (const ty of (need in TYPE_MIN ? [need] : ["MCQ", "TRUE_FALSE", "FILL_BLANK", "NUMERIC"]) as QType[]) {
          if (!supports(p, ty)) continue;
          const q = render(p, ty);
          if (!q || !has(q, need)) continue;
          const key = `${q.type}|${norm(q.stem)}|${(q.options ?? []).map(norm).sort().join("|")}|${JSON.stringify(q.figure ?? "")}|${JSON.stringify(q.optionFigures ?? "")}`;
          if (seen.has(key)) continue;
          seen.add(key); count(q);
          list.push({ ...q, ch: t.ch, part: t.part, family: e.id });
          break;
        }
      }
    }
    // Short answers (teacher-marked) for AI chapters, as in the CBSE exercises.
    if (t.part === "AI") {
      for (let i = 0, guard = 0; st.short + i < SHORT_MIN + 2 && guard < 200; guard++) {
        const s2 = aiShort(ctx);
        const stem = `${s2.stem}`;
        if (seen.has(stem)) continue;
        seen.add(stem);
        list.push({ ch: t.ch, part: "AI", skills: s2.skills, type: "SHORT", d: 2, stem, answer: [s2.model], solution: `Model answer: ${s2.model}`, family: "v3-ai-short" });
        i++;
      }
    }
    (out[t.cls] ??= []).push(...list);
  }
  return out;
}
