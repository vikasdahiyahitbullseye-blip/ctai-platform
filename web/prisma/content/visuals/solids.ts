// Cube structures, views, solids, nets and dice (help books and CBSE).
import type { CubeObj, FaceName, Obj, Vec3, Visual } from "../../../src/lib/visual3d";
import { cubes, edge, label, step } from "./build";
import { netVisual } from "./pilot";
import { INKC, circlePts } from "./kits";

const V: Record<string, Visual> = {};
const HL = "#fde047";
const FR = { view: "front" as const };

/** Colours chosen faces of chosen cubes (by "x,y,z") with the highlight colour. */
function lightFaces(cs: CubeObj[], which: Record<string, FaceName[]>, color = HL): CubeObj[] {
  return cs.map((c) => { const f = which[c.pos.join(",")]; return f ? { ...c, faces: { ...(c.faces ?? {}), ...Object.fromEntries(f.map((n) => [n, color])) } } : c; });
}
const all = (cells: Vec3[], f: FaceName[]) => Object.fromEntries(cells.map((c) => [c.join(","), f]));

// ----- Class 3 -----
V["HB-3-CT-02-6"] = {
  title: "Four cubes seen from the top",
  steps: (() => {
    const O = "#f97316";
    const cells: Vec3[] = [[0, 0, 0], [1, 0, 0], [0, 0, 1], [0, 1, 0]];
    const cs = cubes(cells, { color: O });
    const tops = lightFaces(cs, all([[1, 0, 0], [0, 0, 1], [0, 1, 0]], ["top"]), "#38bdf8");
    return [
      step("Four cubes: three stand on the floor in an **L shape**, and the fourth sits **on top** of the corner cube.", cs, { view: "corner" }),
      step("Climb up and look down. From the top we see **one square for each stack** of cubes, whatever its height.", cs, { yaw: 45, pitch: 65 }),
      step("The cube on top **covers** the corner cube, so it adds no new square. We see **3 squares in an L shape** (blue).", tops, { yaw: 0, pitch: 88 }),
      step("The top view is 3 squares in an L shape.\n\n**Answer: option c.**", tops, { yaw: 0, pitch: 88 }),
    ];
  })(),
};
V["HB-3-CT-02-7"] = {
  title: "Looking from the arrow",
  steps: (() => {
    const P = "#ec4899";
    const cells: Vec3[] = [[0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 0, 1], [1, 0, 0]];
    const cs = cubes(cells, { color: P });
    const arrow: Obj = { id: "ar", kind: "arrow", from: [3.4, 0.5, 3.4], to: [2.2, 0.5, 2.2], color: "#ef4444" };
    const lab = label("fr", "Front", [3.6, 0.2, 3.9], "#ef4444", 0.4);
    return [
      step("A column of **3 cubes**, with one cube on the floor on each side of it. The red arrow shows where we look **from**: the corner between the two single cubes.", [...cs, arrow, lab], { view: "corner" }),
      step("Walk round to the arrow and bend down to its height…", [...cs, arrow], { yaw: 45, pitch: 15 }),
      step("…from there we see **three columns** side by side: **1** cube on the left, **3** in the middle and **1** on the right.", [...cs, label("c1", "1", [0.5, -0.4, 1.5]), label("c3", "3", [0.5, 3.5, 0.5]), label("c1b", "1", [1.5, -0.4, 0.5])], { yaw: 45, pitch: 0 }),
      step("Columns of 1, 3 and 1 cubes, the tall one in the middle.\n\n**Answer: option d.**", cs.map((c) => ({ ...c, glow: true })), { yaw: 45, pitch: 0 }),
    ];
  })(),
};
V["HB-3-CT-02-10"] = {
  title: "Edges of a tent",
  steps: (() => {
    const G = "#22c55e";
    const tent: Obj = { id: "tent", kind: "solid", shape: "prism", pos: [0, 0, 0], size: [2, 1.6, 3], color: G, shade: { left: "#4ade80", right: "#16a34a", front: G, back: G, bottom: "#15803d" } };
    const tri = (z: number, p: string, c: string) => [edge(`${p}1`, [-1, 0, z], [1, 0, z], c), edge(`${p}2`, [1, 0, z], [0, 1.6, z], c), edge(`${p}3`, [0, 1.6, z], [-1, 0, z], c)];
    const join = (c: string) => [edge("j1", [-1, 0, 1.5], [-1, 0, -1.5], c), edge("j2", [1, 0, 1.5], [1, 0, -1.5], c), edge("j3", [0, 1.6, 1.5], [0, 1.6, -1.5], c)];
    const cam = { yaw: 35, pitch: 25 };
    return [
      step("An **edge** is a line where two faces meet. Count the tent's edges in three groups so none is missed.", [tent], cam),
      step("**3 edges** go round the front triangle (red).", [tent, ...tri(1.5, "f", "#e11d48")], cam),
      step("**3 more** go round the back triangle (blue).", [tent, ...tri(1.5, "f", "#e11d48"), ...tri(-1.5, "b", "#2563eb")], cam),
      step("**3 edges** join the front triangle to the back triangle (yellow): two along the floor and one along the top.", [tent, ...tri(1.5, "f", "#e11d48"), ...tri(-1.5, "b", "#2563eb"), ...join("#eab308")], cam),
      step("3 + 3 + 3 = **9 edges**.\n\n**Answer: option a, 9.**", [tent, ...tri(1.5, "f", "#e11d48"), ...tri(-1.5, "b", "#2563eb"), ...join("#eab308"), label("t", "3 + 3 + 3 = 9", [0, 2.4, 0])], cam),
    ];
  })(),
};
V["HB-3-CT-02-15"] = {
  title: "How many faces of a dice can you see?",
  steps: (() => {
    const die: Obj = { id: "d", kind: "die", pos: [0, 0, 0], faces: { front: 1, right: 3, top: 2, back: 6, left: 4, bottom: 5 }, size: 1.6 };
    return [
      step("Look at the dice **straight from the front**: only **1** face can be seen.", [die], { view: "front" }),
      step("Move a little to the side: now **2** faces — the front and the right side.", [die], { yaw: 35, pitch: 0 }),
      step("Move up as well and look at a **corner**: the top and two side faces — **3** faces.", [die], { view: "corner" }),
      step("The other 3 faces (back, left side and bottom) face **away** from you, so they are always hidden. At most **3** faces can be seen at once.\n\n**Answer: option b, 3.**", [die], { view: "corner" }),
    ];
  })(),
};

