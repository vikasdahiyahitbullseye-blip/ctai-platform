/* eslint-disable @typescript-eslint/no-explicit-any */
// Reasoning kinds from the CBSE handbook: which statements are sufficient, what MUST be true, give and take, family
// puzzles, positions in a row, points games, "more than / less than" chains, pair sums, swapping to make sums equal,
// notes, choosing teams, matches in a pool, marking schemes, buttons and buses, doubling, symbols and codes.
import { type Problem, kind, int, pick, sample, sol, fmt, near, others, range, digits, digitSum, isSquare, list, shuffle, choose, LETTERS, NAMES } from "./h";

// ================================================================ statement sufficiency
const SUFF = [
  "Statement 1 alone is sufficient, but Statement 2 alone is not",
  "Statement 2 alone is sufficient, but Statement 1 alone is not",
  "Both statements together are needed",
  "Either statement alone is sufficient",
  "The two statements together are not sufficient",
];
type St<T> = { text: string; test: (x: T) => boolean };
type Scene<T> = { domain: T[]; intro: string; question: string; value: (x: T) => string | number; show: (x: T) => string; pool: (t: T) => St<T>[] };

function twoDigit(r: () => number): Scene<number> {
  const qs: [string, (x: number) => string | number][] = [["What is X?", (x) => x], ["Is X even?", (x) => (x % 2 === 0 ? "yes" : "no")], ["Is X greater than 50?", (x) => (x > 50 ? "yes" : "no")], ["Is X a multiple of 6?", (x) => (x % 6 === 0 ? "yes" : "no")]];
  const [question, value] = pick(r, qs);
  return {
    domain: range(10, 99), intro: "X is a two-digit number.", question, value, show: (x) => String(x),
    pool: (t) => {
      const tens = Math.floor(t / 10), ones = t % 10, s = digitSum(t);
      const lo = Math.max(10, t - int(r, 3, 15)), hi = Math.min(99, t + int(r, 3, 15));
      return [
        ...[3, 4, 5, 6, 7, 8, 9, 11, 12].filter((k) => t % k === 0).map((k) => ({ text: `X is a multiple of ${k}.`, test: (x: number) => x % k === 0 })),
        { text: `The sum of the digits of X is ${s}.`, test: (x) => digitSum(x) === s },
        { text: `X is between ${lo} and ${hi}.`, test: (x) => x > lo && x < hi },
        { text: `The tens digit of X is ${tens}.`, test: (x) => Math.floor(x / 10) === tens },
        { text: `The ones digit of X is ${ones}.`, test: (x) => x % 10 === ones },
        ...(isSquare(t) ? [{ text: "X is a perfect square.", test: isSquare }] : []),
        { text: `X is ${t % 2 ? "odd" : "even"}.`, test: (x) => x % 2 === t % 2 },
        ...(ones > tens ? [{ text: "The ones digit of X is greater than its tens digit.", test: (x: number) => x % 10 > Math.floor(x / 10) }] : []),
      ];
    },
  };
}
function ages(r: () => number): Scene<[number, number]> {
  const [A, B] = sample(r, NAMES, 2);
  const domain: [number, number][] = range(1, 45).flatMap((a) => range(1, 45).map((b) => [a, b] as [number, number]));
  return {
    domain, intro: `${A} and ${B} are friends of different ages.`, question: `What is ${A}'s age?`, value: (x) => x[0], show: (x) => `${A} ${x[0]}, ${B} ${x[1]}`,
    pool: ([a, b]) => [
      { text: `The sum of their ages is ${a + b} years.`, test: (x) => x[0] + x[1] === a + b },
      ...(a !== b ? [{ text: `${a > b ? A : B} is ${Math.abs(a - b)} years older than ${a > b ? B : A}.`, test: (x: [number, number]) => x[0] - x[1] === a - b }] : []),
      ...(a === 2 * b ? [{ text: `${A}'s age is twice ${B}'s age.`, test: (x: [number, number]) => x[0] === 2 * x[1] }] : []),
      { text: `${B} is ${b} years old.`, test: (x) => x[1] === b },
      { text: `In 5 years, ${A} will be ${a + 5} years old.`, test: (x) => x[0] === a + 5 - 5 },
    ],
  };
}
export const sufficiency = kind({
  id: "k-sufficiency", skill: "DECOMPOSITION", pic: "never",
  at: { 3: ["CT-7", "CT-9", "CT-12"], 4: ["CT-3", "CT-9", "CT-13"], 5: ["CT-8", "CT-9", "CT-13"], 7: ["CT-7", "CT-8"] },
  make(c, d): Problem | null {
    const want = d === 1 ? pick(c.r, [0, 1, 3]) : d === 2 ? pick(c.r, [0, 1, 2]) : pick(c.r, [2, 4, 3]);
    for (let tries = 0; tries < 40; tries++) {
      const sc = (c.cls >= 4 && c.r() < 0.4 ? ages(c.r) : twoDigit(c.r)) as Scene<unknown>;
      const t = pick(c.r, sc.domain);
      const pool = sc.pool(t);
      if (pool.length < 2) continue;
      const [s1, s2] = sample(c.r, pool, 2);
      const sols = (f: (x: unknown) => boolean) => sc.domain.filter(f);
      const decided = (xs: unknown[]) => xs.length > 0 && new Set(xs.map(sc.value)).size === 1;
      const a1 = sols(s1.test), a2 = sols(s2.test), ab = sols((x) => s1.test(x) && s2.test(x));
      const k = decided(a1) && decided(a2) ? 3 : decided(a1) ? 0 : decided(a2) ? 1 : decided(ab) ? 2 : 4;
      if (k !== want) continue;
      const desc = (xs: unknown[], name: string) => {
        const vals = [...new Set(xs.map(sc.value))];
        if (vals.length === 1) return `${name}: ${xs.length <= 6 ? `the possibilities are ${xs.map(sc.show).join("; ")}` : `${xs.length} possibilities`} — all give the same answer, **${vals[0]}**. Sufficient ✓`;
        return `${name}: ${xs.length <= 6 ? `${xs.map(sc.show).join("; ")}` : `many possibilities, for example ${xs.slice(0, 3).map(sc.show).join("; ")}`} — the answer could be ${vals.slice(0, 3).join(" or ")}. Not sufficient ✗`;
      };
      return {
        skills: ["DECOMPOSITION", "ABSTRACT"], d, fill: false,
        ctx: `Given below is a question followed by two statements. Decide which statement(s) are sufficient to answer it.\n\n${sc.intro} **Question: ${sc.question}**\n\n- Statement 1: ${s1.text}\n- Statement 2: ${s2.text}`,
        ask: "Which of the following is correct?",
        say: "The correct choice is: ____.",
        answer: SUFF[k], wrong: SUFF.filter((_, i) => i !== k).slice(0, 4),
        solution: sol(`Test each statement on its own, then both together.`, [desc(a1, "Statement 1 alone"), desc(a2, "Statement 2 alone"), ...(k === 2 || k === 4 ? [desc(ab, "Both together")] : [])], `So, the correct choice is: ${SUFF[k]}.`),
        hint: "A statement is sufficient only if every possibility it allows gives the same answer.",
      };
    }
    return null;
  },
});

