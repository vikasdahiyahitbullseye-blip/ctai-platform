/* eslint-disable @typescript-eslint/no-explicit-any */
// Step-by-step 3-D explanations for GENERATED spatial questions. A generated question stores a small recipe
// ({ kit, args }) instead of the whole scene; the kit builds the Visual when the solution is shown. Kits reuse the
// helpers that draw the hand-made explanations (folding, symmetry, turning, solids, nets).
import type { CubeObj, FaceName, Obj, Vec3, Visual } from "../../../src/lib/visual3d";
import { checkVisual } from "../../../src/lib/visual3d";
import { cubes, cubeNet, label, step } from "./build";
import { netVisual } from "./pilot";
import { letterTest } from "./symmetry";
import { layerVisual, symCount } from "./folding";
import { turns, rotSym } from "./turning";
import { SHAPES, cardFoldAt, regular, INKC } from "./kits";

const HL = "#fde047";
const BOOK = { view: "book" as const };
type Kit = (...args: any[]) => Visual;

// ----- solids: count faces, edges or corners while the solid turns round -----
const SOLID_OBJ = (name: string, x = 0): Obj => {
  if (name === "cube") return { id: `s-${name}`, kind: "cube", pos: [x - 1, 0, -1], size: [2, 2, 2], color: "#93c5fd" };
  if (name === "cuboid") return { id: `s-${name}`, kind: "cube", pos: [x - 1.5, 0, -0.8], size: [3, 1.6, 1.6], color: "#93c5fd" };
  const shape = name === "triangular prism" ? "prism" : name === "square pyramid" ? "pyramid" : name as "cone" | "cylinder" | "sphere";
  return { id: `s-${name}`, kind: "solid", shape, pos: [x, 0, 0], size: [2, 2, 2.4], color: "#93c5fd" };
};
const WORD: Record<string, string> = { F: "faces", E: "edges", V: "corners" };
const HOW: Record<string, string> = {
  F: "Count the flat faces and any curved surface. Faces at the back are hidden, so turn the solid round.",
  E: "An edge is a line where two faces meet. Count the edges at the front, then turn the solid to count the ones at the back.",
  V: "A corner is a point where edges meet. Count the top corners, then the bottom ones.",
};
const solid: Kit = (name: string, w: string, n: number, name2?: string, n2?: number) => {
  const objs = name2 ? [SOLID_OBJ(name, -1.8), SOLID_OBJ(name2, 1.8)] : [SOLID_OBJ(name)];
  const tot = name2 ? `${n} + ${n2} = **${n + (n2 ?? 0)}**` : `**${n}**`;
  return {
    title: `Counting ${WORD[w]}`, steps: [
      step(`${name2 ? `The ${name} and the ${name2}.` : `A ${name}.`} ${HOW[w]}`, objs, BOOK),
      step("Turn it round to see the back.", objs, { yaw: 150, pitch: 25 }),
      step("Look from above, then from below, so no " + WORD[w].slice(0, -1) + " is missed.", objs, { yaw: 40, pitch: 70 }),
      step(`${name2 ? `${name}: ${n}; ${name2}: ${n2}. Total ${tot}.` : `The ${name} has ${tot} ${WORD[w]}.`}`, objs, BOOK),
    ],
  };
};

