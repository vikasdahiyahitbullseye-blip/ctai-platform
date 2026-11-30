// Pilot set of step-by-step 3-D explanations (26 questions: cube stacks, solids, dice, nets, folding and punching,
// mirrors and turns), each written from the question's picture and its worked solution.
import type { Obj, PanelObj, Vec3, Visual } from "../../../src/lib/visual3d";
import { cubeNet, cubes, edge, label, patch, shift, step } from "./build";

const GREY = "#9aa3b5";
const WHITE = "#f8fafc";
const V: Record<string, Visual> = {};

// ---------- Class 3 · Toy Joy (solids) ----------
{
  const all: Vec3[] = [[0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0], [0, 1, 1]];
  const bottom = cubes(all.filter((c) => c[1] === 0));
  const top = cubes(all.filter((c) => c[1] === 1), { color: "#a5b4fc" });
  const ghost: Obj = { id: "ghost", kind: "cube", pos: [1, 1, 1], color: "#fde68a", opacity: 0.35, glow: true };
  V["HB-3-CT-02-5"] = {
    title: "How many small cubes?",
    steps: [
      step("This shape is made of small cubes. One corner looks empty.", [...bottom, ...top]),
      step("Imagine the **full** big cube: 2 cubes long, 2 wide and 2 tall. The empty corner is where one cube is missing.", [...bottom, ...top, ghost, label("l8", "2 × 2 × 2 = 8", [1, 2.7, 1])]),
      step("Lift the top layer to count layer by layer: **4** cubes on the bottom, and only **3** on top.", [...bottom, ...shift(top, [0, 1.3, 0]), { ...ghost, pos: [1, 2.3, 1] }, label("b", "4", [2.4, 0.5, 2]), label("t", "3", [2.4, 1.8, 2])]),
      step("Put it back: 8 − 1 = **7** small cubes.", [...bottom, ...top, label("l7", "8 − 1 = 7", [1, 2.7, 1])]),
    ],
  };
}
{
  const tent: Obj = { id: "tent", kind: "solid", shape: "prism", pos: [0, 0, 0], size: [2, 1.6, 3], color: "#4ade80" };
  V["HB-3-CT-02-8"] = {
    title: "Faces of a tent",
    steps: [
      step("The tent is a **triangular prism**. Let's count its flat faces one by one.", [tent]),
      step("Front and back: **2 triangles** (faces 1 and 2).", [tent, label("f1", "1", [0, 0.55, 1.6]), label("f2", "2", [0, 0.55, -1.6])], { yaw: 60, pitch: 20 }),
      step("The two sloping sides are rectangles: faces **3** and **4**.", [tent, label("f1", "1", [0, 0.55, 1.6]), label("f2", "2", [0, 0.55, -1.6]), label("f3", "3", [-0.65, 1, 0]), label("f4", "4", [0.65, 1, 0])], { yaw: 0, pitch: 35 }),
      step("Turn it over: the bottom is a rectangle too, face **5**.", [tent, label("f5", "5", [0, -0.25, 0]), label("f3", "3", [-0.65, 1, 0]), label("f4", "4", [0.65, 1, 0])], { yaw: 30, pitch: -40 }),
      step("2 triangles + 3 rectangles = **5 faces**.", [tent, label("tot", "2 + 3 = 5", [0, 2.3, 0])]),
    ],
  };
}
{
  const pyr: Obj = { id: "pyr", kind: "solid", shape: "pyramid", pos: [0, 0, 0], size: [2, 2, 2], color: "#facc15" };
  const base: Vec3[] = [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1]];
  V["HB-3-CT-02-9"] = {
    title: "Corners of a pyramid",
    steps: [
      step("A corner is a point where edges meet.", [pyr]),
      step("The square base has **4 corners**.", [{ ...pyr, dots: base }, ...base.map((p, i) => label(`b${i}`, String(i + 1), [p[0] * 1.3, -0.2, p[2] * 1.3]))], { yaw: 35, pitch: 45 }),
      step("All the slanting edges meet at **1 corner** at the top.", [{ ...pyr, dots: [...base, [0, 2, 0]] }, ...base.map((p, i) => label(`b${i}`, String(i + 1), [p[0] * 1.3, -0.2, p[2] * 1.3])), label("top", "5", [0, 2.45, 0])]),
      step("4 + 1 = **5 corners**.", [{ ...pyr, dots: [...base, [0, 2, 0]] }, label("tot", "4 + 1 = 5", [0, 2.9, 0])], { yaw: 200, pitch: 30 }),
    ],
  };
}
{
  const cone: Obj = { id: "cone", kind: "solid", shape: "cone", pos: [0, 0, 0], size: [1.8, 2.4, 1.8], color: "#f472b6" };
  const wall: Obj = { id: "wall", kind: "plane", pos: [-2.2, 1.3, 0], rot: [0, 90, 0], w: 3.4, h: 2.8, color: "#cbd5e1" };
  const shadow: Obj = { id: "shadow", kind: "solid", shape: "prism", pos: [-2.15, 0, 0], size: [1.8, 2.4, 0.02], rot: [0, 90, 0], color: "#334155", opacity: 0.75 };
  V["HB-3-CT-02-14"] = {
    title: "The shadow of a cone",
    steps: [
      step("A party cap is a **cone**: a round base and a point on top.", [cone]),
      step("A light shines from the side onto the wall.", [cone, wall, { id: "ray", kind: "arrow", from: [3, 1.2, 0], to: [1.1, 1.2, 0], color: "#f59e0b" }]),
      step("The shadow has the shape we see **from the side**: a straight base and two slanting sides meeting at a point.", [cone, wall, shadow, { id: "ray", kind: "arrow", from: [3, 1.2, 0], to: [1.1, 1.2, 0], color: "#f59e0b" }]),
      step("Look from the side yourself: the cone looks like a **triangle**. So the shadow is a triangle.", [cone, wall, shadow], { view: "right" }),
    ],
  };
}
{
  const die = (faces: Record<string, number>): Obj => ({ id: "die", kind: "die", pos: [0, 0, 0], size: 1.6, faces });
  V["HB-3-CT-02-16"] = {
    title: "The bottom of the dice",
    steps: [
      step("We can see 2 on top, 3 at the front and 1 on the right.", [die({ top: 2, front: 3, right: 1 })]),
      step("On every dice, **opposite faces add up to 7**: 1 and 6, 2 and 5, 3 and 4.", [die({ top: 2, front: 3, right: 1 }), label("r", "opposite faces: total 7", [0.8, 2.4, 0.8])]),
      step("The bottom is opposite the top. Top is 2, so the bottom is 7 − 2 = **5**.", [die({ top: 2, front: 3, right: 1, bottom: 5 }), label("r", "7 − 2 = 5", [0.8, -0.6, 0.8])], { yaw: 30, pitch: -45 }),
    ],
  };
}
{
  const body: Obj = { id: "body", kind: "cube", pos: [-1, 0, -1], size: [2, 2, 2], color: "#fb923c" };
  const roof: Obj = { id: "roof", kind: "solid", shape: "pyramid", pos: [0, 2, 0], size: [2, 1.5, 2], color: "#ef4444" };
  V["HB-3-CT-02-18"] = {
    title: "Faces we can see",
    steps: [
      step("The toy house is a **cube** with a **pyramid** on top.", [body, roof]),
      step("Lift the roof: the pyramid's square base and the cube's top touch each other, so **neither can be seen**. The cube's bottom is on the floor.", [body, { ...roof, pos: [0, 3.2, 0] }, label("h", "hidden", [0, 2.6, 1.4])]),
      step("Walk all the way round: the cube shows **4 side faces**.", [{ ...body, glow: true }, roof], { yaw: 215, pitch: 25 }),
      step("The roof shows **4 triangle faces**.", [body, { ...roof, glow: true }], { yaw: 120, pitch: 35 }),
      step("4 + 4 = **8 faces** can be seen.", [body, roof, label("t", "4 + 4 = 8", [0, 4.2, 0])]),
    ],
  };
}

