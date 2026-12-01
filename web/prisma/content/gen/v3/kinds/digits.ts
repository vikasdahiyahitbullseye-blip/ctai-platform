// Digits and place value, in the forms of the CBSE questions: forming numbers from digit cards, counting numbers that
// follow rules, changing digits, missing digits, odd one out, "same theme" rules, think-of-a-number, place-value clues,
// the abacus and counting what is left in a range.
import { type Problem, kind, int, pick, sample, sol, fmt, near, others, perms, choose, range, digits, digitSum, isPrime, isSquare, isCube, isPal, list, shuffle, numName } from "./h";
import type { Fig } from "../../../../../src/lib/figures";

// ---------------------------------------------------------------- forming numbers from digit cards
export const digitBuild = kind({
  id: "k-digit-build", skill: "ALGORITHMIC", pic: "maybe",
  at: { 3: ["CT-6", "CT-9"], 4: ["CT-4", "CT-7"], 5: ["CT-1", "CT-4"], 6: ["CT-3"], 7: ["CT-1", "CT-6"], 8: ["CT-5"] },
  make(c, d, pic): Problem | null {
    const n = c.cls <= 3 ? 3 : c.cls === 4 ? 4 : c.cls <= 6 ? (d === 3 ? 5 : 4) : d === 1 ? 4 : 5;
    const pool = sample(c.r, range(0, 9), n + (d === 1 ? 0 : int(c.r, 1, 2)));
    if (pool.filter((x) => x !== 0).length < n) return null;
    const all = [...new Set(choose(pool, n).flatMap((s) => perms(s)).filter((p) => p[0] !== 0).map((p) => Number(p.join(""))))].sort((a, b) => b - a);
    const largest = all[0], smallest = all[all.length - 1], second = all[1];
    const cards = `Digit cards: **${pool.join(", ")}**. Each card can be used only once, and a number cannot start with 0.`;
    const desc = [...pool].sort((a, b) => b - a), asc = [...pool].sort((a, b) => a - b);
    const nz = asc.find((x) => x !== 0)!;
    const variants: string[] = d === 1 ? ["largest", "smallest"] : d === 2 ? ["diff", "even", "second", "odd"] : c.cls >= 6 ? ["div3", "tens2", "diff2"] : ["tens2", "diff2", "diff"];
    const v = pick(c.r, variants);
    const lgS = `Largest: put the biggest cards first — ${desc.slice(0, n).join(", ")} → **${fmt(largest)}**.`;
    const smS = `Smallest: put the smallest card that is not 0 first (${nz}), then the rest from smallest up → **${fmt(smallest)}**.`;
    let ask = "", say = "", answer = 0, wrong: number[] = [], steps: string[] = [];
    if (v === "largest") { ask = `What is the largest ${n}-digit number that can be made?`; say = `The largest ${n}-digit number that can be made is ____.`; answer = largest; wrong = [Number(desc.slice(0, n).reverse().join("")), second, Number([...desc.slice(1, n), desc[0]].join(""))]; steps = [lgS]; }
    else if (v === "smallest") { ask = `What is the smallest ${n}-digit number that can be made?`; say = `The smallest ${n}-digit number that can be made is ____.`; answer = smallest; wrong = [Number(asc.slice(0, n).join("")), all[all.length - 2], Number(asc.filter((x) => x).slice(0, n).join(""))]; steps = [smS]; }
    else if (v === "diff") { ask = `What is the difference between the largest and the smallest ${n}-digit numbers that can be made?`; say = `The difference between the largest and the smallest ${n}-digit numbers is ____.`; answer = largest - smallest; wrong = [largest - all[all.length - 2], second - smallest, largest + smallest]; steps = [lgS, smS, `Difference = ${fmt(largest)} − ${fmt(smallest)} = **${fmt(answer)}**.`]; }
    else if (v === "second") { ask = `What is the second largest ${n}-digit number that can be made?`; say = `The second largest ${n}-digit number that can be made is ____.`; answer = second; wrong = [largest, all[2], Number(String(largest).split("").reverse().join(""))]; steps = [lgS, `To get the next number down, change only the last places: swap the last two digits of the largest, or bring in a smaller card at the end if one is left over.`, `The second largest is **${fmt(second)}**.`]; }
    else if (v === "even" || v === "odd") {
      const want = v === "even" ? 0 : 1;
      const fit = all.filter((x) => x % 2 === want);
      if (!fit.length) return null;
      answer = v === "even" ? fit[0] : fit[fit.length - 1];
      ask = v === "even" ? `What is the largest EVEN ${n}-digit number that can be made?` : `What is the smallest ODD ${n}-digit number that can be made?`;
      say = v === "even" ? `The largest even ${n}-digit number that can be made is ____.` : `The smallest odd ${n}-digit number that can be made is ____.`;
      const endD = answer % 10;
      wrong = [largest, smallest, fit[1] ?? largest - 1, v === "even" ? fit[fit.length - 1] : fit[0]];
      steps = [v === "even" ? `An even number must END in an even card. To keep the number large, use the smallest even card that still lets the biggest cards go in front: end with **${endD}**.` : `An odd number must END in an odd card. To keep the number small, start with the smallest non-zero card and end with an odd card: end with **${endD}**.`, `Put the remaining cards in ${v === "even" ? "decreasing" : "increasing"} order in front → **${fmt(answer)}**.`];
    } else if (v === "div3") {
      const k = c.cls >= 8 ? 9 : 3;
      const fit = all.filter((x) => x % k === 0);
      if (!fit.length) return null;
      answer = fit[0];
      ask = `What is the largest ${n}-digit number that can be made which is divisible by ${k}?`; say = `The largest ${n}-digit number divisible by ${k} that can be made is ____.`;
      wrong = [largest, fit[1] ?? largest - k, fit[fit.length - 1]];
      steps = [`A number is divisible by ${k} when the SUM of its digits is divisible by ${k}.`, `The cards used must add up to a multiple of ${k}: ${digits(answer).join(" + ")} = ${digitSum(answer)}. Any set that uses bigger cards does not give a multiple of ${k}.`, `Arrange those cards from biggest to smallest → **${fmt(answer)}**.`];
    } else if (v === "tens2") {
      answer = Math.floor(second / 10) % 10;
      ask = `Which digit is in the tens place of the second largest ${n}-digit number that can be made?`; say = `The tens digit of the second largest ${n}-digit number is ____.`;
      wrong = [Math.floor(largest / 10) % 10, second % 10, Math.floor(second / 100) % 10, (answer + 1) % 10];
      steps = [lgS, `The second largest number changes only the last places of the largest: **${fmt(second)}**.`, `Its tens digit is **${answer}**.`];
    } else {
      answer = largest - second;
      ask = `What is the difference between the largest and the second largest ${n}-digit numbers that can be made?`; say = `The difference between the largest and the second largest ${n}-digit numbers is ____.`;
      wrong = [largest - all[2], answer * 10, largest - smallest, answer + 1];
      steps = [lgS, `The second largest is **${fmt(second)}** (only the last places change).`, `Difference = ${fmt(largest)} − ${fmt(second)} = **${fmt(answer)}**.`];
    }
    const figure: Fig | undefined = pic ? { kind: "lettergrid", rows: [pool.join("")], colour: "blue", alt: `Digit cards ${pool.join(", ")}` } : undefined;
    return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: pic ? cards.replace(/\*\*.*?\*\*/, "shown in the picture") : cards, figure, ask, say, answer, wrong: near(c.r, answer, wrong), solution: sol(`Make the number place by place, from the left: the left-most place has the biggest value.`, steps, `So, the answer is ${fmt(answer)}.`), hint: "The digit on the left matters most." };
  },
});

