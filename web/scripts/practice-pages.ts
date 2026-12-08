// Renders the "CBSE Handbook questions" pages of the new help-book edition (Classes 3–8): after each chapter's own
// questions and worked answer key, every question of that chapter in the CBSE CT & AI Student Handbook (2026-27)
// (AI chapters: the chapter's Exercise), then their worked solutions from the CBSE Teacher Handbook. The questions are
// read from the seeded bank, so they have the same stems, pictures and solutions as on the platform. These pages
// replace the old "More practice" sets. Run after seeding:
//   NODE_PATH=$(npm root -g) npx tsx scripts/practice-pages.ts <outDir> [class...]
// The PDFs are merged into the books by docs/helpbooks/merge_helpbook.py.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";
import { CURRICULUM } from "../src/lib/constants";
import { type Q, type Key, esc, md, letter, questionHtml, answerText, style, keyHtml, chapCss, chapterOpener, SK } from "./lib/bookHtml";
import HEADS from "../prisma/content/helpbook/chapter-heads.json";
import { HELPBOOK, workedSolution, workedFigures, solutionWithAnswer } from "../prisma/content/helpbook";
import { finishSolution } from "../prisma/content/solution";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require("playwright");

const out = process.argv[2];
const classes = process.argv.slice(3).map(Number).filter(Boolean);
if (!out) throw new Error("Usage: practice-pages.ts <outDir> [class...]");
fs.mkdirSync(out, { recursive: true });
const db = new PrismaClient();

const KICKER = "CBSE Handbook questions";
const HEAD = HEADS as Record<string, { title: string; desc: string }>;
// HB_KEYS_ONLY=1: pages for the printed book without worked solutions (the answers are in the answer key at the end).
const KEYS_ONLY = process.env.HB_KEYS_ONLY === "1";
// HB_CBSE_KEY=1: the book with solutions prints an answer-key table under the CBSE questions instead of worked solutions.
const CBSE_KEY = process.env.HB_CBSE_KEY === "1";
const INTRO = (part: "CT" | "AI") => (part === "AI"
  ? "The Exercise of this chapter in the CBSE Computational Thinking &amp; AI Student Handbook (2026-27). "
  : "Every question of this chapter in the CBSE Computational Thinking &amp; AI Student Handbook (2026-27), including the Thinking Spot. ")
  + (KEYS_ONLY ? "The answers are in the Answer Key at the end of the book." : CBSE_KEY ? "The answer key is below the last question." : part === "AI" ? "Worked answers from the CBSE Teacher Handbook follow." : "Worked solutions from the CBSE Teacher Handbook follow.");

/** A question card; short-answer questions get lines to write on. */
function cardHtml(q: Q, n: string) {
  const html = questionHtml(q, n);
  return q.type === "SHORT" ? html.replace(/<\/div><\/section>$/, `<div class="line" style="margin-top:8px">${'<span class="blank long" style="display:block;width:100%;margin:14px 0"></span>'.repeat(3)}</div></div></section>`) : html;
}

/** The short answer of a CBSE question, for the answer-key table. */
function shortAnswer(q: Q) {
  if (q.type === "MCQ") return letter(Number(q.answer));
  if (q.type === "TRUE_FALSE") return q.answer ? "True" : "False";
  return Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
}

const tableCss = `<style>
  .akey { break-inside: avoid; border: 1px solid #e2e8f0; border-radius: 12px; padding: 8px 12px 10px; margin: 4px 0 8px; }
  .akey h3 { font-size: 13px; margin: 0 0 6px; color: #26237a; } .akey h3 small { font-weight: 600; color: #64748b; }
  .akey table { border-collapse: collapse; width: 100%; margin: 0 0 6px; table-layout: fixed; }
  .akey th, .akey td { border: 1px solid #cbd5e1; padding: 3px 4px; text-align: center; font-size: 12px; }
  .akey th { background: #eef0ff; color: #26237a; } .akey td { font-weight: 800; color: #f97316; } .akey .lab { width: 74px; background: #f8fafc; color: #26237a; font-weight: 800; }
  .akey .long { width: 100%; } .akey .long td { text-align: left; font-weight: 600; color: #1f2340; } .akey .long th { width: 74px; }
</style>`;

