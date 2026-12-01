// Spatial kinds (solids, cube stacks, nets, dice, mirror letters, folding, turning, edges). Every one carries a
// step-by-step 3-D explanation (`visual`: a kit and its arguments, built by prisma/content/visuals/recipes.ts).
import type { Fig } from "../../../../../src/lib/figures";
import { type Problem, kind, int, pick, sample, sol, near, others, range, list, shuffle, choose } from "./h";

// ================================================================ faces, edges and corners of solids
export const SOLID_FACTS: Record<string, { F: number; E: number; V: number; curved: boolean; note: string }> = {
  cube: { F: 6, E: 12, V: 8, curved: false, note: "6 square faces" },
  cuboid: { F: 6, E: 12, V: 8, curved: false, note: "6 rectangular faces" },
  "triangular prism": { F: 5, E: 9, V: 6, curved: false, note: "2 triangles and 3 rectangles" },
  "square pyramid": { F: 5, E: 8, V: 5, curved: false, note: "1 square and 4 triangles" },
  cylinder: { F: 3, E: 2, V: 0, curved: true, note: "2 flat circles and 1 curved surface" },
  cone: { F: 2, E: 1, V: 1, curved: true, note: "1 flat circle and 1 curved surface" },
  sphere: { F: 1, E: 0, V: 0, curved: true, note: "1 curved surface" },
};
const WHAT = { F: "faces (flat and curved surfaces)", E: "edges", V: "corners (vertices)" } as const;
export const solidFacts = kind({
  id: "k-solid-facts", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-2"], 4: ["CT-1"] },
  make(c, d): Problem | null {
    const names = Object.keys(SOLID_FACTS);
    if (d === 1) {
      const s = pick(c.r, names), w = pick(c.r, ["F", "E", "V"] as const), v = SOLID_FACTS[s][w];
      return { skills: ["ABSTRACT"], d, ctx: `Think of a ${s}.`, ask: `How many ${WHAT[w]} does a ${s} have?`, say: `A ${s} has ____ ${WHAT[w].split(" (")[0]}.`, answer: v, wrong: near(c.r, v, [SOLID_FACTS[s].F, SOLID_FACTS[s].E, SOLID_FACTS[s].V, v + 1, v + 2].filter((x) => x !== v)), solution: sol(`A ${s} has ${SOLID_FACTS[s].note}.`, `Count its ${WHAT[w].split(" (")[0]} one by one (the 3-D steps turn it round so none are missed): ${v}.`), visual: { kit: "solid", args: [s, w, v] } };
    }
    if (d === 2) {
      const [a, b] = sample(c.r, names.filter((n) => n !== "sphere"), 2), w = pick(c.r, ["F", "E", "V"] as const);
      const v = SOLID_FACTS[a][w] + SOLID_FACTS[b][w];
      return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `Riya has a ${a} and a ${b}.`, ask: `How many ${WHAT[w].split(" (")[0]} do the two solids have altogether?`, say: `Altogether they have ____ ${WHAT[w].split(" (")[0]}.`, answer: v, wrong: near(c.r, v, [SOLID_FACTS[a].F + SOLID_FACTS[b].F, SOLID_FACTS[a].E + SOLID_FACTS[b].E, SOLID_FACTS[a].V + SOLID_FACTS[b].V, v + 1].filter((x) => x !== v)), solution: sol(`Count each solid separately, then add:`, [`${a}: ${SOLID_FACTS[a][w]} ${WHAT[w].split(" (")[0]}`, `${b}: ${SOLID_FACTS[b][w]} ${WHAT[w].split(" (")[0]}`], `Total = ${SOLID_FACTS[a][w]} + ${SOLID_FACTS[b][w]} = ${v}.`), visual: { kit: "solid", args: [a, w, SOLID_FACTS[a][w], b, SOLID_FACTS[b][w]] } };
    }
    const w = pick(c.r, ["F", "E", "V"] as const);
    const target = pick(c.r, names.filter((n) => names.filter((m) => SOLID_FACTS[m][w] === SOLID_FACTS[n][w]).length === 1));
    if (!target) return null;
    const v = SOLID_FACTS[target][w];
    const wrong = names.filter((n) => SOLID_FACTS[n][w] !== v);
    return { skills: ["ABSTRACT"], d, ctx: `Think of the solids: ${list(names)}.`, ask: `Which solid has EXACTLY ${v} ${WHAT[w]}?`, say: `A ____ has exactly ${v} ${WHAT[w].split(" (")[0]}.`, answer: target, wrong: sample(c.r, wrong, 3), solution: sol(`Count for each solid:`, names.map((n) => `${n}: ${SOLID_FACTS[n][w]}`), `Only the ${target} has ${v}.`), visual: { kit: "solid", args: [target, w, v] } };
  },
});

