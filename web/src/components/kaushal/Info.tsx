// Kaushal Bodh project and activity text, shared by the student, teacher and print pages.
import React from "react";
import type { Activity, Project } from "../../../prisma/content/kaushal";
import { PART_INFO, NCERT_BOOKS, totalPeriods } from "../../../prisma/content/kaushal";

/** Renders **bold** inside a line of text. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/g).map((t, i) => (t.startsWith("**") ? <strong key={i}>{t.slice(2, -2)}</strong> : <React.Fragment key={i}>{t}</React.Fragment>))}</>;
}

function List({ title, items, icon, tone = "" }: { title: string; items: string[]; icon: string; tone?: string }) {
  if (!items.length) return null;
  return (
    <section className={`rounded-2xl border-2 border-line bg-surface p-4 ${tone}`}>
      <h3 className="mb-2 font-display text-lg font-extrabold"><span aria-hidden>{icon}</span> {title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm text-ink-2">{items.map((x, i) => <li key={i}><Rich text={x} /></li>)}</ul>
    </section>
  );
}

export function ProjectHead({ p }: { p: Project }) {
  const part = PART_INFO[p.part];
  return (
    <div className="rounded-3xl border-2 border-line bg-surface p-5 shadow-sm">
      <p className="text-sm font-bold text-muted">{part.icon} {part.title} · Class {p.grade} · Project {p.no}</p>
      <h1 className="font-display text-2xl font-extrabold sm:text-3xl"><span aria-hidden>{p.icon}</span> {p.title}</h1>
      <p className="mt-1 text-ink-2">{p.summary}</p>
      <p className="mt-2 text-xs font-bold text-muted">About {totalPeriods(p)} periods · Links with {p.links}</p>
    </div>
  );
}

/** Intro, goals, materials, safety, before-you-start, words and "what else". */
export function ProjectInfo({ p, showMore = true }: { p: Project; showMore?: boolean }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2 text-ink-2">{p.intro.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div>
      <div className="grid gap-4 md:grid-cols-2">
        <List title="What will I be able to do?" icon="🎯" items={p.goals} />
        <List title="What will I need?" icon="🧰" items={p.materials} />
        <List title="Keeping safe" icon="⛑️" items={p.safety} tone="border-warn/40" />
        <List title="What I need to know first" icon="📖" items={p.before} />
      </div>
      {p.words.length > 0 && (
        <section className="rounded-2xl border-2 border-line bg-surface p-4">
          <h3 className="mb-2 font-display text-lg font-extrabold"><span aria-hidden>🔤</span> Words to know</h3>
          <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">{p.words.map(([w, m]) => <div key={w}><dt className="inline font-bold">{w}: </dt><dd className="inline text-ink-2">{m}</dd></div>)}</dl>
        </section>
      )}
      {showMore && <List title="What else can I do?" icon="🚀" items={p.more} />}
      <p className="text-xs text-muted">
        This project follows the activity plan of NCERT&apos;s <em>Kaushal Bodh</em> book for Class {p.grade}; the explanations here are our own.
        Read the original book free on <a className="font-bold text-brand underline" href={NCERT_BOOKS} target="_blank" rel="noreferrer">NCERT&apos;s textbook site</a>.
      </p>
    </div>
  );
}

export function ActivityInfo({ a }: { a: Activity }) {
  return (
    <div className="space-y-3">
      <div className="space-y-2 text-ink-2">{a.about.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div>
      <ol className="list-decimal space-y-1.5 pl-5">{a.steps.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
      {a.tip && <p className="rounded-2xl bg-warn-soft px-4 py-2 text-sm font-bold text-warn">💡 <Rich text={a.tip} /></p>}
    </div>
  );
}
