// Pilot set of step-by-step 3-D explanations (26 questions), each checked against the question's picture in the book
// (same shape, colours and viewing angle in step 1) and following its worked solution step by step.
import type { CubeObj, FaceName, Obj, PanelObj, Vec3, Visual } from "../../../src/lib/visual3d";
import { cubeNet, cubes, edge, label, shift, step } from "./build";

const HL = "#fde047"; // highlight: the faces being counted in a step
const V: Record<string, Visual> = {};

/** Colours chosen faces of chosen cubes (by cell) with the highlight colour. */
function lightFaces(cs: CubeObj[], which: Record<string, FaceName[]>, color = HL): CubeObj[] {
  return cs.map((c) => {
    const key = c.pos.join(",");
    const f = which[key];
    return f ? { ...c, faces: { ...(c.faces ?? {}), ...Object.fromEntries(f.map((n) => [n, color])) } } : c;
  });
}

// =============== Class 3 · Toy Joy ===============
{ // 2-5: a 2 × 2 × 2 cube with the top front corner cube missing. Answer c (7).
  const BLUE = "#6d63f0";
  const cells: Vec3[] = [[0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0], [0, 1, 1]];
  const bottom = cubes(cells.filter((c) => c[1] === 0), { color: BLUE });
  const top = cubes(cells.filter((c) => c[1] === 1), { color: BLUE });
  const ghost: Obj = { id: "ghost", kind: "cube", pos: [1, 1, 1], color: "#fde68a", opacity: 0.4, glow: true };
  const view = { view: "corner" as const };
  V["HB-3-CT-02-5"] = {
    title: "How many small cubes?",
    steps: [
      step("Look at the shape. It is built from small cubes, but the corner at the **front top** is empty.", [...bottom, ...top], view),
      step("Imagine the shape as a **complete** big cube. It is **2 cubes long, 2 cubes wide and 2 cubes tall**. The yellow cube shows the one that is missing.", [...bottom, ...top, ghost, label("d1", "2 long · 2 wide · 2 tall", [1, 2.8, 1])], view),
      step("A complete 2 × 2 × 2 cube has **2 × 2 × 2 = 8** small cubes.", [...bottom, ...top, ghost, label("l8", "2 × 2 × 2 = 8", [1, 2.8, 1])], view),
      step("Lift the top layer to check, layer by layer. The **bottom layer is full**: 2 × 2 = **4** cubes.", [...bottom.map((c) => ({ ...c, glow: true })), ...shift(top, [0, 1.4, 0]), { ...ghost, pos: [1, 2.4, 1] }, label("b", "bottom layer: 4", [1, -0.4, 2.3])], view),
      step("The **top layer** has a gap where the missing cube should be, so it has only 4 − 1 = **3** cubes.", [...bottom, ...shift(top, [0, 1.4, 0]).map((c) => ({ ...c, glow: true })), { ...ghost, pos: [1, 2.4, 1] }, label("t", "top layer: 3", [1, 3.8, 1])], view),
      step("Put the layers back. Total = 4 + 3 = **7** small cubes (the same as 8 − 1 = 7).\n\n**Answer: option c, 7.**", [...bottom, ...top, label("l7", "4 + 3 = 7", [1, 2.8, 1])], view),
    ],
  };
}
{ // 2-8: the tent is a triangular prism. Answer b (5).
  const G = "#22c55e";
  const tent = (shade?: Partial<Record<FaceName, string>>): Obj => ({ id: "tent", kind: "solid", shape: "prism", pos: [0, 0, 0], size: [2, 1.6, 3], color: G, shade: { left: "#4ade80", right: "#16a34a", front: G, back: G, bottom: "#15803d", ...shade } });
  V["HB-3-CT-02-8"] = {
    title: "Faces of a tent",
    steps: [
      step("The tent is a solid with flat faces. Count them **one kind at a time** so that no face is missed or counted twice.", [tent()], { yaw: 40, pitch: 20 }),
      step("The **front end** is a triangle: face **1**.", [tent({ front: HL }), label("f1", "1", [0, 0.55, 1.75])], { yaw: 40, pitch: 20 }),
      step("Turn the tent round: the **back end** is a triangle too: face **2**. So the tent has **2 triangle faces**.", [tent({ front: HL, back: HL }), label("f2", "2", [0, 0.55, -1.75])], { yaw: 210, pitch: 20 }),
      step("Look from above: the two **sloping sides** are rectangles: faces **3** and **4**.", [tent({ left: HL, right: HL }), label("f3", "3", [-0.75, 1.1, 0]), label("f4", "4", [0.75, 1.1, 0])], { yaw: 15, pitch: 60 }),
      step("Lift the tent and look underneath: the **floor** is a rectangle as well: face **5**.", [tent({ bottom: HL }), label("f5", "5", [0, -0.35, 0])], { yaw: 30, pitch: -45 }),
      step("2 triangles + 3 rectangles = **5 faces**.\n\n**Answer: option b, 5.**", [tent(), label("tot", "2 + 3 = 5", [0, 2.3, 0])], { yaw: 40, pitch: 20 }),
    ],
  };
}
{ // 2-9: a square pyramid has 5 corners. Answer c (5).
  const pyr = (dots: Vec3[] = []): Obj => ({ id: "pyr", kind: "solid", shape: "pyramid", pos: [0, 0, 0], size: [2, 2.2, 2], color: "#facc15", shade: { right: "#ca8a04", back: "#ca8a04" }, dots });
  const base: Vec3[] = [[-1, 0, 1], [1, 0, 1], [1, 0, -1], [-1, 0, -1]];
  const nums = base.map((p, i) => label(`b${i}`, String(i + 1), [p[0] * 1.35, -0.15, p[2] * 1.35]));
  V["HB-3-CT-02-9"] = {
    title: "Corners of a pyramid",
    steps: [
      step("A **corner** is a point where edges meet. Find every corner of this pyramid.", [pyr()], { view: "book" }),
      step("The pyramid stands on a **square**. A square has **4 corners**, so there are 4 corners at the bottom: 1, 2, 3 and 4.", [pyr(base), ...nums], { yaw: 25, pitch: 45 }),
      step("All the slanting edges go up and meet at **one point** at the top: corner **5**.", [pyr([...base, [0, 2.2, 0]]), ...nums, label("top", "5", [0, 2.6, 0])], { yaw: 25, pitch: 30 }),
      step("Turn it round to check that no corner is hiding at the back. There are no others.", [pyr([...base, [0, 2.2, 0]]), ...nums, label("top", "5", [0, 2.6, 0])], { yaw: 200, pitch: 30 }),
      step("4 corners at the base + 1 at the top = **5 corners**.\n\n**Answer: option c, 5.**", [pyr([...base, [0, 2.2, 0]]), label("tot", "4 + 1 = 5", [0, 3.1, 0])], { view: "book" }),
    ],
  };
}
{ // 2-14: the shadow of a cone from the side is a triangle. Answer d (triangle).
  const cone: Obj = { id: "cone", kind: "solid", shape: "cone", pos: [0, 0, 0], size: [1.8, 2.4, 1.8], color: "#ec4899" };
  const wall: Obj = { id: "wall", kind: "plane", pos: [-2.2, 1.3, 0], rot: [0, 90, 0], w: 3.4, h: 2.8, color: "#cbd5e1" };
  const shadow: Obj = { id: "shadow", kind: "solid", shape: "prism", pos: [-2.15, 0, 0], size: [1.8, 2.4, 0.02], rot: [0, 90, 0], color: "#334155", opacity: 0.8 };
  const ray: Obj = { id: "ray", kind: "arrow", from: [3, 1.2, 0], to: [1.1, 1.2, 0], color: "#f59e0b" };
  V["HB-3-CT-02-14"] = {
    title: "The shadow of a cone",
    steps: [
      step("The party cap is a **cone**: a round, flat base and a curved side that ends in a point at the top.", [cone], { view: "book" }),
      step("A lamp shines on the cap **from the side**. Its shadow falls on the wall behind it.", [cone, wall, ray], { yaw: 40, pitch: 20 }),
      step("Light cannot pass through the cap, so the shadow has the shape of the cap **as seen from the lamp**.", [cone, wall, shadow, ray], { yaw: 40, pitch: 20 }),
      step("Stand where the lamp is and look: the round base looks like a **straight line**, and the two sides **slope up to the tip**.", [cone, wall, shadow], { view: "right" }),
      step("A straight base and two slanting sides that meet at a point make a **triangle**.\n\n**Answer: option d, triangle.**", [cone, wall, { ...shadow, glow: true }], { view: "right" }),
    ],
  };
}
{ // 2-16: dice, top 2 → bottom 5. Answer c (5).
  const die = (faces: Record<string, number>): Obj => ({ id: "die", kind: "die", pos: [0, 0, 0], size: 1.6, faces });
  const seen = { top: 2, front: 3, right: 1 };
  V["HB-3-CT-02-16"] = {
    title: "The bottom of the dice",
    steps: [
      step("We can see three faces: **2** on top, **3** at the front and **1** on the right.", [die(seen)], { view: "corner" }),
      step("Rule: on a dice, the numbers on **opposite faces always add up to 7**: 1 and 6, 2 and 5, 3 and 4.", [die(seen), label("r", "1 + 6 = 7 · 2 + 5 = 7 · 3 + 4 = 7", [0.8, 2.5, 0.8])], { view: "corner" }),
      step("The **bottom** face is opposite the **top** face.", [die(seen), { id: "axis", kind: "line", points: [[0.8, 2.3, 0.8], [0.8, -0.7, 0.8]], color: "#e11d48", dashed: true }], { view: "corner" }),
      step("Top is 2, so bottom = 7 − 2 = **5**. Turn the dice over to check.", [die({ ...seen, bottom: 5 }), label("r", "7 − 2 = 5", [2.6, 0.8, 0.8])], { yaw: 35, pitch: -50 }),
      step("**Answer: option c, 5.**", [die({ ...seen, bottom: 5 })], { yaw: 35, pitch: -50 }),
    ],
  };
}
{ // 2-18: house = cube + pyramid; 4 + 4 = 8 faces seen. Answer d (8).
  const body = (faces?: Partial<Record<FaceName, string>>): Obj => ({ id: "body", kind: "cube", pos: [-1, 0, -1], size: [2, 2, 2], color: "#f97316", faces: { right: "#c2410c", ...faces } });
  const roof = (shade?: Partial<Record<FaceName, string>>, y = 2): Obj => ({ id: "roof", kind: "solid", shape: "pyramid", pos: [0, y, 0], size: [2, 1.5, 2], color: "#ef4444", shade: { right: "#b91c1c", back: "#b91c1c", ...shade } });
  const door: Obj = { id: "door", kind: "cube", pos: [-0.65, 0, 1], size: [0.55, 1.1, 0.04], color: "#7c2d12" };
  const sides = { front: HL, right: HL, back: HL, left: HL };
  V["HB-3-CT-02-18"] = {
    title: "Faces we can see",
    steps: [
      step("The toy house is a **cube** with a **square pyramid** on top. Count the faces that can be seen when you walk all around it.", [body(), roof(), door], { view: "book" }),
      step("Lift the roof: the pyramid's square **base** and the cube's **top** are pressed together, so **neither can be seen**.", [body({ top: "#94a3b8" }), roof({ bottom: "#94a3b8" }, 3.3), door, label("h", "hidden", [1.6, 2.6, 0])], { view: "book" }),
      step("The cube stands on the floor, so its **bottom** cannot be seen either.", [body({ bottom: "#94a3b8" }), roof(), door, label("f", "on the floor: hidden", [0, -0.5, 1.4])], { yaw: 30, pitch: -35 }),
      step("Walk round the house: the cube shows **4 side faces** — front, right, back and left.", [body(sides), roof(), door, label("c", "4", [1.6, 1, 1.6])], { yaw: 135, pitch: 20 }),
      step("The roof shows **4 triangle faces**.", [body(), roof(sides), door, label("c", "4", [1.3, 3, 1.3])], { yaw: 45, pitch: 35 }),
      step("Faces we can see = 4 + 4 = **8**.\n\n**Answer: option d, 8.**", [body(), roof(), door, label("t", "4 + 4 = 8", [0, 4.2, 0])], { view: "book" }),
    ],
  };
}

