"use server";
// Scratch Lab actions: students' programs and teachers' exercises (programs are saved by /api/coding/projects/[id]/file).
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { requireLab } from "@/lib/labs";
import { requireSectionAccess } from "@/lib/teacher";
import { canMark, canUseExercise, copyStoredFile, looksLikeSb3, MAX_SB3, projectFor, storeProjectFile } from "@/lib/coding";

const home = (role: string) => (role === "STUDENT" ? "/student/coding" : "/teacher/coding");
const clip = (s: FormDataEntryValue | null, n: number) => String(s ?? "").trim().slice(0, n);

/** A new program of one's own (students and teachers). */
export async function createProject(form: FormData) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  await requireLab(user, "scratch");
  const p = await prisma.codingProject.create({ data: { ownerId: user.id, title: clip(form.get("title"), 80) || "My project" } });
  redirect(`${home(user.role)}/project/${p.id}`);
}

/** Opens the student's program for an exercise, making it from the starter project the first time. */
export async function startExercise(exerciseId: string) {
  const user = await requireUser("STUDENT");
  await requireLab(user, "scratch");
  const ex = await canUseExercise(user, exerciseId);
  if (!ex) throw new Error("Exercise not found");
  let p = await prisma.codingProject.findUnique({ where: { ownerId_exerciseId: { ownerId: user.id, exerciseId } } });
  if (!p) {
    const file = ex.starterId ? await copyStoredFile(ex.starterId, user.id, ex.title) : null;
    p = await prisma.codingProject.create({ data: { ownerId: user.id, exerciseId, title: ex.title, fileId: file?.id } });
  }
  redirect(`/student/coding/project/${p.id}`);
}

export async function renameProject(id: string, form: FormData) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  await requireLab(user, "scratch");
  const p = await projectFor(id);
  if (!p || p.ownerId !== user.id || p.exerciseId) throw new Error("Not allowed");
  await prisma.codingProject.update({ where: { id }, data: { title: clip(form.get("title"), 80) || p.title } });
  revalidatePath(`${home(user.role)}/project/${id}`);
}

/** Hands an exercise program in to the teacher; it can't be changed until the teacher returns it. */
export async function submitProject(id: string) {
  const user = await requireUser("STUDENT");
  await requireLab(user, "scratch");
  const p = await projectFor(id);
  if (!p || p.ownerId !== user.id || !p.exerciseId || p.status !== "DRAFT") throw new Error("Not allowed");
  if (!p.fileId) throw new Error("Save your program before handing it in.");
  await prisma.codingProject.update({ where: { id }, data: { status: "SUBMITTED", submittedAt: new Date() } });
  revalidatePath(`/student/coding/project/${id}`);
}

/** Deletes one of your own programs (not exercise work, which the teacher may still mark). */
export async function deleteProject(id: string) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  await requireLab(user, "scratch");
  const p = await projectFor(id);
  if (!p || p.ownerId !== user.id || p.exerciseId) throw new Error("Not allowed");
  if ((await prisma.codingExercise.count({ where: { starterId: p.fileId ?? "-" } })) === 0) {
    await prisma.codingProject.delete({ where: { id } });
    if (p.fileId) await prisma.storedFile.delete({ where: { id: p.fileId } }).catch(() => null);
  } else await prisma.codingProject.delete({ where: { id } }); // the file is still a starter: keep it
  redirect(home(user.role));
}

// ---------------- Teachers ----------------

/** Sets an exercise for one of the teacher's classes; the starter is an uploaded .sb3 file or one of the teacher's programs. */
export async function createExercise(form: FormData) {
  const user = await requireUser("TEACHER", "ADMIN");
  await requireLab(user, "scratch");
  const section = await requireSectionAccess(user.id, String(form.get("sectionId")));
  const title = clip(form.get("title"), 80), instructions = clip(form.get("instructions"), 4000);
  if (!title || !instructions) throw new Error("Give the exercise a title and instructions.");
  let starterId: string | null = null;
  const fromProject = String(form.get("fromProject") ?? "");
  const upload = form.get("starter");
  if (upload && typeof upload !== "string" && upload.size > 0) {
    if (upload.size > MAX_SB3) throw new Error("The starter project is larger than 10 MB.");
    const buf = Buffer.from(await upload.arrayBuffer());
    if (!looksLikeSb3(buf)) throw new Error("The starter must be a Scratch 3 project file (.sb3).");
    const holder = await prisma.codingProject.create({ data: { ownerId: user.id, title: `Starter: ${title}` } });
    starterId = await storeProjectFile(holder, buf);
  } else if (fromProject) {
    const p = await projectFor(fromProject);
    if (!p || p.ownerId !== user.id || !p.fileId) throw new Error("Pick one of your saved programs.");
    starterId = (await copyStoredFile(p.fileId, user.id, title)).id; // a snapshot: later changes to the program don't change the exercise
  }
  const due = String(form.get("dueAt") ?? "");
  const maxMarks = Math.max(1, Math.min(100, Number(form.get("maxMarks") ?? 10) || 10));
  const ex = await prisma.codingExercise.create({ data: { sectionId: section.id, createdById: user.id, title, instructions, starterId, maxMarks, dueAt: due ? new Date(`${due}T23:59:00`) : null } });
  redirect(`/teacher/coding/exercise/${ex.id}?created=1`);
}

/** Marks a handed-in program, or returns it to the student for changes. */
export async function markProject(id: string, form: FormData) {
  const user = await requireUser("TEACHER", "ADMIN");
  await requireLab(user, "scratch");
  const p = await projectFor(id);
  if (!p || !canMark(user, p)) throw new Error("Not allowed");
  const feedback = clip(form.get("feedback"), 2000) || null;
  if (form.get("action") === "return") {
    await prisma.codingProject.update({ where: { id }, data: { status: "DRAFT", feedback, markedById: user.id, markedAt: new Date() } });
  } else {
    const max = p.exercise?.maxMarks ?? 10;
    const marks = Math.max(0, Math.min(max, Math.round(Number(form.get("marks")))));
    if (!Number.isFinite(marks)) throw new Error("Enter the marks.");
    await prisma.codingProject.update({ where: { id }, data: { status: "MARKED", marks, feedback, markedById: user.id, markedAt: new Date() } });
  }
  revalidatePath(`/teacher/coding/project/${id}`);
  if (p.exerciseId) revalidatePath(`/teacher/coding/exercise/${p.exerciseId}`);
}
