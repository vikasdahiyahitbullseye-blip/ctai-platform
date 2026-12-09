// One Scratch Lab lesson for students, with a button that opens a new program for the chapter's task.
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { publicQuestions } from "@/lib/codingPractice";
import { CodingPractice } from "@/components/CodingPractice";
import { summarise, TEST_MINUTES, testQuestions } from "@/lib/codingTest";
import { startCodingTest } from "@/app/actions/codingTest";
import { Pill } from "@/components/ui";
import { chapterFor } from "@/lib/scratchCourse";
import { createProject } from "@/app/actions/coding";
import { CodingChapter } from "@/components/CodingChapter";
import { btn } from "@/components/ui";
import { requireOwnCodingClass, studentSection } from "@/lib/student";
import { sectionAllows, testRef } from "@/lib/unlocks";

export default async function StudentChapter({ params }: { params: Promise<{ cls: string; n: string }> }) {
  const user = await requireUser("STUDENT");
  const { cls, n } = await params;
  const found = chapterFor(Number(cls), Number(n));
  if (!found) notFound();
  await requireOwnCodingClass(user.id, found.course.cls);
  const { course, chapter } = found;
  const best = await prisma.codingPracticeResult.findUnique({ where: { userId_classLevel_chapter: { userId: user.id, classLevel: course.cls, chapter: chapter.n } } });
  const t = summarise(await prisma.codingTestAttempt.findMany({ where: { userId: user.id, classLevel: course.cls, chapter: chapter.n } }));
  const testOpen = !!t.open || await sectionAllows(prisma, await studentSection(user.id), "CODING_TEST", testRef(course.cls, chapter.n));
  const testCard = (
    <div className="space-y-3" data-testid="chapter-test">
      <p className="text-sm text-ink-2">{testQuestions(course.cls, chapter.n).length} new questions · {TEST_MINUTES} minutes · your answers are saved as you go. Your <strong>first</strong> attempt is the score your teacher sees; you can retake it afterwards for practice.</p>
      {t.first && (
        <p className="flex flex-wrap items-center gap-2 text-sm">
          First attempt: <Pill tone="brand">{t.first.score} / {t.first.total}</Pill>
          {t.count > 1 && <>Best: <Pill tone="good">{t.best!.score} / {t.best!.total}</Pill> ({t.count} attempts)</>}
          <a href={`/student/coding/learn/${course.cls}/${chapter.n}/test/${t.first.id}`} className="text-brand underline">See my answers</a>
        </p>
      )}
      {testOpen ? (
        <form action={startCodingTest.bind(null, course.cls, chapter.n)}>
          <button className={btn.primary} data-testid="test-start">{t.open ? "Continue the test" : t.first ? "Take the test again" : "Start the test"}</button>
        </form>
      ) : (
        <p className="rounded-xl bg-surface-2 p-3 text-sm font-semibold" data-testid="test-closed">🔒 This test isn&apos;t open yet. Your teacher will open it in class.</p>
      )}
    </div>
  );
  return (
    <CodingChapter {...found} base={`/student/coding/learn/${course.cls}`}
      test={testCard}
      practice={<CodingPractice cls={course.cls} n={chapter.n} questions={publicQuestions(course.cls, chapter.n)} best={best && { best: best.best, total: best.total, tries: best.tries }} />}
      actions={
      <form action={createProject}>
        <input type="hidden" name="title" value={`Ch ${chapter.n}: ${chapter.title}`.slice(0, 80)} />
        <button className={btn.primary} data-testid="chapter-try">💻 Try it in the Scratch Lab</button>
      </form>} />
  );
}
