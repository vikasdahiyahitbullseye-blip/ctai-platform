// The Scratch Lab course for teachers, class by class.
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { courseFor, COURSE_CLASSES } from "@/lib/scratchCourse";
import { CourseList } from "@/components/CodingChapter";
import { Card, PageHeader } from "@/components/ui";
import { prisma } from "@/lib/db";
import { teacherSections } from "@/lib/teacher";
import { testRef } from "@/lib/unlocks";
import { AlwaysOpenSwitch, UnlockButton } from "@/components/AccessControls";

export default async function TeacherCourse({ params }: { params: Promise<{ cls: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const course = courseFor(Number((await params).cls));
  if (!course) notFound();
  const sections = (await teacherSections(user.id)).map((s) => s.section).filter((s) => s.classLevel === course.cls);
  const unlocks = await prisma.sectionUnlock.findMany({ where: { sectionId: { in: sections.map((s) => s.id) }, kind: "CODING_TEST" } });
  const isOpenFor = (sectionId: string, n: number) => unlocks.some((u) => u.sectionId === sectionId && u.ref === testRef(course.cls, n));
  return (
    <div className="space-y-6">
      <PageHeader title={`📘 Coding course · Class ${course.cls}`} subtitle={`${course.theme}. ${course.intro} Open a chapter to teach it or to set its task as an exercise.`}
        action={<Link href="/teacher/coding" className="text-sm text-brand underline">← Scratch Lab</Link>} />
      <div className="flex flex-wrap gap-2 text-sm">
        {COURSE_CLASSES.map((c) => (
          <Link key={c} href={`/teacher/coding/learn/${c}`} className={`rounded-full border px-3 py-1 ${c === course.cls ? "border-brand bg-brand text-white" : "border-line"}`}>Class {c}</Link>
        ))}
      </div>
      {sections.length > 0 && (
        <Card title="🔐 Chapter tests: when students can take them">
          <div className="space-y-5" data-testid="test-access">
            {sections.map((sec) => (
              <div key={sec.id} className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <strong>Class {sec.classLevel}{sec.section}</strong>
                  <AlwaysOpenSwitch sectionId={sec.id} kind="CODING_TEST" on={sec.testsAlwaysOpen} />
                </div>
                {sec.testsAlwaysOpen ? (
                  <p className="text-sm text-muted">Students can take any chapter test whenever they like.</p>
                ) : (
                  <>
                    <p className="text-sm text-muted">Students can take only the tests you open. Open one at the start of the lesson and close it afterwards; a student who has already started can still finish.</p>
                    <div className="flex flex-wrap gap-2">
                      {course.chapters.map((ch) => <UnlockButton key={ch.n} sectionId={sec.id} kind="CODING_TEST" refKey={testRef(course.cls, ch.n)} open={isOpenFor(sec.id, ch.n)} label={`Ch ${ch.n}`} />)}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}
      <CourseList course={course} base={`/teacher/coding/learn/${course.cls}`} />
    </div>
  );
}
