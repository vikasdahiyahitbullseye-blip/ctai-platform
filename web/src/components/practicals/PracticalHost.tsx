"use client";
// Runs a practical: the simulated app on the left, the task list on the right. Every time the app's state
// changes, unfinished tasks are checked; a task stays ticked once done. Students' progress is saved.
import { useCallback, useRef, useState } from "react";
import { passes, practicalOf } from "@/lib/practicals";
import { rich } from "../CodingChapter";
import { APPS } from "./registry";

type SaveResult = { xp: number; saved: boolean; complete?: boolean };

export function PracticalHost({ unit, id, initialDone, save }: {
  unit: string; id: string; initialDone: string[]; save?: (done: string[]) => Promise<SaveResult>;
}) {
  const p = practicalOf(unit, id);
  const [done, setDone] = useState<string[]>(initialDone);
  const [run, setRun] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const doneRef = useRef(done);
  const onChange = useCallback((s: unknown) => {
    if (!p) return;
    const newly = p.tasks.filter((t) => !doneRef.current.includes(t.id) && passes(t, s)).map((t) => t.id);
    if (!newly.length) return;
    const next = [...doneRef.current, ...newly];
    doneRef.current = next;
    setDone(next);
    if (save) save(next).then((r) => setNote(r.xp > 0 ? `+${r.xp} XP` : null)).catch(() => setNote("Could not save. Check your connection."));
  }, [p, save]);
  if (!p) return null;
  const App = APPS[p.app];
  const all = p.tasks.every((t) => done.includes(t.id));
  const count = p.tasks.filter((t) => done.includes(t.id)).length;
  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_290px]" data-testid="practical">
      <div className="min-w-0">
        <div className="overflow-x-auto rounded-2xl border-2 border-line bg-surface p-2 shadow-sm">
          <App key={run} config={p.config} onChange={onChange} />
        </div>
      </div>
      <aside className="space-y-3 xl:sticky xl:top-4 xl:self-start">
        <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="font-semibold">✅ Tasks</h2>
            <span className="text-sm font-bold tabular-nums" data-testid="practical-count">{count} / {p.tasks.length}</span>
          </div>
          <div className="mb-3 h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-good transition-all" style={{ width: `${(count / p.tasks.length) * 100}%` }} /></div>
          <ol className="space-y-2">
            {p.tasks.map((t, i) => {
              const ok = done.includes(t.id);
              return (
                <li key={t.id} className={`rounded-xl border p-2.5 text-sm ${ok ? "border-good bg-good-soft" : "border-line"}`} data-testid={`task-${t.id}`} data-done={ok ? "1" : "0"}>
                  <div className="flex gap-2">
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${ok ? "bg-good text-white" : "bg-surface-2 text-ink-2"}`}>{ok ? "✓" : i + 1}</span>
                    <span className="leading-snug">{rich(t.text)}</span>
                  </div>
                  {!ok && t.hint && (hint === t.id
                    ? <p className="mt-1.5 rounded-lg bg-warn-soft p-2 text-xs text-ink-2">💡 {rich(t.hint)}</p>
                    : <button type="button" onClick={() => setHint(t.id)} className="mt-1 text-xs font-semibold text-brand">Show a hint</button>)}
                </li>
              );
            })}
          </ol>
          {note && <p className="mt-3 text-sm font-bold text-good">{note}</p>}
        </div>
        {all && (
          <div className="rounded-2xl border-2 border-good bg-good-soft p-4 text-center" data-testid="practical-complete">
            <p className="text-3xl">🎉</p>
            <p className="font-display font-bold">Practical complete!</p>
            <p className="text-sm text-ink-2">You did every task. Try it again from the start to practise.</p>
          </div>
        )}
        <button type="button" onClick={() => setRun((r) => r + 1)} className="w-full rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-2" data-testid="practical-reset">
          ↺ Start the app again
        </button>
        <p className="text-xs text-muted">Ticked tasks stay ticked when you start the app again.</p>
      </aside>
    </div>
  );
}