// ---------------------------------------------------------------- how many numbers follow the rules?
type Cond = { text: string; test: (n: number) => boolean };
export const digitCount = kind({
  id: "k-digit-count", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-6"], 4: ["CT-3", "CT-10"], 5: ["CT-4"], 6: ["CT-3", "CT-5"], 7: ["CT-1", "CT-6"] },
  make(c, d): Problem | null {
    const len = c.cls <= 3 ? (d === 1 ? 2 : 3) : d === 1 ? 2 : d === 2 ? 3 : pick(c.r, [3, 4]);
    const lo = 10 ** (len - 1), hi = 10 ** len - 1;
    const set = sample(c.r, range(c.cls <= 3 ? 1 : 0, 9), len === 4 ? 3 : pick(c.r, [2, 3, 4]));
    const s = int(c.r, 4, len * 6);
    const k = pick(c.r, [3, 4, 5, 6]);
    const pool: Cond[] = [
      { text: `it uses only the digits ${list(set.sort((a, b) => a - b))} (a digit may be used more than once)`, test: (n) => digits(n).every((x) => set.includes(x)) },
      { text: "all its digits are different", test: (n) => new Set(digits(n)).size === digits(n).length },
      { text: "it is even", test: (n) => n % 2 === 0 },
      { text: "it is odd", test: (n) => n % 2 === 1 },
      { text: `the sum of its digits is ${s}`, test: (n) => digitSum(n) === s },
      { text: `it is 1 more than a multiple of ${k}`, test: (n) => n % k === 1 },
      { text: "its ones digit is greater than its tens digit", test: (n) => n % 10 > Math.floor(n / 10) % 10 },
      ...(len === 3 ? [{ text: "one of its digits appears exactly twice", test: (n: number) => { const ds = digits(n); return ds.some((x) => ds.filter((y) => y === x).length === 2); } }] : []),
      ...(len === 2 ? [{ text: "the sum of its two digits is odd", test: (n: number) => digitSum(n) % 2 === 1 }] : []),
    ];
    const first = pick(c.r, [pool[0], pool[4], pool[5]]);
    const extra = sample(c.r, pool.filter((p) => p !== first), d === 1 ? 0 : d === 2 ? 1 : 2);
    const conds = [first, ...extra];
    const hits = range(lo, hi).filter((n) => conds.every((cd) => cd.test(n)));
    if (hits.length < 2 || hits.length > 36) return null;
    const answer = hits.length;
    const shown = hits.length <= 18 ? hits.map(fmt).join(", ") : Object.entries(hits.reduce<Record<string, number[]>>((m, x) => ((m[String(x)[0]] ??= []).push(x), m), {})).map(([f, xs]) => `starting with ${f}: ${xs.length} (${xs.map(fmt).join(", ")})`).join("; ");
    const nearMiss = range(lo, hi).filter((n) => conds.slice(0, -1).every((cd) => cd.test(n))).length;
    return {
      skills: ["ALGORITHMIC", "DECOMPOSITION"], d,
      ctx: `A ${len}-digit number follows ${conds.length === 1 ? "this rule" : "ALL these rules"}:\n\n${conds.map((x) => `- ${x.text[0].toUpperCase()}${x.text.slice(1)}.`).join("\n")}`,
      ask: `How many different ${len}-digit numbers follow ${conds.length === 1 ? "the rule" : "all the rules"}?`,
      say: `____ different ${len}-digit numbers follow ${conds.length === 1 ? "the rule" : "all the rules"}.`,
      answer, wrong: near(c.r, answer, [nearMiss, answer + 1, answer - 1, answer * 2, answer + 2]),
      solution: sol(`List the numbers in order, so that none is missed and none is counted twice. Check every rule for each one.`, `The ${len}-digit numbers that follow ${conds.length === 1 ? "the rule" : "all the rules"} are: ${shown}.`, `Counting them gives **${answer}**.`, `So, ${answer} different numbers follow the rules.`),
      hint: "Fix the first digit, then list the numbers for each choice.",
    };
  },
});

