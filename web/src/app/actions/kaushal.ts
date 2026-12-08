"use server";
// Kaushal Bodh: the super-admin's switch for a school, a student's project choices, logbook steps and the quiz.
// Every step is checked automatically when it is saved; teachers only read the report.
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { audit, requireUser } from "@/lib/auth";
import { addXp, award } from "@/lib/progress";
import { XP } from "@/lib/gamification";
import { saveUpload } from "@/lib/files";
import { gradeList } from "@/lib/codingPractice";
import { checkStep, projectProgress, stepsOf, type Data, type FileRef } from "@/lib/kaushalCheck";
import { kaushalGrade, parseData, progressFor, studentProject } from "@/lib/kaushal";
import { projectByKey } from "../../../prisma/content/kaushal";

const MAX_PHOTOS = 4;

/** Super-admin: switches Kaushal Bodh on or off for a school. */
export async function setSchoolKaushal(schoolId: string, on: boolean) {
  const hq = await requireUser("SUPERADMIN");
  const school = await prisma.school.findUnique({ where: { id: schoolId } });
  if (!school || school.isHq) throw new Error("School not found");
  if (on) await prisma.schoolKaushal.upsert({ where: { schoolId }, create: { schoolId }, update: {} });
  else await prisma.schoolKaushal.deleteMany({ where: { schoolId } });
  await audit(hq, on ? "kaushal.on" : "kaushal.off", school.name);
  revalidatePath(`/hq/schools/${schoolId}`);
}

/** Student: picks the project for one kind of work. Earlier logbooks are kept, so switching back loses nothing. */
export async function chooseKaushalProject(key: string) {
  const user = await requireUser("STUDENT");
  const p = projectByKey(String(key));
  if (!p || p.grade !== (await kaushalGrade(user))) throw new Error("This project is not for your class.");
  await prisma.kaushalChoice.upsert({ where: { userId_part: { userId: user.id, part: p.part } }, create: { userId: user.id, part: p.part, project: key }, update: { project: key } });
  revalidatePath("/student/kaushal");
}

export type StepResult = { ok: boolean; results: { id: string; ok: boolean; msg: string }[]; data: Data; xp: number; complete: boolean; error?: string };

/**
 * Student: saves one logbook step and checks it. FormData: `data` = JSON of the answers (photo fields hold the
 * photos already saved), and `photo:<fieldId>` = new photo files. The first time a step passes it earns XP; the
 * step that completes the project earns the project bonus (and badges).
 */
