// Student: one sitting of a Computer unit test — the timed test while open, the marked answers once handed in.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deadlineOf, finishUnitAttempt, isExpired, publicUnitTest, studentUnit, summariseUnit, unitTest, TEST_MINUTES } from "@/lib/computer";
import { parseAnswers } from "@/lib/codingTest";
import { saveComputerTestAnswers, startComputerTest, submitComputerTest } from "@/app/actions/computer";
import { CodingTest } from "@/components/CodingTest";
import { CodingTestResult } from "@/components/CodingTestResult";
import { Card, PageHeader, Pill, btn } from "@/components/ui";
import { partLabel } from "../../../../../../../prisma/content/computer";

export default async function UnitTestPage({ params }: { params: Promise<{ unit: string; id: string }> }) {
  const user = await requireUser("STUDENT");
  const { unit: key, id } = await params;
  const unit = await studentUnit(user, key);
  let a = await prisma.computerTestAttempt.findUnique({ where: { id } });
  if (!unit || !a || a.userId !== user.id || a.unit !== key) notFound();
  if (!a.submittedAt && isExpired(a)) {
    await finishUnitAttempt(prisma, a, parseAnswers(a.answers, a.total), true);
    a = (await prisma.computerTestAttempt.findUnique({ where: { id } }))!;
  }
  const title = `📝 Unit test · ${unit.title}`;
  if (!a.submittedAt) {
    return (
      <div className="space-y-4">
        <PageHeader title={title} subtitle={`${partLabel(unit.part)} · ${a.total} questions · ${TEST_MINUTES} minutes. Your answers are saved as you go; the test is handed in automatically when the time is up.`} />
        <CodingTest id={a.id} questions={publicUnitTest(key)} deadline={deadlineOf(a).getTime()} initial={parseAnswers(a.answers, a.total)}
          save={saveComputerTestAnswers} submit={submitComputerTest} />
      </div>
    );
  }
  const all = summariseUnit(await prisma.computerTestAttempt.findMany({ where: { userId: user.id, unit: key } }));
  const isFirst = all.first?.id === a.id;
  const pct = Math.round(((a.score ?? 0) / a.total) * 100);
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={partLabel(unit.part)} action={<Link href={`/student/computer/${key}`} className="text-sm text-brand underline">← Back to the unit</Link>} />
      <Card>
        <div className="flex flex-wrap items-center gap-4" data-testid="test-score">
          <span className="text-4xl font-extrabold">{a.score} / {a.total}</span>
          <span className="text-ink-2">{pct >= 90 ? "Excellent! 🏆" : pct >= 70 ? "Well done! 👏" : pct >= 50 ? "Good try — read the explanations below. 💪" : "Revise the lessons and try again. 📘"}</span>
          <Pill tone={isFirst ? "brand" : "default"}>{isFirst ? "First attempt — this is the score your teacher sees" : "Retake (practice)"}</Pill>
          {a.late && <Pill tone="warn">Handed in when the time ran out</Pill>}
        </div>
        <form action={startComputerTest.bind(null, key)} className="mt-4"><button className={btn.secondary}>Take the test again</button></form>
      </Card>
      <CodingTestResult questions={unitTest(key)} answers={parseAnswers(a.answers, a.total)} />
    </div>
  );
}
