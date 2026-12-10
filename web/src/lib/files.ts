// File uploads (homework photos, project evidence, resources), kept in the storage chosen in src/lib/storage.ts.
import "server-only";
import { randomUUID } from "node:crypto";
import { prisma } from "./db";
import { storage } from "./storage";
import { allowRequest } from "./rateLimit";

export { STORAGE_DIR } from "./storage";
export const MAX_UPLOAD = 8 * 1024 * 1024;
const ALLOWED: Record<string, string> = {
  "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif",
  "application/pdf": ".pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
  "text/csv": ".csv",
};

export async function saveUpload(file: File | null | undefined, ownerId: string) {
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!(await allowRequest(`upload:${ownerId}`, 120, 3600))) throw new Error("Too many uploads in the last hour. Please try again later.");
  if (file.size > MAX_UPLOAD) throw new Error("File is larger than 8 MB.");
  const ext = ALLOWED[file.type];
  if (!ext) throw new Error("Please upload a photo, PDF, Word, PowerPoint, Excel or CSV file.");
  const name = `${randomUUID()}${ext}`;
  await storage().put(name, Buffer.from(await file.arrayBuffer()), file.type);
  return prisma.storedFile.create({ data: { ownerId, filename: file.name.slice(0, 120) || `upload${ext}`, mime: file.type, size: file.size, path: name } });
}

export const MAX_VIDEO = Number(process.env.VIDEO_MAX_MB ?? 200) * 1024 * 1024;
export const VIDEO_TYPES: Record<string, string> = { "video/mp4": ".mp4", "video/webm": ".webm" };

/** Saves a concept-video file (MP4 or WebM) sent through the app: local storage only (with s3 the browser uploads
 *  straight to the bucket: src/lib/directUpload.ts). */
export async function saveVideoUpload(file: File, ownerId: string) {
  if (storage().driver === "s3") throw new Error("Large files go straight to storage: please reload the page and try again.");
  if (file.size === 0) throw new Error("The file is empty.");
  if (file.size > MAX_VIDEO) throw new Error(`The video is larger than ${Math.round(MAX_VIDEO / 1024 / 1024)} MB. Upload it to YouTube (unlisted) and paste the link instead.`);
  const ext = VIDEO_TYPES[file.type];
  if (!ext) throw new Error("Please upload an MP4 or WebM video.");
  const name = `${randomUUID()}${ext}`;
  await storage().put(name, Buffer.from(await file.arrayBuffer()), file.type);
  return prisma.storedFile.create({ data: { ownerId, filename: file.name.slice(0, 120) || `video${ext}`, mime: file.type, size: file.size, path: name } });
}
