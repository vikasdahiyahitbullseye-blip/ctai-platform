import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { canUploadVideos } from "@/lib/videos";
import { storage } from "@/lib/storage";
import { startDirectUpload, type UploadPurpose } from "@/lib/directUpload";
import { allowRequest, clientIp } from "@/lib/rateLimit";
import { unitByKey } from "../../../../../prisma/content/computer";

/**
 * Step 1 of a direct upload (s3 storage only): checks that the signed-in user may upload this file here, then returns
 * a signed URL for the browser to PUT the file to and a ticket for the completing form post.
 */
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (storage().driver !== "s3") return NextResponse.json({ error: "Direct uploads are off." }, { status: 404 });
  if (!(await allowRequest(`upload:${user.id}`, 30, 60 * 60)) || !(await allowRequest(`upload-ip:${clientIp(req)}`, 60, 60 * 60))) {
    return NextResponse.json({ error: "Too many uploads. Please wait a while and try again." }, { status: 429 });
  }
  const body = (await req.json().catch(() => ({}))) as { purpose?: string; target?: string; filename?: string; contentType?: string; size?: number };
  const purpose = body.purpose as UploadPurpose;
  const target = String(body.target ?? "");
  let allowed = false;
  if (purpose === "video") {
    const v = await prisma.resource.findUnique({ where: { id: target }, select: { kind: true } });
    allowed = v?.kind === "VIDEO" && (await canUploadVideos(user));
  } else if (purpose === "deck") {
    allowed = user.role === "SUPERADMIN" && !!(await prisma.chapter.findUnique({ where: { id: target }, select: { id: true } }));
  } else if (purpose === "computer-deck") {
    allowed = user.role === "SUPERADMIN" && !!unitByKey(target)?.lessons.length;
  }
  if (!allowed) return NextResponse.json({ error: "You can't upload a file here." }, { status: 403 });
  try {
    return NextResponse.json(await startDirectUpload({ userId: user.id, purpose, target, filename: String(body.filename ?? "file"), contentType: String(body.contentType ?? ""), size: Number(body.size) }));
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
