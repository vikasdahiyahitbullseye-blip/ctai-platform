"use client";
// Spot the clues: click the suspicious parts of an email, chat, web page or pop-up. Each find is explained.
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { SpotConfig, SpotPart, SpotState } from "@/lib/practicals/apps/spot";

const look: Record<NonNullable<SpotPart["style"]>, string> = {
  from: "text-sm", to: "text-sm text-muted", subject: "text-lg font-bold", body: "text-sm leading-relaxed", small: "text-xs text-muted",
  link: "text-sm text-[#1c7ed6] underline", button: "inline-block rounded-lg bg-[#2f9e44] px-4 py-2 text-sm font-bold text-white",
  attach: "inline-block rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-sm", title: "font-display text-xl font-bold",
  me: "ml-auto max-w-[75%] rounded-2xl bg-brand px-3 py-2 text-sm text-white", them: "max-w-[75%] rounded-2xl bg-surface-2 px-3 py-2 text-sm",
  url: "rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs",
};

export default function Spot({ config, onChange }: AppProps<SpotConfig, SpotState>) {
  const [found, setFound] = useState<string[]>([]);
  const [misses, setMisses] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [reported, setReported] = useState(false);
  const total = config.parts.filter((p) => p.clue).length;
  useEffect(() => { onChange({ found, total, misses, reported }); }, [found, total, misses, reported, onChange]);
  const click = (p: SpotPart) => {
    if (p.clue) {
      if (!found.includes(p.id)) setFound((f) => [...f, p.id]);
      setMsg({ ok: true, text: p.clue });
    } else { setMisses((m) => m + 1); setMsg({ ok: false, text: "That part looks normal. Keep looking." }); }
  };
  const part = (p: SpotPart) => (
    <button key={p.id} type="button" onClick={() => click(p)} data-part={p.id}
      className={`block max-w-full text-left ${look[p.style ?? "body"]} ${found.includes(p.id) ? "outline outline-[3px] outline-offset-2 outline-[var(--bad)]" : "hover:outline hover:outline-2 hover:outline-offset-2 hover:outline-[var(--line)]"}`}>
      {p.text}{found.includes(p.id) && " 🚩"}
    </button>
  );
  const body = config.parts;
  return (
    <div className="space-y-3 p-2" data-app="spot">
      <p className="font-semibold">{config.prompt}</p>
      <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border-2 border-ink/70 bg-surface">
        <div className={`flex items-center justify-between px-3 py-1.5 text-sm font-bold text-white ${config.frame === "popup" ? "bg-[#c92a2a]" : config.frame === "chat" ? "bg-[#7048e8]" : "bg-brand"}`}>
          <span>{config.title}</span><span>—  ☐  ✕</span>
        </div>
        <div className={`space-y-2.5 p-4 ${config.frame === "chat" ? "flex flex-col" : ""}`}>{body.map(part)}</div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-bold" data-testid="spot-count">Clues found: {found.length} / {total}</span>
        <button type="button" onClick={() => setReported(true)} disabled={reported} className="rounded-xl border-2 border-bad px-3 py-1.5 text-sm font-semibold text-bad disabled:opacity-50" data-testid="spot-report">
          {reported ? "Reported ✓" : config.frame === "chat" ? "🚫 Block and report" : "⚑ Report as unsafe"}</button>
      </div>
      {msg && <p className={`rounded-xl p-3 text-sm ${msg.ok ? "bg-bad-soft" : "bg-surface-2"}`}>{msg.ok ? "🚩 " : "🔍 "}{msg.text}</p>}
    </div>
  );
}
