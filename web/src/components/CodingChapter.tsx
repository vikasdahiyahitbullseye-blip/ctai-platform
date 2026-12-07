// One chapter of the Coding Lab course: theory, example blocks, activity, task, words and a quick check.
// Shared by the student and teacher pages; `actions` holds the role-specific buttons.
import React from "react";
import Link from "next/link";
import type { ScratchChapter, ScratchClass } from "@/lib/scratchCourse";
import { ScratchBlocks } from "./ScratchBlocks";
import { Card, Pill } from "./ui";

/** **bold** and *italic* only. */
export function rich(text: string) {
  // `code` spans are shown as-is (formulas, HTML tags); outside them **bold** and *italic* apply.
  return text.split(/(`[^`]+`)/g).map((seg, j) =>
    seg.length > 2 && seg.startsWith("`") && seg.endsWith("`")
      ? <code key={j} className="rounded bg-surface-2 px-1 font-mono text-[0.92em]">{seg.slice(1, -1)}</code>
      : <React.Fragment key={j}>{emphasis(seg)}</React.Fragment>);
}

function emphasis(text: string) {
  // Prose may quote block syntax like [words v]; hide the menu marker.
  return text.replace(/ v([\])])/g, "$1").split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
    p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith("*") && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : <React.Fragment key={i}>{p}</React.Fragment>);
}

export function CodingChapter({ course, chapter, prev, next, base, actions, practice, test, extra }: {
  course: ScratchClass; chapter: ScratchChapter; prev: ScratchChapter | null; next: ScratchChapter | null;
  base: string; actions?: React.ReactNode; practice?: React.ReactNode; test?: React.ReactNode; extra?: React.ReactNode;
}) {
  const ch = chapter;
  return (
    <div className="space-y-6" data-testid="coding-chapter">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link href={base} className="text-brand underline">Class {course.cls} lessons</Link>
        <span className="text-muted">›</span><span>Chapter {ch.n}</span>
      </div>
      <header className="space-y-2">
        <Pill tone="brand">Class {course.cls} · Chapter {ch.n}</Pill>
        <h1 className="font-display text-2xl font-bold tracking-tight">{ch.title}</h1>
        <p className="text-ink-2"><strong>Goal:</strong> {ch.goal}</p>
        <p className="text-sm text-muted">Concepts: {ch.concepts}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          {practice && <a href="#practice" className="text-brand underline">Practice questions ↓</a>}
          {test && <a href="#test" className="text-brand underline">Chapter test ↓</a>}
        </div>
      </header>
      {actions}
      <Card title="📘 Learn it">
        <div className="space-y-3 text-[15px] leading-relaxed">{ch.learn.map((p, i) => <p key={i}>{rich(p)}</p>)}</div>
      </Card>
      {ch.theory && <ChapterTheory theory={ch.theory} />}
      {ch.code?.length ? (
        <Card title="🧩 See it in blocks">
          <div className="grid gap-6 lg:grid-cols-2">{ch.code.map((c, i) => <ScratchBlocks key={i} code={c.blocks} caption={c.caption} />)}</div>
        </Card>
      ) : null}
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="⭐ Remember">
          <ul className="list-disc space-y-1 pl-5">{ch.points.map((p, i) => <li key={i}>{rich(p)}</li>)}</ul>
        </Card>
        <Card title="📖 Words to know">
          <dl className="space-y-2">{ch.words.map(([w, d]) => <div key={w}><dt className="inline font-bold">{w}: </dt><dd className="inline text-ink-2">{d}</dd></div>)}</dl>
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="👩‍🏫 Guided activity"><p>{ch.guided}</p></Card>
        <Card title="🎯 Your task"><p className="font-semibold">{ch.task}</p></Card>
      </div>
      <Card title="💻 Try it in the Coding Lab">
        <ol className="list-decimal space-y-1 pl-5">{ch.tryIt.map((t, i) => <li key={i}>{rich(t)}</li>)}</ol>
      </Card>
      <Card title="✅ Quick check">
        <ol className="space-y-3">
          {ch.check.map((c, i) => (
            <li key={i}>
              <div className="font-semibold">{i + 1}. {rich(c.q)}</div>
              <details className="mt-1 text-sm"><summary className="cursor-pointer text-brand">Show the answer</summary><p className="mt-1 text-ink-2">{rich(c.a)}</p></details>
            </li>
          ))}
        </ol>
      </Card>
      {practice && <section id="practice"><Card title="🏋️ Practice questions">{practice}</Card></section>}
      {test && <section id="test"><Card title="📝 Chapter test">{test}</Card></section>}
      {extra}
      <nav className="flex flex-wrap justify-between gap-3 text-sm">
        {prev ? <Link href={`${base}/${prev.n}`} className="text-brand underline">← {prev.n}. {prev.title}</Link> : <span />}
        {next ? <Link href={`${base}/${next.n}`} className="text-brand underline">{next.n}. {next.title} →</Link> : <span />}
      </nav>
    </div>
  );
}

/** The chapter theory: the idea in depth, how to build it in Scratch, the blocks used and common mistakes. */
function ChapterTheory({ theory }: { theory: NonNullable<ScratchChapter["theory"]> }) {
  return (
    <div className="space-y-6" data-testid="chapter-theory">
      <Card title="💡 Understand the idea">
        <div className="space-y-5">
          {theory.ideas.map((s, i) => (
            <section key={i} className="space-y-2">
              <h3 className="font-display text-lg font-bold">{s.h}</h3>
              <div className="space-y-2 text-[15px] leading-relaxed">{s.body.map((p, j) => <p key={j}>{rich(p)}</p>)}</div>
              {s.blocks && <ScratchBlocks code={s.blocks} caption={s.caption} />}
            </section>
          ))}
        </div>
      </Card>
      <Card title="🛠️ How to do it in Scratch">
        <ol className="space-y-4" data-testid="theory-steps">
          {theory.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
              <div className="min-w-0 flex-1 space-y-2">
                <p className="text-[15px] leading-relaxed">{rich(s.text)}</p>
                {s.blocks && <ScratchBlocks code={s.blocks} />}
              </div>
            </li>
          ))}
        </ol>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="🧱 Blocks you will use">
          <ul className="space-y-3">
            {theory.palette.map((b, i) => (
              <li key={i} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line pb-3 last:border-0 last:pb-0">
                <div className="shrink-0"><ScratchBlocks code={b.block} compact /></div>
                <span className="min-w-[10rem] flex-1 text-sm text-ink-2">{rich(b.use)}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="⚠️ Common mistakes">
          <ul className="space-y-3">
            {theory.mistakes.map(([m, fix], i) => (
              <li key={i}>
                <div className="font-semibold">{rich(m)}</div>
                <div className="text-sm text-ink-2"><strong>Fix:</strong> {rich(fix)}</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

/** The chapter list for one class. */
export function CourseList({ course, base, scores, tests, openTests }: { course: ScratchClass; base: string; scores?: Map<number, { best: number; total: number }>; tests?: Map<number, { score: number; total: number }>; openTests?: Set<number> }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid="course-list">
      {course.chapters.map((ch) => (
        <li key={ch.n}>
          <Link href={`${base}/${ch.n}`} className="block h-full rounded-2xl border-2 border-line p-4 hover:border-brand">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted">
              <span>Chapter {ch.n}</span>
              <span className="flex gap-1">
                {scores?.get(ch.n) && <Pill tone={scores.get(ch.n)!.best === scores.get(ch.n)!.total ? "good" : "brand"}>Practice {scores.get(ch.n)!.best}/{scores.get(ch.n)!.total}</Pill>}
                {openTests?.has(ch.n) && !tests?.get(ch.n) && <Pill tone="good">📝 Test open</Pill>}
                {tests?.get(ch.n) && <Pill tone={tests.get(ch.n)!.score >= tests.get(ch.n)!.total * 0.7 ? "good" : "warn"}>Test {tests.get(ch.n)!.score}/{tests.get(ch.n)!.total}</Pill>}
              </span>
            </div>
            <div className="font-bold">{ch.title}</div>
            <div className="mt-1 line-clamp-2 text-sm text-ink-2">{ch.goal}</div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
