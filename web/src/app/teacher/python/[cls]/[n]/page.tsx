// One Python Lab chapter for teachers: the lesson with model answers, test controls, and each student's results
// (exercises with their programs, practice and test scores).
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { teacherSections } from "@/lib/teacher";
import { publicExercise, pyChapterFor, pyPracticeQuestions } from "@/lib/pythonCourse";
import { summarisePy, TEST_MINUTES } from "@/lib/pythonTest";
import { testRef } from "@/lib/unlocks";
import { checkPythonPractice } from "@/app/actions/python";
import { PythonChapter } from "@/components/python/PythonChapter";
import { PythonExercise } from "@/components/python/PythonExercise";
import { PyCode } from "@/components/python/CodeEditor";
import { CodingPractice } from "@/components/CodingPractice";
import { UnlockButton } from "@/components/AccessControls";
import { CodingTestResult } from "@/components/CodingTestResult";
import { Card, Empty, Pill } from "@/components/ui";

export default async function TeacherPyChapter({ params }: { params: Promise<{ cls: string; n: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { cls, n } = await params;
  const found = pyChapterFor(Number(cls), Number(n));
  if (!found) notFound();
  const { course, chapter } = found;
  const sections = (await teacherSections(user.id)).map((s) => s.section).filter((s) => s.classLevel === course.cls);
  const enrolled = await prisma.enrollment.findMany({ where: { sectionId: { in: sections.map((s) => s.id) }, user: { role: "STUDENT" } }, include: { user: { select: { id: true, name: true } } }, orderBy: { user: { name: "asc" } } });
  const ids = enrolled.map((e) => e.userId);
  const where = { userId: { in: ids }, classLevel: course.cls, chapter: chapter.n };
  const [practice, attempts, exercises, opened] = await Promise.all([
    prisma.pythonPracticeResult.findMany({ where }),
    prisma.pythonTestAttempt.findMany({ where }),
    prisma.pythonExerciseResult.findMany({ where }),
    prisma.sectionUnlock.findMany({ where: { sectionId: { in: sections.map((s) => s.id) }, kind: "PYTHON_TEST", ref: testRef(course.cls, chapter.n) } }),
  ]);
  const openSet = new Set(opened.map((u) => u.sectionId));
  return (
    <PythonChapter {...found} base={`/teacher/python/${course.cls}`}
      exercises={<div className="space-y-6">
        <p className="text-sm text-muted">You can try each exercise here; your programs are not saved. The model answer is shown under each one — students see it only after they solve the exercise.</p>
        {chapter.exercises.map((ex, k) => <PythonExercise key={k} cls={course.cls} n={chapter.n} k={k} ex={publicExercise(ex)} solution={ex.solution} />)}
      </div>}
      practice={<><p className="mb-4 text-sm text-muted">Students answer these {chapter.practice.length} questions here and see the answers and explanations after checking. Your answers are not saved.</p>
        <CodingPractice codeKind="python" questions={pyPracticeQuestions(chapter, course.cls)} check={checkPythonPractice.bind(null, course.cls, chapter.n)} /></>}
      test={
        <div className="space-y-3">
          <p className="text-sm text-ink-2">{chapter.test.length} questions, different from the practice questions · {TEST_MINUTES} minutes, handed in automatically when the time runs out. The first attempt counts; students may retake it for practice.</p>
          {sections.map((sec) => (
            <p key={sec.id} className="flex flex-wrap items-center gap-3 text-sm" data-testid="test-open-state">
              <strong>Class {sec.classLevel}{sec.section}:</strong>
              {sec.testsAlwaysOpen ? <span className="text-muted">open all the time (<Link href={`/teacher/python/${course.cls}`} className="text-brand underline">change</Link>)</span>
                : <UnlockButton sectionId={sec.id} kind="PYTHON_TEST" refKey={testRef(course.cls, chapter.n)} open={openSet.has(sec.id)} />}
            </p>
          ))}
          <details className="text-sm"><summary className="cursor-pointer font-semibold text-brand">Show the test questions with answers</summary>
            <div className="mt-3"><CodingTestResult codeKind="python" answerKey questions={chapter.test} answers={[]} /></div>
          </details>
        </div>}
      extra={sections.length === 0 ? null : (
        <Card title={`📊 Results · Class ${course.cls}`}>
          {enrolled.length === 0 ? <Empty>No students in your Class {course.cls} sections yet.</Empty> : (
            <div className="overflow-x-auto" data-testid="py-results">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-muted"><th className="py-1">Student</th>{chapter.exercises.map((e, k) => <th key={k} title={e.title}>Ex {k + 1}</th>)}<th>Practice best</th><th>Test (first)</th></tr></thead>
                <tbody>
                  {enrolled.map((e) => {
                    const p = practice.find((r) => r.userId === e.userId);
                    const t = summarisePy(attempts.filter((a) => a.userId === e.userId));
                    return (
                      <tr key={e.id} className="border-t border-line align-top">
                        <td className="py-1.5">{e.user.name}</td>
                        {chapter.exercises.map((ex, k) => {
                          const r = exercises.find((x) => x.userId === e.userId && x.exercise === k);
                          return (
                            <td key={k} className="py-1.5">
                              {r ? (
                                <details>
                                  <summary className="cursor-pointer"><Pill tone={r.solvedAt ? "good" : "warn"}>{r.solvedAt ? "✓" : `${r.passed}/${r.total}`}</Pill></summary>
                                  <div className="mt-2 w-[22rem] max-w-[80vw]"><p className="mb-1 text-xs text-muted">{ex.title} · {r.tries} {r.tries === 1 ? "check" : "checks"}</p><PyCode code={r.code} /></div>
                                </details>
                              ) : <span className="text-muted">—</span>}
                            </td>
                          );
                        })}
                        <td>{p ? <Pill tone={p.best === p.total ? "good" : "brand"}>{p.best} / {p.total}</Pill> : <span className="text-muted">—</span>}</td>
                        <td>{t.first ? <Pill tone={(t.first.score ?? 0) >= t.first.total * 0.7 ? "good" : "warn"}>{t.first.score} / {t.first.total}{t.first.late ? " ⏱" : ""}</Pill> : t.open ? <span className="text-muted">in progress</span> : <span className="text-muted">—</span>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>)} />
  );
}
