// What a section's students may open: Scratch Lab and Python Lab chapter tests, and project kits. Each section has an
// "always open" switch for each; when it is off, students only get the tests and projects a teacher has opened.
import type { PrismaClient } from "@prisma/client";

export type UnlockKind = "CODING_TEST" | "PYTHON_TEST" | "PROJECT";
export const testRef = (cls: number, n: number) => `${cls}.${n}`;

type Section = { id: string; testsAlwaysOpen: boolean; projectsAlwaysOpen: boolean };

/** True when the section's students may start this test or project. */
export function isOpen(section: Section, kind: UnlockKind, ref: string, opened: Iterable<string>) {
  if (kind === "PROJECT" ? section.projectsAlwaysOpen : section.testsAlwaysOpen) return true;
  for (const r of opened) if (r === ref) return true;
  return false;
}

/** The refs a teacher has opened for a section, for one kind. */
export async function openedRefs(db: PrismaClient, sectionId: string, kind: UnlockKind) {
  const rows = await db.sectionUnlock.findMany({ where: { sectionId, kind }, select: { ref: true } });
  return new Set(rows.map((r) => r.ref));
}

export async function sectionAllows(db: PrismaClient, section: Section | null, kind: UnlockKind, ref: string) {
  if (!section) return kind !== "PROJECT"; // a student not yet in a class keeps the tests, but has no class projects
  if (kind === "PROJECT" ? section.projectsAlwaysOpen : section.testsAlwaysOpen) return true;
  return !!(await db.sectionUnlock.findUnique({ where: { sectionId_kind_ref: { sectionId: section.id, kind, ref } } }));
}
