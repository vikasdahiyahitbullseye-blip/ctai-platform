// More CBSE kinds for chapters with few: corner dots on cubes, lengths on a ruler, angles of turns, tiling, sharing in
// a ratio, and the mirror image of a grid picture.
import type { Colour, Fig } from "../../../../../src/lib/figures";
import { type Problem, kind, int, pick, sample, sol, near, others, range, NAMES, gcd } from "./h";

// ================================================================ dots on the corners of joined cubes
export const cubeCorners = kind({
  id: "k-cube-corners", skill: "DECOMPOSITION", pic: "never",
  at: { 3: ["CT-2"], 4: ["CT-1"] },
  make(c, d): Problem | null {
    const k = int(c.r, 2, d === 1 ? 4 : 6);
    if (d === 1) { const n = 4 * (k + 1); return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `${k} cubes are joined face to face in a straight row. A dot is drawn on every corner point of every cube; where cubes share a corner point, it gets only ONE dot.`, ask: "How many dots are drawn?", say: "____ dots are drawn.", answer: n, wrong: near(c.r, n, [8 * k, 8 * k - 4, n + 4, 4 * k]), solution: sol(`Where two cubes meet, they share a square face — and its 4 corner points.`, `Look along the row: there are ${k + 1} squares across it (the two ends and the ${k - 1} faces where cubes meet), and each square has 4 corner points.`, `Dots = ${k + 1} × 4 = ${n}.`), visual: { kit: "rowDots", args: [1, k, "dots", n] } }; }
    if (d === 2) { const n = 6 * (k + 1); return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `${2 * k} cubes are joined to make a flat block 2 cubes wide and ${k} cubes long (1 cube high). A dot is drawn on every corner point; shared corner points get only ONE dot.`, ask: "How many dots are drawn?", say: "____ dots are drawn.", answer: n, wrong: near(c.r, n, [8 * 2 * k, 4 * (k + 1), n + 6, 4 * (2 * k + 1)]), solution: sol(`Look at the block from the top: the corner points form a grid of 3 × ${k + 1} = ${3 * (k + 1)} points.`, `The same grid of points is at the bottom: 2 layers.`, `Dots = 2 × ${3 * (k + 1)} = ${n}.`), visual: { kit: "rowDots", args: [2, k, "dots", n] } }; }
    const n = 3 * k + 2;
    return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `${k} cubes are joined face to face in a straight row and placed on a table.`, ask: "How many square faces of the small cubes can be seen from all around and from above (not from below)?", say: "____ square faces can be seen.", answer: n, wrong: near(c.r, n, [6 * k, 4 * k + 2, 5 * k, n + 1]), solution: sol(`Count by direction:`, [`Top: ${k}`, `Front: ${k}`, `Back: ${k}`, `The two ends: 2`], `The faces where cubes touch, and the bottom faces on the table, cannot be seen.`, `Total = ${k} + ${k} + ${k} + 2 = ${n}.`), visual: { kit: "rowDots", args: [1, k, "faces", n] } };
  },
});

