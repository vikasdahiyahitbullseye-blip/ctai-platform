// Time, days, measures, weighing, pouring, cutting, directions, grid paths and data — in the forms of the CBSE questions.
import type { Fig } from "../../../../../src/lib/figures";
import { type Problem, kind, int, pick, sample, sol, fmt, near, others, range, list, NAMES, DAYS } from "./h";

const clock = (m: number) => { const x = ((m % 1440) + 1440) % 1440; const h = Math.floor(x / 60), mm = x % 60; return `${h % 12 === 0 ? 12 : h % 12}:${String(mm).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const tAccept = (m: number) => { const s = clock(m); return [s, s.toLowerCase(), s.replace(" ", ""), s.replace(" ", "").toLowerCase(), s.split(" ")[0]]; };

// ================================================================ days of the week
const REL: [string, number][] = [["the day before yesterday", -2], ["yesterday", -1], ["today", 0], ["tomorrow", 1], ["the day after tomorrow", 2]];
export const dayReason = kind({
  id: "k-day-reason", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-13"], 4: ["CT-12", "CT-14"] },
  make(c, d): Problem | null {
    const day = (i: number) => DAYS[((i % 7) + 7) % 7];
    if (d <= 2) {
      const [p1, o1] = pick(c.r, REL.filter(([, o]) => o !== 0)), [p2, o2] = pick(c.r, REL.filter(([, o]) => o !== o1));
      const k = int(c.r, 0, 6);
      const ans = day(k + o2 - o1);
      const extra = d === 2 ? int(c.r, 3, 12) : 0;
      const ans2 = day(k + o2 - o1 + extra);
      return { skills: ["ALGORITHMIC"], d, ctx: `${p1.charAt(0).toUpperCase() + p1.slice(1)} ${o1 < 0 ? "was" : "is"} ${day(k)}.`, ask: extra ? `Which day of the week will it be ${extra} days after ${p2}?` : `Which day of the week ${o2 < 0 ? "was" : "is"} ${p2}?`, say: extra ? `${extra} days after ${p2} it will be ____.` : `${p2.charAt(0).toUpperCase() + p2.slice(1)} ${o2 < 0 ? "was" : "is"} ____.`, answer: extra ? ans2 : ans, wrong: others(extra ? ans2 : ans, [day(k + o1 - o2), day(k + o2), day(k + o2 - o1 + 1), day(k + o2 - o1 - 1), day(k)]), solution: sol(`Find today first, then count to the day asked.`, [`${p1} = today ${o1 >= 0 ? "+" : "−"} ${Math.abs(o1)} day(s) = ${day(k)}, so today is ${day(k - o1)}.`, `${p2} = today ${o2 >= 0 ? "+" : "−"} ${Math.abs(o2)} = ${ans}.`, ...(extra ? [`${extra} days later: ${extra} = ${Math.floor(extra / 7) ? `${Math.floor(extra / 7)} week + ` : ""}${extra % 7} days → ${ans2}.`] : [])], `So, the answer is ${extra ? ans2 : ans}.`) };
    }
    // a trip leaving and returning on the same weekday a week later
    const k = int(c.r, 0, 6), extraWeeks = int(c.r, 1, 2);
    const nights = 7 * extraWeeks;
    const mid = int(c.r, 2, nights - 2);
    return { skills: ["ALGORITHMIC"], d, ctx: `Anish left for a trip on a ${day(k)} and came back on the same day of the week, ${extraWeeks === 1 ? "one week" : "two weeks"} later.`, ask: `On which day of the week was the ${mid + 1}th day of his trip (counting the day he left as the 1st day)?`, say: `The ${mid + 1}th day of the trip was a ____.`, answer: day(k + mid), wrong: others(day(k + mid), [day(k + mid + 1), day(k + mid - 1), day(k), day(k + mid + 2)]), solution: sol(`The 1st day is ${day(k)}. The ${mid + 1}th day is ${mid} days later.`, `${mid} days = ${Math.floor(mid / 7)} week(s) and ${mid % 7} day(s); whole weeks bring us back to ${day(k)}.`, `${day(k)} + ${mid % 7} days = ${day(k + mid)}.`) };
  },
});

// ================================================================ start, end and how long
export const duration = kind({
  id: "k-duration", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-13"], 4: ["CT-6", "CT-12"], 5: ["CT-12"] },
  make(c, d): Problem | null {
    const who = pick(c.r, NAMES);
    if (d === 1) {
      const s = int(c.r, 7, 17) * 60 + pick(c.r, [0, 5, 10, 15, 20, 30, 40, 45]), a = pick(c.r, [10, 15, 20, 25, 35, 45, 50]), b = pick(c.r, [5, 10, 15, 30]);
      const e = s + a + b;
      return { skills: ["ALGORITHMIC"], d, ctx: `${who} starts homework at ${clock(s)}. Maths takes ${a} minutes and then reading takes ${b} minutes.`, ask: `At what time does ${who} finish?`, say: `${who} finishes at ____.`, answer: clock(e), wrong: others(clock(e), [clock(e + 10), clock(e - 5), clock(s + a), clock(e + 60)]), accept: tAccept(e), solution: sol(`Add the times one after another:`, [`${clock(s)} + ${a} min = ${clock(s + a)}`, `${clock(s + a)} + ${b} min = ${clock(e)}`], `So, ${who} finishes at ${clock(e)}.`) };
    }
    if (d === 2) {
      const e = int(c.r, 9, 20) * 60 + pick(c.r, [0, 10, 20, 30, 45]), x = pick(c.r, [10, 15, 20, 25]), y = pick(c.r, [5, 10, 15, 20]);
      const [A, B] = sample(c.r, NAMES, 2);
      const tA = e - y, startA = tA - x;
      return { skills: ["ALGORITHMIC", "ABSTRACT"], d, ctx: `${A} takes ${x} minutes to reach school. ${B} reaches school ${y} minutes after ${A}. ${B} reaches at ${clock(e)}.`, ask: `At what time did ${A} leave home?`, say: `${A} left home at ____.`, answer: clock(startA), wrong: others(clock(startA), [clock(e - x), clock(tA), clock(startA - y), clock(e + x)]), accept: tAccept(startA), solution: sol(`Work backwards from the time we know:`, [`${B} reaches at ${clock(e)}, so ${A} reaches ${y} minutes earlier: ${clock(tA)}.`, `${A} takes ${x} minutes, so ${A} left at ${clock(tA)} − ${x} min = ${clock(startA)}.`], `So, ${A} left home at ${clock(startA)}.`) };
    }
    if (c.r() < 0.5) {
      const gap = pick(c.r, [2, 3, 4]), s = int(c.r, 6, 10), e = s + gap * int(c.r, 2, Math.floor((21 - s) / gap));
      if (e > 21 || e - s < 2 * gap) return null;
      const n = Math.floor((e - s) / gap) + 1;
      return { skills: ["ALGORITHMIC", "PATTERN"], d, ctx: `An alarm clock rings every ${gap} hours. It rings at ${clock(s * 60)}.`, ask: `How many times does it ring from ${clock(s * 60)} to ${clock(e * 60)}, including both times?`, say: `It rings ____ times from ${clock(s * 60)} to ${clock(e * 60)}.`, answer: n, wrong: near(c.r, n, [n - 1, n + 1, e - s]), solution: sol(`List the times: ${range(0, n - 1).map((i) => clock((s + i * gap) * 60)).join(", ")}.`, `That is ${n} rings (the first and the last time both count).`) };
    }
    const on = pick(c.r, [5, 6, 7, 8]), off = pick(c.r, [3, 5, 7]), t = int(c.r, 20, 70);
    const cyc = on + off, inCyc = t % cyc;
    const state = inCyc < on ? "ON" : "OFF";
    return { skills: ["ALGORITHMIC", "PATTERN"], d, ctx: `A light bulb is switched ON at minute 0. It stays ON for ${on} minutes, then OFF for ${off} minutes, and this repeats.`, ask: `Is the bulb ON or OFF at minute ${t}?`, say: `At minute ${t}, the bulb is ____.`, answer: state, wrong: [state === "ON" ? "OFF" : "ON", "ON and OFF at the same time", "It cannot be found"], solution: sol(`One cycle = ${on} + ${off} = ${cyc} minutes: ON from minute 0 to ${on}, OFF from ${on} to ${cyc}.`, `${t} = ${Math.floor(t / cyc)} × ${cyc} + ${inCyc}, so minute ${t} is minute ${inCyc} of a cycle.`, `${inCyc} is ${inCyc < on ? `less than ${on}: ON` : `${on} or more: OFF`}.`, `So, the bulb is ${state}.`) };
  },
});

// ================================================================ rates (pages, laps, boxes)
export const speedRate = kind({
  id: "k-speed-rate", skill: "DECOMPOSITION", pic: "never",
  at: { 5: ["CT-12"] },
  make(c, d): Problem | null {
    const ppl = sample(c.r, NAMES, d === 1 ? 2 : 3);
    const rates = ppl.map(() => [int(c.r, 2, 6), pick(c.r, [3, 4, 5, 6, 8, 10])] as [number, number]);
    const per = rates.map(([p, m]) => p / m);
    if (new Set(per).size < per.length) return null;
    if (d <= 2) {
      const best = per.indexOf(Math.max(...per));
      return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: ppl.map((w, i) => `${w} writes ${rates[i][0]} pages in ${rates[i][1]} minutes.`).join(" "), ask: "Who writes the FASTEST?", say: "____ writes the fastest.", answer: ppl[best], wrong: ppl.filter((_, i) => i !== best).concat(["All write at the same speed"]), solution: sol(`Compare pages written in the SAME time. Use 120 minutes (it divides by every time given):`, ppl.map((w, i) => `${w}: 120 ÷ ${rates[i][1]} = ${120 / rates[i][1]} lots × ${rates[i][0]} pages = ${(120 / rates[i][1]) * rates[i][0]} pages`), `So, ${ppl[best]} writes the fastest.`) };
    }
    const T = 120;
    const tot = rates.reduce((s, [p, m]) => s + (T / m) * p, 0);
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: ppl.map((w, i) => `${w} writes ${rates[i][0]} pages in ${rates[i][1]} minutes.`).join(" "), ask: `If all of them write together for 2 hours, how many pages do they write in all?`, say: `Together they write ____ pages in 2 hours.`, answer: tot, wrong: near(c.r, tot, [rates.reduce((s, [p]) => s + p, 0) * 12, tot / 2, tot + 10]), solution: sol(`2 hours = 120 minutes. Work out each person, then add:`, ppl.map((w, i) => `${w}: 120 ÷ ${rates[i][1]} = ${T / rates[i][1]}; ${T / rates[i][1]} × ${rates[i][0]} = ${(T / rates[i][1]) * rates[i][0]} pages`), `Total = ${tot} pages.`) };
  },
});

// ================================================================ units
export const units = kind({
  id: "k-units", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-11"], 4: ["CT-6", "CT-8"], 5: ["CT-5", "CT-8"] },
  make(c, d): Problem | null {
    const U = pick(c.r, [["kg", "g", 1000], ["L", "mL", 1000], ["m", "cm", 100], ["km", "m", 1000]] as const);
    const [big, small, k] = U;
    const mk = () => { const a = int(c.r, 1, 9), b = int(c.r, 1, k - 1); return { a, b, v: a * k + b }; };
    if (d === 1) { const x = mk(); return { skills: ["ABSTRACT"], d, ctx: `1 ${big} = ${fmt(k)} ${small}.`, ask: `How many ${small} are there in ${x.a} ${big} ${x.b} ${small}?`, say: `${x.a} ${big} ${x.b} ${small} = ____ ${small}.`, answer: x.v, wrong: near(c.r, x.v, [x.a * k + x.b * 10, Number(`${x.a}${x.b}`), x.a * 100 + x.b]), unitNote: `in ${small}`, solution: sol(`${x.a} ${big} = ${x.a} × ${fmt(k)} = ${fmt(x.a * k)} ${small}.`, `${fmt(x.a * k)} + ${x.b} = ${fmt(x.v)} ${small}.`) }; }
    if (d === 2) {
      const xs = [mk(), mk(), mk()];
      const tot = xs.reduce((s, x) => s + x.v, 0);
      return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `Three ${big === "kg" ? "bags weigh" : big === "L" ? "jugs hold" : "ropes measure"} ${list(xs.map((x) => `${x.a} ${big} ${x.b} ${small}`))}.`, ask: `What is the total, in ${small}?`, say: `The total is ____ ${small}.`, answer: tot, wrong: near(c.r, tot, [tot - k, tot + k, xs.reduce((s, x) => s + x.a, 0) * k]), unitNote: `in ${small}`, solution: sol(`Change each one into ${small}:`, xs.map((x) => `${x.a} ${big} ${x.b} ${small} = ${fmt(x.v)} ${small}`), `Total = ${xs.map((x) => fmt(x.v)).join(" + ")} = ${fmt(tot)} ${small}.`) };
    }
    const xs = [mk(), mk(), mk(), mk()];
    const bad = int(c.r, 0, 3);
    const shown = xs.map((x, i) => (i === bad ? x.v + pick(c.r, [k / 10, -k / 10, 9 * x.a]) : x.v));
    if (shown[bad] === xs[bad].v || shown[bad] <= 0) return null;
    const opt = (i: number) => `${xs[i].a} ${big} ${xs[i].b} ${small} = ${fmt(shown[i])} ${small}`;
    return { skills: ["ABSTRACT"], d, fill: false, ctx: `Each statement changes ${big} and ${small} into ${small} only. (1 ${big} = ${fmt(k)} ${small}.)`, ask: "Choose the INCORRECT statement.", say: "The incorrect statement is: ____", answer: opt(bad), wrong: [0, 1, 2, 3].filter((i) => i !== bad).map(opt), solution: sol(`Check each one:`, xs.map((x, i) => `${x.a} × ${fmt(k)} + ${x.b} = ${fmt(x.v)} ${i === bad ? `✗ (not ${fmt(shown[i])})` : "✓"}`), `So, the incorrect statement is "${opt(bad)}".`) };
  },
});

// ================================================================ how many packets / vehicles / trips
export const roundUp = kind({
  id: "k-round-up", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-11"], 4: ["CT-9"], 5: ["CT-6", "CT-9"] },
  make(c, d): Problem | null {
    const tpl = pick(c.r, [
      { need: "litres of milk for a recipe", per: "litres in one packet", what: "packets", ask: "How many packets must be bought?" },
      { need: "students going on a trip", per: "students in one van", what: "vans", ask: "How many vans are needed?" },
      { need: "kg of material to carry", per: "kg on one trip of a cart", what: "trips", ask: "How many trips are needed?" },
      { need: "soldiers to arrange", per: "soldiers in one row", what: "rows", ask: "How many rows are needed (the last row may be short)?" },
    ]);
    const per = int(c.r, 3, d === 1 ? 6 : 12), need = int(c.r, per + 1, per * (d === 3 ? 15 : 8));
    if (need % per === 0) return null;
    const ans = Math.ceil(need / per);
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `There are ${need} ${tpl.need}. There are ${per} ${tpl.per}.`, ask: tpl.ask, say: `____ ${tpl.what} are needed.`, answer: ans, wrong: near(c.r, ans, [Math.floor(need / per), ans + 1, need - per]), solution: sol(`${need} ÷ ${per} = ${Math.floor(need / per)} remainder ${need % per}.`, `${Math.floor(need / per)} ${tpl.what} are not enough: ${need % per} are still left, so one more is needed.`, `So, ${ans} ${tpl.what} are needed.`) };
  },
});

// ================================================================ balances with shapes
export const balance = kind({
  id: "k-balance", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-11"], 4: ["CT-8"] },
  make(c, d): Problem | null {
    const sq = int(c.r, 2, 4), ci = sq * int(c.r, 1, 3) + (d === 3 ? sq : 0);
    const p = int(c.r, 1, 2);
    if ((p * ci) % sq) return null;
    const q = (p * ci) / sq;
    const n = int(c.r, 2, 5);
    const ans = n * ci;
    const lines = [`${p} circle${p > 1 ? "s" : ""} balance${p > 1 ? "" : "s"} ${q} square${q > 1 ? "s" : ""}.`, `1 square balances ${sq} triangles.`];
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `Balls of three shapes are weighed on a balance:\n\n${lines.map((l) => `- ${l}`).join("\n")}`, ask: `How many triangles balance ${n} circles?`, say: `${n} circles balance ____ triangles.`, answer: ans, wrong: near(c.r, ans, [n * q, n * sq, n * q * sq + 1, ans + sq]), solution: sol(`Change everything into triangles:`, [`1 square = ${sq} triangles.`, `${p} circle${p > 1 ? "s" : ""} = ${q} squares = ${q} × ${sq} = ${q * sq} triangles, so 1 circle = ${ci} triangles.`, `${n} circles = ${n} × ${ci} = ${ans} triangles.`], `So, ${ans} triangles balance ${n} circles.`) };
  },
});

// ================================================================ finding the odd ball with a balance
export const fakeCoin = kind({
  id: "k-fake-coin", skill: "ALGORITHMIC", pic: "never",
  at: { 3: ["CT-11"], 5: ["CT-8"] },
  make(c, d): Problem | null {
    const n = d === 1 ? pick(c.r, [3, 9]) : d === 2 ? pick(c.r, [4, 6, 8, 10, 12, 18, 27]) : pick(c.r, [12, 20, 27, 30, 40, 81]);
    const heavy = c.r() < 0.5 ? "heavier" : "lighter";
    let w = 0; while (3 ** w < n) w++;
    if (d === 3 && c.r() < 0.5) {
      const left = Math.ceil(n / 3);
      return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `There are ${n} balls that look the same; all weigh the same except one, which is ${heavy}. You split them into 3 groups as equal as possible (${Math.ceil(n / 3)}, ${Math.ceil(n / 3)} and ${n - 2 * Math.ceil(n / 3)}) and put the first two groups on the pans of a balance.`, ask: "After this first weighing, at most how many balls can still be the odd one?", say: "At most ____ balls can still be the odd one.", answer: left, wrong: near(c.r, left, [n / 2, n - left, left * 2].filter(Number.isInteger)), solution: sol(`If the pans balance, the odd ball is in the group left off the balance. If they do not balance, it is in the ${heavy === "heavier" ? "heavier" : "lighter"} pan.`, `Either way only one group is left, and the biggest group has ${left} balls.`, `So, at most ${left} balls remain.`) };
    }
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `There are ${n} balls that look the same. All weigh the same except ONE, which is a little ${heavy}. You have a balance with two pans (no weights).`, ask: "What is the MINIMUM number of weighings that will always find the odd ball?", say: "At least ____ weighings are needed.", answer: w, wrong: near(c.r, w, [Math.ceil(Math.log2(n)), n / 2, w + 1, n - 1].filter(Number.isInteger)), solution: sol(`Each weighing has 3 results (left down, right down, balanced), so it can split the balls into 3 groups and keep only one.`, [`1 weighing finds the odd ball among up to 3 balls.`, `2 weighings: up to 3 × 3 = 9 balls.`, `3 weighings: up to 27 balls; 4 weighings: up to 81.`], `${n} balls need ${w} weighing${w > 1 ? "s" : ""} (${3 ** (w - 1)} < ${n} ≤ ${3 ** w}).`, `So, the minimum is ${w}.`) };
  },
});

// ================================================================ pouring and filling
export const pour = kind({
  id: "k-pour", skill: "DECOMPOSITION", pic: "never",
  at: { 4: ["CT-8"], 5: ["CT-8"] },
  make(c, d): Problem | null {
    if (d === 3) {
      const X = int(c.r, 6, 19);
      const best = Array(X + 1).fill(99); best[0] = 0;
      for (let v = 1; v <= X; v++) for (const b of [5, 3, 1]) if (v >= b) best[v] = Math.min(best[v], best[v - b] + 1);
      const ways = (v: number): number[] => { if (v === 0) return []; for (const b of [5, 3, 1]) if (v >= b && best[v - b] === best[v] - 1) return [b, ...ways(v - b)]; return []; };
      return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `You have buckets that hold exactly 5 litres, 3 litres and 1 litre. Any bucket may be used more than once, but each time it must be filled to the top.`, ask: `What is the smallest number of bucketfuls needed to pour exactly ${X} litres into a tank?`, say: `To pour exactly ${X} litres, at least ____ bucketfuls are needed.`, answer: best[X], wrong: near(c.r, best[X], [best[X] + 1, X, Math.ceil(X / 5), X % 5 + 1]), solution: sol(`Use as many big buckets as possible, and check that a smaller mix is not shorter:`, `${ways(X).join(" + ")} = ${X} litres → ${best[X]} bucketfuls.`, `With ${best[X] - 1} bucketfuls the most we could pour is ${(best[X] - 1) * 5} litres${(best[X] - 1) * 5 >= X ? ", but no mix of that many makes exactly " + X : ""}.`, `So, the smallest number is ${best[X]}.`) };
    }
    const L = int(c.r, 20, 60), a = pick(c.r, [3, 4, 5]), na = int(c.r, 2, 6), b = pick(c.r, [1, 2]), nb = int(c.r, 2, 6);
    const usedA = Math.min(na, Math.floor(L / a)), restA = L - usedA * a;
    const usedB = Math.min(nb, Math.floor(restA / b)), left = restA - usedB * b;
    if (d === 1) return { skills: ["DECOMPOSITION"], d, ctx: `A water cooler has ${L} litres of water. Empty bottles of ${a} litres each are filled from it, one after another, until the water left is not enough to fill another bottle.`, ask: "How many litres of water are left in the cooler?", say: "____ litres are left in the cooler.", answer: L % a, wrong: near(c.r, L % a, [Math.floor(L / a), a - (L % a), L % a + 1]), solution: sol(`${L} ÷ ${a} = ${Math.floor(L / a)} remainder ${L % a}.`, `${Math.floor(L / a)} bottles are filled and ${L % a} litres are left.`) };
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `A water cooler has ${L} litres of water. There are ${na} empty bottles of ${a} litres and ${nb} empty bottles of ${b} litre${b > 1 ? "s" : ""}. First the ${a}-litre bottles are filled (one by one, to the top), then the ${b}-litre bottles.`, ask: "How many litres of water are left in the cooler at the end?", say: "____ litres are left in the cooler.", answer: left, wrong: near(c.r, left, [restA, L - na * a - nb * b, left + b, L % a]), solution: sol(`Fill in two parts:`, [`${a}-litre bottles: ${usedA} can be filled (${usedA} × ${a} = ${usedA * a} litres); ${restA} litres are left.`, `${b}-litre bottles: ${usedB} can be filled (${usedB * b} litres); ${left} litres are left.`], `So, ${left} litres are left.`) };
  },
});

// ================================================================ cuts and posts
export const cuts = kind({
  id: "k-cuts", skill: "ABSTRACT", pic: "never",
  at: { 5: ["CT-5"] },
  make(c, d): Problem | null {
    if (d === 1) { const L = int(c.r, 10, 60), p = pick(c.r, [1, 2, 5]); if (L % p) return null; const n = L / p; return { skills: ["ABSTRACT"], d, ctx: `A ${L}-metre piece of cloth is cut into pieces that are ${p} metre${p > 1 ? "s" : ""} long each.`, ask: "How many cuts are needed?", say: "____ cuts are needed.", answer: n - 1, wrong: near(c.r, n - 1, [n, n + 1, L]), solution: sol(`There will be ${L} ÷ ${p} = ${n} pieces.`, `The last piece needs no cut of its own: each cut makes one more piece, starting from 1 piece. So cuts = ${n} − 1 = ${n - 1}.`) }; }
    const L = int(c.r, 4, 12) * 10, gap = pick(c.r, [5, 10]);
    const posts = L / gap + 1;
    if (d === 2) return { skills: ["ABSTRACT"], d, ctx: `Posts are put along one side of a straight ${L}-metre road, every ${gap} metres, with one post at each end.`, ask: "How many posts are used?", say: "____ posts are used.", answer: posts, wrong: near(c.r, posts, [posts - 1, posts - 2, L / gap * 2]), solution: sol(`There are ${L} ÷ ${gap} = ${L / gap} gaps.`, `Posts = gaps + 1 (one more post than gaps) = ${posts}.`) };
    const t = int(c.r, 2, 6), pieces = int(c.r, 4, 9);
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `A carpenter takes ${t} minutes to make one cut through a log. He cuts a log into ${pieces} pieces, and rests 1 minute after every cut except the last one.`, ask: "How many minutes does the whole job take?", say: "The whole job takes ____ minutes.", answer: (pieces - 1) * t + (pieces - 2), wrong: near(c.r, (pieces - 1) * t + (pieces - 2), [pieces * t, (pieces - 1) * t, pieces * (t + 1)]), solution: sol(`${pieces} pieces need ${pieces - 1} cuts.`, [`Cutting time: ${pieces - 1} × ${t} = ${(pieces - 1) * t} minutes.`, `Rests: after every cut except the last → ${pieces - 2} minutes.`], `Total = ${(pieces - 1) * t} + ${pieces - 2} = ${(pieces - 1) * t + pieces - 2} minutes.`) };
  },
});

// ================================================================ forward and back (snail)
export const snail = kind({
  id: "k-snail", skill: "ALGORITHMIC", pic: "never",
  at: { 5: ["CT-5"] },
  make(c, d): Problem | null {
    const u = int(c.r, 3, 6), v = int(c.r, 1, u - 1), H = int(c.r, u + 4, d === 1 ? 15 : 40);
    // each minute: forward u (minute 1), back v (minute 2), …
    let pos = 0, t = 0;
    while (true) { t++; pos += u; if (pos >= H) break; t++; pos -= v; if (t > 500) return null; }
    const lastStart = pos - u;
    return { skills: ["ALGORITHMIC", "PATTERN"], d, ctx: `A snail moves forward ${u} cm in 1 minute, and then slides back ${v} cm in the next minute. It keeps doing this. It starts at 0 and wants to reach a leaf ${H} cm ahead.`, ask: "After how many minutes does it first reach the leaf?", say: "It first reaches the leaf after ____ minutes.", answer: t, wrong: near(c.r, t, [Math.ceil(H / (u - v)) * 2, Math.ceil(H / (u - v)), t + 1, t + 2]), solution: sol(`Every 2 minutes the snail gains ${u} − ${v} = ${u - v} cm — but it can reach the leaf during a forward minute, before sliding back.`, `After ${t - 1} minutes it is at ${lastStart} cm. In the next minute it moves forward to ${lastStart + u} cm, which reaches ${H} cm.`, `So, it first reaches the leaf after ${t} minutes.`) };
  },
});

// ================================================================ walking in directions
const DIR8 = (dx: number, dy: number) => (dx === 0 && dy === 0 ? "the same place" : `${dy > 0 ? "North" : dy < 0 ? "South" : ""}${dy !== 0 && dx !== 0 ? "-" : ""}${dx > 0 ? "East" : dx < 0 ? "West" : ""}`);
export const directionWalk = kind({
  id: "k-direction-walk", skill: "ALGORITHMIC", pic: "always",
  at: { 5: ["CT-5", "CT-14"] },
  make(c, d): Problem | null {
    const who = pick(c.r, NAMES);
    const n = d === 1 ? 2 : d === 2 ? 3 : 4;
    const dirs = ["North", "East", "South", "West"], vec = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const legs: [number, number][] = [];
    let last = -1;
    if (d === 1) { const k = int(c.r, 0, 3), m1 = int(c.r, 3, 6), m2 = int(c.r, 1, m1 - 1); legs.push([k, m1], [(k + 2) % 4, m2]); }
    else for (let i = 0; i < n; i++) { let k = int(c.r, 0, 3); if (k === last || (last >= 0 && (k + 2) % 4 === last)) k = (last + 1) % 4; legs.push([k, int(c.r, 1, 5)]); last = k; }
    let x = 0, y = 0; const pts: [number, number][] = [[0, 0]];
    for (const [k, m] of legs) { x += vec[k][0] * m; y += vec[k][1] * m; pts.push([x, y]); }
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const minX = Math.min(...xs), maxY = Math.max(...ys);
    const W = Math.max(...xs) - minX + 1, H = maxY - Math.min(...ys) + 1;
    if (W > 8 || H > 8) return null;
    const cell = ([px, py]: [number, number]) => [maxY - py, px - minX] as [number, number];
    const figure: Fig = { kind: "gridmap", rows: H, cols: W, items: [{ ...{ r: cell([0, 0])[0], c: cell([0, 0])[1] }, icon: "🏠" }], compass: true, alt: `A grid with ${who}'s home; each square is 1 km` };
    const askDir = d >= 2 && x !== 0 && y !== 0;
    const answer = askDir ? DIR8(x, y) : Math.abs(x) + Math.abs(y);
    if (!askDir && x !== 0 && y !== 0 && d === 1) return null;
    const solFig: Fig = { ...figure, items: [...figure.items, { r: cell([x, y])[0], c: cell([x, y])[1], icon: "🚩" }], path: pts.map(cell), alt: `${who}'s walk drawn on the grid` };
    const allDirs = ["North-East", "North-West", "South-East", "South-West", "North", "South", "East", "West"];
    return {
      skills: ["ALGORITHMIC", "ABSTRACT"], d,
      ctx: `${who} starts at home (🏠). Each square of the grid is 1 km. ${who} walks:\n\n${legs.map(([k, m]) => `- ${m} km ${dirs[k]}`).join("\n")}`, figure,
      ask: askDir ? `In which direction is ${who} now from home?` : `How far is ${who} from home now, if ${who} walks straight back along the grid lines by the shortest way?`,
      say: askDir ? `${who} is to the ____ of home.` : `${who} is ____ km from home by the shortest way along the grid lines.`,
      answer, wrong: askDir ? others(answer, allDirs).slice(0, 5) : near(c.r, answer as number, [legs.reduce((s, [, m]) => s + m, 0), Math.abs(x), Math.abs(y), (answer as number) + 2]),
      unitNote: askDir ? undefined : "in km", solutionFigures: [solFig],
      visual: { kit: "walk", args: [legs.map(([k, m]) => [k, m]), askDir ? `${who} is to the **${answer}** of home.` : `${who} is **${answer} km** from home.`] },
      solution: sol(`Draw the walk on the grid, one leg at a time:`, `[fig:1]`, [`East–West: ${legs.filter(([k]) => k % 2 === 1).map(([k, m]) => `${k === 1 ? "+" : "−"}${m}`).join(" ") || "0"} = ${x} (${x >= 0 ? `${x} km East` : `${-x} km West`})`, `North–South: ${legs.filter(([k]) => k % 2 === 0).map(([k, m]) => `${k === 0 ? "+" : "−"}${m}`).join(" ") || "0"} = ${y} (${y >= 0 ? `${y} km North` : `${-y} km South`})`], askDir ? `${who} is ${Math.abs(y)} km ${y > 0 ? "North" : "South"} and ${Math.abs(x)} km ${x > 0 ? "East" : "West"} of home: to the ${answer}.` : `Shortest way back along the grid: ${Math.abs(x)} + ${Math.abs(y)} = ${answer} km.`, `So, the answer is ${askDir ? answer : `${answer} km`}.`),
    };
  },
});