// ---------- Class 4 · Shapes Around Us ----------
{
  const cells: Vec3[] = [[0, 0, 1], [0, 1, 1], [1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 2, 0]];
  const cs = cubes(cells, { color: "#e0e7ff" });
  const apart = cs.map((c) => ({ ...c, pos: c.pos.map((v) => v * 1.7) as Vec3 }));
  V["HB-4-CT-01-17"] = {
    title: "Faces that cannot be seen",
    steps: [
      step("The stack has **6 cubes**: a column of 2 at the front left, 1 at the front right and a column of 3 behind it.", cs),
      step("Pull the cubes apart: 6 cubes × 6 faces = **36 faces** in all.", [...apart, label("t", "6 × 6 = 36", [1.5, 4.8, 1])]),
      step("From the front, top and right we can see **12 faces**.", [...patch(cs, { glow: true }), label("s", "12 can be seen", [1, 3.8, 1])]),
      step("Look from behind: all these faces are hidden. 36 − 12 = **24** faces cannot be seen.", [...cs, label("h", "36 − 12 = 24", [1, 3.8, 0])], { yaw: 215, pitch: 25 }),
    ],
  };
}

// ---------- Class 6 · Perimeter and Area (blocks of 4 cubes) ----------
function blockSteps(grey: Vec3[], white: Vec3[], verdicts: Record<"top" | "front" | "right" | "back" | "left" | "bottom", string>, answer: string): Visual["steps"] {
  const cs = [...cubes(grey, { color: GREY }), ...cubes(white, { color: WHITE })];
  return [
    step("The block is made of 4 small cubes, 2 grey and 2 white. Let's look at each of its 6 faces.", cs),
    step(`**Top:** ${verdicts.top}`, cs, { view: "top" }),
    step(`**Front:** ${verdicts.front}`, cs, { view: "front" }),
    step(`**Right:** ${verdicts.right}`, cs, { view: "right" }),
    step(`**Back:** ${verdicts.back}`, cs, { view: "back" }),
    step(`**Left:** ${verdicts.left}`, cs, { view: "left" }),
    step(`**Bottom:** ${verdicts.bottom}`, cs, { yaw: 20, pitch: -80 }),
    step(answer, cs),
  ];
}
V["HB-6-CT-06-5"] = {
  title: "Grey and white on every face",
  steps: blockSteps([[0, 0, 0], [1, 0, 1]], [[1, 0, 0], [0, 0, 1]], {
    top: "2 grey + 2 white — equal ✓", front: "1 white + 1 grey — equal ✓", right: "1 grey + 1 white — equal ✓",
    back: "1 white + 1 grey — equal ✓", left: "1 grey + 1 white — equal ✓", bottom: "2 grey + 2 white — equal ✓",
  }, "With the grey cubes on a diagonal, **all 6 faces** have equal grey and white areas."),
};
V["HB-6-CT-06-6"] = {
  title: "Grey and white on every face",
  steps: blockSteps([[0, 0, 0], [1, 0, 0]], [[0, 0, 1], [1, 0, 1]], {
    top: "2 grey + 2 white — equal ✓", front: "both white — not equal ✗", right: "1 grey + 1 white — equal ✓",
    back: "both grey — not equal ✗", left: "1 grey + 1 white — equal ✓", bottom: "2 grey + 2 white — equal ✓",
  }, "Front and back are not equal, the other **4 faces** are."),
};
V["CBSE-6-CT-06-03"] = {
  title: "Grey and white on every face",
  steps: blockSteps([[0, 0, 0], [1, 0, 0]], [[0, 1, 0], [1, 1, 0]], {
    top: "all white — not equal ✗", front: "2 white on top, 2 grey below — equal ✓", right: "1 white + 1 grey — equal ✓",
    back: "the same as the front — equal ✓", left: "1 white + 1 grey — equal ✓", bottom: "all grey — not equal ✗",
  }, "Top and bottom are not equal; front, back, left and right are: **4 faces**."),
};

