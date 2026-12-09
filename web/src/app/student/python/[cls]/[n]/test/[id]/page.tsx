// One sitting of a Python Lab chapter test: the timed test while open, the marked answers once handed in.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { pyChapterFor, pyTestQuestions } from "@/lib/pythonCourse";
import { requireOwnPythonClass } from "@/lib/student";
import { finishPyAttempt, parseAnswers, pyDeadlineOf, pyIsExpired, summarisePy, TEST_MINUTES } from "@/lib/pythonTest";
import { savePythonTestAnswers, startPythonTest, submitPythonTest } from "@/app/actions/python";
import { CodingTest } from "@/components/CodingTest";
import { CodingTestResult } from "@/components/CodingTestResult";
import { Card, PageHeader, Pill, btn } from "@/components/ui";

export default async function PyTestPage({ params }: { params: Promise<{ cls: string; n: string; id: string }> }) {
  const user = await requireUser("STUDENT");
  const { cls, n, id } = await params;
  const found = pyChapterFor(Number(cls), Number(n));
  if (found) await requireOwnPythonClass(user.id, found.course.cls);
  let a = await prisma.pythonTestAttempt.findUnique({ where: { id } });
  if (!found || !a || a.userId !== user.id || a.classLevel !== found.course.cls || a.chapter !== found.chapter.n) notFound();
  if (!a.submittedAt && pyIsExpired(a)) {
    await finishPyAttempt(prisma, a, parseAnswers(a.answers, a.total), true);
    a = (await prisma.pythonTestAttempt.findUnique({ where: { id } }))!;
  }
  const { course, chapter } = found;
  const title = `📝 Chapter test · ${chapter.title}`;
  if (!a.submittedAt) {
    return (
      <div className="space-y-4">
        <PageHeader title={title} subtitle={`Python Lab Level ${course.level} · Chapter ${chapter.n} · ${a.total} questions · ${TEST_MINUTES} minutes. Your answers are saved as you go; the test is handed in automatically when the time is up.`} />
        <CodingTest codeKind="python" id={a.id} questions={pyTestQuestions(chapter, course.cls)} deadline={pyDeadlineOf(a).getTime()} initial={parseAnswers(a.answers, a.total)} save={savePythonTestAnswers} submit={submitPythonTest} />
      </div>
    );
  }
  const all = summarisePy(await prisma.pythonTestAttempt.findMany({ where: { userId: user.id, classLevel: course.cls, chapter: chapter.n } }));
  const isFirst = all.first?.id === a.id;
  const pct = Math.round(((a.score ?? 0) / a.total) * 100);
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={`Python Lab Level ${course.level} · Chapter ${chapter.n}`} action={<Link href={`/student/python/${course.cls}/${chapter.n}`} className="text-sm text-brand underline">← Back to the chapter</Link>} />
      <Card>
        <div className="flex flex-wrap items-center gap-4" data-testid="test-score">
          <span className="text-4xl font-extrabold">{a.score} / {a.total}</span>
          <span className="text-ink-2">{pct >= 90 ? "Excellent! 🏆" : pct >= 70 ? "Well done! 👏" : pct >= 50 ? "Good try — read the explanations below. 💪" : "Revise the chapter and try again. 📘"}</span>
          <Pill tone={isFirst ? "brand" : "default"}>{isFirst ? "First attempt — this is the score your teacher sees" : "Retake (practice)"}</Pill>
          {a.late && <Pill tone="warn">Handed in when the time ran out</Pill>}
        </div>
        {!isFirst && all.first && <p className="mt-2 text-sm text-muted">Your first attempt: {all.first.score} / {all.first.total} · best: {all.best?.score} / {all.best?.total}</p>}
        <form action={startPythonTest.bind(null, course.cls, chapter.n)} className="mt-4"><button className={btn.secondary}>Take the test again</button></form>
      </Card>
      <CodingTestResult codeKind="python" questions={chapter.test} answers={parseAnswers(a.answers, a.total)} />
    </div>
  );
}