// ----- stacks of cubes from a plan of heights -----
const stack: Kit = (H: number[][], mode: "count" | "fill" | "hidden", answer: number) => {
  const R = H.length, C = H[0].length, top = Math.max(...H.flat());
  const cells: Vec3[] = [];
  H.forEach((row, r) => row.forEach((h, c) => { for (let y = 0; y < h; y++) cells.push([c, y, r]); }));
  const base = (opts: Partial<CubeObj> = {}) => cubes(cells, { color: "#c7d2fe", ...opts });
  if (mode === "count") {
    const steps = [step(`The cubes built from the plan (the front row is nearest to us). There are ${R * C} stacks.`, base(), BOOK)];
    for (let y = 0; y < top; y++) {
      const lit = base().map((o) => (o.pos[1] === y ? { ...o, color: HL, glow: true } : o.pos[1] > y ? { ...o, opacity: 0.15 } : o));
      steps.push(step(`Level ${y + 1}: ${cells.filter((p) => p[1] === y).length} cubes.`, lit, { yaw: 30, pitch: 45 }));
    }
    steps.push(step(`Total = ${range(top).map((y) => cells.filter((p) => p[1] === y).length).join(" + ")} = **${answer}** cubes.`, base(), BOOK));
    return { title: "Counting the cubes", steps: steps.slice(0, 8) };
  }
  if (mode === "fill") {
    const missing: Vec3[] = [];
    H.forEach((row, r) => row.forEach((h, c) => { for (let y = h; y < top; y++) missing.push([c, y, r]); }));
    const ghost = cubes(missing, { color: HL, opacity: 0.55 }, "m");
    return { title: "Filling up the block", steps: [
      step(`The cubes built from the plan. The tallest stack has ${top} cubes.`, base(), BOOK),
      step(`A full block ${R} deep, ${C} wide and ${top} high needs ${R} × ${C} × ${top} = ${R * C * top} cubes. The yellow cubes are the ones missing.`, [...base(), ...ghost], BOOK),
      step(`Count the yellow cubes: **${answer}** more are needed.`, [...base(), ...ghost], { yaw: 200, pitch: 40 }),
    ] };
  }
  const hid = (p: Vec3) => { const [c, y, r] = p; const tp = y === H[r][c] - 1; const fr = range(R - r - 1).every((k) => H[r + 1 + k][c] <= y); const rt = range(C - c - 1).every((k) => H[r][c + 1 + k] <= y); return !tp && !fr && !rt; };
  const lit = base().map((o) => (hid(o.pos) ? { ...o, color: "#ef4444", glow: true } : { ...o, opacity: 0.18 }));
  return { title: "Cubes that cannot be seen", steps: [
    step("The cubes built from the plan. We look from the **top**, the **front** and the **right**.", base(), BOOK),
    step("From the top we see the top cube of every stack.", base(), { yaw: 0, pitch: 85 }),
    step("From the front and from the right, taller stacks in front hide the cubes behind them.", base(), { yaw: 45, pitch: 10 }),
    step(`Make the cubes we can see see-through: the red cubes are covered on top, at the front and on the right. **${answer}** cube${answer === 1 ? "" : "s"} cannot be seen.`, lit, BOOK),
  ] };
};
const range = (n: number) => Array.from({ length: Math.max(0, n) }, (_, i) => i);

// ----- a die: hidden faces -----
const OPP: Record<FaceName, FaceName> = { top: "bottom", bottom: "top", front: "back", back: "front", left: "right", right: "left" };
const die: Kit = (faces: Partial<Record<FaceName, number>>, asked: FaceName[], end: string) => {
  const all = { ...faces } as Record<FaceName, number>;
  for (const f of Object.keys(faces) as FaceName[]) if (all[OPP[f]] === undefined && faces[f]! <= 6) all[OPP[f]] = 7 - faces[f]!;
  const txt = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, String(v)])) as Record<FaceName, string>;
  const shown = Object.fromEntries((["top", "front", "right"] as FaceName[]).map((f) => [f, txt[f]]));
  const dieObj = (t: Partial<Record<FaceName, string>>, glow: FaceName[] = []): Obj => ({ id: "d", kind: "cube", pos: [-0.9, 0, -0.9], size: [1.8, 1.8, 1.8], color: "#f8fafc", faceText: t, faces: Object.fromEntries(glow.map((f) => [f, HL])) });
  const net = (fold: number) => cubeNet({ "1,0": txt.top, "0,1": txt.left, "1,1": txt.front, "2,1": txt.right, "3,1": txt.back, "1,2": txt.bottom }, txt.front, () => fold, { highlight: asked.map((f) => txt[f]) });
  return { title: "The faces we cannot see", steps: [
    step("The die as we see it: the **top**, **front** and **right** faces.", [dieObj(shown)], BOOK),
    step("Turn it round: the hidden faces are each **opposite** a face we could see.", [dieObj(txt, asked)], { yaw: 210, pitch: -25 }),
    step("Open the die out flat. In this net, faces in the same line with one face between them are opposite.", net(0), { yaw: 0, pitch: 72 }),
    step(end, [dieObj(txt, asked)], { yaw: 210, pitch: -25 }),
  ] };
};

