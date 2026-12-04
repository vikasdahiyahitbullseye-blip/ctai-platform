// The answer key at the end of the printed help book (the edition without worked solutions): for every chapter,
// the answers to the Practice Questions and the CBSE Handbook questions, in the order and numbering of the
// question pages. Used by docs/helpbooks/merge_helpbook.py --answer-key.
//   NODE_PATH=$(npm root -g) npx tsx scripts/answer-key-pages.ts <outDir> [class...]  ->  c<class>-answer-key.pdf
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";
import { esc, style } from "./lib/bookHtml";
import { bookData, type KeyRow } from "./lib/bookData";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require("playwright");

const out = process.argv[2];
const classes = process.argv.slice(3).map(Number).filter(Boolean);
if (!out) throw new Error("Usage: answer-key-pages.ts <outDir> [class...]");
fs.mkdirSync(out, { recursive: true });
const db = new PrismaClient();

const css = `<style>
  .keyhead { text-align: center; margin: 4px 0 14px; } .keyhead h1 { font-size: 30px; margin: 4px 0; } .keyhead p { color: #3b3f5c; margin: 0; }
  .kc { border: 1px solid #e2e8f0; border-radius: 12px; padding: 9px 14px 10px; margin: 0 0 10px; break-inside: avoid; }
  .kt { display: flex; gap: 10px; align-items: center; margin-bottom: 6px; }
  .kt .chip { min-width: 50px; padding: 4px 8px; border-radius: 9px; } .kt .chip small { font-size: 8.5px; } .kt .chip b { font-size: 18px; }
  .kt h2 { font-size: 15px; margin: 0; color: #26237a; }
  .ks { font-weight: 800; font-size: 11px; color: #4f46e5; letter-spacing: .04em; margin: 6px 0 3px; text-transform: uppercase; }
  .grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; }
  .cell { display: flex; justify-content: space-between; border: 1px solid #e2e8f0; border-radius: 7px; padding: 3px 8px; font-size: 12px; }
  .grid.w { grid-template-columns: repeat(4, 1fr); margin-top: 4px; } .cell b { color: #26237a; margin-right: 8px; } .cell span { font-weight: 800; color: #f97316; }
  .rows div { display: flex; gap: 8px; padding: 2px 0; border-bottom: 1px dashed #e2e8f0; font-size: 11.5px; } .rows div b { min-width: 28px; color: #26237a; }
  .rows div span { color: #1f2340; }
</style>`;

function section(name: string, rows: KeyRow[]) {
  if (!rows.length) return "";
  const letters = rows.filter((r) => r.type === "MCQ");
  const words = rows.filter((r) => r.type !== "MCQ" && r.answer.length <= 24);
  const long = rows.filter((r) => r.type !== "MCQ" && r.answer.length > 24);
  const cells = (rs: KeyRow[], cls: string) => rs.length ? `<div class="grid ${cls}">${rs.map((r) => `<div class="cell"><b>${esc(r.label)}</b><span>${esc(r.answer)}</span></div>`).join("")}</div>` : "";
  return `<div class="ks">${name}</div>${cells(letters, "")}${cells(words, "w")}
    ${long.length ? `<div class="rows" style="margin-top:5px">${long.map((r) => `<div><b>${esc(r.label)}</b><span>${esc(r.answer).replace(/\n/g, "<br>")}</span></div>`).join("")}</div>` : ""}`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const cls of classes.length ? classes : [3, 4, 5, 6, 7, 8]) {
    const data = await bookData(db, cls);
    const html = `<!doctype html><html><head>${style(cls)}${css}</head><body>
      <div class="keyhead"><div class="kicker">Help Book · Class ${cls}</div><h1>Answer Key</h1><p>Answers to the Practice Questions and the CBSE Handbook questions of every chapter. TS = Thinking Spot.</p></div>
      ${data.map((c) => `<div class="kc"><div class="kt"><div class="chip"><small>${c.part === "AI" ? "AI CHAPTER" : "CHAPTER"}</small><b>${c.n}</b></div><h2>${esc(c.title)}</h2></div>
        ${section("Practice Questions", c.practice)}${section("CBSE Handbook Questions", c.cbse)}</div>`).join("")}</body></html>`;
    await page.setContent(html, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(out, `c${cls}-answer-key.pdf`);
    await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true });
    const pages = /Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [file]).toString())![1];
    console.log(`Class ${cls}: answer key ${pages} pages, ${data.reduce((s, c) => s + c.practice.length + c.cbse.length, 0)} answers`);
  }
  await browser.close();
  await db.$disconnect();
})();