// ---------------------------------------------------------------- changing the digits of given numbers
export const digitShift = kind({
  id: "k-digit-shift", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-6"], 4: ["CT-4", "CT-10"], 5: ["CT-4"], 7: ["CT-6"] },
  make(c, d): Problem | null {
    const four = c.cls >= 4 && d >= 2;
    const ops = four ? ["swapTTh", "reverse", "addSub"] : ["moveH", "reverse", "swapHU"];
    const op = pick(c.r, ops);
    const nums = Array.from({ length: d === 1 ? 4 : 6 }, () => int(c.r, four ? 1000 : 100, four ? 9999 : 999)).filter((x) => x % 10 !== 0);
    if (new Set(nums).size < 4) return null;
    let change: (n: number) => number, what = "";
    if (op === "moveH") { change = (n) => Number(String(n).slice(1) + String(n)[0]); what = "the hundreds digit is moved to the ones place (for example, 472 becomes 724)"; }
    else if (op === "swapHU") { change = (n) => { const s = String(n); return Number(s[2] + s[1] + s[0]); }; what = "the hundreds and ones digits are interchanged (for example, 435 becomes 534)"; }
    else if (op === "reverse") { change = (n) => Number(String(n).split("").reverse().join("")); what = "the digits are written in the reverse order (for example, 182 becomes 281)"; }
    else if (op === "swapTTh") { change = (n) => { const s = String(n).split(""); [s[0], s[2]] = [s[2], s[0]]; return Number(s.join("")); }; what = "the thousands and tens digits are interchanged (for example, 3,527 becomes 2,537)"; }
    else { const a = int(c.r, 1, 3), b = int(c.r, 1, 3); change = (n) => { const s = String(n).split("").map(Number); s[s.length - 1] = (s[s.length - 1] + a) % 10; s[s.length - 2] = (s[s.length - 2] - b + 10) % 10; return Number(s.join("")); }; what = `${a} is added to the ones digit and ${b} is taken away from the tens digit`; if (nums.some((n) => n % 10 + a > 9 || Math.floor(n / 10) % 10 < b)) return null; }
    const after = nums.map(change);
    if (after.some((x) => String(x).length !== String(nums[0]).length && op !== "reverse")) return null;
    const ask2 = pick(c.r, ["larger", "smaller"]);
    const flag = nums.map((n, i) => (ask2 === "larger" ? after[i] > n : after[i] < n));
    const answer = flag.filter(Boolean).length;
    if (answer === 0 || answer === nums.length) return null;
    return {
      skills: ["ALGORITHMIC"], d,
      ctx: `The numbers are: **${nums.map(fmt).join(", ")}**.\n\nIn each number, ${what}.`,
      ask: `How many of the numbers become ${ask2 === "larger" ? "LARGER" : "SMALLER"} than before?`,
      say: `____ of the numbers become ${ask2} than before.`,
      answer, wrong: near(c.r, answer, [nums.length - answer, answer + 1, answer - 1, nums.length]),
      solution: sol(`Change each number one by one and compare it with the number it came from:`, nums.map((n, i) => `${fmt(n)} → ${fmt(after[i])} ${flag[i] ? "✓" : "✗"}`), `${answer} numbers become ${ask2}.`, `So, the answer is ${answer}.`),
      hint: "Write each new number below the old one and compare from the left.",
    };
  },
});