// ================================================================ stacks of cubes (a plan with heights)
export const cubeStack = kind({
  id: "k-cube-stack", skill: "DECOMPOSITION", pic: "never",
  at: { 3: ["CT-2"], 4: ["CT-1", "CT-2"], 5: ["CT-7"] },
  make(c, d): Problem | null {
    const R = d === 1 ? 2 : 3, C = d === 3 ? 3 : 2 + int(c.r, 0, 1);
    const H = range(0, R - 1).map(() => range(0, C - 1).map(() => int(c.r, d === 1 ? 1 : 0, 3)));
    const total = H.flat().reduce((s, x) => s + x, 0);
    if (total < 4) return null;
    const plan = `${H.map((row) => `| ${row.join(" | ")} |`).join("\n")}`;
    const ctx = `Cubes are stacked on a table. The plan shows the table from the top: the number in each square is how many cubes are stacked there (0 = no cubes). The bottom row of the plan is the FRONT.\n\n${plan}`;
    if (d === 1) return { skills: ["DECOMPOSITION"], d, ctx, ask: "How many cubes are there in all?", say: "There are ____ cubes in all.", answer: total, wrong: near(c.r, total, [R * C, total - 1, total + 2, Math.max(...H.flat()) * R]), solution: sol(`Add the stacks row by row:`, H.map((row, i) => `Row ${i + 1}: ${row.join(" + ")} = ${row.reduce((s, x) => s + x, 0)}`), `Total = ${total} cubes.`), visual: { kit: "stack", args: [H, "count", total] } };
    const top = Math.max(...H.flat());
    if (d === 2) { const need = R * C * top - total; return { skills: ["DECOMPOSITION", "ALGORITHMIC"], d, ctx, ask: `How many MORE cubes are needed to make a solid block ${R} cubes deep, ${C} cubes wide and ${top} cubes high?`, say: `To make a solid block ${R} × ${C} × ${top}, ____ more cubes are needed.`, answer: need, wrong: near(c.r, need, [R * C * top, total, need + top, R * C]), solution: sol(`A full ${R} × ${C} × ${top} block has ${R} × ${C} × ${top} = ${R * C * top} cubes.`, `There are ${total} now, so ${R * C * top} − ${total} = ${need} more are needed.`), visual: { kit: "stack", args: [H, "fill", need] } }; }
    // cubes that cannot be seen from the top, the front or the right
    let hidden = 0;
    for (let r = 0; r < R; r++) for (let cc = 0; cc < C; cc++) for (let h = 0; h < H[r][cc]; h++) {
      const fromTop = h === H[r][cc] - 1;
      const fromFront = range(r + 1, R - 1).every((rr) => H[rr][cc] <= h);
      const fromRight = range(cc + 1, C - 1).every((k) => H[r][k] <= h);
      if (!fromTop && !fromFront && !fromRight) hidden++;
    }
    if (hidden === 0) return null;
    return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx, ask: "How many cubes CANNOT be seen from the top, from the front, or from the right side?", say: "____ cubes cannot be seen from the top, from the front or from the right side.", answer: hidden, wrong: near(c.r, hidden, [total - R * C, hidden + 1, hidden - 1, total - hidden]), solution: sol(`A cube is hidden when there is a cube on top of it AND taller stacks block it from the front AND from the right.`, `Going through the stacks one level at a time (the 3-D steps light up the hidden cubes), ${hidden} cube${hidden === 1 ? " is" : "s are"} hidden.`), visual: { kit: "stack", args: [H, "hidden", hidden] } };
  },
});

