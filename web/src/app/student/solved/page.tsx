import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentSection } from "@/lib/student";
import { formatAnswer } from "@/lib/scoring";
import { visualFor } from "@/lib/visuals";
import { Markdown } from "@/components/Markdown";
import { SolutionView } from "@/components/SolutionView";
import { StemFigure, OptionList } from "@/components/QuestionFigures";
import { Card, Empty, PageHeader, Pill, btn } from "@/components/ui";
import { retryQuestions } from "@/app/actions/student";

const PER_PAGE = 20;
type SP = { ch?: string; src?: string; res?: string; page?: string };

function answerText(type: string, options: string[], raw: string | null) {
  if (!raw || raw === "null") return "—";
  const v = JSON.parse(raw);
  return v === null || v === "" ? "—" : formatAnswer(type, options, v);
}

/** Every practice and CBSE question the student has answered: their last answer, the worked solution, and "Try again". */
export default async function SolvedQuestions({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  if (!section) return <Empty>Not enrolled.</Empty>;

  const responses = await prisma.response.findMany({
    where: { attempt: { userId: user.id, assessment: { kind: { in: ["PRACTICE", "PUZZLE"] } } }, correct: { not: null } },
    orderBy: { createdAt: "desc" },
    select: { questionId: true, answer: true, correct: true, createdAt: true },
  });
  // One row per question: the latest answer, how many tries, and whether it was ever right.
  const byQ = new Map<string, { last: (typeof responses)[number]; tries: number; everRight: boolean }>();
  for (const r of responses) {
    const s = byQ.get(r.questionId);
    if (!s) byQ.set(r.questionId, { last: r, tries: 1, everRight: !!r.correct });
    else { s.tries++; s.everRight ||= !!r.correct; }
  }
  const questions = await prisma.question.findMany({ where: { id: { in: [...byQ.keys()] } }, include: { chapter: { select: { id: true, number: true, title: true, part: true } } } });
  const qById = new Map(questions.map((q) => [q.id, q]));
  const chapters = [...new Map(questions.map((q) => [q.chapter.id, q.chapter])).values()].sort((a, b) => (a.part === b.part ? a.number - b.number : a.part === "CT" ? -1 : 1));

  let rows = [...byQ.entries()].map(([id, s]) => ({ q: qById.get(id)!, ...s })).filter((x) => x.q);
  if (sp.ch) rows = rows.filter((x) => x.q.chapterId === sp.ch);
  if (sp.src === "cbse") rows = rows.filter((x) => x.q.source === "CBSE");
  if (sp.src === "ours") rows = rows.filter((x) => x.q.source !== "CBSE");
  if (sp.res === "wrong") rows = rows.filter((x) => !x.last.correct);
  if (sp.res === "right") rows = rows.filter((x) => x.last.correct);
  const wrongIds = rows.filter((x) => !x.last.correct).map((x) => x.q.id);
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(sp.page ?? 1) || 1));
  const shown = rows.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const link = (over: Partial<SP>) => {
    const p = new URLSearchParams(Object.entries({ ...sp, page: undefined, ...over }).filter(([, v]) => v) as [string, string][]);
    return `/student/solved${p.toString() ? `?${p}` : ""}`;
  };
  const chip = (active: boolean) => `rounded-full border px-3 py-1 text-sm font-bold ${active ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink-2 hover:bg-surface-2"}`;

  return (
    <div>
      <PageHeader title="Solved questions" subtitle="Every question you have answered in practice, with your answer and the worked solution. Look at the solution, or try the question again."
        action={<Link href="/student/practice" className={btn.secondary}>Back to practice</Link>} />
      {byQ.size === 0 ? (
        <Empty>You haven&apos;t answered any practice questions yet. <Link href="/student/practice" className="text-brand underline">Start practising</Link>.</Empty>
      ) : (
        <>
          <Card className="mb-6">
            <form className="flex flex-wrap items-end gap-3" action="/student/solved">
              <label className="text-sm font-bold">Chapter
                <select name="ch" defaultValue={sp.ch ?? ""} className="mt-1 block rounded-xl border border-line bg-surface px-3 py-2 font-normal">
                  <option value="">All chapters</option>
                  {chapters.map((c) => <option key={c.id} value={c.id}>{c.part === "AI" ? "AI " : ""}Ch {c.number}: {c.title}</option>)}
                </select>
              </label>
              {sp.src && <input type="hidden" name="src" value={sp.src} />}
              {sp.res && <input type="hidden" name="res" value={sp.res} />}
              <button className={btn.secondary}>Show</button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="Filters">
              <Link className={chip(!sp.src)} href={link({ src: undefined })}>All questions</Link>
              <Link className={chip(sp.src === "ours")} href={link({ src: "ours" })}>Practice questions</Link>
              <Link className={chip(sp.src === "cbse")} href={link({ src: "cbse" })}>📗 CBSE questions</Link>
              <span className="mx-1 w-px bg-line" />
              <Link className={chip(!sp.res)} href={link({ res: undefined })}>Right and wrong</Link>
              <Link className={chip(sp.res === "wrong")} href={link({ res: "wrong" })}>✗ Got wrong</Link>
              <Link className={chip(sp.res === "right")} href={link({ res: "right" })}>✓ Got right</Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-muted">{rows.length} question{rows.length === 1 ? "" : "s"}{wrongIds.length ? ` · ${wrongIds.length} to try again` : ""}</span>
              {wrongIds.length > 0 && (
                <form action={retryQuestions}>
                  {wrongIds.slice(0, 15).map((id) => <input key={id} type="hidden" name="questionId" value={id} />)}
                  <button className={btn.primary}>🔁 Try {Math.min(15, wrongIds.length)} wrong one{wrongIds.length === 1 ? "" : "s"} again</button>
                </form>
              )}
            </div>
          </Card>

          {rows.length === 0 ? <Empty>No questions match these filters.</Empty> : (
            <ol className="space-y-4" data-testid="solved-list">
              {shown.map(({ q, last, tries, everRight }) => {
                const opts = JSON.parse(q.options) as string[];
                return (
                  <li key={q.id} className="rounded-2xl border border-line bg-surface p-4">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                      {last.correct ? <Pill tone="good">✓ Right last time</Pill> : <Pill tone="bad">✗ Wrong last time</Pill>}
                      {!last.correct && everRight && <Pill tone="good">Got it right before</Pill>}
                      {q.source === "CBSE" && <Pill tone="brand">📗 CBSE handbook</Pill>}
                      <span className="text-muted">{q.chapter.part === "AI" ? "AI " : ""}Chapter {q.chapter.number}: {q.chapter.title} · {tries} {tries === 1 ? "try" : "tries"} · {last.createdAt.toLocaleDateString("en-IN")}</span>
                    </div>
                    <Markdown text={q.stem} />
                    <StemFigure json={q.figure} />
                    {q.type !== "ORDER" && <OptionList options={opts} figuresJson={q.optionFigures} />}
                    <div className="mt-3 text-sm">Your answer: <strong>{answerText(q.type, opts, last.answer)}</strong></div>
                    <div className="mt-3 flex flex-wrap items-start gap-3">
                      <details className="min-w-0 flex-1 text-sm">
                        <summary className="cursor-pointer font-bold text-brand">View solution</summary>
                        <div className="mt-2">Correct answer: <strong className="text-good">{formatAnswer(q.type, opts, JSON.parse(q.answer))}</strong></div>
                        <div className="mt-2 text-ink-2"><SolutionView text={q.solution} figuresJson={q.solutionFigures} visual={visualFor(q.code, q.visual)} /></div>
                      </details>
                      <form action={retryQuestions}>
                        <input type="hidden" name="questionId" value={q.id} />
                        <button className={btn.secondary}>🔁 Try again</button>
                      </form>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
          {pages > 1 && (
            <nav className="mt-6 flex items-center justify-center gap-3 text-sm" aria-label="Pages">
              {page > 1 && <Link className={btn.secondary} href={link({ page: String(page - 1) })}>← Previous</Link>}
              <span className="text-muted">Page {page} of {pages}</span>
              {page < pages && <Link className={btn.secondary} href={link({ page: String(page + 1) })}>Next →</Link>}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