// ================================================================ where is one place from another
export const directionRelative = kind({
  id: "k-direction-relative", skill: "ABSTRACT", pic: "never",
  at: { 5: ["CT-14"] },
  make(c, d): Problem | null {
    const names = ["P", "Q", "R", "S", "T"].slice(0, d + 2);
    const pos: Record<string, [number, number]> = { [names[0]]: [0, 0] };
    const clues: string[] = [];
    const dirs = [["north", [0, 1]], ["east", [1, 0]], ["south", [0, -1]], ["west", [-1, 0]]] as const;
    for (let i = 1; i < names.length; i++) {
      const ref = names[int(c.r, 0, i - 1)], [dn, [dx, dy]] = pick(c.r, dirs), k = int(c.r, 1, 4);
      const p: [number, number] = [pos[ref][0] + dx * k, pos[ref][1] + dy * k];
      if (Object.values(pos).some((q) => q[0] === p[0] && q[1] === p[1])) return null;
      pos[names[i]] = p;
      clues.push(`Village ${names[i]} is ${k} km ${dn} of village ${ref}.`);
    }
    const [a, b] = [names[names.length - 1], names[0]];
    const dx = pos[a][0] - pos[b][0], dy = pos[a][1] - pos[b][1];
    if (dx === 0 || dy === 0) return null;
    const ans = DIR8(dx, dy);
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: clues.map((x) => `- ${x}`).join("\n"), ask: `In which direction is village ${a} from village ${b}?`, say: `Village ${a} is to the ____ of village ${b}.`, answer: ans, wrong: others(ans, ["North-East", "North-West", "South-East", "South-West"]), solution: sol(`Put village ${b} at the centre of a map and place the others one clue at a time (east = right, north = up):`, names.slice(1).map((nm) => `${nm}: ${Math.abs(pos[nm][0])} km ${pos[nm][0] >= 0 ? "east" : "west"}, ${Math.abs(pos[nm][1])} km ${pos[nm][1] >= 0 ? "north" : "south"} of ${b}`), `${a} is ${Math.abs(dy)} km ${dy > 0 ? "north" : "south"} and ${Math.abs(dx)} km ${dx > 0 ? "east" : "west"} of ${b}: to the ${ans}.`) };
  },
});

