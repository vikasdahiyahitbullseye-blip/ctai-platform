// Class 6: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, grid, shape, circ, sq, tri, type Shape } from "./draw";
import { INK, svg, txt, cellTable, pie, dataTable } from "./c4";

// ---------- Chapter 1 helpers ----------
const lab = (fig: string, t: string) => `<div style="text-align:center">${fig}<div style="font-size:12px;font-weight:700;margin-top:3px">${t}</div></div>`;
/** Term n of a block pyramid: rows of 1, 3, 5, … blocks. */
const pyr = (n: number, s = 14) => grid(Array.from({ length: n }, (_, i) => Array.from({ length: 2 * n - 1 }, (_, j) => (Math.abs(j - (n - 1)) <= i ? "#fbbf24" : null))), s);
/** Term n: an (n+2) × (n+2) square with a grey border and white inside. */
const frame1 = (n: number, s = 14) => grid(Array.from({ length: n + 2 }, (_, i) => Array.from({ length: n + 2 }, (_, j) => (i === 0 || j === 0 || i === n + 1 || j === n + 1 ? "#6b7280" : "#fff"))), s);
/** Term n of the T pattern: a top row of 2n+1 circles and a stem of n+1 circles. */
const tee = (n: number) => {
  const d = 16, w = (2 * n + 1) * d + 4, h = (n + 2) * d + 4, cx = 2 + n * d + d / 2;
  let o = "";
  for (let i = 0; i < 2 * n + 1; i++) o += `<circle cx="${2 + i * d + d / 2}" cy="${2 + d / 2}" r="6.5" fill="#93c5fd" stroke="${INK}" stroke-width="1.4"/>`;
  for (let k = 1; k <= n + 1; k++) o += `<circle cx="${cx}" cy="${2 + k * d + d / 2}" r="6.5" fill="#93c5fd" stroke="${INK}" stroke-width="1.4"/>`;
  return svg(w, h, o);
};
const g2 = (a: (number | string)[]) => cellTable([[String(a[0]), String(a[1])], [String(a[2]), String(a[3])]], 30);
const csc = (t: number | string, m: number | string, b: number | string) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${circ(t)}${sq(m)}${circ(b)}</div>`;
const QM = `<span class="hsq" style="width:44px;height:44px">?</span>`;
const SH1: Record<string, [Shape, string]> = { T: ["triangle", "#ef4444"], S: ["square", "#2563eb"], C: ["circle", "#f97316"], D: ["diamond", "#16a34a"], P: ["pentagon", "#7c3aed"], H: ["hexagon", "#ca8a04"] };
const shotBoxes = (boxes: string[]) => row(boxes.map((b, i) => lab(`<div style="border:2px solid ${INK};border-radius:8px;padding:6px;display:flex;gap:4px;min-height:34px;align-items:center">${[...b].map((k) => shape(SH1[k][0], { fill: true, colour: SH1[k][1], size: 26 })).join("")}</div>`, `Box ${"ABCD"[i]}`)), 10);

// ---------- Chapter 2 helpers ----------
const DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
/** A round table with eight seats and a compass. */
const table2 = () => svg(220, 200, `<circle cx="100" cy="100" r="52" fill="#fde68a" stroke="${INK}" stroke-width="2"/>` +
  DIRS.map((d, i) => { const a = (i * Math.PI) / 4, x = 100 + 72 * Math.sin(a), y = 100 - 72 * Math.cos(a), tx = 100 + 38 * Math.sin(a), ty = 100 - 38 * Math.cos(a);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="#bfdbfe" stroke="${INK}" stroke-width="1.5"/>${txt(tx, ty + 4, d, 'font-size="11"')}`; }).join("") +
  `<line x1="196" y1="48" x2="196" y2="14" stroke="${INK}" stroke-width="2"/><path d="M190,22 L196,10 L202,22 Z" fill="${INK}"/>${txt(196, 62, "N")}`);
/** A regular hexagon of six triangles with the given colours, clockwise from the top. */
const hexColour = (cols: string[]) => svg(130, 120, cols.map((c, i) => {
  const P = (k: number) => [65 + 55 * Math.cos(((k * 60 - 120) * Math.PI) / 180), 60 + 55 * Math.sin(((k * 60 - 120) * Math.PI) / 180)].map((v) => v.toFixed(1)).join(",");
  return `<polygon points="65,60 ${P(i)} ${P(i + 1)}" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
}).join(""));
/** A clock showing h:m, with the smaller angle between its hands shaded. */
const clock2 = (h: number, m: number) => {
  const r = 34, c = 38, hA = (h % 12) * 30 + m / 2, mA = m * 6, pt = (a: number, l: number) => [c + l * Math.sin((a * Math.PI) / 180), c - l * Math.cos((a * Math.PI) / 180)];
  let [a1, a2] = [Math.min(hA, mA), Math.max(hA, mA)];
  if (a2 - a1 > 180) [a1, a2] = [a2, a1 + 360];
  const [x1, y1] = pt(a1, r), [x2, y2] = pt(a2, r), [hx, hy] = pt(hA, 20), [mx, my] = pt(mA, 29);
  const ticks = Array.from({ length: 12 }, (_, i) => { const [p, q] = pt(i * 30, r - 5), [u, v] = pt(i * 30, r); return `<line x1="${p.toFixed(1)}" y1="${q.toFixed(1)}" x2="${u.toFixed(1)}" y2="${v.toFixed(1)}" stroke="${INK}" stroke-width="${i % 3 ? 1 : 2.2}"/>`; }).join("");
  return svg(76, 76, `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${c} ${c} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#fca5a5"/>` + ticks +
    `<line x1="${c}" y1="${c}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="2.5" fill="${INK}"/>`);
};
/** Segment PQ with eight equally spaced points; only P and Q are named. */
const seg2 = () => svg(330, 44, `<line x1="15" y1="20" x2="315" y2="20" stroke="${INK}" stroke-width="2.5"/>` + Array.from({ length: 8 }, (_, i) => `<circle cx="${15 + i * (300 / 7)}" cy="20" r="4.5" fill="${INK}"/>`).join("") + txt(15, 40, "P") + txt(315, 40, "Q"));

// ---------- Chapter 3 helpers ----------
const W3 = (t: string | number) => `<span style="color:#fff">${t}</span>`;
/** A grid where digits mark black squares and "." marks white squares (optionally with a number). */
const coinGrid = (rows: string[]) => cellTable(rows.map((r) => [...r].map((k) => (k === "." ? "" : W3(k)))), 40, (r, c) => (rows[r][c] === "." ? "#fff" : "#1f2340"));
/** A number triangle on top of two circles. */
const numTri = (top: string | number, a: string | number, b: string | number) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${tri(top)}${row([circ(a), circ(b)], 8)}</div>`;
const arrowRow = (items: string[]) => row(items.map((k) => (k === "→" ? `<span style="font-size:22px;font-weight:800">→</span>` : sq(k))), 4);
/** Seven numbered dots placed on a circle (no three dots in a straight line). */
const dots3 = (nums: number[]) => svg(210, 210, nums.map((n, i) => { const a = (2 * Math.PI * i) / nums.length, x = 105 + 75 * Math.sin(a), y = 105 - 75 * Math.cos(a);
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${INK}"/>${txt(105 + 92 * Math.sin(a), 110 - 92 * Math.cos(a), n, 'font-size="15"')}`; }).join(""));
const G3 = [[5, 2, 9], [7, 3, 6], [1, 8, 4]];
const pick3 = (cells: [number, number][], s = 30) => cellTable(G3.map((r) => r.map(String)), s, (r, c) => (cells.some(([a, b]) => a === r && b === c) ? "#fbbf24" : "#fff"));
const SH3: [Shape, string][] = [["star", "#ca8a04"], ["square", "#2563eb"], ["triangle", "#ef4444"], ["circle", "#f97316"], ["hexagon", "#7c3aed"]];

// ---------- Chapter 4 helpers ----------
/** Tally marks for n, in bundles of five. */
const tally = (n: number) => {
  const g = Math.floor(n / 5), r = n % 5, w = g * 46 + r * 9 + 6;
  let o = "";
  for (let i = 0; i < g; i++) { const x = 4 + i * 46; for (let k = 0; k < 4; k++) o += `<line x1="${x + k * 9}" y1="4" x2="${x + k * 9}" y2="30" stroke="${INK}" stroke-width="2.2"/>`; o += `<line x1="${x - 3}" y1="26" x2="${x + 30}" y2="8" stroke="${INK}" stroke-width="2.2"/>`; }
  for (let k = 0; k < r; k++) { const x = 4 + g * 46 + k * 9; o += `<line x1="${x}" y1="4" x2="${x}" y2="30" stroke="${INK}" stroke-width="2.2"/>`; }
  return svg(Math.max(w, 10), 34, o);
};
const BAR = ["#3b82f6", "#f97316", "#16a34a", "#a855f7", "#ef4444", "#eab308"];
/** A small bar chart without axes (for pattern questions). */
const miniBars = (v: number[], u = 10) => svg(v.length * 20 + 8, 6 * u + 6, `<line x1="2" y1="${6 * u + 3}" x2="${v.length * 20 + 6}" y2="${6 * u + 3}" stroke="${INK}" stroke-width="2"/>` +
  v.map((h, i) => `<rect x="${6 + i * 20}" y="${6 * u + 3 - h * u}" width="14" height="${h * u}" fill="${BAR[i]}" stroke="${INK}" stroke-width="1.2"/>`).join(""));
/** A bar chart with a value axis. labels may be empty strings. */
const barChart = (labels: string[], v: number[], max: number, step: number, title = "", bw = 30) => {
  const H = 170, L = 38, gap = 18, W = L + v.length * (bw + gap) + 10, y = (x: number) => 10 + H - (x / max) * H;
  let o = "";
  for (let t = 0; t <= max; t += step) o += `<line x1="${L}" y1="${y(t)}" x2="${W - 4}" y2="${y(t)}" stroke="#cbd5e1" stroke-width="1"/>${txt(L - 14, y(t) + 4, t, 'font-size="10" font-weight="600"')}`;
  o += v.map((h, i) => `<rect x="${L + 10 + i * (bw + gap)}" y="${y(h)}" width="${bw}" height="${y(0) - y(h)}" fill="${BAR[i % 6]}" stroke="${INK}" stroke-width="1.2"/>` + (labels[i] ? txt(L + 10 + i * (bw + gap) + bw / 2, y(0) + 15, labels[i], 'font-size="10"') : "")).join("");
  o += `<line x1="${L}" y1="10" x2="${L}" y2="${y(0)}" stroke="${INK}" stroke-width="2"/><line x1="${L}" y1="${y(0)}" x2="${W - 4}" y2="${y(0)}" stroke="${INK}" stroke-width="2"/>`;
  return `<div style="text-align:center">${svg(W, H + 32, o)}${title ? `<div style="font-size:11px;font-weight:700">${title}</div>` : ""}</div>`;
};
/** One pictograph symbol: q quarters (1 to 4) of a circle. */
const sym4 = (q: number) => {
  if (q === 4) return svg(26, 26, `<circle cx="13" cy="13" r="11" fill="#38bdf8" stroke="${INK}" stroke-width="1.5"/>`);
  const a = (q * Math.PI) / 2, x = 13 + 11 * Math.sin(a), y = 13 - 11 * Math.cos(a);
  return svg(26, 26, `<path d="M13 13 L13 2 A11 11 0 ${q > 2 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="#38bdf8" stroke="${INK}" stroke-width="1.5"/>`);
};
/** A pictograph: rows of [label, number of quarter-symbols]. */
const picto4 = (rows: [string, number][], key: string) => `<div style="display:inline-block"><table class="htab" style="font-size:13px">${rows.map(([l, q]) => `<tr><td class="b" style="min-width:90px">${l}</td><td style="text-align:left">${row([...Array(Math.floor(q / 4)).fill(4), ...(q % 4 ? [q % 4] : [])].map(sym4), 3)}</td></tr>`).join("")}</table><div style="font-size:12px;font-weight:700;margin-top:4px;display:flex;align-items:center;gap:4px;justify-content:center">${sym4(4)} = ${key}</div></div>`;
/** The circle grid for the Thinking Spot: values by cell ("" for empty), and connected pairs. */
const circGrid4 = (vals: string[][], edges: [number, number, number, number][]) => svg(190, 190, edges.map(([a, b, c, d]) => `<line x1="${35 + b * 60}" y1="${35 + a * 60}" x2="${35 + d * 60}" y2="${35 + c * 60}" stroke="${INK}" stroke-width="3"/>`).join("") +
  vals.flatMap((r, i) => r.map((v, j) => `<circle cx="${35 + j * 60}" cy="${35 + i * 60}" r="19" fill="${/[AB]/.test(v) ? "#fde68a" : "#fff"}" stroke="${INK}" stroke-width="2"/>${txt(35 + j * 60, 41 + i * 60, v, 'font-size="16"')}`)).join(""));

// ---------- Chapter 5 helpers ----------
/** n numbered points on a circle; optional jump path from point 1 with the given step. */
const ring5 = (n: number, step = 0) => {
  const c = 100, r = 78, P = (k: number) => [c + r * Math.sin((2 * Math.PI * (k - 1)) / n), c - r * Math.cos((2 * Math.PI * (k - 1)) / n)];
  let path = "";
  if (step) { let k = 1; do { const nx = ((k - 1 + step) % n) + 1; const [x1, y1] = P(k), [x2, y2] = P(nx); path += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ef4444" stroke-width="2"/>`; k = nx; } while (k !== 1); }
  return svg(200, 200, `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>` + path + Array.from({ length: n }, (_, i) => { const [x, y] = P(i + 1), tx = c + (r + 13) * Math.sin((2 * Math.PI * i) / n), ty = c - (r + 13) * Math.cos((2 * Math.PI * i) / n);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="${INK}"/>${txt(tx, ty + 4, i + 1, 'font-size="10"')}`; }).join(""));
};

// ---------- Chapter 6 helpers ----------
const sqDiv6 = () => svg(170, 186, `<g transform="translate(5 5) scale(20)" stroke="${INK}" stroke-width="0.08" stroke-linejoin="round">` +
  `<rect x="0" y="0" width="4" height="4" fill="#ef4444"/><rect x="0" y="4" width="4" height="4" fill="#22c55e"/>` +
  `<polygon points="8,0 4,4 8,8" fill="#3b82f6"/><polygon points="4,0 8,0 4,4" fill="#facc15"/><polygon points="4,4 8,8 4,8" fill="#a855f7"/></g>` +
  txt(85, 183, "8 cm", 'font-size="11"'));
const lay6 = (cells: string[], label: string) => lab(grid([[cells[0], cells[1]], [cells[2], cells[3]]].map((r) => r.map((k) => (k === "G" ? "#9ca3af" : "#fff"))), 30), label);
const RECT7 = (body: string, cap: string) => lab(svg(130, 70, `<g transform="translate(5 5)">${body}<rect x="0" y="0" width="120" height="60" fill="none" stroke="${INK}" stroke-width="2"/></g>`), cap);
const LAND: Record<string, string> = { G: "#86efac", B: "#93c5fd", P: "#d8b4fe" };
const land9 = (rows: string[]) => grid(rows.map((r) => [...r].map((k) => LAND[k])), 26);
const poly6 = (rows: string[], s = 16) => grid(rows.map((r) => [...r].map((k) => (k === "X" ? "#fbbf24" : null))), s);
const PIECE: Record<string, string[]> = { L: ["X.", "X.", "XX"], T: ["XXX", ".X."], S: [".XX", "XX."], O: ["XX", "XX"], P5: ["XX", "XX", "X."], V: ["X.", "XX"] };
const pieces10 = (ks: string[]) => row(ks.map((k) => poly6(PIECE[k], 14)), 8);

// ---------- Chapter 7 helpers ----------
const shGrid7 = (R: number, C: number, sh: number[]) => grid(Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => (sh.includes(r * C + c) ? "#f97316" : "#fff"))), 18);
/** A bar split into n equal pieces. */
const bar7 = (n: number, col: string, label: string) => lab(svg(244, 30, Array.from({ length: n }, (_, i) => `<rect x="${2 + (i * 240) / n}" y="2" width="${240 / n}" height="26" fill="${col}" stroke="${INK}" stroke-width="1.5"/>`).join("")), label);

// ---------- Chapter 8 helpers ----------
/** Grid lines of an R × C grid of squares; removed lists segments ["h"|"v", row, col] to leave out. */
const segGrid = (R: number, C: number, removed: [string, number, number][] = [], s = 34, col = INK) => {
  const off = (k: string, r: number, c: number) => removed.some(([a, b, d]) => a === k && b === r && d === c);
  let o = "";
  for (let r = 0; r <= R; r++) for (let c = 0; c < C; c++) if (!off("h", r, c)) o += `<line x1="${4 + c * s}" y1="${4 + r * s}" x2="${4 + (c + 1) * s}" y2="${4 + r * s}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
  for (let r = 0; r < R; r++) for (let c = 0; c <= C; c++) if (!off("v", r, c)) o += `<line x1="${4 + c * s}" y1="${4 + r * s}" x2="${4 + c * s}" y2="${4 + (r + 1) * s}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
  return svg(C * s + 8, R * s + 8, o);
};
const digits8 = (g: string[][]) => cellTable(g, 34);
const PAT8: Record<string, string> = { "1": `<span style="color:#ef4444;font-size:24px">●</span>`, "2": `<span style="color:#2563eb;font-size:22px">▲</span>`, "3": `<span style="color:#16a34a;font-size:24px">■</span>`, ".": "" };
const patGrid8 = (rows: string[]) => cellTable(rows.map((r) => [...r].map((k) => PAT8[k])), 34);
const unionJack = () => svg(150, 150, `<rect x="5" y="5" width="140" height="140" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` +
  [[5, 5, 145, 145], [145, 5, 5, 145], [75, 5, 75, 145], [5, 75, 145, 75]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${INK}" stroke-width="2.5"/>`).join(""));
const stair8 = () => { const s = 26; let o = ""; for (let i = 0; i < 4; i++) for (let j = 0; j <= i; j++) o += `<rect x="${4 + j * s}" y="${4 + i * s}" width="${s}" height="${s}" fill="#fff" stroke="#b45309" stroke-width="3"/>`; return svg(4 * s + 8, 4 * s + 8, o); };

// ---------- Chapter 9 helpers ----------
const SP9: Record<string, string> = {
  square: "8,8 32,8 32,32 8,32", tri: "20,5 36,33 4,33", hex: "12,6 28,6 36,20 28,34 12,34 4,20", rect: "3,12 37,12 37,28 3,28",
  plus: "15,4 25,4 25,15 36,15 36,25 25,25 25,36 15,36 15,25 4,25 4,15 15,15", star: "20,3 24,15 37,15 27,23 31,36 20,28 9,36 13,23 3,15 16,15",
  pent: "20,4 36,16 30,35 10,35 4,16", para: "12,10 37,10 28,30 3,30", rtri: "6,6 6,34 36,34", arrow: "4,15 24,15 24,6 37,20 24,34 24,25 4,25",
};
const sh9 = (k: string, col = "#1f2340") => svg(40, 40, k === "circle" ? `<circle cx="20" cy="20" r="14" fill="${col}"/>` : `<polygon points="${SP9[k]}" fill="${col}" stroke-linejoin="round"/>`);
const card9 = (cells: string[][]) => cellTable(cells, 46);
const holes9 = (holes: [number, number][], fold = false) => { const s = 28; let o = `<rect x="2" y="2" width="${4 * s}" height="${4 * s}" fill="#e2e8f0" stroke="${INK}" stroke-width="2"/>`;
  if (fold) o += `<line x1="${2 + 2 * s}" y1="2" x2="${2 + 2 * s}" y2="${2 + 4 * s}" stroke="${INK}" stroke-dasharray="4 3"/><line x1="2" y1="${2 + 2 * s}" x2="${2 + 4 * s}" y2="${2 + 2 * s}" stroke="${INK}" stroke-dasharray="4 3"/>`;
  o += holes.map(([r, c]) => `<circle cx="${2 + c * s + s / 2}" cy="${2 + r * s + s / 2}" r="7" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`).join(""); return svg(4 * s + 4, 4 * s + 4, o); };
const g3x3 = (cs: [number, number][]) => grid(Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => (cs.some(([a, b]) => a === r && b === c) ? "#7c3aed" : "#fff"))), 20);
const quarter9 = () => { const s = 22; let o = ""; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) o += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="${[[0, 2], [1, 0], [1, 1], [2, 1], [2, 2]].some(([a, b]) => a === r && b === c) ? "#0ea5e9" : "#fff"}" stroke="#94a3b8"/>`;
  o += `<line x1="${2 + 3 * s}" y1="0" x2="${2 + 3 * s}" y2="${4 + 6 * s}" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 4"/><line x1="0" y1="${2 + 3 * s}" x2="${4 + 6 * s}" y2="${2 + 3 * s}" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 4"/>`; return svg(6 * s + 4, 6 * s + 4, o); };
/** A regular hexagon with three cutting lines. */
const hex9 = () => { const V = (k: number) => [100 + 80 * Math.cos((Math.PI / 3) * k), 95 + 80 * Math.sin((Math.PI / 3) * k)], M = (k: number) => { const [a, b] = V(k), [c, d] = V(k + 1); return [(a + c) / 2, (b + d) / 2]; };
  const L = (p: number[], q: number[], col: string, l1: string, l2: string) => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${col}" stroke-width="2" stroke-dasharray="5 3"/>${txt(p[0] + (p[0] - 100) * 0.14, p[1] + (p[1] - 95) * 0.14 + 4, l1, `fill="${col}"`)}${txt(q[0] + (q[0] - 100) * 0.14, q[1] + (q[1] - 95) * 0.14 + 4, l2, `fill="${col}"`)}`;
  return svg(200, 190, `<polygon points="${[0, 1, 2, 3, 4, 5].map((k) => V(k).map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="#fef3c7" stroke="${INK}" stroke-width="2.5"/>` +
    L(V(1), V(4), "#2563eb", "C", "D") + L(M(0), M(3), "#dc2626", "E", "F") + L(V(2), M(5), "#16a34a", "A", "B")); };
/** A shape with a dashed line through it. */
const dash9 = (pts: string, line: number[], n: number) => lab(svg(90, 80, `<polygon points="${pts}" fill="#dbeafe" stroke="${INK}" stroke-width="2"/><line x1="${line[0]}" y1="${line[1]}" x2="${line[2]}" y2="${line[3]}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>`), String(n));
const pentPts = (() => { const p = [0, 1, 2, 3, 4].map((k) => [45 + 34 * Math.sin((2 * Math.PI * k) / 5), 42 - 34 * Math.cos((2 * Math.PI * k) / 5)]); return { pts: p.map((v) => v.map((x) => x.toFixed(1)).join(",")).join(" "), mid: [(p[2][0] + p[3][0]) / 2, (p[2][1] + p[3][1]) / 2] }; })();
const symGrid10 = () => { const s = 34, sh = [[0, 1], [1, 0], [1, 1], [2, 3], [3, 2]], lb: Record<string, [number, number]> = { P: [0, 2], Q: [2, 2], R: [3, 1], S: [1, 3] }; let o = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) o += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="${sh.some(([a, b]) => a === r && b === c) ? "#6b7280" : "#fff"}" stroke="${INK}" stroke-width="1.5"/>`;
  o += Object.entries(lb).map(([k, [r, c]]) => txt(2 + c * s + s / 2, 2 + r * s + s / 2 + 5, k, 'font-size="16"')).join(""); return svg(4 * s + 4, 4 * s + 4, o); };

