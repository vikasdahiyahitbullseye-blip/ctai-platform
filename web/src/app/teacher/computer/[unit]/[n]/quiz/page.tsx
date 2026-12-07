// Teacher: try a lesson's practice test as students see it (nothing is saved).
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { publicQuiz, teacherUnit } from "@/lib/computer";
import { checkQuizAnswer, finishComputerQuiz } from "@/app/actions/computer";
import { ComputerQuizPage } from "@/components/ComputerQuizPage";
import { LessonQuiz } from "@/components/LessonQuiz";

export default async function TeacherQuiz({ params }: { params: Promise<{ unit: string; n: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { unit: key, n: nStr } = await params;
  const n = Number(nStr);
  const found = await teacherUnit(user.schoolId, key);
  const questions = publicQuiz(key, n);
  if (!found || !found.unit.lessons[n - 1] || !questions.length) notFound();
  return (
    <ComputerQuizPage unit={found.unit} n={n} base={`/teacher/computer/${key}`}>
      <LessonQuiz questions={questions} check={checkQuizAnswer.bind(null, key, n)} finish={finishComputerQuiz.bind(null, key, n)} />
    </ComputerQuizPage>
  );
}
