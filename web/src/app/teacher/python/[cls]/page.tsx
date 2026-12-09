// One Python Lab level for teachers: when students can take the chapter tests, the chapters, and class progress.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { teacherSections } from "@/lib/teacher";
import { levelFor, PYTHON_CLASSES } from "@/lib/pythonCourse";
import { testRef } from "@/lib/unlocks";
import { AlwaysOpenSwitch, UnlockButton } from "@/components/AccessControls";
import { PyChapterList } from "@/components/python/PythonChapter";
import { Card, Empty, PageHeader, Pill } from "@/components/ui";

export default async function TeacherPyLevel({ params }: { params: Promise<{ cls: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const course = levelFor(Number((await params).cls));
  if (!course) notFound();
  const sections = (await teacherSections(user.id)).map((s) => s.section).filter((s) => s.classLevel === course.cls);
  const unlocks = await prisma.sectionUnlock.findMany({ where: { sectionId: { in: sections.map((s) => s.id) }, kind: "PYTHON_TEST" } });
  const isOpenFor = (sectionId: string, n: number) => unlocks.some((u) => u.sectionId === sectionId && u.ref === testRef(course.cls, n));
  const enrolled = await prisma.enrollment.findMany({ where: { sectionId: { in: sections.map((s) => s.id) }, user: { role: "STUDENT" } }, include: { user: { select: { id: true, name: true } } }, orderBy: { user: { name: "asc" } } });
  const solved = await prisma.pythonExerciseResult.findMany({ where: { userId: { in: enrolled.map((e) => e.userId) }, classLevel: course.cls, solvedAt: { not: null } }, select: { userId: true, chapter: true } });
  const count = (uid: string, n: number) => solved.filter((s) => s.userId === uid && s.chapter === n).length;
  return (
    <div className="space-y-6">
      <PageHeader title={`🐍 Python Lab · Level ${course.level}: ${course.title}`} subtitle={`Class ${course.cls}. ${course.intro}`}
        action={<Link href="/teacher/python" className="text-sm text-brand underline">← Python Lab</Link>} />
      <div className="flex flex-wrap gap-2 text-sm">
        {PYTHON_CLASSES.map((c) => <Link key={c} href={`/teacher/python/${c}`} className={`rounded-full border px-3 py-1 ${c === course.cls ? "border-brand bg-brand text-white" : "border-line"}`}>Class {c}</Link>)}
      </div>
      {sections.length > 0 && (
        <Card title="🔐 Chapter tests: when students can take them">
          <div className="space-y-5" data-testid="test-access">
            {sections.map((sec) => (
              <div key={sec.id} className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <strong>Class {sec.classLevel}{sec.section}</strong>
                  <AlwaysOpenSwitch sectionId={sec.id} kind="PYTHON_TEST" on={sec.testsAlwaysOpen} />
                </div>
                {sec.testsAlwaysOpen ? (
                  <p className="text-sm text-muted">Students can take any chapter test whenever they like. (This switch is shared with the Scratch Lab tests.)</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {course.chapters.map((ch) => <UnlockButton key={ch.n} sectionId={sec.id} kind="PYTHON_TEST" refKey={testRef(course.cls, ch.n)} open={isOpenFor(sec.id, ch.n)} label={`Ch ${ch.n}`} />)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}
      <PyChapterList course={course} base={`/teacher/python/${course.cls}`} />
      {sections.length > 0 && (
        <Card title={`📊 Exercises solved · Class ${course.cls}`}>
          {enrolled.length === 0 ? <Empty>No students in your Class {course.cls} sections yet.</Empty> : (
            <div className="overflow-x-auto" data-testid="py-progress">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-muted"><th className="py-1">Student</th>{course.chapters.map((c) => <th key={c.n} title={c.title}>Ch {c.n}</th>)}<th>Total</th></tr></thead>
                <tbody>
                  {enrolled.map((e) => {
                    const total = course.chapters.reduce((s, c) => s + count(e.userId, c.n), 0);
                    return (
                      <tr key={e.id} className="border-t border-line">
                        <td className="py-1.5">{e.user.name}</td>
                        {course.chapters.map((c) => { const k = count(e.userId, c.n); return <td key={c.n}>{k ? <Pill tone={k === c.exercises.length ? "good" : "brand"}>{k}/{c.exercises.length}</Pill> : <span className="text-muted">—</span>}</td>; })}
                        <td className="font-bold">{total}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
