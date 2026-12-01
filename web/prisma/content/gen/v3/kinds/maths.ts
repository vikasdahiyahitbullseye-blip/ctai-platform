// Number theory, fractions, decimals, integers, algebra grids and geometry facts — in the forms of the CBSE questions.
import type { Fig } from "../../../../../src/lib/figures";
import { type Problem, kind, int, pick, sample, sol, fmt, near, others, range, list, isPrime, isSquare, isCube, factors, gcdN, lcm, shuffle, NAMES } from "./h";

// ================================================================ HCF and LCM stories
export const hcfLcm = kind({
  id: "k-hcf-lcm", skill: "DECOMPOSITION", pic: "never",
  at: { 5: ["CT-13"], 6: ["CT-5"], 8: ["CT-5"] },
  make(c, d): Problem | null {
    const g = int(c.r, 2, 12), a = g * int(c.r, 2, 9), b = g * int(c.r, 2, 9);
    if (a === b || gcdN(a, b) !== g) return null;
    const who = pick(c.r, NAMES);
    if (d === 1 || (d === 2 && c.r() < 0.5)) {
      const t = pick(c.r, [{ s: `${who} has ${a} chocolates and ${b} toys. He wants to make the LARGEST possible number of identical gift boxes using all of them, with no item left over.`, q: "How many gift boxes can he make?", say: "He can make ____ gift boxes." }, { s: `Seema has two yarns measuring ${a} cm and ${b} cm. She cuts both into pieces of EQUAL length, as long as possible, with nothing left over.`, q: "What is the length of each piece (in cm)?", say: "Each piece is ____ cm long." }]);
      return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: t.s, ask: t.q, say: t.say, answer: g, wrong: near(c.r, g, [a / g + b / g, gcdN(a, b) * 2, Math.min(a, b), g / 2].filter(Number.isInteger)), solution: sol(`The number must divide both ${a} and ${b} exactly, and be as large as possible: the HCF.`, [`Factors of ${a}: ${factors(a).join(", ")}`, `Factors of ${b}: ${factors(b).join(", ")}`], `The highest common factor is ${g}.`, `So, the answer is ${g}.`) };
    }
    const x = int(c.r, 2, 9), y = int(c.r, 3, 12);
    if (x === y) return null;
    const L = lcm(x, y);
    const s = int(c.r, 7, 10) * 60;
    return { skills: ["DECOMPOSITION", "PATTERN"], d, ctx: `Two bells ring together at ${s / 60}:00 AM. After that, one rings every ${x} minutes and the other every ${y} minutes.`, ask: "After how many minutes will they next ring together?", say: "They next ring together after ____ minutes.", answer: L, wrong: near(c.r, L, [x * y, x + y, Math.max(x, y), L / 2].filter((v) => Number.isInteger(v) && v !== L)), solution: sol(`They ring together at a time that is a multiple of BOTH ${x} and ${y}; the first such time is the LCM.`, [`Multiples of ${x}: ${range(1, Math.min(10, L / x)).map((k) => k * x).join(", ")}`, `Multiples of ${y}: ${range(1, Math.min(10, L / y)).map((k) => k * y).join(", ")}`], `The first common multiple is ${L}.`, `So, after ${L} minutes.`) };
  },
});

// ================================================================ factors and arrangements
export const divisors = kind({
  id: "k-divisors", skill: "ABSTRACT", pic: "never",
  at: { 4: ["CT-5"], 5: ["CT-9", "CT-13"], 8: ["CT-5"] },
  make(c, d): Problem | null {
    if (d === 1) {
      const P = pick(c.r, [24, 30, 36, 40, 48, 60, 72, 80, 90, 100]);
      const fs = factors(P).filter((f) => f > 1 && f < P);
      const bad = range(2, 20).filter((k) => P % k !== 0);
      const ans = pick(c.r, bad);
      return { skills: ["ABSTRACT"], d, ctx: `Diksha bought some pens for exactly ₹${P}. Each pen costs the same whole number of rupees.`, ask: "Which of these CANNOT be the number of pens she bought?", say: "She CANNOT have bought ____ pens.", answer: ans, wrong: sample(c.r, fs.filter((f) => f <= 25), 3), solution: sol(`The number of pens must divide ₹${P} exactly (price × pens = ${P}).`, `Factors of ${P}: ${factors(P).join(", ")}.`, `${ans} is not a factor (${P} ÷ ${ans} is not a whole number).`, `So, she cannot have bought ${ans} pens.`) };
    }
    const N = pick(c.r, d === 2 ? [12, 18, 20, 24, 30, 36] : [36, 48, 60, 64, 72, 100]);
    const pairs = factors(N).filter((f) => f >= 2 && N / f >= 2);
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `${N} soldiers must stand in rows and columns: every row has the same number of soldiers, there are at least 2 rows, and every row has at least 2 soldiers. (3 rows of 8 and 8 rows of 3 are different arrangements.)`, ask: "How many different arrangements are possible?", say: "____ different arrangements are possible.", answer: pairs.length, wrong: near(c.r, pairs.length, [factors(N).length, pairs.length / 2, pairs.length + 2].filter(Number.isInteger)), solution: sol(`Rows × soldiers in a row = ${N}, with both at least 2.`, pairs.map((f) => `${f} rows of ${N / f}`), `So, there are ${pairs.length} arrangements.`) };
  },
});