// ================================================================ what MUST be true
let five: number[] | null = null;
const FIVE = () => (five ??= range(10000, 99999).filter((n) => digits(n).filter((x) => x % 2).length === 3));
type Concl<T> = { text: string; test: (x: T) => boolean; why?: string };
type IScene<T> = { stmt: string; domain: T[]; show: (x: T) => string; concl: Concl<T>[] };
function inferScenes(r: () => number, cls: number): IScene<any>[] {
  const S = int(r, 21, 59);
  const P = pick(r, [36, 48, 60, 72, 100, 64, 90]);
  const pairsS = range(1, S - 1).filter((a) => a <= S - a).map((a) => [a, S - a] as [number, number]);
  const pairsP = range(1, P).filter((a) => P % a === 0 && a <= P / a).map((a) => [a, P / a] as [number, number]);
  const out: IScene<any>[] = [
    { stmt: `The sum of two natural numbers is ${S}.`, domain: pairsS, show: ([a, b]) => `${a} and ${b}`, concl: [
      { text: "One number is odd and the other is even.", test: ([a, b]) => (a + b) % 2 === 1, why: `an odd total (${S}) needs one odd and one even number` },
      { text: "Both numbers are odd.", test: ([a, b]) => a % 2 === 1 && b % 2 === 1, why: "two odd numbers always add up to an even number" },
      { text: `The larger number is at least ${Math.ceil(S / 2)}.`, test: ([, b]) => b >= Math.ceil(S / 2), why: `if both were smaller than ${Math.ceil(S / 2)}, they could not add up to ${S}` },
      { text: "The product of the two numbers is even.", test: ([a, b]) => (a * b) % 2 === 0, why: "one of the numbers is even, and even × anything is even" },
      { text: "One number is a multiple of the other.", test: ([a, b]) => b % a === 0 },
      { text: `Both numbers are less than ${S - 5}.`, test: ([a, b]) => a < S - 5 && b < S - 5 },
      { text: "The two numbers are different.", test: ([a, b]) => a !== b, why: "equal numbers would give an even total" },
    ] },
    { stmt: `The product of two natural numbers is ${P}.`, domain: pairsP, show: ([a, b]) => `${a} × ${b}`, concl: [
      { text: "At least one of the numbers is even.", test: ([a, b]) => a % 2 === 0 || b % 2 === 0, why: `${P} is even, so it cannot be made by multiplying two odd numbers` },
      { text: "Both numbers are even.", test: ([a, b]) => a % 2 === 0 && b % 2 === 0 },
      { text: `Both numbers are factors of ${P}.`, test: ([a, b]) => P % a === 0 && P % b === 0, why: `each number divides ${P} exactly` },
      { text: `Both numbers are less than ${P}.`, test: ([a, b]) => a < P && b < P },
      { text: "The two numbers are different.", test: ([a, b]) => a !== b },
      { text: "One number is greater than 5.", test: ([a, b]) => a > 5 || b > 5, why: `5 × 5 = 25 is less than ${P}, so the numbers cannot both be 5 or less` },
    ] },
    { stmt: "Y is the sum of three consecutive natural numbers.", domain: range(1, 300).map((n) => [n, n + 1, n + 2]), show: (t) => `${t.join(" + ")} = ${t[0] * 3 + 3}`, concl: [
      { text: "Y is always divisible by 3.", test: (t) => (3 * t[0] + 3) % 3 === 0, why: "n + (n + 1) + (n + 2) = 3n + 3 = 3 × (n + 1)" },
      { text: "Y is always even.", test: (t) => (3 * t[0] + 3) % 2 === 0 },
      { text: "Y is always divisible by 6.", test: (t) => (3 * t[0] + 3) % 6 === 0 },
      { text: "Y is always odd.", test: (t) => (3 * t[0] + 3) % 2 === 1 },
      { text: "Y is always divisible by 9.", test: (t) => (3 * t[0] + 3) % 9 === 0 },
    ] },
  ];
  if (cls >= 3) out.push({ stmt: "X is the sum of two 3-digit numbers.", domain: range(200, 1998), show: (x) => String(x), concl: [
    { text: "X is at least 200.", test: (x) => x >= 200, why: "the smallest 3-digit number is 100, and 100 + 100 = 200" },
    { text: "X is less than 2,000.", test: (x) => x < 2000, why: "the largest 3-digit number is 999, and 999 + 999 = 1,998" },
    { text: "X is a 4-digit number.", test: (x) => x >= 1000 },
    { text: "X is a 3-digit number.", test: (x) => x < 1000 },
    { text: "X is even.", test: (x) => x % 2 === 0 },
  ] });
  if (cls >= 5) out.push({ stmt: "A 5-digit number has exactly three odd digits and two even digits.", domain: FIVE(), show: (x) => fmt(x), concl: [
    { text: "The sum of its digits is odd.", test: (x) => digitSum(x) % 2 === 1, why: "three odd digits add up to an odd number, and adding even digits keeps it odd" },
    { text: "The number is odd.", test: (x) => x % 2 === 1 },
    { text: "The number is divisible by 5.", test: (x) => x % 5 === 0 },
    { text: "Its first digit is odd.", test: (x) => Math.floor(x / 10000) % 2 === 1 },
    { text: "The sum of its digits is even.", test: (x) => digitSum(x) % 2 === 0 },
  ] });
  return out;
}
export const inference = kind({
  id: "k-inference", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-9"], 4: ["CT-3", "CT-12", "CT-13"], 5: ["CT-1", "CT-2", "CT-4"], 6: ["CT-5"] },
  make(c, d): Problem | null {
    const scenes = inferScenes(c.r, c.cls);
    const sc = pick(c.r, d === 1 ? scenes.slice(0, 2) : scenes);
    const always = sc.concl.filter((k) => k.why && sc.domain.every(k.test));
    const notAlways = sc.concl.filter((k) => !sc.domain.every(k.test));
    if (!always.length || notAlways.length < 3) return null;
    const ans = pick(c.r, always), wrong = sample(c.r, notAlways, 3);
    const counter = (k: Concl<any>) => { const x = sc.domain.find((y) => !k.test(y)); return `${k.text} ✗ — not always: for example ${sc.show(x)}.`; };
    return {
      skills: ["ABSTRACT", "DECOMPOSITION"], d, fill: false,
      ctx: `Statement: **${sc.stmt}**`,
      ask: "Which of the following MUST be true?",
      say: "From the statement we can be sure that: ____",
      answer: ans.text, wrong: wrong.map((w) => w.text),
      solution: sol(`A conclusion must hold for EVERY case the statement allows. One example where it fails is enough to reject it.`, [`${ans.text} ✓ — always, because ${ans.why}.`, ...wrong.map(counter)], `So, the conclusion that must be true is: ${ans.text}`),
      hint: "Look for one case that breaks each option.",
    };
  },
});