// ================================================================ cube nets
const NETS: [number, number][][] = [
  [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
  [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
  [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]],
  [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]].map(([x, y]) => [y, x] as [number, number]),
];
/** Folds a net: returns each cell's direction on the cube (as "x,y,z"). */
export function foldNet(cells: [number, number][]): Map<string, string> {
  const key = (p: [number, number]) => `${p[0]},${p[1]}`;
  const set = new Set(cells.map(key));
  const out = new Map<string, string>();
  type V = [number, number, number];
  const neg = (v: V): V => [-v[0], -v[1], -v[2]];
  const walk = (p: [number, number], n: V, e: V, s: V) => {
    if (out.has(key(p))) return;
    out.set(key(p), n.join(","));
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q: [number, number] = [p[0] + dx, p[1] + dy];
      if (!set.has(key(q)) || out.has(key(q))) continue;
      if (dx === 1) walk(q, e, neg(n), s); else if (dx === -1) walk(q, neg(e), n, s);
      else if (dy === 1) walk(q, s, e, neg(n)); else walk(q, neg(s), e, n);
    }
  };
  walk(cells[0], [0, -1, 0], [1, 0, 0], [0, 0, 1]);
  return out;
}
export const cubeNet = kind({
  id: "k-cube-net", skill: "ABSTRACT", pic: "always",
  at: { 4: ["CT-1"], 5: ["CT-7"] },
  make(c, d): Problem | null {
    const net = pick(c.r, d === 1 ? NETS.slice(0, 3) : NETS);
    const labels = d === 3 ? shuffle(c.r, ["1", "2", "3", "4", "5", "6"]) : shuffle(c.r, ["A", "B", "C", "D", "E", "F"]);
    const W = Math.max(...net.map((p) => p[0])) + 1, H = Math.max(...net.map((p) => p[1])) + 1;
    const dirs = foldNet(net);
    if (new Set(dirs.values()).size !== 6) return null;
    const lab = (p: [number, number]) => labels[net.findIndex((q) => q[0] === p[0] && q[1] === p[1])];
    const oppOf = (i: number) => { const v = dirs.get(`${net[i][0]},${net[i][1]}`)!.split(",").map((x) => -Number(x)).join(","); return net.findIndex((p) => dirs.get(`${p[0]},${p[1]}`) === fix(v)); };
    const fix = (s: string) => s.split(",").map((x) => String(Number(x) || 0)).join(",");
    for (const k of [...dirs.keys()]) dirs.set(k, fix(dirs.get(k)!));
    const i = int(c.r, 0, 5), j = oppOf(i);
    if (j < 0) return null;
    const rows = range(0, H - 1).map((y) => range(0, W - 1).map((x) => { const k = net.findIndex((p) => p[0] === x && p[1] === y); return k >= 0 ? labels[k] : "." }).join(""));
    const figure: Fig = { kind: "lettergrid", rows, colour: "blue", alt: `A cube net with faces ${labels.join(", ")}` };
    const ans = labels[j];
    const cellsMap = Object.fromEntries(net.map((p, k) => [`${p[0]},${p[1]}`, labels[k]]));
    // fold order for the 3-D steps: by distance from the root (first cell)
    const depth = new Map<string, number>([[labels[0], 0]]);
    const q = [net[0]];
    while (q.length) { const p = q.shift()!; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nb = net.find((z) => z[0] === p[0] + dx && z[1] === p[1] + dy); if (nb && !depth.has(lab(nb))) { depth.set(lab(nb), depth.get(lab(p))! + 1); q.push(nb); } } }
    const groups = range(1, Math.max(...depth.values())).map((k) => [...depth].filter(([, v]) => v === k).map(([n]) => n));
    const order: [string[], string][] = groups.map((g, k) => [g, k === 0 ? `Fold up ${list(g.map((x) => `**${x}**`))}, the face${g.length > 1 ? "s" : ""} joined to ${labels[0]}.` : `Then fold ${list(g.map((x) => `**${x}**`))}.`]);
    if (d === 3) {
      // which pair is opposite?
      const pairs = new Set<string>(); for (let a = 0; a < 6; a++) { const b = oppOf(a); if (b >= 0) pairs.add([labels[a], labels[b]].sort().join(" and ")); }
      const pr = [...pairs];
      if (pr.length !== 3) return null;
      const ansP = pick(c.r, pr);
      const wrongP = choose(labels, 2).map((x) => x.sort().join(" and ")).filter((x) => !pairs.has(x));
      return { skills: ["ABSTRACT"], d, ctx: `The figure is the net of a cube (it folds into a cube).`, figure, ask: "Which pair of numbers will be on OPPOSITE faces of the cube?", say: "____ are on opposite faces.", fill: false, answer: ansP, wrong: sample(c.r, wrongP, 3), solution: sol(`Faces that touch in the net (side by side) become neighbours on the cube, never opposite.`, `In a straight row of three squares, the 1st and the 3rd are opposite. Folding the net (see the 3-D steps) gives the opposite pairs: ${pr.join("; ")}.`, `So, ${ansP} are on opposite faces.`), visual: { kit: "net", args: ["Folding the net", cellsMap, labels[0], `Keep **${labels[0]}** on the floor and fold the other faces up.`, order, ansP.split(" and "), `The cube is closed: **${ansP}** are on opposite faces.`, ansP] } };
    }
    return { skills: ["ABSTRACT"], d, ctx: `The figure is the net of a cube (it folds into a cube).`, figure, ask: `Which face will be OPPOSITE face ${labels[i]}?`, say: `Face ____ will be opposite face ${labels[i]}.`, answer: ans, wrong: labels.filter((x, k) => k !== i && k !== j).slice(0, 4), solution: sol(`Faces that touch in the net become neighbours on the cube, so they cannot be opposite ${labels[i]}.`, `Two faces with exactly one face between them in a straight line are opposite. Folding the net (see the 3-D steps) puts ${ans} opposite ${labels[i]}.`, `So, the answer is ${ans}.`), visual: { kit: "net", args: ["Folding the net", cellsMap, labels[0], `Keep **${labels[0]}** on the floor and fold the other faces up.`, order, [labels[i], ans], `The cube is closed: **${labels[i]}** and **${ans}** are on opposite faces.`, ans] } };
  },
});

