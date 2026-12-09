// One Scratch Lab chapter for teachers, with a form that sets the chapter's task as an exercise.
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { teacherSections } from "@/lib/teacher";
import { chapterFor } from "@/lib/scratchCourse";
import { createExercise } from "@/app/actions/coding";
import { CodingChapter } from "@/components/CodingChapter";
import { btn, Card, Empty, Pill } from "@/components/ui";
import { prisma } from "@/lib/db";
import { publicQuestions } from "@/lib/codingPractice";
import { CodingPractice } from "@/components/CodingPractice";
import { summarise, TEST_MINUTES } from "@/lib/codingTest";
import Link from "next/link";
import { testRef } from "@/lib/unlocks";
import { UnlockButton } from "@/components/AccessControls";

export default async function TeacherChapter({ params }: { params: Promise<{ cls: string; n: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { cls, n } = await params;
  const found = chapterFor(Number(cls), Number(n));
  if (!found) notFound();
  const { course, chapter } = found;
  const all = (await teacherSections(user.id)).map((s) => s.section);
  const sections = [...all.filter((s) => s.classLevel === course.cls), ...all.filter((s) => s.classLevel !== course.cls)];
  const field = "w-full rounded-xl border border-line bg-surface px-3 py-2";
  const classSections = all.filter((s) => s.classLevel === course.cls);
  const enrolled = await prisma.enrollment.findMany({ where: { sectionId: { in: classSections.map((s) => s.id) }, user: { role: "STUDENT" } }, include: { user: { select: { id: true, name: true } } }, orderBy: { user: { name: "asc" } } });
  const results = new Map((await prisma.codingPracticeResult.findMany({ where: { userId: { in: enrolled.map((e) => e.userId) }, classLevel: course.cls, chapter: chapter.n } })).map((r) => [r.userId, r]));
  const practiceTotal = publicQuestions(course.cls, chapter.n).length;
  const attempts = await prisma.codingTestAttempt.findMany({ where: { userId: { in: enrolled.map((e) => e.userId) }, classLevel: course.cls, chapter: chapter.n } });
  const testOf = new Map(enrolled.map((e) => [e.userId, summarise(attempts.filter((a) => a.userId === e.userId))]));
  const opened = new Set((await prisma.sectionUnlock.findMany({ where: { sectionId: { in: classSections.map((s) => s.id) }, kind: "CODING_TEST", ref: testRef(course.cls, chapter.n) } })).map((u) => u.sectionId));
  const instructions = [`**Task:** ${chapter.task}`, "", ...chapter.tryIt.map((t) => `- ${t}`)].join("\n");
  return (
    <CodingChapter {...found} base={`/teacher/coding/learn/${course.cls}`}
      practice={<><p className="mb-4 text-sm text-muted">Students answer these 8 questions on this page and see the right answers and explanations after checking. You can try them here too (your answers are not saved).</p><CodingPractice cls={course.cls} n={chapter.n} questions={publicQuestions(course.cls, chapter.n)} /></>}
      test={
        <div className="space-y-3">
          <p className="text-sm text-ink-2">10 questions, different from the practice questions · {TEST_MINUTES} minutes, handed in automatically when time runs out. Students see their marks with the answers and explanations after handing in. The first attempt is the one shown below; students may retake for practice.</p>
          {classSections.length > 0 && (
            <ul className="space-y-2" data-testid="test-open-state">
              {classSections.map((sec) => (
                <li key={sec.id} className="flex flex-wrap items-center gap-3 text-sm">
                  <strong>Class {sec.classLevel}{sec.section}:</strong>
                  {sec.testsAlwaysOpen
                    ? <span className="text-muted">open all the time (<Link href={`/teacher/coding/learn/${course.cls}`} className="text-brand underline">change</Link>)</span>
                    : <UnlockButton sectionId={sec.id} kind="CODING_TEST" refKey={testRef(course.cls, chapter.n)} open={opened.has(sec.id)} />}
                </li>
              ))}
            </ul>
          )}
          <Link href={`/teacher/coding/learn/${course.cls}/${chapter.n}/test`} className={btn.secondary} data-testid="test-paper">🖨 Question paper and answer key</Link>
        </div>}
      extra={classSections.length === 0 ? null : (
        <Card title={`📊 Results · Class ${course.cls}`}>
          {enrolled.length === 0 ? <Empty>No students in your Class {course.cls} sections yet.</Empty> : (
            <div className="space-y-6" data-testid="practice-results">
              {classSections.map((sec) => {
                const kids = enrolled.filter((e) => e.sectionId === sec.id);
                const done = kids.filter((k) => results.has(k.userId));
                const avg = done.length ? done.reduce((s, k) => s + results.get(k.userId)!.best, 0) / done.length : 0;
                const took = kids.filter((k) => testOf.get(k.userId)?.first);
                const testAvg = took.length ? took.reduce((s, k) => s + (testOf.get(k.userId)!.first!.score ?? 0), 0) / took.length : 0;
                return (
                  <div key={sec.id}>
                    <p className="mb-2 font-bold">Class {sec.classLevel}{sec.section} <span className="font-normal text-muted">· {done.length} of {kids.length} tried{done.length ? ` · average best ${avg.toFixed(1)} / ${practiceTotal}` : ""} · test: {took.length} of {kids.length} took it{took.length ? `, average ${testAvg.toFixed(1)} / 10` : ""}</span></p>
                    <table className="w-full text-sm">
                      <thead><tr className="text-left text-muted"><th className="py-1">Student</th><th>Practice best</th><th>Practice tries</th><th>Test (first)</th><th>Test best</th><th>Test attempts</th></tr></thead>
                      <tbody>
                        {kids.map((k) => {
                          const r = results.get(k.userId);
                          const t = testOf.get(k.userId)!;
                          return (
                            <tr key={k.id} className="border-t border-line">
                              <td className="py-1.5">{k.user.name}</td>
                              <td>{r ? <Pill tone={r.best === r.total ? "good" : r.best >= r.total / 2 ? "brand" : "warn"}>{r.best} / {r.total}</Pill> : <span className="text-muted">—</span>}</td>
                              <td>{r?.tries ?? ""}</td>
                              <td>{t.first ? <Pill tone={(t.first.score ?? 0) >= t.first.total * 0.7 ? "good" : (t.first.score ?? 0) >= t.first.total / 2 ? "brand" : "warn"}>{t.first.score} / {t.first.total}{t.first.late ? " ⏱" : ""}</Pill> : t.open ? <span className="text-muted">in progress</span> : <span className="text-muted">—</span>}</td>
                              <td>{t.count > 1 ? `${t.best!.score} / ${t.best!.total}` : ""}</td>
                              <td>{t.count || ""}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          )}
        </Card>)}
      actions={sections.length === 0 ? null : (
      <details className="rounded-2xl border-2 border-line p-4" data-testid="chapter-set-exercise">
        <summary className="cursor-pointer font-bold text-brand">📝 Set this chapter&apos;s task as an exercise</summary>
        <form action={createExercise} className="mt-3 grid gap-3 md:grid-cols-2">
          <label className="text-sm font-semibold">Class
            <select name="sectionId" className={field} required>{sections.map((s) => <option key={s.id} value={s.id}>Class {s.classLevel}{s.section}</option>)}</select>
          </label>
          <label className="text-sm font-semibold">Title<input name="title" required maxLength={80} defaultValue={`Ch ${chapter.n}: ${chapter.title}`.slice(0, 80)} className={field} /></label>
          <label className="text-sm font-semibold md:col-span-2">Instructions for students
            <textarea name="instructions" required rows={6} maxLength={4000} defaultValue={instructions} className={field} />
          </label>
          <label className="text-sm font-semibold">Marks<input type="number" name="maxMarks" min={1} max={100} defaultValue={10} className={field} /></label>
          <label className="text-sm font-semibold">Due date (optional)<input type="date" name="dueAt" className={field} /></label>
          <div className="md:col-span-2"><button className={btn.primary}>Set the exercise</button></div>
        </form>
      </details>)} />
  );
}
