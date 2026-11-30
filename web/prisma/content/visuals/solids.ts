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

export const SOLIDS = V;
