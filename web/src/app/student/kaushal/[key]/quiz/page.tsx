// Student: the 10-question project quiz, marked on the server. It counts 20% of the project and must be passed.
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentProject } from "@/lib/kaushal";
import { publicOf } from "@/lib/codingPractice";
import { QUIZ_PASS } from "@/lib/kaushalCheck";
import { checkKaushalQuiz } from "@/app/actions/kaushal";
import { CodingPractice } from "@/components/CodingPractice";

export default async function StudentKaushalQuiz({ params }: { params: Promise<{ key: string }> }) {
  const user = await requireUser("STUDENT");
  const { key } = await params;
  const p = await studentProject(user, key);
  if (!p) redirect("/student/kaushal");
  const best = await prisma.kaushalQuizResult.findUnique({ where: { userId_project: { userId: user.id, project: key } } });
  return (
    <div className="space-y-5">
      <Link href={`/student/kaushal/${key}`} className="text-sm font-bold text-brand">← {p.icon} {p.title}</Link>
      <h1 className="font-display text-2xl font-extrabold">❓ Project quiz: {p.title}</h1>
      <p className="text-ink-2">Answer all {p.quiz.length} questions, then check. You need {Math.ceil(p.quiz.length * QUIZ_PASS)} right to complete the project. You can try again; your best score counts.</p>
      <div id="practice"><CodingPractice questions={publicOf(p.quiz, `kaushal.${key}`)} best={best ? { best: best.best, total: best.total, tries: best.tries } : null} check={checkKaushalQuiz.bind(null, key)} /></div>
    </div>
  );
}
