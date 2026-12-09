// Python Lab, browser side: one shared worker (public/python/worker.js) runs programs one after another.
// A program that runs too long, or one the student stops, is ended by stopping the worker; a new one starts next time.
import type { PyError } from "./pythonCheck";

export type RunResult = { output: string; error: PyError | null; left: number };
type Pending = { resolve: (r: RunResult) => void; out: string; onOut?: (text: string) => void; timer?: ReturnType<typeof setTimeout>; ms: number };

let worker: Worker | null = null;
let ready: Promise<void> | null = null;
let seq = 0;
const pending = new Map<number, Pending>();

function start(): Promise<void> {
  if (ready) return ready;
  worker = new Worker("/python/worker.js");
  ready = new Promise<void>((resolve, reject) => {
    worker!.onmessage = (e: MessageEvent) => {
      const m = e.data;
      if (m.type === "ready") { resolve(); return; }
      if (m.type === "fail") { reject(new Error(m.msg)); stopAll({ type: "LoadError", msg: "Python could not start in this browser.", line: null }); return; }
      const p = pending.get(m.id);
      if (!p) return;
      if (m.type === "out") { p.out += m.text; p.onOut?.(m.text); return; }
      if (m.type === "done") { clearTimeout(p.timer); pending.delete(m.id); p.resolve({ output: p.out, error: m.error ?? null, left: m.left ?? 0 }); armNext(); }
    };
    worker!.onerror = () => { reject(new Error("worker error")); stopAll({ type: "LoadError", msg: "Python could not start in this browser.", line: null }); };
  });
  return ready;
}

/** Starts the time limit of the program now running (the oldest waiting one): runs go one at a time, in order. */
function armNext() {
  const first = pending.entries().next();
  if (first.done) return;
  const [id, p] = first.value;
  if (!p.timer) p.timer = setTimeout(() => finishWith(id, { type: "Timeout", msg: "", line: null }), p.ms);
}

function finishWith(id: number, error: PyError) {
  const p = pending.get(id);
  if (!p) return;
  pending.delete(id);
  p.resolve({ output: p.out, error, left: 0 });
  stopAll({ type: "Stopped", msg: "Stopped.", line: null }); // the worker is stuck in this program: replace it
}

/** Ends every program (stopped by the student, or too slow) and the worker running them. */
export function stopAll(error: PyError = { type: "Stopped", msg: "Stopped.", line: null }) {
  worker?.terminate();
  worker = null;
  ready = null;
  for (const [id, p] of pending) { clearTimeout(p.timer); pending.delete(id); p.resolve({ output: p.out, error, left: 0 }); }
}

/** Loads Python early (for example when the page opens), so the first Run is quick. */
export const warmUp = () => start().catch(() => undefined);

/** Runs a program. `echo` shows input() prompts and the typed lines, like a console; checking runs without them. */
export async function runPython(code: string, inputs: string[], opts: { echo?: boolean; onOut?: (text: string) => void; ms?: number } = {}): Promise<RunResult> {
  try { await start(); } catch { return { output: "", error: { type: "LoadError", msg: "Python could not start in this browser.", line: null }, left: 0 }; }
  const id = ++seq;
  return new Promise<RunResult>((resolve) => {
    pending.set(id, { resolve, out: "", onOut: opts.onOut, ms: opts.ms ?? 6000 });
    armNext();
    worker!.postMessage({ id, code, inputs, echo: !!opts.echo });
  });
}

/** Input box text → lines for input(). A last empty line (from pressing Enter at the end) is dropped. */
export const inputLines = (text: string) => { const l = text.replace(/\r\n?/g, "\n").split("\n"); if (l.at(-1) === "") l.pop(); return l; };
