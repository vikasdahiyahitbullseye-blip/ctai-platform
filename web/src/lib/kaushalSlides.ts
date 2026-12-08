// Classroom slide deck (.pptx) for one Kaushal Bodh project: the project, goals, materials, safety, words,
// one slide per activity (what and why, then the steps), learning from others, reflection, and quiz questions
// (each followed by its answer). The text is the platform's own project content.
import PptxGenJS from "pptxgenjs";
import { answerText } from "./codingPractice";
import { PART_INFO, projectByKey, totalPeriods, type PracticeQ, type Project } from "../../prisma/content/kaushal";

const W = 13.333, H = 7.5, M = 0.6;
const C = { brand: "15803D", dark: "14532D", accent: "F2792A", body: "1F2937", muted: "6B7280", tint: "ECFDF5", white: "FFFFFF", good: "16A34A" };
const FONT = "Calibri";
const plain = (s: string) => s.replace(/\*\*([^*]+)\*\*/g, "$1");

/** Splits a list into groups that fit a slide (by total characters). */
export function chunk(items: string[], max = 520) {
  const out: string[][] = [];
  let cur: string[] = [], len = 0;
  for (const t of items) {
    if (cur.length && len + t.length > max) { out.push(cur); cur = []; len = 0; }
    cur.push(t); len += t.length + 40;
  }
  if (cur.length) out.push(cur);
  return out;
}

export const kaushalDeckName = (p: Project) => `Kaushal-Bodh-Class-${p.grade}-${p.title}`.replace(/[^A-Za-z0-9]+/g, "-").replace(/-$/, "") + ".pptx";

