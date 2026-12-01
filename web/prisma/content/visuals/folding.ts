// Paper folding, punching and transparent-sheet questions (help books and CBSE).
import type { Obj, Visual } from "../../../src/lib/visual3d";
import { step } from "./build";
import { symLine, INKC, foldSheet, quadFold, quadFoldBL, label, unfoldMarks, cardFold, cardFoldAt, cardFoldLine, layerStack, circlePts, regular, rectS, path, tri, sq, dia, circ, SHAPES, type Mark, type Shape } from "./kits";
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

// ----- CBSE Class 5 · Symmetrical Designs -----
V["CBSE-5-CT-10-01"] = {
  title: "Unfolding a transparent sheet",
  steps: (() => {
    const W = 9;
    const letters: Shape[] = [rectS(0.05, 0.12, 0.95, 0.9, "rgba(255,255,255,0.6)"),
      path(circlePts(0.5, 0.56, 0.22, 48), "#1f2340", W),
      path([[0.3, 0.82], [0.5, 0.3], [0.7, 0.82]], "#1f2340", W), path([[0.39, 0.6], [0.61, 0.6]], "#1f2340", W),
      path([[0.32, 0.26], [0.68, 0.26]], "#1f2340", W), path([[0.5, 0.26], [0.5, 0.86]], "#1f2340", W)];
    const f = (t: number) => cardFold("x", letters, "v", "right", t);
    return [
      step("The sheet is transparent and **symmetrical**, and it is folded in half: what we see is the left half with the right half lying exactly on top of it.", f(1), { view: "front" }),
      step("Unfold it: the right half is the **mirror image** of the left half, so each stroke is copied across the fold.", f(0.5), { yaw: -30, pitch: 15 }),
      step("Now look at the whole sheet: the strokes make **O** (a full circle), **A** (two slanting legs and a bar) and **T** (a top bar and a stem on the fold). All three letters are symmetrical about the fold.", f(0), { view: "front" }),
      step("**N** is not symmetrical about an upright line, so it cannot be one of the letters on the sheet.\n\n**Answer: option a, N.**", f(0), { view: "front" }),
    ];
  })(),
};
V["CBSE-5-CT-10-03"] = {
  title: "Folding a long sheet into a square",
  steps: (() => {
    const a = (t: number) => foldSheet({ cols: 4, rows: 1, dir: "v", at: 2, move: "second", t, color: "#e0f2fe", back: "#7dd3fc", id: "a" });
    const b = (t: number) => foldSheet({ cols: 2, rows: 1, dir: "v", at: 1, move: "second", t, color: "#7dd3fc", back: "#0284c7", id: "b" });
    return [
      step("The sheet is **60 m long** and **15 m wide**. A square needs all sides equal, so we must make the length 15 m.", [...a(0), label("L", "60 m", [0, 0.5, -0.5]), label("Wd", "15 m", [-2.6, 0.3, 0.5])], { yaw: 0, pitch: 70 }),
      step("**Fold 1:** fold it in half along its length: 60 ÷ 2 = **30 m** long, still 15 m wide — a rectangle, not yet a square.", [...a(1), label("L", "30 m", [-1, 0.5, -0.5])], { yaw: 0, pitch: 70 }),
      step("**Fold 2:** fold it in half again: 30 ÷ 2 = **15 m** long and 15 m wide.", b(0.6), { yaw: 20, pitch: 45 }),
      step("All sides are now 15 m: a **square**. It took **2** folds.\n\n**Answer: option c, 2.**", [...b(1), label("S", "15 m × 15 m", [-0.5, 0.6, -0.5])], { yaw: 0, pitch: 70 }),
    ];
  })(),
};
V["CBSE-5-CT-10-04"] = {
  title: "Cutting a folded sheet",
  steps: (() => {
    const G = "#6b7280";
    const whole: Shape[] = [rectS(0.1, 0.1, 0.9, 0.9, G, "#1f2340")];
    const cut: Shape[] = [{ pts: [[0.22, 0.1], [0.78, 0.1], [0.78, 0.42], [0.9, 0.42], [0.9, 0.9], [0.74, 0.9], [0.74, 0.78], [0.26, 0.78], [0.26, 0.9], [0.1, 0.9], [0.1, 0.42], [0.22, 0.42]], color: G }];
    return [
      step("We start with a **grey square sheet** of paper, lying flat. The dotted line down the middle is where it will be folded.", cardFold("g", whole, "v", "right", 0), { view: "front" }),
      step("The sheet is folded in half: the **right half** turns over onto the left half.", cardFold("g", whole, "v", "right", 0.6), { yaw: -25, pitch: 15 }),
      step("Two pieces are cut from the folded half (through **both** layers): a corner at the **top-left** (the outer edge) and a piece at the **bottom next to the fold**.", cardFold("c", cut, "v", "right", 1), { view: "front" }),
      step("Unfold it: each cut is copied as a **mirror image** across the fold.", cardFold("c", cut, "v", "right", 0.5), { yaw: -25, pitch: 15 }),
      step("The top-left cut appears at **both top corners**, and the cut next to the fold becomes **one wide notch in the middle of the bottom**. That is shape **b**.\n\n**Answer: option b.**", cardFold("c", cut, "v", "right", 0), { view: "front" }),
    ];
  })(),
};
V["CBSE-5-CT-10-09"] = {
  title: "Folding a transparent sheet",
  steps: (() => {
    const tr = (x: number, y: number): Shape => ({ pts: [[x - 0.06, y - 0.1], [x + 0.07, y], [x - 0.06, y + 0.1]], color: "rgba(0,0,0,0)", stroke: "#1f2340", width: 7 });
    const sh: Shape[] = [rectS(0.05, 0.1, 0.95, 0.9), tr(0.82, 0.27), tr(0.18, 0.72)];
    const f = (t: number) => cardFold("t", sh, "v", "right", t);
    return [
      step("The transparent sheet has two triangles, both pointing **right**. The **right half** folds over the left half along the dotted line (as the arrow shows).", f(0), { view: "front" }),
      step("The lower triangle is on the left half: it **does not move**. The upper triangle is on the right half: it turns over with the paper…", f(0.5), { yaw: -30, pitch: 15 }),
      step("…and lands as its **mirror image**, now pointing **left**. Folded sheet: top triangle points left, bottom triangle points right.\n\n**Answer: option c.**", f(1), { view: "front" }),
    ];
  })(),
};
V["CBSE-5-CT-10-10"] = {
  title: "Two folds and a hole",
  steps: [
    step("The square is folded twice: first the **right half** goes over the left half (step 1), then the **top half** comes down over the bottom (step 2). A hole is punched in the corner of the packet **next to the vertical fold and near the bottom edge** (step 3).", quadFoldBL(2, [[1, 1]], 1, 1), TOP),
    step("Unfold in reverse order. First open the top half: the hole is copied above the horizontal fold, so the two holes are near the **top and bottom edges**.", quadFoldBL(2, [[1, 1]], 1, 0.45), SIDE),
    step("Two holes, one near the top edge and one near the bottom edge.", quadFoldBL(2, [[1, 1]], 1, 0), TOP),
    step("Now open the right half: both holes are copied across the vertical fold. They stay **close to the vertical middle line**.", quadFoldBL(2, [[1, 1]], 0.45, 0), SIDE),
    step("Four holes, all near the middle line, near the top and bottom edges. That is option **a**.\n\n**Answer: option a.**", quadFoldBL(2, [[1, 1]], 0, 0), TOP),
  ],
};

