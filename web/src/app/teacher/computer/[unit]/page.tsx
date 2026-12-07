// Teacher: one Computer unit — lessons to teach from, and each student's practice and first test score.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { summariseUnit, teacherUnit } from "@/lib/computer";
import { teacherSections } from "@/lib/teacher";
import { Card, Empty, PageHeader, Pill, btn } from "@/components/ui";
import { PracticalLinks } from "@/components/ComputerPracticalPage";
import { doneIds, practicalsFor } from "@/lib/practicals";
import { moduleOf, partLabel } from "../../../../../prisma/content/computer";

export default async function TeacherUnit({ params }: { params: Promise<{ unit: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { unit: key } = await params;
  const found = await teacherUnit(user.schoolId, key);
  if (!found) notFound();
  const { unit, classes } = found;
  const mod = moduleOf(unit.module);
  const sections = (await teacherSections(user.id)).map((s) => s.section).filter((s) => classes.includes(s.classLevel));
  const enrolled = await prisma.enrollment.findMany({ where: { sectionId: { in: sections.map((s) => s.id) } }, include: { user: true, section: true }, orderBy: { user: { name: "asc" } } });
  const ids = enrolled.map((e) => e.userId);
  const pracs = practicalsFor(key);
  const [practice, quizzes, attempts, pracRows] = await Promise.all([
    prisma.computerPracticeResult.findMany({ where: { unit: key, userId: { in: ids } } }),
    prisma.computerQuizResult.findMany({ where: { unit: key, userId: { in: ids } } }),
    prisma.computerTestAttempt.findMany({ where: { unit: key, userId: { in: ids } } }),
    prisma.computerPracticalResult.findMany({ where: { unit: key, userId: { in: ids } } }),
  ]);
  const pracCount = (userId: string) => pracs.filter((p) => { const r = pracRows.find((x) => x.userId === userId && x.practical === p.id); return r && doneIds(p, r.done).length === p.tasks.length; }).length;
  return (
    <div className="space-y-6">
      <PageHeader title={`${mod.icon} ${unit.title}`} subtitle={`${mod.title} · ${partLabel(unit.part)} · studied by ${classes.map((c) => `Class ${c}`).join(", ")} — ${unit.summary}`}
        action={<Link href="/teacher/computer" className="text-sm font-semibold text-brand">← All units</Link>} />
      {unit.lessons.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <a href={`/api/computer-slides/${key}`} className={btn.primary} data-testid="computer-slides">📊 Class slides (.pptx)</a>
          <a href={`/teacher/computer/${key}/worksheet`} className={btn.secondary} data-testid="computer-worksheet">🖨️ Worksheet</a>
          <a href={`/teacher/computer/${key}/worksheet?key=1`} className={btn.ghost}>Answer key</a>
          <span className="text-sm text-muted">Slides: every lesson&apos;s ideas, diagrams, steps and key words. Worksheet: printable questions for the whole unit or one lesson.</span>
        </div>
      )}
      <Card title="Topics"><ul className="flex flex-wrap gap-2">{unit.topics.map((t) => <li key={t}><Pill>{t}</Pill></li>)}</ul></Card>
      <Card title="📚 Lessons">
        {unit.lessons.length === 0 ? <Empty>The lessons for this unit are coming soon.</Empty> : (
          <ol className="space-y-2">{unit.lessons.map((l, i) => (
            <li key={i}><Link href={`/teacher/computer/${key}/${i + 1}`} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3 hover:border-brand">
              <span><span className="text-sm text-muted">Lesson {i + 1}</span> <span className="font-semibold">{l.title}</span></span>
              <span className="text-sm text-muted">{l.practice.length} practice{l.quiz?.length ? ` · ${l.quiz.length}-question test` : ""}</span></Link></li>
          ))}</ol>
        )}
      </Card>
      {pracs.length > 0 && (
        <Card title="🧪 Practicals">
          <p className="mb-3 text-sm text-ink-2">Practice versions of the apps with tasks that tick themselves. Open one to try it or to show it on the class screen.</p>
          <PracticalLinks items={pracs} base={`/teacher/computer/${key}`} />
        </Card>
      )}
      <Card title="📊 Students' results">
        {enrolled.length === 0 ? <Empty>None of your classes studies this unit.</Empty> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm" data-testid="unit-results">
              <thead><tr className="text-left text-muted"><th className="p-2">Student</th><th className="p-2">Class</th>
                {unit.lessons.map((_, i) => <th key={i} className="p-2" title="Best practice score / best practice-test score">L{i + 1} best</th>)}{pracs.length > 0 && <th className="p-2" title="Practicals with every task done">Practicals</th>}<th className="p-2">Unit test (first)</th></tr></thead>
              <tbody>{enrolled.map((e) => {
                const t = summariseUnit(attempts.filter((a) => a.userId === e.userId));
                return (
                  <tr key={e.id} className="border-t border-line">
                    <td className="p-2 font-semibold">{e.user.name}</td><td className="p-2">{e.section.classLevel}{e.section.section}</td>
                    {unit.lessons.map((_, i) => { const r = practice.find((p) => p.userId === e.userId && p.lesson === i + 1); const qz = quizzes.find((p) => p.userId === e.userId && p.lesson === i + 1);
                      return <td key={i} className="p-2">{r ? `${r.best}/${r.total}` : "—"}{qz && <span className="block text-xs text-muted">test {qz.best}/{qz.total}</span>}</td>; })}
                    {pracs.length > 0 && <td className="p-2">{pracCount(e.userId)} / {pracs.length}</td>}
                    <td className="p-2">{t.first ? <Pill tone="brand">{t.first.score} / {t.first.total}</Pill> : "—"}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