// ----- Class 4 -----
V["HB-4-CT-01-3"] = netVisual("Folding the letter net", { "1,0": "T", "0,1": "P", "1,1": "Q", "2,1": "R", "3,1": "S", "2,2": "U" }, "Q",
  "The net: a row of four faces **P, Q, R, S**, with **T** above Q and **U** below R. Keep Q on the table and fold the others up.",
  [[["P", "R"], "Fold **P** and **R** up on either side of Q: they stand facing each other."], [["S"], "**S** is joined to R: it folds over the top, opposite Q."], [["T", "U"], "**T** and **U** close the front and the back."]],
  ["P", "R"], "The folded cube: **P and R** are on opposite faces (as are Q and S, and T and U).", "option c, P and R");
V["HB-4-CT-01-4"] = netVisual("Folding the dice net", { "2,0": "1", "0,1": "2", "1,1": "3", "2,1": "6", "3,1": "4", "0,2": "5" }, "3",
  "The net: a row **2, 3, 6, 4**, with **1** above the 6 and **5** below the 2. Keep 3 on the table and fold the others up.",
  [[["2", "6"], "Fold **2** and **6** up on either side of 3."], [["4"], "**4** is joined to 6: it folds over the top, **opposite 3**."], [["1", "5"], "**1** and **5** close the last two sides."]],
  ["3", "4"], "The folded dice: **3 and 4** are on opposite faces.", "option d, 4");
