// Line symmetry, mirror images and water images (help books and CBSE).
import type { Obj, Visual, Vec3 } from "../../../src/lib/visual3d";
import { step } from "./build";
import { label, symLine, regular, cardFoldLine, circlePts, rotPts, type Shape } from "./kits";

const V: Record<string, Visual> = {};
const BLUE = "#4f46e5";
const RED = "#e11d48";
const FR = { view: "front" as const };

// ---------- helpers ----------
type Extra = Partial<Omit<Extract<Obj, { kind: "card" }>, "kind" | "id">>;
/** A letter / word / number card. */
const txt = (id: string, text: string, pos: Vec3, w = 1.6, h = 1.6, extra: Extra = {}): Obj => ({ id, kind: "card", pos, w, h, text, ink: BLUE, ...extra });
/** The fold test: a see-through red copy laid on top, then flipped across the line (left–right "v" or top–bottom "h"). */
const ghostTxt = (id: string, text: string, pos: Vec3, dir: "v" | "h", flipped: boolean, w = 1.6, h = 1.6): Obj =>
  ({ id, kind: "card", pos: [pos[0], pos[1], pos[2] + 0.03], w, h, text, ink: RED, clear: true, opacity: 0.55, ...(dir === "v" ? { flipX: flipped ? -1 : 1 } : { flipY: flipped ? -1 : 1 }) });
const ghostShape = (id: string, pts: [number, number][], pos: Vec3, dir: "v" | "h", flipped: boolean, size = 2): Obj =>
  ({ id, kind: "card", pos: [pos[0], pos[1], pos[2] + 0.03], w: size, h: size, clear: true, opacity: 0.6, shapes: [{ pts, color: "rgba(225,29,72,0.35)", stroke: RED, width: 6 }], ...(dir === "v" ? { flipX: flipped ? -1 : 1 } : { flipY: flipped ? -1 : 1 }) });
const shapeC = (id: string, pts: [number, number][], pos: Vec3, color: string, size = 2, glow = false): Obj =>
  ({ id, kind: "card", pos, w: size, h: size, shapes: [{ pts, color, stroke: "#1f2340", width: 8 }], glow });
/** A grid picture (rows of "#" = blue square, "." = white square). */
const grid = (id: string, pixels: string[], pos: Vec3, size = 1.5, extra: Extra = {}): Obj =>
  ({ id, kind: "card", pos, w: size * (pixels[0].length / Math.max(pixels.length, pixels[0].length)), h: size * (pixels.length / Math.max(pixels.length, pixels[0].length)), pixels, ink: BLUE, ...extra });
const vMirror = (id: string, x: number, y: number, h: number, color = RED): Obj => ({ id, kind: "plane", pos: [x, y, 0], rot: [0, 90, 0], w: 0.6, h, color });
const hMirror = (id: string, x: number, y: number, w: number, color = RED): Obj => ({ id, kind: "plane", pos: [x, y, 0], rot: [90, 0, 0], w, h: 0.6, color });

// ---------- Class 3 ----------
V["HB-3-CT-14-7"] = {
  title: "Which shape has exactly 3 lines of symmetry?",
  steps: (() => {
    const xs = [-3.4, -1.15, 1.15, 3.4];
    const sq: [number, number][] = [[0.15, 0.15], [0.85, 0.15], [0.85, 0.85], [0.15, 0.85]];
    const rc: [number, number][] = [[0.05, 0.25], [0.95, 0.25], [0.95, 0.75], [0.05, 0.75]];
    const tr = regular(3, 0.45, -90).map(([x, y]) => [x, y + 0.08] as [number, number]);
    const ci = regular(48, 0.42, 0);
    const pts = [sq, rc, tr, ci];
    const names = ["Square", "Rectangle", "Equal-sided triangle", "Circle"];
    const cols = ["#fde68a", "#bbf7d0", "#bfdbfe", "#fbcfe8"];
    const base = (glow = -1) => [...pts.map((p, k) => shapeC(`s${k}`, p, [xs[k], 1.2, 0], cols[k], 2, k === glow)), ...names.map((n, k) => label(`n${k}`, n, [xs[k], -0.1, 0], "#1f2340", 0.32))];
    const lines = (k: number, degs: number[], c: Vec3 = [xs[k], 1.2, 0], len = 2.1) => degs.map((d, j) => symLine(`l${k}-${j}`, d, c, len));
    const triC: Vec3 = [xs[2], 1.2 - 0.08 * 2, 0];
    return [
      step("A **line of symmetry** splits a shape into two halves that match exactly when folded. Count the lines for each shape.", base(), FR),
      step("**Square:** up, across and both diagonals — **4** lines. **Rectangle:** only up and across (the diagonals do not fold onto each other) — **2** lines.", [...base(), ...lines(0, [0, 45, 90, 135]), ...lines(1, [0, 90])], FR),
      step("**Triangle with equal sides:** a line from each corner to the middle of the opposite side — **3** lines. **Circle:** any line through the centre works — **very many** lines.", [...base(), ...lines(0, [0, 45, 90, 135]), ...lines(1, [0, 90]), ...lines(2, [0, 60, 120], triC), ...lines(3, [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5])], FR),
      step("Only the **triangle with equal sides** has exactly 3 lines of symmetry.\n\n**Answer: option c.**", [...base(2), ...lines(2, [0, 60, 120], triC)], FR),
    ];
  })(),
};
V["HB-3-CT-14-9"] = {
  title: "Which word looks the same in still water?",
  steps: (() => {
    const words = ["BOOK", "MOM", "WOW", "TOT"], xs = [-3.6, -1.2, 1.2, 3.6];
    const w = (k: number, glow = false) => txt(`w${k}`, words[k], [xs[k], 1.7, 0], 2.1, 0.9, { glow });
    const r = (k: number, down: boolean, glow = false) => txt(`r${k}`, words[k], [xs[k], down ? 0.6 : 1.7, down ? 0 : -0.02], 2.1, 0.9, { flipY: down ? -1 : 1, glow, ink: "#0284c7" });
    const water: Obj = { id: "water", kind: "plane", pos: [0, 1.15, -0.05], w: 10, h: 0.05, color: "#38bdf8" };
    return [
      step("A word's **water image** is seen below it. Still water acts like a mirror lying flat: **top and bottom swap**, left and right stay.", [...[0, 1, 2, 3].map((k) => w(k)), ...[0, 1, 2, 3].map((k) => r(k, false)), water], FR),
      step("Flip each word down into the water…", [...[0, 1, 2, 3].map((k) => w(k)), ...[0, 1, 2, 3].map((k) => r(k, true)), water], FR),
      step("**M** turns into a **W** shape and **W** into an **M** shape, so MOM looks like WOW and WOW looks like MOM. **T** becomes an upside-down T. But **B, O and K** have matching tops and bottoms.", [...[0, 1, 2, 3].map((k) => w(k)), ...[0, 1, 2, 3].map((k) => r(k, true)), water], { view: "front", zoom: 1.15 }),
      step("Only **BOOK** looks exactly the same in still water.\n\n**Answer: option a, BOOK.**", [...[0, 1, 2, 3].map((k) => w(k, k === 0)), ...[0, 1, 2, 3].map((k) => r(k, true, k === 0)), water], FR),
    ];
  })(),
};
V["HB-3-CT-14-19"] = {
  title: "Which number looks the same upside down?",
  steps: (() => {
    const ns = ["69", "66", "18", "86"], xs = [-3.3, -1.1, 1.1, 3.3];
    const n = (k: number, spin: number, glow = false) => txt(`n${k}`, ns[k], [xs[k], 1.3, 0], 1.8, 1.2, { spin, glow });
    const after = ["69 ✓", "99", "81", "98"];
    return [
      step("A **half turn** turns a number upside down: the top goes to the bottom **and** the left goes to the right.", [0, 1, 2, 3].map((k) => n(k, 0)), FR),
      step("Turn every card half way round…", [0, 1, 2, 3].map((k) => n(k, 180)), FR),
      step("Read them now: 69 → **69**, 66 → **99**, 18 → **81** (with a back-to-front 1), 86 → **98**. (A 6 turned upside down is a 9, and a 9 becomes a 6.)", [...[0, 1, 2, 3].map((k) => n(k, 180)), ...after.map((a, k) => label(`a${k}`, a, [xs[k], 0.2, 0], k === 0 ? "#16a34a" : "#1f2340", 0.45))], FR),
      step("Only **69** looks exactly the same after a half turn.\n\n**Answer: option a, 69.**", [...[0, 1, 2, 3].map((k) => n(k, 180, k === 0)), label("a0", "69 ✓", [xs[0], 0.2, 0], "#16a34a", 0.45)], FR),
    ];
  })(),
};

