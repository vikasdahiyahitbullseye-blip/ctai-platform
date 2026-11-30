// Builders for whole families of 3-D explanations (paper folding, symmetry, mirrors, turning, clocks).
// Each returns objects for one moment; questions put several moments together as steps.
import type { CardObj, Obj, PanelObj, Vec3 } from "../../../src/lib/visual3d";
import { edge, label } from "./build";

export const HL = "#fde047";
export const INKC = "#1f2340";

// ---------- paper sheets on a grid ----------
export type Mark = { x: number; y: number; color?: string; hole?: boolean };
type Sheet = { cols: number; rows: number; marks?: Mark[]; color?: string; back?: string; opacity?: number; grid?: boolean };

const cellsOf = (marks: Mark[], dx: number, dy: number) => marks.filter((m) => !m.hole).map((m) => ({ x: m.x - dx, z: m.y - dy, color: m.color ?? INKC }));
const holesOf = (marks: Mark[], dx: number, dy: number): [number, number][] => marks.filter((m) => m.hole).map((m) => [m.x - dx + 0.5, m.y - dy + 0.5]);

/**
 * A sheet `cols` × `rows` (cells; x = column, y = row from the top) folded along a vertical line after column `at`
 * (`dir` "v") or a horizontal line after row `at` (`dir` "h"). `move` says which part turns over the other:
 * "first" = the left / top part, "second" = the right / bottom part. `t` = 0 flat … 1 folded.
 * Marks colour cells or punch holes; a mark is drawn on whichever part of the sheet it lies in.
 */
export function foldSheet(s: Sheet & { dir: "v" | "h"; at: number; t: number; move?: "first" | "second"; id?: string; flapOpacity?: number; clear?: boolean }): Obj[] {
  const id = s.id ?? "sh";
  const marks = s.marks ?? [];
  const col = s.color ?? "#e0f2fe";
  const move = s.move ?? "first";
  const base = { kind: "panel" as const, color: col, back: s.back ?? col, grid: s.grid ?? true, clearPaper: s.clear };
  const part = (first: boolean) => {
    const inPart = marks.filter((m) => (s.dir === "v" ? m.x < s.at : m.y < s.at) === first);
    if (s.dir === "v") {
      const x0 = first ? -s.at : 0, w = first ? s.at : s.cols - s.at;
      return { x0, z0: 0, w, h: s.rows, cells: inPart.filter((m) => !m.hole).map((m) => ({ x: m.x - s.at - x0, z: m.y, color: m.color ?? INKC })), holes: inPart.filter((m) => m.hole).map((m) => [m.x - s.at - x0 + 0.5, m.y + 0.5] as [number, number]) };
    }
    const z0 = first ? -s.at : 0, h = first ? s.at : s.rows - s.at;
    return { x0: 0, z0, w: s.cols, h, cells: inPart.filter((m) => !m.hole).map((m) => ({ x: m.x, z: m.y - s.at - z0, color: m.color ?? INKC })), holes: inPart.filter((m) => m.hole).map((m) => [m.x + 0.5, m.y - s.at - z0 + 0.5] as [number, number]) };
  };
  const moving = move === "first";
  const fixed: PanelObj = { ...base, id: `${id}-fix`, at: [0, 0, 0], ...part(!moving), opacity: s.opacity };
  const sign = s.dir === "v" ? (moving ? -1 : 1) : (moving ? 1 : -1);
  const flap: PanelObj = { ...base, id: `${id}-flap`, parent: fixed.id, at: [0, 0, 0], axis: s.dir === "v" ? "z" : "x", angle: sign * 180 * s.t, lift: -0.05, ...part(moving), opacity: s.flapOpacity ?? s.opacity };
  const line: Obj = s.dir === "v"
    ? { id: `${id}-fold`, kind: "line", points: [[0, 0.04, -0.15], [0, 0.04, s.rows + 0.15]], color: "#e11d48", dashed: true }
    : { id: `${id}-fold`, kind: "line", points: [[-0.15 - (0), 0.04, 0], [s.cols + 0.15, 0.04, 0]], color: "#e11d48", dashed: true };
  return [fixed, flap, line];
}

