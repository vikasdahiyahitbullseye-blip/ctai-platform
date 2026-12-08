// The answer key at the end of the printed help book (the edition without worked solutions): for every chapter,
// the answers to the Practice Questions and the CBSE Handbook questions, in the order and numbering of the
// question pages. Used by docs/helpbooks/merge_helpbook.py --answer-key.
//   NODE_PATH=$(npm root -g) npx tsx scripts/answer-key-pages.ts <outDir> [class...]  ->  c<class>-answer-key.pdf
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";
import { esc, style } from "./lib/bookHtml";
import { bookData } from "./lib/bookData";
import { keyCss as css, keySection as section } from "./lib/keyGrid";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require("playwright");

const out = process.argv[2];
const classes = process.argv.slice(3).map(Number).filter(Boolean);
if (!out) throw new Error("Usage: answer-key-pages.ts <outDir> [class...]");
fs.mkdirSync(out, { recursive: true });
const db = new PrismaClient();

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
