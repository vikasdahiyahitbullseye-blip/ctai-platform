// The frame around a lesson's practice test: where it belongs, then the quiz itself.
import Link from "next/link";
import type { CompUnit } from "../../prisma/content/computer";
import { moduleOf, partLabel } from "../../prisma/content/computer";
import { Card } from "./ui";

export function ComputerQuizPage({ unit, n, base, children }: { unit: CompUnit; n: number; base: string; children: React.ReactNode }) {
  const mod = moduleOf(unit.module);
  const lesson = unit.lessons[n - 1];
  return (
    <div className="mx-auto max-w-3xl space-y-6" data-testid="computer-quiz">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link href={base} className="text-brand underline">{mod.icon} {mod.title} · {partLabel(unit.part)}</Link>
        <span className="text-muted">›</span><Link href={`${base}/${n}`} className="text-brand underline">Lesson {n}</Link>
        <span className="text-muted">›</span><span>Practice test</span>
      </div>
      <h1 className="font-display text-2xl font-bold tracking-tight">🏁 Practice test: {lesson.title}</h1>
      <Card>{children}</Card>
      <Link href={`${base}/${n}`} className="text-sm font-semibold text-brand">← Back to the lesson</Link>
    </div>
  );
}