// =============== Class 4 · Shapes Around Us ===============
{ // 1-17: 6 cubes; 12 faces seen; 36 − 12 = 24. Answer a (24).
  // As in the picture: a column of 2 at the front left, 1 cube at the front right, a column of 3 behind the front-left column.
  const cells: Vec3[] = [[0, 0, 1], [0, 1, 1], [1, 0, 1], [0, 0, 0], [0, 1, 0], [0, 2, 0]];
  const cs = cubes(cells, { color: "#eef2ff" });
  const apart = cs.map((c) => ({ ...c, pos: c.pos.map((v) => v * 1.7) as Vec3 }));
  const front = { "0,0,1": ["front"], "0,1,1": ["front"], "1,0,1": ["front"], "0,2,0": ["front"] } as Record<string, FaceName[]>;
  const top = { "0,1,1": ["top"], "1,0,1": ["top"], "0,2,0": ["top"] } as Record<string, FaceName[]>;
  const right = { "1,0,1": ["right"], "0,1,1": ["right"], "0,0,0": ["right"], "0,1,0": ["right"], "0,2,0": ["right"] } as Record<string, FaceName[]>;
  const all: Record<string, FaceName[]> = {};
  for (const m of [front, top, right]) for (const [k, v] of Object.entries(m)) all[k] = [...(all[k] ?? []), ...v];
  V["HB-4-CT-01-17"] = {
    title: "Faces that cannot be seen",
    steps: [
      step("The stack has **6 cubes**: a column of **2** at the front left, **1** cube at the front right, and a column of **3** standing behind the front-left column.", cs, { view: "book" }),
      step("Pull the cubes apart. Each cube has 6 faces, so there are **6 × 6 = 36 faces** in all.", [...apart, label("t", "6 × 6 = 36", [1, 5.4, 1])], { view: "book" }),
      step("Put them back and count the faces we **can** see. From the **front**: **4** faces (yellow).", lightFaces(cs, front), { view: "front", zoom: 1.1 }),
      step("From the **top**: **3** faces.", lightFaces(cs, top), { yaw: 20, pitch: 70 }),
      step("From the **right**: **5** faces.", lightFaces(cs, right), { view: "right", zoom: 1.1 }),
      step("Faces we can see = 4 + 3 + 5 = **12**.", [...lightFaces(cs, all), label("s", "4 + 3 + 5 = 12", [0.5, 3.8, 1])], { view: "book" }),
      step("All the other faces are at the back, underneath or pressed against another cube. Faces we cannot see = 36 − 12 = **24**.\n\n**Answer: option a, 24.**", [...cs, label("h", "36 − 12 = 24", [0.5, 3.8, 0])], { yaw: 215, pitch: 25 }),
    ],
  };
}

