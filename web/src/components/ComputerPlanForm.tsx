"use client";
// Super-admin: grant Computer modules to a school and choose which part (Level 1-A … 3-B) each class studies.
import { useActionState, useState } from "react";
import { saveComputerPlan, type PlanResult } from "@/app/actions/computer";
import { btn } from "./ui";

type Mod = { key: string; title: string; icon: string; blurb: string; parts: { part: string; label: string; title: string; ready: boolean }[] };

export function ComputerPlanForm({ schoolId, modules, classes, granted, plan }: {
  schoolId: string; modules: Mod[]; classes: number[]; granted: string[]; plan: Record<string, string>;
}) {
  const [state, action, pending] = useActionState<PlanResult, FormData>(saveComputerPlan.bind(null, schoolId), {});
  const [on, setOn] = useState<Set<string>>(() => new Set(granted));
  const toggle = (k: string) => setOn((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const active = modules.filter((m) => on.has(m.key));

  return (
    <form action={action} className="space-y-6" data-testid="computer-plan">
      <div>
        <h3 className="font-semibold">1. Modules this school can use</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <label key={m.key} className={`flex cursor-pointer gap-3 rounded-xl border-2 p-3 ${on.has(m.key) ? "border-brand bg-brand-soft" : "border-line"}`}>
              <input type="checkbox" name={`m_${m.key}`} checked={on.has(m.key)} onChange={() => toggle(m.key)} className="mt-1 accent-brand" />
              <span>
                <span className="font-semibold">{m.icon} {m.title}</span>
                <span className="mt-0.5 block text-xs text-muted">{m.blurb}</span>
                {!m.parts.some((p) => p.ready) && <span className="mt-1 block text-xs font-semibold text-warn">Lessons coming soon</span>}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold">2. Which part each class studies</h3>
        <p className="mt-1 text-sm text-muted">Choose “—” for a class that should not study a module. Parts marked “coming soon” show their outline until the lessons are added.</p>
        {active.length === 0 ? (
          <p className="mt-3 rounded-xl bg-surface-2 p-3 text-sm">Tick at least one module above.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead><tr className="text-left text-muted"><th className="p-2">Class</th>{active.map((m) => <th key={m.key} className="p-2">{m.icon} {m.title}</th>)}</tr></thead>
              <tbody>
                {classes.map((c) => (
                  <tr key={c} className="border-t border-line">
                    <td className="p-2 font-semibold">Class {c}</td>
                    {active.map((m) => (
                      <td key={m.key} className="p-2">
                        <select key={plan[`${c}_${m.key}`] ?? "none"} name={`p_${c}_${m.key}`} defaultValue={plan[`${c}_${m.key}`] ?? ""} aria-label={`Class ${c} ${m.title}`}
                          className="w-full rounded-lg border border-line bg-surface px-2 py-1.5">
                          <option value="">—</option>
                          {m.parts.map((p) => <option key={p.part} value={p.part}>{p.label} · {p.title}{p.ready ? "" : " (coming soon)"}</option>)}
                        </select>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button className={btn.primary} disabled={pending}>{pending ? "Saving…" : "Save"}</button>
        <button name="standard" value="1" className={btn.secondary} disabled={pending || active.length === 0}
          title="Class 3 → 1-A, Class 4 → 1-B, Class 5 → 2-A, Class 6 → 2-B, Class 7 → 3-A, Class 8 → 3-B for every ticked module">
          Use the standard plan and save
        </button>
        {state.error && <span className="text-sm font-semibold text-bad">{state.error}</span>}
        {state.ok && <span className="text-sm font-semibold text-good" data-testid="plan-saved">✓ {state.message}</span>}
      </div>
      <p className="text-xs text-muted">Standard plan: Class 3 → 1-A, Class 4 → 1-B, Class 5 → 2-A, Class 6 → 2-B, Class 7 → 3-A, Class 8 → 3-B.</p>
    </form>
  );
}