export async function saveKaushalStep(key: string, stepId: string, form: FormData): Promise<StepResult> {
  const user = await requireUser("STUDENT");
  const p = await studentProject(user, String(key));
  const step = p && stepsOf(p).find((s) => s.id === stepId);
  if (!p || !step) return { ok: false, results: [], data: {}, xp: 0, complete: false, error: "Choose this project first." };
  const before = await prisma.kaushalEntry.findUnique({ where: { userId_project_step: { userId: user.id, project: key, step: stepId } } });
  const old = parseData(before?.data);
  const sent = parseData(String(form.get("data") ?? "{}").slice(0, 50_000));
  const data: Data = {};
  try {
    for (const f of step.fields) {
      let v = sent[f.id];
      if (f.kind === "photo") {
        // Keep only photos that were already in this step (no borrowing other people's file ids), then add new ones.
        const had = (Array.isArray(old[f.id]) ? old[f.id] : []) as FileRef[];
        const keep = Array.isArray(v) ? had.filter((h) => (v as FileRef[]).some((x) => x?.id === h.id)) : had;
        const added: FileRef[] = [];
        for (const file of form.getAll(`photo:${f.id}`)) {
          if (keep.length + added.length >= MAX_PHOTOS) break;
          if (!(file instanceof File) || !file.type.startsWith("image/")) continue;
          const saved = await saveUpload(file, user.id);
          if (saved) added.push({ id: saved.id, name: saved.filename });
        }
        v = [...keep, ...added];
      }
      if (f.kind === "tool" && f.tool === "scratch" && v && typeof v === "object" && (v as { done?: boolean }).done) {
        // The Scratch game counts once the student has a project saved in the Coding Lab.
        const n = await prisma.codingProject.count({ where: { ownerId: user.id } });
        v = { done: n > 0 };
      }
      if (v !== undefined) data[f.id] = v;
    }
  } catch (e) {
    return { ok: false, results: [], data: old, xp: 0, complete: false, error: e instanceof Error ? e.message : "Could not save the photo." };
  }
  const check = checkStep(step, data);
  const firstPass = check.ok && !before?.doneAt;
  await prisma.kaushalEntry.upsert({
    where: { userId_project_step: { userId: user.id, project: key, step: stepId } },
    create: { userId: user.id, project: key, step: stepId, data: JSON.stringify(data), ok: check.ok, doneAt: check.ok ? new Date() : null },
    update: { data: JSON.stringify(data), ok: check.ok, ...(firstPass ? { doneAt: new Date() } : {}) },
  });
  let xp = 0;
  if (firstPass) { xp += XP.KAUSHAL_STEP; await addXp(prisma, user.id, XP.KAUSHAL_STEP, `Kaushal Bodh: ${p.title}, ${step.title}`); }
  const complete = await finishIfComplete(user.id, key);
  if (complete) xp += XP.KAUSHAL_PROJECT;
  revalidatePath(`/student/kaushal/${key}`);
  return { ok: check.ok, results: check.results, data, xp, complete };
}

/** When a project has just become complete: the bonus XP once, and the badges. Returns true if it happened now. */
async function finishIfComplete(userId: string, key: string) {
  const p = projectByKey(key)!;
  const [entries, quiz] = await Promise.all([
    prisma.kaushalEntry.findMany({ where: { userId, project: key, ok: true }, select: { step: true } }),
    prisma.kaushalQuizResult.findUnique({ where: { userId_project: { userId, project: key } } }),
  ]);
  if (!projectProgress(p, entries.map((e) => e.step), quiz?.best ?? null).complete) return false;
  const reason = `Kaushal Bodh project complete: ${p.title}`;
  if (await prisma.xpEvent.findFirst({ where: { userId, reason } })) return false;
  await addXp(prisma, userId, XP.KAUSHAL_PROJECT, reason);
  await award(prisma, userId, "KAUSHAL_FIRST");
  const rows = (await progressFor([userId])).get(userId) ?? [];
  if (rows.every((r) => r.progress?.complete)) await award(prisma, userId, "KAUSHAL_ALL");
  return true;
}

/** Student: marks the project quiz on the server and keeps the best score. New best marks earn XP. */
export async function checkKaushalQuiz(key: string, answers: (string | null)[]) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  const p = user.role === "STUDENT" ? await studentProject(user, String(key)) : projectByKey(String(key));
  if (!p || !Array.isArray(answers)) throw new Error("Project not found");
  const { checked, score, total } = gradeList(p.quiz, answers.slice(0, 50).map((a) => (a == null ? null : String(a).slice(0, 40))));
  if (user.role !== "STUDENT") return { checked, score, total, best: score, xp: 0, saved: false };
  const where = { userId_project: { userId: user.id, project: key } };
  const before = await prisma.kaushalQuizResult.findUnique({ where });
  const best = Math.max(before?.best ?? 0, score);
  await prisma.kaushalQuizResult.upsert({ where, create: { userId: user.id, project: key, total, best, last: score }, update: { total, best, last: score, tries: { increment: 1 } } });
  let xp = (best - (before?.best ?? 0)) * XP.PRACTICE_CORRECT;
  await addXp(prisma, user.id, xp, `Kaushal Bodh quiz: ${p.title}`);
  if (await finishIfComplete(user.id, key)) xp += XP.KAUSHAL_PROJECT;
  revalidatePath(`/student/kaushal/${key}`);
  return { checked, score, total, best, xp, saved: true };
}
