// Checks the Python Lab course with real Python (python3, or python on Windows):
//  - every exercise's model answer passes all its tests and code checks, and the starter code does not;
//  - every example runs without an error (with its input lines);
//  - every number question with code shows that number on its last line of output.
// Run: npx tsx scripts/check-python-lab.ts
import { spawnSync } from "node:child_process";
import { PYTHON_COURSE } from "../prisma/content/python";
import { failedChecks, sameOutput, firstDifference } from "../src/lib/pythonCheck";

const HARNESS = String.raw`
import sys, json, io, traceback
jobs = json.load(sys.stdin)
res = []
for j in jobs:
    lines = list(j["input"])
    def _input(prompt=""):
        if not lines: raise EOFError("no more input")
        return lines.pop(0)
    out = io.StringIO()
    old = sys.stdout
    sys.stdout = out
    err = None
    try:
        exec(compile(j["code"], "<program>", "exec"), {"__name__": "__main__", "input": _input})
    except BaseException as e:
        err = type(e).__name__ + ": " + str(e)
    finally:
        sys.stdout = old
    res.append({"out": out.getvalue(), "err": err})
print(json.dumps(res))
`;

type Job = { what: string; code: string; input: string[]; expect?: (out: string, err: string | null) => string | null };
const jobs: Job[] = [];
for (const lv of PYTHON_COURSE) for (const ch of lv.chapters) {
  const at = `Class ${lv.cls} ch ${ch.n}`;
  ch.examples.forEach((ex, i) => jobs.push({ what: `${at} example ${i + 1}`, code: ex.code, input: ex.input ?? [], expect: (_o, e) => e }));
  ch.exercises.forEach((ex, k) => {
    const bad = failedChecks(ex.solution, ex.mustUse);
    if (bad.length) console.log(`✗ ${at} exercise ${k + 1} solution fails code checks: ${bad.join(" | ")}`);
    ex.tests.forEach((t, ti) => jobs.push({
      what: `${at} exercise ${k + 1} "${ex.title}" test ${ti + 1}`, code: ex.solution, input: t.input ?? [],
      expect: (o, e) => e ?? (sameOutput(t.output, o) ? null : `output differs ${JSON.stringify(firstDifference(t.output, o))}`),
    }));
    // The starter should not already be a correct answer.
    jobs.push({ what: `${at} exercise ${k + 1} starter`, code: ex.starter, input: ex.tests[0].input ?? [], expect: (o, e) =>
      !e && failedChecks(ex.starter, ex.mustUse).length === 0 && ex.tests.length === 1 && sameOutput(ex.tests[0].output, o) ? "starter already passes" : null });
  });
  for (const [set, qs] of [["practice", ch.practice], ["test", ch.test]] as const) qs.forEach((q, i) => {
    if (q.type !== "num" || !q.code) return;
    const input = (q.q.match(/types? ([\d.]+(?:(?:,| and) [\d.]+)*)/)?.[1] ?? "").split(/,| and /).map((s) => s.trim().replace(/\.$/, "")).filter(Boolean);
    const lines = /how many (lines|times|numbers)/i.test(q.q);
    jobs.push({ what: `${at} ${set} Q${i + 1}`, code: q.code, input, expect: (o, e) => {
      if (e) return e;
      const rows = o.replace(/\n$/, "").split("\n");
      if (/how many stars/i.test(q.q)) { const k = (/last line/i.test(q.q) ? rows.at(-1)! : o).split("*").length - 1; return k === q.answer ? null : `has ${k} stars, answer says ${q.answer}`; }
      if (/first number/i.test(q.q)) return Number(rows[0]) === q.answer ? null : `first line ${rows[0]}, answer says ${q.answer}`;
      if (lines) { const k = o === "" ? 0 : o.replace(/\n$/, "").split("\n").length; return k === q.answer ? null : `shows ${k} lines, answer says ${q.answer}`; }
      const last = o.trim().split("\n").at(-1) ?? "";
      return Number(last) === q.answer ? null : `shows ${JSON.stringify(last)}, answer says ${q.answer}`;
    } });
  });
}

const py = ["python3", "python"].find((c) => spawnSync(c, ["--version"]).status === 0);
if (!py) { console.log("Python is not installed; nothing checked."); process.exit(0); }
const r = spawnSync(py, ["-c", HARNESS], { input: JSON.stringify(jobs), encoding: "utf8", maxBuffer: 1 << 26 });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
const out: { out: string; err: string | null }[] = JSON.parse(r.stdout);
let bad = 0;
jobs.forEach((j, i) => { const msg = j.expect?.(out[i].out, out[i].err); if (msg) { bad++; console.log(`✗ ${j.what}: ${msg}`); } });
const n = (f: (c: (typeof PYTHON_COURSE)[number]["chapters"][number]) => number) => PYTHON_COURSE.flatMap((l) => l.chapters).reduce((s, c) => s + f(c), 0);
console.log(`${jobs.length} checks, ${bad} problems. ${n(() => 1)} chapters, ${n((c) => c.exercises.length)} exercises, ${n((c) => c.practice.length + c.test.length)} questions.`);
process.exit(bad ? 1 : 0);
