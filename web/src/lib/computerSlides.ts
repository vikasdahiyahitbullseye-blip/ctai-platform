// Classroom slide deck (.pptx) for one Computer module unit (e.g. "os-2B"), built from the unit's lessons:
// each idea with its diagram or table, the "Do it on the computer" steps, key words, mix-ups, the activity,
// four quick-check questions per lesson (each followed by an answer slide) and a unit-test wrap-up.
// Diagrams are the same SVGs as on the platform, rendered to PNG in the light theme's colours.
import PptxGenJS from "pptxgenjs";
import sharp from "sharp";
import { computerPicElement } from "@/components/ComputerPics";
import { readFile } from "fs/promises";
import path from "path";
import { emojiToImages, toMarkup } from "./figureImage";
import { practicalsForLesson } from "./practicals";
import { shotsOf, type Shot } from "./practicals/shotText";
import { moduleOf, partLabel, unitByKey, type CompLesson, type CompUnit, type PicKey } from "../../prisma/content/computer";
import type { PracticeQ } from "../../prisma/content/computer/types";

const W = 13.333, H = 7.5, M = 0.6;
const C = { brand: "3F3CBB", dark: "26237A", accent: "F2792A", ink: "16163A", body: "2F3150", muted: "6B6F8A", tint: "EEF0FF", tint2: "F6F7FC", good: "16A34A", goodSoft: "DCFCE7", warnSoft: "FFF4E5", line: "C9CCE0", white: "FFFFFF" };
const FONT = "Calibri", MONO = "Consolas";

type Slide = ReturnType<PptxGenJS["addSlide"]>;
type Run = { text: string; options?: Record<string, unknown> };

/** Lesson text → plain text (for notes and size estimates). */
export const plainText = (s: string) => s.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1");

