// Paper folding, punching and transparent-sheet questions (help books and CBSE).
import type { Obj, Visual } from "../../../src/lib/visual3d";
import { step } from "./build";
import { foldSheet, quadFold, label, unfoldMarks, cardFold, circlePts, regular, rectS, path, tri, sq, dia, circ, type Mark, type Shape } from "./kits";
import type { PanelObj } from "../../../src/lib/visual3d";

const V: Record<string, Visual> = {};
const B = "#4f46e5";
const cells = (list: [number, number][], color = B): Mark[] => list.map(([x, y]) => ({ x, y, color }));
const holes = (list: [number, number][]): Mark[] => list.map(([x, y]) => ({ x, y, hole: true }));
const TOP = { yaw: 0, pitch: 88 };
const SIDE = { yaw: 30, pitch: 35 };

/** A transparent sheet folded once; the folded result is read from the top. */
function transparent(o: { cols: number; rows: number; marks: Mark[]; dir: "v" | "h"; at: number; move?: "first" | "second" }, texts: [string, string, string, string]): Visual["steps"] {
  const f = (t: number) => foldSheet({ ...o, t, clear: true, color: "#e0e7ff" });
  return [step(texts[0], f(0), TOP), step(texts[1], f(0.5), SIDE), step(texts[2], f(1), SIDE), step(texts[3], f(1), TOP)];
}

// ----- HB Class 4 · Fun with Symmetry -----
V["HB-4-CT-11-2"] = {
  title: "Opening the punched paper",
  steps: (() => {
    const m = holes([[1, 0], [3, 1], [1, 3], [3, 2]]);
    const f = (t: number) => foldSheet({ cols: 4, rows: 4, dir: "h", at: 2, move: "second", t, marks: m, color: "#e2e8f0" });
    return [
      step("The 4 × 4 paper was folded along the red line: the **bottom half was folded up** over the top half. Two holes were punched through both layers: in **row 1, column 2** and in **row 2, column 4**.", f(1), TOP),
      step("Each hole went through **both layers**. Start unfolding the bottom half…", f(0.55), SIDE),
      step("…every hole is copied onto the bottom half, the **same distance from the fold**. The hole in row 2 (next to the fold) appears in row 3; the hole in row 1 (far from the fold) appears in row 4.", f(0), TOP),
      step("Holes: row 1 column 2, row 2 column 4, row 3 column 4, row 4 column 2. That is picture **d**.\n\n**Answer: option d.**", f(0), TOP),
    ];
  })(),
};
V["HB-4-CT-11-3"] = {
  title: "Which sheet folds into X?",
  steps: transparent({ cols: 4, rows: 4, dir: "v", at: 2, marks: cells([[0, 0], [3, 0], [1, 1], [3, 2], [0, 3]]) }, [
    "Image X is what we must see after the fold. Try **sheet c**: the left half folds over the right half along the red line.",
    "Each dark square on the left half moves to its **mirror position** on the right: column 1 lands on column 4, column 2 lands on column 3.",
    "The sheets are transparent, so we see the moved squares **together with** the squares already on the right half.",
    "From the top: row 1 → column 4, row 2 → column 3, row 3 → column 4, row 4 → column 4. This is exactly Image X.\n\n**Answer: option c.**",
  ]),
};
V["HB-4-CT-11-4"] = {
  title: "Which sheet folds into X?",
  steps: transparent({ cols: 4, rows: 4, dir: "h", at: 2, marks: cells([[1, 0], [2, 1], [0, 2], [1, 3], [3, 3]]) }, [
    "Try **sheet a**: the top half folds down over the bottom half along the red line.",
    "Each dark square on the top half moves to its **mirror position** below the fold: row 1 lands on row 4, row 2 lands on row 3.",
    "The sheets are transparent, so we see those squares together with the squares already on the bottom half.",
    "From the top: the first row shows columns 1 and 3, the second row columns 2 and 4 — exactly Image X.\n\n**Answer: option a.**",
  ]),
};
V["HB-4-CT-11-5"] = {
  title: "Folding a transparent sheet",
  steps: transparent({ cols: 4, rows: 4, dir: "v", at: 2, marks: cells([[0, 0], [2, 0], [1, 1], [3, 2], [0, 3], [2, 3]]) }, [
    "Sheet X is transparent. The **left half** folds over the **right half** along the red line.",
    "Column 1 lands on column 4 and column 2 lands on column 3 — each square goes to its mirror position.",
    "Now both layers lie on top of each other, and we can see the dark squares of both.",
    "Reading the folded sheet: row 1 both squares, row 2 left square, row 3 right square, row 4 both squares. That is option **d**.\n\n**Answer: option d.**",
  ]),
};
V["HB-4-CT-11-6"] = {
  title: "Folding a transparent sheet",
  steps: transparent({ cols: 4, rows: 4, dir: "h", at: 2, marks: cells([[0, 0], [3, 0], [3, 1], [0, 2], [2, 2], [1, 3]]) }, [
    "Sheet X is transparent. The **top half** folds down over the **bottom half** along the red line.",
    "Row 1 lands on row 4 and row 2 lands on row 3.",
    "Both layers now lie together and all their dark squares can be seen.",
    "Top row of the folded sheet: columns 1, 3 and 4. Bottom row: columns 1, 2 and 4. That is option **b**.\n\n**Answer: option b.**",
  ]),
};