V["HB-4-CT-01-5"] = {
  title: "Corners after one straight cut",
  steps: (() => {
    const big: [number, number][] = [[0.5, 0.1], [0.9, 0.1], [0.9, 0.9], [0.1, 0.9], [0.1, 0.55]];
    const small: [number, number][] = [[0.1, 0.1], [0.5, 0.1], [0.1, 0.55]];
    const card = (id: string, pts: [number, number][], pos: Vec3, glow = false): Obj => ({ id, kind: "card", pos, w: 2.6, h: 2.6, clear: true, glow, shapes: [{ pts, color: "#e0e7ff", stroke: INKC, width: 8 }] });
    const cut: Obj = { id: "cut", kind: "card", pos: [0, 1.3, 0.04], w: 2.6, h: 2.6, clear: true, shapes: [{ pts: [[0.1, 0.55], [0.5, 0.1]], open: true, stroke: "#ef4444", width: 9 }] };
    const W = (u: number, v: number, dx = 0, dy = 0): Vec3 => [(u - 0.5) * 2.6 + dx, 1.3 - (v - 0.5) * 2.6 + dy, 0.1];
    const dots = (dx: number, dy: number) => big.map(([u, v], k) => ({ id: `d${k}`, kind: "card", pos: W(u, v, dx, dy), w: 0.42, h: 0.42, clear: true, shapes: [{ pts: circlePts(0.5, 0.5, 0.45, 20), color: k >= 3 ? "#16a34a" : "#2563eb" }] }) as Obj);
    const nums = (dx: number, dy: number) => big.map(([u, v], k) => label(`n${k}`, String(k + 1), W(u + (u > 0.5 ? 0.09 : -0.09), v + (v > 0.5 ? 0.08 : -0.08), dx, dy), INKC, 0.38));
    return [
      step("A square has **4 corners**. One straight cut (red) goes across the square from one side to a **neighbouring** side.", [card("b", [...big.slice(0, 4), [0.1, 0.1]], [0, 1.3, 0]), cut], FR),
      step("The cut cuts off **one corner**: a small triangle falls away.", [card("b", big, [0, 1.3, 0]), card("s", small, [-0.9, 2.0, 0.02])], FR),
      step("Count the corners of the big piece: **3 old corners** (blue) are kept, and the cut makes **2 new corners** (green) where it met the sides: 3 + 2 = **5**.", [card("b", big, [0, 1.3, 0], true), card("s", small, [-0.9, 2.0, 0.02]), ...dots(0, 0), ...nums(0, 0)], FR),
      step("A straight cut meets the edge of the square at only **2 points**, so it can add at most 2 new corners — it can never reach 6. The largest number is **5**.\n\n**Answer: option b, 5.**", [card("b", big, [0, 1.3, 0], true), ...dots(0, 0), ...nums(0, 0)], FR),
    ];
  })(),
};
V["HB-4-CT-01-18"] = {
  title: "Faces that cannot be seen",
  steps: (() => {
    const cells: Vec3[] = [[0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0]];
    const cs = cubes(cells, { color: "#eef2ff" });
    const fronts = all([[0, 0, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0]], ["front"]);
    const tops = all([[0, 0, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0]], ["top"]);
    const rights = all([[1, 0, 0], [1, 0, 1], [1, 1, 0]], ["right"]);
    const merge = (...ms: Record<string, FaceName[]>[]) => { const o: Record<string, FaceName[]> = {}; ms.forEach((m) => Object.entries(m).forEach(([k, v]) => { o[k] = [...(o[k] ?? []), ...v]; })); return o; };
    const cam = { yaw: 30, pitch: 28 };
    return [
      step("Six cubes: **4** on the floor (2 by 2) and **2** on top at the back. Every cube has 6 faces, so there are 6 × 6 = **36** faces in all — including faces that touch another cube.", cs, cam),
      step("Count the faces we **can** see. **Front faces:** 2 on the bottom row and 2 on the top row = **4**.", lightFaces(cs, fronts), cam),
      step("**Top faces:** 2 on the front bottom cubes and 2 on the top cubes = **4**.", lightFaces(cs, merge(fronts, tops)), cam),
      step("**Right side faces:** 2 on the bottom and 1 on the top = **3**. Faces seen: 4 + 4 + 3 = **11**.", lightFaces(cs, merge(fronts, tops, rights)), cam),
      step("Faces that cannot be seen = 36 − 11 = **25**.\n\n**Answer: option a, 25.**", [...lightFaces(cs, merge(fronts, tops, rights)), label("t", "36 − 11 = 25", [1, 2.8, 0.5])], cam),
    ];
  })(),
};

// top views of cube towers
function topView(title: string, cells: Vec3[], intro: string, mid: string, end: string): Visual {
  const cs = cubes(cells, { color: "#eef2ff" });
  const top = new Map<string, Vec3>();
  cells.forEach((c) => { const k = `${c[0]},${c[2]}`; const t = top.get(k); if (!t || c[1] > t[1]) top.set(k, c); });
  const lit = lightFaces(cs, Object.fromEntries([...top.values()].map((c) => [c.join(","), ["top" as FaceName]])), "#38bdf8");
  return {
    title, steps: [
      step(intro, cs, { view: "book" }),
      step("Climb up and look straight down. Every **stack** shows as **one square**, however tall it is.", lit, { yaw: 20, pitch: 60 }),
      step(mid, lit, { yaw: 0, pitch: 88 }),
      step(end, lit, { yaw: 0, pitch: 88 }),
    ],
  };
}
V["HB-4-CT-02-11"] = topView("Top view of the towers", [[0, 0, 1], [1, 0, 1], [0, 0, 0], [0, 1, 0], [2, 0, 0]],
  "The towers: two cubes in the front row; in the back row a stack of **2** on the left and a single cube on the right, with a **gap** in the middle.",
  "From the top: the back row shows squares on the **left and right** with a gap between; the front row shows **2 squares** on the left.",
  "That plan is picture **d**.\n\n**Answer: option d.**");
V["HB-4-CT-02-12"] = topView("Top view of the cubes", [[0, 0, 1], [1, 0, 1], [2, 0, 1], [0, 1, 1], [0, 0, 0], [0, 1, 0], [0, 2, 0], [1, 0, 0]],
  "The cubes: a front row of **3**, with one more cube on its left end; behind them a stack of **3** on the left and a single cube next to it.",
  "From the top: the back row shows **2 squares** (left), the front row **3 squares**.",
  "That plan is picture **a**.\n\n**Answer: option a.**");