// ----- letters in a mirror -----
const letters: Kit = (ls: string[], mode: "v" | "vh", ans: number[], end: string) => {
  const okV = ls.filter((l) => "AHIMOTUVWXY".includes(l)), okH = ls.filter((l) => "CDEHIOX".includes(l));
  const tests: { dir: "v" | "h"; text: string }[] = [{ dir: "v", text: `**Vertical test:** flip a see-through red copy of each letter left–right. ${okV.length ? `${okV.join(", ")} match ✓` : "None match"}; the others face the wrong way ✗.` }];
  if (mode === "vh") tests.push({ dir: "h", text: `**Horizontal test:** put the copies back…|…and flip them top–bottom. ${okH.length ? `${okH.join(", ")} match ✓` : "None match"}; the others are upside down ✗.` });
  return letterTest("Testing the letters", ls, "Lay a see-through red copy on each letter and flip it over the line of symmetry we are testing.", tests, ans.length ? ans : -1, end);
};

// ----- folding shapes into matching halves -----
const symCountKit: Kit = (shape: string, lines: number[], groups: string, ans: string) => symCount("g", `Folding the ${shape}`, shape, lines.slice(0, 6), groups, ans);
const noSym: Kit = (shape: string) => {
  const pts = SHAPES[shape] ?? SHAPES.scalene;
  const sh = [{ pts, color: "#bfdbfe" }];
  return { title: "No matching fold", steps: [
    step("Try to fold the shape so that one half lies exactly on the other.", cardFoldAt("n", sh, 0, 0), { view: "front" }),
    step("Fold down the middle: the halves do not match ✗.", cardFoldAt("n", sh, 0, 1), { view: "front" }),
    step("Fold across another line: they still do not match ✗.", cardFoldAt("n2", sh, 60, 1), { view: "front" }),
    step("Every side is a different length, so no fold works: **0** lines of symmetry.", cardFoldAt("n", sh, 0, 0), { view: "front" }),
  ] };
};

// ----- fold and punch -----
const layers: Kit = (folds: number, punches: number, holes: number) => {
  const cols = 2 ** Math.min(folds, 3);
  const pos: [number, number][] = [];
  for (let p = 0; p < Math.min(punches, 2); p++) for (let k = 0; k < cols; k++) pos.push([k + 0.5, 0.4 + 0.8 * p]);
  return layerVisual("Holes after folding", folds, "One sheet of paper: **1 layer**. Each fold puts one half on top of the other, so it **doubles** the layers.", `Each punch goes through all **${2 ** folds} layers**. ${punches} punch${punches > 1 ? "es" : ""} × ${2 ** folds} = **${holes} holes** when the paper is opened.`, folds <= 3 ? { cols, holes: pos } : undefined);
};

// ----- turning: rotational symmetry and arrows -----
const rotSymKit: Kit = (n: number, ang: number, end: string) => rotSym(`Turning a shape with ${n} equal corners`, regular(n, 0.44, -90), "#bbf7d0", [
  { deg: ang / 2, ok: false, text: `Turn **${ang / 2}°**: the shape no longer fits its outline ✗.` },
  { deg: ang, ok: true, text: `Turn **${ang}°**: each corner moves to the next corner and the shape fits exactly ✓.` },
], end, "The shape with its outline drawn behind it. The red dot marks one corner so we can see the turn.");
const ARROW: [number, number][] = [[0.5, 0.08], [0.82, 0.45], [0.6, 0.45], [0.6, 0.92], [0.4, 0.92], [0.4, 0.45], [0.18, 0.45]];
const turnsKit: Kit = (who: string, start: number, moves: number[], end: string) => {
  if (who !== "The arrow") return turns("Turning", who, start, moves, end);
  const card = (spin: number, glow = false): Obj => ({ id: "a", kind: "card", pos: [0, 1.3, 0], w: 2.4, h: 2.4, shapes: [{ pts: ARROW, color: "#60a5fa", stroke: INKC, width: 6 }], spin, glow });
  let deg = start;
  const steps = [step(`The arrow at the start. Clockwise turns are +, anticlockwise turns are −; a quarter turn is 90°.`, [card(deg)], { view: "front" })];
  moves.forEach((m, i) => { deg += m * 90; steps.push(step(`Turn ${i + 1}: ${Math.abs(m) === 2 ? "a half turn" : Math.abs(m) === 3 ? "three quarter turns" : "a quarter turn"} ${m > 0 ? "clockwise" : "anticlockwise"}.`, [card(deg)], { view: "front" })); });
  steps.push(step(end, [card(deg, true)], { view: "front" }));
  return { title: "Turning the arrow", steps: steps.slice(0, 8) };
};