// ----- HB Class 5 · Symmetrical Designs -----
V["HB-5-CT-10-18"] = {
  title: "Two folds, one hole",
  steps: [
    step("The paper was folded in half twice. The small square left is the **top-left quarter**; its **right and bottom edges** (red in the picture) are the folds. One hole is punched through all **4 layers**.", quadFold(2, [[0, 1]], 1, 1), TOP),
    step("Undo the bottom fold: the hole is copied below the fold, the same distance from it.", quadFold(2, [[0, 1]], 1, 0.4), SIDE),
    step("Now there are 2 holes, one above and one below the middle line.", quadFold(2, [[0, 1]], 1, 0), TOP),
    step("Undo the other fold: both holes are copied across the vertical middle line.", quadFold(2, [[0, 1]], 0.4, 0), SIDE),
    step("**4 holes**: rows 2 and 3, in the first and the last column. That is picture **d**.\n\n**Answer: option d.**", quadFold(2, [[0, 1]], 0, 0), TOP),
  ],
};

// ----- HB Class 3 -----
V["HB-3-CT-05-7"] = {
  title: "Folding into matching halves",
  steps: (() => {
    const a = (t: number) => foldSheet({ cols: 4, rows: 3, dir: "v", at: 2, t, grid: false, color: "#7dd3fc", back: "#0284c7", id: "a" });
    const b = (t: number) => foldSheet({ cols: 10, rows: 7, dir: "v", at: 3, t, grid: false, color: "#fdba74", back: "#c2410c", id: "b" });
    return [
      step("Two parts **match exactly** when one lies perfectly on top of the other after folding. Test picture **a**: the red line goes through the **middle** of the rectangle.", a(0), TOP),
      step("Fold the left part over the right part…", a(0.5), SIDE),
      step("…the folded part (darker) covers the right part exactly, edge to edge: the two parts match. ✓", a(1), TOP),
      step("Compare picture **b**: its line is **not** in the middle. Folding the smaller part (darker) over leaves much of the bigger part uncovered: they do not match. ✗ (The triangle in c and the circle in d are not cut through their middles either.)", b(1), TOP),
      step("Only the line through the middle of the rectangle gives two matching halves.\n\n**Answer: option a.**", a(0), TOP),
    ];
  })(),
};
V["HB-3-CT-08-4"] = {
  title: "Cutting a half-circle on the fold",
  steps: (() => {
    const p = (t: number): PanelObj[] => [
      { id: "R", kind: "panel", w: 2, h: 3, x0: 0, z0: 0, at: [0, 0, 0], color: "#fef3c7", back: "#fef3c7", arcs: [[0, 1.5, 0.55, -90, 180]] },
      { id: "L", kind: "panel", parent: "R", at: [0, 0, 0], axis: "z", angle: -180 * t, lift: -0.05, w: 2, h: 3, x0: -2, z0: 0, color: "#fef3c7", back: "#fef3c7", arcs: [[2, 1.5, 0.55, 90, 180]] },
    ];
    const fold = { id: "fold", kind: "line" as const, points: [[0, 0.04, -0.15], [0, 0.04, 3.15]] as [number, number, number][], color: "#e11d48", dashed: true };
    return [
      step("The paper is folded along the red line (its **left edge**), so there are **2 layers**. A half-circle is cut out **at the fold**.", [...p(1), fold], TOP),
      step("The cut went through both layers. Open the fold…", [...p(0.5), fold], SIDE),
      step("…the half-circle in the bottom layer is the **mirror image** of the top one. Together the two halves make a **full circle** in the middle of the paper.", [...p(0), fold], TOP),
      step("A full circle in the middle: picture **a**.\n\n**Answer: option a.**", p(0), TOP),
    ];
  })(),
};
V["HB-3-CT-08-17"] = {
  title: "Completing the design",
  steps: (() => {
    const left = cells([[3, 0], [2, 1], [3, 1], [3, 2], [1, 3]], "#ec4899");
    const f = (t: number, all = false) => foldSheet({ cols: 8, rows: 4, dir: "v", at: 4, t, clear: !all, color: "#f1f5f9", marks: all ? unfoldMarks(left, "v", 4) : left });
    return [
      step("The design must look the **same on both sides** of the red fold line. Only the left half is coloured.", f(0), TOP),
      step("Fold the left half over the right half (like tracing paper): every pink box lands on its **mirror position**, the same distance from the fold.", f(0.5), SIDE),
      step("The pink boxes now show where the right half must be coloured: row 1 column 1; row 2 columns 1 and 2; row 3 column 1; row 4 column 3 (counting from the fold).", f(1), TOP),
      step("Open it again with the right half coloured: the design is the same on both sides. The right half is picture **b**.\n\n**Answer: option b.**", f(0, true), TOP),
    ];
  })(),
};