// ---------------------------------------------------------------- missing digits
export const missingDigit = kind({
  id: "k-missing-digit", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-7"], 4: ["CT-4", "CT-10"], 5: ["CT-6"], 6: ["CT-5"], 7: ["CT-1", "CT-4", "CT-6"], 8: ["CT-5"] },
  make(c, d): Problem | null {
    const t = d === 1 ? "sumAB" : d === 2 ? pick(c.r, c.cls >= 4 ? ["compare", "sumAB"] : ["sumAB"]) : pick(c.r, c.cls >= 5 ? ["times", "boxes"] : ["compare", "sumAB"]);
    if (t === "sumAB") {
      const A = int(c.r, 2, 9), B = int(c.r, 1, A - 1);
      const S = 10 * A + B + 10 * B + A, k = A - B;
      const sols = range(1, 9).flatMap((a) => range(1, 9).map((b) => [a, b])).filter(([a, b]) => 11 * (a + b) === S && a - b === k);
      if (sols.length !== 1) return null;
      const ans = 10 * A + B;
      return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `AB and BA are two-digit numbers made from the digits A and B (for example, if A = 3 and B = 1, AB = 31 and BA = 13).\n\n- AB + BA = ${S}\n- A is ${k} more than B.`, ask: "What is the number AB?", say: "The number AB is ____.", answer: ans, wrong: near(c.r, ans, [10 * B + A, ans + 9, ans - 9, S - ans]), solution: sol(`AB + BA = (10 × A + B) + (10 × B + A) = 11 × (A + B).`, [`11 × (A + B) = ${S}, so A + B = ${S / 11}.`, `A − B = ${k}.`, `Two digits that add up to ${A + B} and differ by ${k}: A = ${A}, B = ${B}.`], `Check: ${ans} + ${10 * B + A} = ${S} ✓`, `So, AB = ${ans}.`), hint: "Write AB as 10 × A + B." };
    }
    if (t === "compare") {
      const x = int(c.r, 2, 8), y = int(c.r, 1, 9), z = int(c.r, 1, 9);
      // compare 1A{y}{z}  with 1{x}A{z}
      const m1 = (A: number) => 1000 + 100 * A + 10 * y + z, m2 = (A: number) => 1000 + 100 * x + 10 * A + z;
      const good = range(0, 9).filter((A) => m1(A) > m2(A));
      const ans = good.length;
      if (ans === 0 || ans === 10) return null;
      const n1 = `1A${y}${z}`, n2 = `1${x}A${z}`;
      return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `${n1} and ${n2} are two 4-digit numbers, where A stands for the SAME digit (0 to 9) in both numbers.`, ask: `For how many values of A is ${n1} GREATER than ${n2}?`, say: `${n1} is greater than ${n2} for ____ values of A.`, answer: ans, wrong: near(c.r, ans, [10 - ans, ans + 1, ans - 1, 9 - ans]), solution: sol(`Both numbers have 1 thousand, so compare the hundreds digits first: A in ${n1} and ${x} in ${n2}.`, [`If A > ${x}, ${n1} is greater: A = ${range(x + 1, 9).join(", ") || "none"}.`, `If A < ${x}, ${n1} is smaller.`, `If A = ${x}, compare the tens digits: ${y} and ${x}. ${y > x ? `${y} > ${x}, so ${n1} is greater for A = ${x} too.` : y < x ? `${y} < ${x}, so ${n1} is smaller.` : `They are equal and the ones digits are equal, so the numbers are equal.`}`], `Values that work: ${good.join(", ")} — that is **${ans}** values.`, `So, the answer is ${ans}.`), hint: "Compare place by place from the left." };
    }
    if (t === "times") {
      const k = int(c.r, 3, 9);
      const hits = range(10, 99).filter((pq) => { const p = Math.floor(pq / 10), q = pq % 10, prod = pq * k; if (prod < 100 || prod > 999 || prod % 10 !== q) return false; const r2 = Math.floor(prod / 100), s2 = Math.floor(prod / 10) % 10; return new Set([p, q, r2, s2]).size === 4; });
      if (hits.length < 1 || hits.length > 8) return null;
      const ans = hits.length;
      return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `PQ is a two-digit number and RSQ is a three-digit number, where P, Q, R and S are four DIFFERENT digits.\n\nPQ × ${k} = RSQ (the ones digit Q stays the same).`, ask: "How many different numbers PQ are possible?", say: "____ different numbers PQ are possible.", answer: ans, wrong: near(c.r, ans, [ans + 1, ans - 1, ans + 2, ans * 2]), solution: sol(`The ones digit of PQ × ${k} must be Q itself: Q × ${k} ends in Q. That allows Q = ${range(0, 9).filter((q) => (q * k) % 10 === q).join(", ")}.`, `For each such Q, try every P and keep the products that are 3-digit numbers with four different digits P, Q, R, S:`, hits.map((h) => `${h} × ${k} = ${h * k} ✓`), `So, ${ans} numbers PQ are possible.`), hint: "Start with the ones digit." };
    }
    // boxes: □□ × □ = product with three given digits
    const ds = sample(c.r, range(2, 9), 3);
    const opts = perms(ds).map(([a, b, x]) => ({ a, b, x, prod: (10 * a + b) * x }));
    const target = pick(c.r, opts);
    const same = opts.filter((o) => o.prod === target.prod);
    if (same.length !== 1) return null;
    const ans = target.x;
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `The digits ${list(ds)} are placed in the boxes, one digit in each box:\n\n**□□ × □ = ${fmt(target.prod)}**`, ask: "Which digit goes in the single box (the number we multiply by)?", say: "The digit ____ goes in the single box.", answer: ans, wrong: others(ans, [...ds, target.a + target.b, ans + 1]).map(Number), solution: sol(`Try each digit as the multiplier and the other two as the 2-digit number:`, perms(ds).filter(([, , x], i, arr) => arr.findIndex((p) => p[2] === x) === i || true).map(([a, b, x]) => `${a}${b} × ${x} = ${(10 * a + b) * x}${(10 * a + b) * x === target.prod ? " ✓" : ""}`), `Only ${target.a}${target.b} × ${ans} gives ${fmt(target.prod)}.`, `So, ${ans} goes in the single box.`), hint: "The last digit of the product helps." };
  },
});