// ================================================================ dice
export const dice = kind({
  id: "k-dice", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-8"], 4: ["CT-3", "CT-8", "CT-9"], 8: ["CT-5"] },
  make(c, d): Problem | null {
    if (d === 1) { const t = int(c.r, 1, 6); return { skills: ["ABSTRACT"], d, ctx: `On a standard die, the numbers on OPPOSITE faces always add up to 7.`, ask: `The top face shows ${t}. What number is on the bottom face?`, say: `The bottom face shows ____.`, answer: 7 - t, wrong: others(7 - t, [t, (t % 6) + 1, 6 - t || 6, 7 - t + 1].map(String)).map(Number).filter((x) => x >= 1 && x <= 6), solution: sol(`Top and bottom are opposite faces, so they add up to 7.`, `Bottom = 7 − ${t} = ${7 - t}.`), visual: { kit: "die", args: [{ top: t, front: t === 1 || t === 6 ? 2 : 1, right: t === 3 || t === 4 ? 2 : 3 }, ["bottom"], `Bottom = 7 − ${t} = **${7 - t}**.`] } }; }
    if (d === 2) {
      const t = int(c.r, 1, 6), f = pick(c.r, range(1, 6).filter((x) => x !== t && x !== 7 - t)), r = pick(c.r, range(1, 6).filter((x) => ![t, 7 - t, f, 7 - f].includes(x)));
      const ans = 21 - t - f - r;
      return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `A standard die (opposite faces add up to 7) shows ${t} on top, ${f} at the front and ${r} on the right.`, ask: "What is the SUM of the numbers on the bottom, back and left faces?", say: "The sum of the hidden faces is ____.", answer: ans, wrong: near(c.r, ans, [t + f + r, 21 - ans + 1, ans + 1, 7]), solution: sol(`Each hidden face is opposite a face we can see:`, [`bottom = 7 − ${t} = ${7 - t}`, `back = 7 − ${f} = ${7 - f}`, `left = 7 − ${r} = ${7 - r}`], `Sum = ${7 - t} + ${7 - f} + ${7 - r} = ${ans}.`), visual: { kit: "die", args: [{ top: t, front: f, right: r }, ["bottom", "back", "left"], `Hidden faces: ${7 - t} + ${7 - f} + ${7 - r} = **${ans}**.`] } };
    }
    const start = 2 * int(c.r, 2, 6), nums = range(0, 5).map((k) => start + 2 * k);
    const pairSum = nums[0] + nums[5];
    const x = pick(c.r, nums), ans = pairSum - x;
    return { skills: ["ABSTRACT", "PATTERN"], d, ctx: `Six consecutive even numbers, starting from ${start}, are written on the faces of a die, one on each face. The numbers on every pair of OPPOSITE faces add up to the same total.`, ask: `Which number is opposite ${x}?`, say: `The number opposite ${x} is ____.`, answer: ans, wrong: others(ans, nums.filter((n) => n !== x).map(String)).map(Number), solution: sol(`The numbers are ${nums.join(", ")}. Their total is ${nums.reduce((a, b) => a + b, 0)}, shared equally by 3 opposite pairs: ${nums.reduce((a, b) => a + b, 0)} ÷ 3 = ${pairSum} for each pair.`, `Opposite ${x}: ${pairSum} − ${x} = ${ans}.`), visual: { kit: "die", args: [{ top: nums[0], front: nums[1], right: nums[2], bottom: nums[5], back: nums[4], left: nums[3] }, ["bottom", "back", "left"], `Each opposite pair adds up to **${pairSum}**: ${x} and ${ans} are opposite.`] } };
  },
});