// ----- edges of a cuboid or prism -----
const edgesKit: Kit = (mode: "parallel" | "meet" | "pairs" | "prism") => {
  const L = 3, Hh = 1.8, D = 1.8;
  const P = (x: number, y: number, z: number): Vec3 => [x * L - L / 2, y * Hh, z * D - D / 2];
  const E: [Vec3, Vec3, number][] = [];
  if (mode !== "prism") {
    for (const y of [0, 1]) for (const z of [0, 1]) E.push([P(0, y, z), P(1, y, z), 0]);
    for (const x of [0, 1]) for (const z of [0, 1]) E.push([P(x, 0, z), P(x, 1, z), 1]);
    for (const x of [0, 1]) for (const y of [0, 1]) E.push([P(x, y, 0), P(x, y, 1), 2]);
  } else {
    const tri = (z: number): Vec3[] => [[-1.4, 0, z], [1.4, 0, z], [0, 2, z]];
    const a = tri(-1), b = tri(1);
    for (let i = 0; i < 3; i++) { E.push([a[i], a[(i + 1) % 3], 10 + i]); E.push([b[i], b[(i + 1) % 3], 10 + i]); E.push([a[i], b[i], 3]); }
  }
  const COL = ["#ef4444", "#2563eb", "#16a34a", "#9333ea", "#ea580c", "#0891b2", "#be185d"];
  const lines = (col: (e: [Vec3, Vec3, number], i: number) => string | null): Obj[] => E.map((e, i) => ({ id: `e${i}`, kind: "line", points: [e[0], e[1]], color: col(e, i) ?? "#94a3b8", width: col(e, i) ? 0.07 : 0.03 }));
  const box: Obj[] = mode === "prism" ? [] : [{ id: "box", kind: "cube", pos: [-L / 2, 0, -D / 2], size: [L, Hh, D], color: "#dbeafe", opacity: 0.35 }];
  if (mode === "parallel") return { title: "Parallel edges", steps: [
    step("A cuboid has 12 edges. Take the red edge.", [...box, ...lines((_, i) => (i === 0 ? COL[0] : null))], BOOK),
    step("The edges that point the SAME way as it (all the lengths) are parallel to it: 3 more, in blue.", [...box, ...lines((e, i) => (i === 0 ? COL[0] : e[2] === 0 ? COL[1] : null))], BOOK),
    step("Turn the box round: the 3 blue edges stay the same distance from the red one all along. **3** edges are parallel to it.", [...box, ...lines((e, i) => (i === 0 ? COL[0] : e[2] === 0 ? COL[1] : null))], { yaw: 160, pitch: 30 }),
  ] };
  if (mode === "meet") return { title: "Edges that meet an edge", steps: [
    step("Take the red edge of the cuboid.", [...box, ...lines((_, i) => (i === 0 ? COL[0] : null))], BOOK),
    step("At its left corner, 2 edges meet it (green).", [...box, ...lines((e, i) => (i === 0 ? COL[0] : e[2] !== 0 && (e[0][0] === -L / 2 && e[0][1] === 0 && e[0][2] === -D / 2) ? COL[2] : null))], BOOK),
    step("At its right corner, 2 more meet it. **4** edges meet it, all at right angles.", [...box, ...lines((e, i) => (i === 0 ? COL[0] : e[2] !== 0 && e[0][1] === 0 && e[0][2] === -D / 2 ? COL[2] : null))], BOOK),
  ] };
  if (mode === "pairs") return { title: "Pairs of parallel edges", steps: [
    step("The 12 edges of a cuboid point three ways: 4 lengths (red), 4 heights (blue) and 4 widths (green).", [...box, ...lines((e) => COL[e[2]])], BOOK),
    step("In one group of 4 parallel edges, each edge pairs with 3 others: 4 × 3 ÷ 2 = 6 pairs.", [...box, ...lines((e) => (e[2] === 0 ? COL[0] : null))], BOOK),
    step("3 groups × 6 = **18** pairs of parallel edges.", [...box, ...lines((e) => COL[e[2]])], { yaw: 150, pitch: 30 }),
  ] };
  return { title: "Parallel edges of a prism", steps: [
    step("A triangular prism has 9 edges: 3 side edges (blue) and two triangles.", lines((e) => (e[2] === 3 ? COL[1] : "#475569")), BOOK),
    step("The 3 side edges are all parallel: 3 pairs.", lines((e) => (e[2] === 3 ? COL[1] : null)), BOOK),
    step("Each edge of the front triangle is parallel to the matching edge of the back triangle (same colour): 3 pairs.", lines((e) => (e[2] >= 10 ? COL[e[2] - 6] : null)), { yaw: 60, pitch: 25 }),
    step("Total: 3 + 3 = **6** pairs.", lines((e) => (e[2] === 3 ? COL[1] : COL[e[2] - 6])), BOOK),
  ] };
};