// ================================================================ give and take
export const giveTake = kind({
  id: "k-give-take", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-4", "CT-12"], 4: ["CT-7"], 5: ["CT-4"] },
  make(c, d): Problem | null {
    const n = d === 1 ? 3 : 4;
    const who = sample(c.r, NAMES, n);
    const thing = pick(c.r, ["chocolates", "pencils", "marbles", "stickers", "toffees"]);
    const start = who.map(() => int(c.r, 4, d === 1 ? 10 : 15));
    if (d === 3 && c.r() < 0.5) {
      const [a, b] = [Math.max(start[0], start[1]) + int(c.r, 4, 12), Math.min(start[0], start[1])];
      const diff = a - b;
      const mx = Math.ceil(diff / 2) - 1;
      if (mx < 1) return null;
      return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `Box 1 has ${a} ${thing} and Box 2 has ${b} ${thing}.`, ask: `What is the MAXIMUM number of ${thing} that can be shifted from Box 1 to Box 2, so that Box 1 still has MORE ${thing} than Box 2?`, say: `At most ____ ${thing} can be shifted from Box 1 to Box 2 so that Box 1 still has more.`, answer: mx, wrong: near(c.r, mx, [diff / 2, Math.floor(diff / 2), mx + 1, diff - 1].filter(Number.isInteger)), solution: sol(`Shifting one ${thing.slice(0, -1)} takes 1 from Box 1 and adds 1 to Box 2, so the gap closes by 2.`, `The gap now is ${a} − ${b} = ${diff}.`, [`Shift ${mx}: Box 1 has ${a - mx}, Box 2 has ${b + mx} — Box 1 still has more ✓`, `Shift ${mx + 1}: Box 1 has ${a - mx - 1}, Box 2 has ${b + mx + 1} — Box 1 no longer has more ✗`], `So, at most ${mx} can be shifted.`) };
    }
    const moves = Array.from({ length: d === 1 ? 2 : d === 2 ? 3 : 4 }, () => { const [x, y] = sample(c.r, range(0, n - 1), 2); return [x, y, int(c.r, 1, 3)] as [number, number, number]; });
    const now = [...start];
    const lines: string[] = [];
    for (const [x, y, k] of moves) { if (now[x] < k) return null; now[x] -= k; now[y] += k; lines.push(`${who[x]} gives ${k} to ${who[y]}: ${who.map((w, i) => `${w} ${now[i]}`).join(", ")}`); }
    const askMost = d >= 2 && c.r() < 0.5;
    const top = Math.max(...now);
    if (askMost && now.filter((x) => x === top).length > 1) return null;
    const target = pick(c.r, range(0, n - 1));
    const answer = askMost ? who[now.indexOf(top)] : now[target];
    return {
      skills: ["ALGORITHMIC"], d,
      ctx: `${list(who.map((w, i) => `${w} has ${start[i]}`))} ${thing}. Then, in this order:\n\n${moves.map(([x, y, k]) => `- ${who[x]} gives ${k} ${thing} to ${who[y]}.`).join("\n")}`,
      ask: askMost ? `Who has the MOST ${thing} at the end?` : `How many ${thing} does ${who[target]} have at the end?`,
      say: askMost ? `At the end, ____ has the most ${thing}.` : `At the end, ${who[target]} has ____ ${thing}.`,
      answer, wrong: askMost ? who.filter((w) => w !== answer) : near(c.r, now[target], [start[target], now[target] + 1, now[target] - 1, now[target] + 2]),
      solution: sol(`Follow the gifts one at a time and keep a running count:`, [`Start: ${who.map((w, i) => `${w} ${start[i]}`).join(", ")}`, ...lines], askMost ? `So, ${answer} has the most (${top}).` : `So, ${who[target]} has ${now[target]} ${thing} at the end.`),
      hint: "Each gift takes from one person and adds to another; the total never changes.",
    };
  },
});

// ================================================================ family puzzles
export const family = kind({
  id: "k-family", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-4"], 4: ["CT-9"] },
  make(c, d): Problem | null {
    const boys = int(c.r, 1, 4), girls = int(c.r, 1, 4);
    const boy = pick(c.r, ["Tom", "Ravi", "Kabir", "Om", "Yash"]);
    const girl = pick(c.r, ["Mira", "Sara", "Diya", "Tara", "Riya"]);
    const total = boys + girls;
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx: `${boy} (a boy) has ${boys - 1} brother${boys - 1 === 1 ? "" : "s"} and ${girls} sister${girls === 1 ? "" : "s"}.`, ask: `How many children are there in ${boy}'s family?`, say: `There are ____ children in the family.`, answer: total, wrong: near(c.r, total, [total - 1, total + 1, boys - 1 + girls]), solution: sol(`${boy} does not count himself among his brothers.`, `Boys = ${boy} + ${boys - 1} = ${boys}; girls = ${girls}.`, `Children = ${boys} + ${girls} = ${total}.`) };
    if (girls < 2) return null;
    // each sister has (girls-1) sisters, each brother has (boys-1) brothers
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `${boy} (a boy) has ${boys - 1} brother${boys - 1 === 1 ? "" : "s"}. Each of his sisters has ${girls - 1} sister${girls - 1 === 1 ? "" : "s"}.${d === 3 ? ` ${girl} is one of the sisters.` : ""}`, ask: d === 3 ? `How many brothers does ${girl} have?` : `How many children does ${boy}'s mother have?`, say: d === 3 ? `${girl} has ____ brothers.` : `The mother has ____ children.`, answer: d === 3 ? boys : total, wrong: d === 3 ? near(c.r, boys, [boys - 1, boys + 1, girls, total]) : near(c.r, total, [boys - 1 + girls - 1, total + 1, boys + girls - 1, total - 2]), solution: sol(`Think from inside the family:`, [`${boy} has ${boys - 1} brother${boys - 1 === 1 ? "" : "s"}, so there are ${boys} boys (with ${boy}).`, `A sister has ${girls - 1} sister${girls - 1 === 1 ? "" : "s"}, so there are ${girls} girls (with her).`], d === 3 ? `Every boy in the family is ${girl}'s brother, so ${girl} has ${boys} brothers.` : `Children = ${boys} + ${girls} = ${total}.`, d === 3 ? `So, ${girl} has ${boys} brothers.` : `So, the mother has ${total} children.`), hint: "Nobody is their own brother or sister." };
  },
});

// ================================================================ positions in a row
export const queue = kind({
  id: "k-queue", skill: "ABSTRACT", pic: "never",
  at: { 4: ["CT-3", "CT-8", "CT-9"], 8: ["CT-7"] },
  make(c, d): Problem | null {
    const [A, B] = sample(c.r, NAMES, 2);
    const N = int(c.r, 15, 50);
    if (d === 1) { const p = int(c.r, 2, N - 1), q = N - p + 1; return { skills: ["ABSTRACT"], d, ctx: `In a row of children, ${A} is ${p}th from the left end and ${q}th from the right end.`, ask: "How many children are in the row?", say: "There are ____ children in the row.", answer: N, wrong: near(c.r, N, [p + q, p + q - 2, N + 2]), solution: sol(`Count from the left up to ${A}: ${p} children (with ${A}).`, `Count from the right up to ${A}: ${q} children (with ${A}).`, `${A} is counted twice, so total = ${p} + ${q} − 1 = ${N}.`) }; }
    const p = int(c.r, 2, N - 3), qR = int(c.r, 2, N - 3); // A is p from left; B is qR from right
    const bL = N - qR + 1;
    if (bL === p) return null;
    const between = Math.abs(bL - p) - 1;
    if (d === 2) return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `${N} children stand in a row. ${A} is ${p}th from the left end, and ${B} is ${qR}th from the right end.`, ask: `How many children stand between ${A} and ${B}?`, say: `____ children stand between ${A} and ${B}.`, answer: between, wrong: near(c.r, between, [between + 1, between + 2, Math.abs(N - p - qR)]), solution: sol(`Write both positions from the LEFT end.`, [`${A}: ${p}th from the left.`, `${B}: ${qR}th from the right = ${N} − ${qR} + 1 = ${bL}th from the left.`], `Children between = ${Math.max(p, bL)} − ${Math.min(p, bL)} − 1 = ${between}.`) };
    const k = pick(c.r, [5, 10]);
    const L = int(c.r, 3, 9) * k; // row length multiple
    const ap = k * int(c.r, 1, L / k - 1), bp = ap + k * int(c.r, 1, 3);
    if (bp > L) return null;
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `In a row of ${L} children, both ${A} and ${B} stand at positions that are multiples of ${k} from the left end. ${B} is ${bp - ap} places to the right of ${A}, and ${A} is ${L - ap + 1}th from the right end.`, ask: `What is ${B}'s position from the LEFT end?`, say: `${B} is ____th from the left end.`, answer: bp, wrong: near(c.r, bp, [ap, L - bp + 1, bp + k, ap + bp]), solution: sol(`${A} is ${L - ap + 1}th from the right, so from the left ${A} is ${L} − ${L - ap + 1} + 1 = ${ap}th.`, `${B} is ${bp - ap} places to the right: ${ap} + ${bp - ap} = ${bp}th from the left — and ${bp} is a multiple of ${k} ✓.`) };
  },
});

