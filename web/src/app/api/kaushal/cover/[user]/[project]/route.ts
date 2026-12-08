import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { STORAGE_DIR } from "@/lib/files";
import { coverPhoto, progressFor } from "@/lib/kaushal";

/**
 * The cover photo of a completed Kaushal Bodh project, for the school's Kaushal Mela gallery. Anyone signed in at
 * the same school may see it; only the first logbook photo of a complete project is ever served here.
 */
export async function GET(_: Request, { params }: { params: Promise<{ user: string; project: string }> }) {
  const { user: ownerId, project } = await params;
  const me = await getSessionUser();
  if (!me) return new NextResponse("Unauthorised", { status: 401 });
  const owner = await prisma.user.findUnique({ where: { id: ownerId }, select: { schoolId: true } });
  if (!owner || (owner.schoolId !== me.schoolId && !["CONTENT", "SUPERADMIN"].includes(me.role))) return new NextResponse("Not found", { status: 404 });
  const row = (await progressFor([ownerId])).get(ownerId)?.find((r) => r.project && `${r.project.grade}-${r.project.no}` === project);
  if (!row?.progress?.complete) return new NextResponse("Not found", { status: 404 });
  const id = await coverPhoto(ownerId, project);
  const f = id ? await prisma.storedFile.findFirst({ where: { id, ownerId, mime: { startsWith: "image/" } } }) : null;
  if (!f) return new NextResponse("Not found", { status: 404 });
  const data = await readFile(path.join(STORAGE_DIR, path.basename(f.path)));
  return new NextResponse(new Uint8Array(data), { headers: { "Content-Type": f.mime, "Cache-Control": "private, max-age=600", "X-Content-Type-Options": "nosniff" } });
}
