import { NextResponse } from "next/server";
import { getSessionUser, audit } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { buildChapterDeck } from "@/lib/slides";
import { storage, serveStored } from "@/lib/storage";
import { finishDirectUpload } from "@/lib/directUpload";
import { saveDeckUpload } from "@/lib/decks";
import { deckCode, deckOverride, DECK_STATUS, MAX_DECK } from "@/lib/decks";

const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

/**
 * Classroom slide deck (.pptx) for one chapter. Teachers, school admins and Hitbullseye staff.
 * Serves the super-admin's edited deck when there is one; otherwise builds the deck from the chapter content.
 * `?generated=1` always returns the built deck (a starting point for editing).
 */
export async function GET(req: Request, { params }: { params: Promise<{ chapterId: string }> }) {
  const user = await getSessionUser();
  if (!user || !["TEACHER", "ADMIN", "CONTENT", "REVIEWER", "SUPERADMIN"].includes(user.role)) return new NextResponse("Not found", { status: 404 });
  const { chapterId } = await params;
  const ch = await prisma.chapter.findUnique({ where: { id: chapterId } });
  if (!ch) return new NextResponse("Not found", { status: 404 });
  const generated = new URL(req.url).searchParams.get("generated") === "1";
  const edited = generated ? null : await deckOverride(ch);
  if (edited?.file) {
    const name = `Class${ch.classLevel}-${ch.part}-${String(ch.number).padStart(2, "0")}-${ch.title.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}.pptx`;
    return serveStored({ path: edited.file.path, mime: PPTX, filename: name }, { attachment: true, cache: "private, no-cache" });
  }
  const { buffer, name } = await buildChapterDeck(prisma, chapterId);
  return new NextResponse(new Uint8Array(buffer), {
    headers: { "Content-Type": PPTX, "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "private, no-cache" },
  });
}

/** Super-admin: upload an edited deck for this chapter (op=upload) or go back to the generated deck (op=revert). */
export async function POST(req: Request, { params }: { params: Promise<{ chapterId: string }> }) {
  const user = await getSessionUser();
  if (!user || user.role !== "SUPERADMIN") return new NextResponse("Forbidden", { status: 403 });
  const { chapterId } = await params;
  const ch = await prisma.chapter.findUnique({ where: { id: chapterId } });
  if (!ch) return new NextResponse("Not found", { status: 404 });
  const form = await req.formData();
  const op = String(form.get("op") ?? "");
  const back = (key: "done" | "error", msg: string) => NextResponse.redirect(new URL(`/hq/slides?cls=${ch.classLevel}&${key}=${encodeURIComponent(msg)}#c${ch.id}`, req.url), 303);
  const label = `Class ${ch.classLevel} · ${ch.part} ${ch.number}. ${ch.title}`;

  if (op === "revert") {
    await prisma.resource.deleteMany({ where: { code: deckCode(ch) } });
    await audit(user, "SLIDES_REVERTED", label);
    return back("done", `${label}: teachers now get the generated deck again.`);
  }
  // "direct": the browser sent the file straight to storage (s3); "upload": the file came with this form (local storage).
  let f: { id: string; filename: string };
  try {
    if (op === "direct") f = await finishDirectUpload(String(form.get("ticket") ?? ""), { userId: user.id, purpose: "deck", target: ch.id });
    else if (op === "upload" && storage().driver === "local") f = await saveDeckUpload(form.get("file"), user.id, MAX_DECK);
    else return back("error", "Unknown action.");
  } catch (e) {
    return back("error", (e as Error).message);
  }
  const data = { title: `Edited slides: ${ch.title}`, kind: "SLIDES", status: DECK_STATUS, audience: "TEACHER", classLevel: ch.classLevel, chapterId: ch.id, fileId: f.id, description: `Uploaded by ${user.name}` };
  await prisma.resource.upsert({ where: { code: deckCode(ch) }, update: data, create: { ...data, code: deckCode(ch) } });
  await audit(user, "SLIDES_UPLOADED", `${label} (${f.filename})`);
  return back("done", `${label}: teachers now get your edited deck.`);
}