// ----- folding without a picture: layers double -----
export function layerVisual(title: string, folds: number, intro: string, end: string, unfold?: { cols: number; holes: [number, number][] }): Visual {
  const steps = [step(intro, layerStack(0), SIDE)];
  for (let k = 1; k <= folds; k++) steps.push(step(`**Fold ${k}:** the packet is half as wide and has **${2 ** k} layers** (${Array(k).fill(2).join(" × ")} = ${2 ** k}).`, layerStack(k), SIDE));
  const h = unfold ? Math.max(1.6, Math.max(...unfold.holes.map(([, y]) => y)) + 0.4) : 1.6;
  if (unfold) steps.push(step(end, [{ id: "open", kind: "panel", w: unfold.cols, h, x0: -unfold.cols / 2, z0: -h / 2, color: "#bfdbfe", back: "#bfdbfe", holes: unfold.holes }], { yaw: 0, pitch: 70 }));
  else steps.push(step(end, layerStack(folds), SIDE));
  return { title, steps };
}
const holeRow = (n: number, rows = 1): [number, number][] => Array.from({ length: n * rows }, (_, k) => [-n / 2 + (k % n) + 0.5 + n / 2, rows === 1 ? 0.8 : 0.4 + 0.8 * Math.floor(k / n)]);
V["HB-3-CT-08-18"] = layerVisual("Holes after two folds", 2, "One sheet of paper: **1 layer**.", "One punch goes through all **4 layers**, so opening the paper shows **4 holes**.\n\n**Answer: option c, 4.**", { cols: 4, holes: holeRow(4) });
V["HB-5-CT-07-7"] = layerVisual("Layers after four folds", 4, "One sheet of paper: **1 layer**. Each fold puts one half on top of the other, so it **doubles** the layers.", "After 4 folds: 2 × 2 × 2 × 2 = **16 layers**.\n\n**Answer: option c, 16.**");
V["HB-5-CT-07-8"] = layerVisual("Holes in a folded strip", 3, "A long strip: **1 layer**. Each fold doubles the layers.", "One punch goes through all **8 layers**. Open the strip: **8 holes**.\n\n**Answer: option a, 8.**", { cols: 8, holes: holeRow(8) });
V["HB-5-CT-10-19"] = layerVisual("Holes after three folds", 3, "One sheet: **1 layer**. Each fold doubles the layers.", "Each punch goes through **8 layers** and makes 8 holes. Two punches: 2 × 8 = **16 holes**.\n\n**Answer: option a, 16.**", { cols: 8, holes: holeRow(8, 2) });
V["HB-5-CT-10-20"] = layerVisual("Holes after two folds", 2, "One sheet: **1 layer**. Each fold doubles the layers.", "Each punch goes through **4 layers** and makes 4 holes. Three punches: 3 × 4 = **12 holes**.\n\n**Answer: option d, 12.**", { cols: 4, holes: holeRow(4, 3) });