// ================================================================ letters in a mirror / lines of symmetry
const VSYM = "AHIMOTUVWXY".split(""), HSYM = "CDEHIOX".split(""), NOSYM = "FGJLNPQRSZ".split("");
export const mirrorLetters = kind({
  id: "k-mirror-letters", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-14"], 4: ["CT-11"], 5: ["CT-10"], 6: ["CT-9"] },
  make(c, d): Problem | null {
    if (d === 1) {
      const ans = pick(c.r, VSYM), wrong = sample(c.r, NOSYM.concat(["E", "C", "D"]), 3);
      return { skills: ["ABSTRACT"], d, ctx: `A mirror is placed upright, next to a letter (a vertical mirror line).`, ask: "Which letter looks EXACTLY the same in the mirror?", say: "____ looks the same in the mirror.", answer: ans, wrong, solution: sol(`A letter looks the same in an upright mirror only if its left half matches its right half (a vertical line of symmetry).`, `${ans} has one; ${list(wrong)} do not (they face the other way in the mirror).`), visual: { kit: "letters", args: [[ans, ...wrong], "v", [0], `Only **${ans}** matches its mirror image.`] } };
    }
    const pool = shuffle(c.r, [...sample(c.r, VSYM, 3), ...sample(c.r, HSYM.filter((x) => !VSYM.includes(x)), 2), ...sample(c.r, NOSYM, 3)]).slice(0, d === 2 ? 6 : 8);
    if (d === 2) {
      const k = pool.filter((x) => VSYM.includes(x)).length;
      return { skills: ["ABSTRACT"], d, ctx: `The letters are: **${pool.join(", ")}**.`, ask: "How many of these letters look EXACTLY the same in an upright mirror (they have a VERTICAL line of symmetry)?", say: "____ of the letters look the same in an upright mirror.", answer: k, wrong: near(c.r, k, [pool.filter((x) => HSYM.includes(x)).length, pool.length - k, k + 1, k - 1]), solution: sol(`Test each letter: does its left half match its right half?`, pool.map((x) => `${x}: ${VSYM.includes(x) ? "yes ✓" : "no ✗"}`), `So, ${k} letters.`), visual: { kit: "letters", args: [pool, "v", pool.map((x, i) => (VSYM.includes(x) ? i : -1)).filter((i) => i >= 0), `**${k}** letters match in the mirror.`] } };
    }
    const both = pool.filter((x) => VSYM.includes(x) && HSYM.includes(x));
    const none = pool.filter((x) => NOSYM.includes(x));
    const askNone = c.r() < 0.5 || !both.length;
    const k = askNone ? none.length : both.length;
    return { skills: ["ABSTRACT"], d, ctx: `The letters are: **${pool.join(", ")}**. (Think of them written as plain capital letters.)`, ask: askNone ? "How many of these letters have NO line of symmetry at all?" : "How many of these letters have BOTH a vertical and a horizontal line of symmetry?", say: askNone ? "____ of the letters have no line of symmetry." : "____ of the letters have both lines of symmetry.", answer: k, wrong: near(c.r, k, [pool.filter((x) => VSYM.includes(x)).length, pool.length - k, k + 1, k + 2]), solution: sol(`Test each letter with a vertical line (left = right) and a horizontal line (top = bottom):`, pool.map((x) => `${x}: vertical ${VSYM.includes(x) ? "✓" : "✗"}, horizontal ${HSYM.includes(x) ? "✓" : "✗"}`), `So, ${k} letter${k === 1 ? "" : "s"}.`), visual: { kit: "letters", args: [pool, askNone ? "vh" : "vh", pool.map((x, i) => ((askNone ? NOSYM.includes(x) : VSYM.includes(x) && HSYM.includes(x)) ? i : -1)).filter((i) => i >= 0), `**${k}** letter${k === 1 ? "" : "s"}.`] } };
  },
});