V["HB-4-CT-02-13"] = {
  title: "Which view shows the most colours?",
  steps: (() => {
    const R = "#ef4444", B = "#3b82f6", Y = "#facc15", G = "#22c55e";
    const cs = [...cubes([[0, 0, 1], [1, 0, 1], [0, 0, 0], [1, 0, 0]], { color: R }), ...cubes([[2, 0, 1], [2, 0, 0], [0, 1, 0]], { color: B }), ...cubes([[1, 1, 1]], { color: Y }), ...cubes([[1, 1, 0]], { color: G })];
    return [
      step("Tia's tower of red, blue, yellow and green cubes. From each side we see only the **outside** faces.", cs, { view: "book" }),
      step("**Front view:** red, red and blue on the bottom; blue and yellow on top — **3 colours** (red, blue, yellow).", cs, { view: "front" }),
      step("**Right-side view:** blue on the bottom; yellow and green on top — **3 colours**.", cs, { view: "right" }),
      step("**Top view:** blue, green, red, yellow and blue — **4 colours**: red, blue, yellow and green all show.", cs, { yaw: 0, pitch: 88 }),
      step("The **top view** shows the most colours.\n\n**Answer: option c, top view.**", cs, { yaw: 0, pitch: 88 }),
    ];
  })(),
};
function boardView(title: string, names: string[], stand: "left" | "right", texts: [string, string, string, string], glow: string[]): Visual {
  const tile = (id: string, t: string, x: number, z: number, color: string, gl = false): Obj => ({ id, kind: "cube", pos: [x, 0, z], size: [0.95, 0.12, 0.95], color, faceText: { top: t }, glow: gl } as Obj);
  const blocks = (pink: number) => [tile("b1", "1", -2.2, -0.475, pink === 1 ? "#f9a8d4" : "#c7d2fe"), tile("b2", "2", -0.475, -2.2, "#c7d2fe"), tile("b3", "3", 1.25, -0.475, pink === 3 ? "#f9a8d4" : "#c7d2fe"), tile("b4", "4", -0.475, 1.25, "#c7d2fe")];
  const animals = (g: string[] = []) => names.map((n, k) => tile(`a${k}`, n, k % 2 === 0 ? -1 : 0.05, k < 2 ? -1 : 0.05, "#fef9c3", g.includes(n)));
  const pinkNo = stand === "right" ? 3 : 1;
  const x = stand === "right" ? 1.725 : -1.725;
  const person: Obj = { id: "p", kind: "solid", shape: "pointer", pos: [x, 0.15, 0], size: [0.6, 0.12, 0.9], rot: [0, stand === "right" ? 90 : -90, 0], color: "#f97316" };
  const pov = { yaw: stand === "right" ? 90 : -90, pitch: 35 };
  return {
    title, steps: [
      step(texts[0], [...blocks(pinkNo), ...animals()], { yaw: 0, pitch: 88 }),
      step(texts[1], [...blocks(pinkNo), ...animals(), person], { yaw: 0, pitch: 70 }),
      step(texts[2], [...blocks(pinkNo), ...animals(glow), person], pov),
      step(texts[3], [...blocks(pinkNo), ...animals(glow), person], pov),
    ],
  };
}
V["HB-4-CT-02-17"] = boardView("From Block 3", ["Cat", "Fox", "Dog", "Cow"], "right", [
  "The animals' board from above: Cat and Fox on top, Dog and Cow below, with Blocks 1–4 round it. Block **3** (pink) is on the right.",
  "The boy stands on Block 3 and **faces the animals** — towards the left of the page (orange arrow).",
  "Now look from **behind the boy**, the way he looks. The Fox is the animal **nearer** to him and the Cat is **farther away**, straight ahead.",
  "So, from his point of view, the Fox is **behind** the Cat.\n\n**Answer: option b, behind.**",
], ["Cat", "Fox"]);
V["HB-4-CT-02-18"] = boardView("From Block 1", ["Cow", "Hen", "Pig", "Goat"], "left", [
  "The animals' board from above: Cow and Hen on top, Pig and Goat below. Block **1** (pink) is on the left.",
  "The girl stands on Block 1 and **faces the animals** — towards the right of the page (orange arrow).",
  "Look from **behind the girl**. Facing the right of the page, the **top** of the page is on her **left**. The Hen (top) and the Goat (bottom) are the same distance away…",
  "…and the Hen is on her left-hand side of the Goat. So the Hen is to the **left** of the Goat.\n\n**Answer: option d, left.**",
], ["Hen", "Goat"]);

