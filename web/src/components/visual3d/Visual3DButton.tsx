"use client";
// "See it in 3-D" button for a question's solution. The three.js player is loaded only when it is opened.
import { useState } from "react";
import dynamic from "next/dynamic";
import type { Visual } from "@/lib/visual3d";

const StepPlayer = dynamic(() => import("./StepPlayer"), { ssr: false, loading: () => <div className="h-72 animate-pulse rounded-2xl bg-surface-2" /> });

export function Visual3DButton({ visual, startOpen = false }: { visual: Visual; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <div className="my-2">
      {open ? <StepPlayer visual={visual} /> : (
        <button type="button" onClick={() => setOpen(true)} data-testid="open-3d" className="inline-flex items-center gap-2 rounded-xl border-2 border-brand bg-brand-soft px-3 py-1.5 text-sm font-bold text-brand hover:bg-brand hover:text-white">
          🧊 See it in 3-D · {visual.steps.length} steps
        </button>
      )}
    </div>
  );
}