// ================================================================ lines of symmetry of shapes / folding into halves
export const SYM_LINES: Record<string, { n: number; lines: number[]; label: string }> = {
  square: { n: 4, lines: [0, 90, 45, 135], label: "square" },
  rectangle: { n: 2, lines: [0, 90], label: "rectangle (not a square)" },
  rhombus: { n: 2, lines: [0, 90], label: "rhombus (not a square)" },
  equilateral: { n: 3, lines: [0, 60, 120], label: "equilateral triangle" },
  isosceles: { n: 1, lines: [0], label: "isosceles triangle (two equal sides)" },
  scalene: { n: 0, lines: [], label: "scalene triangle (all sides different)" },
  pentagon: { n: 5, lines: [0, 36, 72, 108, 144], label: "regular pentagon" },
  hexagon: { n: 6, lines: [0, 30, 60, 90, 120, 150], label: "regular hexagon" },
  semicircle: { n: 1, lines: [0], label: "semicircle" },
};
export const symLines = kind({
  id: "k-sym-lines", skill: "ABSTRACT", pic: "never",
  at: { 3: ["CT-5"], 4: ["CT-5", "CT-11"], 5: ["CT-7", "CT-10"], 6: ["CT-9"] },
  make(c, d): Problem | null {
    const names = Object.keys(SYM_LINES);
    if (d <= 2) {
      const s = pick(c.r, d === 1 ? ["square", "rectangle", "equilateral", "isosceles", "semicircle"] : names);
      const n = SYM_LINES[s].n;
      return { skills: ["ABSTRACT"], d, ctx: `A paper cut-out is a ${SYM_LINES[s].label}.`, ask: "Along how many different lines can it be folded so that the two halves match EXACTLY?", say: "It can be folded along ____ different lines.", answer: n, wrong: near(c.r, n, [n + 1, n + 2, n * 2, n === 0 ? 1 : n - 1].filter((x) => x !== n)), solution: sol(`A fold gives matching halves only along a line of symmetry.`, n ? `A ${SYM_LINES[s].label} has ${n} line${n > 1 ? "s" : ""} of symmetry (the 3-D steps fold along each one).` : `A ${SYM_LINES[s].label} has no line of symmetry: every fold leaves one half sticking out.`, `So, the answer is ${n}.`), visual: n ? { kit: "symCount", args: [s, SYM_LINES[s].lines, `${n} fold line${n > 1 ? "s" : ""}.`, String(n)] } : { kit: "noSym", args: [s] } };
    }
    const set = sample(c.r, names, 4);
    const vals = set.map((s) => SYM_LINES[s].n);
    const tot = vals.reduce((a, b) => a + b, 0);
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `Four paper cut-outs: ${list(set.map((s) => `a ${SYM_LINES[s].label}`))}.`, ask: "What is the TOTAL number of lines of symmetry of the four shapes?", say: "Together they have ____ lines of symmetry.", answer: tot, wrong: near(c.r, tot, [tot + 1, tot - 1, tot + 2, 4 * Math.max(...vals)]), solution: sol(`Count each shape's lines of symmetry:`, set.map((s) => `${SYM_LINES[s].label}: ${SYM_LINES[s].n}`), `Total = ${vals.join(" + ")} = ${tot}.`), visual: { kit: "symCount", args: [set.find((s) => SYM_LINES[s].n > 1) ?? "square", SYM_LINES[set.find((s) => SYM_LINES[s].n > 1) ?? "square"].lines, `Count every shape the same way. Total = **${tot}**.`, String(tot)] } };
  },
});

