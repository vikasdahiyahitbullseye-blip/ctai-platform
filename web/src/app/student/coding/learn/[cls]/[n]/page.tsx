// One Coding Lab lesson for students, with a button that opens a new program for the chapter's task.
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { publicQuestions } from "@/lib/codingPractice";
import { CodingPractice } from "@/components/CodingPractice";
import { chapterFor } from "@/lib/scratchCourse";
import { createProject } from "@/app/actions/coding";
import { CodingChapter } from "@/components/CodingChapter";
import { btn } from "@/components/ui";

export default async function StudentChapter({ params }: { params: Promise<{ cls: string; n: string }> }) {
  const user = await requireUser("STUDENT");
  const { cls, n } = await params;
  const found = chapterFor(Number(cls), Number(n));
  if (!found) notFound();
  const { course, chapter } = found;
  const best = await prisma.codingPracticeResult.findUnique({ where: { userId_classLevel_chapter: { userId: user.id, classLevel: course.cls, chapter: chapter.n } } });
  return (
    <CodingChapter {...found} base={`/student/coding/learn/${course.cls}`}
      practice={<CodingPractice cls={course.cls} n={chapter.n} questions={publicQuestions(course.cls, chapter.n)} best={best && { best: best.best, total: best.total, tries: best.tries }} />}
      actions={
      <form action={createProject}>
        <input type="hidden" name="title" value={`Ch ${chapter.n}: ${chapter.title}`.slice(0, 80)} />
        <button className={btn.primary} data-testid="chapter-try">💻 Try it in the Coding Lab</button>
      </form>} />
  );
}
