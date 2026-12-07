// Student: a Computer practical. Finished tasks are saved and earn XP.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentUnit } from "@/lib/computer";
import { doneIds, practicalOf } from "@/lib/practicals";
import { savePractical } from "@/app/actions/computer";
import { ComputerPracticalPage } from "@/components/ComputerPracticalPage";

export default async function StudentPractical({ params }: { params: Promise<{ unit: string; id: string }> }) {
  const user = await requireUser("STUDENT");
  const { unit: key, id } = await params;
  const unit = await studentUnit(user, key);
  const p = practicalOf(key, id);
  if (!unit || !p) notFound();
  const row = await prisma.computerPracticalResult.findUnique({ where: { userId_unit_practical: { userId: user.id, unit: key, practical: id } } });
  return <ComputerPracticalPage unit={unit} p={p} base={`/student/computer/${key}`} initialDone={doneIds(p, row?.done)} save={savePractical.bind(null, key, id)} />;
}