// ================================================================ lengths on a ruler
export const rulerLength = kind({
  id: "k-ruler", skill: "ABSTRACT", pic: "always",
  at: { 3: ["CT-10"], 4: ["CT-6"] },
  make(c, d): Problem | null {
    const obj = () => { const start = int(c.r, 0, 4), length = int(c.r, 2, 9); return { start, length }; };
    const things = sample(c.r, ["pencil", "eraser", "crayon", "key", "comb", "spoon"], 2);
    const a = obj();
    const rul = (o: { start: number; length: number }, colour: Colour): Fig => ({ kind: "ruler", cm: 14, start: o.start, length: o.length, colour, alt: `An object from ${o.start} cm to ${o.start + o.length} cm on a ruler` });
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx: `A ${things[0]} is placed along a ruler, as shown. It does NOT start at 0.`, figure: rul(a, "blue"), ask: `How long is the ${things[0]}?`, say: `The ${things[0]} is ____ cm long.`, answer: a.length, wrong: near(c.r, a.length, [a.start + a.length, a.length + 1, a.start]), unitNote: "in cm", solution: sol(`The ${things[0]} starts at ${a.start} cm and ends at ${a.start + a.length} cm.`, `Length = ${a.start + a.length} − ${a.start} = ${a.length} cm (count the gaps, not the marks).`) };
    const b = obj();
    const figure: Fig = { kind: "sequence", frames: [rul(a, "blue"), rul(b, "orange")], alt: `Two objects on rulers` };
    const ans = d === 2 ? a.length + b.length : Math.abs(a.length - b.length);
    if (d === 3 && ans === 0) return null;
    return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `A ${things[0]} (first ruler) and a ${things[1]} (second ruler) are measured, as shown. Neither starts at 0.`, figure, ask: d === 2 ? `What is their combined length?` : `How much longer is the ${a.length > b.length ? things[0] : things[1]} than the ${a.length > b.length ? things[1] : things[0]}?`, say: d === 2 ? `Their combined length is ____ cm.` : `The difference in length is ____ cm.`, answer: ans, wrong: near(c.r, ans, [a.start + a.length + b.start + b.length, Math.abs(a.start + a.length - b.start - b.length), a.length + b.length, ans + 1].filter((x) => x !== ans)), unitNote: "in cm", solution: sol(`Read each length as end − start:`, [`${things[0]}: ${a.start + a.length} − ${a.start} = ${a.length} cm`, `${things[1]}: ${b.start + b.length} − ${b.start} = ${b.length} cm`], d === 2 ? `Combined: ${a.length} + ${b.length} = ${ans} cm.` : `Difference: ${Math.max(a.length, b.length)} − ${Math.min(a.length, b.length)} = ${ans} cm.`) };
  },
});

// ================================================================ angles of turns
const NAME = ["North", "East", "South", "West"];
export const turnAngle = kind({
  id: "k-turn-angle", skill: "ABSTRACT", pic: "never",
  at: { 5: ["CT-3"] },
  make(c, d): Problem | null {
    const who = pick(c.r, NAMES);
    const s = int(c.r, 0, 3), q = int(c.r, 1, 3), cw = c.r() < 0.5;
    const e = ((s + (cw ? q : -q)) % 4 + 4) % 4;
    const deg = q * 90;
    const frac = { 1: "1/4", 2: "1/2", 3: "3/4" }[q]!;
    if (d === 1) return { skills: ["ABSTRACT"], d, ctx: `${who} faces ${NAME[s]} and turns ${cw ? "clockwise" : "anticlockwise"} until ${who} faces ${NAME[e]}.`, ask: `Through how many degrees does ${who} turn?`, say: `${who} turns through ____ degrees.`, answer: deg, wrong: near(c.r, deg, [360 - deg, 90, 180, 270].filter((x) => x !== deg)), unitNote: "in degrees", solution: sol(`Each quarter turn is 90°. Going ${cw ? "clockwise" : "anticlockwise"} from ${NAME[s]}: ${range(1, q).map((i) => NAME[((s + (cw ? i : -i)) % 4 + 4) % 4]).join(" → ")}.`, `That is ${q} quarter turn${q > 1 ? "s" : ""} = ${q} × 90° = ${deg}°.`), visual: { kit: "turns", args: [who, s * 90, [cw ? q : -q], `${who} turned **${deg}°** and now faces **${NAME[e]}**.`] } };
    if (d === 2) return { skills: ["ABSTRACT"], d, ctx: `${who} faces ${NAME[s]} and turns ${cw ? "clockwise" : "anticlockwise"} until ${who} faces ${NAME[e]}.`, ask: "What fraction of a full turn is this?", say: `It is ____ of a full turn.`, answer: frac, wrong: others(frac, ["1/4", "1/2", "3/4", "1"]), solution: sol(`${NAME[s]} to ${NAME[e]} going ${cw ? "clockwise" : "anticlockwise"} is ${q} quarter turn${q > 1 ? "s" : ""} (${deg}°).`, `${deg}° out of 360° = ${frac} of a full turn.`), visual: { kit: "turns", args: [who, s * 90, [cw ? q : -q], `${who} turned **${frac}** of a full turn.`] } };
    const m1 = int(c.r, 1, 3), m2 = int(c.r, 1, 3);
    const tot = m1 - m2;
    const end = ((s + tot) % 4 + 4) % 4;
    return { skills: ["ABSTRACT", "ALGORITHMIC", "DECOMPOSITION"], d, ctx: `${who} faces ${NAME[s]}. ${who} turns ${m1 * 90}° clockwise, and then ${m2 * 90}° anticlockwise.`, ask: `In which direction does ${who} face now?`, say: `${who} now faces ____.`, answer: NAME[end], wrong: NAME.filter((x) => x !== NAME[end]), solution: sol(`Count in quarter turns (90° each): clockwise +, anticlockwise −.`, `${m1} − ${m2} = ${tot} quarter turn${Math.abs(tot) === 1 ? "" : "s"}${tot === 0 ? " — the turns cancel" : ` ${tot > 0 ? "clockwise" : "anticlockwise"}`}.`, `From ${NAME[s]} that is ${NAME[end]}.`), visual: { kit: "turns", args: [who, s * 90, [m1, -m2], `${who} now faces **${NAME[end]}**.`] } };
  },
});

