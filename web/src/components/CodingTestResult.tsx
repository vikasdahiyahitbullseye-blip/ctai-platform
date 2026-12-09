// A handed-in chapter test: the score, then each question with the student's answer, the right answer and why.
import type { PracticeQ } from "@/lib/codingPractice";
import { answerText, givenText, isCorrect } from "@/lib/codingPractice";
import { ScratchBlocks } from "./ScratchBlocks";
import { PyCode } from "./python/CodeEditor";
import { rich } from "./rich";

export function CodingTestResult({ questions, answers, codeKind = "scratch", answerKey = false }: { questions: PracticeQ[]; answers: (string | null)[]; codeKind?: "scratch" | "python"; /** Show only the right answers (a teacher's key). */ answerKey?: boolean }) {
  return (
    <ol className="space-y-4" data-testid="test-result">
      {questions.map((q, i) => {
        const ok = isCorrect(q, answers[i]);
        const given = givenText(q, answers[i]);
        return (
          <li key={i} className={`space-y-2 rounded-2xl border-2 p-4 ${answerKey ? "border-line" : ok ? "border-good bg-good-soft" : "border-bad bg-bad-soft"}`}>
            <div className="font-semibold"><span className="text-muted">{i + 1}. </span>{codeKind === "python" ? rich(q.q) : q.q}</div>
            {q.code && (codeKind === "python" ? <PyCode code={q.code} /> : <ScratchBlocks code={q.code} />)}
            {answerKey ? <p className="text-sm">Answer: <strong>{answerText(q)}</strong></p> : (
              <>
                <p className="text-sm">Your answer: <strong>{given || "not answered"}</strong> {ok ? <span className="font-bold text-good">✓</span> : <span className="font-bold text-bad">✗</span>}</p>
                {!ok && <p className="text-sm">Right answer: <strong>{answerText(q)}</strong></p>}
              </>
            )}
            <p className="text-sm text-ink-2">{q.why}</p>
          </li>
        );
      })}
    </ol>
  );
}
