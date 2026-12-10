// Large uploads (concept videos, edited slide decks) with the s3 storage driver: the browser asks the app for a signed
// upload URL, sends the file straight to the bucket, then tells the app it is done. The app checks permission before
// signing, and on completion checks the ticket, the size and the first bytes of the file before using it.
import "server-only";
import { randomUUID } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "./db";
import { storage } from "./storage";
import { sessionSecret } from "./secret";
import { MAX_DECK } from "./decks";
import { MAX_VIDEO, VIDEO_TYPES } from "./files";

export const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
/** What a direct upload is for; `target` is the video resource id, chapter id or Computer unit key. */
export type UploadPurpose = "video" | "deck" | "computer-deck";

const KINDS: Record<UploadPurpose, { types: Record<string, string>; max: number; tooBig: string; wrongType: string; check: (b: Buffer) => boolean }> = {
  video: {
    types: VIDEO_TYPES, max: MAX_VIDEO, tooBig: `The video is larger than ${Math.round(MAX_VIDEO / 1024 / 1024)} MB.`, wrongType: "Please upload an MP4 or WebM video.",
    // MP4: "ftyp" at byte 4. WebM: the EBML magic number.
    check: (b) => b.subarray(4, 8).toString("latin1") === "ftyp" || b.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3])),
  },
  deck: { types: { [PPTX]: ".pptx" }, max: MAX_DECK, tooBig: "The file is larger than 100 MB.", wrongType: "Please upload a PowerPoint .pptx file.", check: (b) => b.subarray(0, 2).toString("latin1") === "PK" },
  "computer-deck": { types: { [PPTX]: ".pptx" }, max: MAX_DECK, tooBig: "The file is larger than 100 MB.", wrongType: "Please upload a PowerPoint .pptx file.", check: (b) => b.subarray(0, 2).toString("latin1") === "PK" },
};

/** Step 1: validate what the browser wants to send and return where to send it, with a ticket for step 3. */
export async function startDirectUpload(a: { userId: string; purpose: UploadPurpose; target: string; filename: string; contentType: string; size: number }) {
  const kind = KINDS[a.purpose];
  const ext = kind.types[a.contentType];
  if (!ext) throw new Error(kind.wrongType);
  if (!(a.size > 0)) throw new Error("The file is empty.");
  if (a.size > kind.max) throw new Error(kind.tooBig);
  const key = `${randomUUID()}${ext}`;
  const ticket = await new SignJWT({ uid: a.userId, purpose: a.purpose, target: a.target, key, filename: a.filename.slice(0, 120), mime: a.contentType, size: a.size })
    .setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("2h").setAudience("direct-upload").sign(sessionSecret());
  return { url: await storage().uploadUrl(key, a.contentType), ticket };
}

/** Step 3: the browser has sent the file; check the ticket and the file, and record it. */
export async function finishDirectUpload(ticket: string, expect: { userId: string; purpose: UploadPurpose; target: string }) {
  let p: Record<string, unknown>;
  try { p = (await jwtVerify(ticket, sessionSecret(), { audience: "direct-upload" })).payload; } catch { throw new Error("The upload expired. Please try again."); }
  if (p.uid !== expect.userId || p.purpose !== expect.purpose || p.target !== expect.target) throw new Error("This upload does not belong here.");
  const kind = KINDS[expect.purpose];
  const key = String(p.key);
  const size = await storage().size(key);
  if (size === null) throw new Error("The file did not arrive. Please try again.");
  // A file that fails the checks is deleted from storage straight away.
  const reject = async (msg: string) => { await storage().remove(key).catch(() => {}); throw new Error(msg); };
  if (size > kind.max) await reject(kind.tooBig);
  if (!kind.check(await storage().head(key, 16))) await reject(kind.wrongType);
  return prisma.storedFile.create({ data: { ownerId: expect.userId, filename: String(p.filename), mime: String(p.mime), size, path: key } });
}
