// Kaushal Bodh (vocational projects, Classes 6–8): access, logbooks and the automatic progress report.
// Nothing here waits for a teacher: every logbook step is checked when it is saved, and the report is computed.
import "server-only";
import { prisma } from "./db";
import { studentSection } from "./student";
import { projectProgress, stepsOf, type Data, type ProjectProgress } from "./kaushalCheck";
import { PARTS, PROJECTS, isGrade, projectByKey, projectKey, projectsFor, type PartKey, type Project } from "../../prisma/content/kaushal";

export async function schoolHasKaushal(schoolId: string) {
  return (await prisma.schoolKaushal.count({ where: { schoolId } })) > 0;
}

/** The student's grade (6–8) when their school has Kaushal Bodh, else null. */
export async function kaushalGrade(user: { id: string; schoolId: string }) {
  if (!(await schoolHasKaushal(user.schoolId))) return null;
  const level = (await studentSection(user.id))?.classLevel;
  return level != null && isGrade(level) ? level : null;
}
export const kaushalOpenFor = async (user: { id: string; schoolId: string }) => (await kaushalGrade(user)) != null;

/** The project if this student may work on it (their grade, and it is their choice for that kind of work). */
export async function studentProject(user: { id: string; schoolId: string }, key: string) {
  const grade = await kaushalGrade(user);
  const p = projectByKey(key);
  if (!grade || !p || p.grade !== grade) return null;
  const choice = await prisma.kaushalChoice.findUnique({ where: { userId_part: { userId: user.id, part: p.part } } });
  return choice?.project === key ? p : null;
}

export const parseData = (s: string | null | undefined): Data => {
  try { const v = JSON.parse(s ?? "{}"); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch { return {}; }
};

/** A student's logbook for one project: saved data per step, and which steps are done. */
export async function logbook(userId: string, key: string) {
  const rows = await prisma.kaushalEntry.findMany({ where: { userId, project: key } });
  return Object.fromEntries(rows.map((r) => [r.step, { data: parseData(r.data), ok: r.ok, doneAt: r.doneAt, updatedAt: r.updatedAt }]));
}

export type PartRow = { part: PartKey; project: Project | null; progress: ProjectProgress | null; lastActive: Date | null };

/** Choice, progress and last activity for each kind of work, for many students at once. */
export async function progressFor(userIds: string[]): Promise<Map<string, PartRow[]>> {
  const [choices, entries, quizzes] = await Promise.all([
    prisma.kaushalChoice.findMany({ where: { userId: { in: userIds } } }),
    prisma.kaushalEntry.findMany({ where: { userId: { in: userIds } }, select: { userId: true, project: true, step: true, ok: true, updatedAt: true } }),
    prisma.kaushalQuizResult.findMany({ where: { userId: { in: userIds } } }),
  ]);
  const out = new Map<string, PartRow[]>();
  for (const id of userIds) {
    out.set(id, PARTS.map((part) => {
      const key = choices.find((c) => c.userId === id && c.part === part)?.project;
      const project = key ? projectByKey(key) : null;
      if (!project) return { part, project: null, progress: null, lastActive: null };
      const mine = entries.filter((e) => e.userId === id && e.project === key);
      const quiz = quizzes.find((q) => q.userId === id && q.project === key);
      const last = mine.reduce<Date | null>((a, e) => (!a || e.updatedAt > a ? e.updatedAt : a), quiz?.updatedAt ?? null);
      return { part, project, progress: projectProgress(project, mine.filter((e) => e.ok).map((e) => e.step), quiz?.best ?? null), lastActive: last };
    }));
  }
  return out;
}

/** Projects a school's students have completed (all steps and the quiz), newest first, for the Kaushal Mela. */
export async function completedInSchool(schoolId: string) {
  const users = await prisma.user.findMany({ where: { schoolId, role: "STUDENT", active: true }, select: { id: true, name: true } });
  const prog = await progressFor(users.map((u) => u.id));
  const done: { user: { id: string; name: string }; project: Project; lastActive: Date | null }[] = [];
  for (const u of users) for (const r of prog.get(u.id) ?? []) if (r.project && r.progress?.complete) done.push({ user: u, project: r.project, lastActive: r.lastActive });
  return done.sort((a, b) => (b.lastActive?.getTime() ?? 0) - (a.lastActive?.getTime() ?? 0));
}

/** The first photo in a student's logbook for a project (the gallery cover). */
export async function coverPhoto(userId: string, key: string) {
  const rows = await prisma.kaushalEntry.findMany({ where: { userId, project: key }, orderBy: { step: "asc" } });
  for (const r of rows) for (const v of Object.values(parseData(r.data))) {
    if (Array.isArray(v) && v[0] && typeof v[0] === "object" && "id" in v[0]) return String((v[0] as { id: string }).id);
  }
  return null;
}

export { PROJECTS, PARTS, projectByKey, projectKey, projectsFor, stepsOf };

/** Class 6–8 sections a teacher can see the report for (an admin sees every Class 6–8 section of the school). */
export async function reportSections(user: { id: string; schoolId: string; role: string }) {
  const where = user.role === "ADMIN"
    ? { schoolId: user.schoolId, classLevel: { in: [6, 7, 8] } }
    : { classLevel: { in: [6, 7, 8] }, teachers: { some: { userId: user.id } } };
  return prisma.classSection.findMany({ where, orderBy: [{ classLevel: "asc" }, { section: "asc" }] });
}

/** Overall Kaushal Bodh progress: the mean of the three kinds of work (a kind with no project chosen counts 0). */
export const overallPct = (rows: PartRow[]) => Math.round(rows.reduce((a, r) => a + (r.progress?.pct ?? 0), 0) / rows.length);