/**
 * A square sheet folded twice: the top-left quarter (n × n cells) stays; the right half folds over it (`tr`, 0…1)
 * and the bottom half folds up over it (`bot`, 0…1). `holes` are cells of the top-left quarter punched through all
 * four layers; every layer gets its mirror copy, so unfolding shows them all.
 */
export function quadFold(n: number, holes: [number, number][], tr: number, bot: number, color = "#fef3c7"): Obj[] {
  const p = (id: string, extra: Partial<PanelObj>): PanelObj => ({ id, kind: "panel", w: n, h: n, color, back: color, grid: true, ...extra } as PanelObj);
  const h = (f: (x: number, y: number) => [number, number]) => holes.map(([x, y]) => f(x + 0.5, y + 0.5));
  return [
    p("TL", { holes: h((x, y) => [x, y]) }),
    p("TR", { parent: "TL", at: [n, 0, 0], axis: "z", angle: 180 * tr, lift: -0.04, holes: h((x, y) => [n - x, y]) }),
    p("BL", { parent: "TL", at: [0, 0, n], axis: "x", angle: -180 * bot, lift: -0.08, holes: h((x, y) => [x, n - y]) }),
    p("BR", { parent: "TR", at: [0, 0, n], axis: "x", angle: 180 * bot, lift: 0.12, holes: h((x, y) => [n - x, n - y]) }),
  ];
}

/** The whole sheet's marks from the marks on one visible half: each is copied across the fold (after column/row `at`). */
export function unfoldMarks(marks: Mark[], dir: "v" | "h", at: number): Mark[] {
  return [...marks, ...marks.map((m) => (dir === "v" ? { ...m, x: 2 * at - 1 - m.x } : { ...m, y: 2 * at - 1 - m.y }))];
}

// ---------- flat shapes and symmetry ----------
export function regular(n: number, r = 0.42, start = -90): [number, number][] {
  return Array.from({ length: n }, (_, k) => { const a = ((start + (360 / n) * k) * Math.PI) / 180; return [0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)] as [number, number]; });
}
export const SHAPES: Record<string, [number, number][]> = {
  square: [[0.12, 0.12], [0.88, 0.12], [0.88, 0.88], [0.12, 0.88]],
  rectangle: [[0.05, 0.25], [0.95, 0.25], [0.95, 0.75], [0.05, 0.75]],
  rhombus: [[0.5, 0.06], [0.8, 0.5], [0.5, 0.94], [0.2, 0.5]],
  isosceles: [[0.5, 0.08], [0.85, 0.9], [0.15, 0.9]],
  equilateral: regular(3, 0.46, -90).map(([x, y]) => [x, y + 0.08] as [number, number]),
  pentagon: regular(5), hexagon: regular(6, 0.44, 0), circle: regular(60, 0.42),
  semicircle: [...regular(31, 0.42, 180).slice(0, 31)].map(([x, y]) => [x, y + 0.2] as [number, number]),
  scalene: [[0.15, 0.85], [0.9, 0.85], [0.35, 0.15]],
};
export const shapeCard = (id: string, shape: string | [number, number][], pos: Vec3 = [0, 1.2, 0], extra: Partial<CardObj> = {}): CardObj =>
  ({ id, kind: "card", pos, w: 2, h: 2, shapes: [{ pts: typeof shape === "string" ? SHAPES[shape] : shape, color: "#a5b4fc" }], ...extra });

