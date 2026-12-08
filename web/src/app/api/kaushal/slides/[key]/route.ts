import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { schoolHasKaushal } from "@/lib/kaushal";
import { buildKaushalDeck, kaushalDeckName } from "@/lib/kaushalSlides";
import { projectByKey } from "../../../../../../prisma/content/kaushal";

const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

/** Class slides (.pptx) for one Kaushal Bodh project: teachers and admins of schools that have it, and Hitbullseye staff. */
export async function GET(_: Request, { params }: { params: Promise<{ key: string }> }) {
  const user = await getSessionUser();
  const { key } = await params;
  const p = projectByKey(key);
  if (!user || !p) return new NextResponse("Not found", { status: 404 });
  const staff = ["CONTENT", "REVIEWER", "SUPERADMIN"].includes(user.role);
  if (!staff && !(["TEACHER", "ADMIN"].includes(user.role) && (await schoolHasKaushal(user.schoolId)))) return new NextResponse("Not found", { status: 404 });
  const { buffer } = await buildKaushalDeck(key);
  return new NextResponse(new Uint8Array(buffer), { headers: { "Content-Type": PPTX, "Content-Disposition": `attachment; filename="${kaushalDeckName(p)}"`, "Cache-Control": "private, no-cache" } });
}
