"use client";
// One Kaushal Bodh logbook step: the student fills it in, saves, and gets each field checked at once.
// Nothing waits for the teacher. Photos upload with the save; the in-platform tools report when they are done.
import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import type { Data, FieldResult, FileRef, PublicField } from "@/lib/kaushalCheck";
import { saveKaushalStep } from "@/app/actions/kaushal";
import { Confetti } from "../kid";
import { btn } from "../ui";
import { Tool, type ToolState } from "./tools";

type Props = { project: string; step: string; fields: PublicField[]; initial: Data; initialResults: FieldResult[] | null; next: { href: string; label: string } | null; readOnly?: boolean; scratchLab?: boolean };

export function StepForm({ project, step, fields, initial, initialResults, next, readOnly = false, scratchLab = true }: Props) {
  const [data, setData] = useState<Data>(initial);
  const [results, setResults] = useState<FieldResult[] | null>(initialResults);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [fire, setFire] = useState(0);
  const [pending, start] = useTransition();
  const files = useRef<Record<string, File[]>>({});
  const [, bump] = useState(0);
  const set = (id: string, v: unknown) => setData((d) => ({ ...d, [id]: v }));
  const result = (id: string) => results?.find((r) => r.id === id);

  const save = () => start(async () => {
    const fd = new FormData();
    fd.set("data", JSON.stringify(data));
    for (const [id, list] of Object.entries(files.current)) for (const f of list) fd.append(`photo:${id}`, f);
    try {
      const r = await saveKaushalStep(project, step, fd);
      if (r.error) { setMsg({ ok: false, text: r.error }); return; }
      files.current = {};
      setData(r.data); setResults(r.results);
      const left = r.results.filter((x) => !x.ok).length;
      setMsg(r.ok
        ? { ok: true, text: `${r.complete ? "🎉 Project complete! " : "✅ Step done! "}${r.xp ? `+${r.xp} XP` : "Saved."}` }
        : { ok: false, text: `Saved. ${left} ${left === 1 ? "thing needs" : "things need"} more work: see the notes in red.` });
      if (r.ok) setFire((n) => n + 1);
    } catch { setMsg({ ok: false, text: "Could not save. Check your connection and try again." }); }
  });

  return (
    <div className="space-y-5" data-testid="kaushal-step">
      <Confetti fire={fire || null} />
      {fields.map((f) => (
        <div key={f.id} className={`rounded-2xl border-2 bg-surface p-4 ${result(f.id) ? (result(f.id)!.ok ? "border-good/50" : "border-bad/50") : "border-line"}`} data-field={f.id}>
          <p className="mb-2 font-bold">{f.label}</p>
          <FieldInput f={f} v={data[f.id]} set={(v) => set(f.id, v)} readOnly={readOnly} scratchLab={scratchLab}
            pendingFiles={files.current[f.id] ?? []} addFiles={(l) => { files.current[f.id] = [...(files.current[f.id] ?? []), ...l].slice(0, 4); bump((n) => n + 1); }}
            dropFile={(i) => { files.current[f.id] = (files.current[f.id] ?? []).filter((_, j) => j !== i); bump((n) => n + 1); }} />
          {result(f.id) && <p className={`mt-2 text-sm font-bold ${result(f.id)!.ok ? "text-good" : "text-bad"}`} data-testid="field-result">{result(f.id)!.ok ? "✓ " : "✗ "}{result(f.id)!.msg}</p>}
        </div>
      ))}
      {!readOnly && (
        <div className="sticky bottom-20 z-10 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-line bg-surface/95 p-3 shadow-lg backdrop-blur lg:bottom-4">
          <button type="button" className={btn.primary} onClick={save} disabled={pending} data-testid="step-save">{pending ? "Checking…" : "💾 Save and check"}</button>
          {msg && <span className={`text-sm font-extrabold ${msg.ok ? "text-good" : "text-bad"}`} role="status" data-testid="step-msg">{msg.text}</span>}
          {next && results?.every((r) => r.ok) && <Link href={next.href} className={`${btn.secondary} ml-auto`} data-testid="step-next">{next.label} →</Link>}
        </div>
      )}
    </div>
  );
}

type InputProps = { scratchLab: boolean; f: PublicField; v: unknown; set: (v: unknown) => void; readOnly: boolean; pendingFiles: File[]; addFiles: (f: File[]) => void; dropFile: (i: number) => void };
const box = "w-full rounded-xl border-2 border-line bg-surface px-3 py-2 text-sm focus:border-brand focus:outline-none disabled:bg-surface-2";

