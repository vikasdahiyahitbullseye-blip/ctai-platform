// Front pages of the printed help books: the Hitbullseye cover (puzzle-tile design) and a "How to use this book"
// page with the contents and question counts. Used by docs/helpbooks/merge_helpbook.py --front.
//   NODE_PATH=$(npm root -g) npx tsx scripts/front-pages.ts <outDir> [class...]
//   -> c<class>-cover.pdf, c<class>-howto-solutions.pdf (book with worked solutions), c<class>-howto-key.pdf (answer key only)
import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { esc, style, SK } from "./lib/bookHtml";
import { bookData } from "./lib/bookData";
import { HARDER } from "../prisma/content/helpbook/harder";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require("playwright");

const out = process.argv[2];
const classes = process.argv.slice(3).map(Number).filter(Boolean);
if (!out) throw new Error("Usage: front-pages.ts <outDir> [class...]");
fs.mkdirSync(out, { recursive: true });
const db = new PrismaClient();
const LOGO = "data:image/png;base64," + fs.readFileSync(path.join(__dirname, "../../docs/helpbooks/assets/hitbullseye-logo.png")).toString("base64");
const RED = "#ED3237", INK = "#373435", BROWN = "#936258", PEACH = "#FFD8BB";
const CUR = "Based on the CBSE Computational Thinking &amp; AI Curriculum (2026–27)";

