// The starter program of a Scratch Lab exercise (students of its class and staff of its school).
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { schoolHasLab } from "@/lib/labs";
import { canUseExercise, readStored, SB3_MIME, fileName } from "@/lib/coding";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Unauthorised", { status: 401 });
  if (["STUDENT", "TEACHER", "ADMIN"].includes(user.role) && !(await schoolHasLab(user.schoolId, "scratch"))) return new NextResponse("Not found", { status: 404 });
  const ex = await canUseExercise(user, (await params).id);
  if (!ex?.starter) return new NextResponse("Not found", { status: 404 });
  const data = await readStored(ex.starter);
  return new NextResponse(new Uint8Array(data), { headers: { "Content-Type": SB3_MIME, "Content-Disposition": `attachment; filename="${fileName(ex.title)}"`, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
