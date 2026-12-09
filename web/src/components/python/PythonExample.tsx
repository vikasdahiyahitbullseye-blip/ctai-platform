"use client";
// A runnable example on a chapter page: students run it, change it and run it again.
import { useState } from "react";
import { PythonRunner } from "./PythonRunner";

export function PythonExample({ code, input = [], caption }: { code: string; input?: string[]; caption: string }) {
  const [src, setSrc] = useState(code);
  return (
    <figure className="space-y-2" data-testid="py-example">
      <figcaption className="text-sm font-semibold text-ink-2">{caption}</figcaption>
      <PythonRunner code={src} setCode={setSrc} starter={code} initialInput={input.join("\n")} rows={Math.min(code.split("\n").length, 6)} />
    </figure>
  );
}
