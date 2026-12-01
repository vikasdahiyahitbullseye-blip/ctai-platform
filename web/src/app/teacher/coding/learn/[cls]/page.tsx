// The Coding Lab course for teachers, class by class.
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { courseFor, COURSE_CLASSES } from "@/lib/scratchCourse";
import { CourseList } from "@/components/CodingChapter";
import { PageHeader } from "@/components/ui";

export default async function TeacherCourse({ params }: { params: Promise<{ cls: string }> }) {
  await requireUser("TEACHER", "ADMIN");
  const course = courseFor(Number((await params).cls));
  if (!course) notFound();
  return (
    <div className="space-y-6">
      <PageHeader title={`📘 Coding course · Class ${course.cls}`} subtitle={`${course.theme}. ${course.intro} Open a chapter to teach it or to set its task as an exercise.`}
        action={<Link href="/teacher/coding" className="text-sm text-brand underline">← Coding Lab</Link>} />
      <div className="flex flex-wrap gap-2 text-sm">
        {COURSE_CLASSES.map((c) => (
          <Link key={c} href={`/teacher/coding/learn/${c}`} className={`rounded-full border px-3 py-1 ${c === course.cls ? "border-brand bg-brand text-white" : "border-line"}`}>Class {c}</Link>
        ))}
      </div>
      <CourseList course={course} base={`/teacher/coding/learn/${course.cls}`} />
    </div>
  );
}