// ---------- CBSE Class 3 ----------
{
  const L: Obj = { id: "L", kind: "solid", shape: "lshape", pos: [0, 0, 0], size: [2, 2, 1.4], color: "#e2e8f0" };
  const front = [label("1", "1", [-0.5, 0.6, 0.8]), label("2", "2", [-0.5, 2.15, 0]), label("3", "3", [0.12, 1.5, 0]), label("4", "4", [0.5, 1.12, 0]), label("5", "5", [1.15, 0.5, 0])];
  V["CBSE-3-CT-02-02"] = {
    title: "Faces of a step shape",
    steps: [
      step("Count the flat faces of this solid one by one.", [L]),
      step("From the front we can see **5 faces**.", [L, ...front]),
      step("Turn it round: the left side (**6**) and the back (**7**).", [L, label("6", "6", [-1.15, 1, 0]), label("7", "7", [-0.5, 0.6, -0.8])], { yaw: 225, pitch: 25 }),
      step("And underneath: the bottom (**8**).", [L, label("8", "8", [0, -0.3, 0])], { yaw: 20, pitch: -50 }),
      step("5 + 3 = **8 faces**.", [L, ...front, label("t", "8 faces", [0, 2.9, 0])]),
    ],
  };
}
{
  const cube = (faceText: Record<string, string>, glow = false): Obj => ({ id: "cube", kind: "cube", pos: [-0.8, 0, -0.8], size: [1.6, 1.6, 1.6], color: WHITE, faceText, glow });
  V["CBSE-3-CT-08-08"] = {
    title: "Top and bottom of the cube",
    steps: [
      step("We can see 3 on top, 2 at the front and 1 on the right.", [cube({ top: "3", front: "2", right: "1" })]),
      step("The bottom is **double the front**: 2 × 2 = **4**.", [cube({ top: "3", front: "2", right: "1", bottom: "4" }), label("d", "bottom = 2 × 2 = 4", [2.2, 0.4, 0])], { yaw: 25, pitch: -45 }),
      step("Top + bottom = 3 + 4 = **7**.", [cube({ top: "3", front: "2", right: "1", bottom: "4" }), label("s", "3 + 4 = 7", [0, 2.3, 0])], { yaw: 35, pitch: 10 }),
    ],
  };
}