/** A dashed line across a 2 × 2 card at angle `deg` from vertical (clockwise), through its centre. */
export function symLine(id: string, deg: number, centre: Vec3 = [0, 1.2, 0], len = 2.4, color = "#e11d48"): Obj {
  const a = (deg * Math.PI) / 180;
  const dx = Math.sin(a) * len / 2, dy = Math.cos(a) * len / 2;
  return { id, kind: "line", points: [[centre[0] - dx, centre[1] - dy, centre[2] + 0.02], [centre[0] + dx, centre[1] + dy, centre[2] + 0.02]], color, dashed: true };
}

// ---------- folding flat cut-outs (cards) ----------
export type Shape = { pts: [number, number][]; color?: string; stroke?: string; open?: boolean; width?: number };
type Keep = (p: [number, number]) => number; // > 0 inside
const lerp2 = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Keeps the part of a filled polygon on one side of a line (Sutherland–Hodgman). */
export function clipPoly(pts: [number, number][], keep: Keep): [number, number][] {
  const out: [number, number][] = [];
  pts.forEach((cur, i) => {
    const prev = pts[(i + pts.length - 1) % pts.length];
    const a = keep(prev), b = keep(cur);
    if (b >= 0) { if (a < 0) out.push(lerp2(prev, cur, a / (a - b))); out.push(cur); }
    else if (a >= 0) out.push(lerp2(prev, cur, a / (a - b)));
  });
  return out;
}
/** Keeps the parts of an open line on one side of a line. */
export function clipPath(pts: [number, number][], keep: Keep): [number, number][][] {
  const out: [number, number][][] = [];
  let cur: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], k = keep(p);
    if (i > 0) {
      const q = pts[i - 1], kq = keep(q);
      if ((kq >= 0) !== (k >= 0)) { const m = lerp2(q, p, kq / (kq - k)); cur.push(m); if (k < 0) { out.push(cur); cur = []; } }
    }
    if (k >= 0) cur.push(p);
  }
  if (cur.length > 1) out.push(cur);
  return out.filter((l) => l.length > 1);
}
export function clipShapes(shapes: Shape[], keep: Keep): Shape[] {
  return shapes.flatMap((s) => (s.open ? clipPath(s.pts, keep).map((pts) => ({ ...s, pts })) : [{ ...s, pts: clipPoly(s.pts, keep) }].filter((x) => x.pts.length > 2)));
}
/**
 * A flat cut-out (shapes on a 2 × 2 card, card units 0…1) folded along its vertical (`v`) or horizontal (`h`) centre line.
 * `moving` is the half that turns over ("left"/"right" or "top"/"bottom"); `t` = 0 flat … 1 folded.
 */
export function cardFold(id: string, shapes: Shape[], dir: "v" | "h", moving: "left" | "right" | "top" | "bottom", t: number, pos: Vec3 = [0, 1.2, 0], size = 2.2, line = true): Obj[] {
  const sideOf: Record<string, Keep> = { left: (p) => 0.5 - p[0], right: (p) => p[0] - 0.5, top: (p) => 0.5 - p[1], bottom: (p) => p[1] - 0.5 };
  const other = { left: "right", right: "left", top: "bottom", bottom: "top" }[moving];
  const angle = 180 * t * (moving === "left" || moving === "top" ? 1 : -1);
  const card = (cid: string, sh: Shape[], z: number, fold: number): CardObj => ({ id: cid, kind: "card", pos: [pos[0], pos[1], pos[2] + z], w: size, h: size, clear: true, shapes: sh, ...(dir === "v" ? { foldY: fold } : { foldX: fold }) });
  const out: Obj[] = [card(`${id}-fix`, clipShapes(shapes, sideOf[other]), 0, 0), card(`${id}-mov`, clipShapes(shapes, sideOf[moving]), 0.015, angle)];
  if (line) {
    const h = size / 2 + 0.15;
    out.push({ id: `${id}-line`, kind: "line", points: dir === "v" ? [[pos[0], pos[1] - h, pos[2] + 0.03], [pos[0], pos[1] + h, pos[2] + 0.03]] : [[pos[0] - h, pos[1], pos[2] + 0.03], [pos[0] + h, pos[1], pos[2] + 0.03]], color: "#e11d48", dashed: true });
  }
  return out;
}
export const circlePts = (cx: number, cy: number, r: number, n = 48, a0 = 0, a1 = 360): [number, number][] =>
  Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number]; });