// letters: fold test with a see-through copy
export function letterTest(title: string, letters: string[], intro: string, tests: { dir: "v" | "h"; text: string }[], answer: number | number[], end: string): Visual {
  const sz = letters.length > 5 ? 1.2 : 1.7, gap = letters.length > 5 ? 1.35 : 2.1;
  const xs = letters.map((_, k) => (k - (letters.length - 1) / 2) * gap);
  const base = (glow: number | number[] = -1) => letters.map((l, k) => txt(`l${k}`, l, [xs[k], 1.2, 0], sz, sz, { glow: Array.isArray(glow) ? glow.includes(k) : k === glow }));
  const ghosts = (dir: "v" | "h", flipped: boolean) => letters.map((l, k) => ghostTxt(`g${k}`, l, [xs[k], 1.2, 0], dir, flipped, sz, sz));
  const lines = (dir: "v" | "h") => letters.map((_, k) => symLine(`sl${k}`, dir === "v" ? 0 : 90, [xs[k], 1.2, 0.05], sz + 0.2));
  const steps = [step(intro, [...base(), ...ghosts(tests[0].dir, false)], FR)];
  tests.forEach((t, i) => {
    if (i > 0) steps.push(step(t.text.split("|")[0], [...base(), ...ghosts(t.dir, false), ...lines(t.dir)], FR));
    steps.push(step(i > 0 ? t.text.split("|")[1] : t.text, [...base(), ...ghosts(t.dir, true), ...lines(t.dir)], FR));
  });
  steps.push(step(end, [...base(answer), ...lines(tests[tests.length - 1].dir)].slice(0, letters.length), FR));
  return { title, steps };
}
V["HB-3-CT-08-7"] = letterTest("Which letter folds into matching halves?", ["F", "G", "A", "J"],
  "A letter folds into two matching halves only if it has a **line of symmetry**. Test each letter: lay a see-through red copy on it…",
  [{ dir: "v", text: "…and flip the copy over a line down the middle. Where the red copy lies **exactly** on the letter, the halves match. Only **A** matches; F, G and J point the other way after the flip (and folding them across the middle does not work either)." }],
  2, "Only **A** can be folded into two matching halves.\n\n**Answer: option c, A.**");
V["HB-4-CT-11-7"] = letterTest("Vertical and horizontal symmetry", ["X", "H", "I", "A"],
  "We need letters with **both** a vertical line (left matches right) **and** a horizontal line (top matches bottom). Lay a see-through red copy on each letter…",
  [{ dir: "v", text: "**Vertical test:** flip the copy left–right. X, H, I and A all match ✓." }, { dir: "h", text: "**Horizontal test:** put the copy back…|…and flip it top–bottom. X, H and I still match ✓, but **A** turns upside down and does not match ✗." }],
  3, "A has only a vertical line of symmetry, so **A** does not show both kinds.\n\n**Answer: option d, the letter A.**");
V["HB-4-CT-11-8"] = letterTest("Only vertical symmetry", ["H", "M", "O", "E"],
  "We want a letter whose left matches its right (vertical line) but whose top does **not** match its bottom. Lay a see-through red copy on each letter…",
  [{ dir: "v", text: "**Vertical test:** flip left–right. H, M and O match ✓; **E** faces the other way ✗." }, { dir: "h", text: "**Horizontal test:** put the copy back…|…and flip top–bottom. H, O and E match ✓; **M** turns into a W shape ✗." }],
  1, "**M** has a vertical line of symmetry but no horizontal one.\n\n**Answer: option b, the letter M.**");

// shapes: vertical and horizontal tests
function shapeTest(title: string, pts: [number, number][], color: string, texts: [string, string, string, string]): Visual {
  const P: Vec3 = [0, 1.2, 0];
  const base = shapeC("s", pts, P, color, 2.4);
  return {
    title, steps: [
      step(texts[0], [base, ghostShape("g", pts, P, "v", false, 2.4)], FR),
      step(texts[1], [base, ghostShape("g", pts, P, "v", true, 2.4), symLine("lv", 0, [0, 1.2, 0.06], 2.8)], FR),
      step(texts[2], [base, ghostShape("g", pts, P, "h", true, 2.4), symLine("lh", 90, [0, 1.2, 0.06], 2.8)], FR),
      step(texts[3], [{ ...base, glow: true } as Obj], FR),
    ],
  };
}
V["HB-4-CT-11-13"] = shapeTest("Which kind of symmetry?", [[0.5, 0.08], [0.92, 0.45], [0.92, 0.92], [0.08, 0.92], [0.08, 0.45]], "#fde68a", [
  "The house shape. Lay a see-through red copy on it and test the two kinds of line.",
  "**Vertical line** through the top point: flip the copy left–right. It lies exactly on the shape ✓.",
  "**Horizontal line** across the middle: flip the copy top–bottom. The point is now at the bottom — it does **not** match ✗.",
  "So the shape has **only vertical symmetry**.\n\n**Answer: option a.**",
]);
V["HB-4-CT-11-14"] = shapeTest("Which kind of symmetry?", [[0.32, 0.12], [0.94, 0.12], [0.68, 0.88], [0.06, 0.88]], "#fbcfe8", [
  "The slanted shape (a parallelogram). Lay a see-through red copy on it and test the two kinds of line.",
  "**Vertical line:** flip the copy left–right. It leans the **other way** — no match ✗.",
  "**Horizontal line:** flip it top–bottom. Again it leans the other way — no match ✗.",
  "Neither line works, so the figure has **no line symmetry**.\n\n**Answer: option d.**",
]);

