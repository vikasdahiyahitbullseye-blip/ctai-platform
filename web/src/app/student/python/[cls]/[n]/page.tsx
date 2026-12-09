// One Python Lab chapter for a student: examples, exercises (checked in the browser), practice and the chapter test.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { publicExercise, pyChapterFor, pyPracticeQuestions } from "@/lib/pythonCourse";
import { summarisePy, TEST_MINUTES } from "@/lib/pythonTest";
import { requireOwnPythonClass, studentSection } from "@/lib/student";
import { sectionAllows, testRef } from "@/lib/unlocks";
import { checkPythonPractice, startPythonTest } from "@/app/actions/python";
import { PythonChapter } from "@/components/python/PythonChapter";
import { PythonExercise } from "@/components/python/PythonExercise";
import { CodingPractice } from "@/components/CodingPractice";
import { Pill, btn } from "@/components/ui";

export default async function StudentPyChapter({ params, searchParams }: { params: Promise<{ cls: string; n: string }>; searchParams: Promise<{ closed?: string }> }) {
  const user = await requireUser("STUDENT");
  const { cls, n } = await params;
  const found = pyChapterFor(Number(cls), Number(n));
  if (!found) notFound();
  await requireOwnPythonClass(user.id, found.course.cls);
  const { course, chapter } = found;
  const where = { userId: user.id, classLevel: course.cls, chapter: chapter.n };
  const [best, results, attempts] = await Promise.all([
    prisma.pythonPracticeResult.findUnique({ where: { userId_classLevel_chapter: where } }),
    prisma.pythonExerciseResult.findMany({ where }),
    prisma.pythonTestAttempt.findMany({ where }),
  ]);
  const t = summarisePy(attempts);
  const testOpen = !!t.open || await sectionAllows(prisma, await studentSection(user.id), "PYTHON_TEST", testRef(course.cls, chapter.n));
  const closed = (await searchParams).closed;
  const testCard = (
    <div className="space-y-3" data-testid="chapter-test">
      <p className="text-sm text-ink-2">{chapter.test.length} new questions · {TEST_MINUTES} minutes · your answers are saved as you go. Your <strong>first</strong> attempt is the score your teacher sees; you can retake it afterwards for practice.</p>
      {t.first && (
        <p className="flex flex-wrap items-center gap-2 text-sm">
          First attempt: <Pill tone="brand">{t.first.score} / {t.first.total}</Pill>
          {t.count > 1 && <>Best: <Pill tone="good">{t.best!.score} / {t.best!.total}</Pill> ({t.count} attempts)</>}
          <a href={`/student/python/${course.cls}/${chapter.n}/test/${t.first.id}`} className="text-brand underline">See my answers</a>
        </p>
      )}
      {testOpen ? (
        <form action={startPythonTest.bind(null, course.cls, chapter.n)}>
          <button className={btn.primary} data-testid="test-start">{t.open ? "Continue the test" : t.first ? "Take the test again" : "Start the test"}</button>
        </form>
      ) : (
        <p className="rounded-xl bg-surface-2 p-3 text-sm font-semibold" data-testid="test-closed">🔒 {closed ? "This test has just been closed." : "This test isn't open yet."} Your teacher will open it in class.</p>
      )}
    </div>
  );
  return (
    <PythonChapter {...found} base={`/student/python/${course.cls}`}
      exercises={<div className="space-y-6">{chapter.exercises.map((ex, k) => {
        const r = results.find((x) => x.exercise === k);
        return <PythonExercise key={k} cls={course.cls} n={chapter.n} k={k} ex={publicExercise(ex)}
          saved={r && { code: r.code, passed: r.passed, total: r.total, solved: !!r.solvedAt }} solution={r?.solvedAt ? ex.solution : null} />;
      })}</div>}
      practice={<CodingPractice codeKind="python" questions={pyPracticeQuestions(chapter, course.cls)} best={best && { best: best.best, total: best.total, tries: best.tries }} check={checkPythonPractice.bind(null, course.cls, chapter.n)} />}
      test={testCard} />
  );
}
