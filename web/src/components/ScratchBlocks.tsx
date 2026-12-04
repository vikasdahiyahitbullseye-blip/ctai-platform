"use client";
// Draws block scripts written as text (scratchblocks syntax) as Scratch 3 style pictures. Until the drawing library has
// loaded, or if it fails, the text itself is shown so the example is never lost.
import { useEffect, useRef, useState } from "react";

type Api = { parse: (code: string, o: object) => unknown; render: (doc: unknown, o: object) => SVGSVGElement };
let api: Promise<Api> | null = null;
const load = () => (api ??= import("scratchblocks/browser.es.js").then((m) => m.default as Api));

export function ScratchBlocks({ code, caption, compact = false }: { code: string; caption?: string; compact?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    let live = true;
    load().then((sb) => {
      if (!live || !box.current) return;
      const svg = sb.render(sb.parse(code, { languages: ["en"] }), { style: "scratch3", scale: compact ? 0.6 : 0.75 });
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", caption ?? "Block script");
      box.current.replaceChildren(svg);
      setDrawn(true);
    }).catch(() => null);
    return () => { live = false; };
  }, [code, caption, compact]);
  return (
    <figure className="space-y-2" data-testid="scratch-blocks">
      <div className={compact ? "overflow-x-auto" : "overflow-x-auto rounded-2xl border border-line bg-white p-4"}>
        <div ref={box} />
        {!drawn && <pre className="whitespace-pre-wrap font-mono text-xs text-ink-2">{code}</pre>}
      </div>
      {caption && <figcaption className="text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