// ---------- grid mirror images ----------
function gridMirror(title: string, A: string[], dir: "v" | "h", options: string[][], answer: number, texts: [string, string, string]): Visual {
  const pA: Vec3 = dir === "v" ? [-1.1, 1.6, 0] : [0, 2.6, 0];
  const pM: Vec3 = dir === "v" ? [1.1, 1.6, 0] : [0, 0.9, 0];
  const mir = dir === "v" ? vMirror("m", 0, 1.6, 1.9) : hMirror("m", 0, 1.75, 1.9);
  const oPos = (k: number): Vec3 => [(k - 1.5) * 1.75, -0.75, 0];
  const optCards = (glow: number) => [...options.map((o, k) => grid(`o${k}`, o, oPos(k), 1.35, { glow: k === glow })), ...options.map((_, k) => label(`ol${k}`, "abcd"[k], [oPos(k)[0], -1.75, 0], "#1f2340", 0.5))];
  const flipKey = dir === "v" ? "flipX" : "flipY";
  return {
    title, steps: [
      step(texts[0], [grid("A", A, pA), mir, grid("I", A, pA, 1.5, { opacity: 0 })], FR),
      step(texts[1], [grid("A", A, pA), mir, grid("I", A, pM, 1.5, { [flipKey]: -1 })], FR),
      step(texts[2], [grid("A", A, pA), mir, grid("I", A, pM, 1.5, { [flipKey]: -1, glow: true }), ...optCards(answer)], FR),
    ],
  };
}
V["HB-4-CT-11-9"] = gridMirror("Mirror on the right", ["##.", "#..", ".##"], "v", [[".##", "..#", "##."], ["##.", "#..", ".##"], [".##", "#..", "##."], ["##.", "..#", ".##"]], 0, [
  "Image A with a vertical mirror line XY on its **right**.",
  "In a vertical mirror **left and right swap**, top and bottom stay. Flip A across the mirror: the blue column on the left of A moves to the **right**, and the blue pair on the bottom right moves to the **bottom left**.",
  "Compare with the options: only **a** has every square in the right place.\n\n**Answer: option a.**",
]);
V["HB-4-CT-11-10"] = gridMirror("Mirror below", [".##", "#..", "#.#"], "h", [["##.", "..#", "#.#"], ["#.#", "..#", "##."], ["#.#", "#..", ".##"], [".##", "#..", "#.#"]], 2, [
  "Image A with a horizontal mirror line XY **below** it.",
  "In a horizontal mirror **top and bottom swap**, left and right stay. Flip A down across the mirror: the bottom row (blue, white, blue) becomes the **top** row, and the top row (white, blue, blue) becomes the **bottom** row.",
  "Compare with the options: only **c** matches.\n\n**Answer: option c.**",
]);
function completeHalf(title: string, half: string[], dir: "v" | "h", options: string[][], answer: number, texts: [string, string, string]): Visual {
  const s = 0.5;
  const cols = half[0].length, rows = half.length;
  const w = cols * s, h = rows * s;
  const pG: Vec3 = dir === "v" ? [-w / 2, 1.5, 0] : [0, 1.5 + h / 2, 0];
  const pQ: Vec3 = dir === "v" ? [w / 2, 1.5, 0] : [0, 1.5 - h / 2, 0];
  const cell = (id: string, p: string[], pos: Vec3, extra: Extra = {}): Obj => ({ id, kind: "card", pos, w, h, pixels: p, ink: BLUE, ...extra });
  const q: Obj = { id: "q", kind: "card", pos: [pQ[0], pQ[1], -0.01], w, h, text: "?", color: "#fef9c3", ink: "#1f2340" };
  const line = symLine("ln", dir === "v" ? 0 : 90, [0, 1.5, 0.05], (dir === "v" ? h : w) + 0.5);
  const oy = 1.5 - h - 0.6 - h / 2;
  const oPos = (k: number): Vec3 => [(k - 1.5) * (w + 0.8), oy, 0];
  const opts = (glow: number) => [...options.map((o, k) => cell(`o${k}`, o, oPos(k), { glow: k === glow })), ...options.map((_, k) => label(`ol${k}`, "abcd"[k], [oPos(k)[0], oy - h / 2 - 0.35, 0], "#1f2340", 0.45))];
  const key = dir === "v" ? "flipX" : "flipY";
  return {
    title, steps: [
      step(texts[0], [cell("g", half, pG), q, line, cell("m", half, pG, { opacity: 0 }), ...opts(-1)], FR),
      step(texts[1], [cell("g", half, pG), q, line, cell("m", half, pQ, { [key]: -1 }), ...opts(-1)], FR),
      step(texts[2], [cell("g", half, pG), line, cell("m", half, pQ, { [key]: -1, glow: true }), ...opts(answer)], FR),
    ],
  };
}
V["HB-4-CT-11-17"] = completeHalf("Complete the symmetrical picture", ["#.", ".#", "#.", "##"], "v", [["##", ".#", "#.", ".#"], ["##", "#.", ".#", "#."], [".#", "#.", ".#", "##"], ["#.", ".#", "#.", "##"]], 2, [
  "The picture is symmetrical about the red dotted line, so the box **?** must be the **mirror image** of the given half.",
  "Flip the given half across the vertical line: **left and right swap** in every row. Row by row: blue-white → white-blue, white-blue → blue-white, blue-white → white-blue, blue-blue stays blue-blue.",
  "That flipped half is option **c**.\n\n**Answer: option c.**",
]);
V["HB-4-CT-11-18"] = completeHalf("Complete the symmetrical picture", ["#..#", "###."], "h", [["#..#", "###."], [".###", "#..#"], ["#..#", ".###"], ["###.", "#..#"]], 3, [
  "The picture is symmetrical about the red dotted line, so the box **?** must be the **mirror image** of the top half.",
  "Flip the top half down across the line: **top and bottom swap**. The row next to the line (blue, blue, blue, white) stays next to the line, so it becomes the **top** row of the missing part; blue-white-white-blue goes to the bottom.",
  "That is option **d**.\n\n**Answer: option d.**",
]);
function twoMirrors(title: string, B: string[], second: "v" | "h", texts: [string, string, string, string]): Visual {
  const g = (id: string, p: string[], pos: Vec3, extra: Extra = {}) => grid(id, p, pos, 1.5, extra);
  const pB: Vec3 = [second === "v" ? 0 : -1, 1.4, 0];
  const pA: Vec3 = [pB[0] + (second === "v" ? -2 : 2), 1.4, 0];
  const pC: Vec3 = second === "v" ? [2, 1.4, 0] : [pB[0], -0.6, 0];
  const PQ = vMirror("PQ", pB[0] + (second === "v" ? -1 : 1), 1.4, 1.9);
  const ST = second === "v" ? vMirror("ST", 1, 1.4, 1.9, "#2563eb") : hMirror("ST", pB[0], 0.4, 1.9, "#2563eb");
  const labs = [label("lB", "B", [pB[0], 0.35, 0], "#1f2340", 0.4), label("lPQ", "PQ", [PQ.kind === "plane" ? PQ.pos[0] : 0, 2.6, 0], RED, 0.35), label("lST", "ST", second === "v" ? [1, 2.6, 0] : [pB[0] + 1.3, 0.4, 0], "#2563eb", 0.35)];
  return {
    title, steps: [
      step(texts[0], [g("B", B, pB), PQ, ST, g("A", B, pB, { opacity: 0 }), g("C", B, pB, { opacity: 0 }), ...labs], FR),
      step(texts[1], [g("B", B, pB), PQ, ST, g("A", B, pA, { flipX: -1 }), g("C", B, pB, { opacity: 0 }), ...labs, label("lA", "A", [pA[0], 0.35, 0], "#1f2340", 0.4)], FR),
      step(texts[2], [g("B", B, pB), PQ, ST, g("A", B, pA, { flipX: -1 }), g("C", B, pC, second === "v" ? { flipX: -1 } : { flipY: -1 }), ...labs, label("lA", "A", [pA[0], 0.35, 0], "#1f2340", 0.4), label("lC", "C", [pC[0] + (second === "v" ? 0 : -1.1), pC[1] - (second === "v" ? 1.05 : 0), 0], "#1f2340", 0.4)], FR),
      step(texts[3], [g("B", B, pB), PQ, ST, g("A", B, pA, { flipX: -1, glow: true }), g("C", B, pC, { ...(second === "v" ? { flipX: -1 } : { flipY: -1 }), glow: true }), ...labs, label("lA", "A", [pA[0], 0.35, 0], "#1f2340", 0.4), label("lC", "C", [pC[0] + (second === "v" ? 0 : -1.1), pC[1] - (second === "v" ? 1.05 : 0), 0], "#1f2340", 0.4)], FR),
    ],
  };
}
V["HB-4-CT-11-19"] = twoMirrors("Two vertical mirrors", ["##.", "#..", ".##"], "v", [
  "Image **B** is in the middle with a mirror on each side: **PQ** on the left and **ST** on the right. Both mirrors are **vertical**.",
  "Image **A** in mirror PQ: a vertical mirror swaps **left and right**.",
  "Image **C** in mirror ST: also a vertical mirror, so it also swaps **left and right** — the same flip.",
  "A and C are the **same** as each other (and both differ from B).\n\n**Answer: option b, same as each other.**",
]);
V["HB-4-CT-11-20"] = twoMirrors("A vertical and a horizontal mirror", ["##.", "#..", ".##"], "h", [
  "Image **B** with mirror **PQ** on its right (**vertical**) and mirror **ST** below it (**horizontal**).",
  "Image **A** in mirror PQ: a vertical mirror swaps **left and right**.",
  "Image **C** in mirror ST: a horizontal mirror swaps **top and bottom** — a different flip.",
  "Compare A and C square by square: they do not match. A and C are **different** from each other.\n\n**Answer: option a, different from each other.**",
]);