// ----- HB Class 5 -----
V["HB-5-CT-10-7"] = {
  title: "Unfolding the cut paper",
  steps: (() => {
    const m = unfoldMarks(cells([[0, 0], [1, 2], [0, 3]], "#1f2340"), "v", 2);
    const f = (t: number) => foldSheet({ cols: 4, rows: 4, dir: "v", at: 2, move: "second", t, marks: m, color: "#f8fafc" });
    return [
      step("The square paper was folded in half; the **right edge** of the folded paper is the fold. Black squares are cut out of **both layers**.", f(1), TOP),
      step("Open the fold. The back layer swings out to the right…", f(0.5), SIDE),
      step("…and its cut squares are the **mirror images** of the front ones: column 1 ↔ column 4, column 2 ↔ column 3.", f(0), TOP),
      step("Cut squares: row 1 columns 1 and 4; row 3 columns 2 and 3; row 4 columns 1 and 4. That is picture **b**.\n\n**Answer: option b.**", f(0), TOP),
    ];
  })(),
};
V["HB-5-CT-10-8"] = {
  title: "Unfolding the cut paper",
  steps: (() => {
    const m = unfoldMarks(cells([[1, 0], [0, 1], [3, 1]], "#1f2340"), "h", 2);
    const f = (t: number) => foldSheet({ cols: 4, rows: 4, dir: "h", at: 2, move: "second", t, marks: m, color: "#f8fafc" });
    return [
      step("The square paper was folded in half; the **bottom edge** of the folded paper is the fold. Black squares are cut out of both layers.", f(1), TOP),
      step("Open the fold downwards…", f(0.5), SIDE),
      step("…the cut squares are copied below the fold, the same distance from it: row 2 ↔ row 3, row 1 ↔ row 4.", f(0), TOP),
      step("Cut squares: row 1 column 2; rows 2 and 3 columns 1 and 4; row 4 column 2. That is picture **c**.\n\n**Answer: option c.**", f(0), TOP),
    ];
  })(),
};

// ----- HB Class 6 -----
function cutUnfold(cut: [number, number][], ans: string, rowsText: string): Visual["steps"] {
  const m = unfoldMarks(cells(cut, "#ffffff"), "v", 3);
  const f = (t: number) => foldSheet({ cols: 6, rows: 6, dir: "v", at: 3, move: "second", t, marks: m, color: "#fde68a" });
  return [
    step("The folded sheet is 3 squares wide; its **red edge** is the fold. The white squares are cut through **both layers**.", f(1), TOP),
    step("Unfold it. The back layer opens out on the other side of the fold…", f(0.5), SIDE),
    step("…every cut square appears again as its **mirror image**: column 3 ↔ column 4, column 2 ↔ column 5, column 1 ↔ column 6.", f(0), TOP),
    step(`${rowsText} That is picture **${ans}**.\n\n**Answer: option ${ans}.**`, f(0), TOP),
  ];
}
V["HB-6-CT-09-3"] = { title: "Unfolding the cut sheet", steps: cutUnfold([[0, 1], [1, 1], [1, 2], [2, 3], [2, 4]], "c", "Holes: row 2 columns 1, 2, 5, 6; row 3 columns 2 and 5; rows 4 and 5 columns 3 and 4.") };
V["HB-6-CT-09-4"] = { title: "Unfolding the cut sheet", steps: cutUnfold([[0, 0], [2, 1], [1, 3], [2, 3], [0, 5]], "d", "Holes: the four corners; row 2 columns 3 and 4; row 4 columns 2 to 5.") };

