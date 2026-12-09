"use server";
// Teachers open and close Scratch Lab chapter tests and projects for a section, or keep them open all the time.
// Students start an open project themselves: each section gets one self-serve run per project.
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentSection } from "@/lib/student";
import { sectionAllows, type UnlockKind } from "@/lib/unlocks";

async function manageable(sectionId: string) {
  const user = await requireUser("TEACHER", "ADMIN");
  const section = await prisma.classSection.findUnique({ where: { id: sectionId } });
  if (!section || section.schoolId !== user.schoolId) notFound();
  if (user.role === "TEACHER" && !(await prisma.teacherAssignment.findFirst({ where: { userId: user.id, sectionId } }))) notFound();
  return { user, section };
}

function refresh() {
  revalidatePath("/teacher/coding/learn", "layout");
  revalidatePath("/teacher/projects", "layout");
  revalidatePath("/student/coding/learn", "layout");
  revalidatePath("/student/projects", "layout");
  revalidatePath("/teacher/python", "layout");
  revalidatePath("/student/python", "layout");
}

/** Switches a section between "open all the time" and "only what a teacher opens". */
export async function setAlwaysOpen(sectionId: string, kind: UnlockKind, on: boolean) {
  await manageable(sectionId);
  await prisma.classSection.update({ where: { id: sectionId }, data: kind === "PROJECT" ? { projectsAlwaysOpen: on } : { testsAlwaysOpen: on } });
  refresh();
}

/** Opens or closes one test (ref "cls.n") or project (ref = kit id) for a section. */
export async function setUnlock(sectionId: string, kind: UnlockKind, ref: string, open: boolean) {
  const { user, section } = await manageable(sectionId);
  if (kind === "PROJECT") {
    const kit = await prisma.projectKit.findUnique({ where: { id: ref } });
    if (!kit || kit.classLevel !== section.classLevel) throw new Error("This project is for a different class.");
  } else if (!/^\d+\.\d+$/.test(ref)) throw new Error("Unknown test");
  const key = { sectionId_kind_ref: { sectionId, kind, ref } };
  if (open) await prisma.sectionUnlock.upsert({ where: key, create: { sectionId, kind, ref, openedById: user.id }, update: {} });
  else await prisma.sectionUnlock.deleteMany({ where: { sectionId, kind, ref } });
  refresh();
}

// ---------- Students ----------

/** The project's self-serve run for the student's section, made on first use. */
async function openRun(kitId: string) {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  const kit = await prisma.projectKit.findUnique({ where: { id: kitId } });
  if (!section || !kit || !kit.published || kit.classLevel !== section.classLevel) notFound();
  if (!(await sectionAllows(prisma, section, "PROJECT", kit.id))) throw new Error("Your teacher hasn't opened this project yet.");
  let run = await prisma.projectRun.findFirst({ where: { kitId, sectionId: section.id, selfServe: true, status: "ACTIVE" } });
  if (!run) {
    const teacher = await prisma.teacherAssignment.findFirst({ where: { sectionId: section.id }, orderBy: { subject: "desc" } })
      ?? await prisma.user.findFirst({ where: { schoolId: section.schoolId, role: "ADMIN" } }).then((a) => a && { userId: a.id });
    if (!teacher) throw new Error("Your class has no teacher yet to check your work.");
    run = await prisma.projectRun.create({ data: { kitId, sectionId: section.id, teacherId: teacher.userId, selfServe: true } });
  }
  return { user, run };
}

/** Starts the project with a new team of one; classmates can join it. */
export async function startOpenProject(kitId: string) {
  const { user, run } = await openRun(kitId);
  const mine = await prisma.projectTeam.findFirst({ where: { runId: run.id, members: { some: { userId: user.id } } } });
  if (mine) redirect(`/student/projects/${mine.id}`);
  const team = await prisma.projectTeam.create({ data: { runId: run.id, name: `${user.name.split(" ")[0]}'s team`.slice(0, 40), members: { create: { userId: user.id } } } });
  redirect(`/student/projects/${team.id}`);
}

/** Joins a classmate's team in the project's self-serve run (teams of up to 5). */
export async function joinOpenTeam(kitId: string, teamId: string) {
  const { user, run } = await openRun(kitId);
  const mine = await prisma.projectTeam.findFirst({ where: { runId: run.id, members: { some: { userId: user.id } } } });
  if (mine) redirect(`/student/projects/${mine.id}`);
  const team = await prisma.projectTeam.findFirst({ where: { id: teamId, runId: run.id }, include: { _count: { select: { members: true } } } });
  if (!team) throw new Error("Team not found");
  if (team._count.members >= 5) throw new Error("This team is full.");
  await prisma.projectTeamMember.create({ data: { teamId, userId: user.id } });
  redirect(`/student/projects/${teamId}`);
}