// ================================================================ paths on a grid
export const gridPaths = kind({
  id: "k-grid-paths", skill: "ALGORITHMIC", pic: "always",
  at: { 4: ["CT-2", "CT-6"], 5: ["CT-14"] },
  make(c, d): Problem | null {
    const R = d === 1 ? 2 : 3, C = d === 3 ? 4 : 3;
    const blocked = d >= 2 ? sample(c.r, range(0, R * C - 1).filter((k) => k !== C - 1 && k !== (R - 1) * C), d === 2 ? 1 : 2).map((k) => [Math.floor(k / C), k % C] as [number, number]) : [];
    const isB = (r: number, cc: number) => blocked.some(([a, b]) => a === r && b === cc);
    // start bottom-left (row R-1, col 0); end top-right (row 0, col C-1); move Up or Right
    const ways: number[][] = Array.from({ length: R }, () => Array(C).fill(0));
    for (let r = R - 1; r >= 0; r--) for (let cc = 0; cc < C; cc++) { if (isB(r, cc)) { ways[r][cc] = 0; continue; } if (r === R - 1 && cc === 0) { ways[r][cc] = 1; continue; } ways[r][cc] = (r + 1 < R ? ways[r + 1][cc] : 0) + (cc > 0 ? ways[r][cc - 1] : 0); }
    const ans = ways[0][C - 1];
    if (ans < 1) return null;
    const figure: Fig = { kind: "gridmap", rows: R, cols: C, items: [{ r: R - 1, c: 0, icon: "🐇" }, { r: 0, c: C - 1, icon: "🥕" }, ...blocked.map(([r, cc]) => ({ r, c: cc, icon: "🪨" }))], alt: `A ${R} by ${C} grid with the rabbit at the bottom left, a carrot at the top right${blocked.length ? " and rocks" : ""}` };
    const free = (R - 1 + C - 1);
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `The rabbit moves from square to square and can move only UP or RIGHT${blocked.length ? `. It cannot step on a square with a rock (🪨)` : ""}.`, figure, ask: "In how many different ways can the rabbit reach the carrot?", say: "The rabbit can reach the carrot in ____ different ways.", answer: ans, wrong: near(c.r, ans, [ans + 1, ans - 1, free, ans * 2]), solution: sol(`Write in each square the number of ways to reach it. A square's number = the number from the square BELOW it + the number from the square to its LEFT (rocks get 0).`, ways.map((row, r) => `Row ${r + 1} (top = 1): ${row.map((w, cc) => (isB(r, cc) ? "🪨" : String(w))).join(", ")}`), `The carrot's square gets ${ans}.`, `So, there are ${ans} ways.`) };
  },
});