// ================================================================ primes
export const primes = kind({
  id: "k-primes", skill: "ABSTRACT", pic: "never",
  at: { 6: ["CT-5"] },
  make(c, d): Problem | null {
    const P1 = [2, 3, 5, 7];
    if (d === 1) { const a = int(c.r, 10, 60), b = a + int(c.r, 10, 25); const ps = range(a, b).filter(isPrime); return { skills: ["ABSTRACT"], d, ctx: `Think about the numbers from ${a} to ${b}.`, ask: "How many prime numbers are there from " + a + " to " + b + "?", say: `There are ____ prime numbers from ${a} to ${b}.`, answer: ps.length, wrong: near(c.r, ps.length, [ps.length + 1, ps.length - 1, Math.round((b - a) / 2)]), solution: sol(`A prime has exactly two factors: 1 and itself. Check each number (strike out multiples of 2, 3, 5 and 7):`, `Primes: ${ps.join(", ")}.`, `So, there are ${ps.length}.`) }; }
    if (d === 2) {
      const prods = [...new Set(P1.flatMap((p) => P1.filter((q) => q > p).map((q) => p * q)))];
      const ans = pick(c.r, prods);
      const wrong = sample(c.r, range(6, 40).filter((n) => !prods.includes(n) && !isPrime(n)), 3);
      return { skills: ["ABSTRACT"], d, ctx: `X is made by multiplying two DIFFERENT single-digit prime numbers.`, ask: "Which of these could be X?", say: "X could be ____.", answer: ans, wrong, solution: sol(`The single-digit primes are 2, 3, 5 and 7.`, `Products of two different ones: ${prods.sort((a, b) => a - b).join(", ")}.`, [ans, ...wrong].map((n) => `${n}: ${prods.includes(n) ? `= ${P1.find((p) => n % p === 0)} × ${n / P1.find((p) => n % p === 0)!} ✓` : "not a product of two different single-digit primes ✗"}`), `So, X could be ${ans}.`) };
    }
    const sums = new Set<number>();
    for (let mask = 1; mask < 16; mask++) { const ch = P1.filter((_, i) => mask & (1 << i)); if (ch.length >= 2) sums.add(ch.reduce((s, x) => s + x, 0)); }
    const can = [...sums].sort((a, b) => a - b), cannot = range(4, 17).filter((n) => !sums.has(n));
    const ans = pick(c.r, cannot);
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `X is made by ADDING two or more DIFFERENT single-digit prime numbers.`, ask: "Which of these can NEVER be X?", say: "X can never be ____.", answer: ans, wrong: sample(c.r, can.filter((n) => n <= 17), 3), solution: sol(`The single-digit primes are 2, 3, 5 and 7. List every sum of two or more different ones:`, `${can.join(", ")}.`, `${ans} is not in the list.`, `So, X can never be ${ans}.`) };
  },
});

// ================================================================ squares and cubes
export const squareCube = kind({
  id: "k-square-cube", skill: "ABSTRACT", pic: "maybe",
  at: { 8: ["CT-1"] },
  make(c, d, pic): Problem | null {
    if (pic && d <= 2) {
      const n = int(c.r, 3, 7), k = d === 1 ? 1 : int(c.r, 2, 4);
      const figure: Fig = { kind: "pixels", n: n + k, cells: Array.from({ length: n * n }, (_, i) => [Math.floor(i / n), i % n, "blue"] as [number, number, "blue"]), alt: `A ${n} by ${n} square of tiles` };
      const ans = (n + k) ** 2 - n ** 2;
      return { skills: ["ABSTRACT", "PATTERN"], d, ctx: `The blue tiles make a square of ${n} × ${n} = ${n * n} tiles.`, figure, ask: `How many more tiles are needed to make it a square of side ${n + k}?`, say: `To make a square of side ${n + k}, ____ more tiles are needed.`, answer: ans, wrong: near(c.r, ans, [(n + k) ** 2, 2 * n, ans - 1, 4 * k]), solution: sol(`A square of side ${n + k} has ${n + k}² = ${(n + k) ** 2} tiles.`, `There are ${n}² = ${n * n} already: ${(n + k) ** 2} − ${n * n} = ${ans} more.`, k === 1 ? `(Going from one square number to the next always adds an odd number: ${n} + ${n + 1} = ${ans}.)` : false) };
    }
    if (d === 1) { const a = int(c.r, 10, 200), b = a + int(c.r, 50, 300); const sq = range(a, b).filter(isSquare); return { skills: ["ABSTRACT"], d, ctx: `Think about the whole numbers from ${a} to ${b}.`, ask: `How many of them are perfect squares?`, say: `____ of them are perfect squares.`, answer: sq.length, wrong: near(c.r, sq.length, [sq.length + 1, sq.length - 1, Math.floor(Math.sqrt(b))]), solution: sol(`${Math.ceil(Math.sqrt(a))}² = ${Math.ceil(Math.sqrt(a)) ** 2} is the first square in the range and ${Math.floor(Math.sqrt(b))}² = ${Math.floor(Math.sqrt(b)) ** 2} is the last.`, `Squares: ${sq.join(", ")}.`, `So, there are ${sq.length}.`) }; }
    if (d === 2) { const m = pick(c.r, [3, 4, 5, 6, 7]); const xs = range(1, 31).map((k) => (k * m) ** 2).filter((v) => v >= 100 && v <= 999); if (!xs.length) return null; const ans = xs[xs.length - 1]; return { skills: ["ABSTRACT"], d, ctx: `XYZ is a 3-digit number. It is the square of a multiple of ${m}.`, ask: "What is the HIGHEST possible value of XYZ?", say: "The highest possible XYZ is ____.", answer: ans, wrong: near(c.r, ans, [xs[xs.length - 2] ?? ans - m, 961, 999, ans + m * m].filter((v) => v !== ans)), solution: sol(`Squares of multiples of ${m}: ${range(1, 10).map((k) => `${k * m}² = ${(k * m) ** 2}`).filter((s) => Number(s.split("= ")[1]) < 1500).join(", ")}.`, `The 3-digit ones: ${xs.join(", ")}.`, `So, the highest is ${ans}.`) }; }
    const n = pick(c.r, [12, 18, 20, 24, 28, 45, 50, 54, 56, 72, 75, 98, 108]);
    const cube = c.r() < 0.5;
    let k = 1; while (!(cube ? isCube(n * k) : isSquare(n * k))) k++;
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `${n} × k is a perfect ${cube ? "cube" : "square"}, where k is a natural number.`, ask: "What is the SMALLEST possible value of k?", say: "The smallest k is ____.", answer: k, wrong: near(c.r, k, [n, k * 2, cube ? k * k : k + 1]), solution: sol(`Write ${n} as a product of primes: ${primeText(n)}.`, `In a perfect ${cube ? "cube" : "square"}, every prime must appear a multiple of ${cube ? 3 : 2} times. Multiply by the missing primes: k = ${k}.`, `${n} × ${k} = ${n * k} = ${cube ? `${Math.round(Math.cbrt(n * k))}³` : `${Math.sqrt(n * k)}²`} ✓`, `So, the smallest k is ${k}.`) };
  },
});
function primeText(n: number) { const out: number[] = []; let x = n; for (let p = 2; x > 1; p++) while (x % p === 0) { out.push(p); x /= p; } return out.join(" × "); }