// ---------------------------------------------------------------- odd one out (numbers)
type Prop = { name: string; test: (n: number) => boolean; why: (n: number) => string };
const PROPS = (cls: number): Prop[] => [
  ...[3, 4, 5, 6, 7, 8, 9, 11].map((k) => ({ name: `a multiple of ${k}`, test: (n: number) => n % k === 0, why: (n: number) => (n % k === 0 ? `${n} = ${k} × ${n / k}` : `${n} ÷ ${k} leaves ${n % k}`) })),
  { name: "a perfect square", test: isSquare, why: (n) => (isSquare(n) ? `${n} = ${Math.sqrt(n)} × ${Math.sqrt(n)}` : `${n} is not a square number`) },
  { name: "a palindrome (reads the same both ways)", test: isPal, why: (n) => (isPal(n) ? `${n} reads the same backwards` : `${n} backwards is ${String(n).split("").reverse().join("")}`) },
  ...(cls >= 5 ? [{ name: "a prime number", test: isPrime, why: (n: number) => { if (isPrime(n)) return `${n} has only the factors 1 and ${n}`; const f = range(2, n).find((p) => n % p === 0)!; return `${n} = ${f} × ${n / f}`; } }] : []),
  ...(cls >= 7 ? [{ name: "a perfect cube", test: isCube, why: (n: number) => (isCube(n) ? `${n} = ${Math.round(Math.cbrt(n))}³` : `${n} is not a cube number`) }] : []),
];
const BATTERY: ((n: number) => boolean)[] = [(n) => n % 2 === 0, (n) => n % 3 === 0, (n) => n % 4 === 0, (n) => n % 5 === 0, (n) => n % 6 === 0, (n) => n % 7 === 0, (n) => n % 8 === 0, (n) => n % 9 === 0, (n) => n % 11 === 0, isSquare, isCube, isPrime, isPal, (n) => String(n).length === 2, (n) => digitSum(n) % 2 === 0, (n) => n % 10 === 0];
export const oddNumber = kind({
  id: "k-odd-number", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-6"], 4: ["CT-5"], 5: ["CT-8", "CT-13"], 6: ["CT-5"], 8: ["CT-3"] },
  make(c, d): Problem | null {
    const props = PROPS(c.cls).filter((p) => d === 1 ? /multiple of [2-5]$|palindrome/.test(p.name) || p.name.endsWith("of 5") : true);
    const P = pick(c.r, props);
    const lo = c.cls <= 3 ? 10 : 12, hi = c.cls <= 3 ? 199 : d === 3 ? 999 : 300;
    const yes0 = range(lo, hi).filter(P.test), no0 = range(lo, hi).filter((n) => !P.test(n));
    if (yes0.length < 3 || !no0.length) return null;
    let nums: number[] = [], odd = 0, found = false;
    for (let tries = 0; tries < 120 && !found; tries++) {
      const yes = sample(c.r, yes0, 3);
      odd = pick(c.r, no0);
      nums = shuffle(c.r, [...yes, odd]);
      // the answer must be the only "odd one" any simple rule can pick out
      found = BATTERY.every((b) => { const t = nums.filter(b); const single = t.length === 1 ? t[0] : t.length === 3 ? nums.find((x) => !b(x)) : undefined; return single === undefined || single === odd; });
    }
    if (!found) return null;
    return {
      skills: ["ABSTRACT", "PATTERN"], d,
      ctx: `Look at the numbers: **${nums.map(fmt).join(", ")}**.`,
      ask: "Find the ODD one out.", say: "The odd one out is ____.",
      answer: odd, wrong: nums.filter((x) => x !== odd),
      solution: sol(`Look for something that three of the numbers share:`, nums.map((x) => `${P.why(x)}${P.test(x) ? " ✓" : " ✗"}`), `${list(nums.filter((x) => x !== odd).map(fmt))} are ${P.name}; ${fmt(odd)} is not.`, `So, ${fmt(odd)} is the odd one out.`),
      hint: "Check multiples, squares and other number properties.",
    };
  },
});

// ---------------------------------------------------------------- "same theme": find the rule
type Rule = { text: string; f: (a: number, b?: number) => number };
function pairRules(): Rule[] {
  const out: Rule[] = [];
  for (let k = 2; k <= 12; k++) out.push({ text: `multiply by ${k}`, f: (n) => n * k });
  for (let k = 2; k <= 9; k++) for (let c = -9; c <= 9; c++) if (c) out.push({ text: `multiply by ${k}, then ${c > 0 ? `add ${c}` : `subtract ${-c}`}`, f: (n) => n * k + c });
  for (let c = -9; c <= 9; c++) out.push({ text: c ? `square the number, then ${c > 0 ? `add ${c}` : `subtract ${-c}`}` : "square the number", f: (n) => n * n + c });
  out.push({ text: "multiply the number by the next number", f: (n) => n * (n + 1) }, { text: "multiply the number by the number before it", f: (n) => n * (n - 1) });
  for (let c = 1; c <= 5; c++) for (let k = 2; k <= 5; k++) out.push({ text: `add ${c}, then multiply by ${k}`, f: (n) => (n + c) * k });
  return out;
}
function tripleRules(): Rule[] {
  return [
    { text: "third = first + second", f: (a, b) => a + b! }, { text: "third = first × second", f: (a, b) => a * b! },
    { text: "third = first × second − first", f: (a, b) => a * b! - a }, { text: "third = (first + second) × 2", f: (a, b) => (a + b!) * 2 },
    { text: "third = first × first + second", f: (a, b) => a * a + b! }, { text: "third = first − second", f: (a, b) => a - b! },
    { text: "third = first × second + 1", f: (a, b) => a * b! + 1 }, { text: "third = first + second + 10", f: (a, b) => a + b! + 10 },
  ];
}
export const analogy = kind({
  id: "k-analogy", skill: "PATTERN", pic: "never",
  at: { 3: ["CT-6", "CT-8", "CT-11"], 4: ["CT-5", "CT-10"], 5: ["CT-2", "CT-6"], 6: ["CT-3", "CT-10"], 7: ["CT-1", "CT-5", "CT-8"], 8: ["CT-1", "CT-6"] },
  make(c, d): Problem | null {
    if (d === 3 || (d === 2 && c.r() < 0.5)) {
      const rules = tripleRules().filter((x) => c.cls >= 5 || !/×.*×|−/.test(x.text));
      const R0 = pick(c.r, rules);
      const rows = Array.from({ length: 3 }, () => [int(c.r, 2, c.cls <= 4 ? 9 : 15), int(c.r, 2, c.cls <= 4 ? 9 : 12)]).map(([a, b]) => [Math.max(a, b), Math.min(a, b)]);
      const vals = rows.map(([a, b]) => R0.f(a, b));
      if (vals.some((v) => v < 0) || new Set(rows.map((x) => x.join())).size < 3) return null;
      const wide: Rule[] = [...tripleRules(), ...[(a: number, b: number) => a * b - b, (a: number, b: number) => a * a - b, (a: number, b: number) => (a - b) * 2, (a: number, b: number) => a * a + b * b, (a: number, b: number) => (a + b) * (a - b), (a: number, b: number) => a * b + a, (a: number, b: number) => a * b - 1, (a: number, b: number) => 2 * a + b, (a: number, b: number) => a + 2 * b].map((f) => ({ text: "", f: (a: number, b?: number) => f(a, b!) }))];
      const fits = wide.filter((x) => rows.slice(0, 2).every(([a, b], i) => x.f(a, b) === vals[i]));
      if (new Set(fits.map((x) => x.f(rows[2][0], rows[2][1]))).size !== 1) return null;
      const ans = vals[2];
      const [a3, b3] = rows[2];
      return { skills: ["PATTERN", "ABSTRACT"], d, ctx: `Each row follows the same rule:\n\n${rows.map(([a, b], i) => `- Row ${i + 1}: **${a}, ${b}, ${i === 2 ? "?" : vals[i]}**`).join("\n")}`, ask: `What will come in place of "?"`, say: `The number in place of "?" is ____.`, answer: ans, wrong: near(c.r, ans, tripleRules().map((x) => x.f(a3, b3))), solution: sol(`Find a rule that turns the first two numbers into the third in BOTH complete rows:`, rows.slice(0, 2).map(([a, b], i) => `Row ${i + 1}: ${R0.text.replace("third = ", "").replace(/first/g, String(a)).replace(/second/g, String(b))} = ${vals[i]} ✓`), `Rule: ${R0.text}.`, `Row 3: ${R0.text.replace("third = ", "").replace(/first/g, String(a3)).replace(/second/g, String(b3))} = **${ans}**.`, `So, ${ans} will come in place of "?".`), hint: "Try adding and multiplying the first two numbers." };
    }
    const rules = pairRules().filter((x) => (d === 1 ? /^multiply by \d+$/.test(x.text) || /^multiply by \d+, then add/.test(x.text) : true));
    const R0 = pick(c.r, rules);
    const ins = sample(c.r, range(2, c.cls <= 4 ? 10 : 14), 4).sort((a, b) => a - b);
    const outs = ins.map((n) => R0.f(n));
    if (outs.some((v) => v < 0 || v > 999)) return null;
    const fits = pairRules().filter((x) => ins.slice(0, 3).every((n, i) => x.f(n) === outs[i]));
    if (new Set(fits.map((x) => x.f(ins[3]))).size !== 1) return null;
    const ans = outs[3];
    return { skills: ["PATTERN", "ABSTRACT"], d, ctx: `If each of the given terms follows the same theme:\n\n**${ins.map((n, i) => `${n} → ${i === 3 ? "?" : outs[i]}`).join(",  ")}**`, ask: `What will come in place of "?"`, say: `The number in place of "?" is ____.`, answer: ans, wrong: near(c.r, ans, [outs[2] + (outs[2] - outs[1]), ans + ins[3], ans - 1, ins[3] * 2]), solution: sol(`Find one rule that works for every complete pair:`, ins.slice(0, 3).map((n, i) => `${n} → ${outs[i]}: ${R0.text.replace("the number", String(n))} ✓`), `Rule: ${R0.text}.`, `For ${ins[3]}: **${ans}**.`, `So, ${ans} will come in place of "?".`), hint: "Compare each output with its input: is it a multiple, a square, …?" };
  },
});

