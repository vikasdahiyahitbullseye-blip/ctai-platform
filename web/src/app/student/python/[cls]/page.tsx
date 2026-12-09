// A student's Python Lab level: the chapters with their progress, and the playground.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { levelFor } from "@/lib/pythonCourse";
import { requireOwnPythonClass, studentSection } from "@/lib/student";
import { openedRefs, testRef } from "@/lib/unlocks";
import { summarisePy } from "@/lib/pythonTest";
import { PyChapterList } from "@/components/python/PythonChapter";
import { Card, PageHeader, Progress } from "@/components/ui";

export default async function PythonLevel({ params }: { params: Promise<{ cls: string }> }) {
  const user = await requireUser("STUDENT");
  const course = levelFor(Number((await params).cls));
  if (!course) notFound();
  await requireOwnPythonClass(user.id, course.cls);
  const where = { userId: user.id, classLevel: course.cls };
  const [ex, practice, tests, section] = await Promise.all([
    prisma.pythonExerciseResult.findMany({ where: { ...where, solvedAt: { not: null } } }),
    prisma.pythonPracticeResult.findMany({ where }),
    prisma.pythonTestAttempt.findMany({ where }),
    studentSection(user.id),
  ]);
  const opened = section && !section.testsAlwaysOpen ? await openedRefs(prisma, section.id, "PYTHON_TEST") : null;
  const progress = new Map(course.chapters.map((ch) => {
    const p = practice.find((r) => r.chapter === ch.n);
    const first = summarisePy(tests.filter((a) => a.chapter === ch.n)).first;
    return [ch.n, {
      solved: ex.filter((r) => r.chapter === ch.n).length,
      practice: p ? { best: p.best, total: p.total } : undefined,
      test: first ? { score: first.score ?? 0, total: first.total } : undefined,
      testOpen: !opened || opened.has(testRef(course.cls, ch.n)),
    }];
  }));
  const all = course.chapters.reduce((s, c) => s + c.exercises.length, 0);
  return (
    <div className="space-y-6">
      <PageHeader title={`🐍 Python Lab · Level ${course.level}: ${course.title}`} subtitle={course.intro}
        action={<Link href="/student/python/playground" className="text-sm font-bold text-brand underline">🧪 Playground</Link>} />
      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-bold">Exercises solved: {ex.length} / {all}</span>
          <Progress value={ex.length} max={all} className="min-w-[10rem] flex-1" label="Exercises solved" />
        </div>
        <p className="mt-2 text-sm text-muted">Each chapter: read and run the examples, solve the exercises (Python checks your program), answer the practice questions, then take the chapter test.</p>
      </Card>
      <PyChapterList course={course} base={`/student/python/${course.cls}`} progress={progress} />
    </div>
  );
}