// ================================================================ points games
export const pointsGame = kind({
  id: "k-points-game", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-4"], 4: ["CT-7"] },
  make(c, d): Problem | null {
    const [A, B, C2] = sample(c.r, NAMES, 3);
    if (d <= 2) {
      const win = int(c.r, 2, 5), lose = int(c.r, 1, 2), rounds = int(c.r, 6, 12), w = int(c.r, 2, rounds - 1);
      const pts = w * win - (rounds - w) * lose;
      return { skills: ["ALGORITHMIC"], d, ctx: `${A} and ${B} play ${rounds} rounds of a game. In each round, the winner gets ${win} points and the loser loses ${lose} point${lose > 1 ? "s" : ""} (points can go below zero). There are no draws. ${A} wins ${w} rounds.`, ask: `How many points does ${A} have at the end (starting from 0)?`, say: `${A} ends with ____ points.`, answer: pts, wrong: near(c.r, pts, [w * win, w * win + (rounds - w) * lose, (rounds - w) * win - w * lose], 3, true), solution: sol(`${A} wins ${w} rounds and loses ${rounds} − ${w} = ${rounds - w} rounds.`, [`Points won: ${w} × ${win} = ${w * win}`, `Points lost: ${rounds - w} × ${lose} = ${(rounds - w) * lose}`], `Total = ${w * win} − ${(rounds - w) * lose} = ${pts}.`) };
    }
    const each = pick(c.r, [5, 10]);
    const winners = Array.from({ length: int(c.r, 3, 5) }, () => int(c.r, 0, 2));
    const pts = [100, 100, 100];
    const names = [A, B, C2];
    for (const wi of winners) for (let j = 0; j < 3; j++) if (j !== wi) { pts[j] -= each; pts[wi] += each; }
    const t = int(c.r, 0, 2);
    return { skills: ["ALGORITHMIC"], d, ctx: `${list(names)} start a game with 100 points each. After each round, the winner takes ${each} points from EACH of the other two players. The winners of the rounds, in order, are: ${winners.map((i) => names[i]).join(", ")}.`, ask: `How many points does ${names[t]} have at the end?`, say: `${names[t]} has ____ points at the end.`, answer: pts[t], wrong: near(c.r, pts[t], [100 + winners.filter((i) => i === t).length * each - winners.filter((i) => i !== t).length * each, pts[t] + each, pts[t] - each, 100]), solution: sol(`A win gives +${2 * each} (${each} from each of the other two). A round won by someone else gives −${each}.`, [`${names[t]} wins ${winners.filter((i) => i === t).length} round(s): +${2 * each * winners.filter((i) => i === t).length}`, `${names[t]} loses ${winners.filter((i) => i !== t).length} round(s): −${each * winners.filter((i) => i !== t).length}`], `Points = 100 + ${2 * each * winners.filter((i) => i === t).length} − ${each * winners.filter((i) => i !== t).length} = ${pts[t]}.`) };
  },
});

// ================================================================ "more than / less than" chains
export const differences = kind({
  id: "k-differences", skill: "DECOMPOSITION", pic: "never",
  at: { 3: ["CT-10", "CT-11"], 4: ["CT-6", "CT-7", "CT-8", "CT-10"], 5: ["CT-4", "CT-5", "CT-8"] },
  make(c, d): Problem | null {
    const th = pick(c.r, [
      { what: "weighs", unit: "kg", more: "more than", less: "less than", things: ["Rheya", "her father", "her mother", "her brother"], base: [10, 60] },
      { what: "is", unit: "cm", more: "taller than", less: "shorter than", things: ["the tower", "the pole", "the building", "the tree"], base: [20, 90] },
      { what: "has", unit: "₹", more: "more than", less: "less than", things: ["Ram", "Rohit", "Rohan", "Raghav"], base: [50, 200] },
      { what: "threw the javelin", unit: "m", more: "farther than", less: "shorter than", things: ["Tom", "Sam", "Ali", "Jai"], base: [20, 60] },
    ]);
    const n = d === 1 ? 2 : 3;
    const vals = [int(c.r, th.base[0], th.base[1])];
    const clues: string[] = [];
    const steps: string[] = [];
    for (let i = 1; i <= n; i++) {
      const from = int(c.r, 0, i - 1), k = int(c.r, 2, 15), up = c.r() < 0.5;
      const v = vals[from] + (up ? k : -k);
      if (v <= 0) return null;
      vals.push(v);
      const unitK = th.unit === "₹" ? `₹${k}` : `${k} ${th.unit}`;
      clues.push(`${cap0(th.things[i])} ${th.what} ${unitK} ${up ? th.more : th.less} ${th.things[from]}.`);
      steps.push(`${cap0(th.things[i])}: ${fmtU(vals[from], th.unit)} ${up ? "+" : "−"} ${k} = ${fmtU(v, th.unit)}`);
    }
    const t = n;
    const askDiff = d === 3;
    const j = int(c.r, 1, n - 1);
    const answer = askDiff ? Math.abs(vals[t] - vals[j]) : vals[t];
    return {
      skills: ["DECOMPOSITION", "ALGORITHMIC"], d,
      ctx: `${cap0(th.things[0])} ${th.what} ${fmtU(vals[0], th.unit)}.\n\n${clues.map((x) => `- ${x}`).join("\n")}`,
      ask: askDiff ? `What is the difference between ${th.things[t]} and ${th.things[j]}?` : `How much does ${th.things[t]} ${th.what === "is" ? "measure" : th.what === "has" ? "have" : th.what === "weighs" ? "weigh" : "throw"}?`,
      say: askDiff ? `The difference between ${th.things[t]} and ${th.things[j]} is ____ ${th.unit === "₹" ? "rupees" : th.unit}.` : `${cap0(th.things[t])}: ____ ${th.unit === "₹" ? "rupees" : th.unit}.`,
      answer, wrong: near(c.r, answer, [vals[t - 1], vals[0], answer + 2, Math.abs(vals[t] - vals[0])]),
      unitNote: th.unit === "₹" ? "in rupees" : `in ${th.unit}`,
      solution: sol(`Work out each one from the clue that links it to a known value:`, [`${cap0(th.things[0])}: ${fmtU(vals[0], th.unit)} (given)`, ...steps], askDiff ? `Difference = ${fmtU(Math.max(vals[t], vals[j]), th.unit)} − ${fmtU(Math.min(vals[t], vals[j]), th.unit)} = ${fmtU(answer, th.unit)}.` : `So, the answer is ${fmtU(answer, th.unit)}.`),
      hint: "Start from the value you know and follow the clues one by one.",
    };
  },
});
const cap0 = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const fmtU = (v: number, u: string) => (u === "₹" ? `₹${fmt(v)}` : `${fmt(v)} ${u}`);