// ================================================================ collect the most (grid)
export const gridMax = kind({
  id: "k-grid-max", skill: "ALGORITHMIC", pic: "always",
  at: { 3: ["CT-14"] },
  make(c, d): Problem | null {
    const R = d === 1 ? 3 : 4, C = d === 3 ? 5 : 4;
    const has: boolean[][] = Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, cc) => !(r === R - 1 && cc === 0) && !(r === 0 && cc === C - 1) && c.r() < 0.4));
    const best: number[][] = Array.from({ length: R }, () => Array(C).fill(0));
    for (let r = R - 1; r >= 0; r--) for (let cc = 0; cc < C; cc++) { const from = Math.max(r + 1 < R ? best[r + 1][cc] : -1, cc > 0 ? best[r][cc - 1] : -1); best[r][cc] = (r === R - 1 && cc === 0 ? 0 : from) + (has[r][cc] ? 1 : 0); }
    const ans = best[0][C - 1];
    const total = has.flat().filter(Boolean).length;
    if (ans < 2 || total === ans) return null;
    const items = [{ r: R - 1, c: 0, icon: "🐇" }, { r: 0, c: C - 1, icon: "🏁" }, ...has.flatMap((row, r) => row.map((h, cc) => (h ? { r, c: cc, icon: "🥕" } : null))).filter((x): x is { r: number; c: number; icon: string } => !!x)];
    return { skills: ["ALGORITHMIC", "DECOMPOSITION"], d, ctx: `The rabbit starts at the bottom-left square and must reach the flag 🏁 at the top-right. It can move only RIGHT or UP, one square at a time, and picks up every carrot on its way.`, figure: { kind: "gridmap", rows: R, cols: C, items, alt: `A ${R} by ${C} grid with carrots` }, ask: "What is the MAXIMUM number of carrots it can collect?", say: "It can collect at most ____ carrots.", answer: ans, wrong: near(c.r, ans, [total, ans - 1, ans + 1]), solution: sol(`Work square by square from the start: in each square write the most carrots that can be collected on the way to it = the bigger of the numbers in the square below and the square to the left, plus 1 if the square has a carrot.`, best.map((row, r) => `Row ${r + 1} (top = 1): ${row.join(", ")}`), `The flag's square gets ${ans}, even though there are ${total} carrots in all — no single right-and-up path passes all of them.`, `So, the maximum is ${ans}.`) };
  },
});