// ---------- CBSE Class 4 ----------
{
  const pairs: Vec3[] = [];
  for (let k = 0; k < 3; k++) pairs.push([0, k, -k * 0.5], [1, k, -k * 0.5]);
  const cs = pairs.map(([x, y, z], i): Obj => ({ id: `s${i}`, kind: "cube", pos: [x, y, z], color: "#cbd5e1" }));
  V["CBSE-4-CT-01-09"] = {
    title: "Hidden faces of the stairs",
    steps: [
      step("The stairs are made of **6 cube blocks**, 2 on each step.", cs),
      step("6 blocks × 6 faces = **36 faces** in all.", [...cs.map((c) => ({ ...c, pos: (c as { pos: Vec3 }).pos.map((v) => v * 1.6) as Vec3 })), label("t", "6 × 6 = 36", [0.8, 4.6, -1])]),
      step("Count the faces we can see: the 3 left blocks show 2 faces each and the 3 right blocks show 3 each: 6 + 9 = **15**.", [...patch(cs, { glow: true }), label("v", "6 + 9 = 15", [1, 3.8, 0])]),
      step("Hidden faces: 36 − 15 = **21**.", [...cs, label("h", "36 − 15 = 21", [1, 3.8, 0])], { yaw: 215, pitch: 20 }),
    ],
  };
}
{
  const whole: Obj = { id: "top", kind: "cube", pos: [-1, 1, -1], size: [2, 1, 2], color: WHITE };
  const low: Obj = { id: "low", kind: "cube", pos: [-1, 0, -1], size: [2, 1, 2], color: WHITE };
  const cut = (y: number): Obj[] => [edge("c1", [-1, y, 1.01], [1, y, 1.01]), edge("c2", [1.01, y, 1], [1.01, y, -1])];
  V["CBSE-4-CT-06-10"] = {
    title: "Cutting a cube in half",
    steps: [
      step("A cube is cut along the red line, halfway up.", [whole, low, ...cut(1)]),
      step("Pull the halves apart. Each half is 2 long, 2 wide but only **1** tall.", [{ ...whole, pos: [-1, 1.8, -1] }, low]),
      step("The old top face is still a 2 × 2 square, and the **new cut face** is a 2 × 2 square too: same perimeter as before.", [{ ...whole, pos: [-1, 1.8, -1], faces: { top: "#fde047", bottom: "#fde047" } }, { ...low, faces: { top: "#fde047", bottom: "#fde047" } }], { yaw: 35, pitch: 40 }),
      step("The 4 side faces are now 2 × 1 rectangles: their perimeter is smaller. So **2 faces** of each half keep the same perimeter.", [{ ...whole, pos: [-1, 1.8, -1], faces: { front: "#fecaca", right: "#fecaca", left: "#fecaca", back: "#fecaca" } }, { ...low, faces: { front: "#fecaca", right: "#fecaca", left: "#fecaca", back: "#fecaca" } }]),
    ],
  };
}