// ================================================================ sums of pairs
export const pairSums = kind({
  id: "k-pair-sums", skill: "ABSTRACT", pic: "never",
  at: { 5: ["CT-8"], 7: ["CT-4"] },
  make(c, d): Problem | null {
    const [a, b, cc] = [int(c.r, 15, 45), int(c.r, 15, 45), int(c.r, 15, 45)];
    if (new Set([a, b, cc]).size < 3) return null;
    const names = ["A", "B", "C"];
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx: `The total weight of A and B is ${a + b} kg. B weighs ${b} kg.`, ask: "How much does A weigh?", say: "A weighs ____ kg.", answer: a, wrong: near(c.r, a, [a + b, b, a + 1]), unitNote: "in kg", solution: sol(`A = (A + B) − B = ${a + b} − ${b} = ${a} kg.`) };
    const tot = a + b + cc;
    const ask = d === 2 ? 1 : pick(c.r, [0, 2]);
    const v = [a, b, cc][ask];
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `Three friends A, B and C are weighed in pairs:\n\n- A and B together weigh ${a + b} kg.\n- B and C together weigh ${b + cc} kg.\n- A and C together weigh ${a + cc} kg.`, ask: `How much does ${names[ask]} weigh?`, say: `${names[ask]} weighs ____ kg.`, answer: v, wrong: near(c.r, v, [tot, (a + b) / 2, tot - v, v + 2].filter(Number.isInteger)), unitNote: "in kg", solution: sol(`Add all three pairs: every friend is counted twice.`, `2 × (A + B + C) = ${a + b} + ${b + cc} + ${a + cc} = ${2 * tot}, so A + B + C = ${tot} kg.`, `${names[ask]} = ${tot} − (the pair without ${names[ask]}) = ${tot} − ${tot - v} = ${v} kg.`) };
  },
});

// ================================================================ swap to make the sums equal
export const swapEqual = kind({
  id: "k-swap-equal", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-12"], 6: ["CT-1"] },
  make(c, d): Problem | null {
    const n = d === 1 ? 3 : 4;
    let A: number[] = [], B: number[] = [], sa = 0, sb = 0, need = 0, swaps: number[][] = [];
    for (let tries = 0; tries < 80; tries++) {
      A = sample(c.r, range(1, c.cls <= 3 ? 20 : 60), n); B = sample(c.r, range(1, c.cls <= 3 ? 20 : 60).filter((x) => !A.includes(x)), n);
      sa = A.reduce((s, x) => s + x, 0); sb = B.reduce((s, x) => s + x, 0);
      if ((sa - sb) % 2 || sa === sb) continue;
      need = (sa - sb) / 2;
      swaps = A.flatMap((x) => B.filter((y) => x - y === need).map((y) => [x, y]));
      if (swaps.length === 1) break;
    }
    if (swaps.length !== 1) return null;
    const [x, y] = swaps[0];
    const wrong = [[A[0], B[0]], [A[1], B[1]], [A[n - 1], B[0]], [A[0], B[n - 1]]].filter(([p, q]) => !(p === x && q === y)).map(([p, q]) => `${p} and ${q}`);
    return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `Row 1: **${A.join(", ")}**\n\nRow 2: **${B.join(", ")}**`, ask: "Which two numbers (one from each row) should be exchanged, so that the sums of the two rows become EQUAL?", say: "Exchange ____ to make the sums equal.", fill: false, answer: `${x} and ${y}`, wrong, solution: sol(`Sum of Row 1 = ${sa}; sum of Row 2 = ${sb}. The difference is ${Math.abs(sa - sb)}.`, `An exchange moves the difference of the two numbers from one row to the other, so the gap changes by twice that difference. We need two numbers that differ by ${Math.abs(sa - sb)} ÷ 2 = ${Math.abs(need)}, with the bigger one in Row ${need > 0 ? 1 : 2}.`, `Only ${x} (Row 1) and ${y} (Row 2) work: the rows become ${sa - x + y} and ${sb - y + x} ✓.`, `So, exchange ${x} and ${y}.`) };
  },
});

// ================================================================ notes
export const notes = kind({
  id: "k-notes", skill: "DECOMPOSITION", pic: "never",
  at: { 3: ["CT-12"], 4: ["CT-10"] },
  make(c, d): Problem | null {
    const den = [10, 20, 50];
    const k = d === 1 ? 3 : 4;
    const combos = (total: number) => { const out: number[][] = []; for (let a = 0; a <= k; a++) for (let b = 0; a + b <= k; b++) { const e = k - a - b; if (10 * a + 20 * b + 50 * e === total) out.push([a, b, e]); } return out; };
    const desc = (x: number[]) => x.map((n, i) => (n ? `${n} × ₹${den[i]}` : "")).filter(Boolean).join(" + ");
    if (d <= 2) {
      const total = pick(c.r, range(k * 10, k * 50).filter((t) => t % 10 === 0 && combos(t).length === 1));
      if (!total) return null;
      const [x] = combos(total);
      const ans = desc(x);
      const wrongs = range(k * 10, k * 50).filter((t) => t % 10 === 0 && t !== total).flatMap(combos).map(desc);
      return { skills: ["DECOMPOSITION"], d, fill: false, ctx: `A has exactly ${k} notes. Each note is ₹10, ₹20 or ₹50, and together they make ₹${total}.`, ask: "Which notes does A have?", say: "A has ____.", answer: ans, wrong: sample(c.r, others(ans, wrongs), 3), solution: sol(`Try the number of ₹50 notes first (most to least), and fill the rest with ₹20 and ₹10 notes:`, `${desc(x)} = ₹${total} with ${k} notes ✓; no other mix of ${k} notes makes ₹${total}.`, `So, A has ${ans}.`) };
    }
    const total = pick(c.r, [100, 110, 120, 130, 140, 150, 160, 170]);
    const two = combos(total).filter((x) => x.filter((n) => n > 0).length === 2);
    if (!two.length) return null;
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `B has exactly ${k} notes worth ₹${total} in all. The notes are of exactly TWO kinds out of ₹10, ₹20 and ₹50.`, ask: "In how many different ways can B have these notes?", say: "B can have the notes in ____ different ways.", answer: two.length, wrong: near(c.r, two.length, [combos(total).length, two.length + 1, two.length + 2, 3]), solution: sol(`List every mix of ${k} notes that makes ₹${total}:`, combos(total).map((x) => `${desc(x)}${x.filter((n) => n > 0).length === 2 ? " ✓ (two kinds)" : " ✗ (not exactly two kinds)"}`), `So, there are ${two.length} way${two.length === 1 ? "" : "s"}.`) };
  },
});

