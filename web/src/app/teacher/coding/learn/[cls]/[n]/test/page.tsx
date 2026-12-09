// Printable question paper for a Scratch Lab chapter test, with the answer key on a separate page.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { chapterFor } from "@/lib/scratchCourse";
import { publicTest, testQuestions, TEST_MINUTES } from "@/lib/codingTest";
import { answerText } from "@/lib/codingPractice";
import { ScratchBlocks } from "@/components/ScratchBlocks";
import { PrintButton } from "@/app/teacher/tests/[id]/print/PrintButton";

export default async function TestPaper({ params }: { params: Promise<{ cls: string; n: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { cls, n } = await params;
  const found = chapterFor(Number(cls), Number(n));
  if (!found) notFound();
  const { course, chapter } = found;
  const school = await prisma.school.findUnique({ where: { id: user.schoolId } });
  const qs = testQuestions(course.cls, chapter.n);
  const shown = publicTest(course.cls, chapter.n); // same option order as on screen
  return (
    <div className="mx-auto max-w-[210mm] bg-white p-8 text-black print:p-0" data-testid="test-paper-page">
      <div className="no-print mb-6 flex items-center justify-between rounded-xl bg-[#eef1f7] p-3 text-sm">
        <span>Print preview. The answer key starts on a new page.</span>
        <PrintButton />
      </div>
      <header className="border-b-2 border-black pb-3 text-center">
        <div className="text-xl font-bold uppercase">{school?.name}</div>
        <div className="text-lg font-semibold">Scratch Lab · Class {course.cls} · Chapter {chapter.n}: {chapter.title}</div>
        <div className="text-sm">Chapter test · {qs.length} questions · 1 mark each · Time: {TEST_MINUTES} minutes</div>
      </header>
      <div className="my-4 flex gap-8 text-sm"><span>Name: ____________________________</span><span>Section: ______</span><span>Roll no: ______</span></div>
      <ol className="space-y-5">
        {shown.map((q) => (
          <li key={q.i} className="break-inside-avoid space-y-2">
            <div className="font-semibold">{q.i + 1}. {q.q}</div>
            {q.code && <ScratchBlocks code={q.code} />}
            {q.type === "mcq" && <div className="grid grid-cols-2 gap-1 pl-4 text-sm">{q.options!.map((o, k) => <span key={k}>({String.fromCharCode(97 + k)}) {o.label}</span>)}</div>}
            {q.type === "tf" && <div className="pl-4 text-sm">True / False</div>}
            {q.type === "num" && <div className="pl-4 text-sm">Answer: __________</div>}
          </li>
        ))}
      </ol>
      <section className="mt-10 space-y-3 [break-before:page]">
        <h2 className="border-b-2 border-black pb-2 text-lg font-bold">Answer key · Class {course.cls} · Chapter {chapter.n}</h2>
        <ol className="space-y-2 text-sm">
          {qs.map((q, i) => {
            const letter = q.type === "mcq" ? `(${String.fromCharCode(97 + shown[i].options!.findIndex((o) => o.value === q.answer))}) ` : "";
            return <li key={i}><strong>{i + 1}. {letter}{answerText(q)}</strong> — {q.why}</li>;
          })}
        </ol>
      </section>
    </div>
  );
}