// ---------- CBSE Class 7 · Parallel and Intersecting Lines ----------
{
  const cube: Obj = { id: "cube", kind: "cube", pos: [0, 1, 0], size: [1.4, 1.4, 1.4], color: WHITE };
  const tall: Obj = { id: "tall", kind: "cube", pos: [1.4, 0, 0.2], size: [1.2, 3.6, 1], color: WHITE };
  const red = edge("red", [0, 2.4, 1.4], [1.4, 2.4, 1.4], "#e11d48", 0.06);
  const inCube = [edge("p1", [0, 2.4, 0], [1.4, 2.4, 0], "#f59e0b"), edge("p2", [0, 1, 1.4], [1.4, 1, 1.4], "#f59e0b"), edge("p3", [0, 1, 0], [1.4, 1, 0], "#f59e0b")];
  const inTall = ([[0, 0.2], [0, 1.2], [3.6, 0.2], [3.6, 1.2]] as const).map(([y, z], i) => edge(`q${i}`, [1.4, y, z], [2.6, y, z], "#16a34a"));
  V["CBSE-7-CT-05-02"] = {
    title: "Edges parallel to the red edge",
    steps: [
      step("A cube is joined to a tall cuboid. The red edge runs **left to right**.", [cube, tall, red]),
      step("In the **cube**, 3 other edges run left to right (orange).", [cube, tall, red, ...inCube], { yaw: 25, pitch: 25 }),
      step("In the **cuboid**, 4 edges run left to right (green).", [cube, tall, red, ...inCube, ...inTall], { yaw: 40, pitch: 30 }),
      step("3 + 4 = **7 edges** are parallel to the red edge.", [cube, tall, red, ...inCube, ...inTall, label("t", "3 + 4 = 7", [1.3, 4.4, 0.6])]),
    ],
  };
}
{
  const L: Obj = { id: "L", kind: "solid", shape: "lshape", pos: [0, 0, 0], size: [2, 2, 1.4], color: "#e2e8f0" };
  const xs: Obj[] = [
    { id: "x1", kind: "plane", pos: [-1, 1, 0], rot: [0, 90, 0], w: 1.4, h: 2, color: "#f87171" },
    { id: "x2", kind: "plane", pos: [0, 1.5, 0], rot: [0, 90, 0], w: 1.4, h: 1, color: "#f87171" },
    { id: "x3", kind: "plane", pos: [1, 0.5, 0], rot: [0, 90, 0], w: 1.4, h: 1, color: "#f87171" },
  ];
  const ys: Obj[] = [
    { id: "y1", kind: "plane", pos: [0, 0, 0], rot: [90, 0, 0], w: 2, h: 1.4, color: "#4ade80" },
    { id: "y2", kind: "plane", pos: [0.5, 1, 0], rot: [90, 0, 0], w: 1, h: 1.4, color: "#4ade80" },
    { id: "y3", kind: "plane", pos: [-0.5, 2, 0], rot: [90, 0, 0], w: 1, h: 1.4, color: "#4ade80" },
  ];
  V["CBSE-7-CT-05-03"] = {
    title: "Pairs of parallel faces",
    steps: [
      step("This step-shaped solid has 8 faces. Group the faces that face the same way.", [L]),
      step("**3 faces stand upright, facing sideways** (red). Any two of them are parallel: 3 pairs.", [L, ...xs], { yaw: 60, pitch: 20 }),
      step("**3 faces lie flat** (green): the bottom, the step and the top. Again 3 pairs.", [L, ...ys], { yaw: 35, pitch: 35 }),
      step("The **front and back** faces are the last pair: 1 pair.", [L, label("f", "front", [-0.4, 0.7, 0.85]), label("b", "back", [-0.4, 0.7, -0.85])], { yaw: 70, pitch: 15 }),
      step("3 + 3 + 1 = **7 pairs** of parallel faces.", [L, ...xs, ...ys, label("t", "3 + 3 + 1 = 7", [0, 2.9, 0])]),
    ],
  };
}