// ---------------------------------------------------------------- think of a number (work backwards)
export const thinkNumber = kind({
  id: "k-think-number", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-7"], 4: ["CT-9"], 5: ["CT-2"] },
  make(c, d): Problem | null {
    const who = pick(c.r, ["Riya", "Kabir", "Anaya", "Om", "Sara", "Arjun"]);
    if (d === 1 || (c.cls >= 4 && d === 2 && c.r() < 0.5)) {
      const k = int(c.r, 2, d === 1 ? 3 : 5), x = int(c.r, 3, 20), a = (k - 1) * x;
      return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `When ${a} is added to a number, the result is ${k} times the number.`, ask: "What is the number?", say: "The number is ____.", answer: x, wrong: near(c.r, x, [a / k, a, x + 1, a + k]), solution: sol(`${k} times the number = the number + ${a}.`, `So ${k} times the number is ${a} more than 1 time the number: (${k} − 1) times the number = ${a}.`, `${k - 1} × number = ${a}, so the number = ${a} ÷ ${k - 1} = ${x}.`, `Check: ${x} + ${a} = ${x + a} = ${k} × ${x} ✓`, `So, the number is ${x}.`), hint: "Compare 'the number + something' with 'k times the number'." };
    }
    const x = int(c.r, 2, 30), m = pick(c.r, [2, 3]), a = int(c.r, 1, 20), b = pick(c.r, [2, 4, 5]);
    if ((x * m + a) % b) return null;
    const res = (x * m + a) / b;
    return { skills: ["ALGORITHMIC"], d, ctx: `${who} thinks of a number. ${who} multiplies it by ${m}, then adds ${a}, and then divides the result by ${b}. The final answer is ${res}.`, ask: `What number did ${who} think of?`, say: `${who} thought of the number ____.`, answer: x, wrong: near(c.r, x, [(res * b + a) / m, res * b - a, (res - a) / m, x + 1].filter(Number.isInteger)), solution: sol(`Work backwards from the final answer, undoing each step in the reverse order:`, [`Undo "divide by ${b}": ${res} × ${b} = ${res * b}.`, `Undo "add ${a}": ${res * b} − ${a} = ${res * b - a}.`, `Undo "multiply by ${m}": ${res * b - a} ÷ ${m} = ${x}.`], `Check: ${x} × ${m} = ${x * m}; + ${a} = ${x * m + a}; ÷ ${b} = ${res} ✓`, `So, ${who} thought of ${x}.`), hint: "Start from the end and do the opposite of each step." };
  },
});

