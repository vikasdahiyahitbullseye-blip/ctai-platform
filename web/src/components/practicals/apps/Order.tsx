"use client";
// Put steps in the right order with ▲ ▼ buttons (or drag). "Check" shows which steps are in the right place.
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { OrderConfig, OrderState } from "@/lib/practicals/apps/order";

export default function Order({ config, onChange }: AppProps<OrderConfig, OrderState>) {
  const [order, setOrder] = useState<string[]>(() => config.start.map((i) => config.items[i]));
  const [checked, setChecked] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  useEffect(() => { onChange({ order, target: config.items, checked }); }, [order, checked, config, onChange]);
  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length || from === to) return;
    setChecked(false);
    setOrder((o) => { const n = [...o]; const [x] = n.splice(from, 1); n.splice(to, 0, x); return n; });
  };
  const right = order.filter((x, i) => x === config.items[i]).length;
  return (
    <div className="space-y-4 p-2" data-app="order">
      <p className="font-semibold">{config.prompt}</p>
      <ol className="space-y-2">
        {order.map((x, i) => {
          const ok = x === config.items[i];
          return (
            <li key={x} draggable onDragStart={() => setDrag(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (drag != null) move(drag, i); setDrag(null); }}
              className={`flex items-center gap-3 rounded-xl border-2 p-2.5 ${checked ? (ok ? "border-good bg-good-soft" : "border-bad bg-bad-soft") : "border-line bg-surface"}`} data-step={x}>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
              <span className="flex-1 text-sm font-semibold">{x}</span>
              {checked && <span>{ok ? "✓" : "✗"}</span>}
              <button type="button" aria-label={`Move "${x}" up`} onClick={() => move(i, i - 1)} disabled={i === 0} className="rounded-lg border border-line px-2 py-1 text-sm disabled:opacity-30">▲</button>
              <button type="button" aria-label={`Move "${x}" down`} onClick={() => move(i, i + 1)} disabled={i === order.length - 1} className="rounded-lg border border-line px-2 py-1 text-sm disabled:opacity-30">▼</button>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setChecked(true)} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white" data-testid="order-check">Check my order</button>
        {checked && <span className="text-sm font-semibold">{right} of {order.length} steps are in the right place.</span>}
      </div>
    </div>
  );
}