// ----- folding into identical halves (lines of symmetry) -----
const blue = "#bfdbfe";
const shp = (name: string): Shape[] => [{ pts: SHAPES[name], color: blue }];
V["HB-4-CT-05-17"] = {
  title: "Folding a rectangle into halves",
  steps: [
    step("A fold gives **two identical halves** only if one half lies exactly on the other. Try the rectangle's folds one by one.", cardFoldAt("r", shp("rectangle"), 0, 0), { view: "front" }),
    step("**Fold 1** — across the middle, top to bottom: the halves match ✓.", cardFoldAt("r", shp("rectangle"), 0, 1), { view: "front" }),
    step("**Fold 2** — along the middle the long way: the halves match ✓.", cardFoldAt("r2", shp("rectangle"), 90, 1), { view: "front" }),
    step("**A diagonal** does not work: the folded half sticks out past the other half ✗.", cardFoldAt("r3", shp("rectangle"), 61, 1), { view: "front" }),
    step("So a rectangle that is not a square has only **2** such folds.\n\n**Answer: option b, 2.**", cardFoldAt("r", shp("rectangle"), 0, 0), { view: "front" }),
  ],
};
V["HB-4-CT-05-18"] = {
  title: "Folding a triangle into halves",
  steps: [
    step("This triangle has **two equal sides**. Which folds give two identical halves?", cardFoldAt("t", shp("isosceles"), 0, 0), { view: "front" }),
    step("Fold from the corner **between the two equal sides** down to the middle of the opposite side: the halves match exactly ✓.", cardFoldAt("t", shp("isosceles"), 0, 1), { view: "front" }),
    step("Any other fold, for example through another corner, gives halves of different shapes ✗.", cardFoldAt("t2", shp("isosceles"), 55, 1), { view: "front" }),
    step("Only **1** fold works.\n\n**Answer: option b, 1.**", cardFoldAt("t", shp("isosceles"), 0, 0), { view: "front" }),
  ],
};
export function symCount(id: string, title: string, shape: string, lines: number[], groups: string, ans: string): Visual {
  const lineObjs = (k: number) => lines.slice(0, k).map((d, i) => ({ ...cardFoldAt(`${id}L${i}`, shp(shape), d, 0)[2], id: `${id}l${i}` }));
  const base = (i: number, t: number) => cardFoldAt(`${id}f${i}`, shp(shape), lines[i], t).slice(0, 2);
  return {
    title,
    steps: [
      step(`Find every straight line we can fold the ${shape} along so that the two halves **match exactly**.`, [...base(0, 0)], { view: "front" }),
      ...lines.map((d, i) => step(`Fold line **${i + 1}**: the halves match ✓.`, [...base(i, 1), ...lineObjs(i + 1)], { view: "front" })),
      step(`${groups}\n\n**Answer: ${ans}.**`, [...base(0, 0), ...lineObjs(lines.length)], { view: "front" }),
    ],
  };
}
V["HB-5-CT-10-9"] = symCount("sq", "Folding a square", "square", [0, 90, 45, 135], "2 lines through the middles of opposite sides + 2 diagonals = **4** ways.", "option d, 4");
V["HB-5-CT-10-10"] = symCount("hx", "Folding a hexagon", "hexagon", [0, 60, 120, 90, 30, 150], "3 lines through opposite corners + 3 lines through the middles of opposite sides = **6** ways.", "option d, 6");
V["CBSE-4-CT-05-09"] = {
  title: "Folding a rhombus again and again",
  steps: [
    step("A rhombus (not a square) is folded so that both halves match each time. How many times can we keep doing it?", cardFoldAt("rh", shp("rhombus"), 0, 0), { view: "front" }),
    step("**Fold 1:** along the long diagonal — both halves match. The folded paper is a **triangle with two equal sides**.", cardFoldAt("rh", shp("rhombus"), 0, 1), { view: "front" }),
    step("**Fold 2:** that triangle folds in half along its line of symmetry — the halves match again. Now it is a triangle with **three different sides**.", cardFoldAt("tri", [{ pts: [[0.5, 0.06], [0.8, 0.5], [0.5, 0.94]], color: blue }], 90, 1), { view: "front" }),
    step("A triangle with all sides different has **no** fold that gives matching halves. So the most is **2** folds.\n\n**Answer: option c, 2.**", cardFoldAt("tri2", [{ pts: [[0.5, 0.06], [0.8, 0.5], [0.5, 0.5]], color: blue }], 0, 0), { view: "front" }),
  ],
};
V["CBSE-5-CT-07-04"] = {
  title: "Folding a pentagon in half",
  steps: [
    step("A regular pentagon can be folded in half only along a **line of symmetry**: from a corner to the middle of the opposite side.", cardFoldAt("p", shp("pentagon"), 0, 0), { view: "front" }),
    step("**Fold 1:** the halves match exactly ✓. The folded paper is half a pentagon: a shape with 4 sides of **different** lengths.", cardFoldAt("p", shp("pentagon"), 0, 1), { view: "front" }),
    step("This new shape has no line of symmetry, so it cannot be folded into two matching halves, and the paper cannot be unfolded. Only **1** fold is possible.\n\n**Answer: option b, 1.**", cardFoldAt("p", shp("pentagon"), 0, 1), { view: "front", zoom: 1.2 }),
  ],
};
V["CBSE-5-CT-10-05"] = {
  title: "Folding a circle in half",
  steps: [
    step("A circle folds into two equal halves whenever the fold goes through its **centre**.", cardFoldAt("c", [{ pts: SHAPES.circle, color: blue }], 0, 1), { view: "front" }),
    step("Turn the fold line a little: it still goes through the centre, and the halves still match.", cardFoldAt("c", [{ pts: SHAPES.circle, color: blue }], 40, 1), { view: "front" }),
    step("And again — any angle works.", cardFoldAt("c", [{ pts: SHAPES.circle, color: blue }], 110, 1), { view: "front" }),
    step("There are **endlessly many** lines through the centre, so far **more than 100** ways.\n\n**Answer: option d, more than 100.**", cardFoldAt("c", [{ pts: SHAPES.circle, color: blue }], 160, 0), { view: "front" }),
  ],
};
V["HB-5-CT-10-5"] = {
  title: "Which rectangle folds into a square?",
  steps: (() => {
    const f = (t: number) => foldSheet({ cols: 8, rows: 4, dir: "v", at: 4, move: "second", t, color: "#e0f2fe", back: "#7dd3fc" });
    return [
      step("Folding in half **halves the longer side**. For a square, half of the longer side must equal the shorter side. Try **8 cm by 4 cm**.", [...f(0), label("a", "8 cm", [0, 0.4, -0.6]), label("b", "4 cm", [-4.6, 0.3, 2])], { yaw: 0, pitch: 70 }),
      step("Fold it in half…", f(0.5), SIDE),
      step("…it becomes **4 cm by 4 cm**: a square ✓. (6 × 4 → 3 × 4, 9 × 6 → 4.5 × 6, 10 × 6 → 5 × 6 are not squares.)\n\n**Answer: option c, 8 cm by 4 cm.**", [...f(1), label("s", "4 cm × 4 cm", [-2, 0.5, -0.6])], { yaw: 0, pitch: 70 }),
    ];
  })(),
};
V["HB-5-CT-10-6"] = {
  title: "Which cloth folds into a square?",
  steps: (() => {
    const f = (t: number) => foldSheet({ cols: 14, rows: 7, dir: "v", at: 7, move: "second", t, color: "#fce7f3", back: "#f9a8d4", grid: false });
    return [
      step("Folding in half halves the longer side; for a square it must then equal the shorter side. Try **14 cm by 7 cm**.", [...f(0), label("a", "14 cm", [0, 0.5, -0.8]), label("b", "7 cm", [-7.8, 0.4, 3.5])], { yaw: 0, pitch: 70 }),
      step("Fold it in half…", f(0.5), SIDE),
      step("…14 ÷ 2 = 7: it becomes **7 cm by 7 cm**, a square ✓. (10 × 4 → 5 × 4, 15 × 9 → 7.5 × 9, 12 × 8 → 6 × 8 are not squares.)\n\n**Answer: option d, 14 cm by 7 cm.**", [...f(1), label("s", "7 cm × 7 cm", [-3.5, 0.6, -0.8])], { yaw: 0, pitch: 70 }),
    ];
  })(),
};