// ================================================================ tiling a floor
export const tiles = kind({
  id: "k-tiles", skill: "DECOMPOSITION", pic: "never",
  at: { 5: ["CT-11"], 6: ["CT-6", "CT-8"] },
  make(c, d): Problem | null {
    const a = d === 1 ? 1 : int(c.r, 2, 4), b = d === 1 ? 1 : int(c.r, a, 5);
    const W = a * int(c.r, 2, 8), H = b * int(c.r, 2, 6);
    if (d <= 2) { const n = (W / a) * (H / b); return { skills: ["DECOMPOSITION"], d, ctx: `A floor is ${W} m long and ${H} m wide. It is covered with ${a === b ? `square tiles of side ${a} m` : `rectangular tiles ${a} m by ${b} m`}, all placed the same way, with no gaps and no cut tiles.`, ask: "How many tiles are needed?", say: "____ tiles are needed.", answer: n, wrong: near(c.r, n, [W * H, (W * H) / (a * b) + W / a, 2 * (W + H) / (a + b), n * 2].filter(Number.isInteger)), solution: sol(a === 1 && b === 1 ? `Each tile covers 1 square metre, and the floor has ${W} × ${H} = ${W * H} square metres.` : `Along the length: ${W} ÷ ${a} = ${W / a} tiles. Along the width: ${H} ÷ ${b} = ${H / b} tiles.`, `Tiles = ${a === 1 && b === 1 ? W * H : `${W / a} × ${H / b} = ${n}`}.`) }; }
    const s = int(c.r, 2, 9), k = int(c.r, 2, 4);
    const per = 2 * (k * s + s);
    return { skills: ["DECOMPOSITION", "ABSTRACT"], d, ctx: `${k} identical square paper sheets, each of side ${s} cm, are joined edge to edge in a straight row (no overlap).`, ask: "What is the perimeter of the shape they make?", say: "The perimeter is ____ cm.", answer: per, wrong: near(c.r, per, [k * 4 * s, 4 * s, per - 2 * s, per + 2 * s]), unitNote: "in cm", solution: sol(`The row is a rectangle ${k} × ${s} = ${k * s} cm long and ${s} cm wide.`, `Perimeter = 2 × (${k * s} + ${s}) = ${per} cm.`, `(The ${2 * (k - 1)} sides that are joined are inside the shape, so they are not part of the perimeter.)`) };
  },
});