// ================================================================ powers
const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const pw = (b: number, e: number) => `${b}${String(e).split("").map((x) => SUP[x]).join("")}`;
export const powers = kind({
  id: "k-powers", skill: "ABSTRACT", pic: "never",
  at: { 8: ["CT-2"] },
  make(c, d): Problem | null {
    if (d <= 2) {
      const terms = sample(c.r, [[2, 10], [3, 6], [4, 4], [5, 4], [10, 3], [2, 7], [3, 4], [6, 3], [7, 3], [9, 2], [8, 3], [4, 5]], 4);
      const vals = terms.map(([b, e]) => b ** e);
      if (new Set(vals).size < 4) return null;
      const want = d === 1 ? Math.max(...vals) : Math.min(...vals);
      const i = vals.indexOf(want);
      return { skills: ["ABSTRACT"], d, ctx: `Look at the powers: **${terms.map(([b, e]) => pw(b, e)).join(", ")}**.`, ask: `Which one has the ${d === 1 ? "LARGEST" : "SMALLEST"} value?`, say: `____ has the ${d === 1 ? "largest" : "smallest"} value.`, fill: false, answer: pw(...terms[i] as [number, number]), wrong: terms.filter((_, j) => j !== i).map(([b, e]) => pw(b, e)), solution: sol(`Work out each power:`, terms.map(([b, e], j) => `${pw(b, e)} = ${fmt(vals[j])}`), `So, ${pw(...terms[i] as [number, number])} has the ${d === 1 ? "largest" : "smallest"} value.`) };
    }
    const b = pick(c.r, [2, 3, 5, 10]), x = int(c.r, 2, 9), y = int(c.r, 2, 9), z = int(c.r, 1, x + y - 1);
    const e = x + y - z;
    return { skills: ["ABSTRACT", "PATTERN"], d, ctx: `${pw(b, x)} × ${pw(b, y)} ÷ ${pw(b, z)} = ${b}ⁿ`, ask: "What is the value of n?", say: "n = ____.", answer: e, wrong: near(c.r, e, [x * y - z, x + y + z, x * y / z].filter(Number.isInteger)), solution: sol(`Multiplying powers of the same base adds the exponents; dividing subtracts them.`, `n = ${x} + ${y} − ${z} = ${e}.`) };
  },
});

// ================================================================ bases
export const baseConvert = kind({
  id: "k-base-convert", skill: "ABSTRACT", pic: "never",
  at: { 8: ["CT-3"] },
  make(c, d): Problem | null {
    const base = d === 1 ? 2 : pick(c.r, [2, 3]);
    const n = int(c.r, 5, d === 3 ? 120 : 40);
    const rep = n.toString(base);
    const name = base === 2 ? "binary (base 2)" : "ternary (base 3)";
    if (d <= 2 || c.r() < 0.5) {
      const steps: string[] = []; let x = n; while (x > 0) { steps.push(`${x} ÷ ${base} = ${Math.floor(x / base)} remainder ${x % base}`); x = Math.floor(x / base); }
      return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `We want to write the number ${n} in ${name}.`, ask: `What is ${n} in ${name}?`, say: `${n} in ${name} is ____.`, answer: rep, wrong: others(rep, [(n + 1).toString(base), (n - 1).toString(base), rep.split("").reverse().join(""), n.toString(base === 2 ? 3 : 2)]), solution: sol(`Divide by ${base} again and again and write down the remainders:`, steps, `Read the remainders from the LAST to the FIRST: **${rep}**.`, `Check: ${rep.split("").map((dg, i) => `${dg} × ${base}^${rep.length - 1 - i}`).join(" + ")} = ${n} ✓`) };
    }
    const val = parseInt(rep, base);
    return { skills: ["ABSTRACT"], d, ctx: `A number is written in ${name} as **${rep}**.`, ask: "What is its value in our usual base-10 system?", say: "Its base-10 value is ____.", answer: val, wrong: near(c.r, val, [Number(rep), parseInt(rep, base === 2 ? 3 : 2), val + base]), solution: sol(`Each place is worth ${base} times the place on its right: ${rep.split("").map((_, i) => base ** (rep.length - 1 - i)).join(", ")}.`, `${rep.split("").map((dg, i) => `${dg} × ${base ** (rep.length - 1 - i)}`).join(" + ")} = ${val}.`) };
  },
});

// ================================================================ decimals
export const decimalOrder = kind({
  id: "k-decimal-order", skill: "ALGORITHMIC", pic: "never",
  at: { 7: ["CT-3"] },
  make(c, d): Problem | null {
    const n = d === 1 ? 4 : 5;
    const whole = int(c.r, 0, 9);
    const vals = sample(c.r, range(1, 999), n).map((k) => whole + k / (d === 1 ? 100 : 1000));
    const strs = vals.map((v) => String(Number(v.toFixed(3))));
    if (new Set(strs).size < n) return null;
    const sorted = [...vals].sort((a, b) => a - b);
    const which = d === 1 ? 0 : d === 2 ? Math.floor(n / 2) : n - 2;
    const ans = String(Number(sorted[which].toFixed(3)));
    const label = d === 1 ? "SMALLEST" : d === 2 ? "MIDDLE number when they are arranged in ascending order" : "SECOND LARGEST";
    return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `The decimal numbers are: **${strs.join(", ")}**.`, ask: `Which is the ${label}?`, say: `The ${label.toLowerCase()} is ____.`, answer: ans, wrong: others(ans, strs), solution: sol(`Give every number the same number of decimal places, then compare like whole numbers:`, `${vals.map((v) => v.toFixed(3)).join(", ")}.`, `In ascending order: ${sorted.map((v) => String(Number(v.toFixed(3)))).join(" < ")}.`, `So, the answer is ${ans}.`) };
  },
});
export const decimalBuild = kind({
  id: "k-decimal-build", skill: "ALGORITHMIC", pic: "never",
  at: { 7: ["CT-3"] },
  make(c, d): Problem | null {
    const ds = sample(c.r, range(0, 9), d === 1 ? 3 : 4).sort((a, b) => a - b);
    const target = pick(c.r, [1, 2, 5, 10]);
    const all: number[] = [];
    const perm = (a: number[]): number[][] => (a.length <= 1 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
    for (const p of perm(ds)) for (let k = 1; k < p.length; k++) { const s = `${p.slice(0, k).join("")}.${p.slice(k).join("")}`; if (p[0] === 0 && k > 1) continue; all.push(Number(s)); }
    const below = all.filter((v) => v < target);
    if (!below.length) return null;
    const ans = d === 1 ? Math.max(...all) : Math.max(...below);
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `A decimal number is made using EVERY digit ${list(ds)} exactly once, with one decimal point somewhere between them (it may not start with 0 unless the 0 is just before the point).`, ask: d === 1 ? "What is the LARGEST such number?" : `What is the LARGEST such number that is less than ${target}?`, say: d === 1 ? "The largest such number is ____." : `The largest such number less than ${target} is ____.`, answer: String(ans), wrong: others(String(ans), [String(Math.min(...all)), String(below.sort((a, b) => b - a)[1] ?? ans + 1), String(Math.max(...all))]), solution: sol(d === 1 ? `To be largest, put the point as far right as possible and the digits in decreasing order: **${ans}**.` : `To stay below ${target}, the whole-number part must be as big as allowed but less than ${target}; then put the rest in decreasing order.`, `So, the answer is ${ans}.`) };
  },
});

