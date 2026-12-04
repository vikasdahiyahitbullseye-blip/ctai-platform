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

// ---------- Chapter 3 helpers ----------
/** A board of black and white coins (rows of "B"/"W"); an optional cell is ringed. */
const coins = (rows: string[], s = 26) => svg(rows[0].length * s + 8, rows.length * s + 8,
  `<rect x="0" y="0" width="${rows[0].length * s + 8}" height="${rows.length * s + 8}" rx="4" fill="#15803d"/>` + rows.map((r, i) => [...r].map((k, j) =>
    `<circle cx="${4 + j * s + s / 2}" cy="${4 + i * s + s / 2}" r="${s * 0.4}" fill="${k === "B" ? "#111827" : "#f8fafc"}" stroke="#0f172a" stroke-width="1"/>`).join("")).join(""));
/** n dots in a box, laid out in two columns. */
const dotBox = (n: number) => {
  const pts = Array.from({ length: n }, (_, i) => [n === 1 ? 22 : i % 2 === 0 ? 14 : 30, 10 + Math.floor(i / 2) * (n > 6 ? 8 : 10) + (n % 2 === 1 && i === n - 1 ? 0 : 0)]);
  if (n % 2 === 1 && n > 1) pts[n - 1][0] = 22;
  return svg(44, 52, `<rect x="1.5" y="1.5" width="41" height="49" rx="6" fill="#fff" stroke="#7c3aed" stroke-width="2"/>` + pts.map(([x, y]) => `<circle cx="${x}" cy="${y + 4}" r="3.6" fill="#7c3aed"/>`).join(""));
};
const numBox = (cells: (number | string)[]) => cellTable([cells.slice(0, 3), cells.slice(3, 6), cells.slice(6, 9)].map((r) => r.map((c) => c === "●" ? `<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${INK}"></span>` : `<span style="font-size:12px">${c}</span>`)), 28);
const PTS14: Record<number, [number, number]> = { 1: [30, 40], 2: [250, 200], 3: [120, 70], 4: [80, 140], 5: [210, 25], 6: [120, 210], 7: [160, 135], 8: [255, 85], 9: [35, 180], 10: [195, 165], 11: [60, 95], 12: [170, 60] };
const numScatter = () => svg(290, 236, `<rect x="2" y="2" width="286" height="232" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  Object.entries(PTS14).map(([k, [x, y]]) => `<circle cx="${x + 8}" cy="${y + 6}" r="13" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${txt(x + 8, y + 11, k)}`).join(""));
const joinFig = (seq: number[]) => {
  const ps = seq.map((k) => PTS14[k]), xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
  const x0 = Math.min(...xs) - 10, y0 = Math.min(...ys) - 10, k = 0.55;
  return svg((Math.max(...xs) - x0 + 10) * k, (Math.max(...ys) - y0 + 10) * k,
    `<polyline points="${ps.map(([x, y]) => `${(x - x0) * k},${(y - y0) * k}`).join(" ")}" fill="none" stroke="${INK}" stroke-width="2"/>` + ps.map(([x, y]) => `<circle cx="${(x - x0) * k}" cy="${(y - y0) * k}" r="5.5" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`).join(""));
};
const stairsFig = (steps: [number, string][]) => {
  const n = steps.length, w = 52, h = 26;
  let out = "";
  steps.forEach(([num, item], i) => {
    const x = 10 + i * w, y = 20 + (n - 1 - i) * h; // bottom step on the left
    out += `<path d="M${x} ${y + h} V${y} H${x + w}" fill="none" stroke="${INK}" stroke-width="2"/>${txt(x + w / 2, y + 18, num, 'font-size="14"')}${txt(x + w / 2, y - 6, item, 'font-size="10" fill="#7c2d12"')}`;
  });
  return svg(20 + n * w, 30 + n * h, out);
};
const GN14: [number, number][] = [[130, 112], [130, 30], [214, 62], [222, 150], [140, 205], [48, 160], [40, 40]];
const graphFig = (mark: number) => svg(262, 240, [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [1, 2], [2, 3], [3, 4], [4, 5]].map(([a, b]) => ln(GN14[a][0], GN14[a][1], GN14[b][0], GN14[b][1])).join("") +
  GN14.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="${INK}" stroke-width="2"/>${i === mark ? txt(x, y + 5, "?", 'font-size="16"') : ""}`).join(""));