// ================================================================ sharing in a ratio
export const ratioShare = kind({
  id: "k-ratio-share", skill: "ABSTRACT", pic: "maybe",
  at: { 8: ["CT-7"] },
  make(c, d, pic): Problem | null {
    const [A, B, C2] = sample(c.r, NAMES, 3);
    if (pic && d <= 2) {
      const b = int(c.r, 2, 8), r = int(c.r, 2, 10);
      if (b === r) return null;
      const g = gcd(b, r), ans = `${b / g} : ${r / g}`;
      const items = sample(c.r, [...Array(b).fill("🔵"), ...Array(r).fill("🔴")], b + r).map((icon) => ({ icon }));
      return { skills: ["ABSTRACT", "PATTERN"], d, fill: false, ctx: `The picture shows some blue and red counters.`, figure: { kind: "icons", items, cols: 6, alt: `${b} blue and ${r} red counters` }, ask: d === 1 ? "What is the ratio of blue counters to red counters, in its simplest form?" : "What is the ratio of red counters to ALL the counters, in its simplest form?", say: d === 1 ? "Blue : red = ____ in its simplest form." : "Red : all = ____ in its simplest form.", answer: d === 1 ? ans : `${r / gcd(r, b + r)} : ${(b + r) / gcd(r, b + r)}`, wrong: others(d === 1 ? ans : `${r / gcd(r, b + r)} : ${(b + r) / gcd(r, b + r)}`, [`${r / g} : ${b / g}`, `${b} : ${r}`, `${b} : ${b + r}`, `${r} : ${b + r}`, `${b / g} : ${(b + r) / g}`, `${b + 1} : ${r}`]), solution: sol(`Count the counters: ${b} blue and ${r} red (${b + r} in all).`, d === 1 ? `Blue : red = ${b} : ${r}. Divide both by ${g}: ${ans}.` : `Red : all = ${r} : ${b + r}. Divide both by ${gcd(r, b + r)}: ${r / gcd(r, b + r)} : ${(b + r) / gcd(r, b + r)}.`) };
    }
    if (d === 1) { const a = int(c.r, 1, 6), b = int(c.r, 1, 7), k = int(c.r, 5, 60) * 10; if (a === b || gcd(a, b) > 1) return null; const T = (a + b) * k; return { skills: ["ABSTRACT"], d, ctx: `${A} and ${B} share ₹${T} in the ratio ${a} : ${b}.`, ask: `How much does ${B} get?`, say: `${B} gets ₹____.`, answer: b * k, wrong: near(c.r, b * k, [a * k, T / 2, T - a, b * k + k].filter(Number.isInteger)), unitNote: "in rupees", solution: sol(`Total parts = ${a} + ${b} = ${a + b}. One part = ₹${T} ÷ ${a + b} = ₹${k}.`, `${B} gets ${b} parts = ${b} × ₹${k} = ₹${b * k}.`) }; }
    if (d === 2) { const r = [int(c.r, 1, 5), int(c.r, 1, 5), int(c.r, 1, 5)], k = int(c.r, 2, 12); if (new Set(r).size < 3) return null; const T = r.reduce((s, x) => s + x, 0) * k; const i = int(c.r, 0, 2); const nm = [A, B, C2][i]; return { skills: ["ABSTRACT", "DECOMPOSITION"], d, ctx: `The ages of ${A}, ${B} and ${C2} are in the ratio ${r.join(" : ")}. The sum of their ages is ${T} years.`, ask: `How old is ${nm}?`, say: `${nm} is ____ years old.`, answer: r[i] * k, wrong: near(c.r, r[i] * k, [T / 3, r[i] * (k + 1), r[(i + 1) % 3] * k].filter(Number.isInteger)), unitNote: "in years", solution: sol(`Total parts = ${r.join(" + ")} = ${r.reduce((s, x) => s + x, 0)}. One part = ${T} ÷ ${r.reduce((s, x) => s + x, 0)} = ${k} years.`, `${nm}: ${r[i]} × ${k} = ${r[i] * k} years.`) }; }
    const a = int(c.r, 2, 5), b = int(c.r, a + 1, 8), k = int(c.r, 2, 6), y = int(c.r, 2, 10);
    if (gcd(a, b) > 1) return null;
    const A0 = a * k, B0 = b * k, g = gcd(A0 + y, B0 + y);
    return { skills: ["ABSTRACT", "ALGORITHMIC"], d, ctx: `The ages of ${A} and ${B} are in the ratio ${a} : ${b}. ${B} is ${B0 - A0} years older than ${A}.`, ask: `What will be the ratio of their ages after ${y} years?`, say: `After ${y} years the ratio will be ____.`, fill: false, answer: `${(A0 + y) / g} : ${(B0 + y) / g}`, wrong: others(`${(A0 + y) / g} : ${(B0 + y) / g}`, [`${a} : ${b}`, `${a + y} : ${b + y}`, `${b} : ${a}`, `${(A0 + y) / g + 1} : ${(B0 + y) / g + 1}`]), solution: sol(`The difference of ${b} − ${a} = ${b - a} parts is ${B0 - A0} years, so one part = ${k} years.`, `Now: ${A} is ${a} × ${k} = ${A0}, ${B} is ${b} × ${k} = ${B0}.`, `After ${y} years: ${A0 + y} and ${B0 + y}. Ratio ${A0 + y} : ${B0 + y} = ${(A0 + y) / g} : ${(B0 + y) / g}.`) };
  },
});

