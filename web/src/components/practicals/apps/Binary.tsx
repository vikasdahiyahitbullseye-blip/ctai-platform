"use client";
// Binary place-value cards: tap a card to turn it face up (1) or face down (0). Read-outs show the number in
// decimal (and octal/hex when asked). Optional questions are answered in boxes and checked on the spot.
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { BinaryConfig, BinaryState } from "@/lib/practicals/apps/binary";

export default function Binary({ config, onChange }: AppProps<BinaryConfig, BinaryState>) {
  const n = config.bits;
  const [bits, setBits] = useState<number[]>(() => Array(n).fill(0));
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const value = bits.reduce((v, b) => v * 2 + b, 0);
  useEffect(() => { onChange({ bits, value, answers }); }, [bits, value, answers, onChange]);
  const check = (id: string, answer: string) => {
    const ok = (typed[id] ?? "").replace(/\s+/g, "").toUpperCase() === answer.toUpperCase();
    setAnswers((a) => ({ ...a, [id]: ok }));
  };
  return (
    <div className="space-y-4 p-2" data-app="binary">
      <div className="flex flex-wrap justify-center gap-2">
        {bits.map((b, i) => {
          const place = 2 ** (n - 1 - i);
          return (
            <button key={i} type="button" onClick={() => setBits((x) => x.map((v, j) => (j === i ? 1 - v : v)))} data-bit={place}
              className={`flex w-16 flex-col items-center gap-1 rounded-xl border-2 p-2 sm:w-20 ${b ? "border-brand bg-surface" : "border-ink bg-ink text-white"}`}>
              <span className="text-xs font-semibold opacity-80">{place}</span>
              <span className="flex h-12 flex-wrap content-center items-center justify-center gap-0.5">
                {b ? (place <= 16 ? Array.from({ length: place }, (_, d) => <span key={d} className="h-2 w-2 rounded-full bg-brand" />) : <span className="text-sm font-bold text-brand">{place} dots</span>) : <span className="text-[10px]">face down</span>}
              </span>
              <span className="font-mono text-2xl font-bold">{b}</span>
            </button>
          );
        })}
      </div>
      <div className="mx-auto flex max-w-xl flex-wrap justify-center gap-3 text-center">
        <div className="rounded-xl bg-surface-2 px-4 py-2"><p className="text-xs text-muted">Binary</p><p className="font-mono text-xl font-bold" data-testid="binary-bits">{bits.join("")}₂</p></div>
        <div className="rounded-xl bg-brand-soft px-4 py-2"><p className="text-xs text-muted">Decimal</p><p className="font-mono text-xl font-bold" data-testid="binary-value">{value}</p></div>
        {config.show?.includes("octal") && <div className="rounded-xl bg-accent-soft px-4 py-2"><p className="text-xs text-muted">Octal</p><p className="font-mono text-xl font-bold">{value.toString(8)}₈</p></div>}
        {config.show?.includes("hex") && <div className="rounded-xl bg-good-soft px-4 py-2"><p className="text-xs text-muted">Hexadecimal</p><p className="font-mono text-xl font-bold">{value.toString(16).toUpperCase()}₁₆</p></div>}
      </div>
      <p className="text-center text-sm text-muted">Sum of face-up cards: {bits.map((b, i) => (b ? 2 ** (n - 1 - i) : 0)).filter(Boolean).join(" + ") || "0"} = {value}</p>
      {config.ask && config.ask.length > 0 && (
        <div className="mx-auto max-w-xl space-y-2 rounded-2xl border border-line p-3">
          <p className="text-sm font-semibold">Answer these (use the cards to help):</p>
          {config.ask.map((a) => (
            <div key={a.id} className="flex flex-wrap items-center gap-2 text-sm">
              <span className="min-w-48 flex-1">{a.q}</span>
              <input value={typed[a.id] ?? ""} onChange={(e) => setTyped((t) => ({ ...t, [a.id]: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && check(a.id, a.answer)}
                className="w-28 rounded-lg border border-line bg-surface px-2 py-1 font-mono" aria-label={a.q} data-ask={a.id} />
              <button type="button" onClick={() => check(a.id, a.answer)} className="rounded-lg bg-brand px-3 py-1 font-semibold text-white">Check</button>
              {a.id in answers && <span className={answers[a.id] ? "font-bold text-good" : "font-bold text-bad"}>{answers[a.id] ? "✓ Right" : "✗ Try again"}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
