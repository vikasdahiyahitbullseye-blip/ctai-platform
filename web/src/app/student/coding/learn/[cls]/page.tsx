// Coding Lab lessons for one class (students can also look back at other classes' lessons).
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { studentSection } from "@/lib/student";
import { courseFor, COURSE_CLASSES } from "@/lib/scratchCourse";
import { summarise } from "@/lib/codingTest";
import { CourseList } from "@/components/CodingChapter";
import { PageHeader } from "@/components/ui";
import { openedRefs, testRef } from "@/lib/unlocks";

export default async function StudentCourse({ params }: { params: Promise<{ cls: string }> }) {
  const user = await requireUser("STUDENT");
  const course = courseFor(Number((await params).cls));
  if (!course) notFound();
  const section = await studentSection(user.id);
  const own = section?.classLevel;
  // When the teacher opens tests one at a time, flag the ones that are open now.
  const opened = section && !section.testsAlwaysOpen ? await openedRefs(prisma, section.id, "CODING_TEST") : null;
  const openTests = opened ? new Set(course.chapters.filter((ch) => opened.has(testRef(course.cls, ch.n))).map((ch) => ch.n)) : undefined;
  const results = await prisma.codingPracticeResult.findMany({ where: { userId: user.id, classLevel: course.cls } });
  const scores = new Map(results.map((r) => [r.chapter, { best: r.best, total: r.total }]));
  const attempts = await prisma.codingTestAttempt.findMany({ where: { userId: user.id, classLevel: course.cls, submittedAt: { not: null } } });
  const tests = new Map<number, { score: number; total: number }>();
  for (const n of new Set(attempts.map((a) => a.chapter))) {
    const first = summarise(attempts.filter((a) => a.chapter === n)).first!;
    tests.set(n, { score: first.score ?? 0, total: first.total });
  }
  return (
    <div className="space-y-6">
      <PageHeader title={`📘 Coding lessons · Class ${course.cls}`} subtitle={`${course.theme}. ${course.intro}`}
        action={<Link href="/student/coding" className="text-sm text-brand underline">← Coding Lab</Link>} />
      <div className="flex flex-wrap gap-2 text-sm">
        {COURSE_CLASSES.map((c) => (
          <Link key={c} href={`/student/coding/learn/${c}`} className={`rounded-full border px-3 py-1 ${c === course.cls ? "border-brand bg-brand text-white" : "border-line"}`}>
            Class {c}{c === own ? " (my class)" : ""}
          </Link>
        ))}
      </div>
      <CourseList course={course} base={`/student/coding/learn/${course.cls}`} scores={scores} tests={tests} openTests={openTests} />
    </div>
  );
}
