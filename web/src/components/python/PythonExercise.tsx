"use client";
// A Python Lab exercise: write the program, run it, then "Check my program" runs it once per test in the browser and
// compares the output. The result (and the program) is saved for the teacher; the model answer shows once it is solved.
import { useState, useTransition } from "react";
import type { PublicExercise } from "@/lib/pythonCourse";
import { failedChecks, firstDifference, sameOutput, type PyError } from "@/lib/pythonCheck";
import { runPython } from "@/lib/pythonRun";
import { savePythonExercise } from "@/app/actions/python";
import { PythonRunner, ErrorBox } from "./PythonRunner";
import { PyCode } from "./CodeEditor";
import { rich } from "../rich";
import { btn, Pill } from "../ui";

type TestResult = { pass: boolean; input: string[]; expected: string; got: string; error: PyError | null; diff: ReturnType<typeof firstDifference> };

export function PythonExercise({ cls, n, k, ex, saved, solution: known }: {
  cls: number; n: number; k: number; ex: PublicExercise;
  saved?: { code: string; passed: number; total: number; solved: boolean } | null;
  /** Shown straight away (teachers, or a student who has solved it). */
  solution?: string | null;
}) {
  const [code, setCode] = useState(saved?.code ?? ex.starter);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [checks, setChecks] = useState<string[]>([]);
  const [checking, setChecking] = useState(false);
  const [solved, setSolved] = useState(!!saved?.solved);
  const [solution, setSolution] = useState<string | null>(known ?? null);
  const [note, setNote] = useState<string | null>(null);
  const [, start] = useTransition();

  const check = async () => {
    setChecking(true); setNote(null); setResults(null);
    const out: TestResult[] = [];
    for (const t of ex.tests) {
      const r = await runPython(code, t.input ?? [], { echo: false, ms: 5000 });
      const pass = !r.error && sameOutput(t.output, r.output);
      out.push({ pass, input: t.input ?? [], expected: t.output, got: r.output, error: r.error, diff: pass ? null : firstDifference(t.output, r.output) });
      if (r.error?.type === "LoadError") break;
    }
    const failed = failedChecks(code, ex.mustUse);
    setResults(out); setChecks(failed); setChecking(false);
    const passed = out.filter((r) => r.pass).length;
    start(async () => {
      try {
        const res = await savePythonExercise(cls, n, k, code, passed);
        if (res.solved) { setSolved(true); if (res.solution) setSolution(res.solution); }
        if (res.xp) setNote(`+${res.xp} XP for solving it!`);
      } catch { setNote("Checked, but your result could not be saved. Please try again."); }
    });
  };

  const passed = results?.filter((r) => r.pass).length ?? 0;
  const allGood = !!results && passed === ex.tests.length && checks.length === 0;
  return (
    <div className="space-y-4 rounded-2xl border-2 border-line p-4" data-testid="py-exercise">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-display text-lg font-bold">{k + 1}. {ex.title}</h3>
        {solved ? <Pill tone="good">✓ Solved</Pill> : saved ? <Pill tone="warn">{saved.passed}/{saved.total} tests passed</Pill> : null}
      </div>
      <div className="space-y-2 text-[15px] leading-relaxed">{taskBlocks(ex.task)}</div>
      <PythonRunner code={code} setCode={setCode} starter={ex.starter} initialInput={(ex.tests[0].input ?? []).join("\n")} rows={6}
        actions={<button type="button" onClick={check} disabled={checking} className={btn.secondary} data-testid="py-check">{checking ? "Checking…" : "✅ Check my program"}</button>} />
      {results && (
        <div className={`space-y-3 rounded-xl border-2 p-3 ${allGood ? "border-good bg-good-soft" : "border-warn bg-warn-soft"}`} data-testid="py-check-result">
          <p className="font-bold">{allGood ? "🎉 All tests passed — well done!" : `${passed} of ${ex.tests.length} tests passed.`}</p>
          {checks.map((c, i) => <p key={i} className="text-sm">⚠️ {c}</p>)}
          <ol className="space-y-2 text-sm">
            {results.map((r, i) => (
              <li key={i} className={r.pass ? "text-good" : ""}>
                <strong>{r.pass ? "✓" : "✗"} Test {i + 1}</strong>{r.input.length > 0 && <> — input: <code className="font-mono">{r.input.join(", ")}</code></>}
                {!r.pass && (r.error ? <div className="mt-1"><ErrorBox error={r.error} /></div> : r.diff && (
                  <div className="mt-1 grid gap-2 sm:grid-cols-2">
                    <div><div className="text-xs font-bold text-muted">Expected (line {r.diff.line})</div><pre className="whitespace-pre-wrap rounded-lg bg-surface px-2 py-1 font-mono">{r.diff.expected}</pre></div>
                    <div><div className="text-xs font-bold text-muted">Your program showed</div><pre className="whitespace-pre-wrap rounded-lg bg-surface px-2 py-1 font-mono">{r.diff.got}</pre></div>
                  </div>
                ))}
              </li>
            ))}
          </ol>
          {!allGood && <details className="text-sm"><summary className="cursor-pointer font-semibold text-brand">💡 Hint</summary><p className="mt-1">{rich(ex.hint)}</p></details>}
        </div>
      )}
      {note && <p className="text-sm font-semibold text-brand">{note}</p>}
      {solution && (
        <details className="text-sm" data-testid="py-solution">
          <summary className="cursor-pointer font-semibold text-brand">{solved ? "See a model answer (yours may be different and still right)" : "Model answer (teachers)"}</summary>
          <div className="mt-2"><PyCode code={solution} /></div>
        </details>
      )}
    </div>
  );
}

/** The task text: paragraphs (split by blank lines), "- " lists and ``` blocks. */
export function taskBlocks(task: string) {
  const blocks: { kind: "p" | "ul" | "pre"; lines: string[] }[] = [];
  const lines = task.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith("```")) {
      const body: string[] = [];
      while (++i < lines.length && !lines[i].startsWith("```")) body.push(lines[i]);
      blocks.push({ kind: "pre", lines: body });
    } else if (l.trim() === "") blocks.push({ kind: "p", lines: [] });
    else {
      const kind = l.startsWith("- ") ? "ul" : "p";
      const last = blocks.at(-1);
      if (last && last.kind === kind && last.lines.length) last.lines.push(kind === "ul" ? l.slice(2) : l);
      else blocks.push({ kind, lines: [kind === "ul" ? l.slice(2) : l] });
    }
  }
  return blocks.filter((b) => b.kind === "pre" || b.lines.length).map((b, i) =>
    b.kind === "pre" ? <pre key={i} className="overflow-x-auto rounded-xl bg-surface-2 px-3 py-2 font-mono text-sm">{b.lines.join("\n")}</pre>
      : b.kind === "ul" ? <ul key={i} className="list-disc space-y-1 pl-5">{b.lines.map((x, j) => <li key={j}>{rich(x)}</li>)}</ul>
        : <p key={i}>{rich(b.lines.join(" "))}</p>);
}