export async function buildKaushalDeck(key: string) {
  const p = projectByKey(key);
  if (!p) throw new Error(`No project ${key}`);
  const part = PART_INFO[p.part];
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "Hitbullseye";
  pptx.title = `Kaushal Bodh · Class ${p.grade} · ${p.title}`;
  pptx.defineSlideMaster({
    title: "C", background: { color: C.white },
    objects: [
      { rect: { x: 0, y: 0, w: W, h: 0.14, fill: { color: C.brand } } },
      { rect: { x: 0, y: 0, w: 2.2, h: 0.14, fill: { color: C.accent } } },
      { text: { text: `Kaushal Bodh · Class ${p.grade} · ${p.title}`, options: { x: M, y: H - 0.45, w: 10.5, h: 0.3, fontFace: FONT, fontSize: 11, color: C.muted } } },
    ],
    slideNumber: { x: W - 1.1, y: H - 0.45, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, color: C.muted, align: "right" },
  });
  const slide = (kicker: string, title: string, notes?: string) => {
    const s = pptx.addSlide({ masterName: "C" });
    s.addText(kicker.toUpperCase(), { x: M, y: 0.35, w: W - 2 * M, h: 0.35, fontFace: FONT, fontSize: 13, bold: true, color: C.accent, charSpacing: 2 });
    s.addText(plain(title), { x: M, y: 0.68, w: W - 2 * M, h: 0.8, fontFace: FONT, fontSize: 34, bold: true, color: C.dark, valign: "top", fit: "shrink" });
    if (notes) s.addNotes(notes);
    return s;
  };
  const list = (s: ReturnType<typeof slide>, items: string[], opts: { numbered?: boolean; x?: number; y?: number; w?: number; h?: number; size?: number } = {}) => {
    const len = items.reduce((a, t) => a + t.length + 30, 0);
    const size = opts.size ?? (len < 250 ? 28 : len < 400 ? 24 : len < 600 ? 21 : 18);
    s.addText(items.map((t) => ({ text: plain(t), options: { bullet: opts.numbered ? { type: "number" as const } : true, breakLine: true } })),
      { x: opts.x ?? M, y: opts.y ?? 1.65, w: opts.w ?? W - 2 * M, h: opts.h ?? H - 2.4, fontFace: FONT, fontSize: size, color: C.body, valign: "top", paraSpaceAfter: 8, fit: "shrink" });
  };
  const listSlides = (kicker: string, title: string, items: string[], numbered = false, notes?: string) =>
    chunk(items).forEach((g, i, all) => list(slide(kicker, all.length > 1 ? `${title} (${i + 1}/${all.length})` : title, notes), g, { numbered }));

  // Title
  {
    const s = pptx.addSlide();
    s.background = { color: C.dark };
    s.addText(`KAUSHAL BODH · CLASS ${p.grade} · ${part.title.toUpperCase()}`, { x: M, y: 0.9, w: 11, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: "BBF7D0", charSpacing: 2 });
    s.addText(p.title, { x: M, y: 1.6, w: 8.6, h: 1.9, fontFace: FONT, fontSize: 50, bold: true, color: C.white, valign: "top", fit: "shrink" });
    s.addText(p.summary, { x: M, y: 3.7, w: 8.6, h: 1.2, fontFace: FONT, fontSize: 20, color: "DCFCE7", valign: "top", fit: "shrink" });
    s.addText(`${p.activities.length} activities · about ${totalPeriods(p)} periods · links with ${p.links}`, { x: M, y: 5.3, w: 11, h: 0.45, fontFace: FONT, fontSize: 16, color: "BBF7D0" });
    s.addText(p.icon, { x: W - 3.8, y: 1.5, w: 2.6, h: 2.6, fontSize: 110, align: "center", valign: "middle" });
    s.addNotes("Students keep an online logbook for each step; the platform checks it automatically and updates your progress report. Use these slides to introduce each activity.");
  }
  listSlides("Introduction", `Why ${p.title}?`, p.intro);
  listSlides("Goals", "What will I be able to do?", p.goals);
  {
    const s = slide("Get ready", "What will I need? · Keeping safe");
    s.addText("🧰 What will I need?", { x: M, y: 1.6, w: 5.9, h: 0.5, fontFace: FONT, fontSize: 22, bold: true, color: C.brand });
    list(s, p.materials, { x: M, y: 2.15, w: 5.9, h: 4.6, size: p.materials.join("").length > 300 ? 16 : 20 });
    s.addShape(pptx.ShapeType.rect, { x: 6.9, y: 1.6, w: W - 6.9 - M, h: 5.2, fill: { color: "FFF4E5" }, line: { color: "FFF4E5" } });
    s.addText("⛑️ Keeping safe", { x: 7.1, y: 1.7, w: 5.3, h: 0.5, fontFace: FONT, fontSize: 22, bold: true, color: "9A5B00" });
    list(s, p.safety, { x: 7.1, y: 2.25, w: 5.4, h: 4.4, size: p.safety.join("").length > 300 ? 16 : 20 });
  }
  listSlides("Before we start", "What I need to know first", p.before);
  listSlides("Words to know", "Words to know", p.words.map(([w, m]) => `**${w}**: ${m}`));
  p.activities.forEach((a, i) => {
    const notes = `${a.periods} period(s). ${a.tip ? `Tip: ${plain(a.tip)} ` : ""}Logbook: ${a.fields.map((f) => f.label).join(" | ")}`;
    listSlides(`Activity ${i + 1} · ${a.periods} period${a.periods > 1 ? "s" : ""}`, a.title, a.about, false, notes);
    listSlides(`Activity ${i + 1} · Do it`, `${a.title}: steps`, [...a.steps, ...(a.tip ? [`💡 ${a.tip}`] : [])], true, notes);
  });
  listSlides("Learning from others", "What did I learn from others?", [
    "Who did you learn from: a classmate, an expert, a worker, a family member?",
    "What did you learn, and how did you use it in your project?",
    "What did you notice about the effort and skill of people who do this work every day?",
  ]);
  listSlides("Reflect", "Think and answer", p.think, true);
  listSlides("Take it further", "What else can I do?", p.more);
  // Quick check: 4 questions, each followed by its answer.
  p.quiz.slice(0, 4).forEach((q: PracticeQ, i) => {
    const opts = q.type === "mcq" ? q.options.map((o, j) => `${"ABCD"[j]}. ${o}`) : q.type === "tf" ? ["True", "False"] : [];
    const s = slide(`Quick check ${i + 1}`, q.q);
    if (opts.length) list(s, opts, { y: 2.0 });
    const a = slide(`Quick check ${i + 1} · answer`, q.q);
    a.addShape(pptx.ShapeType.rect, { x: M, y: 2.0, w: W - 2 * M, h: 1.0, fill: { color: C.tint }, line: { color: C.good } });
    a.addText(`✓ ${answerText(q)}`, { x: M + 0.2, y: 2.0, w: W - 2 * M - 0.4, h: 1.0, fontFace: FONT, fontSize: 28, bold: true, color: C.good, valign: "middle", fit: "shrink" });
    a.addText(plain(q.why), { x: M, y: 3.3, w: W - 2 * M, h: 3.0, fontFace: FONT, fontSize: 24, color: C.body, valign: "top", fit: "shrink" });
  });
  {
    const s = slide("Wrap-up", "Finish your logbook and the quiz");
    list(s, ["Fill in every logbook step on the platform, with photos of your work.", "Green ticks mean a step is done. Red notes tell you what to add.", `Take the 10-question project quiz. You need 6 right to complete ${p.title}.`, "Finished projects appear in our school's Kaushal Mela gallery."]);
  }
  const buffer = (await pptx.write({ outputType: "nodebuffer" })) as Buffer;
  return { buffer, slides: (pptx as unknown as { slides: unknown[] }).slides?.length ?? 0 };
}