// ================================================================ choosing (teams, pairs, combinations)
export const combos = kind({
  id: "k-combos", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-5", "CT-12"], 8: ["CT-2"] },
  make(c, d): Problem | null {
    if (d === 1) {
      const a = int(c.r, 2, 6), b = int(c.r, 2, 7);
      const [x, y, x1, y1] = pick(c.r, [["shirts", "shorts", "shirt", "pair of shorts"], ["owls", "trees", "owl", "tree"], ["sandwiches", "juices", "sandwich", "juice"], ["caps", "scarves", "cap", "scarf"]]);
      return { skills: ["ALGORITHMIC"], d, ctx: `There are ${a} different ${x} and ${b} different ${y}.`, ask: `How many different pairs of 1 ${x1} and 1 ${y1} can be made?`, say: `____ different pairs can be made.`, answer: a * b, wrong: near(c.r, a * b, [a + b, a * b - 1, a * b + a]), solution: sol(`Each of the ${a} ${x} can go with each of the ${b} ${y}.`, `Pairs = ${a} × ${b} = ${a * b}.`) };
    }
    const n = d === 2 ? int(c.r, 4, 5) : int(c.r, 5, 7);
    const ppl = sample(c.r, NAMES, n);
    const size = d === 2 ? 2 : 3;
    const [p, q] = sample(c.r, ppl, 2);
    const all = choose(ppl, size);
    const okT = d === 3 ? all.filter((t) => !(t.includes(p) && t.includes(q))) : all;
    const ans = okT.length;
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `A coach must pick a team of ${size} players from ${n} friends: ${list(ppl)}.${d === 3 ? ` ${p} and ${q} cannot be in the same team.` : ""}`, ask: "How many different teams can be picked?", say: "____ different teams can be picked.", answer: ans, wrong: near(c.r, ans, [all.length, n * (n - 1), ans + 1, ans - 1]), solution: sol(`List the teams in order so none is missed:`, okT.length <= 20 ? okT.map((t) => t.join("–")).join("; ") : `${okT.slice(0, 12).map((t) => t.join("–")).join("; ")}; …`, d === 3 ? `All teams of ${size}: ${all.length}. Teams with both ${p} and ${q}: ${all.length - ans}. Allowed: ${all.length} − ${all.length - ans} = ${ans}.` : `That makes ${ans} teams.`, `So, ${ans} teams can be picked.`) };
  },
});

// ================================================================ matches in pools
export const matches = kind({
  id: "k-matches", skill: "DECOMPOSITION", pic: "never",
  at: { 5: ["CT-6"] },
  make(c, d): Problem | null {
    const n = d === 1 ? int(c.r, 3, 6) : int(c.r, 4, 6);
    const one = (n * (n - 1)) / 2;
    if (d === 1) return { skills: ["DECOMPOSITION"], d, ctx: `${n} teams are in a pool. Every team plays every other team exactly once.`, ask: "How many matches are played?", say: "____ matches are played.", answer: one, wrong: near(c.r, one, [n * (n - 1), n * n, one + n]), solution: sol(`Each team plays ${n - 1} matches, so ${n} × ${n - 1} = ${n * (n - 1)} — but every match has two teams and has been counted twice.`, `Matches = ${n * (n - 1)} ÷ 2 = ${one}.`) };
    const pools = d === 2 ? 2 : int(c.r, 2, 3), top = d === 3 ? 2 : 1;
    const semis = pools * top;
    const knock = semis - 1;
    const total = pools * one + (d === 3 ? knock : 1);
    const last = d === 3 ? `The top ${top} teams of each pool then play knockout matches (the loser of each match goes out) until one champion is left.` : `The winners of the two pools then play one final.`;
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `${pools * n} teams are divided into ${pools} pools of ${n} teams. Within a pool, every team plays every other team once. ${last}`, ask: "How many matches are played in all?", say: "____ matches are played in all.", answer: total, wrong: near(c.r, total, [pools * one, pools * n * (n - 1) + 1, total + 1, (pools * n * (pools * n - 1)) / 2]), solution: sol(`Split the tournament into parts:`, [`One pool: ${n} × ${n - 1} ÷ 2 = ${one} matches; ${pools} pools: ${pools * one}.`, d === 3 ? `Knockout: ${semis} teams; every match knocks out one team and ${semis - 1} teams must go out, so ${knock} matches.` : `Final: 1 match.`], `Total = ${pools * one} + ${d === 3 ? knock : 1} = ${total}.`) };
  },
});

// ================================================================ marking schemes
export const marking = kind({
  id: "k-marking", skill: "ALGORITHMIC", pic: "never",
  at: { 4: ["CT-14"], 5: ["CT-6"] },
  make(c, d): Problem | null {
    const plus = pick(c.r, [2, 3, 4]), minus = 1;
    const N = int(c.r, 20, 40), att = int(c.r, N - 5, N), wrong = int(c.r, 1, Math.min(8, att - 1)), right = att - wrong;
    const score = right * plus - wrong * minus;
    const who = pick(c.r, NAMES);
    if (d <= 2) return { skills: ["ALGORITHMIC"], d, ctx: `In a test of ${N} questions, each CORRECT answer gets ${plus} marks, each WRONG answer loses ${minus} mark, and a question not attempted gets 0. ${who} attempts ${att} questions and gets ${wrong} of them wrong.`, ask: `What is ${who}'s score?`, say: `${who}'s score is ____.`, answer: score, wrong: near(c.r, score, [right * plus, att * plus - wrong, (right - wrong) * plus, score + plus]), solution: sol(`Correct answers = ${att} − ${wrong} = ${right}.`, [`Marks for correct: ${right} × ${plus} = ${right * plus}`, `Marks lost: ${wrong} × ${minus} = ${wrong}`], `Score = ${right * plus} − ${wrong} = ${score}.`) };
    // find right from score
    return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `In a test, each CORRECT answer gets ${plus} marks and each WRONG answer loses ${minus} mark. ${who} attempts ${att} questions and scores ${score}.`, ask: `How many questions did ${who} get WRONG?`, say: `${who} got ____ questions wrong.`, answer: wrong, wrong: near(c.r, wrong, [right, wrong + 1, wrong - 1, Math.round(score / plus)]), solution: sol(`If all ${att} were correct, the score would be ${att} × ${plus} = ${att * plus}.`, `Each wrong answer changes +${plus} into −${minus}: a drop of ${plus + minus}.`, `Drop = ${att * plus} − ${score} = ${att * plus - score}, so wrong answers = ${att * plus - score} ÷ ${plus + minus} = ${wrong}.`, `Check: ${right} × ${plus} − ${wrong} = ${score} ✓`) };
  },
});

// ================================================================ buttons that change a container
export const buttonOps = kind({
  id: "k-button-ops", skill: "ALGORITHMIC", pic: "never",
  at: { 4: ["CT-7"] },
  make(c, d): Problem | null {
    let blue = int(c.r, 12, 25), red = int(c.r, 8, 20);
    const b0 = blue, r0 = red;
    const rb = int(c.r, 1, 3), ra = int(c.r, 1, 3), bb = int(c.r, 1, 3), ba = int(c.r, 1, 3);
    const seq = Array.from({ length: d + 2 }, () => pick(c.r, ["Red", "Blue"]));
    const lines: string[] = [];
    for (const s of seq) { if (s === "Red") { blue -= rb; red += ra; } else { red -= bb; blue += ba; } if (blue < 0 || red < 0) return null; lines.push(`${s}: blue ${blue}, red ${red}`); }
    const askBlue = c.r() < 0.5;
    const answer = askBlue ? blue : red;
    return { skills: ["ALGORITHMIC"], d, ctx: `A container has ${b0} blue balls and ${r0} red balls.\n\n- Pressing the RED button removes ${rb} blue ball${rb > 1 ? "s" : ""} and adds ${ra} red ball${ra > 1 ? "s" : ""}.\n- Pressing the BLUE button removes ${bb} red ball${bb > 1 ? "s" : ""} and adds ${ba} blue ball${ba > 1 ? "s" : ""}.\n\nThe buttons are pressed in this order: ${seq.join(", ")}.`, ask: `How many ${askBlue ? "blue" : "red"} balls are in the container at the end?`, say: `At the end there are ____ ${askBlue ? "blue" : "red"} balls.`, answer, wrong: near(c.r, answer, [askBlue ? red : blue, askBlue ? b0 : r0, answer + 1, answer - 1]), solution: sol(`Follow the presses one at a time:`, [`Start: blue ${b0}, red ${r0}`, ...lines], `So, there are ${answer} ${askBlue ? "blue" : "red"} balls at the end.`) };
  },
});