// =============== Class 6 · Perimeter and Area (blocks of 4 cubes) ===============
const GREY = "#7c8599";
const WHITE = "#f8fafc";
function blockSteps(grey: Vec3[], white: Vec3[], verdicts: [FaceName, string][], answer: string, first = "book" as const): Visual["steps"] {
  const cs = [...cubes(grey, { color: GREY }), ...cubes(white, { color: WHITE })];
  const views: Record<FaceName, { view?: "top" | "front" | "right" | "back" | "left"; yaw?: number; pitch?: number }> = {
    top: { view: "top" }, front: { view: "front" }, right: { view: "right" }, back: { view: "back" }, left: { view: "left" }, bottom: { yaw: 0, pitch: -88 },
  };
  return [
    step("The block is made of **4 small cubes**: 2 grey and 2 white. It has **6 faces**. Look at them one at a time and check whether the grey part and the white part are the same size.", cs, { view: first }),
    ...verdicts.map(([f, v]) => step(`**${f[0].toUpperCase() + f.slice(1)} face:** ${v}`, cs, views[f])),
    step(answer, cs, { view: first }),
  ];
}
V["HB-6-CT-06-5"] = {
  title: "Grey and white on every face",
  steps: blockSteps([[0, 0, 0], [1, 0, 1]], [[1, 0, 0], [0, 0, 1]], [
    ["top", "2 grey squares and 2 white squares — **equal** ✓"], ["front", "1 white and 1 grey — **equal** ✓"], ["right", "1 grey and 1 white — **equal** ✓"],
    ["back", "1 white and 1 grey — **equal** ✓"], ["left", "1 grey and 1 white — **equal** ✓"], ["bottom", "2 grey and 2 white, just like the top — **equal** ✓"],
  ], "The grey cubes sit on a **diagonal**, so every face has one grey part for each white part. **All 6 faces** have equal grey and white areas.\n\n**Answer: option a, 6.**"),
};
V["HB-6-CT-06-6"] = {
  title: "Grey and white on every face",
  steps: blockSteps([[0, 0, 0], [1, 0, 0]], [[0, 0, 1], [1, 0, 1]], [
    ["top", "2 grey and 2 white — **equal** ✓"], ["front", "both squares are white — **not equal** ✗"], ["right", "1 grey and 1 white — **equal** ✓"],
    ["back", "both squares are grey — **not equal** ✗"], ["left", "1 grey and 1 white — **equal** ✓"], ["bottom", "2 grey and 2 white — **equal** ✓"],
  ], "The grey cubes are side by side at the back, so the front is all white and the back is all grey. The other **4 faces** are equal.\n\n**Answer: option d, 4.**"),
};
V["CBSE-6-CT-06-03"] = {
  title: "Grey and white on every face",
  steps: blockSteps([[0, 0, 0], [1, 0, 0]], [[0, 1, 0], [1, 1, 0]], [
    ["front", "2 white on top and 2 grey below — **equal** ✓"], ["back", "the same as the front — **equal** ✓"], ["right", "1 white on top, 1 grey below — **equal** ✓"],
    ["left", "1 white and 1 grey — **equal** ✓"], ["top", "only white — **not equal** ✗"], ["bottom", "only grey — **not equal** ✗"],
  ], "The white cubes are on top and the grey cubes below, so the top is all white and the bottom all grey. Front, back, left and right are equal: **4 faces**.\n\n**Answer: option a, 4.**"),
};

