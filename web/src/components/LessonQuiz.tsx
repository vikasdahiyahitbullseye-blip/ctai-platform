"use client";
// A lesson's practice test, one question at a time: answer, check (the server marks it and returns the right answer
// and the explanation), then go on. At the end the whole quiz is marked again on the server and the score is saved.
import { useState, useTransition } from "react";
import type { PublicQ } from "@/lib/codingPractice";
import { rich } from "./CodingChapter";
import { btn } from "./ui";

type Feedback = { correct: boolean; answerText: string; why: string };
type Done = { score: number; total: number; best: number; xp: number; saved: boolean };

export function LessonQuiz({ questions, check, finish, best }: {
  questions: PublicQ[];
  check: (i: number, answer: string | null) => Promise<Feedback>;
  finish: (answers: (string | null)[]) => Promise<Done>;
  best?: { best: number; total: number; tries: number } | null;
}) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => questions.map(() => null));
  const [feedback, setFeedback] = useState<(Feedback | null)[]>(() => questions.map(() => null));
  const [done, setDone] = useState<Done | null>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const q = questions[i];
  const fb = feedback[i];
  const given = answers[i];
  const right = feedback.filter((f) => f?.correct).length;
  const setAnswer = (v: string) => !fb && setAnswers((a) => a.map((x, j) => (j === i ? v : x)));

  const checkIt = () => start(async () => {
    setError(null);
    try { const f = await check(q.i, given); setFeedback((all) => all.map((x, j) => (j === i ? f : x))); }
    catch { setError("Could not check your answer. Please try again."); }
  });
  const next = () => {
    if (i + 1 < questions.length) { setI(i + 1); return; }
    start(async () => {
      setError(null);
      try { setDone(await finish(answers)); } catch { setError("Could not save your score. Please try again."); }
    });
  };
  const restart = () => { setI(0); setAnswers(questions.map(() => null)); setFeedback(questions.map(() => null)); setDone(null); setStarted(true); };

  if (!started) {
    return (
      <div className="space-y-4 text-center" data-testid="quiz-intro">
        <p className="text-5xl">🎯</p>
        <p className="text-lg font-semibold">{questions.length} questions, one at a time</p>
        <p className="text-sm text-ink-2">Answer each question and press <strong>Check</strong>. You will see at once if you are right, with the explanation. There is no time limit, and you can take the test again.</p>
        {best && <p className="text-sm text-muted">Your best so far: <strong>{best.best} / {best.total}</strong> ({best.tries} {best.tries === 1 ? "try" : "tries"})</p>}
        <button className={btn.primary} onClick={() => setStarted(true)} data-testid="quiz-start">Start the practice test</button>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((done.score / done.total) * 100);
    return (
      <div className="space-y-5" data-testid="quiz-done">
        <div className="rounded-2xl bg-brand-soft p-6 text-center">
          <p className="text-5xl">{pct === 100 ? "🏆" : pct >= 70 ? "🌟" : pct >= 40 ? "👍" : "💪"}</p>
          <p className="mt-2 font-display text-3xl font-bold" data-testid="quiz-score">{done.score} / {done.total}</p>
          <p className="text-ink-2">{pct === 100 ? "Perfect score!" : pct >= 70 ? "Great work!" : pct >= 40 ? "Good try. Read the explanations and try again." : "Read the lesson again, then have another go."}</p>
          {done.saved && <p className="mt-1 text-sm text-muted">Best score: {done.best} / {done.total}{done.xp > 0 ? ` · +${done.xp} XP` : ""}</p>}
        </div>
        <ol className="space-y-2 text-sm">
          {questions.map((qq, j) => (
            <li key={j} className={`rounded-xl border p-3 ${feedback[j]?.correct ? "border-good bg-good-soft" : "border-bad bg-bad-soft"}`}>
              <p className="font-semibold">{j + 1}. {rich(qq.q)}</p>
              <p><span className="font-bold">{feedback[j]?.correct ? "✓ Right" : "✗ Answer"}:</span> {feedback[j]?.answerText}</p>
              <p className="text-ink-2">{feedback[j]?.why}</p>
            </li>
          ))}
        </ol>
        <button className={btn.primary} onClick={restart} data-testid="quiz-again">Take the practice test again</button>
      </div>
    );
  }

  return (
    <div className="space-y-5" data-testid="quiz">
      <div className="flex items-center justify-between gap-3 text-sm font-semibold">
        <span>Question {i + 1} of {questions.length}</span>
        <span className="text-good">✓ {right}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden>
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${((i + (fb ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>
      <p className="font-display text-xl font-bold leading-snug" data-testid="quiz-question">{rich(q.q)}</p>

      {q.type === "num" ? (
        <input inputMode="decimal" aria-label="Your answer" value={given ?? ""} disabled={!!fb} onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && given && !fb) checkIt(); }}
          className="w-48 rounded-xl border-2 border-line bg-surface px-3 py-2 text-lg outline-none focus:border-brand" placeholder="Type a number" />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2" role="radiogroup">
          {(q.type === "tf" ? [{ label: "True", value: "true" }, { label: "False", value: "false" }] : q.options!.map((o) => ({ label: o.label, value: String(o.value) }))).map((o, k) => {
            const chosen = given === o.value;
            const tone = fb && chosen ? (fb.correct ? "border-good bg-good-soft" : "border-bad bg-bad-soft") : fb && !fb.correct && o.label === fb.answerText ? "border-good bg-good-soft" : chosen ? "border-brand bg-brand-soft" : "border-line hover:border-brand";
            return (
              <button key={o.value} type="button" role="radio" aria-checked={chosen} disabled={!!fb} onClick={() => setAnswer(o.value)}
                className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-[15px] font-medium transition ${tone}`} data-testid="quiz-option">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-sm font-bold">{String.fromCharCode(65 + k)}</span>
                <span>{rich(o.label)}</span>
              </button>
            );
          })}
        </div>
      )}

      {fb && (
        <div className={`rounded-2xl p-4 ${fb.correct ? "bg-good-soft" : "bg-bad-soft"}`} role="status" data-testid="quiz-feedback">
          <p className="font-bold">{fb.correct ? "✓ Correct!" : `✗ Not quite. The answer is: ${fb.answerText}`}</p>
          <p className="mt-1 text-sm text-ink-2">{fb.why}</p>
        </div>
      )}
      {error && <p className="text-sm text-bad">{error}</p>}
      <div className="flex justify-end">
        {fb ? <button className={btn.primary} onClick={next} disabled={pending} data-testid="quiz-next">{i + 1 < questions.length ? "Next question →" : pending ? "Saving…" : "See my score"}</button>
          : <button className={btn.primary} onClick={checkIt} disabled={pending || given == null || given === ""} data-testid="quiz-check">{pending ? "Checking…" : "Check"}</button>}
      </div>
    </div>
  );
}