// ================================================================ fractions
const fr = (n: number, d: number) => { const g = gcdN(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
export const fractionOrder = kind({
  id: "k-fraction-order", skill: "ALGORITHMIC", pic: "never",
  at: { 6: ["CT-7"] },
  make(c, d): Problem | null {
    const subj = sample(c.r, ["Dance", "Maths", "Science", "English"], 3);
    const outOf = sample(c.r, [20, 25, 40, 50, 100], 3);
    const got = outOf.map((o) => int(c.r, Math.round(o * 0.6), o - 1));
    const pct = got.map((g, i) => (g / outOf[i]) * 100);
    if (new Set(pct).size < 3) return null;
    const order = [0, 1, 2].sort((a, b) => pct[a] - pct[b]);
    const want = d === 1 ? order[2] : d === 2 ? order[0] : order[1];
    const label = d === 1 ? "BEST" : d === 2 ? "WORST" : "MIDDLE (neither best nor worst)";
    return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `${pick(c.r, NAMES)} scored ${list(subj.map((s, i) => `${s}: ${got[i]}/${outOf[i]}`))}.`, ask: `In which subject is the score the ${label}, as a part of the full marks?`, say: `The ${label.toLowerCase()} score is in ____.`, answer: subj[want], wrong: subj.filter((_, i) => i !== want).concat(["All are equal"]), solution: sol(`Make the fractions easy to compare: change each into marks out of 100.`, subj.map((s, i) => `${s}: ${got[i]}/${outOf[i]} = ${pct[i].toFixed(pct[i] % 1 ? 1 : 0)}/100`), `Order: ${order.map((i) => subj[i]).join(" < ")}.`, `So, the answer is ${subj[want]}.`) };
  },
});
export const fractionOf = kind({
  id: "k-fraction-of", skill: "DECOMPOSITION", pic: "never",
  at: { 3: ["CT-8"], 4: ["CT-5"], 5: ["CT-2"], 6: ["CT-7"], 7: ["CT-8"] },
  make(c, d): Problem | null {
    if (d === 1) {
      if (c.cls <= 4 && c.r() < 0.5) { const [p, q] = [pick(c.r, [1, 3]), pick(c.r, [2, 4])]; const m = (60 * p) / 4 + 60 / q; return { skills: ["DECOMPOSITION"], d, ctx: `1 hour = 60 minutes.`, ask: `How many minutes are there in (${p}/4 + 1/${q}) hour?`, say: `(${p}/4 + 1/${q}) hour = ____ minutes.`, answer: m, wrong: near(c.r, m, [(60 * p) / 4, 60 / q, m + 15, 45]), unitNote: "in minutes", solution: sol(`${p}/4 hour = ${p} × 15 = ${(60 * p) / 4} minutes; 1/${q} hour = 60 ÷ ${q} = ${60 / q} minutes.`, `Total = ${(60 * p) / 4} + ${60 / q} = ${m} minutes.`) }; }
      const a = 2 * int(c.r, 1, 10), b = 2 * int(c.r, 1, 10);
      return { skills: ["DECOMPOSITION"], d, ctx: `Half of a number is the number divided into 2 equal parts.`, ask: `Half of ${a} + half of ${b} = ?`, say: `Half of ${a} + half of ${b} = ____.`, answer: a / 2 + b / 2, wrong: near(c.r, a / 2 + b / 2, [a + b, (a + b) / 4, a / 2 + b]), solution: sol(`Half of ${a} = ${a / 2}; half of ${b} = ${b / 2}.`, `${a / 2} + ${b / 2} = ${a / 2 + b / 2}.`) };
    }
    const N = c.cls <= 4 ? 20 * int(c.r, 1, 3) : 30 * int(c.r, 1, 4);
    const boysF = pick(c.r, [[2, 5], [1, 3], [1, 2], [3, 5]] as [number, number][]);
    if ((N * boysF[0]) % boysF[1]) return null;
    const boys = (N * boysF[0]) / boysF[1], girls = N - boys;
    const gf = pick(c.r, [[1, 3], [1, 2], [2, 3], [1, 4]] as [number, number][]);
    if ((girls * gf[0]) % gf[1]) return null;
    const g2 = (girls * gf[0]) / gf[1];
    if (d === 2) return { skills: ["DECOMPOSITION"], d, ctx: `In a class of ${N} students, ${boysF[0]}/${boysF[1]} are boys and the rest are girls. ${gf[0]}/${gf[1]} of the girls are in the school choir.`, ask: "How many girls are in the choir?", say: "____ girls are in the choir.", answer: g2, wrong: near(c.r, g2, [(N * gf[0]) / gf[1], (boys * gf[0]) / gf[1], girls - g2].filter(Number.isInteger)), solution: sol(`Break it into steps:`, [`Boys = ${boysF[0]}/${boysF[1]} of ${N} = ${boys}.`, `Girls = ${N} − ${boys} = ${girls}.`, `Girls in the choir = ${gf[0]}/${gf[1]} of ${girls} = ${g2}.`], `So, ${g2} girls are in the choir.`) };
    // chain: keeps 1/3, gives 1/2 of the rest …
    const tot = 12 * int(c.r, 2, 8);
    const k1 = pick(c.r, [3, 4]), k2 = pick(c.r, [2, 3]);
    const keep = tot / k1, rest = tot - keep, give = rest / k2, left = rest - give;
    if (![keep, give].every(Number.isInteger)) return null;
    const who = pick(c.r, NAMES);
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `${who} has ${tot} chocolates.\n\n- ${who} keeps 1/${k1} of them.\n- ${who} gives 1/${k2} of the REMAINING chocolates to a friend.\n- The rest are shared equally between 2 cousins.`, ask: "How many chocolates does each cousin get?", say: "Each cousin gets ____ chocolates.", answer: left / 2, wrong: near(c.r, left / 2, [left, (tot - tot / k1 - tot / k2) / 2, give, keep].filter((x) => Number.isInteger(x) && x > 0)), solution: sol(`Work in order; each fraction is of what is left at that moment.`, [`Keeps 1/${k1} of ${tot} = ${keep}; left ${rest}.`, `Gives 1/${k2} of ${rest} = ${give}; left ${left}.`, `Each cousin: ${left} ÷ 2 = ${left / 2}.`], `So, each cousin gets ${left / 2}.`) };
  },
});
export const fractionShaded = kind({
  id: "k-fraction-shaded", skill: "ABSTRACT", pic: "always",
  at: { 4: ["CT-5"], 5: ["CT-2"], 7: ["CT-8"] },
  make(c, d): Problem | null {
    const parts = pick(c.r, d === 1 ? [2, 3, 4] : [4, 6, 8, 10, 12]), shaded = int(c.r, 1, parts - 1);
    const shape = pick(c.r, ["circle", "bar", "grid"] as const);
    const rows = shape === "grid" ? (parts % 2 === 0 ? 2 : 1) : undefined;
    const figure: Fig = { kind: "fraction", shape, parts, shaded, colour: pick(c.r, ["blue", "green", "orange", "purple"]), ...(rows ? { rows } : {}), alt: `A shape cut into ${parts} equal parts with ${shaded} shaded` };
    const ans = fr(shaded, parts);
    if (d === 3) { const un = fr(parts - shaded, parts); return { skills: ["ABSTRACT"], d, ctx: `The shape is cut into equal parts and some parts are shaded.`, figure, ask: "What fraction of the shape is NOT shaded? Give it in its simplest form.", say: "The part NOT shaded is ____ of the shape.", answer: un, wrong: others(un, [ans, `${parts - shaded}/${shaded}`, `${shaded}/${parts}`, `1/${parts}`]), solution: sol(`There are ${parts} equal parts and ${shaded} are shaded, so ${parts - shaded} are not shaded.`, `Fraction not shaded = ${parts - shaded}/${parts} = ${un} (simplest form).`) }; }
    return { skills: ["ABSTRACT"], d, ctx: `The shape is cut into equal parts and some parts are shaded.`, figure, ask: `What fraction of the shape is shaded${d === 2 ? " (in its simplest form)" : ""}?`, say: `____ of the shape is shaded.`, answer: d === 2 ? ans : `${shaded}/${parts}`, accept: [ans, `${shaded}/${parts}`], wrong: others(d === 2 ? ans : `${shaded}/${parts}`, [`${parts - shaded}/${parts}`, `${shaded}/${parts - shaded}`, `1/${parts}`, `${shaded + 1}/${parts}`]), solution: sol(`Count the equal parts: ${parts}. Count the shaded parts: ${shaded}.`, `Shaded fraction = ${shaded}/${parts}${d === 2 && ans !== `${shaded}/${parts}` ? ` = ${ans} (divide top and bottom by ${gcdN(shaded, parts)})` : ""}.`) };
  },
});