// ----- CBSE Class 3 -----
V["CBSE-3-CT-05-03"] = {
  title: "Which shapes overlap?",
  steps: (() => {
    const sh: Shape[] = [rectS(0.02, 0.27, 0.98, 0.73, "rgba(255,255,255,0.6)"),
      circ(0.1, 0.35, 0.045), tri(0.42, 0.36, 0.05), sq(0.1, 0.64, 0.045), dia(0.42, 0.64, 0.05),
      tri(0.58, 0.36, 0.05), dia(0.9, 0.35, 0.05), sq(0.58, 0.64, 0.045), circ(0.9, 0.64, 0.045)];
    const f = (t: number) => cardFold("s", sh, "v", "left", t, [0, 1.2, 0], 4);
    return [
      step("The sheet is folded along the red line: **Part A** (left) folds over **Part B** (right). The paper is thin, so we can see shapes through it.", f(0), { view: "front", zoom: 1.7 }),
      step("Each shape of Part A lands on the place that is its **mirror image** across the fold: the shapes next to the fold land next to the fold, the shapes at the far edge land at the other far edge.", f(0.5), { yaw: 35, pitch: 15, zoom: 1.5 }),
      step("Now check each pair. Top, at the fold: **triangle on triangle** ✓. Top, at the edge: circle on diamond ✗. Bottom, at the fold: diamond on square ✗. Bottom, at the edge: square on circle ✗.", f(1), { view: "front", zoom: 1.7 }),
      step("Only the **triangles** land on each other.\n\n**Answer: option a, triangle.**", f(1), { view: "front", zoom: 1.9 }),
    ];
  })(),
};
V["CBSE-3-CT-05-04"] = {
  title: "Folding shapes into halves",
  steps: (() => {
    const blue = "#bfdbfe";
    const star: [number, number][] = [[0.5, 0.08], [0.6, 0.4], [0.92, 0.5], [0.6, 0.6], [0.5, 0.92], [0.4, 0.6], [0.08, 0.5], [0.4, 0.4]];
    const all = (t: number) => [
      ...cardFold("a", [rectS(0.15, 0.15, 0.85, 0.85, blue)], "v", "left", t, [-3.9, 1.2, 0], 2.2),
      ...cardFold("b", [{ pts: regular(5, 0.42), color: blue }], "v", "left", t, [-1.3, 1.2, 0], 2.2),
      ...cardFold("c", [{ pts: regular(6, 0.42, 0), color: blue }], "h", "top", t, [1.3, 1.2, 0], 2.2),
      ...cardFold("d", [{ pts: star, color: blue }], "v", "left", t, [3.9, 1.2, 0], 2.2),
    ];
    const labels = (texts: string[]) => texts.map((t, k) => label(`l${k}`, t, [-3.9 + 2.6 * k, -0.15, 0], undefined, 0.42));
    return [
      step("Each shape is folded **once** into two equal halves (along the red line). Count the sides of the folded shape — the fold itself becomes one of the sides.", [...all(0), ...labels(["a", "b", "c", "d"])], { view: "front" }),
      step("Fold them…", all(0.5), { yaw: 25, pitch: 15 }),
      step("a) The square becomes a rectangle: **4 sides**. b) Half a pentagon has **4 sides**. c) The hexagon folded through two corners gives a trapezium: **4 sides**.", [...all(1), ...labels(["4 sides", "4 sides", "4 sides", "5 sides"])], { view: "front" }),
      step("d) Half of the star always has **5 or more sides**, whichever way it is folded into equal halves. So the star can never give a 4-sided figure.\n\n**Answer: option d.**", [...all(1), ...labels(["4", "4", "4", "5 — never 4"])], { view: "front" }),
    ];
  })(),
};
V["CBSE-3-CT-08-01"] = {
  title: "What was folded?",
  steps: (() => {
    const f = (t: number) => cardFold("c", [{ pts: circlePts(0.5, 0.5, 0.42), color: "#fde68a" }], "h", "top", t);
    return [
      step("Which shape folds in half to make a **semicircle** (half a circle)? Try the **circle**: fold it along a line through its middle.", f(0), { view: "front" }),
      step("The top half turns over…", f(0.5), { yaw: 20, pitch: 25 }),
      step("…and lies exactly on the bottom half: the folded paper is a **semicircle**. (The other shapes would fold into quarter circles or other shapes.)\n\n**Answer: option d, the circle.**", f(1), { view: "front" }),
    ];
  })(),
};
V["CBSE-3-CT-14-06"] = {
  title: "Same colours overlapping",
  steps: (() => {
    const G = "#22c55e", Y = "#facc15";
    const rows = [[G, Y, G, Y], [Y, G, G, Y], [G, Y, Y, Y], [Y, G, Y, G]];
    const m: Mark[] = rows.flatMap((r, y) => r.map((color, x) => ({ x, y, color })));
    const f = (t: number) => foldSheet({ cols: 4, rows: 4, dir: "h", at: 2, t, marks: m });
    return [
      step("The sheet is folded along **AB**, the line across its middle: the top half folds down onto the bottom half.", [...f(0), label("A", "A", [-0.5, 0.2, 0]), label("B", "B", [4.5, 0.2, 0])], TOP),
      step("Stand the top half up: **row 2 will land on row 3** and **row 1 will land on row 4**, square by square.", f(0.5), { yaw: 15, pitch: 30 }),
      step("Compare row 2 with row 3: yellow–green ✗, green–yellow ✗, green–yellow ✗, **yellow–yellow ✓**. Compare row 1 with row 4: green–yellow, yellow–green, green–yellow, yellow–green — no matches.", [...f(0), label("p1", "✓", [3.5, 0.3, -0.5], "#16a34a"), label("p2", "✓", [3.5, 0.3, 0.5], "#16a34a")], TOP),
      step("Fold it down: only **one pair** of same-coloured squares overlaps (the last squares of rows 2 and 3).\n\n**Answer: option b, 1.**", f(1), SIDE),
    ];
  })(),
};