// ================================================================ fold and punch
export const foldPunch = kind({
  id: "k-fold-punch", skill: "ABSTRACT", pic: "never",
  at: { 4: ["CT-11"], 5: ["CT-10"], 6: ["CT-9"] },
  make(c, d): Problem | null {
    const folds = d === 1 ? int(c.r, 1, 2) : d === 2 ? int(c.r, 2, 3) : int(c.r, 3, 4), punches = d === 1 ? 1 : int(c.r, 1, 3);
    const layers = 2 ** folds, holes = layers * punches;
    return { skills: ["ABSTRACT", "PATTERN"], d, ctx: `A square sheet of paper is folded in half ${folds} time${folds > 1 ? "s" : ""} (each fold puts one half exactly on the other). Then ${punches === 1 ? "one hole is" : `${punches} holes are`} punched through the folded paper, away from the edges.`, ask: "How many holes are there when the paper is opened out?", say: "There are ____ holes when the paper is opened.", answer: holes, wrong: near(c.r, holes, [folds * punches * 2, holes / 2, holes * 2, folds + punches].filter(Number.isInteger)), solution: sol(`Each fold doubles the number of layers: ${range(1, folds).map((k) => `after fold ${k}: ${2 ** k}`).join(", ")} layers.`, `Each punch goes through all ${layers} layers, so it makes ${layers} holes.`, `Holes = ${punches} × ${layers} = ${holes}.`), visual: { kit: "layers", args: [folds, punches, holes] } };
  },
});

// ================================================================ rotational symmetry
export const rotSymKind = kind({
  id: "k-rot-sym", skill: "ABSTRACT", pic: "never",
  at: { 6: ["CT-2", "CT-9"] },
  make(c, d): Problem | null {
    const n = pick(c.r, d === 1 ? [3, 4] : [3, 4, 5, 6, 8]);
    const nm = { 3: "an equilateral triangle", 4: "a square", 5: "a regular pentagon", 6: "a regular hexagon", 8: "a regular octagon" }[n]!;
    const ang = 360 / n;
    if (d === 3) return { skills: ["ABSTRACT", "PATTERN"], d, ctx: `A paper cut-out of ${nm} is turned about its centre, step by step, by the smallest angle that makes it look exactly the same.`, ask: "How many times does it look exactly the same during one full turn (count the end of the turn, not the start)?", say: "It looks the same ____ times in one full turn.", answer: n, wrong: near(c.r, n, [n - 1, n + 1, 2 * n, ang]), solution: sol(`The smallest turn is 360° ÷ ${n} = ${ang}°.`, `In one full turn of 360° that happens 360° ÷ ${ang}° = ${n} times.`), visual: { kit: "rotSym", args: [n, ang, `It looks the same every **${ang}°**: ${n} times in a full turn.`] } };
    return { skills: ["ABSTRACT"], d, ctx: `A paper cut-out of ${nm} is turned about its centre.`, ask: "What is the SMALLEST angle (in degrees) it must be turned so that it looks exactly the same again?", say: "The smallest such angle is ____ degrees.", answer: ang, wrong: near(c.r, ang, [ang / 2, ang * 2, 180, 90, 360].filter((x) => Number.isInteger(x) && x !== ang)), unitNote: "in degrees", solution: sol(`${nm.replace(/^an? /, "A ")} has ${n} equal corners. Turning it so each corner moves to the NEXT corner makes it look the same.`, `That turn is 360° ÷ ${n} = ${ang}°.`), visual: { kit: "rotSym", args: [n, ang, `The smallest turn is 360° ÷ ${n} = **${ang}°**.`] } };
  },
});