// ================================================================ integers
export const intOps = kind({
  id: "k-int-ops", skill: "ALGORITHMIC", pic: "never",
  at: { 6: ["CT-10"] },
  make(c, d): Problem | null {
    const s = (v: number) => String(v);
    if (d === 1) { const t = int(c.r, -8, 12), ch = [int(c.r, 3, 10), -int(c.r, 5, 15)]; const end = t + ch[0] + ch[1]; return { skills: ["ALGORITHMIC"], d, ctx: `At 6 AM the temperature in Leh was ${s(t)}°C. By noon it rose by ${ch[0]}°C, and by midnight it fell by ${-ch[1]}°C from the noon temperature.`, ask: "What was the temperature at midnight?", say: "At midnight it was ____ °C.", answer: end, wrong: near(c.r, end, [t + ch[0] - ch[1], -end, end + 2], 3, true), unitNote: "in °C", solution: sol(`Noon: ${s(t)} + ${ch[0]} = ${s(t + ch[0])}°C.`, `Midnight: ${s(t + ch[0])} − ${-ch[1]} = ${s(end)}°C.`) }; }
    const items = Array.from({ length: d === 2 ? 4 : 6 }, () => int(c.r, 20, 900));
    const pts = items.map((p) => (p > 500 ? 5 : p > 100 ? 2 : -3));
    const tot = pts.reduce((a, b) => a + b, 0);
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `In a shop, a scorecard starts at 0 points. For every item costing more than ₹500 the card gets +5; for an item from ₹101 to ₹500 it gets +2; for an item of ₹100 or less it gets −3. Asha buys items costing ${items.map((x) => `₹${x}`).join(", ")}.`, ask: "What is the score on Asha's card at the end?", say: "The score at the end is ____.", answer: tot, wrong: near(c.r, tot, [pts.filter((x) => x > 0).reduce((a, b) => a + b, 0), -tot, tot + 3], 3, true), solution: sol(`Score each item:`, items.map((x, i) => `₹${x} → ${pts[i] > 0 ? "+" : ""}${s(pts[i])}`), `Total = ${pts.map(s).join(" + ")} = ${s(tot)}.`) };
  },
});

// ================================================================ distributing (a × (b + c))
export const expand = kind({
  id: "k-expand", skill: "DECOMPOSITION", pic: "never",
  at: { 8: ["CT-6"] },
  make(c, d): Problem | null {
    if (d === 1) { const a = int(c.r, 12, 89), b = pick(c.r, [99, 101, 98, 102, 999]); const near100 = b > 500 ? 1000 : 100; const diff = b - near100; return { skills: ["DECOMPOSITION"], d, ctx: `Use a × (b ${diff < 0 ? "−" : "+"} c) = a × b ${diff < 0 ? "−" : "+"} a × c to work out quickly.`, ask: `What is ${a} × ${b}?`, say: `${a} × ${b} = ____.`, answer: a * b, wrong: near(c.r, a * b, [a * near100, a * b + a, a * b - 2 * a]), solution: sol(`${b} = ${near100} ${diff < 0 ? "−" : "+"} ${Math.abs(diff)}.`, `${a} × ${b} = ${a} × ${near100} ${diff < 0 ? "−" : "+"} ${a} × ${Math.abs(diff)} = ${fmt(a * near100)} ${diff < 0 ? "−" : "+"} ${a * Math.abs(diff)} = ${fmt(a * b)}.`) }; }
    const n = int(c.r, 11, 31), k = pick(c.r, [n - 1, n + 1]);
    const tot = n * n - 1;
    return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `A merchant has (${n}² − 1) coins. He shares all of them equally among ${k} children.`, ask: "How many coins does each child get?", say: "Each child gets ____ coins.", answer: tot / k, wrong: near(c.r, tot / k, [n, n * n / k, tot / k + 2].filter(Number.isInteger)), solution: sol(`${n}² − 1 = (${n} − 1) × (${n} + 1) = ${n - 1} × ${n + 1} = ${tot}.`, `Shared among ${k}: each gets ${tot / k}.`) };
  },
});