// ---------------------------------------------------------------- place-value clues
export const placeClues = kind({
  id: "k-place-clues", skill: "DECOMPOSITION", pic: "never",
  at: { 3: ["CT-3"], 7: ["CT-1"] },
  make(c, d): Problem | null {
    const places = c.cls <= 3 ? [["hundreds", 100], ["tens", 10], ["ones", 1]] as const : [["lakhs", 100000], ["ten thousands", 10000], ["thousands", 1000], ["hundreds", 100], ["tens", 10], ["ones", 1]] as const;
    const use = sample(c.r, places, c.cls <= 3 ? 3 : d === 1 ? 3 : 4);
    const counts = use.map(([, v]) => (c.cls <= 3 && v === 100 ? int(c.r, 1, d === 1 ? 9 : 6) : int(c.r, d === 1 ? 1 : 10, d === 1 ? 9 : c.cls <= 3 ? 19 : 45)));
    const total = use.reduce((s, [, v], i) => s + v * counts[i], 0);
    if (c.cls <= 3 && total > 999) return null;
    const parts = use.map(([n], i) => `${counts[i]} ${n}`);
    return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `The clues to a secret ${c.cls <= 3 ? "number" : "password"} are: **${parts.join(", ")}**. The ${c.cls <= 3 ? "number" : "password"} is the total of all of them.`, ask: `What is the ${c.cls <= 3 ? "number" : "password"}?`, say: `The ${c.cls <= 3 ? "number" : "password"} is ____.`, answer: total, wrong: near(c.r, total, [Number(counts.join("")), total + use[0][1], total - use[use.length - 1][1] * 2, total + 9 * use[use.length - 1][1]]), solution: sol(`Find the value of each clue, then add the parts:`, use.map(([n, v], i) => `${counts[i]} ${n} = ${counts[i]} × ${fmt(v)} = ${fmt(v * counts[i])}`), `Total = ${use.map(([, v], i) => fmt(v * counts[i])).join(" + ")} = **${fmt(total)}**.`, `So, the ${c.cls <= 3 ? "number" : "password"} is ${fmt(total)}.`), hint: "10 tens make a hundred; 10 hundreds make a thousand." };
  },
});

// ---------------------------------------------------------------- the abacus
export const abacus = kind({
  id: "k-abacus", skill: "ABSTRACT", pic: "always",
  at: { 3: ["CT-3", "CT-6"], 8: ["CT-3"] },
  make(c, d): Problem | null {
    const labels = c.cls <= 3 ? ["H", "T", "O"] : ["Th", "H", "T", "O"];
    const beads = labels.map(() => int(c.r, 0, 7));
    if (beads[0] === 0) return null;
    const shown = Number(beads.join(""));
    const figure: Fig = { kind: "abacus", labels, beads, alt: `An abacus showing ${fmt(shown)}` };
    const ctx = `The abacus shows a number (each bead on a rod stands for one ${labels.length === 3 ? "hundred, ten or one" : "thousand, hundred, ten or one"}, by its rod).`;
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx, figure, ask: "What number does the abacus show?", say: "The abacus shows the number ____.", answer: shown, wrong: near(c.r, shown, [Number([...beads].reverse().join("")), beads.reduce((a, b) => a + b, 0), shown + 10]), solution: sol(`Read the beads on each rod: ${labels.map((l, i) => `${l} = ${beads[i]}`).join(", ")}.`, `So, the number is ${fmt(shown)}.`) };
    if (d === 2) {
      const target = Number(beads.map((b) => Math.min(9, b + int(c.r, 0, 2))).join(""));
      if (target === shown) return null;
      const td = digits(target);
      const more = td.reduce((s, t, i) => s + t - beads[i], 0);
      return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx, figure, ask: `At minimum, how many more beads are needed to show ${fmt(target)}?`, say: `At least ____ more beads are needed to show ${fmt(target)}.`, answer: more, wrong: near(c.r, more, [digitSum(target), target - shown, more + 1]), solution: sol(`Compare each rod with the digit it must show:`, labels.map((l, i) => `${l}: has ${beads[i]}, needs ${td[i]} → ${td[i] - beads[i]} more`), `Total = ${td.map((t, i) => t - beads[i]).join(" + ")} = ${more}.`, `So, ${more} more beads are needed.`) };
    }
    const from = int(c.r, 0, labels.length - 1), to = int(c.r, 0, labels.length - 1);
    if (from === to || beads[from] === 0 || beads[to] === 9) return null;
    const nb = [...beads]; nb[from]--; nb[to]++;
    const after = Number(nb.join(""));
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `${ctx} One bead is moved from the ${labels[from]} rod to the ${labels[to]} rod.`, figure, ask: "By how much does the number change?", say: "The number changes by ____.", answer: Math.abs(after - shown), wrong: near(c.r, Math.abs(after - shown), [1, 10 ** (labels.length - 1 - to), 10 ** (labels.length - 1 - from), Math.abs(after - shown) + 9]), solution: sol(`The number shown is ${fmt(shown)}.`, `After the move the rods show ${nb.join(", ")}: the number becomes ${fmt(after)}.`, `Change = ${fmt(Math.max(after, shown))} − ${fmt(Math.min(after, shown))} = ${fmt(Math.abs(after - shown))} (it ${after > shown ? "increases" : "decreases"}).`, `So, the number changes by ${fmt(Math.abs(after - shown))}.`) };
  },
});