// ================================================================ tables of marks
export const table = kind({
  id: "k-table", skill: "DECOMPOSITION", pic: "never",
  at: { 4: ["CT-14"], 5: ["CT-15"], 6: ["CT-4"] },
  make(c, d): Problem | null {
    const ppl = sample(c.r, ["A", "B", "C", "D"], d === 1 ? 3 : 4).sort();
    const subj = ["Maths", "English", "Science", "Hindi"];
    const m = ppl.map(() => subj.map(() => int(c.r, 10, 25) * 4));
    const tab = `| Student | ${subj.join(" | ")} |\n|---|${subj.map(() => "---").join("|")}|\n${ppl.map((p, i) => `| ${p} | ${m[i].join(" | ")} |`).join("\n")}`;
    const tot = m.map((r) => r.reduce((s, x) => s + x, 0));
    if (d === 1) { const [x, y] = [0, 1]; const k = subj.filter((_, j) => m[x][j] > m[y][j]).length; return { skills: ["DECOMPOSITION"], d, ctx: `The table gives the marks (out of 100) of some friends:\n\n${tab}`, ask: `In how many subjects did ${ppl[x]} score MORE than ${ppl[y]}?`, say: `${ppl[x]} scored more than ${ppl[y]} in ____ subjects.`, answer: k, wrong: near(c.r, k, [4 - k, k + 1, k - 1, 4]), solution: sol(`Compare subject by subject:`, subj.map((s, j) => `${s}: ${m[x][j]} vs ${m[y][j]} ${m[x][j] > m[y][j] ? "✓" : "✗"}`), `So, ${k} subject${k === 1 ? "" : "s"}.`) }; }
    if (new Set(tot).size < tot.length) return null;
    const best = tot.indexOf(Math.max(...tot)), worst = tot.indexOf(Math.min(...tot));
    if (d === 2) return { skills: ["DECOMPOSITION"], d, ctx: `The table gives the marks of four friends:\n\n${tab}`, ask: "Who has the HIGHEST total marks?", say: "____ has the highest total.", answer: ppl[best], wrong: ppl.filter((_, i) => i !== best), solution: sol(`Add each row:`, ppl.map((p, i) => `${p}: ${m[i].join(" + ")} = ${tot[i]}`), `So, ${ppl[best]} has the highest total (${tot[best]}).`) };
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `The table gives the marks of four friends:\n\n${tab}`, ask: "What is the difference between the highest and the lowest total marks?", say: "The difference is ____ marks.", answer: tot[best] - tot[worst], wrong: near(c.r, tot[best] - tot[worst], [Math.max(...m.flat()) - Math.min(...m.flat()), tot[best] - tot[worst] + 4, tot[best]]), solution: sol(`Add each row:`, ppl.map((p, i) => `${p}: ${tot[i]}`), `Highest ${tot[best]} (${ppl[best]}), lowest ${tot[worst]} (${ppl[worst]}); difference = ${tot[best] - tot[worst]}.`) };
  },
});

