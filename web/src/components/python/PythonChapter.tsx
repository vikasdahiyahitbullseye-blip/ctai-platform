// One Python Lab chapter: Learn it, runnable examples, points, words, common mistakes, a quick check, then the
// exercises, practice questions and chapter test (passed in by the student and teacher pages).
import Link from "next/link";
import type { PyChapter, PyLevel } from "@/lib/pythonCourse";
import { PythonExample } from "./PythonExample";
import { rich } from "../rich";
import { Card, Pill } from "../ui";

export function PythonChapter({ course, chapter: ch, prev, next, base, exercises, practice, test, extra }: {
  course: PyLevel; chapter: PyChapter; prev: PyChapter | null; next: PyChapter | null; base: string;
  exercises: React.ReactNode; practice?: React.ReactNode; test?: React.ReactNode; extra?: React.ReactNode;
}) {
  return (
    <div className="space-y-6" data-testid="py-chapter">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link href={base} className="text-brand underline">🐍 Python Lab · Level {course.level}</Link>
        <span className="text-muted">›</span><span>Chapter {ch.n}</span>
      </div>
      <header className="space-y-2">
        <Pill tone="brand">Level {course.level} · Class {course.cls} · Chapter {ch.n}</Pill>
        <h1 className="font-display text-2xl font-bold tracking-tight">{ch.title}</h1>
        <p className="text-ink-2"><strong>Goal:</strong> {ch.goal}</p>
        <p className="text-sm text-muted">Concepts: {ch.concepts}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <a href="#exercises" className="text-brand underline">Exercises ↓</a>
          {practice && <a href="#practice" className="text-brand underline">Practice questions ↓</a>}
          {test && <a href="#test" className="text-brand underline">Chapter test ↓</a>}
        </div>
      </header>
      <Card title="📘 Learn it">
        <div className="space-y-3 text-[15px] leading-relaxed">{ch.learn.map((p, i) => <p key={i}>{rich(p)}</p>)}</div>
      </Card>
      <Card title="▶️ Run it, change it">
        <p className="mb-4 text-sm text-muted">Press ▶ Run to see what each program does. Then change something — a number, a word, a line — and run it again.</p>
        <div className="space-y-6">{ch.examples.map((e, i) => <PythonExample key={i} code={e.code} input={e.input} caption={`Example ${i + 1}. ${e.caption}`} />)}</div>
      </Card>
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="⭐ Remember"><ul className="list-disc space-y-1 pl-5">{ch.points.map((p, i) => <li key={i}>{rich(p)}</li>)}</ul></Card>
        <Card title="📖 Words to know">
          <dl className="space-y-2">{ch.words.map(([w, d]) => <div key={w}><dt className="inline font-bold">{w}: </dt><dd className="inline text-ink-2">{d}</dd></div>)}</dl>
        </Card>
      </div>
      <Card title="⚠️ Common mistakes">
        <ul className="grid gap-3 md:grid-cols-2">
          {ch.mistakes.map(([m, fix], i) => <li key={i}><div className="font-semibold">{rich(m)}</div><div className="text-sm text-ink-2"><strong>Fix:</strong> {rich(fix)}</div></li>)}
        </ul>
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
      <section id="exercises"><Card title="💻 Exercises — write the program, then check it">{exercises}</Card></section>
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

/** The chapter cards of one level, with the student's progress when given. */
export function PyChapterList({ course, base, progress }: { course: PyLevel; base: string; progress?: Map<number, { solved: number; practice?: { best: number; total: number }; test?: { score: number; total: number }; testOpen?: boolean }> }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid="py-chapters">
      {course.chapters.map((ch) => {
        const p = progress?.get(ch.n);
        return (
          <li key={ch.n}>
            <Link href={`${base}/${ch.n}`} className="block h-full rounded-2xl border-2 border-line p-4 hover:border-brand">
              <div className="text-xs font-semibold text-muted">Chapter {ch.n}</div>
              <div className="font-bold">{ch.title}</div>
              <div className="mt-1 line-clamp-2 text-sm text-ink-2">{ch.goal}</div>
              {p && (
                <div className="mt-2 flex flex-wrap gap-1">
                  <Pill tone={p.solved === ch.exercises.length ? "good" : p.solved ? "brand" : "default"}>💻 {p.solved}/{ch.exercises.length}</Pill>
                  {p.practice && <Pill tone={p.practice.best === p.practice.total ? "good" : "brand"}>Practice {p.practice.best}/{p.practice.total}</Pill>}
                  {p.test ? <Pill tone={p.test.score >= p.test.total * 0.7 ? "good" : "warn"}>Test {p.test.score}/{p.test.total}</Pill> : p.testOpen ? <Pill tone="good">📝 Test open</Pill> : null}
                </div>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
