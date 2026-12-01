// "What will come in place of ?" — number series in the forms the CBSE handbook uses in each chapter.
import { type D, type Problem, kind, int, pick, sol, fmt, gcdN, near, others } from "./h";

type Kind = "add-alt" | "add-grow" | "mul" | "mul-div" | "pow" | "squares" | "cubes" | "interleave" | "decimal" | "fraction" | "time";
/** Which series forms each chapter's CBSE questions use. */
const FLAV: Record<string, Kind[]> = {
  "3-7": ["add-alt", "add-grow"], "3-9": ["add-alt", "add-grow"], "3-13": ["time"],
  "4-3": ["add-alt", "add-grow", "mul"], "4-5": ["fraction", "add-grow"], "4-7": ["add-grow", "add-alt"], "4-9": ["mul", "add-grow"], "4-10": ["add-grow", "add-alt"], "4-14": ["add-grow", "mul"],
  "5-1": ["add-alt", "add-grow"], "5-3": ["add-alt", "add-grow"], "5-8": ["add-alt", "mul"], "5-9": ["mul-div", "mul"], "5-12": ["time"], "5-13": ["add-grow", "mul"],
  "6-1": ["add-grow", "squares", "interleave"], "6-4": ["add-grow", "add-alt"], "6-7": ["fraction"], "6-10": ["interleave"],
  "7-3": ["decimal"], "7-6": ["add-grow", "squares"], "7-8": ["fraction"],
  "8-1": ["squares", "cubes"], "8-2": ["pow", "mul"], "8-6": ["add-grow", "squares"],
};
const AT: Record<number, string[]> = {};
for (const k of Object.keys(FLAV)) { const [c, ch] = k.split("-"); (AT[Number(c)] ??= []).push(`CT-${ch}`); }