// ---------- Class 5 ----------
V["HB-5-CT-10-1"] = letterTest("Same in a vertical mirror", ["R", "M", "K", "E"],
  "A vertical mirror line through the middle swaps **left and right**. A letter looks the same only if its left half matches its right half. Lay a see-through red copy on each letter…",
  [{ dir: "v", text: "…and flip the copy left–right. R, K and E now face the other way ✗. Only **M** lies exactly on itself ✓." }],
  1, "**M** looks the same in a vertical mirror.\n\n**Answer: option b, M.**");
V["HB-5-CT-10-2"] = letterTest("Both lines of symmetry", ["F", "A", "H", "E"],
  "We need a letter with **both** a vertical and a horizontal line of symmetry. Lay a see-through red copy on each letter…",
  [{ dir: "v", text: "**Vertical test:** flip left–right. A and H match ✓; F and E face the other way ✗." }, { dir: "h", text: "**Horizontal test:** put the copy back…|…and flip top–bottom. H and E match ✓; F and A do not ✗." }],
  2, "Only **H** passed both tests.\n\n**Answer: option c, H.**");
V["HB-5-CT-10-3"] = {
  title: "Lines of symmetry of a regular pentagon",
  steps: (() => {
    const pts = regular(5, 0.44, -90).map(([x, y]) => [x, y + 0.04] as [number, number]);
    const c: Vec3 = [0, 1.2 - 0.04 * 2.4, 0.05];
    const base = (glow = false) => shapeC("p", pts, [0, 1.2, 0], "#fde68a", 2.4, glow);
    const ln = (n: number) => [0, 36, 72, 108, 144].slice(0, n).map((d, k) => symLine(`l${k}`, d, c, 2.7));
    return [
      step("A **regular** pentagon: 5 equal sides and 5 equal corners. Each line of symmetry joins a **corner** to the **middle of the opposite side**.", [base()], FR),
      step("Start at the top corner: the line goes straight down to the middle of the bottom side. Fold along it and the halves match ✓.", [base(), ...ln(1)], FR),
      step("Do the same from each of the other corners: every corner gives one line.", [base(), ...ln(5)], FR),
      step("5 corners → **5 lines of symmetry**.\n\n**Answer: option a, 5.**", [base(true), ...ln(5)], FR),
    ];
  })(),
};
V["HB-5-CT-10-4"] = {
  title: "Lines of symmetry of a rhombus",
  steps: (() => {
    const pts: [number, number][] = [[0.5, 0.05], [0.88, 0.5], [0.5, 0.95], [0.12, 0.5]];
    const P: Vec3 = [0, 1.2, 0];
    const base = (glow = false) => shapeC("r", pts, P, "#bfdbfe", 2.4, glow);
    const refl = (deg: number): [number, number][] => { const a = (deg * Math.PI) / 180, d = [Math.sin(a), -Math.cos(a)]; return pts.map(([x, y]) => { const v = [x - 0.5, y - 0.5], k = v[0] * d[0] + v[1] * d[1]; return [0.5 + 2 * k * d[0] - v[0], 0.5 + 2 * k * d[1] - v[1]] as [number, number]; }); };
    const ghost = (deg: number): Obj => ({ id: "g", kind: "card", pos: [0, 1.2, 0.03], w: 2.4, h: 2.4, clear: true, shapes: [{ pts: refl(deg), color: "rgba(225,29,72,0.25)", stroke: RED, width: 6 }] });
    const side = (180 / Math.PI) * Math.atan2(0.38, 0.45);
    return [
      step("A rhombus has 4 equal sides but its corners are **not** right angles. Test each possible fold line; the red outline shows where the folded half would land.", [base()], FR),
      step("**Along the long diagonal:** the folded half lands exactly on the other half ✓.", [base(), ghost(0), symLine("l1", 0, [0, 1.2, 0.05], 2.6)], FR),
      step("**Along the short diagonal:** again the halves match ✓.", [base(), ghost(90), symLine("l2", 90, [0, 1.2, 0.05], 2.6)], FR),
      step("**Through the middles of two opposite sides:** the folded half sticks out — no match ✗ (this would work only for a square). The same happens for the other pair of sides.", [base(), ghost(side), symLine("l3", side, [0, 1.2, 0.05], 2.6)], FR),
      step("Only the two diagonals work: **2 lines of symmetry**.\n\n**Answer: option b, 2.**", [base(true), symLine("l1", 0, [0, 1.2, 0.05], 2.6), symLine("l2", 90, [0, 1.2, 0.05], 2.6)], FR),
    ];
  })(),
};
V["HB-5-CT-10-14"] = {
  title: "Reflecting twice in parallel mirrors",
  steps: (() => {
    const P = [".##", ".#.", "#.."];
    const g = (id: string, x: number, extra: Extra = {}) => ({ ...grid(id, P, [x, 1.4, 0], 1.3, { ink: "#1f2340", ...extra }) });
    const AB = vMirror("AB", -0.9, 1.4, 1.7), CD = vMirror("CD", 1.4, 1.4, 1.7, "#2563eb");
    const labs = [label("lab", "AB", [-0.9, 2.5, 0], RED, 0.35), label("lcd", "CD", [1.4, 2.5, 0], "#2563eb", 0.35), label("lp", "P", [-2.1, 0.5, 0], "#1f2340", 0.4)];
    const opts = [["#.#", ".##", "#.."], [".##", ".#.", "#.."], ["##.", ".#.", "..#"], ["##.", "##.", "..#"]];
    const optCards = (glow: number) => [...opts.map((o, k) => grid(`o${k}`, o, [(k - 1.5) * 1.6, -0.8, 0], 1.2, { ink: "#1f2340", glow: k === glow })), ...opts.map((_, k) => label(`ol${k}`, "abcd"[k], [(k - 1.5) * 1.6, -1.7, 0], "#1f2340", 0.45))];
    return [
      step("Picture **P** with two vertical mirror lines on its right: first **AB**, then **CD** further right.", [g("P", -2.1), AB, CD, ...labs, g("m1", -2.1, { opacity: 0 }), g("m2", -2.1, { opacity: 0 })], FR),
      step("**Reflect in AB:** a vertical mirror swaps **left and right**. The black square at the bottom left of P is at the bottom **right** of the image.", [g("P", -2.1), AB, CD, ...labs, g("m1", 0.3, { flipX: -1 }), g("m2", 0.3, { opacity: 0, flipX: -1 })], FR),
      step("**Reflect that image in CD:** left and right swap **again**, so the picture turns back the way it started.", [g("P", -2.1), AB, CD, ...labs, g("m1", 0.3, { flipX: -1, opacity: 0.35 }), g("m2", 2.6)], FR),
      step("The final picture is **exactly like P**, just moved to the right. That is option **b**.\n\n**Answer: option b.**", [g("P", -2.1, { glow: true }), AB, CD, ...labs, g("m2", 2.6, { glow: true }), ...optCards(1)], FR),
    ];
  })(),
};
function letterPair(title: string, first: string, dir: "v" | "h", texts: [string, string, string]): Visual {
  const P: Vec3 = dir === "v" ? [-1.1, 1.3, 0] : [0, 2.2, 0];
  const Q: Vec3 = dir === "v" ? [1.1, 1.3, 0] : [0, 0.2, 0];
  const mir = dir === "v" ? vMirror("m", 0, 1.3, 1.9) : hMirror("m", 0, 1.2, 1.9);
  const key = dir === "v" ? "flipX" : "flipY";
  const card = (id: string, pos: Vec3, extra: Extra = {}) => txt(id, first, pos, 1.6, 1.6, extra);
  return {
    title, steps: [
      step(texts[0], [card("a", P), mir, card("b", P, { opacity: 0 })], FR),
      step(texts[1], [card("a", P), mir, card("b", Q, { [key]: -1 })], FR),
      step(texts[2], [card("a", P, { glow: true }), mir, card("b", Q, { [key]: -1, glow: true })], FR),
    ],
  };
}
V["HB-5-CT-10-15"] = letterPair("Mirror letters (vertical mirror)", "b", "v", [
  "Put the letter **b** next to a **vertical** mirror. A vertical mirror swaps **left and right**; top and bottom stay.",
  "The round part of **b** was on the right; in the mirror it is on the **left**, and the tall stick is still at the top. That is the letter **d**.",
  "So **b and d** are mirror images in a vertical mirror. (b and p, u and n, m and w are top–bottom flips instead.)\n\n**Answer: option a, b and d.**",
]);
V["HB-5-CT-10-16"] = letterPair("Mirror letters (horizontal mirror)", "b", "h", [
  "Put the letter **b** above a **horizontal** mirror. A horizontal mirror swaps **top and bottom**; left and right stay.",
  "The tall stick of **b** went up; in the mirror it goes **down**, and the round part stays on the right. That is the letter **p**.",
  "So **b and p** are mirror images in a horizontal mirror. (p and q, b and d are left–right flips; d and p is a half turn.)\n\n**Answer: option b, b and p.**",
]);

