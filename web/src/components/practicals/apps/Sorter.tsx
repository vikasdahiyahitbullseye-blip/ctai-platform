"use client";
// Sort items into boxes: tap an item, then tap a box (or drag it). "Check" marks right and wrong placements.
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { SorterConfig, SorterState } from "@/lib/practicals/apps/sorter";

export default function Sorter({ config, onChange }: AppProps<SorterConfig, SorterState>) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [pick, setPick] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    onChange({ items: config.items.map((i) => ({ id: i.id, bin: i.bin, placed: placed[i.id] ?? null })), checked });
  }, [placed, checked, config, onChange]);
  const put = (item: string, bin: string | null) => {
    setChecked(false);
    setPlaced((p) => { const n = { ...p }; if (bin) n[item] = bin; else delete n[item]; return n; });
    setPick(null);
  };
  const chip = (id: string) => {
    const it = config.items.find((i) => i.id === id)!;
    const where = placed[id];
    const tone = checked && where ? (where === it.bin ? "border-good bg-good-soft" : "border-bad bg-bad-soft") : pick === id ? "border-brand bg-brand-soft" : "border-line bg-surface";
    return (
      <button key={id} type="button" draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", id)}
        onClick={() => setPick(pick === id ? null : id)} data-item={id}
        className={`flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-sm font-semibold ${tone}`}>
        {it.icon && <span>{it.icon}</span>}{it.label}
        {checked && where && <span>{where === it.bin ? "✓" : "✗"}</span>}
      </button>
    );
  };
  const loose = config.items.filter((i) => !placed[i.id]).map((i) => i.id);
  const right = config.items.filter((i) => placed[i.id] === i.bin).length;
  return (
    <div className="space-y-4 p-2" data-app="sorter">
      <p className="font-semibold">{config.prompt}</p>
      <div className="min-h-14 rounded-2xl border-2 border-dashed border-line p-3" onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => put(e.dataTransfer.getData("text/plain"), null)} onClick={() => pick && placed[pick] && put(pick, null)}>
        <p className="mb-2 text-xs font-semibold uppercase text-muted">To sort ({loose.length})</p>
        <div className="flex flex-wrap gap-2">{loose.length ? loose.map(chip) : <span className="text-sm text-muted">All items are in boxes.</span>}</div>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(170px, 1fr))` }}>
        {config.bins.map((b) => (
          <div key={b.id} data-bin={b.id} onDragOver={(e) => e.preventDefault()} onDrop={(e) => put(e.dataTransfer.getData("text/plain"), b.id)}
            onClick={(e) => { if (pick && e.target === e.currentTarget) put(pick, b.id); }}
            className={`min-h-32 rounded-2xl border-2 p-3 ${pick ? "cursor-pointer border-brand bg-brand-soft/40" : "border-line bg-surface-2"}`}>
            <button type="button" onClick={() => pick && put(pick, b.id)} className="mb-2 block w-full text-left font-display font-bold">{b.icon} {b.label}</button>
            <div className="flex flex-wrap gap-2">{config.items.filter((i) => placed[i.id] === b.id).map((i) => chip(i.id))}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setChecked(true)} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white" data-testid="sorter-check">Check my sorting</button>
        {checked && <span className="text-sm font-semibold">{right} of {config.items.length} in the right box.{right < config.items.length && " Move the ✗ items."}</span>}
        <span className="text-xs text-muted">Tap an item, then tap a box. Tap a placed item and then the top area to take it out.</span>
      </div>
    </div>
  );
}