// ---------- Chapter 4 helpers ----------
/** A sorting network: 4 wires (top to bottom) with comparison boxes; in each box the SMALLER number goes up. */
const sortNet = (inputs: (number | string)[]) => {
  const Y = (i: number) => 30 + i * 46, comps: [number, number, number][] = [[120, 0, 1], [120, 2, 3], [205, 0, 2], [235, 1, 3], [320, 1, 2]];
  let out = inputs.map((n, i) => `<line x1="70" y1="${Y(i)}" x2="390" y2="${Y(i)}" stroke="${INK}" stroke-width="2"/>${txt(36, Y(i) + 5, n)}<circle cx="408" cy="${Y(i)}" r="13" fill="#fff" stroke="#15803d" stroke-width="2"/>`).join("");
  out += comps.map(([x, a, b]) => `<line x1="${x}" y1="${Y(a)}" x2="${x}" y2="${Y(b)}" stroke="#4f46e5" stroke-width="3"/><circle cx="${x}" cy="${Y(a)}" r="5" fill="#4f46e5"/><circle cx="${x}" cy="${Y(b)}" r="5" fill="#4f46e5"/>`).join("");
  out += [["Level 1", 120], ["Level 2", 220], ["Level 3", 320]].map(([t, x]) => txt(Number(x), 8, t, 'font-size="11" fill="#4f46e5"')).join("") + txt(36, 8, "Input", 'font-size="11"') + txt(408, 8, "Output", 'font-size="11"');
  return svg(430, 190, out);
};
const meetGrid = (R: number, C: number, who: Record<string, [number, number]>) => {
  const s = 44, g = 16;
  let out = "";
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const x = 4 + c * (s + g), y = 4 + r * (s + g);
    if (c < C - 1) out += ln(x + s, y + s / 2, x + s + g, y + s / 2);
    if (r < R - 1) out += ln(x + s / 2, y + s, x + s / 2, y + s + g);
    const k = Object.entries(who).find(([, [a, b]]) => a === r && b === c)?.[0] ?? "";
    out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="${INK}" stroke-width="2"/>${k ? txt(x + s / 2, y + s / 2 + 7, k, 'font-size="20"') : ""}`;
  }
  return svg(8 + C * s + (C - 1) * g, 8 + R * s + (R - 1) * g, out);
};
const digitCircles = (d: [number, boolean][]) => row(d.map(([n, b]) => `<span class="hcirc${b ? " dark" : ""}" style="width:34px;height:34px;font-size:18px">${n}</span>`), 4);
const numCards = (ns: string[], label = "Number") => row(ns.map((n, i) => `<div style="text-align:center"><div style="border:2px solid ${INK};border-radius:6px;padding:6px 12px;font-weight:800">${n}</div><div style="font-size:11px">${label} ${i + 1}</div></div>`), 12);

// ---------- Chapter 5 helpers ----------
/** A bottle split into equal parts by tick marks, filled up to k parts. */
const bottle = (parts: number, k: number) => {
  const top = 22, bot = 92, h = bot - top, y = bot - (h * k) / parts;
  const ticks = Array.from({ length: parts - 1 }, (_, i) => { const t = bot - (h * (i + 1)) / parts; return `<line x1="40" y1="${t}" x2="48" y2="${t}" stroke="${INK}" stroke-width="1.4"/>`; }).join("");
  return svg(52, 96, `<rect x="16" y="4" width="20" height="10" rx="2" fill="#94a3b8" stroke="${INK}"/><path d="M14 14 H38 L46 ${top} V${bot} H6 V${top} Z" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
    `<rect x="7" y="${y}" width="38.5" height="${bot - y - 0.8}" fill="#facc15"/><path d="M14 14 H38 L46 ${top} V${bot} H6 V${top} Z" fill="none" stroke="${INK}" stroke-width="1.6"/>${ticks}`);
};
/** A pie with n equal parts; colours[i] fills part i (starting at 12 o'clock, going clockwise). */
const pie = (n: number, colours: (string | null)[], r = 34) => {
  const c = r + 3, P = (i: number) => [c + r * Math.sin((2 * Math.PI * i) / n), c - r * Math.cos((2 * Math.PI * i) / n)];
  return svg(2 * c, 2 * c, Array.from({ length: n }, (_, i) => {
    const [x1, y1] = P(i), [x2, y2] = P(i + 1);
    return `<path d="M${c} ${c} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${n === 1 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${colours[i] ?? "#fff"}" stroke="${INK}" stroke-width="1.5"/>`;
  }).join(""));
};
/** A rectangle grid with the first k cells (row by row) shaded. */
const rectFrac = (R: number, C: number, shaded: number[]) => grid(Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => (shaded.includes(r * C + c) ? "#f97316" : "#fff"))), 22);
/** Squares cut into triangles: F = full, h/H = half (two diagonals), t/r/b/l = one quarter triangle, . = empty. */
const triGrid = (rows: string[], s = 46) => svg(rows[0].length * s + 4, rows.length * s + 4, rows.map((r, i) => [...r].map((k, j) => {
  const x = 2 + j * s, y = 2 + i * s, m = [x + s / 2, y + s / 2];
  const tri: Record<string, number[][]> = { h: [[x, y], [x + s, y + s], [x, y + s]], H: [[x + s, y], [x + s, y + s], [x, y + s]], t: [[x, y], [x + s, y], m], r: [[x + s, y], [x + s, y + s], m], b: [[x, y + s], [x + s, y + s], m], l: [[x, y], [x, y + s], m] };
  const fill = k === "F" ? `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#9ca3af"/>` : tri[k] ? `<polygon points="${tri[k].map((q) => q.join(",")).join(" ")}" fill="#9ca3af"/>` : "";
  const lines = k === "h" ? ln(x, y, x + s, y + s, 'stroke-width="1.4"') : k === "H" ? ln(x + s, y, x, y + s, 'stroke-width="1.4"') : "tbrl".includes(k) && k !== "." ? ln(x, y, x + s, y + s, 'stroke-width="1.4"') + ln(x + s, y, x, y + s, 'stroke-width="1.4"') : "";
  return fill + `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + lines;
}).join("")).join(""));
/** Two bars: top bar with n1 parts (k1 shaded), bottom bar with n2 parts (k2 shaded). */
const bars2 = (n1: number, k1: number, n2: number, k2: number) => {
  const W = 132, bar = (n: number, k: number, y: number) => Array.from({ length: n }, (_, i) => `<rect x="${4 + (i * W) / n}" y="${y}" width="${W / n}" height="18" fill="${i < k ? "#9ca3af" : "#fff"}" stroke="${INK}" stroke-width="1.5"/>`).join("");
  return svg(W + 8, 50, bar(n1, k1, 4) + bar(n2, k2, 27));
};
const cmpSym = (sym: string) => `<span style="display:inline-flex;align-items:center;gap:4px"><span style="display:inline-block;width:20px;height:20px;border:1.5px solid ${INK}"></span><span style="display:inline-flex;width:22px;height:20px;border:1.5px solid ${INK};align-items:center;justify-content:center;font-weight:800">${sym}</span><span style="display:inline-block;width:20px;height:20px;border:1.5px solid ${INK};background:#9ca3af"></span></span>`;
/** A polygon whose edges have their own colours. */
const edgeShape = (pts: [number, number][], cols: string[]) => svg(96, 70, pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${cols[i]}" stroke-width="3.2" stroke-linecap="round"/>`; }).join(""));
const frac = (a: string | number, ca: string, b: string | number, cb: string) => `<span style="display:inline-flex;flex-direction:column;align-items:center;font-weight:800;font-size:20px;line-height:1.05"><span style="color:${ca}">${a}</span><span style="width:22px;border-top:2px solid ${INK}"></span><span style="color:${cb}">${b}</span></span>`;
const PK = "#db2777", PU = "#7c3aed", GR = "#6b7280", TE = "#0d9488", OR = "#ea580c";

// ---------- Chapter 6 helpers ----------
const LC: Record<string, string> = { red: "#ef4444", blue: "#2563eb", green: "#16a34a", orange: "#f97316", purple: "#7c3aed" };
/** Lines through the centres of grid squares; black squares are drawn on top and hide parts of the lines. */
function hiddenLines(R: number, C: number, black: [number, number][], lines: [string, [number, number][]][], s = 32) {
  const X = (c: number) => 4 + c * s + s / 2, Y = (r: number) => 4 + r * s + s / 2;
  let out = "";
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) out += `<rect x="${4 + c * s}" y="${4 + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#cbd5e1"/>`;
  for (const [col, pts] of lines) {
    out += `<polyline points="${pts.map(([r, c]) => `${X(c)},${Y(r)}`).join(" ")}" fill="none" stroke="${LC[col]}" stroke-width="4" stroke-linejoin="round"/>`;
    for (const p of [pts[0], pts[pts.length - 1]]) out += `<circle cx="${X(p[1])}" cy="${Y(p[0])}" r="4.5" fill="${LC[col]}"/>`;
  }
  for (const [r, c] of black) out += `<rect x="${4 + c * s}" y="${4 + r * s}" width="${s}" height="${s}" fill="${INK}"/>`;
  return svg(C * s + 8, R * s + 8, out);
}
/** Lettered square blocks. */
const letterBlocks = (cells: [string, number, number][], s = 34) => {
  const R = Math.max(...cells.map((c) => c[1])) + 1, C = Math.max(...cells.map((c) => c[2])) + 1;
  return svg(C * s + 6, R * s + 6, cells.map(([k, r, c]) => `<rect x="${3 + c * s}" y="${3 + r * s}" width="${s}" height="${s}" fill="#fde68a" stroke="${INK}" stroke-width="1.6"/>${txt(3 + c * s + s / 2, 3 + r * s + s / 2 + 5, k, 'font-size="15"')}`).join(""));
};
/** A map of places joined by roads; the number on a road is its length in km. */
function roadMap(nodes: Record<string, [number, number]>, edges: [string, string, number][]) {
  let out = "";
  for (const [a, b] of edges) out += `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>`;
  for (const [a, b, w] of edges) {
    const x = (nodes[a][0] + nodes[b][0]) / 2, y = (nodes[a][1] + nodes[b][1]) / 2;
    out += `<rect x="${x - 10}" y="${y - 10}" width="20" height="18" rx="4" fill="#fff" stroke="#94a3b8"/>${txt(x, y + 4, w, 'font-size="12" fill="#dc2626"')}`;
  }
  for (const [k, [x, y]] of Object.entries(nodes)) {
    const big = k.length > 1;
    out += `<rect x="${x - (big ? 30 : 13)}" y="${y - 13}" width="${big ? 60 : 26}" height="26" rx="13" fill="${big ? "#4f46e5" : "#fff"}" stroke="${INK}" stroke-width="1.8"/>${txt(x, y + 5, k, `font-size="12" fill="${big ? "#fff" : INK}"`)}`;
  }
  return svg(370, 230, out);
}
/** A box of dots with coloured straight lines on it: [x, y, length, "h" | "v", colour]. */
const dotLines = (lines: [number, number, number, "h" | "v", string][], label: string, cols = 7, rows = 7, s = 13) => {
  let out = "";
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out += `<circle cx="${10 + c * s}" cy="${10 + r * s}" r="1.6" fill="#94a3b8"/>`;
  for (const [x, y, l, d, col] of lines) out += `<line x1="${10 + x * s}" y1="${10 + y * s}" x2="${10 + (x + (d === "h" ? l : 0)) * s}" y2="${10 + (y + (d === "v" ? l : 0)) * s}" stroke="${LC[col]}" stroke-width="3.5" stroke-linecap="round"/>`;
  const W = 20 + (cols - 1) * s, H = 20 + (rows - 1) * s;
  return `<div style="text-align:center"><div style="border:1.5px solid ${INK};border-radius:6px;display:inline-block">${svg(W, H, out)}</div><div style="font-weight:800;font-size:12px">${label}</div></div>`;
};
/** Bars standing on steps of a staircase, drawn on squared paper: [label, step height, bar length]. */
function stepBars(bars: [string, number, number][], s = 16, colour = "#60a5fa") {
  const top = Math.max(...bars.map((b) => b[1] + b[2])) + 1, W = bars.length * 2 * s + s, H = top * s + 24;
  let out = "";
  for (let r = 0; r <= top; r++) out += `<line x1="0" y1="${r * s}" x2="${W}" y2="${r * s}" stroke="#e2e8f0"/>`;
  for (let c = 0; c <= W / s; c++) out += `<line x1="${c * s}" y1="0" x2="${c * s}" y2="${top * s}" stroke="#e2e8f0"/>`;
  bars.forEach(([k, b, l], i) => {
    const x = s + i * 2 * s;
    if (b) out += `<rect x="${x - s / 4}" y="${(top - b) * s}" width="${1.5 * s}" height="${b * s}" fill="#d6d3d1" stroke="${INK}" stroke-width="1"/>`;
    for (let u = 0; u < l; u++) out += `<rect x="${x}" y="${(top - b - u - 1) * s}" width="${s}" height="${s}" fill="${colour}" stroke="${INK}" stroke-width="1"/>`;
    out += txt(x + s / 2, top * s + 16, k);
  });
  return svg(W, H, out);
}
/** Horizontal bars on squared paper with a symbol at the left of each: [symbol, start, length]. */
function symbolBars(bars: [string, number, number][], s = 18) {
  const C = Math.max(...bars.map((b) => b[1] + b[2])) + 1, W = 30 + C * s, H = bars.length * s * 1.6 + 6;
  let out = "";
  for (let c = 0; c <= C; c++) out += `<line x1="${30 + c * s}" y1="0" x2="${30 + c * s}" y2="${H}" stroke="#e2e8f0"/>`;
  bars.forEach(([k, st, l], i) => {
    const y = 4 + i * s * 1.6;
    out += `${txt(14, y + s - 1, k, 'font-size="22"')}` + Array.from({ length: l }, (_, u) => `<rect x="${30 + (st + u) * s}" y="${y}" width="${s}" height="${s}" fill="#fbbf24" stroke="${INK}" stroke-width="1"/>`).join("");
  });
  return svg(W, H, out);
}
/** An ant's walk on a square grid (each side of a small square is 1 block). */
function antWalk(pts: [number, number][], label: string, n = 6, s = 18) {
  let out = "";
  for (let i = 0; i <= n; i++) out += `<line x1="${6 + i * s}" y1="6" x2="${6 + i * s}" y2="${6 + n * s}" stroke="#cbd5e1"/><line x1="6" y1="${6 + i * s}" x2="${6 + n * s}" y2="${6 + i * s}" stroke="#cbd5e1"/>`;
  out += `<polyline points="${pts.map(([x, y]) => `${6 + x * s},${6 + y * s}`).join(" ")}" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/>`;
  out += `<circle cx="${6 + pts[0][0] * s}" cy="${6 + pts[0][1] * s}" r="5" fill="#16a34a"/><rect x="${2 + pts[pts.length - 1][0] * s}" y="${2 + pts[pts.length - 1][1] * s}" width="8" height="8" fill="${INK}"/>`;
  return `<div style="text-align:center">${svg(12 + n * s, 12 + n * s, out)}<div style="font-weight:800;font-size:12px">${label}</div></div>`;
}
/** A maze of squares: # = rock, letters are labels. */
const maze = (rows: string[], s = 34) => svg(rows[0].length * s + 6, rows.length * s + 6, rows.map((r, i) => [...r].map((k, j) =>
  `<rect x="${3 + j * s}" y="${3 + i * s}" width="${s}" height="${s}" fill="${k === "#" ? "#57534e" : k === "S" ? "#bbf7d0" : k === "E" ? "#fde68a" : "#fff"}" stroke="${INK}" stroke-width="1.2"/>${k !== "#" && k !== "." ? txt(3 + j * s + s / 2, 3 + i * s + s / 2 + 5, k, 'font-size="15"') : ""}`).join("")).join(""));

// ---------- Chapter 8 helpers ----------
type Sh = Parameters<typeof shape>[0];
const SHC: Partial<Record<Sh, string>> = { triangle: "#ef4444", circle: "#f97316", square: "#2563eb", star: "#ca8a04", diamond: "#16a34a", pentagon: "#7c3aed" };
const wshape = (k: Sh | "?", size = 28) => k === "?" ? `<span class="hsq" style="width:${size}px;height:${size}px">?</span>` : shape(k, { fill: true, colour: SHC[k], size });
/** A balanced scale: shapes on the left pan and on the right pan. */
const balance = (left: (Sh | "?")[], right: (Sh | "?")[], label = "") => {
  const pan = (xs: (Sh | "?")[]) => `<div style="display:flex;gap:2px;justify-content:center;min-width:110px;border-bottom:3px solid ${INK};padding:0 4px 2px">${xs.map((k) => wshape(k)).join("")}</div>`;
  return `<div style="text-align:center"><div style="display:flex;align-items:flex-end;gap:0">${pan(left)}<div style="width:16px"></div>${pan(right)}</div>` +
    svg(250, 34, `<line x1="10" y1="2" x2="240" y2="2" stroke="${INK}" stroke-width="4"/><polygon points="125,2 110,32 140,32" fill="#94a3b8" stroke="${INK}" stroke-width="2"/>`) +
    (label ? `<div style="font-weight:800;font-size:12px">${label}</div>` : "") + `</div>`;
};
/** A plain table: the first row is the header. */
const dataTable = (rows: string[][]) => `<table class="htab" style="font-size:13px"><tr>${rows[0].map((c) => `<th>${c}</th>`).join("")}</tr>${rows.slice(1).map((r) => `<tr>${r.map((c, j) => `<td${j === 0 ? ' class="b"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</table>`;
/** A shape equation such as triangle = circle + square. */
const shapeEq = (left: Sh[], right: Sh[]) => `<div style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:20px">${left.map((k) => wshape(k)).join("<span>+</span>")}<span>=</span>${right.map((k) => wshape(k)).join("<span>+</span>")}</div>`;

// ---------- Chapter 9 helpers ----------
const BAL9 = ["→..#.↓", "..↘...", "#...↑.", ".↑..#←", "...↗.."];
const SAFE9 = ["10", "13", "22", "30", "32", "33", "40", "41", "42", "44", "45"];

// ---------- Chapter 10 helpers ----------
/** Number pyramid: bottom 3, ?, 7, 2 and top 50. */
const PYR10 = (() => {
  const rows: string[][] = [["50"], ["", ""], ["", "", ""], ["3", "?", "7", "2"]], w = 50, h = 34;
  return svg(4 * w + 8, 4 * h + 8, rows.map((r, i) => r.map((t, j) => { const x = 4 + (3 - i) * w / 2 + j * w, y = 4 + i * h;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${t === "?" ? "#eef0ff" : "#fde68a"}" stroke="${INK}" stroke-width="1.6"/>${txt(x + w / 2, y + h / 2 + 5, t, 'font-size="15"')}`; }).join("")).join(""));
})();

// ---------- Chapter 11 helpers ----------
type Cells = Record<string, string>; // "r,c" → colour
const key = (r: number, c: number) => `${r},${c}`;
const cellsOf = (rows: string[], col: Record<string, string>): Cells => { const o: Cells = {}; rows.forEach((r, i) => [...r].forEach((k, j) => { if (col[k]) o[key(i, j)] = col[k]; })); return o; };
const mapCells = (cs: Cells, f: (r: number, c: number) => [number, number]): Cells => { const o: Cells = {}; for (const [k, v] of Object.entries(cs)) { const [r, c] = k.split(",").map(Number); o[key(...f(r, c))] = v; } return o; };
function pgrid(R: number, C: number, cs: Cells, s = 20, bg = "#fff", line = "#94a3b8") {
  let out = "";
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) out += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="${cs[key(r, c)] ?? bg}" stroke="${line}" stroke-width="1"/>`;
  return svg(C * s + 4, R * s + 4, out + `<rect x="2" y="2" width="${C * s}" height="${R * s}" fill="none" stroke="${INK}" stroke-width="2"/>`);
}
/** A sheet with a dotted fold line and an arrow showing which half folds over. */
function foldSheet(R: number, C: number, cs: Cells, dir: "lr" | "tb", s = 22, bg = "#fff") {
  const g = pgrid(R, C, cs, s, bg).replace("</svg>", "");
  const W = C * s + 4, H = R * s + 4;
  const line = dir === "lr" ? `<line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>` : `<line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>`;
  return `${g}${line}</svg>`;
}
const BLUE = "#2563eb", REDC = "#ef4444", GREY = "#9ca3af";
/** Holes punched in grey paper: a hole is seen through after folding only where BOTH layers have a hole. */
const HOLES11 = [".oo.", "...o", "o..o", ".o.o"];
const holeCells = (rows: string[]) => cellsOf(rows, { o: "#fff" });
const strip11 = (holes: [number, number][]) => pgrid(4, 2, Object.fromEntries(holes.map(([r, c]) => [key(r, c), "#fff"])), 22, GREY);
/** Q2 sheets (4 × 4, folded top onto bottom). */
const SHEETS11: Record<string, Cells> = {
  a: { "0,0": BLUE, "1,2": REDC, "2,1": BLUE, "3,3": REDC },
  b: { "0,1": BLUE, "1,2": REDC, "2,1": BLUE, "3,3": REDC },
  c: { "1,0": BLUE, "0,2": REDC, "2,1": BLUE, "3,3": REDC },
  d: { "0,0": BLUE, "1,2": REDC, "3,1": BLUE, "2,3": REDC },
};
const foldTB = (cs: Cells, R: number) => mapCells(cs, (r, c) => [r < R / 2 ? R - 1 - r - R / 2 : r - R / 2, c]);
const foldLR = (cs: Cells, C: number) => mapCells(cs, (r, c) => [r, c < C / 2 ? C - 1 - c - C / 2 : c - C / 2]);
/** Q3 sheet: 3 × 6, folded left onto right. */
const SHEET3: Cells = { "0,0": BLUE, "1,1": REDC, "2,2": "#16a34a", "0,4": "#f59e0b", "2,5": "#7c3aed" };
const onlyRight = (cs: Cells, C: number) => Object.fromEntries(Object.entries(cs).filter(([k]) => Number(k.split(",")[1]) >= C / 2).map(([k, v]) => { const [r, c] = k.split(",").map(Number); return [key(r, c - C / 2), v]; }));
/** A letter, optionally mirrored left-right or upside-down. */
const glyph = (t: string, flipX = false, flipY = false, s = 30) => `<svg width="${s}" height="${s}" viewBox="0 0 30 30"><g transform="translate(15 15) scale(${flipX ? -1 : 1} ${flipY ? -1 : 1})"><text x="0" y="8" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="22" fill="${INK}">${t}</text></g></svg>`;
const glyphGrid = (rows: string[], flipX = false, flipY = false) => cellTable(rows.map((r) => [...r].map((t) => glyph(t, flipX, flipY))), 34);
const G5 = ["FRJ", "4LG"];
/** Q6: a 3 × 3 frame; the black square moves 1 step clockwise, the grey one 2 steps anticlockwise. */
const RING: [number, number][] = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [1, 0]];
const ringFig = (b: number, g: number) => pgrid(3, 3, { [key(...RING[((b % 8) + 8) % 8])]: INK, [key(...RING[((g % 8) + 8) % 8])]: GREY }, 18);
/** Q7 patterns. */
const PATS11 = [["X..X", ".XX.", ".XX.", "X..X"], ["XX..", "X...", "X...", "XX.."], ["X...", ".X..", "..X.", "...X"], [".X..", "XXX.", ".X..", ".X.."], ["XXXX", "X..X", "X..X", "XXXX"], ["X.X.", "XXXX", "X.X.", "...."]];
/** Q9: an 8 × 8 picture that is symmetrical about both middle lines; the top-right quarter is missing. */
const Q9: string[] = ["XX..", "X..X", ".XX.", "..X."];
const q9cells = cellsOf(Q9, { X: "#4f46e5" });
const flipQ = (cs: Cells, h: boolean, v: boolean) => mapCells(cs, (r, c) => [v ? 3 - r : r, h ? 3 - c : c]);
const shift = (cs: Cells, dr: number, dc: number) => mapCells(cs, (r, c) => [r + dr, c + dc]);
const BIG9 = { ...q9cells, ...shift(flipQ(q9cells, false, true), 4, 0), ...shift(flipQ(q9cells, true, true), 4, 4) };
const big9Fig = (() => { const s9 = 20, g = pgrid(8, 8, BIG9, s9).replace("</svg>", "");
  return `${g}<rect x="${2 + 4 * s9}" y="2" width="${4 * s9}" height="${4 * s9}" fill="#eef0ff" stroke="${INK}" stroke-width="2" stroke-dasharray="5 3"/>${txt(2 + 6 * s9, 2 + 2 * s9 + 8, "?", 'font-size="26" fill="#4f46e5"')}<line x1="${2 + 4 * s9}" y1="0" x2="${2 + 4 * s9}" y2="${4 + 8 * s9}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="0" y1="${2 + 4 * s9}" x2="${4 + 8 * s9}" y2="${2 + 4 * s9}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`; })();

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
      options: ["3 and 7", "4 and 5", "4 and 4", "5 and 6"], answer: 3,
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
      options: ["12", "9", "10", "14"], answer: 0,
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
      options: ["4", "2", "3", "5"], answer: 0,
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
      options: ["38", "40", "45", "42"], answer: 3,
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
      options: ["6", "4", "5", "7"], answer: 0,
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
      options: ["12", "15", "20", "18"], answer: 3,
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
      options: ["PLANTS", "ROBIN", "SNINOLP", "PLANETS"], answer: 3,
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
      options: ["A", "B", "D", "C"], answer: 3,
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
      options: ["C", "A", "B", "D"], answer: 0,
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
      options: ["Front view of ARRANGEMENT 1", "Right-side view of ARRANGEMENT 1", "Right-side view of ARRANGEMENT 2", "Front view of ARRANGEMENT 2"], answer: 2,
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
      options: ["9", "11", "12", "10"], answer: 3,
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
  3: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "A 6 × 6 grid of coins is set up so that every row and every column has an EVEN number of black coins. Then TWO coins in the SAME ROW are flipped (black ↔ white).\n\nWhat do you now find in the grid?",
      options: ["That row and two columns now have an odd number of black coins", "Two columns now have an odd number of black coins, and every row still has an even number", "One row and one column now have an odd number of black coins", "Every row and every column still has an even number of black coins"],
      answer: 1,
      solution: "Flipping one coin changes the number of black coins in its row by 1 and in its column by 1.\n" +
        "- The row: two of its coins are flipped. Its count changes by 1 twice, so it goes up by 2, down by 2, or stays the same. An even number stays even.\n" +
        "- The two columns: each has only ONE flipped coin, so each count changes by 1. Even becomes odd.\n" +
        "So, two columns become odd and every row stays even. (This is why the trick can find one flipped coin, but not always two.)",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "This 6 × 6 grid was set up so that every row and column had an even number of black coins. Then exactly ONE coin was flipped.\n\nWhich coin was flipped? (Rows are counted from the top, columns from the left.)",
      fig: coins(["BWBWWW", "WBWWWB", "WBBWWW", "WBWWBB", "WBWWWB", "BWWWWB"], 30),
      options: ["Row 4, Column 5", "Row 4, Column 6", "Row 5, Column 4", "Row 3, Column 5"], answer: 0,
      solution: "Count the black coins in each row and column.\n- Rows 1 to 6: 2, 2, 2, **3**, 2, 2 → only row 4 is odd.\n- Columns 1 to 6: 2, 4, 2, 0, **1**, 4 → only column 5 is odd.\n" +
        "The flipped coin is where the odd row and the odd column meet: row 4, column 5.\n" +
        "Option b: column 6 has 4 black coins (even). Option c: row 5 has 2 black coins (even). Option d: row 3 has 2 black coins (even).",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "An extra row (at the bottom) and an extra column (on the right) are added to this 4 × 4 grid so that every row and every column has an EVEN number of black coins.\n\nWhich option is the correct 5 × 5 grid?",
      fig: coins(["BBBW", "WBWW", "BBWW", "WBBW"], 30),
      options: [coins(["BBBWB", "WBWWB", "BBWWW", "WBBWW", "WBWWW"], 22), coins(["BBBWW", "WBWWB", "BBWWB", "WBBWW", "WWWWW"], 22), coins(["BBBWB", "WBWWB", "BBWWW", "WBBWW", "WWWWW"], 22), coins(["BBBWB", "WBWWW", "BBWWW", "WBBWB", "WWWWW"], 22)],
      optHtml: true, answer: 2,
      solution: "Work out the extra column first: add a black coin to a row only if that row has an odd number of black coins.\n" +
        "- Row 1: 3 black → add black. Row 2: 1 black → add black. Row 3: 2 black → add white. Row 4: 2 black → add white.\n" +
        "Now the extra row: count the black coins in each column (including the new column).\n- Columns 1 to 5: 2, 4, 2, 0, 2 → all even, so every coin in the extra row is white.\n" +
        "- Option a has a black coin in the extra row, which makes column 2 odd.\n- Option b puts the black coin of row 1 in row 3.\n- Option d puts the black coin of row 2 in row 4.\nSo, option c is correct.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "Ravi starts with an 8 × 8 grid of coins and adds an extra row and an extra column to it, as in the coin-flip trick.\n\nHow many coins are on the board now?",
      options: ["72", "80", "90", "81"], answer: 3,
      solution: "The grid starts with 8 rows of 8 coins.\nAdding one row and one column makes it 9 rows of 9 coins.\n9 × 9 = 81 coins.\n" +
        "(Check: 64 coins at the start, 8 in the extra column, 8 in the extra row and 1 in the corner where they meet: 64 + 8 + 8 + 1 = 81.)",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Ten squares are filled with the numbers 1 to 10, each used once. Some are already filled:\n" +
        "3 + ▢ = ▢   9 − ▢ = ▢   6 + ▢ = ▢   8 − ▢ = ▢   10 − ▢ = ▢\n" +
        "(The answers are not part of the ten squares.)\n\nThe numbers left are 1, 2, 4, 5 and 7. If the answer of every operation is a single-digit ODD number, which of these can NEVER be an answer?",
      options: ["3", "5", "9", "7"], answer: 2,
      solution: "An odd answer needs one odd and one even number.\n- 3 is odd, so its box needs an even number: 2 or 4.\n- 9 is odd, so its box needs 2 or 4.\n- 6, 8 and 10 are even, so their boxes need the odd numbers 1, 5 and 7.\n" +
        "So, 3 and 9 share 2 and 4: 3 + 2 = 5 with 9 − 4 = 5, or 3 + 4 = 7 with 9 − 2 = 7.\n" +
        "6 + an odd number must be a single digit: 6 + 1 = 7 (6 + 5 and 6 + 7 are too big). So, 6 takes 1.\n" +
        "8 and 10 share 5 and 7: 8 − 5 = 3 and 10 − 7 = 3, or 8 − 7 = 1 and 10 − 5 = 5.\n" +
        "All the possible answers are 1, 3, 5 and 7. The answer 9 never appears.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "PQ is a two-digit EVEN number. The sum of P and Q is an ODD number greater than 10.\n\nHow many such numbers PQ are there?",
      options: ["8", "9", "12", "10"], answer: 3,
      solution: "PQ is even, so Q is 0, 2, 4, 6 or 8.\nP + Q is odd, and Q is even, so P must be odd: 1, 3, 5, 7 or 9.\nP + Q must be more than 10 (and odd, so at least 11):\n" +
        "- Q = 0: P would need to be 11 or more → none\n- Q = 2: P = 9 → 92\n- Q = 4: P = 7, 9 → 74, 94\n- Q = 6: P = 5, 7, 9 → 56, 76, 96\n- Q = 8: P = 3, 5, 7, 9 → 38, 58, 78, 98\n" +
        "Total = 0 + 1 + 2 + 3 + 4 = 10 numbers.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Six consecutive ODD numbers are written on the faces of a dice. The six numbers add up to 72.\n\nWhat is the largest number on the dice?",
      options: ["15", "17", "19", "21"], answer: 1,
      solution: "Consecutive odd numbers go up by 2. Call the smallest number S. The six numbers are S, S + 2, S + 4, S + 6, S + 8 and S + 10.\n" +
        "Their sum is 6 × S + 30 = 72, so 6 × S = 42 and S = 7.\nThe numbers are 7, 9, 11, 13, 15 and 17 (check: 7 + 9 + 11 + 13 + 15 + 17 = 72).\nThe largest number is 17.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the series below?",
      fig: row([3, 8, 4, 6, 5, 4, 6].map(dotBox).concat([`<b style="font-size:28px">?</b>`]), 6),
      options: [dotBox(7), dotBox(2), dotBox(6), dotBox(3)], optHtml: true, answer: 1,
      solution: "Count the dots: 3, 8, 4, 6, 5, 4, 6, ?\nSplit the series into two series.\n- Terms in odd places (1st, 3rd, 5th, 7th): 3, 4, 5, 6 → they go up by 1.\n- Terms in even places (2nd, 4th, 6th): 8, 6, 4 → they go down by 2.\n" +
        "The \"?\" is the 8th term, an even place, so it is 4 − 2 = 2 dots.",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "In each pair, some numbers in the left grid are replaced by a black circle, using the same rule.\n\nWhat will come in place of \"?\"",
      fig: `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${[[[12, 7, 15, 23, 9, 31, 44, 18, 5], [12, 7, "●", 23, 9, "●", "●", 18, 5]], [[21, 16, 30, 14, 27, 45, 50, 33, 8], [21, 16, 30, 14, 27, 45, 50, "●", "●"]]].map(([a, b]) =>
        row([numBox(a), `<b style="font-size:22px">→</b>`, numBox(b)], 12)).join("")}${row([numBox([41, 25, 36, 19, 62, 70, 13, 28, 55]), `<b style="font-size:22px">→</b>`, `<b style="font-size:26px">?</b>`], 12)}</div>`,
      options: [numBox([41, 25, "●", 19, "●", "●", 13, "●", 55]), numBox([41, 25, 36, "●", "●", 70, "●", "●", "●"]), numBox(["●", "●", "●", 19, 62, "●", 13, 28, 55]), numBox([41, 25, 36, "●", "●", "●", "●", "●", "●"])],
      optHtml: true, answer: 1,
      solution: "It is not the even numbers: 12, 18 and 16 are even but stay, while 15 and 31 are odd but are replaced.\n" +
        "Add the digits of each number that is replaced: 15 → 1 + 5 = 6, 31 → 4, 44 → 8, 33 → 6, 8 → 8. All even.\n" +
        "Numbers that stay: 12 → 3, 7, 23 → 5, 9, 18 → 9, 5, 21 → 3, 16 → 7, 30 → 3, 14 → 5, 27 → 9, 45 → 9, 50 → 5. All odd.\n" +
        "Rule: a number is replaced when the sum of its digits is EVEN.\n" +
        "Last grid: 41 → 5, 25 → 7, 36 → 9, 19 → 10, 62 → 8, 70 → 7, 13 → 4, 28 → 10, 55 → 10.\nReplace 19, 62, 13, 28 and 55. That is option b.\n" +
        "Option a replaces the even numbers, option c uses odd digit sums, and option d also replaces 70 (digit sum 7, odd).",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Diya climbs the steps from the bottom. She picks up the item on a step only if the step's number is EVEN **and** bigger than the number on the step just below it. (For the bottom step, compare with 0.)\n\nWhich items does she collect?",
      fig: stairsFig([[6, "Pizza"], [1, "Apple"], [4, "Ice-cream"], [7, "Pizza"], [9, "Ice-cream"], [8, "Apple"], [2, "Ice-cream"], [5, "Pizza"], [10, "Apple"]]),
      options: ["1 Pizza, 1 Ice-cream and 1 Apple", "1 Pizza, 2 Ice-creams and 2 Apples", "2 Pizzas, 1 Ice-cream and 1 Apple", "1 Pizza, 2 Ice-creams and 1 Apple"], answer: 0,
      solution: "From the bottom, the steps are 6, 1, 4, 7, 9, 8, 2, 5, 10. Check only the even ones.\n" +
        "- 6: below it is 0, and 6 > 0 → pick the Pizza\n- 4: below it is 1, and 4 > 1 → pick the Ice-cream\n- 8: below it is 9, and 8 < 9 → do not pick\n- 2: below it is 8, and 2 < 8 → do not pick\n- 10: below it is 5, and 10 > 5 → pick the Apple\n" +
        "She collects 1 Pizza, 1 Ice-cream and 1 Apple.\n(Option b is what she would get by picking every even step.)",
    },
    {
      for: 11, skill: "DECOMPOSITION",
      stem: "Mani has some sweets. He cannot share them equally between 2 people, and he cannot share them equally among 3 people. But he CAN share them equally among 5 people. (A sweet cannot be broken.)\n\nWhich of these could be the number of sweets?",
      options: ["46", "51", "55", "60"], answer: 2,
      solution: "Check each number.\n- 46: it is even, so it can be shared between 2 people. ✗\n- 51: 51 = 3 × 17, so it can be shared among 3 people. ✗\n" +
        "- 55: it is odd (cannot be shared between 2), 55 ÷ 3 = 18 remainder 1 (cannot be shared among 3), and 55 = 5 × 11 (can be shared among 5). ✓\n- 60: it is even. ✗\nSo, Mani could have 55 sweets.",
    },
    {
      for: 12, skill: "DECOMPOSITION",
      stem: "Statement: The sum of THREE natural numbers is 39.\n\nWhich of these MUST be true?",
      options: ["At least one of the numbers is odd", "Exactly one of the numbers is odd", "At least one of the numbers is even", "Both a and c"], answer: 0,
      solution: "- If all three numbers were even, their sum would be even. But 39 is odd, so at least one number is odd. Option a must be true.\n" +
        "- Option b is not always true: 13 + 13 + 13 = 39 has three odd numbers.\n- Option c is not always true for the same reason: 13 + 13 + 13 has no even number.\n- So, option d is also wrong.\nOnly option a must be true.",
    },
    {
      for: 13, skill: "DECOMPOSITION",
      stem: "Five people A, B, C, D and E stand in a queue.\n1. A is at an ODD-numbered position from the front.\n2. D is immediately ahead of B.\n3. E is at an EVEN-numbered position.\n4. B is not last.\n5. C is somewhere behind E.\n\nWho is standing last?",
      options: ["A", "B", "E", "C"], answer: 3,
      solution: "Positions are 1 (front) to 5 (back). D and B stand together as \"D B\", and B is not at position 5.\n" +
        "E is at 2 or 4, and C is behind E.\n- If E is at 4, C must be at 5.\n- If E is at 2, then A (odd position) is at 1, 3 or 5, and \"D B\" needs two places next to each other from 3, 4, 5 with B not at 5 → D at 3, B at 4. Then A is at 1 and C at 5.\n" +
        "Now check E at 4 with C at 5: \"D B\" fits at 1–2 (A at 3) or at 2–3 (A at 1). Both work.\nThe possible queues are A E D B C, A D B E C and D B A E C.\nIn every case, C is last.",
    },
    {
      for: 14, skill: "ABSTRACT",
      stem: "Any 4 EVEN numbers in the figure are joined by straight lines, going from the BIGGEST to the SMALLEST.\n\nWhich of the following figures CANNOT be made?",
      fig: numScatter(),
      options: [joinFig([12, 8, 6, 2]), joinFig([12, 10, 4, 2]), joinFig([10, 4, 6, 2]), joinFig([10, 8, 4, 2])], optHtml: true, answer: 2,
      solution: "Find the numbers that each figure joins.\n- Option a: 12 → 8 → 6 → 2. Biggest to smallest ✓\n- Option b: 12 → 10 → 4 → 2 ✓\n- Option c: 10 → 4 → 6 → 2. After 4 it goes UP to 6, so it is not in order ✗\n- Option d: 10 → 8 → 4 → 2 ✓\n" +
        "No other set of 4 even numbers makes the shape in option c, so it cannot be made.",
    },
    {
      for: 15, skill: "DECOMPOSITION",
      stem: "Question: Is M + N an even number?\nStatement 1: M is an odd number.\nStatement 2: M − N is an even number.\n\nWhich statement(s) are enough to answer the question?",
      options: ["Only 2", "Only 1", "Both 1 and 2 together", "The question cannot be answered even with both"], answer: 0,
      solution: "- Statement 1 alone: M is odd, but N could be odd (M + N even) or even (M + N odd). Not enough.\n" +
        "- Statement 2 alone: M − N is even only when M and N are both even or both odd. In both cases M + N is even. Enough!\n" +
        "So, statement 2 alone answers the question (yes, M + N is even).",
    },
    {
      for: 16, skill: "DECOMPOSITION",
      stem: "Seven circles are coloured Yellow, Black, Purple, Red, Blue, Green and Orange (one colour each).\n- The Yellow circle is joined to exactly 5 circles.\n- The Black circle is joined only to the Purple circle.\n" +
        "- The Red circle is joined only to the Yellow and Green circles.\n- The Blue circle is joined to exactly 3 circles.\n- The Orange circle is NOT joined to the Green circle.\n\nWhat is the colour of the circle marked \"?\"",
      fig: graphFig(2),
      options: ["Blue", "Green", "Orange", "Purple"], answer: 2,
      solution: "Count the lines at each circle first.\n- Only the middle circle has 5 lines, so it is Yellow.\n- The top-left circle has just 1 line, going to the top circle. So, it is Black, and the top circle is Purple.\n" +
        "- Red is joined to only 2 circles: Yellow and one more. The bottom-left circle has exactly 2 lines (to the middle and to the bottom circle). So, it is Red, and the bottom circle is Green.\n" +
        "- Blue has 3 lines. The circles left are \"?\" and the right circle, and both have 3 lines.\n- The right circle is joined to the Green (bottom) circle, so it cannot be Orange. It is Blue.\nSo, the circle marked \"?\" is Orange.",
    },
    {
      for: "extra", skill: "PATTERN",
      stem: "In the number pattern 2, 5, 8, 11, 14, …, what is the 25th number, and is it odd or even?",
      options: ["77, odd", "74, even", "75, odd", "71, odd"], answer: 1,
      solution: "The pattern starts at 2 and goes up by 3 each time.\nTo reach the 25th number we add 3 a total of 24 times: 2 + 24 × 3 = 2 + 72 = 74.\n" +
        "Check the odd/even pattern too: even, odd, even, odd, … The numbers in odd places (1st, 3rd, …, 25th) are even.\nSo, the 25th number is 74, and it is even.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many ODD numbers between 100 and 150 have an EVEN sum of digits?",
      options: ["15", "12", "13", "25"], answer: 0,
      solution: "The odd numbers from 101 to 149 are 101, 103, …, 149: 25 numbers. Group them by their tens digit.\n" +
        "- 10_: 1 + 0 = 1 (odd), so the last digit must be odd too to make the sum even → 101, 103, 105, 107, 109 → 5\n- 11_: 1 + 1 = 2 (even), so the last digit must be even, but odd numbers end in an odd digit → 0\n" +
        "- 12_: 1 + 2 = 3 (odd) → all 5 work → 5\n- 13_: 1 + 3 = 4 (even) → 0\n- 14_: 1 + 4 = 5 (odd) → all 5 work → 5\nTotal = 5 + 0 + 5 + 0 + 5 = 15.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Five lamps are all OFF. In each step you must switch EXACTLY TWO lamps (each one goes from on to off, or from off to on).\n\nWhich of these is possible?",
      options: ["All 5 lamps ON after some steps", "Exactly 3 lamps ON after some steps", "Exactly 4 lamps ON after 1 step", "Exactly 4 lamps ON after 2 steps"], answer: 3,
      solution: "Watch the number of lamps that are ON. Each step switches two lamps, so this number changes by +2, 0 or −2.\n" +
        "It starts at 0 (even), so it is ALWAYS even. 5 and 3 are odd, so options a and b are impossible.\n" +
        "- After 1 step, only 2 lamps can be on. So, option c is impossible.\n- After 2 steps: switch on lamps 1 and 2, then lamps 3 and 4. Now 4 lamps are on. Option d is possible.",
    },
  ],
  4: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "In this sorting network, each blue line is a comparison box. The two numbers meeting at a box are compared: the SMALLER number goes on along the upper line and the BIGGER number along the lower line.\n\nWhat are the numbers on the four lines (top to bottom) after LEVEL 2?",
      fig: sortNet([4705, 4075, 4570, 4507]),
      options: ["4075, 4507, 4570, 4705", "4075, 4507, 4705, 4570", "4075, 4705, 4507, 4570", "4075, 4570, 4507, 4705"], answer: 3,
      solution: "Level 1:\n- Lines 1 and 2: 4705 and 4075. The smaller, 4075, goes up → 4075, 4705\n- Lines 3 and 4: 4570 and 4507 → 4507, 4570\nAfter level 1: 4075, 4705, 4507, 4570.\n" +
        "Level 2:\n- Lines 1 and 3: 4075 and 4507 → 4075 stays on top, 4507 on line 3\n- Lines 2 and 4: 4705 and 4570 → 4570 on line 2, 4705 on line 4\n" +
        "After level 2: 4075, 4570, 4507, 4705. (The middle two are not in order yet; level 3 fixes them.)",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Use the same network and the same inputs. Now the rule of ONLY the box in LEVEL 3 is reversed: there, the BIGGER number goes up. All other boxes work as before.\n\nWhat is the output from top to bottom?",
      fig: sortNet([4705, 4075, 4570, 4507]),
      options: ["4075, 4507, 4570, 4705", "4075, 4570, 4507, 4705", "4705, 4570, 4507, 4075", "4570, 4075, 4705, 4507"], answer: 1,
      solution: "Levels 1 and 2 do not change, so after level 2 the lines hold 4075, 4570, 4507, 4705.\n" +
        "Level 3 compares lines 2 and 3: 4570 and 4507. With the reversed rule, the bigger number, 4570, goes up, so it stays on line 2.\n" +
        "Output: 4075, 4570, 4507, 4705. The two middle numbers are now NOT in ascending order, so the list is not sorted.",
    },
    {
      for: 3, skill: "ALGORITHMIC",
      stem: "Four numbers are fed into the same network (normal rule: smaller number goes up) in DESCENDING order, with the biggest number on top.\n\nIn how many of the 5 comparison boxes do the two numbers swap lines?",
      fig: `<div style="display:flex;flex-direction:column;align-items:center">${sortNet(["D", "C", "B", "A"])}<div style="font-size:12px">(A &lt; B &lt; C &lt; D)</div></div>`,
      options: ["4", "3", "5", "2"], answer: 0,
      solution: "Follow the letters (A is the smallest, D the biggest).\n- Level 1: lines 1–2 have D, C → swap (C up). Lines 3–4 have B, A → swap (A up). Now: C, D, A, B. (2 swaps)\n" +
        "- Level 2: lines 1–3 have C, A → swap (A up). Lines 2–4 have D, B → swap (B up). Now: A, B, C, D. (2 swaps)\n" +
        "- Level 3: lines 2–3 have B, C → already in order, no swap.\nTotal swaps = 2 + 2 + 0 = 4.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "3A72 and 37A5 are two 4-digit numbers, where A is the same digit in both.\n\nFor how many values of A is 3A72 GREATER than 37A5?",
      options: ["1", "3", "4", "2"], answer: 3,
      solution: "Both numbers have 3 in the thousands place, so compare the hundreds digits: A (in 3A72) and 7 (in 37A5).\n" +
        "- If A is more than 7 (A = 8 or 9), then 3A72 is bigger. For example, 3872 > 3785.\n- If A = 7: 3772 and 3775. The tens are equal (7 and 7), and the ones are 2 < 5, so 3772 is SMALLER.\n- If A is less than 7, 3A72 is smaller.\n" +
        "So, only A = 8 and A = 9 work: 2 values.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "What is the LARGEST 4-digit ODD number that can be formed using 4 different circles from the grid below, such that the number of white circles used is EQUAL to the number of black circles used?",
      fig: digitCircles([[5, true], [0, false], [7, true], [2, false], [9, false], [1, true], [4, false], [3, true]]),
      options: ["9754", "9753", "9745", "9574"], answer: 2,
      solution: "Equal numbers of white and black circles means 2 white and 2 black.\n- White circles: 0, 2, 9, 4. Black circles: 5, 7, 1, 3.\n" +
        "To make the number large, take the biggest of each: white 9 and 4, black 7 and 5.\nThe number must be odd, so it must end in 5, 7 or 9.\n- The largest arrangement is 9754, but it ends in 4 (even).\n- Ending in 5 and keeping the biggest digits in front: 9745.\n" +
        "Option a is even, option b uses three black circles (7, 5, 3), and option d (9574) is smaller than 9745.\nSo, the answer is 9745.",
    },
    {
      for: 6, skill: "ALGORITHMIC",
      stem: "7B4B and 74B8 are two 4-digit numbers, where B is the same digit everywhere.\n\nHow many values of B from SET B = {2, 3, 4, 5, 8, 9} make 7B4B > 74B8 true?",
      options: ["3", "2", "4", "5"], answer: 0,
      solution: "Compare place by place.\n- Thousands: 7 and 7, equal.\n- Hundreds: B and 4.\n  - If B > 4 (B = 5, 8, 9), the first number is bigger. ✓\n  - If B < 4 (B = 2, 3), it is smaller. ✗\n" +
        "  - If B = 4: the numbers are 7444 and 7448. Tens 4 and 4 are equal; ones 4 < 8, so 7444 is smaller. ✗\nSo, B can be 5, 8 or 9: 3 values.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Using the digits 0, 3, 5, 6, 8, 9 and 2, form the LARGEST 4-digit EVEN number and the SMALLEST 4-digit ODD number. No digit repeats within a number.\n\nWhich digit is common to both numbers?",
      options: ["0", "5", "2", "6"], answer: 2,
      solution: "Largest even number: put the biggest digits in front, and end with an even digit.\n- 9, 8 and 6 in front, then the biggest even digit left: 2 (0 is smaller) → 9862.\n- (9865 is odd, and 9856 < 9862.)\n" +
        "Smallest odd number: the first digit cannot be 0, so start with 2, then 0, then 3, and end with the smallest odd digit left, 5 → 2035.\n- (2053 is bigger, and 2035 is the smallest choice.)\n" +
        "9862 and 2035 have the digit 2 in common.",
    },
    {
      for: 8, skill: "ALGORITHMIC",
      stem: "Remove EVERY copy of the digit that is common to all four numbers below. (Some numbers have it more than once.)\n\nWhich number becomes the LARGEST? Note: You cannot rearrange the digits.",
      fig: numCards(["732315", "836430", "793832", "386413"]),
      options: ["Number 1", "Number 4", "Number 2", "Number 3"], answer: 1,
      solution: "Find the digit that is in all four numbers.\n- 732315: 7, 3, 2, 1, 5\n- 836430: 8, 3, 6, 4, 0\n- 793832: 7, 9, 3, 8, 2\n- 386413: 3, 8, 6, 4, 1\nOnly 3 is in all of them (8 is not in Number 1).\n" +
        "Remove every 3:\n- Number 1: 732315 → 7215\n- Number 2: 836430 → 8640\n- Number 3: 793832 → 7982\n- Number 4: 386413 → 8641\n" +
        "All are now 4-digit numbers. The largest is 8641 (Number 4), just more than 8640.\n(If you removed only one 3 from Number 3, you would get 79832, a 5-digit number, which is wrong.)",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "The number # follows ALL of these rules:\n- 7305 > #\n- # > 6890\n- # is an even number\n- The hundreds digit of # is greater than its tens digit\n\nWhich number can come in place of #?",
      options: ["7298", "6981", "7310", "6954"], answer: 3,
      solution: "Check each option against every rule.\n- 7298: between 6890 and 7305 ✓, even ✓, but hundreds digit 2 < tens digit 9 ✗\n- 6954: between 6890 and 7305 ✓, even ✓, hundreds 9 > tens 5 ✓\n" +
        "- 6981: it is odd ✗\n- 7310: it is more than 7305 ✗\nSo, only 6954 follows all the rules.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Two DIFFERENT digits from SET A = {2, 3, 8, 9} are placed in the blanks of 7 _ _ 5.\n\nHow many of the numbers formed are greater than 7385?",
      options: ["7", "5", "6", "8"], answer: 0,
      solution: "Compare the hundreds digit (first blank) with 3.\n- First blank 8 or 9: the number is bigger than 7385 whatever the second digit is. Each has 3 choices for the second blank → 3 + 3 = 6 numbers.\n" +
        "- First blank 3: the tens digit must be more than 8 → only 9 → 7395. 1 number. (7385 itself is not greater.)\n- First blank 2: always smaller.\nTotal = 6 + 1 = 7 numbers.",
    },
    {
      for: 11, skill: "DECOMPOSITION",
      stem: "Add all the digits in the HUNDREDS place of the numbers below. Then subtract the sum of all the digits in the ONES place.\n\nWhat is the result?",
      fig: numCards(["5432", "2879", "1945", "6718"]),
      options: ["2", "6", "4", "8"], answer: 2,
      solution: "Hundreds digits: 5432 → 4, 2879 → 8, 1945 → 9, 6718 → 7. Sum = 4 + 8 + 9 + 7 = 28.\nOnes digits: 2, 9, 5, 8. Sum = 2 + 9 + 5 + 8 = 24.\nResult = 28 − 24 = 4.",
    },
    {
      for: 12, skill: "DECOMPOSITION",
      stem: "Swap the THOUSANDS digit and the ONES digit of each number in Box A.\n\nHow many numbers become LARGER than before AND are odd?",
      fig: `<div style="text-align:center"><b>Box A</b>${cellTable([["3425", "5647", "7423"], ["8851", "2196", "4308"]], 54)}</div>`,
      options: ["1", "2", "3", "4"], answer: 1,
      solution: "Swap the first and last digits:\n- 3425 → 5423: larger ✓, odd ✓\n- 5647 → 7645: larger ✓, odd ✓\n- 7423 → 3427: smaller ✗\n- 8851 → 1858: smaller ✗\n- 2196 → 6192: larger ✓, but even ✗\n- 4308 → 8304: larger ✓, but even ✗\n" +
        "Only 5423 and 7645 are larger and odd: 2 numbers.",
    },
    {
      for: 13, skill: "ABSTRACT",
      stem: "A number can go into a box only if it follows the rule on the box.\n\nHow many numbers from Image A can be placed in ALL THREE boxes?",
      fig: row([`<div style="text-align:center"><b>Image A</b><div style="border:2px solid ${INK};padding:6px 10px;max-width:250px">4856, 4674, 4775, 4326, 4436, 4563, 4653, 4589, 4797, 4951</div></div>`,
        ...["Numbers greater than 4550", "Odd numbers only", "Sum of digits more than 20"].map((t) => `<div style="border:2px solid ${INK};border-radius:6px;padding:8px;width:96px;text-align:center;font-weight:700;font-size:12px;background:#f1f5f9">${t}</div>`)], 10),
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Apply the rules one after another.\n- Greater than 4550: 4856, 4674, 4775, 4563, 4653, 4589, 4797, 4951\n- Of these, odd: 4775, 4563, 4653, 4589, 4797, 4951\n" +
        "- Sum of digits: 4775 → 23 ✓, 4563 → 18 ✗, 4653 → 18 ✗, 4589 → 26 ✓, 4797 → 27 ✓, 4951 → 19 ✗\nSo, 3 numbers (4775, 4589 and 4797) can go into all three boxes.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "A, B, C and D want to meet in one box. They cannot meet in a box where any of them is standing, or in a box that is directly joined to any of their boxes.\n\nIn how many boxes can they meet?",
      fig: meetGrid(4, 5, { A: [0, 0], B: [3, 1], C: [0, 4], D: [2, 3] }),
      options: ["5", "3", "4", "6"], answer: 0,
      solution: "There are 20 boxes. Cross out each person's box and the boxes joined to it (left, right, up, down).\n" +
        "- A (row 1, column 1): crosses out A, (1, 2) and (2, 1)\n- B (row 4, column 2): B, (4, 1), (4, 3) and (3, 2)\n- C (row 1, column 5): C, (1, 4) and (2, 5)\n- D (row 3, column 4): D, (3, 3), (3, 5), (2, 4) and (4, 4)\n" +
        "That is 3 + 4 + 3 + 5 = 15 boxes (no box is crossed out twice).\nBoxes left: 20 − 15 = 5. They are (1, 3), (2, 2), (2, 3), (3, 1) and (4, 5).",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many 4-digit numbers between 3000 and 4000 have digits that INCREASE from left to right? (For example, 3478.)",
      options: ["15", "24", "35", "20"], answer: 3,
      solution: "The first digit is 3. The other three digits must be bigger than 3 and increasing, so they are chosen from 4, 5, 6, 7, 8, 9. Once three digits are chosen, there is only one way to write them in increasing order.\n" +
        "Count the choices by the second digit:\n- Second digit 4: the last two come from 5–9 → 4 + 3 + 2 + 1 = 10\n- Second digit 5: from 6–9 → 3 + 2 + 1 = 6\n- Second digit 6: from 7–9 → 2 + 1 = 3\n- Second digit 7: 789 → 1\n" +
        "Total = 10 + 6 + 3 + 1 = 20.",
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "A number rounded to the nearest HUNDRED is 4,800, and the same number rounded to the nearest THOUSAND is 5,000.\n\nWhich of these could be the number?",
      options: ["4,749", "4,762", "4,851", "4,495"], answer: 1,
      solution: "Rounded to the nearest hundred is 4,800: the number is from 4,750 to 4,849.\nRounded to the nearest thousand is 5,000: the number is from 4,500 to 5,499.\nBoth together: from 4,750 to 4,849.\n" +
        "- 4,749 rounds to 4,700 ✗\n- 4,762 rounds to 4,800 and to 5,000 ✓\n- 4,851 rounds to 4,900 ✗\n- 4,495 rounds to 4,500 and to 4,000 ✗",
    },
  ],
  5: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Each bottle is marked into equal parts by the small lines on its side.\n\nHow many bottles are filled to MORE than half but LESS than three-quarters of their capacity?",
      fig: `<div style="display:grid;grid-template-columns:repeat(6,auto);gap:4px 10px;justify-content:center">${([[4, 1], [4, 3], [3, 2], [4, 2], [6, 5], [3, 1], [5, 3], [6, 4], [5, 2], [5, 4], [6, 3], [6, 1]] as [number, number][]).map(([n, k]) => bottle(n, k)).join("")}</div>`,
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "Write each bottle as a fraction (filled parts out of all parts). Row 1: 1/4, 3/4, 2/3, 2/4, 5/6, 1/3. Row 2: 3/5, 4/6, 2/5, 4/5, 3/6, 1/6.\n" +
        "Half is the same as 2/4 or 3/6. Three-quarters is 3/4.\n- 2/3: more than half, and 2/3 < 3/4 ✓\n- 3/5: more than half (half of 5 parts is 2½), and 3/5 < 3/4 ✓\n- 4/6 (= 2/3) ✓\n" +
        "- 3/4 is equal to three-quarters, not less ✗\n- 5/6 and 4/5 are more than three-quarters ✗\n- 2/4 and 3/6 are exactly half ✗; the others are less than half.\nSo, 3 bottles.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "What fraction of the figure below is shaded grey?",
      fig: triGrid(["h.t", "FH.", ".rh"]),
      options: ["1/4", "5/12", "1/3", "3/8"], answer: 2,
      solution: "Cut every square into 4 equal triangles (along both diagonals). There are 9 squares, so 9 × 4 = 36 small triangles in all.\n" +
        "- A full grey square = 4 small triangles; there is 1 → 4\n- A half square (cut along one diagonal) = 2 small triangles; there are 3 → 6\n- A quarter triangle = 1 small triangle; there are 2 → 2\n" +
        "Grey = 4 + 6 + 2 = 12 out of 36.\n12/36 = 1/3.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Diksha spent exactly Rs. 84 on pens and exactly Rs. 84 on pencils. All pens cost the same, all pencils cost the same, and a pen costs Rs. 3 more than a pencil. Prices are whole rupees.\n\nWhich of these CANNOT be the price of a pencil?",
      options: ["Rs. 1", "Rs. 3", "Rs. 4", "Rs. 6"], answer: 3,
      solution: "Both the pencil price and the pen price (pencil + 3) must divide 84 exactly.\n" +
        "- Rs. 1: pen Rs. 4. 84 ÷ 1 = 84 pencils, 84 ÷ 4 = 21 pens ✓\n- Rs. 3: pen Rs. 6. 84 ÷ 3 = 28, 84 ÷ 6 = 14 ✓\n- Rs. 4: pen Rs. 7. 84 ÷ 4 = 21, 84 ÷ 7 = 12 ✓\n" +
        "- Rs. 6: pen Rs. 9. 84 ÷ 6 = 14, but 84 ÷ 9 = 9 remainder 3, so she cannot spend exactly Rs. 84 on pens ✗\nSo, the pencil cannot cost Rs. 6.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the series below?",
      fig: row([[0], [1, 2, 3], [2, 3, 4, 5, 6]].map((sh) => pie(8, Array.from({ length: 8 }, (_, i) => (sh.includes(i) ? "#60a5fa" : null)), 30)).concat([`<b style="font-size:28px">?</b>`]), 12),
      options: [[3, 4, 5, 6, 7, 0, 1], [4, 5, 6, 7, 0, 1, 2], [3, 4, 5, 6, 7, 0], [2, 3, 4, 5, 6, 7, 0]].map((sh) => pie(8, Array.from({ length: 8 }, (_, i) => (sh.includes(i) ? "#60a5fa" : null)), 30)), optHtml: true, answer: 0,
      solution: "Each circle has 8 equal parts. Two things change.\n- The number of blue parts: 1, 3, 5 → it goes up by 2, so the next circle has 7 blue parts.\n" +
        "- Where the blue starts: the 1st part (at the top), then the 2nd part, then the 3rd part → it moves one part clockwise each time, so the next one starts at the 4th part.\n" +
        "7 blue parts starting from the 4th part cover parts 4, 5, 6, 7, 8, 1 and 2. Only part 3 (just right of the bottom of the top-right quarter) stays white.\n" +
        "- Option b starts at the 5th part.\n- Option c has only 6 blue parts.\n- Option d starts at the 3rd part.\nSo, option a is correct.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "Which of the following shows the correct number of minutes in (3/4 of an hour + 2/3 of an hour)?",
      options: ["8 × 10 + 3 minutes", "90 − 10 minutes", "17 × 5 minutes", "7 × 12 minutes"], answer: 2,
      solution: "1 hour = 60 minutes.\n- 3/4 of an hour: 60 ÷ 4 = 15, and 15 × 3 = 45 minutes\n- 2/3 of an hour: 60 ÷ 3 = 20, and 20 × 2 = 40 minutes\nTotal = 45 + 40 = 85 minutes.\n" +
        "Check the options:\n- 8 × 10 + 3 = 83\n- 90 − 10 = 80\n- 17 × 5 = 85 ✓\n- 7 × 12 = 84\nSo, option c is correct.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "Find the ODD one out.",
      options: [pie(8, [OR, OR, OR, null, null, null, null, null], 32), pie(16, Array.from({ length: 16 }, (_, i) => ([2, 3, 7, 8, 12, 13].includes(i) ? OR : null)), 32), rectFrac(2, 4, [0, 5, 6]), rectFrac(3, 4, [0, 2, 5, 9, 11])],
      optHtml: true, answer: 3,
      solution: "Find the fraction that is shaded in each figure.\n- Option a: 3 of 8 equal parts → 3/8\n- Option b: 6 of 16 equal parts → 6/16 = 3/8\n- Option c: 3 of 8 squares → 3/8\n- Option d: 5 of 12 squares → 5/12\n" +
        "5/12 is not equal to 3/8 (3/8 = 9/24, 5/12 = 10/24).\nSo, option d is the odd one out.",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "In each row, the sign on the right compares the TOTAL white part with the TOTAL grey part of the two bars together.\n\nWhat will come in place of \"?\"",
      fig: cellTable([[bars2(2, 1, 4, 2), cmpSym("=")], [bars2(3, 2, 6, 3), cmpSym("&lt;")], [bars2(4, 1, 3, 1), cmpSym("&gt;")], [bars2(6, 5, 4, 1), "?"]], 60),
      options: [cmpSym("="), cmpSym("&gt;"), cmpSym("&lt;"), "<span>None of these</span>"], optHtml: true, answer: 2,
      solution: "The two bars are the same length, so the shaded parts can be added as fractions of one bar. Two whole bars = 2, so white and grey are equal when the grey adds up to exactly 1.\n" +
        "- Row 1: 1/2 + 2/4 = 1 → white = grey → \"=\"\n- Row 2: 2/3 + 3/6 = 2/3 + 1/2 = 7/6, more than 1 → white < grey → \"<\"\n- Row 3: 1/4 + 1/3 = 7/12, less than 1 → white > grey → \">\"\n" +
        "- Last row: 5/6 + 1/4 = 10/12 + 3/12 = 13/12, more than 1 → white < grey.\nSo, the answer is \"<\" (option c).",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Each shape gives a fraction by the same rule.\n\nWhat will come in place of \"?\"",
      fig: cellTable([
        [edgeShape([[22, 14], [72, 14], [88, 60], [8, 60]], [CB, OR, CB, CB]), "→", frac(1, OR, 4, INK)],
        [edgeShape([[48, 6], [86, 32], [72, 64], [24, 64], [10, 32]], [PU, "#16a34a", "#16a34a", "#16a34a", PU]), "→", frac(2, PU, 5, INK)],
        [edgeShape([[48, 6], [88, 64], [8, 64]], [CB, "#ca8a04", "#ca8a04"]), "→", frac(1, CB, 3, INK)],
        [edgeShape([[24, 8], [72, 8], [90, 36], [72, 64], [24, 64], [6, 36]], [PK, PU, PK, PK, PU, PK]), "→", "?"],
      ], 50),
      options: [frac(2, PU, 6, INK), frac(2, PU, 4, PK), frac(4, PK, 6, INK), frac(2, PK, 6, INK)], optHtml: true, answer: 0,
      solution: "Look at the first three shapes.\n- Trapezium: 1 orange edge out of 4 edges → 1/4, with the 1 in orange\n- Pentagon: 2 purple edges out of 5 → 2/5, with the 2 in purple\n- Triangle: 1 blue edge out of 3 → 1/3, with the 1 in blue\n" +
        "Rule: the top number is the number of edges of the colour used LESS often (written in that colour); the bottom number is the TOTAL number of edges (in black).\n" +
        "The hexagon has 2 purple edges and 4 pink edges, 6 edges in all → 2/6, with 2 in purple.\n" +
        "Option b uses 4 at the bottom (the pink edges, not the total), option c counts the pink edges, and option d has the 2 in the wrong colour.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "A piece of paper is a regular HEXAGON (6 equal sides and 6 equal angles). It is folded again and again. Each fold must divide the folded paper into two halves that match exactly.\n\nAt most, how many such folds can be made?",
      options: ["1", "2", "3", "4"], answer: 1,
      solution: "A fold can only be made along a line of symmetry of the shape at that moment.\n" +
        "First fold: the hexagon has lines of symmetry. Two kinds of fold are possible:\n- Corner to opposite corner: the folded paper is a trapezium with three equal short sides and one long side.\n- Middle of a side to the middle of the opposite side: the folded paper is a five-sided \"house\" shape.\n" +
        "Second fold: each of these shapes has exactly ONE line of symmetry (down its middle), so it can be folded once more.\n" +
        "- The trapezium becomes a four-sided shape with two right angles, one angle of 60° and one of 120°.\n- The house shape becomes a four-sided shape with two right angles, one of 120° and one of 60°.\n" +
        "Neither of these shapes has any line of symmetry, so no third fold is possible.\nSo, at most 2 folds can be made.",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "In each row, the circle in the middle follows the same rule using the two shapes beside it.\n\nWhat will come in place of \"?\"",
      fig: cellTable([
        [edgeShape([[48, 8], [86, 64], [10, 64]], [CB, CB, CB]), pie(7, [CR, CR, CR, CB, CB, CB, CB], 26), edgeShape([[10, 16], [86, 16], [86, 56], [10, 56]], [CR, CR, CR, CR])],
        [edgeShape([[48, 6], [86, 34], [48, 64], [10, 34]], ["#16a34a", "#16a34a", "#16a34a", "#16a34a"]), pie(9, [CY, CY, CY, CY, "#16a34a", "#16a34a", "#16a34a", "#16a34a", "#16a34a"], 26), edgeShape([[48, 6], [86, 32], [72, 64], [24, 64], [10, 32]], ["#ca8a04", "#ca8a04", "#ca8a04", "#ca8a04", "#ca8a04"])],
        [edgeShape([[6, 26], [52, 26], [52, 8], [90, 36], [52, 64], [52, 46], [6, 46]], [PK, PK, PK, PK, PK, PK, PK]), "?", edgeShape([[10, 8], [10, 64], [86, 64]], [GR, GR, GR])],
      ], 74),
      options: [pie(10, [PK, PK, PK, PK, PK, PK, PK, GR, GR, GR], 30), pie(10, [PK, PK, PK, GR, GR, GR, GR, GR, GR, GR], 30), pie(8, [PK, PK, PK, GR, GR, GR, GR, GR], 30), pie(10, [PK, PK, PK, PK, GR, GR, GR, GR, GR, GR], 30)],
      optHtml: true, answer: 1,
      solution: "Find the rule from the first two rows.\n- Row 1: triangle (3 blue sides) and rectangle (4 red sides). The circle has 3 + 4 = 7 parts: 3 RED and 4 BLUE.\n" +
        "- Row 2: rhombus (4 green sides) and pentagon (5 yellow sides). The circle has 4 + 5 = 9 parts: 4 YELLOW and 5 GREEN.\n" +
        "Rule: the number of parts = the total number of sides, and the colours are swapped: the number of sides of each shape is shown in the OTHER shape's colour.\n" +
        "Row 3: the arrow has 7 pink sides and the triangle has 3 grey sides. The circle has 7 + 3 = 10 parts: 7 GREY and 3 PINK.\n" +
        "Option a does not swap the colours, option c has only 8 parts, and option d has 4 pink parts.\nSo, option b is correct.",
    },
    {
      for: "extra", skill: "EVALUATION",
      stem: "3 pizzas are shared equally among 4 children in Group A. 2 pizzas of the same size are shared equally among 3 children in Group B.\n\nWhich statement is correct?",
      options: ["Each child in Group A gets more, by 1/12 of a pizza", "Each child in Group B gets more", "Both groups get the same share", "Each child in Group A gets more, by 1/7 of a pizza"], answer: 0,
      solution: "- Group A: each child gets 3/4 of a pizza.\n- Group B: each child gets 2/3 of a pizza.\nCompare using twelfths: 3/4 = 9/12 and 2/3 = 8/12.\n" +
        "9/12 is more than 8/12 by 1/12.\nSo, each child in Group A gets more, by 1/12 of a pizza.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is 3/5 of 2/3 of 45?",
      options: ["15", "18", "20", "27"], answer: 1,
      solution: "Work from the inside out.\n- 2/3 of 45: 45 ÷ 3 = 15, and 15 × 2 = 30\n- 3/5 of 30: 30 ÷ 5 = 6, and 6 × 3 = 18\nSo, the answer is 18.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Six children are in a room. Some pairs of children shake hands (each pair at most once). Each child counts how many hands they shook.\n\nWhich of these lists of counts can NEVER happen?",
      options: ["5, 5, 5, 5, 5, 5", "3, 3, 3, 3, 3, 3", "1, 1, 2, 2, 3, 3", "3, 3, 3, 3, 3, 2"], answer: 3,
      solution: "Every handshake is counted twice: once by each of the two children. So, the counts must add up to an EVEN number.\n" +
        "- Option a: 6 × 5 = 30 (even). Everyone shakes hands with everyone else. ✓\n- Option b: 6 × 3 = 18 (even). Make two groups of 3; each child shakes hands with the 3 children in the other group. ✓\n" +
        "- Option c: 1 + 1 + 2 + 2 + 3 + 3 = 12 (even). For example, with children P, Q, R, S, T and U, the handshakes P–Q, P–R, P–S, Q–R, Q–T and S–U give P 3, Q 3, R 2, S 2, T 1 and U 1. ✓\n" +
        "- Option d: 3 + 3 + 3 + 3 + 3 + 2 = 17 (odd). This is impossible.\nSo, option d can never happen.",
    },
  ],
  6: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Four lines are drawn through the middles of the squares of this grid. Then some squares are painted black, which hides parts of the lines. The side of each small square is 1 cm. A line never goes back into a square it has already passed through.\n\nWhich line is the LONGEST, and how long is it?",
      fig: hiddenLines(6, 7, [[0, 2], [0, 4], [2, 1], [2, 2], [2, 3], [3, 4], [5, 3], [4, 1]], [
        ["red", [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 6], [2, 6]]],
        ["blue", [[1, 0], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [3, 4], [4, 4], [4, 5], [4, 6]]],
        ["green", [[5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5]]],
        ["orange", [[3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [3, 3]]],
      ]),
      options: ["Red, 8 cm", "Blue, 9 cm", "Red, 6 cm", "Blue, 5 cm"], answer: 1,
      solution: "Going from the middle of one square to the middle of the next square is 1 cm, so count the steps of each line, including the steps hidden under black squares.\n" +
        "Inside a black square a line goes from where it goes in to where it comes out: 1 cm for each black square it crosses (½ cm in, ½ cm out).\n" +
        "- Red: 6 cm can be seen and it crosses 2 black squares → 6 + 2 = 8 cm\n- Blue: 5 cm can be seen and it crosses 4 black squares (3 in a row, then 1 more) → 5 + 4 = 9 cm\n" +
        "- Green: 4 cm seen + 1 black square → 5 cm\n- Orange: 4 cm seen + 1 black square → 5 cm\n" +
        "Red LOOKS longest, but blue has the most hidden length.\nSo, the blue line is the longest: 9 cm.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "The shape is made of square blocks. One block will be taken away, and the shape must stay in ONE piece.\n\nFor how many of the blocks would taking it away make the perimeter (the distance all around the outside) SMALLER?",
      fig: letterBlocks([["P", 0, 0], ["T", 0, 1], ["S", 0, 2], ["V", 0, 3], ["W", 0, 4], ["U", 1, 1], ["Y", 1, 2], ["Q", 1, 3], ["X", 1, 4], ["L", 1, 5], ["R", 2, 1], ["Z", 2, 2], ["K", 2, 4], ["M", 3, 4]]),
      options: ["2", "4", "5", "3"], answer: 3,
      solution: "When a block is taken away, its outside sides are lost, but the sides it shared with its neighbours become new outside sides.\n" +
        "- A block touching only 1 neighbour: 3 sides lost, 1 side gained → perimeter goes DOWN by 2.\n- A block touching 2 neighbours: 2 lost, 2 gained → no change.\n- A block touching 3 neighbours: 1 lost, 3 gained → perimeter goes UP by 2.\n" +
        "Blocks touching only 1 neighbour: P (touches T), L (touches X) and M (touches K).\nTaking away any of these keeps the shape in one piece.\n" +
        "W, R, Z and K touch 2 blocks (no change; taking away K also breaks the shape), and all the others touch 3 or 4 blocks (the perimeter grows).\nSo, 3 blocks make the perimeter smaller.",
    },
    {
      for: 3, skill: "EVALUATION",
      stem: "Riya wants to cycle from Home to School. The number on each road is its length in km.\n\nWhat is the length of the SHORTEST way from Home to School?",
      fig: roadMap({ Home: [40, 115], A: [140, 30], B: [150, 115], C: [140, 200], D: [255, 40], E: [255, 170], School: [330, 105] },
        [["Home", "A", 5], ["Home", "B", 7], ["Home", "C", 3], ["A", "D", 6], ["A", "B", 2], ["B", "E", 4], ["B", "D", 5], ["C", "E", 9], ["C", "B", 3], ["D", "School", 6], ["E", "School", 4], ["D", "E", 2]]),
      options: ["15 km", "16 km", "14 km", "17 km"], answer: 2,
      solution: "Work out the shortest distance from Home to each place, step by step.\n- C: 3 km (straight road).\n- B: straight road 7 km, but Home → C → B = 3 + 3 = 6 km. So, B is 6 km.\n- A: 5 km.\n" +
        "- E: through B, 6 + 4 = 10 km; through C, 3 + 9 = 12 km. So, E is 10 km.\n- D: through B, 6 + 5 = 11 km; through A, 5 + 6 = 11 km; through E, 10 + 2 = 12 km. So, D is 11 km.\n" +
        "- School: through E, 10 + 4 = 14 km; through D, 11 + 6 = 17 km.\n" +
        "The shortest way is Home → C → B → E → School = 3 + 3 + 4 + 4 = 14 km. It uses 4 roads, but the 3-road way Home → B → E → School is longer (7 + 4 + 4 = 15 km).\nSo, the shortest way is 14 km.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "Each box has a red, a blue and a green line drawn on dots. The gap between two dots next to each other is 1 unit.\n\nIn how many boxes is the LONGEST line exactly as long as the other two lines put together?",
      fig: row([
        dotLines([[0, 1, 2, "h", "red"], [6, 1, 3, "v", "blue"], [0, 5, 5, "h", "green"]], "Box 1"),
        dotLines([[0, 0, 4, "v", "red"], [1, 6, 5, "h", "blue"], [2, 1, 2, "h", "green"]], "Box 2"),
        dotLines([[1, 1, 5, "h", "red"], [0, 2, 4, "v", "blue"], [6, 3, 1, "v", "green"]], "Box 3"),
        dotLines([[0, 6, 6, "h", "red"], [1, 0, 3, "v", "blue"], [4, 1, 3, "v", "green"]], "Box 4"),
        dotLines([[6, 0, 5, "v", "red"], [0, 1, 2, "h", "blue"], [2, 4, 2, "h", "green"]], "Box 5"),
        dotLines([[0, 0, 6, "h", "red"], [1, 2, 4, "v", "blue"], [3, 4, 3, "h", "green"]], "Box 6"),
      ], 8),
      options: ["3", "2", "4", "5"], answer: 0,
      solution: "Count the gaps along each line (count gaps, not dots), then check if the longest = the sum of the other two.\n" +
        "- Box 1: 2, 3, 5 → 2 + 3 = 5 ✓\n- Box 2: 4, 5, 2 → 4 + 2 = 6, not 5 ✗\n- Box 3: 5, 4, 1 → 4 + 1 = 5 ✓\n" +
        "- Box 4: 6, 3, 3 → 3 + 3 = 6 ✓\n- Box 5: 5, 2, 2 → 2 + 2 = 4, not 5 ✗\n- Box 6: 6, 4, 3 → 4 + 3 = 7, not 6 ✗\nSo, 3 boxes (1, 3 and 4) follow the rule.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "Each group has four lines drawn on dots. The gap between two dots next to each other is 1 unit.\n\nIn which group can the lines be put in order so that each line is exactly 1 unit longer than the line before it?",
      fig: row([
        dotLines([[0, 3, 2, "v", "purple"], [2, 1, 5, "v", "purple"], [4, 4, 3, "v", "purple"], [6, 0, 4, "v", "purple"]], "Group A", 7, 8),
        dotLines([[0, 2, 3, "v", "purple"], [2, 0, 5, "v", "purple"], [4, 1, 4, "v", "purple"], [6, 0, 7, "v", "purple"]], "Group B", 7, 8),
        dotLines([[0, 1, 6, "v", "purple"], [2, 3, 4, "v", "purple"], [4, 0, 5, "v", "purple"], [6, 2, 4, "v", "purple"]], "Group C", 7, 8),
        dotLines([[0, 4, 3, "v", "purple"], [2, 2, 1, "v", "purple"], [4, 2, 5, "v", "purple"], [6, 3, 2, "v", "purple"]], "Group D", 7, 8),
      ], 10),
      options: ["Group B", "Group C", "Group D", "Group A"], answer: 3,
      solution: "The lines do not start at the same level, so count the gaps of each line instead of looking at where the tops are.\n" +
        "- Group A: 2, 5, 3, 4 → in order 2, 3, 4, 5 ✓\n- Group B: 3, 5, 4, 7 → 3, 4, 5, 7 (6 is missing) ✗\n" +
        "- Group C: 6, 4, 5, 4 → two lines are 4 units ✗\n- Group D: 3, 1, 5, 2 → 1, 2, 3, 5 (4 is missing) ✗\nSo, Group A is correct.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "Nine blue bars stand on grey steps of different heights.\n\nWhich bar has a LENGTH that no other bar has?",
      fig: stepBars([["A", 0, 3], ["B", 2, 5], ["C", 1, 4], ["D", 3, 2], ["E", 0, 5], ["F", 2, 3], ["G", 1, 6], ["H", 0, 4], ["I", 4, 2]]),
      options: ["A", "H", "G", "I"], answer: 2,
      solution: "Measure only the blue part of each bar (count its squares); do not count the grey step under it.\n" +
        "- A 3, B 5, C 4, D 2, E 5, F 3, G 6, H 4, I 2\n" +
        "Pairs with the same length: A and F (3), B and E (5), C and H (4), D and I (2).\nOnly G (6) has no partner.\n" +
        "(Looking at the tops instead gives a wrong answer: the tops of A, H and I are at heights no other bar reaches.)\nSo, bar G is correct.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "Each symbol has a bar. The bars do not start at the same place.\n\nWhich order puts the symbols from the SHORTEST bar to the LONGEST bar?",
      fig: symbolBars([["★", 3, 5], ["●", 0, 3], ["▲", 1, 6], ["■", 6, 2], ["♥", 2, 4]]),
      options: ["■ ● ♥ ★ ▲", "● ♥ ▲ ★ ■", "■ ♥ ● ★ ▲", "● ■ ♥ ▲ ★"], answer: 0,
      solution: "Count the squares in each bar from where it starts to where it ends.\n- ★: 5\n- ●: 3\n- ▲: 6\n- ■: 2\n- ♥: 4\n" +
        "Shortest to longest: ■ (2), ● (3), ♥ (4), ★ (5), ▲ (6).\nOption b orders the bars by where they END, which is not the same as their length.\nSo, option a is correct.",
    },
    {
      for: 8, skill: "EVALUATION",
      stem: "Three ants walk along the lines of these grids from the green dot to the black square. Each side of a small square is 1 block.\nAnt A takes 2 minutes, Ant B takes 3 minutes and Ant C takes 4 minutes. Each ant walks at the same speed all the way.\n\nWhich ant walks the most blocks in ONE minute?",
      fig: row([
        antWalk([[0, 6], [0, 2], [4, 2], [4, 0], [6, 0]], "Ant A: 2 minutes"),
        antWalk([[0, 0], [6, 0], [6, 2], [0, 2], [0, 4], [5, 4]], "Ant B: 3 minutes"),
        antWalk([[0, 0], [0, 6], [2, 6], [2, 0], [4, 0], [4, 6], [6, 6]], "Ant C: 4 minutes"),
      ], 16),
      options: ["Ant A", "Ant B", "Ant C", "Ant A and Ant C are equally the fastest"], answer: 1,
      solution: "First find the length of each walk, then share it equally among the minutes.\n" +
        "- Ant A: 4 + 4 + 2 + 2 = 12 blocks in 2 minutes → 12 ÷ 2 = 6 blocks each minute\n- Ant B: 6 + 2 + 6 + 2 + 5 = 21 blocks in 3 minutes → 21 ÷ 3 = 7 blocks each minute\n" +
        "- Ant C: 6 + 2 + 6 + 2 + 6 + 2 = 24 blocks in 4 minutes → 24 ÷ 4 = 6 blocks each minute\n" +
        "Ant C walks the longest path, but it also takes the longest time.\nSo, Ant B is the fastest.",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "A mouse starts at S and wants to reach the cheese at E. It moves one square at a time, up, down, left or right, and cannot enter the dark rock squares.\n\nWhich lettered square is on EVERY shortest path from S to E?",
      fig: maze(["S..#..", ".#.A.#", ".#B##.", "...C..", "#D#.#E"]),
      options: ["A", "B", "C", "D"], answer: 2,
      solution: "Find the shortest paths first.\n- From the top row, the right side is a dead end: below A and the squares next to it are rocks, so the mouse must come down to the fourth row.\n" +
        "- Way 1: right 2, down 3 (through B), right 3, down 1 → 9 moves.\n- Way 2: down 3, right 5, down 1 → also 9 moves; it does not pass B.\n" +
        "- Both ways go through C: the rock above C and the dead end below it make the fourth row the only way from the left side to E, and C is in that row.\n" +
        "- A is in the dead end and D is below the fourth row, so neither is on a shortest path.\nB is on only ONE of the two shortest paths.\nSo, C is on every shortest path.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A rectangle of paper is 12 cm long and 8 cm wide. It is cut along the two dotted lines into 3 equal strips.\n\nWhat is the TOTAL of the perimeters of the 3 strips?",
      fig: svg(290, 190, `<rect x="20" y="20" width="216" height="144" fill="#fde68a" stroke="${INK}" stroke-width="2"/>${ln(92, 20, 92, 164, 'stroke-dasharray="6 4"')}${ln(164, 20, 164, 164, 'stroke-dasharray="6 4"')}${txt(128, 14, "12 cm")}${txt(262, 96, "8 cm")}${txt(128, 182, "✂ cut on the dotted lines", 'font-size="11"')}`),
      options: ["40 cm", "72 cm", "56 cm", "80 cm"], answer: 1,
      solution: "Each strip is 12 ÷ 3 = 4 cm wide and 8 cm long.\n- Perimeter of one strip: 4 + 8 + 4 + 8 = 24 cm\n- Total for 3 strips: 3 × 24 = 72 cm\n" +
        "Check another way: the big rectangle's perimeter is 12 + 8 + 12 + 8 = 40 cm. Each cut makes two NEW edges of 8 cm, so 2 cuts add 4 × 8 = 32 cm. 40 + 32 = 72 cm.\nSo, the total is 72 cm.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A ribbon is 2 m 40 cm long. Meera cuts it into pieces that are each 30 cm long.\n\nHow many cuts does she make?",
      options: ["6", "8", "9", "7"], answer: 3,
      solution: "- 2 m 40 cm = 200 cm + 40 cm = 240 cm\n- Number of pieces: 240 ÷ 30 = 8 pieces\n- The last piece needs no cut of its own: 8 pieces need 8 − 1 = 7 cuts.\nSo, Meera makes 7 cuts.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "A snail is at the bottom of a wall 10 m high. Every day it climbs up 3 m, and every night it slides down 2 m.\n\nOn which day does it first reach the top of the wall?",
      options: ["Day 8", "Day 7", "Day 9", "Day 10"], answer: 0,
      solution: "Each full day and night, the snail goes up 3 − 2 = 1 m.\n- After 7 days and 7 nights it is 7 m up.\n- On Day 8 it climbs 3 m: 7 + 3 = 10 m. It reaches the top before night comes, so it does not slide back.\n" +
        "(Answering Day 10 forgets that the last climb has no slide after it.)\nSo, it reaches the top on Day 8.",
    },
    {
      for: "P", skill: "EVALUATION",
      stem: "Asha, Ravi, Meena and Kabir each ran one lap of a track, starting at different times.\n- Ravi started after Asha but before Meena.\n- Kabir started last.\n- Kabir finished first.\n- Asha finished after Meena but before Ravi.\n\nWho surely took MORE time than Meena?",
      options: ["Only Ravi", "Only Asha", "Asha, Ravi and Kabir", "Both Asha and Ravi"], answer: 3,
      solution: "Starting order: Asha, Ravi, Meena, Kabir.\nFinishing order: Kabir, Meena, Asha, Ravi.\n" +
        "A runner surely took more time than Meena if they started BEFORE her and finished AFTER her.\n" +
        "- Asha: started 1st (before Meena) and finished 3rd (after Meena) → more time ✓\n- Ravi: started 2nd (before Meena) and finished 4th (after Meena) → more time ✓\n" +
        "- Kabir: started after Meena and finished before her → less time ✗\nSo, both Asha and Ravi surely took more time than Meena.",
    },
  ],
  7: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Pari, Qasim and Rohan have Rs 300 each. Each of them buys one thing.\n- Pari spends Rs 85 more than Qasim.\n- Qasim spends Rs 40 more than Rohan.\n\nWhat is the MOST that Rohan could have spent?",
      options: ["Rs 215", "Rs 260", "Rs 300", "Rs 175"], answer: 3,
      solution: "Pari spends the most: she spends Rs 40 + Rs 85 = Rs 125 more than Rohan.\n- Pari has only Rs 300, so Rohan's amount + 125 cannot be more than 300.\n- Rohan can spend at most 300 − 125 = Rs 175.\n" +
        "Check: Rohan Rs 175, Qasim Rs 215, Pari Rs 300. Nobody spends more than Rs 300. ✓\n(Rs 260 forgets Qasim's extra Rs 40 and checks only Pari against Rohan with Rs 40.)\nSo, the most Rohan could have spent is Rs 175.",
    },
    {
      for: 2, skill: "ALGORITHMIC",
      stem: "A monkey starts with 0 points and climbs five steps. On each step it gains or loses points.\n\nThe monkey must SKIP exactly two steps to finish with exactly 333 points. Which two steps should it skip?",
      fig: cellTable([["Step A", "Step B", "Step C", "Step D", "Step E"], ["+245", "−118", "+306", "−127", "+154"]], 80),
      options: ["A and D", "A and B", "B and E", "D and E"], answer: 1,
      solution: "If the monkey climbs all five steps: 245 − 118 + 306 − 127 + 154 = 460 points.\n- It needs 333, so the two skipped steps together must be worth 460 − 333 = 127 points.\n" +
        "- A and B: 245 − 118 = 127 ✓\n- A and D: 245 − 127 = 118 ✗\n- B and E: −118 + 154 = 36 ✗\n- D and E: −127 + 154 = 27 ✗\n" +
        "Check: C + D + E = 306 − 127 + 154 = 333 ✓\nSo, the monkey should skip steps A and B.",
    },
    {
      for: 3, skill: "ALGORITHMIC",
      stem: "Boxes A, B, C and D have 600 marbles each. These steps happen in order:\n1. Diya moves 145 marbles from box A to box B.\n2. Nihal takes 290 marbles out of box B and puts half of them into box C and half into box D.\n3. Jay takes 145 marbles out of box D and throws them away.\n4. Kiran moves 145 marbles from box C to box D.\n\nWhich two boxes have the same number of marbles at the end?",
      options: ["C and D", "A and C", "A and B", "B and D"], answer: 2,
      solution: "Keep a table of all four boxes after each step.\n- Start: A 600, B 600, C 600, D 600\n- Step 1: A 455, B 745, C 600, D 600\n- Step 2 (145 to C and 145 to D): A 455, B 455, C 745, D 745\n" +
        "- Step 3: A 455, B 455, C 745, D 600\n- Step 4: A 455, B 455, C 600, D 745\nAfter step 2, C and D are equal, but steps 3 and 4 change them.\nSo, boxes A and B have the same number (455) at the end.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "A, B, C and D stand for four different digits.\n- A + B = 11\n- B + C = 7\n- A + C = 10\n- D = A + C − B\n\nWhich of these 4-digit numbers is the LARGEST?",
      options: ["ADCB", "DABC", "ACDB", "ADBC"], answer: 3,
      solution: "Add the first three clues: (A + B) + (B + C) + (A + C) = 11 + 7 + 10 = 28. This counts A, B and C twice, so A + B + C = 14.\n" +
        "- C = 14 − (A + B) = 14 − 11 = 3\n- A = 14 − (B + C) = 14 − 7 = 7\n- B = 14 − (A + C) = 14 − 10 = 4\n- D = 7 + 3 − 4 = 6\n" +
        "Now make each number:\n- ADBC = 7643\n- ADCB = 7634\n- DABC = 6743\n- ACDB = 7364\nSo, ADBC (7643) is the largest.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "The sum of Row 2 must be GREATER than the sum of Row 1, but SMALLER than the sum of Row 3.\n\nHow many whole numbers can go in place of \"?\"",
      fig: cellTable([["Row 1", "348", "275", "419"], ["Row 2", "296", "?", "187"], ["Row 3", "412", "305", "389"]], 80),
      options: ["61", "63", "62", "64"], answer: 1,
      solution: "- Row 1: 348 + 275 + 419 = 1042\n- Row 3: 412 + 305 + 389 = 1106\n- Row 2 without \"?\": 296 + 187 = 483\n" +
        "- Row 2 must be more than 1042, so \"?\" must be more than 1042 − 483 = 559. The smallest is 560.\n- Row 2 must be less than 1106, so \"?\" must be less than 1106 − 483 = 623. The largest is 622.\n" +
        "- Numbers from 560 to 622: 622 − 560 + 1 = 63\n(Forgetting the \"+ 1\" gives 62.)\nSo, 63 whole numbers can go in place of \"?\".",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "Each row follows the same two steps: first the same number is added, then the same number is taken away.\n\nWhat will come in place of the two \"?\" marks?",
      fig: cellTable([["245", "→", "368", "→", "312"], ["419", "→", "542", "→", "486"], ["638", "→", "?", "→", "?"]], 46),
      options: ["761 and 705", "761 and 817", "751 and 695", "715 and 659"], answer: 0,
      solution: "Find the two steps from the first row and check them with the second row.\n- Step 1: 368 − 245 = 123, so add 123. Check: 419 + 123 = 542 ✓\n- Step 2: 368 − 312 = 56, so take away 56. Check: 542 − 56 = 486 ✓\n" +
        "Third row:\n- 638 + 123 = 761\n- 761 − 56 = 705\nOption b adds 56 instead of taking it away.\nSo, the answer is 761 and 705.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "A box has 30 blue balls and 25 red balls.\n- Red button: 3 blue balls are taken out.\n- Blue button: 2 red balls are taken out and 1 blue ball is put in.\n- Green button: 1 blue ball and 1 red ball are taken out.\n\nSam presses: Red → Green → Blue → Red → Green → Blue → Green. How many balls are left?",
      options: ["23 blue and 18 red", "21 blue and 18 red", "23 blue and 17 red", "22 blue and 19 red"], answer: 0,
      solution: "Count how many times each button is pressed: Red 2 times, Blue 2 times, Green 3 times.\n" +
        "- Blue balls: 30 − (2 × 3) + (2 × 1) − (3 × 1) = 30 − 6 + 2 − 3 = 23\n- Red balls: 25 − (2 × 2) − (3 × 1) = 25 − 4 − 3 = 18\n" +
        "(Option b forgets that the Blue button puts a blue ball IN.)\nSo, 23 blue balls and 18 red balls are left.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Use these digit cards to make 3-digit numbers. A digit cannot be used twice in the same number, and a number cannot start with 0.\n\nWhat is the difference between the LARGEST EVEN number and the SMALLEST ODD number that can be made?",
      fig: digitCircles([[0, false], [4, false], [7, false], [2, false], [9, false], [5, false]]),
      options: ["770", "771", "769", "779"], answer: 2,
      solution: "Largest even number:\n- The last digit must be even (0, 2 or 4).\n- Put the biggest digits first: 9, then 7. The biggest even digit left for the end is 4 → 974.\n" +
        "Smallest odd number:\n- The first digit cannot be 0, so use 2. Then use 0 in the middle.\n- The last digit must be odd (5, 7 or 9); the smallest is 5 → 205.\n" +
        "Difference: 974 − 205 = 769\n(975 − 204 = 771 ignores the even and odd conditions.)\nSo, the difference is 769.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "@ means add (+) and # means take away (−). Work from left to right.\n\nWhich of these gives the LARGEST number?",
      options: ["528 # 139 @ 247", "365 @ 418 # 154", "702 # 245 # 118 @ 299", "186 @ 593 # 145"], answer: 2,
      solution: "Change the signs and work from left to right.\n- a: 528 − 139 + 247 = 389 + 247 = 636\n- b: 365 + 418 − 154 = 783 − 154 = 629\n" +
        "- c: 702 − 245 − 118 + 299 = 457 − 118 + 299 = 339 + 299 = 638\n- d: 186 + 593 − 145 = 779 − 145 = 634\nThe answers are very close, so each step must be checked carefully.\nSo, option c (638) is the largest.",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "A machine turns a 4-digit number into three numbers by adding each pair of digits that are next to each other.\nA 4-digit number that starts with 6 goes into the machine and comes out as 9_5_7.\n\nWhat was the number?",
      fig: cellTable([["2613", "→", "8_7_4"], ["5240", "→", "7_6_4"], ["6 ? ? ?", "→", "9_5_7"]], 70),
      options: ["6352", "6325", "6235", "6345"], answer: 1,
      solution: "The rule: 2613 → (2 + 6)_(6 + 1)_(1 + 3) = 8_7_4.\nWork backwards for 6 _ _ _ → 9_5_7.\n" +
        "- 1st digit + 2nd digit = 9 → 6 + 3 = 9, so the 2nd digit is 3.\n- 2nd + 3rd = 5 → 3 + 2 = 5, so the 3rd digit is 2.\n- 3rd + 4th = 7 → 2 + 5 = 7, so the 4th digit is 5.\n" +
        "Check: 6325 → (6 + 3)_(3 + 2)_(2 + 5) = 9_5_7 ✓\nSo, the number was 6325.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is the LARGEST 3-digit number whose digits are all different and add up to 20?",
      options: ["992", "974", "965", "983"], answer: 3,
      solution: "To make the largest number, make the hundreds digit as big as possible, then the tens digit.\n- Hundreds: 9. The other two digits must add up to 20 − 9 = 11.\n" +
        "- Tens: the biggest digit that works is 8 (9 is already used). Then the ones digit is 11 − 8 = 3.\n- 983: 9 + 8 + 3 = 20 ✓, all digits different ✓\n(992 repeats the digit 9.)\nSo, the answer is 983.",
    },
    {
      for: "extra", skill: "EVALUATION",
      stem: "A pencil costs Rs 7 and an eraser costs Rs 4. Ravi buys some pencils and some erasers (at least one of each) and spends exactly Rs 45.\n\nHow many pencils does he buy?",
      options: ["3", "4", "5", "6"], answer: 0,
      solution: "Try each number of pencils and check if the money left can buy erasers exactly (it must be a multiple of 4).\n" +
        "- 1 pencil: 45 − 7 = 38 → not a multiple of 4\n- 2 pencils: 45 − 14 = 31 → no\n- 3 pencils: 45 − 21 = 24 → 24 ÷ 4 = 6 erasers ✓\n- 4 pencils: 45 − 28 = 17 → no\n- 5 pencils: 45 − 35 = 10 → no\n- 6 pencils: 45 − 42 = 3 → no\n" +
        "So, Ravi buys 3 pencils (and 6 erasers).",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Colour every shape that has a TRIANGLE right next to it on one side and a CIRCLE right next to it on the other side.\n\nWhich shape will be coloured the MOST times?",
      fig: row("T S C P T C S T D C T P C S T C D T".split(" ").map((k) => shape(({ T: "triangle", S: "square", C: "circle", P: "pentagon", D: "diamond" } as const)[k as "T"], { size: 30 })), 2),
      options: [shape("square", { size: 32 }), shape("pentagon", { size: 32 }), shape("diamond", { size: 32 }), shape("circle", { size: 32 })], optHtml: true, answer: 0,
      solution: "Check every shape that has a neighbour on both sides (counting from the left).\n- Shape 2 (square): triangle and circle ✓\n- Shape 4 (pentagon): circle and triangle ✓\n- Shape 7 (square): circle and triangle ✓\n" +
        "- Shape 9 (diamond): triangle and circle ✓\n- Shape 12 (pentagon): triangle and circle ✓\n- Shape 14 (square): circle and triangle ✓\n- Shape 17 (diamond): circle and triangle ✓\n" +
        "Totals: square 3 times, pentagon 2 times, diamond 2 times. A circle is never between a triangle and a circle.\nSo, the square is coloured the most times.",
    },
  ],
  8: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "The shapes are weighing stones. Shapes of the same kind weigh the same.\n\nWhich statement is DEFINITELY true?",
      fig: `<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${shapeEq(["triangle"], ["circle", "square"])}${shapeEq(["circle", "circle"], ["star"])}${shapeEq(["star", "circle"], ["square", "square"])}</div>`,
      options: ["The triangle is heavier than the star.", "The square is heavier than the star.", "The triangle weighs the same as the star and the circle together.", "Two squares weigh the same as the triangle and the circle together."], answer: 0,
      solution: "Write every stone in terms of circles.\n- Clue 2: star = 2 circles.\n- Clue 3: 2 squares = star + circle = 3 circles, so 1 square = 1½ circles.\n- Clue 1: triangle = circle + square = 1 + 1½ = 2½ circles.\n" +
        "Now check the options.\n- a: triangle (2½) is heavier than star (2) ✓\n- b: square (1½) is lighter than star (2) ✗\n- c: star + circle = 3, but triangle = 2½ ✗\n- d: 2 squares = 3, but triangle + circle = 3½ ✗\nSo, option a is definitely true.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "Scale A is balanced. Each kind of shape has a different weight.\n\nWhat must go in place of \"?\" so that scale B is ALSO balanced?",
      fig: row([balance(["triangle", "square", "circle"], ["square", "diamond", "diamond"], "Scale A"), balance(["triangle", "circle", "circle", "diamond"], ["diamond", "diamond", "?"], "Scale B")], 26),
      options: ["A triangle", "A triangle and a circle", "Two diamonds", "A diamond and a circle"], answer: 3,
      solution: "Scale A: a square is on both pans, so take it away from both sides. Then triangle + circle = 2 diamonds.\n" +
        "Scale B, left pan: (triangle + circle) + circle + diamond = 2 diamonds + circle + diamond = 3 diamonds + circle.\n" +
        "Right pan: 2 diamonds + ?. For balance, ? = 3 diamonds + circle − 2 diamonds = 1 diamond + 1 circle.\n" +
        "- A triangle alone is only sure to balance if a triangle equals a diamond + a circle, which we do not know.\n- A triangle and a circle = 2 diamonds, which is one circle short.\n- Two diamonds = triangle + circle, again one circle short.\nSo, a diamond and a circle must go in place of \"?\".",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "The table shows what we measure, its unit, and the tool used to measure it.\n\nWhich pair fills the two \"?\" correctly?",
      fig: dataTable([["We measure", "Unit", "Tool"], ["Weight", "kilogram", "weighing balance"], ["Length", "metre", "?"], ["Time", "?", "clock"], ["Volume", "litre", "measuring jug"]]),
      options: ["thermometer, second", "measuring tape, second", "measuring tape, kilogram", "measuring jug, litre"], answer: 1,
      solution: "Each row matches a thing we measure with its unit and its tool.\n- Length is measured in metres with a measuring tape (or a ruler).\n- Time is measured with a clock in seconds (or minutes, hours).\n" +
        "- A thermometer measures temperature, not length.\n- Kilogram is the unit of weight, not time.\n- A measuring jug and litres are for volume.\nSo, the pair is measuring tape and second.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "A water tank has 47 litres of water. There are three bags of empty bottles:\n- Bag 1: 6 bottles of 4 litres each\n- Bag 2: 7 bottles of 5 litres each\n- Bag 3: 3 bottles of 2 litres each\nThe tank must be emptied. Each bottle used must be filled completely, and at least one bottle from EACH bag must be used.\n\nWhat is the MOST number of bottles that can be left empty?",
      options: ["3", "4", "5", "6"], answer: 2,
      solution: "There are 6 + 7 + 3 = 16 bottles. To leave the most bottles empty, fill as FEW bottles as possible, so use big bottles first.\n" +
        "- All 7 bottles of 5 litres: 35 litres. 47 − 35 = 12 litres are left.\n- 12 litres must use at least one 4-litre and one 2-litre bottle: 4 + 4 + 2 + 2 = 12 → 4 more bottles.\n" +
        "- Filled: 7 + 2 + 2 = 11 bottles. (Another way: 5 × 5-litre + 5 × 4-litre + 1 × 2-litre = 25 + 20 + 2 = 47, also 11 bottles.)\n" +
        "- 10 bottles cannot hold 47 litres with at least one 2-litre bottle: the most they can hold is 7 × 5 + 2 × 4 + 1 × 2 = 45 litres.\n" +
        "Empty bottles: 16 − 11 = 5\nSo, at most 5 bottles can be left empty.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "You have buckets of 7 litres, 4 litres and 2 litres. Each bucket used must be filled completely, and each size must be used at least once. A size can be used many times.\n\nWhat is the LEAST number of buckets needed to hold EXACTLY 37 litres?",
      options: ["8", "6", "7", "9"], answer: 0,
      solution: "Use as many 7-litre buckets as possible, but check that the rest can be made with 4-litre AND 2-litre buckets.\n" +
        "- 5 buckets of 7 litres = 35, leaving 2 litres: no room for a 4-litre bucket ✗\n- 4 buckets of 7 litres = 28, leaving 9 litres: 9 is odd, but 4s and 2s always make an even number ✗\n" +
        "- 3 buckets of 7 litres = 21, leaving 16 litres: 4 + 4 + 4 + 2 + 2 = 16 → 3 + 3 + 2 = 8 buckets ✓\n- Fewer 7-litre buckets need more buckets in total.\nSo, the least number of buckets is 8.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "An airline allows 25 kg of luggage in total. Johny has two bags: bag A weighs 9 kg and bag B weighs 7 kg. He wants to add the SAME weight to each bag.\n\nWhat is the most he can add to EACH bag?",
      options: ["9 kg", "4 kg 500 g", "4 kg", "5 kg"], answer: 1,
      solution: "- The bags already weigh 9 + 7 = 16 kg.\n- Extra weight allowed: 25 − 16 = 9 kg.\n- This is shared equally between two bags: 9 kg ÷ 2 = 4½ kg = 4 kg 500 g.\n" +
        "(9 kg is the total for both bags, not for each bag.)\nSo, he can add at most 4 kg 500 g to each bag.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Rheya's mother and father together weigh 140 kg. Her father is 10 kg heavier than her mother. Rheya and her brother together weigh 18 kg less than their mother. Her brother is 7 kg heavier than Rheya.\n\nHow much does Rheya weigh?",
      options: ["27 kg", "23 kg", "47 kg", "20 kg"], answer: 3,
      solution: "- Father + mother = 140 kg, and the father has 10 kg extra. Take away the extra: 140 − 10 = 130, and 130 ÷ 2 = 65. So, the mother weighs 65 kg (and the father 75 kg).\n" +
        "- Rheya + brother = 65 − 18 = 47 kg.\n- The brother has 7 kg extra. Take away the extra: 47 − 7 = 40, and 40 ÷ 2 = 20. So, Rheya weighs 20 kg (and her brother 27 kg).\n" +
        "Check: 20 + 27 = 47 = 65 − 18 ✓\nSo, Rheya weighs 20 kg.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Ravi's mother asked him to buy 2 kg of mangoes, 3 kg of papaya and 500 g of strawberries. Ravi bought 1 kg of mangoes, 4 kg of papaya and 1 kg 500 g of apples instead.\n\nCompared with his mother's list, how much did Ravi spend?",
      fig: dataTable([["Fruit", "Mango", "Papaya", "Strawberry", "Apple"], ["Price for 1 kg", "Rs 120", "Rs 45", "Rs 160", "Rs 140"]]),
      options: ["Rs 55 less", "Rs 45 more", "Rs 55 more", "Rs 135 more"], answer: 2,
      solution: "Mother's list:\n- 2 kg mangoes: 2 × 120 = Rs 240\n- 3 kg papaya: 3 × 45 = Rs 135\n- 500 g strawberries = half a kg: 160 ÷ 2 = Rs 80\n- Total: 240 + 135 + 80 = Rs 455\n" +
        "What Ravi bought:\n- 1 kg mangoes: Rs 120\n- 4 kg papaya: 4 × 45 = Rs 180\n- 1 kg 500 g apples: 140 + 70 = Rs 210\n- Total: 120 + 180 + 210 = Rs 510\n" +
        "Difference: 510 − 455 = Rs 55, and Ravi's total is bigger.\nSo, Ravi spent Rs 55 more.",
    },
    {
      for: 9, skill: "EVALUATION",
      stem: "In a group, a heavier person is ALWAYS taller (but a taller person need not be heavier).\n- A is heavier than B.\n- C is taller than A.\n- D is heavier than C.\n- E is taller than D.\n- B is heavier than F.\n\nWho is DEFINITELY the tallest?",
      options: ["A", "D", "It cannot be found", "E"], answer: 3,
      solution: "Turn every clue into a clue about height.\n- A heavier than B → A taller than B.\n- C taller than A.\n- D heavier than C → D taller than C.\n- E taller than D.\n- B heavier than F → B taller than F.\n" +
        "Join them: E > D > C > A > B > F (in height).\nEveryone is in one chain, so E is taller than all the others.\nSo, E is definitely the tallest.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "25 bottles stand in a row. The 1st bottle from the left has 1 litre of water, the 2nd has 2 litres, and so on up to the 25th.\n- First, the 4th bottle from the left is swapped with the 7th bottle from the right.\n- Then, the 10th bottle from the right is swapped with the 2nd bottle from the left.\n\nHow much water is there now in the first 5 bottles from the left, together?",
      options: ["15 litres", "40 litres", "44 litres", "47 litres"], answer: 2,
      solution: "Change \"from the right\" into \"from the left\": with 25 bottles, the nth bottle from the right is bottle 25 − n + 1 from the left.\n" +
        "- 7th from the right = 25 − 7 + 1 = 19th from the left (19 litres). After the first swap, place 4 has 19 litres.\n" +
        "- 10th from the right = 25 − 10 + 1 = 16th from the left (16 litres). After the second swap, place 2 has 16 litres.\n" +
        "- First 5 bottles now: 1 + 16 + 3 + 19 + 5 = 44 litres.\n(Before the swaps they held 1 + 2 + 3 + 4 + 5 = 15 litres.)\nSo, the first 5 bottles hold 44 litres.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "5 apples weigh the same as 3 oranges. One orange weighs 150 g more than one apple. All apples weigh the same and all oranges weigh the same.\n\nHow much does one apple weigh?",
      options: ["150 g", "225 g", "375 g", "450 g"], answer: 1,
      solution: "Replace each orange with \"an apple + 150 g\".\n- 3 oranges = 3 apples + 3 × 150 g = 3 apples + 450 g.\n- 5 apples = 3 apples + 450 g.\n- Take 3 apples from both sides: 2 apples = 450 g.\n" +
        "- 1 apple = 450 ÷ 2 = 225 g. (An orange is 375 g.)\nCheck: 5 × 225 = 1125 g and 3 × 375 = 1125 g ✓\nSo, one apple weighs 225 g.",
    },
    {
      for: "extra", skill: "EVALUATION",
      stem: "A shopkeeper has three stones of 1 kg, 3 kg and 9 kg. He may put the stones only on ONE pan of the balance, and the thing to be weighed on the other pan.\n\nWhich of these weights can he NOT measure?",
      options: ["7 kg", "4 kg", "10 kg", "12 kg"], answer: 0,
      solution: "With the stones on one pan, he can measure only sums of the stones.\n- 4 = 1 + 3 ✓\n- 10 = 1 + 9 ✓\n- 12 = 3 + 9 ✓\n" +
        "- All the sums he can make: 1, 3, 4, 9, 10, 12, 13. 7 is not one of them ✗\n(7 kg could be measured only by putting the 3 kg stone on the same pan as the thing and the 1 kg and 9 kg stones on the other pan, which is not allowed here.)\nSo, he cannot measure 7 kg.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "A dice has the numbers 1 to 6 on its faces, one number on each face.\n- The number opposite 2 is greater than every number next to 2.\n- The number opposite 1 is less than 4.\n\nWhich statement is DEFINITELY true?",
      options: ["3 is next to 1", "6 is next to 2", "1 is opposite 4", "4 is opposite 5"], answer: 3,
      solution: "Each face has 1 opposite face and 4 faces next to it.\n- Clue 1: the number opposite 2 is bigger than all four numbers next to 2, so it is the biggest of the other five numbers: 6 is opposite 2.\n" +
        "- Left: 1, 3, 4 and 5 make two opposite pairs.\n- Clue 2: the number opposite 1 is 3, 4 or 5, and less than 4, so it is 3. So, 3 is opposite 1.\n- The last pair: 4 is opposite 5.\n" +
        "- b is false (3 is opposite 1), c is false (6 is opposite 2) and d is false (4 is opposite 5).\nSo, \"4 is opposite 5\" is definitely true.",
    },
  ],
  9: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "When 36 is added to a number, the answer is 5 times the number.\n\nWhat is 7 times the number?",
      options: ["63", "45", "54", "72"], answer: 0,
      solution: "Going from 1 time the number to 5 times the number adds 4 times the number.\n- So, 4 times the number = 36.\n- The number = 36 ÷ 4 = 9.\n- Check: 9 + 36 = 45 = 5 × 9 ✓\n" +
        "- 7 times the number = 7 × 9 = 63.\n(45 is 5 times the number, not 7 times.)\nSo, the answer is 63.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "On a dice, the numbers 1 to 6 are written, one on each face, so that:\n- 6 is next to ALL the odd numbers\n- 4 is next to both 1 and 5\n\nHow many DIFFERENT numbers could be opposite 2?",
      options: ["1", "2", "4", "3"], answer: 2,
      solution: "Each face has one opposite face; the other four faces are next to it.\n- 6 is next to 1, 3 and 5, so 6 is opposite 2 or 4.\n" +
        "Case 1: 6 is opposite 4. Then 1, 2, 3 and 5 make the other two pairs, in any way:\n- 2 opposite 1 (and 3 opposite 5) ✓\n- 2 opposite 3 (and 1 opposite 5) ✓\n- 2 opposite 5 (and 1 opposite 3) ✓\n" +
        "Case 2: 6 is opposite 2. Then 4 must not be opposite 1 or 5, so 4 is opposite 3, and 1 is opposite 5 ✓\n" +
        "Numbers that can be opposite 2: 1, 3, 5 and 6.\nSo, 4 different numbers can be opposite 2.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "60 children stand in a row. Deepak and Mayank both stand at places that are multiples of 12 from the left. Mayank's place is 3 times Deepak's place. Riya stands exactly halfway between them.\n\nWhat is Riya's place from the RIGHT end?",
      options: ["36th", "37th", "24th", "25th"], answer: 1,
      solution: "- Deepak can be at 12, 24, 36 or 48 from the left.\n- Mayank = 3 × Deepak must be 60 or less: 3 × 12 = 36 ✓, but 3 × 24 = 72 ✗. So, Deepak is 12th and Mayank is 36th.\n" +
        "- Halfway between 12 and 36: (12 + 36) ÷ 2 = 24th from the left.\n- From the right: 60 − 24 + 1 = 37th.\n(24th is her place from the LEFT; 25th forgets to count Riya herself.)\nSo, Riya is 37th from the right.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "Look at this sequence: 3, 6, 18, 72, 360, ...\n\nWhat comes next?",
      options: ["2160", "1800", "720", "2520"], answer: 0,
      solution: "Find how each term is made from the one before it.\n- 3 × 2 = 6\n- 6 × 3 = 18\n- 18 × 4 = 72\n- 72 × 5 = 360\nThe number we multiply by goes up by 1 each time, so next is × 6.\n" +
        "- 360 × 6 = 2160\n(720 doubles 360, and 1800 multiplies by 5 again.)\nSo, the next term is 2160.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "Radha has 18 coins. Some are 5-rupee coins and the rest are 2-rupee coins. Together they make Rs 60.\n\nHow many 5-rupee coins does she have?",
      options: ["10", "8", "6", "12"], answer: 1,
      solution: "Suppose all 18 coins were 2-rupee coins: 18 × 2 = Rs 36.\n- Missing money: 60 − 36 = Rs 24.\n- Changing one 2-rupee coin into a 5-rupee coin adds Rs 3.\n- Coins to change: 24 ÷ 3 = 8.\n" +
        "Check: 8 × 5 + 10 × 2 = 40 + 20 = Rs 60 ✓, and 8 + 10 = 18 coins ✓\nSo, Radha has 8 five-rupee coins.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A water lily in a pond becomes 3 times as big every day. After exactly 12 days it covers the whole pond.\n\nOn which day did it cover ONE-NINTH of the pond?",
      options: ["Day 4", "Day 9", "Day 11", "Day 10"], answer: 3,
      solution: "Work backwards from day 12, dividing by 3 for each day.\n- Day 12: the whole pond\n- Day 11: 1/3 of the pond\n- Day 10: 1/9 of the pond\n" +
        "(Day 4 comes from 12 ÷ 3, which is not how growing works.)\nSo, it covered one-ninth of the pond on Day 10.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "I am a van. To carry 70 students, 9 vans like me are needed. To carry 41 students, 6 vans like me are needed.\n\nHow many students can I carry at most?",
      options: ["7", "9", "8", "10"], answer: 2,
      solution: "Check each answer against BOTH facts. The number of vans needed is the smallest number that can carry everybody.\n" +
        "- 7 students per van: 70 needs 10 vans (9 vans carry only 63) ✗\n- 8 per van: 70 needs 9 vans (8 vans = 64, 9 vans = 72) ✓; 41 needs 6 vans (5 vans = 40, 6 vans = 48) ✓\n" +
        "- 9 per van: 70 needs only 8 vans (8 × 9 = 72) ✗\n- 10 per van: 70 needs only 7 vans ✗\nSo, the van carries at most 8 students.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Raj has twice as many sisters as brothers. His sister Priya has as many brothers as sisters.\n\nHow many children are there in the family?",
      options: ["6", "8", "5", "7"], answer: 3,
      solution: "Try the number of girls in the family. Priya does not count herself, and Raj does not count himself.\n- Priya: brothers = sisters = girls − 1. So, boys = girls − 1.\n- Raj: sisters = girls, brothers = boys − 1, and girls = 2 × (boys − 1).\n" +
        "- Try 4 girls: boys = 3. Raj has 4 sisters and 2 brothers → 4 = 2 × 2 ✓\n- Try 3 girls: boys = 2. Raj has 3 sisters and 1 brother → 3 ≠ 2 ✗\n- Try 5 girls: boys = 4. Raj has 5 sisters and 3 brothers → 5 ≠ 6 ✗\n" +
        "Children: 4 girls + 3 boys = 7.\nSo, there are 7 children in the family.",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "A = 5. Z is 3 times A. B is 2 times Z, minus A. Y is B + Z.\n\nWhich expression has the HIGHEST value?",
      options: ["2 × Y − B", "3 × Z + A", "B + Z + A", "4 × B − Y"], answer: 3,
      solution: "Find the values in order.\n- A = 5\n- Z = 3 × 5 = 15\n- B = 2 × 15 − 5 = 25\n- Y = 25 + 15 = 40\n" +
        "Now each expression:\n- a: 2 × 40 − 25 = 55\n- b: 3 × 15 + 5 = 50\n- c: 25 + 15 + 5 = 45\n- d: 4 × 25 − 40 = 60\nSo, option d (60) has the highest value.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A rectangular sheet is 12 cm long and 8 cm wide. It is cut into equal squares whose sides are a whole number of cm, with no paper left over.\n\nWhich number of squares is NOT possible?",
      options: ["6", "48", "24", "96"], answer: 1,
      solution: "The side of the square must fit exactly into both 12 cm and 8 cm, so it can be 1 cm, 2 cm or 4 cm.\n" +
        "- 1 cm squares: 12 × 8 = 96 squares\n- 2 cm squares: 6 × 4 = 24 squares\n- 4 cm squares: 3 × 2 = 6 squares\n" +
        "- 3 cm does not fit into 8 cm, and 8 cm does not fit into 12 cm.\n48 squares would need squares of area 96 ÷ 48 = 2 square cm, whose side is not a whole number.\nSo, 48 squares is not possible.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "I think of a number. I multiply it by 4, add 12, and then divide by 4. The answer is 15.\n\nWhat was my number?",
      options: ["15", "3", "12", "48"], answer: 2,
      solution: "Undo the steps in the reverse order.\n- Last step was \"divide by 4\": 15 × 4 = 60\n- Before that, \"add 12\": 60 − 12 = 48\n- First step was \"multiply by 4\": 48 ÷ 4 = 12\n" +
        "Check: 12 × 4 = 48, 48 + 12 = 60, 60 ÷ 4 = 15 ✓\nSo, the number was 12.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Three DIFFERENT whole numbers multiply to give 36 and add up to 11.\n\nWhat is the largest of the three numbers?",
      options: ["6", "9", "4", "12"], answer: 0,
      solution: "List groups of three different numbers that multiply to 36, and add them.\n- 1, 2, 18 → 21\n- 1, 3, 12 → 16\n- 1, 4, 9 → 14\n- 2, 3, 6 → 11 ✓\n" +
        "(Groups like 3, 3, 4 or 1, 6, 6 repeat a number.)\nOnly 2, 3 and 6 add up to 11.\nSo, the largest number is 6.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Each arrow shoots in a straight line in the direction it points, and keeps going until it reaches the edge of the grid, a rock (grey square) or another arrow, which stop it.\n\nIn how many empty squares can a balloon be placed so that NO arrow hits it?",
      fig: cellTable(BAL9.map((r) => [...r].map((k) => (k === "#" || k === "." ? "" : arrowCell(k)))), 38, (r, c) => (BAL9[r][c] === "#" ? "#78716c" : "#fff")),
      options: ["7", "9", "11", "13"], answer: 2,
      solution: "Mark every square each arrow can reach, stopping at rocks and other arrows. The squares left unmarked are safe.\n[fig:1]\n" +
        "- → (top left) hits 2 squares, then the rock stops it.\n- ↓ (top right) hits 2 squares, then the ← arrow stops it.\n- ↘ hits 1 square, then the rock stops it.\n" +
        "- ↑ in row 3 hits the 2 squares above it.\n- ↑ in row 4 hits the 3 squares above it.\n- ← and ↗ are stopped at once by the rock next to them, so they hit nothing.\n" +
        "Hit squares: 2 + 2 + 1 + 2 + 3 = 10, but one square in the top row is hit twice, so 9 different squares are hit.\nThere are 30 − 7 arrows − 3 rocks = 20 empty squares, and 20 − 9 = 11 are safe (green).\n(If rocks and arrows did not stop the shots, only 7 squares would be safe.)\n" +
        "So, the balloon can be placed in 11 squares.",
      sfigs: [cellTable(BAL9.map((r) => [...r].map((k) => (k === "#" || k === "." ? "" : arrowCell(k)))), 38, (r, c) => (BAL9[r][c] === "#" ? "#78716c" : BAL9[r][c] !== "." ? "#fff" : SAFE9.includes(`${r}${c}`) ? "#bbf7d0" : "#fecaca"))],
    },
  ],
  10: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "In a 3-digit number, one digit appears twice. The third digit is the SUM of the two repeated digits. The number is ODD.\n\nHow many such numbers are there?",
      options: ["2", "6", "12", "4"], answer: 3,
      solution: "Let the repeated digit be d. The third digit is d + d = 2d, which must be a single digit, so d can be 1, 2, 3 or 4 (d = 0 would make all digits 0).\n" +
        "- The number is odd, so its last digit must be odd. The digit 2d is always even, so the last digit must be d, and d must be odd: d = 1 or 3.\n" +
        "- d = 1 (digits 1, 1, 2): 121 and 211\n- d = 3 (digits 3, 3, 6): 363 and 633\nSo, there are 4 such numbers.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Chris buys four things:\n- a notebook for Rs 120\n- a compass box for Rs 20 less than the notebook\n- a water bottle for Rs 45 less than the notebook and compass box together\n- a school bag for twice the price of the water bottle\n\nWhat is the total cost?",
      options: ["Rs 645", "Rs 570", "Rs 745", "Rs 795"], answer: 2,
      solution: "Find each price in order.\n- Notebook: Rs 120\n- Compass box: 120 − 20 = Rs 100\n- Water bottle: (120 + 100) − 45 = 220 − 45 = Rs 175\n- School bag: 2 × 175 = Rs 350\n" +
        "Total: 120 + 100 + 175 + 350 = Rs 745\nSo, the total cost is Rs 745.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Bina has exactly 5 notes. They are of exactly TWO kinds, chosen from Rs 10, Rs 20, Rs 50 and Rs 100 notes.\n\nWhich amount can Bina NOT have?",
      options: ["Rs 250", "Rs 160", "Rs 220", "Rs 320"], answer: 0,
      solution: "Find a way for each amount, using 5 notes of exactly two kinds.\n- Rs 160 = 50 + 50 + 20 + 20 + 20 ✓\n- Rs 220 = 50 + 50 + 50 + 50 + 20 ✓\n- Rs 320 = 100 + 100 + 100 + 10 + 10 ✓\n" +
        "- Rs 250: five Rs 50 notes use only ONE kind. Try each pair of kinds:\n  - 100 and 50: 100 + 4 × 50 = 300 is already too much.\n  - 100 and 20 or 100 and 10: the totals end in 0 but never make 250 (e.g. 100 + 4 × 20 = 180, 2 × 100 + 3 × 20 = 260).\n  - 50 and 20: 50 + 4 × 20 = 130, 2 × 50 + 3 × 20 = 160, ... 4 × 50 + 20 = 220. Not 250.\n  - 50 and 10, 20 and 10: even smaller totals.\n" +
        "So, Bina cannot have Rs 250.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "A, B, C and D are four different digits in this subtraction.\n\nWhat are the values of A and C?",
      fig: cellTable([["", "8", "A", "3", "B"], ["−", "B", "5", "C", "7"], ["", "D", "C", "9", "A"]], 40, (r) => (r === 2 ? "#eef0ff" : "#fff")),
      options: ["A = 9, C = 6", "A = 9, C = 3", "A = 6, C = 3", "A = 8, C = 2"], answer: 1,
      solution: "Start with the tens column: 3 − C must give 9, so the tens column must borrow.\n- If the ones column did not borrow from the tens: 13 − C = 9, so C = 4.\n- If the ones column borrowed from the tens (leaving 2): 12 − C = 9, so C = 3.\n" +
        "Hundreds: the hundreds lent 1 to the tens, so (A − 1) − 5 = C, which means A = C + 6.\n- C = 4 would make A = 10, which is not a digit ✗\n- C = 3 makes A = 9 ✓ (so the ones column did borrow)\n" +
        "Ones: (10 + B) − 7 = A = 9, so B = 6.\n- Thousands: 8 − 6 = D = 2.\nCheck: 8936 − 6537 = 2399 ✓ (D C 9 A = 2 3 9 9)\nSo, A = 9 and C = 3.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "Four friends have some money.\n- Ram has Rs 10 more than Rohit.\n- Rohan has Rs 10 less than Rohit.\n- Raju has Rs 30 more than Rohan.\nThey put all their money together and share it equally.\n\nWho gets MORE money than he had before?",
      options: ["Only Rohan", "Ram and Raju", "Rohit and Rohan", "Only Rohit"], answer: 2,
      solution: "Try an amount for Rohit, say Rs 50.\n- Ram: Rs 60\n- Rohan: Rs 40\n- Raju: 40 + 30 = Rs 70\n- Total: 50 + 60 + 40 + 70 = Rs 220; each gets 220 ÷ 4 = Rs 55.\n" +
        "Compare: Rohit 50 → 55 (gains), Rohan 40 → 55 (gains), Ram 60 → 55 (loses), Raju 70 → 55 (loses).\n" +
        "This works for any amount: the equal share is always Rs 5 more than Rohit's money.\nSo, Rohit and Rohan get more than before.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "When the digits of a 3-digit number are written in reverse order, the number does not change. The digits of the number add up to 10.\n\nHow many such numbers are there?",
      options: ["5", "4", "6", "9"], answer: 0,
      solution: "If reversing does not change the number, its first and last digits are the same: it looks like aba.\n- Sum of digits: a + b + a = 10, so b = 10 − 2a.\n" +
        "- a = 1 → b = 8 → 181\n- a = 2 → b = 6 → 262\n- a = 3 → b = 4 → 343\n- a = 4 → b = 2 → 424\n- a = 5 → b = 0 → 505\n- a = 6 or more would make b less than 0 ✗\nSo, there are 5 such numbers.",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "Each row follows the same rule.\n\nWhat will come in place of \"?\"",
      fig: cellTable([["53", "28", "52"], ["91", "46", "54"], ["82", "39", "?"]], 50),
      options: ["43", "121", "44", "34"], answer: 3,
      solution: "Find the rule from the first two rows.\n- Row 1: 53 − 28 = 25, and the digits of 25 are reversed: 52 ✓\n- Row 2: 91 − 46 = 45, reversed: 54 ✓\n" +
        "Row 3: 82 − 39 = 43, reversed: 34.\n(43 forgets to reverse; 121 adds instead of subtracting.)\nSo, the answer is 34.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "In this number pyramid, each block is the SUM of the two blocks just below it.\n\nWhat number goes in the \"?\" block?",
      fig: PYR10,
      options: ["6", "8", "9", "12"], answer: 1,
      solution: "Call the missing number ?. Build the pyramid upwards.\n- Second row: 3 + ?, ? + 7, 7 + 2 = 9\n- Third row: (3 + ?) + (? + 7) = 2 × ? + 10, and (? + 7) + 9 = ? + 16\n- Top: (2 × ? + 10) + (? + 16) = 3 × ? + 26\n" +
        "The top is 50, so 3 × ? = 50 − 26 = 24 and ? = 8.\nCheck: second row 11, 15, 9; third row 26, 24; top 50 ✓\nSo, the missing number is 8.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Some 4-digit numbers have digits that add up to 33 or more.\n\nHow many of the ten digits 0, 1, 2, ..., 9 can NEVER appear in such a number?",
      options: ["4", "5", "7", "6"], answer: 3,
      solution: "The largest possible sum is 9 + 9 + 9 + 9 = 36. Any digit d used with three 9s gives d + 27, which must be at least 33, so d must be 6 or more.\n" +
        "- Sum 36: 9999\n- Sum 35: 9998\n- Sum 34: 9997, 9988\n- Sum 33: 9996, 9987, 9888\n" +
        "The digits that can appear are 6, 7, 8 and 9. The digits 0, 1, 2, 3, 4 and 5 never appear.\nSo, 6 digits can never appear.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "In each row, every number is made by MULTIPLYING the digits of the number before it.\n\nWhat number comes at the end of the last row?",
      fig: cellTable([["39", "27", "14", "4"], ["68", "48", "32", "6"], ["96", "", "", "?"]], 50),
      options: ["0", "2", "8", "9"], answer: 0,
      solution: "Check the rule on row 1: 3 × 9 = 27, 2 × 7 = 14, 1 × 4 = 4 ✓\nRow 2: 6 × 8 = 48, 4 × 8 = 32, 3 × 2 = 6 ✓\n" +
        "Row 3:\n- 9 × 6 = 54\n- 5 × 4 = 20\n- 2 × 0 = 0\n(Adding the digits instead would give 9.)\nSo, the last number is 0.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Arun writes all the numbers from 1 to 20 and adds up every digit he wrote.\n\nWhat total does he get?",
      options: ["210", "102", "100", "147"], answer: 1,
      solution: "Split the numbers into groups.\n- 1 to 9: 1 + 2 + ... + 9 = 45\n- 10 to 19: ten tens digits of 1 make 10, and the ones digits 0 to 9 make 45 → 55\n- 20: 2 + 0 = 2\n" +
        "Total: 45 + 55 + 2 = 102\n(210 adds the numbers themselves, not their digits.)\nSo, the total is 102.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "I add 2 to a number and then take the answer away from 50. The result is twice the number.\n\nWhat is the number?",
      options: ["24", "12", "16", "18"], answer: 2,
      solution: "50 − (number + 2) = 2 × number.\n- So, 48 − number = 2 × number.\n- Adding the number to both sides: 48 = 3 × number.\n- Number = 48 ÷ 3 = 16.\nCheck: 16 + 2 = 18, 50 − 18 = 32 = 2 × 16 ✓\nSo, the number is 16.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "How many 3-digit numbers have digits that add up to exactly 5?\n(For example, 104: 1 + 0 + 4 = 5.)",
      options: ["10", "12", "21", "15"], answer: 3,
      solution: "Count by the hundreds digit (it cannot be 0).\n- Hundreds 1: tens + ones = 4 → 104, 113, 122, 131, 140 → 5 numbers\n- Hundreds 2: tens + ones = 3 → 203, 212, 221, 230 → 4\n" +
        "- Hundreds 3: tens + ones = 2 → 302, 311, 320 → 3\n- Hundreds 4: tens + ones = 1 → 401, 410 → 2\n- Hundreds 5: 500 → 1\nTotal: 5 + 4 + 3 + 2 + 1 = 15\nSo, 15 numbers.",
    },
  ],
  11: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "A square of grey paper has 7 holes (white squares). It is folded along the dotted line so that the LEFT half lies on top of the right half.\n\nThrough which squares of the folded paper can you SEE THROUGH (a hole in both layers)?",
      fig: foldSheet(4, 4, holeCells(HOLES11), "lr", 26, GREY),
      options: [strip11([[0, 0], [2, 1]]), strip11([[0, 0], [1, 1], [2, 1], [3, 1]]), strip11([[3, 1]]), strip11([[0, 0], [1, 1], [2, 1], [3, 1], [3, 0]])], optHtml: true, answer: 0,
      solution: "You can see through a square only if BOTH layers have a hole there. When the left half folds over, its columns swap: the 2nd column lands on the 3rd, and the 1st column lands on the 4th.\n" +
        "- Left hole in row 1, column 2 → lands on row 1, column 3. The right half has a hole there ✓\n- Left hole in row 3, column 1 → lands on row 3, column 4. The right half has a hole there ✓\n" +
        "- Left hole in row 4, column 2 → lands on row 4, column 3. The right half has no hole there, so it is covered ✗\n" +
        "- The right-half holes in rows 2 and 4 (column 4) are covered by grey paper from the left half.\n" +
        "So, only 2 squares can be seen through: row 1 (left square of the strip) and row 3 (right square of the strip), as in option a.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A transparent sheet with coloured squares is folded along the dotted line so that the TOP half lies on the bottom half. The result is Image X.\n\nWhich sheet gives Image X?",
      fig: `<div style="text-align:center">${pgrid(2, 4, foldTB(SHEETS11.a, 4), 24)}<div style="font-weight:800;font-size:12px">Image X</div></div>`,
      options: [foldSheet(4, 4, SHEETS11.c, "tb"), foldSheet(4, 4, SHEETS11.a, "tb"), foldSheet(4, 4, SHEETS11.d, "tb"), foldSheet(4, 4, SHEETS11.b, "tb")], optHtml: true, answer: 1,
      solution: "When the top half folds down, row 1 lands on row 4 and row 2 lands on row 3. The bottom half stays where it is.\n" +
        "Image X has: blue in column 2 and red in column 3 of its top row (row 3 of the sheet), and blue in column 1 and red in column 4 of its bottom row (row 4 of the sheet).\n" +
        "- Option a: the top blue is in row 2, column 1 → lands on row 3, column 1. ✗\n- Option b: row 1, column 1 (blue) → row 4, column 1 ✓; row 2, column 3 (red) → row 3, column 3 ✓; the bottom half already has blue at row 3, column 2 and red at row 4, column 4 ✓\n" +
        "- Option c: the bottom-half squares are in the wrong rows ✗\n- Option d: the top blue is in column 2 → lands on row 4, column 2 ✗\nSo, option b gives Image X.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "A transparent sheet has five coloured squares. It is folded along the dotted line so that the LEFT half lies on the right half.\n\nWhich picture shows the folded sheet?",
      fig: foldSheet(3, 6, SHEET3, "lr", 24),
      options: [pgrid(3, 3, foldLR(SHEET3, 6), 24), pgrid(3, 3, { ...onlyRight(SHEET3, 6), "0,0": BLUE, "1,1": REDC, "2,2": "#16a34a" }, 24), pgrid(3, 3, onlyRight(SHEET3, 6), 24), pgrid(3, 3, mapCells(foldLR(SHEET3, 6), (r, c) => [2 - r, c]), 24)], optHtml: true, answer: 0,
      solution: "When the left half folds over, the 1st column lands on the 6th, the 2nd on the 5th and the 3rd on the 4th. The rows do not change.\n" +
        "- Blue (row 1, column 1) → row 1, column 6: top-right of the folded sheet.\n- Red (row 2, column 2) → row 2, column 5: middle.\n- Green (row 3, column 3) → row 3, column 4: bottom-left.\n" +
        "- Orange and purple were already on the right half and stay: row 1, column 5 (top-middle) and row 3, column 6 (bottom-right).\n" +
        "Option b slides the left half across without flipping it, option c forgets the left half, and option d turns the result upside down.\nSo, option a is correct.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Look at the capital letters of the word HEXAGON.\n\nHow many of its letters have BOTH a vertical and a horizontal line of symmetry?",
      options: ["2", "4", "5", "3"], answer: 3,
      solution: "Check each letter (in plain capital letters).\n- H: vertical ✓ and horizontal ✓ → both\n- E: horizontal only\n- X: vertical ✓ and horizontal ✓ → both\n- A: vertical only\n- G: no line of symmetry\n- O: vertical ✓ and horizontal ✓ → both\n- N: no line of symmetry (it only looks the same when turned upside down)\n" +
        "So, 3 letters (H, X and O) have both kinds of symmetry.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "A mirror is placed along the line XY, to the RIGHT of this picture.\n\nWhich option shows the mirror image?",
      fig: `<div style="display:flex;align-items:center;gap:8px">${glyphGrid(G5)}<div style="display:flex;flex-direction:column;align-items:center;font-weight:800"><span>X</span><span style="width:3px;height:60px;background:#dc2626"></span><span>Y</span></div></div>`,
      options: [glyphGrid(G5.map((r) => [...r].reverse().join("")), true), glyphGrid(G5.map((r) => [...r].reverse().join(""))), glyphGrid(G5, true), glyphGrid([...G5].reverse(), false, true)], optHtml: true, answer: 0,
      solution: "In a mirror placed on the right, two things happen:\n- The order of the columns is reversed: the column nearest the mirror (J, G) comes first.\n- Every letter is flipped left-to-right: for example, F faces the other way.\n" +
        "Top and bottom do NOT change.\n- Option b reverses the columns but does not flip the letters.\n- Option c flips the letters but keeps them in the same places.\n- Option d turns the picture upside down, which is what a mirror BELOW the picture would do.\nSo, option a is the mirror image.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "In each frame, the black square moves 1 step CLOCKWISE around the edge, and the grey square moves 2 steps ANTICLOCKWISE.\n\nWhat will come in place of \"?\"",
      fig: row([ringFig(0, 5), ringFig(1, 3), ringFig(2, 1), ringFig(3, -1), `<span class="hsq" style="width:58px;height:58px;font-size:24px">?</span>`], 10),
      options: [ringFig(5, 7), ringFig(4, 5), ringFig(4, 1), ringFig(3, 5)], optHtml: true, answer: 1,
      solution: "Name the 8 edge squares going clockwise from the top-left corner: 1 to 8.\n- Black: 1 → 2 → 3 → 4 → next is 5 (the bottom-right corner).\n" +
        "- Grey: 6 → 4 → 2 → 8 (two steps back from 2 wraps round to 8) → next is 6 (the bottom-middle square).\n" +
        "So, black is in the bottom-right corner and grey is in the middle of the bottom row, which is option b.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Look at these six figures.\n\nHow many of them have a VERTICAL or a HORIZONTAL line of symmetry (or both)?",
      fig: row(PATS11.map((p, i) => `<div style="text-align:center">${pgrid(4, 4, cellsOf(p, { X: "#4f46e5" }), 16)}<div style="font-weight:800;font-size:12px">${i + 1}</div></div>`), 12),
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Fold each figure in your mind along its middle lines.\n- Figure 1: both lines ✓\n- Figure 2: a horizontal line (top half matches bottom half) ✓\n- Figure 3: only a slanting (diagonal) line, not vertical or horizontal ✗\n" +
        "- Figure 4: no line (the cross is off-centre and the stem is longer at the bottom) ✗\n- Figure 5: both lines ✓\n- Figure 6: no line (the bottom row is empty, and the left and right halves differ) ✗\nSo, 3 figures (1, 2 and 5) have such a line.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "These capital letters are written on the board: A, B, C, D, E, H, K, M, O, W, X, Y.\n\nWhat fraction of them have ONLY a horizontal line of symmetry?",
      options: ["1/3", "1/2", "7/12", "5/12"], answer: 3,
      solution: "Sort the 12 letters.\n- Only horizontal: B, C, D, E, K → 5 letters\n- Only vertical: A, M, W, Y → 4 letters\n- Both: H, O, X → 3 letters\n" +
        "Letters with ONLY a horizontal line: 5 out of 12.\nSo, the fraction is 5/12.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "The picture is symmetrical about BOTH red dotted lines, but its top-right quarter is missing.\n\nWhich option completes the picture?",
      fig: big9Fig,
      options: [pgrid(4, 4, flipQ(q9cells, true, false), 18), pgrid(4, 4, q9cells, 18), pgrid(4, 4, flipQ(q9cells, false, true), 18), pgrid(4, 4, flipQ(q9cells, true, true), 18)], optHtml: true, answer: 0,
      solution: "The top-right quarter is the mirror image of the top-left quarter in the VERTICAL line.\n- Flip the top-left quarter left-to-right: each row is read backwards.\n- Check with the horizontal line: the top-right quarter must also be the bottom-right quarter flipped upside down, which gives the same answer.\n" +
        "- Option b is a copy of the top-left quarter without flipping.\n- Option c is the top-left quarter turned upside down (it matches the bottom-left quarter).\n- Option d is the bottom-right quarter itself.\nSo, option a completes the picture.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Picture A is the mirror image of picture B in a VERTICAL mirror PQ. Picture D is the mirror image of picture A in a HORIZONTAL mirror ST.\n\nHow is picture D related to picture B?",
      fig: `<div style="display:flex;align-items:center;gap:8px"><div style="text-align:center">${glyph("F", true, false, 46)}<div style="font-size:12px;font-weight:800">A</div></div><div style="display:flex;flex-direction:column;align-items:center;font-weight:800"><span>P</span><span style="width:3px;height:56px;background:#dc2626"></span><span>Q</span></div><div style="text-align:center">${glyph("F", false, false, 46)}<div style="font-size:12px;font-weight:800">B</div></div></div>`,
      options: ["D is B turned a quarter turn", "D is exactly the same as B", "D is B turned half-way round (upside down)", "D is exactly the same as A"], answer: 2,
      solution: "Follow the letter F.\n- B to A (vertical mirror): left and right swap, so the F faces left.\n- A to D (horizontal mirror): top and bottom swap, so the backward F is now also upside down.\n" +
        "Swapping left-right AND top-bottom is the same as turning the picture half-way round (180°).\nSo, D is B turned half-way round.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A clock is seen in a mirror. The mirror shows the time as 3:40.\n\nWhat is the real time?",
      options: ["9:20", "8:20", "3:20", "8:40"], answer: 1,
      solution: "A mirror swaps left and right, so a hand pointing to the 4 (right side) really points to the 8 (left side), and so on.\n" +
        "For a mirror clock, the real time = 12:00 − the time in the mirror.\n- 12:00 − 3:40 = 8:20\nCheck: in the mirror the minute hand points at 8 (40 minutes); really it points at 4 (20 minutes). ✓\nSo, the real time is 8:20.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A square sheet of paper is folded in half, then in half again, and then once more along a slanting line (corner to corner). A small hole is punched through ALL the layers, away from the folds.\n\nHow many holes will there be when the paper is opened?",
      options: ["4", "6", "8", "3"], answer: 2,
      solution: "Each fold doubles the number of layers.\n- After 1 fold: 2 layers\n- After 2 folds: 4 layers\n- After 3 folds: 8 layers\nOne punch through 8 layers makes 8 holes, because the hole is not on a fold line.\nSo, there will be 8 holes.",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "A digital clock shows times from 1:00 to 12:59. Sometimes the digits read the SAME backwards and forwards, like 1:21 or 11:11.\n\nHow many such times are there?",
      options: ["54", "60", "63", "57"], answer: 3,
      solution: "Split the times by the number of hour digits.\n- Hours 1 to 9 (h:mm): the time reads h, m, h backwards and forwards, so the last digit must equal the hour. The middle digit (tens of minutes) can be 0 to 5: 6 times for each hour → 9 × 6 = 54. For example, 1:01, 1:11, ..., 1:51.\n" +
        "- Hours 10 to 12 (hh:mm): the minutes must be the hour digits reversed: 10:01, 11:11, 12:21 → 3 times.\nTotal: 54 + 3 = 57\nSo, there are 57 such times.",
    },
  ],
  12: [
    {
      for: 1, skill: "PATTERN",
      stem: "These are times on a 24-hour clock. Each time is the same amount later than the one before it.\n\nWhat will come in place of \"?\"",
      fig: cellTable([["21:40", "→", "23:15", "→", "00:50", "→", "02:25", "→", "?"]], 46),
      options: ["03:60", "03:50", "04:10", "04:00"], answer: 3,
      solution: "Find the gap between two times.\n- 21:40 → 23:15 is 1 hour 35 minutes.\n- 23:15 + 1 hour 35 minutes = 00:50 (just after midnight) ✓\n- 00:50 + 1 hour 35 minutes = 02:25 ✓\n" +
        "- 02:25 + 1 hour 35 minutes = 03:60, which is written as 04:00.\nSo, the answer is 04:00.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Two candles are 40 cm long. The thick one burns completely in 8 hours and the thin one in 4 hours. Both are lit at the same time and blown out together. At that moment the thick candle is 3 times as long as the thin one.\n\nFor how long did they burn?",
      options: ["3 hours", "3 hours 12 minutes", "2 hours 40 minutes", "3 hours 30 minutes"], answer: 1,
      solution: "- Thick candle: 40 cm in 8 hours → 5 cm every hour.\n- Thin candle: 40 cm in 4 hours → 10 cm every hour.\nTry some times:\n" +
        "- After 3 hours: thick 40 − 15 = 25 cm, thin 40 − 30 = 10 cm → 25 is not 3 × 10 ✗\n- After 3 hours 30 minutes: thick 22.5 cm, thin 5 cm ✗\n" +
        "- Every 12 minutes (1/5 of an hour), the thick candle loses 1 cm and the thin one 2 cm. After 3 hours 12 minutes: thick 40 − 16 = 24 cm, thin 40 − 32 = 8 cm → 24 = 3 × 8 ✓\n" +
        "So, the candles burned for 3 hours 12 minutes.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A guard works for 6 days in a row and then rests for 2 days, again and again. He starts work on a Monday.\n\nOn which day of the week does his 10th rest period BEGIN?",
      options: ["Monday", "Wednesday", "Sunday", "Tuesday"], answer: 3,
      solution: "One cycle is 6 work days + 2 rest days = 8 days. Each rest period begins on the 7th day of its cycle.\n" +
        "- Before the 10th rest period there are 9 full cycles: 9 × 8 = 72 days.\n- The 10th rest begins on day 72 + 7 = 79 (day 1 is the first Monday).\n" +
        "- Days 1, 8, 15, ..., 78 are Mondays (they are 1 more than a multiple of 7: 78 = 77 + 1).\n- So, day 79 is a Tuesday.\nSo, his 10th rest period begins on a Tuesday.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Paul runs rounds of a park, 6 minutes for each round. After every 2 rounds he rests: 3 minutes the first time, 5 minutes the second time, 7 minutes the third time, and so on. He has just finished his 8th round at 5:10 PM.\n\nAt what time did he start?",
      options: ["3:58 PM", "4:07 PM", "4:22 PM", "4:10 PM"], answer: 1,
      solution: "- Running: 8 rounds × 6 minutes = 48 minutes.\n- Rests: after rounds 2, 4 and 6 → 3 + 5 + 7 = 15 minutes. (He has JUST finished round 8, so the rest after it has not happened yet.)\n" +
        "- Total: 48 + 15 = 63 minutes = 1 hour 3 minutes.\n- Start: 5:10 PM − 1 hour 3 minutes = 4:07 PM.\n(3:58 PM wrongly adds a 9-minute rest after round 8.)\nSo, Paul started at 4:07 PM.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "Alex takes 18 minutes to walk to school. Tim leaves home 7 minutes after Alex but reaches school 4 minutes before Alex. Tim reaches school at 8:05 AM.\n\nAt what time did Alex leave home?",
      options: ["7:51 AM", "7:47 AM", "7:58 AM", "7:55 AM"], answer: 0,
      solution: "- Alex reaches 4 minutes after Tim: 8:05 + 4 minutes = 8:09 AM.\n- Alex walks for 18 minutes, so he left at 8:09 − 18 minutes = 7:51 AM.\n" +
        "Check: Tim left 7 minutes later, at 7:58 AM, and took 7 minutes to reach at 8:05 AM ✓\n(7:47 AM subtracts the 4 minutes instead of adding them.)\nSo, Alex left at 7:51 AM.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "In a year, 1st March is a Sunday. Raj leaves for Pune on the THIRD Saturday of March and comes back 17 days later.\n\nOn which date and day does he come back?",
      options: ["8th April, Wednesday", "7th April, Saturday", "7th April, Tuesday", "6th April, Monday"], answer: 2,
      solution: "- 1st March is Sunday, so the Saturdays of March are 7th, 14th, 21st and 28th. The third Saturday is 21st March.\n" +
        "- 17 days later: March has 31 days, so 21 + 17 = 38 → 38 − 31 = 7th April.\n- Day: 17 days = 2 weeks + 3 days. Saturday + 3 days = Tuesday.\nSo, he comes back on 7th April, a Tuesday.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "At a fair, five events A, B, C, D and E each last 30 minutes and are held twice (start times below). You attend each event exactly once, one at a time. You must start at 10:00 AM, and A must come before C.\n\nWhich order is possible?",
      fig: dataTable([["Event", "First show", "Second show"], ["A", "10:30", "12:00"], ["B", "10:00", "11:30"], ["C", "11:00", "12:30"], ["D", "10:00", "11:00"], ["E", "11:30", "12:00"]]),
      options: ["D-A-E-B-C", "B-A-C-D-E", "D-A-C-B-E", "D-B-A-E-C"], answer: 2,
      solution: "Each event must start at or after the end of the one before it.\n- a: D 10:00, A 10:30, E 11:30, then B must start at 12:00 or later, but its shows are at 10:00 and 11:30 ✗\n" +
        "- b: B 10:00, A 10:30, C 11:00, then D must start at 11:30 or later, but its shows are at 10:00 and 11:00 ✗\n" +
        "- c: D 10:00, A 10:30, C 11:00, B 11:30, E 12:00 ✓ (A is before C)\n" +
        "- d: D 10:00, B 11:30, A 12:00, then E must start at 12:30 or later, but its last show is at 12:00 ✗\nSo, option c is possible.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "A clock shows the correct time at 8:00 AM. After that, it LOSES 5 minutes every hour (it moves only 55 minutes in each real hour).\n\nWhat is the real time when the clock shows 2:25 PM?",
      options: ["3:00 PM", "2:55 PM", "2:00 PM", "3:05 PM"], answer: 0,
      solution: "- From 8:00 AM to 2:25 PM, the clock has moved 6 hours 25 minutes = 385 minutes.\n- The clock moves 55 minutes in every real hour: 385 ÷ 55 = 7 real hours.\n" +
        "- Real time: 8:00 AM + 7 hours = 3:00 PM.\n(2:55 PM counts the 5-minute loss for only 6 hours, but 7 real hours have passed.)\nSo, the real time is 3:00 PM.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "A month has 30 days. The THIRD Monday of the month is the 17th.\n\nOn which day of the week is the last day of the month?",
      options: ["Saturday", "Sunday", "Monday", "Tuesday"], answer: 1,
      solution: "- The Mondays are 3rd, 10th, 17th, 24th (17 is the third, since 3 is the first).\n- The last day is the 30th: 30 − 24 = 6 days after Monday the 24th.\n" +
        "- Monday + 6 days = Sunday.\nSo, the last day of the month is a Sunday.",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "Look at these time periods:\n9:15 AM to 10:05 AM, 11:40 AM to 1:05 PM, 2:50 PM to 4:50 PM, 6:25 PM to ?\n\nWhat time comes in place of \"?\"",
      options: ["8:55 PM", "8:25 PM", "9:00 PM", "9:10 PM"], answer: 2,
      solution: "Find the length of each period.\n- 9:15 to 10:05 = 50 minutes\n- 11:40 to 1:05 = 1 hour 25 minutes = 85 minutes\n- 2:50 to 4:50 = 2 hours = 120 minutes\n" +
        "The periods grow by 35 minutes each time, so the next lasts 120 + 35 = 155 minutes = 2 hours 35 minutes.\n- 6:25 PM + 2 hours 35 minutes = 9:00 PM.\nSo, the answer is 9:00 PM.",
    },
    {
      for: 11, skill: "EVALUATION",
      stem: "Statement: Every month has at least 28 days and at most 31 days.\n\nWhich of these MUST be true from the statement alone?",
      options: ["Any 5 months together have at least 140 days", "A year has at least 360 days", "Any 2 months together have at most 60 days", "Some month has exactly 30 days"], answer: 0,
      solution: "Use only the smallest (28) and largest (31) number of days.\n- a: 5 months have at least 5 × 28 = 140 days ✓\n- b: 12 months have at least 12 × 28 = 336 days, not 360 ✗\n" +
        "- c: 2 months can have up to 31 + 31 = 62 days ✗\n- d: the statement does not say any month has exactly 30 days ✗\nSo, only option a must be true.",
    },
    {
      for: 12, skill: "DECOMPOSITION",
      stem: "Use the clues to find Meera's birthday.\n- Her birth month has 30 days.\n- The name of the month does not end in \"ber\".\n- The name of the month has the letter \"n\" in it.\n- Her date is odd, a multiple of 7, and after the 15th.\n\nWhen is Meera's birthday?",
      options: ["21st April", "14th June", "28th June", "21st June"], answer: 3,
      solution: "- Months with 30 days: April, June, September, November.\n- Not ending in \"ber\": April, June.\n- Has the letter \"n\": June (April has no \"n\").\n" +
        "- Multiples of 7 after the 15th: 21 and 28. The odd one is 21.\nSo, Meera's birthday is 21st June.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Five boxes stand in a row. They hold 2 circles, 2 squares and 1 triangle, one shape in each box.\n- The two circles are in boxes next to each other.\n- The two squares are NOT next to each other.\n- The triangle is NOT in an end box.\n\nAt the LEAST, how many boxes must you open to be sure what is in every box?",
      options: ["0", "1", "2", "3"], answer: 2,
      solution: "First list every arrangement that fits the clues (box 1 to box 5):\n- Circle, Circle, Square, Triangle, Square\n- Square, Circle, Circle, Triangle, Square\n- Square, Triangle, Circle, Circle, Square\n- Square, Triangle, Square, Circle, Circle\n" +
        "One box is not enough: a box shows only one of 3 shapes, so it cannot pick out 1 arrangement from 4.\n" +
        "Two boxes are enough: open box 3.\n- If it is a square, the arrangement is the 1st or the 4th: box 1 (circle or square) tells which.\n- If it is a circle, it is the 2nd or the 3rd: box 2 (circle or triangle) tells which.\nSo, you must open at least 2 boxes.",
    },
  ],
  13: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "A train can carry 4 times as many passengers as a bus. A bus can carry 3 times as many passengers as a van.\n\nWhich statement gives information that follows from this?",
      options: ["A van carries 1/12 as many passengers as a train", "A train carries 7 times as many as a van", "A train carries 12 more passengers than a van", "A bus carries 1/4 as many passengers as a van"], answer: 0,
      solution: "Join the two facts by multiplying.\n- Train = 4 × bus, and bus = 3 × van.\n- So, train = 4 × 3 × van = 12 × van.\n- The same fact the other way round: a van carries 1/12 of what a train carries.\n" +
        "Adding 4 + 3 = 7 is wrong because \"times\" means multiply. \"12 more\" is about adding, not times. And a bus carries MORE than a van, not 1/4 of it.\nSo, a van carries 1/12 as many passengers as a train.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Bholu, Shalu and Rinku share 130 bananas. Bholu gets twice as many as Shalu, and Rinku gets 10 more than Shalu.\n\nWhich statement is TRUE?",
      options: ["Bholu gets half of all the bananas", "Rinku gets 40 bananas", "Shalu gets more than Rinku", "Everyone gets more than 35 bananas"], answer: 1,
      solution: "Think of Shalu's share as 1 part.\n- Bholu = 2 parts, Rinku = 1 part + 10.\n- Together: 4 parts + 10 = 130, so 4 parts = 120 and 1 part = 30.\n- Shalu 30, Bholu 60, Rinku 40. Check: 30 + 60 + 40 = 130 ✓\n" +
        "- Half of 130 is 65, and Bholu has 60 ✗\n- Shalu (30) has less than Rinku (40) ✗\n- Shalu has only 30 ✗\n- Rinku has 40 ✓\nSo, \"Rinku gets 40 bananas\" is true.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Three brothers are all younger than 20. Sumit and Suraj are twins, and Sagar is YOUNGER than the twins. The product of their three ages is 288.\n\nHow old is Sagar?",
      options: ["8", "18", "32", "2"], answer: 3,
      solution: "The twins have the same age, so 288 = twin age × twin age × Sagar's age.\nTry twin ages whose square divides 288:\n" +
        "- 1 × 1 = 1 → Sagar 288 ✗ (too old)\n- 2 × 2 = 4 → Sagar 72 ✗\n- 3 × 3 = 9 → Sagar 32 ✗ (not under 20)\n- 4 × 4 = 16 → Sagar 18, but he must be younger than the twins ✗\n- 6 × 6 = 36 → Sagar 8, older than the twins ✗\n- 12 × 12 = 144 → Sagar 2 ✓\n" +
        "So, Sagar is 2 years old (the twins are 12).",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Shreya has 14 toffees, Kriti 21, Aishwarya 24, Aditi 30 and Neha 35. Two of them put their toffees together.\n\nWhich two can share their toffees equally among 6 people, with none left over?",
      options: ["Kriti and Neha", "Shreya and Kriti", "Aishwarya and Aditi", "Aditi and Neha"], answer: 2,
      solution: "The total of the two must be a multiple of 6 (6, 12, 18, ..., 54, 60, ...).\n- Kriti + Neha = 56 (a multiple of 7, but 56 ÷ 6 leaves 2) ✗\n- Shreya + Kriti = 35 ✗\n- Aishwarya + Aditi = 54 = 6 × 9 ✓\n- Aditi + Neha = 65 ✗\n" +
        "So, Aishwarya and Aditi can share their 54 toffees equally among 6 people (9 each).",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "A wooden cube with sides of 12 cm is painted red on the outside. It is then cut into small cubes with sides of 3 cm.\n\nHow many small cubes have NO red face at all?",
      options: ["27", "8", "64", "24"], answer: 1,
      solution: "- Along each edge: 12 ÷ 3 = 4 small cubes, so there are 4 × 4 × 4 = 64 small cubes.\n- A small cube has no red face only if it is not on the outside layer.\n" +
        "- Taking away the outside layer leaves 4 − 2 = 2 cubes along each edge in the middle.\n- Hidden cubes: 2 × 2 × 2 = 8\nSo, 8 small cubes have no red face.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "An online sale lasts 3 hours. Buying one product takes 12 minutes, and only one product can be bought at a time by each person. Sameer buys throughout the sale. His friend Amit joins when 1 hour 30 minutes are left, and his friend Bela joins for the last 36 minutes.\n\nWhat is the most products they can buy together?",
      options: ["26", "22", "25", "24"], answer: 2,
      solution: "Each person can only count complete 12-minute purchases.\n- Sameer: 180 minutes ÷ 12 = 15 products\n- Amit: 90 minutes ÷ 12 = 7 with 6 minutes left over → 7 products (half a purchase does not count)\n" +
        "- Bela: 36 ÷ 12 = 3 products\n- Total: 15 + 7 + 3 = 25\n(26 counts Amit's 7½ purchases as 8.)\nSo, they can buy at most 25 products.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Square = 3 × 12\nCircle = Square ÷ 4\nTriangle = Square × Circle − Circle\n\nWhat is the value of the triangle?",
      options: ["324", "288", "297", "315"], answer: 3,
      solution: "- Square = 3 × 12 = 36\n- Circle = 36 ÷ 4 = 9\n- Triangle = 36 × 9 − 9 = 324 − 9 = 315\n(324 forgets to take away the circle; 36 × 9 − 9 is the same as 35 × 9 = 315.)\nSo, the triangle is 315.",
    },
    {
      for: 8, skill: "EVALUATION",
      stem: "Question: X is a 3-digit number. Is X divisible by 6?\nStatement 1: X is an even number.\nStatement 2: The digits of X add up to 15.\n\nWhich statement(s) are enough to answer the question?",
      options: ["Both statements together are needed", "Statement 1 alone is enough", "Statement 2 alone is enough", "Even both together are not enough"], answer: 0,
      solution: "A number is divisible by 6 only if it is divisible by BOTH 2 and 3.\n- Statement 1 alone: X is divisible by 2, but we do not know about 3 (110 is even but not divisible by 6). Not enough.\n" +
        "- Statement 2 alone: digit sum 15 means X is divisible by 3, but it may be odd (159). Not enough.\n- Together: divisible by 2 and by 3, so divisible by 6 ✓\nSo, both statements together are needed.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "In each of 5 rounds, P, Q, R, S and T each buy a different number of mangoes from 2, 4, 6, 8 and 10.\n- P buys the fewest and T buys the most.\n- R buys more than Q but fewer than S.\nAfter 5 rounds, all the mangoes are shared equally among the five of them.\n\nWho ends up with exactly 10 MORE mangoes than he bought?",
      options: ["P", "R", "S", "Q"], answer: 3,
      solution: "- P buys 2 and T buys 10. Then Q, R and S buy 4, 6 and 8 in that order: Q 4, R 6, S 8.\n- In 5 rounds: P 10, Q 20, R 30, S 40, T 50. Total 150.\n- Shared equally: 150 ÷ 5 = 30 each.\n" +
        "- Change: P +20, Q +10, R 0, S −10, T −20.\nSo, Q ends up with exactly 10 more mangoes than he bought.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A garden has 360 plants in 12 equal rows. The plants are moved into a new arrangement of equal rows, using all the plants.\n\nWhich of these can NEVER be the number of plants in a row?",
      options: ["24", "40", "48", "45"], answer: 2,
      solution: "The number in each row must divide 360 exactly.\n- 360 ÷ 24 = 15 rows ✓\n- 360 ÷ 48 = 7 rows with 24 plants left over ✗\n- 360 ÷ 40 = 9 rows ✓\n- 360 ÷ 45 = 8 rows ✓\nSo, a row can never have 48 plants.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is the SMALLEST number bigger than 1 that leaves a remainder of 1 when it is divided by 2, by 3, by 4, by 5 and by 6?",
      options: ["31", "61", "121", "59"], answer: 1,
      solution: "The number minus 1 must divide exactly by 2, 3, 4, 5 and 6.\n- The smallest such number is the smallest common multiple: it must be a multiple of 4, 3 and 5 → 60 (which is also a multiple of 2 and 6).\n" +
        "- So, the number is 60 + 1 = 61.\nCheck: 61 = 2 × 30 + 1 = 3 × 20 + 1 = 4 × 15 + 1 = 5 × 12 + 1 = 6 × 10 + 1 ✓\n(31 − 1 = 30 is not a multiple of 4.)\nSo, the answer is 61.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many numbers from 1 to 100 can be divided exactly by BOTH 4 and 6?",
      options: ["8", "16", "4", "12"], answer: 0,
      solution: "A number divisible by both 4 and 6 must be a multiple of 12 (the smallest number that both divide).\n- Multiples of 12 up to 100: 12, 24, 36, 48, 60, 72, 84, 96 → 8 numbers\n" +
        "(Multiplying 4 × 6 = 24 gives only the multiples of 24, which misses 12, 36, 60 and 84.)\nSo, 8 numbers.",
    },
    {
      for: "P", skill: "ALGORITHMIC",
      stem: "Four strips each have the same five symbols in different orders. Each strip may stay where it is, or slide ONE column to the left or ONE column to the right.\n\nWhich symbol can be lined up in the SAME column on all four strips?",
      fig: cellTable([["★", "●", "▲", "■", "♥"], ["●", "▲", "★", "♥", "■"], ["■", "★", "♥", "●", "▲"], ["▲", "■", "♥", "★", "●"]], 36),
      options: ["★", "●", "■", "♥"], answer: 3,
      solution: "Write down the column of each symbol in the four strips (columns 1 to 5). Each strip can move by at most 1, so a symbol can be lined up only if its columns differ by 2 or less.\n" +
        "- ★: 1, 3, 2, 4 → differ by 3 ✗\n- ●: 2, 1, 4, 5 → differ by 4 ✗\n- ▲: 3, 2, 5, 1 → differ by 4 ✗\n- ■: 4, 5, 1, 2 → differ by 4 ✗\n- ♥: 5, 4, 3, 3 → differ by 2 ✓\n" +
        "To line up ♥ in column 4: move strip 1 one step left, keep strip 2, and move strips 3 and 4 one step right.\nSo, ♥ can be lined up.",
    },
  ],
  14: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "In a test, a CORRECT answer gets 4 marks, a WRONG answer loses 2 marks, and a question left out gets 0. The table shows John's results, with some values missing.\n\nHow many questions did John answer CORRECTLY in the three tests altogether?",
      fig: dataTable([["Test", "Correct", "Wrong", "Attempted", "Score"], ["Maths", "9", "?", "?", "26"], ["Science", "?", "3", "?", "42"], ["English", "?", "?", "20", "50"]]),
      options: ["33", "36", "39", "49"], answer: 1,
      solution: "Find the missing numbers in each row.\n- Maths: 9 correct = 36 marks. The score is 26, so 10 marks were lost: 10 ÷ 2 = 5 wrong.\n- Science: 3 wrong lose 6 marks, so correct answers gave 42 + 6 = 48 marks: 48 ÷ 4 = 12 correct.\n" +
        "- English: 20 attempted. If all were correct: 80 marks. Each wrong answer changes +4 into −2, a loss of 6. 80 − 50 = 30, and 30 ÷ 6 = 5 wrong, so 15 correct. Check: 15 × 4 − 5 × 2 = 60 − 10 = 50 ✓\n" +
        "Total correct: 9 + 12 + 15 = 36\n(49 is the number of questions attempted: 14 + 15 + 20.)\nSo, John answered 36 questions correctly.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "The table shows the marks of A, B and C in six subjects.\n\nIn how many subjects is C's mark strictly BETWEEN A's and B's marks (in either order)?",
      fig: dataTable([["Subject", "A", "B", "C"], ["English", "72", "65", "70"], ["Maths", "80", "88", "84"], ["Science", "55", "60", "66"], ["Hindi", "90", "78", "78"], ["EVS", "64", "70", "58"], ["Art", "85", "75", "80"]]),
      options: ["2", "4", "5", "3"], answer: 3,
      solution: "Check each subject: C must be more than the smaller mark and less than the bigger mark.\n- English: 65 < 70 < 72 ✓\n- Maths: 80 < 84 < 88 ✓ (here B is higher than A)\n- Science: C (66) is the highest ✗\n" +
        "- Hindi: C (78) is EQUAL to B, not strictly between ✗\n- EVS: C (58) is the lowest ✗\n- Art: 75 < 80 < 85 ✓\nSo, C is between the other two in 3 subjects.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Each shop sells three of these five fruits: apples, bananas, mangoes, grapes and pears. Each shop DISPLAYS the two fruits it does NOT sell.\n- Shop A displays apples and grapes.\n- Shop B displays mangoes and apples.\n- Shop C displays bananas and grapes.\n\nWhich fruit can be bought ONLY in shop C?",
      options: ["Mangoes", "Pears", "Apples", "Grapes"], answer: 2,
      solution: "A shop sells the three fruits it does NOT display.\n- Shop A sells bananas, mangoes and pears.\n- Shop B sells bananas, grapes and pears.\n- Shop C sells apples, mangoes and pears.\n" +
        "- Apples: sold only in C ✓\n- Mangoes: A and C\n- Pears: all three shops\n- Grapes: only in B, not in C\n(Apples are on show in shops A and B, which is exactly why they cannot be bought there.)\nSo, apples can be bought only in shop C.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "A shop's sales for the first five months are shown. The same pattern continues.\n\nHow many units are sold in the first 8 months altogether?",
      fig: dataTable([["Month", "1", "2", "3", "4", "5"], ["Units sold", "12", "15", "21", "30", "42"]]),
      options: ["252", "396", "330", "348"], answer: 3,
      solution: "Look at how much the sales grow each month: 15 − 12 = 3, 21 − 15 = 6, 30 − 21 = 9, 42 − 30 = 12. The growth goes up by 3 each time.\n" +
        "- Month 6: 42 + 15 = 57\n- Month 7: 57 + 18 = 75\n- Month 8: 75 + 21 = 96\n" +
        "Total: 12 + 15 + 21 + 30 + 42 + 57 + 75 + 96 = 348\n(252 adds only the first 7 months.)\nSo, 348 units are sold in 8 months.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Pranav has 12 pencils, Sheetal 15, Tarun 9, Sanjay 20 and Meenakshi 16. Two of them put their pencils together.\n\nHow many DIFFERENT pairs can share their pencils equally among 7 children, with none left over?",
      options: ["3", "1", "2", "4"], answer: 0,
      solution: "The pair's total must be a multiple of 7 (7, 14, 21, 28, 35, ...). Check all 10 pairs:\n" +
        "- Pranav + Tarun = 21 ✓\n- Pranav + Meenakshi = 28 ✓\n- Sheetal + Sanjay = 35 ✓\n" +
        "- The others: 27, 32, 24, 31, 29, 25, 36 are not multiples of 7.\nSo, 3 different pairs can share their pencils equally among 7 children.",
    },
    {
      for: 6, skill: "EVALUATION",
      stem: "The table shows the marks of five friends in four subjects.\n\nWho has the LOWEST total marks?",
      fig: dataTable([["Friend", "English", "Maths", "Science", "Hindi"], ["A", "70", "65", "75", "67"], ["B", "72", "80", "88", "62"], ["C", "80", "73", "60", "85"], ["D", "90", "57", "85", "82"], ["E", "68", "91", "79", "70"]]),
      options: ["B", "C", "A", "D"], answer: 2,
      solution: "Add each friend's marks.\n- A: 70 + 65 + 75 + 67 = 277\n- B: 72 + 80 + 88 + 62 = 302\n- C: 80 + 73 + 60 + 85 = 298\n- D: 90 + 57 + 85 + 82 = 314\n- E: 68 + 91 + 79 + 70 = 308\n" +
        "A has the lowest total, even though A is NOT the lowest in any single subject (the lowest marks are E 68, D 57, C 60 and B 62).\nSo, A has the lowest total.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Asha was NOT born on a Tuesday, Thursday or Saturday. Bilal was NOT born on a Monday, Wednesday or Sunday. Asha and Bilal were born on the same day of the week. Chetan was born 3 days of the week after them.\n\nOn which day was Chetan born?",
      options: ["Tuesday", "Monday", "Sunday", "Thursday"], answer: 1,
      solution: "- Asha could be born on Sunday, Monday, Wednesday or Friday.\n- Bilal could be born on Tuesday, Thursday, Friday or Saturday.\n- The only day in both lists is Friday.\n" +
        "- 3 days after Friday: Saturday, Sunday, Monday.\nSo, Chetan was born on a Monday.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "In a survey, people said whether they like cricket, chess, both or neither.\n\nHow many people (men and women together) like ONLY chess?",
      fig: dataTable([["Group", "People asked", "Like cricket", "Like chess", "Like neither"], ["Men", "50", "32", "20", "8"], ["Women", "45", "25", "22", "6"]]),
      options: ["24", "42", "18", "14"], answer: 0,
      solution: "First find how many like BOTH games in each group.\n- Men: 50 − 8 = 42 like at least one game. Cricket + chess = 32 + 20 = 52, so 52 − 42 = 10 men like both.\n- Women: 45 − 6 = 39 like at least one. 25 + 22 = 47, so 47 − 39 = 8 women like both.\n" +
        "Only chess = chess − both:\n- Men: 20 − 10 = 10\n- Women: 22 − 8 = 14\nTotal: 10 + 14 = 24\n(42 adds everyone who likes chess, including those who also like cricket.)\nSo, 24 people like only chess.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Five buildings are shown, with their floors.\n- The tallest building does not allow dogs.\n- The second tallest does not allow cats.\n- The shortest does not allow rabbits.\n- The second shortest does not allow birds.\nSam has a cat and a rabbit.\n\nIn how many buildings can Sam live?",
      fig: stepBars([["A", 0, 6], ["B", 0, 9], ["C", 0, 5], ["D", 0, 10], ["E", 0, 7]], 14, "#a5b4fc"),
      options: ["2", "1", "4", "3"], answer: 3,
      solution: "Count the floors: A 6, B 9, C 5, D 10, E 7.\n- Tallest: D → no dogs\n- Second tallest: B → no cats ✗ for Sam\n- Shortest: C → no rabbits ✗ for Sam\n- Second shortest: A → no birds\n- E has no rule.\n" +
        "Sam has no dog or bird, so D, A and E are fine for him.\nSo, Sam can live in 3 buildings.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A rabbit, a snake, a monkey and a frog are named Jack, John, Joe and Jude (one name each).\n- Joe is neither the frog nor the monkey.\n- Jack is either the snake or the frog.\n- John is neither the snake nor the monkey.\n- Jude is not the rabbit.\n\nWhich animal's name can be found for SURE, and what is it?",
      options: ["The rabbit is John", "The snake is Jack", "The monkey is Jude", "The frog is John"], answer: 2,
      solution: "Find who can be the monkey.\n- Joe is not the monkey.\n- Jack is the snake or the frog, so not the monkey.\n- John is not the monkey.\n- So, the monkey must be Jude ✓\n" +
        "The rest is not fixed: (rabbit John, snake Joe, frog Jack) and (rabbit Joe, snake Jack, frog John) both fit all the clues, so options a, c and d are not sure.\nSo, the monkey is Jude.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Riya's total marks in 5 tests are 80. After her 6th test, her marks could be shared equally as 17 marks for each test.\n\nHow many marks did she get in the 6th test?",
      options: ["17", "22", "18", "21"], answer: 1,
      solution: "- After 6 tests, 17 marks for each test means a total of 6 × 17 = 102 marks.\n- Before the 6th test the total was 80.\n- 6th test: 102 − 80 = 22 marks.\nSo, she got 22 marks in the 6th test.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "In a pictograph, one ★ stands for 4 children. Half a ★ stands for 2 children. The \"Cricket\" row shows 6 whole stars and a half star.\n\nHow many children chose cricket?",
      options: ["24", "6", "28", "26"], answer: 3,
      solution: "- 6 whole stars: 6 × 4 = 24 children\n- Half a star: 2 children\n- Total: 24 + 2 = 26\nSo, 26 children chose cricket.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "In this 4 × 4 grid, every ROW and every COLUMN must have exactly 2 circles. A cross (×) means that square has no circle.\n\nWhich option correctly completes rows 3 and 4?",
      fig: cellTable([["●", "●", "", ""], ["", "●", "", "●"], ["×", "", "", ""], ["", "", "", ""]], 34, (r) => (r >= 2 ? "#eef0ff" : "#fff")),
      options: [cellTable([["", "", "●", "●"], ["●", "", "●", ""]], 26), cellTable([["●", "", "●", ""], ["", "", "●", "●"]], 26), cellTable([["", "●", "●", ""], ["●", "", "", "●"]], 26), cellTable([["", "", "●", "●"], ["", "", "●", "●"]], 26)], optHtml: true, answer: 0,
      solution: "Count the circles still needed in each column.\n- Column 1: has 1 → needs 1 more\n- Column 2: has 2 → needs 0\n- Column 3: has 0 → needs 2, so BOTH rows 3 and 4 have a circle in column 3\n- Column 4: has 1 → needs 1 more\n" +
        "Row 3 has a cross in column 1, so its second circle must be in column 4. Then row 4's second circle is in column 1.\n- Option b puts a circle on the cross, option c adds a third circle to column 2, and option d gives column 4 three circles.\nSo, option a completes the grid.",
    },
  ],
};

// Drawing helpers shared with later classes.
export { INK, svg, ln, txt, dot, netFig, triGrid, cellsFig, cellTable, dataTable, pgrid, cellsOf, mapCells, key, foldSheet, glyph, stepBars, symbolBars, roadMap, maze, dotLines, antWalk, hiddenLines, letterBlocks, wshape, balance, shapeEq, arrowCell, digitCircles, numCards, wall, pie, frac, edgeShape, LC };
export type { Cells };
