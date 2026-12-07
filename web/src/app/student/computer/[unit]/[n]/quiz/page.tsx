// Student: a lesson's practice test, one question at a time. The best score is saved.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { publicQuiz, studentUnit } from "@/lib/computer";
import { checkQuizAnswer, finishComputerQuiz } from "@/app/actions/computer";
import { ComputerQuizPage } from "@/components/ComputerQuizPage";
import { LessonQuiz } from "@/components/LessonQuiz";

export default async function StudentQuiz({ params }: { params: Promise<{ unit: string; n: string }> }) {
  const user = await requireUser("STUDENT");
  const { unit: key, n: nStr } = await params;
  const n = Number(nStr);
  const unit = await studentUnit(user, key);
  const questions = publicQuiz(key, n);
  if (!unit || !unit.lessons[n - 1] || !questions.length) notFound();
  const best = await prisma.computerQuizResult.findUnique({ where: { userId_unit_lesson: { userId: user.id, unit: key, lesson: n } } });
  return (
    <ComputerQuizPage unit={unit} n={n} base={`/student/computer/${key}`}>
      <LessonQuiz questions={questions} check={checkQuizAnswer.bind(null, key, n)} finish={finishComputerQuiz.bind(null, key, n)}
        best={best && { best: best.best, total: best.total, tries: best.tries }} />
    </ComputerQuizPage>
  );
}