V["HB-4-CT-06-19"] = {
  title: "Cutting a cuboid into two cubes",
  steps: (() => {
    const C = "#bfdbfe";
    const whole: Obj = { id: "w", kind: "cube", pos: [0, 0, 0], size: [4, 2, 2], color: C, faces: { right: HL } };
    const a = (dx: number, f?: Partial<Record<FaceName, string>>): Obj => ({ id: "a", kind: "cube", pos: [-dx, 0, 0], size: [2, 2, 2], color: C, faces: f });
    const b = (dx: number, f?: Partial<Record<FaceName, string>>): Obj => ({ id: "b", kind: "cube", pos: [2 + dx, 0, 0], size: [2, 2, 2], color: C, faces: f });
    const allF = { top: HL, bottom: HL, front: HL, back: HL, left: HL, right: HL };
    const cam = { view: "book" as const };
    return [
      step("The cuboid is **6 cm long, 3 cm wide and 3 cm high**. Its end face (yellow) is a 3 cm × 3 cm square: perimeter 4 × 3 = **12 cm**.", [whole, label("l", "6 cm", [2, -0.4, 2.3]), label("h", "3 cm", [4.4, 1, 2.1])], cam),
      step("Cut it in the middle of the 6 cm length: two pieces, each **3 cm × 3 cm × 3 cm** — two cubes.", [a(0.5), b(0.5)], cam),
      step("Every face of a cube is a **3 cm × 3 cm square** — so every face has perimeter **12 cm**, the same as the end face.", [a(0.5, allF), b(0.5, allF)], { yaw: 40, pitch: 35 }),
      step("All **6** faces of each cube match.\n\n**Answer: option b, 6.**", [a(0.5, allF), b(0.5, allF)], { yaw: 220, pitch: 35 }),
    ];
  })(),
};
V["HB-5-CT-07-16"] = netVisual("Folding the step net", { "0,0": "P", "1,0": "Q", "1,1": "R", "2,1": "S", "2,2": "T", "3,2": "U" }, "R",
  "The net is a **staircase**: P–Q on top, R–S in the middle, T–U at the bottom. Keep R on the table and fold the others up.",
  [[["Q", "S"], "Fold **Q** and **S** up: they stand on two sides of R."], [["P", "T"], "**P** folds over from Q, and **T** folds down from S."], [["U"], "**U** closes the last side."]],
  ["Q", "T"], "The folded cube: **Q and T** are on opposite faces.", "option c, T");
