"use client";
// A timed Scratch Lab chapter test. Answers are saved to the server as the student goes (so a closed tab loses nothing),
// and the test is handed in automatically when the time runs out.
import { useEffect, useRef, useState, useTransition } from "react";
import type { PublicQ } from "@/lib/codingPractice";
import { saveTestAnswers, submitCodingTest } from "@/app/actions/codingTest";
import { ScratchBlocks } from "./ScratchBlocks";
import { PyCode } from "./python/CodeEditor";
import { rich } from "./rich";
import { btn } from "./ui";

const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

/** `save` and `submit` replace the Scratch Lab test actions (the Computer modules pass their own). */
export function CodingTest({ id, questions, deadline, initial, save = saveTestAnswers, submit = submitCodingTest, codeKind = "scratch" }: {
  codeKind?: "scratch" | "python"; id: string; questions: PublicQ[]; deadline: number; initial: (string | null)[];
  save?: (id: string, answers: (string | null)[]) => Promise<{ ok: boolean }>; submit?: (id: string, answers: (string | null)[]) => Promise<void>;
}) {
  const [answers, setAnswers] = useState<(string | null)[]>(initial);
  const [left, setLeft] = useState(() => deadline - Date.now());
  const [saved, setSaved] = useState<"saved" | "saving" | "error">("saved");
  const [pending, start] = useTransition();
  const latest = useRef(answers);
  const handedIn = useRef(false);
  latest.current = answers;

  const handIn = () => {
    if (handedIn.current) return;
    handedIn.current = true;
    start(async () => { await submit(id, latest.current); });
  };

  // Countdown; hand in at zero.
  useEffect(() => {
    const t = setInterval(() => {
      const ms = deadline - Date.now();
      setLeft(ms);
      if (ms <= 0) { clearInterval(t); handIn(); }
    }, 500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadline]);

  // Save a moment after each change.
  useEffect(() => {
    if (answers === initial) return;
    setSaved("saving");
    const t = setTimeout(() => {
      save(id, answers).then((r) => setSaved(r.ok ? "saved" : "error")).catch(() => setSaved("error"));
    }, 1200);
    return () => clearTimeout(t);
  }, [answers, id, initial, save]);

  const set = (i: number, v: string) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)));
  const blank = answers.filter((a) => a == null || a === "").length;
  const low = left < 120_000;

  return (
    <div className="space-y-5" data-testid="coding-test">
      <div className={`sticky top-2 z-10 flex flex-wrap items-center gap-4 rounded-2xl border-2 p-3 shadow-sm ${low ? "border-bad bg-bad-soft" : "border-line bg-surface"}`}>
        <span className="text-2xl font-extrabold tabular-nums" data-testid="test-timer" aria-live="polite">⏱ {mmss(left)}</span>
        <span className="text-sm text-ink-2">{questions.length - blank} of {questions.length} answered</span>
        <span className="text-xs text-muted">{saved === "saving" ? "Saving…" : saved === "saved" ? "All answers saved" : "Could not save — check your connection"}</span>
      </div>
      <ol className="space-y-5">
        {questions.map((q) => (
          <li key={q.i} className="space-y-3 rounded-2xl border-2 border-line p-4" data-testid="test-q">
            <div className="font-semibold"><span className="text-muted">{q.i + 1}. </span>{codeKind === "python" ? rich(q.q) : q.q}</div>
            {q.code && (codeKind === "python" ? <PyCode code={q.code} /> : <ScratchBlocks code={q.code} />)}
            {q.type === "num" ? (
              <input inputMode="decimal" aria-label={`Answer to question ${q.i + 1}`} value={answers[q.i] ?? ""} onChange={(e) => set(q.i, e.target.value)}
                maxLength={20} placeholder="Type a number" className="w-40 rounded-xl border border-line bg-surface px-3 py-2" />
            ) : (
              <div className="flex flex-wrap gap-2" role="radiogroup">
                {(q.type === "tf" ? [{ label: "True", value: "true" }, { label: "False", value: "false" }] : q.options!.map((o) => ({ label: o.label, value: String(o.value) }))).map((o) => (
                  <label key={o.value} className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm hover:border-brand ${answers[q.i] === o.value ? "border-brand bg-brand-soft" : "border-line"}`}>
                    <input type="radio" name={`t${q.i}`} value={o.value} checked={answers[q.i] === o.value} onChange={() => set(q.i, o.value)} className="accent-brand" />
                    {o.label}
                  </label>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={btn.primary} disabled={pending} data-testid="test-submit"
          onClick={() => { if (blank === 0 || confirm(`${blank} question${blank === 1 ? " is" : "s are"} not answered. Hand in anyway?`)) handIn(); }}>
          {pending ? "Handing in…" : "Hand in my test"}
        </button>
        <span className="text-sm text-muted">You will see your marks and the answers after you hand in.</span>
      </div>
    </div>
  );
}
