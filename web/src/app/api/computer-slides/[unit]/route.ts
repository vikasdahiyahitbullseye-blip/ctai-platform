import { NextResponse } from "next/server";
import { getSessionUser, audit } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { teacherUnit } from "@/lib/computer";
import { buildComputerDeck, deckFileName } from "@/lib/computerSlides";
import { storage, serveStored } from "@/lib/storage";
import { finishDirectUpload } from "@/lib/directUpload";
import { saveDeckUpload } from "@/lib/decks";
import { compDeckCode, compDeckOverride, DECK_STATUS, MAX_DECK } from "@/lib/decks";
import { moduleOf, partLabel, unitByKey } from "../../../../../prisma/content/computer";

const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
const STAFF = ["CONTENT", "REVIEWER", "SUPERADMIN"];

/**
 * Class slides (.pptx) for one Computer unit ("os-2B"). Teachers and school admins get the units their school
 * studies; Hitbullseye staff get any unit. Serves the super-admin's edited deck when there is one;
 * `?generated=1` always returns the deck built from the unit's lessons.
 */
export async function GET(req: Request, { params }: { params: Promise<{ unit: string }> }) {
  const user = await getSessionUser();
  const { unit: key } = await params;
  const unit = unitByKey(key);
  if (!user || !unit?.lessons.length) return new NextResponse("Not found", { status: 404 });
  const allowed = STAFF.includes(user.role) || (["TEACHER", "ADMIN"].includes(user.role) && !!(await teacherUnit(user.schoolId, key)));
  if (!allowed) return new NextResponse("Not found", { status: 404 });
  const name = deckFileName(unit);
  const edited = new URL(req.url).searchParams.get("generated") === "1" ? null : await compDeckOverride(key);
  if (edited?.file) return serveStored({ path: edited.file.path, mime: PPTX, filename: name }, { attachment: true, cache: "private, no-cache" });
  const { buffer } = await buildComputerDeck(key);
  return new NextResponse(new Uint8Array(buffer), { headers: { "Content-Type": PPTX, "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "private, no-cache" } });
}

/** Super-admin: upload an edited deck for this unit (op=upload) or go back to the generated deck (op=revert). */
export async function POST(req: Request, { params }: { params: Promise<{ unit: string }> }) {
  const user = await getSessionUser();
  if (!user || user.role !== "SUPERADMIN") return new NextResponse("Forbidden", { status: 403 });
  const { unit: key } = await params;
  const unit = unitByKey(key);
  if (!unit?.lessons.length) return new NextResponse("Not found", { status: 404 });
  const form = await req.formData();
  const op = String(form.get("op") ?? "");
  const back = (k: "done" | "error", msg: string) => NextResponse.redirect(new URL(`/hq/slides?cls=computer&${k}=${encodeURIComponent(msg)}#u${key}`, req.url), 303);
  const label = `${moduleOf(unit.module).title} · ${partLabel(unit.part)} · ${unit.title}`;

  if (op === "revert") {
    await prisma.resource.deleteMany({ where: { code: compDeckCode(key) } });
    await audit(user, "SLIDES_REVERTED", label);
    return back("done", `${label}: teachers now get the generated deck again.`);
  }
  // "direct": the browser sent the file straight to storage (s3); "upload": the file came with this form (local storage).
  let f: { id: string; filename: string };
  try {
    if (op === "direct") f = await finishDirectUpload(String(form.get("ticket") ?? ""), { userId: user.id, purpose: "computer-deck", target: key });
    else if (op === "upload" && storage().driver === "local") f = await saveDeckUpload(form.get("file"), user.id, MAX_DECK);
    else return back("error", "Unknown action.");
  } catch (e) {
    return back("error", (e as Error).message);
  }
  const data = { title: `Edited slides: ${unit.title}`, kind: "SLIDES", status: DECK_STATUS, audience: "TEACHER", fileId: f.id, description: `Uploaded by ${user.name}` };
  await prisma.resource.upsert({ where: { code: compDeckCode(key) }, update: data, create: { ...data, code: compDeckCode(key) } });
  await audit(user, "SLIDES_UPLOADED", `${label} (${f.filename})`);
  return back("done", `${label}: teachers now get your edited deck.`);
}