// ---------- Class 8 ----------
V["HB-8-CT-04-15"] = {
  title: "Two mirror-image triangles make a…",
  steps: (() => {
    const T = (x: number, y: number): [number, number] => [0.15 + x * 0.17, 0.85 - y * 0.17];
    const A = T(0, 0), B = T(4, 0), C = T(0, 3), A2 = T(2.88, 3.84);
    const sh = [{ pts: [A, B, A2, C], color: "#bbf7d0", stroke: "#1f2340", width: 7 }];
    const f = (t: number) => cardFoldLine("k", sh, B, C, A2, t, [0, 1.2, 0], 3, { k: 1.6, line: true });
    const W = (u: number, v: number): Vec3 => [(u - 0.5) * 3, 1.2 - (v - 0.5) * 3, 0.1];
    const L1 = [label("s4", "4 cm", W(0.49, 0.92), "#1f2340", 0.35), label("s3", "3 cm", W(0.06, 0.6), "#1f2340", 0.35), label("s5", "5 cm", W(0.55, 0.55), RED, 0.35)];
    const L2 = [label("t4", "4 cm", W(0.83, 0.5), "#1f2340", 0.35), label("t3", "3 cm", W(0.36, 0.2), "#1f2340", 0.35)];
    const Z = { view: "front" as const, zoom: 2.6 };
    return [
      step("A right-angled triangle with sides **3 cm, 4 cm and 5 cm**. Its mirror image is lying exactly on top of it.", [...f(1), ...L1], Z),
      step("Flip the mirror image over the **5 cm side** (the red dotted line), like opening a book…", [...f(0.5), ...L1], { yaw: -25, pitch: 20, zoom: 4 }),
      step("…the two triangles now share the 5 cm side. The **two 4 cm sides** meet at one end and the **two 3 cm sides** at the other.", [...f(0), ...L1, ...L2], Z),
      step("Sides 4, 4, 3, 3: **two pairs of equal sides next to each other** — that is a **kite** (not a rhombus, whose 4 sides are all equal; not a rectangle or parallelogram, whose equal sides are opposite).\n\n**Answer: option a, kite.**", [...f(0), ...L1.slice(0, 2), ...L2], Z),
    ];
  })(),
};

// ---------- CBSE ----------
V["CBSE-3-CT-14-04"] = letterTest("Which pair changes in a vertical mirror?", ["A", "H", "O", "T", "U", "Y", "M", "N"],
  "A letter keeps the same image in a vertical mirror only if its **left half matches its right half**. Lay a see-through red copy on each letter of the four pairs…",
  [{ dir: "v", text: "…and flip every copy left–right. A, H, O, T, U, Y and M all lie exactly on themselves ✓. **N** comes out **backwards** ✗." }],
  7, "The pair **M and N** does not give the same image, because of N.\n\n**Answer: option d, M and N.**");
V["CBSE-3-CT-14-05"] = {
  title: "Mirror image of a block pattern",
  steps: (() => {
    const K = "#111827", Wt = "#ffffff";
    const r = (x0: number, y0: number, x1: number, y1: number, c: string): Shape => ({ pts: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], color: c, stroke: K, width: 5 });
    const sh: Shape[] = [
      r(0.04, 0.08, 0.32, 0.34, K), r(0.34, 0.08, 0.62, 0.34, Wt),
      r(0.04, 0.37, 0.32, 0.63, Wt), r(0.34, 0.37, 0.62, 0.63, Wt), r(0.42, 0.44, 0.55, 0.57, K),
      r(0.04, 0.66, 0.32, 0.92, Wt), r(0.34, 0.66, 0.62, 0.92, K),
      r(0.67, 0.08, 0.95, 0.2, Wt), r(0.67, 0.2, 0.95, 0.42, K), r(0.67, 0.42, 0.95, 0.54, Wt), r(0.67, 0.54, 0.95, 0.78, K), r(0.67, 0.78, 0.95, 0.92, Wt),
    ];
    const card = (id: string, x: number, extra: Extra = {}): Obj => ({ id, kind: "card", pos: [x, 1.2, 0], w: 2, h: 2, clear: true, shapes: sh, ...extra });
    const AB = vMirror("AB", 0, 1.2, 2.3);
    const labs = [label("la", "A", [0, 2.55, 0], "#1f2340", 0.4), label("lb", "B", [0, -0.15, 0], "#1f2340", 0.4)];
    return [
      step("The pattern has two columns of square boxes and, next to the mirror line **AB**, a narrow column of **5 strips** (white, black, white, black, white).", [card("p", -1.2), AB, ...labs, card("m", -1.2, { opacity: 0 })], FR),
      step("In the mirror **left and right swap**. The strip column, which touches the mirror, stays next to the mirror — so in the image it is on the **left**.", [card("p", -1.2), AB, ...labs, card("m", 1.2, { flipX: -1 })], FR),
      step("Read the image: strips on the left; then the boxes row by row — **white, black** / **small black square, white** / **black, white**. This is option **c**. (Option a has the boxes the wrong way round; b and d change the strips.)\n\n**Answer: option c.**", [card("p", -1.2), AB, ...labs, card("m", 1.2, { flipX: -1, glow: true })], FR),
    ];
  })(),
};
V["CBSE-3-CT-14-07"] = {
  title: "Which letter is 4th in the mirror?",
  steps: (() => {
    const L = ["A", "C", "B", "P", "R"];
    const x0 = (k: number) => -0.45 - (4 - k) * 0.85;
    const xi = (k: number) => 0.45 + (4 - k) * 0.85;
    const orig = (glow = -1) => L.map((l, k) => txt(`o${k}`, l, [x0(k), 1.3, 0], 0.8, 0.8, { glow: k === glow, clear: true }));
    const img = (on: boolean, glow = -1) => L.map((l, k) => txt(`i${k}`, l, [on ? xi(k) : x0(k), 1.3, on ? 0 : -0.02], 0.8, 0.8, { flipX: on ? -1 : 1, opacity: on ? 1 : 0, glow: k === glow, clear: true }));
    const nums = [1, 2, 3, 4, 5].map((n) => label(`n${n}`, String(n), [0.45 + (n - 1) * 0.85, 0.6, 0], n === 4 ? RED : "#1f2340", 0.4));
    const XY = vMirror("XY", 0, 1.3, 1.4);
    return [
      step("The word **A C B P R** stands to the left of the mirror line **XY**. The places 1 to 5 are on the other side of the mirror, starting next to it.", [...orig(), XY, ...nums, ...img(false)], FR),
      step("In a mirror, the letter **closest** to the mirror has the **closest** image. R is closest, so its image is in place **1**; then P in 2, B in 3, **C in 4**, and A, the farthest, in 5. Each image is also turned back to front.", [...orig(), XY, ...nums, ...img(true)], FR),
      step("The reflection in the **4th** place is **C**.\n\n**Answer: option d, C.**", [...orig(1), XY, ...nums, ...img(true, 1)], FR),
    ];
  })(),
};
V["CBSE-3-CT-14-08"] = {
  title: "Letters reflected onto coloured blocks",
  steps: (() => {
    const letters = ["ABC", "DEF", "GHI", "JKL", "MNO"];
    const S = 0.62;
    const rx = (c: number) => 0.55 + c * S, lx = (c: number) => -0.55 - c * S; // c = 0 is the column next to the mirror
    const y = (r: number) => 2.6 - r * S;
    const right = (glow: string[] = []) => letters.flatMap((row, r) => [...row].map((ch, c) => txt(`r${ch}`, ch, [rx(c), y(r), 0], S, S, { ink: "#1f2340", glow: glow.includes(ch) })));
    const colour = (r: number, c: number) => (r === 1 && c === 0 ? "#3b82f6" : r === 3 && c === 2 ? "#22c55e" : "#ffffff");
    const left = () => letters.flatMap((row, r) => [...row].map((_, c) => ({ id: `l${r}${c}`, kind: "card", pos: [lx(c), y(r), -0.01], w: S, h: S, color: colour(r, c), text: " " }) as Obj));
    const img = (on: boolean, only?: string[]) => letters.flatMap((row, r) => [...row].map((ch, c) => txt(`m${ch}`, ch, [on ? lx(c) : rx(c), y(r), 0.02], S, S, { ink: "#1f2340", clear: true, flipX: on ? -1 : 1, opacity: on && (!only || only.includes(ch)) ? 1 : 0, glow: !!only && only.includes(ch) })));
    const AB = vMirror("AB", 0, 1.36, 3.4);
    return [
      step("The letter grid is on the right of the mirror **AB**; the empty grid on the left will show its reflection. The **blue** block is in row 2, next to the mirror. The **green** block is in row 4, farthest from the mirror.", [...right(), ...left(), AB, ...img(false)], FR),
      step("In a mirror, **left and right swap** but rows stay the same. The column next to the mirror (A, D, G, J, M) is reflected into the column next to the mirror on the left; the farthest column (C, F, I, L, O) goes to the farthest column.", [...right(), ...left(), AB, ...img(true)], FR),
      step("Row 2, next to the mirror: **D** lands on the blue block. Row 4, farthest column: **L** lands on the green block.\n\n**Answer: option d, D and L.**", [...right(["D", "L"]), ...left(), AB, ...img(true, ["D", "L"])], FR),
    ];
  })(),
};
V["CBSE-4-CT-11-04"] = letterTest("Not both kinds of symmetry", ["O", "E", "H", "I"],
  "We need the letter that does **not** have both a vertical and a horizontal line of symmetry. Lay a see-through red copy on each letter…",
  [{ dir: "v", text: "**Vertical test:** flip left–right. O, H and I match ✓; **E** faces the other way ✗." }, { dir: "h", text: "**Horizontal test:** put the copy back…|…and flip top–bottom. O, E, H and I all match ✓." }],
  1, "E has only a horizontal line of symmetry, so **E** does not show both.\n\n**Answer: option b, E.**");
