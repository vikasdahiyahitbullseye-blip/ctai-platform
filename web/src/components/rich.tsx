// Light markdown for short course text: `code`, **bold** and *italic*.
import React from "react";

/** **bold** and *italic* only. */
export function rich(text: string) {
  // `code` spans are shown as-is (formulas, HTML tags); outside them **bold** and *italic* apply.
  return text.split(/(`[^`]+`)/g).map((seg, j) =>
    seg.length > 2 && seg.startsWith("`") && seg.endsWith("`")
      ? <code key={j} className="rounded bg-surface-2 px-1 font-mono text-[0.92em]">{seg.slice(1, -1)}</code>
      : <React.Fragment key={j}>{emphasis(seg)}</React.Fragment>);
}

function emphasis(text: string) {
  // Prose may quote block syntax like [words v]; hide the menu marker.
  return text.replace(/ v([\])])/g, "$1").split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
    p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith("*") && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : <React.Fragment key={i}>{p}</React.Fragment>);
}
