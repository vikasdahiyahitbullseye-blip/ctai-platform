// One Coding Lab chapter for teachers, with a form that sets the chapter's task as an exercise.
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { teacherSections } from "@/lib/teacher";
import { chapterFor } from "@/lib/scratchCourse";
import { createExercise } from "@/app/actions/coding";
import { CodingChapter } from "@/components/CodingChapter";
import { btn } from "@/components/ui";

export default async function TeacherChapter({ params }: { params: Promise<{ cls: string; n: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { cls, n } = await params;
  const found = chapterFor(Number(cls), Number(n));
  if (!found) notFound();
  const { course, chapter } = found;
  const all = (await teacherSections(user.id)).map((s) => s.section);
  const sections = [...all.filter((s) => s.classLevel === course.cls), ...all.filter((s) => s.classLevel !== course.cls)];
  const field = "w-full rounded-xl border border-line bg-surface px-3 py-2";
  const instructions = [`**Task:** ${chapter.task}`, "", ...chapter.tryIt.map((t) => `- ${t}`)].join("\n");
  return (
    <CodingChapter {...found} base={`/teacher/coding/learn/${course.cls}`} actions={sections.length === 0 ? null : (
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
