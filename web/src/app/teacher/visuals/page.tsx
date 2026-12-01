// Every question that has a step-by-step 3-D explanation, with the question and the explanation (for teachers to
// browse, check and present). Filter by class with ?class=.
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { VISUALS, visualFor } from "@/lib/visuals";
import { formatAnswer } from "@/lib/scoring";
import { Markdown } from "@/components/Markdown";
import { StemFigure, OptionList } from "@/components/QuestionFigures";
import { PageHeader, Pill, Empty } from "@/components/ui";
import { Visual3DButton } from "@/components/visual3d/Visual3DButton";

const PER_PAGE = 30;
export default async function VisualsPage({ searchParams }: { searchParams: Promise<{ class?: string; gen?: string; page?: string }> }) {
  await requireUser("TEACHER", "ADMIN");
  const { class: cls, gen, page: pageS } = await searchParams;
  const page = Math.max(1, Number(pageS) || 1);
  // hand-made explanations (by question code), or the ones built for generated questions (stored recipes)
  const genWhere = { status: "PUBLISHED", visual: { not: null }, ...(gen && gen !== "all" ? { family: gen } : {}), ...(cls ? { classLevel: Number(cls) } : {}) };
  const genFamilies = (await prisma.question.groupBy({ by: ["family"], where: { status: "PUBLISHED", visual: { not: null } }, _count: true })).map((g) => [g.family ?? "", g._count] as const).sort();
  const genTotal = gen ? await prisma.question.count({ where: genWhere }) : 0;
  const qs = gen
    ? await prisma.question.findMany({ where: genWhere, include: { chapter: true }, orderBy: [{ classLevel: "asc" }, { code: "asc" }], skip: (page - 1) * PER_PAGE, take: PER_PAGE })
    : await prisma.question.findMany({ where: { code: { in: Object.keys(VISUALS) }, ...(cls ? { classLevel: Number(cls) } : {}) }, include: { chapter: true }, orderBy: [{ classLevel: "asc" }, { code: "asc" }] });
  const href = (o: Record<string, string | number | undefined>) => `/teacher/visuals?${new URLSearchParams(Object.entries({ class: cls, gen, ...o }).filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => [k, String(v)])).toString()}`;
  const classes = [...new Set((await prisma.question.findMany({ where: { code: { in: Object.keys(VISUALS) } }, select: { classLevel: true } })).map((q) => q.classLevel))].sort((a, b) => a - b);
  return (
    <div className="space-y-6">
      <PageHeader title="3-D explanations" subtitle={`${Object.keys(VISUALS).length} handbook questions and ${genFamilies.reduce((s, [, n]) => s + n, 0).toLocaleString("en-IN")} generated spatial questions have a step-by-step 3-D explanation. Students see it after answering; use Present to show it on the classroom screen.`} />
      <div className="flex flex-wrap gap-2 text-sm" data-testid="visual-tabs">
        <Link href={href({ gen: undefined, page: undefined })} className={`rounded-full border px-3 py-1 font-semibold ${!gen ? "border-brand bg-brand text-white" : "border-line"}`}>Handbook questions</Link>
        <Link href={href({ gen: "all", page: undefined })} className={`rounded-full border px-3 py-1 font-semibold ${gen ? "border-brand bg-brand text-white" : "border-line"}`}>Generated questions</Link>
        {gen && (
          <form action="/teacher/visuals" className="flex items-center gap-2">
            {cls && <input type="hidden" name="class" value={cls} />}
            <select name="gen" defaultValue={gen} className="rounded-lg border border-line bg-surface px-2 py-1">
              <option value="all">All kinds</option>
              {genFamilies.map(([f, n]) => <option key={f} value={f}>{f.replace(/^(k|v3|c)-/, "").replace(/-/g, " ")} ({n})</option>)}
            </select>
            <button className="rounded-lg border border-line px-2 py-1">Show</button>
          </form>
        )}
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href={href({ class: undefined, page: undefined })} className={`rounded-full border px-3 py-1 font-semibold ${!cls ? "border-brand bg-brand text-white" : "border-line"}`}>All classes</Link>
        {classes.map((c) => <Link key={c} href={href({ class: c, page: undefined })} className={`rounded-full border px-3 py-1 font-semibold ${cls === String(c) ? "border-brand bg-brand text-white" : "border-line"}`}>Class {c}</Link>)}
      </div>
      {qs.length ? (
        <ul className="space-y-5">
          {qs.map((q) => {
            const opts = JSON.parse(q.options) as string[];
            const v = visualFor(q.code, q.visual);
            if (!v) return null;
            return (
              <li key={q.id} className="rounded-2xl border border-line bg-surface p-5 shadow-sm" data-code={q.code}>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                  <code className="font-mono text-muted">{q.code}</code>
                  <Pill tone="brand">Class {q.classLevel} · {q.chapter.part === "AI" ? "AI " : ""}Ch {q.chapter.number}: {q.chapter.title}</Pill>
                  {q.source === "CBSE" && <Pill tone="good">📗 CBSE handbook</Pill>}
                  {q.source === "GENERATED" && <Pill>Generated · {q.family}</Pill>}
                  <Pill>{v.steps.length} steps</Pill>
                </div>
                <Markdown text={q.stem} />
                <StemFigure json={q.figure} />
                <OptionList options={opts} figuresJson={q.optionFigures} />
                <p className="mt-2 text-sm font-semibold">Answer: {formatAnswer(q.type, opts, JSON.parse(q.answer))}</p>
                <Visual3DButton visual={v} />
              </li>
            );
          })}
        </ul>
      ) : <Empty>No 3-D explanations for this class yet.</Empty>}
      {gen && genTotal > PER_PAGE && (
        <div className="flex items-center gap-3 text-sm">
          {page > 1 && <Link className="underline" href={href({ page: page - 1 })}>← Previous</Link>}
          <span>Page {page} of {Math.ceil(genTotal / PER_PAGE)}</span>
          {page * PER_PAGE < genTotal && <Link className="underline" href={href({ page: page + 1 })}>Next →</Link>}
        </div>
      )}
    </div>
  );
}