// ----- walking on a grid -----
const walk: Kit = (legs: [number, number][], end: string) => {
  const V: Vec3[] = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]];
  const pts: Vec3[] = [[0, 0.05, 0]];
  for (const [k, m] of legs) { const p = pts[pts.length - 1]; pts.push([p[0] + V[k][0] * m, 0.05, p[2] + V[k][2] * m]); }
  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[2]);
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cz = (Math.max(...zs) + Math.min(...zs)) / 2, r = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)) / 2 + 1.6;
  const ground: Obj = { id: "g", kind: "plane", pos: [cx, -0.02, cz], rot: [90, 0, 0], w: 2 * r, h: 2 * r, color: "#e2e8f0" };
  const comp: Obj[] = [label("N", "N", [cx, 0.3, cz - r + 0.3], "#e11d48", 0.5), label("E", "E", [cx + r - 0.3, 0.3, cz], INKC, 0.5), label("S", "S", [cx, 0.3, cz + r - 0.3], INKC, 0.5), label("W", "W", [cx - r + 0.3, 0.3, cz], INKC, 0.5)];
  const home = label("home", "🏠", [0, 0.6, 0], undefined, 0.6);
  const NAME = ["North", "East", "South", "West"];
  const steps = [step("Home is at the house. Each square is 1 km; North is away from us.", [ground, ...comp, home], { yaw: 0, pitch: 60 })];
  legs.forEach(([k, m], i) => steps.push(step(`Walk ${m} km ${NAME[k]}.`, [ground, ...comp, home, { id: "path", kind: "line", points: pts.slice(0, i + 2), color: "#f97316", width: 0.09 }, { id: "me", kind: "solid", shape: "pointer", pos: pts[i + 1], size: [0.7, 0.12, 1], rot: [0, -k * 90, 0], color: "#f97316" }], { yaw: 0, pitch: 60 })));
  steps.push(step(end, [ground, ...comp, home, { id: "path", kind: "line", points: pts, color: "#f97316", width: 0.09 }, { id: "back", kind: "line", points: [pts[pts.length - 1], pts[0]], color: "#16a34a", dashed: true, width: 0.06 }], { yaw: 0, pitch: 75 }));
  return { title: "The walk", steps: steps.slice(0, 8) };
};

