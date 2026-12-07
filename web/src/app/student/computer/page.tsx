// Student: the Computer module parts their class studies (set by Hitbullseye for the school).
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentUnits, summariseUnit } from "@/lib/computer";
import { Card, PageHeader, Pill } from "@/components/ui";
import { moduleOf, partLabel, unitKey } from "../../../../prisma/content/computer";

export default async function StudentComputer() {
  const user = await requireUser("STUDENT");
  const { classLevel, units } = await studentUnits(user);
  const keys = units.map(unitKey);
  const [practice, tests] = await Promise.all([
    prisma.computerPracticeResult.findMany({ where: { userId: user.id, unit: { in: keys } } }),
    prisma.computerTestAttempt.findMany({ where: { userId: user.id, unit: { in: keys } } }),
  ]);
  return (
    <div className="space-y-6">
      <PageHeader title="🖥️ Computer" subtitle={classLevel ? `Class ${classLevel} · learn how computers work and how to use them` : "Learn how computers work and how to use them"} />
      {units.length === 0 ? (
        <Card><p className="text-ink-2" data-testid="computer-empty">Your class has no Computer lessons yet. Your teacher will tell you when they start.</p></Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2" data-testid="computer-units">
          {units.map((u) => {
            const key = unitKey(u), mod = moduleOf(u.module);
            const done = practice.filter((p) => p.unit === key).length;
            const t = summariseUnit(tests.filter((a) => a.unit === key));
            return (
              <Link key={key} href={`/student/computer/${key}`} className="block rounded-3xl border-2 border-line bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand" data-testid="computer-unit">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-3xl" aria-hidden>{mod.icon}</span>
                  <Pill tone="brand">{partLabel(u.part)}</Pill>
                </div>
                <p className="mt-2 text-sm font-bold text-muted">{mod.title}</p>
                <h2 className="font-display text-xl font-extrabold">{u.title}</h2>
                <p className="mt-1 text-sm text-ink-2">{u.summary}</p>
                <p className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
                  {u.lessons.length ? <Pill>{done} / {u.lessons.length} lessons practised</Pill> : <Pill tone="warn">Coming soon</Pill>}
                  {t.first && <Pill tone="good">Test: {t.first.score} / {t.first.total}</Pill>}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
