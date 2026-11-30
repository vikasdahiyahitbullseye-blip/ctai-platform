// Every question that has a step-by-step 3-D explanation, with the question and the explanation (for teachers to
// browse, check and present). Filter by class with ?class=.
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { VISUALS } from "@/lib/visuals";
import { formatAnswer } from "@/lib/scoring";
import { Markdown } from "@/components/Markdown";
import { StemFigure, OptionList } from "@/components/QuestionFigures";
import { PageHeader, Pill, Empty } from "@/components/ui";
import { Visual3DButton } from "@/components/visual3d/Visual3DButton";

export default async function VisualsPage({ searchParams }: { searchParams: Promise<{ class?: string }> }) {
  await requireUser("TEACHER", "ADMIN");
  const { class: cls } = await searchParams;
  const qs = await prisma.question.findMany({ where: { code: { in: Object.keys(VISUALS) }, ...(cls ? { classLevel: Number(cls) } : {}) }, include: { chapter: true }, orderBy: [{ classLevel: "asc" }, { code: "asc" }] });
  const classes = [...new Set((await prisma.question.findMany({ where: { code: { in: Object.keys(VISUALS) } }, select: { classLevel: true } })).map((q) => q.classLevel))].sort((a, b) => a - b);
  return (
    <div className="space-y-6">
      <PageHeader title="3-D explanations" subtitle={`${Object.keys(VISUALS).length} visual-thinking questions have a step-by-step 3-D explanation. Students see it after answering; use Present to show it on the classroom screen.`} />
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/teacher/visuals" className={`rounded-full border px-3 py-1 font-semibold ${!cls ? "border-brand bg-brand text-white" : "border-line"}`}>All classes</Link>
        {classes.map((c) => <Link key={c} href={`/teacher/visuals?class=${c}`} className={`rounded-full border px-3 py-1 font-semibold ${cls === String(c) ? "border-brand bg-brand text-white" : "border-line"}`}>Class {c}</Link>)}
      </div>
      {qs.length ? (
        <ul className="space-y-5">
          {qs.map((q) => {
            const opts = JSON.parse(q.options) as string[];
            return (
              <li key={q.id} className="rounded-2xl border border-line bg-surface p-5 shadow-sm" data-code={q.code}>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                  <code className="font-mono text-muted">{q.code}</code>
                  <Pill tone="brand">Class {q.classLevel} · {q.chapter.part === "AI" ? "AI " : ""}Ch {q.chapter.number}: {q.chapter.title}</Pill>
                  {q.source === "CBSE" && <Pill tone="good">📗 CBSE handbook</Pill>}
                  <Pill>{VISUALS[q.code].steps.length} steps</Pill>
                </div>
                <Markdown text={q.stem} />
                <StemFigure json={q.figure} />
                <OptionList options={opts} figuresJson={q.optionFigures} />
                <p className="mt-2 text-sm font-semibold">Answer: {formatAnswer(q.type, opts, JSON.parse(q.answer))}</p>
                <Visual3DButton visual={VISUALS[q.code]} />
              </li>
            );
          })}
        </ul>
      ) : <Empty>No 3-D explanations for this class yet.</Empty>}
    </div>
  );
}