// ---------- Nets ----------
function netVisual(title: string, cells: Record<string, string>, root: string, order: string[][], texts: string[], answer: [string, string], final: string): Visual {
  const done = new Set<string>();
  const steps = [step(texts[0], cubeNet(cells, root, () => 0), { yaw: 0, pitch: 70 })];
  order.forEach((group, k) => {
    group.forEach((g) => done.add(g));
    steps.push(step(texts[k + 1], cubeNet(cells, root, (n) => (done.has(n) ? 1 : 0)), { yaw: 30 + k * 15, pitch: 50 }));
  });
  steps.push(step(final, cubeNet(cells, root, () => 1, { highlight: answer }), { yaw: 40, pitch: 35 }));
  steps.push(step("Open it again to check: the two faces are never next to each other.", cubeNet(cells, root, () => 0, { highlight: answer }), { yaw: 0, pitch: 70 }));
  return { title, steps };
}
V["HB-5-CT-07-15"] = netVisual("Folding the net", { "1,0": "A", "0,1": "B", "1,1": "C", "2,1": "D", "3,1": "E", "1,2": "F" }, "C",
  [["B", "D"], ["A", "F"], ["E"]],
  ["Keep **C** on the floor and fold the other faces up.", "B and D fold up on the left and right of C.", "A and F fold up at the back and the front.", "E folds over the top like a lid."],
  ["A", "F"], "Now look: **A** is at the back and **F** at the front — opposite faces. So F is opposite A.");
V["CBSE-5-CT-07-08"] = netVisual("Folding the net", { "2,0": "3", "0,1": "2", "1,1": "1", "2,1": "4", "3,1": "5", "1,2": "6" }, "1",
  [["2", "4"], ["6"], ["3"], ["5"]],
  ["Keep face **1** on the floor and fold the rest up.", "2 and 4 fold up on either side of 1: they become opposite faces.", "6 folds up at the front.", "3 (joined to 4) folds over to the back.", "5 (joined to 4) closes the top."],
  ["1", "5"], "Face **5** is the lid on top and **1** is on the floor: **1 and 5** are opposite.");

