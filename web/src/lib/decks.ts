// Edited class-slide decks: a super-admin can replace a chapter's generated deck with an edited .pptx.
// Stored as an internal Resource (kind SLIDES, code DECK-<class>-<part>-<chapter>) so it never shows in resource lists.
import "server-only";
import { randomUUID } from "node:crypto";
import { prisma } from "./db";
import { storage } from "./storage";

const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

/** An edited deck sent with the form (local storage). With s3 the browser uploads it directly (src/lib/directUpload.ts). */
export async function saveDeckUpload(file: FormDataEntryValue | null, ownerId: string, max: number) {
  if (!(file instanceof File) || file.size === 0) throw new Error("Choose a .pptx file first.");
  if (file.size > max) throw new Error("The file is larger than 100 MB.");
  const buf = Buffer.from(await file.arrayBuffer());
  // A .pptx is a zip file: it starts with "PK". Older .ppt files are not accepted.
  if (!/\.pptx$/i.test(file.name) || buf.subarray(0, 2).toString("latin1") !== "PK") throw new Error("Please upload a PowerPoint .pptx file (save .ppt files as .pptx first).");
  const key = `${randomUUID()}.pptx`;
  await storage().put(key, buf, PPTX);
  return prisma.storedFile.create({ data: { ownerId, filename: file.name.slice(0, 120), mime: PPTX, size: file.size, path: key } });
}

export const deckCode = (ch: { classLevel: number; part: string; number: number }) => `DECK-${ch.classLevel}-${ch.part}-${ch.number}`;
export const DECK_STATUS = "INTERNAL";
export const MAX_DECK = 100 * 1024 * 1024;

export async function deckOverride(ch: { classLevel: number; part: string; number: number }) {
  return prisma.resource.findUnique({ where: { code: deckCode(ch) }, include: { file: true } });
}

/** Edited decks for Computer module units (key like "os-2B"). */
export const compDeckCode = (unit: string) => `DECK-COMP-${unit}`;
export async function compDeckOverride(unit: string) {
  return prisma.resource.findUnique({ where: { code: compDeckCode(unit) }, include: { file: true } });
}
