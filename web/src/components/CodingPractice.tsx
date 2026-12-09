"use client";
// A Scratch Lab chapter's practice questions: answer them all, then check. The server marks the answers and returns
// the right answer and the explanation for each question; nothing about the answers is in the page before that.
import { useState, useTransition } from "react";
import type { PublicQ, CheckedQ } from "@/lib/codingPractice";
import { checkCodingPractice } from "@/app/actions/codingPractice";
import { ScratchBlocks } from "./ScratchBlocks";
import { PyCode } from "./python/CodeEditor";
import { rich } from "./rich";
import { btn } from "./ui";

type Result = { checked: CheckedQ[]; score: number; total: number; best: number; xp: number; saved: boolean };

/** `check` replaces the Scratch Lab grader (used by the Computer modules, with their own server action). */
export function CodingPractice({ cls, n, questions, best, check: checkWith, codeKind = "scratch" }: { cls?: number; n?: number; questions: PublicQ[]; codeKind?: "scratch" | "python"; best?: { best: number; total: number; tries: number } | null; check?: (answers: (string | null)[]) => Promise<Result> }) {
  const [answers, setAnswers] = useState<(string | null)[]>(() => questions.map(() => null));
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const set = (i: number, v: string) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)));
  const left = answers.filter((a) => a == null || a === "").length;
  const check = () => start(async () => {
    setError(null);
    try {
      setResult(await (checkWith ? checkWith(answers) : checkCodingPractice(cls!, n!, answers)));
      requestAnimationFrame(() => document.getElementById("practice-score")?.scrollIntoView({ behavior: "smooth", block: "center" }));
    } catch { setError("Could not check your answers. Please try again."); }
  });
  const again = () => { setAnswers(questions.map(() => null)); setResult(null); window.scrollTo({ top: document.getElementById("practice")?.offsetTop ?? 0, behavior: "smooth" }); };

  return (
    <div className="space-y-5" data-testid="coding-practice">
      {best && !result && <p className="text-sm text-muted">Your best so far: <strong className="text-ink">{best.best} / {best.total}</strong> ({best.tries} {best.tries === 1 ? "try" : "tries"}).</p>}
      <ol className="space-y-5">
        {questions.map((q) => {
          const r = result?.checked[q.i];
          const name = `q${q.i}`;
          const tone = r ? (r.correct ? "border-good bg-good-soft" : "border-bad bg-bad-soft") : "border-line";
          return (
            <li key={q.i} className={`space-y-3 rounded-2xl border-2 p-4 ${tone}`} data-testid="practice-q">
              <div className="font-semibold"><span className="text-muted">{q.i + 1}. </span>{codeKind === "python" ? rich(q.q) : q.q}</div>
              {q.code && (codeKind === "python" ? <PyCode code={q.code} /> : <ScratchBlocks code={q.code} />)}
              {q.type === "num" ? (
                <input inputMode="decimal" aria-label={`Answer to question ${q.i + 1}`} value={answers[q.i] ?? ""} disabled={!!result}
                  onChange={(e) => set(q.i, e.target.value)} maxLength={20} placeholder="Type a number"
                  className="w-40 rounded-xl border border-line bg-surface px-3 py-2" />
              ) : (
                <div className="flex flex-wrap gap-2" role="radiogroup">
                  {(q.type === "tf" ? [{ label: "True", value: "true" }, { label: "False", value: "false" }] : q.options!.map((o) => ({ label: o.label, value: String(o.value) }))).map((o) => (
                    <label key={o.value} className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm ${answers[q.i] === o.value ? "border-brand bg-brand-soft" : "border-line"} ${result ? "cursor-default" : "hover:border-brand"}`}>
                      <input type="radio" name={name} value={o.value} checked={answers[q.i] === o.value} disabled={!!result} onChange={() => set(q.i, o.value)} className="accent-brand" />
                      {o.label}
                    </label>
                  ))}
                </div>
              )}
              {r && (
                <div className="text-sm" data-testid="practice-feedback">
                  <p className={`font-bold ${r.correct ? "text-good" : "text-bad"}`}>{r.correct ? "✓ Correct" : r.answered ? `✗ Not quite — the answer is ${r.answerText}` : `Not answered — the answer is ${r.answerText}`}</p>
                  <p className="text-ink-2">{r.why}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {error && <p className="text-sm text-bad">{error}</p>}
      {result ? (
        <div id="practice-score" className="flex flex-wrap items-center gap-4 rounded-2xl bg-surface-2 p-4" data-testid="practice-score">
          <span className="text-2xl font-extrabold">{result.score} / {result.total}</span>
          <span className="text-sm text-ink-2">
            {result.score === result.total ? "Perfect! 🎉" : result.score >= result.total * 0.75 ? "Well done! 👏" : "Read the explanations and try again. 💪"}
            {result.saved && <> Best: {result.best} / {result.total}.</>}
            {result.xp > 0 && <> <strong className="text-brand">+{result.xp} XP</strong></>}
          </span>
          <button type="button" onClick={again} className={btn.secondary}>Try again</button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={check} disabled={pending} className={btn.primary} data-testid="practice-check">{pending ? "Checking…" : "Check my answers"}</button>
          {left > 0 && <span className="text-sm text-muted">{left} not answered yet</span>}
        </div>
      )}
    </div>
  );
}