// ---------- mirrors ----------
export const mirror = (id: string, pos: Vec3, vertical = true, size = 2.2): Obj =>
  ({ id, kind: "plane", pos, rot: vertical ? [0, 90, 0] : [90, 0, 0], w: vertical ? size * 0.8 : size, h: vertical ? size : size * 0.8, color: "#60a5fa" });

// ---------- turning ----------
/** A figure on a compass: an arrow pointing the way the person faces (degrees clockwise from North). */
export function facing(id: string, deg: number, glow = false): Obj[] {
  return [
    { id, kind: "solid", shape: "pointer", pos: [0, 0, 0], size: [1.2, 0.15, 1.8], rot: [0, -deg, 0], color: "#f97316", glow },
  ];
}
export const compass = (): Obj[] => [
  { id: "ground", kind: "plane", pos: [0, -0.02, 0], rot: [90, 0, 0], w: 4.6, h: 4.6, color: "#e2e8f0" },
  label("cN", "N", [0, 0.2, -2.1], "#e11d48", 0.45), label("cE", "E", [2.1, 0.2, 0], INKC, 0.45), label("cS", "S", [0, 0.2, 2.1], INKC, 0.45), label("cW", "W", [-2.1, 0.2, 0], INKC, 0.45),
];
export const DIRS: Record<string, number> = { North: 0, East: 90, South: 180, West: 270 };

/** A clock with one hand pointing `deg` degrees clockwise from 12 (30° per number). */
export function clock(deg: number, hand = "#e11d48", glow = false): Obj[] {
  return [
    { id: "dial", kind: "card", pos: [0, 1.4, 0], w: 2.6, h: 2.6, dial: true },
    { id: "hand", kind: "card", pos: [0, 1.4, 0.02], w: 2.6, h: 2.6, hand: true, clear: true, ink: hand, spin: deg, glow },
  ];
}

export { edge, label };

// ---------- small drawn shapes (card units) ----------
export const tri = (cx: number, cy: number, s: number, color = "#22c55e"): Shape => ({ pts: [[cx, cy - s], [cx + s, cy + s * 0.8], [cx - s, cy + s * 0.8]], color, stroke: color });
export const sq = (cx: number, cy: number, s: number, color = "#facc15"): Shape => ({ pts: [[cx - s, cy - s], [cx + s, cy - s], [cx + s, cy + s], [cx - s, cy + s]], color, stroke: color });
export const dia = (cx: number, cy: number, s: number, color = "#6b7280"): Shape => ({ pts: [[cx, cy - s], [cx + s, cy], [cx, cy + s], [cx - s, cy]], color, stroke: color });
export const circ = (cx: number, cy: number, r: number, color = "#1d4ed8", stroke = color): Shape => ({ pts: circlePts(cx, cy, r, 40), color, stroke });
export const rectS = (x0: number, y0: number, x1: number, y1: number, color = "rgba(255,255,255,0.55)", stroke = INKC): Shape => ({ pts: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], color, stroke });
export const path = (pts: [number, number][], stroke = INKC, width = 7): Shape => ({ pts, open: true, stroke, width });