// ================================================================ pictographs with a key
export const pictograph = kind({
  id: "k-pictograph", skill: "DECOMPOSITION", pic: "always",
  at: { 5: ["CT-15"], 6: ["CT-4"] },
  make(c, d): Problem | null {
    const th = pick(c.r, [{ t: "Trees planted", l: ["Team A", "Team B", "Team C", "Team D"], i: "🌳" }, { t: "Milk sold (litres)", l: ["Store 1", "Store 2", "Store 3", "Store 4"], i: "🥛" }, { t: "Students who like each fruit", l: ["Mango", "Apple", "Banana", "Grapes"], i: "🙂" }]);
    const per = pick(c.r, d === 1 ? [2, 5, 10] : [4, 6, 10, 20]);
    const counts = th.l.map(() => int(c.r, 1, 6) + (d >= 2 && c.r() < 0.5 ? 0.5 : 0));
    const figure: Fig = { kind: "pictograph", title: th.t, labels: th.l, counts, icon: th.i, per, alt: `${th.t}: ${th.l.map((l, i) => `${l} ${counts[i] * per}`).join(", ")}` };
    const v = counts.map((x) => x * per);
    const half = counts.some((x) => x % 1) ? ` Half a symbol stands for ${per / 2}.` : "";
    if (d === 1) { const i = int(c.r, 0, 3); return { skills: ["DECOMPOSITION"], d, ctx: `Look at the pictograph. One ${th.i} stands for ${per}.${half}`, figure, ask: `What number does the pictograph show for ${th.l[i]}?`, say: `For ${th.l[i]} it shows ____.`, answer: v[i], wrong: near(c.r, v[i], [counts[i], v[i] + per, v[i] - per]), solution: sol(`${th.l[i]} has ${counts[i]} symbols. Each is ${per}: ${counts[i]} × ${per} = ${v[i]}.`) }; }
    if (d === 2) { const [i, j] = sample(c.r, [0, 1, 2, 3], 2); if (v[i] === v[j]) return null; const diff = Math.abs(v[i] - v[j]); return { skills: ["DECOMPOSITION"], d, ctx: `Look at the pictograph. One ${th.i} stands for ${per}.${half}`, figure, ask: `How many more does ${v[i] > v[j] ? th.l[i] : th.l[j]} have than ${v[i] > v[j] ? th.l[j] : th.l[i]}?`, say: `The difference is ____.`, answer: diff, wrong: near(c.r, diff, [Math.abs(counts[i] - counts[j]), diff + per, v[i] + v[j]]), solution: sol(`${th.l[i]}: ${counts[i]} × ${per} = ${v[i]}; ${th.l[j]}: ${counts[j]} × ${per} = ${v[j]}.`, `Difference = ${Math.max(v[i], v[j])} − ${Math.min(v[i], v[j])} = ${diff}.`) }; }
    const tot = v.reduce((s, x) => s + x, 0);
    return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx: `Look at the pictograph. One ${th.i} stands for ${per}.${half}`, figure, ask: "What is the total shown for all four together?", say: "The total is ____.", answer: tot, wrong: near(c.r, tot, [counts.reduce((s, x) => s + x, 0), tot + per, tot - per / 2]), solution: sol(`Count all the symbols: ${counts.join(" + ")} = ${counts.reduce((s, x) => s + x, 0)}.`, `Total = ${counts.reduce((s, x) => s + x, 0)} × ${per} = ${tot}.`) };
  },
});

