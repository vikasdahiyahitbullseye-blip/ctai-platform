"use client";
// Step-by-step 3-D explanation: the scene, the words for the step, Back / Next, and full-screen "Present" for classrooms.
// Students can drag to turn the model (pinch or scroll to zoom); "Reset view" goes back to the step's view.
import { useEffect, useRef, useState } from "react";
import type { Visual } from "@/lib/visual3d";
import { Markdown } from "@/components/Markdown";
import { Scene3D } from "./scene3d";

export default function StepPlayer({ visual }: { visual: Visual }) {
  const box = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene3D | null>(null);
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const n = visual.steps.length;

  useEffect(() => {
    if (!box.current) return;
    try {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      scene.current = new Scene3D(box.current, reduced);
      scene.current.show(visual.steps[0], true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "3-D is not available on this device");
    }
    return () => { scene.current?.dispose(); scene.current = null; };
  }, [visual]);

  const go = (k: number) => {
    const next = Math.max(0, Math.min(n - 1, k));
    setI(next);
    scene.current?.show(visual.steps[next]);
  };
  const replay = () => { scene.current?.show(visual.steps[Math.max(0, i - 1)], true); setTimeout(() => scene.current?.show(visual.steps[i]), 60); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!wrap.current?.contains(document.activeElement) && !full) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
      if (e.key === "Escape" && full) setFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const togglePresent = () => {
    const el = wrap.current;
    if (!full) { el?.requestFullscreen?.().catch(() => {}); setFull(true); }
    else { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); setFull(false); }
  };
  useEffect(() => {
    const onFs = () => { if (!document.fullscreenElement) setFull(false); };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  if (error) return <p className="rounded-xl bg-warn-soft p-3 text-sm text-warn">3-D view is not available here ({error}). The written solution below still explains every step.</p>;

  return (
    <div ref={wrap} tabIndex={-1} data-testid="visual3d" className={`rounded-2xl border border-line bg-gradient-to-b from-[#f5f7ff] to-[#eef2ff] outline-none dark:from-[#151a33] dark:to-[#10142a] ${full ? "fixed inset-0 z-50 flex flex-col rounded-none p-6" : "p-3"}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="text-xs font-bold uppercase tracking-wide text-brand">3-D explanation · {visual.title}</div>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => scene.current?.resetView(visual.steps[i])} className="rounded-lg border border-line bg-surface px-2 py-1 text-xs font-semibold" title="Back to the step's view">↺ Reset view</button>
          <button type="button" onClick={togglePresent} className="rounded-lg border border-line bg-surface px-2 py-1 text-xs font-semibold">{full ? "✕ Close" : "⛶ Present"}</button>
        </div>
      </div>
      <div ref={box} className={`relative w-full cursor-grab overflow-hidden rounded-xl bg-white/60 active:cursor-grabbing dark:bg-white/5 ${full ? "flex-1" : "h-72 sm:h-80"}`} aria-label={`3-D model, step ${i + 1} of ${n}. Drag to turn it.`} role="img" />
      <div className={`mt-3 ${full ? "text-xl" : "text-sm"}`} aria-live="polite">
        <div className="mb-1 font-extrabold text-ink">Step {i + 1} of {n}</div>
        <div className="text-ink-2"><Markdown text={visual.steps[i].text} /></div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className="rounded-xl border border-line bg-surface px-3 py-1.5 text-sm font-semibold disabled:opacity-40">← Back</button>
        <button type="button" onClick={() => go(i + 1)} disabled={i === n - 1} className="rounded-xl bg-brand px-4 py-1.5 text-sm font-bold text-white disabled:opacity-40" data-testid="visual3d-next">Next step →</button>
        <button type="button" onClick={replay} className="rounded-xl px-2 py-1.5 text-sm font-semibold text-brand">▶ Replay</button>
        <div className="ml-auto flex gap-1" aria-hidden>{visual.steps.map((_, k) => <button key={k} type="button" tabIndex={-1} onClick={() => go(k)} className={`h-2.5 w-2.5 rounded-full ${k === i ? "bg-brand" : "bg-line"}`} />)}</div>
      </div>
      <p className="mt-2 text-xs text-muted">Drag the picture to turn it · scroll or pinch to zoom · ← → keys change steps</p>
    </div>
  );
}