// ================================================================ turning an arrow
const DIRS = ["up", "right", "down", "left"];
export const rotateArrow = kind({
  id: "k-rotate-arrow", skill: "ALGORITHMIC", pic: "always",
  at: { 5: ["CT-3"] },
  make(c, d): Problem | null {
    const start = int(c.r, 0, 3) as 0 | 1 | 2 | 3;
    const moves = range(1, d + 1).map(() => pick(c.r, [1, -1, 2, 3, -3]));
    const end = ((start + moves.reduce((a, b) => a + b, 0)) % 4 + 4) % 4 as 0 | 1 | 2 | 3;
    const say = (m: number) => `${Math.abs(m) === 1 ? "a quarter turn" : Math.abs(m) === 2 ? "a half turn" : "three quarter turns"} ${m > 0 ? "clockwise" : "anticlockwise"}`;
    const figure: Fig = { kind: "arrow", dir: start, colour: "blue", alt: `An arrow pointing ${DIRS[start]}` };
    const opts = [end, ...[0, 1, 2, 3].filter((x) => x !== end)] as (0 | 1 | 2 | 3)[];
    return { skills: d === 1 ? ["ALGORITHMIC", "ABSTRACT"] : ["ALGORITHMIC", "ABSTRACT", "DECOMPOSITION"], d, ctx: `The arrow is turned about its centre: first ${moves.map(say).join(", then ")}.`, figure, ask: "Which way does the arrow point at the end?", say: "At the end the arrow points ____.", answer: DIRS[end], wrong: opts.slice(1).map((x) => DIRS[x]), optionFigures: opts.map((x) => ({ kind: "arrow", dir: x, colour: "blue", alt: `An arrow pointing ${DIRS[x]}` }) as Fig), solution: sol(`Count in quarter turns: clockwise +1, anticlockwise −1 (a half turn is 2).`, `Total = ${moves.map((m) => (m > 0 ? `+${m}` : `${m}`)).join(" ")} = ${moves.reduce((a, b) => a + b, 0)} quarter turns${Math.abs(moves.reduce((a, b) => a + b, 0)) >= 4 ? " (4 quarter turns make a full turn, which changes nothing)" : ""}.`, `Starting ${DIRS[start]}, the arrow ends pointing ${DIRS[end]}.`), visual: { kit: "turns", args: ["The arrow", start * 90, moves, `The arrow ends pointing **${DIRS[end]}**.`] } };
  },
});

// ================================================================ parallel and meeting edges of solids
export const solidEdges = kind({
  id: "k-solid-edges", skill: "ABSTRACT", pic: "never",
  at: { 7: ["CT-5"] },
  make(c, d): Problem | null {
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx: `Think of a cuboid (a box shape). Pick any one of its edges.`, ask: "How many OTHER edges of the cuboid are parallel to it?", say: "____ other edges are parallel to it.", answer: 3, wrong: [2, 4, 1, 11], solution: sol(`A cuboid's 12 edges come in 3 groups of 4: the 4 lengths, the 4 widths and the 4 heights. Edges in the same group are parallel.`, `So each edge has 3 other edges parallel to it.`), visual: { kit: "edges", args: ["parallel"] } };
    if (d === 2) return { skills: ["ABSTRACT"], d, ctx: `Think of a cuboid (a box shape). Pick any one of its edges.`, ask: "How many edges of the cuboid MEET this edge at one of its ends?", say: "____ edges meet it at its ends.", answer: 4, wrong: [2, 3, 6, 8], solution: sol(`At each end (corner) of the edge, 2 other edges meet it.`, `The edge has 2 ends: 2 × 2 = 4 edges meet it — all at right angles.`), visual: { kit: "edges", args: ["meet"] } };
    const n = pick(c.r, [3, 4]);
    const nm = n === 4 ? "cuboid" : "triangular prism";
    const p = n === 4 ? 18 : 6;
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `Think of a ${nm}. Two edges make a "pair of parallel edges" if they are parallel to each other.`, ask: "How many different pairs of parallel edges does it have?", say: "It has ____ pairs of parallel edges.", answer: p, wrong: near(c.r, p, [n * 3, p + n, p - 3, 12]), solution: n === 4 ? sol(`The 12 edges form 3 groups of 4 parallel edges (lengths, widths, heights).`, `In a group of 4, the number of pairs is 4 × 3 ÷ 2 = 6.`, `3 groups × 6 = 18 pairs.`) : sol(`The 3 side edges are all parallel: 3 × 2 ÷ 2 = 3 pairs.`, `Each edge of the top triangle is parallel to the matching edge of the bottom triangle: 3 pairs.`, `Total = 3 + 3 = 6 pairs.`), visual: { kit: "edges", args: [n === 4 ? "pairs" : "prism"] } };
  },
});

export const SHAPE_KINDS = [solidFacts, cubeStack, cubeNet, dice, mirrorLetters, symLines, foldPunch, rotSymKind, rotateArrow, solidEdges];