// ================================================================ clock-hand angles
export const clockAngle = kind({
  id: "k-clock-angle", skill: "ABSTRACT", pic: "maybe",
  at: { 6: ["CT-2"], 7: ["CT-5"] },
  make(c, d, pic): Problem | null {
    const h = int(c.r, 1, 12), m = d === 1 ? 0 : d === 2 ? pick(c.r, [30, 15, 45]) : pick(c.r, [10, 20, 25, 35, 40, 50, 55]);
    const H = (h % 12) * 30 + m * 0.5, M = m * 6;
    let a = Math.abs(H - M); if (a > 180) a = 360 - a;
    const figure: Fig | undefined = pic ? { kind: "clock", h, m, alt: `A clock showing ${h}:${String(m).padStart(2, "0")}` } : undefined;
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `A clock shows ${h}:${String(m).padStart(2, "0")}.`, figure, ask: "What is the smaller angle between the hour hand and the minute hand?", say: "The smaller angle between the hands is ____ degrees.", answer: a, wrong: near(c.r, a, [Math.abs((h % 12) * 30 - M) % 360 > 180 ? 360 - (Math.abs((h % 12) * 30 - M) % 360) : Math.abs((h % 12) * 30 - M) % 360, 360 - a, a + 15, a - 5]), unitNote: "in degrees", solution: sol(`The minute hand turns 6° every minute; the hour hand turns 30° every hour and 0.5° every minute.`, [`Minute hand: ${m} × 6° = ${M}° from 12.`, `Hour hand: ${h % 12} × 30° + ${m} × 0.5° = ${H}° from 12.`], `Angle = ${Math.max(H, M)}° − ${Math.min(H, M)}° = ${Math.abs(H - M)}°${Math.abs(H - M) > 180 ? `; the smaller angle is 360° − ${Math.abs(H - M)}° = ${a}°` : ""}.`, `So, the smaller angle is ${a}°.`) };
  },
});

