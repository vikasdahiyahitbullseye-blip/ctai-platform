/* eslint-disable @typescript-eslint/no-explicit-any */
// Independent check of the CBSE-kind questions (families "k-…", prisma/content/gen/v3/kinds): every question is solved
// again from what the student sees — the question text and the picture data — with separate code (brute force where
// possible), and compared with the stored answer key. A question whose text allows two different answers is reported.
// Run after seeding: npx tsx scripts/verify-kinds.ts   (exit code 1 on any mismatch)
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
type Q = { stem: string; type: string; options: string[]; answer: any; figure: any; optionFigures: any[] | null; family: string };
type R = string | number | null;
const N = (s: string) => Number(s.replace(/,/g, "").replace(/−/g, "-"));
const clean = (v: unknown) => String(v).toLowerCase().replace(/[₹°*`]/g, "").replace(/,/g, "").replace(/\s*(cm|m|km|kg|g|l|ml|litres|minutes|years|degrees|rupees)$/, "").replace(/−/g, "-").replace(/\s+/g, " ").trim();
const nums = (s: string) => (s.replace(/(\d),(?=\d)/g, "$1").replace(/−/g, "-").match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
const range = (a: number, b: number) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const digits = (n: number) => String(n).split("").map(Number);
const dsum = (n: number) => digits(Math.abs(n)).reduce((a, b) => a + b, 0);
const prime = (n: number) => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
const square = (n: number) => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;
const cube = (n: number) => n >= 0 && Math.round(Math.cbrt(n)) ** 3 === n;
const pal = (n: number) => String(n) === [...String(n)].reverse().join("");
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DIR4 = ["North", "East", "South", "West"];
function permsOf<T>(a: T[]): T[][] { return a.length <= 1 ? [a] : a.flatMap((x, i) => permsOf([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])); }
function subsets<T>(a: T[], k: number): T[][] { if (k === 0) return [[]]; if (a.length < k) return []; const [h, ...t] = a; return [...subsets(t, k - 1).map((s) => [h, ...s]), ...subsets(t, k)]; }
const bold = (s: string) => [...s.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]);
const time12 = (m: number) => { const x = ((m % 1440) + 1440) % 1440; const h = Math.floor(x / 60), mm = x % 60; return `${h % 12 === 0 ? 12 : h % 12}:${String(mm).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const parseTime = (s: string) => { const m = s.match(/(\d+):(\d+)\s*(AM|PM)/)!; let h = Number(m[1]) % 12; if (m[3] === "PM") h += 12; return h * 60 + Number(m[2]); };

// ---------------------------------------------------------------- series: try every rule, all fits must agree
function solveLin(A: number[][], y: number[]): number[] | null {
  const n = A.length, M = A.map((r, i) => [...r, y[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-12) return null;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((r, i) => r[n] / M[i][i]);
}
/** The value in place of "?" by every rule that fits all the known terms; all fitting rules must agree. */
function seriesNext(vals: (number | null)[]): number | string {
  const m = vals.indexOf(null);
  const known = vals.map((v, i) => [i, v] as [number, number | null]).filter(([, v]) => v !== null) as [number, number][];
  const fits: number[] = [];
  const test = (f: (i: number) => number) => { if (known.every(([i, v]) => Math.abs(f(i) - v) < 1e-6)) fits.push(f(m)); };
  // linear rules: value = sum of coefficients × basis functions of the position
  const bases: ((i: number) => number)[][] = [
    [() => 1, (i) => i], // same difference
    [() => 1, (i) => Math.ceil(i / 2), (i) => Math.floor(i / 2)], // two differences taking turns
    [() => 1, (i) => i, (i) => (i * (i - 1)) / 2], // differences growing by the same amount
    [(i) => (i % 2 === 0 ? 1 : 0), (i) => (i % 2 === 0 ? i / 2 : 0), (i) => (i % 2 ? 1 : 0), (i) => (i % 2 ? (i - 1) / 2 : 0)], // two series taking turns
  ];
  for (const B of bases) {
    if (known.length < B.length + 1) continue;
    const use = known.slice(0, B.length);
    const c = solveLin(use.map(([i]) => B.map((f) => f(i))), use.map(([, v]) => v));
    if (c) test((i) => B.reduce((s2, f, k) => s2 + c[k] * f(i), 0));
  }
  // ratio, and ×a then ÷b taking turns
  const [i0, v0] = known[0];
  for (const r of [2, 3, 4, 5]) { test((i) => v0 * r ** (i - i0)); for (const dv of [2, 3]) { const f0 = (i: number) => { let x = 1; for (let k = 1; k <= i; k++) x = k % 2 ? x * r : x / dv; return x; }; test((i) => (v0 / f0(i0)) * f0(i)); } }
  for (const b of [2, 3, 4, 5]) for (const c of range(-3, 3)) for (const s2 of [0, 1]) test((i) => b ** (i + s2) + c);
  for (const e of [2, 3]) for (const n0 of range(0, 12)) for (const c of range(-3, 3)) test((i) => (n0 + i) ** e + c);
  const u = [...new Set(fits.map((x) => Math.round(x * 1e6) / 1e6))];
  if (!u.length) return "UNSOLVED";
  if (u.length > 1) return `AMBIGUOUS ${u.slice(0, 4).join("/")}`;
  return u[0];
}
const fracVal = (s: string) => { const [a, b] = s.split("/").map(Number); return b ? a / b : a; };
function frac(x: number) { for (let d = 1; d <= 24; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-5) { const g = gcd(Math.abs(n), d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; } } return String(x); }

// ---------------------------------------------------------------- number names (spelled independently)
const W1 = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const W10 = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const spell = (n: number): string => (n < 20 ? W1[n] : n < 100 ? W10[Math.floor(n / 10)] + (n % 10 ? W1[n % 10] : "") : W1[Math.floor(n / 100)] + "hundred" + (n % 100 ? "and" + spell(n % 100) : ""));

// ---------------------------------------------------------------- cube nets: roll a die over the net
function netOpposites(rows: string[]): Map<string, string> {
  const cells: [number, number, string][] = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && cells.push([x, y, ch])));
  const at = new Map(cells.map(([x, y, ch]) => [`${x},${y}`, ch]));
  type V = [number, number, number];
  const pos = new Map<string, V>(); // label → outward normal on the final cube (die frame fixed to the first cell)
  const start = cells[0];
  // the die rolls over the net; R maps die-frame normals to world normals; a cell's face is the world "down" (0,-1,0)
  const mul = (m: number[][], v: V): V => [0, 1, 2].map((i) => m[i][0] * v[0] + m[i][1] * v[1] + m[i][2] * v[2]) as V;
  const T = (m: number[][]) => m[0].map((_, j) => m.map((r) => r[j]));
  const mm = (a: number[][], b: number[][]) => a.map((r) => b[0].map((_, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
  const RZ = (s: number) => [[0, -s, 0], [s, 0, 0], [0, 0, 1]]; // rolling along x turns about z
  const RX = (s: number) => [[1, 0, 0], [0, 0, -s], [0, s, 0]]; // rolling along y (screen down = +z) turns about x
  const vis = new Set<string>();
  const walk = (x: number, y: number, Rm: number[][]) => {
    const k = `${x},${y}`; if (vis.has(k)) return; vis.add(k);
    pos.set(at.get(k)!, mul(T(Rm), [0, -1, 0]));
    if (at.has(`${x + 1},${y}`)) walk(x + 1, y, mm(RZ(-1), Rm));
    if (at.has(`${x - 1},${y}`)) walk(x - 1, y, mm(RZ(1), Rm));
    if (at.has(`${x},${y + 1}`)) walk(x, y + 1, mm(RX(1), Rm));
    if (at.has(`${x},${y - 1}`)) walk(x, y - 1, mm(RX(-1), Rm));
  };
  walk(start[0], start[1], [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
  const out = new Map<string, string>();
  for (const [a, va] of pos) for (const [b, vb] of pos) if (a !== b && va.every((x, i) => Math.round(x) === -Math.round(vb[i]))) out.set(a, b);
  return out;
}

// ---------------------------------------------------------------- solvers by family
const S: Record<string, (q: Q) => R> = {
  "k-series": (q) => {
    const line = bold(q.stem)[0];
    const terms = line.split(", ").map((t) => t.trim());
    const m = terms.indexOf("?");
    if (terms.some((t) => /AM|PM/.test(t))) { const v = terms.map((t) => (t === "?" ? null : parseTime(t))); const r2 = seriesNext(v); return typeof r2 === "number" ? time12(r2) : r2; }
    if (terms.some((t) => t.includes("/"))) { const v = terms.map((t) => (t === "?" ? null : fracVal(t))); const r2 = seriesNext(v); return typeof r2 === "number" ? frac(r2) : r2; }
    if (terms.some((t) => /^-?\d+\.\d\d$/.test(t))) { const v = terms.map((t) => (t === "?" ? null : Math.round(Number(t) * 100))); const r2 = seriesNext(v); return typeof r2 === "number" ? (r2 / 100).toFixed(2) : r2; }
    void m;
    return seriesNext(terms.map((t) => (t === "?" ? null : N(t))));
  },
  "k-digit-build": (q) => {
    const cards = q.figure?.kind === "lettergrid" ? [...q.figure.rows[0]].map(Number) : nums(bold(q.stem)[0]);
    const n = Number(q.stem.match(/(\d)-digit/)![1]);
    const all = [...new Set(subsets(cards, n).flatMap((s) => permsOf(s)).filter((p) => p[0] !== 0).map((p) => Number(p.join(""))))].sort((a, b) => b - a);
    if (/largest EVEN|largest even/.test(q.stem)) return all.filter((x) => x % 2 === 0)[0];
    if (/smallest ODD|smallest odd/.test(q.stem)) return all.filter((x) => x % 2 === 1).pop()!;
    if (/divisible by (\d)/.test(q.stem)) { const k = Number(q.stem.match(/divisible by (\d)/)![1]); return all.filter((x) => x % k === 0)[0]; }
    if (/tens (place|digit) of the second largest/.test(q.stem)) return Math.floor(all[1] / 10) % 10;
    if (/largest and the second largest/.test(q.stem)) return all[0] - all[1];
    if (/largest and the smallest/.test(q.stem)) return all[0] - all[all.length - 1];
    if (/second largest/.test(q.stem)) return all[1];
    if (/largest/.test(q.stem)) return all[0];
    if (/smallest/.test(q.stem)) return all[all.length - 1];
    return "UNPARSED";
  },
  "k-digit-count": (q) => {
    const len = Number(q.stem.match(/A (\d)-digit number/)![1]);
    const rules = q.stem.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
    const tests = rules.map((t): ((n: number) => boolean) => {
      let m;
      if ((m = t.match(/uses only the digits (.+?) \(/))) { const ok = nums(m[1]); return (n) => digits(n).every((x) => ok.includes(x)); }
      if (/all its digits are different/i.test(t)) return (n) => new Set(digits(n)).size === len;
      if (/^It is even/.test(t)) return (n) => n % 2 === 0;
      if (/^It is odd/.test(t)) return (n) => n % 2 === 1;
      if ((m = t.match(/sum of its digits is (\d+)/))) { const s = Number(m[1]); return (n) => dsum(n) === s; }
      if ((m = t.match(/1 more than a multiple of (\d+)/))) { const k = Number(m[1]); return (n) => n % k === 1; }
      if (/ones digit is greater than its tens digit/i.test(t)) return (n) => n % 10 > Math.floor(n / 10) % 10;
      if (/appears exactly twice/.test(t)) return (n) => digits(n).some((x) => digits(n).filter((y) => y === x).length === 2);
      if (/sum of its two digits is odd/i.test(t)) return (n) => dsum(n) % 2 === 1;
      return () => { throw new Error(`rule? ${t}`); };
    });
    return range(10 ** (len - 1), 10 ** len - 1).filter((n) => tests.every((f) => f(n))).length;
  },
  "k-digit-shift": (q) => {
    const list = nums(bold(q.stem)[0]);
    let f: (n: number) => number;
    if (/hundreds digit is moved to the ones place/.test(q.stem)) f = (n) => Number(String(n).slice(1) + String(n)[0]);
    else if (/hundreds and ones digits are interchanged/.test(q.stem)) f = (n) => { const s = String(n); return Number(s[2] + s[1] + s[0]); };
    else if (/reverse order/.test(q.stem)) f = (n) => Number([...String(n)].reverse().join(""));
    else if (/thousands and tens digits are interchanged/.test(q.stem)) f = (n) => { const s = [...String(n)]; [s[0], s[2]] = [s[2], s[0]]; return Number(s.join("")); };
    else { const m = q.stem.match(/(\d) is added to the ones digit and (\d) is taken away from the tens digit/)!; const a = Number(m[1]), b = Number(m[2]); f = (n) => n + a - 10 * b; }
    const larger = /LARGER|larger than before/.test(q.stem);
    return list.filter((n) => (larger ? f(n) > n : f(n) < n)).length;
  },
  "k-missing-digit": (q) => {
    let m;
    if ((m = q.stem.match(/AB \+ BA = (\d+)\n- A is (\d+) more than B/))) { const S2 = Number(m[1]), k = Number(m[2]); const s = range(1, 9).flatMap((a) => range(1, 9).map((b) => [a, b])).filter(([a, b]) => 10 * a + b + 10 * b + a === S2 && a - b === k); return s.length === 1 ? 10 * s[0][0] + s[0][1] : "AMBIGUOUS"; }
    if ((m = q.stem.match(/(1A\d\d) and (1\dA\d) are two 4-digit numbers/))) { const [x, y] = [m[1], m[2]]; return range(0, 9).filter((A) => Number(x.replace("A", String(A))) > Number(y.replace("A", String(A)))).length; }
    if ((m = q.stem.match(/PQ × (\d) = RSQ/))) { const k = Number(m[1]); return range(10, 99).filter((pq) => { const pr = pq * k; if (pr < 100 || pr > 999 || pr % 10 !== pq % 10) return false; return new Set([Math.floor(pq / 10), pq % 10, Math.floor(pr / 100), Math.floor(pr / 10) % 10]).size === 4; }).length; }
    if ((m = q.stem.match(/The digits (.+?) are placed[\s\S]*□□ × □ = ([\d,]+)/))) { const ds = nums(m[1]), P = N(m[2]); const s = permsOf(ds).filter(([a, b, x]) => (10 * a + b) * x === P); return s.length === 1 ? s[0][2] : "AMBIGUOUS"; }
    return "UNPARSED";
  },
  "k-odd-number": (q) => {
    const list = nums(bold(q.stem)[0]);
    const tests: ((n: number) => boolean)[] = [(n) => n % 2 === 0, ...[3, 4, 5, 6, 7, 8, 9, 11].map((k) => (n: number) => n % k === 0), square, cube, prime, pal, (n) => String(n).length === 2, (n) => dsum(n) % 2 === 0, (n) => n % 10 === 0];
    const odd = new Set<number>();
    for (const t of tests) { const yes = list.filter(t); if (yes.length === 1) odd.add(yes[0]); if (yes.length === 3) odd.add(list.find((x) => !t(x))!); }
    return odd.size === 1 ? [...odd][0] : odd.size ? `AMBIGUOUS ${[...odd]}` : "UNSOLVED";
  },
  "k-analogy": (q) => {
    if (/Row 1:/.test(q.stem)) {
      const rows = [...q.stem.matchAll(/Row \d: \*\*(.+?)\*\*/g)].map((m) => m[1].split(", "));
      const rules: ((a: number, b: number) => number)[] = [(a, b) => a + b, (a, b) => a * b, (a, b) => a * b - a, (a, b) => (a + b) * 2, (a, b) => a * a + b, (a, b) => a - b, (a, b) => a * b + 1, (a, b) => a + b + 10, (a, b) => a * b - b, (a, b) => a * a - b, (a, b) => (a - b) * 2, (a, b) => a * a + b * b, (a, b) => (a + b) * (a - b), (a, b) => a * b + a, (a, b) => a * b - 1, (a, b) => 2 * a + b, (a, b) => a + 2 * b];
      const fit = rules.filter((f) => rows.slice(0, 2).every((r) => f(N(r[0]), N(r[1])) === N(r[2])));
      const p = [...new Set(fit.map((f) => f(N(rows[2][0]), N(rows[2][1]))))];
      return p.length === 1 ? p[0] : p.length ? `AMBIGUOUS ${p}` : "UNSOLVED";
    }
    const pairs = [...bold(q.stem)[0].matchAll(/(\d+) → (\d+|\?)/g)].map((m) => [Number(m[1]), m[2] === "?" ? null : Number(m[2])] as const);
    const fs: ((n: number) => number)[] = [];
    for (let k = 2; k <= 12; k++) for (let c = -10; c <= 10; c++) fs.push((n) => n * k + c);
    for (let c = -10; c <= 10; c++) fs.push((n) => n * n + c, (n) => n * (n + 1) + c, (n) => n * (n - 1) + c);
    for (let c = 1; c <= 6; c++) for (let k = 2; k <= 6; k++) fs.push((n) => (n + c) * k);
    const known = pairs.filter(([, v]) => v !== null) as [number, number][];
    const ask = pairs.find(([, v]) => v === null)![0];
    const p = [...new Set(fs.filter((f) => known.every(([a, b]) => f(a) === b)).map((f) => f(ask)))];
    return p.length === 1 ? p[0] : p.length ? `AMBIGUOUS ${p}` : "UNSOLVED";
  },
  "k-think-number": (q) => {
    let m;
    if ((m = q.stem.match(/When (\d+) is added to a number, the result is (\d+) times the number/))) return Number(m[1]) / (Number(m[2]) - 1);
    m = q.stem.match(/multiplies it by (\d+), then adds (\d+), and then divides the result by (\d+)\. The final answer is (\d+)/)!;
    return (Number(m[4]) * Number(m[3]) - Number(m[2])) / Number(m[1]);
  },
  "k-place-clues": (q) => {
    const v: Record<string, number> = { lakhs: 100000, "ten thousands": 10000, thousands: 1000, hundreds: 100, tens: 10, ones: 1 };
    return [...bold(q.stem)[0].matchAll(/(\d+) (lakhs|ten thousands|thousands|hundreds|tens|ones)/g)].reduce((s, m) => s + Number(m[1]) * v[m[2]], 0);
  },
  "k-abacus": (q) => {
    const b: number[] = q.figure.beads; const shown = Number(b.join(""));
    if (/What number does the abacus show/.test(q.stem) || /abacus shows the number ____/.test(q.stem)) return shown;
    let m;
    if ((m = q.stem.match(/needed to show ([\d,]+)/))) { const t = digits(N(m[1])); return t.reduce((s, x, i) => s + x - b[i], 0); }
    m = q.stem.match(/moved from the (\w+) rod to the (\w+) rod/)!;
    const L: string[] = q.figure.labels; const nb = [...b]; nb[L.indexOf(m[1])]--; nb[L.indexOf(m[2])]++;
    return Math.abs(Number(nb.join("")) - shown);
  },
  "k-range-count": (q) => {
    let m;
    if ((m = q.stem.match(/Set A = \{(.+?)\}[\s\S]*?\*\*(.+?)\*\*[\s\S]*?GREATER than ([\d,]+)|Set A = \{(.+?)\}[\s\S]*?\*\*(.+?)\*\*[\s\S]*?greater than ([\d,]+)/))) {
      const set = nums(m[1] ?? m[4]), blank = (m[2] ?? m[5]).replace(/ /g, ""), cmp = N(m[3] ?? m[6]);
      return set.filter((x) => Number(blank.replace("_", String(x))) > cmp).length;
    }
    m = q.stem.match(/less than (\d+) and every number greater than (\d+)/)!;
    const odd = /cancels all the odd/.test(q.stem);
    return range(Number(m[1]), Number(m[2])).filter((n) => !odd || n % 2 === 0).length;
  },
  "k-number-name": (q) => {
    let m;
    if ((m = q.stem.match(/the number (\d+) is written in words/))) return spell(Number(m[1])).length;
    if ((m = q.stem.match(/EXACTLY (\d) vowel/) ?? q.stem.match(/exactly (\d) vowel/))) { const k = Number(m[1]); const ok = q.options.length ? q.options.filter((o) => spell(N(o)).replace(/[^aeiou]/g, "").length === k) : []; return q.type === "MCQ" ? (ok.length === 1 ? ok[0] : `AMBIGUOUS ${ok}`) : null; }
    if (/CANNOT be spelt/.test(q.stem) || /cannot be spelt/.test(q.stem)) { const letters = bold(q.stem)[0].split(", ").map((x) => x.toLowerCase()); if (q.type !== "MCQ") return null; const bad = q.options.filter((o) => ![...spell(N(o))].every((ch) => letters.includes(ch))); return bad.length === 1 ? bad[0] : `AMBIGUOUS ${bad}`; }
    return "UNPARSED";
  },
  "k-sufficiency": (q) => {
    const st = [...q.stem.matchAll(/Statement \d: (.+)/g)].map((m) => m[1]);
    const qq = q.stem.match(/Question: (.+?)\*\*/)![1];
    type X = number | [number, number];
    let domain: X[], val: (x: X) => unknown, pred: (s: string) => (x: X) => boolean;
    if (/X is a two-digit number/.test(q.stem)) {
      domain = range(10, 99);
      val = qq === "What is X?" ? (x) => x : qq === "Is X even?" ? (x) => (x as number) % 2 === 0 : qq === "Is X greater than 50?" ? (x) => (x as number) > 50 : (x) => (x as number) % 6 === 0;
      pred = (s) => { let m; const X = (x: X) => x as number;
        if ((m = s.match(/multiple of (\d+)/))) return (x) => X(x) % Number(m![1]) === 0;
        if ((m = s.match(/sum of the digits of X is (\d+)/))) return (x) => dsum(X(x)) === Number(m![1]);
        if ((m = s.match(/between (\d+) and (\d+)/))) return (x) => X(x) > Number(m![1]) && X(x) < Number(m![2]);
        if ((m = s.match(/tens digit of X is (\d)/))) return (x) => Math.floor(X(x) / 10) === Number(m![1]);
        if ((m = s.match(/ones digit of X is (\d)/))) return (x) => X(x) % 10 === Number(m![1]);
        if (/perfect square/.test(s)) return (x) => square(X(x));
        if (/X is odd/.test(s)) return (x) => X(x) % 2 === 1;
        if (/X is even/.test(s)) return (x) => X(x) % 2 === 0;
        if (/ones digit of X is greater than its tens digit/.test(s)) return (x) => X(x) % 10 > Math.floor(X(x) / 10);
        throw new Error(`statement? ${s}`); };
    } else {
      const [A, B] = q.stem.match(/^.*?(\w+) and (\w+) are friends/m)!.slice(1);
      domain = range(1, 45).flatMap((a) => range(1, 45).map((b) => [a, b] as [number, number]));
      val = (x) => (x as [number, number])[0];
      pred = (s) => { let m; const P = (x: X) => x as [number, number];
        if ((m = s.match(/sum of their ages is (\d+)/))) return (x) => P(x)[0] + P(x)[1] === Number(m![1]);
        if ((m = s.match(new RegExp(`^(${A}|${B}) is (\\d+) years older than (${A}|${B})`)))) { const k = Number(m[2]); return m[1] === A ? (x) => P(x)[0] - P(x)[1] === k : (x) => P(x)[1] - P(x)[0] === k; }
        if (new RegExp(`${A}'s age is twice ${B}'s age`).test(s)) return (x) => P(x)[0] === 2 * P(x)[1];
        if ((m = s.match(new RegExp(`^${B} is (\\d+) years old`)))) return (x) => P(x)[1] === Number(m![1]);
        if ((m = s.match(new RegExp(`In 5 years, ${A} will be (\\d+)`)))) return (x) => P(x)[0] + 5 === Number(m![1]);
        throw new Error(`statement? ${s}`); };
    }
    const [p1, p2] = st.map(pred);
    const ok = (xs: X[]) => xs.length > 0 && new Set(xs.map((x) => String(val(x)))).size === 1;
    const a = ok(domain.filter(p1)), b = ok(domain.filter(p2)), both = ok(domain.filter((x) => p1(x) && p2(x)));
    return a && b ? "Either statement alone is sufficient" : a ? "Statement 1 alone is sufficient, but Statement 2 alone is not" : b ? "Statement 2 alone is sufficient, but Statement 1 alone is not" : both ? "Both statements together are needed" : "The two statements together are not sufficient";
  },
  "k-inference": (q) => {
    const stmt = bold(q.stem)[0];
    let dom: number[][]; let m;
    if ((m = stmt.match(/sum of two natural numbers is (\d+)/))) { const S2 = Number(m[1]); dom = range(1, S2 - 1).map((a) => [a, S2 - a]); }
    else if ((m = stmt.match(/product of two natural numbers is (\d+)/))) { const P = Number(m[1]); dom = range(1, P).filter((a) => P % a === 0).map((a) => [a, P / a]); }
    else if (/three consecutive/.test(stmt)) dom = range(1, 300).map((n) => [3 * n + 3]);
    else if (/sum of two 3-digit numbers/.test(stmt)) dom = range(200, 1998).map((x) => [x]);
    else dom = range(10000, 99999).filter((n) => digits(n).filter((x) => x % 2).length === 3).map((x) => [x]);
    const pr = (t: string): ((v: number[]) => boolean) => {
      let k;
      if (/One number is odd and the other is even/.test(t)) return ([a, b]) => (a + b) % 2 === 1;
      if (/Both numbers are odd/.test(t)) return ([a, b]) => a % 2 === 1 && b % 2 === 1;
      if ((k = t.match(/larger number is at least (\d+)/))) return ([a, b]) => Math.max(a, b) >= Number(k![1]);
      if (/product of the two numbers is even/.test(t)) return ([a, b]) => (a * b) % 2 === 0;
      if (/One number is a multiple of the other/.test(t)) return ([a, b]) => Math.max(a, b) % Math.min(a, b) === 0;
      if ((k = t.match(/Both numbers are less than (\d+)/))) return ([a, b]) => a < Number(k![1]) && b < Number(k![1]);
      if (/two numbers are different/.test(t)) return ([a, b]) => a !== b;
      if (/At least one of the numbers is even/.test(t)) return ([a, b]) => a % 2 === 0 || b % 2 === 0;
      if (/Both numbers are even/.test(t)) return ([a, b]) => a % 2 === 0 && b % 2 === 0;
      if (/Both numbers are factors of (\d+)/.test(t)) { const P = Number(t.match(/factors of (\d+)/)![1]); return ([a, b]) => P % a === 0 && P % b === 0; }
      if (/One number is greater than 5/.test(t)) return ([a, b]) => a > 5 || b > 5;
      if ((k = t.match(/Y is always divisible by (\d)/))) return ([y]) => y % Number(k![1]) === 0;
      if (/Y is always even/.test(t)) return ([y]) => y % 2 === 0;
      if (/Y is always odd/.test(t)) return ([y]) => y % 2 === 1;
      if (/X is at least 200/.test(t)) return ([x]) => x >= 200;
      if (/X is less than 2,000/.test(t)) return ([x]) => x < 2000;
      if (/X is a 4-digit number/.test(t)) return ([x]) => x >= 1000;
      if (/X is a 3-digit number/.test(t)) return ([x]) => x < 1000;
      if (/X is even/.test(t)) return ([x]) => x % 2 === 0;
      if (/sum of its digits is odd/.test(t)) return ([x]) => dsum(x) % 2 === 1;
      if (/sum of its digits is even/.test(t)) return ([x]) => dsum(x) % 2 === 0;
      if (/The number is odd/.test(t)) return ([x]) => x % 2 === 1;
      if (/divisible by 5/.test(t)) return ([x]) => x % 5 === 0;
      if (/first digit is odd/.test(t)) return ([x]) => Math.floor(x / 10000) % 2 === 1;
      throw new Error(`conclusion? ${t}`);
    };
    if (q.type === "MCQ") { const must = q.options.filter((o) => dom.every(pr(o))); return must.length === 1 ? must[0] : `AMBIGUOUS ${must.length}`; }
    if (q.type === "TRUE_FALSE") { const shown = q.stem.match(/we can be sure that: \*\*(.+?)\*\*/)![1]; return dom.every(pr(shown)) === q.answer ? "__OK__" : "__BAD__"; }
    return null;
  },
  "k-give-take": (q) => {
    let m;
    if ((m = q.stem.match(/Box 1 has (\d+) \w+ and Box 2 has (\d+)/))) { const a = Number(m[1]), b = Number(m[2]); let k = 0; while (a - (k + 1) > b + (k + 1)) k++; return k; }
    const ppl = [...q.stem.split("\n")[0].matchAll(/(\w+) has (\d+)/g)].map((x) => [x[1], Number(x[2])] as [string, number]);
    const have = Object.fromEntries(ppl);
    for (const g of q.stem.matchAll(/- (\w+) gives (\d+) \w+ to (\w+)\./g)) { have[g[1]] -= Number(g[2]); have[g[3]] += Number(g[2]); }
    if (/MOST|the most/.test(q.stem)) { const top = Math.max(...Object.values(have)); return Object.keys(have).find((k) => have[k] === top)!; }
    const who = (q.stem.match(/How many \w+ does (\w+) have at the end/) ?? q.stem.match(/At the end, (\w+) has ____/))![1];
    return have[who];
  },
  "k-family": (q) => {
    const m = q.stem.match(/has (\d+) brothers?/)!; const boys = Number(m[1]) + 1;
    const s1 = q.stem.match(/and (\d+) sisters?\./), s2 = q.stem.match(/Each of his sisters has (\d+) sisters?/);
    const girls = s1 ? Number(s1[1]) : Number(s2![1]) + 1;
    if (/How many brothers does|has ____ brothers/.test(q.stem)) return boys;
    return boys + girls;
  },
  "k-queue": (q) => {
    let m;
    if ((m = q.stem.match(/is (\d+)th from the left end and (\d+)th from the right end/))) return Number(m[1]) + Number(m[2]) - 1;
    if ((m = q.stem.match(/(\d+) children stand in a row\. (\w+) is (\d+)th from the left end, and (\w+) is (\d+)th from the right end/))) { const n = Number(m[1]), a = Number(m[3]), b = n - Number(m[5]) + 1; return Math.abs(a - b) - 1; }
    m = q.stem.match(/In a row of (\d+) children[\s\S]*?(\w+) is (\d+) places to the right of (\w+), and \w+ is (\d+)th from the right end/)!;
    const L = Number(m[1]), ap = L - Number(m[5]) + 1; return ap + Number(m[3]);
  },
  "k-points-game": (q) => {
    let m;
    if ((m = q.stem.match(/play (\d+) rounds[\s\S]*?winner gets (\d+) points and the loser loses (\d+) point[\s\S]*?wins (\d+) rounds/))) { const [n, w, l, k] = m.slice(1).map(Number); return k * w - (n - k) * l; }
    m = q.stem.match(/takes (\d+) points from EACH[\s\S]*?in order, are: (.+?)\./)!;
    const each = Number(m[1]), wins = m[2].split(", ");
    const who = (q.stem.match(/How many points does (\w+) have/) ?? q.stem.match(/(\w+) has ____ points/))![1];
    return 100 + wins.reduce((s, w) => s + (w === who ? 2 * each : -each), 0);
  },
  "k-differences": (q) => {
    const first = q.stem.match(/^(.+?) (weighs|is|has|threw the javelin) (₹?[\d,]+)/)!;
    const val: Record<string, number> = { [first[1].toLowerCase()]: N(first[3].replace("₹", "")) };
    for (const m of q.stem.matchAll(/- (.+?) (?:weighs|is|has|threw the javelin) (₹?)(\d+)(?: \w+)? (more than|taller than|farther than|less than|shorter than) (.+?)\./g)) {
      const up = /more|taller|farther/.test(m[4]); val[m[1].toLowerCase()] = val[m[5].toLowerCase()] + (up ? 1 : -1) * Number(m[3]);
    }
    let m;
    if ((m = q.stem.match(/difference between (.+?) and (.+?)(\?| is ____)/))) return Math.abs(val[m[1].toLowerCase()] - val[m[2].toLowerCase()]);
    m = q.stem.match(/How much does (.+?) (measure|have|weigh|throw)\?/) ?? q.stem.match(/\n\n(?:True or false\? |Fill in the blank: )?(.+?): (?:____|\*\*)/);
    return val[m![1].toLowerCase()];
  },
  "k-pair-sums": (q) => {
    let m;
    if ((m = q.stem.match(/total weight of A and B is (\d+) kg\. B weighs (\d+)/))) return Number(m[1]) - Number(m[2]);
    const ab = Number(q.stem.match(/A and B together weigh (\d+)/)![1]), bc = Number(q.stem.match(/B and C together weigh (\d+)/)![1]), ac = Number(q.stem.match(/A and C together weigh (\d+)/)![1]);
    const t = (ab + bc + ac) / 2; const who = (q.stem.match(/How much does (\w) weigh/) ?? q.stem.match(/(\w) weighs ____/))![1];
    return { A: t - bc, B: t - ac, C: t - ab }[who]!;
  },
  "k-swap-equal": (q) => {
    const A = nums(q.stem.match(/Row 1: \*\*(.+?)\*\*/)![1]), B = nums(q.stem.match(/Row 2: \*\*(.+?)\*\*/)![1]);
    const sa = A.reduce((s, x) => s + x, 0), sb = B.reduce((s, x) => s + x, 0);
    const w = A.flatMap((x) => B.filter((y) => sa - x + y === sb - y + x).map((y) => `${x} and ${y}`));
    return w.length === 1 ? w[0] : `AMBIGUOUS ${w}`;
  },
  "k-notes": (q) => {
    const k = Number(q.stem.match(/exactly (\d) notes/)![1]), T = Number(q.stem.match(/(?:make|worth) ₹(\d+)/)![1]);
    const all: number[][] = []; for (let a = 0; a <= k; a++) for (let b = 0; a + b <= k; b++) { const e = k - a - b; if (10 * a + 20 * b + 50 * e === T) all.push([a, b, e]); }
    const desc = (x: number[]) => x.map((n, i) => (n ? `${n} × ₹${[10, 20, 50][i]}` : "")).filter(Boolean).join(" + ");
    if (/exactly TWO kinds/.test(q.stem)) return all.filter((x) => x.filter((n) => n > 0).length === 2).length;
    return all.length === 1 ? desc(all[0]) : `AMBIGUOUS ${all.length}`;
  },
  "k-combos": (q) => {
    let m;
    if ((m = q.stem.match(/There are (\d+) different (\w+) and (\d+) different/))) return Number(m[1]) * Number(m[3]);
    m = q.stem.match(/team of (\d) players from (\d) friends: (.+?)\.(?: (\w+) and (\w+) cannot be in the same team\.)?/)!;
    const size = Number(m[1]); const ppl = m[3].replace(" and ", ", ").split(", ");
    return subsets(ppl, size).filter((t) => !(m![4] && t.includes(m![4]) && t.includes(m![5]))).length;
  },
  "k-matches": (q) => {
    let m;
    if ((m = q.stem.match(/^(\d+) teams are in a pool/))) { const n = Number(m[1]); return (n * (n - 1)) / 2; }
    m = q.stem.match(/(\d+) teams are divided into (\d) pools of (\d) teams/)!;
    const pools = Number(m[2]), n = Number(m[3]);
    const knock = /top (\d) teams of each pool/.test(q.stem) ? pools * Number(q.stem.match(/top (\d) teams/)![1]) - 1 : 1;
    return pools * (n * (n - 1)) / 2 + knock;
  },
  "k-marking": (q) => {
    const plus = Number(q.stem.match(/CORRECT answer gets (\d+) marks/)![1]), minus = Number(q.stem.match(/WRONG answer loses (\d+) mark/)![1]);
    let m;
    if ((m = q.stem.match(/attempts (\d+) questions and gets (\d+) of them wrong/))) { const att = Number(m[1]), w = Number(m[2]); return (att - w) * plus - w * minus; }
    m = q.stem.match(/attempts (\d+) questions and scores (-?\d+)/)!;
    const att = Number(m[1]), sc = Number(m[2]);
    const sol = range(0, att).filter((w) => (att - w) * plus - w * minus === sc); return sol.length === 1 ? sol[0] : "AMBIGUOUS";
  },
  "k-button-ops": (q) => {
    let blue = Number(q.stem.match(/has (\d+) blue balls/)![1]), red = Number(q.stem.match(/and (\d+) red balls/)![1]);
    const R1 = q.stem.match(/RED button removes (\d+) blue balls? and adds (\d+) red/)!, B1 = q.stem.match(/BLUE button removes (\d+) red balls? and adds (\d+) blue/)!;
    for (const b of q.stem.match(/in this order: (.+?)\./)![1].split(", ")) { if (b === "Red") { blue -= Number(R1[1]); red += Number(R1[2]); } else { red -= Number(B1[1]); blue += Number(B1[2]); } }
    return /How many blue|____ blue/.test(q.stem) ? blue : red;
  },
  "k-bus-ops": (q) => {
    let n = Number(q.stem.match(/leaves Mumbai with (\d+)/)![1]);
    for (const m of q.stem.matchAll(/At \w+, (?:1\/(\d) of the passengers get off|(\d+) get off) and (\d+) get on/g)) { const off = m[1] ? n / Number(m[1]) : Number(m[2]); n = n - off + Number(m[3]); }
    return n;
  },
  "k-doubling": (q) => {
    let m;
    if ((m = q.stem.match(/On day (\d+) it covers the WHOLE pond[\s\S]*?(half|a quarter) of the pond/))) return Number(m[1]) - (m[2] === "half" ? 1 : 2);
    m = q.stem.match(/(\d) buyers[\s\S]*?HALF of the chocolates in the shop and then (\d) more\. After the last buyer, (\d+)/)!;
    let x = Number(m[3]); for (let i = 0; i < Number(m[1]); i++) x = 2 * (x + Number(m[2])); return x;
  },
  "k-operator-symbols": (q) => {
    const ev = (s: string) => Function(`return (${s.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")})`)() as number;
    let m;
    if ((m = q.stem.match(/In \*\*(\d+) @ (\d+) < (\d+)\*\*/))) { const bad = ["+", "−", "×", "÷"].filter((o) => !(ev(`${m![1]} ${o} ${m![2]}`) < Number(m![3]))); return bad.length === 1 ? bad[0] : `AMBIGUOUS ${bad}`; }
    const map = Object.fromEntries([...q.stem.matchAll(/"(.)" means "(.)"/g)].map((x) => [x[1], x[2]]));
    const expr = (q.stem.match(/value of \*\*(.+?)\*\*/) ?? q.stem.match(/\n\n(?:True or false\? |Fill in the blank: )?([\d #@$&]+?) = /))![1];
    return ev(expr.replace(/[#@$&]/g, (c) => map[c]));
  },
  "k-code-num": (q) => {
    const ex = [...q.stem.matchAll(/(\d+) is coded as (\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    const ask = Number((q.stem.match(/how is (\d+) coded/) ?? q.stem.match(/(\d+) is coded as ____|(\d+) is coded as \*\*/))!.slice(1).find(Boolean)!);
    const fs: ((n: number) => number)[] = [];
    for (let a = 0; a <= 3; a++) for (let b = -3; b <= 5; b++) for (let c = -3; c <= 3; c++) fs.push((n) => a * n * n + b * n + c);
    fs.push((n) => n ** 3, (n) => n ** 3 + 1, (n) => n ** 3 - 1);
    const p = [...new Set(fs.filter((f) => ex.filter(([n]) => n !== ask).every(([n, v]) => f(n) === v)).map((f) => f(ask)))];
    return p.length === 1 ? p[0] : `AMBIGUOUS ${p.slice(0, 4)}`;
  },
  "k-letter-series": (q) => {
    const t = bold(q.stem)[0].split(", ").filter((x) => x !== "?");
    const idx = (ch: string) => ch.charCodeAt(0) - 65, L = (i: number) => String.fromCharCode(65 + (((i % 26) + 26) % 26));
    if (t[0].length === 2) { const a = t.map((x) => idx(x[0])), b = t.map((x) => idx(x[1])); return L(2 * a[a.length - 1] - a[a.length - 2]) + L(2 * b[b.length - 1] - b[b.length - 2]); }
    const v = t.map(idx); const d1 = v[1] - v[0], d2 = v[2] - v[1];
    const grow = d2 - d1;
    const next = v[v.length - 1] + (v[v.length - 1] - v[v.length - 2]) + grow;
    return L(next);
  },
  "k-symbol-sum": (q) => {
    const eqs = [...q.stem.matchAll(/- \*\*(.+?) = (\d+)\*\*/g)].map((m) => [m[1], Number(m[2])] as [string, number]);
    const sols: Record<string, number>[] = [];
    for (let T = 0; T <= 20; T++) for (let C = 0; C <= 20; C++) for (let Sq = 0; Sq <= 20; Sq++) {
      const v: Record<string, number> = { "▲": T, "●": C, "■": Sq };
      if (eqs.every(([e, r]) => Function(`return ${e.replace(/[▲●■]/g, (s) => String(v[s])).replace(/−/g, "-")}`)() === r)) sols.push(v);
    }
    const ask = q.stem.match(/value of (.)\?|\n(?:Fill in the blank: |True or false\? )?(.) = /)!; const s = ask[1] ?? ask[2];
    const p = [...new Set(sols.map((v) => v[s]))]; return p.length === 1 ? p[0] : `AMBIGUOUS ${p}`;
  },
  "k-day-reason": (q) => {
    const REL: Record<string, number> = { "the day before yesterday": -2, yesterday: -1, today: 0, tomorrow: 1, "the day after tomorrow": 2 };
    const day = (i: number) => DAYS[((i % 7) + 7) % 7];
    let m;
    if ((m = q.stem.match(/^(The day before yesterday|Yesterday|Tomorrow|The day after tomorrow|Today) (?:was|is) (\w+)\./))) {
      const o1 = REL[m[1].toLowerCase()], d0 = DAYS.indexOf(m[2]) - o1;
      const a = q.stem.match(/(\d+) days after (the day before yesterday|yesterday|tomorrow|the day after tomorrow|today)/);
      if (a) return day(d0 + REL[a[2]] + Number(a[1]));
      const b = q.stem.match(/Which day of the week (?:was|is) (the day before yesterday|yesterday|tomorrow|the day after tomorrow|today)\?|\n(?:Fill in the blank: |True or false\? )(The day before yesterday|Yesterday|Tomorrow|The day after tomorrow|Today) (?:was|is) /)!;
      return day(d0 + REL[(b[1] ?? b[2]).toLowerCase()]);
    }
    m = q.stem.match(/trip on a (\w+)[\s\S]*?The (\d+)th day/) ?? q.stem.match(/trip on a (\w+)[\s\S]*?(\d+)th day of his trip/);
    return day(DAYS.indexOf(m![1]) + Number(m![2]) - 1);
  },
  "k-duration": (q) => {
    let m;
    if ((m = q.stem.match(/starts homework at (\d+:\d+ [AP]M)\. Maths takes (\d+) minutes and then reading takes (\d+)/))) return time12(parseTime(m[1]) + Number(m[2]) + Number(m[3]));
    if ((m = q.stem.match(/takes (\d+) minutes to reach school\. \w+ reaches school (\d+) minutes after \w+\. \w+ reaches at (\d+:\d+ [AP]M)/))) return time12(parseTime(m[3]) - Number(m[2]) - Number(m[1]));
    if ((m = q.stem.match(/rings every (\d+) hours\. It rings at (\d+:\d+ [AP]M)[\s\S]*?to (\d+:\d+ [AP]M)/))) return Math.floor((parseTime(m[3]) - parseTime(m[2])) / 60 / Number(m[1])) + 1;
    m = q.stem.match(/stays ON for (\d+) minutes, then OFF for (\d+) minutes[\s\S]*?minute (\d+)/)!;
    const on = Number(m[1]), cyc = on + Number(m[2]); return Number(m[3]) % cyc < on ? "ON" : "OFF";
  },
  "k-speed-rate": (q) => {
    const r = [...q.stem.matchAll(/(\w+) writes (\d+) pages in (\d+) minutes/g)].map((m) => [m[1], Number(m[2]) / Number(m[3])] as [string, number]);
    if (/FASTEST|the fastest/.test(q.stem)) { const best = Math.max(...r.map((x) => x[1])); return r.find((x) => x[1] === best)![0]; }
    return Math.round(r.reduce((s, [, v]) => s + v * 120, 0) * 1e6) / 1e6;
  },
  "k-units": (q) => {
    const k = /\d (?:m|km) \d+ (?:cm)\b|\bcm\b/.test(q.stem) && !/ km /.test(q.stem) ? 100 : 1000;
    let m;
    if ((m = q.stem.match(/How many \w+ are there in (\d+) \w+ (\d+) \w+\?|(\d+) \w+ (\d+) \w+ = ____/))) return Number(m[1] ?? m[3]) * k + Number(m[2] ?? m[4]);
    if (/What is the total|The total is ____/.test(q.stem)) return [...q.stem.matchAll(/(\d+) (?:kg|L|m|km) (\d+) (?:g|mL|cm|m)\b/g)].reduce((s, x) => s + Number(x[1]) * k + Number(x[2]), 0);
    if (q.type === "MCQ") { const bad = q.options.filter((o) => { const x = o.match(/(\d+) \w+ (\d+) \w+ = ([\d,]+)/)!; return Number(x[1]) * k + Number(x[2]) !== N(x[3]); }); return bad.length === 1 ? bad[0] : `AMBIGUOUS ${bad.length}`; }
    return null;
  },
  "k-round-up": (q) => { const m = q.stem.match(/There are (\d+) [\s\S]*?\. There are (\d+) /)!; return Math.ceil(Number(m[1]) / Number(m[2])); },
  "k-balance": (q) => {
    const a = q.stem.match(/(\d+) circles? balances? (\d+) squares?/)!, b = q.stem.match(/1 square balances (\d+) triangles/)!, n = Number((q.stem.match(/balance (\d+) circles\?/) ?? q.stem.match(/(\d+) circles balance ____/))![1]);
    return (n * Number(a[2]) * Number(b[1])) / Number(a[1]);
  },
  "k-fake-coin": (q) => {
    const n = Number(q.stem.match(/There are (\d+) balls/)![1]);
    if (/can still be the odd one/.test(q.stem)) return Math.ceil(n / 3);
    let w = 0; while (3 ** w < n) w++; return w;
  },
  "k-pour": (q) => {
    let m;
    if ((m = q.stem.match(/exactly 5 litres, 3 litres and 1 litre[\s\S]*?exactly (\d+) litres/))) { const X = Number(m[1]); for (let k = 1; ; k++) { const ok = range(0, k).some((a) => range(0, k - a).some((b) => 5 * a + 3 * b + (k - a - b) === X)); if (ok) return k; } }
    const L = Number(q.stem.match(/has (\d+) litres/)![1]);
    if ((m = q.stem.match(/Empty bottles of (\d+) litres each are filled/))) return L % Number(m[1]);
    m = q.stem.match(/There are (\d+) empty bottles of (\d+) litres and (\d+) empty bottles of (\d+) litre/)!;
    let w = L; const [na, a, nb, b] = m.slice(1).map(Number); const ua = Math.min(na, Math.floor(w / a)); w -= ua * a; const ub = Math.min(nb, Math.floor(w / b)); return w - ub * b;
  },
  "k-cuts": (q) => {
    let m;
    if ((m = q.stem.match(/A (\d+)-metre piece of cloth is cut into pieces that are (\d+) metres? long/))) return Number(m[1]) / Number(m[2]) - 1;
    if ((m = q.stem.match(/straight (\d+)-metre road, every (\d+) metres/))) return Number(m[1]) / Number(m[2]) + 1;
    m = q.stem.match(/takes (\d+) minutes to make one cut[\s\S]*?into (\d+) pieces/)!;
    const t = Number(m[1]), p = Number(m[2]); return (p - 1) * t + (p - 2);
  },
  "k-snail": (q) => {
    const m = q.stem.match(/forward (\d+) cm in 1 minute, and then slides back (\d+) cm[\s\S]*?leaf (\d+) cm ahead/)!;
    const [u, v, H] = m.slice(1).map(Number); let pos = 0, t = 0; for (;;) { t++; pos += u; if (pos >= H) return t; t++; pos -= v; }
  },
  "k-direction-walk": (q) => {
    let x = 0, y = 0; const V: Record<string, [number, number]> = { North: [0, 1], East: [1, 0], South: [0, -1], West: [-1, 0] };
    for (const m of q.stem.matchAll(/- (\d+) km (North|East|South|West)/g)) { x += V[m[2]][0] * Number(m[1]); y += V[m[2]][1] * Number(m[1]); }
    if (/In which direction|to the ____ of home/.test(q.stem)) return `${y > 0 ? "North" : y < 0 ? "South" : ""}${x && y ? "-" : ""}${x > 0 ? "East" : x < 0 ? "West" : ""}`;
    return Math.abs(x) + Math.abs(y);
  },
  "k-direction-relative": (q) => {
    const P: Record<string, [number, number]> = {};
    const V: Record<string, [number, number]> = { north: [0, 1], east: [1, 0], south: [0, -1], west: [-1, 0] };
    const clues = [...q.stem.matchAll(/Village (\w) is (\d) km (\w+) of village (\w)/g)];
    P[clues[0][4]] = [0, 0];
    for (let pass = 0; pass < 5; pass++) for (const c of clues) if (P[c[4]] && !P[c[1]]) P[c[1]] = [P[c[4]][0] + V[c[3]][0] * Number(c[2]), P[c[4]][1] + V[c[3]][1] * Number(c[2])];
    const m = (q.stem.match(/direction is village (\w) from village (\w)/) ?? q.stem.match(/Village (\w) is to the ____ of village (\w)/))!;
    const dx = P[m[1]][0] - P[m[2]][0], dy = P[m[1]][1] - P[m[2]][1];
    return `${dy > 0 ? "North" : "South"}-${dx > 0 ? "East" : "West"}`;
  },
  "k-grid-paths": (q) => {
    const f = q.figure; const R2 = f.rows, C = f.cols; const rock = new Set(f.items.filter((i: any) => i.icon === "🪨").map((i: any) => `${i.r},${i.c}`));
    const s = f.items.find((i: any) => i.icon === "🐇"), e = f.items.find((i: any) => i.icon === "🥕");
    const memo = new Map<string, number>();
    const ways = (r: number, c: number): number => { if (r < 0 || c >= C || rock.has(`${r},${c}`)) return 0; if (r === e.r && c === e.c) return 1; const k = `${r},${c}`; if (!memo.has(k)) memo.set(k, ways(r - 1, c) + ways(r, c + 1)); return memo.get(k)!; };
    void R2; return ways(s.r, s.c);
  },
  "k-grid-max": (q) => {
    const f = q.figure; const C = f.cols; const car = new Set(f.items.filter((i: any) => i.icon === "🥕").map((i: any) => `${i.r},${i.c}`));
    const s = f.items.find((i: any) => i.icon === "🐇"), e = f.items.find((i: any) => i.icon === "🏁");
    const best = (r: number, c: number): number => { if (r < 0 || c >= C) return -1e9; const here = car.has(`${r},${c}`) ? 1 : 0; if (r === e.r && c === e.c) return here; return here + Math.max(best(r - 1, c), best(r, c + 1)); };
    return best(s.r, s.c);
  },
  "k-table": (q) => {
    const rows = q.stem.split("\n").filter((l) => /^\| [A-D] \|/.test(l)).map((l) => l.split("|").map((x) => x.trim()).filter(Boolean));
    const tot = rows.map((r) => r.slice(1).map(Number).reduce((s, x) => s + x, 0));
    let m;
    if ((m = q.stem.match(/In how many subjects did (\w) score MORE than (\w)|(\w) scored more than (\w) in ____/))) { const a = rows.find((r) => r[0] === (m![1] ?? m![3]))!, b = rows.find((r) => r[0] === (m![2] ?? m![4]))!; return a.slice(1).filter((x, i) => Number(x) > Number(b[i + 1])).length; }
    if (/HIGHEST total|has the highest total/.test(q.stem)) return rows[tot.indexOf(Math.max(...tot))][0];
    return Math.max(...tot) - Math.min(...tot);
  },
  "k-pictograph": (q) => {
    const f = q.figure; const v: number[] = f.counts.map((x: number) => x * f.per);
    let m;
    if ((m = q.stem.match(/show for (.+?)\?|For (.+?) it shows ____/))) return v[f.labels.indexOf(m[1] ?? m[2])];
    if ((m = q.stem.match(/How many more does (.+?) have than (.+?)\?/))) return v[f.labels.indexOf(m[1])] - v[f.labels.indexOf(m[2])];
    if (/difference is ____/.test(q.stem)) return null;
    return v.reduce((a, b) => a + b, 0);
  },
  "k-clock-angle": (q) => {
    const m = q.stem.match(/shows (\d+):(\d+)/)!; const h = Number(m[1]) % 12, mi = Number(m[2]);
    let a = Math.abs(30 * h + 0.5 * mi - 6 * mi); if (a > 180) a = 360 - a; return a;
  },
  "k-mixture": (q) => {
    let m;
    if ((m = q.stem.match(/ratio (\d+) : (\d+)\. There are (\d+) litres of milk/))) return (Number(m[3]) / Number(m[1])) * Number(m[2]);
    m = q.stem.match(/has (\d+) litres of milk and water in the ratio (\d+) : (\d+)[\s\S]*?(?:becomes|milk to water) (\d+) : (\d+)/)!;
    const T = Number(m[1]), a = Number(m[2]), b = Number(m[3]); const milk = (T * a) / (a + b), water = T - milk; return (milk * Number(m[5])) / Number(m[4]) - water;
  },
  "k-unitary": (q) => {
    let m;
    if ((m = q.stem.match(/(\d+) notebooks cost ₹(\d+)\.[\s\S]*?(\d+) notebooks cost/))) return (Number(m[2]) / Number(m[1])) * Number(m[3]);
    m = q.stem.match(/(\d+) painters[\s\S]*?in (\d+) days[\s\S]*?(\d+) such painters|(\d+) painters[\s\S]*?in (\d+) days[\s\S]*?(\d+) painters would take/)!;
    return (Number(m[1] ?? m[4]) * Number(m[2] ?? m[5])) / Number(m[3] ?? m[6]);
  },
  "k-hcf-lcm": (q) => {
    let m;
    if ((m = q.stem.match(/has (\d+) chocolates and (\d+) toys/) ?? q.stem.match(/measuring (\d+) cm and (\d+) cm/))) return gcd(Number(m[1]), Number(m[2]));
    m = q.stem.match(/every (\d+) minutes and the other every (\d+) minutes/)!;
    const a = Number(m[1]), b = Number(m[2]); return (a * b) / gcd(a, b);
  },
  "k-divisors": (q) => {
    let m;
    if ((m = q.stem.match(/pens for exactly ₹(\d+)/))) { if (q.type !== "MCQ") return null; const P = Number(m[1]); const bad = q.options.filter((o) => P % N(o) !== 0); return bad.length === 1 ? bad[0] : `AMBIGUOUS ${bad}`; }
    const n = Number(q.stem.match(/^(\d+) soldiers/)![1]); return range(2, n / 2).filter((f) => n % f === 0 && n / f >= 2).length;
  },
  "k-primes": (q) => {
    let m;
    if ((m = q.stem.match(/numbers from (\d+) to (\d+)/))) return range(Number(m[1]), Number(m[2])).filter(prime).length;
    if (q.type !== "MCQ") return null;
    const P1 = [2, 3, 5, 7];
    if (/multiplying two DIFFERENT/.test(q.stem)) { const ok = q.options.filter((o) => P1.some((p) => P1.some((r) => r > p && p * r === N(o)))); return ok.length === 1 ? ok[0] : `AMBIGUOUS ${ok}`; }
    const sums = new Set<number>(); for (let k = 2; k <= 4; k++) for (const s of subsets(P1, k)) sums.add(s.reduce((a, b) => a + b, 0));
    const bad = q.options.filter((o) => !sums.has(N(o))); return bad.length === 1 ? bad[0] : `AMBIGUOUS ${bad}`;
  },
  "k-square-cube": (q) => {
    let m;
    if ((m = q.stem.match(/make a square of (\d+) × \d+ = \d+ tiles[\s\S]*?square of side (\d+)/))) { if (q.figure.cells.length !== Number(m[1]) ** 2) return "BAD FIGURE"; return Number(m[2]) ** 2 - Number(m[1]) ** 2; }
    if ((m = q.stem.match(/whole numbers from (\d+) to (\d+)/))) return range(Number(m[1]), Number(m[2])).filter(square).length;
    if ((m = q.stem.match(/square of a multiple of (\d+)/))) { const k = Number(m[1]); return range(100, 999).filter((x) => square(x) && Math.sqrt(x) % k === 0).pop()!; }
    m = q.stem.match(/(\d+) × k is a perfect (cube|square)/)!; const n = Number(m[1]);
    for (let k = 1; ; k++) if (m[2] === "cube" ? cube(n * k) : square(n * k)) return k;
  },
  "k-powers": (q) => {
    const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
    const val = (t: string) => { const m = t.match(/^(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/)!; return Number(m[1]) ** Number([...m[2]].map((c) => SUP.indexOf(c)).join("")); };
    if (/= (\d+)ⁿ/.test(q.stem)) { const ts = q.stem.match(/^(\S+) × (\S+) ÷ (\S+) =/)!; const e = (t: string) => Number([...t.match(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/)![0]].map((c) => SUP.indexOf(c)).join("")); return e(ts[1]) + e(ts[2]) - e(ts[3]); }
    const terms = bold(q.stem)[0].split(", ");
    const v = terms.map(val); const want = /LARGEST|largest/.test(q.stem) ? Math.max(...v) : Math.min(...v);
    return terms[v.indexOf(want)];
  },
  "k-base-convert": (q) => {
    const base = /binary/.test(q.stem) ? 2 : 3;
    let m;
    if ((m = q.stem.match(/write the number (\d+) in/))) return Number(m[1]).toString(base);
    m = q.stem.match(/as \*\*(\d+)\*\*/)!; return parseInt(m[1], base);
  },
  "k-decimal-order": (q) => {
    const v = bold(q.stem)[0].split(", ").map(Number).sort((a, b) => a - b);
    if (/SMALLEST|smallest/.test(q.stem)) return String(v[0]);
    if (/MIDDLE|middle/.test(q.stem)) return String(v[Math.floor(v.length / 2)]);
    return String(v[v.length - 2]);
  },
  "k-decimal-build": (q) => {
    const ds = nums(q.stem.match(/EVERY digit (.+?) exactly once/)![1]);
    const all: number[] = [];
    for (const p of permsOf(ds)) for (let k = 1; k < p.length; k++) { if (p[0] === 0 && k > 1) continue; all.push(Number(`${p.slice(0, k).join("")}.${p.slice(k).join("")}`)); }
    const m = q.stem.match(/less than (\d+)/);
    return String(m ? Math.max(...all.filter((x) => x < Number(m[1]))) : Math.max(...all));
  },
  "k-fraction-order": (q) => {
    const s = [...q.stem.matchAll(/(\w+): (\d+)\/(\d+)/g)].map((m) => [m[1], Number(m[2]) / Number(m[3])] as [string, number]);
    const o = [...s].sort((a, b) => a[1] - b[1]);
    return /MIDDLE|middle/.test(q.stem) ? o[1][0] : /BEST|best/.test(q.stem) ? o[2][0] : o[0][0];
  },
  "k-fraction-of": (q) => {
    let m;
    if ((m = q.stem.match(/\((\d)\/4 \+ 1\/(\d)\) hour/))) return (60 * Number(m[1])) / 4 + 60 / Number(m[2]);
    if ((m = q.stem.match(/Half of (\d+) \+ half of (\d+)/))) return Number(m[1]) / 2 + Number(m[2]) / 2;
    if ((m = q.stem.match(/class of (\d+) students, (\d)\/(\d) are boys[\s\S]*?(\d)\/(\d) of the girls/))) { const [n, a, b, c, d] = m.slice(1).map(Number); return ((n - (n * a) / b) * c) / d; }
    m = q.stem.match(/has (\d+) chocolates[\s\S]*?keeps 1\/(\d)[\s\S]*?gives 1\/(\d) of the REMAINING/)!;
    const t = Number(m[1]); const rest = t - t / Number(m[2]); return (rest - rest / Number(m[3])) / 2;
  },
  "k-fraction-shaded": (q) => {
    const f = q.figure; const g = gcd(f.shaded, f.parts); const g2 = gcd(f.parts - f.shaded, f.parts);
    if (/NOT shaded/.test(q.stem)) return `${(f.parts - f.shaded) / g2}/${f.parts / g2}`.replace(/^(\d+)\/1$/, "$1");
    if (/simplest form/.test(q.stem)) return `${f.shaded / g}/${f.parts / g}`;
    return q.type === "FILL_BLANK" ? null : `${f.shaded}/${f.parts}`;
  },
  "k-int-ops": (q) => {
    let m;
    if ((m = q.stem.match(/temperature in Leh was (-?\d+)°C\. By noon it rose by (\d+)°C, and by midnight it fell by (\d+)°C/))) return Number(m[1]) + Number(m[2]) - Number(m[3]);
    return [...q.stem.match(/buys items costing (.+?)\./)![1].matchAll(/₹(\d+)/g)].map((x) => Number(x[1])).reduce((s, p) => s + (p > 500 ? 5 : p > 100 ? 2 : -3), 0);
  },
  "k-expand": (q) => {
    let m;
    if ((m = q.stem.match(/What is (\d+) × (\d+)\?|(\d+) × (\d+) = ____/))) return Number(m[1] ?? m[3]) * Number(m[2] ?? m[4]);
    m = q.stem.match(/\((\d+)² − 1\) coins\. He shares all of them equally among (\d+)/)!; return (Number(m[1]) ** 2 - 1) / Number(m[2]);
  },
  "k-number-pyramid": (q) => {
    const row = q.stem.match(/bottom row is (.+?) and the top number is (\d+)/)!; const cells = row[1].split(", "), top = Number(row[2]);
    const sols = range(0, 200).filter((x) => { let r2 = cells.map((c) => (c === "?" ? x : Number(c))); while (r2.length > 1) r2 = r2.slice(1).map((v, i) => v + r2[i]); return r2[0] === top; });
    return sols.length === 1 ? sols[0] : `AMBIGUOUS ${sols}`;
  },
  "k-magic-grid": (q) => {
    const S2 = Number(q.stem.match(/add up to (\d+)/)![1]);
    const rows = q.stem.split("\n").filter((l) => /^\| /.test(l)).map((l) => l.split("|").map((x) => x.trim()).filter(Boolean));
    const miss = rows.map((r) => S2 - r.filter((x) => /^\d+$/.test(x)).reduce((s, x) => s + Number(x), 0));
    if (/"\?"/.test(q.stem)) return miss[rows.findIndex((r) => r.includes("?"))];
    return miss.reduce((a, b) => a + b, 0);
  },
  "k-perimeter": (q) => {
    let m;
    if ((m = q.stem.match(/field is (\d+) m long and (\d+) m wide/))) return 2 * (Number(m[1]) + Number(m[2]));
    if ((m = q.stem.match(/sides of the SAME length, (\d+) cm/))) return Number(m[1]);
    if ((m = q.stem.match(/square sheet has a side of (\d+) cm\. It is cut in half/))) { const s = Number(m[1]); return 2 * (s + s / 2); }
    m = q.stem.match(/side of (\d+) cm\. Square photographs of side (\d+) cm/)!; return (Math.floor(Number(m[1]) / Number(m[2]))) ** 2;
  },
  "k-angle-sum": (q) => {
    const k = nums(q.stem.split("x")[0]).filter((x) => x >= 10);
    const tot = /straight angle|triangle/.test(q.stem) ? 180 : 360;
    return tot - k.reduce((a, b) => a + b, 0);
  },
  "k-vert-angles": (q) => {
    const m = q.stem.match(/\((\d+)x − (\d+)\)° and the angle VERTICALLY OPPOSITE to it is \((\d+)x \+ (\d+)\)°/)!;
    const [a, p, b, c] = m.slice(1).map(Number); const x = (p + c) / (a - b);
    return /NEXT to|next to them/.test(q.stem) ? 180 - (a * x - p) : x;
  },
  "k-triangle-type": (q) => {
    let m;
    if ((m = q.stem.match(/perimeter of (\d+) cm/))) { const P = Number(m[1]); return range(1, P).filter((a) => P - 2 * a >= 1 && P - 2 * a < 2 * a).length; }
    let s: number[];
    if ((m = q.stem.match(/sides of (\d+) cm, (\d+) cm, (\d+) cm/))) s = m.slice(1).map(Number);
    else { const a = q.stem.match(/angles of a triangle are (\d+)° and (\d+)°/)!; const t = [Number(a[1]), Number(a[2]), 180 - Number(a[1]) - Number(a[2])]; s = t; }
    const u = new Set(s).size; return u === 1 ? "equilateral" : u === 2 ? "isosceles (not equilateral)" : "scalene";
  },
  "k-quad-props": (q) => {
    // facts, written separately
    const F: Record<string, (x: string) => boolean> = {
      "both pairs of opposite sides parallel": (x) => ["square", "rectangle", "rhombus", "parallelogram"].includes(x),
      "all four sides equal": (x) => ["square", "rhombus"].includes(x),
      "all four angles 90°": (x) => ["square", "rectangle"].includes(x),
      "diagonals that bisect each other": (x) => !["trapezium", "kite"].includes(x),
      "diagonals of equal length": (x) => ["square", "rectangle"].includes(x),
      "diagonals that cross at right angles": (x) => ["square", "rhombus", "kite"].includes(x),
      "exactly one pair of parallel sides": (x) => x === "trapezium",
      "two pairs of equal sides next to each other": (x) => ["kite", "square", "rhombus"].includes(x),
    };
    const prop = Object.keys(F).find((p) => q.stem.includes(p))!;
    if ((q.stem.match(/^Shapes: (.+?)\./))) { const set = q.stem.match(/^Shapes: (.+?)\./)![1].replace(" and ", ", ").split(", "); return set.filter(F[prop]).length; }
    if (q.type !== "MCQ") return null; const ok = q.options.filter(F[prop]); return ok.length === 1 ? ok[0] : `AMBIGUOUS ${ok}`;
  },
  "k-placements": (q) => {
    let m;
    if ((m = q.stem.match(/A (\d) by \d grid is drawn/))) { const n = Number(m[1]); return range(1, n).reduce((s, k) => s + (n - k + 1) ** 2, 0); }
    m = q.stem.match(/block of (\d) rows? × (\d) columns is placed on a grid of (\d) rows × (\d) columns/)!;
    const [a, b, R2, C] = m.slice(1).map(Number); const one = (R2 - a + 1) * (C - b + 1);
    const rot = /may also be turned/.test(q.stem) && a !== b && b <= R2 && a <= C ? (R2 - b + 1) * (C - a + 1) : 0; return one + rot;
  },
  "k-solid-facts": (q) => {
    const T: Record<string, [number, number, number]> = { cube: [6, 12, 8], cuboid: [6, 12, 8], "triangular prism": [5, 9, 6], "square pyramid": [5, 8, 5], cylinder: [3, 2, 0], cone: [2, 1, 1], sphere: [1, 0, 0] };
    const w = /faces/.test(q.stem.split("\n\n").slice(1).join(" ")) ? 0 : /edges/.test(q.stem.split("\n\n").slice(1).join(" ")) ? 1 : 2;
    let m;
    if ((m = q.stem.match(/has a (.+?) and a (.+?)\./))) return T[m[1]][w] + T[m[2]][w];
    if ((m = q.stem.match(/^Think of a (.+?)\./))) return T[m[1]][w];
    if (q.type !== "MCQ") return null;
    const v = Number(q.stem.match(/EXACTLY (\d+)|exactly (\d+)/)!.slice(1).find(Boolean)); const ok = q.options.filter((o) => T[o][w] === v); return ok.length === 1 ? ok[0] : `AMBIGUOUS ${ok}`;
  },
  "k-cube-stack": (q) => {
    const H = q.stem.split("\n").filter((l) => /^\| /.test(l)).map((l) => l.split("|").map((x) => x.trim()).filter(Boolean).map(Number));
    const R2 = H.length, C = H[0].length, tot = H.flat().reduce((a, b) => a + b, 0), top = Math.max(...H.flat());
    if (/How many cubes are there in all|cubes in all\./.test(q.stem)) return tot;
    if (/MORE cubes|more cubes are needed/.test(q.stem)) return R2 * C * top - tot;
    let hid = 0;
    for (let r = 0; r < R2; r++) for (let c = 0; c < C; c++) for (let y = 0; y < H[r][c]; y++) { const seenT = y === H[r][c] - 1, seenF = H.slice(r + 1).every((row) => row[c] <= y), seenR = H[r].slice(c + 1).every((h) => h <= y); if (!seenT && !seenF && !seenR) hid++; }
    return hid;
  },
  "k-cube-net": (q) => {
    const opp = netOpposites(q.figure.rows);
    if (/pair of numbers will be on OPPOSITE|are on opposite faces/.test(q.stem) && q.type === "MCQ") { const ok = q.options.filter((o) => { const [a, b] = o.split(" and "); return opp.get(a) === b; }); return ok.length === 1 ? ok[0] : `AMBIGUOUS ${ok}`; }
    const m = q.stem.match(/OPPOSITE face (\w)\?|opposite face (\w)\./); if (!m) return null; return opp.get(m[1] ?? m[2]) ?? "NONE";
  },
  "k-dice": (q) => {
    let m;
    if ((m = q.stem.match(/The top face shows (\d)/))) return 7 - Number(m[1]);
    if ((m = q.stem.match(/shows (\d) on top, (\d) at the front and (\d) on the right/))) return 21 - Number(m[1]) - Number(m[2]) - Number(m[3]);
    m = q.stem.match(/starting from (\d+)[\s\S]*?opposite (\d+)\?|starting from (\d+)[\s\S]*?The number opposite (\d+)/)!;
    const s = Number(m[1] ?? m[3]), x = Number(m[2] ?? m[4]); return 2 * s + 10 - x;
  },
  "k-mirror-letters": (q) => {
    const V = new Set("AHIMOTUVWXY"), Hh = new Set("BCDEHIKOX");
    if (/Which letter looks EXACTLY the same/.test(q.stem) || /looks the same in the mirror\./.test(q.stem)) { if (q.type !== "MCQ") return null; const ok = q.options.filter((o) => V.has(o)); return ok.length === 1 ? ok[0] : `AMBIGUOUS ${ok}`; }
    const L = bold(q.stem)[0].split(", ");
    if (/VERTICAL line of symmetry|look the same in an upright mirror/.test(q.stem)) return L.filter((x) => V.has(x)).length;
    if (/NO line of symmetry|no line of symmetry/.test(q.stem)) return L.filter((x) => !V.has(x) && !Hh.has(x)).length;
    return L.filter((x) => V.has(x) && Hh.has(x)).length;
  },
  "k-sym-lines": (q) => {
    const T: [RegExp, number][] = [[/regular hexagon/, 6], [/regular pentagon/, 5], [/rectangle \(not a square\)/, 2], [/rhombus \(not a square\)/, 2], [/equilateral triangle/, 3], [/isosceles triangle/, 1], [/scalene triangle/, 0], [/semicircle/, 1], [/square/, 4]];
    const one = (s: string) => T.find(([re]) => re.test(s))![1];
    const four = q.stem.match(/Four paper cut-outs: (.+?)\.\n/);
    if (four) return four[1].split(/, a | and a |^a /).filter(Boolean).reduce((s, x) => s + one(x), 0);
    return one(q.stem.match(/cut-out is a (.+?)\./)![1]);
  },
  "k-fold-punch": (q) => { const f = Number(q.stem.match(/folded in half (\d) time/)![1]); const p = /one hole is/.test(q.stem) ? 1 : Number(q.stem.match(/(\d) holes are punched/)![1]); return p * 2 ** f; },
  "k-rot-sym": (q) => { const n = { "an equilateral triangle": 3, "a square": 4, "a regular pentagon": 5, "a regular hexagon": 6, "a regular octagon": 8 }[q.stem.match(/cut-out of (an? [\w ]+?) is turned/)![1]]!; return /How many times|looks the same ____ times/.test(q.stem) ? n : 360 / n; },
  "k-rotate-arrow": (q) => {
    const D = ["up", "right", "down", "left"]; let d = q.figure.dir;
    const turns = q.stem.match(/turned about its centre: first (.+?)\./)![1].split(", then ");
    for (const t of turns) { const k = /half/.test(t) ? 2 : /three quarter/.test(t) ? 3 : 1; d = (d + (/anticlockwise/.test(t) ? -k : k) + 8) % 4; }
    return D[d];
  },
  "k-solid-edges": (q) => (/OTHER edges of the cuboid are parallel|other edges are parallel/.test(q.stem) ? 3 : /MEET this edge|meet it at its ends/.test(q.stem) ? 4 : /cuboid/.test(q.stem) ? 18 : 6),
  "k-cube-corners": (q) => {
    let m;
    if ((m = q.stem.match(/^(\d+) cubes are joined face to face in a straight row\. A dot/))) return 4 * (Number(m[1]) + 1);
    if ((m = q.stem.match(/2 cubes wide and (\d+) cubes long/))) return 2 * 3 * (Number(m[1]) + 1);
    m = q.stem.match(/^(\d+) cubes are joined face to face in a straight row and placed on a table/)!; return 3 * Number(m[1]) + 2;
  },
  "k-ruler": (q) => {
    const fr = q.figure.kind === "sequence" ? q.figure.frames : [q.figure];
    const L = fr.map((f: any) => f.length);
    if (L.length === 1) return L[0];
    return /combined length/.test(q.stem) ? L[0] + L[1] : Math.abs(L[0] - L[1]);
  },
  "k-turn-angle": (q) => {
    let m;
    if ((m = q.stem.match(/faces (\w+) and turns (clockwise|anticlockwise) until \w+ faces (\w+)/))) { const s = DIR4.indexOf(m[1]), e = DIR4.indexOf(m[3]); const qn = ((m[2] === "clockwise" ? e - s : s - e) + 4) % 4; return /fraction|of a full turn/.test(q.stem) ? ["", "1/4", "1/2", "3/4"][qn] : qn * 90; }
    m = q.stem.match(/faces (\w+)\. \w+ turns (\d+)° clockwise, and then (\d+)° anticlockwise/)!;
    return DIR4[(DIR4.indexOf(m[1]) + (Number(m[2]) - Number(m[3])) / 90 + 8) % 4];
  },
  "k-tiles": (q) => {
    let m;
    if ((m = q.stem.match(/floor is (\d+) m long and (\d+) m wide[\s\S]*?(?:square tiles of side (\d+) m|rectangular tiles (\d+) m by (\d+) m)/))) { const W = Number(m[1]), H = Number(m[2]), a = Number(m[3] ?? m[4]), b = Number(m[3] ?? m[5]); return (W / a) * (H / b); }
    m = q.stem.match(/^(\d) identical square paper sheets, each of side (\d+) cm/)!; const k = Number(m[1]), s = Number(m[2]); return 2 * (k * s + s);
  },
  "k-ratio-share": (q) => {
    let m;
    if (q.figure?.kind === "icons") { const b = q.figure.items.filter((i: any) => i.icon === "🔵").length, r2 = q.figure.items.filter((i: any) => i.icon === "🔴").length; const [x, y] = /red counters to ALL|Red : all/.test(q.stem) ? [r2, b + r2] : [b, r2]; const g = gcd(x, y); return `${x / g} : ${y / g}`; }
    if ((m = q.stem.match(/share ₹(\d+) in the ratio (\d+) : (\d+)/))) return (Number(m[1]) / (Number(m[2]) + Number(m[3]))) * Number(m[3]);
    if ((m = q.stem.match(/ages of (\w+), (\w+) and (\w+) are in the ratio (\d+) : (\d+) : (\d+)\. The sum of their ages is (\d+)/))) { const r = [m[4], m[5], m[6]].map(Number); const who = (q.stem.match(/How old is (\w+)\?/) ?? q.stem.match(/(\w+) is ____ years old/))![1]; return (Number(m[7]) / r.reduce((a, b) => a + b, 0)) * r[[m[1], m[2], m[3]].indexOf(who)]; }
    m = q.stem.match(/ratio (\d+) : (\d+)\. \w+ is (\d+) years older[\s\S]*?after (\d+) years/i)!;
    const [a, b, dif, y] = m.slice(1).map(Number); const k = dif / (b - a); const A = a * k + y, B = b * k + y; const g = gcd(A, B); return `${A / g} : ${B / g}`;
  },
  "k-mirror-grid": (q) => {
    if (q.type !== "MCQ" || !q.optionFigures) return null;
    const grid = (f: any) => { const g = Array.from({ length: f.n }, () => Array(f.n).fill(".")); for (const [r, c, col] of f.cells) g[r][c] = col === "orange" ? "o" : "#"; return g.map((r) => r.join("")); };
    const src = grid(q.figure); const want = q.figure.mirror === "right" ? src.map((r) => [...r].reverse().join("")) : [...src].reverse();
    const ok = q.optionFigures.map((f, i) => [i, grid(f).join("/") === want.join("/")] as const).filter(([, y]) => y);
    return ok.length === 1 ? q.options[ok[0][0]] : `AMBIGUOUS ${ok.length}`;
  },
};

async function main() {
  const rows = await db.question.findMany({ where: { status: "PUBLISHED", family: { startsWith: "k-" } }, select: { code: true, stem: true, type: true, options: true, answer: true, figure: true, optionFigures: true, family: true } });
  const bad: string[] = [];
  let checked = 0, skipped = 0;
  const per: Record<string, number> = {};
  for (const r of rows) {
    const solver = S[r.family!];
    const q: Q = { stem: r.stem, type: r.type, options: JSON.parse(r.options), answer: JSON.parse(r.answer), figure: r.figure ? JSON.parse(r.figure) : null, optionFigures: r.optionFigures ? JSON.parse(r.optionFigures) : null, family: r.family! };
    if (!solver) { skipped++; continue; }
    let expected: R;
    // a true/false statement is the fill-in sentence with a value put in the blank: solve the sentence with the blank
    const qs = r.type === "TRUE_FALSE" && r.family !== "k-inference" ? { ...q, stem: q.stem.replace(/True or false\? ([\s\S]*)\*\*([^*]+)\*\*([^*]*)$/, "Fill in the blank: $1____$3") } : q;
    try { expected = solver(qs); } catch (e) { bad.push(`${r.code} [${r.family}] ${r.type}: solver failed (${String(e).slice(0, 80)})\n${r.stem.slice(0, 300)}`); continue; }
    if (expected === null) { skipped++; continue; }
    checked++; per[r.family!] = (per[r.family!] ?? 0) + 1;
    let ok: boolean;
    if (expected === "__OK__" || expected === "__BAD__") ok = expected === "__OK__";
    else if (r.type === "TRUE_FALSE") { const shown = [...q.stem.matchAll(/\*\*(.+?)\*\*/g)].pop()![1]; ok = (clean(shown) === clean(expected)) === q.answer; }
    else {
      const claimed = r.type === "MCQ" ? q.options[q.answer] : r.type === "NUMERIC" ? q.answer : r.type === "FILL_BLANK" ? q.answer : null;
      ok = Array.isArray(claimed) ? claimed.some((c) => clean(c) === clean(expected)) : clean(claimed) === clean(expected) || (typeof expected === "number" && Math.abs(N(String(claimed)) - expected) < 1e-9);
    }
    if (!ok) bad.push(`${r.code} [${r.family}] ${r.type}: key ${JSON.stringify(r.type === "MCQ" ? q.options[q.answer] : q.answer)} but re-solved ${JSON.stringify(expected)}\n${r.stem.slice(0, 400)}`);
  }
  console.log(`Re-solved ${checked} CBSE-kind questions independently (${skipped} without a check, e.g. AI word questions).`);
  const fams = Object.keys(S).filter((f) => !per[f]);
  if (fams.length) console.log(`No questions checked for: ${fams.join(", ")}`);
  if (bad.length) { console.log(`${bad.length} problems:`); for (const b of bad.slice(0, 40)) console.log(`\n${b}`); }
  else console.log("All keys match.");
  await db.$disconnect();
  if (bad.length) process.exit(1);
}
main();