// time of day in minutes after midnight → "10:15 AM"
const clock = (m: number) => { const x = ((m % 1440) + 1440) % 1440; const h = Math.floor(x / 60), mm = x % 60; return `${h % 12 === 0 ? 12 : h % 12}:${String(mm).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
// fraction n/den in lowest terms ("5/4", "1", "3/2")
const frac = (n: number, den: number) => { const g = gcdN(n, den); return den / g === 1 ? String(n / g) : `${n / g}/${den / g}`; };
const sign = (x: number) => (x >= 0 ? `+${fmt(x)}` : `−${fmt(-x)}`);

type Built = { vals: number[]; show: (v: number) => string; rule: string[]; alt: number[] };

function build(r: () => number, k: Kind, d: D, cls: number, L: number): Built | null {
  const big = cls >= 5 ? 1000 : cls >= 4 ? 100 : 100;
  const num = (v: number) => fmt(v);
  if (k === "add-alt") {
    const a = int(r, cls <= 3 ? 100 : 20, cls <= 3 ? 400 : big * 9), p = int(r, 2, d === 1 ? 9 : 25), q = int(r, 2, d === 1 ? 9 : 30);
    if (p === q) return null;
    const vals = [a]; for (let i = 1; i <= L; i++) vals.push(vals[i - 1] + (i % 2 ? p : q));
    return { vals, show: num, rule: [`The differences go ${sign(p)}, ${sign(q)}, ${sign(p)}, ${sign(q)}, … — two steps taking turns.`], alt: [vals[L - 1] + (L % 2 ? q : p), vals[L - 1] + p + q, vals[L] + 1] };
  }
  if (k === "add-grow") {
    const a = int(r, 1, cls <= 3 ? 60 : 200), s = int(r, 1, d === 1 ? 5 : 12), g = d === 1 ? 1 : int(r, 2, 5);
    const vals = [a]; for (let i = 1; i <= L; i++) vals.push(vals[i - 1] + s + g * (i - 1));
    const last = s + g * (L - 1);
    return { vals, show: num, rule: [`The differences are ${Array.from({ length: L }, (_, i) => sign(s + g * i)).join(", ")}: each difference is ${g} more than the one before.`, `So the next difference is ${sign(last)}.`], alt: [vals[L - 1] + (last - g), vals[L - 1] + last + g, vals[L] + 1] };
  }
  if (k === "mul") {
    const m = pick(r, d === 1 ? [2] : [2, 3]), a = int(r, 2, cls <= 4 ? 15 : 30);
    const vals = [a]; for (let i = 1; i <= L; i++) vals.push(vals[i - 1] * m);
    return { vals, show: num, rule: [`Each term is ${m} times the one before (×${m}).`], alt: [vals[L - 1] * (m + 1), vals[L - 1] + (vals[L - 1] - vals[L - 2]), vals[L] - m] };
  }
  if (k === "mul-div") {
    const m = pick(r, [3, 4, 5]), dv = 2; // ×m, ÷2 taking turns
    const a = 2 ** (L + 1) * int(r, 1, 3);
    const vals = [a]; for (let i = 1; i <= L; i++) vals.push(i % 2 ? vals[i - 1] * m : vals[i - 1] / dv);
    if (vals.some((v) => !Number.isInteger(v))) return null;
    const lastOp = L % 2 ? `×${m}` : `÷${dv}`;
    return { vals, show: num, rule: [`The terms go ×${m}, ÷${dv}, ×${m}, ÷${dv}, … — two steps taking turns.`, `The next step is ${lastOp}.`], alt: [L % 2 ? vals[L - 1] / dv : vals[L - 1] * m, vals[L - 1] * dv, vals[L] + m] };
  }
  if (k === "pow") {
    const b = pick(r, d === 1 ? [2, 3] : [2, 3, 4, 5]), c = pick(r, [1, 2, -1, 0]), s = 1;
    const vals = Array.from({ length: L + 1 }, (_, i) => b ** (i + s) + c);
    const cs = c === 0 ? "" : c > 0 ? ` + ${c}` : ` − ${-c}`;
    return { vals, show: num, rule: [`Each term is a power of ${b}${cs ? ` with ${c > 0 ? c : -c} ${c > 0 ? "added" : "taken away"}` : ""}: ${vals.slice(0, 3).map((v, i) => `${b}^${i + s}${cs} = ${fmt(v)}`).join(", ")}, …`, `The next term is ${b}^${L + s}${cs}.`], alt: [b ** (L + s), b ** (L + s) + c + b, vals[L - 1] * b] };
  }
  if (k === "squares" || k === "cubes") {
    const e = k === "squares" ? 2 : 3, n0 = int(r, 1, k === "squares" ? 8 : 3), c = d === 1 ? 0 : pick(r, [1, -1, 2, 3]);
    const vals = Array.from({ length: L + 1 }, (_, i) => (n0 + i) ** e + c);
    const cs = c === 0 ? "" : c > 0 ? ` + ${c}` : ` − ${-c}`;
    const w = e === 2 ? "square" : "cube";
    return { vals, show: num, rule: [`The terms are ${w}s${cs ? ` with ${Math.abs(c)} ${c > 0 ? "added" : "taken away"}` : ""}: ${vals.slice(0, 3).map((v, i) => `${n0 + i}${e === 2 ? "²" : "³"}${cs} = ${fmt(v)}`).join(", ")}, …`, `The next term is ${n0 + L}${e === 2 ? "²" : "³"}${cs}.`], alt: [(n0 + L) ** e, (n0 + L - 1) ** e + c + (n0 + L), vals[L] + 1] };
  }
  if (k === "interleave") {
    // two series taking turns: odd places from a (step p), even places from b (step q)
    const a = -int(r, 4, 20), p = int(r, 1, 4), b = int(r, 1, 6), q = int(r, 1, 4);
    const vals = Array.from({ length: L + 1 }, (_, i) => (i % 2 === 0 ? a + (i / 2) * p : b + ((i - 1) / 2) * q));
    const nextFrom = L % 2 === 0 ? `the 1st, 3rd, 5th, … terms (${sign(p)} each time)` : `the 2nd, 4th, 6th, … terms (${sign(q)} each time)`;
    return { vals, show: num, rule: [`Two series take turns. The 1st, 3rd, 5th, … terms go ${a}, ${a + p}, ${a + 2 * p}, … (${sign(p)} each time). The 2nd, 4th, … terms go ${b}, ${b + q}, … (${sign(q)} each time).`, `The missing term belongs to ${nextFrom}.`], alt: [vals[L] + (L % 2 === 0 ? p : q), -vals[L], vals[L - 1] + (L % 2 === 0 ? q : p)] };
  }
  if (k === "decimal") {
    const a = int(r, 1000, 9000), p = int(r, 11, 49) * (d === 3 ? 10 : 1), q = int(r, 1, 9) * 10;
    if (p === q) return null;
    const vals = [a]; for (let i = 1; i <= L; i++) vals.push(vals[i - 1] + (i % 2 ? p : q));
    return { vals, show: (v) => (v / 100).toFixed(2), rule: [`The differences go +${(p / 100).toFixed(2)}, +${(q / 100).toFixed(2)}, +${(p / 100).toFixed(2)}, … — two steps taking turns.`], alt: [vals[L - 1] + (L % 2 ? q : p), vals[L] + 10, vals[L - 1] + p + q] };
  }
  if (k === "fraction") {
    const den = pick(r, d === 1 ? [2, 4] : [3, 4, 5, 6, 8]), st = int(r, 1, den - 1), step = int(r, 1, d === 3 ? den + 1 : 2);
    const vals = Array.from({ length: L + 1 }, (_, i) => st + step * i);
    return { vals, show: (v) => frac(v, den), rule: [`Write every term with denominator ${den}: ${vals.slice(0, L).map((v) => `${v}/${den}`).join(", ")}.`, `Each term is ${step}/${den} more than the one before.`], alt: [vals[L] + 1, vals[L] - 1, vals[L] + step] };
  }
  // time
  const start = int(r, 7, 17) * 60 + pick(r, [0, 15, 30, 45]);
  const p = pick(r, [15, 20, 30, 45, 40]), q = d === 3 ? pick(r, [10, 25, 35]) : p;
  const vals = [start]; for (let i = 1; i <= L; i++) vals.push(vals[i - 1] + (i % 2 ? p : q));
  return { vals, show: clock, rule: [p === q ? `Each time is ${p} minutes after the one before.` : `The gaps go ${p} minutes, ${q} minutes, ${p} minutes, … — two gaps taking turns.`], alt: [vals[L] + 5, vals[L] - 5, vals[L] + 60] };
}

export const cbseSeries = kind({
  id: "k-series", skill: "PATTERN", pic: "never", at: AT,
  make(c, d): Problem | null {
    const flav = FLAV[`${c.cls}-${c.theme.ch}`] ?? ["add-grow"];
    const k = pick(c.r, flav);
    const L = d === 1 ? 5 : 6;
    const b = build(c.r, k, d, c.cls, L);
    if (!b) return null;
    if (b.vals.some((v) => !Number.isFinite(v) || Math.abs(v) > 9_999_999)) return null;
    const missing = d === 3 && k !== "interleave" ? int(c.r, 2, L - 2) : L; // d3: a gap in the middle
    const terms = b.vals.slice(0, L + 1).map((v, i) => (i === missing ? "?" : b.show(v)));
    if (missing === L) terms.pop();
    if (missing === L) terms.push("?");
    const answer = b.show(b.vals[missing]);
    const altVals = missing === L ? b.alt : [b.vals[missing] + 1, b.vals[missing] - 1, b.vals[missing + 1]];
    const wrong = others(answer, altVals.map(b.show).concat(near(c.r, b.vals[missing], [b.vals[missing] + 2]).map(b.show)));
    const numeric = !["fraction", "time", "decimal"].includes(k);
    const where = missing === L ? "next" : "missing";
    return {
      skills: ["PATTERN"], d,
      ctx: `${missing === L ? "Look at the series" : "One term is missing from the series"}:\n\n**${terms.join(", ")}**`,
      ask: `What will come in place of "?"`,
      say: `The ${where} term of the series is ____.`,
      answer: numeric ? b.vals[missing] : answer,
      wrong: numeric ? wrong.map((w) => Number(w.replace(/,/g, ""))).filter((x) => Number.isFinite(x)) : wrong,
      accept: k === "time" ? [answer, answer.replace(" ", "").toLowerCase(), answer.split(" ")[0]] : k === "decimal" ? [answer, String(Number(answer))] : undefined,
      solution: sol(
        `Find the rule by looking at how each term changes into the next.`,
        b.rule,
        missing === L ? `So, the next term is **${answer}**.` : `Check the terms on both sides of the gap: the rule gives **${answer}** for the missing place, and the term after it follows from it.`,
        `So, ${answer} will come in place of "?".`,
      ),
      hint: "Write the difference (or the change) between each pair of neighbouring terms.",
    };
  },
});