// ================================================================ passengers on a bus or train
export const busOps = kind({
  id: "k-bus-ops", skill: "ALGORITHMIC", pic: "never",
  at: { 7: ["CT-2", "CT-8"], 8: ["CT-6"] },
  make(c, d): Problem | null {
    const frac = c.theme.ch === 8 && c.cls === 7;
    let n = frac ? 4 * int(c.r, 8, 20) : int(c.r, 15, 35);
    const start = n;
    const stops = ["Pune", "Satara", "Kolhapur", "Belgaum"].slice(0, d + 1);
    const lines: string[] = [], text: string[] = [];
    for (const s of stops) {
      if (frac) { const fs = [2, 3, 4, 5].filter((k) => n % k === 0); if (!fs.length) return null; const f = pick(c.r, fs); const off = n / f, on = int(c.r, 5, 30); n = n - off + on; text.push(`At ${s}, 1/${f} of the passengers get off and ${on} get on.`); lines.push(`${s}: ${n + off - on} − ${off} (1/${f}) + ${on} = ${n}`); }
      else { const off = int(c.r, 1, Math.min(10, n)), on = int(c.r, 0, 12); n = n - off + on; text.push(`At ${s}, ${off} get off and ${on} get on.`); lines.push(`${s}: ${n + off - on} − ${off} + ${on} = ${n}`); }
    }
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `A bus leaves Mumbai with ${start} passengers.\n\n${text.map((t) => `- ${t}`).join("\n")}`, ask: `How many passengers are on the bus after ${stops[stops.length - 1]}?`, say: `After ${stops[stops.length - 1]}, there are ____ passengers.`, answer: n, wrong: near(c.r, n, [start, n + 2, n - 3, start + 10]), solution: sol(`Work stop by stop, always from the number on the bus at that moment:`, lines, `So, ${n} passengers are on the bus.`) };
  },
});

// ================================================================ doubling and halving (work backwards)
export const doubling = kind({
  id: "k-doubling", skill: "ALGORITHMIC", pic: "never",
  at: { 4: ["CT-9"], 5: ["CT-2"] },
  make(c, d): Problem | null {
    if (d <= 2) {
      const day = int(c.r, 10, 30), k = d === 1 ? 1 : 2;
      const part = k === 1 ? "half" : "a quarter";
      return { skills: ["ALGORITHMIC", "PATTERN"], d, ctx: `A water lily in a pond doubles in size every day. On day ${day} it covers the WHOLE pond.`, ask: `On which day did it cover ${part} of the pond?`, say: `It covered ${part} of the pond on day ____.`, answer: day - k, wrong: near(c.r, day - k, [Math.floor(day / 2), Math.floor(day / 4), day - k - 1, day - 1 - (k === 1 ? 1 : 0)]), solution: sol(`Work backwards: the day before, the lily was half as big.`, [`Day ${day}: whole pond`, `Day ${day - 1}: half`, ...(k === 2 ? [`Day ${day - 2}: a quarter`] : [])], `So, the answer is day ${day - k}.`) };
    }
    const buyers = int(c.r, 3, 4), left = int(c.r, 1, 5), extra = pick(c.r, [1, 2]);
    let n = left; const back: string[] = [];
    for (let i = buyers; i >= 1; i--) { const before = 2 * (n + extra); back.push(`Before buyer ${i}: (${n} + ${extra}) × 2 = ${before}`); n = before; }
    return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `In a shop, ${buyers} buyers come in one by one. Each buyer buys HALF of the chocolates in the shop and then ${extra} more. After the last buyer, ${left} chocolate${left > 1 ? "s are" : " is"} left.`, ask: "How many chocolates were in the shop at the start?", say: "There were ____ chocolates at the start.", answer: n, wrong: near(c.r, n, [left * 2 ** buyers, n - extra * 2, n + 2, n / 2]), solution: sol(`Work backwards. If a buyer leaves L chocolates, the shop had (L + ${extra}) × 2 before that buyer.`, back, `So, there were ${n} chocolates at the start.`) };
  },
});

// ================================================================ operators and symbols
export const operatorSymbols = kind({
  id: "k-operator-symbols", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-8"], 4: ["CT-7"], 5: ["CT-2", "CT-9"], 6: ["CT-10"], 7: ["CT-2", "CT-4"] },
  make(c, d): Problem | null {
    const syms = ["#", "@", "$", "&"];
    const ops = shuffle(c.r, ["+", "−", "×", "÷"]);
    const map = Object.fromEntries(syms.map((s, i) => [s, ops[i]]));
    const ev = (s: string) => Function(`return (${s.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")})`)() as number;
    if (d === 3 && c.cls >= 5) {
      // which operator CANNOT go in place of @ so that  a @ b < c
      const a = int(c.r, 6, 15), b = int(c.r, 1, 4), cc = int(c.r, a, a + b * 2);
      const res = ["+", "−", "×", "÷"].map((o) => ({ o, v: ev(`${a} ${o} ${b}`) }));
      const bad = res.filter((x) => !(x.v < cc));
      if (bad.length !== 1) return null;
      return { skills: ["ABSTRACT"], d, ctx: `In **${a} @ ${b} < ${cc}**, "@" stands for one of +, −, × and ÷.`, ask: `Which operator CANNOT replace "@" (the statement would be false)?`, say: `The operator ____ cannot replace "@".`, answer: bad[0].o, wrong: res.filter((x) => x !== bad[0]).map((x) => x.o), solution: sol(`Try each operator:`, res.map((x) => `${a} ${x.o} ${b} = ${Number.isInteger(x.v) ? x.v : x.v.toFixed(2)} ${x.v < cc ? `< ${cc} ✓` : `is not less than ${cc} ✗`}`), `So, ${bad[0].o} cannot replace "@".`) };
    }
    const n = d === 1 ? 2 : 3;
    const nums = Array.from({ length: n + 1 }, () => int(c.r, 2, 9));
    const used = sample(c.r, syms, n);
    const expr = nums.map((x, i) => (i < n ? `${x} ${used[i]} ` : `${x}`)).join("");
    const real = nums.map((x, i) => (i < n ? `${x} ${map[used[i]]} ` : `${x}`)).join("");
    const v = ev(real);
    if (!Number.isInteger(v) || v < 0) return null;
    const leftToRight = (() => { let acc = nums[0]; for (let i = 0; i < n; i++) acc = ev(`${acc} ${map[used[i]]} ${nums[i + 1]}`); return acc; })();
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `In a code, ${syms.map((s) => `"${s}" means "${map[s]}"`).join(", ")}.`, ask: `What is the value of **${expr}**? (Use the usual order: × and ÷ before + and −.)`, say: `${expr} = ____ (× and ÷ before + and −).`, answer: v, wrong: near(c.r, v, [Number.isInteger(leftToRight) ? leftToRight : v + 3, v + nums[0], Math.abs(v - nums[n]), v + 1]), solution: sol(`Replace each symbol by its operator: ${expr} → **${real}**.`, `Do × and ÷ first, then + and − from left to right: ${real} = ${v}.`, `So, the value is ${v}.`) };
  },
});