// ---------- Folding and punching ----------
function sheet(id: string, extra: Partial<PanelObj>): PanelObj {
  return { id, kind: "panel", w: 1, h: 1, color: "#dbeafe", back: "#bfdbfe", grid: false, ...extra } as PanelObj;
}
{
  const base = (holes = true) => sheet("R", { w: 2, h: 3, holes: holes ? [[1, 0.9], [1, 2.1]] : [] });
  const flap = (angle: number) => sheet("L", { parent: "R", at: [0, 0, 0], axis: "z", angle, x0: -2, w: 2, h: 3, lift: -0.04, holes: [[1, 0.9], [1, 2.1]] });
  const foldLine = edge("fold", [0, 0.03, 0], [0, 0.03, 3], "#e11d48");
  V["HB-3-CT-14-15"] = {
    title: "Unfolding the paper",
    steps: [
      step("The paper is folded along the red edge, so it has **2 layers**. 2 holes are punched through both.", [base(), flap(-180), foldLine], { yaw: 20, pitch: 60 }),
      step("Each hole goes through **both layers**: 2 holes × 2 layers.", [base(), flap(-150), foldLine], { yaw: 40, pitch: 30 }),
      step("Open the fold…", [base(), flap(-80), foldLine], { yaw: 20, pitch: 45 }),
      step("…the holes in the bottom layer are **mirror images** across the fold: **4 holes** in all.", [base(), flap(0), foldLine, label("t", "4 holes", [0, 0.6, -0.6])], { yaw: 0, pitch: 75 }),
    ],
  };
}
{
  const holesL: [number, number][] = [[0.5, 1.5], [1.5, 3.5]];
  const base = sheet("B", { w: 2, h: 4, holes: holesL, grid: true });
  const flap = (angle: number) => sheet("F", { parent: "B", at: [2, 0, 0], axis: "z", angle, x0: 0, w: 2, h: 4, lift: -0.04, holes: [[1.5, 1.5], [0.5, 3.5]], grid: true });
  const foldLine = edge("fold", [2, 0.03, 0], [2, 0.03, 4], "#e11d48");
  V["HB-4-CT-11-1"] = {
    title: "Unfolding the punched paper",
    steps: [
      step("The square paper is folded in half along the red line, and 2 holes are punched through both layers.", [base, flap(180), foldLine], { yaw: 0, pitch: 70 }),
      step("Open it slowly. Every hole was punched through **both** halves.", [base, flap(90), foldLine], { yaw: 25, pitch: 35 }),
      step("Each hole appears again on the other half, the **same distance from the fold**: like a mirror.", [base, flap(0), foldLine], { yaw: 0, pitch: 80 }),
      step("4 holes: two on each side of the fold. That is option **b**.", [base, flap(0), foldLine, label("t", "option b", [2, 0.6, -0.6])], { yaw: 0, pitch: 80 }),
    ],
  };
}
{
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
      step("The paper was folded twice, so this small square has **4 layers**. One hole goes through all 4.", quad(180, 180), { yaw: 0, pitch: 70 }),
      step("Undo the second fold: the hole is copied across that fold line.", quad(180, 70), { yaw: 25, pitch: 40 }),
      step("Now there are 2 holes, mirror images of each other.", quad(180, 0), { yaw: 0, pitch: 75 }),
      step("Undo the first fold: both holes are copied again.", quad(70, 0), { yaw: 30, pitch: 40 }),
      step("**4 holes**, one in each corner: option **c**.", quad(0, 0), { yaw: 0, pitch: 80 }),
    ],
  };
}

// ---------- Mirrors ----------
{
  const word = (id: string, x: number, flipX = 1): Obj => ({ id, kind: "card", pos: [x, 1, 0], w: 2.4, h: 1, text: "FAIR", flipX });
  const mirror: Obj = { id: "mirror", kind: "plane", pos: [0, 1, 0], rot: [0, 90, 0], w: 1.6, h: 1.6, color: "#60a5fa" };
  V["HB-3-CT-14-6"] = {
    title: "The word in a mirror",
    steps: [
      step("The word **FAIR** stands next to a mirror.", [word("w", -1.5), mirror], { view: "front", zoom: 1.2 }),
      step("In a mirror, **left and right swap**. Watch the word flip across the mirror.", [word("w", -1.5), mirror, word("img", 0.2, 0.2)], { yaw: 30, pitch: 15 }),
      step("The image: the last letter **R** comes first, and every letter faces the other way.", [word("w", -1.5), mirror, word("img", 1.5, -1)], { view: "front", zoom: 1.2 }),
      step("That matches picture **a**.", [word("w", -1.5), mirror, { ...word("img", 1.5, -1), glow: true }], { view: "front", zoom: 1.2 }),
    ],
  };
}
{
  const P = ["#..", "##.", "#.#"];
  const card = (id: string, pos: Vec3, flipX = 1, flipY = 1, glow = false, spin = 0): Obj => ({ id, kind: "card", pos, w: 1.5, h: 1.5, pixels: P, flipX, flipY, glow, spin });
  const ab: Obj = { id: "AB", kind: "plane", pos: [1.1, 1.8, 0], rot: [0, 90, 0], w: 1, h: 1.9, color: "#f87171" };
  const cd: Obj = { id: "CD", kind: "plane", pos: [1.8, 0.75, 0], rot: [90, 0, 0], w: 3.4, h: 1, color: "#60a5fa" };
  V["HB-5-CT-10-13"] = {
    title: "Two mirrors",
    steps: [
      step("Picture P, with mirror AB on its right.", [card("p", [0, 1.8, 0]), ab], { view: "front" }),
      step("Reflect in **AB**: left and right swap.", [card("p", [0, 1.8, 0]), ab, card("m1", [2.2, 1.8, 0], -1)], { view: "front" }),
      step("Now mirror **CD** lies below. Reflect again: top and bottom swap.", [card("p", [0, 1.8, 0]), ab, card("m1", [2.2, 1.8, 0], -1), cd, card("m2", [2.2, -0.3, 0], -1, -1), { ...card("turn", [0, -0.3, 0]), opacity: 0 } as Obj], { view: "front" }),
      step("Both swaps together are the same as a **half turn** of P. Watch P turn half way round…", [card("p", [0, 1.8, 0]), ab, cd, card("m2", [2.2, -0.3, 0], -1, -1), card("turn", [0, -0.3, 0], 1, 1, false, 180)], { view: "front" }),
      step("…it matches the final picture: option **d**.", [card("p", [0, 1.8, 0]), ab, cd, card("m2", [2.2, -0.3, 0], -1, -1, true), card("turn", [0, -0.3, 0], 1, 1, true, 180)], { view: "front" }),
    ],
  };
}