/** Rotates card-unit points about the card centre (degrees, clockwise on screen). */
export const rotPts = (pts: [number, number][], deg: number): [number, number][] => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y]) => [0.5 + (x - 0.5) * c - (y - 0.5) * s, 0.5 + (x - 0.5) * s + (y - 0.5) * c] as [number, number]);
};
/** Folds a flat cut-out along a line through its centre at `deg` from vertical (clockwise); the left side of the line moves. */
export function cardFoldAt(id: string, shapes: Shape[], deg: number, t: number, pos: Vec3 = [0, 1.2, 0], size = 2.2): Obj[] {
  const turned = shapes.map((s) => ({ ...s, pts: rotPts(s.pts, -deg) }));
  const objs = cardFold(id, turned, "v", "left", t, pos, size, false).map((o) => ({ ...(o as CardObj), spin: deg }));
  return [...objs, symLine(`${id}-line`, deg, [pos[0], pos[1], pos[2] + 0.02], size + 0.3)];
}

/** Paper folded in half `folds` times: a stack of layers (doubling each time), each `w` wide after halving. */
export function layerStack(folds: number, full = 4, depth = 1.6, color = "#bfdbfe"): Obj[] {
  const n = 2 ** folds, w = full / 2 ** folds;
  return Array.from({ length: 16 }, (_, k): Obj => ({ id: `ly${k}`, kind: "cube", pos: [-w / 2, k * 0.09, -depth / 2], size: [w, 0.06, depth], color, opacity: k < n ? 1 : 0 }));
}

/**
 * A square sheet folded twice with the BOTTOM-LEFT quarter kept: the right half folds over it (`tr`) and the top half
 * folds down over it (`top`). Holes are cells of that quarter (x from the left, y from the quarter's top edge = the fold).
 */
export function quadFoldBL(n: number, holes: [number, number][], tr: number, top: number, color = "#f8fafc"): Obj[] {
  const p = (id: string, extra: Partial<PanelObj>): PanelObj => ({ id, kind: "panel", w: n, h: n, color, back: color, grid: true, ...extra } as PanelObj);
  const h = (f: (x: number, y: number) => [number, number]) => holes.map(([x, y]) => f(x + 0.5, y + 0.5));
  return [
    p("Q", { holes: h((x, y) => [x, y]) }),
    p("QR", { parent: "Q", at: [n, 0, 0], axis: "z", angle: 180 * tr, lift: -0.04, holes: h((x, y) => [n - x, y]) }),
    p("QT", { parent: "Q", at: [0, 0, 0], axis: "x", angle: 180 * top, z0: -n, lift: -0.08, holes: h((x, y) => [x, n - y]) }),
    p("QRT", { parent: "QR", at: [0, 0, 0], axis: "x", angle: -180 * top, z0: -n, lift: 0.12, holes: h((x, y) => [n - x, n - y]) }),
  ];
}

/**
 * Folds a flat cut-out (card units on a `size` card at `pos`) along ANY line through card points `a` and `b`.
 * The side containing card point `mover` turns over. Works by re-centring the shapes on a 3× card so the line
 * passes through its centre, then using cardFoldAt. `z` lifts the whole thing (to stack successive folds).
 */
export function cardFoldLine(id: string, shapes: Shape[], a: [number, number], b: [number, number], mover: [number, number], t: number, pos: Vec3 = [0, 1.2, 0], size = 2.2, opts: { z?: number; line?: boolean; k?: number } = {}): Obj[] {
  const left = (p: [number, number]) => (p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0]) > 0;
  if (!left(mover)) [a, b] = [b, a];
  const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const k = opts.k ?? 3;
  const map = (p: [number, number]): [number, number] => [0.5 + (p[0] - m[0]) / k, 0.5 + (p[1] - m[1]) / k];
  const deg = (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI;
  const pos2: Vec3 = [pos[0] + (m[0] - 0.5) * size, pos[1] - (m[1] - 0.5) * size, pos[2] + (opts.z ?? 0)];
  const objs = cardFoldAt(id, shapes.map((s) => ({ ...s, pts: s.pts.map(map) })), deg, t, pos2, size * k);
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * size + 0.4;
  return objs.flatMap((o) => (o.id !== `${id}-line` ? [o] : opts.line === false ? [] : [symLine(o.id, deg, [pos2[0], pos2[1], pos2[2] + 0.02], len)]));
}
