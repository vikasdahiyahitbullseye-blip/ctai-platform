// Teacher: one Computer lesson to teach from, with its practice questions (answers checked but not saved).
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { publicPractice, teacherUnit } from "@/lib/computer";
import { checkComputerPractice } from "@/app/actions/computer";
import { ComputerLesson } from "@/components/ComputerLesson";
import { CodingPractice } from "@/components/CodingPractice";

export default async function TeacherLesson({ params }: { params: Promise<{ unit: string; n: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { unit: key, n: nStr } = await params;
  const n = Number(nStr);
  const found = await teacherUnit(user.schoolId, key);
  const lesson = found?.unit.lessons[n - 1];
  if (!found || !lesson) notFound();
  return (
    <ComputerLesson unit={found.unit} lesson={lesson} n={n} base={`/teacher/computer/${key}`}
      practice={<CodingPractice questions={publicPractice(key, n)} check={checkComputerPractice.bind(null, key, n)} />} />
  );
}
