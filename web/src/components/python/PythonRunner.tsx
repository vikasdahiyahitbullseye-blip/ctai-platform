"use client";
// The Python Lab's run panel: a code editor, an Input box (one line for each input()), Run / Stop, and the output with
// friendly error messages. Programs run in the student's browser (Pyodide in a Web Worker, see src/lib/pythonRun.ts).
import { useEffect, useRef, useState } from "react";
import { CodeEditor } from "./CodeEditor";
import { friendlyError, type PyError } from "@/lib/pythonCheck";
import { inputLines, runPython, stopAll, warmUp } from "@/lib/pythonRun";
import { btn } from "../ui";

export function ErrorBox({ error }: { error: PyError }) {
  const f = friendlyError(error);
  return (
    <div className="rounded-xl border-2 border-bad bg-bad-soft p-3 text-sm" data-testid="py-error" role="alert">
      <p className="font-mono font-bold text-bad">{f.title}</p>
      <p className="mt-1 text-ink-2">💡 {f.hint}</p>
    </div>
  );
}

export function PythonRunner({ code, setCode, starter, initialInput = "", rows = 8, storageKey, actions, onRan }: {
  code: string; setCode: (c: string) => void; starter?: string; initialInput?: string; rows?: number;
  /** When set, the program and input are kept in this browser between visits. */
  storageKey?: string; actions?: React.ReactNode; onRan?: () => void;
}) {
  const [input, setInput] = useState(initialInput);
  const [out, setOut] = useState<string | null>(null);
  const [error, setError] = useState<PyError | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "running">("idle");
  const loaded = useRef(false);
  const usesInput = /\binput\s*\(/.test(code);

  useEffect(() => {
    if (!storageKey || loaded.current) return;
    loaded.current = true;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (saved && typeof saved.code === "string") { setCode(saved.code); if (typeof saved.input === "string") setInput(saved.input); }
    } catch { /* nothing kept */ }
  }, [storageKey, setCode]);
  useEffect(() => {
    if (!storageKey || !loaded.current) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ code, input })); } catch { /* storage off */ }
  }, [storageKey, code, input]);

  const run = async () => {
    if (state !== "idle") return;
    setOut(""); setError(null); setState("loading");
    let first = true;
    const r = await runPython(code, inputLines(input), {
      echo: true, ms: 10000,
      onOut: (t) => { if (first) { first = false; setState("running"); } setOut((o) => (o ?? "") + t); },
    });
    setOut(r.output);
    setError(r.error && r.error.type !== "Stopped" ? r.error : null);
    if (r.error?.type === "Stopped") setOut(r.output + "\n[Stopped]");
    setState("idle");
    onRan?.();
  };
  const stop = () => stopAll();

  return (
    <div className="space-y-3" data-testid="py-runner" onFocus={() => void warmUp()}>
      <CodeEditor value={code} onChange={setCode} onRun={run} rows={rows} errorLine={error?.line} />
      {(usesInput || input) && (
        <label className="block text-sm">
          <span className="font-bold">⌨️ Input</span> <span className="text-muted">— type one line for each input( ), before you press Run</span>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={Math.min(5, Math.max(2, input.split("\n").length))}
            className="mt-1 block w-full rounded-xl border-2 border-line bg-surface px-3 py-2 font-mono text-sm" data-testid="py-input" spellCheck={false} />
        </label>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {state === "idle"
          ? <button type="button" onClick={run} className={btn.primary} data-testid="py-run">▶ Run</button>
          : <button type="button" onClick={stop} className={`${btn.secondary} border-bad text-bad`} data-testid="py-stop">■ Stop</button>}
        {starter !== undefined && code !== starter && state === "idle" && (
          <button type="button" className={btn.ghost} onClick={() => { if (confirm("Start again from the first code? Your changes will be lost.")) { setCode(starter); setOut(null); setError(null); } }}>↺ Start again</button>
        )}
        {actions}
        <span className="text-xs text-muted">{state === "loading" ? "Starting Python… (the first run takes a few seconds)" : state === "running" ? "Running…" : "Ctrl + Enter runs the program"}</span>
      </div>
      {out !== null && (
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Output</div>
          <pre className="mt-1 max-h-80 min-h-[3rem] overflow-auto whitespace-pre-wrap rounded-xl border-2 border-line bg-surface-2 px-3 py-2 font-mono text-[14px]" data-testid="py-output">{out || (state === "idle" && !error ? "(The program printed nothing.)" : "")}</pre>
        </div>
      )}
      {error && <ErrorBox error={error} />}
    </div>
  );
}
