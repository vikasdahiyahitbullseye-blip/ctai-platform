// Content sync: puts the curriculum, the question bank, teaching resources, project kits and the class library into a
// database without touching schools, people or their work. Safe to run again and again (prisma/sync-content.ts runs it
// on servers; prisma/seed.ts runs it on an empty database before adding the demo school).
//
// Rules
// - Chapters are matched by (class, part, number); questions and project kits by their code.
// - A question's review state (approval, approvedById, approvedAt) is never changed for an existing question.
// - Questions dropped from the content files are retired (status RETIRED), never deleted: attempts point at them.
// - Each synced question and kit remembers a hash of what the sync last wrote (syncHash). If the row no longer matches
//   it, someone changed it in the studio or a reviewer rejected it, and the sync leaves it alone (reported as "kept").
// - Subject links and resources are only added (new chapters / new resources): they are edited in the studio.
import { createHash } from "node:crypto";
import type { PrismaClient, Prisma } from "@prisma/client";
import { CURRICULUM } from "../../src/lib/constants";
import { buildClassLibrary } from "../../src/lib/library";
import { class3 } from "./class3";
import { class6, class6Short } from "./class6";
import { class4 } from "./class4";
import { class5 } from "./class5";
import { class7 } from "./class7";
import { class8 } from "./class8";
import { class3more } from "./class3more";
import { class6more } from "./class6more";
import { CONNECTIONS } from "./connections";
import { PROJECT_KITS } from "./projects";
import { RESOURCES } from "./resources";
import type { SeedQuestion } from "./types";
import { balanceOptions } from "./balance";
import { finishSolution } from "./solution";
import { generateBank, generateCbseLevel, generateScenario } from "./gen";
import { generateBalanced, type ChapterStats } from "./gen/v3";
import { generateBookSets } from "./gen/v3/book";
import { placeByKind } from "./gen/v3/cbseKinds";
import { cbseQuestions } from "./cbse";
import { standaloneHelpbook, standaloneCbseStem, trimCbseSolution } from "./standalone";
import { HELPBOOK, helpbookRef, solutionWithAnswer, workedSolution, workedFigures } from "./helpbook";

const CLASSES = [3, 4, 5, 6, 7, 8];

/** The fields of a question that come from the content files (everything except review state and authorship). */
type QContent = {
  code: string; classLevel: number; chapterKey: string; skills: string; type: string; difficulty: number; stem: string; options: string;
  figure: string | null; optionFigures: string | null; answer: string; solution: string; solutionFigures: string | null; visual: string | null;
  hint: string | null; marks: number; timeSec: number; isPuzzle: boolean; source: string; family: string | null; sourceRef: string | null; status: string;
};
/** Review state a brand-new question starts with. */
type QNew = QContent & { approval: string; approved: boolean };

const sha = (v: unknown) => createHash("sha256").update(JSON.stringify(v)).digest("hex").slice(0, 32);
const Q_KEYS = ["code", "classLevel", "chapterKey", "skills", "type", "difficulty", "stem", "options", "figure", "optionFigures", "answer", "solution", "solutionFigures", "visual", "hint", "marks", "timeSec", "isPuzzle", "source", "family", "sourceRef", "status"] as const;
export const qHash = (q: QContent) => sha(Q_KEYS.map((k) => q[k] ?? null));