V["CBSE-4-CT-11-07"] = shapeTest("Which symmetry?", [[0.05, 0.42], [0.66, 0.42], [0.66, 0.1], [0.95, 0.1], [0.95, 0.9], [0.05, 0.9]], "#ffffff", [
  "The shape is a long block with a raised part at the **right end**. Lay a see-through red copy on it and test both lines.",
  "**Vertical line:** flip left–right. The raised part jumps to the **left** end — no match ✗.",
  "**Horizontal line:** flip top–bottom. The raised part now hangs **below** — no match ✗.",
  "Neither half matches, so the figure has **no** line of symmetry.\n\n**Answer: option d, none of these.**",
]);
V["CBSE-4-CT-11-08"] = letterTest("Letters with only vertical symmetry", ["V", "N", "A", "H", "U", "X", "C", "D", "K"],
  "Nine letters: we want those with a vertical line of symmetry but **no** horizontal one. Lay a see-through red copy on each letter…",
  [{ dir: "v", text: "**Vertical test:** flip left–right. V, A, H, U and X match ✓; N, C, D and K do not ✗." }, { dir: "h", text: "**Horizontal test:** put the copy back…|…and flip top–bottom. H, X, C, D and K match ✓ — so H and X have **both** lines." }],
  [0, 2, 4], "Only **V, A and U** have just a vertical line: 3 out of 9 letters = 3/9 = **1/3**.\n\n**Answer: option b, 1/3.**");

V["CBSE-5-CT-10-07"] = {
  title: "Reflect, then reflect again",
  steps: (() => {
    const six = (id: string, pos: Vec3, extra: Extra = {}) => txt(id, "6", pos, 1.3, 1.3, { ink: "#dc2626", ...extra });
    const pP: Vec3 = [-1.4, 1.6, 0], pR: Vec3 = [1.4, 1.6, 0], pS: Vec3 = [1.4, -0.4, 0];
    const AB = vMirror("AB", 0, 1.6, 1.7), CD = hMirror("CD", 1.4, 0.6, 1.9, "#2563eb");
    const labs = [label("lP", "P", [-1.4, 0.7, 0], "#1f2340", 0.4), label("lab", "AB", [0, 2.65, 0], RED, 0.35), label("lcd", "CD", [2.6, 0.6, 0], "#2563eb", 0.35)];
    return [
      step("Image **P** is the number **6**. Mirror **AB** is vertical, on its right. Mirror **CD** is horizontal, below where image R will be.", [six("P", pP), AB, CD, ...labs, six("R", pP, { opacity: 0 }), six("S", pP, { opacity: 0 })], FR),
      step("**Reflect in AB** (vertical): left and right swap. Image **R** is a back-to-front 6 — its loop is now on the right.", [six("P", pP), AB, CD, ...labs, six("R", pR, { flipX: -1 }), six("S", pR, { opacity: 0, flipX: -1 }), label("lR", "R", [2.4, 1.6, 0], "#1f2340", 0.4)], FR),
      step("**Reflect R in CD** (horizontal): top and bottom swap. The loop, which was at the bottom, goes to the **top**.", [six("P", pP), AB, CD, ...labs, six("R", pR, { flipX: -1 }), six("S", pS, { flipX: -1, flipY: -1 }), label("lR", "R", [2.4, 1.6, 0], "#1f2340", 0.4), label("lS", "S", [2.4, -0.4, 0], "#1f2340", 0.4)], FR),
      step("Two flips (left–right, then top–bottom) are the same as turning the 6 **upside down**: Image S looks like **9**.\n\n**Answer: option c.**", [six("P", pP), AB, CD, ...labs, six("R", pR, { flipX: -1 }), six("S", pS, { flipX: -1, flipY: -1, glow: true }), label("lR", "R", [2.4, 1.6, 0], "#1f2340", 0.4), label("lS", "S", [2.4, -0.4, 0], "#1f2340", 0.4)], FR),
    ];
  })(),
};
V["CBSE-5-CT-10-08"] = letterTest("Same image in a horizontal mirror", ["H", "X", "U"],
  "The mirror **AB** lies **flat** (horizontal) below the letters, so it swaps **top and bottom**. A letter keeps the same image only if its top half matches its bottom half. Lay a see-through red copy on each letter…",
  [{ dir: "h", text: "…and flip the copies top–bottom. **H** and **X** lie exactly on themselves ✓; **U** turns into an upside-down U (∩) ✗." }],
  [0, 1], "Only **H and X** have the same image.\n\n**Answer: option c, H and X.**");