// ================================================================ mixtures and proportion
export const mixture = kind({
  id: "k-mixture", skill: "ABSTRACT", pic: "never",
  at: { 8: ["CT-7"] },
  make(c, d): Problem | null {
    const a = int(c.r, 2, 7), b = int(c.r, 1, 4), k = int(c.r, 2, 8);
    if (a === b) return null;
    const milk = a * k, water = b * k;
    const c2 = int(c.r, 1, a - 1 || 1), d2 = int(c.r, b + 1, b + 4);
    // add W water so milk : (water + W) = c2 : d2
    if ((milk * d2) % c2) return null;
    const W = (milk * d2) / c2 - water;
    if (W <= 0 || !Number.isInteger(W)) return null;
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx: `A jug has milk and water in the ratio ${a} : ${b}. There are ${milk} litres of milk.`, ask: "How many litres of water are in the jug?", say: "There are ____ litres of water.", answer: water, wrong: near(c.r, water, [milk / a, milk + water, water + b]), unitNote: "in litres", solution: sol(`${a} parts = ${milk} litres, so 1 part = ${k} litres.`, `Water = ${b} parts = ${b} × ${k} = ${water} litres.`) };
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `A mixture has ${milk + water} litres of milk and water in the ratio ${a} : ${b}.`, ask: `How many litres of water must be ADDED so that the ratio of milk to water becomes ${c2} : ${d2}?`, say: `____ litres of water must be added to make the ratio of milk to water ${c2} : ${d2}.`, answer: W, wrong: near(c.r, W, [W + b, d2 * k - water, W - 1, (milk / c2) * d2]), unitNote: "in litres", solution: sol(`Milk = ${a}/${a + b} of ${milk + water} = ${milk} L; water = ${water} L. The milk does not change.`, `New ratio ${c2} : ${d2}: water must be ${milk} × ${d2} ÷ ${c2} = ${(milk * d2) / c2} L.`, `Water to add = ${(milk * d2) / c2} − ${water} = ${W} L.`) };
  },
});

export const unitary = kind({
  id: "k-unitary", skill: "ABSTRACT", pic: "never",
  at: { 8: ["CT-7"] },
  make(c, d): Problem | null {
    if (d <= 2) { const n = int(c.r, 3, 12), each = int(c.r, 4, 30), m = int(c.r, 2, 15); if (m === n) return null; return { skills: ["ABSTRACT"], d, ctx: `${n} notebooks cost ₹${n * each}.`, ask: `What do ${m} notebooks cost?`, say: `${m} notebooks cost ₹____.`, answer: m * each, wrong: near(c.r, m * each, [n * each + m, m * each + each, (n * each) / m].filter(Number.isInteger)), unitNote: "in rupees", solution: sol(`1 notebook costs ₹${n * each} ÷ ${n} = ₹${each}.`, `${m} notebooks cost ${m} × ₹${each} = ₹${m * each}.`) }; }
    const w = int(c.r, 3, 8), days = int(c.r, 4, 12), w2 = int(c.r, 2, 12);
    if ((w * days) % w2 || w2 === w) return null;
    const ans = (w * days) / w2;
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `${w} painters, all working at the same speed, paint a school in ${days} days.`, ask: `How many days would ${w2} such painters take?`, say: `${w2} painters would take ____ days.`, answer: ans, wrong: near(c.r, ans, [(days * w2) / w, days, ans + 1].filter(Number.isInteger)), unitNote: "in days", solution: sol(`The work is ${w} × ${days} = ${w * days} painter-days.`, `More painters → fewer days: ${w * days} ÷ ${w2} = ${ans} days.`) };
  },
});

export const MEASURE_KINDS = [dayReason, duration, speedRate, units, roundUp, balance, fakeCoin, pour, cuts, snail, directionWalk, directionRelative, gridPaths, gridMax, table, pictograph, clockAngle, mixture, unitary];
