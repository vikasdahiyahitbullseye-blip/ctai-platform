// Student: one Computer unit — its lessons with practice scores, and the unit test.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentUnit, summariseUnit, TEST_MINUTES } from "@/lib/computer";
import { startComputerTest } from "@/app/actions/computer";
import { Card, PageHeader, Pill, btn } from "@/components/ui";
import { PracticalLinks } from "@/components/ComputerPracticalPage";
import { doneIds, practicalsFor } from "@/lib/practicals";
import { moduleOf, partLabel, unitKey } from "../../../../../prisma/content/computer";

export default async function StudentUnit({ params }: { params: Promise<{ unit: string }> }) {
  const user = await requireUser("STUDENT");
  const { unit: key } = await params;
  const unit = await studentUnit(user, key);
  if (!unit) notFound();
  const mod = moduleOf(unit.module);
  const pracs = practicalsFor(key);
  const [practice, quizzes, attempts, pracRows] = await Promise.all([
    prisma.computerPracticeResult.findMany({ where: { userId: user.id, unit: key } }),
    prisma.computerQuizResult.findMany({ where: { userId: user.id, unit: key } }),
    prisma.computerTestAttempt.findMany({ where: { userId: user.id, unit: key } }),
    prisma.computerPracticalResult.findMany({ where: { userId: user.id, unit: key } }),
  ]);
  const pracDone = Object.fromEntries(pracs.map((p) => [p.id, doneIds(p, pracRows.find((r) => r.practical === p.id)?.done).length]));
  const t = summariseUnit(attempts);
  return (
    <div className="space-y-6">
      <PageHeader title={`${mod.icon} ${unit.title}`} subtitle={`${mod.title} · ${partLabel(unit.part)} — ${unit.summary}`}
        action={<Link href="/student/computer" className="text-sm font-semibold text-brand">← All units</Link>} />
      <Card title="What you will learn">
        <ul className="flex flex-wrap gap-2">{unit.topics.map((t) => <li key={t}><Pill>{t}</Pill></li>)}</ul>
      </Card>
      {unit.lessons.length === 0 ? (
        <Card><p className="text-ink-2">The lessons for this unit are coming soon.</p></Card>
      ) : (
        <>
          <Card title="📚 Lessons">
            <ol className="space-y-3" data-testid="unit-lessons">
              {unit.lessons.map((l, i) => {
                const r = practice.find((p) => p.lesson === i + 1);
                const qz = quizzes.find((p) => p.lesson === i + 1);
                return (
                  <li key={i}>
                    <Link href={`/student/computer/${unitKey(unit)}/${i + 1}`} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-line p-4 hover:border-brand">
                      <span><span className="text-sm font-bold text-muted">Lesson {i + 1}</span><span className="block font-display text-lg font-bold">{l.title}</span></span>
                      <span className="flex flex-wrap gap-2">
                        {r ? <Pill tone={r.best === r.total ? "good" : "brand"}>Practice {r.best} / {r.total}</Pill> : <Pill>Start →</Pill>}
                        {qz && <Pill tone={qz.best === qz.total ? "good" : "brand"}>Test {qz.best} / {qz.total}</Pill>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </Card>
          {pracs.length > 0 && (
            <Card title="🧪 Practicals: do it in the app">
              <p className="mb-3 text-sm text-ink-2">Use a practice version of the app. Each task is ticked automatically when you do it.</p>
              <PracticalLinks items={pracs} base={`/student/computer/${key}`} progress={pracDone} />
            </Card>
          )}
          {unit.test.length > 0 && (
            <Card title="📝 Unit test">
              <div className="space-y-3" data-testid="unit-test">
                <p className="text-sm text-ink-2">{unit.test.length} questions · {TEST_MINUTES} minutes · your answers are saved as you go. Your <strong>first</strong> attempt is the score your teacher sees.</p>
                {t.first && <p className="flex flex-wrap items-center gap-2 text-sm">First attempt: <Pill tone="brand">{t.first.score} / {t.first.total}</Pill>
                  {t.count > 1 && <>Best: <Pill tone="good">{t.best!.score} / {t.best!.total}</Pill></>}
                  <Link href={`/student/computer/${key}/test/${t.first.id}`} className="text-brand underline">See my answers</Link></p>}
                <form action={startComputerTest.bind(null, key)}><button className={btn.primary} data-testid="unit-test-start">{t.open ? "Continue the test" : t.first ? "Take the test again" : "Start the test"}</button></form>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