// ================================================================ number codes
export const codeNum = kind({
  id: "k-code-num", skill: "PATTERN", pic: "never",
  at: { 6: ["CT-5"], 7: ["CT-2"], 8: ["CT-3"] },
  make(c, d): Problem | null {
    const rules: [string, (n: number) => number][] = [["n × n + 1", (n) => n * n + 1], ["2 × n + 3", (n) => 2 * n + 3], ["n × (n + 1)", (n) => n * (n + 1)], ["n × n − 1", (n) => n * n - 1], ["3 × n − 1", (n) => 3 * n - 1], ["n × n × n", (n) => n ** 3], ["n × n + n + 1", (n) => n * n + n + 1]];
    const [txt, f] = pick(c.r, d === 1 ? rules.slice(1, 2).concat(rules.slice(4, 5)) : rules);
    const ins = sample(c.r, range(1, 9), 4).sort((a, b) => a - b);
    const fits = rules.filter(([, g]) => ins.slice(0, 3).every((n) => g(n) === f(n)));
    if (new Set(fits.map(([, g]) => g(ins[3]))).size !== 1) return null;
    const ans = f(ins[3]);
    return { skills: ["PATTERN", "ABSTRACT"], d, ctx: `In a certain code, ${ins.slice(0, 3).map((n) => `${n} is coded as ${f(n)}`).join(", ")}.`, ask: `In the same way, how is ${ins[3]} coded?`, say: `${ins[3]} is coded as ____.`, answer: ans, wrong: near(c.r, ans, rules.map(([, g]) => g(ins[3]))), solution: sol(`Look for one rule that turns every number into its code:`, ins.slice(0, 3).map((n) => `${n} → ${txt.replace(/n/g, String(n))} = ${f(n)} ✓`), `Rule: code = ${txt}.`, `${ins[3]} → ${txt.replace(/n/g, String(ins[3]))} = **${ans}**.`) };
  },
});

// ================================================================ letter series
export const letterSeries = kind({
  id: "k-letter-series", skill: "PATTERN", pic: "never",
  at: { 3: ["CT-1", "CT-8"] },
  make(c, d): Problem | null {
    const L = (i: number) => LETTERS[((i % 26) + 26) % 26];
    if (d === 1) { const s = int(c.r, 0, 10), k = int(c.r, 2, 4); const terms = range(0, 4).map((i) => L(s + i * k)); const ans = L(s + 5 * k); return { skills: ["PATTERN"], d, ctx: `Look at the series: **${terms.join(", ")}, ?**`, ask: `What will come in place of "?"`, say: `The next letter is ____.`, answer: ans, wrong: others(ans, [L(s + 5 * k + 1), L(s + 4 * k + 1), L(s + 6 * k)]), solution: sol(`Count the jumps in the alphabet: each letter is ${k} places after the one before (${terms.slice(0, 2).join(" → ")}).`, `${terms[4]} + ${k} places → **${ans}**.`) }; }
    if (d === 2) { const s = int(c.r, 0, 8); const terms = range(0, 2).map((i) => `${L(s + i)}${L(25 - s - i)}`); const ans = `${L(s + 4)}${L(21 - s)}`; return { skills: ["PATTERN"], d, ctx: `Look at the series: **${terms.join(", ")}, ${L(s + 3)}${L(22 - s)}, ?**`, ask: `What will come in place of "?"`, say: `The next term is ____.`, answer: ans, wrong: others(ans, [`${L(s + 4)}${L(22 - s)}`, `${L(s + 5)}${L(21 - s)}`, `${L(21 - s)}${L(s + 4)}`]), solution: sol(`The first letters go forwards: ${range(0, 4).map((i) => L(s + i)).join(", ")} → next ${L(s + 4)}.`, `The second letters go backwards from Z: ${range(0, 4).map((i) => L(25 - s - i)).join(", ")} → next ${L(21 - s)}.`, `So, the next term is **${ans}**.`) }; }
    const s = int(c.r, 0, 6), g = int(c.r, 1, 2);
    const idx = [s]; for (let i = 1; i <= 5; i++) idx.push(idx[i - 1] + g + (i - 1));
    if (idx[5] > 25) return null;
    const ans = L(idx[5]);
    return { skills: ["PATTERN"], d, ctx: `Look at the series: **${idx.slice(0, 5).map(L).join(", ")}, ?**`, ask: `What will come in place of "?"`, say: `The next letter is ____.`, answer: ans, wrong: others(ans, [L(idx[5] - 1), L(idx[5] + 1), L(idx[4] + g)]), solution: sol(`Write the place of each letter in the alphabet: ${idx.slice(0, 5).map((i) => `${L(i)} = ${i + 1}`).join(", ")}.`, `The jumps are ${range(0, 3).map((i) => idx[i + 1] - idx[i]).join(", ")}: each jump is one more than the last.`, `Next jump = ${idx[5] - idx[4]}: ${idx[4] + 1} + ${idx[5] - idx[4]} = ${idx[5] + 1} → **${ans}**.`) };
  },
});

// ================================================================ shapes that stand for numbers
export const symbolSum = kind({
  id: "k-symbol-sum", skill: "ABSTRACT", pic: "never",
  at: { 4: ["CT-7", "CT-8", "CT-13"], 5: ["CT-9"], 7: ["CT-4"] },
  make(c, d): Problem | null {
    const T = int(c.r, 2, 9), C = int(c.r, 2, 9), S = int(c.r, 1, 9);
    if (new Set([T, C, S]).size < 3) return null;
    const [n1, n2] = [int(c.r, 2, 3), int(c.r, 1, 2)];
    const e1 = `▲ + ▲${n1 === 3 ? " + ▲" : ""} = ${n1 * T}`;
    const e2 = `▲ + ${n2 === 2 ? "● + ●" : "●"} = ${T + n2 * C}`;
    const e3 = `● − ■ = ${C - S}`;
    if (C - S < 0) return null;
    const ask = d === 1 ? "▲" : d === 2 ? "●" : "■";
    const ans = d === 1 ? T : d === 2 ? C : S;
    const eqs = [e1, ...(d >= 2 ? [e2] : []), ...(d === 3 ? [e3] : [])];
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `Each shape stands for a number. The same shape always stands for the same number.\n\n${eqs.map((e) => `- **${e}**`).join("\n")}`, ask: `What is the value of ${ask}?`, say: `${ask} = ____.`, answer: ans, wrong: near(c.r, ans, [T, C, S, n1 * T, T + n2 * C].filter((x) => x !== ans)), solution: sol(`Solve one shape at a time, starting with the equation that has only one kind of shape:`, [`${e1}, so ▲ = ${n1 * T} ÷ ${n1} = ${T}.`, ...(d >= 2 ? [`${e2}: ${n2 === 2 ? "● + ●" : "●"} = ${T + n2 * C} − ${T} = ${n2 * C}, so ● = ${C}.`] : []), ...(d === 3 ? [`${e3}: ■ = ${C} − ${C - S} = ${S}.`] : [])], `So, ${ask} = ${ans}.`) };
  },
});

export const LOGIC_KINDS = [sufficiency, inference, giveTake, family, queue, pointsGame, differences, pairSums, swapEqual, notes, combos, matches, marking, buttonOps, busOps, doubling, operatorSymbols, codeNum, letterSeries, symbolSum];
