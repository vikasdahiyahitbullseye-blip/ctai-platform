// Teacher: try a Computer practical (or show it on the class screen). Nothing is saved.
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { teacherUnit } from "@/lib/computer";
import { practicalOf } from "@/lib/practicals";
import { ComputerPracticalPage } from "@/components/ComputerPracticalPage";

export default async function TeacherPractical({ params }: { params: Promise<{ unit: string; id: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { unit: key, id } = await params;
  const found = await teacherUnit(user.schoolId, key);
  const p = practicalOf(key, id);
  if (!found || !p) notFound();
  return <ComputerPracticalPage unit={found.unit} p={p} base={`/teacher/computer/${key}`} initialDone={[]} note="Teacher view: try it yourself or show it on the class screen. Nothing is saved." />;
}