// shapes over letters
V["CBSE-6-CT-09-01"] = {
  title: "Symmetric shapes over symmetric letters",
  steps: (() => {
    const G = "#22c55e", R = "#ef4444", Bl = "#0ea5e9";
    const shapes: { pts: [number, number][]; c: string; v: boolean }[] = [
      { pts: [[0.32, 0.15], [0.85, 0.15], [0.68, 0.85], [0.15, 0.85]], c: G, v: false },
      { pts: [[0.5, 0.12], [0.85, 0.85], [0.15, 0.85]], c: R, v: true },
      { pts: [[0.5, 0.1], [0.88, 0.48], [0.68, 0.48], [0.68, 0.9], [0.32, 0.9], [0.32, 0.48], [0.12, 0.48]], c: Bl, v: true },
      { pts: regular(5, 0.4, -90), c: Bl, v: true },
      { pts: [[0.15, 0.15], [0.85, 0.85], [0.15, 0.85]], c: G, v: false },
      { pts: [[0.3, 0.15], [0.7, 0.15], [0.88, 0.85], [0.12, 0.85]], c: R, v: true },
      { pts: [[0.1, 0.5], [0.45, 0.15], [0.45, 0.35], [0.9, 0.35], [0.9, 0.65], [0.45, 0.65], [0.45, 0.85]], c: R, v: false },
      { pts: regular(6, 0.42, 0), c: Bl, v: true },
      { pts: [[0.15, 0.15], [0.6, 0.15], [0.88, 0.5], [0.6, 0.85], [0.15, 0.85]], c: G, v: false },
    ];
    const letters = "SMVPAWHCT", lv = [false, true, true, false, true, true, true, false, true];
    const S = 0.9, cx = (k: number) => ((k % 3) - 1) * S, cy = (k: number) => 1.3 - (Math.floor(k / 3) - 1) * S;
    const ax = -1.8, bx = 1.8;
    const A = (dx: number, z = 0, op = 1, glow: number[] = []) => shapes.map((sh, k) => ({ id: `a${k}`, kind: "card", pos: [dx + cx(k), cy(k), z], w: S, h: S, clear: z > 0, opacity: op, shapes: [{ pts: sh.pts, color: sh.c }], glow: glow.includes(k) }) as Obj);
    const B = (glow: number[] = []) => [...letters].map((l, k) => txt(`b${k}`, l, [bx + cx(k), cy(k), 0], S, S, { ink: "#1f2340", glow: glow.includes(k) }));
    const vl = (dx: number, which: boolean[], pre: string) => which.flatMap((v, k) => (v ? [symLine(`${pre}${k}`, 0, [dx + cx(k), cy(k), 0.06], S * 0.95)] : []));
    const both = [1, 2, 5];
    const labs = [label("la", "Image A", [ax, -0.15, 0], "#1f2340", 0.38), label("lb", "Image B", [bx, -0.15, 0], "#1f2340", 0.38)];
    return [
      step("**Image A** has 9 coloured shapes; **Image B** has 9 letters in the same grid. Image A will be laid exactly on top of Image B, without turning.", [...A(ax), ...B(), ...labs], FR),
      step("**Shapes with vertical symmetry** (left half matches right half): the red triangle, the blue up-arrow, the blue pentagon, the red trapezium and the blue hexagon — **5** shapes. The slanted shape, the right triangle and the two sideways arrows do not have one.", [...A(ax), ...B(), ...labs, ...vl(ax, shapes.map((x) => x.v), "va")], FR),
      step("**Letters with vertical symmetry:** M, V, A, W, H and T — **6** letters. S, P and C do not have one.", [...A(ax), ...B(), ...labs, ...vl(ax, shapes.map((x) => x.v), "va"), ...vl(bx, lv, "vb")], FR),
      step("Now lay Image A on Image B. Check each symmetric shape: triangle on **M** ✓, up-arrow on **V** ✓, pentagon on P ✗, trapezium on **W** ✓, hexagon on C ✗.", [...A(bx, 0.05, 0.6), ...B(), ...labs, ...vl(bx, lv, "vb")], FR),
      step("**3** symmetric shapes sit on symmetric letters (M, V and W).\n\n**Answer: option c, 3.**", [...A(bx, 0.05, 0.6, both), ...B(both), ...labs], FR),
    ];
  })(),
};
V["CBSE-6-CT-09-06"] = {
  title: "Quarter-turn symmetry and neighbours",
  steps: (() => {
    const K = "#111827";
    const plus: [number, number][] = [[0.38, 0.1], [0.62, 0.1], [0.62, 0.38], [0.9, 0.38], [0.9, 0.62], [0.62, 0.62], [0.62, 0.9], [0.38, 0.9], [0.38, 0.62], [0.1, 0.62], [0.1, 0.38], [0.38, 0.38]];
    const dot = { pts: circlePts(0.5, 0.5, 0.06, 20), color: "#ef4444" } as Shape;
    const shapes: Shape[][] = [
      [{ pts: [[0.15, 0.12], [0.5, 0.4], [0.85, 0.12], [0.85, 0.6], [0.5, 0.9], [0.15, 0.6]], color: K }, { ...dot, pts: circlePts(0.5, 0.6, 0.06, 20) }],
      [{ pts: [[0.5, 0.1], [0.64, 0.36], [0.9, 0.5], [0.64, 0.64], [0.5, 0.9], [0.36, 0.64], [0.1, 0.5], [0.36, 0.36]], color: K }, dot],
      [{ pts: circlePts(0.5, 0.5, 0.42, 40), color: K }, { pts: circlePts(0.38, 0.58, 0.13, 20, 90, 270), color: "#ffffff" }, { pts: circlePts(0.62, 0.42, 0.13, 20, -90, 90), color: "#ffffff" }, { ...dot, pts: circlePts(0.56, 0.44, 0.06, 20) }],
      [{ pts: [[0.33, 0.12], [0.67, 0.12], [0.7, 0.3], [0.88, 0.33], [0.88, 0.67], [0.7, 0.7], [0.67, 0.88], [0.33, 0.88], [0.3, 0.7], [0.12, 0.67], [0.12, 0.33], [0.3, 0.3]], color: K }, dot],
      [{ pts: rotPts(plus, 45), color: K }, dot],
      [{ pts: [[0.5, 0.5], ...circlePts(0.5, 0.5, 0.42, 40, -80, 260)], color: K }, dot],
    ];
    const yes = [1, 3, 4];
    const S = 1.3, pos = (k: number): Vec3 => [((k % 3) - 1) * S, 1.3 - (Math.floor(k / 3) - 0.5) * S, 0];
    const cells = (spin: number, glow: number[] = [], tint: number[] = []) => shapes.map((sh, k) => ({ id: `c${k}`, kind: "card", pos: pos(k), w: S, h: S, shapes: sh, spin: yes.includes(k) || spin === 0 ? spin : spin, glow: glow.includes(k), color: tint.includes(k) ? "#dcfce7" : "#ffffff" }) as Obj);
    const nums = [0, 4].map((k) => label(`n${k}`, "2 neighbours ✓", [pos(k)[0], pos(k)[1] - 0.8, 0.1], "#16a34a", 0.26));
    return [
      step("Six squares, each with a black shape. A shape has **90° rotational symmetry** if it looks exactly the same after a **quarter turn** about the red dot.", cells(0), FR),
      step("Turn every shape a quarter turn… The **4-pointed star**, the **notched cross** and the **X** look exactly the same ✓. The V-shape, the circle with two cut-outs (it needs a half turn) and the 'pac-man' do not ✗.", cells(90, yes), FR),
      step("So **3** squares hold quarter-turn shapes (shaded green): the top middle, the bottom left and the bottom middle.", cells(0, [], yes), FR),
      step("Now count, for each square, how many **side-by-side neighbours** are green. Top-left touches the star and the cross: **2** ✓. Bottom-middle touches the cross and the star: **2** ✓. Every other square touches only 1.", [...cells(0, [0, 4], yes), ...nums], FR),
      step("Exactly **2** squares have two such neighbours.\n\n**Answer: option b, 2.**", [...cells(0, [0, 4], yes), ...nums], FR),
    ];
  })(),
};
V["CBSE-6-CT-09-08"] = {
  title: "Is the dotted line a line of symmetry?",
  steps: (() => {
    const arc = circlePts;
    const shapes: { pts: [number, number][]; a: [number, number]; b: [number, number]; ok: boolean }[] = [
      { pts: [[0.5, 0.1], [0.92, 0.5], [0.5, 0.9], [0.08, 0.5]], a: [0.5, 0.1], b: [0.5, 0.9], ok: true },
      { pts: [[0.5, 0.1], [0.9, 0.9], [0.1, 0.9]], a: [0.27, 0.45], b: [0.73, 0.45], ok: false },
      { pts: [[0.05, 0.2], [0.95, 0.2], ...arc(0.95, 0.5, 0.15, 12, 270, 90), [0.95, 0.8], [0.05, 0.8], ...arc(0.05, 0.5, 0.15, 12, 90, -90)], a: [0.5, 0.2], b: [0.5, 0.8], ok: true },
      { pts: [[0.7, 0.1], ...arc(0.7, 0.5, 0.4, 24, 270, 90), [0.7, 0.9]], a: [0.58, 0.18], b: [0.58, 0.82], ok: false },
      { pts: [[0.2, 0.1], [0.8, 0.1], [0.8, 0.8], ...arc(0.5, 0.4, 0.5, 12, 53.13, 126.87), [0.2, 0.8]], a: [0.2, 0.47], b: [0.8, 0.47], ok: false },
      { pts: [...arc(0.2, 0.3, 0.1, 8, 180, 270), [0.82, 0.2], [0.9, 0.3], [0.9, 0.85], [0.1, 0.85]], a: [0.5, 0.2], b: [0.5, 0.85], ok: false },
      { pts: [[0.25, 0.15], [0.75, 0.15], ...arc(0.85, 0.15, 0.1, 6, 180, 90), [0.85, 0.75], ...arc(0.85, 0.85, 0.1, 6, 270, 180), [0.25, 0.85], ...arc(0.15, 0.85, 0.1, 6, 0, -90), [0.15, 0.25], ...arc(0.15, 0.15, 0.1, 6, 90, 0)], a: [0.5, 0.15], b: [0.5, 0.85], ok: true },
      { pts: [...arc(0.25, 0.25, 0.1, 6, 180, 270), ...arc(0.75, 0.25, 0.1, 6, 270, 360), ...arc(0.75, 0.75, 0.1, 6, 0, 90), ...arc(0.25, 0.75, 0.1, 6, 90, 180)], a: [0.17, 0.83], b: [0.83, 0.17], ok: true },
    ];
    const reflect = (pts: [number, number][], a: [number, number], b: [number, number]) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      return pts.map(([x, y]) => { const vx = x - a[0], vy = y - a[1], k = vx * ux + vy * uy; return [a[0] + 2 * k * ux - vx, a[1] + 2 * k * uy - vy] as [number, number]; });
    };
    const dashes = (a: [number, number], b: [number, number]): Shape[] => Array.from({ length: 9 }, (_, i) => ({ pts: [[a[0] + ((b[0] - a[0]) * i) / 9, a[1] + ((b[1] - a[1]) * i) / 9], [a[0] + ((b[0] - a[0]) * (i + 0.55)) / 9, a[1] + ((b[1] - a[1]) * (i + 0.55)) / 9]] as [number, number][], open: true, stroke: "#1f2340", width: 5 }));
    const S = 1.5, pos = (k: number): Vec3 => [((k % 4) - 1.5) * 1.75, 1.3 - (Math.floor(k / 4) - 0.5) * 1.8, 0];
    const cards = (glow: boolean) => shapes.map((sh, k) => ({ id: `s${k}`, kind: "card", pos: pos(k), w: S, h: S, clear: true, shapes: [{ pts: sh.pts, color: "#ffffff", stroke: "#1f2340", width: 6 }, ...dashes(sh.a, sh.b)], glow: glow && sh.ok }) as Obj);
    const ghosts = (which: number[]) => which.map((k) => ({ id: `g${k}`, kind: "card", pos: [pos(k)[0], pos(k)[1], 0.03], w: S, h: S, clear: true, shapes: [{ pts: reflect(shapes[k].pts, shapes[k].a, shapes[k].b), color: shapes[k].ok ? "rgba(34,197,94,0.25)" : "rgba(225,29,72,0.2)", stroke: shapes[k].ok ? "#16a34a" : RED, width: 6 }] }) as Obj);
    const marks = (which: number[]) => which.map((k) => label(`m${k}`, shapes[k].ok ? "✓" : "✗", [pos(k)[0] + 0.7, pos(k)[1] + 0.6, 0.1], shapes[k].ok ? "#16a34a" : RED, 0.45));
    return [
      step("For each shape, fold along the dotted line in your mind: the line is a line of symmetry only if the folded half lands **exactly** on the other half. The coloured outline shows where the folded half lands.", cards(false), FR),
      step("**Top row:** the square-on-its-corner ✓; the triangle ✗ (the tip folds far below the base); the ticket shape ✓; the half-circle ✗ (the line is not in the middle).", [...cards(false), ...ghosts([0, 1, 2, 3]), ...marks([0, 1, 2, 3])], FR),
      step("**Bottom row:** the cup shape ✗ (the curved bottom folds to the top); the box with one rounded and one cut corner ✗ (the corners do not match); the notched square ✓; the rounded square with its diagonal ✓.", [...cards(false), ...ghosts([0, 1, 2, 3, 4, 5, 6, 7]), ...marks([0, 1, 2, 3, 4, 5, 6, 7])], FR),
      step("The dotted line is a line of symmetry in **4** shapes.\n\n**Answer: option b, 4.**", [...cards(true), ...marks([0, 1, 2, 3, 4, 5, 6, 7])], FR),
    ];
  })(),
};
V["CBSE-6-CT-09-09"] = letterTest("Letters with a line of symmetry", [..."RISTLHPACE"],
  "Ten letters: count those with **at least one** line of symmetry. Lay a see-through red copy on each letter…",
  [{ dir: "v", text: "**Vertical test:** flip left–right. **I, T, H and A** match ✓." }, { dir: "h", text: "**Horizontal test:** put the copy back…|…and flip top–bottom. **I, H, C and E** match ✓. R, S, L and P pass neither test." }],
  [1, 3, 5, 7, 8, 9], "Letters with at least one line: **I, T, H, A, C, E** — **6** letters.\n\n**Answer: option b, 6 letters.**");
