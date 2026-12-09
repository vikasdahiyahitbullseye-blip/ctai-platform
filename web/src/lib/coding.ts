// Scratch Lab: who may see, change and mark programs (Scratch 3 project files, .sb3), and where they are stored.
import "server-only";
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { prisma } from "./db";
import { STORAGE_DIR } from "./files";

export const SB3_MIME = "application/x.scratch.sb3";
/** Largest project accepted (sprites, costumes and recorded sounds are inside the file). */
export const MAX_SB3 = 10 * 1024 * 1024;

type Viewer = { id: string; role: string; schoolId: string };
const STAFF = ["TEACHER", "ADMIN"];
const HQ = ["CONTENT", "SUPERADMIN"];

export async function projectFor(id: string) {
  return prisma.codingProject.findUnique({ where: { id }, include: { owner: true, file: true, exercise: { include: { section: true, starter: true } } } });
}
type P = NonNullable<Awaited<ReturnType<typeof projectFor>>>;

/** The owner, staff of the owner's school, and HQ staff may open a program. */
export const canView = (u: Viewer, p: P) => p.ownerId === u.id || (STAFF.includes(u.role) && p.owner.schoolId === u.schoolId) || HQ.includes(u.role);
/** Only the owner changes a program, and only while it is a draft (handed-in work waits for the teacher). */
export const canEdit = (u: Viewer, p: P) => p.ownerId === u.id && p.status === "DRAFT";
/** Teachers and admins of the student's school mark exercise work. */
export const canMark = (u: Viewer, p: P) => !!p.exerciseId && p.ownerId !== u.id && STAFF.includes(u.role) && p.owner.schoolId === u.schoolId;

/** Students of the exercise's section and staff of its school may open the starter project. */
export async function canUseExercise(u: Viewer, exerciseId: string) {
  const ex = await prisma.codingExercise.findUnique({ where: { id: exerciseId }, include: { section: true, starter: true } });
  if (!ex) return null;
  if (STAFF.includes(u.role) && ex.section.schoolId === u.schoolId) return ex;
  if (HQ.includes(u.role)) return ex;
  const enrolled = await prisma.enrollment.findFirst({ where: { userId: u.id, sectionId: ex.sectionId } });
  return enrolled ? ex : null;
}

/** A Scratch 3 project file is a ZIP archive with project.json inside. */
export function looksLikeSb3(buf: Buffer) {
  return buf.length > 22 && buf[0] === 0x50 && buf[1] === 0x4b && buf.includes(Buffer.from("project.json"));
}

/** Writes the program to disk: overwrites the project's file, or creates it on the first save. */
export async function storeProjectFile(p: { id: string; ownerId: string; title: string; fileId: string | null }, buf: Buffer) {
  await mkdir(STORAGE_DIR, { recursive: true });
  if (p.fileId) {
    const f = await prisma.storedFile.findUniqueOrThrow({ where: { id: p.fileId } });
    await writeFile(path.join(STORAGE_DIR, path.basename(f.path)), buf);
    await prisma.storedFile.update({ where: { id: f.id }, data: { size: buf.length, filename: fileName(p.title) } });
    return f.id;
  }
  const name = `${randomUUID()}.sb3`;
  await writeFile(path.join(STORAGE_DIR, name), buf);
  const f = await prisma.storedFile.create({ data: { ownerId: p.ownerId, filename: fileName(p.title), mime: SB3_MIME, size: buf.length, path: name } });
  await prisma.codingProject.update({ where: { id: p.id }, data: { fileId: f.id } });
  return f.id;
}

/** Copies a stored file (a starter project) into a new file owned by `ownerId`. */
export async function copyStoredFile(fileId: string, ownerId: string, title: string) {
  const f = await prisma.storedFile.findUniqueOrThrow({ where: { id: fileId } });
  await mkdir(STORAGE_DIR, { recursive: true });
  const name = `${randomUUID()}.sb3`;
  await copyFile(path.join(STORAGE_DIR, path.basename(f.path)), path.join(STORAGE_DIR, name));
  return prisma.storedFile.create({ data: { ownerId, filename: fileName(title), mime: SB3_MIME, size: f.size, path: name } });
}

export async function readStored(f: { path: string }) {
  return readFile(path.join(STORAGE_DIR, path.basename(f.path)));
}

export const fileName = (title: string) => `${title.replace(/[^\w\- ]+/g, "").trim().slice(0, 60) || "project"}.sb3`;

export const STATUS_LABEL: Record<string, string> = { DRAFT: "Working on it", SUBMITTED: "Handed in", MARKED: "Marked" };