// ---------- Chapter 10 helpers ----------
const numLine10 = () => { const vals = ["−20", "−17", "−13", "−8", "−2", "?", "?", "?", "?"]; let o = `<line x1="10" y1="30" x2="430" y2="30" stroke="${INK}" stroke-width="2"/>`;
  vals.forEach((v, i) => { const x = 25 + i * 50; o += `<line x1="${x}" y1="22" x2="${x}" y2="38" stroke="${INK}" stroke-width="2"/>${txt(x, 58, v)}${txt(x, 14, "P" + (i + 1), 'font-size="10" fill="#64748b"')}`; }); return svg(440, 66, o); };
const box10 = () => `<div style="border:2px solid ${INK};border-radius:8px;padding:8px;display:inline-flex;flex-wrap:wrap;gap:4px;max-width:330px;justify-content:center">${[...Array(7).fill("square"), ...Array(9).fill("triangle"), ...Array(4).fill("circle")].map((k) => shape(k as Shape, { fill: true, size: 26, colour: k === "square" ? "#16a34a" : k === "triangle" ? "#dc2626" : "#2563eb" })).join("")}</div>`;
/** A two-level logic machine: two small machines feed a final machine. */
const machine10 = () => { const bx = (x: number, y: number, t: string, c: string) => `<rect x="${x}" y="${y}" width="96" height="34" rx="6" fill="${c}" stroke="${INK}" stroke-width="2"/>${txt(x + 48, y + 22, t)}`;
  const ar = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="2" marker-end="url(#m10)"/>`;
  return svg(330, 200, `<defs><marker id="m10" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${INK}"/></marker></defs>` +
    txt(30, 16, "−4") + txt(110, 16, "X") + txt(220, 16, "−9") + txt(300, 16, "3") + ar(30, 22, 55, 50) + ar(110, 22, 90, 50) + ar(220, 22, 245, 50) + ar(300, 22, 280, 50) +
    bx(25, 52, "SMALLER", "#dbeafe") + bx(215, 52, "SMALLER", "#dbeafe") + ar(73, 86, 140, 122) + ar(263, 86, 190, 122) + bx(117, 124, "LARGER", "#fde68a") + ar(165, 158, 165, 178) + txt(165, 194, "−6")); };

