// Renders the new help-book questions of the New Edition (prisma/content/helpbook/harder), one level harder than the
// CBSE handbook questions of each chapter. Each CT chapter gets
//   c<class>-ch<nn>-hb.pdf      chapter opening + the help-book questions
//   c<class>-ch<nn>-hb-key.pdf  their worked solutions, in the CBSE Teacher Handbook style
// They replace the chapter's original question pages and answer key in docs/helpbooks/merge_helpbook.py (--harder).
//   NODE_PATH=$(npm root -g) npx tsx scripts/harder-pages.ts <outDir> [class...]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { esc, md, emoji, letter, style, workedHtml, SK } from "./lib/bookHtml";
import { finishSolution } from "../prisma/content/solution";
import { HARDER } from "../prisma/content/helpbook/harder";
import type { HQ } from "../prisma/content/helpbook/harder/types";
import HEADS from "../prisma/content/helpbook/chapter-heads.json";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require("playwright");

const out = process.argv[2];
const classes = process.argv.slice(3).map(Number).filter(Boolean);
if (!out) throw new Error("Usage: harder-pages.ts <outDir> [class...]");
fs.mkdirSync(out, { recursive: true });
const HEAD = HEADS as Record<string, { title: string; desc: string }>;
const pad = (n: number) => String(n).padStart(2, "0");

const css = (cls: number) => `<style>
  .chap { display: flex; gap: 22px; align-items: center; background: #4f46e5; border-radius: 18px; padding: 20px 24px; margin-bottom: 12px; color: #fff; }
  .chap .num { background: #fff; color: #4f46e5; border-radius: 14px; min-width: 76px; padding: 10px 8px; text-align: center; font-family: ${cls === 3 ? "'Fredoka', sans-serif" : "'Inter', sans-serif"}; }
  .chap .num small { display: block; font-size: 11px; font-weight: 700; } .chap .num b { display: block; font-size: 34px; line-height: 1; }
  .chap h1 { color: #fff; font-size: 27px; margin: 0 0 4px; } .chap p { margin: 0 0 7px; color: #eef0ff; }
  .pills span { display: inline-block; border: 1px solid #c7d2fe; background: rgba(255,255,255,.16); border-radius: 12px; padding: 2px 10px; margin: 0 5px 3px 0; font-size: 10.5px; font-weight: 700; }
  .sect { display: inline-block; background: #eef0ff; color: #4f46e5; border-radius: 14px; padding: 5px 14px; font-weight: 800; font-size: 15px; margin: 6px 0 4px; font-family: ${cls === 3 ? "'Fredoka', sans-serif" : "'Inter', sans-serif"}; }
  .sintro { margin: 0 0 9px; color: #3b3f5c; }
  .spot { border: 2px solid #f97316; background: #fff7ed; } .spot .qn { background: #f97316; }
  .hstrip { font-family: 'Inter', sans-serif; font-weight: 700; font-size: 17px; letter-spacing: .12em; border: 1.5px solid #1f2340; border-radius: 6px; padding: 5px 10px; word-break: break-all; }
  .hrow { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; }
  .hbox { border: 1.5px solid #1f2340; border-radius: 6px; padding: 6px 9px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .hcirc, .hsq { display: inline-flex; width: 30px; height: 30px; align-items: center; justify-content: center; border: 2px solid #1f2340; font-weight: 800; font-size: 16px; background: #fff; margin: 2px; }
  .hcirc { border-radius: 50%; } .hcirc.dark { background: #1f2340; color: #fff; } .hsq { border-radius: 3px; }
  .htri { position: relative; display: inline-block; width: 34px; height: 31px; margin: 2px; } .htri svg { width: 100%; height: 100%; } .htri b { position: absolute; left: 0; right: 0; bottom: 3px; text-align: center; font-size: 13px; }
  .hdia { position: relative; display: inline-block; width: 96px; height: 40px; } .hdia svg { width: 100%; height: 100%; } .hdia b { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 11.5px; }
  .hshape { display: inline-block; vertical-align: middle; margin: 2px; }
  .htab { border-collapse: collapse; width: auto; margin: 0 auto; font-size: 11.5px; } .htab th, .htab td { border: 1px solid #94a3b8; padding: 3px 9px; text-align: center; } .htab th { background: #eef0ff; border-bottom: 1px solid #94a3b8; } .htab td.b { font-weight: 800; }
  .ofigs { align-items: center; } .ofig { align-items: center; }
</style>`;