function rng(seed: number) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function coverHtml(cls: number, hasAI: boolean) {
  const r = rng(100 + cls);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const cols = [RED, "#FDB813", "#2BB673", "#1E88E5", "#8E44AD", PEACH, BROWN];
  const tiles: string[] = [];
  for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) {
    const x = i * 80 - 4, y = j * 80 - 4, c = pick(cols), k = r();
    if (k < 0.35) tiles.push(`<rect x="${x + 8}" y="${y + 8}" width="64" height="64" rx="12" fill="${c}"/>`);
    else if (k < 0.6) tiles.push(`<circle cx="${x + 40}" cy="${y + 40}" r="31" fill="${c}"/>`);
    else if (k < 0.8) tiles.push(`<polygon points="${x + 40},${y + 8} ${x + 72},${y + 70} ${x + 8},${y + 70}" fill="${c}"/>`);
    else tiles.push(`<text x="${x + 40}" y="${y + 56}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${c}">${pick(["?", "+", "×", "1", "0", "=", "#"])}</text>`);
  }
  const feats = ["<b>Learn it</b> theory pages for every chapter", "All <b>CBSE Student Handbook</b> questions", "<b>Extra Practice Questions</b>",
    ...(hasAI ? ["An <b>Artificial Intelligence</b> part with 4 chapters"] : []), "<b>Thinking Spot</b> puzzles and an answer key"];
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 0 } * { box-sizing: border-box; margin: 0; padding: 0 }
  html, body { width: 794px; height: 1123px } body { font-family: Inter, sans-serif; color: ${INK}; overflow: hidden; position: relative; -webkit-print-color-adjust: exact; print-color-adjust: exact }
  .disp { font-family: 'Inter Display', Inter, sans-serif }
  .feat { list-style: none; display: grid; gap: 10px } .feat li { display: flex; gap: 10px; align-items: flex-start; font-size: 14.5px; line-height: 1.35 }
  .feat li::before { content: ""; flex: 0 0 12px; height: 12px; border-radius: 50%; margin-top: 4px; border: 3px solid ${RED}; background: #fff }
  </style></head><body>
  <svg width="794" height="1123" style="position:absolute;inset:0"><rect width="794" height="1123" fill="#FFF8F1"/><g opacity=".95">${tiles.join("")}</g>
    <rect y="350" width="794" height="773" fill="#FFF8F1"/><path d="M0,350 Q397,300 794,350 L794,400 L0,400 Z" fill="#FFF8F1"/></svg>
  <div style="position:absolute;left:0;right:0;top:400px;text-align:center">
    <img src="${LOGO}" style="height:70px;display:block;margin:0 auto 26px">
    <h1 class="disp" style="font-size:52px;font-weight:900;line-height:1.05">Computational Thinking<br>&amp; <span style="color:${RED}">AI</span> Help Book</h1>
    <div style="display:inline-flex;align-items:center;gap:14px;margin-top:22px">
      <span class="disp" style="background:${RED};color:#fff;font-weight:900;font-size:38px;border-radius:999px;padding:8px 34px">Class ${cls}</span>
      <span style="border:3px solid ${INK};font-weight:800;font-size:15px;border-radius:999px;padding:10px 18px;letter-spacing:2px">NEW EDITION</span></div></div>
  <div style="position:absolute;left:110px;right:110px;top:${hasAI ? 760 : 770}px;background:#fff;border:3px solid ${INK};border-radius:22px;padding:24px 28px;box-shadow:8px 8px 0 ${RED}">
    <ul class="feat">${feats.map((f) => `<li><span>${f}</span></li>`).join("")}</ul></div>
  <div style="position:absolute;left:0;right:0;bottom:36px;text-align:center;font-size:13px;color:#666">${CUR} · www.hitbullseye.com</div>
  </body></html>`;
}

const SKILL_TEXT: Record<string, string> = {
  ABSTRACT: "Seeing shapes from different sides, folding, turning and finding hidden parts.",
  PATTERN: "Spotting what repeats or changes in numbers, letters and pictures.",
  DECOMPOSITION: "Breaking a big problem with many clues into small parts.",
  ALGORITHMIC: "Following steps and rules in the right order.",
  LOGICAL: "Using the clues to rule out what cannot be true.",
  GENERALISATION: "Finding a rule that works for every case.",
  EVALUATION: "Checking and comparing answers to choose the best one.",
};

function howtoHtml(cls: number, data: Awaited<ReturnType<typeof bookData>>, edition: "solutions" | "key") {
  const used = new Set(Object.values(HARDER[cls] ?? {}).flat().map((q) => q.skill));
  const skills = Object.keys(SKILL_TEXT).filter((k) => used.has(k as never));
  const ct = data.filter((c) => c.part === "CT"), ai = data.filter((c) => c.part === "AI");
  const last = edition === "key" ? "<b>Answer key</b> at the end of the book" : "<b>Worked solutions</b> of the Practice Questions and an <b>answer key</b> for the CBSE questions";
  return `<!doctype html><html><head>${style(cls)}<style>
    .owner { display: flex; gap: 18px; border: 1.5px solid #1f2340; border-radius: 12px; padding: 12px 16px; margin: 4px 0 16px; font-weight: 700; }
    .owner span { flex: 1; border-bottom: 1.5px solid #1f2340; height: 1.2em; } .owner span.s { flex: .45; }
    h1.big { font-size: 26px; margin: 0 0 8px; } h2 { font-family: 'Inter', sans-serif; font-size: 15px; color: #26237a; margin: 14px 0 6px; }
    .tips { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 22px; } .tips b { display: block; color: #26237a; }
    .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; } .steps div { background: #eef0ff; border-radius: 10px; padding: 8px 10px; font-size: 11.5px; }
    .steps i { display: block; font-style: normal; font-weight: 800; color: #4f46e5; font-size: 18px; }
    .sk td:first-child { font-weight: 800; width: 160px; color: #26237a; }
    .toc td.n { width: 54px; font-weight: 800; color: #4f46e5; } .toc td.c { width: 210px; color: #3b3f5c; text-align: right; }
  </style></head><body>
    <div class="owner">Name:<span></span>Section:<span class="s"></span>Roll No.:<span class="s"></span></div>
    <h1 class="big">How to use this book</h1>
    <div class="tips">
      <div><b>Think first</b>Try each question on your own before discussing it. The way you think matters more than the answer.</div>
      <div><b>Draw it out</b>Make a small table, a list or a drawing when a question has many clues.</div>
      <div><b>Check your answer</b>After you choose, go back to every clue and check that your answer fits all of them.</div>
      <div><b>Talk about it</b>Share how you solved it. Others may have found a different way!</div></div>
    <h2>Every chapter has</h2>
    <div class="steps"><div><i>1</i><b>Learn it</b> theory with worked examples</div><div><i>2</i><b>Extra Practice Questions</b></div>
      <div><i>3</i>All the <b>CBSE Handbook questions</b> of the chapter</div><div><i>4</i>${last}</div></div>
    <h2>The thinking skills in this book</h2>
    <table class="sk">${skills.map((k) => `<tr><td>${esc(k === "LOGICAL" ? "Logical Thinking" : SK(k))}</td><td>${SKILL_TEXT[k]}</td></tr>`).join("")}</table>
    <h2>Contents</h2>
    <table class="toc">${ct.map((c) => `<tr><td class="n">${c.n}</td><td>${esc(c.title)}</td><td class="c">${c.practice.length} Practice + ${c.cbse.length} CBSE questions</td></tr>`).join("")}
      ${ai.length ? `<tr><td colspan="3" style="font-weight:800;color:#26237a;padding-top:8px">Artificial Intelligence</td></tr>${ai.map((c) => `<tr><td class="n">AI ${c.n}</td><td>${esc(c.title)}</td><td class="c">${c.cbse.length} CBSE questions</td></tr>`).join("")}` : ""}
      ${edition === "key" ? `<tr><td class="n"></td><td><b>Answer Key</b></td><td class="c">at the end of the book</td></tr>` : ""}</table>
  </body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const cls of classes.length ? classes : [3, 4, 5, 6, 7, 8]) {
    const data = await bookData(db, cls);
    const hasAI = data.some((c) => c.part === "AI");
    const jobs: [string, string][] = [["cover", coverHtml(cls, hasAI)], ["howto-solutions", howtoHtml(cls, data, "solutions")], ["howto-key", howtoHtml(cls, data, "key")]];
    for (const [kind, html] of jobs) {
      await page.setContent(html, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.pdf({ path: path.join(out, `c${cls}-${kind}.pdf`), format: "A4", printBackground: true, preferCSSPageSize: true });
    }
    console.log(`Class ${cls}: cover and How to use pages`);
  }
  await browser.close();
  await db.$disconnect();
})();
