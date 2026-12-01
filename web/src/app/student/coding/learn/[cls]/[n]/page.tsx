// One Coding Lab lesson for students, with a button that opens a new program for the chapter's task.
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { chapterFor } from "@/lib/scratchCourse";
import { createProject } from "@/app/actions/coding";
import { CodingChapter } from "@/components/CodingChapter";
import { btn } from "@/components/ui";

export default async function StudentChapter({ params }: { params: Promise<{ cls: string; n: string }> }) {
  await requireUser("STUDENT");
  const { cls, n } = await params;
  const found = chapterFor(Number(cls), Number(n));
  if (!found) notFound();
  const { course, chapter } = found;
  return (
    <CodingChapter {...found} base={`/student/coding/learn/${course.cls}`} actions={
      <form action={createProject}>
        <input type="hidden" name="title" value={`Ch ${chapter.n}: ${chapter.title}`.slice(0, 80)} />
        <button className={btn.primary} data-testid="chapter-try">💻 Try it in the Coding Lab</button>
      </form>} />
  );
}
