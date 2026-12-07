// A Computer practical page: breadcrumb, title and goal, then the app with its task list. Shared by roles.
import Link from "next/link";
import type { CompUnit } from "../../prisma/content/computer";
import { moduleOf, partLabel } from "../../prisma/content/computer";
import type { Practical } from "@/lib/practicals";
import { PracticalHost } from "./practicals/PracticalHost";

export function ComputerPracticalPage({ unit, p, base, initialDone, save, note }: {
  unit: CompUnit; p: Practical; base: string; initialDone: string[];
  save?: (done: string[]) => Promise<{ xp: number; saved: boolean; complete?: boolean }>; note?: string;
}) {
  const mod = moduleOf(unit.module);
  const lesson = unit.lessons[p.lesson - 1];
  return (
    <div className="space-y-4" data-testid="computer-practical">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link href={base} className="text-brand underline">{mod.icon} {mod.title} · {partLabel(unit.part)}</Link>
        <span className="text-muted">›</span>
        {lesson && <><Link href={`${base}/${p.lesson}`} className="text-brand underline">Lesson {p.lesson}: {lesson.title}</Link><span className="text-muted">›</span></>}
        <span>Practical</span>
      </div>
      <header className="space-y-1">
        <h1 className="font-display text-2xl font-bold tracking-tight">🧪 {p.title}</h1>
        <p className="text-ink-2">{p.goal}</p>
        {note && <p className="text-sm text-muted">{note}</p>}
      </header>
      <PracticalHost unit={p.unit} id={p.id} initialDone={initialDone} save={save} />
    </div>
  );
}

/** Links to a lesson's or unit's practicals, with each one's progress when given. */
export function PracticalLinks({ items, base, progress }: { items: Practical[]; base: string; progress?: Record<string, number> }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2" data-testid="practical-links">
      {items.map((p) => {
        const n = progress?.[p.id];
        return (
          <li key={p.id}>
            <Link href={`${base}/practical/${p.id}`} className="flex h-full items-start gap-3 rounded-2xl border-2 border-line p-4 hover:border-brand">
              <span className="text-3xl">🧪</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-bold">{p.title}</span>
                <span className="block text-sm text-ink-2">{p.goal}</span>
                <span className="mt-1 block text-xs font-semibold text-muted">Lesson {p.lesson} · {p.tasks.length} tasks{n != null && ` · ${n === p.tasks.length ? "✅ done" : `${n} done`}`}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
