// A worked solution in the CBSE Teacher Handbook style: text with pictures placed where the working needs them.
// With `visual`, a "See it in 3-D" button opens the step-by-step 3-D explanation above the text.
// "[fig:1]" in the text shows the first picture of solutionFigures, "[fig:2]" the second, and so on.
import { Markdown } from "./Markdown";
import { Figure } from "./Figure";
import { parseFigs, type Fig } from "@/lib/figures";
import type { Visual } from "@/lib/visual3d";
import { Visual3DButton } from "./visual3d/Visual3DButton";

export function SolutionView({ text, figuresJson, figures, className = "", visual }: { text: string; figuresJson?: string | null; figures?: (Fig | null)[] | null; className?: string; visual?: Visual | null }) {
  const figs = figures ?? parseFigs(figuresJson) ?? [];
  const parts = text.split(/\[fig:(\d+)\]/);
  return (
    <div className={`space-y-3 ${className}`}>
      {visual && <Visual3DButton visual={visual} />}
      {parts.map((p, i) => {
        if (i % 2 === 1) { const f = figs[Number(p) - 1]; return f ? <div key={i} className="overflow-x-auto"><Figure fig={f} /></div> : null; }
        return p.trim() ? <Markdown key={i} text={p.trim()} /> : null;
      })}
    </div>
  );
}