/** The answer key of the CBSE questions as a table (Question / Answer rows, 10 to a row); long answers listed under it. */
function keyTable(qs: (Q & { label: string })[]) {
  const all = qs.map((q) => ({ label: q.label, answer: shortAnswer(q) }));
  const short = all.filter((r) => r.answer.length <= 14), long = all.filter((r) => r.answer.length > 14);
  const tables: string[] = [];
  for (let i = 0; i < short.length; i += 10) {
    const part = short.slice(i, i + 10), pad = Array(10 - part.length).fill("<th></th>"), padd = Array(10 - part.length).fill("<td></td>");
    tables.push(`<table><tr><th class="lab">Question</th>${part.map((r) => `<th>${esc(r.label)}</th>`).join("")}${pad.join("")}</tr>
      <tr><td class="lab">Answer</td>${part.map((r) => `<td>${esc(r.answer)}</td>`).join("")}${padd.join("")}</tr></table>`);
  }
  if (long.length) tables.push(`<table class="long"><tr><th class="lab">Question</th><th style="text-align:left">Answer</th></tr>${long.map((r) => `<tr><th class="lab">${esc(r.label)}</th><td>${esc(r.answer).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`);
  return `<div class="akey"><h3>Answer key${qs.some((q) => q.label === "TS") ? " <small>(TS = Thinking Spot)</small>" : ""}</h3>${tables.join("")}</div>`;
}

function practiceHtml(cls: number, n: number, title: string, qs: (Q & { label: string })[], part: "CT" | "AI") {
  const head = part === "CT" ? HEAD[`${cls}-${n}`] : undefined;
  // CT chapters of the new edition open here (right after Learn it), so this page carries the chapter opener.
  const top = head
    ? `${chapterOpener(n, head.title, head.desc, [...new Set(qs.map((q) => q.skills[0]))].slice(0, 4).map(SK))}
      <div class="sect">CBSE Handbook Questions</div><p class="sintro">${INTRO(part)}</p>`
    : `<div class="band"><div class="chip"><small>${part === "AI" ? "AI CHAPTER" : "CHAPTER"}</small><b>${n}</b></div><div><div class="kicker">${KICKER}</div><h1>${esc(title)}</h1><p class="intro">${INTRO(part)}</p></div></div>`;
  return `<!doctype html><html><head>${style(cls)}${chapCss(cls)}${tableCss}</head><body>
  ${top}
  ${qs.map((q) => cardHtml(q, q.label)).join("")}${CBSE_KEY ? keyTable(qs) : ""}</body></html>`;
}

function answersHtml(cls: number, n: number, title: string, qs: (Q & { label: string })[], part: "CT" | "AI") {
  const items = qs.map((q): Key => ({ label: q.label, answer: q.type === "SHORT" ? "see the model answer below" : answerText(q), solution: q.solution, figs: q.solutionFigures, skills: q.skills }));
  return keyHtml(cls, n, title, items, part, `Answer key · ${KICKER}`);
}

/** The chapter's own answer key (the help-book questions), in the Teacher Handbook style. Replaces the old one-line key. */
function bookKeyHtml(cls: number, n: number, title: string) {
  const rows = HELPBOOK.filter((r) => r.c === cls && r.ch === n);
  const items = rows.map((r): Key => ({
    label: r.label.startsWith("P") ? `Thinking Spot ${r.label.slice(1)}` : r.label,
    answer: `${letter(r.answer)}${r.options[r.answer] ? ` &nbsp;(${md(String(r.options[r.answer]))})` : ""}`,
    solution: finishSolution({ type: "MCQ", options: r.options, answer: r.answer, solution: workedSolution(r) ?? solutionWithAnswer(r) }),
    figs: workedFigures(r) ?? null, skills: r.skills,
  }));
  return keyHtml(cls, n, title, items, "CT", `Answer key: Chapter ${n}`);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const summary: Record<string, unknown> = {};
  const chosen: Record<string, string[]> = {};
  for (const cls of classes.length ? classes : [3, 4, 5, 6, 7, 8]) {
    const list = [...CURRICULUM[cls].CT.map((title, i) => ({ part: "CT" as const, n: i + 1, title })), ...(CURRICULUM[cls].AI ?? []).map((title, i) => ({ part: "AI" as const, n: i + 1, title }))];
    for (const { part, n, title } of list) {
      const prefix = `CBSE-${cls}-${part}-${String(n).padStart(2, "0")}-`;
      const rows = (await db.question.findMany({ where: { classLevel: cls, status: "PUBLISHED", source: "CBSE", code: { startsWith: prefix } } })).sort((x, y) => x.code.localeCompare(y.code));
      let k = 0;
      const qs = rows.map((r) => {
        const spot = /Thinking Spot$/.test(r.sourceRef ?? "");
        return { code: r.code, stem: r.stem, type: r.type, difficulty: r.difficulty, skills: r.skills.split(","), options: JSON.parse(r.options), answer: JSON.parse(r.answer), solution: r.solution, solutionFigures: r.solutionFigures ? JSON.parse(r.solutionFigures) : null, figure: r.figure ? JSON.parse(r.figure) : null, optionFigures: r.optionFigures ? JSON.parse(r.optionFigures) : null, family: "", label: spot ? "TS" : String(++k) };
      });
      if (!qs.length) throw new Error(`Class ${cls} ${part} chapter ${n}: no CBSE questions`);
      chosen[`${cls}-${part}-${n}`] = qs.map((q) => q.code);
      const tag = `c${cls}-${part === "AI" ? "ai" : "ch"}${String(n).padStart(2, "0")}`;
      const pages: Record<string, number> = {};
      const kinds: [string, string][] = [["practice", practiceHtml(cls, n, title, qs, part)]];
      // With HB_CBSE_KEY=1 the answer key sits under the questions, so there are no separate answer pages.
      if (!CBSE_KEY) kinds.push(["answers", answersHtml(cls, n, title, qs, part)]);
      if (part === "CT") kinds.push(["key", bookKeyHtml(cls, n, title)]);
      for (const [kind, html] of kinds) {
        await page.setContent(html, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const file = path.join(out, `${tag}-${kind}.pdf`);
        const count = () => Number(/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [file]).toString())![1]);
        // The question pages print slightly smaller (down to 92%) when that saves a page, e.g. a lone answer-key table.
        const scales = kind === "practice" ? [1, 0.96, 0.92] : [1];
        let best = { scale: 1, n: Infinity };
        for (const scale of scales) {
          await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true, scale });
          const n = count();
          if (n < best.n) best = { scale, n };
        }
        if (best.scale !== scales[scales.length - 1]) await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true, scale: best.scale });
        pages[kind] = best.n;
      }
      const count = (f: (q: Q) => string | number | boolean) => qs.reduce<Record<string, number>>((m, q) => { const k = String(f(q)); m[k] = (m[k] ?? 0) + 1; return m; }, {});
      summary[`${cls}-${part}-${n}`] = { ...pages, d: count((q) => q.difficulty), skill: count((q) => q.skills[0]), type: count((q) => q.type), pics: qs.filter((q) => q.figure || q.optionFigures).length };
    }
  }
  // Opening page of the Artificial Intelligence part (Classes 6–8).
  for (const cls of (classes.length ? classes : [3, 4, 5, 6, 7, 8]).filter((c) => CURRICULUM[c].AI)) {
    const ai = CURRICULUM[cls].AI!;
    await page.setContent(`<!doctype html><html><head>${style(cls)}<style>
      .part { margin-top: 120px; text-align: center; } .part .kicker { font-size: 13px; } .part h1 { font-size: 40px; margin: 8px 0 10px; }
      .part p { max-width: 430px; margin: 0 auto 28px; color: #3b3f5c; font-size: 13px; }
      .list { max-width: 440px; margin: 0 auto; text-align: left; } .row { display: flex; gap: 14px; align-items: center; padding: 10px 14px; border-radius: 12px; background: #eef0ff; margin-bottom: 10px; font-weight: 700; }
      .row .chip { min-width: 58px; padding: 6px 8px; } .row .chip b { font-size: 20px; }
    </style></head><body><div class="part"><div class="kicker">Part 2</div><h1>Artificial Intelligence</h1>
      <p>Learn how machines learn from data, where AI is used, and how to use it fairly and safely. Each chapter has a Learn it section and the CBSE Handbook questions${KEYS_ONLY ? "; the answers are in the Answer Key at the end of the book" : CBSE_KEY ? " with their answer key" : " with their worked answers"}.</p>
      <div class="list">${ai.map((t, i) => `<div class="row"><div class="chip"><small>AI CHAPTER</small><b>${i + 1}</b></div><div>${esc(t)}</div></div>`).join("")}</div></div></body></html>`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(out, `c${cls}-ai-part.pdf`), format: "A4", printBackground: true, preferCSSPageSize: true });
  }
  fs.writeFileSync(path.join(out, "practice.json"), JSON.stringify({ summary, chosen }, null, 1));
  console.log(JSON.stringify(summary));
  await browser.close();
  await db.$disconnect();
})();