// ================================================================ mirror image of a grid picture
type Grid = string[];
const flipH = (g: Grid): Grid => g.map((r) => r.split("").reverse().join(""));
const flipV = (g: Grid): Grid => [...g].reverse();
const rot180 = (g: Grid): Grid => flipV(flipH(g));
const transpose = (g: Grid): Grid => g[0].split("").map((_, c) => g.map((r) => r[c]).join(""));
const toFig = (g: Grid, mirror?: "right" | "bottom"): Fig => ({ kind: "pixels", n: g.length, cells: g.flatMap((row, r) => row.split("").map((ch, c) => (ch === "#" ? [r, c, "blue"] : ch === "o" ? [r, c, "orange"] : null)).filter((x): x is [number, number, Colour] => !!x)), ...(mirror ? { mirror } : {}), alt: "A picture on a grid" });
export const mirrorGrid = kind({
  id: "k-mirror-grid", skill: "ABSTRACT", pic: "always",
  at: { 3: ["CT-14"], 4: ["CT-11"], 5: ["CT-10"], 6: ["CT-9"] },
  make(c, d): Problem | null {
    const n = d === 1 ? 3 : 4;
    const fill = d === 3 ? "#o" : "#";
    const g: Grid = range(1, n).map(() => range(1, n).map(() => (c.r() < 0.4 ? pick(c.r, fill.split("")) : ".")).join(""));
    const lit = g.join("").replace(/\./g, "").length;
    if (lit < 3 || lit > n * n - 2) return null;
    const dir = c.r() < 0.5 ? "v" : "h";
    const ans = dir === "v" ? flipH(g) : flipV(g);
    const cands = [g, rot180(g), dir === "v" ? flipV(g) : flipH(g), transpose(g), transpose(ans)];
    const wrong: Grid[] = [];
    for (const w of cands) if (w.join() !== ans.join() && !wrong.some((x) => x.join() === w.join())) wrong.push(w);
    if (wrong.length < 3) return null;
    const labels = sample(c.r, ["P", "Q", "R", "S"], 4).map((x) => `Picture ${x}`);
    return {
      skills: ["ABSTRACT"], d,
      ctx: `A mirror is placed along the line ${dir === "v" ? "on the RIGHT of" : "BELOW"} the picture, as shown.`,
      figure: toFig(g, dir === "v" ? "right" : "bottom"),
      ask: "Which picture shows its mirror image?", say: "", fill: false,
      answer: labels[0], wrong: labels.slice(1),
      optionFigures: [ans, ...wrong.slice(0, 3)].map((x) => toFig(x)),
      solutionFigures: [toFig(ans)],
      solution: sol(`In a mirror ${dir === "v" ? "on the right, left and right swap, while top and bottom stay the same" : "below, top and bottom swap, while left and right stay the same"}.`, `So each ${dir === "v" ? "row is read backwards" : "column is turned upside down: the top row becomes the bottom row"}:`, `[fig:1]`, `Only the picture that matches this exactly is the mirror image. A picture turned upside down or flipped the other way is not.`),
      visual: { kit: "mirrorGrid", args: [g, dir] },
    };
  },
});

export const EXTRA_KINDS = [cubeCorners, rulerLength, turnAngle, tiles, ratioShare, mirrorGrid];