export const C6: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "PATTERN",
      stem: "The following series follows a fixed pattern: 1, 3, 3, 5, 5, 5, 7, 7, 7, 7, 9, …\n\nWhat is the 60th term of the series?",
      options: ["19", "21", "23", "20"], answer: 1,
      solution: "The series uses the odd numbers in order. The 1st odd number (1) appears once, the 2nd odd number (3) appears twice, the 3rd odd number (5) appears 3 times, and so on.\n" +
        "Count how many terms are used up:\n- After 1: 1 term\n- After 3: 1 + 2 = 3 terms\n- After 5: 3 + 3 = 6 terms\n- Continue: 10, 15, 21, 28, 36, 45, 55, 66\n" +
        "After the 10th odd number, 55 terms are used. The 11th odd number fills terms 56 to 66, so it is the 60th term.\nThe 11th odd number is 2 × 11 − 1 = 21.\nSo, the 60th term is 21.",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "The following number series is based on a pattern. One term is incorrect.\n1, 2, 6, 15, 31, 57, 92, 141\n\nIdentify the incorrect term.",
      options: ["15", "92", "57", "141"], answer: 2,
      solution: "Step 1: Find the differences between consecutive terms.\n- 2 − 1 = 1, 6 − 2 = 4, 15 − 6 = 9, 31 − 15 = 16\n- 57 − 31 = 26, 92 − 57 = 35, 141 − 92 = 49\n" +
        "Step 2: Identify the pattern.\nThe first differences are 1, 4, 9, 16: the square numbers. The next ones should be 25, 36 and 49.\n" +
        "Step 3: Verify the terms.\n31 + 25 = 56, not 57. With 56: 92 − 56 = 36 ✓ and 141 − 92 = 49 ✓\nThe correct series is 1, 2, 6, 15, 31, 56, 92, 141.\nSo, 57 is the incorrect term.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Look at the series:\n1@*, @5*, 7@*, @11*, 13@*, @17*, 19@*, …\n\nWhat is the 10th term of the series?",
      options: ["28@*", "@29@", "@29*", "29@*"], answer: 2,
      solution: "Each term is a group of three consecutive numbers: 1-2-3, 4-5-6, 7-8-9, and so on.\n- An even number is replaced by \"@\".\n- A multiple of 3 is replaced by \"*\" (even if it is also even, like 6 and 12).\n- Every other number is written as it is.\n" +
        "Check: 4-5-6 → @ 5 * ✓, 13-14-15 → 13 @ * ✓\nThe 10th term uses the numbers 28, 29 and 30 (the 10th group of three ends at 3 × 10 = 30).\n- 28 is even → @\n- 29 is written as it is\n- 30 is a multiple of 3 → *\nSo, the 10th term is @29*.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "The first four terms of a block series are shown below. Each term adds a new bottom row with 2 more blocks than the row above it.\n\nHow many blocks are in the BOTTOM row of the first term that has MORE than 150 blocks?",
      fig: row([1, 2, 3, 4].map((n) => lab(pyr(n), `Term ${n}`)), 18),
      options: ["23", "13", "27", "25"], answer: 3,
      solution: "Count the blocks in each term:\n- Term 1: 1\n- Term 2: 1 + 3 = 4\n- Term 3: 1 + 3 + 5 = 9\n- Term 4: 1 + 3 + 5 + 7 = 16\nThe totals are square numbers: term n has n × n blocks.\n" +
        "- Term 12: 12 × 12 = 144 (not more than 150)\n- Term 13: 13 × 13 = 169 (more than 150) ✓\nSo, term 13 is the first such term. Its bottom row is the 13th odd number: 2 × 13 − 1 = 25 blocks.\nSo, the bottom row has 25 blocks.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the given series?",
      fig: row([g2([1, 2, 9, 3]), "→", g2([2, 4, 7, 6]), "→", g2([3, 8, 5, 11]), "→", g2([4, 16, 3, 20]), "→", QM], 8),
      options: [g2([5, 32, 1, 36]), g2([5, 30, 1, 35]), g2([5, 32, 1, 37]), g2([5, 32, 2, 37])], optHtml: true, answer: 2,
      solution: "Look at each position separately.\n- Top-left: 1, 2, 3, 4 (+1 each time) → 5\n- Top-right: 2, 4, 8, 16 (×2 each time) → 32\n- Bottom-left: 9, 7, 5, 3 (−2 each time) → 1\n" +
        "- Bottom-right: it is the sum of the top two numbers: 1 + 2 = 3, 2 + 4 = 6, 3 + 8 = 11, 4 + 16 = 20 → 5 + 32 = 37\nSo, the next grid is 5, 32, 1, 37.\nOption a has the wrong bottom-right number, option b doubles 16 wrongly, and option d has the wrong bottom-left number.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the given series?",
      fig: row([csc(3, 2, 1), csc(5, 3, 2), csc(9, 5, 4), csc(17, 10, 7), QM], 18),
      options: [csc(33, 21, 12), csc(33, 22, 11), csc(32, 21, 11), csc(33, 23, 10)], optHtml: true, answer: 1,
      solution: "Look at each position separately.\nTop circles: 3, 5, 9, 17. Each number is doubled and then 1 is subtracted: 3 × 2 − 1 = 5, 5 × 2 − 1 = 9, 9 × 2 − 1 = 17. Next: 17 × 2 − 1 = 33.\n" +
        "Bottom circles: 1, 2, 4, 7. The differences are +1, +2, +3, so the next is 7 + 4 = 11.\n" +
        "Middle squares: each is the top number minus the bottom number: 3 − 1 = 2, 5 − 2 = 3, 9 − 4 = 5, 17 − 7 = 10. Next: 33 − 11 = 22.\nSo, the missing figure has 33 (top), 22 (middle) and 11 (bottom).",
    },
    {
      for: 7, skill: "GENERALISATION",
      stem: "The first three terms of a pattern of grey and white tiles are shown below. Each term is a square with a grey border.\n\nIf the pattern continues, how many GREY tiles are in the term that has 64 white tiles?",
      fig: row([1, 2, 3].map((n) => lab(frame1(n), `Term ${n}`)), 18),
      options: ["32", "100", "40", "36"], answer: 3,
      solution: "Count the tiles in each term:\n- Term 1: 3 × 3 square, 1 white, 8 grey\n- Term 2: 4 × 4 square, 4 white, 12 grey\n- Term 3: 5 × 5 square, 9 white, 16 grey\n" +
        "The white tiles form an n × n square, and the grey tiles go up by 4 each time: grey = 4 × (n + 1).\n64 white tiles = 8 × 8, so it is term 8.\nGrey tiles = 4 × (8 + 1) = 36.\n(Check: term 8 is a 10 × 10 square: 100 − 64 = 36 ✓)\nSo, there are 36 grey tiles.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Set P: (2, 6, 12, 21, 30, 41)\nSet Q: (17, 20, 25, 29, 33, 37, 42)\n\nTWO numbers from Set P must be interchanged with two numbers from Set Q so that both sets follow a pattern. Which two numbers from Set P are moved?",
      options: ["12 and 30", "21 and 30", "21 and 41", "6 and 41"], answer: 2,
      solution: "Step 1: Examine Set Q.\nMost of its numbers, 17, 25, 29, 33, 37, go up by 4. The full pattern would be 17, 21, 25, 29, 33, 37, 41.\nSo, 20 should be 21 and 42 should be 41.\n" +
        "Step 2: Check Set P.\nSet P contains 21 and 41, so the two swaps are possible: 21 ↔ 20 and 41 ↔ 42.\n" +
        "Step 3: Verify.\n- Set P becomes 2, 6, 12, 20, 30, 42. The differences are +4, +6, +8, +10, +12 ✓\n- Set Q becomes 17, 21, 25, 29, 33, 37, 41 (+4 each time) ✓\nSo, 21 and 41 are moved from Set P.",
    },
    {
      for: 9, skill: "GENERALISATION",
      stem: "The first three terms of a series of circles are shown below. If the pattern continues in the same manner, which term will have EXACTLY 200 circles?",
      fig: row([1, 2, 3].map((n) => lab(tee(n), `Term ${n}`)), 22),
      options: ["Term 65", "Term 66", "Term 67", "Term 68"], answer: 1,
      solution: "Count the circles in each term:\n- Term 1: top row 3, stem 2 → 5 circles\n- Term 2: top row 5, stem 3 → 8 circles\n- Term 3: top row 7, stem 4 → 11 circles\n" +
        "Each term has 3 more circles than the one before. Term n has (2n + 1) + (n + 1) = 3n + 2 circles.\n3n + 2 = 200 → 3n = 198 → n = 66\nCheck: term 66 has 133 circles in the top row and 67 in the stem: 133 + 67 = 200 ✓\nSo, term 66 has exactly 200 circles.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A tower is built from cubes. Each level is a solid SQUARE of cubes, and the side of each level is 2 cubes shorter than the side of the level below it.\n\nIf the tower uses at most 100 cubes, what is the MAXIMUM number of levels it can have?",
      options: ["3", "4", "5", "6"], answer: 1,
      solution: "To get the most levels, the top level must be as small as possible.\n- Top level with side 1: the sides from the top are 1, 3, 5, 7, … and the levels use 1, 9, 25, 49, … cubes.\n" +
        "  1 + 9 + 25 + 49 = 84 cubes for 4 levels. A 5th level needs 81 more cubes (84 + 81 = 165), which is too many.\n" +
        "- Top level with side 2: the sides are 2, 4, 6, 8, … and the levels use 4, 16, 36, 64, …\n  4 + 16 + 36 = 56 for 3 levels; a 4th level makes 120, which is too many.\nSo, the tower can have at most 4 levels.",
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "Look at the pattern:\n1 = 1 × 1\n1 + 3 = 2 × 2\n1 + 3 + 5 = 3 × 3\n1 + 3 + 5 + 7 = 4 × 4\n\nUsing this pattern, find 21 + 23 + 25 + … + 39.",
      options: ["400", "290", "300", "310"], answer: 2,
      solution: "The pattern says the sum of the first n odd numbers is n × n.\n- 1 + 3 + … + 39: 39 is the 20th odd number, so the sum is 20 × 20 = 400.\n" +
        "- 1 + 3 + … + 19: 19 is the 10th odd number, so the sum is 10 × 10 = 100.\n21 + 23 + … + 39 is the first sum without the second: 400 − 100 = 300.\nSo, the sum is 300.",
    },
    {
      for: "extra", skill: "PATTERN",
      stem: "Numbers are written in rows of 6. The first row goes left to right, the second row goes right to left, and so on, as shown.\n\nWhich number will be DIRECTLY BELOW 50?",
      fig: cellTable([["1", "2", "3", "4", "5", "6"], ["12", "11", "10", "9", "8", "7"], ["13", "14", "15", "16", "17", "18"], ["…", "…", "…", "…", "…", "…"]], 34),
      options: ["56", "59", "62", "58"], answer: 1,
      solution: "Each row has 6 numbers, so row 8 ends at 6 × 8 = 48 and row 9 has 49 to 54.\nRow 9 is an odd row, so it goes left to right: 49 is in column 1 and 50 is in column 2.\n" +
        "Row 10 has 55 to 60 and goes right to left: column 1 is 60, column 2 is 59.\nSo, 59 is directly below 50.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "You must shoot exactly ONE item from each box, in any order, to eliminate it from its box. When an item is shot, the same item in each box NEXT to it is also eliminated. An item that is already eliminated cannot be shot.\n\nWhat is the MAXIMUM number of items that can be eliminated after all 4 shots?",
      fig: shotBoxes(["TSC", "TCDP", "CPH", "PSD"]),
      options: ["8", "10", "9", "7"], answer: 2,
      solution: "One shot can eliminate at most 3 items (one in its box and one in each neighbour). Boxes A and D have only one neighbour, so their shots eliminate at most 2.\nSo, the most possible is 2 + 3 + 3 + 2 = 10. Can we reach 10?\n" +
        "- For 3 from box B, the shot item must also be in A and C: only the circle.\n- For 3 from box C, the shot item must also be in B and D: only the pentagon.\n" +
        "- For 2 from box D, the shot item must also be in C: only the pentagon. But boxes C and D cannot both shoot the pentagon, because the first shot removes the other one. So, 10 is impossible.\n" +
        "9 is possible:\n- Box A: shoot the triangle (also removes the triangle in B) → 2\n- Box B: shoot the circle (also removes the circles in A and C) → 3\n- Box C: shoot the pentagon (also removes the pentagons in B and D) → 3\n- Box D: shoot the diamond → 1\n" +
        "Total = 2 + 3 + 3 + 1 = 9.\nSo, the maximum is 9.",
    },
  ],
  2: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Eight friends sit at equal distances around a round table, each facing the centre. The seats point North, North-East, East, South-East, South, South-West, West and North-West from the centre, as shown. (Left and right are as seen by the person sitting, facing the centre.)\n- A is facing South-West.\n- B is facing a direction 135° clockwise from the direction A is facing.\n- C sits exactly opposite B.\n- D sits second to the right of C.\n\nWhat is the angle between the directions that A and D are facing?",
      fig: table2(),
      options: ["45 degrees", "90 degrees", "135 degrees", "180 degrees"], answer: 2,
      solution: "Everyone faces the centre, so each person faces the direction opposite to their seat.\n- A faces South-West, so A sits in the North-East seat.\n" +
        "- 135° clockwise from South-West: South-West → West (45°) → North-West (90°) → North (135°). So, B faces North and sits in the South seat.\n- C sits opposite B, in the North seat, and faces South.\n" +
        "- C faces South, so C's right hand points West. The first seat to C's right is North-West and the second is West. So, D sits in the West seat and faces East.\n" +
        "A faces South-West and D faces East. Going clockwise from East: South-East (45°), South (90°), South-West (135°).\nSo, the angle between their directions is 135 degrees.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Sam's dance session starts at 2:20 PM and lasts 1 hour 20 minutes.\n\nWhat is the SMALLER angle between the hour hand and the minute hand of the clock when the session ends?",
      options: ["150 degrees", "130 degrees", "120 degrees", "140 degrees"], answer: 1,
      solution: "The session ends at 2:20 + 1:20 = 3:40 PM.\n- The minute hand moves 360° in 60 minutes, so 6° each minute. At 40 minutes it is at 40 × 6° = 240° from 12 (pointing at 8).\n" +
        "- The hour hand moves 30° each hour, so 0.5° each minute. At 3:40 it is at 3 × 30° + 40 × 0.5° = 90° + 20° = 110° from 12 (between 3 and 4).\n" +
        "Angle between them = 240° − 110° = 130°.\n(If you forget that the hour hand also moves, you get 150°, which is wrong.)\nSo, the smaller angle is 130 degrees.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "A regular hexagon is made of six equal triangles coloured as shown.\n\nAt minimum, by how many degrees should it be rotated anticlockwise so that it looks EXACTLY like the original figure?",
      fig: hexColour(["#ef4444", "#ef4444", "#3b82f6", "#ef4444", "#ef4444", "#3b82f6"]),
      options: ["60 degrees", "120 degrees", "360 degrees", "180 degrees"], answer: 3,
      solution: "The six triangles meet at the centre, so each triangle covers 360° ÷ 6 = 60°.\nGoing around, the colours are: red, red, blue, red, red, blue. The block \"red, red, blue\" repeats after 3 triangles.\n" +
        "- 60° moves every triangle one place: a blue triangle lands where a red one was ✗\n- 120° moves two places: again a blue lands on a red place ✗\n- 180° moves three places: red, red, blue lands on red, red, blue ✓\n" +
        "So, the smallest rotation is 3 × 60° = 180 degrees. (Without the colours, a plain hexagon would need only 60°.)",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "Each circle is divided into equal parts, and the number below each circle follows the same rule.\n\nWhat number will come in place of \"?\"",
      fig: row([[6, 2, "120"], [8, 3, "135"], [12, 5, "150"], [10, 3, "?"]].map(([n, k, t]) => lab(pie(n as number, Array.from({ length: n as number }, (_, i) => (i < (k as number) ? "#f59e0b" : null)), 32), t as string)), 22),
      options: ["108", "96", "120", "72"], answer: 0,
      solution: "The number is the angle (in degrees) made by the shaded parts at the centre.\n- 6 parts: each is 360° ÷ 6 = 60°; 2 shaded → 120 ✓\n- 8 parts: each is 45°; 3 shaded → 135 ✓\n- 12 parts: each is 30°; 5 shaded → 150 ✓\n" +
        "For the last circle: 10 parts, each is 360° ÷ 10 = 36°; 3 shaded → 3 × 36 = 108.\nSo, 108 comes in place of \"?\".",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A and B visit a park in the evening.\n- When A arrived, the minute hand pointed at 6, and the hour hand was 45° anticlockwise from the minute hand.\n- When B arrived, the hour hand was between 4 and 5, and the minute hand was 155° clockwise from the hour hand.\n\nWhich of the following statements is true?",
      options: ["A arrived 20 minutes before B", "B arrived 20 minutes before A", "A arrived 30 minutes before B", "A and B arrived at the same time"], answer: 0,
      solution: "The minute hand moves 6° each minute and the hour hand moves 0.5° each minute (30° each hour).\nWhen A arrived:\n- The minute hand at 6 is 180° from 12.\n" +
        "- The hour hand is 45° anticlockwise from it: 180° − 45° = 135° from 12. That is 4 × 30° + 15°, exactly halfway between 4 and 5.\nSo, A arrived at 4:30.\n" +
        "When B arrived (between 4 and 5, after m minutes):\n- Hour hand: 120° + 0.5 × m; minute hand: 6 × m\n- 6m − (120 + 0.5m) = 155 → 5.5m = 275 → m = 50\nSo, B arrived at 4:50. (Check: hour hand 145°, minute hand 300°, gap 155° ✓)\n" +
        "So, A arrived 20 minutes before B.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "In each set, the number in the middle is the angle (in degrees) covered by BOTH shaded parts. The shaded part of a clock is the smaller angle between its hands.\n\nWhat will come in place of \"?\"",
      fig: `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${[[[4, 0], "45", [2, 30]], [[8, 0], "75", [10, 30]], [[5, 0], "?", [4, 30]]].map(([a, t, b]) => row([clock2(...(a as [number, number])), `<span style="font-weight:800;font-size:20px;min-width:34px;text-align:center">${t}</span>`, clock2(...(b as [number, number]))], 14)).join("")}</div>`,
      options: ["30", "15", "0", "45"], answer: 1,
      solution: "Measure each hand from 12, clockwise. The hour hand moves 30° for each hour and 15° in half an hour.\n- Set 1: 4:00 covers 0° to 120°. 2:30 has the hour hand at 75° and the minute hand at 180°, so it covers 75° to 180°. Both: 75° to 120° = 45 ✓\n" +
        "- Set 2: 8:00 covers 240° to 360°. 10:30 has the hour hand at 315° and the minute hand at 180°, so it covers 180° to 315°. Both: 240° to 315° = 75 ✓\n" +
        "Question set:\n- 5:00 covers 0° to 150°.\n- 4:30 has the hour hand at 4 × 30° + 15° = 135° and the minute hand at 180°, so it covers 135° to 180°.\n- Both: 135° to 150° = 15°.\nSo, 15 comes in place of \"?\".",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "How many times in a whole day (24 hours) do the hour hand and the minute hand of a clock make a RIGHT ANGLE (90°)?",
      options: ["22", "24", "48", "44"], answer: 3,
      solution: "In 12 hours, the minute hand goes round 12 times and the hour hand goes round once. So, the minute hand passes the hour hand 12 − 1 = 11 times.\n" +
        "Between one meeting of the hands and the next, the minute hand gains a full circle on the hour hand. On the way, the gap becomes 90° once and 270° (which is also a right angle) once: 2 right angles.\n" +
        "- In 12 hours: 11 × 2 = 22 right angles\n- In 24 hours: 22 × 2 = 44 right angles\n(It is not 2 right angles every hour, that is 48: the minute hand passes the hour hand only 11 times in 12 hours, not 12 times.)\nSo, the hands make a right angle 44 times a day.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Three corners of set squares are placed around a point P, side by side, with no gaps and no overlaps: a 90° corner, a 60° corner and a 45° corner. A fourth piece is then cut to fill the rest of the space around P exactly.\n\nWhat is the angle of the fourth piece at P, and what type of angle is it?",
      options: ["165°, a reflex angle", "195°, a reflex angle", "165°, an obtuse angle", "135°, an obtuse angle"], answer: 2,
      solution: "The angles around a point add up to 360°.\nThe three corners use 90° + 60° + 45° = 195°.\nThe fourth piece fills 360° − 195° = 165°.\n" +
        "- An acute angle is less than 90°.\n- An obtuse angle is more than 90° but less than 180°.\n- A reflex angle is more than 180°.\n165° is between 90° and 180°, so it is obtuse.\n(195° is the angle of the three corners together, not the fourth piece.)\nSo, the angle is 165°, an obtuse angle.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Sam draws three line segments BA, BC and BD from a common point B, with ∠ABC = 125° and ∠CBD = 145°, on either side of BC.\nHe then draws:\n- EF perpendicular to BD\n- GH perpendicular to AB\n- IJ perpendicular to GH\nNo two of the new segments lie on the same line.\n\nHow many pairs of PARALLEL line segments are on the sheet?",
      options: ["2", "4", "3", "5"], answer: 1,
      solution: "The angles around B add up to 360°, so ∠ABD = 360° − (125° + 145°) = 90°. So, AB is perpendicular to BD.\n" +
        "Two segments that are both perpendicular to the same line are parallel.\n- EF ⊥ BD and AB ⊥ BD → EF ∥ AB\n- GH ⊥ AB and BD ⊥ AB → GH ∥ BD\n- IJ ⊥ GH, and GH ∥ BD, so IJ ⊥ BD → IJ ∥ AB\n" +
        "Parallel groups:\n- AB, EF, IJ → 3 pairs (AB-EF, AB-IJ, EF-IJ)\n- BD, GH → 1 pair\nBC is not parallel to any of them.\nTotal = 3 + 1 = 4 pairs.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Six points C, D, E, F, G and H lie on a line segment PQ, so that all eight points (including P and Q) are at equal intervals.\n- G is exactly halfway between P and E.\n- C is immediately to the right of H.\n- D and H have exactly two points between them.\n- F is not next to G.\n- E is not next to Q.\n\nWhich segment among the following options is the LONGEST?",
      fig: seg2(),
      options: ["PC", "EF", "HQ", "GD"], answer: 3,
      solution: "Number the places 0 (P) to 7 (Q). G is halfway between P and E, so E is at place 2, 4 or 6 and G at 1, 2 or 3.\n- E at 6 is next to Q ✗ (last clue).\n" +
        "- E at 2, G at 1: H and C are side by side, and D is 3 places from H. The only way is H at 3, C at 4, D at 6. F takes place 5, and F is not next to G ✓\n" +
        "- E at 4, G at 2: H, C side by side and D 3 places from H; the free places are 1, 3, 5, 6. H at 5, C at 6 needs D at 2 (taken) ✗. No other way works ✗\n" +
        "So, the order is P, G, E, H, C, F, D, Q.\nLengths (in intervals): PC = 4, EF = 3, HQ = 4, GD = 6 − 1 = 5.\nSo, GD is the longest.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Riya stands facing North. She turns 135° clockwise, then 270° anticlockwise, and then 90° clockwise.\n\nWhich direction is she facing now?",
      options: ["North-East", "South-West", "North-West", "South-East"], answer: 2,
      solution: "Count clockwise turns as + and anticlockwise turns as −.\nTotal turn = +135° − 270° + 90° = −45°.\nSo, overall, she has turned 45° anticlockwise from North.\n45° anticlockwise from North is North-West.\n" +
        "Check step by step:\n- North, 135° clockwise → South-East\n- South-East, 270° anticlockwise (the same as 90° clockwise) → South-West\n- South-West, 90° clockwise → North-West ✓\nSo, she faces North-West.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "O is a point on the straight line AB. Rays OC and OD are drawn on the same side of AB, in the order A, C, D, B.\n- ∠AOC is twice ∠COD.\n- ∠DOB is three times ∠COD.\n\nWhat is ∠AOD?",
      options: ["60°", "120°", "90°", "150°"], answer: 2,
      solution: "The angles on a straight line add up to 180°: ∠AOC + ∠COD + ∠DOB = 180°.\nIf ∠COD is 1 part, ∠AOC is 2 parts and ∠DOB is 3 parts: 6 parts = 180°, so 1 part = 30°.\n" +
        "- ∠COD = 30°, ∠AOC = 60°, ∠DOB = 90°\n∠AOD = ∠AOC + ∠COD = 60° + 30° = 90°.\n(Check: ∠AOD + ∠DOB = 90° + 90° = 180° ✓)\nSo, ∠AOD = 90°.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Five ropes A, B, C, D and E each have a different length and a different colour: Blue, Red, Green, Yellow or White.\n- Rope B is longer than exactly two ropes.\n- The Green rope is shorter than B, but it is not the shortest.\n- The Blue rope is longer than D but shorter than the White rope.\n- Rope A is the longest, and it is not White.\n- Rope C is Yellow, and rope E is longer than C.\n\nWhich rope is Red?",
      options: ["A", "B", "D", "E"], answer: 0,
      solution: "Rank the ropes from shortest (1) to longest (5).\n- B is longer than exactly two ropes → B is 3rd.\n- A is the longest → A is 5th.\n- Green is 2nd (shorter than B but not the shortest).\n" +
        "- Blue is longer than D and shorter than White, so Blue is not 1st or 5th, and it is not 2nd (Green). So, Blue is 3rd or 4th.\n  If Blue were 4th, White would have to be 5th, but A (5th) is not White ✗. So, Blue is 3rd: B is Blue, and White is 4th or 5th → White is 4th.\n" +
        "- D is shorter than Blue (3rd), so D is 1st or 2nd. C is Yellow, so C is not 2nd (Green) or 4th (White): C is 1st, and D is 2nd (Green).\n- E is the 4th rope (longer than C ✓), so E is White.\n" +
        "- The colour left is Red, and the rope left is A.\nSo, rope A is Red.",
    },
  ],
  3: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Sachin rolls a standard die numbered 1 to 6 and scores the number shown at each roll. The game ends as soon as he rolls a 6 twice IN A ROW (one 6 just after another).\n\nIf his total score at the end of the game is 41, what is the MINIMUM number of rolls he could have made?",
      options: ["6", "7", "9", "8"], answer: 3,
      solution: "The game ends with two 6s in a row, worth 6 + 6 = 12 points. The other rolls give 41 − 12 = 29 points.\nThe rules for those other rolls:\n- Two 6s can never come one after another (the game would have ended).\n- The roll just before the final two 6s cannot be a 6 either (that would make 6, 6 earlier).\n" +
        "To use few rolls, score as much as possible in each: alternate 6 and 5, ending with a 5.\n- 5 rolls: the best is 6, 5, 6, 5, 5 = 27 points, less than 29 ✗\n- 6 rolls: 6, 5, 6, 5, 6, 5 = 33 points, so 29 can be reached, for example 6, 5, 6, 5, 6, 1 ✓\n" +
        "So, the minimum is 6 + 2 = 8 rolls (for example 6, 5, 6, 5, 6, 1, 6, 6).",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "In the grid, each white square hides 1, 2, 3 or 4 coins. Each black square shows the LARGEST number of coins in the white squares next to it. Every row has the same total number of coins. (Squares are next to each other only if they share a side.)\n\nWhat is the MAXIMUM possible number of white squares that contain exactly one coin?",
      fig: coinGrid(["1...", ".3..", "..4."]),
      options: ["4", "6", "5", "7"], answer: 2,
      solution: "Name the rows 1 to 3 from the top.\n- Black 1: both white squares next to it have 1 coin (row 1, column 2 and row 2, column 1).\n" +
        "- Black 3: its neighbours above and left have 1 coin, so its right or lower neighbour has 3 coins and the other has at most 3.\n- Black 4: those same two squares have at most 3, so its right neighbour (row 3, column 4) has 4 coins.\n" +
        "Case 1: the square below black 3 has 3 coins. Row 3 then has at least 1 + 3 + 4 = 8. Row 2 can reach 8 only as 1 + 3 + 4, and row 1 as 1 + 3 + 4. Only 3 squares have one coin.\n" +
        "Case 2: the square right of black 3 has 3 coins. Row 2 is 1 + 3 + (last square), and row 3 is (first) + (second) + 4, at least 6.\n- To get the most single coins, make every row total 6: row 3 = 1 + 1 + 4, row 2 = 1 + 3 + 2, row 1 = 1 + 1 + 4 (or 1 + 4 + 1).\n" +
        "- Single coins: two in row 1, one in row 2, two in row 3 = 5. Row 1 cannot have three 1s (its total would be 3, but row 3 has at least 6).\nSo, the maximum is 5.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Each figure follows the same rule.\n\nWhat number will come in place of \"?\"",
      fig: row([numTri(7, 3, 5), numTri(14, 4, 6), numTri(5, 7, 2), numTri(41, 8, "?")], 22),
      options: ["5", "6", "9", "7"], answer: 3,
      solution: "Find the rule from the first three figures: the top number = (product of the two circles) − (sum of the two circles).\n- 3 × 5 − (3 + 5) = 15 − 8 = 7 ✓\n- 4 × 6 − (4 + 6) = 24 − 10 = 14 ✓\n- 7 × 2 − (7 + 2) = 14 − 9 = 5 ✓\n" +
        "For the last figure: 8 × ? − (8 + ?) = 41.\nTry 7: 8 × 7 − (8 + 7) = 56 − 15 = 41 ✓\n(Try 6: 48 − 14 = 34 ✗; try 9: 72 − 17 = 55 ✗)\nSo, 7 comes in place of \"?\".",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "An arrow between two squares always points towards the square with the LARGER number. A, B and C are single digits, and all seven squares show different digits.\n\nWhat is the difference between the LARGEST and the SMALLEST possible 7-digit numbers that can be formed using all seven squares?",
      fig: arrowRow(["1", "→", "A", "→", "4", "→", "B", "→", "7", "→", "C", "→", "9"]),
      options: ["8530642", "8631642", "8630642", "8640642"], answer: 2,
      solution: "- A is larger than 1 and smaller than 4: A is 2 or 3.\n- B is larger than 4 and smaller than 7: B is 5 or 6.\n- C is larger than 7 and smaller than 9: C is 8.\n" +
        "Largest number: choose the larger values A = 3, B = 6. The digits are 1, 3, 4, 6, 7, 8, 9, arranged from largest to smallest: 9876431.\n" +
        "Smallest number: choose A = 2, B = 5. The digits are 1, 2, 4, 5, 7, 8, 9, arranged from smallest to largest: 1245789.\nDifference = 9876431 − 1245789 = 8630642.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Seven dots are placed on a circle, so no three dots lie on a straight line. Any three dots can be joined to make a triangle.\n\nHow many different triangles have corner numbers that add up to 15?",
      fig: dots3([3, 4, 4, 5, 6, 6, 8]),
      options: ["5", "6", "8", "7"], answer: 3,
      solution: "The numbers are 3, 4, 4, 5, 6, 6, 8. Find every group of three numbers with a sum of 15, then count the dots.\n" +
        "- 3 + 4 + 8 = 15: there are two 4s → 2 triangles\n- 3 + 6 + 6 = 15: only one way (both 6s) → 1 triangle\n- 4 + 5 + 6 = 15: two 4s and two 6s → 2 × 2 = 4 triangles\n" +
        "- Others fail: 3 + 4 + 4 = 11, 4 + 4 + 6 = 14, 5 + 6 + 6 = 17, 3 + 5 + 6 = 14, 3 + 5 + 8 = 16 …\nTotal = 2 + 1 + 4 = 7 triangles.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Amat and Ankit each pick three DIFFERENT numbers from the set {1, 2, 3, 4, 5, 6, 7, 8}.\n- Amat's three numbers add up to the SECOND highest possible sum.\n- Ankit's three numbers add up to the THIRD highest possible sum.\n\nWhich number is SURELY picked by both of them?",
      options: ["8", "7", "5", "Both 7 and 8"], answer: 0,
      solution: "- Highest sum: 8 + 7 + 6 = 21\n- Second highest: 20, made only by 8 + 7 + 5. So, Amat picked 8, 7 and 5.\n" +
        "- Third highest: 19, made in two ways: 8 + 7 + 4 or 8 + 6 + 5. So, Ankit picked one of these.\n" +
        "Numbers in common with Amat:\n- If Ankit picked 8, 7, 4 → common: 8 and 7\n- If Ankit picked 8, 6, 5 → common: 8 and 5\nOnly 8 is common in both cases.\nSo, 8 is surely picked by both.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "A box has seven numbered circles: WHITE 8, 5, 5, 0 and BLACK 7, 3, 1. A 7-digit number is formed using all seven circles, and the colours must alternate. The number cannot start with 0.\n\nWhat is the difference between the SECOND LARGEST and the SECOND SMALLEST numbers that can be formed?",
      options: ["3649932", "3649140", "3649635", "3649437"], answer: 1,
      solution: "There are 4 white and 3 black circles, so the colours must go: White, Black, White, Black, White, Black, White.\n" +
        "Largest: put the largest digits first in each colour → 8 7 5 3 5 1 0 = 8753510.\nSecond largest: keep 8753 and change the end: 8 7 5 3 0 1 5 = 8753015.\n" +
        "Smallest: the first digit cannot be 0, so start with white 5 → 5 1 0 3 5 7 8 = 5103578.\nSecond smallest: keep 5103 and change the end: 5 1 0 3 8 7 5 = 5103875.\n" +
        "Difference = 8753015 − 5103875 = 3649140.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "I am a 6-digit number that reads the same backwards and forwards (a palindrome).\n- I have both even and odd digits.\n- No digit appears more than twice.\n- The greatest difference between any two of my digits is 7.\n\nWhat is the SMALLEST possible sum of my digits?",
      options: ["14", "18", "16", "20"], answer: 2,
      solution: "A 6-digit palindrome looks like ABCCBA, so every digit appears twice. As no digit appears more than twice, A, B and C are all different.\nSum of digits = 2 × (A + B + C), so we need A + B + C as small as possible.\n" +
        "The greatest difference is 7, so the smallest and largest digits are 0 and 7, or 1 and 8, or 2 and 9.\n- With 0 and 7: the third digit is between them and not 0 or 7; the smallest choice is 1. A + B + C = 0 + 7 + 1 = 8.\n" +
        "- With 1 and 8 or 2 and 9, the sum is already at least 9.\nDigits 0, 1, 7 have both even and odd digits ✓, and A cannot be 0, so for example 107701.\nSmallest sum = 2 × 8 = 16.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Blocks are next to each other only if they share a side.\n\nHow many blocks are next to at least one block with a SMALLER number AND at least one block with a LARGER number?",
      fig: cellTable([["4", "9", "2", "7"], ["6", "1", "8", "3"], ["5", "10", "12", "11"]], 40),
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Check each block against its neighbours:\n- 4 (9, 6): both larger ✗\n- 9 (4, 2, 1): all smaller ✗\n- 2 (9, 7, 8): all larger ✗\n- 7 (2, 3): both smaller ✗\n" +
        "- 6 (4, 1, 5): all smaller ✗\n- 1 (9, 6, 8, 10): all larger ✗\n- 8 (2, 1, 3, 12): smaller and larger ✓\n- 3 (7, 8, 11): all larger ✗\n" +
        "- 5 (6, 10): both larger ✗\n- 10 (1, 5, 12): smaller and larger ✓\n- 12 (8, 10, 11): all smaller ✗\n- 11 (3, 12): smaller and larger ✓\nSo, 3 blocks (8, 10 and 11).",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Avi, Sam, Riya and Maya each choose a different cell of the grid.\n- Avi's digit + Sam's digit = Maya's digit.\n- Riya's digit is the largest of the four.\n- No two chosen cells share a side.\n\nWhich option shows a possible set of cells chosen by the four friends?",
      fig: cellTable(G3.map((r) => r.map(String)), 40),
      options: [pick3([[0, 0], [0, 2], [2, 0], [1, 1]]), pick3([[0, 1], [1, 0], [1, 2], [2, 1]]), pick3([[0, 0], [1, 0], [2, 1], [0, 1]]), pick3([[0, 2], [1, 1], [2, 0], [2, 2]])], optHtml: true, answer: 3,
      solution: "Riya takes the largest digit. The other three must have two digits that add up to the third.\n- Option a: 5, 9, 1, 3. Riya 9; from 5, 1, 3: 1 + 3 = 4, 1 + 5 = 6, 3 + 5 = 8 ✗\n" +
        "- Option b: 2, 7, 6, 8. Riya 8; from 2, 7, 6: 2 + 6 = 8, 2 + 7 = 9, 6 + 7 = 13 ✗\n- Option c: 5, 7, 8, 2. The digits work (2 + 5 = 7, Riya 8), but 5 shares a side with 7 and with 2 ✗\n" +
        "- Option d: 9, 3, 1, 4. Riya 9; 1 + 3 = 4, so Avi and Sam take 1 and 3 and Maya takes 4. No two of these cells share a side ✓",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A 3-digit number has all different digits.\n- Its digits add up to 15.\n- The hundreds digit is twice the units digit.\n- The number is even.\n\nHow many such numbers are there?",
      options: ["1", "3", "2", "4"], answer: 2,
      solution: "The number is even, so the units digit is 0, 2, 4, 6 or 8. The hundreds digit is twice it and must be a single digit from 1 to 9.\n" +
        "- Units 0 → hundreds 0 ✗ (a 3-digit number cannot start with 0)\n- Units 2 → hundreds 4 → tens = 15 − 4 − 2 = 9 → 492 ✓\n- Units 4 → hundreds 8 → tens = 15 − 8 − 4 = 3 → 834 ✓\n" +
        "- Units 6 or 8 → hundreds 12 or 16 ✗ (not digits)\nBoth 492 and 834 have all different digits.\nSo, there are 2 such numbers.",
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "A palindrome reads the same backwards and forwards, like 353.\n\nHow many 3-digit palindromes have digits that add up to 10?",
      options: ["4", "6", "9", "5"], answer: 3,
      solution: "A 3-digit palindrome looks like ABA, where A is 1 to 9 and B is 0 to 9.\nDigit sum = A + B + A = 2 × A + B = 10, so B = 10 − 2 × A.\n" +
        "- A = 1 → B = 8 → 181\n- A = 2 → B = 6 → 262\n- A = 3 → B = 4 → 343\n- A = 4 → B = 2 → 424\n- A = 5 → B = 0 → 505\n- A = 6 → B would be −2 ✗\nSo, there are 5 such palindromes.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Five friends A, B, C, D and E each choose a different shape from the row below.\n- A's shape is beside neither B's shape nor D's shape.\n- B's and D's shapes have exactly one shape between them.\n- D's shape is to the left of C's shape.\n- E did not choose the square or the hexagon.\n\nWho chose the circle?",
      fig: row(SH3.map(([k, c]) => shape(k, { fill: true, colour: c, size: 40 })), 16),
      options: ["A", "B", "D", "E"], answer: 3,
      solution: "Number the places 1 to 5 from the left: star, square, triangle, circle, hexagon.\nA cannot be beside B or D, so A's neighbours can only be C or E.\n" +
        "- If A is in places 2, 3 or 4, both neighbours are C and E, and B and D take the two places left: (4, 5), (1, 5) or (1, 2). None has exactly one shape between them ✗\nSo, A is at an end.\n" +
        "- A in place 1: place 2 is C or E, and B and D take places 3 and 5. D left of C rules out C in place 2, so E is in place 2 — the square ✗\n" +
        "- A in place 5: place 4 is C or E, and B and D take places 1 and 3, with the last of C, E in place 2. E cannot be in place 2 (square), so E is in place 4 and C in place 2. D is left of C → D in place 1, B in place 3.\n" +
        "Final: D star, C square, B triangle, E circle, A hexagon.\nSo, E chose the circle.",
    },
  ],
  4: [
    {
      for: 1, skill: "PATTERN",
      stem: "Each word is shown by tally marks using the same rule.\n\nWhich tally marks will come in place of \"?\"",
      fig: `<table class="htab" style="font-size:14px">${([["CAT", 2], ["HORSE", 6], ["ELEPHANT", 15]] as [string, number][]).map(([w, n]) => `<tr><td class="b">${w}</td><td>${tally(n)}</td></tr>`).join("")}<tr><td class="b">MONKEY</td><td style="font-weight:800">?</td></tr></table>`,
      options: [tally(6), tally(10), tally(9), tally(8)], optHtml: true, answer: 3,
      solution: "Count the vowels (A, E, I, O, U) and the other letters (consonants) in each word.\n- CAT: 1 vowel, 2 consonants → 1 × 2 = 2 ✓\n- HORSE: 2 vowels (O, E), 3 consonants → 2 × 3 = 6 ✓\n" +
        "- ELEPHANT: 3 vowels (E, E, A), 5 consonants → 3 × 5 = 15 ✓\nThe tally = vowels × consonants. (Counting the letters does not work: CAT has 3 letters, not 2.)\n" +
        "MONKEY: 2 vowels (O, E) and 4 consonants (M, N, K, Y) → 2 × 4 = 8.\nSo, the answer is 8 tally marks: one bundle of five and 3 more.",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "The bar graphs change from one to the next following a fixed rule.\n\nWhich graph will come in place of \"?\"",
      fig: row([miniBars([2, 4, 1]), "→", miniBars([2, 2, 4]), "→", miniBars([5, 2, 2]), "→", `<span class="hsq" style="width:60px;height:66px">?</span>`], 12),
      options: [miniBars([2, 5, 3]), miniBars([3, 5, 2]), miniBars([3, 2, 5]), miniBars([2, 5, 2])], optHtml: true, answer: 1,
      solution: "Compare graph 1 (2, 4, 1) with graph 2 (2, 2, 4):\n- Every bar moves one place to the right, and the last bar comes to the front: 2, 4, 1 → 1, 2, 4.\n- Then the new first bar grows by 1: 1, 2, 4 → 2, 2, 4 ✓\n" +
        "Check with graph 3: 2, 2, 4 → move → 4, 2, 2 → first bar + 1 → 5, 2, 2 ✓\nNext: 5, 2, 2 → move → 2, 5, 2 → first bar + 1 → 3, 5, 2.\nSo, the next graph has bars 3, 5, 2.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "The pictograph shows the milk sold by 4 stores. Each full symbol stands for x litres, where x is a whole number. The milk sold by every store is a whole number of litres and is LESS than 100 litres.\n\nWhat is the MAXIMUM possible total milk sold by the four stores?",
      fig: picto4([["Store A", 14], ["Store B", 21], ["Store C", 28], ["Store D", 19]], "x litres"),
      options: ["287 L", "246 L", "164 L", "240 L"], answer: 1,
      solution: "Read the symbols (a quarter circle is ¼ of a symbol):\n- A: 3½ symbols, B: 5¼ symbols, C: 7 symbols, D: 4¾ symbols\n" +
        "- Store C sells 7x, which must be less than 100, so x is at most 14.\n- B sells 5¼ × x, which must be a whole number, so x must be a multiple of 4.\n- The largest multiple of 4 that is 14 or less is 12.\n" +
        "With x = 12: A = 42, B = 63, C = 84, D = 57 (all whole and less than 100 ✓)\nTotal = 42 + 63 + 84 + 57 = 246 litres.\n(x = 14 would give B = 73.5 litres, which is not whole.)",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "The weights (in kg) of six friends A, B, C, D, E and F are shown in the bar graph, but NOT in the same order.\n- E is lighter than C.\n- B and D are both lighter than E, and B and D are equally far from E's weight.\n- F is exactly 12 kg heavier than A.\n\nWhat is the difference between the weights of C and B?",
      fig: barChart(["", "", "", "", "", ""], [30, 24, 42, 18, 36, 24], 48, 6, "Weights (kg)"),
      options: ["12 kg", "24 kg", "6 kg", "18 kg"], answer: 3,
      solution: "The six weights are 18, 24, 24, 30, 36 and 42 kg.\n- B and D are lighter than E by the same amount, so B and D weigh the same. The only repeated weight is 24, so B = D = 24 kg.\n" +
        "- The others, A, C, E and F, share 18, 30, 36 and 42.\n- F = A + 12: the possible pairs are (A 18, F 30) or (A 30, F 42).\n" +
        "  If A = 30 and F = 42, then E and C share 18 and 36. E must be heavier than B (24), so E = 36, and C = 18 is lighter than E ✗\n" +
        "  So, A = 18 and F = 30. E and C share 36 and 42, and E is lighter than C: E = 36, C = 42.\nDifference between C and B = 42 − 24 = 18 kg.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "The bar graph shows the marbles collected by six friends, but the names are hidden.\n- Monica collected as many as Rachel and Ross together.\n- Chandler collected as many as Rachel and Joey together.\n- Ross collected fewer marbles than Joey.\n- Phoebe collected the most marbles.\n\nHow many marbles did Chandler collect?",
      fig: barChart(["", "", "", "", "", ""], [15, 27, 8, 23, 12, 20], 30, 5, "Marbles"),
      options: ["20", "27", "23", "Cannot be determined"], answer: 2,
      solution: "The numbers are 8, 12, 15, 20, 23 and 27. Phoebe has the most, so Phoebe = 27.\nThe others are 8, 12, 15, 20, 23. Look for sums of two of them that are also in the list:\n- 8 + 12 = 20, 8 + 15 = 23 (12 + 15 = 27 belongs to Phoebe, and other sums are too big)\n" +
        "Monica and Chandler are both sums that share Rachel, so Rachel = 8.\n- Case 1: Monica = 8 + 12 = 20 (Ross 12), Chandler = 8 + 15 = 23 (Joey 15). Ross < Joey ✓\n" +
        "- Case 2: Monica = 8 + 15 = 23 (Ross 15), Chandler = 8 + 12 = 20 (Joey 12). Ross < Joey ✗\nSo, Chandler collected 23 marbles.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "The pictograph shows the favourite fruits of some students. X students like Watermelon and Y students like Muskmelon (not shown).\n- X is half the total number of students who like Strawberry and Banana.\n- Y is the total number of students who like Pear and Mango.\n\nWhich fruit is liked by exactly (Y − X) students?",
      fig: picto4([["Strawberry", 22], ["Banana", 10], ["Pear", 8], ["Mango", 18]], "4 students"),
      options: ["Strawberry", "Banana", "Pear", "Mango"], answer: 1,
      solution: "Each full symbol is 4 students, so half a symbol is 2 students.\n- Strawberry: 5½ symbols = 22\n- Banana: 2½ symbols = 10\n- Pear: 2 symbols = 8\n- Mango: 4½ symbols = 18\n" +
        "X = (22 + 10) ÷ 2 = 16\nY = 8 + 18 = 26\nY − X = 26 − 16 = 10, which is the number of students who like Banana.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "The pictograph shows students in a school, with one full symbol = 100 students. Extra symbols (full or half) can be ADDED, but none can be removed, so that:\n- the number of students goes up by exactly 200 every 4 years, and\n- the number of students in every year is a multiple of 100.\n\nWhat is the MINIMUM number of symbols that must be added?",
      fig: picto4([["2010", 10], ["2012", 16], ["2014", 12], ["2016", 22], ["2018", 24]], "100 students"),
      options: ["3½", "4", "4½", "5"], answer: 1,
      solution: "Now: 2010 = 250, 2012 = 400, 2014 = 300, 2016 = 550, 2018 = 600.\nThe 4-year links are 2010 → 2014 → 2018 and 2012 → 2016.\n" +
        "Chain 1: 2010 must be a multiple of 100 and at least 250, so at least 300. Then 2014 = 500 and 2018 = 700 (both are at least the shown 300 and 600 ✓). Adding more would only add more symbols.\n- 2010: 250 → 300, add ½\n- 2014: 300 → 500, add 2\n- 2018: 600 → 700, add 1\n" +
        "Chain 2: 2016 must be at least 550 and a multiple of 100, so at least 600; then 2012 = 400 (the shown 400 ✓).\n- 2012: add 0\n- 2016: 550 → 600, add ½\nTotal = ½ + 2 + 1 + 0 + ½ = 4 symbols.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "A class recorded its favourite colours in a tally chart. The Blue tally was smudged. Later, 4 students changed from Red to Blue, and 3 new students chose Blue. After that, Blue had 2 more students than Red.\n\nHow many students chose Blue at first?",
      fig: `<table class="htab" style="font-size:14px"><tr><td class="b">Red</td><td>${tally(17)}</td></tr><tr><td class="b">Green</td><td>${tally(12)}</td></tr><tr><td class="b">Blue</td><td style="font-weight:800">?</td></tr></table>`,
      options: ["10", "6", "8", "12"], answer: 2,
      solution: "Red has 3 bundles of five and 2 more: 17 students.\nAfter 4 students leave Red: 17 − 4 = 13.\nBlue then has 2 more than Red: 13 + 2 = 15.\n" +
        "Blue gained 4 students from Red and 3 new students: 4 + 3 = 7.\nSo, Blue had 15 − 7 = 8 students at first.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "The bar graph shows the quiz scores of six students. They are grouped as follows:\n- Group 1: scores that are composite numbers\n- Group 2: scores that make a perfect square when added to at least one other student's score\n- Group 3: scores greater than the average of all six scores\n\nHow many students belong to EXACTLY two of these groups?",
      fig: barChart(["A", "B", "C", "D", "E", "F"], [13, 21, 4, 12, 5, 23], 25, 5, "Quiz scores"),
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Scores: A 13, B 21, C 4, D 12, E 5, F 23.\nGroup 1 (composite): 21, 4, 12 → B, C, D (13, 5 and 23 are prime).\n" +
        "Group 2: 13 + 12 = 25, 21 + 4 = 25, 5 + 4 = 9, 23 + 13 = 36 → all six students.\nGroup 3: average = (13 + 21 + 4 + 12 + 5 + 23) ÷ 6 = 78 ÷ 6 = 13. Greater than 13: B, F (A equals 13, so it is not greater).\n" +
        "Count the groups for each student:\n- A: 2 only → 1 group\n- B: 1, 2, 3 → 3 groups\n- C: 1, 2 → 2 ✓\n- D: 1, 2 → 2 ✓\n- E: 2 only → 1\n- F: 2, 3 → 2 ✓\nSo, 3 students (C, D and F).",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Raj saved money every month from January to June. The chart shows his six savings, but arranged from smallest to largest, NOT by month.\n- He saved Rs. 30,000 in total from January to March.\n- He saved nothing in March.\n- The largest total in any two months in a row is Rs. 40,000.\n- He saved more in June than in April.\n\nHow much did Raj save in April?",
      fig: barChart(["", "", "", "", "", ""], [0, 5, 10, 15, 20, 25], 25, 5, "Savings (in Rs. thousands)"),
      options: ["Rs. 15,000", "Rs. 25,000", "Rs. 5,000", "Cannot be determined"], answer: 2,
      solution: "The savings (in thousands) are 0, 5, 10, 15, 20, 25, with a total of 75.\n- March is 0, so January + February = 30: either 5 and 25, or 10 and 20.\n" +
        "- Case 1: January and February are 5 and 25. April, May, June are 10, 15, 20; the biggest two-month total is then at most 30 (Jan + Feb) or 35 (20 + 15), never 40 ✗\n" +
        "- Case 2: January and February are 10 and 20. April, May, June are 5, 15, 25. To make a two-month total of 40, 15 and 25 must be next to each other.\n" +
        "  Orders: 5-15-25, 5-25-15, 15-25-5, 25-15-5. June more than April leaves only 5-15-25 and 5-25-15.\nIn both, April = 5.\nSo, Raj saved Rs. 5,000 in April (even though May and June cannot be found).",
    },
    {
      for: "extra", skill: "EVALUATION",
      stem: "In a pictograph, one symbol stands for 6 books, and Class A is shown by 7½ symbols. The key is then changed so that one symbol stands for 10 books.\n\nHow many symbols will Class A need now?",
      options: ["7½", "4", "5", "4½"], answer: 3,
      solution: "With the old key: 7½ × 6 = 45 books.\nWith the new key: 45 ÷ 10 = 4½ symbols.\nSo, Class A needs 4½ symbols.",
    },
    {
      for: "extra", skill: "EVALUATION",
      stem: "The average score of 5 students is 24. Four of them scored 18, 30, 22 and 26. Then a sixth student who scored 36 joins.\n\nWhat is the new average of all six students?",
      options: ["25", "27", "26", "30"], answer: 2,
      solution: "Total of 5 students = 5 × 24 = 120.\n(The fifth student scored 120 − (18 + 30 + 22 + 26) = 120 − 96 = 24.)\nNew total = 120 + 36 = 156.\nNew average = 156 ÷ 6 = 26.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Each circle in the grid must hold a number from 1 to 6.\n- Every pair of connected circles holds consecutive numbers (they differ by 1).\n- No two circles in the same row or the same column hold the same number.\n- A number can be used in more than one circle.\n\nWhat is the difference between A and B?",
      fig: circGrid4([["A", "", "5"], ["", "B", ""], ["6", "", ""]], [[0, 0, 0, 1], [0, 1, 0, 2], [2, 0, 2, 1], [1, 0, 2, 0], [1, 1, 2, 1], [1, 2, 2, 2]]),
      options: ["1", "2", "4", "3"], answer: 3,
      solution: "- The middle circle of the top row is connected to 5, so it is 4 or 6.\n  If it were 6, A (connected to it) would be 5 or 7. 7 is not allowed, and 5 is already in the top row ✗. So, it is 4.\n" +
        "- A is connected to 4, so A is 3 or 5. 5 is already in the top row, so A = 3.\n- The circles above and to the right of the 6 (in the bottom-left corner) are connected to 6, so they are both 5.\n" +
        "- B is connected to the 5 below it, so B is 4 or 6. The middle column already has 4 at the top, so B = 6.\nDifference = 6 − 3 = 3.",
    },
  ],
  5: [
    {
      for: 1, skill: "PATTERN",
      stem: "Three of these numbers share a property that the fourth does not.\n\nFind the ODD one out.",
      options: ["91", "87", "79", "51"], answer: 2,
      solution: "All four numbers are odd and look like they might be prime, so test each for factors.\n- 91 = 7 × 13 → composite\n- 87 = 3 × 29 (8 + 7 = 15, a multiple of 3) → composite\n- 51 = 3 × 17 (5 + 1 = 6) → composite\n" +
        "- 79: not divisible by 2, 3, 5 or 7 (and 9 × 9 = 81 is already bigger than 79), so 79 is prime.\nSo, 79 is the odd one out: it is the only prime number.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "X is a number made by adding two or more DIFFERENT prime numbers, all less than 15.\n\nWhich of the following CANNOT be a value of X?",
      options: ["12", "30", "37", "39"], answer: 2,
      solution: "The primes less than 15 are 2, 3, 5, 7, 11 and 13. Their total is 41.\n- 12 = 5 + 7 ✓\n- 39 = 41 − 2, so use all except 2: 3 + 5 + 7 + 11 + 13 ✓\n- 30 = 41 − 11, so use all except 11: 2 + 3 + 5 + 7 + 13 ✓\n" +
        "- 37 = 41 − 4. We would have to leave out primes that add up to 4, but no prime or group of different primes adds up to 4 (2 + 2 repeats). Building 37 directly also fails.\nSo, 37 cannot be a value of X.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "The sum of FOUR consecutive natural numbers is Y.\n\nWhich statement about Y is ALWAYS true?",
      options: ["Y is divisible by 4", "Y is divisible by 3", "Y is even but NOT divisible by 4", "Y is odd"], answer: 2,
      solution: "Write the numbers as n, n + 1, n + 2, n + 3. Their sum is 4n + 6.\n- 4n is a multiple of 4, and 6 leaves 2 when divided by 4. So, Y always leaves remainder 2 when divided by 4: it is even but never a multiple of 4.\n" +
        "Check examples:\n- 1 + 2 + 3 + 4 = 10 (even, not divisible by 4, not divisible by 3)\n- 2 + 3 + 4 + 5 = 14 ✓\n- 3 + 4 + 5 + 6 = 18 (divisible by 3 here, but not in the first example)\nSo, Y is always even but not divisible by 4.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "A 3-digit number is ODD, and it is 1 more than a multiple of 3.\n\nHow many different values can it have?",
      options: ["149", "300", "151", "150"], answer: 3,
      solution: "The number is 1 more than a multiple of 3, and it is odd. Such numbers are 1 more than a multiple of 6: 1, 7, 13, 19, …\n(Check: 7 = 6 + 1, odd ✓ and 7 = 6 + 1 = 3 × 2 + 1 ✓)\n" +
        "- The smallest 3-digit one: 102 is a multiple of 6, so 103.\n- The largest 3-digit one: 996 is a multiple of 6, so 997.\nCount: from 103 to 997 in steps of 6 → (997 − 103) ÷ 6 + 1 = 894 ÷ 6 + 1 = 149 + 1 = 150.\nSo, there are 150 such numbers.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "The product of a 2-digit number 'PQ' and 6 is a 3-digit number 'RSQ', where P, Q, R and S are four DIFFERENT digits.\n\nWhich of the following CANNOT be 'RSQ'?",
      options: ["156", "252", "348", "192"], answer: 1,
      solution: "Divide each option by 6 to get PQ, then check that the last digits match and all four digits are different.\n- 156 ÷ 6 = 26 → P = 2, Q = 6, R = 1, S = 5: all different ✓\n" +
        "- 252 ÷ 6 = 42 → P = 4, Q = 2, R = 2, S = 5: Q and R are both 2 ✗\n- 348 ÷ 6 = 58 → P = 5, Q = 8, R = 3, S = 4 ✓\n- 192 ÷ 6 = 32 → P = 3, Q = 2, R = 1, S = 9 ✓\nSo, 252 cannot be 'RSQ'.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Nausheen thinks of SIX consecutive natural numbers. None of them is 1, and exactly THREE of them are prime.\n\nWhat is the sum of the six numbers?",
      options: ["21", "27", "Cannot be determined", "33"], answer: 3,
      solution: "Primes bigger than 3 are odd and are not multiples of 3.\nSix consecutive numbers contain 3 odd numbers, and one of these odd numbers is a multiple of 3. So, if all the numbers are bigger than 3, at most 2 can be prime.\n" +
        "To have 3 primes, the six numbers must include 2 or 3. Without 1, the start can be 2 or 3:\n- 2 to 7: primes 2, 3, 5, 7 → four primes ✗\n- 3 to 8: primes 3, 5, 7 → exactly three ✓\nSum = 3 + 4 + 5 + 6 + 7 + 8 = 33.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "In a code, each number is written using its prime factors, and each prime is replaced by the letter at that position in the alphabet (A = 1, B = 2, C = 3, …).\n6 → BC, 10 → BE, 21 → CG, 12 → BBC\n\nWhat is the code for 286?",
      options: ["BLM", "KM", "BKM", "BKN"], answer: 2,
      solution: "Check the rule: 6 = 2 × 3 → B, C ✓; 10 = 2 × 5 → B, E ✓; 21 = 3 × 7 → C, G ✓; 12 = 2 × 2 × 3 → B, B, C ✓\n" +
        "Break 286 into prime factors:\n- 286 ÷ 2 = 143\n- 143 ÷ 11 = 13\nSo, 286 = 2 × 11 × 13.\nLetters: 2 → B, 11 → K, 13 → M.\nSo, the code is BKM. (KM leaves out the factor 2.)",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "X is made by multiplying THREE DIFFERENT single-digit prime numbers.\n\nWhich statement about X is ALWAYS true?",
      options: ["X is even", "X is a multiple of 5", "X has exactly 8 factors", "X is less than 100"], answer: 2,
      solution: "The single-digit primes are 2, 3, 5 and 7. Choosing three of them gives:\n- 2 × 3 × 5 = 30, 2 × 3 × 7 = 42, 2 × 5 × 7 = 70, 3 × 5 × 7 = 105\nCheck each statement:\n- Even: 105 is odd ✗\n- Multiple of 5: 42 is not ✗\n- Less than 100: 105 is not ✗\n" +
        "- Exactly 8 factors: for 30 they are 1, 2, 3, 5, 6, 10, 15, 30 (8 factors). The same happens for every product of three different primes p, q, r: 1, p, q, r, pq, pr, qr, pqr ✓\nSo, X always has exactly 8 factors.",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "Number names are written one after another in the letter strip below.\nTWOFOURFIVESIXSEVENNINEELEVENTWELVETHIRTEENSEVENTEENTWENTY\n\nThe name of which PRIME number is immediately followed by the name of the NEXT prime number?",
      options: ["7", "11", "13", "17"], answer: 2,
      solution: "Step 1: Split the strip into names: TWO, FOUR, FIVE, SIX, SEVEN, NINE, ELEVEN, TWELVE, THIRTEEN, SEVENTEEN, TWENTY.\n" +
        "Step 2: For each prime, check the name just after it:\n- TWO → FOUR (next prime is 3) ✗\n- FIVE → SIX (next prime is 7) ✗\n- SEVEN → NINE (next prime is 11) ✗\n- ELEVEN → TWELVE (next prime is 13) ✗\n" +
        "- THIRTEEN → SEVENTEEN (next prime after 13 is 17) ✓\n- SEVENTEEN → TWENTY (next prime is 19) ✗\nSo, the answer is 13.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Riya, Tara and Uma were born on prime-numbered dates of the same 30-day month. The month started on a Wednesday.\n- Riya was born on a Monday.\n- Tara was born 10 days after Riya.\n- The difference between the dates of Tara's and Uma's birthdays is 16.\n\nOn which day of the week was Uma born?",
      options: ["Monday", "Tuesday", "Wednesday", "Sunday"], answer: 1,
      solution: "The 1st is a Wednesday, so the Mondays are the 6th, 13th, 20th and 27th. The only prime among them is 13, so Riya was born on the 13th.\n" +
        "Tara: 13 + 10 = 23, which is prime ✓\nUma: 23 − 16 = 7 or 23 + 16 = 39. The month has only 30 days, so Uma was born on the 7th (prime ✓).\n" +
        "The 1st is Wednesday, so the 7th (6 days later) is a Tuesday.\nSo, Uma was born on a Tuesday.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "15 points are numbered 1 to 15 around a circle. Start at point 1 and keep jumping 6 points forward (clockwise), joining each point to the next, until you come back to point 1.\n\nHow many jumps are made, and how many points are NEVER visited?",
      fig: ring5(15),
      options: ["15 jumps, 0 points", "3 jumps, 12 points", "5 jumps, 10 points", "5 jumps, 9 points"], answer: 2,
      solution: "Follow the jumps (after 15 comes 1 again): 1 → 7 → 13 → 4 → 10 → 1.\nThat is 5 jumps, visiting the 5 points 1, 7, 13, 4 and 10, and the lines make a 5-pointed star.\n" +
        "Points never visited: 15 − 5 = 10.\nShortcut: the jumps cover 6, 12, 18, 24, 30 points. 30 is the first multiple of 6 that is also a multiple of 15, so it takes 30 ÷ 6 = 5 jumps.\n[fig:1]\n",
      sfigs: [ring5(15, 6)],
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "24 points are numbered around a circle. You start at point 1 and keep jumping the same number of points forward until you return to point 1.\n\nWith which jump size will you visit ALL 24 points?",
      options: ["9", "10", "7", "14"], answer: 2,
      solution: "You visit every point only if the jump size and 24 have NO common factor other than 1. Otherwise you come back to point 1 early.\n" +
        "- 9 and 24 share the factor 3 → you return after 24 ÷ 3 = 8 jumps, visiting only 8 points ✗\n- 10 and 24 share 2 → only 12 points ✗\n- 14 and 24 share 2 → only 12 points ✗\n" +
        "- 7 and 24 share no factor except 1 → the first multiple of 7 that is also a multiple of 24 is 7 × 24 = 168, so all 24 points are visited ✓\nSo, the jump size is 7.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "I am a 3-digit prime number.\n- All my digits are ODD and DIFFERENT.\n- My digits add up to 13.\n- When my digits are reversed, the new number is also prime, and it is LARGER than me.\n\nWho am I?",
      options: ["751", "157", "571", "193"], answer: 1,
      solution: "Three different odd digits (from 1, 3, 5, 7, 9) that add up to 13: 1 + 3 + 9 and 1 + 5 + 7 only.\nDigits 1, 3, 9:\n- 139 is prime, but 931 = 7 × 133 ✗\n- 193 is prime, but 391 = 17 × 23 ✗\n- 319 = 11 × 29, 913 = 11 × 83, 391 and 931 are not prime ✗\n" +
        "Digits 1, 5, 7:\n- Numbers ending in 5 (175, 715) are not prime ✗\n- 517 = 11 × 47 ✗\n- 571 is prime, but its reverse 175 is not ✗\n- 157 and 751 are both prime ✓\n" +
        "The reverse must be larger, so I am 157 (its reverse 751 is larger).",
    },
  ],
  6: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "A square of side 8 cm is divided into coloured parts as shown. The red and green parts are squares, and the corners of the triangles are at corners or at the midpoints of sides.\n\nWhich relation between the areas is correct?",
      fig: sqDiv6(),
      options: ["Blue = Red + Yellow", "Red = Yellow + Purple", "Green = 2 × Blue", "Yellow + Blue = Red"], answer: 1,
      solution: "The whole square has area 8 × 8 = 64 sq cm.\n- Red and green: squares of side 4 cm → 16 sq cm each.\n- The right half (4 cm × 8 cm = 32 sq cm) holds three triangles.\n" +
        "- Blue: base 8 cm (the right side), height 4 cm → ½ × 8 × 4 = 16 sq cm.\n- Yellow: ½ × 4 × 4 = 8 sq cm; purple: ½ × 4 × 4 = 8 sq cm. (Check: 16 + 8 + 8 = 32 ✓)\n" +
        "Check the options:\n- Blue = Red + Yellow → 16 = 24 ✗\n- Red = Yellow + Purple → 16 = 8 + 8 ✓\n- Green = 2 × Blue → 16 = 32 ✗\n- Yellow + Blue = Red → 24 = 16 ✗",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A rectangle measures 8 cm by 6 cm. It is cut along a diagonal, which is 10 cm long, to form two identical triangles.\n\nWhich of these statements is DEFINITELY FALSE?",
      options: ["Each triangle has a perimeter of 24 cm", "Each triangle has an area of 24 sq cm", "Each triangle has a right angle", "The two triangles together have a perimeter of 28 cm"], answer: 3,
      solution: "- Each triangle has sides 8 cm, 6 cm and 10 cm, so its perimeter is 8 + 6 + 10 = 24 cm ✓\n- The rectangle's area is 8 × 6 = 48 sq cm, so each triangle has 48 ÷ 2 = 24 sq cm ✓\n" +
        "- Each triangle keeps one corner of the rectangle, which is a right angle ✓\n- Together, the perimeters are 24 + 24 = 48 cm, not 28 cm (28 cm is the rectangle's perimeter; the cut adds the 10 cm diagonal twice) ✗\nSo, the last statement is definitely false.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "A large cube is built from 8 small cubes, some grey and some white. Its two layers are shown, as seen from above (the front is at the bottom of each picture).\n\nHow many faces of the large cube have EQUAL grey and white areas?",
      fig: row([lay6(["G", "G", "W", "G"], "Top layer (front ↓)"), lay6(["W", "G", "G", "W"], "Bottom layer (front ↓)")], 30),
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Each face of the large cube shows 4 small squares. A face has equal areas when it shows 2 grey and 2 white.\n" +
        "- Front (front rows of both layers): top W, G; bottom G, W → 2 grey ✓\n- Back: top G, G; bottom W, G → 3 grey ✗\n- Left (left columns): top G, W; bottom W, G → 2 grey ✓\n" +
        "- Right: top G, G; bottom G, W → 3 grey ✗\n- Top (the top layer): G, G, W, G → 3 grey ✗\n- Bottom (the bottom layer): W, G, G, W → 2 grey ✓\nSo, 3 faces (front, left and bottom).",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "A sheet of paper measures 16 cm by 8 cm. Each time, it is folded in half so that its LONGER side becomes half as long.\n\nAfter how many folds will the perimeter of the folded shape first be 16 cm?",
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "Track the size after each fold:\n- Start: 16 × 8 → perimeter 2 × (16 + 8) = 48 cm\n- Fold 1: 8 × 8 → 32 cm\n- Fold 2: 8 × 4 → 24 cm\n- Fold 3: 4 × 4 → 16 cm ✓\nSo, after 3 folds the perimeter is 16 cm.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "The shape is made of squares of side 2 cm. One more square of the same size is to be added, sharing at least one full side with the shape.\n\nIn how many different places can it be added so that the PERIMETER of the shape stays the SAME?",
      fig: poly6(["X..X", "XXXX", "X..X"], 30),
      options: ["2", "3", "6", "4"], answer: 3,
      solution: "A new square has 4 sides. Each side it shares with the shape removes one side from the perimeter, and each side it does not share adds one.\n- Sharing 1 side: −1 + 3 = +2 sides (perimeter grows) ✗\n- Sharing 2 sides: −2 + 2 = 0 (perimeter stays the same) ✓\n" +
        "So, the new square must fit into a corner where it touches the shape on 2 sides.\nThere are 4 such places: the two gaps above the middle row and the two gaps below it (each touches a side column and the middle row).\nSo, there are 4 places.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Five squares of side 2 cm are joined along full sides to make each shape below.\n\nWhich shape has the SMALLEST perimeter?",
      options: [poly6(["XXXXX"]), poly6([".X.", "XXX", ".X."]), poly6(["XX", "XX", "X."]), poly6(["X...", "XXXX"])], optHtml: true, answer: 2,
      solution: "Five separate squares have 5 × 4 = 20 sides. Every place where two squares touch hides 2 sides.\n- Option a (line): 4 joins → 20 − 8 = 12 sides → 24 cm\n- Option b (plus): 4 joins → 12 sides → 24 cm\n" +
        "- Option c: 5 joins (the 2 × 2 block has 4, plus 1 more) → 20 − 10 = 10 sides → 20 cm\n- Option d: 4 joins → 12 sides → 24 cm\nSo, option c has the smallest perimeter, 20 cm. Packing the squares tightly makes more joins and a smaller perimeter.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Rectangles A, B and C are all 12 cm long and 6 cm wide.\n- In A, the rectangle is split into 4 equal strips.\n- In B, the yellow triangle has a base of 6 cm along the bottom and its top corner on the top side.\n- In C, the green triangle has the whole bottom side as its base and a height of 3 cm.\n\nWhich coloured part has the LARGEST area?",
      fig: row([RECT7(`<rect x="0" y="0" width="30" height="60" fill="#ef4444"/>${[30, 60, 90].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="60" stroke="${INK}" stroke-width="1.5"/>`).join("")}`, "A"),
        RECT7(`<polygon points="0,60 60,60 30,0" fill="#facc15" stroke="${INK}" stroke-width="1.5"/>`, "B"), RECT7(`<polygon points="0,60 120,60 120,30" fill="#22c55e" stroke="${INK}" stroke-width="1.5"/>`, "C")], 16),
      options: ["Red", "Yellow", "Green", "All of them have an equal area"], answer: 3,
      solution: "Each rectangle has area 12 × 6 = 72 sq cm.\n- Red: one of 4 equal strips → 72 ÷ 4 = 18 sq cm\n- Yellow: ½ × base × height = ½ × 6 × 6 = 18 sq cm\n- Green: ½ × 12 × 3 = 18 sq cm\nAll three parts have an area of 18 sq cm, even though they look different.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "A photograph measuring 12 cm by 8 cm is stuck on a card, leaving a border of the SAME width all around it. The area of the border is equal to the area of the photograph.\n\nHow wide is the border?",
      options: ["1 cm", "3 cm", "2 cm", "4 cm"], answer: 2,
      solution: "Area of the photograph = 12 × 8 = 96 sq cm.\nThe border has the same area, so the whole card = 96 + 96 = 192 sq cm.\nIf the border is w cm wide, the card is (12 + 2w) cm by (8 + 2w) cm. Try the options:\n" +
        "- w = 1: 14 × 10 = 140 ✗\n- w = 2: 16 × 12 = 192 ✓\n- w = 3: 18 × 14 = 252 ✗\nSo, the border is 2 cm wide.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "The grid shows land shared among three houses: Green, Blue and Purple. Each small block is 20 m by 20 m. The land is then shared again so that all three houses get EQUAL areas.\n\nWhich of these is NOT the exact area gained or lost by any house?",
      fig: land9(["GGGGBB", "GGGGBB", "GGGBBB", "GGGPBB", "PPPPPP", "PPPPPP"]),
      options: ["800 sq m", "1200 sq m", "400 sq m", "1600 sq m"], answer: 3,
      solution: "Each block = 20 × 20 = 400 sq m.\nCount the blocks: Green 14, Blue 9, Purple 13. Total = 36 blocks, so each house should get 36 ÷ 3 = 12 blocks.\n" +
        "- Green: 14 → 12, loses 2 blocks = 800 sq m\n- Blue: 9 → 12, gains 3 blocks = 1200 sq m\n- Purple: 13 → 12, loses 1 block = 400 sq m\nNo house gains or loses 1600 sq m.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A rectangle 4 squares long and 3 squares wide must be filled completely with three pieces, with no gaps and no overlaps. Pieces may be turned or flipped.\n\nWhich set of pieces can fill the rectangle?",
      fig: poly6(["XXXX", "XXXX", "XXXX"], 24).replace(/#fbbf24/g, "#fff"),
      options: [pieces10(["L", "L", "L"]), pieces10(["S", "S", "O"]), pieces10(["P5", "V", "L"]), pieces10(["T", "L", "O"])], optHtml: true, answer: 2,
      solution: "Every set covers 12 squares, so the shapes decide.\n- Option c works: the 5-square piece fills a 2 × 2 corner plus one square below it; the L fills the opposite end column and one more square; the 3-square corner piece fills the gap left in the middle.\n[fig:1]\n" +
        "- Option a: an L in a corner always leaves a single trapped square or a gap no L can fill.\n- Option b: the S pieces always leave a notch that the 2 × 2 square cannot fill.\n- Option d: after the T and the square are placed, the space left is never an L shape.\nSo, option c can fill the rectangle.",
      sfigs: [grid([["#f97316", "#f97316", "#3b82f6", "#3b82f6"], ["#f97316", "#f97316", "#22c55e", "#3b82f6"], ["#f97316", "#22c55e", "#22c55e", "#3b82f6"]], 30)],
    },
    {
      for: "extra", skill: "EVALUATION",
      stem: "A square garden has a perimeter of 48 m. A path 2 m wide runs along the INSIDE of its boundary.\n\nWhat is the area of the path?",
      options: ["96 sq m", "80 sq m", "64 sq m", "88 sq m"], answer: 1,
      solution: "Side of the garden = 48 ÷ 4 = 12 m, so its area is 12 × 12 = 144 sq m.\nThe path is inside the boundary, so the part left in the middle has side 12 − 2 − 2 = 8 m: area 8 × 8 = 64 sq m.\n" +
        "Area of the path = 144 − 64 = 80 sq m.\n(96 sq m would be the mistake of taking 4 strips of 12 × 2 and counting the corners twice.)",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A rectangle has a perimeter of 30 cm. Its length and breadth are whole numbers of centimetres.\n\nWhat is the LARGEST possible area of the rectangle?",
      options: ["56 sq cm", "54 sq cm", "50 sq cm", "60 sq cm"], answer: 0,
      solution: "Length + breadth = 30 ÷ 2 = 15 cm. List the whole-number pairs and their areas:\n- 14 × 1 = 14, 13 × 2 = 26, 12 × 3 = 36, 11 × 4 = 44, 10 × 5 = 50, 9 × 6 = 54, 8 × 7 = 56\n" +
        "The closer the length and breadth are, the larger the area. 7.5 × 7.5 is not allowed (not whole numbers).\nSo, the largest area is 8 × 7 = 56 sq cm.",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "Place the numbers 1, 3, 7 and 9 in the empty cells, one in each, so that the sum of every two NEIGHBOURING cells is greater than 9 but less than 17.\n\nWhat number comes in place of A?",
      fig: cellTable([["8", "A", "", "13", "", ""]], 44),
      options: ["A = 3", "A = 7", "A = 1", "A = 9"], answer: 1,
      solution: "- The cell after 13 must add to 13 and stay below 17, so it is 1 or 3 (13 + 7 = 20 ✗, 13 + 9 = 22 ✗).\n- The cell before 13 also must be 1 or 3. So 1 and 3 go on the two sides of 13.\n" +
        "- The last cell then holds 7 or 9 next to 1 or 3. 3 + 7 = 10 ✓, 3 + 9 = 12 ✓, 1 + 9 = 10 ✓, 1 + 7 = 8 ✗.\n- A is next to 8 and holds 7 or 9: 8 + 9 = 17 is not less than 17 ✗, so A = 7 (8 + 7 = 15 ✓).\n" +
        "- Then the last cell is 9, so the cell before it must be 1 (1 + 9 = 10 ✓), and the cell after A is 3 (7 + 3 = 10 ✓, 3 + 13 = 16 ✓).\nFinal: 8, 7, 3, 13, 1, 9. So, A = 7.",
    },
  ],
  7: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "Aashay's marks in four subjects are:\nDance: 17/20, Maths: 33/40, Science: 42/50, Art: 21/24\n\nArrange the subjects from his BEST to his WORST performance.",
      options: ["Dance – Art – Science – Maths", "Art – Dance – Science – Maths", "Art – Science – Dance – Maths", "Science – Art – Dance – Maths"], answer: 1,
      solution: "Change every mark to marks out of 100 (a percentage):\n- Dance: 17/20 = 85/100\n- Maths: 33/40 = 82.5/100\n- Science: 42/50 = 84/100\n- Art: 21/24 = 7/8 = 87.5/100\n" +
        "From best to worst: Art (87.5), Dance (85), Science (84), Maths (82.5).",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "Each grid is matched with a fraction using the same rule.\n\nWhat will come in place of \"?\"",
      fig: row([lab(shGrid7(3, 3, [0, 2, 4, 8]), "4/5"), lab(shGrid7(3, 4, [0, 5, 6, 11]), "1/2"), lab(shGrid7(4, 4, [0, 3, 5, 10, 12, 15]), "3/5"), lab(shGrid7(4, 5, [0, 2, 4, 6, 8, 12, 15, 19]), "?")], 18),
      options: ["2/5", "8/20", "2/3", "3/5"], answer: 2,
      solution: "Count the shaded and unshaded cells in each grid:\n- Grid 1: 4 shaded, 5 unshaded → 4/5 ✓\n- Grid 2: 4 shaded, 8 unshaded → 4/8 = 1/2 ✓\n- Grid 3: 6 shaded, 10 unshaded → 6/10 = 3/5 ✓\n" +
        "Rule: shaded ÷ unshaded, in its simplest form. (It is NOT shaded ÷ total: grid 1 would be 4/9.)\n- Grid 4: 8 shaded, 12 unshaded → 8/12 = 2/3.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Arrange these fractions in ascending order: 7/12, 5/8, 2/3, 11/18, 3/4\n\nWhich option lies BETWEEN the 2nd and the 3rd fractions of the arrangement?",
      options: ["3/5", "13/21", "7/11", "9/14"], answer: 1,
      solution: "Use the common denominator 72: 7/12 = 42/72, 5/8 = 45/72, 2/3 = 48/72, 11/18 = 44/72, 3/4 = 54/72.\nAscending: 7/12, 11/18, 5/8, 2/3, 3/4. The 2nd is 11/18 and the 3rd is 5/8.\n" +
        "Compare each option with 11/18 and 5/8 (cross-multiply):\n- 3/5: 3 × 18 = 54 < 5 × 11 = 55, so 3/5 < 11/18 ✗\n- 13/21: 13 × 18 = 234 > 21 × 11 = 231, so 13/21 > 11/18; and 13 × 8 = 104 < 21 × 5 = 105, so 13/21 < 5/8 ✓\n" +
        "- 7/11: 7 × 8 = 56 > 11 × 5 = 55, so 7/11 > 5/8 ✗\n- 9/14: 9 × 8 = 72 > 14 × 5 = 70, so 9/14 > 5/8 ✗\nSo, 13/21 lies between them.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Two operations (from +, −, × and ÷) are placed at P and Q:\n(3/4  P  2/3)  Q  1/3 = 3/2\n\nWhich operations make the statement true?",
      options: ["P = ÷, Q = ×", "P = ×, Q = ÷", "P = +, Q = −", "P = ×, Q = +"], answer: 1,
      solution: "Test each option, working out the bracket first:\n- ÷ then ×: 3/4 ÷ 2/3 = 3/4 × 3/2 = 9/8; 9/8 × 1/3 = 3/8 ✗\n- × then ÷: 3/4 × 2/3 = 6/12 = 1/2; 1/2 ÷ 1/3 = 1/2 × 3 = 3/2 ✓\n" +
        "- + then −: 3/4 + 2/3 = 17/12; 17/12 − 1/3 = 13/12 ✗\n- × then +: 1/2 + 1/3 = 5/6 ✗\nSo, P is × and Q is ÷.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A class has 48 students, and 3/8 of them are boys. Of the girls, 2/5 like singing and 3/5 like dancing. 6 girls like neither singing nor dancing.\n\nWhat fraction of the WHOLE CLASS are girls who like BOTH singing and dancing?",
      options: ["1/5", "1/8", "1/6", "1/10"], answer: 1,
      solution: "- Boys = 3/8 × 48 = 18, so girls = 48 − 18 = 30.\n- Singing: 2/5 × 30 = 12 girls. Dancing: 3/5 × 30 = 18 girls.\n- Girls who like at least one activity = 30 − 6 = 24.\n" +
        "- 12 + 18 = 30 counts the girls who like both twice, so both = 30 − 24 = 6 girls.\nFraction of the whole class = 6/48 = 1/8.\n(6/30 = 1/5 is the fraction of the GIRLS, not of the class.)",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Tim has some sons, some daughters and 34 grandchildren.\n- 3/5 of his children are sons.\n- Each of his sons has 2 sons and 1 daughter.\n- Each of his daughters has 1 son and 3 daughters.\n\nHow many GRANDDAUGHTERS does Tim have?",
      options: ["12", "16", "18", "20"], answer: 2,
      solution: "3/5 of the children are sons, so for every 3 sons there are 2 daughters.\nOne group of 3 sons and 2 daughters gives 3 × 3 + 2 × 4 = 9 + 8 = 17 grandchildren.\n34 ÷ 17 = 2 groups, so Tim has 6 sons and 4 daughters.\n" +
        "Granddaughters:\n- From sons: 6 × 1 = 6\n- From daughters: 4 × 3 = 12\nTotal = 6 + 12 = 18 granddaughters.",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "Look at the series: 2/3, 5/6, 1, 7/6, 4/3, …\n\nWhich of the following statements is DEFINITELY true?",
      options: ["The 10th term is 2", "The sum of the 4th and 6th terms is 5/2", "The 15th term is 3", "The difference between the 12th and 4th terms is 3/2"], answer: 2,
      solution: "Write every term with denominator 6: 4/6, 5/6, 6/6, 7/6, 8/6, … Each term goes up by 1/6, and term n = (n + 3)/6.\n- 10th term = 13/6, not 2 ✗\n" +
        "- 4th + 6th = 7/6 + 9/6 = 16/6 = 8/3, not 5/2 ✗\n- 15th term = 18/6 = 3 ✓\n- 12th − 4th = 15/6 − 7/6 = 8/6 = 4/3, not 3/2 ✗\nSo, the 15th term is 3.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Aman and Samarth take the same exam and both attempt every question.\n- Aman: \"1/4 of my answers were wrong.\"\n- Samarth: \"9 of my answers were wrong.\"\n- Together, they got 4/5 of all their answers right.\n\nHow many questions did Aman get right?",
      options: ["15", "45", "51", "40"], answer: 1,
      solution: "Let the exam have N questions. Together they answered 2N questions, and 1/5 of them were wrong: 2N ÷ 5.\nWrong answers: Aman N/4 + Samarth 9 = 2N/5.\n" +
        "Try values of N that are multiples of 4 and 5 (so both fractions are whole): N = 20 → 5 + 9 = 14 but 2N/5 = 8 ✗; N = 40 → 10 + 9 = 19 vs 16 ✗; N = 60 → 15 + 9 = 24 vs 24 ✓\n" +
        "So, N = 60. Aman got 1/4 × 60 = 15 wrong and 60 − 15 = 45 right.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Raju's age is 3/4 of his brother's age, and his sister's age is 2/3 of Raju's age. One of the three is 24 years old.\n\nWhich of these CANNOT be the brother's age?",
      options: ["32 years", "48 years", "24 years", "36 years"], answer: 3,
      solution: "Try each person as the 24-year-old:\n- Brother 24: Raju = 3/4 × 24 = 18, sister = 2/3 × 18 = 12 ✓\n- Raju 24: brother = 24 × 4/3 = 32, sister = 16 ✓\n- Sister 24: Raju = 24 × 3/2 = 36, brother = 36 × 4/3 = 48 ✓\n" +
        "The brother can be 24, 32 or 48 years old, but not 36.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Three bars of chocolate of the same size are cut into equal pieces: Blue into 6, Yellow into 8, and Green into 12.\n\nWhich statement is correct?",
      fig: `<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${bar7(6, "#93c5fd", "Blue")}${bar7(8, "#fde68a", "Yellow")}${bar7(12, "#86efac", "Green")}</div>`,
      options: ["3 Yellow pieces = 4 Green pieces", "1 Blue + 1 Yellow = 3 Green pieces", "2 Blue + 2 Green = 4 Yellow pieces", "5 Green pieces = 3 Yellow pieces"], answer: 2,
      solution: "Use 24ths of a bar: a Blue piece = 1/6 = 4/24, a Yellow piece = 1/8 = 3/24, a Green piece = 1/12 = 2/24.\n" +
        "- 3 Yellow = 9/24, 4 Green = 8/24 ✗\n- 1 Blue + 1 Yellow = 7/24, 3 Green = 6/24 ✗\n- 2 Blue + 2 Green = 8/24 + 4/24 = 12/24; 4 Yellow = 12/24 ✓\n- 5 Green = 10/24, 3 Yellow = 9/24 ✗",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Riya spends 1/3 of her money on books and then 1/4 of the REMAINING money on food. She has Rs. 300 left.\n\nHow much money did she have at first?",
      options: ["Rs. 900", "Rs. 600", "Rs. 1200", "Rs. 720"], answer: 1,
      solution: "After books, 2/3 of the money is left. She spends 1/4 of that, so 3/4 of it is left.\nMoney left = 3/4 × 2/3 = 1/2 of the money at first.\n1/2 of the money = Rs. 300, so she had Rs. 600.\nCheck: books 200, left 400; food 100, left 300 ✓",
    },
    {
      for: "extra", skill: "EVALUATION",
      stem: "Which of these fractions is CLOSEST to 1/2?",
      options: ["5/11", "7/13", "9/17", "4/9"], answer: 2,
      solution: "Find how far each fraction is from 1/2:\n- 5/11: 1/2 − 5/11 = 11/22 − 10/22 = 1/22\n- 7/13: 7/13 − 1/2 = 14/26 − 13/26 = 1/26\n- 9/17: 9/17 − 1/2 = 18/34 − 17/34 = 1/34\n- 4/9: 1/2 − 4/9 = 9/18 − 8/18 = 1/18\n" +
        "The smallest gap is 1/34, so 9/17 is closest to 1/2.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "A lies on Mondays, Thursdays and Saturdays, and tells the truth on other days. B lies on Tuesdays, Thursdays and Sundays, and tells the truth on other days.\nToday, A says to C: \"Yesterday, I was lying.\" B also says to C: \"Yesterday, I was lying.\"\nA LIED to C and B told the TRUTH.\n\nWhich day is today?",
      options: ["Wednesday", "Monday", "Friday", "Saturday"], answer: 1,
      solution: "B told the truth, so today is a truth day for B, and B really lied yesterday.\nB's lying days are Tuesday, Thursday and Sunday, so today is the day after one of them: Wednesday, Friday or Monday. All three are truth days for B ✓\n" +
        "A lied, so today is one of A's lying days (Monday, Thursday, Saturday), and the statement is false: A told the truth yesterday.\n- Wednesday and Friday are truth days for A ✗\n- Monday: a lying day for A ✓, and yesterday (Sunday) A told the truth ✓\nSo, today is Monday.",
    },
  ],
  8: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "The figure is a rectangle divided into 12 equal small squares (4 across and 3 down).\n\nHow many squares of ALL sizes are there in the figure?",
      fig: segGrid(3, 4),
      options: ["12", "17", "24", "20"], answer: 3,
      solution: "Count the squares size by size:\n- 1 × 1 squares: 4 × 3 = 12\n- 2 × 2 squares: 3 across × 2 down = 6\n- 3 × 3 squares: 2 across × 1 down = 2\n- 4 × 4 squares: none (the figure is only 3 squares tall)\nTotal = 12 + 6 + 2 = 20 squares.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A 4 × 4 grid of squares has the four short lines around its centre point removed, as shown.\n\nHow many squares of ALL sizes can be seen in the figure now?",
      fig: segGrid(4, 4, [["h", 2, 1], ["h", 2, 2], ["v", 1, 2], ["v", 2, 2]]),
      options: ["30", "18", "21", "17"], answer: 1,
      solution: "A square counts only if all four of its sides are fully drawn.\n- 1 × 1: the 4 small squares around the centre have lost a side, so 16 − 4 = 12\n" +
        "- 2 × 2: of the 9 possible ones, every 2 × 2 square except the one in the middle needs one of the removed lines on its border. The middle 2 × 2 square is still complete → 1\n" +
        "- 3 × 3: all 4 are complete (the removed lines are inside them) → 4\n- 4 × 4: the outer square → 1\nTotal = 12 + 1 + 4 + 1 = 18 squares. (A full 4 × 4 grid would have 30.)",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "24 matchsticks make a 3 × 3 grid of squares. This figure contains 14 squares of all sizes.\n\nWhat is the MINIMUM number of matchsticks that must be removed so that NO square of any size is left?",
      fig: segGrid(3, 3, [], 40, "#b45309"),
      options: ["4", "5", "7", "6"], answer: 3,
      solution: "There are 9 small squares, 4 squares of size 2 × 2 and 1 large square: 14 in all.\n" +
        "- The 4 corner squares and the centre square do not share any matchstick with each other, so at least 5 sticks are needed just for them.\n" +
        "- With only 5 sticks, each one must come from a different one of these 5 squares. Checking every such choice, some square (the large square, a 2 × 2 square or a middle-edge square) is always left complete. So, 5 is not enough.\n" +
        "- 6 sticks are enough: remove the top stick of the top-left square, all three sticks of the first inner horizontal line, the stick between the middle-right and bottom-right squares, and the stick between the bottom-left and bottom-middle squares. No square of any size is left.\n[fig:1]\nSo, at least 6 matchsticks must be removed.",
      sfigs: [segGrid(3, 3, [["h", 0, 0], ["h", 1, 0], ["h", 1, 1], ["h", 1, 2], ["h", 2, 2], ["v", 2, 1]], 40, "#b45309")],
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "A 3 × 3 square must be made using exactly 3 of these shapes. The shapes cannot be rotated, flipped or overlapped.\n\nWhich shape will NOT be used?",
      fig: row([lab(poly6(["XX", "X."], 22), "A"), lab(poly6([".X", "XX", ".X"], 22), "B"), lab(poly6(["XX"], 22), "C"), lab(poly6(["XXX"], 22), "D")], 22),
      options: ["A", "B", "C", "D"], answer: 3,
      solution: "The square has 9 cells. Sizes: A = 3, B = 4, C = 2, D = 3. Three shapes adding up to 9: A + B + C or B + C + D.\n" +
        "- A, B, C: put A in the top-left corner (cells: top-left, top-middle, middle-left), B down the right side (top-right, middle-middle, middle-right, bottom-right), and C across the bottom-left (bottom-left, bottom-middle). The square is filled ✓\n" +
"- B, C, D: B fills three rows of one column and the middle of the next. If B is on the right, the cells left are 2 in the top row, 1 in the middle row and 2 in the bottom row; if B is on the left, the rows have 2, 1 and 2 cells again. D needs 3 empty cells in one row, so it never fits ✗\n" +
        "So, shape D is not used.\n[fig:1]\n",
      sfigs: [grid([["#f97316", "#f97316", "#3b82f6"], ["#f97316", "#3b82f6", "#3b82f6"], ["#22c55e", "#22c55e", "#3b82f6"]], 30)],
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Four pieces together form a 4 × 4 square. Three of the pieces are shown. The pieces cannot be rotated or flipped.\n\nWhich option is the fourth piece?",
      fig: row([poly6(["XXX", "X.."], 22), poly6(["X", "X", "X", "X"], 22), poly6(["XX", "XX"], 22)], 22),
      options: [poly6(["..X", "XXX"], 22), poly6(["X..", "XXX"], 22), poly6(["XX", "X.", "X."], 22), poly6(["XXX", "..X"], 22)], optHtml: true, answer: 1,
      solution: "The square has 16 cells and the three pieces cover 4 + 4 + 4 = 12, so the fourth piece has 4 cells.\n" +
        "- The straight piece of 4 can only stand upright, so it fills one whole column. Put it on the right.\n- The L piece (3 across, 1 down) fits in the top-left corner. The 2 × 2 square fits below its long arm.\n" +
        "- The cells left are the first cell of row 3 and the first three cells of row 4: 1 cell on top of 3 cells in a row.\n[fig:1]\nThis is the shape in option b. The other options have the same shape turned or flipped, which is not allowed.",
      sfigs: [grid([["#f97316", "#f97316", "#f97316", "#3b82f6"], ["#f97316", "#22c55e", "#22c55e", "#3b82f6"], ["#a855f7", "#22c55e", "#22c55e", "#3b82f6"], ["#a855f7", "#a855f7", "#a855f7", "#3b82f6"]], 30)],
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Many copies of this L-shaped piece (3 small squares) are to be joined, without gaps or overlaps, to make a SQUARE. The pieces may be rotated.\n\nWhat is the SMALLEST number of pieces needed?",
      fig: poly6(["X.", "XX"], 30),
      options: ["3", "6", "12", "It is not possible"], answer: 2,
      solution: "Each piece covers 3 cells, so the square's area must be a multiple of 3: its side must be 3, 6, 9, …\n" +
        "- Side 3 (3 pieces): each L fits inside a 2 × 2 box, so it can cover at most ONE corner of a 3 × 3 square. The 4 corners would need 4 pieces, but only 3 fit ✗\n" +
        "- Side 6: two L pieces make a 2 × 3 rectangle, and six such rectangles make a 6 × 6 square ✓\nPieces needed = 36 ÷ 3 = 12.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Card A is turned over like a page (flipped from left to right) and then placed exactly on top of card B.\n\nWhich digit will lie exactly on top of the SAME digit?",
      fig: row([lab(digits8([["1", "", "4"], ["", "2", ""], ["3", "", "5"]]), "Card A"), lab(digits8([["4", "", ""], ["", "3", "1"], ["", "", "5"]]), "Card B")], 30),
      options: ["5", "4", "1", "2"], answer: 1,
      solution: "Flipping left to right swaps the left and right columns; the middle column stays.\nCard A after flipping:\n- Top row: 4, _, 1\n- Middle row: _, 2, _\n- Bottom row: 5, _, 3\n" +
        "Compare with card B:\n- Top-left: 4 on 4 ✓\n- Top-right: 1 on an empty cell\n- Middle: 2 on 3 ✗\n- Bottom-left: 5 on an empty cell; bottom-right: 3 on 5 ✗\nSo, only the 4s match.\n(Without flipping, the 5s would match: that is the trap.)",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Four IDENTICAL paper sheets are joined along their sides, without gaps or overlaps, to form a square.\n\nWhich shape CANNOT be the shape of each sheet?",
      options: ["Square", "Rectangle", "Right-angled triangle", "Regular hexagon"], answer: 3,
      solution: "- Square: 4 small squares make a 2 × 2 square ✓\n- Rectangle: 4 long strips side by side make a square (for example, 4 strips of 8 cm × 2 cm) ✓\n" +
        "- Right-angled triangle: the two diagonals cut a square into 4 identical right-angled triangles ✓\n- Regular hexagon: every corner of a regular hexagon is 120°. A square's corner is 90°, which cannot be made from 120° corners, so hexagons can never form a square ✗",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "How many triangles are there in this figure? (A square with both its diagonals and both lines joining the midpoints of opposite sides.)",
      fig: unionJack(),
      options: ["8", "12", "16", "20"], answer: 2,
      solution: "Count the triangles by size:\n- Smallest: the four lines through the centre cut the square into 8 small triangles → 8\n" +
        "- Two small triangles together: each side of the square is the base of a triangle whose top corner is the centre → 4\n" +
        "- Four small triangles together: each diagonal cuts the square into 2 halves, and there are 2 diagonals → 4\nNo other three corners are all joined by lines.\nTotal = 8 + 4 + 4 = 16 triangles.",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "A 4 × 4 grid is filled with three patterns: ● (Pattern 1), ▲ (Pattern 2) and ■ (Pattern 3). No two cells that share a side can have the same pattern. Some cells are already filled.\n\nWhen the grid is completed, which pattern appears the MOST?",
      fig: patGrid8(["...1", "3.2.", "13..", "2.3."]),
      options: ["Pattern 2", "Pattern 3", "Pattern 1", "Patterns 1 and 3 equally"], answer: 2,
      solution: "Fill the cells that have only one choice, one at a time:\n- Row 4, column 2: next to ■, ■ and ▲ → ●\n- Row 3, column 3: next to ■, ▲ and ■ → ●\n- Row 2, column 2: next to ■, ▲ and ■ → ●\n" +
        "- Row 1, column 3: above ▲ and next to ● → ■; then row 1, column 2: next to ■ and above ● → ▲; row 1, column 1: next to ▲ and above ■ → ●\n- Row 2, column 4: below ● and next to ▲ → ■; row 3, column 4: below ■ and next to ● → ▲; row 4, column 4: below ▲ and next to ■ → ●\n" +
        "Completed grid:\n- ● ▲ ■ ●\n- ■ ● ▲ ■\n- ● ■ ● ▲\n- ▲ ● ■ ●\nCount: ● = 7, ▲ = 4, ■ = 5. So, Pattern 1 appears the most.",
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "A staircase of squares is made with matchsticks, with 1, 2, 3 and 4 squares in its rows, as shown.\n\nHow many matchsticks are used?",
      fig: stair8(),
      options: ["24", "30", "28", "40"], answer: 2,
      solution: "Count the horizontal and vertical sticks separately.\n- Horizontal lines: the top edge has 1 stick, then the lines below rows 1, 2, 3 and 4 have 2, 3, 4 and 4 sticks → 1 + 2 + 3 + 4 + 4 = 14\n" +
        "- Vertical lines: a row of n squares needs n + 1 upright sticks → 2 + 3 + 4 + 5 = 14\nTotal = 14 + 14 = 28 matchsticks.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A square sheet is folded in half to make a rectangle, and then folded in half again to make a smaller SQUARE. The small square has a perimeter of 12 cm.\n\nWhat was the perimeter of the original sheet?",
      options: ["24 cm", "48 cm", "36 cm", "18 cm"], answer: 0,
      solution: "The small square has side 12 ÷ 4 = 3 cm.\nUnfold once: the rectangle is 3 cm by 6 cm.\nUnfold again: the original square is 6 cm by 6 cm.\nPerimeter = 4 × 6 = 24 cm.\n(The area became 4 times smaller, but the side only 2 times smaller.)",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Some EMPTY cells of the grid must be shaded. Each number tells how many shaded cells share a SIDE with it. Cells with numbers are never shaded.\n\nHow many cells must be shaded?",
      fig: cellTable([["0", "", "2", ""], ["", "", "", ""], ["", "3", "", "1"], ["", "0", "", ""]], 40),
      options: ["4", "6", "5", "7"], answer: 2,
      solution: "Name the cells by row and column (row 1 at the top).\n- The 0 in row 1: its neighbours (row 1 col 2, row 2 col 1) are not shaded.\n- The 0 in row 4: its neighbours (row 4 cols 1 and 3) are not shaded.\n" +
        "- The 3 in row 3: its empty neighbours are row 2 col 2, row 3 col 1 and row 3 col 3 (the cell below is a number). All three must be shaded.\n" +
        "- The 2 in row 1: its empty neighbours are row 1 col 2 (not shaded), row 1 col 4 and row 2 col 3, so both of these are shaded.\n" +
        "- The 1 in row 3: row 3 col 3 is already shaded, so row 2 col 4 and row 4 col 4 are not.\nShaded cells: row 1 col 4, row 2 col 2, row 2 col 3, row 3 col 1, row 3 col 3 → 5 cells.",
    },
  ],
  9: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Card A is placed exactly on top of card B, without turning it.\n\nIn how many places does a letter with a VERTICAL line of symmetry lie on a shape that ALSO has a vertical line of symmetry?",
      fig: row([lab(card9([["M", "B", "T", "A"], ["U", "E", "Y", "K"]].map((r) => r.map((k) => `<span style="font-size:26px">${k}</span>`))), "Card A"),
        lab(card9([[sh9("square"), sh9("circle"), sh9("para"), sh9("star")], [sh9("rtri"), sh9("arrow"), sh9("pent"), sh9("tri")]]), "Card B")], 24),
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Letters with a vertical line of symmetry: M, T, A, U, Y (not B, E, K, which have a horizontal line).\nShapes with a vertical line of symmetry: square, circle, star, pentagon, triangle (not the slanted parallelogram, the right-angled triangle, or the arrow, which has only a horizontal line).\n" +
        "Check each place:\n- M on square ✓\n- B on circle: B ✗\n- T on parallelogram: shape ✗\n- A on star ✓\n- U on right-angled triangle: shape ✗\n- E on arrow ✗\n- Y on pentagon ✓\n- K on triangle: K ✗\nSo, there are 3 such places.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A square sheet is folded in half from LEFT to RIGHT, and then in half again from TOP to BOTTOM. One hole is punched in the TOP-RIGHT small square of the folded sheet.\n\nWhich option shows the sheet when it is opened?",
      options: [holes9([[0, 0], [0, 3], [3, 0], [3, 3]], true), holes9([[1, 1], [1, 2], [2, 1], [2, 2]], true), holes9([[1, 3], [2, 3]], true), holes9([[1, 0], [1, 3], [2, 0], [2, 3]], true)], optHtml: true, answer: 3,
      solution: "Think of the sheet as a 4 × 4 grid. After both folds, the folded sheet sits over the bottom-right quarter (rows 3–4, columns 3–4).\n" +
        "- Its top-right small square is row 3, column 4. Punch there.\n- Unfold top to bottom: the hole is mirrored across the middle line into row 2, column 4.\n" +
        "- Unfold left to right: both holes are mirrored across the middle line into column 1: rows 2 and 3.\nHoles: rows 2 and 3 of the left and right edge columns.\n(Option a puts the holes in the corners, option b in the centre, and option c forgets the second unfolding.)",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Each picture is a mirror image of the one before it. The mirror is used left-right, then top-bottom, then left-right, and so on.\n\nWhat will come in place of \"?\"",
      fig: row([g3x3([[0, 0], [0, 1], [1, 0], [1, 2]]), "→", g3x3([[0, 2], [0, 1], [1, 2], [1, 0]]), "→", g3x3([[2, 2], [2, 1], [1, 2], [1, 0]]), "→", g3x3([[2, 0], [2, 1], [1, 0], [1, 2]]), "→", `<span class="hsq" style="width:60px;height:60px">?</span>`], 8),
      options: [g3x3([[2, 2], [2, 1], [1, 2], [1, 0]]), g3x3([[0, 0], [0, 1], [1, 0], [1, 2]]), g3x3([[0, 2], [0, 1], [1, 2], [1, 0]]), g3x3([[2, 0], [2, 1], [1, 0], [1, 2]])], optHtml: true, answer: 1,
      solution: "The steps are: left-right mirror, top-bottom mirror, left-right mirror, and next a top-bottom mirror.\n- Picture 4 has its purple cells in the bottom row (left and middle) and the middle row (left and right).\n" +
        "- A top-bottom mirror moves the bottom row to the top: purple cells in the top row (left and middle) and the middle row (left and right).\nThis is exactly picture 1. Two left-right and two top-bottom mirrors cancel out, so the pattern returns to the start.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Only the top-left quarter of a design is shown. The design is completed so that BOTH dotted red lines become lines of symmetry.\n\nHow many squares will be shaded in the completed design?",
      fig: quarter9(),
      options: ["10", "15", "25", "20"], answer: 3,
      solution: "The top-left quarter has 5 shaded squares.\n- Mirroring across the vertical line copies them into the top-right quarter: 5 more.\n- Mirroring across the horizontal line copies the whole top half into the bottom half: 10 more.\n" +
        "No square lies on a red line, so no copy lands on another.\nTotal = 5 × 4 = 20 shaded squares.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "A square sheet is folded in half and in half again, making a smaller square. The corner of the folded square that is at the CENTRE of the original sheet is cut off with one straight cut, the same distance from the corner along both edges.\n\nHow many lines of symmetry does the opened sheet have?",
      options: ["2", "8", "4", "1"], answer: 2,
      solution: "The cut removes a small right-angled triangle from the centre corner. Unfolding twice copies it four times around the centre, making a small square hole turned like a diamond.\n" +
        "- The sheet is still a square with all its corners: it has 4 lines of symmetry (2 through the middles of opposite sides and 2 diagonals).\n- The diamond-shaped hole is centred, and each of those 4 lines also cuts it into two mirror halves.\nSo, the opened sheet has 4 lines of symmetry.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Each square of the grid has a black shape. A shape has 90° rotational symmetry if it looks the same after a quarter turn about its centre.\n\nHow many squares are next to (share a side with) EXACTLY TWO squares whose shapes have 90° rotational symmetry?",
      fig: cellTable([[sh9("square"), sh9("tri"), sh9("hex"), sh9("circle")], [sh9("rect"), sh9("plus"), sh9("star"), sh9("square")]], 50),
      options: ["1", "2", "4", "3"], answer: 3,
      solution: "First find the shapes with 90° rotational symmetry: the two squares, the circle and the plus. (The triangle needs 120°, the hexagon 60° — not 90° — the rectangle 180°, and the 5-pointed star 72°.)\n" +
        "Count each square's neighbours that have it:\n- Top row: square 0; triangle 2 (square, plus) ✓; hexagon 1 (circle); circle 1 (square below)\n" +
        "- Bottom row: rectangle 2 (square above, plus) ✓; plus 0; star 2 (plus, square) ✓; square 1 (circle)\nSo, 3 squares.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "A paper sheet is a regular hexagon. Three possible straight cuts are drawn: AB, CD and EF.\n\nAlong which line should it be cut to get two IDENTICAL PENTAGONS?",
      fig: hex9(),
      options: ["AB", "CD", "EF", "None of these"], answer: 2,
      solution: "- CD joins two opposite corners. Each piece has 3 sides of the hexagon + the cut = 4 sides: two identical quadrilaterals ✗\n" +
        "- EF joins the midpoints of two opposite sides. Each piece has 2 full sides, 2 half sides and the cut = 5 sides, and the two pieces are mirror images: two identical pentagons ✓\n" +
        "- AB joins a corner to the midpoint of a side that is not opposite. The pieces have different numbers of sides (one has 4, the other 5) ✗\nSo, cut along EF.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Eight shapes are shown, each with a dotted line.\n\nIn how many shapes is the dotted line a line of symmetry?",
      fig: row([dash9("15,15 75,15 75,75 15,75", [15, 15, 75, 75], 1), dash9("5,20 85,20 85,60 5,60", [5, 20, 85, 60], 2), dash9("25,20 85,20 65,60 5,60", [15, 40, 75, 40], 3), dash9("25,15 65,15 85,65 5,65", [45, 8, 45, 72], 4),
        dash9("25,5 65,5 85,40 65,75 25,75 5,40", [5, 40, 85, 40], 5), dash9("5,20 85,20 85,60 5,60", [45, 12, 45, 68], 6), dash9("10,10 10,70 80,70", [10, 70, 45, 40], 7), dash9(pentPts.pts, [45, 8, pentPts.mid[0], pentPts.mid[1]], 8)], 6),
      options: ["4", "6", "3", "5"], answer: 3,
      solution: "A line of symmetry folds the shape onto itself exactly.\n- 1 Square, diagonal ✓\n- 2 Rectangle, diagonal ✗ (the halves do not match when folded)\n- 3 Slanted parallelogram, line across the middle ✗ (a parallelogram has no line of symmetry)\n" +
        "- 4 Isosceles trapezium, middle upright line ✓\n- 5 Regular hexagon, line through two opposite corners ✓\n- 6 Rectangle, line through the middles of the long sides ✓\n- 7 Right-angled triangle with unequal sides ✗\n" +
        "- 8 Regular pentagon, corner to the middle of the opposite side ✓\nSo, 5 shapes.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Look at the capital letters of the word: MATCHBOXKIT\n\nHow many of its letters have BOTH a vertical AND a horizontal line of symmetry?",
      options: ["7", "4", "8", "11"], answer: 1,
      solution: "Sort the letters:\n- Vertical line only: M, A, T, T\n- Horizontal line only: C, B, K\n- Both lines: H, O, X, I\nSo, 4 letters have both. (8 letters have a vertical line, 7 have a horizontal line, and all 11 have at least one.)",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Exactly one of the squares P, Q, R and S must be shaded grey to make the whole grid symmetric about at least one line.\n\nWhich square must be shaded?",
      fig: symGrid10(),
      options: ["P", "R", "Q", "S"], answer: 2,
      solution: "The grey squares are: row 1 col 2, row 2 cols 1 and 2, row 3 col 4, row 4 col 3. Check the diagonal from the top-left to the bottom-right corner:\n" +
        "- row 1 col 2 ↔ row 2 col 1 ✓\n- row 2 col 2 is on the diagonal ✓\n- row 3 col 4 ↔ row 4 col 3 ✓\nAdding Q (row 3, col 3) on this diagonal keeps it symmetric, and it also makes the other diagonal a line of symmetry.\n" +
        "- P, R or S would each need a partner square that is not grey, and no up-down or left-right line works either.\nSo, Q must be shaded.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "Some letters look the same after a HALF TURN (180°), even if they have no line of symmetry.\n\nHow many letters of the word SNOWZIP look the same after a half turn?",
      options: ["3", "4", "7", "5"], answer: 3,
      solution: "Turn each letter upside down (half turn):\n- S ✓, N ✓, O ✓, Z ✓, I ✓\n- W becomes M ✗, P becomes a different shape ✗\nSo, 5 letters. (S, N and Z have no line of symmetry, but they still look the same after a half turn.)",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A clock without numbers is seen in a mirror. In the mirror, the time looks like 3:40.\n\nWhat is the actual time?",
      options: ["9:20", "8:20", "3:20", "8:40"], answer: 1,
      solution: "A mirror swaps left and right, so the actual time and the mirror time add up to 12:00.\n12:00 − 3:40 = 8:20.\nCheck: at 8:20 the hour hand is just past 8 and the minute hand on 4. In the mirror, 8 looks like 4 and 4 looks like 8: the hands appear just past 3 (hour) and on 8 (minute), which reads 3:40 ✓",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Gold is hidden in exactly one of four boxes. Each box has a message, and EXACTLY ONE message is true.\n- Box 1: \"The gold is not in Box 1.\"\n- Box 2: \"The gold is in Box 1 or Box 3.\"\n- Box 3: \"The gold is in Box 1 or Box 2.\"\n- Box 4: \"The gold is in Box 2.\"\n\nWhich box has the gold?",
      options: ["Box 1", "Box 2", "Box 3", "Box 4"], answer: 3,
      solution: "Try each box and count the true messages:\n- Gold in Box 1: messages 2 and 3 are true → 2 true ✗\n- Gold in Box 2: messages 1, 3 and 4 are true → 3 true ✗\n" +
        "- Gold in Box 3: messages 1 and 2 are true → 2 true ✗\n- Gold in Box 4: only message 1 is true → exactly 1 ✓\nSo, the gold is in Box 4.",
    },
  ],
  10: [
    {
      for: 1, skill: "PATTERN",
      stem: "Look at the series: A95, C83, E71, G59, …\n\nWhich letter will be the FIRST to appear with a NEGATIVE number?",
      options: ["O", "P", "S", "Q"], answer: 3,
      solution: "- The letters skip one each time: A, C, E, G, I, K, M, O, Q, …\n- The numbers go down by 12 each time: 95, 83, 71, 59, 47, 35, 23, 11, −1, …\n" +
        "Pair them: A95, C83, E71, G59, I47, K35, M23, O11, Q−1.\nO still has a positive number (11). The first negative number, −1, comes with Q.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "Each row of the table has a pair of integers. A stack of four symbols is placed, in order from top to bottom, between the pairs.\n- Stack A: >, <, >, <\n- Stack B: <, <, >, >\n- Stack C: >, >, <, <\n\nWhich two stacks give the SAME number of correct statements?",
      fig: cellTable([["−3", "?", "−8"], ["−12", "?", "5"], ["0", "?", "−4"], ["−9", "?", "−2"]], 44),
      options: ["Stacks A and B", "Stacks B and C", "Stacks A and C", "All three stacks"], answer: 1,
      solution: "On the number line, the number further right is larger. The correct symbols are:\n- −3 > −8\n- −12 < 5\n- 0 > −4\n- −9 < −2\nSo, the correct order is >, <, >, <.\n" +
        "- Stack A (>, <, >, <): all 4 correct\n- Stack B (<, <, >, >): rows 2 and 3 correct → 2\n- Stack C (>, >, <, <): rows 1 and 4 correct → 2\nSo, stacks B and C give the same number (2).",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Look at the series: −15, 3, −11, 0, −7, −3, −3, −6, …\n\nWhat is the sum of the 9th and 10th terms?",
      options: ["−10", "8", "−8", "−6"], answer: 2,
      solution: "The series is two series mixed together.\n- Odd places (1st, 3rd, 5th, …): −15, −11, −7, −3, … (add 4 each time)\n- Even places (2nd, 4th, 6th, …): 3, 0, −3, −6, … (subtract 3 each time)\n" +
        "- 9th term (next odd place): −3 + 4 = 1\n- 10th term (next even place): −6 − 3 = −9\nSum = 1 + (−9) = −8.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "In a code, '+' means '−', '−' means '+', '×' means '÷' and '÷' means '×'.\n\nWhich expression has the LARGEST value? (Use the usual order: × and ÷ before + and −.)",
      options: ["20 + 36 ÷ 2 − 5", "−8 − 24 × 6 + 3", "15 × 5 + 10 − 2", "−30 ÷ 2 − 50 + 7"], answer: 2,
      solution: "Change the signs first, then work it out:\n- a: 20 − 36 × 2 + 5 = 20 − 72 + 5 = −47\n- b: −8 + 24 ÷ 6 − 3 = −8 + 4 − 3 = −7\n- c: 15 ÷ 5 − 10 + 2 = 3 − 10 + 2 = −5\n- d: −30 × 2 + 50 − 7 = −60 + 50 − 7 = −17\n" +
        "All four are negative. The largest is the one closest to 0: −5.\nSo, option c has the largest value.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "In a bag, each red token stands for −1 and each green token stands for +1. The bag has 14 red tokens and 9 green tokens. Riya may only REMOVE tokens from the bag.\n\nWhat is the MINIMUM number of tokens she must remove so that the bag's total becomes +2?",
      options: ["3", "5", "7", "11"], answer: 2,
      solution: "Total now = 9 × (+1) + 14 × (−1) = 9 − 14 = −5.\nTo reach +2, the total must go UP by 7.\n- Removing a red token (−1) makes the total go up by 1.\n- Removing a green token (+1) makes the total go down by 1, which does not help.\n" +
        "So, she must remove 7 red tokens: 9 − 7 = +2 ✓\nSo, the minimum is 7 tokens.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A shop gives each customer a scorecard starting at 0 points. If an item costs MORE than ₹500, the amount above ₹500 is ADDED as points. If it costs LESS than ₹500, the amount below ₹500 is SUBTRACTED.\n\nUsing the table, find A + B + C + D.",
      fig: dataTable([["Purchase", "Price (₹)", "Score after purchase"], ["1st", "650", "150"], ["2nd", "A", "30"], ["3rd", "420", "D"], ["4th", "C", "350"], ["5th", "B", "275"]]),
      options: ["1755", "1555", "1655", "1705"], answer: 2,
      solution: "- 2nd: the score goes from 150 to 30, down by 120. So, A is ₹120 below 500: A = 380.\n- 3rd: 420 is ₹80 below 500, so the score goes down by 80: D = 30 − 80 = −50.\n" +
        "- 4th: the score goes from −50 to 350, up by 400. So, C = 500 + 400 = 900.\n- 5th: the score goes from 350 to 275, down by 75. So, B = 500 − 75 = 425.\n" +
        "A + B + C + D = 380 + 425 + 900 + (−50) = 1655.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "A magic box changes a number using these rules:\n- If the input is greater than 300, subtract 150.\n- If the input is less than −100, add 200.\n- Otherwise, multiply it by −2.\nThen the sign of the result is reversed (positive becomes negative and negative becomes positive).\n\nA number is put through the box TWICE (the first output goes in again). Which input gives a final output of −250?",
      options: ["400", "200", "−125", "550"], answer: 1,
      solution: "Work backwards from −250.\nSecond pass: before the sign change the result was +250.\n- x − 150 = 250 → x = 400 (greater than 300 ✓)\n- x + 200 = 250 → x = 50, but the rule needs x < −100 ✗\n- −2x = 250 → x = −125, but the rule needs x between −100 and 300 ✗\nSo, the first output was 400.\n" +
        "First pass: before the sign change the result was −400.\n- x − 150 = −400 → x = −250, but the rule needs x > 300 ✗\n- x + 200 = −400 → x = −600 (less than −100 ✓)\n- −2x = −400 → x = 200 (between −100 and 300 ✓)\nAmong the options, only 200 works.\nCheck: 200 → −400 → 400 → 250 → −250 ✓",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Points P1, P2, P3, … are equally spaced on a number line, and their values follow a pattern. Some values are hidden. A rabbit starts at P2, jumps 6 points to the right, and then jumps 5 points to the left.\n\nWhat is the sum of the values of the three points it stands on (including the start)?",
      fig: numLine10(),
      options: ["−6", "8", "−10", "−8"], answer: 3,
      solution: "Find the pattern: −20, −17, −13, −8, −2. The gaps are +3, +4, +5, +6, so the next gaps are +7, +8, +9, …\nP6 = −2 + 7 = 5, P7 = 5 + 8 = 13, P8 = 13 + 9 = 22.\n" +
        "- Start at P2 = −17.\n- 6 points right: P8 = 22.\n- 5 points left: P3 = −13.\nSum = −17 + 22 + (−13) = −8.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "In the box, each green square stands for +12, each red triangle for −8 and each blue circle for −5.\n\nWhat is the SMALLEST set of shapes that can be ADDED so that the total of the box becomes exactly +20?",
      fig: box10(),
      options: ["3 squares and 1 triangle", "2 squares and 1 circle", "4 squares and 4 circles", "3 squares"], answer: 0,
      solution: "The box has 7 squares, 9 triangles and 4 circles.\nTotal now = 7 × 12 + 9 × (−8) + 4 × (−5) = 84 − 72 − 20 = −8.\nTo reach +20, the added shapes must total +28.\n" +
        "- 2 shapes give at most 12 + 12 = 24 ✗\n- 3 shapes: 36, 16, 19, … none is 28 ✗\n- 4 shapes: 3 squares + 1 triangle = 36 − 8 = 28 ✓\n" +
        "Option c also makes 28 (48 − 20), but it uses 8 shapes. Option b gives 19 and option d gives 36.\nSo, the smallest set is 3 squares and 1 triangle.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Each blue machine passes on the SMALLER of its two inputs. The yellow machine passes on the LARGER of its two inputs.\n\nWhat is the value of X?",
      fig: machine10(),
      options: ["−4", "−9", "−6", "2"], answer: 2,
      solution: "- The right blue machine gets −9 and 3, and passes on the smaller: −9.\n- The yellow machine gets −9 and the left output, and passes on −6. Since −6 is larger than −9, the left output must be −6.\n" +
        "- The left blue machine gets −4 and X and passes on −6. The smaller of −4 and X is −6, so X = −6.\nCheck the other options: X = −4 or 2 gives −4 out; X = −9 gives −9 out, and the yellow machine would pass on −9 ✗",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "At 6 a.m. the temperature in a hill town is −7°C. It rises by 3°C every 2 hours until noon. After noon, it falls by 4°C every hour.\n\nWhat is the temperature at 4 p.m.?",
      options: ["−12°C", "−14°C", "−10°C", "2°C"], answer: 1,
      solution: "- 6 a.m. to noon is 6 hours, so the temperature rises 3 times: −7 + 9 = 2°C at noon.\n- Noon to 4 p.m. is 4 hours: it falls 4 × 4 = 16°C.\nTemperature at 4 p.m. = 2 − 16 = −14°C.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "A building has a ground floor (0), floors 1 to 8 above it, and basements B1, B2 and B3 (floors −1, −2 and −3). A lift starts at floor 5. It goes down 7 floors, up 2 floors, and then down 3 floors.\n\nWhere does the lift stop?",
      options: ["B2", "Ground floor", "B3", "B1"], answer: 2,
      solution: "Use positive numbers for going up and negative numbers for going down:\n- Start: 5\n- Down 7: 5 − 7 = −2 (B2)\n- Up 2: −2 + 2 = 0 (ground floor)\n- Down 3: 0 − 3 = −3\nThe lift stops at floor −3, which is basement B3.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Fill the empty cells with integers so that the numbers in EVERY row and EVERY column add up to 0.\n\nWhat number comes in place of A?",
      fig: cellTable([["4", "−7", ""], ["", "2", ""], ["A", "", "−1"]], 48),
      options: ["4", "−3", "0", "−4"], answer: 3,
      solution: "- Row 1: 4 + (−7) + ? = 0 → the empty cell is 3.\n- Column 3: 3 + ? + (−1) = 0 → the middle cell of column 3 is −2.\n- Row 2: ? + 2 + (−2) = 0 → the first cell of row 2 is 0.\n" +
        "- Column 1: 4 + 0 + A = 0 → A = −4.\nCheck: column 2: −7 + 2 + ? = 0 → 5; row 3: −4 + 5 + (−1) = 0 ✓\nSo, A = −4.",
    },
  ],
};