// =============== CBSE Class 3 ===============
{ // 2-02: step-shaped solid, 8 faces. Answer c (8).
  const L = (shade?: Partial<Record<FaceName, string>>): Obj => ({ id: "L", kind: "solid", shape: "lshape", pos: [0, 0, 0], size: [2, 2, 1.4], color: "#ffffff", shade: { right: "#d1d5db", top: "#f1f5f9", ...shade } });
  const front = [label("1", "1", [-0.5, 0.6, 0.85]), label("2", "2", [-0.5, 2.2, 0]), label("3", "3", [0.15, 1.5, 0]), label("4", "4", [0.5, 1.15, 0]), label("5", "5", [1.2, 0.5, 0])];
  V["CBSE-3-CT-02-02"] = {
    title: "Faces of a step shape",
    steps: [
      step("Count **every** flat face of this solid, including the faces we cannot see from here.", [L()], { view: "book" }),
      step("From the front we can see **5 faces**: the big front face (1), the top of the tall part (2), the upright face of the step (3), the top of the step (4) and the right end (5).", [L({ front: HL, top: HL, right: HL }), ...front], { view: "book" }),
      step("Turn it round: now the **left side (6)** and the **back (7)** can be seen.", [L({ left: HL, back: HL }), label("6", "6", [-1.2, 1, 0]), label("7", "7", [-0.5, 0.6, -0.85])], { yaw: 225, pitch: 25 }),
      step("Turn it over: the **bottom (8)**.", [L({ bottom: HL }), label("8", "8", [0, -0.35, 0])], { yaw: 20, pitch: -50 }),
      step("5 + 1 + 1 + 1 = **8 faces**.\n\n**Answer: option c, 8.**", [L(), ...front, label("t", "8 faces", [0, 2.9, 0])], { view: "book" }),
    ],
  };
}
{ // 8-08: front 2, top 3, right 1; bottom = 2 × front = 4; top + bottom = 7. Answer b (7).
  const cube = (faceText: Record<string, string>, faces?: Partial<Record<FaceName, string>>): Obj => ({ id: "cube", kind: "cube", pos: [-0.8, 0, -0.8], size: [1.6, 1.6, 1.6], color: "#ffffff", faceText, faces });
  const seen = { top: "3", front: "2", right: "1" };
  V["CBSE-3-CT-08-08"] = {
    title: "Top and bottom of the cube",
    steps: [
      step("The cube shows **3** on top, **2** at the front and **1** on the right.", [cube(seen)], { view: "book" }),
      step("The clue: the number on the **bottom** is **double** the number on the **front**.", [cube(seen, { front: HL })], { view: "book" }),
      step("Front = 2, so bottom = 2 × 2 = **4**. Turn the cube to see the bottom.", [cube({ ...seen, bottom: "4" }, { bottom: HL }), label("d", "bottom = 2 × 2 = 4", [0, -1.4, 0])], { yaw: 30, pitch: -45 }),
      step("Top + bottom = 3 + 4 = **7**.\n\n**Answer: option b, 7.**", [cube({ ...seen, bottom: "4" }, { top: HL }), label("s", "3 + 4 = 7", [0, 2.4, 0])], { view: "book" }),
    ],
  };
}