// ---------------------------------------------------------------- what is left in a range
export const rangeCount = kind({
  id: "k-range-count", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-3"], 4: ["CT-4"] },
  make(c, d): Problem | null {
    if (c.cls >= 4 && d >= 2) {
      const n = [int(c.r, 1, 9), int(c.r, 0, 9), int(c.r, 0, 9)];
      const pos = int(c.r, 1, 3);
      const cmp = Number(n.slice(0, pos).join("") + String(int(c.r, 2, 7)) + n.slice(pos).join(""));
      const set = sample(c.r, range(0, 9), 6).sort((a, b) => a - b);
      const make = (x: number) => Number(n.slice(0, pos).join("") + x + n.slice(pos).join(""));
      const good = set.filter((x) => make(x) > cmp);
      if (!good.length || good.length === set.length) return null;
      const blank = n.slice(0, pos).join(" ") + " _ " + n.slice(pos).join(" ");
      return { skills: ["ALGORITHMIC"], d, ctx: `Set A = {${set.join(", ")}}. One digit from Set A is written in the blank: **${blank}**, making a 4-digit number.`, ask: `How many digits from Set A make a number GREATER than ${fmt(cmp)}?`, say: `____ digits from Set A make a number greater than ${fmt(cmp)}.`, answer: good.length, wrong: near(c.r, good.length, [set.length - good.length, good.length + 1, good.length - 1]), solution: sol(`Try every digit of Set A in the blank and compare with ${fmt(cmp)}:`, set.map((x) => `${fmt(make(x))} ${make(x) > cmp ? "> " : "≤ "}${fmt(cmp)} ${make(x) > cmp ? "✓" : "✗"}`), `So, ${good.length} digits work.`) };
    }
    const a = int(c.r, 1, 4) * 100, b = a + 200 + int(c.r, 0, 2) * 100;
    const x = int(c.r, a + 10, a + 150), y = int(c.r, x + 20, b - 10);
    const onlyEven = d >= 2;
    const left = range(x, y).filter((n) => !onlyEven || n % 2 === 0).length;
    return { skills: ["ALGORITHMIC"], d, ctx: `Sam writes all the numbers from ${a} to ${b}. He cancels every number less than ${x} and every number greater than ${y}.${onlyEven ? " Then he also cancels all the odd numbers." : ""}`, ask: "How many numbers are not cancelled?", say: "____ numbers are not cancelled.", answer: left, wrong: near(c.r, left, [y - x, y - x + 1, b - a - (y - x), Math.floor((y - x) / 2)]), solution: sol(`The numbers left run from ${x} to ${y}.`, onlyEven ? `Only the even ones stay: ${x % 2 ? x + 1 : x}, ${(x % 2 ? x + 1 : x) + 2}, …, ${y % 2 ? y - 1 : y}. Counting in twos gives ${left}.` : `Counting from ${x} to ${y}, both included: ${y} − ${x} + 1 = ${left}.`, `So, ${left} numbers are not cancelled.`), hint: "Count both end numbers." };
  },
});

// ---------------------------------------------------------------- number names
export const numberName = kind({
  id: "k-number-name", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-1"], 6: ["CT-5"] },
  make(c, d): Problem | null {
    const max = c.cls <= 3 ? 30 : 100;
    if (d === 1) {
      const n = int(c.r, 1, max), name = numName(n), L = name.replace(/[^a-z]/g, "").length;
      return { skills: ["ABSTRACT"], d, ctx: `Think of how the number ${n} is written in words.`, ask: `How many letters are in the spelling of ${n}? (Do not count spaces or hyphens.)`, say: `The spelling of ${n} has ____ letters.`, answer: L, wrong: near(c.r, L, [L + 1, L - 1, String(n).length * 3]), solution: sol(`${n} is written **${name.toUpperCase()}**.`, `Count the letters: ${name.replace(/[^a-z]/g, "").toUpperCase().split("").join("-")} = ${L} letters.`, `So, the spelling has ${L} letters.`) };
    }
    if (d === 2) {
      const vowels = (s: string) => s.replace(/[^aeiou]/g, "").length;
      const k = int(c.r, 1, 3);
      const pool = range(1, max).filter((n) => vowels(numName(n)) === k);
      const bad = range(1, max).filter((n) => vowels(numName(n)) !== k);
      if (!pool.length || bad.length < 3) return null;
      const ans = pick(c.r, pool);
      const wrong = sample(c.r, bad, 3);
      return { skills: ["ABSTRACT"], d, ctx: `Think of the spelling of each number in words.`, ask: `Which of these numbers has EXACTLY ${k} vowel${k > 1 ? "s" : ""} (a, e, i, o, u) in its spelling?`, say: `____ has exactly ${k} vowel${k > 1 ? "s" : ""} in its spelling.`, answer: ans, wrong, solution: sol(`Spell each option and count its vowels:`, [ans, ...wrong].map((n) => `${n} = ${numName(n).toUpperCase()} → ${vowels(numName(n))} vowel${vowels(numName(n)) === 1 ? "" : "s"}`), `Only ${ans} has exactly ${k}.`, `So, the answer is ${ans}.`) };
    }
    // which number CANNOT be spelt from the letters
    const nums = sample(c.r, range(1, c.cls <= 3 ? 20 : 30), 4);
    const odd = nums[0];
    const letters = [...new Set(nums.slice(1).flatMap((n) => numName(n).replace(/[^a-z]/g, "").toUpperCase().split("")))];
    const can = (n: number) => { const need = numName(n).replace(/[^a-z]/g, "").toUpperCase().split(""); return need.every((x) => letters.includes(x)); };
    if (can(odd) || nums.slice(1).some((n) => !can(n))) return null;
    const miss = [...new Set(numName(odd).replace(/[^a-z]/g, "").toUpperCase().split("").filter((x) => !letters.includes(x)))];
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `These letters are on cards (each letter may be used again and again): **${[...letters].sort().join(", ")}**.`, ask: "Which of these numbers CANNOT be spelt using only these letters?", say: "____ cannot be spelt using only these letters.", answer: odd, wrong: nums.slice(1), solution: sol(`Spell each number and check every letter:`, nums.map((n) => `${n} = ${numName(n).toUpperCase()} ${can(n) ? "✓ all letters are there" : `✗ needs ${miss.join(", ")}`}`), `So, ${odd} cannot be spelt.`) };
  },
});

export const DIGIT_KINDS = [digitBuild, digitCount, digitShift, missingDigit, oddNumber, analogy, thinkNumber, placeClues, abacus, rangeCount, numberName];
