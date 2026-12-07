// Student: one Computer lesson with its practice questions.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { publicPractice, studentUnit } from "@/lib/computer";
import { checkComputerPractice } from "@/app/actions/computer";
import { ComputerLesson } from "@/components/ComputerLesson";
import { CodingPractice } from "@/components/CodingPractice";

export default async function StudentLesson({ params }: { params: Promise<{ unit: string; n: string }> }) {
  const user = await requireUser("STUDENT");
  const { unit: key, n: nStr } = await params;
  const n = Number(nStr);
  const unit = await studentUnit(user, key);
  const lesson = unit?.lessons[n - 1];
  if (!unit || !lesson) notFound();
  const best = await prisma.computerPracticeResult.findUnique({ where: { userId_unit_lesson: { userId: user.id, unit: key, lesson: n } } });
  return (
    <ComputerLesson unit={unit} lesson={lesson} n={n} base={`/student/computer/${key}`}
      practice={<CodingPractice questions={publicPractice(key, n)} check={checkComputerPractice.bind(null, key, n)}
        best={best && { best: best.best, total: best.total, tries: best.tries }} />} />
  );
}