function painted(title: string, paint: FaceName[], texts: string[], pick: (n: number, c: Vec3) => boolean, explode = false): Visual {
  const RED = "#ef4444";
  const cells: Vec3[] = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) cells.push([x, y, z]);
  const on = (c: Vec3, f: FaceName) => (f === "top" && c[1] === 2) || (f === "bottom" && c[1] === 0) || (f === "front" && c[2] === 2) || (f === "back" && c[2] === 0) || (f === "left" && c[0] === 0) || (f === "right" && c[0] === 2);
  const reds = (c: Vec3) => paint.filter((f) => on(c, f));
  const cube = (c: Vec3, sep = 0, glow = false, dim = false): Obj => ({ id: `k${c.join("")}`, kind: "cube", pos: [c[0] * (1 + sep), c[1] * (1 + sep * 1.6), c[2] * (1 + sep)], color: "#e5e7eb", faces: Object.fromEntries(reds(c).map((f) => [f, RED])), glow, opacity: dim ? 0.15 : 1 } as Obj);
  const cam = { yaw: 30, pitch: 30 };
  const steps = [step(texts[0], cells.map((c) => cube(c)), cam), step(texts[1], cells.map((c) => cube(c, 0.35)), cam)];
  texts.slice(2, -1).forEach((t, i) => steps.push(step(t, cells.map((c) => cube(c, 0.35, pick(i, c), !pick(i, c))), explode ? { yaw: 30, pitch: 20 } : cam)));
  steps.push(step(texts[texts.length - 1], cells.map((c) => cube(c, 0.35, pick(99, c), !pick(99, c))), cam));
  return { title, steps };
}
V["HB-5-CT-07-19"] = painted("Cubes with exactly one red face", ["top", "front"], [
  "A 3 × 3 × 3 cube of **27** small cubes. Its **top** and its **front** face are painted red; they meet along the top front edge.",
  "Take it apart a little so every small cube can be seen.",
  "**Top face:** 9 cubes have red on top. The 3 along the front edge also have red on the front, so only **9 − 3 = 6** have red on the top only.",
  "**Front face:** likewise 9 − 3 = **6** have red on the front only.",
  "The **3 edge cubes** have 2 red faces, so they do not count.",
  "Exactly one red face: 6 + 6 = **12** cubes.\n\n**Answer: option d, 12.**",
], (i, c) => { const top = c[1] === 2, fr = c[2] === 2; if (i === 0) return top && !fr; if (i === 1) return fr && !top; if (i === 2) return top && fr; return top !== fr; });
V["HB-5-CT-07-20"] = painted("Cubes with no red face", ["top", "bottom"], [
  "A 3 × 3 × 3 cube of **27** small cubes. Its **top** and **bottom** faces are painted red.",
  "Lift the three layers apart.",
  "The **top layer** (9 cubes) all have red on top, and the **bottom layer** (9 cubes) all have red underneath.",
  "The **middle layer** touches neither painted face: its 9 cubes have **no red** at all.\n\n**Answer: option a, 9.**",
], (i, c) => (i === 0 ? c[1] !== 1 : c[1] === 1), true);
function hexCut(title: string, cut: [number, number], texts: string[], piece: number[], six: boolean): Visual {
  const H = [...Array(6)].map((_, k) => { const a = ((k * 60 - 90) * Math.PI) / 180; return [0.5 + 0.42 * Math.cos(a), 0.5 + 0.42 * Math.sin(a)] as [number, number]; });
  const card = (id: string, pts: [number, number][], pos: Vec3, color: string, glow = false): Obj => ({ id, kind: "card", pos, w: 2.8, h: 2.8, clear: true, glow, shapes: [{ pts, color, stroke: INKC, width: 7 }] });
  const lineC = (id: string, segs: [number, number][][], color = "#ef4444"): Obj => ({ id, kind: "card", pos: [0, 1.3, 0.04], w: 2.8, h: 2.8, clear: true, shapes: segs.map((s) => ({ pts: s, open: true, stroke: color, width: 7 })) });
  const A = piece.map((k) => H[k]);
  const B = H.filter((_, k) => !piece.includes(k) || k === cut[0] || k === cut[1]);
  const spokes = H.map((p) => [[0.5, 0.5], p] as [number, number][]);
  return {
    title, steps: [
      step(texts[0], [card("h", H, [0, 1.3, 0], "#fde68a"), lineC("c", [[H[cut[0]], H[cut[1]]]])], FR),
      step(texts[1], [card("pa", A, [0.7, 1.5, 0], "#fde68a"), card("pb", B, [-0.7, 1.1, 0], "#fde68a")], FR),
      step(texts[2], [card("pa", A, [0, 1.3, 0.02], "#fbbf24", true), card("pb", B, [0, 1.3, 0], "#fde68a"), ...(six ? [lineC("sp", spokes, "#2563eb")] : [])], FR),
      step(texts[3], [card("pa", A, [0, 1.3, 0.02], "#fbbf24", true), card("pb", B, [0, 1.3, 0], "#fde68a"), ...(six ? [lineC("sp", spokes, "#2563eb")] : [])], FR),
    ],
  };
}
V["HB-5-CT-11-1"] = hexCut("Cutting a hexagon corner to corner", [0, 3], [
  "A regular hexagon is cut along the red line joining two **opposite corners**.",
  "Pull the two pieces apart: each has 4 corners.",
  "Turn one piece over onto the other: they match exactly. The cut is a **line of symmetry**, so the two pieces are **equal**.",
  "Each piece is **1/2** of the hexagon.\n\n**Answer: option c, 1/2.**",
], [0, 1, 2, 3], false);
V["HB-5-CT-11-2"] = hexCut("Cutting off a corner triangle", [0, 2], [
  "The cut (red) joins two corners with **one corner between them**, cutting off a small triangle.",
  "The small triangle comes away from the rest.",
  "Draw lines from the centre to every corner (blue): the hexagon splits into **6 equal triangles**. The cut-off triangle has two hexagon sides and the same corner between them — it has the **same area as one** of those 6 triangles (the cut line halves the two blue triangles it crosses, and the halves outside it add up to one).",
  "The small triangle is **1/6** of the hexagon.\n\n**Answer: option b, 1/6.**",
], [0, 1, 2], true);