// ================================================================ number pyramids
export const numberPyramid = kind({
  id: "k-number-pyramid", skill: "ABSTRACT", pic: "never",
  at: { 7: ["CT-4"] },
  make(c, d): Problem | null {
    const base = Array.from({ length: d === 1 ? 3 : 4 }, () => int(c.r, 1, 15));
    const rows = [base]; while (rows[rows.length - 1].length > 1) { const p = rows[rows.length - 1]; rows.push(p.slice(1).map((x, i) => x + p[i])); }
    const top = rows[rows.length - 1][0];
    const hide = int(c.r, 0, base.length - 1);
    const show = rows.map((r, ri) => r.map((x, i) => (ri === 0 && i === hide ? "?" : ri === 0 || ri === rows.length - 1 ? String(x) : "□")));
    const coef = rows.length === 3 ? [1, 2, 1] : [1, 3, 3, 1];
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `In a number pyramid, each number is the SUM of the two numbers just below it. The bottom row is ${show[0].join(", ")} and the top number is ${top}.`, ask: `What number is in place of "?"`, say: `The number in place of "?" is ____.`, answer: base[hide], wrong: near(c.r, base[hide], [top - base.reduce((s, x, i) => (i === hide ? s : s + x), 0), base[hide] + coef[hide], base[hide] * 2]), solution: sol(`Each bottom number reaches the top through all the paths up the pyramid: the top = ${coef.map((k, i) => `${k} × ${i === hide ? "?" : base[i]}`).join(" + ")}.`, `${top} = ${coef.map((k, i) => (i === hide ? `${k} × ?` : String(k * base[i]))).join(" + ")}, so ${coef[hide]} × ? = ${top - coef.reduce((s, k, i) => (i === hide ? s : s + k * base[i]), 0)} and ? = ${base[hide]}.`, `Check: the rows are ${rows.map((r) => r.join(", ")).join(" / ")} ✓`) };
  },
});

// ================================================================ grids with row sums
export const magicGrid = kind({
  id: "k-magic-grid", skill: "ABSTRACT", pic: "never",
  at: { 6: ["CT-3"], 7: ["CT-6"] },
  make(c, d): Problem | null {
    const S = int(c.r, 12, 20);
    const g: number[][] = [];
    for (let r = 0; r < 3; r++) { const a = int(c.r, 1, 9), b = int(c.r, 1, 9), x = S - a - b; if (x < 1 || x > 9) return null; g.push([a, b, x]); }
    const hidden = shuffle(c.r, [0, 1, 2]).map((col, r) => [r, col] as [number, number]);
    const ask = d === 1 ? [hidden[0]] : hidden;
    const show = g.map((row, r) => row.map((v, cc) => (hidden.some(([hr, hc]) => hr === r && hc === cc) ? (ask.length === 1 && ask[0][0] === r ? "?" : "□") : String(v))));
    const ans = ask.reduce((s, [r, cc]) => s + g[r][cc], 0);
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `In the grid, the numbers in EVERY row add up to ${S}. Some cells are empty.\n\n${show.map((row) => `| ${row.join(" | ")} |`).join("\n")}`, ask: ask.length === 1 ? `What number goes in the cell marked "?"` : "What is the SUM of the numbers in all the empty cells?", say: ask.length === 1 ? `The number in "?" is ____.` : "The sum of the missing numbers is ____.", answer: ans, wrong: near(c.r, ans, [S, 3 * S - ans, ans + 3]), solution: sol(`Each row with one empty cell: missing number = ${S} − (sum of the other two).`, g.map((row, r) => { const [, hc] = hidden[r]; return `Row ${r + 1}: ${S} − ${row.filter((_, cc) => cc !== hc).join(" − ")} = ${row[hc]}`; }), ask.length === 1 ? `So, "?" = ${ans}.` : `Sum = ${hidden.map(([r, cc]) => g[r][cc]).join(" + ")} = ${ans}.`) };
  },
});

// ================================================================ perimeter and area of rectangles
export const perimeter = kind({
  id: "k-perimeter", skill: "DECOMPOSITION", pic: "never",
  at: { 5: ["CT-11"], 6: ["CT-6"], 7: ["CT-7"] },
  make(c, d): Problem | null {
    const s = int(c.r, 4, 20);
    if (d === 1) { const w = int(c.r, 3, 30), h = int(c.r, 2, 20); return { skills: ["DECOMPOSITION"], d, ctx: `A rectangular field is ${w} m long and ${h} m wide.`, ask: "How many metres of wire are needed to go once around it?", say: "____ m of wire are needed.", answer: 2 * (w + h), wrong: near(c.r, 2 * (w + h), [w * h, w + h, 2 * w + h]), unitNote: "in m", solution: sol(`Perimeter = 2 × (length + width) = 2 × (${w} + ${h}) = ${2 * (w + h)} m.`) }; }
    if (d === 2) {
      if (c.cls >= 7 && c.r() < 0.5) return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `An equilateral triangle and a square have sides of the SAME length, ${s} cm.`, ask: "How much longer is the perimeter of the square than that of the triangle?", say: "The square's perimeter is ____ cm longer.", answer: s, wrong: near(c.r, s, [4 * s, 3 * s, 7 * s, s + 4]), unitNote: "in cm", solution: sol(`Square: 4 × ${s} = ${4 * s} cm. Triangle: 3 × ${s} = ${3 * s} cm.`, `Difference = ${4 * s} − ${3 * s} = ${s} cm (one side).`) };
      return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `A square sheet has a side of ${2 * s} cm. It is cut in half along a line parallel to one side, into two equal rectangles.`, ask: "What is the perimeter of ONE of the rectangles?", say: "One rectangle has a perimeter of ____ cm.", answer: 2 * (2 * s + s), wrong: near(c.r, 6 * s, [8 * s, 4 * s, 3 * s, 2 * s * s]), unitNote: "in cm", solution: sol(`Each rectangle is ${2 * s} cm by ${s} cm.`, `Perimeter = 2 × (${2 * s} + ${s}) = ${6 * s} cm.`, `(The square's perimeter was ${8 * s} cm, so each half has ${6 * s} cm — more than half of it, because of the new cut edge.)`) };
    }
    const F = 4 * int(c.r, 3, 6), p = pick(c.r, [2, 3, 4]);
    if (F % p) return null;
    const fit = (F / p) ** 2;
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `A square frame has a side of ${F} cm. Square photographs of side ${p} cm are placed inside it without overlapping (and without going outside the frame).`, ask: "At most how many photographs fit?", say: "At most ____ photographs fit.", answer: fit, wrong: near(c.r, fit, [(F * 4) / p, F / p, fit / 2, fit + F / p].filter(Number.isInteger)), solution: sol(`Along one side: ${F} ÷ ${p} = ${F / p} photographs.`, `Rows × columns = ${F / p} × ${F / p} = ${fit}.`) };
  },
});