function questionHtml(q: HQ, n: number, spot: boolean) {
  const parts = q.stem.split("\n\n");
  const para = (p: string) => `<p>${md(p).replace(/\n/g, "<br>")}</p>`;
  const lead = parts.slice(0, -1).map(para).join("");
  const fig = q.fig ? `<div class="figrow">${emoji(q.fig)}</div>` : "";
  const opts = q.optHtml
    ? `<div class="ofigs">${q.options.map((o, i) => `<div class="ofig"><span class="badge">${letter(i)}</span>${emoji(o)}</div>`).join("")}</div>`
    : `<div class="opts ${q.options.some((o) => o.length > 34) ? "one" : ""}">${q.options.map((o, i) => `<div><span class="badge">${letter(i)}</span>${md(o)}</div>`).join("")}</div>`;
  return `<section class="q${spot ? " spot" : ""}"><div class="qhead"><span class="qn">${spot ? "Thinking Spot" : n}</span><span class="tags">${SK(q.skill)}</span></div>
  <div class="body">${lead}${fig}<p class="ask">${md(parts[parts.length - 1]).replace(/\n/g, "<br>")}</p>${opts}</div></section>`;
}

function keyHtml(q: HQ, n: number, spot: boolean) {
  const answer = `${letter(q.answer)}${q.optHtml ? "" : ` &nbsp;(${md(q.options[q.answer])})`}`;
  const text = finishSolution({ type: "MCQ", options: q.options, answer: q.answer, solution: q.solution });
  // Solution pictures are HTML: put them in through placeholders that workedHtml leaves alone.
  let html = workedHtml(text.replace(/\[fig:(\d+)\]/g, "@@FIG$1@@"), null);
  html = html.replace(/<p class="">@@FIG(\d+)@@<\/p>/g, (_, k) => `<div class="figrow">${emoji(q.sfigs?.[Number(k) - 1] ?? "")}</div>`);
  return `<section class="sol"><div class="shead"><span class="qn">${spot ? "TS" : n}</span><span><b>Answer:</b> ${answer}</span></div>
  <div class="stext"><div class="slabel">Solution:</div>${html}<div class="comp"><b>CT competency:</b> ${SK(q.skill)}</div></div></section>`;
}

const isSpot = (q: HQ) => q.for === "P";
function ordered(qs: HQ[]) { return [...qs.filter((q) => !isSpot(q)), ...qs.filter(isSpot)]; }

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const summary: Record<string, unknown> = {};
  for (const cls of classes.length ? classes : Object.keys(HARDER).map(Number)) {
    const chapters = HARDER[cls];
    if (!chapters) throw new Error(`No new questions for Class ${cls}`);
    for (const [chs, list] of Object.entries(chapters)) {
      const ch = Number(chs);
      const head = HEAD[`${cls}-${ch}`];
      const qs = ordered(list);
      const skills = [...new Set(qs.map((q) => q.skill))].slice(0, 4).map(SK);
      const qHtml = `<!doctype html><html><head>${style(cls)}${css(cls)}</head><body>
        <div class="chap"><div class="num"><small>Chapter</small><b>${ch}</b></div><div><h1>${esc(head.title)}</h1><p>${esc(head.desc)}</p>
        <div class="pills">${skills.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div></div>
        <div class="sect">Challenge questions</div>
        <p class="sintro">Think carefully: these questions are a step harder than the CBSE Handbook questions that follow them. Read every clue, work it out on rough paper, then check your answer against all the clues.</p>
        ${qs.map((q, i) => questionHtml(q, i + 1, isSpot(q))).join("")}</body></html>`;
      const kHtml = `<!doctype html><html><head>${style(cls)}${css(cls)}</head><body>
        <div class="band"><div class="chip"><small>CHAPTER</small><b>${ch}</b></div><div><div class="kicker">Answer key: Chapter ${ch}</div><h1>${esc(head.title)}</h1></div></div>
        <div class="sect">Challenge questions</div><p class="sintro">Worked solutions.</p>
        ${qs.map((q, i) => keyHtml(q, i + 1, isSpot(q))).join("")}</body></html>`;
      const pages: Record<string, number> = {};
      for (const [kind, html] of [["hb", qHtml], ["hb-key", kHtml]] as const) {
        await page.setContent(html, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const file = path.join(out, `c${cls}-ch${pad(ch)}-${kind}.pdf`);
        await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true });
        pages[kind] = Number(/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [file]).toString())![1]);
      }
      summary[`${cls}-${ch}`] = { questions: qs.length, ...pages };
    }
  }
  console.log(JSON.stringify(summary));
  await browser.close();
})();
