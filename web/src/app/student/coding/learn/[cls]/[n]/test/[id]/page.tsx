// One sitting of a Scratch Lab chapter test: the timed test while it is open, the marked answers once handed in.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { chapterFor } from "@/lib/scratchCourse";
import { requireOwnCodingClass } from "@/lib/student";
import { deadlineOf, finishAttempt, isExpired, parseAnswers, publicTest, summarise, testQuestions, TEST_MINUTES } from "@/lib/codingTest";
import { startCodingTest } from "@/app/actions/codingTest";
import { CodingTest } from "@/components/CodingTest";
import { CodingTestResult } from "@/components/CodingTestResult";
import { Card, PageHeader, Pill, btn } from "@/components/ui";

export default async function TestPage({ params }: { params: Promise<{ cls: string; n: string; id: string }> }) {
  const user = await requireUser("STUDENT");
  const { cls, n, id } = await params;
  const found = chapterFor(Number(cls), Number(n));
  if (found) await requireOwnCodingClass(user.id, found.course.cls);
  let a = await prisma.codingTestAttempt.findUnique({ where: { id } });
  if (!found || !a || a.userId !== user.id || a.classLevel !== found.course.cls || a.chapter !== found.chapter.n) notFound();
  // Time ran out while the student was away: hand in what was saved.
  if (!a.submittedAt && isExpired(a)) {
    await finishAttempt(prisma, a, parseAnswers(a.answers, a.total), true);
    a = (await prisma.codingTestAttempt.findUnique({ where: { id } }))!;
  }
  const { course, chapter } = found;
  const back = `/student/coding/learn/${course.cls}/${chapter.n}`;
  const title = `📝 Chapter test · ${chapter.title}`;

  if (!a.submittedAt) {
    return (
      <div className="space-y-4">
        <PageHeader title={title} subtitle={`Class ${course.cls} · Chapter ${chapter.n} · ${a.total} questions · ${TEST_MINUTES} minutes. Your answers are saved as you go; the test is handed in automatically when the time is up.`} />
        <CodingTest id={a.id} questions={publicTest(course.cls, chapter.n)} deadline={deadlineOf(a).getTime()} initial={parseAnswers(a.answers, a.total)} />
      </div>
    );
  }

  const all = summarise(await prisma.codingTestAttempt.findMany({ where: { userId: user.id, classLevel: course.cls, chapter: chapter.n } }));
  const isFirst = all.first?.id === a.id;
  const pct = Math.round(((a.score ?? 0) / a.total) * 100);
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={`Class ${course.cls} · Chapter ${chapter.n}`} action={<Link href={back} className="text-sm text-brand underline">← Back to the chapter</Link>} />
      <Card>
        <div className="flex flex-wrap items-center gap-4" data-testid="test-score">
          <span className="text-4xl font-extrabold">{a.score} / {a.total}</span>
          <span className="text-ink-2">{pct >= 90 ? "Excellent! 🏆" : pct >= 70 ? "Well done! 👏" : pct >= 50 ? "Good try — read the explanations below. 💪" : "Revise the chapter and try again. 📘"}</span>
          <Pill tone={isFirst ? "brand" : "default"}>{isFirst ? "First attempt — this is the score your teacher sees" : "Retake (practice)"}</Pill>
          {a.late && <Pill tone="warn">Handed in when the time ran out</Pill>}
        </div>
        {!isFirst && all.first && <p className="mt-2 text-sm text-muted">Your first attempt: {all.first.score} / {all.first.total} · best: {all.best?.score} / {all.best?.total}</p>}
        <form action={startCodingTest.bind(null, course.cls, chapter.n)} className="mt-4"><button className={btn.secondary}>Take the test again</button></form>
      </Card>
      <CodingTestResult questions={testQuestions(course.cls, chapter.n)} answers={parseAnswers(a.answers, a.total)} />
    </div>
  );
}