// ----- CBSE -----
V["CBSE-3-CT-02-05"] = {
  title: "Hidden corner dots",
  steps: (() => {
    const boxes: { p: Vec3; s: Vec3 }[] = [{ p: [0, 0.3, 0], s: [2, 1.5, 1.3] }, { p: [1.6, 0, 1.0], s: [2, 1.5, 1.3] }];
    const hidden = (bi: number, c: Vec3) => (bi === 0 ? c[1] === 0.3 && !(c[0] === 0 && c[2] === 1.3) : c[0] === 1.6 && c[1] === 0 && c[2] === 1.0);
    const corners = boxes.flatMap((b, bi) => [0, 1].flatMap((i) => [0, 1].flatMap((j) => [0, 1].map((k) => ({ bi, c: [b.p[0] + i * b.s[0], b.p[1] + j * b.s[1], b.p[2] + k * b.s[2]] as Vec3 })))));
    const dots = (showRed: boolean) => corners.map(({ bi, c }, n) => ({ id: `d${n}`, kind: "cube", pos: [c[0] - 0.09, c[1] - 0.09, c[2] - 0.09], size: [0.18, 0.18, 0.18], color: showRed && hidden(bi, c) ? "#ef4444" : "#111827" }) as Obj);
    const bx = (op = 1) => boxes.map((b, i) => ({ id: `b${i}`, kind: "cube", pos: b.p, size: b.s, color: "#f8fafc", faces: { right: "#d1d5db" }, opacity: op }) as Obj);
    const cam = { yaw: 28, pitch: 24 };
    return [
      step("Two cubes (boxes) with a dot on **every corner**. Each has **8 corners**, so there are 8 + 8 = **16 dots** in all. Count the dots we can see: **12**.", [...bx(), ...dots(false)], cam),
      step("So 16 − 12 = **4** dots must be hidden. Make the boxes see-through to find them (red).", [...bx(0.35), ...dots(true)], cam),
      step("Walk round to check: the hidden dots are the **bottom back** corners and the corners **behind the front box**.", [...bx(0.35), ...dots(true)], { yaw: 150, pitch: 30 }),
      step("**4** dots are hidden.\n\n**Answer: option b, 4.**", [...bx(), ...dots(true)], cam),
    ];
  })(),
};
V["CBSE-3-CT-02-08"] = {
  title: "Looking from the arrow",
  steps: (() => {
    const cells: Vec3[] = [[0, 2, 0], [1, 2, 0], [1, 1, 0], [1, 1, 1], [1, 0, 0], [2, 0, 0]];
    const cs = cubes(cells, { color: "#f1f5f9" });
    const arrow: Obj = { id: "ar", kind: "arrow", from: [4.6, 1.5, 0.5], to: [3.4, 1.5, 0.5], color: "#111827" };
    return [
      step("The solid and the arrow on its **right**, pointing left. We must see it as the arrow does.", [...cs, arrow], { yaw: 25, pitch: 22 }),
      step("Walk round to the arrow…", [...cs, arrow], { yaw: 70, pitch: 10 }),
      step("…from the right side, cubes behind one another hide each other. We see a column of **3** cubes, with **one more** sticking out to the **left of the middle** cube (the one at the front).", cs, { view: "right" }),
      step("That is option **c**.\n\n**Answer: option c.**", cs.map((c) => ({ ...c, glow: true })), { view: "right" }),
    ];
  })(),
};