/** Every question in the content files, in a fixed order (codes depend on it: add new questions at the end of a list). */
export function buildQuestions(chapterKeys: Set<string>): QNew[] {
  const out: QNew[] = [];
  const counters: Record<string, number> = {};
  const add = (cls: number, list: SeedQuestion[], source = "AUTHORED", current = false) => {
    for (const raw of list) {
      const q = balanceOptions(raw);
      const part = q.part ?? "CT";
      const key = `${cls}-${part}-${q.ch}`;
      if (!chapterKeys.has(key)) continue; // only chapters in the CBSE handbooks
      counters[key] = (counters[key] ?? 0) + 1;
      out.push({
        code: `C${cls}-${part}-${source === "GENERATED" ? "G" : ""}${q.type === "SHORT" ? "S" : ""}${String(q.ch).padStart(2, "0")}-${q.skills[0].slice(0, 3)}-${String(counters[key]).padStart(4, "0")}`,
        classLevel: cls, chapterKey: key, skills: q.skills.join(","), type: q.type, difficulty: q.d, stem: q.stem,
        options: JSON.stringify(q.options ?? []), answer: JSON.stringify(q.answer), solution: finishSolution(q),
        solutionFigures: q.solutionFigures?.length ? JSON.stringify(q.solutionFigures) : null, visual: q.visual ? JSON.stringify(q.visual) : null,
        hint: q.hint ?? null, marks: q.d === 3 ? 2 : 1, timeSec: 45 + q.d * 30, isPuzzle: !!q.puzzle,
        figure: q.figure ? JSON.stringify(q.figure) : null, optionFigures: q.optionFigures ? JSON.stringify(q.optionFigures) : null,
        source,
        // The first bank was easier and shorter than the CBSE handbooks; it is kept for history but retired.
        status: current ? "PUBLISHED" : "RETIRED",
        // Hand-written questions are signed off; generated ones wait for a reviewer (still usable meanwhile).
        approval: source === "GENERATED" ? "UNREVIEWED" : "APPROVED", approved: source !== "GENERATED",
        family: q.family ?? null, sourceRef: q.ref ?? null,
      });
    }
  };
  add(3, class3);
  add(6, [...class6, ...class6Short]);
  add(3, class3more);
  add(6, class6more);
  add(4, class4);
  add(5, class5);
  add(7, class7);
  add(8, class8);

  // Top every chapter up to 40 practice items with question families (flagged as GENERATED for review).
  const authored: Record<number, SeedQuestion[]> = { 3: [...class3, ...class3more], 4: class4, 5: class5, 6: [...class6, ...class6Short, ...class6more], 7: class7, 8: class8 };
  for (const [cls, list] of Object.entries(generateBank(authored))) add(Number(cls), list, "GENERATED");

  // CT bank: the help-book questions (CBSE level; the Thinking Spot puzzles are the Puzzle of the Day).
  for (const r of HELPBOOK) {
    const key = `${r.c}-CT-${r.ch}`;
    if (!chapterKeys.has(key)) continue;
    const own = standaloneHelpbook(r, HELPBOOK);
    out.push({
      code: `HB-${r.c}-CT-${String(r.ch).padStart(2, "0")}-${r.label}`, classLevel: r.c, chapterKey: key, skills: r.skills.join(","), type: "MCQ",
      difficulty: r.d, stem: own.stem, options: JSON.stringify(r.options), answer: JSON.stringify(r.answer),
      solution: finishSolution({ type: "MCQ", options: r.options, answer: r.answer, solution: workedSolution(r) ?? solutionWithAnswer(r) }),
      solutionFigures: workedFigures(r)?.length ? JSON.stringify(workedFigures(r)) : null, visual: null, hint: null,
      marks: r.d === 3 ? 2 : 1, timeSec: 60 + r.d * 30, isPuzzle: r.label.startsWith("P"),
      figure: own.figure ? JSON.stringify(own.figure) : null, optionFigures: null,
      source: "AUTHORED", family: "HELPBOOK", sourceRef: helpbookRef(r), status: "PUBLISHED", approval: "APPROVED", approved: true,
    });
  }

  // CBSE-level generated questions top every CT chapter up to 40 practice items (help book + CBSE handbook + these).
  const have: Record<string, number> = {};
  for (const r of HELPBOOK) if (!r.label.startsWith("P")) have[`${r.c}-CT-${r.ch}`] = (have[`${r.c}-CT-${r.ch}`] ?? 0) + 1;
  for (const q of cbseQuestions()) if (q.type !== "SHORT") have[q.chapterKey] = (have[q.chapterKey] ?? 0) + 1;
  for (const [cls, list] of Object.entries(generateCbseLevel(have))) add(Number(cls), list, "GENERATED", true);
  for (const [cls, list] of Object.entries(generateScenario(have))) add(Number(cls), list, "GENERATED", true);

  // CBSE handbook questions (before the balanced top-up, which counts them).
  for (const q of cbseQuestions()) {
    if (!chapterKeys.has(q.chapterKey)) continue;
    out.push({
      code: q.code, classLevel: q.classLevel, chapterKey: q.chapterKey, skills: q.skills.join(","), type: q.type, difficulty: q.difficulty,
      stem: standaloneCbseStem(q.code, q.stem), options: JSON.stringify(q.options), answer: JSON.stringify(q.answer),
      solution: q.type === "SHORT" ? q.solution : finishSolution({ type: q.type, options: q.options, answer: q.answer as never, solution: trimCbseSolution(q.solution) }),
      solutionFigures: q.solutionFigures?.length ? JSON.stringify(q.solutionFigures) : null, visual: null, hint: null,
      marks: q.type === "SHORT" ? 2 : 1, timeSec: q.type === "SHORT" ? 180 : 90, isPuzzle: false,
      figure: q.figure ? JSON.stringify(q.figure) : null, optionFigures: null,
      source: "CBSE", family: null, sourceRef: q.sourceRef, status: "PUBLISHED", approval: "UNREVIEWED", approved: false,
    });
  }

  // Balanced bank (v3): top every chapter up so that Easy / Medium / Hard are equal, every skill has its share,
  // True/False, Fill-in and Numeric questions reach their minimums and plenty of questions have pictures.
  // First the old help-book "More practice" sets, kept only where a chapter's CBSE questions are of the same kind
  // (moved to that chapter, or dropped: see cbseKinds.ts). Then the top-up.
  for (const [cls, list] of Object.entries(placeByKind(generateBookSets()))) add(Number(cls), list, "GENERATED", true);
  const stats: Record<string, ChapterStats> = {};
  for (const q of out) {
    if (q.status !== "PUBLISHED" || q.isPuzzle) continue;
    const s = (stats[q.chapterKey] ??= { d: {}, skills: {}, types: {}, pics: 0, short: 0 });
    if (q.type === "SHORT") { s.short++; continue; }
    s.d[q.difficulty] = (s.d[q.difficulty] ?? 0) + 1;
    for (const k of q.skills.split(",")) s.skills[k] = (s.skills[k] ?? 0) + 1;
    s.types[q.type] = (s.types[q.type] ?? 0) + 1;
    if (q.figure || q.optionFigures) s.pics++;
  }
  for (const [cls, list] of Object.entries(generateBalanced(stats))) add(Number(cls), list, "GENERATED", true);
  return out;
}

