// Class 4: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, table, shape, iso, grid, poly, type Vox } from "./draw";

const INK = "#1f2340";
const svg = (w: number, h: number, body: string, extra = "") => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${extra}>${body}</svg>`;
const ln = (x1: number, y1: number, x2: number, y2: number, o = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="2" ${o}/>`;
const txt = (x: number, y: number, t: string | number, o = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="13" fill="${INK}" ${o}>${t}</text>`;
const dot = (x: number, y: number, c: string) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="${INK}" stroke-width="1.2"/>`;
/** Cells of a flat net or grid (row, col) as a grid() picture. */
const cellsFig = (cells: [number, number][], s = 20, fill = "#fde68a") => {
  const R = Math.max(...cells.map((c) => c[0])) + 1, C = Math.max(...cells.map((c) => c[1])) + 1;
  return grid(Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => (cells.some(([a, b]) => a === r && b === c) ? fill : null))), s);
};
/** Cubes drawn from the front (front faces are squares, tops and right sides slant back): x right, y back, z up. */
export function oblique(vox: Vox[], o: { s?: number; colour?: string } = {}) {
  const s = o.s ?? 24, d = s * 0.45, c = o.colour ?? "#fde68a";
  const has = new Set(vox.map(([x, y, z]) => `${x},${y},${z}`));
  const P = (x: number, y: number, z: number): [number, number] => [x * s + y * d, -z * s - y * d];
  const pts = vox.flatMap(([x, y, z]) => [P(x, y, z), P(x + 1, y + 1, z + 1)]);
  const minX = Math.min(...pts.map((p) => p[0])) - 3, minY = Math.min(...pts.map((p) => p[1])) - 3;
  const W = Math.max(...pts.map((p) => p[0])) - minX + 3, H = Math.max(...pts.map((p) => p[1])) - minY + 3;
  const q = (ps: [number, number][], f: string) => `<polygon points="${ps.map(([a, b]) => `${(a - minX).toFixed(1)},${(b - minY).toFixed(1)}`).join(" ")}" fill="${f}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
  const order = [...vox].sort((a, b) => b[1] - a[1] || a[0] - b[0] || a[2] - b[2]);
  let out = "";
  for (const [x, y, z, col] of order) {
    const f = col ?? c;
    if (!has.has(`${x + 1},${y},${z}`)) out += q([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], shadeHex(f, 0.72));
    if (!has.has(`${x},${y},${z + 1}`)) out += q([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], shadeHex(f, 1.06));
    if (!has.has(`${x},${y - 1},${z}`)) out += q([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], f);
  }
  return svg(Math.ceil(W), Math.ceil(H), out);
}
function shadeHex(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
/** A row of cube columns (heights from left to right), all in one line from front to back. */
const wallVox = (heights: number[]): Vox[] => heights.flatMap((h, x) => Array.from({ length: h }, (_, z) => [x, 0, z] as Vox));
/** A wall of cube columns drawn from the front; a column of 0 leaves a gap. */
const wall = (heights: number[], s = 22, colour?: string) => oblique(wallVox(heights), { s, colour });

// ---------- Chapter 1 helpers ----------
const YEL = "#facc15";
/** A net drawn from cells with a picture on each face. */
function netFig(cells: [number, number][], faces: string[], s = 44) {
  const R = Math.max(...cells.map((c) => c[0])) + 1, C = Math.max(...cells.map((c) => c[1])) + 1;
  return `<div style="position:relative;width:${C * s}px;height:${R * s}px">${cells.map(([r, c], i) =>
    `<div style="position:absolute;left:${c * s}px;top:${r * s}px;width:${s}px;height:${s}px;border:1.6px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#fff">${faces[i]}</div>`).join("")}</div>`;
}
const face = (s: Parameters<typeof shape>[0]) => shape(s, { size: 30, fill: true, colour: "#4f46e5" });
const facePair = (a: Parameters<typeof shape>[0], b: Parameters<typeof shape>[0]) =>
  `<div style="display:flex;gap:6px">${[a, b].map((s) => `<div style="width:42px;height:42px;border:1.6px solid ${INK};display:flex;align-items:center;justify-content:center">${face(s)}</div>`).join("")}</div>`;
/** A shape with a code written inside. */
const codeShape = (pts: string, code: string) => svg(96, 86, `<polygon points="${pts}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${txt(48, 56, code, 'font-size="20" fill="#dc2626"')}`);
type PK = "triangle" | "square" | "pentagon" | "hexagon" | "circle";
const PPTS: Record<PK, string> = {
  triangle: "20,4 37,35 3,35", square: "5,5 35,5 35,35 5,35", pentagon: "20,3 37,15 31,36 9,36 3,15", hexagon: "11,4 29,4 38,20 29,36 11,36 2,20", circle: "",
};
/** A shape with a colour and a pattern (plain, lines or dots), for the grid puzzles. */
function pshape(k: PK, colour: "white" | "grey" | "black", pat: "plain" | "lines" | "dots", size = 34) {
  const fill = { white: "#fff", grey: "#9ca3af", black: INK }[colour], mark = colour === "black" ? "#fff" : INK;
  const id = `p${k}${colour}${pat}${size}`;
  const outline = k === "circle" ? `<circle cx="20" cy="20" r="16"` : `<polygon points="${PPTS[k]}"`;
  const marks = pat === "lines" ? `<g clip-path="url(#${id})">${[-20, -10, 0, 10, 20, 30].map((d) => `<line x1="${d}" y1="40" x2="${d + 40}" y2="0" stroke="${mark}" stroke-width="2"/>`).join("")}</g>`
    : pat === "dots" ? `<g clip-path="url(#${id})">${[11, 20, 29].flatMap((x) => [14, 22, 30].map((y) => `<circle cx="${x}" cy="${y}" r="2" fill="${mark}"/>`)).join("")}</g>` : "";
  return `<svg class="hshape" width="${size}" height="${size}" viewBox="0 0 40 40"><defs><clipPath id="${id}">${outline}/></clipPath></defs>${outline} fill="${fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>${marks}${outline} fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
}
const cellTable = (rows: string[][], s = 50, shade?: (r: number, c: number) => string) =>
  `<table style="border-collapse:collapse;margin:0 auto;width:auto">${rows.map((r, i) => `<tr>${r.map((c, j) => `<td style="width:${s}px;height:${s}px;border:1.6px solid ${INK};text-align:center;vertical-align:middle;padding:2px;background:${shade ? shade(i, j) : "#fff"};font-weight:800;font-size:20px">${c}</td>`).join("")}</tr>`).join("")}</table>`;
const ARROW7 = "4,22 34,22 34,8 56,30 34,52 34,38 4,38", T8 = "4,4 56,4 56,20 38,20 38,56 22,56 22,20 4,20",
  PLUS12 = "22,4 38,4 38,22 56,22 56,38 38,38 38,56 22,56 22,38 4,38 4,22 22,22", PENT = "30,4 56,24 46,56 14,56 4,24",
  TRI = "30,6 56,54 4,54", SQ = "8,8 52,8 52,52 8,52", HEX = "16,6 44,6 58,30 44,54 16,54 2,30", FLAG7 = "6,4 54,4 40,20 54,36 20,36 20,56 6,56",
  OCT = "20,4 40,4 56,20 56,40 40,56 20,56 4,40 4,20", L6 = "8,4 24,4 24,40 54,40 54,56 8,56";
/** A wire-frame cube with coloured dots on its corners; the back-bottom-left corner is hidden (dashed edges). */
function dotCube(c: Record<string, string>) {
  const P: Record<string, [number, number]> = { FTL: [20, 50], FTR: [110, 50], FBR: [110, 140], FBL: [20, 140], BTL: [62, 18], BTR: [152, 18], BBR: [152, 108], BBL: [62, 108] };
  const e = (a: string, b: string, dash = false) => ln(P[a][0], P[a][1], P[b][0], P[b][1], dash ? 'stroke-dasharray="5 4" stroke-width="1.5"' : "");
  const body = [e("BTL", "BTR"), e("BTR", "BBR"), e("BBL", "BBR", true), e("BBL", "BTL", true), e("FBL", "BBL", true), e("FTL", "BTL"), e("FTR", "BTR"), e("FBR", "BBR"),
    e("FTL", "FTR"), e("FTR", "FBR"), e("FBR", "FBL"), e("FBL", "FTL")].join("") + Object.entries(P).map(([k, [x, y]]) => dot(x, y, c[k])).join("");
  return svg(172, 158, body);
}
const RED = "#ef4444", YL = "#facc15", BLU = "#3b82f6";


// ---------- Chapter 2 helpers ----------
const CR = "#ef4444", CB = "#3b82f6", CG = "#22c55e", CY = "#facc15", CW = "#ffffff";
/** A strip of blocks (G = grey, W = white) with a letter on each. */
const letterStrip = (g: string, letters: string) => `<div style="display:flex;align-items:center;gap:6px;font-weight:800"><span>Start</span><div style="display:flex">${[...g].map((k, i) =>
  `<span style="display:inline-flex;width:30px;height:34px;align-items:center;justify-content:center;border:1.5px solid ${INK};margin-left:-1.5px;background:${k === "G" ? "#9ca3af" : "#fff"};font-size:17px">${letters[i]}</span>`).join("")}</div><span>End</span></div>`;
/** Circles joined by one-way arrows; the star sits in a square. */
function arrowGraph(edges: [[number, number], [number, number]][], star: [number, number], R = 3, C = 4) {
  const X = (c: number) => 24 + c * 74, Y = (r: number) => 24 + r * 74;
  let out = `<defs><marker id="ah4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${INK}"/></marker></defs>`;
  for (const [[r1, c1], [r2, c2]] of edges) {
    const dx = Math.sign(c2 - c1), dy = Math.sign(r2 - r1);
    out += `<line x1="${X(c1) + dx * 16}" y1="${Y(r1) + dy * 16}" x2="${X(c2) - dx * 18}" y2="${Y(r2) - dy * 18}" stroke="${INK}" stroke-width="2.2" marker-end="url(#ah4)"/>`;
  }
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    out += r === star[0] && c === star[1]
      ? `<rect x="${X(c) - 15}" y="${Y(r) - 15}" width="30" height="30" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${X(c)} ${Y(r) - 10} l3 7 h7.5 l-6 4.5 l2.3 7.5 l-6.8 -4.5 l-6.8 4.5 l2.3 -7.5 l-6 -4.5 h7.5 z" fill="#facc15" stroke="${INK}"/>`
      : `<circle cx="${X(c)}" cy="${Y(r)}" r="14" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  }
  return svg(48 + (C - 1) * 74, 48 + (R - 1) * 74, out);
}
/** Two roads across two roads (#), with a box at each end of each road. */
function roads(labels: Record<string, string>) {
  const a = 95, b = 175, lo = 20, hi = 250;
  let out = [a, b].map((x) => `<rect x="${x - 11}" y="${lo + 14}" width="22" height="${hi - lo - 28}" fill="${INK}"/><line x1="${x}" y1="${lo + 14}" x2="${x}" y2="${hi - 14}" stroke="#fff" stroke-width="1.5" stroke-dasharray="6 5"/>`).join("")
    + [a, b].map((y) => `<rect x="${lo + 30}" y="${y - 11}" width="${hi - lo - 60 + 40}" height="22" fill="${INK}"/><line x1="${lo + 30}" y1="${y}" x2="${hi + 10}" y2="${y}" stroke="#fff" stroke-width="1.5" stroke-dasharray="6 5"/>`).join("");
  const at: Record<string, [number, number]> = { T1: [a, lo], T2: [b, lo], B1: [a, hi], B2: [b, hi], L1: [lo + 4, a], L2: [lo + 4, b], R1: [hi + 26, a], R2: [hi + 26, b] };
  for (const [k, [x, y]] of Object.entries(at)) {
    const t = labels[k] ?? "";
    out += `<rect x="${x - 24}" y="${y - 12}" width="48" height="24" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${txt(x, y + 4.5, t, 'font-size="11.5"')}`;
  }
  return svg(310, 272, out);
}
/** A grid of grey path cells (#), a hidden window marked "?", and labelled exits. */
function pathGrid(rows: string[], win: [number, number, number, number], s = 22) {
  const R = rows.length, C = rows[0].length, ox = 70, oy = 30;
  let out = "";
  rows.forEach((r, i) => [...r].forEach((ch, j) => {
    out += `<rect x="${ox + j * s}" y="${oy + i * s}" width="${s}" height="${s}" fill="${ch === "#" ? "#6b7280" : "#fff"}" stroke="#94a3b8" stroke-width="1"/>`;
  }));
  const [r0, c0, h, w] = win;
  out += `<rect x="${ox + c0 * s}" y="${oy + r0 * s}" width="${w * s}" height="${h * s}" fill="#eef0ff" stroke="${INK}" stroke-width="2" stroke-dasharray="5 3"/>${txt(ox + (c0 + w / 2) * s, oy + (r0 + h / 2) * s + 8, "?", 'font-size="24" fill="#4f46e5"')}`;
  return { svg: (extra: string) => svg(ox + C * s + 110, oy + R * s + 40, out + extra), X: (c: number) => ox + c * s, Y: (r: number) => oy + r * s, s };
}
const arrowTo = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="2" marker-end="url(#ahp)"/>`;
const AHP = `<defs><marker id="ahp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${INK}"/></marker></defs>`;
/** A 3 × 3 window pattern for the options. */
const windowOpt = (cells: [number, number][]) => grid(Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => (cells.some(([a, b]) => a === r && b === c) ? "#6b7280" : "#fff"))), 22);
const ARW: Record<string, number> = { "→": 0, "↘": 45, "↓": 90, "↙": 135, "←": 180, "↖": 225, "↑": 270, "↗": 315 };
const arrowCell = (ch: string) => ch in ARW ? `<svg width="26" height="26" viewBox="-13 -13 26 26"><g transform="rotate(${ARW[ch]})"><line x1="-9" y1="0" x2="6" y2="0" stroke="${INK}" stroke-width="2.4"/><path d="M3,-5 L10,0 L3,5 Z" fill="${INK}"/></g></svg>` : ch === "." ? "" : ch;
const numGrid = (rows: number[][]) => cellTable(rows.map((r) => r.map(String)), 30);

export const C4: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "PATTERN",
      stem: "Look at the subtraction of cube shapes below. The cubes that are taken away must match **exactly** in shape and position.\n\n" +
        "Which option shows what is left? Note: You cannot rotate the images.",
      fig: row([wall([1, 3, 3, 2], 24), `<b style="font-size:26px">−</b>`, oblique([[0, 0, 0], [0, 0, 1], [0, 0, 2], [1, 0, 2]], { s: 24 }), `<b style="font-size:26px">= ?</b>`], 14),
      options: [wall([1, 0, 3, 1]), wall([1, 0, 2, 2]), wall([1, 2, 2]), wall([2, 0, 2, 1])], optHtml: true, answer: 1,
      solution: "The first shape has 4 columns of cubes. From left to right they are 1, 3, 3 and 2 cubes tall, so it has 1 + 3 + 3 + 2 = 9 cubes.\n" +
        "The shape taken away has 4 cubes: a column of 3 cubes with one more cube joined to the right of its **top** cube.\n" +
        "Find where it fits.\n- On the 2nd column (3 tall): the extra cube sits on top of the 3rd column, at the same height. This fits.\n- On the 3rd column (3 tall): the extra cube would need a 3rd cube in the 4th column, but that column is only 2 tall. This does not fit.\n" +
        "So, the whole 2nd column and the top cube of the 3rd column are taken away.\n" +
        "What is left: the 1st column (1 cube), an empty space, the 3rd column (2 cubes) and the 4th column (2 cubes). That is 9 − 4 = 5 cubes.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "The net below is folded to make a cube.\n\nWhich option shows a pair of **opposite** faces of the cube?",
      fig: netFig([[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], [face("star"), face("circle"), face("triangle"), face("square"), face("hexagon"), face("diamond")]),
      options: [facePair("star", "triangle"), facePair("circle", "square"), facePair("star", "square"), facePair("triangle", "hexagon")], optHtml: true, answer: 2,
      solution: "This net has no row of three faces, so fold it one step at a time.\n" +
        "- Keep the triangle face flat on the table as the bottom.\n- The circle (to its top) and the square (to its right) fold up to make two side walls.\n" +
        "- The star is joined to the left of the circle. When the circle stands up, the star folds down to make the wall on the left of the triangle, which is opposite to the square.\n" +
        "- The hexagon is joined below the square. It folds over to make the front wall, opposite to the circle.\n" +
        "- The diamond is joined to the right of the hexagon. It closes the cube as the lid, opposite to the triangle.\n" +
        "The pairs of opposite faces are: star and square, circle and hexagon, triangle and diamond.\n" +
        "Option a: the star and the triangle share an edge. Option b: the circle is opposite to the hexagon, not the square. Option d: the triangle is opposite to the diamond.\n" +
        "So, only option c (star and square) is a pair of opposite faces.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "A piece of paper in the shape of a **hexagon** (6 sides) is cut into two pieces with a SINGLE STRAIGHT CUT.\n\n" +
        "Which pair CANNOT be the numbers of corners of the two pieces?",
      options: ["3 and 7", "4 and 5", "5 and 6", "4 and 4"], answer: 2,
      solution: "A straight cut can start and end at a corner or on a side.\n" +
        "- Corner to corner: the two corners are shared by both pieces. Total corners = 6 + 2 = 8. For example, 4 and 4, or 3 and 5.\n" +
        "- Corner to a side: the corner is shared and the cut makes one new corner on each piece. Total = 6 + 1 + 2 = 9. For example, 4 and 5, or 3 and 6.\n" +
        "- Side to side: each end of the cut makes a new corner on both pieces. Total = 6 + 4 = 10. For example, 3 and 7 (cutting off one corner), 4 and 6, or 5 and 5.\n" +
        "So, the two pieces together can have 8, 9 or 10 corners, never more.\n" +
        "- 3 and 7 = 10, 4 and 5 = 9, 4 and 4 = 8: all possible.\n- 5 and 6 = 11: not possible.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Count the number of TRIANGLES in the figure below.",
      fig: svg(200, 180, [ln(100, 10, 10, 170), ln(100, 10, 190, 170), ln(10, 170, 190, 170), ln(100, 10, 70, 170), ln(100, 10, 130, 170), ln(43.75, 110, 156.25, 110)].join("")),
      options: ["9", "10", "12", "14"], answer: 2,
      solution: "Every triangle in this figure has its top corner at the top point, because the other two lines (the middle line and the bottom line) are side by side and never meet.\n" +
        "Four lines start at the top point. Any two of them make a triangle with the bottom line:\n" +
        "- Small triangles next to each other: 3\n- Two small triangles together: 2\n- The whole triangle: 1\n" +
        "That makes 3 + 2 + 1 = 6 triangles with the bottom line as their base.\n" +
        "In the same way, there are 6 triangles with the middle line as their base.\n" +
        "Total = 6 + 6 = 12 triangles.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "Each shape below has a code written inside it. Three of the codes follow the same rule.\n\nFind the ODD one out.",
      options: [codeShape("26,8 70,8 92,43 70,78 26,78 4,43", "H13"), codeShape("48,6 92,80 4,80", "T11"), codeShape("48,4 92,34 76,82 20,82 4,34", "P12"), codeShape("12,8 84,8 84,80 12,80", "S10")], optHtml: true, answer: 2,
      solution: "The letter is the first letter of the shape's name. Now look for the rule for the number.\n" +
        "- HEXAGON has 7 letters and 6 sides: 7 + 6 = 13 → H13\n- TRIANGLE has 8 letters and 3 sides: 8 + 3 = 11 → T11\n- SQUARE has 6 letters and 4 sides: 6 + 4 = 10 → S10\n" +
        "So, the number = (number of letters in the name) + (number of sides).\n" +
        "- PENTAGON has 8 letters and 5 sides: 8 + 5 = 13. Its code should be P13, but it shows P12.\n" +
        "So, option c is the odd one out.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "In each row, the shapes follow the same rule.\n\nWhich shape will come in place of \"?\"",
      fig: cellTable([[poly(TRI, YEL, 40), poly(ARROW7, "#fff", 40), poly(SQ, YEL, 40)], [poly(PENT, YEL, 40), poly(T8, "#fff", 40), poly(TRI, YEL, 40)], ["?", poly(PLUS12, "#fff", 40), poly(PENT, YEL, 40)]], 56),
      options: [poly(HEX, YEL, 44), poly(FLAG7, YEL, 44), poly(OCT, YEL, 44), poly(L6, YEL, 44)], optHtml: true, answer: 1,
      solution: "Count the sides of the shapes in each row.\n- Row 1: triangle (3) and square (4) on the sides; the white arrow has 7 sides. 3 + 4 = 7.\n- Row 2: pentagon (5) and triangle (3); the white T shape has 8 sides. 5 + 3 = 8.\n" +
        "Rule: sides of the white shape = sides of the left shape + sides of the right shape.\n" +
        "Row 3: the white plus sign has 12 sides and the right shape (pentagon) has 5 sides. So, the missing shape has 12 − 5 = 7 sides.\n" +
        "- Option a: 6 sides\n- Option b: 7 sides\n- Option c: 8 sides\n- Option d: 6 sides\nSo, option b fits.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Each face of a **pentagonal prism** (2 pentagon faces and 5 rectangle faces) is coloured so that no two adjacent faces have the same colour.\n\n" +
        "What is the MINIMUM number of colours needed? Note: Two faces are adjacent if they share a common edge.",
      options: ["2", "3", "4", "5"], answer: 2,
      solution: "Look at the 5 rectangle faces first. They go round the prism in a ring, and each one shares an edge with the next.\n" +
        "- With 2 colours they would have to go red, blue, red, blue, … but the 5th face would then be red, next to the 1st face, which is also red.\n" +
        "- So, the ring of 5 rectangles needs 3 colours, for example red, blue, red, blue, green.\n" +
        "Each pentagon face shares an edge with all 5 rectangles, so it needs a 4th colour, say yellow.\n" +
        "The two pentagon faces do not share an edge, so both can be yellow.\n" +
        "So, the minimum number of colours is 3 + 1 = 4.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Shapes are placed in the grid so that no two shapes in the same row or column have the same **number of sides**, the same **pattern** or the same **colour**.\n\n" +
        "Which shapes will come in place of A and B? Note: Not all blocks will necessarily have a shape in them.",
      fig: cellTable([["A", pshape("square", "grey", "plain"), ""], [pshape("triangle", "white", "lines"), "", "B"], ["", pshape("pentagon", "black", "lines"), pshape("circle", "white", "dots")]], 56),
      options: [
        `<span>A = ${pshape("square", "black", "dots")} &nbsp;B = ${pshape("hexagon", "grey", "plain")}</span>`,
        `<span>A = ${pshape("hexagon", "black", "dots")} &nbsp;B = ${pshape("pentagon", "grey", "plain")}</span>`,
        `<span>A = ${pshape("circle", "black", "dots")} &nbsp;B = ${pshape("square", "white", "plain")}</span>`,
        `<span>A = ${pshape("pentagon", "grey", "dots")} &nbsp;B = ${pshape("hexagon", "black", "plain")}</span>`,
      ], optHtml: true, answer: 1,
      solution: "Work out what A and B can be.\n" +
        "- A shares its row with the grey plain square and its column with the white triangle with lines. So, A cannot be grey or white (it is black), cannot be plain or have lines (it has dots), and cannot have 4 or 3 sides.\n" +
        "- B shares its row with the white triangle with lines and its column with the white circle with dots. So, B cannot be white, must be plain, and cannot be a triangle or a circle.\n" +
        "Now check the options.\n- Option a: A is a square, but there is a square in A's row.\n- Option b: A is a black hexagon with dots and B is a grey plain pentagon. Both fit.\n" +
        "- Option c: B is white, but there are white shapes in B's row and column.\n- Option d: A is grey, but there is a grey shape in A's row.\nSo, option b is correct.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Ten cubical blocks are used to build the stairs shown below.\n\nHow many faces of these blocks are NOT visible?",
      fig: wall([4, 3, 2, 1], 30, "#d1d5db"),
      options: ["38", "40", "42", "45"], answer: 2,
      solution: "There are 10 blocks and each has 6 faces, so there are 10 × 6 = 60 faces in all.\n" +
        "Count the faces you can see.\n- Front faces: one for each block = 10\n- Top faces: one on top of each column = 4\n- Right faces: one on the right of each step = 4\n" +
        "Visible faces = 10 + 4 + 4 = 18.\n" +
        "Faces not visible = 60 − 18 = 42.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Each corner of the cube below has a coloured dot. (The dashed lines are edges at the back that you cannot see.)\n\n" +
        "How many edges of the cube have a yellow dot at one corner but do NOT have a red dot at the other corner?",
      fig: dotCube({ FTL: YL, FTR: RED, FBR: YL, FBL: BLU, BTL: RED, BTR: YL, BBR: BLU, BBL: YL }),
      options: ["4", "5", "6", "7"], answer: 2,
      solution: "A cube has 12 edges. There are 4 yellow corners, and each corner has 3 edges. Check the other end of each edge.\n" +
        "- Front top-left (yellow): to the right red, down blue, back red → 1 edge\n- Front bottom-right (yellow): up red, left blue, back blue → 2 edges\n" +
        "- Back top-right (yellow): left red, down blue, front red → 1 edge\n- Back bottom-left (yellow, hidden): right blue, up red, front blue → 2 edges\n" +
        "No edge joins two yellow corners, so no edge is counted twice.\n" +
        "Total = 1 + 2 + 1 + 2 = 6 edges.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many rectangles (including squares) are there in the figure below?",
      fig: grid([["#fff", "#fff", "#fff"], ["#fff", "#fff", "#fff"]], 40),
      options: ["12", "15", "18", "20"], answer: 2,
      solution: "Count the rectangles by size (rows × columns of small squares).\n" +
        "- 1 × 1: 6\n- 1 × 2: 2 in each row → 4\n- 1 × 3: 1 in each row → 2\n- 2 × 1: one in each column → 3\n- 2 × 2: 2\n- 2 × 3: 1 (the whole figure)\n" +
        "Total = 6 + 4 + 2 + 3 + 2 + 1 = 18.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "Which of these nets CANNOT be folded to make a cube?",
      options: [cellsFig([[1, 0], [1, 1], [1, 2], [1, 3], [0, 1], [2, 2]]), cellsFig([[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]]), cellsFig([[1, 0], [1, 1], [1, 2], [1, 3], [0, 0], [0, 1]]), cellsFig([[0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [1, 4]])],
      optHtml: true, answer: 2,
      solution: "A cube has 6 faces, and each face of the net must become a different face of the cube.\n" +
        "- Option a: a row of 4 makes the four walls; one square above and one below close the top and the bottom. It folds into a cube.\n" +
        "- Option b: the column of 4 makes four walls; the two squares on its sides close the two ends. It folds into a cube.\n" +
        "- Option c: the row of 4 makes four walls. The two squares above it are joined to the 1st and 2nd walls. Both fold over the same open end, so they lie on top of each other and one end stays open.\n" +
        "- Option d: two rows of 3, joined like steps, fold into a cube.\nSo, option c cannot make a cube.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "A block is made of 24 small cubes: 4 cubes long, 3 cubes wide and 2 cubes tall. It is standing on a table, and all its outside faces are painted except the bottom.\n\n" +
        "How many small cubes have paint on **exactly 2** of their faces?",
      fig: iso(Array.from({ length: 24 }, (_, i) => [i % 4, Math.floor(i / 4) % 3, Math.floor(i / 12)] as Vox), { s: 22, colour: "#93c5fd" }),
      options: ["8", "10", "12", "14"], answer: 1,
      solution: "Look at the two layers one by one.\n" +
        "Top layer (12 cubes): its top, sides, front and back are painted.\n- The 4 corner cubes have 3 painted faces (top + two sides).\n- The other cubes on the edge of the layer have 2 painted faces (top + one side): 2 on each long side and 1 on each short side → 2 + 2 + 1 + 1 = 6 cubes.\n- The 2 middle cubes have only the top painted.\n" +
        "Bottom layer (12 cubes): the bottom is not painted.\n- The 4 corner cubes have 2 painted faces (two sides).\n- The other edge cubes have 1 painted face, and the 2 middle cubes have none.\n" +
        "Cubes with exactly 2 painted faces = 6 + 4 = 10.",
    },
  ],
  2: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Sam walks along the strip from **End** to **Start** (from right to left), visiting every block. He picks up the letter from every block except the block that comes immediately after a GREY block on his walk.\n\n" +
        "He keeps the letters in the order he picks them up. Which word do they make?",
      fig: letterStrip("GWWGGWGWWGWG", "STNIEBNAOLRP"),
      options: ["PLANETS", "PLANTS", "ROBIN", "SNINOLP"], answer: 0,
      solution: "Sam walks from right to left, so the block that comes \"after\" a grey block is the block just to its **left**.\n" +
        "List each block (from the right) with the block just before it on his walk.\n" +
        "- P: first block → pick\n- R: after P (grey) → skip\n- L: after R (white) → pick\n- O: after L (grey) → skip\n- A: after O (white) → pick\n- N: after A (white) → pick\n- B: after N (grey) → skip\n- E: after B (white) → pick\n- I: after E (grey) → skip\n- N: after I (grey) → skip\n- T: after N (white) → pick\n- S: after T (white) → pick\n" +
        "The letters picked up are P, L, A, N, E, T, S → PLANETS.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "The star starts in its square, moves along the arrows from circle to circle and must come back to the square. It cannot visit the same circle twice.\n\nHow many different paths can it take?",
      fig: arrowGraph([[[0, 1], [0, 0]], [[0, 2], [0, 1]], [[0, 3], [0, 2]], [[1, 1], [1, 0]], [[1, 1], [1, 2]], [[1, 2], [1, 3]], [[2, 0], [2, 1]], [[2, 1], [2, 2]], [[2, 2], [2, 3]],
        [[1, 0], [0, 0]], [[0, 1], [1, 1]], [[1, 2], [0, 2]], [[1, 3], [0, 3]], [[1, 0], [2, 0]], [[2, 1], [1, 1]], [[2, 2], [1, 2]], [[2, 3], [1, 3]]], [1, 1]),
      options: ["4", "5", "6", "8"], answer: 2,
      solution: "Two arrows lead into the star's square (from the circles just above and just below it), and two arrows lead out (to the circles just left and just right of it).\n" +
        "Paths that leave to the LEFT (the arrow then goes down to the bottom row):\n- left, down, right, up into the square → path 1\n- left, down, right, right, up, up, left, down into the square → path 2\n" +
        "- left, down, right, right, up, right, up, left, left, down → path 3\n- left, down, right, right, right, up, up, left, left, down → path 4\n" +
        "Paths that leave to the RIGHT:\n- right, up, left, down into the square → path 5\n- right, right, up, left, left, down → path 6\n" +
        "Every other way either reaches a circle with no arrow leading on, or visits a circle twice.\nSo, there are 6 different paths.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "A, B, C and D each go to one place: the Zoo, the Gym, the Shop or the Cafe.\n" +
        "- Each person goes to a DIFFERENT place and starts from a DIFFERENT white box.\n- Every person takes the route with the fewest turns, and every route has **exactly one** turn.\n- D turns LEFT to reach the Cafe.\n- B's turn is a RIGHT turn.\n- A goes to the Shop.\n\n" +
        "Who started from the box with the question mark?",
      fig: roads({ T2: "Zoo", L1: "Gym", R2: "Shop", B1: "Cafe", L2: "?" }),
      options: ["A", "B", "C", "D"], answer: 2,
      solution: "Number the white boxes: 1 (top of the left road), 2 (right end of the upper road), 3 (bottom of the right road) and ? (left end of the lower road).\n" +
        "Routes with exactly one turn:\n- From 1: to the Gym (turn right) or to the Shop (turn left). (Going straight down reaches the Cafe with no turn.)\n- From 2: to the Zoo (turn right) or to the Cafe (turn left).\n- From 3: to the Gym (turn left) or to the Shop (turn right).\n- From ?: to the Zoo (turn left) or to the Cafe (turn right).\n" +
        "- D turns left to reach the Cafe, so D starts from box 2.\n- B turns right: B goes 1 → Gym or 3 → Shop. But A goes to the Shop, so B cannot. So, B starts from box 1 and goes to the Gym.\n" +
        "- A goes to the Shop from the box left between 3 and ?. Only box 3 reaches the Shop with one turn, so A starts from box 3.\n" +
        "- C starts from the box with the question mark and goes to the Zoo.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Sam wants to reach HOME by walking along the GREY STRIP. A part of the grid is hidden.\n\nWhich option is the hidden part? Note: You are not allowed to rotate the option images.",
      fig: (() => {
        const g = pathGrid(["....." + "#" + ".....", "###..#.....", "..#..#.....", "..#........", "..##...####", "...........", "....#.#....", "......#...."], [3, 4, 3, 3]);
        const lab = (x: number, y: number, t: string) => txt(x, y, t, 'font-size="13"');
        return g.svg(AHP + arrowTo(g.X(0) - 40, g.Y(1) + 11, g.X(0) - 4, g.Y(1) + 11) + lab(g.X(0) - 52, g.Y(1) + 15, "Sam") +
          arrowTo(g.X(5) + 11, g.Y(0) - 2, g.X(5) + 11, g.Y(0) - 20) + lab(g.X(5) + 42, g.Y(0) - 14, "PARK") +
          arrowTo(g.X(11) + 2, g.Y(4) + 11, g.X(11) + 22, g.Y(4) + 11) + lab(g.X(11) + 56, g.Y(4) + 15, "SCHOOL") +
          arrowTo(g.X(6) + 11, g.Y(8) + 2, g.X(6) + 11, g.Y(8) + 20) + lab(g.X(6) + 46, g.Y(8) + 18, "HOME"));
      })(),
      options: [windowOpt([[1, 0], [1, 1], [1, 2]]), windowOpt([[1, 0], [1, 1], [0, 1]]), windowOpt([[1, 0], [1, 1], [2, 1]]), windowOpt([[1, 0], [1, 1], [2, 1], [2, 2]])], optHtml: true, answer: 3,
      solution: "Follow the strip from Sam: it goes right, down and right again, and enters the hidden part in the **middle row of its left side**. So, the missing part must start there.\n" +
        "Three strips leave the hidden part: one from the top (to the PARK), one from the right side of the middle row (to the SCHOOL), and one from the **bottom-right** square (down to HOME). There is also a single grey square below the bottom-left square, which leads nowhere.\n" +
        "- Option a goes straight across and joins the strip to the SCHOOL.\n- Option b turns up and joins the strip to the PARK.\n- Option c turns down but stops at the bottom-middle square; there is no grey square below it, so Sam is stuck.\n" +
        "- Option d turns down and then right to the bottom-right square, which joins the strip to HOME.\nSo, option d is correct.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "An arrow points towards a letter if the letter is anywhere ahead of it in the same row, column or slanting line (diagonal) in the direction of the arrow. (Arrows in between do not block it.)\n\nWhich letter has the MOST arrows pointing towards it?",
      fig: cellTable(["↓←A↘..", ".↙→→B.", "C.←.←.", "↗..↑..", "..D..←", "...↙.."].map((r) => [...r].map(arrowCell)), 36),
      options: ["A", "B", "C", "D"], answer: 2,
      solution: "Follow each arrow to the edge of the grid and note the letter it meets.\n" +
        "- C (row 3, column 1): the ↓ in row 1 column 1, the ↙ in row 2 column 2, the ← in row 3 column 3 and the ← in row 3 column 5 → 4 arrows\n" +
        "- B (row 2, column 5): the two → in row 2, and the ↘ in row 1 (it moves one step down and one step right to reach B) → 3 arrows\n" +
        "- D (row 5, column 3): the ← in row 5 → 1 arrow\n- A: the ← next to A in row 1 points away from it, and no other arrow reaches it → 0 arrows\n" +
        "The other arrows (↗ in row 4, ↑ in row 4 and ↙ in row 6) do not meet any letter.\nSo, C has the most arrows pointing towards it.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "The solid below is made of coloured and white cubes. Some cubes are hidden under others.\n\nWhich option is the **top view** of the solid? (In the top view, the back of the solid is at the top.) Note: You cannot rotate the option images.",
      fig: iso([[0, 2, 0, CW], [0, 2, 1, CR], [1, 2, 0, CW], [1, 2, 1, CB], [2, 2, 0, CG], [0, 1, 0, CW], [0, 1, 1, CY], [1, 1, 0, CG], [2, 1, 0, CR], [0, 0, 0, CB], [1, 0, 0, CY]], { s: 26 }),
      options: [grid([[CG, CB, CR], [CR, CG, CY], [null, CY, CB]], 24), grid([[CR, CB, CG], [CY, CG, CR], [CB, CY, null]], 24), grid([[CB, CY, null], [CY, CG, CR], [CR, CB, CG]], 24), grid([[CW, CB, CG], [CY, CG, CR], [CB, CY, null]], 24)],
      optHtml: true, answer: 1,
      solution: "From the top, you see the **highest** cube of each column.\n" +
        "- Back row (left to right): red (on top of a white cube), blue (on top of a white cube), green\n- Middle row: yellow (on top of a white cube), green, red\n- Front row: blue, yellow, and an empty space on the right\n" +
        "- Option a is the correct view flipped left to right.\n- Option c has the back row and the front row swapped.\n- Option d shows the white cube at the back-left, but it is hidden under the red cube.\nSo, option b is the top view.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Look at the two arrangements of coloured cubes. (A hidden cube is white and does not change what you see.)\n\nWhich view shows the MOST different colours?",
      fig: row([`<div style="text-align:center"><b>ARRANGEMENT 1</b><br>${iso([[0, 0, 0, CR], [1, 0, 0, CY], [2, 0, 0, CG], [0, 1, 0, CW], [0, 1, 1, CR], [1, 1, 0, CB], [1, 1, 1, CR], [2, 1, 0, CY]], { s: 26 })}</div>`,
        `<div style="text-align:center"><b>ARRANGEMENT 2</b><br>${iso([[0, 0, 0, CB], [1, 0, 0, CG], [0, 1, 0, CW], [0, 1, 1, CR], [1, 1, 0, CR], [0, 2, 0, CG], [0, 2, 1, CY], [0, 2, 2, CB], [1, 2, 0, CY]], { s: 26 })}</div>`], 40),
      options: ["Front view of ARRANGEMENT 1", "Right-side view of ARRANGEMENT 1", "Front view of ARRANGEMENT 2", "Right-side view of ARRANGEMENT 2"], answer: 3,
      solution: "In each view you see the cube nearest to you in every position.\n" +
        "- Arrangement 1, front: bottom row red, yellow, green; above the red cube you see the red cube at the back; above the yellow cube, the red cube at the back → red, yellow, green = 3 colours\n" +
        "- Arrangement 1, right side: bottom row green (front) and yellow (back); above them, the red cube → 3 colours\n" +
        "- Arrangement 2, front: bottom row blue, green; above the blue cube you see red, and on top the blue cube at the back → blue, green, red = 3 colours\n" +
        "- Arrangement 2, right side: bottom row green, red, yellow; above them red and yellow; on top, blue → green, red, yellow, blue = 4 colours\n" +
        "So, the right-side view of arrangement 2 shows the most colours.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Which solid will look like Figure X when viewed from its **right side** (the side with the arrow)? Note: You cannot rotate the question or option images.",
      fig: `<div style="text-align:center">${grid([[null, CY], [CB, CR]], 30)}<br><b>X</b></div>`,
      options: [
        row([iso([[0, 0, 0, CB], [1, 0, 0, CY], [0, 1, 0, CR], [0, 1, 1, CY]], { s: 24 }), "<b style='font-size:20px'>←</b>"], 4),
        row([iso([[0, 0, 0, CY], [1, 0, 0, CB], [0, 1, 0, CY], [0, 1, 1, CR]], { s: 24 }), "<b style='font-size:20px'>←</b>"], 4),
        row([iso([[0, 0, 0, CY], [1, 0, 0, CB], [0, 1, 0, CR], [0, 1, 1, CY]], { s: 24 }), "<b style='font-size:20px'>←</b>"], 4),
        row([iso([[0, 0, 0, CR], [0, 0, 1, CY], [0, 1, 0, CY], [1, 1, 0, CB]], { s: 24 }), "<b style='font-size:20px'>←</b>"], 4),
      ], optHtml: true, answer: 2,
      solution: "From the right side, the front of the solid is on your LEFT. In each position you see the cube nearest to you.\n" +
        "Figure X shows: bottom-left blue, bottom-right red, top-right yellow.\n" +
        "- Option a: the front row has two cubes, and the one nearer the right side is yellow. Bottom-left would be yellow, not blue.\n" +
        "- Option b: bottom-left blue, but the back column shows yellow at the bottom and red on top.\n" +
        "- Option c: bottom-left blue (the right cube of the front row), bottom-right red, top-right yellow. This matches X.\n" +
        "- Option d: the front column is two cubes tall, so the tall column would be on the left.\nSo, option c is correct.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Nine animals sit in a square, as shown. A person stands on block 2, facing the animals.\n\nFrom the person's point of view, which animal is immediately to the LEFT of the zebra, and which animal is immediately BEHIND the zebra?",
      fig: `<div style="display:grid;grid-template-columns:44px auto 44px;gap:6px;align-items:center;justify-items:center;width:max-content;margin:0 auto">
        <span></span><b style="border:1.5px solid ${INK};padding:3px 26px">2</b><span></span>
        <b style="border:1.5px solid ${INK};padding:18px 8px">1</b>${cellTable([["Cat", "Fox", "Owl"], ["Dog", "Zebra", "Lion"], ["Goat", "Bear", "Deer"]].map((r) => r.map((c) => `<span style="font-size:12px">${c}</span>`)), 54)}<b style="border:1.5px solid ${INK};padding:18px 8px">3</b>
        <span></span><b style="border:1.5px solid ${INK};padding:3px 26px">4</b><span></span></div>`,
      options: ["Left: Lion, behind: Bear", "Left: Dog, behind: Bear", "Left: Lion, behind: Fox", "Left: Dog, behind: Fox"], answer: 0,
      solution: "The person on block 2 is at the top of the picture, looking down at the animals.\n" +
        "- Things nearer to block 2 are in front of him, and things further away (lower in the picture) are behind. The bear is below the zebra, so the bear is behind the zebra.\n" +
        "- When you face down the page, your left hand points to the right side of the page. The lion is to the right of the zebra in the picture, so it is on the person's left.\nSo, the lion is to the left of the zebra and the bear is behind it.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "The solid below stands on a table. In its top view, each square shows the number of cubes in that column. (The back of the solid is at the top of the view.)\n\nWhich option is correct?",
      fig: iso([[3, 2, 2], [2, 2, 1], [2, 1, 1]].flatMap((r, i) => r.flatMap((h, x) => Array.from({ length: h }, (_, z) => [x, 2 - i, z] as Vox))), { s: 24, colour: "#e5e7eb" }),
      options: [numGrid([[2, 2, 3], [1, 2, 2], [1, 1, 2]]), numGrid([[3, 2, 2], [2, 2, 1], [2, 1, 1]]), numGrid([[2, 1, 1], [2, 2, 1], [3, 2, 2]]), numGrid([[3, 2, 2], [2, 1, 1], [2, 1, 1]])],
      optHtml: true, answer: 1,
      solution: "Read the height of each column from the picture. A column is as tall as the level of its top face.\n" +
        "- Back row (left to right): 3, 2, 2\n- Middle row: 2, 2, 1\n- Front row: 2, 1, 1\n" +
        "- Option a is flipped left to right.\n- Option c has the back and front rows swapped.\n- Option d shows the middle column of the middle row as 1, but its top is level with the column on its left, which is 2 cubes tall.\nSo, option b is correct.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Ria stands at the School, facing North (the top of the map). She walks 2 blocks North, turns RIGHT and walks 2 blocks, then turns RIGHT again and walks 3 blocks.\n\nWhere is she now?",
      fig: cellTable([["Park", "", "", "Lake", ""], ["", "", "", "", "Shop"], ["Bank", "", "School", "", ""], ["", "", "", "", "Zoo"], ["Mall", "", "", "Fort", ""]].map((r) => r.map((c) => `<span style="font-size:11px">${c}</span>`)), 50),
      options: ["Zoo", "Shop", "Lake", "Fort"], answer: 0,
      solution: "Track her square and the way she faces.\n- Start at the School (row 3, column 3), facing North.\n- 2 blocks North → row 1, column 3.\n" +
        "- Turn right: facing North, her right is East. 2 blocks East → row 1, column 5 (she passes the Lake).\n- Turn right again: facing East, her right is South. 3 blocks South → row 4, column 5.\n" +
        "Row 4, column 5 is the Zoo.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many more cubes are needed to turn the solid below into a full cube of 3 × 3 × 3 cubes? (Every cube rests on the table or on another cube.)",
      fig: iso([[3, 3, 2], [3, 1, 1], [2, 1, 1]].flatMap((r, i) => r.flatMap((h, x) => Array.from({ length: h }, (_, z) => [x, 2 - i, z] as Vox))), { s: 24, colour: "#fecaca" }),
      options: ["9", "10", "11", "12"], answer: 1,
      solution: "Count the cubes column by column (back row at the top).\n- Back row: 3 + 3 + 2 = 8\n- Middle row: 3 + 1 + 1 = 5\n- Front row: 2 + 1 + 1 = 4\nThe solid has 8 + 5 + 4 = 17 cubes.\n" +
        "A full 3 × 3 × 3 cube has 27 cubes.\nCubes needed = 27 − 17 = 10.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Fifteen coins are shared among five friends P, Q, R, S and T. They get 1, 2, 3, 4 and 5 coins, each a different number.\n- Q gets more coins than P.\n- R gets more coins than S.\n- T gets an odd number of coins, and fewer coins than Q.\n\n" +
        "If R gets at least 3 more coins than S, which of these is ALWAYS true?",
      options: ["S gets 1 coin", "Q and R together get 9 coins", "P gets fewer coins than T", "R gets 5 coins"], answer: 1,
      solution: "R gets at least 3 more than S, so (S, R) is (1, 4), (1, 5) or (2, 5).\n" +
        "Now place P, Q and T in the other numbers (Q > P, T odd, T < Q).\n- S = 1, R = 4: left 2, 3, 5. T must be odd and smaller than Q, so T = 3, Q = 5, P = 2. (T = 5 would need Q bigger than 5.)\n" +
        "- S = 1, R = 5: left 2, 3, 4. T = 3, Q = 4, P = 2.\n- S = 2, R = 5: left 1, 3, 4. T = 1, Q = 4, P = 3; or T = 3, Q = 4, P = 1.\n" +
        "Check the options in all four cases.\n- a: S gets 2 in the last two cases.\n- b: Q + R = 5 + 4, 4 + 5, 4 + 5, 4 + 5 = 9 every time.\n- c: P = 3 and T = 1 in one case.\n- d: R gets 4 in the first case.\nSo, option b is always true.",
    },
  ],
};