V["CBSE-6-CT-09-10"] = {
  title: "Which square makes the grid symmetric?",
  steps: (() => {
    const before = [".#..", "#.#.", ".###", "...."], after = [".#..", "#.#.", ".###", "..#."];
    const S = 3.2, c = S / 4;
    const g = (p: string[], glow = false): Obj => ({ id: "g", kind: "card", pos: [0, 1.3, 0], w: S, h: S, pixels: p, ink: "#9ca3af", glow });
    const at = (r: number, col: number): Vec3 => [(col - 1.5) * c, 1.3 - (r - 1.5) * c, 0.05];
    const labs = [label("R", "R", at(0, 3), "#1f2340", 0.45), label("Q", "Q", at(3, 0), "#1f2340", 0.45), label("P", "P", at(3, 2), "#1f2340", 0.45), label("S", "S", at(3, 3), "#1f2340", 0.45)];
    const diag = symLine("d", 135, [0, 1.3, 0.06], S * 1.45);
    return [
      step("Six squares are grey. Shading **one** of P, Q, R or S must make the whole grid symmetric about some line.", [g(before), ...labs], FR),
      step("Try the **diagonal** from the top-left corner to the bottom-right corner. Pairs of grey squares mirror each other across it: (row 1, col 2) ↔ (row 2, col 1) and (row 2, col 3) ↔ (row 3, col 2). The square at row 3, col 3 is on the line.", [g(before), ...labs, diag], FR),
      step("Only **(row 3, col 4)** has no partner: its mirror square is **row 4, col 3 — that is P**. (Shading Q, R or S leaves the grid with no line of symmetry.)", [g(before), ...labs, diag, { id: "hp", kind: "card", pos: at(3, 2), w: c, h: c, clear: true, glow: true, text: " " } as Obj], FR),
      step("Shade **P**: every grey square now has a mirror partner across the diagonal, so the grid is symmetric.\n\n**Answer: option d, P.**", [g(after, true), ...labs, diag], FR),
    ];
  })(),
};

export const SYMMETRY = V;
export type { Shape };