// =============== CBSE Class 4 ===============
{ // 1-09: stairs of 6 blocks; 15 faces seen; 36 − 15 = 21. Answer c (21).
  const GRANITE = "#9ca3af";
  const cells: Vec3[] = [];
  for (let k = 0; k < 3; k++) cells.push([0, k, -k * 0.5], [1, k, -k * 0.5]);
  const cs = cells.map(([x, y, z]): CubeObj => ({ id: `s${x}_${y}`, kind: "cube", pos: [x, y, z], color: GRANITE }));
  const left = Object.fromEntries(cells.filter((c) => c[0] === 0).map((c) => [c.join(","), ["front", "top"] as FaceName[]]));
  const right = Object.fromEntries(cells.filter((c) => c[0] === 1).map((c) => [c.join(","), ["front", "top", "right"] as FaceName[]]));
  V["CBSE-4-CT-01-09"] = {
    title: "Hidden faces of the stairs",
    steps: [
      step("The stairs are built from **6 cube blocks**: 2 blocks on each of the 3 steps.", cs, { view: "book" }),
      step("Pull the blocks apart. 6 blocks × 6 faces = **36 faces** in all.", [...cs.map((c) => ({ ...c, pos: c.pos.map((v) => v * 1.6) as Vec3 })), label("t", "6 × 6 = 36", [0.8, 4.8, -1])], { view: "book" }),
      step("Put them back. Each block in the **left** column shows only its **front and top**: 2 faces × 3 blocks = **6**.", lightFaces(cs, left), { view: "book" }),
      step("Each block in the **right** column also shows its **right side**: 3 faces × 3 blocks = **9**.", lightFaces(cs, right), { view: "book" }),
      step("Faces we can see = 6 + 9 = **15**.", [...lightFaces(cs, { ...left, ...right }), label("v", "6 + 9 = 15", [1, 3.9, -0.5])], { view: "book" }),
      step("Faces we cannot see = 36 − 15 = **21**.\n\n**Answer: option c, 21.**", [...cs, label("h", "36 − 15 = 21", [1, 3.9, -0.5])], { yaw: 215, pitch: 20 }),
    ],
  };
}
{ // 6-10: cut a cube in half; 2 faces of each half keep the perimeter. Answer b (2).
  const half = (id: string, y: number, faces?: Partial<Record<FaceName, string>>): Obj => ({ id, kind: "cube", pos: [-1, y, -1], size: [2, 1, 2], color: "#ffffff", faces: { right: "#d1d5db", ...faces } });
  const cut: Obj[] = [{ id: "c1", kind: "line", points: [[-1, 1, 1.01], [1, 1, 1.01]], color: "#e11d48", dashed: true }, { id: "c2", kind: "line", points: [[1.01, 1, 1], [1.01, 1, -1]], color: "#e11d48", dashed: true }];
  const sides = { front: "#fecaca", right: "#fecaca", left: "#fecaca", back: "#fecaca" };
  V["CBSE-4-CT-06-10"] = {
    title: "Cutting a cube in half",
    steps: [
      step("A cube is cut along the red dotted line, exactly **halfway up**.", [half("top", 1), half("low", 0), ...cut], { view: "book" }),
      step("Pull the two halves apart. Each half is as **long** and as **wide** as the cube, but only **half as tall**.", [half("top", 1.8), half("low", 0)], { view: "book" }),
      step("Every face of the cube was a square. If its side is **a**, its perimeter is a + a + a + a = **4a**.", [half("top", 1.8), half("low", 0), label("a", "side = a", [0, 3.2, 1.2])], { view: "book" }),
      step("In each half, the old top (or bottom) face and the **new cut face** are still **a × a squares**: perimeter **4a**, the same as before.", [half("top", 1.8, { top: HL, bottom: HL }), half("low", 0, { top: HL, bottom: HL })], { yaw: 30, pitch: 40 }),
      step("The 4 side faces are now **a × a/2 rectangles**: perimeter a + a/2 + a + a/2 = **3a**, which is smaller.", [half("top", 1.8, sides), half("low", 0, sides)], { view: "book" }),
      step("So **2 faces** of each half keep the same perimeter.\n\n**Answer: option b, 2.**", [half("top", 1.8, { top: HL, bottom: HL }), half("low", 0, { top: HL, bottom: HL })], { yaw: 30, pitch: 40 }),
    ],
  };
}

// =============== CBSE Class 7 · Parallel and Intersecting Lines ===============
{ // 5-02: edges parallel to the red edge: 3 in the cube + 4 in the cuboid. Answer c (7).
  const cube: Obj = { id: "cube", kind: "cube", pos: [0, 1, 0], size: [1.4, 1.4, 1.4], color: "#ffffff", faces: { right: "#e5e7eb" } };
  const tall: Obj = { id: "tall", kind: "cube", pos: [1.4, 0, 0.2], size: [1.2, 3.6, 1], color: "#ffffff", faces: { right: "#e5e7eb" } };
  const red = edge("red", [0, 2.4, 1.4], [1.4, 2.4, 1.4], "#e11d48", 0.06);
  const inCube = [edge("p1", [0, 2.4, 0], [1.4, 2.4, 0], "#f59e0b"), edge("p2", [0, 1, 1.4], [1.4, 1, 1.4], "#f59e0b"), edge("p3", [0, 1, 0], [1.4, 1, 0], "#f59e0b")];
  const inTall = ([[0, 0.2], [0, 1.2], [3.6, 0.2], [3.6, 1.2]] as const).map(([y, z], i) => edge(`q${i}`, [1.4, y, z], [2.6, y, z], "#16a34a"));
  V["CBSE-7-CT-05-02"] = {
    title: "Edges parallel to the red edge",
    steps: [
      step("A cube is joined to a tall cuboid. The **red edge** is the top front edge of the cube; it runs from **left to right**.", [cube, tall, red], { view: "book" }),
      step("**Parallel** edges run in the same direction and never meet. So look for every edge that runs **left to right**.", [cube, tall, red, { id: "ar", kind: "arrow", from: [-0.6, 2.8, 1.4], to: [2.9, 2.8, 1.4], color: "#e11d48" }], { view: "book" }),
      step("The **cube** has 4 such edges: the red one and **3 more** (orange): the top back edge and the two bottom edges.", [cube, tall, red, ...inCube], { yaw: 30, pitch: 28 }),
      step("The **cuboid** has **4** such edges (green): 2 along its top and 2 along its bottom.", [cube, tall, red, ...inCube, ...inTall], { yaw: 40, pitch: 30 }),
      step("Edges parallel to the red edge = 3 + 4 = **7**.\n\n**Answer: option c, 7.**", [cube, tall, red, ...inCube, ...inTall, label("t", "3 + 4 = 7", [1.3, 4.4, 0.6])], { view: "book" }),
    ],
  };
}
{ // 5-03: step solid (L-shaped side face on the right, as in the picture): 3 + 3 + 1 = 7 pairs. Answer b (7).
  const book = { front: "#ef4444", back: "#ef4444", top: "#4ade80", bottom: "#4ade80", right: "#3a7d80", left: "#3a7d80" };
  const L = (shade: Partial<Record<FaceName, string>> = book): Obj => ({ id: "L", kind: "solid", shape: "lshape", pos: [0, 0, 0], size: [2, 2, 1.4], rot: [0, 90, 0], color: "#e2e8f0", shade });
  const dim = { front: "#e2e8f0", back: "#e2e8f0", top: "#e2e8f0", bottom: "#e2e8f0", right: "#e2e8f0", left: "#e2e8f0" };
  V["CBSE-7-CT-05-03"] = {
    title: "Pairs of parallel faces",
    steps: [
      step("This solid has **8 flat faces**. Two faces are **parallel** when they face exactly the same way or exactly opposite ways, like a floor and a ceiling.", [L()], { view: "book" }),
      step("Faces that stand upright and face **front or back** (yellow): the front, the upright face of the step and the back. Any two of them are parallel: (1, 2), (1, 3), (2, 3) — **3 pairs**.", [L({ ...dim, front: HL, back: HL }), label("1", "1", [0, 1, 1.2]), label("2", "2", [0, 1.5, 0.2]), label("3", "3", [0, 0.5, -1.2])], { yaw: 25, pitch: 25 }),
      step("Faces that **lie flat** (yellow): the top, the step and the bottom. Again **3 pairs**.", [L({ ...dim, top: HL, bottom: HL }), label("4", "4", [0, 2.25, 0.5]), label("5", "5", [0, 1.25, -0.5]), label("6", "6", [0, -0.3, 0])], { yaw: 35, pitch: 40 }),
      step("The two **L-shaped side faces** (yellow) face opposite ways: **1 pair**.", [L({ ...dim, right: HL, left: HL }), label("7", "7", [0.95, 1, 0]), label("8", "8", [-0.95, 1, 0])], { yaw: 70, pitch: 20 }),
      step("Pairs of parallel faces = 3 + 3 + 1 = **7**.\n\n**Answer: option b, 7.**", [L(), label("t", "3 + 3 + 1 = 7", [0, 2.9, 0])], { view: "book" }),
    ],
  };
}