// ================================================================ angles
export const angleSum = kind({
  id: "k-angle-sum", skill: "ABSTRACT", pic: "never",
  at: { 6: ["CT-2"], 7: ["CT-5", "CT-7"], 8: ["CT-4"] },
  make(c, d): Problem | null {
    const kindQ = d === 1 ? pick(c.r, ["line", "point"]) : d === 2 ? pick(c.r, ["triangle", "line"]) : c.cls >= 8 ? "quad" : pick(c.r, ["triangle", "quad"]);
    const total = { line: 180, point: 360, triangle: 180, quad: 360 }[kindQ]!;
    const n = { line: 3, point: 4, triangle: 3, quad: 4 }[kindQ]!;
    const known = Array.from({ length: n - 1 }, () => int(c.r, 20, Math.floor(total / n) + 25));
    const x = total - known.reduce((a, b) => a + b, 0);
    if (x < 10) return null;
    const what = { line: `Three angles together make a straight angle (they lie side by side on a straight line): ${known.join("°, ")}° and x.`, point: `Four angles fill the whole turn around a point: ${known.join("°, ")}° and x.`, triangle: `Two angles of a triangle are ${known.join("° and ")}°. The third angle is x.`, quad: `Three angles of a quadrilateral are ${known.join("°, ")}°. The fourth angle is x.` }[kindQ]!;
    return { skills: ["ABSTRACT"], d, ctx: what, ask: "What is x (in degrees)?", say: "x = ____ degrees.", answer: x, wrong: near(c.r, x, [360 - known.reduce((a, b) => a + b, 0), 180 - known.reduce((a, b) => a + b, 0), x + 10].filter((v) => v > 0)), unitNote: "in degrees", solution: sol(`The angles ${kindQ === "line" ? "on a straight line" : kindQ === "point" ? "around a point" : `of a ${kindQ === "triangle" ? "triangle" : "quadrilateral"}`} add up to ${total}°.`, `x = ${total}° − (${known.join("° + ")}°) = ${total}° − ${known.reduce((a, b) => a + b, 0)}° = ${x}°.`) };
  },
});
export const vertAngles = kind({
  id: "k-vert-angles", skill: "ABSTRACT", pic: "never",
  at: { 7: ["CT-5"] },
  make(c, d): Problem | null {
    const x = int(c.r, 5, 25), a = int(c.r, 3, 9), b = int(c.r, 1, a - 1), p = int(c.r, 0, 30);
    const ang = a * x - p;
    const q = ang - b * x;
    if (ang <= 0 || ang >= 180 || q < 0) return null;
    const askOther = d === 3;
    const ans = askOther ? 180 - ang : x;
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `Two straight lines cross at a point. One angle is (${a}x − ${p})° and the angle VERTICALLY OPPOSITE to it is (${b}x + ${q})°.`, ask: askOther ? "What is the size of the angle NEXT to these angles (on the same straight line)?" : "What is the value of x?", say: askOther ? "The angle next to them is ____ degrees." : "x = ____.", answer: ans, wrong: near(c.r, ans, askOther ? [ang, 360 - ang, 90 - ang].filter((v) => v > 0) : [x + 1, (p + q) / (a + b), ang].filter(Number.isInteger)), unitNote: askOther ? "in degrees" : undefined, solution: sol(`Vertically opposite angles are equal: ${a}x − ${p} = ${b}x + ${q}.`, `${a - b}x = ${p + q}, so x = ${x}.`, `Each of these angles = ${a} × ${x} − ${p} = ${ang}°.`, askOther ? `An angle next to it makes a straight line with it: 180° − ${ang}° = ${180 - ang}°.` : `So, x = ${x}.`) };
  },
});
export const triangleType = kind({
  id: "k-triangle-type", skill: "ABSTRACT", pic: "never",
  at: { 7: ["CT-7"] },
  make(c, d): Problem | null {
    if (d === 3) {
      const P = int(c.r, 11, 31);
      const sols = range(1, P).filter((a) => { const b = P - 2 * a; return b >= 1 && b < 2 * a; });
      return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `An isosceles triangle has a perimeter of ${P} cm, and all its sides are whole numbers of centimetres.`, ask: "How many different lengths are possible for the two EQUAL sides?", say: "____ different lengths are possible.", answer: sols.length, wrong: near(c.r, sols.length, [Math.floor(P / 2), sols.length + 1, sols.length - 1]), solution: sol(`Let each equal side be a, so the third side is ${P} − 2a.`, `The third side must be at least 1 and LESS than a + a (otherwise the sides cannot meet).`, sols.map((a) => `a = ${a}: sides ${a}, ${a}, ${P - 2 * a} ✓`), `So, ${sols.length} lengths are possible.`) };
    }
    const types = ["equilateral", "isosceles (not equilateral)", "scalene"];
    const pickT = int(c.r, 0, 2);
    let s: number[];
    if (pickT === 0) { const a = int(c.r, 3, 15); s = [a, a, a]; } else if (pickT === 1) { const a = int(c.r, 4, 15), b = int(c.r, 2, 2 * a - 1); if (b === a) return null; s = shuffle(c.r, [a, a, b]); } else { s = sample(c.r, range(3, 20), 3).sort((x, y) => x - y); if (s[0] + s[1] <= s[2]) return null; s = shuffle(c.r, s); }
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx: `A triangle has sides of ${s.join(" cm, ")} cm.`, ask: "What kind of triangle is it?", say: "It is ____ triangle.", fill: false, answer: types[pickT], wrong: [...types.filter((_, i) => i !== pickT), "it cannot be a triangle"], solution: sol(`Compare the sides: ${pickT === 0 ? "all three are equal → equilateral" : pickT === 1 ? "exactly two are equal → isosceles" : "all three are different → scalene"}.`) };
    const ang = pickT === 0 ? [60, 60, 60] : pickT === 1 ? (() => { const a = int(c.r, 20, 80); return a === 60 ? null : shuffle(c.r, [a, a, 180 - 2 * a]); })() : (() => { const a = int(c.r, 20, 70), b = int(c.r, 20, 160 - a - 5); const t = [a, b, 180 - a - b]; return new Set(t).size === 3 && t[2] > 0 ? t : null; })();
    if (!ang) return null;
    return { skills: ["ABSTRACT"], d, ctx: `Two angles of a triangle are ${ang[0]}° and ${ang[1]}°.`, ask: "What kind of triangle is it, by its sides?", say: "It is ____ triangle.", fill: false, answer: types[pickT], wrong: [...types.filter((_, i) => i !== pickT), "it cannot be a triangle"], solution: sol(`Third angle = 180° − ${ang[0]}° − ${ang[1]}° = ${ang[2]}°.`, `Equal angles face equal sides: ${pickT === 0 ? "all angles 60° → equilateral" : pickT === 1 ? "two equal angles → two equal sides → isosceles" : "all angles different → all sides different → scalene"}.`) };
  },
});