// ----- CBSE Class 6 & 7 folding -----
V["CBSE-6-CT-06-04"] = {
  title: "Folding to get a perimeter of 16 cm",
  steps: (() => {
    const f = (t: number) => foldSheet({ cols: 8, rows: 4, dir: "v", at: 4, move: "second", t, color: "#e0f2fe", back: "#7dd3fc" });
    return [
      step("The sheet is **8 cm by 4 cm**. With no fold its perimeter is 8 + 4 + 8 + 4 = **24 cm** — too big.", [...f(0), label("a", "8 cm", [0, 0.4, -2.6], INKC, 0.8), label("b", "4 cm", [-4.8, 0.3, 0], INKC, 0.8)], { yaw: 0, pitch: 70 }),
      step("**Fold 1:** fold it in half along the dotted line. The 8 cm side is halved to **4 cm**; the 4 cm side stays the same.", f(0.5), SIDE),
      step("The folded sheet is **4 cm by 4 cm**, a square. Perimeter = 4 + 4 + 4 + 4 = **16 cm** ✓. So **1** fold is enough.\n\n**Answer: option b, 1.**", [...f(1), label("s", "4 cm × 4 cm", [-2, 0.5, -2.6], INKC, 0.8)], { yaw: 0, pitch: 70 }),
    ];
  })(),
};
V["CBSE-6-CT-09-02"] = {
  title: "Cutting a triangle from a folded square",
  steps: (() => {
    const W = "#ffffff";
    const whole: Shape[] = [rectS(0.1, 0.1, 0.9, 0.9, W)];
    const cut: Shape[] = [{ pts: [[0.1, 0.1], [0.9, 0.1], [0.9, 0.38], [0.76, 0.5], [0.9, 0.62], [0.9, 0.9], [0.1, 0.9], [0.1, 0.62], [0.24, 0.5], [0.1, 0.38]], color: W, stroke: INKC }];
    const notch = path([[0.1, 0.38], [0.24, 0.5], [0.1, 0.62]], "#e11d48", 6);
    return [
      step("We start with a **square sheet**. The dotted line down the middle is the fold line.", cardFold("g", whole, "v", "right", 0), { view: "front" }),
      step("**Step 1:** the **right half** is folded over onto the left half. Now the left edge of the folded paper has **two layers**: the left edge and the right edge of the sheet lie on top of each other.", cardFold("g", whole, "v", "right", 1), { yaw: -20, pitch: 15 }),
      step("**Step 2:** a triangle is cut from the **left (outer) edge** of the folded paper, through both layers.", [...cardFold("g", whole, "v", "right", 1), { id: "nt", kind: "card", pos: [0, 1.2, 0.05], w: 2.2, h: 2.2, clear: true, shapes: [notch] }], { view: "front" }),
      step("Unfold: the cut was made in both layers, so a triangle is missing from the **left edge** and its mirror image from the **right edge**.", cardFold("c", cut, "v", "right", 0.5), { yaw: -25, pitch: 15 }),
      step("The opened sheet has a triangle notch on **both sides**, facing each other. That is shape **c**.\n\n**Answer: option c.**", cardFold("c", cut, "v", "right", 0), { view: "front" }),
    ];
  })(),
};
V["CBSE-6-CT-09-04"] = {
  title: "Counting triangles on a folded transparent sheet",
  steps: (() => {
    const L: [number, number][][] = [
      [[0.5, 0.2], [0.1625, 0.6125], [0.5, 0.6125]],
      [[0.331, 0.406], [0.331, 0.6125]],
      [[0.3875, 0.3375], [0.5, 0.3375]],
      [[0.5, 0.631], [0.3125, 0.8], [0.5, 0.8]],
    ];
    const ink = (mirrorToo: boolean): Shape[] => [rectS(0.06, 0.08, 0.94, 0.92, "rgba(255,255,255,0.35)"), ...L.map((p) => path(p)), ...(mirrorToo ? L.map((p) => path(p.map(([x, y]) => [1 - x, y] as [number, number]))) : [])];
    const hl = (pts: [number, number][]): Shape => ({ pts, color: "rgba(253,224,71,0.75)", stroke: "#ca8a04", width: 5 });
    const T: Shape[] = [
      hl([[0.1625, 0.6125], [0.331, 0.406], [0.331, 0.6125]]), hl([[0.8375, 0.6125], [0.669, 0.406], [0.669, 0.6125]]),
      { ...hl([[0.1625, 0.6125], [0.5, 0.2], [0.8375, 0.6125]]), color: "rgba(253,224,71,0.45)" },
      { ...hl([[0.3875, 0.3375], [0.5, 0.2], [0.6125, 0.3375]]), color: "rgba(249,115,22,0.75)", stroke: "#c2410c" }, { ...hl([[0.3125, 0.8], [0.5, 0.631], [0.6875, 0.8]]), color: "rgba(249,115,22,0.75)", stroke: "#c2410c" },
    ];
    const card = (id: string, sh: Shape[], z = 0): Obj => ({ id, kind: "card", pos: [0, 1.2, z], w: 2.4, h: 2.4, clear: true, shapes: sh });
    return [
      step("The lines are drawn only on the **left** of AB (AB itself is not part of the drawing). On the left there is **1 complete** small triangle; the other three shapes are **half-triangles** open on AB.", [...cardFold("s", ink(false), "v", "left", 0, [0, 1.2, 0], 2.4), label("A", "A", [0, 2.65, 0]), label("Bb", "B", [0, -0.25, 0])], { view: "front" }),
      step("Fold the transparent sheet along AB: the left half turns over onto the right half, and its lines show through as a **mirror image**…", cardFold("s", ink(false), "v", "left", 0.5, [0, 1.2, 0], 2.4), { yaw: 25, pitch: 15 }),
      step("…so the symmetrical sheet shows the drawing **and its mirror image** on the two sides of AB.", [card("full", ink(true)), label("A", "A", [0, 2.65, 0]), label("Bb", "B", [0, -0.25, 0])], { view: "front" }),
      step("The complete small triangle on the left gets a **twin on the right**: 2 triangles.", [card("full", ink(true)), card("h1", T.slice(0, 2), 0.02)], { view: "front" }),
      step("Each half-triangle joins its mirror half to make **one whole triangle**: the small top one and the bottom one (orange) and the big one (yellow) — 3 more. Total 2 + 3 = **5 triangles**.\n\n**Answer: option c, 5.**", [card("full", ink(true)), card("h1", T.slice(0, 2), 0.02), card("h2", T.slice(2), 0.01)], { view: "front" }),
    ];
  })(),
};
V["CBSE-6-CT-09-05"] = {
  title: "Folding twice and cutting off the arms",
  steps: (() => {
    const W = "#e0e7ff";
    const a = 0.2586, b = 0.7414, p = 0.4, q = 0.6;
    const full: Shape[] = [{ pts: [[0.03, p], [a, p], [p, a], [q, a], [b, p], [0.97, p], [0.97, q], [b, q], [q, b], [p, b], [a, q], [0.03, q]], color: W, stroke: INKC }];
    const oct: Shape[] = [{ pts: [[a, p], [p, a], [q, a], [b, p], [b, q], [q, b], [p, b], [a, q]], color: W, stroke: INKC }];
    const halfFull: Shape[] = [{ pts: [[0.5, a], [q, a], [b, p], [0.97, p], [0.97, q], [b, q], [q, b], [0.5, b]], color: W, stroke: INKC }];
    const halfOct: Shape[] = [{ pts: [[0.5, a], [q, a], [b, p], [b, q], [q, b], [0.5, b]], color: W, stroke: INKC }];
    const cutLine: Obj = { id: "cut", kind: "line", points: [[(b - 0.5) * 2.4, 1.0, 0.08], [(b - 0.5) * 2.4, 1.95, 0.08]], color: "#e11d48", dashed: true };
    const v1 = (t: number, sh = full, ln = t < 1) => cardFold(`v${sh === full ? "f" : "o"}`, sh, "v", "left", t, [0, 1.2, 0], 2.4, ln);
    const h1 = (t: number, sh = halfFull, ln = t < 1) => cardFold(`h${sh === halfFull ? "f" : "o"}`, sh, "h", "bottom", t, [0, 1.2, 0.03], 2.4, ln);
    return [
      step("The paper has a middle part with slanted corners and an **arm** on each side.", v1(0), { view: "front", zoom: 1.5 }),
      step("**Fold 1 (vertical):** the left half turns over onto the right half.", [...v1(1), ...h1(0, halfFull, false)], { yaw: -15, pitch: 15, zoom: 1.5 }),
      step("**Fold 2 (horizontal):** the bottom half folds up onto the top half. The paper is now a **quarter** of the shape, 4 layers thick.", h1(1), { yaw: -15, pitch: 25, zoom: 1.5 }),
      step("Cut along the dotted line, through all 4 layers: this cuts off the **arm**.", [...h1(1), cutLine], { view: "front", zoom: 1.5 }),
      step("The arm piece falls away. Only the slanted part of the middle is left.", h1(1, halfOct), { view: "front", zoom: 1.5 }),
      step("Unfold the horizontal fold: the arm is gone **above and below** the fold.", [...h1(0, halfOct), ...v1(1, oct, false)], { yaw: -15, pitch: 25, zoom: 1.5 }),
      step("Unfold the vertical fold: the arms are gone on **both sides**. What is left is the middle part — a shape with **8 equal sides** (a regular octagon).", v1(0, oct), { yaw: -15, pitch: 15, zoom: 1.5 }),
      step("A regular octagon has a line of symmetry through each pair of opposite corners (4) and through each pair of opposite sides (4): **8 lines of symmetry**.\n\n**Answer: option d, 8.**", [...v1(0, oct).filter((o) => !o.id.endsWith("line")), ...[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((d, k) => symLine(`sy${k}`, d, [0, 1.2, 0.05], 1.6))], { view: "front", zoom: 1.5 }),
    ];
  })(),
};
V["CBSE-7-CT-07-05"] = {
  title: "Folding a parallelogram into an equilateral triangle",
  steps: (() => {
    const s = 0.036, h = 8.66;
    const P = (x: number, y: number): [number, number] => [0.05 + x * s, 0.5 + (h / 2 - y) * s];
    const poly = (...pts: [number, number][]): Shape[] => [{ pts: pts.map(([x, y]) => P(x, y)), color: "#fde68a", stroke: INKC }];
    const pos: [number, number, number] = [0, 1.2, 0], S = 4;
    const f1 = (t: number) => cardFoldLine("f1", poly([0, 0], [20, 0], [25, h], [5, h]), P(10, 0), P(5, h), P(3, 1), t, pos, S, { line: t < 1, k: 1.6 });
    const f2 = (t: number, line = t < 1) => cardFoldLine("f2", poly([10, 0], [20, 0], [25, h], [5, h]), P(20, 0), P(15, h), P(24, h - 1), t, pos, S, { z: 0.04, line, k: 1.6 });
    const f3 = (t: number, line = t < 1) => cardFoldLine("f3", poly([10, 0], [20, 0], [15, h], [5, h]), P(10, 0), P(15, h), P(6, h - 1), t, pos, S, { z: 0.08, line, k: 1.6 });
    const V3 = { yaw: -12, pitch: 18, zoom: 3 };
    const FR = { view: "front" as const, zoom: 3 };
    return [
      step("The sheet is a parallelogram with sides **20 cm** and **10 cm** and a **60°** corner. An equilateral triangle needs three equal sides and 60° corners — we aim for sides of **10 cm**. (One fold cannot make a triangle.)", [...f1(0), label("t", "20 cm", [0.2, 2.1, 0], INKC, 0.5), label("l", "10 cm", [-1.95, 1.2, 0], INKC, 0.5)], FR),
      step("**Fold 1:** fold the 60° corner over along the dotted line. It is an equilateral triangle, so it lands exactly on the paper. The sheet becomes a **trapezium**.", [...f1(1), ...f2(0, false)], V3),
      step("**Fold 2:** fold the other 60° corner the same way. Now every side is **10 cm**: a **rhombus**.", [...f2(1), ...f3(0, false)], V3),
      step("**Fold 3:** fold the rhombus along its **short diagonal** (also 10 cm). The two halves are equilateral triangles and lie exactly on top of each other.", f3(0.5), { ...V3, zoom: 5 }),
      step("The result is an **equilateral triangle** with 10 cm sides. It took **3** folds.\n\n**Answer: option c, 3.**", f3(1), FR),
    ];
  })(),
};

export const FOLDING = V;
export type { Obj };
void label;