export type SyncReport = {
  chapters: { created: number; updated: number };
  questions: { created: number; updated: number; retired: number; unchanged: number; kept: string[]; clashes: string[] };
  kits: { created: number; updated: number; unchanged: number; kept: string[] };
  resources: { created: number };
  library: string[];
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const resourceCode = (r: { classLevel: number; kind: string; title: string }) => `R${r.classLevel}-${r.kind}-${slug(r.title)}`;

type Kit = (typeof PROJECT_KITS)[number];
const kitShape = (k: Kit) => ({
  kit: { classLevel: k.classLevel, title: k.title, tagline: k.tagline, emoji: k.emoji, drivingQuestion: k.drivingQuestion, overview: k.overview, subjects: k.subjects.join(","), skills: k.skills.join(","), hours: k.hours, finalProduct: k.finalProduct },
  milestones: k.milestones.map((m, i) => ({ position: i + 1, phase: m.phase, title: m.title, sessions: m.sessions, studentTask: m.studentTask, teacherGuide: m.teacherGuide, deliverable: m.deliverable, evidence: (m.evidence ?? "ANY") as string })),
  criteria: k.rubric.map((c, i) => ({ position: i + 1, name: c.name, levels: JSON.stringify(c.levels) })),
});
type KitShape = ReturnType<typeof kitShape>;
const kitHash = (s: KitShape) => sha([s.kit, s.milestones, s.criteria]);

/**
 * Bring the content in the database up to date with the content files. `dryRun` reports what would change and writes
 * nothing (the class library is not rebuilt in a dry run).
 */
export async function syncContent(db: PrismaClient, opts: { dryRun?: boolean; log?: (s: string) => void } = {}): Promise<SyncReport> {
  const { dryRun = false, log = () => {} } = opts;
  const report: SyncReport = {
    chapters: { created: 0, updated: 0 }, questions: { created: 0, updated: 0, retired: 0, unchanged: 0, kept: [], clashes: [] },
    kits: { created: 0, updated: 0, unchanged: 0, kept: [] }, resources: { created: 0 }, library: [],
  };

  // ---------- Chapters (and, for new chapters, their subject links) ----------
  const chapterId: Record<string, string> = {};
  const existingChapters = await db.chapter.findMany();
  const byKey = new Map(existingChapters.map((c) => [`${c.classLevel}-${c.part}-${c.number}`, c]));
  for (const [cls, parts] of Object.entries(CURRICULUM)) {
    for (const [part, titles] of Object.entries(parts)) {
      for (const [i, title] of (titles as string[]).entries()) {
        const key = `${cls}-${part}-${i + 1}`;
        const hours = part === "AI" ? 5 : null;
        const old = byKey.get(key);
        if (old) {
          chapterId[key] = old.id;
          if (old.title !== title || old.hours !== hours) {
            report.chapters.updated++;
            if (!dryRun) await db.chapter.update({ where: { id: old.id }, data: { title, hours } });
          }
          continue;
        }
        report.chapters.created++;
        if (dryRun) { chapterId[key] = `new:${key}`; continue; }
        const conn = CONNECTIONS[key];
        const c = await db.chapter.create({ data: { classLevel: Number(cls), part, number: i + 1, title, hours, focus: conn?.focus } });
        chapterId[key] = c.id;
        const links = [...(conn?.links ?? [])];
        if (part === "CT") links.unshift({ subject: "MATHS", topic: `NCERT Mathematics — "${title}"`, how: "This CT chapter is the companion to the Maths chapter of the same name: teach the Maths concept, then use these thinking questions in the same period." });
        if (links.length) await db.subjectLink.createMany({ data: links.map((l) => ({ chapterId: c.id, ...l })) });
      }
    }
  }
  log(`Chapters: ${report.chapters.created} new, ${report.chapters.updated} renamed`);

  // ---------- Questions ----------
  const content = buildQuestions(new Set(Object.keys(chapterId)));
  const keyOfChapter = new Map(Object.entries(chapterId).map(([k, v]) => [v, k]));
  const rows = await db.question.findMany({ select: { id: true, syncHash: true, ...Object.fromEntries(Q_KEYS.filter((k) => k !== "chapterKey").map((k) => [k, true])), chapterId: true } as Prisma.QuestionSelect });
  const existing = new Map(rows.map((r) => [r.code as string, r as unknown as Record<string, unknown> & { id: string; syncHash: string | null; chapterId: string }]));
  const asContent = (r: Record<string, unknown> & { chapterId: string }) => ({ ...r, chapterKey: keyOfChapter.get(r.chapterId) ?? r.chapterId }) as unknown as QContent;
  const fields = (q: QContent) => { const { chapterKey, ...rest } = q; return { ...rest, chapterId: chapterId[chapterKey] }; };
  const toCreate: Prisma.QuestionCreateManyInput[] = [];
  const now = new Date();
  for (const q of content) {
    const { approval, approved, ...c } = q;
    const h = qHash(c);
    const row = existing.get(c.code);
    if (!row) {
      report.questions.created++;
      toCreate.push({ ...fields(c), approval, approvedAt: approved ? now : null, syncHash: h });
      continue;
    }
    if (row.syncHash === h) { report.questions.unchanged++; continue; }
    if (row.syncHash === null) {
      // Made before syncs were tracked: adopt it if it matches, otherwise the code belongs to someone else's question.
      if (qHash(asContent(row)) === h) { report.questions.unchanged++; if (!dryRun) await db.question.update({ where: { id: row.id }, data: { syncHash: h } }); }
      else report.questions.clashes.push(c.code);
      continue;
    }
    if (qHash(asContent(row)) !== row.syncHash) { report.questions.kept.push(c.code); continue; } // edited here since the last sync
    report.questions.updated++;
    if (!dryRun) await db.question.update({ where: { id: row.id }, data: { ...fields(c), syncHash: h, version: { increment: 1 } } });
  }
  if (!dryRun) for (let i = 0; i < toCreate.length; i += 1000) await db.question.createMany({ data: toCreate.slice(i, i + 1000) });
  // Questions the sync once wrote that are no longer in the content files.
  const inContent = new Set(content.map((q) => q.code));
  const gone = rows.filter((r) => r.syncHash !== null && !inContent.has(r.code as string) && r.status !== "RETIRED");
  report.questions.retired = gone.length;
  if (!dryRun && gone.length) await db.question.updateMany({ where: { id: { in: gone.map((r) => r.id) } }, data: { status: "RETIRED", syncHash: null } });
  const qr = report.questions;
  log(`Questions: ${qr.created} new, ${qr.updated} updated, ${qr.retired} retired, ${qr.unchanged} unchanged, ${qr.kept.length} kept (edited in the studio or rejected)${qr.clashes.length ? `, ${qr.clashes.length} skipped: code already used by a studio question (${qr.clashes.slice(0, 5).join(", ")}…)` : ""}`);

  // ---------- Resources (added once; edited in the studio afterwards) ----------
  for (const r of RESOURCES) {
    const code = resourceCode(r);
    if (await db.resource.findUnique({ where: { code }, select: { id: true } })) continue;
    const chId = r.ch ? chapterId[r.ch] : null;
    // A resource made by an older seed (no code yet): give it its code instead of adding a copy.
    const legacy = await db.resource.findFirst({ where: { code: null, title: r.title, classLevel: r.classLevel, kind: r.kind }, select: { id: true } });
    if (dryRun) { if (!legacy) report.resources.created++; continue; }
    if (legacy) { await db.resource.update({ where: { id: legacy.id }, data: { code } }); continue; }
    report.resources.created++;
    await db.resource.create({ data: { code, title: r.title, kind: r.kind, audience: r.audience, classLevel: r.classLevel, chapterId: chId, description: r.description, body: r.body } });
  }
  log(`Resources: ${report.resources.created} new`);

  // ---------- Project kits ----------
  for (const k of PROJECT_KITS) {
    const s = kitShape(k);
    const h = kitHash(s);
    const row = await db.projectKit.findUnique({ where: { code: k.code }, include: { milestones: { orderBy: { position: "asc" } }, criteria: { orderBy: { position: "asc" } } } });
    if (!row) {
      report.kits.created++;
      if (!dryRun) await db.projectKit.create({ data: { code: k.code, ...s.kit, syncHash: h, milestones: { create: s.milestones }, criteria: { create: s.criteria } } });
      continue;
    }
    if (row.syncHash === h) { report.kits.unchanged++; continue; }
    const current: KitShape = {
      kit: { classLevel: row.classLevel, title: row.title, tagline: row.tagline, emoji: row.emoji, drivingQuestion: row.drivingQuestion, overview: row.overview, subjects: row.subjects, skills: row.skills, hours: row.hours, finalProduct: row.finalProduct },
      milestones: row.milestones.map((m) => ({ position: m.position, phase: m.phase, title: m.title, sessions: m.sessions, studentTask: m.studentTask, teacherGuide: m.teacherGuide, deliverable: m.deliverable, evidence: m.evidence })),
      criteria: row.criteria.map((c) => ({ position: c.position, name: c.name, levels: c.levels })),
    };
    if (row.syncHash !== null && kitHash(current) !== row.syncHash) { report.kits.kept.push(k.code); continue; }
    if (row.syncHash === null && kitHash(current) !== h) { report.kits.kept.push(k.code); continue; } // made before syncs were tracked, and edited
    report.kits.updated++;
    if (dryRun) continue;
    await db.projectKit.update({ where: { id: row.id }, data: { ...s.kit, syncHash: h } });
    // Milestones and rubric rows are matched by position, so team work and scores stay attached.
    for (const m of s.milestones) {
      const old = row.milestones.find((x) => x.position === m.position);
      if (old) await db.projectMilestone.update({ where: { id: old.id }, data: m });
      else await db.projectMilestone.create({ data: { ...m, kitId: row.id } });
    }
    for (const old of row.milestones.filter((x) => x.position > s.milestones.length)) {
      if (!(await db.milestoneSubmission.count({ where: { milestoneId: old.id } }))) await db.projectMilestone.delete({ where: { id: old.id } });
    }
    for (const c of s.criteria) {
      const old = row.criteria.find((x) => x.position === c.position);
      if (old) await db.rubricCriterion.update({ where: { id: old.id }, data: c });
      else await db.rubricCriterion.create({ data: { ...c, kitId: row.id } });
    }
    for (const old of row.criteria.filter((x) => x.position > s.criteria.length)) {
      if (!(await db.rubricScore.count({ where: { criterionId: old.id } }))) await db.rubricCriterion.delete({ where: { id: old.id } });
    }
  }
  log(`Project kits: ${report.kits.created} new, ${report.kits.updated} updated, ${report.kits.unchanged} unchanged, ${report.kits.kept.length} kept (edited in the studio)`);

  // ---------- Class library and yearly plan (src/lib/library.ts, idempotent) ----------
  if (!dryRun) {
    for (const cls of CLASSES) {
      const r = await buildClassLibrary(db, cls);
      const line = `Class ${cls}: ${r.periods} periods, ${r.modules} modules, ${r.videos} video scripts, ${r.chapterTests} chapter tests, ${r.worksheets} worksheets, ${r.assignments} assignments, ${r.monthly} monthly, ${r.term} term papers, ${r.mocks} practice papers, ${r.kits} activity kits`;
      report.library.push(line);
      log(line);
    }
  }
  return report;
}