V["CBSE-4-CT-02-09"] = boardView("From block 3", ["Cat", "Fox", "Dog", "Zebra"], "right", [
  "The animals from above: Cat and Fox on top, Dog and Zebra below, with blocks 1–4 round them. The person stands on block **3**, on the right.",
  "Standing on block 3 and **facing the animals** means facing the left of the page (orange arrow).",
  "Look from **behind the person**: the Fox is **nearer**, and the Cat is farther away, straight ahead beyond the Fox.",
  "So the Cat is **behind** the Fox from the person's point of view.\n\n**Answer: option b, behind.**",
], ["Cat", "Fox"]);
V["CBSE-4-CT-13-05"] = {
  title: "Cutting a cube into 64 small cubes",
  steps: (() => {
    const cells: Vec3[] = []; for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) cells.push([x, y, z]);
    const cs = (sep: number, glowRow = false) => cells.map((c) => ({ id: `k${c.join("")}`, kind: "cube", pos: [c[0] * 0.5 * (1 + sep), c[1] * 0.5 * (1 + sep), c[2] * 0.5 * (1 + sep)], size: [0.5, 0.5, 0.5], color: glowRow && c[1] === 3 && c[2] === 3 ? HL : "#c7d2fe" }) as Obj);
    const cam = { yaw: 30, pitch: 28 };
    return [
      step("A cube with sides of **8 cm** is cut into **64** equal small cubes.", [...cs(0), label("s", "8 cm", [1, -0.35, 2.4])], cam),
      step("64 = **4 × 4 × 4**, so each edge is cut into **4 equal parts**: 4 slices across, 4 up and 4 deep.", cs(0.25), cam),
      step("Along one edge of 8 cm there are **4** small cubes (yellow): each is 8 ÷ 4 = **2 cm** long.", [...cs(0.25, true), label("s2", "8 cm ÷ 4 = 2 cm", [1.2, 2.9, 2.4])], cam),
      step("Each small cube has sides of **2 cm**.\n\n**Answer: option c, 2 cm.**", cs(0, true), cam),
    ];
  })(),
};
V["CBSE-5-CT-07-10"] = {
  title: "Two painted faces: which two?",
  steps: (() => {
    const RED = "#ef4444";
    const cells: Vec3[] = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) cells.push([x, y, z]);
    const set = (p: string, dx: number, paint: (c: Vec3) => FaceName[], sep: number, glow: boolean) => cells.map((c) => { const f = paint(c); return { id: `${p}${c.join("")}`, kind: "cube", pos: [dx + c[0] * (0.7 + sep), c[1] * (0.7 + sep), c[2] * (0.7 + sep)], size: [0.7, 0.7, 0.7], color: "#f1f5f9", faces: Object.fromEntries(f.map((n) => [n, RED])), glow: glow && f.length > 0, opacity: glow && !f.length ? 0.15 : 1 } as Obj; });
    const adj = (c: Vec3): FaceName[] => [...(c[1] === 2 ? ["top" as FaceName] : []), ...(c[2] === 2 ? ["front" as FaceName] : [])];
    const opp = (c: Vec3): FaceName[] => [...(c[1] === 2 ? ["top" as FaceName] : []), ...(c[1] === 0 ? ["bottom" as FaceName] : [])];
    const cam = { yaw: 25, pitch: 30 };
    const labs = (a: string, b: string) => [label("la", a, [0.9, -0.6, 2.6], INKC, 0.55), label("lb", b, [5.1, -0.6, 2.6], INKC, 0.55)];
    return [
      step("Two faces of the cube are painted, but we are **not told which two**. They could be **next to each other** (left) or **opposite** each other (right).", [...set("a", 0, adj, 0, false), ...set("b", 4.2, opp, 0, false), ...labs("next to each other", "opposite")], cam),
      step("Cut both into 27 small cubes and pick out those with **any** red.", [...set("a", 0, adj, 0.15, false), ...set("b", 4.2, opp, 0.15, false)], cam),
      step("**Next to each other:** 9 + 9 cubes, but the 3 on the shared edge are counted twice: 9 + 9 − 3 = **15**. **Opposite:** the two faces share no cubes: 9 + 9 = **18**.", [...set("a", 0, adj, 0.15, true), ...set("b", 4.2, opp, 0.15, true), ...labs("15 cubes", "18 cubes")], cam),
      step("The answer depends on which faces were painted, so it **cannot be determined**.\n\n**Answer: option d, cannot be determined.**", [...set("a", 0, adj, 0.15, true), ...set("b", 4.2, opp, 0.15, true), ...labs("15", "18")], cam),
    ];
  })(),
};
V["CBSE-5-CT-11-05"] = {
  title: "Halving the length and breadth of a cube",
  steps: (() => {
    const C = "#e0e7ff", Y = HL, O = "#fb923c";
    const box = (w: number, d: number, f?: Partial<Record<FaceName, string>>, ghost = false): Obj => ({ id: ghost ? "g" : "b", kind: "cube", pos: [0, 0, ghost ? 0 : 2 - d], size: [w, 2, d], color: C, faces: f, opacity: ghost ? 0.2 : 1 });
    const cam = { yaw: 35, pitch: 30 };
    return [
      step("A cube: length, breadth and height are equal (call each **L**). Each face has area L × L.", [box(2, 2)], cam),
      step("Halve the **length** and the **breadth**; the **height** stays the same. The cube becomes a tall, thin cuboid.", [box(2, 2, undefined, true), box(1, 1)], cam),
      step("The **4 side faces** (yellow) were L × L; now each is ½L × L — **exactly half** the area.", [box(2, 2, undefined, true), box(1, 1, { front: Y, back: Y, left: Y, right: Y })], cam),
      step("The **top and bottom** (orange) were L × L; now they are ½L × ½L — only a **quarter**, not half.", [box(2, 2, undefined, true), box(1, 1, { front: Y, back: Y, left: Y, right: Y, top: O, bottom: O })], cam),
      step("So **4** faces become exactly half.\n\n**Answer: option c, 4.**", [box(1, 1, { front: Y, back: Y, left: Y, right: Y, top: O, bottom: O })], cam),
    ];
  })(),
};
V["CBSE-6-CT-01-10"] = {
  title: "Levels of a cube pyramid",
  steps: (() => {
    const rows = [9, 7, 5, 3, 1];
    const pyr = (n: number, next = false) => [...rows.slice(0, n).flatMap((w, lvl) => Array.from({ length: w }, (_, i) => ({ id: `p${lvl}_${i}`, kind: "cube", pos: [i - w / 2, lvl, 0], color: ["#c7d2fe", "#a5b4fc", "#fde68a", "#fbcfe8", "#bbf7d0"][lvl] }) as Obj)), ...(next ? Array.from({ length: 11 }, (_, i) => ({ id: `n${i}`, kind: "cube", pos: [i - 5.5, -1.3, 0], color: "#fecaca", opacity: 0.5 }) as Obj) : [])];
    const cam = { yaw: 15, pitch: 15 };
    return [
      step("Each level has **2 fewer** cubes than the level below. To get the **most levels**, start the top with the fewest cubes: **1**.", pyr(5).slice(24), cam),
      step("Going down: 1, 3, 5, 7, 9 cubes — 1 + 3 + 5 + 7 + 9 = **25** cubes for **5 levels**.", pyr(5), cam),
      step("A 6th level would need **11** more cubes: 25 + 11 = 36, which is more than 30 ✗. (Starting the top with 2 cubes gives 2 + 4 + 6 + 8 = 20 and then 30 — only 5 levels as well.)", pyr(5, true), cam),
      step("At most **5** levels.\n\n**Answer: option c, 5.**", pyr(5), cam),
    ];
  })(),
};

export const SOLIDS = V;