// =============== Nets ===============
export function netVisual(title: string, cells: Record<string, string>, root: string, intro: string, order: [string[], string][], answer: [string, string], final: string, ans: string): Visual {
  const done = new Set<string>();
  const steps = [step(intro, cubeNet(cells, root, () => 0), { yaw: 0, pitch: 72 })];
  order.forEach(([group, text], k) => {
    group.forEach((g) => done.add(g));
    steps.push(step(text, cubeNet(cells, root, (n) => (done.has(n) ? 1 : 0)), { yaw: 30 + k * 12, pitch: 45 }));
  });
  steps.push(step(final, cubeNet(cells, root, () => 1, { highlight: answer }), { yaw: 40, pitch: 35 }));
  steps.push(step(`Open it again: the two red faces are **never next to each other** in the net — opposite faces never touch.\n\n**Answer: ${ans}.**`, cubeNet(cells, root, () => 0, { highlight: answer }), { yaw: 0, pitch: 72 }));
  return { title, steps };
}
V["HB-5-CT-07-15"] = netVisual("Folding the net", { "1,0": "A", "0,1": "B", "1,1": "C", "2,1": "D", "3,1": "E", "1,2": "F" }, "C",
  "A **net** is a flat shape that folds into a cube. Keep **C** on the floor: it will be the bottom of the cube.",
  [[["B", "D"], "Fold **B** and **D** up. They stand on the left and right of C, facing each other."], [["A", "F"], "Fold **A** and **F** up at the back and the front."], [["E"], "**E** is joined to D. It folds over the top like a lid."]],
  ["A", "F"], "The cube is closed. **A** is at the back and **F** is at the front: they are **opposite** faces.", "option b, F");
V["CBSE-5-CT-07-08"] = netVisual("Folding the net", { "2,0": "3", "0,1": "2", "1,1": "1", "2,1": "4", "3,1": "5", "1,2": "6" }, "1",
  "A **net** is a flat shape that folds into a cube. Keep face **1** on the floor.",
  [[["2", "4"], "Fold **2** and **4** up on either side of 1: they face each other, so **2 and 4 are opposite**."], [["6"], "Fold **6** up at the front."], [["3"], "**3** is joined to 4. It folds over to the back, so **3 and 6 are opposite**."], [["5"], "**5** is joined to 4 too. It closes the top of the cube."]],
  ["1", "5"], "Face **5** is the lid on top and face **1** is on the floor: **1 and 5 are opposite**.", "option d, 1 and 5");

