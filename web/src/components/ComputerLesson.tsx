// One Computer module lesson: idea, diagrams, "do it on the computer" steps, key words, mistakes, activity.
// Shared by the student and teacher pages; `practice` holds the role-specific practice block.
import Link from "next/link";
import type { CompLesson, CompUnit } from "../../prisma/content/computer";
import { moduleOf, partLabel, unitKey } from "../../prisma/content/computer";
import { practicalsForLesson } from "@/lib/practicals";
import { PracticalLinks } from "./ComputerPracticalPage";
import { PracticalShots } from "./PracticalShots";
import { rich } from "./CodingChapter";
import { ComputerPic } from "./ComputerPics";
import { Card } from "./ui";

export function ComputerLesson({ unit, lesson, n, base, practice }: { unit: CompUnit; lesson: CompLesson; n: number; base: string; practice?: React.ReactNode }) {
  const mod = moduleOf(unit.module);
  const prev = n > 1 ? n - 1 : null;
  const next = n < unit.lessons.length ? n + 1 : null;
  return (
    <div className="space-y-6" data-testid="computer-lesson">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link href={base} className="text-brand underline">{mod.icon} {mod.title} · {partLabel(unit.part)}</Link>
        <span className="text-muted">›</span><span>Lesson {n}</span>
      </div>
      <header className="space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight">{lesson.title}</h1>
        <p className="text-ink-2"><strong>Goal:</strong> {lesson.goal}</p>
        {practice && <a href="#practice" className="text-sm text-brand underline">Practice questions ↓</a>}
      </header>

      <Card title="💡 Understand the idea">
        <div className="space-y-6">
          {lesson.ideas.map((s, i) => (
            <section key={i} className="space-y-2">
              <h3 className="font-display text-lg font-bold">{s.h}</h3>
              <div className="space-y-2 text-[15px] leading-relaxed">{s.body.map((p, j) => <p key={j}>{rich(p)}</p>)}</div>
              {s.pic && <ComputerPic name={s.pic} />}
              {s.table && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr>{s.table[0].map((h, j) => <th key={j} className="border-b-2 border-line bg-surface-2 p-2 text-left">{h}</th>)}</tr></thead>
                    <tbody>{s.table.slice(1).map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k} className="border-b border-line p-2">{rich(c)}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>
      </Card>

      {lesson.steps?.map((st, i) => (
        <Card key={i} title={`🖱️ Do it on the computer: ${st.h}`}>
          <ol className="space-y-3" data-testid="lesson-steps">
            {st.items.map((t, j) => (
              <li key={j} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{j + 1}</span>
                <p className="pt-0.5 text-[15px] leading-relaxed">{rich(t)}</p>
              </li>
            ))}
          </ol>
        </Card>
      ))}

      {practicalsForLesson(unitKey(unit), n).length > 0 && (
        <Card title="📸 See it on screen">
          <p className="mb-4 text-sm text-ink-2">Screenshots from this lesson&apos;s practical, taken in the practice app.</p>
          <PracticalShots items={practicalsForLesson(unitKey(unit), n)} base={base} />
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="🔤 Key words">
          <dl className="space-y-2 text-sm">{lesson.words.map(([w, m]) => <div key={w}><dt className="font-bold">{w}</dt><dd className="text-ink-2">{m}</dd></div>)}</dl>
        </Card>
        <div className="space-y-6">
          {lesson.mistakes && lesson.mistakes.length > 0 && (
            <Card title="⚠️ Don't mix up">
              <ul className="space-y-3 text-sm">{lesson.mistakes.map(([m, f], i) => <li key={i}><p className="font-semibold">{rich(m)}</p><p className="text-ink-2"><span className="font-bold text-good">Right idea:</span> {rich(f)}</p></li>)}</ul>
            </Card>
          )}
          <Card title={`🧑‍🏫 Activity: ${lesson.activity.h}`}>
            <ol className="list-decimal space-y-1 pl-5 text-sm">{lesson.activity.items.map((t, i) => <li key={i}>{rich(t)}</li>)}</ol>
          </Card>
        </div>
      </div>

      {practicalsForLesson(unitKey(unit), n).length > 0 && (
        <Card title="🧪 Practical: do it in the app">
          <p className="mb-3 text-sm text-ink-2">Try it in a practice version of the app. Each task is ticked automatically.</p>
          <PracticalLinks items={practicalsForLesson(unitKey(unit), n)} base={base} />
        </Card>
      )}

      {practice && <Card title="🎯 Practice questions"><div id="practice">{practice}</div></Card>}

      {lesson.quiz && lesson.quiz.length > 0 && (
        <Link href={`${base}/${n}/quiz`} className="flex items-center gap-4 rounded-2xl border-2 border-brand bg-brand-soft p-5 transition hover:shadow-md" data-testid="quiz-link">
          <span className="text-4xl">🏁</span>
          <span><span className="block font-display text-lg font-bold">Practice test: {lesson.quiz.length} questions, one at a time</span>
            <span className="text-sm text-ink-2">New questions on this lesson. See the answer and explanation after each one.</span></span>
        </Link>
      )}

      <nav className="flex flex-wrap justify-between gap-3 text-sm font-semibold">
        {prev ? <Link href={`${base}/${prev}`} className="text-brand">← Lesson {prev}: {unit.lessons[prev - 1].title}</Link> : <Link href={base} className="text-brand">← Unit overview</Link>}
        {next ? <Link href={`${base}/${next}`} className="text-brand">Lesson {next}: {unit.lessons[next - 1].title} →</Link> : <Link href={base} className="text-brand">Back to the unit: test →</Link>}
      </nav>
    </div>
  );
}