// ---------- Turns ----------
{
  const flag = (spin: number, glow = false): Obj => ({ id: "flag", kind: "card", pos: [0, 1.2, 0], w: 2, h: 2, flag: true, spin, glow });
  const ghost: Obj = { id: "g", kind: "card", pos: [0, 1.2, -0.05], w: 2, h: 2, flag: true, opacity: 0.25 };
  V["HB-3-CT-05-6"] = {
    title: "A half turn",
    steps: [
      step("The flag stands upright with the cloth on the right.", [flag(0)], { view: "front" }),
      step("Turn it a **quarter** of the way round…", [ghost, flag(90)], { view: "front" }),
      step("…and another quarter: a **half turn**. The flag is now **upside down** and the cloth is on the left.", [ghost, flag(180, true)], { view: "front" }),
      step("Top goes to the bottom, left goes to the right: picture **b**.", [flag(180, true)], { view: "front" }),
    ],
  };
  V["HB-3-CT-14-18"] = {
    title: "A quarter turn clockwise",
    steps: [
      step("The flag stands upright, the cloth at the top right.", [flag(0)], { view: "front" }),
      step("Turn it **clockwise** (the way clock hands move) by a quarter turn.", [ghost, flag(45), { id: "a", kind: "arrow", from: [0.9, 2.6, 0.1], to: [1.9, 1.6, 0.1], color: "#f59e0b" }], { view: "front" }),
      step("The pole now lies flat and the cloth hangs **down**: picture **b**.", [ghost, flag(90, true)], { view: "front" }),
    ],
  };
}
{
  const A = ["##.", "#..", "#.#"];
  const B = ["###", "..#", "#.."];
  const card = (id: string, x: number, pixels: string[], spin = 0, glow = false): Obj => ({ id, kind: "card", pos: [x, 1, 0], w: 1.6, h: 1.6, pixels, spin, glow });
  V["HB-5-CT-03-9"] = {
    title: "Which turn?",
    steps: [
      step("Picture A on the left, picture B on the right.", [card("a", -1.1, A), card("b", 1.1, B), label("la", "A", [-1.1, 2.15, 0]), label("lb", "B", [1.1, 2.15, 0])], { view: "front" }),
      step("Turn A **clockwise** by a quarter turn: the left column (all black) goes to the top.", [card("a", -1.1, A, 90), card("b", 1.1, B), label("la", "A", [-1.1, 2.15, 0]), label("lb", "B", [1.1, 2.15, 0])], { view: "front" }),
      step("Slide it next to B: they **match**. So the turn is a **¼ turn clockwise**.", [card("a", -1.1, A, 90, true), card("b", 1.1, B, 0, true), label("la", "A turned", [-1.1, 2.15, 0]), label("lb", "B", [1.1, 2.15, 0])], { view: "front" }),
    ],
  };
}

export const PILOT = V;