// =============== Folding and punching ===============
function sheet(id: string, extra: Partial<PanelObj>): PanelObj {
  return { id, kind: "panel", w: 1, h: 1, color: "#dbeafe", back: "#bfdbfe", grid: false, ...extra } as PanelObj;
}
{ // 14-15: paper folded at its left edge, 2 holes → 4 holes. Answer c (4).
  const base = sheet("R", { w: 2, h: 3, holes: [[1, 0.9], [1, 2.1]] });
  const flap = (angle: number) => sheet("L", { parent: "R", at: [0, 0, 0], axis: "z", angle, x0: -2, w: 2, h: 3, lift: -0.04, holes: [[1, 0.9], [1, 2.1]] });
  const foldLine = edge("fold", [0, 0.03, 0], [0, 0.03, 3], "#e11d48");
  V["HB-3-CT-14-15"] = {
    title: "Unfolding the paper",
    steps: [
      step("The paper is folded along its **left edge** (red), so it has **2 layers**. 2 holes are punched.", [base, flap(-180), foldLine], { yaw: 0, pitch: 72 }),
      step("Look from the side: each hole goes through **both layers**, the top one and the one underneath.", [base, flap(-160), foldLine], { yaw: 25, pitch: 25 }),
      step("Now open the fold. The bottom layer swings out to the left…", [base, flap(-80), foldLine], { yaw: 15, pitch: 45 }),
      step("…and its holes appear on the other side of the fold, at the **same distance** from it, like a **mirror image**.", [base, flap(0), foldLine], { yaw: 0, pitch: 78 }),
      step("2 holes × 2 layers = **4 holes**.\n\n**Answer: option c, 4.**", [base, flap(0), foldLine, label("t", "2 × 2 = 4 holes", [0, 0.5, -0.6])], { yaw: 0, pitch: 78 }),
    ],
  };
}
{ // 11-1: 4 × 4 paper folded in half, 2 holes punched → option b.
  const base = sheet("B", { w: 2, h: 4, holes: [[0.5, 1.5], [1.5, 3.5]], grid: true });
  const flap = (angle: number) => sheet("F", { parent: "B", at: [2, 0, 0], axis: "z", angle, x0: 0, w: 2, h: 4, lift: -0.04, holes: [[1.5, 1.5], [0.5, 3.5]], grid: true });
  const foldLine = edge("fold", [2, 0.03, 0], [2, 0.03, 4], "#e11d48");
  V["HB-4-CT-11-1"] = {
    title: "Unfolding the punched paper",
    steps: [
      step("The square paper (4 × 4 squares) is folded in half along the red line and 2 holes are punched: one in the **2nd row, 1st column** and one in the **4th row, 2nd column**.", [base, flap(180), foldLine], { yaw: 0, pitch: 75 }),
      step("Each hole goes through **both halves** of the folded paper.", [base, flap(150), foldLine], { yaw: 25, pitch: 30 }),
      step("Open the paper slowly…", [base, flap(80), foldLine], { yaw: 20, pitch: 45 }),
      step("…every hole is copied on the other half, the **same number of squares from the fold**: the hole next to the fold stays next to it, the hole at the edge goes to the other edge.", [base, flap(0), foldLine], { yaw: 0, pitch: 80 }),
      step("The opened paper has 4 holes: in row 2 at both **outer** columns, and in row 4 at both columns **next to the fold**. That is picture **b**.\n\n**Answer: option b.**", [base, flap(0), foldLine], { yaw: 0, pitch: 80 }),
    ],
  };
}
{ // 10-17: folded twice, one hole → 4 corners. Answer c.
  const p = (id: string, extra: Partial<PanelObj>) => sheet(id, { w: 2, h: 2, color: "#fef3c7", back: "#fde68a", grid: true, ...extra });
  const quad = (tr: number, bot: number): Obj[] => [
    p("TL", { holes: [[0.5, 0.5]] }),
    p("TR", { parent: "TL", at: [2, 0, 0], axis: "z", angle: tr, lift: -0.04, holes: [[1.5, 0.5]] }),
    p("BL", { parent: "TL", at: [0, 0, 2], axis: "x", angle: -bot, lift: -0.08, holes: [[0.5, 1.5]] }),
    p("BR", { parent: "TR", at: [0, 0, 2], axis: "x", angle: bot, lift: 0.12, holes: [[1.5, 1.5]] }),
  ];
  V["HB-5-CT-10-17"] = {
    title: "Two folds, one hole",
    steps: [
      step("The paper was folded in half **twice**, so this small square has **4 layers**. One hole is punched in the corner, through all 4 layers. The folds are the right edge and the bottom edge.", quad(180, 180), { yaw: 0, pitch: 72 }),
      step("Undo the **second fold** (the bottom edge). The hole is copied across that fold line…", quad(180, 70), { yaw: 25, pitch: 40 }),
      step("…so now there are **2 holes**, mirror images of each other across the fold.", quad(180, 0), { yaw: 0, pitch: 76 }),
      step("Undo the **first fold** (the right edge). Both holes are copied again across this fold line…", quad(70, 0), { yaw: 30, pitch: 40 }),
      step("…giving **4 holes**, one in each corner of the paper. That is picture **c**.\n\n**Answer: option c.**", quad(0, 0), { yaw: 0, pitch: 80 }),
    ],
  };
}