/** Lesson text → runs: `code` in a monospace font, **bold**, *italic*. */
function rich(text: string, base: Record<string, unknown> = {}): Run[] {
  const out: Run[] = [];
  for (const seg of text.split(/(`[^`]+`)/g)) {
    if (!seg) continue;
    if (seg.length > 2 && seg.startsWith("`") && seg.endsWith("`")) { out.push({ text: seg.slice(1, -1), options: { ...base, fontFace: MONO, color: C.dark } }); continue; }
    for (const p of seg.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)) {
      if (!p) continue;
      if (p.startsWith("**") && p.endsWith("**") && p.length > 4) out.push({ text: p.slice(2, -2), options: { ...base, bold: true } });
      else if (p.startsWith("*") && p.endsWith("*") && p.length > 2) out.push({ text: p.slice(1, -1), options: { ...base, italic: true } });
      else out.push({ text: p, options: { ...base } });
    }
  }
  return out.length ? out : [{ text: " ", options: base }];
}
/** Paragraphs → runs, each paragraph ending in a line break; `prefix` (e.g. "1. ") is bold. */
function paragraphs(items: string[], size: number, prefix?: (i: number) => string): Run[] {
  const out: Run[] = [];
  items.forEach((t, i) => {
    const r = [...(prefix ? [{ text: prefix(i), options: { bold: true, color: C.brand, fontSize: size } }] : []), ...rich(t, { fontSize: size })];
    r[r.length - 1].options = { ...r[r.length - 1].options, breakLine: true };
    out.push(...r);
  });
  return out;
}
/** Rough text height in inches for a box `w` inches wide at `size` points (paragraph gaps included). */
function textHeight(items: string[], size: number, w: number) {
  const perLine = Math.max(10, Math.floor((w * 144) / size));
  const lines = items.reduce((a, t) => a + Math.max(1, Math.ceil(plainText(t).length / perLine)), 0);
  return (lines * size * 1.25) / 72 + items.length * (size * 0.45) / 72 + 0.15;
}
const fitSize = (items: string[], w: number, h: number, sizes: number[]) => sizes.find((z) => textHeight(items, z, w) <= h);

/** Deterministic shuffle so the right option is not always A (the same order every download). */
function order(q: string, n: number) {
  let h = 2166136261;
  for (const ch of q) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}

const THEME: Record<string, string> = { line: "#dde2ec", ink: "#141a2b", muted: "#6a7489", brand: "#2f5bea", "brand-soft": "#e3eaff", accent: "#ff7a1a", "accent-soft": "#fff0e3", good: "#137a43", "good-soft": "#def5e8", warn: "#9a5b00", "warn-soft": "#fff2d6", surface: "#ffffff", "surface-2": "#eef1f7", bad: "#b42318", "bad-soft": "#fde6e4" };

/** A lesson diagram as PNG (light theme, colour emoji), with its size in CSS pixels. */
export async function computerPicPng(name: PicKey, scale = 2) {
  const markup = toMarkup(computerPicElement(name));
  const vb = markup.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) throw new Error(`No viewBox for ${name}`);
  const w = Number(vb[1]), h = Number(vb[2]);
  let inner = markup.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replace(/var\(--([a-z0-9-]+)\)/g, (_, v: string) => THEME[v] ?? "#141a2b");
  // A label that starts with an emoji ("📁 Home"): split it so the emoji is drawn as a colour image.
  inner = inner.replace(/<text([^>]*)>(\p{Extended_Pictographic}️?) ([^<]+)<\/text>/gu, (whole, attrs: string, emo: string, rest: string) => {
    if (/text-anchor="(middle|end)"/.test(attrs)) return whole;
    const size = Number(attrs.match(/font-size="([\d.]+)"/)?.[1] ?? 16), x = Number(attrs.match(/\bx="([-\d.]+)"/)?.[1] ?? 0);
    return `<text${attrs}>${emo}</text><text${attrs.replace(/\bx="[-\d.]+"/, `x="${x + size * 1.45}"`)}>${rest}</text>`;
  });
  const svg = emojiToImages(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Inter, 'Segoe UI', Arial, Helvetica, sans-serif"><rect width="${w}" height="${h}" fill="#ffffff"/>${inner}</svg>`);
  const png = await sharp(Buffer.from(svg), { density: 72 * scale }).png().toBuffer();
  return { data: `image/png;base64,${png.toString("base64")}`, w, h };
}

/** A practical screenshot (WebP in public/) as JPEG for PowerPoint, with its size in CSS pixels. */
export async function practicalShotJpeg(shot: Shot) {
  const webp = await readFile(path.join(process.cwd(), "public", shot.file));
  const jpg = await sharp(webp).flatten({ background: "#ffffff" }).jpeg({ quality: 85 }).toBuffer();
  return { data: `image/jpeg;base64,${jpg.toString("base64")}`, w: shot.w, h: shot.h };
}

/** Up to four quick-check questions from a lesson's practice: one of each type first, then in order. */
export function quickCheck(practice: PracticeQ[], n = 4) {
  const picked = new Set<number>();
  for (const t of ["mcq", "tf", "num"] as const) { const i = practice.findIndex((q) => q.type === t); if (i >= 0) picked.add(i); }
  const want = Math.min(n, practice.length);
  for (let i = 0; picked.size < want && i < practice.length; i += 2) picked.add(i);
  for (let i = 0; picked.size < want; i++) picked.add(i);
  return [...picked].sort((a, b) => a - b).slice(0, n).map((i) => practice[i]);
}

/** The right answer as shown on slides. */
export function answerText(q: PracticeQ) {
  if (q.type === "mcq") { const ord = order(q.q, q.options.length); const pos = ord.indexOf(q.answer); return `${String.fromCharCode(65 + pos)}. ${q.options[q.answer]}`; }
  if (q.type === "tf") return q.answer ? "True" : "False";
  return String(q.answer);
}

export function deckFileName(unit: CompUnit) {
  return `Computer-${moduleOf(unit.module).title.replace(/^Computer /, "")}-Level-${unit.part}-${unit.title}`.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".pptx";
}

export async function buildComputerDeck(key: string) {
  const unit = unitByKey(key);
  if (!unit || !unit.lessons.length) throw new Error(`No lessons for ${key}`);
  const mod = moduleOf(unit.module);
  const level = partLabel(unit.part);
  const big = unit.part.startsWith("1"); // Level 1 is usually taught in Classes 3–4: larger text.
  const fs = { title: big ? 38 : 34, body: big ? 28 : 26, q: big ? 30 : 26, opt: big ? 26 : 24 };

  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "Hitbullseye";
  pptx.company = "Hitbullseye";
  pptx.title = `${mod.title} · ${level} · ${unit.title}`;
  const footer = `Computer · ${mod.title} · ${level} · ${unit.title}`;
  pptx.defineSlideMaster({
    title: "CONTENT",
    background: { color: C.white },
    objects: [
      { rect: { x: 0, y: 0, w: W, h: 0.14, fill: { color: C.brand } } },
      { rect: { x: 0, y: 0, w: 2.2, h: 0.14, fill: { color: C.accent } } },
      { text: { text: footer, options: { x: M, y: H - 0.45, w: 10.5, h: 0.3, fontFace: FONT, fontSize: 11, color: C.muted } } },
    ],
    slideNumber: { x: W - 1.1, y: H - 0.45, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, color: C.muted, align: "right" },
  });
  const content = (kicker: string, title: string, notes?: string) => {
    const s = pptx.addSlide({ masterName: "CONTENT" });
    s.addText(kicker.toUpperCase(), { x: M, y: 0.35, w: W - 2 * M, h: 0.35, fontFace: FONT, fontSize: 13, bold: true, color: C.accent, charSpacing: 2 });
    s.addText(plainText(title), { x: M, y: 0.68, w: W - 2 * M, h: 0.8, fontFace: FONT, fontSize: fs.title, bold: true, color: C.dark, valign: "top", fit: "shrink" });
    if (notes) s.addNotes(notes);
    return s;
  };
  const textBox = (s: Slide, items: string[], opts: { x?: number; y?: number; w?: number; h?: number; prefix?: (i: number) => string; sizes?: number[] } = {}) => {
    const x = opts.x ?? M, y = opts.y ?? 1.65, w = opts.w ?? W - 2 * M, h = opts.h ?? H - y - 0.7;
    const size = fitSize(items, w, h, opts.sizes ?? [fs.body, fs.body - 2, fs.body - 4, 22, 20, 18, 16]) ?? 16;
    s.addText(paragraphs(items, size, opts.prefix), { x, y, w, h, fontFace: FONT, color: C.body, valign: "top", paraSpaceAfter: Math.round(size * 0.45) });
  };
  /** Splits paragraphs into slide-sized groups at an 18-point minimum. */
  const pages = (items: string[], w: number, h: number) => {
    const out: string[][] = [];
    let cur: string[] = [];
    for (const t of items) {
      if (cur.length && textHeight([...cur, t], 18, w) > h) { out.push(cur); cur = []; }
      cur.push(t);
    }
    if (cur.length) out.push(cur);
    return out;
  };
  const image = async (s: Slide, name: PicKey, x: number, y: number, maxW: number, maxH: number) => {
    const img = await computerPicPng(name);
    const sc = Math.min(maxW / (img.w / 96), maxH / (img.h / 96), 2.2);
    const w = (img.w / 96) * sc, h = (img.h / 96) * sc;
    s.addImage({ data: img.data, x: x + (maxW - w) / 2, y, w, h });
    return h;
  };
  const table = (s: Slide, rows: string[][], y: number, header = true, widths?: number[]) => {
    const cols = rows[0].length, tw = W - 2 * M;
    const longest = rows[0].map((_, j) => Math.max(...rows.map((r) => plainText(r[j] ?? "").length), 8));
    const colW = widths ?? longest.map((l) => (tw * l) / longest.reduce((a, b) => a + b, 0));
    const room = H - y - 0.7;
    const heightAt = (z: number) => rows.reduce((a, r) => a + Math.max(...r.map((t, j) => Math.ceil((plainText(t).length * z * 0.45) / 72 / Math.max(0.4, colW[j] - 0.15)))) * z * 1.2 / 72 + 0.1, 0);
    const size = [fs.body - 2, 22, 20, 18, 16, 14, 12].find((z) => heightAt(z) <= room) ?? 12;
    s.addTable(rows.map((r, ri) => r.map((t) => ({ text: plainText(t), options: header && ri === 0 ? { bold: true, color: C.white, fill: { color: C.brand } } : { fill: { color: ri % 2 ? C.white : C.tint2 } } }))),
      { x: M, y, w: tw, colW: cols > 1 ? colW : [tw], fontFace: FONT, fontSize: size, color: C.body, border: { type: "solid", pt: 0.75, color: C.line }, valign: "middle", margin: 4 });
  };

  // ---------- Title ----------
  {
    const s = pptx.addSlide();
    s.background = { color: C.dark };
    [[2.4, "34319A"], [1.75, "3F3CBB"], [1.1, "5A57D6"], [0.45, C.accent]].forEach(([r, col]) => s.addShape(pptx.ShapeType.ellipse, { x: W - 2.9 - (r as number), y: 2.3 - (r as number), w: (r as number) * 2, h: (r as number) * 2, fill: { color: col as string }, line: { color: col as string } }));
    s.addShape(pptx.ShapeType.rect, { x: M, y: 1.35, w: 0.9, h: 0.08, fill: { color: C.accent }, line: { color: C.accent } });
    s.addText(`HITBULLSEYE · COMPUTER · ${mod.title.toUpperCase()}`, { x: M, y: 0.9, w: 8.5, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: "C9C8FF", charSpacing: 2 });
    s.addText(unit.title, { x: M, y: 1.7, w: 8.2, h: 2.0, fontFace: FONT, fontSize: 48, bold: true, color: C.white, valign: "top", fit: "shrink" });
    s.addText(level, { x: M, y: 3.8, w: 8, h: 0.5, fontFace: FONT, fontSize: 24, bold: true, color: "E2E1FF" });
    s.addText(unit.summary, { x: M, y: 4.35, w: 8.2, h: 1.0, fontFace: FONT, fontSize: 18, color: "C9C8FF", valign: "top", fit: "shrink" });
    s.addText(`${unit.lessons.length} lessons · ${unit.lessons.reduce((a, l) => a + l.practice.length, 0)} practice questions · ${unit.test.length}-question unit test`, { x: M, y: 5.5, w: 8.2, h: 0.45, fontFace: FONT, fontSize: 16, color: "C9C8FF" });
    s.addText(mod.icon, { x: W - 3.7, y: 1.4, w: 1.6, h: 1.6, fontSize: 60, align: "center", valign: "middle" });
    s.addNotes(`Deck for ${footer}. Each lesson has the ideas (with diagrams), steps on the computer, key words, an activity and a quick check. Answers follow each question and are in the speaker notes. Students do the full practice and the unit test on the platform.`);
  }
  // ---------- Teacher overview ----------
  {
    const s = content("For the teacher", "How this unit is taught", "Plan one or two periods per lesson. The lesson pages on the platform have the same content, and students answer all 8 practice questions of each lesson there.");
    const rows = [["Lesson", "Title", "Students will be able to"], ...unit.lessons.map((l, i) => [`${i + 1}`, l.title, l.goal])];
    table(s, rows, 1.65, true, [1.3, 4.2, W - 2 * M - 5.5]);
  }
  {
    const s = content(level, "What we will learn");
    textBox(s, unit.topics, { prefix: () => "●  " });
  }

  // ---------- Lessons ----------
  for (const [li, l] of unit.lessons.entries()) await lessonSlides(l, li + 1);

  async function lessonSlides(l: CompLesson, n: number) {
    const tag = `Lesson ${n}`;
    {
      const s = pptx.addSlide();
      s.background = { color: C.tint };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.35, h: H, fill: { color: C.brand }, line: { color: C.brand } });
      s.addText("📘", { x: M + 0.2, y: 1.5, w: 1.6, h: 1.6, fontSize: 64, align: "center", valign: "middle" });
      s.addText(`LESSON ${n} OF ${unit!.lessons.length}`, { x: 2.6, y: 1.6, w: 9, h: 0.45, fontFace: FONT, fontSize: 16, bold: true, color: C.accent, charSpacing: 2 });
      s.addText(l.title, { x: 2.6, y: 2.05, w: 10, h: 1.2, fontFace: FONT, fontSize: 44, bold: true, color: C.dark, fit: "shrink" });
      s.addText(`🎯 ${l.goal}`, { x: 2.6, y: 3.4, w: 10, h: 1.4, fontFace: FONT, fontSize: 22, color: C.body, valign: "top" });
      s.addNotes(`Lesson ${n}: ${l.title}. Goal: ${l.goal}`);
    }
    for (const idea of l.ideas) {
      const notes = idea.body.map(plainText).join("\n");
      const bodyW = W - 2 * M;
      // A short idea with a wide diagram fits on one slide: text on top, the picture below.
      if (idea.pic && !idea.table) {
        const img = await computerPicPng(idea.pic);
        const picH = Math.min(3.6, (bodyW / (img.w / 96)) * (img.h / 96));
        const textRoom = H - 1.65 - 0.7 - picH - 0.2;
        const size = fitSize(idea.body, bodyW, textRoom, [fs.body - 2, 22, 20, 18]);
        if (size && textRoom > 1.1) {
          const s = content(`${tag} · Understand the idea`, idea.h, notes);
          const th = Math.min(textRoom, textHeight(idea.body, size, bodyW));
          textBox(s, idea.body, { h: th, sizes: [size] });
          await image(s, idea.pic, M, 1.65 + th + 0.15, bodyW, H - (1.65 + th + 0.15) - 0.65);
          continue;
        }
      }
      const groups = pages(idea.body, bodyW, H - 1.65 - 0.7);
      groups.forEach((g, gi) => {
        const s = content(`${tag} · Understand the idea${groups.length > 1 ? ` (${gi + 1}/${groups.length})` : ""}`, idea.h, g.map(plainText).join("\n"));
        textBox(s, g);
      });
      if (idea.pic) {
        const s = content(`${tag} · Picture`, idea.h, notes);
        await image(s, idea.pic, M, 1.65, bodyW, H - 1.65 - 0.65);
      }
      if (idea.table) {
        const s = content(`${tag} · Table`, idea.h, notes);
        table(s, idea.table, 1.65);
      }
    }
    for (const st of l.steps ?? []) {
      const s = content(`${tag} · 🖱️ Do it on the computer`, st.h, "Show each step on the projector first, then let students try it on their computers.\n" + st.items.map((t, i) => `${i + 1}. ${plainText(t)}`).join("\n"));
      textBox(s, st.items, { prefix: (i) => `${i + 1}.  ` });
    }
    // Practicals: each screenshot on its own slide (caption on top), then the tasks as a tick list.
    for (const p of practicalsForLesson(key, n)) {
      const shots = shotsOf(p);
      for (const shot of shots) {
        const s = content(`${tag} · 🧪 Practical on screen`, `${p.title}${shot.label ? ` (${shot.label.toLowerCase()})` : ""}`,
          `${shot.caption}\nStudents do this practical on the platform: Computer → this lesson → Practical. The tasks tick themselves as they are done.`);
        s.addText(shot.caption, { x: M, y: 1.5, w: W - 2 * M, h: 0.65, fontFace: FONT, fontSize: 18, color: C.body, valign: "top", fit: "shrink" });
        const img = await practicalShotJpeg(shot);
        const top = 2.25, maxW = W - 2 * M, maxH = H - top - 0.6;
        const sc = Math.min(maxW / img.w, maxH / img.h);
        const w = img.w * sc, h = img.h * sc;
        s.addImage({ data: img.data, x: M + (maxW - w) / 2, y: top, w, h });
      }
      const s = content(`${tag} · 🧪 Practical: your tasks`, p.title, `${p.goal}\n` + p.tasks.map((t, i) => `${i + 1}. ${plainText(t.text)}`).join("\n"));
      textBox(s, [p.goal, ...p.tasks.map((t) => t.text)], { prefix: (i) => (i === 0 ? "🎯  " : "☐  ") });
    }
    for (let i = 0; i < l.words.length; i += 5) {
      const chunk = l.words.slice(i, i + 5);
      const s = content(`${tag} · Key words`, l.words.length > 5 ? `Key words (${i / 5 + 1}/${Math.ceil(l.words.length / 5)})` : "Key words");
      s.addTable(chunk.map(([t, d]) => [{ text: t, options: { bold: true, color: C.dark, fill: { color: C.tint } } }, { text: plainText(d) }]),
        { x: M, y: 1.7, w: W - 2 * M, colW: [3.6, W - 2 * M - 3.6], fontFace: FONT, fontSize: fs.body - 4, color: C.body, border: { type: "solid", pt: 0.75, color: C.line }, valign: "middle", rowH: 0.85 });
    }
    if (l.mistakes?.length) {
      const s = content(`${tag} · Watch out!`, "⚠️  Don't mix up");
      const per = Math.min(2.4, (H - 1.65 - 0.7) / l.mistakes.length);
      l.mistakes.forEach(([wrong, right], i) => {
        s.addText([{ text: "✗  ", options: { bold: true, color: "B42318" } }, ...rich(wrong, { color: C.ink }), { text: "", options: { breakLine: true } }, { text: "✓  Right idea: ", options: { bold: true, color: C.good } }, ...rich(right)],
          { x: M, y: 1.65 + i * per, w: W - 2 * M, h: per - 0.15, fontFace: FONT, fontSize: fitSize([wrong, right], W - 2 * M - 0.5, per - 0.3, [fs.body - 2, 22, 20, 18, 16]) ?? 16, color: C.body, fill: { color: C.warnSoft }, line: { color: C.accent, width: 1.5 }, shape: pptx.ShapeType.roundRect, rectRadius: 0.15, margin: 14, valign: "middle" });
      });
    }
    {
      const s = content(`${tag} · 🧑‍🏫 Activity`, l.activity.h, "Class or lab activity. Give a time limit and ask two or three groups to share.");
      textBox(s, l.activity.items, { prefix: (i) => `${i + 1}.  ` });
    }
    for (const [qi, q] of quickCheck(l.practice).entries()) questionSlides(q, `${tag} · Quick check ${qi + 1}`);
  }

  function questionSlides(q: PracticeQ, kicker: string) {
    const ans = answerText(q);
    const s = content(kicker, q.type === "tf" ? "True or false?" : "Your turn", `Answer: ${ans}\n${q.why}`);
    const qh = textHeight([q.q], fs.q, W - 2 * M);
    s.addText(rich(q.q), { x: M, y: 1.6, w: W - 2 * M, h: qh, fontFace: FONT, fontSize: fs.q, bold: true, color: C.ink, valign: "top" });
    const y = 1.6 + qh + 0.15;
    const bottom = H - 0.7;
    if (q.type === "num") {
      s.addText("Answer:  ____________", { x: M, y: y + 0.3, w: W - 2 * M, h: 0.9, fontFace: FONT, fontSize: fs.q, bold: true, color: C.brand });
    } else {
      const list = q.type === "tf" ? ["True", "False"] : order(q.q, q.options.length).map((i) => q.options[i]);
      const cols = list.length > 2 && list.every((o) => o.length < 38) ? 2 : list.length === 2 ? 2 : 1;
      const bw = (W - 2 * M - (cols - 1) * 0.3) / cols;
      const bh = Math.min(1.0, (bottom - y) / Math.ceil(list.length / cols) - 0.18);
      list.forEach((o, i) => {
        const cx = M + (i % cols) * (bw + 0.3), cy = y + Math.floor(i / cols) * (bh + 0.18);
        s.addText([{ text: `${String.fromCharCode(65 + i)}   `, options: { bold: true, color: C.brand } }, ...rich(o)], { x: cx, y: cy, w: bw, h: bh, fontFace: FONT, fontSize: fs.opt, color: C.ink, fill: { color: C.tint2 }, line: { color: C.line, width: 1 }, rectRadius: 0.12, shape: pptx.ShapeType.roundRect, valign: "middle", margin: 8, fit: "shrink" });
      });
    }
    const a = content(kicker, "Answer", `Answer: ${ans}\n${q.why}`);
    a.addText(`✓  ${ans}`, { x: M, y: 1.6, w: W - 2 * M, h: 1.0, fontFace: FONT, fontSize: fs.q + 2, bold: true, color: C.good, fill: { color: C.goodSoft }, shape: pptx.ShapeType.roundRect, rectRadius: 0.12, margin: 12, valign: "middle", fit: "shrink" });
    a.addText(rich(q.q, { color: C.muted }), { x: M, y: 2.8, w: W - 2 * M, h: 0.9, fontFace: FONT, fontSize: 18, italic: true, valign: "top" });
    a.addText(rich(q.why), { x: M, y: 3.75, w: W - 2 * M, h: H - 3.75 - 0.8, fontFace: FONT, fontSize: fs.body, color: C.body, valign: "top" });
  }

  // ---------- Wrap-up ----------
  {
    const s = content("Check yourself", "Can you do this?", "Read each goal aloud; students show thumbs up, sideways or down. Revisit any lesson most students are unsure about before the unit test.");
    textBox(s, unit.lessons.map((l) => l.goal), { prefix: () => "☐  " });
  }
  {
    const s = content("Unit test", "📝  Unit test", "Students take the unit test on the platform: Computer → this unit → Unit test. It is timed and handed in automatically. Teachers see each student's first score on the unit page.");
    textBox(s, [`**${unit.test.length} questions**, different from the practice questions.`, "Take it on the platform: **Computer → this unit → Unit test**.", "Your **first** attempt is the score your teacher sees. You can try again for practice.", "Before the test, finish the practice questions of every lesson."], { prefix: () => "●  " });
  }
  {
    const s = pptx.addSlide();
    s.background = { color: C.dark };
    s.addText("Well done! 🎉", { x: 0, y: 2.6, w: W, h: 1.2, fontFace: FONT, fontSize: 54, bold: true, color: C.white, align: "center" });
    s.addText(`Next: practise "${unit.title}" on the platform`, { x: 0, y: 3.9, w: W, h: 0.6, fontFace: FONT, fontSize: 22, color: "C9C8FF", align: "center" });
  }

  const buffer = (await pptx.write({ outputType: "nodebuffer" })) as Buffer;
  return { buffer, name: deckFileName(unit) };
}
