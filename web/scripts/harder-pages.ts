// Renders the new help-book questions of the New Edition (prisma/content/helpbook/harder), one level harder than the
// CBSE handbook questions of each chapter. Each CT chapter gets
//   c<class>-ch<nn>-hb.pdf      the Practice Questions (the chapter opener is on the CBSE question pages)
//   c<class>-ch<nn>-hb-key.pdf  their worked solutions (smaller text), in the CBSE Teacher Handbook style
// They replace the chapter's original question pages and answer key in docs/helpbooks/merge_helpbook.py (--harder).
//   NODE_PATH=$(npm root -g) npx tsx scripts/harder-pages.ts <outDir> [class...]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { esc, md, emoji, letter, style, workedHtml, SK, chapCss } from "./lib/bookHtml";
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
  .band.slim { padding: 8px 16px; margin-bottom: 8px; } .band.slim .chip { min-width: 54px; padding: 5px 8px; } .band.slim .chip b { font-size: 22px; } .band.slim h1 { font-size: 20px; margin: 1px 0 0; }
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

/** Smaller text on the worked-solution pages (pictures keep their size); a long solution may go on to the next page. */
const solCss = (cls: number) => {
  const f = cls === 3 ? 11.5 : 10.5;
  return `<style>
  .sol { padding: 6px 12px 7px; margin: 0 0 6px; break-inside: auto; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
  .shead, .slabel { break-after: avoid; break-inside: avoid; } .shead + .stext > .slabel + * { break-before: avoid; } .stext p, .stext li, .figrow, .comp { break-inside: avoid; } .figrow { break-before: avoid; } .stext p.hence, .comp { break-before: avoid; }
  .shead, .stext, .stext p, .stext li { font-size: ${f}px; line-height: 1.4; } .slabel { font-size: ${f}px; }
  .shead .qn { font-size: ${f}px; }
</style>`;
};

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
      const top = (kicker: string) => `<div class="band slim"><div class="chip"><small>CHAPTER</small><b>${ch}</b></div><div><div class="kicker">${kicker}</div><h1>${esc(head.title)}</h1></div></div>`;
      const qHtml = `<!doctype html><html><head>${style(cls)}${chapCss(cls)}${css(cls)}</head><body>
        ${top("Practice Questions")}
        <p class="sintro">Think carefully: Read every clue, work it out on rough paper, then check your answer against all the clues.</p>
        ${qs.map((q, i) => questionHtml(q, i + 1, isSpot(q))).join("")}</body></html>`;
      const kHtml = `<!doctype html><html><head>${style(cls)}${chapCss(cls)}${css(cls)}${solCss(cls)}</head><body>
        ${top("Solutions: Practice Questions")}
        ${qs.map((q, i) => keyHtml(q, i + 1, isSpot(q))).join("")}</body></html>`;
      const pages: Record<string, number> = {};
      for (const [kind, html] of [["hb", qHtml], ["hb-key", kHtml]] as const) {
        await page.setContent(html, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const file = path.join(out, `c${cls}-ch${pad(ch)}-${kind}.pdf`);
        const count = () => Number(/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [file]).toString())![1]);
        // Print slightly smaller (questions down to 88%, solutions to 96%) when that saves a page, e.g. so the Thinking Spot is not left alone on the last page.
        const scales = kind === "hb" ? [1, 0.96, 0.92, 0.88] : [1, 0.96];
        let best = { scale: 1, n: Infinity };
        for (const scale of scales) {
          await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true, scale });
          const n = count();
          if (n < best.n) best = { scale, n };
        }
        if (best.scale !== scales[scales.length - 1]) await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true, scale: best.scale });
        pages[kind] = best.n;
      }
      summary[`${cls}-${ch}`] = { questions: qs.length, ...pages };
    }
  }
  console.log(JSON.stringify(summary));
  await browser.close();
})();