// =============== Mirrors ===============
{ // 14-6: FAIR in a mirror → picture a.
  const word = (id: string, x: number, flipX = 1, glow = false): Obj => ({ id, kind: "card", pos: [x, 1, 0], w: 2.4, h: 1, text: "FAIR", flipX, glow });
  const mirror: Obj = { id: "mirror", kind: "plane", pos: [0, 1, 0], rot: [0, 90, 0], w: 1.6, h: 1.6, color: "#60a5fa" };
  V["HB-3-CT-14-6"] = {
    title: "The word in a mirror",
    steps: [
      step("The word **FAIR** stands next to a mirror on its **right**.", [word("w", -1.5), mirror], { view: "front", zoom: 1.3 }),
      step("In a mirror, **left and right swap**; top and bottom stay where they are. Watch the word flip across the mirror.", [word("w", -1.5), mirror, word("img", 0.2, 0.2)], { yaw: 30, pitch: 15 }),
      step("The letter nearest the mirror (**R**) is nearest in the image too, so the image starts with **R** and ends with **F**.", [word("w", -1.5), mirror, word("img", 1.5, -1)], { view: "front", zoom: 1.3 }),
      step("Each letter also **faces the other way**: F, R and the curve of R point left instead of right.", [word("w", -1.5), mirror, word("img", 1.5, -1, true)], { view: "front", zoom: 1.6 }),
      step("This matches picture **a**.\n\n**Answer: option a.**", [word("w", -1.5), mirror, word("img", 1.5, -1, true)], { view: "front", zoom: 1.3 }),
    ],
  };
}
{ // 10-13: reflect in a vertical line, then a horizontal line = half turn → picture d.
  const P = ["#..", "##.", "#.#"];
  const card = (id: string, pos: Vec3, flipX = 1, flipY = 1, glow = false, spin = 0): Obj => ({ id, kind: "card", pos, w: 1.5, h: 1.5, pixels: P, flipX, flipY, glow, spin });
  const ab: Obj = { id: "AB", kind: "plane", pos: [1.1, 1.8, 0], rot: [0, 90, 0], w: 1, h: 1.9, color: "#f87171" };
  const cd: Obj = { id: "CD", kind: "plane", pos: [1.8, 0.75, 0], rot: [90, 0, 0], w: 3.4, h: 1, color: "#60a5fa" };
  const p0 = card("p", [0, 1.8, 0]);
  V["HB-5-CT-10-13"] = {
    title: "Two mirrors",
    steps: [
      step("Picture **P** with the mirror line **AB** (red) on its right.", [p0, ab], { view: "front" }),
      step("Reflect P in **AB**: left and right swap. The black column on the left of P moves to the **right**.", [p0, ab, card("m1", [2.2, 1.8, 0], -1)], { view: "front" }),
      step("Now reflect this new picture in **CD** (blue), which lies below it: **top and bottom swap**.", [p0, ab, card("m1", [2.2, 1.8, 0], -1), cd, card("m2", [2.2, -0.3, 0], -1, -1), { ...card("turn", [0, -0.3, 0]), opacity: 0 } as Obj], { view: "front" }),
      step("Swapping left–right **and** top–bottom is the same as turning P **half way round**. Watch P turn…", [p0, ab, cd, card("m2", [2.2, -0.3, 0], -1, -1), card("turn", [0, -0.3, 0], 1, 1, false, 180)], { view: "front" }),
      step("…the turned P matches the final picture. That is picture **d**.\n\n**Answer: option d.**", [p0, ab, cd, card("m2", [2.2, -0.3, 0], -1, -1, true), card("turn", [0, -0.3, 0], 1, 1, true, 180)], { view: "front" }),
    ],
  };
}

// =============== Turns ===============
{
  const flag = (spin: number, glow = false): Obj => ({ id: "flag", kind: "card", pos: [0, 1.2, 0], w: 2, h: 2, flag: true, spin, glow });
  const ghost: Obj = { id: "g", kind: "card", pos: [0, 1.2, -0.05], w: 2, h: 2, flag: true, opacity: 0.25 };
  V["HB-3-CT-05-6"] = { // half turn → picture b
    title: "A half turn",
    steps: [
      step("The flag stands upright: the pole goes **up** and the cloth is at the **top right**.", [flag(0)], { view: "front", zoom: 1.2 }),
      step("A **half turn** is two quarter turns. Turn the flag a **quarter** of the way round: the pole now lies flat.", [ghost, flag(90)], { view: "front", zoom: 1.2 }),
      step("Turn it one more quarter: the flag is now **upside down**. The top has gone to the bottom and the cloth points **left**.", [ghost, flag(180, true)], { view: "front", zoom: 1.2 }),
      step("This matches picture **b**.\n\n**Answer: option b.**", [flag(180, true)], { view: "front", zoom: 1.2 }),
    ],
  };
  V["HB-3-CT-14-18"] = { // quarter turn clockwise → picture b
    title: "A quarter turn clockwise",
    steps: [
      step("The flag stands upright: the pole goes **up** and the cloth is at the **top right**.", [flag(0)], { view: "front", zoom: 1.2 }),
      step("**Clockwise** means the way the hands of a clock move. Start turning the flag clockwise…", [ghost, flag(45), { id: "a", kind: "arrow", from: [0.9, 2.6, 0.1], to: [1.9, 1.6, 0.1], color: "#f59e0b" }], { view: "front", zoom: 1.2 }),
      step("…a **quarter turn**: the top of the pole now points **right**, the pole lies flat and the cloth hangs **down**.", [ghost, flag(90, true)], { view: "front", zoom: 1.2 }),
      step("This matches picture **b**.\n\n**Answer: option b.**", [flag(90, true)], { view: "front", zoom: 1.2 }),
    ],
  };
}
{ // 3-9: A turned ¼ clockwise gives B. Answer b.
  const A = ["##.", "#..", "#.#"];
  const B = ["###", "..#", "#.."];
  const card = (id: string, x: number, pixels: string[], spin = 0, glow = false): Obj => ({ id, kind: "card", pos: [x, 1, 0], w: 1.6, h: 1.6, pixels, spin, glow });
  const labels = (a = "A") => [label("la", a, [-1.1, 2.15, 0]), label("lb", "B", [1.1, 2.15, 0])];
  V["HB-5-CT-03-9"] = {
    title: "Which turn?",
    steps: [
      step("Picture **A** on the left and picture **B** on the right. Look for a part that is easy to follow: A has a **black column on the left**; B has a **black row at the top**.", [card("a", -1.1, A), card("b", 1.1, B), ...labels()], { view: "front" }),
      step("Turn A **clockwise** by a quarter turn: the left side goes to the **top**. The black column becomes a black row at the top.", [card("a", -1.1, A, 90), card("b", 1.1, B), ...labels("A, ¼ turn")], { view: "front" }),
      step("Check every square: the turned A matches B exactly. So the turn is a **¼ turn clockwise**.\n\n**Answer: option b.**", [card("a", -1.1, A, 90, true), card("b", 1.1, B, 0, true), ...labels("A, ¼ turn")], { view: "front" }),
    ],
  };
}

export const PILOT = V;