// ================================================================ quadrilateral properties
const QP: Record<string, string[]> = {
  "both pairs of opposite sides parallel": ["square", "rectangle", "rhombus", "parallelogram"],
  "all four sides equal": ["square", "rhombus"],
  "all four angles 90°": ["square", "rectangle"],
  "diagonals that bisect each other": ["square", "rectangle", "rhombus", "parallelogram"],
  "diagonals of equal length": ["square", "rectangle"],
  "diagonals that cross at right angles": ["square", "rhombus", "kite"],
  "exactly one pair of parallel sides": ["trapezium"],
  "two pairs of equal sides next to each other": ["kite", "square", "rhombus"],
};
const QUADS = ["square", "rectangle", "rhombus", "parallelogram", "trapezium", "kite"];
export const quadProps = kind({
  id: "k-quad-props", skill: "ABSTRACT", pic: "never",
  at: { 8: ["CT-4"] },
  make(c, d): Problem | null {
    const [prop, has] = pick(c.r, Object.entries(QP));
    if (d === 1) { const yes = pick(c.r, has), no = QUADS.filter((q) => !has.includes(q)); if (no.length < 3) return null; return { skills: ["ABSTRACT"], d, ctx: `Think of the usual properties of quadrilaterals.`, ask: `Which of these ALWAYS has ${prop}?`, say: `A ____ always has ${prop}.`, answer: yes, wrong: sample(c.r, no, 3), solution: sol(`Quadrilaterals with ${prop}: ${list(has)}.`, `Of the options, only the ${yes} is in this list.`) }; }
    const set = d === 2 ? sample(c.r, QUADS, 4) : QUADS;
    const k = set.filter((q) => has.includes(q)).length;
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `Shapes: ${list(set)}.`, ask: `How many of these shapes ALWAYS have ${prop}?`, say: `____ of these shapes always have ${prop}.`, answer: k, wrong: near(c.r, k, [k + 1, k - 1, set.length - k, set.length].filter((x) => x >= 0)), solution: sol(`Check each shape:`, set.map((q) => `${q}: ${has.includes(q) ? "yes ✓" : "no ✗"}`), `So, ${k} shape${k === 1 ? "" : "s"}.`) };
  },
});

// ================================================================ placing a frame on a grid
export const placements = kind({
  id: "k-placements", skill: "ALGORITHMIC", pic: "never",
  at: { 5: ["CT-7", "CT-13"], 6: ["CT-8"] },
  make(c, d): Problem | null {
    const R = int(c.r, 3, 7), C = int(c.r, 3, 8), a = int(c.r, 1, 3), b = int(c.r, 2, 4);
    if (a > R || b > C || (a === 1 && b === 1)) return null;
    const one = (R - a + 1) * (C - b + 1);
    const rot = a !== b && b <= R && a <= C ? (R - b + 1) * (C - a + 1) : 0;
    const ans = d === 3 ? one + rot : one;
    if (d === 1) { const n = int(c.r, 2, 5); const sq = range(1, n).reduce((s, k) => s + (n - k + 1) ** 2, 0); return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `A ${n} by ${n} grid is drawn with equal small squares.`, ask: "How many squares of ALL sizes are there in the grid?", say: "There are ____ squares of all sizes.", answer: sq, wrong: near(c.r, sq, [n * n, sq - 1, 2 * n * n, sq + n]), solution: sol(`Count by size: a k by k square fits in (${n} − k + 1)² places.`, range(1, n).map((k) => `${k} by ${k}: ${(n - k + 1) ** 2}`), `Total = ${sq}.`) }; }
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `A frame that covers a block of ${a} row${a > 1 ? "s" : ""} × ${b} columns is placed on a grid of ${R} rows × ${C} columns so that it covers whole squares and stays inside the grid.${d === 3 ? " The frame may also be turned (to cover " + b + " rows × " + a + " columns)." : " The frame cannot be turned."}`, ask: "In how many different positions can it be placed?", say: "It can be placed in ____ different positions.", answer: ans, wrong: near(c.r, ans, [R * C, (R - a) * (C - b), one, ans + R].filter((x) => x > 0 && x !== ans)), solution: sol(`Slide the frame: across, its left edge can start in ${C} − ${b} + 1 = ${C - b + 1} columns; down, its top edge in ${R} − ${a} + 1 = ${R - a + 1} rows.`, `Positions = ${R - a + 1} × ${C - b + 1} = ${one}.`, d === 3 ? (rot ? `Turned: ${R - b + 1} × ${C - a + 1} = ${rot}. Total = ${one} + ${rot} = ${ans}.` : `Turned, the frame does not fit (or looks the same), so the total stays ${ans}.`) : false) };
  },
});

export const MATHS_KINDS = [hcfLcm, divisors, primes, squareCube, powers, baseConvert, decimalOrder, decimalBuild, fractionOrder, fractionOf, fractionShaded, intOps, expand, numberPyramid, magicGrid, perimeter, angleSum, vertAngles, triangleType, quadProps, placements];