// ----- CBSE Class 4 -----
V["CBSE-4-CT-11-01"] = {
  title: "Folding a ring",
  steps: (() => {
    const ring: Shape[] = [{ pts: circlePts(0.5, 0.5, 0.44), color: "#d1d5db" }, { pts: circlePts(0.5, 0.5, 0.22), color: "#ffffff" }];
    const f = (t: number) => cardFold("r", ring, "h", "top", t);
    return [
      step("A grey circular paper has a round **hole** in the middle. It is folded along the dotted line through its centre.", f(0), { view: "front" }),
      step("The fold cuts the outer circle **and** the hole into two equal halves. The top half turns down…", f(0.5), { yaw: 20, pitch: 25 }),
      step("…and lies exactly on the bottom half. We see a grey half-ring with **half of the hole** cut into its straight edge.\n\n**Answer: option c.**", f(1), { view: "front" }),
    ];
  })(),
};
V["CBSE-4-CT-11-02"] = {
  title: "Which sheet folds into X?",
  steps: (() => {
    const sh: Shape[] = [rectS(0.05, 0.05, 0.95, 0.95), path([[0.05, 0.22], [0.22, 0.05]]), path([[0.95, 0.78], [0.78, 0.95]]),
      path([[0.14, 0.3], [0.26, 0.3], [0.26, 0.47], [0.4, 0.47], [0.4, 0.62], [0.14, 0.62], [0.14, 0.3]])];
    const f = (t: number) => cardFold("d", sh, "v", "left", t);
    return [
      step("Try **sheet d**. It is transparent, and its left half folds over the right half (as the arrow shows).", f(0), { view: "front" }),
      step("Everything on the left half moves to its **mirror position** on the right half: the L-shape flips round, and the corner line at the top left goes to the top right.", f(0.5), { yaw: 30, pitch: 15 }),
      step("Folded: the L-shape (now facing the other way) and a line in the **top-right** corner, plus the line already in the **bottom-right** corner. This is exactly Image X.\n\n**Answer: option d.**", f(1), { view: "front" }),
    ];
  })(),
};
V["CBSE-4-CT-11-03"] = {
  title: "Folding a transparent sheet",
  steps: (() => {
    const tear: [number, number][] = [[0.15, 0.5], ...circlePts(0.62, 0.5, 0.13, 30, -112, 112), [0.15, 0.5]];
    const f = (t: number) => cardFold("x", [rectS(0.05, 0.05, 0.95, 0.95), path(tear)], "v", "right", t);
    return [
      step("Sheet X is transparent with a drop shape on it. The **right half** folds over onto the **left half** along the dotted line.", f(0), { view: "front" }),
      step("The round end of the drop is on the right half; it turns over with the paper…", f(0.5), { yaw: -30, pitch: 15 }),
      step("…and lands, mirrored, on the left half. The pointed lines of the drop stay where they are, and the curve now sits **over them** near the fold, like a 'V' inside a semicircle.\n\n**Answer: option a.**", f(1), { view: "front" }),
    ];
  })(),
};

export const FOLDING = V;
export type { Obj };
void label;