// ----- painted cube cut into small cubes -----
const painted: Kit = (n: number, faces: number, answer: number) => {
  const cells: Vec3[] = []; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) cells.push([x, y, z]);
  const count = (p: Vec3) => p.filter((v) => v === 0 || v === n - 1).length;
  const RED = "#ef4444";
  const cube = (p: Vec3, sep: number, glow: boolean, dim: boolean): Obj => {
    const f: Partial<Record<FaceName, string>> = {};
    if (p[1] === n - 1) f.top = RED; if (p[1] === 0) f.bottom = RED; if (p[2] === n - 1) f.front = RED; if (p[2] === 0) f.back = RED; if (p[0] === 0) f.left = RED; if (p[0] === n - 1) f.right = RED;
    return { id: `k${p.join("_")}`, kind: "cube", pos: [p[0] * (1 + sep), p[1] * (1 + sep), p[2] * (1 + sep)], color: "#e5e7eb", faces: f, glow, opacity: dim ? 0.12 : 1 };
  };
  const where = { 3: "the 8 corners", 2: "the edges, between the corners", 1: "the middle of each face", 0: "the hidden middle" }[faces as 0 | 1 | 2 | 3];
  const cam = { yaw: 30, pitch: 30 };
  return { title: "Painted cube", steps: [
    step(`A ${n} × ${n} × ${n} cube made of ${n ** 3} small cubes, painted red on the outside.`, cells.map((p) => cube(p, 0, false, false)), cam),
    step("Pull the small cubes apart a little so each one can be seen.", cells.map((p) => cube(p, 0.3, false, false)), cam),
    step(`Small cubes with ${faces === 0 ? "no" : faces} painted face${faces === 1 ? "" : "s"} are at ${where}.`, cells.map((p) => cube(p, 0.3, count(p) === faces, count(p) !== faces)), cam),
    step(`Count them: **${answer}** small cubes.`, cells.map((p) => cube(p, 0.3, count(p) === faces, count(p) !== faces)), { yaw: 210, pitch: 35 }),
  ] };
};

// ----- folding a sheet in half again and again (perimeter) -----
const foldPaper: Kit = (L0: number, W0: number, k: number, target: number) => {
  let a = L0, b = W0;
  const sc = 5 / Math.max(L0, W0);
  const sheet = (w: number, h: number, glow = false): Obj => ({ id: "p", kind: "panel", w: w * sc, h: h * sc, x0: -(w * sc) / 2, z0: -(h * sc) / 2, color: "#fef3c7", back: "#fde68a", glow });
  // a faint outline of the unfolded sheet stays in view, so each fold visibly halves the sheet
  const ghost: Obj = { id: "g", kind: "panel", w: L0 * sc, h: W0 * sc, x0: -(L0 * sc) / 2, z0: -(W0 * sc) / 2, lift: -0.05, color: "#f1f5f9", back: "#f1f5f9", opacity: 0.35 };
  const at = (w: number, h: number, glow = false): Obj => ({ ...sheet(w, h, glow), x0: -(L0 * sc) / 2, z0: -(W0 * sc) / 2 } as Obj);
  const steps = [step(`The sheet is ${L0} cm × ${W0} cm: perimeter 2 × (${L0} + ${W0}) = ${2 * (L0 + W0)} cm.`, [ghost, at(a, b)], { yaw: 0, pitch: 70 })];
  for (let i = 1; i <= k; i++) { if (a >= b) a /= 2; else b /= 2; steps.push(step(`Fold ${i}: the longer side is halved → ${a} cm × ${b} cm, perimeter ${2 * (a + b)} cm. (The faint outline is the unfolded sheet.)`, [ghost, at(a, b, i === k)], { yaw: 0, pitch: 70 })); }
  steps.push(step(`After **${k}** fold${k === 1 ? "" : "s"} the perimeter is ${target} cm.`, [ghost, at(a, b, true)], { yaw: 20, pitch: 55 }));
  return { title: "Folding the sheet", steps: steps.slice(0, 8) };
};

