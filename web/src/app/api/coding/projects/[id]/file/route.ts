// The program file of a Scratch Lab project: GET to open it in the editor, PUT (raw .sb3 bytes) to save it.
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { schoolHasLab } from "@/lib/labs";
import { prisma } from "@/lib/db";
import { allowRequest } from "@/lib/rateLimit";
import { canEdit, canView, looksLikeSb3, MAX_SB3, projectFor, readStored, SB3_MIME, storeProjectFile, fileName } from "@/lib/coding";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Unauthorised", { status: 401 });
  if (["STUDENT", "TEACHER", "ADMIN"].includes(user.role) && !(await schoolHasLab(user.schoolId, "scratch"))) return new NextResponse("Not found", { status: 404 });
  const p = await projectFor((await params).id);
  if (!p || !canView(user, p)) return new NextResponse("Not found", { status: 404 });
  if (!p.file) return new NextResponse("No program saved yet", { status: 404 });
  const data = await readStored(p.file);
  return new NextResponse(new Uint8Array(data), { headers: { "Content-Type": SB3_MIME, "Content-Disposition": `attachment; filename="${fileName(p.title)}"`, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (["STUDENT", "TEACHER", "ADMIN"].includes(user.role) && !(await schoolHasLab(user.schoolId, "scratch"))) return NextResponse.json({ error: "The Scratch Lab is not switched on for your school." }, { status: 403 });
  const p = await projectFor((await params).id);
  if (!p || !canView(user, p)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!canEdit(user, p)) return NextResponse.json({ error: p.status === "DRAFT" ? "Only the owner can save this program." : "This program has been handed in, so it can't be changed now." }, { status: 403 });
  if (!(await allowRequest(`sb3:${user.id}`, 300, 3600))) return NextResponse.json({ error: "Too many saves in the last hour. Please wait a few minutes." }, { status: 429 });
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_SB3) return NextResponse.json({ error: "The program is larger than 10 MB. Remove some big sounds or pictures and try again." }, { status: 413 });
  const buf = Buffer.from(await req.arrayBuffer());
  if (buf.length > MAX_SB3) return NextResponse.json({ error: "The program is larger than 10 MB. Remove some big sounds or pictures and try again." }, { status: 413 });
  if (!looksLikeSb3(buf)) return NextResponse.json({ error: "That is not a Scratch 3 project file." }, { status: 400 });
  await storeProjectFile(p, buf);
  await prisma.codingProject.update({ where: { id: p.id }, data: { updatedAt: new Date() } });
  return NextResponse.json({ ok: true, size: buf.length, savedAt: new Date().toISOString() });
}