function FieldInput({ f, v, set, readOnly, scratchLab, pendingFiles, addFiles, dropFile }: InputProps) {
  switch (f.kind) {
    case "text": {
      const s = typeof v === "string" ? v : "";
      const n = s.trim().split(/\s+/).filter(Boolean).length;
      return (
        <>
          <textarea className={box} rows={Math.max(2, Math.min(6, Math.ceil(s.length / 70) + 1))} value={s} maxLength={2000} disabled={readOnly} placeholder={f.hint ?? "Write in your own words…"} onChange={(e) => set(e.target.value)} aria-label={f.label} />
          {!readOnly && <p className="mt-1 text-xs text-muted">{n} / {f.min ?? 6}+ words</p>}
        </>
      );
    }
    case "choice":
      return (
        <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={f.label}>
          {f.options.map((o, i) => (
            <label key={i} className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm ${v === i ? "border-brand bg-brand/5 font-bold" : "border-line"}`}>
              <input type="radio" checked={v === i} disabled={readOnly} onChange={() => set(i)} /> {o}
            </label>
          ))}
        </div>
      );
    case "number":
      return (
        <label className="flex items-center gap-2">
          <input className={`${box} max-w-40`} inputMode="decimal" value={v == null ? "" : String(v)} disabled={readOnly} onChange={(e) => set(e.target.value)} aria-label={f.label} />
          {f.unit && <span className="text-sm font-bold text-muted">{f.unit}</span>}
        </label>
      );
    case "table": {
      const rows = Array.isArray(v) ? (v as string[][]) : [];
      const shown = Math.max(f.rows, rows.length);
      const cell = (r: number, c: number, val: string) => {
        const next = Array.from({ length: Math.max(shown, r + 1) }, (_, i) => f.cols.map((_, j) => rows[i]?.[j] ?? ""));
        next[r][c] = val; set(next);
      };
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr>{f.cols.map((c, j) => <th key={j} className="px-1 pb-1 text-left text-xs font-extrabold text-muted">{c}</th>)}</tr></thead>
            <tbody>
              {Array.from({ length: shown }, (_, r) => (
                <tr key={r}>{f.cols.map((c, j) => (
                  <td key={j} className="p-0.5"><input className={`${box} py-1.5`} value={rows[r]?.[j] ?? ""} disabled={readOnly} inputMode={f.num?.includes(j) ? "decimal" : undefined} onChange={(e) => cell(r, j, e.target.value)} aria-label={`${c}, row ${r + 1}`} /></td>
                ))}</tr>
              ))}
            </tbody>
          </table>
          {!readOnly && shown < 12 && <button type="button" className={`${btn.ghost} mt-1`} onClick={() => cell(shown, 0, "")}>+ Row</button>}
        </div>
      );
    }
    case "checklist": {
      const ticks = Array.isArray(v) ? (v as boolean[]) : [];
      return (
        <ul className="space-y-1.5">
          {f.items.map((it, i) => (
            <li key={i}><label className="flex cursor-pointer items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={ticks[i] === true} disabled={readOnly} onChange={(e) => set(f.items.map((_, j) => (j === i ? e.target.checked : ticks[j] === true)))} /> {it}</label></li>
          ))}
        </ul>
      );
    }
    case "photo": {
      const saved = Array.isArray(v) ? (v as FileRef[]) : [];
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {saved.map((p) => (
              <figure key={p.id} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/files/${p.id}`} alt={p.name} className="h-28 w-28 rounded-xl border-2 border-line object-cover" />
                {!readOnly && <button type="button" onClick={() => set(saved.filter((x) => x.id !== p.id))} className="absolute right-1 top-1 rounded-full bg-surface px-1.5 text-xs font-bold text-bad shadow" aria-label={`Remove ${p.name}`}>✕</button>}
              </figure>
            ))}
            {pendingFiles.map((p, i) => (
              <span key={i} className="flex h-28 w-28 flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand p-1 text-center text-xs font-bold">
                📷 {p.name.slice(0, 24)}<span className="text-muted">uploads on save</span>
                <button type="button" onClick={() => dropFile(i)} className="text-bad">remove</button>
              </span>
            ))}
          </div>
          {!readOnly && saved.length + pendingFiles.length < 4 && (
            <label className={`${btn.secondary} cursor-pointer`}>
              📷 Add a photo
              <input type="file" accept="image/*" capture="environment" multiple className="sr-only" onChange={(e) => { addFiles([...(e.target.files ?? [])]); e.target.value = ""; }} data-testid="photo-input" />
            </label>
          )}
          {readOnly && !saved.length && <p className="text-sm text-muted">No photo yet.</p>}
        </div>
      );
    }
    case "tool":
      return readOnly
        ? <p className="text-sm font-bold">{(v as ToolState | undefined)?.done ? "✅ Finished in the tool" : "Not finished yet"}</p>
        : <Tool tool={f.tool} value={v as ToolState | undefined} onChange={set} scratchLab={scratchLab} />;
  }
}