// ----- joined cubes: corner dots and faces that show -----
const rowDots: Kit = (rows: number, k: number, mode: "dots" | "faces", answer: number) => {
  const cells: Vec3[] = []; for (let z = 0; z < rows; z++) for (let x = 0; x < k; x++) cells.push([x, 0, z]);
  const cs = cubes(cells, { color: "#c7d2fe" });
  if (mode === "faces") {
    const lit = cs.map((o) => ({ ...o, faces: { top: HL, front: HL, back: HL, ...(o.pos[0] === 0 ? { left: HL } : {}), ...(o.pos[0] === k - 1 ? { right: HL } : {}) } }));
    return { title: "Faces that can be seen", steps: [
      step(`${k} cubes in a row on the table.`, cs, BOOK),
      step(`Light up the faces we can see: ${k} on top, ${k} at the front, ${k} at the back and 1 at each end.`, lit, BOOK),
      step("Turn it round: the back faces show too. The faces where cubes touch, and those on the table, stay hidden.", lit, { yaw: 200, pitch: 30 }),
      step(`Total = **${answer}** faces.`, lit, BOOK),
    ] };
  }
  const pts: Vec3[] = [];
  for (let x = 0; x <= k; x++) for (let y = 0; y <= 1; y++) for (let z = 0; z <= rows; z++) pts.push([x, y, z]);
  const dots = (upTo: number): Obj[] => pts.map((p, i) => ({ id: `p${i}`, kind: "solid", shape: "sphere", pos: [p[0], p[1] - 0.09, p[2]] as Vec3, size: [0.18, 0.18, 0.18] as Vec3, color: "#e11d48", opacity: p[0] <= upTo ? 1 : 0 }));
  return { title: "Dots on the corners", steps: [
    step(`The joined cubes. Every corner point gets one dot, even where cubes share it.`, cs, BOOK),
    step("Start at the left end: its corner points get dots.", [...cs, ...dots(0)], BOOK),
    step("Each step along the row adds one more layer of corner points.", [...cs, ...dots(Math.min(2, k))], BOOK),
    step(`All the corner points: **${answer}** dots.`, [...cs, ...dots(k)], { yaw: 35, pitch: 45 }),
  ] };
};

// ----- the mirror image of a grid picture -----
const mirrorGrid: Kit = (g: string[], dir: "v" | "h") => {
  const n = g.length, size = 1.6;
  const card = (id: string, px: string[], pos: Vec3, extra: Record<string, unknown> = {}): Obj => ({ id, kind: "card", pos, w: size, h: size, pixels: px, ink: "#2563eb", ...extra } as Obj);
  const A: Vec3 = dir === "v" ? [-1.1, 1.6, 0] : [0, 2.7, 0], M: Vec3 = dir === "v" ? [1.1, 1.6, 0] : [0, 0.8, 0];
  const mir: Obj = dir === "v" ? { id: "m", kind: "plane", pos: [0, 1.6, 0], rot: [0, 90, 0], w: 0.6, h: 2, color: "#e11d48" } : { id: "m", kind: "plane", pos: [0, 1.75, 0], rot: [90, 0, 0], w: 2, h: 0.6, color: "#e11d48" };
  const flipKey = dir === "v" ? "flipX" : "flipY";
  const FR = { view: "front" as const };
  void n;
  return { title: "Mirror image", steps: [
    step(`The picture with the mirror ${dir === "v" ? "on its right" : "below it"} (red).`, [card("A", g, A), mir, card("I", g, A, { opacity: 0 })], FR),
    step(dir === "v" ? "In a mirror on the right, **left and right swap**; top and bottom stay. Flip the picture across the mirror…" : "In a mirror below, **top and bottom swap**; left and right stay. Flip the picture down across the mirror…", [card("A", g, A), mir, card("I", g, M, { [flipKey]: -1 })], FR),
    step("…this is the mirror image. Look for the option that matches it square by square.", [card("A", g, A), mir, card("I", g, M, { [flipKey]: -1, glow: true })], FR),
  ] };
};

const KITS: Record<string, Kit> = {
  solid, stack, die, letters, symCount: symCountKit, noSym, layers, rotSym: rotSymKit, turns: turnsKit, edges: edgesKit, walk, painted, foldPaper, rowDots, mirrorGrid,
  net: (title: string, cells: Record<string, string>, root: string, intro: string, order: [string[], string][], answer: [string, string], final: string, ans: string) => netVisual(title, cells, root, intro, order, answer, final, ans),
};

/** Builds a Visual from a stored recipe (JSON string or object). Returns null for a missing or broken recipe. */
export function fromRecipe(recipe: string | { kit: string; args: unknown[] } | null | undefined): Visual | null {
  if (!recipe) return null;
  try {
    const r = typeof recipe === "string" ? JSON.parse(recipe) : recipe;
    const kit = KITS[r.kit];
    if (!kit) return null;
    const v = kit(...r.args);
    return checkVisual(v).length ? null : v;
  } catch {
    return null;
  }
}
export const RECIPE_KITS = Object.keys(KITS);
