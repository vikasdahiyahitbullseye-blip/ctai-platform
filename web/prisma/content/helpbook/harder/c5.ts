// Class 5: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, shape, iso, type Shape, type Vox } from "./draw";
import { INK, svg, txt, netFig, triGrid, cellTable, dataTable, digitCircles, pie, pgrid, cellsOf, mapCells, arrowCell, type Cells } from "./c4";

// ---------- Chapter 1 helpers ----------
/** Digits written inside pentagons (P) and circles (C). */
const digitShapes = (items: [("P" | "C"), number][]) => row(items.map(([k, d]) => svg(44, 44, (k === "P"
  ? `<polygon points="22,3 41,17 34,40 10,40 3,17" fill="#fde68a" stroke="${INK}" stroke-width="2"/>`
  : `<circle cx="22" cy="22" r="18" fill="#bae6fd" stroke="${INK}" stroke-width="2"/>`) + txt(22, 29, d, 'font-size="17"'))), 6);
/** A row of digits; dark circles mark digits that stayed in place. */
const fixedRow = (digits: string, dark: number[]) => digitCircles([...digits].map((d, i) => [Number(d), dark.includes(i)] as [number, boolean]));

const SH = "#9ca3af";
const shadedPie = (n: number, k: number) => pie(n, Array.from({ length: n }, (_, i) => (i < k ? SH : null)), 32);

// ---------- Chapter 3 helpers ----------
const rotCW = (cs: Cells, n: number, k = 1): Cells => { let o = cs; for (let i = 0; i < ((k % 4) + 4) % 4; i++) o = mapCells(o, (r, c) => [c, n - 1 - r]); return o; };
const mirrorLR = (cs: Cells, n: number): Cells => mapCells(cs, (r, c) => [r, n - 1 - c]);
const PAT3 = cellsOf(["XXX.", "X...", "XX..", "...X"], { X: "#4f46e5" });
const PAT9 = cellsOf(["XX.", "X..", "..X"], { X: "#0d9488" });
const g4 = (cs: Cells) => pgrid(4, 4, cs, 16);
const g3 = (cs: Cells) => pgrid(3, 3, cs, 18);
/** 8 seats round a table, numbered clockwise from the top; "" = empty chair. */
function table8(names: string[]) {
  let out = `<circle cx="90" cy="90" r="44" fill="#fde68a" stroke="${INK}" stroke-width="2"/>`;
  names.forEach((n, i) => { const a = (i * 45 - 90) * Math.PI / 180, x = 90 + 70 * Math.cos(a), y = 90 + 70 * Math.sin(a);
    out += `<circle cx="${x}" cy="${y}" r="15" fill="${n ? "#e0e7ff" : "#fff"}" stroke="${INK}" stroke-width="1.6" ${n ? "" : 'stroke-dasharray="3 2"'}/>${txt(x, y + 5, n || "", 'font-size="13"')}`; });
  return svg(180, 180, out + `<path d="M150,30 A80,80 0 0 1 166,60" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#cw8)"/><defs><marker id="cw8" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`);
}
/** Blocks in a row: G = grey, W = white. */
const blockRow = (pat: string) => cellTable([["↑", ...[...pat].map(() => "")].map((t, i) => (i === 0 ? arrowCell(t) : ""))], 34, (_r, c) => (c === 0 ? "#fff" : pat[c - 1] === "G" ? "#9ca3af" : "#fff"));
const BIRDS = ["...B.", "B...B", ".B.BB", "B..B."];
const birdGrid = (coloured: string[] = []) => cellTable(BIRDS.map((r, i) => [...r].map((k) => (k === "B" ? `<span style="font-size:18px">●</span>` : ""))), 32, (r, c) => (coloured.includes(`${r}${c}`) ? "#fca5a5" : BIRDS[r][c] === "B" ? "#e0f2fe" : "#fff"));

const RING4: [number, number][] = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0]];
const frame4 = (red: number, blue: number, green: number) => { const cs: Cells = {}; cs[`${RING4[red][0]},${RING4[red][1]}`] = "#ef4444"; cs[`${RING4[blue][0]},${RING4[blue][1]}`] = "#3b82f6"; cs[`${RING4[green][0]},${RING4[green][1]}`] = "#22c55e"; cs["1,1"] = cs["1,2"] = cs["2,1"] = cs["2,2"] = "#e5e7eb"; return pgrid(4, 4, cs, 18); };

// ---------- Chapter 4 helpers ----------
const colCells = (vals: string[]) => cellTable(vals.map((v) => [v]), 36, (r) => (vals[r] ? "#fff" : "#cbd5e1"));
const cmpBoxes = (parts: string[]) => `<div style="display:flex;align-items:center;gap:8px">${parts.map((p) => (/^[A-Z]$/.test(p) ? `<span class="hsq" style="width:40px;height:40px;font-size:18px">${p}</span>` : `<b style="font-size:24px">${p}</b>`)).join("")}</div>`;

// ---------- Chapter 5 helpers ----------
/** Bars on a unit grid; items = [label, height, colour]. */
function unitBars(items: [string, number, string][], u = 14, bw = 30, gap = 14) {
  const max = Math.max(...items.map((i) => i[1])) + 1, W = items.length * (bw + gap) + gap, H = max * u;
  let out = "";
  for (let k = 0; k <= max; k++) out += `<line x1="0" y1="${H - k * u}" x2="${W}" y2="${H - k * u}" stroke="#cbd5e1" stroke-width="1"/>`;
  items.forEach(([l, h, c], i) => { const x = gap + i * (bw + gap); out += `<rect x="${x}" y="${H - h * u}" width="${bw}" height="${h * u}" fill="${c}" stroke="${INK}" stroke-width="1.5"/>` + txt(x + bw / 2, H + 16, l, 'font-size="11"'); });
  return svg(W, H + 22, out);
}
const TREES5 = [5, 7, 4, 6, 8, 9, 3, 5, 6, 2];
const trees5 = () => unitBars(TREES5.map((h, i) => [String(i + 1), h, "#4ade80"] as [string, number, string]), 12, 22, 10);
const KEY5: Record<string, [Shape, string]> = { 1: ["circle", "#ef4444"], 2: ["square", "#ef4444"], 3: ["triangle", "#ef4444"], 4: ["circle", "#3b82f6"], 5: ["square", "#3b82f6"], 6: ["triangle", "#3b82f6"], 7: ["circle", "#22c55e"], 8: ["square", "#22c55e"], 9: ["triangle", "#22c55e"] };
const keyShape = (d: string, size = 26) => shape(KEY5[d][0], { fill: true, colour: KEY5[d][1], size });

// ---------- Chapter 6 helpers ----------
function prodWeb() {
  const P: Record<string, [number, number]> = { A: [120, 30], B: [40, 160], C: [200, 160], D: [330, 160] };
  const sq = (x: number, y: number, v: number) => `<rect x="${x - 18}" y="${y - 15}" width="36" height="30" fill="#fef3c7" stroke="${INK}" stroke-width="1.8"/>` + txt(x, y + 5, v, 'font-size="14"');
  let out = [["A", "B"], ["A", "C"], ["B", "C"], ["C", "D"]].map(([a, b]) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${INK}" stroke-width="1.8"/>`).join("");
  out += sq(80, 95, 18) + sq(160, 95, 12) + sq(120, 160, 24) + sq(265, 160, 20);
  for (const [k, [x, y]] of Object.entries(P)) out += `<circle cx="${x}" cy="${y}" r="17" fill="#dbeafe" stroke="${INK}" stroke-width="1.8"/>` + txt(x, y + 5, k, 'font-size="14"');
  return svg(360, 190, out);
}
const multBoxes = () => `<div style="display:inline-block;text-align:right;font-size:22px;font-weight:800;line-height:1.5">${["", "×"].map((op, r) => `<div>${op} ${[0, 1].map((c) => `<span class="hsq" style="width:34px;height:34px;${r === 0 && c === 1 ? "background:#fecaca;border-color:#dc2626" : ""}"></span>`).join(" ")}</div>`).join("")}<div style="border-top:3px solid ${INK}">2241</div></div>`;
type Pc = [Shape, string, number];
const BOX6: Record<string, [Pc, Pc]> = {
  A: [["circle", "#ef4444", 34], ["circle", "#ef4444", 20]], B: [["square", "#3b82f6", 34], ["square", "#ef4444", 34]],
  C: [["triangle", "#22c55e", 20], ["circle", "#22c55e", 34]], D: [["triangle", "#3b82f6", 20], ["triangle", "#ef4444", 20]],
  E: [["square", "#22c55e", 34], ["square", "#ef4444", 20]], F: [["circle", "#3b82f6", 34], ["circle", "#eab308", 20]],
  G: [["diamond", "#ef4444", 20], ["triangle", "#3b82f6", 20]], H: [["triangle", "#eab308", 34], ["triangle", "#22c55e", 20]],
};
const boxes6 = () => `<div style="display:grid;grid-template-columns:repeat(4,auto);gap:10px;justify-content:center">${Object.entries(BOX6).map(([k, ps]) => `<div style="border:2px solid ${INK};border-radius:8px;padding:6px 10px;text-align:center"><div style="font-weight:800;font-size:13px">${k}</div><div style="display:flex;gap:8px;align-items:flex-end;justify-content:center;height:40px">${ps.map(([sh, c, z]) => shape(sh, { fill: true, colour: c, size: z })).join("")}</div></div>`).join("")}</div>`;

// ---------- Chapter 7 helpers ----------
/** Wall of equilateral triangle tiles; black(band, k, verts) marks removed tiles (drawn black, no inner lines). */
function triWall(N: number, bands: number, black: (j: number, k: number, v: [number, number][]) => boolean, s = 34) {
  const h = s * 0.866, tris: { v: [number, number][]; b: boolean }[] = [];
  for (let j = 0; j < bands; j++) {
    const pts: [number, number][] = [];
    for (let i = 0; i <= N; i++) { pts.push([i * s + (j % 2) * s / 2, j * h]); pts.push([i * s + ((j + 1) % 2) * s / 2, (j + 1) * h]); }
    pts.sort((a, b) => a[0] - b[0]);
    for (let k = 0; k + 2 < pts.length; k++) { const v = pts.slice(k, k + 3) as [number, number][]; tris.push({ v, b: black(j, k, v) }); }
  }
  const poly = (t: { v: [number, number][]; b: boolean }) => `<polygon points="${t.v.map(([x, y]) => `${(x + 4).toFixed(1)},${(y + 4).toFixed(1)}`).join(" ")}" fill="${t.b ? "#111827" : "#fde68a"}" stroke="${t.b ? "#111827" : INK}" stroke-width="${t.b ? 0.6 : 1.4}"/>`;
  return svg(N * s + s / 2 + 8, bands * h + 8, tris.filter((t) => !t.b).map(poly).join("") + tris.filter((t) => t.b).map(poly).join(""));
}
const near = (v: [number, number][], x: number, y: number) => v.some(([a, b]) => Math.abs(a - x) < 0.5 && Math.abs(b - y) < 0.5);
const wall7 = () => triWall(7, 4, (j, k, v) => near(v, 2.5 * 34, 34 * 0.866) || (j === 3 && (k === 9 || k === 10)) || (j === 0 && k === 11));
/** Square with its two mid-lines plus extra lines (in 0..1 coordinates). */
const sqLines = (extra: [number, number, number, number][]) => svg(76, 76, `<rect x="3" y="3" width="70" height="70" fill="#fff" stroke="${INK}" stroke-width="2"/>` + [[0.5, 0, 0.5, 1], [0, 0.5, 1, 0.5], ...extra].map(([a, b, c, d]) => `<line x1="${3 + a * 70}" y1="${3 + b * 70}" x2="${3 + c * 70}" y2="${3 + d * 70}" stroke="${INK}" stroke-width="2"/>`).join(""));
const CUBE7_GONE = ["0,0,2", "1,0,2", "2,0,2", "2,1,2", "2,2,2", "2,0,1", "1,0,1"];
const cube7 = () => { const v: Vox[] = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) if (!CUBE7_GONE.includes(`${x},${y},${z}`)) v.push([x, y, z]); return iso(v, { s: 30 }); };
const G7 = ["..#..", ".....", "#..*.", "....."];
const grid7 = (mark: [number, number][] = []) => cellTable(G7.map((r) => [...r].map((k) => (k === "*" ? "★" : ""))), 34, (r, c) => (G7[r][c] === "#" ? "#64748b" : mark.some(([a, b]) => a === r && b === c) ? "#a5b4fc" : "#fff"));
const piece = (cells: [number, number][], col: string, u = 16) => { const R = Math.max(...cells.map((c) => c[0])) + 1, C = Math.max(...cells.map((c) => c[1])) + 1; return svg(C * u + 4, R * u + 4, cells.map(([r, c]) => `<rect x="${2 + c * u}" y="${2 + r * u}" width="${u}" height="${u}" fill="${col}" stroke="${INK}" stroke-width="1.5"/>`).join("")); };
/** 3 x 3 matchstick grid; removed sticks drawn red and dashed. Sticks: h r c (r 0..3, c 0..2) and v r c (r 0..2, c 0..3). */
function sticks(removed: string[] = []) {
  const u = 44, o = 8; let out = "";
  const st = (x1: number, y1: number, x2: number, y2: number, id: string) => { const gone = removed.includes(id); return `<line x1="${x1 + 4 * Math.sign(x2 - x1)}" y1="${y1 + 4 * Math.sign(y2 - y1)}" x2="${x2 - 4 * Math.sign(x2 - x1)}" y2="${y2 - 4 * Math.sign(y2 - y1)}" stroke="${gone ? "#dc2626" : "#b45309"}" stroke-width="5" stroke-linecap="round" ${gone ? 'stroke-dasharray="4 4" opacity="0.8"' : ""}/>` + (gone ? "" : `<circle cx="${x2 - 4 * Math.sign(x2 - x1)}" cy="${y2 - 4 * Math.sign(y2 - y1)}" r="3.4" fill="#dc2626"/>`); };
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) out += st(o + c * u, o + r * u, o + (c + 1) * u, o + r * u, `h${r}${c}`);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) out += st(o + c * u, o + r * u, o + c * u, o + (r + 1) * u, `v${r}${c}`);
  return svg(3 * u + 2 * o, 3 * u + 2 * o, out);
}
const NET7: [number, number][] = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]];
const net7 = () => netFig(NET7, ["3", "1", "5", "2", "6", "4"].map((n) => `<b style="font-size:20px">${n}</b>`));
const REG9: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [3, 0]];
const region9 = (fill: Record<string, string> = {}) => cellTable(Array.from({ length: 4 }, () => ["", "", "", ""]), 30, (r, c) => fill[`${r},${c}`] ?? (REG9.some(([a, b]) => a === r && b === c) ? "#9ca3af" : "#e0f2fe"));
const PC9: Record<string, [number, number][]> = { Tl: [[0, 0], [1, 0], [1, 1], [2, 0]], I4: [[0, 0], [1, 0], [2, 0], [3, 0]], Sq: [[0, 0], [0, 1], [1, 0], [1, 1]], Zv: [[0, 1], [1, 0], [1, 1], [2, 0]], L7: [[0, 0], [0, 1], [1, 0], [2, 0]], Tu: [[0, 1], [1, 0], [1, 1], [1, 2]] };
const pair9 = (a: string, b: string) => row([piece(PC9[a], "#f97316"), piece(PC9[b], "#8b5cf6")], 10);

// ---------- Chapter 8 helpers ----------
/** A pan balance; t = 1 left side down, -1 right side down, 0 level. Items are HTML. */
function tiltScale(left: string[], right: string[], t: number, label = "") {
  const d = 14 * t, yl = 46 + d, yr = 46 - d;
  const pan = (items: string[], x: number, y: number) => `<div style="position:absolute;left:${x}px;top:${y - 46}px;width:96px;height:40px;display:flex;gap:2px;align-items:flex-end;justify-content:center;border-bottom:3px solid ${INK}">${items.join("")}</div>`;
  return `<div style="text-align:center;display:inline-block"><div style="position:relative;width:230px;height:96px">${svg(230, 96, `<line x1="18" y1="${yl}" x2="212" y2="${yr}" stroke="${INK}" stroke-width="4"/><polygon points="115,46 100,94 130,94" fill="#94a3b8" stroke="${INK}" stroke-width="2"/>`)}${pan(left, 6, yl)}${pan(right, 128, yr)}</div>${label ? `<div style="font-weight:800;font-size:12px">${label}</div>` : ""}</div>`;
}
const SHC8: Partial<Record<Shape, string>> = { star: "#eab308", hexagon: "#8b5cf6", square: "#3b82f6", circle: "#ef4444", triangle: "#22c55e", diamond: "#f97316" };
const w8 = (k: Shape) => shape(k, { fill: true, colour: SHC8[k], size: 28 });
const kg = (n: number) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:6px;background:#e2e8f0;border:2px solid ${INK};font-weight:800;font-size:11px">${n}kg</span>`;
const bogie = (col: string, n: number) => `<div style="text-align:center"><div style="width:46px;height:30px;background:${col};border:2px solid ${INK};border-radius:5px"></div><div style="font-weight:800;font-size:13px">${n}</div></div>`;

// ---------- Chapter 10 helpers ----------
/** Grid with dotted fold lines: v = vertical middle, h = horizontal middle. */
function foldLines(R: number, C: number, cs: Cells, lines: ("v" | "h")[], u = 22, bg = "#fff") {
  const W = C * u + 4, H = R * u + 4;
  return pgrid(R, C, cs, u, bg).replace("</svg>", lines.map((l) => (l === "v" ? `<line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>` : `<line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>`)).join("") + "</svg>");
}
const B10 = "#2563eb", PAPER = "#94a3b8";
const holes = (R: number, C: number, hs: [number, number][], u = 20) => pgrid(R, C, Object.fromEntries(hs.map(([r, c]) => [`${r},${c}`, "#fff"])), u, PAPER);
const T1_CELLS: [number, number][] = [[0, 0], [3, 5], [1, 4], [2, 1], [0, 3], [3, 2], [1, 0], [2, 5], [3, 4]];
const cap = (fig: string, t: string) => `<div style="text-align:center">${fig}<div style="font-size:11px;font-weight:800;margin-top:2px">${t}</div></div>`;
const mirTB = (cs: Cells, n: number): Cells => mapCells(cs, (r, c) => [n - 1 - r, c]);

// ---------- Chapter 11 helpers ----------
const SHAPE11 = ["###.", "#.##", "###.", "...."];
const shape11 = () => cellTable(SHAPE11.map((r, i) => [...r].map((k, j) => (i === 1 && j === 1 ? "1" : i === 0 && j === 3 ? "2" : i === 3 && j === 1 ? "3" : ""))), 34, (r, c) => (SHAPE11[r][c] === "#" ? "#fb923c" : "#fff"));
const TRI11: Record<string, string[]> = { a: ["hHh", "FFt", "..H"], b: ["H.F", "hFh", "l.r"], c: ["HHF", "tFF", "h.."], d: ["FFh", "t.H", "F.r"] };
/** Square inside circle inside square. */
const nested11 = () => svg(130, 130, `<rect x="5" y="5" width="120" height="120" fill="#bfdbfe" stroke="${INK}" stroke-width="2"/><circle cx="65" cy="65" r="60" fill="#fef3c7" stroke="${INK}" stroke-width="2"/><polygon points="65,5 125,65 65,125 5,65" fill="#fca5a5" stroke="${INK}" stroke-width="2"/>`);

// ---------- Chapter 13 helpers ----------
const GRID13 = ["..#...", "#....#", "...#..", ".#....", "....#."];
const FRAME13 = ["#.#", ".##"];
/** The grid; at (r, c) the frame is placed: its grey squares orange, its other squares light orange. */
const grid13 = (at?: [number, number]) => cellTable(GRID13.map((r) => [...r].map(() => "")), 26, (r, c) => {
  if (at) { const i = r - at[0], j = c - at[1]; if (i >= 0 && i < 2 && j >= 0 && j < 3) return FRAME13[i][j] === "#" ? "#f97316" : "#fed7aa"; }
  return GRID13[r][c] === "#" ? "#64748b" : "#fff";
});
const frame13 = () => cellTable(FRAME13.map((r) => [...r].map(() => "")), 26, (r, c) => (FRAME13[r][c] === "#" ? "#64748b" : "#fff"));

// ---------- Chapter 14 helpers ----------
const G14 = [".R.R.", "R#..R", ".R.#.", "R..R.", ".G#R."];
const grid14 = (mark: string[] = []) => cellTable(G14.map((r) => [...r].map((k) => (k === "G" ? "Start" : ""))), 34, (r, c) => (mark.includes(`${r}${c}`) ? "#fde047" : G14[r][c] === "R" ? "#f87171" : G14[r][c] === "#" ? "#1f2937" : G14[r][c] === "G" ? "#4ade80" : "#fff"));
const STAR14 = ["*..*.", ".**..", "..*.*", "*...*", ".*.*."];
const P14: Record<string, [number, number]> = { A: [4, 1], B: [4, 3], C: [3, 2] };
const grid14p = () => cellTable(STAR14.map((r, i) => [...r].map((k, j) => { const who = Object.entries(P14).find(([, [a, b]]) => a === i && b === j); return who ? `<b>${who[0]}</b>` : k === "*" ? "★" : ""; })), 34, (r, c) => (Object.values(P14).some(([a, b]) => a === r && b === c) ? "#bfdbfe" : "#fff"));
const ROT14: Record<string, number> = { "→": 0, "↓": 90, "←": 180, "↑": 270 };
const arrow14 = (ch: string, white: boolean) => `<svg width="40" height="40" viewBox="-20 -20 40 40"><rect x="-19" y="-19" width="38" height="38" fill="#fff" stroke="#94a3b8"/><g transform="rotate(${ROT14[ch]})"><path d="M-13,-5 L3,-5 L3,-11 L14,0 L3,11 L3,5 L-13,5 Z" fill="${white ? "#fff" : INK}" stroke="${INK}" stroke-width="2"/></g></svg>`;

// ---------- Chapter 15 helpers ----------
const SYM15: Record<string, string> = { s: `<span style="color:#eab308;font-size:22px">★</span>`, c: `<span style="color:#ef4444;font-size:28px;line-height:1">●</span>`, t: `<span style="color:#22c55e;font-size:20px">▲</span>` };
const symRows = (rows: [string, string][]) => cellTable(rows.map(([k, v]) => [...[...k].map((x) => SYM15[x]), ...Array(4 - k.length).fill(""), `<b>${v}</b>`]), 38, (_r, c) => (c === 4 ? "#fef3c7" : "#fff"));
const treeIcon = (half = false) => svg(22, 22, half ? `<path d="M11,2 A9,9 0 0 0 11,20 Z" fill="#16a34a" stroke="${INK}" stroke-width="1.2"/>` : `<circle cx="11" cy="11" r="9" fill="#16a34a" stroke="${INK}" stroke-width="1.2"/>`);
const picto = (full: number, half: number) => Array(full).fill(treeIcon()).join("") + Array(half).fill(treeIcon(true)).join("");
const G15 = ["IP.IA", ".IP.I", "PBI.P", "I.PCI", "DPI.I"];
const grid15 = () => cellTable(G15.map((r) => [...r].map((k) => (k === "I" ? `<span style="color:#ec4899;font-size:18px">◆</span>` : k === "P" ? `<span style="color:#f59e0b;font-size:20px">●</span>` : k === "." ? "" : `<b>${k}</b>`))), 34, (r, c) => ("ABCD".includes(G15[r][c]) ? "#dbeafe" : "#fff"));
const PATH15 = ["00", "01", "02", "03", "13", "23", "22", "21", "31", "32", "33", "34"];
const RING15 = ["01", "03", "10", "22", "33", "14", "20"];
const path15 = (rings: boolean) => cellTable(Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => (rings && RING15.includes(`${r}${c}`) ? `<span style="font-size:20px;color:#7c3aed">◯</span>` : !rings && `${r}${c}` === "00" ? "<b>S</b>" : !rings && `${r}${c}` === "34" ? "<b>E</b>" : ""))), 32, (r, c) => (!rings && PATH15.includes(`${r}${c}`) ? "#bbf7d0" : "#fff"));
const venn = (cs: [number, number, number, string, number?][]) => svg(160, 116, cs.map(([x, y, r, t, dy]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="2"/>` + txt(x, y + (dy ?? 4), t, 'font-size="9.5"')).join(""));

export const C5: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Statement: A 6-digit number has 0 in its units place, and its other five digits are all ODD and all DIFFERENT.\n\nWhich of these MUST be true?",
      options: ["The number is always greater than 135790", "The sum of its digits is always 25", "The number can be a multiple of 100", "The digit 1 can appear twice"], answer: 1,
      solution: "There are only five odd digits: 1, 3, 5, 7 and 9. Five DIFFERENT odd digits must be exactly these five, in some order.\n" +
        "- So, the digit sum is always 1 + 3 + 5 + 7 + 9 + 0 = 25 ✓\n- The smallest such number is 135790 itself, so it is not always GREATER than 135790 ✗\n" +
        "- A multiple of 100 needs 0 in the tens place too, but the tens digit is odd ✗\n- Digits cannot repeat ✗\nSo, the sum of its digits is always 25.",
    },
    {
      for: 2, skill: "ALGORITHMIC",
      stem: "Rohan's 6-digit password uses the digits 1, 2 and 3, each EXACTLY twice.\nStatement 1: No two neighbouring digits are the same.\nStatement 2: The first three digits go up from left to right.\nStatement 3: The last three digits go down from left to right.\n\nWhich statements are enough to find the password?",
      options: ["Statements 1 and 2", "Statements 1 and 3", "Statements 2 and 3", "All three statements"], answer: 2,
      solution: "- Statements 2 and 3: the first three digits go up, so they are 1, 2, 3. The last three go down, so they are 3, 2, 1. The password is 123321 — exactly one answer ✓\n" +
        "- Statements 1 and 2: the start is 123, and the rest can be 123, 132, 213 or 231 (4 passwords) ✗\n- Statements 1 and 3: the end is 321, and the start can be 132, 231, 312 or 321 (4 passwords) ✗\n" +
        "- All three together: 123321 has two 3s next to each other, which breaks Statement 1, so no password fits all three.\nSo, Statements 2 and 3 are enough.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "In each row, the digits of the number are arranged from the LARGEST to the SMALLEST. A digit that stays in the same place is shown in a dark circle.\n\nWhat will come in place of \"?\"",
      fig: `<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${row([fixedRow("47291", []), "→", fixedRow("97421", [1, 4])], 10)}${row([fixedRow("63852", []), "→", fixedRow("86532", [4])], 10)}${row([fixedRow("75263", []), "→", `<span class="hsq" style="width:60px">?</span>`], 10)}</div>`,
      options: [fixedRow("76532", [0, 1]), fixedRow("76532", [0]), fixedRow("76532", []), fixedRow("23567", [])], optHtml: true, answer: 1,
      solution: "Arrange 7, 5, 2, 6, 3 from largest to smallest: 7 6 5 3 2.\nCompare place by place with 7 5 2 6 3:\n- 1st: 7 and 7 → same ✓ (dark)\n- 2nd: 5 and 6 ✗\n- 3rd: 2 and 5 ✗\n- 4th: 6 and 3 ✗\n- 5th: 3 and 2 ✗\n" +
        "Only the 7 stays in its place, so only the first circle is dark.\nOption a also darkens the 6, option c darkens nothing, and option d arranges from smallest to largest.\nSo, option b is correct.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "A 6-digit number has all DIFFERENT digits, and its digits add up to 20.\n\nWhat is the SMALLEST possible value of its largest digit?",
      options: ["5", "7", "9", "6"], answer: 3,
      solution: "To keep the largest digit small, use the smallest digits possible.\n- If the largest digit is 5, the digits must be 0, 1, 2, 3, 4, 5, which add up to only 15 ✗\n" +
        "- If the largest digit is 6, the biggest sum possible is 6 + 5 + 4 + 3 + 2 + 1 = 21. Using 0 instead of 1 gives 6 + 5 + 4 + 3 + 2 + 0 = 20 ✓ (for example, 654320).\nSo, the largest digit can be as small as 6.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Rule 1: Make the LARGEST 6-digit EVEN number using all the digits in the pentagons once each.\nRule 2: Make the SMALLEST 4-digit ODD number using four different digits from the circles.\n\nWhat is the sum of the two numbers?",
      fig: digitShapes([["P", 3], ["C", 7], ["P", 8], ["C", 0], ["P", 1], ["P", 6], ["C", 2], ["P", 9], ["C", 4], ["P", 5], ["C", 1]]),
      options: ["986333", "987342", "986343", "986533"], answer: 2,
      solution: "Pentagons: 3, 8, 1, 6, 9, 5.\n- From largest to smallest: 986531, but it is odd. The last digit must be 8 or 6.\n- Keep the big digits in front and move the smaller even digit, 6, to the end: 985316. (Putting 8 at the end gives 965318, which is smaller.)\n" +
        "Circles: 7, 0, 2, 4, 1.\n- The last digit must be odd: 1 or 7.\n- If the first digit is 1, the last must be 7: 1027. (Starting with 2 gives 2041, which is bigger.)\n" +
        "Sum: 985316 + 1027 = 986343\nSo, the sum is 986343.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Pick 5 of these digits WITHOUT changing their order, and read them from left to right to make a 5-digit number.\n\nWhat is the GREATEST multiple of 5 that can be made?",
      fig: cellTable([["7", "3", "9", "4", "6", "2", "8", "5"]], 34),
      options: ["94685", "96825", "96285", "98625"], answer: 2,
      solution: "A multiple of 5 ends in 0 or 5. There is no 0, so the number must end with the last digit, 5.\nNow choose the best 4 digits from 7 3 9 4 6 2 8, keeping their order:\n" +
        "- 1st digit: the biggest digit that still leaves 3 digits after it is 9.\n- 2nd: after 9 come 4 6 2 8; it must leave 2 digits after it, so choose from 4 and 6 → 6.\n- 3rd and 4th: after 6 come 2 and 8, so both are used → 2, 8.\n" +
        "Number: 96285.\n- 96825 and 98625 change the order of the digits ✗\n- 94685 can be made, but it is smaller.\nSo, the greatest is 96285.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "The digits 2 9 4 7 1 6 are written in a row. In one move, you may swap any two digits (they need not be next to each other).\n\nAt the LEAST, how many moves are needed to make the SECOND LARGEST 6-digit number?",
      options: ["3", "5", "4", "2"], answer: 2,
      solution: "The largest number is 976421, so the second largest is 976412 (swap the last two digits).\nNow fix the places one by one, from the left:\n" +
        "- 2 9 4 7 1 6 → swap 2 and 9 → 9 2 4 7 1 6 (move 1)\n- Swap 2 and 7 → 9 7 4 2 1 6 (move 2)\n- Swap 4 and 6 → 9 7 6 2 1 4 (move 3)\n- Swap 2 and 4 → 9 7 6 4 1 2 (move 4)\n" +
        "Each move put at least one digit into its final place, and no single swap could have fixed two places at once here, so 4 moves is the least.\nSo, 4 moves are needed.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "X is an 8-digit number with all digits different. Three 6-digit numbers P, Q and R are made using digits of X, with no digit repeated inside any one number.\n\nAt the LEAST, how many digits must be in ALL THREE numbers?",
      options: ["2", "3", "4", "1"], answer: 0,
      solution: "Each 6-digit number leaves out 2 of X's 8 digits.\n- Together, P, Q and R leave out at most 2 + 2 + 2 = 6 different digits.\n- A digit is in all three numbers if none of them leaves it out.\n" +
        "- So, at least 8 − 6 = 2 digits are in all three.\nExample: X = ABCDEFGH, P leaves out A and B, Q leaves out C and D, R leaves out E and F. Then only G and H are in all three.\nSo, at least 2 digits.",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "In a 7-digit number, the number formed by its FIRST four digits is the same as the number formed by its LAST four digits (in the same order).\n\nAt the LEAST, how many times must some digit appear in the number?",
      options: ["2", "4", "7", "3"], answer: 3,
      solution: "Write the number as d1 d2 d3 d4 d5 d6 d7. The first four digits equal the last four:\n- d1 = d4, d2 = d5, d3 = d6, d4 = d7\n" +
        "So, d1 = d4 = d7. The number looks like A B C A B C A.\n- A appears 3 times, B and C twice each (if A, B, C are different, e.g. 1231231).\n" +
        "- A always appears at least 3 times, and with A, B, C different no digit appears more.\nSo, some digit must appear at least 3 times.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "6-digit numbers are made using only the digits 2, 6 and 9, with each of them used at least once.\n\nWhich digit is in the HUNDREDS place of the THIRD largest such number?",
      options: ["9", "6", "2", "Either 6 or 9"], answer: 1,
      solution: "Keep as many 9s in front as possible, and use 6 and 2 once each.\n- Largest: 999962\n- Second largest: 999926\n- Third largest: 999692 (the next arrangement moves the 6 one place to the left)\n" +
        "Check: 999662 and 999629 are smaller than 999692.\nIn 999692 the hundreds digit is 6.\nSo, the answer is 6.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many 4-digit numbers have ALL ODD digits that get BIGGER from left to right (like 1357)?",
      options: ["10", "5", "4", "120"], answer: 1,
      solution: "The odd digits are 1, 3, 5, 7, 9. Any 4 of them can be written in only one increasing order.\n- So, count the ways to leave out ONE odd digit: 5 ways.\n" +
        "- The numbers: 3579 (no 1), 1579 (no 3), 1379 (no 5), 1359 (no 7), 1357 (no 9).\nSo, there are 5 such numbers.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is the difference between the PLACE VALUE and the FACE VALUE of 6 in 4,36,128?",
      options: ["6000", "5994", "5996", "594"], answer: 1,
      solution: "- In 4,36,128, the digit 6 is in the thousands place, so its place value is 6,000.\n- Its face value is the digit itself: 6.\n- Difference: 6000 − 6 = 5994\nSo, the difference is 5994.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Five boxes (red, blue, green, yellow and white) are stacked one on top of another.\n- The red box is below the blue box.\n- There are exactly two boxes between the green and the yellow box.\n- The white box is just above the green box.\n- The red box is at the top or at the bottom.\n- The blue box is not at the top.\n\nWhich box is in the MIDDLE?",
      options: ["Green", "Blue", "White", "Yellow"], answer: 2,
      solution: "- Red is below blue, so red cannot be at the top: red is at the bottom (place 1).\n- Green and yellow have 2 boxes between them: places (2, 5) or (5, 2).\n" +
        "- White is just above green, so green cannot be at the top: green is in place 2, yellow in place 5, white in place 3.\n- Blue is in place 4 (not the top ✓, above red ✓).\nFrom the bottom: red, green, white, blue, yellow.\nSo, the white box is in the middle.",
    },
  ],
  2: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Sam had some chocolates.\n- He gave Asha 3 more than half of them.\n- He gave Bina 2 more than half of the chocolates that were left.\n- He gave the remaining 4 chocolates to Chirag.\n\nHow many chocolates did Sam have at the start?",
      options: ["24", "36", "30", "28"], answer: 2,
      solution: "Work backwards from the end.\n- Before Bina: Bina took half of the rest + 2, leaving half − 2 = 4. So, half of the rest was 6, and the rest was 12.\n" +
        "- Before Asha: Asha took half + 3, leaving half − 3 = 12. So, half was 15, and Sam had 30.\n" +
        "Check: Asha gets 15 + 3 = 18, leaving 12. Bina gets 6 + 2 = 8, leaving 4 for Chirag ✓\nSo, Sam had 30 chocolates.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Groups A, B and C have the same number of members. Each person does exactly one activity: 1, 2 or 3.\n- Group A: one-third do Activity 1, half do Activity 3, the rest do Activity 2.\n- Group B: one-quarter do Activity 1, the rest do Activity 2.\n- Group C: three-quarters do Activity 3, the rest do Activity 1.\n\nWhich activity is done by the FEWEST people?",
      options: ["Activity 2", "Activity 1", "Activity 3", "Activities 1 and 2 have the same number"], answer: 1,
      solution: "Suppose each group has 12 members (12 can be split into halves, thirds and quarters).\n- Group A: Activity 1 → 4, Activity 3 → 6, Activity 2 → 12 − 4 − 6 = 2\n- Group B: Activity 1 → 3, Activity 2 → 9\n- Group C: Activity 3 → 9, Activity 1 → 3\n" +
        "Totals: Activity 1 = 4 + 3 + 3 = 10, Activity 2 = 2 + 9 = 11, Activity 3 = 6 + 9 = 15.\n(The same order holds for any group size, since 5/6 < 11/12 < 5/4 of a group.)\nSo, Activity 1 is done by the fewest people.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "$ = 24, @ = three-quarters of $, and # = one-third of @.\nWork from left to right, doing × and ÷ before −.\n\nWhat is the value of $ ÷ # × @ − # ?",
      options: ["70", "72", "66", "60"], answer: 2,
      solution: "- $ = 24\n- @ = 3/4 of 24 = 18\n- # = 1/3 of 18 = 6\n- $ ÷ # × @ − # = 24 ÷ 6 × 18 − 6\n- 24 ÷ 6 = 4, then 4 × 18 = 72, then 72 − 6 = 66\n(72 forgets to take away #.)\nSo, the value is 66.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Four circles of the SAME size are divided into equal parts, and some parts are shaded grey.\n\nWhat fraction of the TOTAL area of the four circles is shaded?",
      fig: row([shadedPie(2, 1), shadedPie(3, 2), shadedPie(4, 3), shadedPie(6, 1)], 16),
      options: ["7/15", "25/48", "25/12", "1/2"], answer: 1,
      solution: "The parts are of different sizes in different circles, so we cannot just count parts (7 shaded out of 15 parts is wrong).\n" +
        "Shaded area, in circles: 1/2 + 2/3 + 3/4 + 1/6.\n- Use twelfths: 6/12 + 8/12 + 9/12 + 2/12 = 25/12 of a circle.\n" +
        "- There are 4 circles = 48/12 of a circle.\n- Fraction shaded: 25/12 ÷ 4 = 25/48.\nSo, 25/48 of the total area is shaded.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A piece of land is shared.\n- Raj gets 1/3 of the land.\n- Rahul gets half of the land that is left after Raj.\n- Riya gets 1/3 of what Raj and Rahul got together.\n\nWhat fraction of the land is NOT given to anyone?",
      options: ["2/9", "1/9", "1/3", "None; it is all given away"], answer: 1,
      solution: "- Raj: 1/3. Left: 2/3.\n- Rahul: half of 2/3 = 1/3.\n- Raj and Rahul together: 1/3 + 1/3 = 2/3.\n- Riya: 1/3 of 2/3 = 2/9.\n" +
        "- Given away: 2/3 + 2/9 = 6/9 + 2/9 = 8/9.\n- Not given: 1 − 8/9 = 1/9.\nSo, 1/9 of the land is not given to anyone.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "In each row, the fraction in the last box follows the same rule using the three fractions before it.\n\nWhat are A and B?",
      fig: cellTable([["1/12", "2/12", "3/12", "1/2"], ["2/15", "3/15", "5/15", "2/3"], ["3/20", "5/20", "7/20", "A/B"]], 70, (_r, c) => (c === 3 ? "#e0e7ff" : "#fff")),
      options: ["A = 15, B = 20", "A = 4, B = 3", "A = 3, B = 5", "A = 3, B = 4"], answer: 3,
      solution: "Rule: add the three fractions and write the answer in its simplest form.\n- Row 1: 1/12 + 2/12 + 3/12 = 6/12 = 1/2 ✓\n- Row 2: 2/15 + 3/15 + 5/15 = 10/15 = 2/3 ✓\n" +
        "- Row 3: 3/20 + 5/20 + 7/20 = 15/20 = 3/4\n(15/20 is not in its simplest form; divide both by 5.)\nSo, A = 3 and B = 4.",
    },
    {
      for: 7, skill: "EVALUATION",
      stem: "Statement: Kiran has 20 coins. Two-fifths of them are 5-rupee coins and the rest are 2-rupee coins.\n\nWhich of these can we conclude?",
      options: ["Kiran has more 5-rupee coins than 2-rupee coins", "Kiran has 12 five-rupee coins", "Kiran has Rs 64 in all", "Three-fifths of her MONEY is in 2-rupee coins"], answer: 2,
      solution: "- 5-rupee coins: 2/5 of 20 = 8 coins → Rs 40\n- 2-rupee coins: 20 − 8 = 12 coins → Rs 24\n- Total: 40 + 24 = Rs 64 ✓\n" +
        "- She has fewer 5-rupee coins (8) than 2-rupee coins (12) ✗\n- 12 is the number of 2-rupee coins, not 5-rupee coins ✗\n- 3/5 of the COINS are 2-rupee coins, but their money is only Rs 24 out of Rs 64 ✗\nSo, Kiran has Rs 64 in all.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "A round cake is cut with 3 straight cuts, each going straight down from the top (no cut is flat across the cake). The pieces are not moved between cuts.\n\nWhat is the MOST number of pieces the cake can be cut into?",
      options: ["6", "8", "7", "9"], answer: 2,
      solution: "- Cut 1 makes 2 pieces.\n- Cut 2 can cross cut 1 once, adding 2 pieces → 4.\n- Cut 3 can cross both earlier cuts at two DIFFERENT points (not through their crossing point), passing through 3 pieces and splitting each → 4 + 3 = 7.\n" +
        "(If all three cuts go through the centre, there are only 6 pieces. 8 needs a flat cut across the cake, which is not allowed here.)\nSo, the most is 7 pieces.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "If you take 4 times me, you get one whole and one-third. If you take me away from one whole, you are left with 2 times me.\n\nWho am I?",
      options: ["1/4", "1/3", "2/3", "1/6"], answer: 1,
      solution: "- One whole and one-third = 3/3 + 1/3 = 4/3.\n- 4 times me = 4/3, so I am 4/3 ÷ 4 = 1/3.\n" +
        "Check the second clue: 1 − 1/3 = 2/3, and 2 times 1/3 = 2/3 ✓\nSo, I am 1/3.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Four buyers come into a shop one after another. Each buyer buys HALF of the chocolates in the shop at that time, plus 1 more. After the fourth buyer, no chocolates are left.\n\nHow many chocolates were there at the start?",
      options: ["16", "30", "31", "62"], answer: 1,
      solution: "Work backwards. If a buyer leaves L chocolates, the shop had 2 × (L + 1) before that buyer.\n- Before buyer 4: 2 × (0 + 1) = 2\n- Before buyer 3: 2 × (2 + 1) = 6\n- Before buyer 2: 2 × (6 + 1) = 14\n- Before buyer 1: 2 × (14 + 1) = 30\n" +
        "Check: 30 → buys 16, left 14 → buys 8, left 6 → buys 4, left 2 → buys 2, left 0 ✓\nSo, there were 30 chocolates.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is 3/4 of 2/3 of 3/5 of 200?",
      options: ["80", "45", "60", "90"], answer: 2,
      solution: "Work from the inside out.\n- 3/5 of 200: 200 ÷ 5 × 3 = 120\n- 2/3 of 120: 120 ÷ 3 × 2 = 80\n- 3/4 of 80: 80 ÷ 4 × 3 = 60\nSo, the answer is 60.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A tank is 1/3 full of water. After 15 litres are added, it is 3/4 full.\n\nHow many litres does the full tank hold?",
      options: ["45", "60", "20", "36"], answer: 3,
      solution: "- The 15 litres filled 3/4 − 1/3 of the tank.\n- 3/4 − 1/3 = 9/12 − 4/12 = 5/12.\n- 5/12 of the tank = 15 litres, so 1/12 = 3 litres.\n- Full tank: 12 × 3 = 36 litres.\nSo, the tank holds 36 litres.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Eight cards each show a WHOLE NUMBER, and all eight numbers are different. Each card A, B, C and D shows a number that is either 1 more or 1 less than the card just above it.\n\nWhat is A + B + C + D?",
      fig: cellTable([["2", "5", "7", "4"], ["A", "B", "C", "D"]], 44, (r) => (r === 1 ? "#e0e7ff" : "#fff")),
      options: ["16", "20", "18", "Cannot be found"], answer: 2,
      solution: "List the choices: A is 1 or 3, B is 4 or 6, C is 6 or 8, D is 3 or 5.\n- B cannot be 4 (4 is already on a card), so B = 6.\n- C cannot be 6 (B is 6), so C = 8.\n" +
        "- D cannot be 5 (already on a card), so D = 3.\n- A cannot be 3 (D is 3), so A = 1.\nAll eight numbers 2, 5, 7, 4, 1, 6, 8, 3 are different ✓\nA + B + C + D = 1 + 6 + 8 + 3 = 18.",
    },
  ],
  3: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "P and Q stand in a playground. P makes 3 right-angle turns clockwise. Q makes 1 right-angle turn anticlockwise and then a half turn. Now both face the same direction, and P faces WEST.\n\nWhich direction was Q facing at the start?",
      options: ["South", "North", "East", "West"], answer: 0,
      solution: "- Q now faces the same way as P: West.\n- Q's turns: 1 right angle anticlockwise + a half turn (2 right angles, either way) = 1 right angle CLOCKWISE in total.\n" +
        "- Undo it: from West, turn 1 right angle anticlockwise → South.\nCheck: South → 1 right angle anticlockwise → East → half turn → West ✓\nSo, Q was facing South.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "An arrow starts pointing UP and passes through the six blocks from left to right. Each time it enters a GREY block it turns a right angle CLOCKWISE; each time it enters a WHITE block it turns a right angle ANTICLOCKWISE.\n\nWhich way does it point after the last block?",
      fig: blockRow("GWGGWG"),
      options: [arrowCell("↑"), arrowCell("→"), arrowCell("↓"), arrowCell("←")], optHtml: true, answer: 2,
      solution: "Count the turns instead of following every step.\n- Grey blocks: 4 → 4 right angles clockwise\n- White blocks: 2 → 2 right angles anticlockwise\n- Together: 4 − 2 = 2 right angles clockwise = a half turn\n" +
        "Up turned by a half turn points DOWN.\nSo, the arrow points down.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Prachi faces North. She turns 1 right angle clockwise, then 2 right angles clockwise, then 3, then 4, and finally 5 right angles clockwise.\n\nWhich direction does she face now?",
      options: ["North", "West", "East", "South"], answer: 1,
      solution: "- Total: 1 + 2 + 3 + 4 + 5 = 15 right angles clockwise.\n- Every 4 right angles is a full turn and brings her back to the same direction: 15 = 4 + 4 + 4 + 3.\n" +
        "- So, it is the same as 3 right angles clockwise: North → East → South → West.\nSo, she faces West.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "The picture can be turned clockwise or anticlockwise as many times as you like, but it cannot be flipped over.\n\nWhich option can you NOT get?",
      fig: g4(PAT3),
      options: [g4(rotCW(PAT3, 4, 1)), g4(rotCW(PAT3, 4, 2)), g4(rotCW(PAT3, 4, 3)), g4(mirrorLR(PAT3, 4))], optHtml: true, answer: 3,
      solution: "Follow the long row of three squares and the lone square in the far corner.\n- Option a: the picture turned a right angle clockwise ✓\n- Option b: the picture turned a half turn ✓\n- Option c: the picture turned a right angle anticlockwise ✓\n" +
        "- Option d: the picture is flipped like a mirror image. In the original, going clockwise round the picture, the long row comes just before the lone square; in option d the order is reversed. Turning can never flip a picture, so this cannot be made.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Image 2 is turned a right angle ANTICLOCKWISE and then placed exactly on top of Image 1.\n\nWhich statement is NOT true?",
      fig: row([`<div style="text-align:center">${cellTable([["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]], 30)}<div style="font-size:12px;font-weight:800">Image 1</div></div>`, `<div style="text-align:center">${cellTable([["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"]], 30)}<div style="font-size:12px;font-weight:800">Image 2</div></div>`], 30),
      options: ["3 lies on A", "9 is just above 8", "1 and 9 are at opposite corners", "7 lies on G"], answer: 3,
      solution: "Turning Image 2 a right angle anticlockwise moves its right column to the top row:\n- New top row: 3 6 9\n- New middle row: 2 5 8\n- New bottom row: 1 4 7\n" +
        "Place it on Image 1: A–3, B–6, C–9, D–2, E–5, F–8, G–1, H–4, I–7.\n- a: 3 lies on A ✓\n- b: 9 (top right) is just above 8 (middle right) ✓\n- c: 1 is bottom-left and 9 is top-right ✓\n- d: 7 lies on I, not G ✗\nSo, statement d is not true.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Pratik faces North. He makes a 3/4 turn clockwise, then a 1/2 turn anticlockwise, then a 3/4 turn anticlockwise.\n\nWhich direction does he face at the end?",
      options: ["North", "South", "East", "West"], answer: 1,
      solution: "Count in quarter turns (right angles).\n- 3/4 turn clockwise = 3 quarter turns clockwise\n- 1/2 turn anticlockwise = 2 quarter turns anticlockwise\n- 3/4 turn anticlockwise = 3 quarter turns anticlockwise\n" +
        "Total: 3 − 2 − 3 = −2, that is 2 quarter turns anticlockwise = a half turn.\nNorth turned half-way round is South.\nSo, he faces South.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "Six friends sit round a table with two empty chairs, as shown. B, C and D each move ONE seat clockwise, all at the same time. Two new friends then sit on the two empty chairs.\n\nWho sits BETWEEN the two new friends?",
      fig: table8(["A", "B", "", "C", "D", "", "E", "F"]),
      options: ["B", "A", "C", "F"], answer: 0,
      solution: "Number the chairs 1 to 8 clockwise from the top: A 1, B 2, empty 3, C 4, D 5, empty 6, E 7, F 8.\n" +
        "- B moves from 2 to 3, C from 4 to 5, D from 5 to 6 (chair 5 is free for C because D moves at the same time).\n- Now: A 1, empty 2, B 3, empty 4, C 5, D 6, E 7, F 8.\n" +
        "- The new friends sit in chairs 2 and 4, and B is in chair 3, between them.\nSo, B sits between the two new friends.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Rohan and Kamini face East. Rohan makes 3 quarter turns clockwise. Kamini makes 2 quarter turns anticlockwise and then 3 quarter turns clockwise.\n\nWhich of these would make them face the SAME direction?\n(a) Rohan makes 2 more quarter turns clockwise.\n(b) Kamini makes 1 more quarter turn clockwise.\n(c) Kamini makes a half turn.",
      options: ["Only (a)", "Only (b)", "Only (c)", "Both (a) and (c)"], answer: 3,
      solution: "- Rohan: East → 3 quarter turns clockwise → North.\n- Kamini: 3 − 2 = 1 quarter turn clockwise in total, East → South.\nThey now face opposite ways.\n" +
        "- (a) Rohan turns 2 quarter turns from North → South, the same as Kamini ✓\n- (b) Kamini turns from South to West; Rohan faces North ✗\n- (c) Kamini turns half-way round from South → North, the same as Rohan ✓\nSo, both (a) and (c) work.",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "In this series, the first picture turns 1 right angle clockwise to give the second. The second turns 2 right angles clockwise to give the third.\n\nIf the pattern continues, what comes in place of \"?\"",
      fig: row([g3(PAT9), "→", g3(rotCW(PAT9, 3, 1)), "→", g3(rotCW(PAT9, 3, 3)), "→", `<span class="hsq" style="width:56px;height:56px;font-size:22px">?</span>`], 8),
      options: [g3(rotCW(PAT9, 3, 1)), g3(PAT9), g3(rotCW(PAT9, 3, 2)), g3(rotCW(PAT9, 3, 3))], optHtml: true, answer: 2,
      solution: "The turns grow by 1 each time: 1, 2, so the next turn is 3 right angles clockwise.\n- The third picture turned 3 right angles clockwise is the same as turning it 1 right angle ANTICLOCKWISE.\n" +
        "- Counting from the first picture: 1 + 2 + 3 = 6 right angles = one full turn + 2 right angles, so the answer is the FIRST picture turned a half turn.\n" +
        "- In the first picture, the L-shape is in the top-left corner and the single square is bottom-right. After a half turn, the L-shape is bottom-right and the single square is top-left. Only option c shows this.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Three coloured boxes sit on the outside ring of the grid. At the same time:\n- the RED box moves 5 boxes clockwise,\n- the BLUE box moves 3 boxes anticlockwise,\n- the GREEN box moves 4 boxes clockwise.\nThe boxes move only along the outside ring.\n\nHow will the grid look after the moves?",
      fig: frame4(0, 4, 8),
      options: [frame4(5, 7, 0), frame4(7, 1, 0), frame4(5, 1, 0), frame4(5, 1, 4)], optHtml: true, answer: 2,
      solution: "The outside ring has 12 boxes. Follow each coloured box along the ring.\n- Red starts at the top-left corner. 5 clockwise: along the top row 3 boxes to the top-right corner, then 2 down → right side, third row.\n" +
        "- Blue starts at the right side, second row. 3 anticlockwise: up to the top-right corner, then left 2 → top row, second box.\n- Green starts at the bottom row, second box. 4 clockwise: left 1 to the bottom-left corner, then up 3 → top-left corner.\n" +
        "- Option a moves blue the wrong way, option b moves red the wrong way, and option d moves green the wrong way.\nSo, the answer is option c.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "The minute hand of a clock points to 12. It turns 3 right angles clockwise and then 5 right angles anticlockwise.\n\nWhich number does it point to now?",
      options: ["3", "9", "12", "6"], answer: 3,
      solution: "- Net turn: 3 clockwise − 5 anticlockwise = 2 right angles anticlockwise = a half turn.\n- A half turn from 12 brings the hand to 6.\nSo, it points to 6.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Ravi faces North. He walks 4 steps, turns right, walks 3 steps, turns right, walks 4 steps, turns left and walks 2 steps.\n\nWhich direction is he facing, and how far is he from where he started?",
      options: ["East, 5 steps", "South, 5 steps", "East, 9 steps", "West, 5 steps"], answer: 0,
      solution: "- North 4 steps; right turn → East, 3 steps; right turn → South, 4 steps.\n- He is now back on his starting line, 3 steps East of the start.\n- Left turn from South → East, 2 more steps → 3 + 2 = 5 steps East of the start.\nSo, he faces East and is 5 steps from the start.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Colour some EMPTY blocks so that every bird has EXACTLY ONE coloured block next to it. (Blocks are next to each other only if they share a side.)\n\nWhat is the MINIMUM number of blocks that must be coloured?",
      fig: birdGrid(),
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "There are 8 birds. An empty block can touch at most 3 birds, so 2 blocks can look after at most 6 birds; at least 3 blocks are needed.\n" +
        "Number the rows 1–4 from the top and the blocks 1–5 from the left.\n- Row 3, block 1 touches the birds at row 2 block 1, row 4 block 1 and row 3 block 2 → colour it (3 birds).\n" +
        "- Row 2, block 4 touches the birds at row 1 block 4, row 2 block 5 and row 3 block 4 → colour it (3 birds).\n- Row 4, block 5 touches the last two birds, at row 3 block 5 and row 4 block 4 → colour it (2 birds).\n" +
        "No bird is touched twice, so every bird has exactly one coloured neighbour.\n[fig:1]\nSo, the minimum is 3.",
      sfigs: [birdGrid(["13", "20", "34"])],
    },
  ],
  4: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "A six-digit number has 4 odd digits and 2 even digits. Asha subtracts 1 from each ODD digit and adds 1 to each EVEN digit.\n\nWhich statement about the sum of the six NEW digits is DEFINITELY true?",
      options: ["It is odd", "It is even", "It is a multiple of 4", "Cannot be determined"], answer: 1,
      solution: "- Odd − 1 = even, so the 4 odd digits all become EVEN.\n- Even + 1 = odd, so the 2 even digits both become ODD.\n- New digits: 4 even + 2 odd.\n" +
        "- Even + even + even + even = even, and odd + odd = even.\n- Even + even = EVEN.\nCheck with 135722: new digits 0, 2, 4, 6, 3, 3 → sum 18 (even, but not a multiple of 4, so option c is not always true).\nSo, the sum is always even.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "A has 9 gold coins, B has 20 silver coins and C has 6 bronze coins.\n- C can give B 2 bronze coins for 1 silver coin.\n- B can give A 3 silver coins for 1 gold coin.\nFIRST, C exchanges as many coins as possible with B. THEN, B exchanges as many silver coins as possible with A.\n\nHow many coins does A have at the end?",
      options: ["17", "21", "19", "14"], answer: 2,
      solution: "Step 1: C and B\n- C gives 6 bronze coins → gets 6 ÷ 2 = 3 silver coins from B.\n- B now has 20 − 3 = 17 silver coins.\n" +
        "Step 2: B and A\n- 17 silver coins: B can give 15 (5 groups of 3) and keeps 2.\n- B gets 5 gold coins from A.\n" +
        "Step 3: A's coins\n- Gold: 9 − 5 = 4\n- Silver: 15\n- Total: 4 + 15 = 19\nSo, A has 19 coins.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Fill all the shaded cells so that the numbers in the column are in DESCENDING order (largest at the top) and no number is used twice.\n\nIn how many different ways can this be done?",
      fig: colCells(["40", "", "", "35", "", "", "31"]),
      options: ["9", "12", "24", "18"], answer: 3,
      solution: "Split the column into two parts at 35.\nTop part (between 40 and 35):\n- Two cells, numbers from 36, 37, 38, 39.\n- Choose any 2; the larger goes on top: (39, 38), (39, 37), (39, 36), (38, 37), (38, 36), (37, 36) → 6 ways.\n" +
        "Bottom part (between 35 and 31):\n- Two cells, numbers from 32, 33, 34: (34, 33), (34, 32), (33, 32) → 3 ways.\n" +
        "Each top choice goes with each bottom choice: 6 × 3 = 18.\nSo, there are 18 ways.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Meera has Rs 50. She buys 2 pens and 3 notebooks and has Rs 8 left. A notebook costs Rs 4 MORE than a pen.\n\nWhat is the cost of one notebook?",
      options: ["Rs 10", "Rs 6", "Rs 8", "Rs 12"], answer: 0,
      solution: "- Money spent: 50 − 8 = Rs 42.\n- Think of each notebook as \"a pen + Rs 4\". 3 notebooks = 3 pens + Rs 12.\n- So, 2 pens + 3 pens + Rs 12 = Rs 42 → 5 pens = Rs 30 → 1 pen = Rs 6.\n" +
        "- 1 notebook = 6 + 4 = Rs 10.\nCheck: 2 × 6 + 3 × 10 = 12 + 30 = 42 ✓\nSo, a notebook costs Rs 10.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "For each number below, SWAP the tens digit and the ones digit, and then SUBTRACT 1.\n4436, 2657, 3528, 1604, 1283, 8091, 1342, 3069, 2345, 1020, 7788\n\nFor how many numbers is the result ODD and also GREATER than the original number?",
      options: ["3", "5", "4", "6"], answer: 2,
      solution: "Use two shortcuts instead of working out every number.\n- ODD: after the swap, the ones digit is the old TENS digit. Subtracting 1 makes the result odd only if this digit is EVEN.\n" +
        "- GREATER: the swapped number is bigger only if the old ones digit is bigger than the old tens digit. Subtracting 1 does not change this.\n" +
        "Check each number (tens, ones):\n- 4436 (3, 6) tens odd ✗; 2657 (5, 7) ✗; 3528 (2, 8) ✓ → 3581; 1604 (0, 4) ✓ → 1639\n- 1283 (8, 3) ones smaller ✗; 8091 (9, 1) ✗; 1342 (4, 2) ✗; 3069 (6, 9) ✓ → 3095\n- 2345 (4, 5) ✓ → 2353; 1020 (2, 0) ✗; 7788 (8, 8) swap gives the same, then smaller ✗\nSo, 4 numbers work.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Place numbers from 1, 2, 3, 4, 5 and 6 in the boxes so that all the comparisons are true. No number can be used twice. Box B contains 2.\n\nHow many different arrangements are possible?",
      fig: cmpBoxes(["A", ">", "B", "<", "C", "<", "D", ">", "E"]),
      options: ["12", "20", "16", "24"], answer: 1,
      solution: "B = 2, so A and C must be 3 or more. D is bigger than C, so D is 4 or more. Only E can be 1.\n" +
        "Case 1: 1 is NOT used. A, C, D, E use all of 3, 4, 5, 6, and D must beat both C and E.\n- D = 6: A, C, E take 3, 4, 5 in any order → 6 ways.\n- D = 5: C and E are 3 and 4 (2 ways), A = 6 → 2 ways.\n- D = 4 or 3: impossible.\n→ 8 ways\n" +
        "Case 2: 1 IS used. Then E = 1 (D > 1 is always true).\n- A, C, D use 3 of the numbers 3, 4, 5, 6 → 4 choices of which 3.\n- For each choice, A can be any of the 3 numbers and the other two go to C and D, smaller to C → 3 ways.\n→ 4 × 3 = 12 ways\n" +
        "Total: 8 + 12 = 20.\nSo, there are 20 arrangements.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Bob has 5 coins worth Rs 1, 3, 4, 5 and 8, named A, B, C, D and E (not in this order).\n- B + C = D\n- A + D = E\n- C is worth more than A.\n\nWhich TWO coins can Bob use to pay EXACTLY Rs 7?",
      options: ["Coins B and E", "Coins C and D", "Coins B and C", "Coins A and C"], answer: 3,
      solution: "- E = A + D = A + B + C, so E is the sum of three other coins. It must be the largest coin, 8.\n- Three coins adding to 8: 1 + 3 + 4 = 8 → A, B, C are 1, 3, 4, so D = 5.\n" +
        "- B + C = 5 → B and C are 1 and 4, so A = 3.\n- C > A = 3 → C = 4 and B = 1.\nSo, A = 3, B = 1, C = 4, D = 5, E = 8.\n" +
        "- Rs 7 = 3 + 4 = A + C ✓ (B + E = 9, C + D = 9, B + C = 5)\nSo, Bob uses coins A and C.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Using only the digits 5, 0 and 9 (digits may be repeated), how many different three-digit numbers can you make that are GREATER than 500 and can be divided exactly by 5?",
      options: ["11", "9", "12", "18"], answer: 0,
      solution: "Fill the places one by one.\n- Ones: divisible by 5 → 0 or 5 (2 choices).\n- Hundreds: more than 500 → 5 or 9 (2 choices).\n- Tens: 5, 0 or 9 (3 choices).\n" +
        "- Numbers: 2 × 3 × 2 = 12. List: 500, 505, 550, 555, 590, 595, 900, 905, 950, 955, 990, 995.\n- But 500 is NOT greater than 500, so remove it: 12 − 1 = 11.\nSo, 11 numbers can be made.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "X is a four-digit number made of ODD digits only, and it has exactly 3 DIFFERENT digits.\n\nWhat is the difference between the LARGEST and the SMALLEST possible sums of the digits of X?",
      options: ["16", "18", "22", "20"], answer: 3,
      solution: "Four digits, exactly 3 different → one digit is used twice.\nLargest sum:\n- Use the 3 largest odd digits 9, 7, 5 and repeat the largest, 9 → 9 + 9 + 7 + 5 = 30 (e.g. 9975).\n" +
        "Smallest sum:\n- Use the 3 smallest odd digits 1, 3, 5 and repeat the smallest, 1 → 1 + 1 + 3 + 5 = 10 (e.g. 1135).\nDifference: 30 − 10 = 20.\nSo, the answer is 20.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A, B, C and D each walk some distance.\n- The person who walked the LEAST walked 12 km, and another person walked 5 times this distance.\n- C walked 8 km more than B, and D walked twice as far as C.\n- A did not walk the least.\nNow only B and C walk further, the SAME extra distance each, until B and C together have walked as far as A and D together.\n\nHow much further does EACH of them walk?",
      options: ["68 km", "34 km", "28 km", "40 km"], answer: 1,
      solution: "- C walked more than B, and D walked more than C, so neither C nor D walked the least. A did not either, so B walked the least: B = 12 km.\n" +
        "- C = 12 + 8 = 20 km, D = 2 × 20 = 40 km.\n- Someone walked 5 × 12 = 60 km. B, C and D are already known, so A = 60 km.\n" +
        "- A + D = 60 + 40 = 100 km; B + C = 12 + 20 = 32 km.\n- Together B and C must walk 100 − 32 = 68 km more, the same each: 68 ÷ 2 = 34 km.\nCheck: (12 + 34) + (20 + 34) = 46 + 54 = 100 ✓\nSo, each walks 34 km further.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many two-digit EVEN numbers have digits that add up to 9?",
      options: ["4", "6", "5", "9"], answer: 2,
      solution: "Two-digit numbers with digit sum 9: 18, 27, 36, 45, 54, 63, 72, 81, 90.\n- Even ones end in 0, 2, 4, 6 or 8: 18, 36, 54, 72, 90.\nSo, there are 5.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A pen costs Rs 3 more than a pencil. 4 pencils and 2 pens cost Rs 42 in all.\n\nWhat is the cost of one pen?",
      options: ["Rs 9", "Rs 6", "Rs 8", "Rs 12"], answer: 0,
      solution: "- Each pen = a pencil + Rs 3, so 2 pens = 2 pencils + Rs 6.\n- 4 pencils + 2 pencils + Rs 6 = Rs 42 → 6 pencils = Rs 36 → 1 pencil = Rs 6.\n- 1 pen = 6 + 3 = Rs 9.\nCheck: 4 × 6 + 2 × 9 = 24 + 18 = 42 ✓\nSo, a pen costs Rs 9.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Count all the rectangles in the grid that contain the black circle. (Squares also count as rectangles.)",
      fig: cellTable([["", "●", "", ""], ["", "", "", ""]], 44),
      options: ["8", "10", "14", "12"], answer: 3,
      solution: "A rectangle is fixed by choosing which ROWS it covers and which COLUMNS it covers. Number the rows 1–2 from the top and the columns 1–4 from the left. The circle is in row 1, column 2.\n" +
        "- Rows: the rectangle must cover row 1 → rows 1 only, or rows 1–2 → 2 ways.\n- Columns: it must cover column 2. Start at column 1 or 2 (2 ways), end at column 2, 3 or 4 (3 ways) → 2 × 3 = 6 ways.\n" +
        "- Rectangles: 2 × 6 = 12.\nSo, 12 rectangles contain the circle.",
    },
  ],
  5: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Two poles stand 12 m apart in an open field. Goat X is tied to the first pole with a 5 m rope, and goat Y is tied to the second pole with a 9 m rope. (Ignore the size of the goats.)\n\nWhich statement is true?",
      options: ["The goats can never touch each other", "The goats can touch each other wherever they stand", "The goats can touch each other only at some places", "Cannot be decided from this information"], answer: 2,
      solution: "- The farthest X can go towards Y's pole: 5 m. The farthest Y can go towards X's pole: 9 m.\n- Together they can cover 5 + 9 = 14 m, which is more than the 12 m gap, so they CAN meet (for example, X walks 4 m and Y walks 8 m along the line between the poles).\n" +
        "- But if X stands on the far side of its pole, X is 12 + 5 = 17 m from Y's pole, more than Y's 9 m rope, so they cannot meet there.\nSo, they can touch only at some places.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "The table shows a long-jump and a running race. In the race, the LESS time taken, the better the position.\n- Bina jumped 20 cm more than Chetan.\n- Dev jumped 40 cm less than Asha.\n- Asha took 2 seconds more than Ela.\n- Chetan took 5 seconds more than Ela.\n\nHow many children got the SAME position in both events?",
      fig: dataTable([["Name", "Long jump (cm)", "Race time (s)"], ["Asha", "340", "?"], ["Bina", "?", "14"], ["Chetan", "310", "?"], ["Dev", "?", "16"], ["Ela", "290", "13"]]),
      options: ["1", "2", "3", "0"], answer: 1,
      solution: "Fill the blanks:\n- Bina: 310 + 20 = 330 cm; Dev: 340 − 40 = 300 cm\n- Asha: 13 + 2 = 15 s; Chetan: 13 + 5 = 18 s\n" +
        "Long jump (more is better): Asha 340 (1st), Bina 330 (2nd), Chetan 310 (3rd), Dev 300 (4th), Ela 290 (5th)\n" +
        "Race (less time is better): Ela 13 (1st), Bina 14 (2nd), Asha 15 (3rd), Dev 16 (4th), Chetan 18 (5th)\n- Same position: Bina (2nd and 2nd) and Dev (4th and 4th).\nSo, 2 children.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Soham has 10 sticks, each 9 cm long. He breaks each stick into 3 equal pieces. First he makes as many squares of side 6 cm as he can, then as many triangles with all sides 3 cm as he can from the pieces left. A piece cannot be broken again or shared.\n\nHow many shapes does he make in all?",
      options: ["4", "6", "5", "7"], answer: 2,
      solution: "- Each 9 cm stick gives 3 pieces of 3 cm → 10 × 3 = 30 pieces.\n- A square of side 6 cm has 4 sides, each made of 2 pieces → 8 pieces per square.\n" +
        "- 30 pieces → 3 squares use 24 pieces; 6 pieces are left (not enough for a 4th square).\n- A triangle of side 3 cm needs 3 pieces → 6 ÷ 3 = 2 triangles.\n- Shapes: 3 + 2 = 5.\nSo, he makes 5 shapes.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "A snail moves 5 cm forward in 1 minute and then slides 3 cm back in the next minute. It keeps repeating this.\n\nAfter how many minutes does it FIRST reach a leaf 21 cm away?",
      options: ["21 minutes", "16 minutes", "17 minutes", "19 minutes"], answer: 2,
      solution: "- Every 2 minutes, the snail gains 5 − 3 = 2 cm.\n- Careful: once it is within 5 cm of the leaf, the next forward move reaches it, so it does not slide back.\n" +
        "- It needs to be at 21 − 5 = 16 cm before a forward move. 16 cm takes 8 rounds of 2 minutes = 16 minutes.\n- In the 17th minute it moves 16 + 5 = 21 cm ✓\nSo, it takes 17 minutes.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A and B stand at the two ends of a 90 m field and run towards each other. A runs twice as fast as B. A football lies 25 m from A's end.\n\nWhen they meet, how far is the meeting point from the football?",
      options: ["30 m", "35 m", "25 m", "45 m"], answer: 1,
      solution: "- In the same time, A covers 2 parts for every 1 part that B covers. Together 3 parts = 90 m, so 1 part = 30 m.\n- A runs 2 × 30 = 60 m and B runs 30 m. They meet 60 m from A's end.\n" +
        "- The football is 25 m from A's end, so the gap is 60 − 25 = 35 m.\n- Both A and B are at the same meeting point, so both are 35 m from the ball.\nSo, the answer is 35 m.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A tailor cuts a straight 40 m rope into 2 m pieces. She also cuts a rope LOOP (a closed ring) 30 m long into 3 m pieces. Each cut takes 2 minutes and she cannot fold the ropes.\n\nHow long does all the cutting take?",
      options: ["56 minutes", "60 minutes", "58 minutes", "54 minutes"], answer: 2,
      solution: "- Straight rope: 40 ÷ 2 = 20 pieces. A straight rope needs one cut fewer than the number of pieces → 19 cuts.\n" +
        "- Loop: 30 ÷ 3 = 10 pieces. The first cut only opens the ring into one straight piece, so a loop needs as many cuts as pieces → 10 cuts.\n" +
        "- Total cuts: 19 + 10 = 29 → 29 × 2 = 58 minutes.\nSo, it takes 58 minutes.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "All houses are on one straight road through the beach. Parish lives 800 m east of the beach and Anil lives 1400 m east of the beach. Sunil's house is exactly halfway between them. Meena lives 500 m WEST of the beach.\nRishi starts at Sunil's house, goes to Meena's house, then to Anil's house, and then back to Sunil's house.\n\nHow far does he travel?",
      options: ["3200 m", "4400 m", "2900 m", "3800 m"], answer: 3,
      solution: "Mark every house on one number line, with the beach at 0, east as + and west as −.\n- Parish 800, Anil 1400, Sunil halfway: (800 + 1400) ÷ 2 = 1100, Meena −500.\n" +
        "- Sunil → Meena: 1100 + 500 = 1600 m (passing the beach)\n- Meena → Anil: 500 + 1400 = 1900 m\n- Anil → Sunil: 1400 − 1100 = 300 m\n- Total: 1600 + 1900 + 300 = 3800 m\nSo, he travels 3800 m.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "The heights of 10 trees in a row are shown.\n\nHow many trees have one neighbour TALLER and the other neighbour SHORTER than themselves?",
      fig: trees5(),
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "Heights from tree 1 to tree 10 (count the squares): 5, 7, 4, 6, 8, 9, 3, 5, 6, 2.\nThe end trees (1 and 10) have only one neighbour, so they cannot count.\n" +
        "- Tree 2 (7): 5 and 4 both shorter ✗\n- Tree 3 (4): 7 and 6 both taller ✗\n- Tree 4 (6): 4 shorter, 8 taller ✓\n- Tree 5 (8): 6 shorter, 9 taller ✓\n- Tree 6 (9): both shorter ✗\n- Tree 7 (3): both taller ✗\n- Tree 8 (5): 3 shorter, 6 taller ✓\n- Tree 9 (6): 5 and 2 both shorter ✗\nSo, 3 trees.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Statement: The lamp is 1 unit taller than the vase, and the box is 1 unit taller than the B. The lamp is A units shorter than the box.\n\nUsing the picture, find A and B.",
      fig: unitBars([["Cup", 2, "#fbbf24"], ["Vase", 4, "#a78bfa"], ["Lamp", 5, "#f87171"], ["Bottle", 7, "#38bdf8"], ["Box", 8, "#a3a3a3"]], 16, 40, 16),
      options: ["A - 2, B - bottle", "A - 3, B - lamp", "A - 3, B - bottle", "A - 4, B - vase"], answer: 2,
      solution: "Count the squares: Cup 2, Vase 4, Lamp 5, Bottle 7, Box 8.\n- Lamp − vase = 5 − 4 = 1 ✓ (the first part is true)\n- The box (8) is 1 unit taller than an object of height 7 → B = bottle.\n- The lamp is 8 − 5 = 3 units shorter than the box → A = 3.\nSo, A = 3 and B = bottle.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "The distance from P to Q is an exact number of kilometres.\n- Mahesh: it is more than 12 km but less than 20 km.\n- Ravi: it is more than 15 km but not more than 25 km.\n- Sita: it is an even number, but not a multiple of 4.\nAll three are right. A taxi charges Rs 15 per km for the first 10 km and Rs 12 per km after that.\n\nWhat is the fare from P to Q?",
      options: ["Rs 246", "Rs 270", "Rs 216", "Rs 258"], answer: 0,
      solution: "- Mahesh: 13, 14, 15, 16, 17, 18, 19\n- Ravi: 16 to 25 → common: 16, 17, 18, 19\n- Sita: even → 16, 18; not a multiple of 4 → 18 (16 = 4 × 4 is removed).\nDistance = 18 km.\n" +
        "- First 10 km: 10 × 15 = Rs 150\n- Remaining 8 km: 8 × 12 = Rs 96\n- Fare: 150 + 96 = Rs 246\nSo, the fare is Rs 246.",
    },
    {
      for: "extra", skill: "PATTERN",
      stem: "A clock strikes 6 times in 5 seconds, with equal gaps between the strikes.\n\nHow long does it take to strike 12 times?",
      options: ["10 seconds", "12 seconds", "24 seconds", "11 seconds"], answer: 3,
      solution: "- 6 strikes have 5 gaps → 5 seconds ÷ 5 = 1 second per gap.\n- 12 strikes have 11 gaps → 11 × 1 = 11 seconds.\nSo, it takes 11 seconds.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Poles stand every 50 m along a straight 1 km road, with a pole at each end.\n\nHow many poles are there?",
      options: ["20", "21", "19", "22"], answer: 1,
      solution: "- 1 km = 1000 m → 1000 ÷ 50 = 20 gaps.\n- On a straight road with poles at both ends, there is one more pole than gaps → 20 + 1 = 21.\nSo, there are 21 poles.",
    },
    {
      for: "P", skill: "ALGORITHMIC",
      stem: "A locker has a 3-digit code. Use the code key chart to read the symbols on the locker. Then follow the note on the locker to find the real code.\n\nWhat is the real code?",
      fig: row([`<div style="text-align:center">${cellTable([["", "●", "■", "▲"], ["Red", "1", "2", "3"], ["Blue", "4", "5", "6"], ["Green", "7", "8", "9"]], 40)}<div style="font-size:12px;font-weight:800">Code key chart</div></div>`, `<div style="text-align:center;border:3px solid ${INK};border-radius:10px;padding:10px"><div style="display:flex;gap:10px;justify-content:center">${["6", "2", "7"].map((d) => keyShape(d, 34)).join("")}</div><div style="font-size:12px;font-weight:700;margin-top:8px">Note: read the symbols from RIGHT to LEFT,<br>then add 1 to the middle digit.</div></div>`], 30),
      options: ["627", "736", "726", "637"], answer: 1,
      solution: "Step 1: read each symbol from the chart (left to right).\n- Blue triangle → 6\n- Red square → 2\n- Green circle → 7\nSymbols read 6, 2, 7.\n" +
        "Step 2: read from RIGHT to LEFT → 7, 2, 6.\nStep 3: add 1 to the middle digit → 7, 3, 6.\nSo, the real code is 736.",
    },
  ],
  6: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "A mason has 120 bricks in a row. He puts them in groups of 15 and removes 4 bricks from EVERY group. He then puts all the bricks that are left into new groups of 11.\n\nHow many new groups does he make?",
      options: ["6", "7", "9", "8"], answer: 3,
      solution: "- Groups of 15: 120 ÷ 15 = 8 groups.\n- Bricks removed: 8 × 4 = 32 → bricks left: 120 − 32 = 88.\n- New groups of 11: 88 ÷ 11 = 8.\nSo, he makes 8 new groups.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "A carton can hold EITHER 6 boxes of type A, OR 10 boxes of type B, OR 15 boxes of type C (only one type in a carton). 71 boxes were sent, and every carton was full.\n\nWhat is the MINIMUM number of cartons used?",
      options: ["5", "6", "7", "8"], answer: 1,
      solution: "- 6 and 10 are even, so A and B cartons always hold an even number of boxes. 71 is odd, so there must be an ODD number of C cartons (1, 3 or 5).\n" +
        "- 5 C cartons = 75 boxes, more than 71 ✗\n- 3 C cartons = 45 → 26 left = 6 + 10 + 10 → 1 A + 2 B → total 3 + 3 = 6 cartons\n" +
        "- 1 C carton = 15 → 56 left = 6 + 10 × 5 (6 cartons) or 6 × 6 + 10 × 2 (8 cartons) → total 7 or 9\nThe smallest total is 6.\nSo, the minimum is 6 cartons.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "10 teams are split into 2 pools of 5. In each pool, every team plays every other team ONCE. The top 2 teams of each pool play in 2 semi-finals. The semi-final winners play the final, and the semi-final losers play a match for 3rd place.\n\nHow many matches are played in all?",
      options: ["22", "23", "24", "25"], answer: 2,
      solution: "- One pool of 5 teams (A, B, C, D, E): A plays 4, B plays 3 new teams, C 2, D 1 → 4 + 3 + 2 + 1 = 10 matches.\n- Two pools: 10 + 10 = 20 matches.\n" +
        "- Semi-finals: 2, final: 1, 3rd-place match: 1 → 4 matches.\n- Total: 20 + 4 = 24.\nSo, 24 matches are played.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "A test has two sections, marked as shown. Raj attempted 31 of the 35 questions and got 5 of them wrong.\n\nWhat is the MAXIMUM score Raj could get?",
      fig: dataTable([["Section", "Questions", "Correct", "Wrong", "Not attempted"], ["A", "20", "+3", "−1", "0"], ["B", "15", "+4", "−2", "−1"]]),
      options: ["88", "84", "80", "92"], answer: 0,
      solution: "Raj left 35 − 31 = 4 questions. To score the most:\n- Leaving a question: 0 in A, −1 in B → leave all 4 in Section A.\n" +
        "- A wrong answer instead of a right one loses 3 + 1 = 4 marks in A, but 4 + 2 = 6 marks in B → put all 5 wrong answers in Section A.\n" +
        "Section A: 20 − 4 − 5 = 11 correct → 11 × 3 − 5 × 1 = 33 − 5 = 28\nSection B: all 15 correct → 15 × 4 = 60\nTotal: 28 + 60 = 88\nSo, the maximum is 88.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "60 kg of goods must go to a place 12 km away. All loads must be the SAME size: 10 kg, 20 kg or 30 kg. Each courier charges Rs 20 per hour, including the empty trip back after EVERY delivery.\nSpeeds: empty 12 km/h; with 10 kg 6 km/h; with 20 kg 4 km/h; with 30 kg 2 km/h.\n\nWhat is the LEAST total cost?",
      options: ["Rs 220", "Rs 280", "Rs 240", "Rs 360"], answer: 2,
      solution: "Every trip: loaded there + empty back (12 km ÷ 12 km/h = 1 hour).\n- 10 kg loads: 6 trips × (12 ÷ 6 = 2 h + 1 h) = 6 × 3 = 18 h → 18 × 20 = Rs 360\n" +
        "- 20 kg loads: 3 trips × (12 ÷ 4 = 3 h + 1 h) = 3 × 4 = 12 h → Rs 240\n- 30 kg loads: 2 trips × (12 ÷ 2 = 6 h + 1 h) = 2 × 7 = 14 h → Rs 280\nThe least is Rs 240 (20 kg loads).",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A theatre has rows A to G and seats numbered 1 to 8 in every row. Rows C and F are empty, and seats 2, 5 and 8 are empty in every row. All other seats are sold. Tickets in rows A and B cost Rs 200; all other tickets cost Rs 150.\n\nHow much money was collected?",
      options: ["Rs 4250", "Rs 4500", "Rs 4000", "Rs 4750"], answer: 0,
      solution: "- Rows with sold seats: A, B, D, E, G (C and F are empty).\n- Seats sold in each such row: 8 − 3 = 5 (seats 1, 3, 4, 6, 7).\n" +
        "- Rows A, B: 2 × 5 = 10 seats × Rs 200 = Rs 2000\n- Rows D, E, G: 3 × 5 = 15 seats × Rs 150 = Rs 2250\n- Total: 2000 + 2250 = Rs 4250",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "The number in each square is the PRODUCT of the two numbers in the circles it joins.\n\nWhat is B + D?",
      fig: prodWeb(),
      options: ["9", "10", "13", "11"], answer: 3,
      solution: "A × B = 18, A × C = 12, B × C = 24, C × D = 20.\n- A divides both 18 and 12, so A is 1, 2, 3 or 6. Check B × C each time:\n" +
        "- A = 1: B = 18, C = 12 → 216 ✗\n- A = 2: B = 9, C = 6 → 54 ✗\n- A = 3: B = 6, C = 4 → 24 ✓\n- A = 6: B = 3, C = 2 → 6 ✗\n- So, A = 3, B = 6, C = 4, and D = 20 ÷ 4 = 5.\nB + D = 6 + 5 = 11.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Place 2, 3, 7 and 8 in the four boxes (each once) so that the multiplication is correct. The top number is LARGER than the bottom number.\n\nWhich digit goes in the RED box?",
      fig: multBoxes(),
      options: ["2", "7", "3", "8"], answer: 2,
      solution: "Step 1: Look at the ones digit of 2241, which is 1.\n- Products of two of the digits: 2 × 3 = 6, 2 × 7 = 14, 2 × 8 = 16, 3 × 7 = 21, 3 × 8 = 24, 7 × 8 = 56.\n- Only 3 × 7 = 21 ends in 1, so the ONES boxes hold 3 and 7, and the TENS boxes hold 2 and 8.\n" +
        "Step 2: Try the options: 23 × 87 = 2001 ✗, 27 × 83 = 2241 ✓\nStep 3: The larger number goes on top: 83 × 27. The red box (ones digit of the top number) is 3.",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "A hall has 6 desks in every row. First, the last TWO rows are removed. Then 2 desks are added to every remaining row. Now the total number of desks is one of these: 36, 42, 48 or 54.\n\nHow many rows were there at the START?",
      options: ["6", "7", "8", "9"], answer: 2,
      solution: "- After the changes, every row has 6 + 2 = 8 desks, so the total must be a multiple of 8.\n- 36 ✗, 42 ✗, 48 = 8 × 6 ✓, 54 ✗\n- So, 6 rows remain now. 2 rows were removed, so at the start there were 6 + 2 = 8 rows.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Each number in Row C is changed into the number below it in Row D using ONE rule.\n\nWhich rule is it?",
      fig: dataTable([["Row C", "5", "12", "8", "20", "15"], ["Row D", "19", "40", "28", "64", "49"]]),
      options: ["3 × C + 4 = D", "4 × C − 1 = D", "C + 14 = D", "Both b and c"], answer: 0,
      solution: "A rule must work for EVERY pair, not just the first one.\n- a: 3 × 5 + 4 = 19 ✓, 3 × 12 + 4 = 40 ✓, 3 × 8 + 4 = 28 ✓, 3 × 20 + 4 = 64 ✓, 3 × 15 + 4 = 49 ✓\n" +
        "- b: 4 × 5 − 1 = 19 ✓, but 4 × 12 − 1 = 47 ✗\n- c: 5 + 14 = 19 ✓, but 12 + 14 = 26 ✗\n- d is wrong because b and c fail.\nSo, the rule is 3 × C + 4 = D.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "A box has 6 rows of 8 chocolates. Riya gives away 2 full rows, and then eats 3 chocolates from every row that is left.\n\nHow many chocolates are left in the box?",
      options: ["24", "18", "22", "20"], answer: 3,
      solution: "- Start: 6 × 8 = 48.\n- 2 rows given away: 2 × 8 = 16 → 48 − 16 = 32 in 4 rows.\n- 3 eaten from each of the 4 rows: 4 × 3 = 12 → 32 − 12 = 20.\nSo, 20 chocolates are left.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "At a party, each of 6 friends shakes hands ONCE with every other friend.\n\nHow many handshakes are there?",
      options: ["12", "15", "30", "36"], answer: 1,
      solution: "- The 1st friend shakes 5 hands, the 2nd shakes 4 new hands, then 3, 2, 1.\n- 5 + 4 + 3 + 2 + 1 = 15.\n(6 × 5 = 30 counts every handshake twice, so 30 ÷ 2 = 15.)\nSo, there are 15 handshakes.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Each box has two shapes. Sort the boxes into groups:\n- Group 1: both shapes the same colour. Group 2: different colours.\n- Group 3: both shapes the same kind (any colour or size). Group 4: different kinds.\n- Group 5: both shapes the same size. Group 6: different sizes.\nA box can belong to more than one group.\n\nHow many boxes belong to Groups 2, 3 AND 6?",
      fig: boxes6(),
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Check each box (colour, kind, size):\n- A: same colour → Group 1 ✗\n- B: different colours, same kind, but same size ✗\n- C: same colour ✗\n- D: different colours, same kind, same size ✗\n" +
        "- E: different colours, both squares, big and small ✓\n- F: different colours, both circles, big and small ✓\n- G: different kinds ✗\n- H: different colours, both triangles, big and small ✓\nSo, 3 boxes (E, F and H).",
    },
  ],
  7: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "A wall is covered with equal triangular tiles. Some tiles have fallen off, showing the black wall behind.\n\nHow many tiles have fallen off?",
      fig: wall7(),
      options: ["8", "9", "10", "11"], answer: 1,
      solution: "Count each black patch separately, using the tile lines around it.\n- The black hexagon: a hexagon is made of 6 triangles meeting at its centre → 6 tiles.\n" +
        "- The black diamond (bottom row): a diamond is 2 triangles → 2 tiles.\n- The single black triangle (top right) → 1 tile.\n- Total: 6 + 2 + 1 = 9.\nSo, 9 tiles have fallen off.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "The square is already divided by its two mid-lines into 4 equal squares. Each option shows MORE lines added to it.\n\nWhich option does NOT divide the square into 8 EQUAL parts?",
      fig: sqLines([]),
      options: [sqLines([[0, 0, 1, 1], [1, 0, 0, 1]]), sqLines([[0, 0, 0.5, 0.5], [0.5, 0, 1, 0.5], [0, 0.5, 0.5, 1], [0.5, 0.5, 1, 1]]), sqLines([[0, 0.25, 1, 0.25], [0, 0.75, 1, 0.75]]), sqLines([[0, 0, 1, 1], [0, 0.5, 0.5, 0]])], optHtml: true, answer: 3,
      solution: "Check each option.\n- a: the two big diagonals cut each small square into 2 equal triangles → 8 equal triangles ✓\n- b: one diagonal in each small square → 8 equal triangles ✓\n" +
        "- c: two more horizontal lines at one quarter and three quarters → 8 equal rectangles ✓\n- d: the long diagonal and the short line together cut the top-left square into 4 small triangles, and the long diagonal cuts the bottom-right square into 2 triangles. The top-right and bottom-left squares are not cut. That makes 4 + 2 + 1 + 1 = 8 parts, but they are NOT equal ✗\nSo, option d does not give 8 equal parts.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Sam divides a rectangle into 12 EQUAL parts using only straight lines that go all the way across the rectangle, either horizontally or vertically.\n\nWhich of these could NOT be the lines he used?",
      options: ["3 horizontal and 2 vertical lines", "11 horizontal lines and no vertical line", "4 horizontal and 2 vertical lines", "5 horizontal and 1 vertical line"], answer: 2,
      solution: "h horizontal lines make (h + 1) rows, and v vertical lines make (v + 1) columns. Parts = rows × columns.\n- a: 4 rows × 3 columns = 12 ✓\n- b: 12 rows × 1 column = 12 ✓\n" +
        "- c: 5 rows × 3 columns = 15 ✗\n- d: 6 rows × 2 columns = 12 ✓\nSo, option c is not possible.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "A paper is a regular hexagon (6 equal sides and 6 equal angles). Each time, it must be folded IN HALF so that the two halves match exactly. It cannot be unfolded.\n\nAt most how many times can it be folded?",
      options: ["1", "2", "3", "6"], answer: 1,
      solution: "A shape can be folded in half only along a line of symmetry.\n- Fold 1: the hexagon has lines of symmetry (corner to corner, or middle of a side to middle of the opposite side) → folding gives half a hexagon.\n" +
        "- Fold 2: corner to corner gives a trapezium with two equal slanting sides; it has 1 line of symmetry, so it can be folded once more. (The other way gives a 5-sided shape that also has 1 line of symmetry.)\n" +
        "- Fold 3: after the second fold, the shape has angles like 90°, 120°, 60° and 90° that do not match in pairs, so it has no line of symmetry.\nSo, it can be folded at most 2 times.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "This was a 3 × 3 × 3 cube made of equal small cubes, but some small cubes have been taken out. (No hidden cube is missing.)\n\nHow many small cubes are needed to complete the big cube?",
      fig: cube7(),
      options: ["5", "6", "8", "7"], answer: 3,
      solution: "Count layer by layer. A full layer has 3 × 3 = 9 cubes.\n- Top layer: only a 2 × 2 block of 4 cubes is left at the back → 9 − 4 = 5 missing\n" +
        "- Middle layer: the corner cube nearest to you and the cube next to it on the left face are missing → 2\n- Bottom layer: complete → 0\n- Total: 5 + 2 = 7.\nCheck: 27 − 7 = 20 cubes are in the picture.\nSo, 7 cubes are needed.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "The L-shaped piece must be placed on the grid exactly over 3 squares, WITHOUT turning it. It cannot cover a grey square or the star, and it cannot touch the star along a side.\n\nIn how many different places can it be put?",
      fig: row([grid7(), `<div style="text-align:center">${piece([[0, 0], [1, 0], [1, 1]], "#a5b4fc", 26)}<div style="font-size:12px;font-weight:800">Piece</div></div>`], 30),
      options: ["3", "4", "5", "6"], answer: 0,
      solution: "Name squares by (row, column), from the top-left. Slide the piece to every spot where it fits on the grid and does not cover a grey square or the star: there are 6 such spots.\n" +
        "- Now remove those that touch the star at (3, 4) along a side, that is, the ones that use (2, 4), (3, 3), (3, 5) or (4, 4):\n- Top at (1, 4) uses (2, 4) ✗; top at (2, 2) uses (3, 3) ✗; top at (3, 3) uses (3, 3) ✗\n" +
        "- Left: top at (1, 1), top at (1, 2) and top at (3, 2) ✓\n[fig:1]\nSo, there are 3 places.",
      sfigs: [row([grid7([[0, 0], [1, 0], [1, 1]]), grid7([[0, 1], [1, 1], [1, 2]]), grid7([[2, 1], [3, 1], [3, 2]])], 14)],
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "24 matchsticks make a 3 × 3 grid of 9 small squares. You may NOT remove any stick of the outside frame.\n\nWhat is the LEAST number of sticks to remove so that NONE of the 9 small squares is complete?",
      fig: sticks(),
      options: ["4", "6", "5", "9"], answer: 2,
      solution: "- Every inside stick is a side of exactly 2 small squares. Removing it breaks at most 2 squares.\n- 9 squares, 2 per stick: 4 sticks can break at most 8 squares, so at least 5 sticks are needed.\n" +
        "- 5 sticks are enough: remove the sticks shown in red. Each small square loses at least one side.\n[fig:1]\nSo, the least number is 5.",
      sfigs: [sticks(["v01", "h12", "h20", "v22", "v11"])],
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "The net is folded to make a cube.\n\nWhat is the sum of the number opposite 1 and the number opposite 5?",
      fig: net7(),
      options: ["10", "7", "9", "11"], answer: 0,
      solution: "Use the Z rule: in a Z-shaped (zig-zag) row of 4 squares, the two END squares are opposite each other when folded.\n" +
        "- Squares 3, 1, 5, 2 form a Z → 3 and 2 are opposite.\n- Squares 1, 5, 2, 6 form a Z → 1 and 6 are opposite.\n- Squares 5, 2, 6, 4 form a Z → 5 and 4 are opposite.\n" +
        "Opposite 1 is 6; opposite 5 is 4 → 6 + 4 = 10.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Which set of two pieces CAN fill the grey space exactly? The pieces cannot be turned or overlapped.",
      fig: region9(),
      options: [pair9("Sq", "Tl"), pair9("Tl", "I4"), pair9("Zv", "Tl"), pair9("L7", "Tu")], optHtml: true, answer: 1,
      solution: "The grey space has 8 squares: 2 in the top row, 3 in the second row, 2 in the third row and 1 at the bottom, all starting from the left edge.\n" +
        "- The bottom grey square is in the first column, and only a tall piece can reach it without turning. The straight piece of 4 fills the whole first column ✓\n" +
        "- The 4 squares left (column 2, rows 1–3, and column 3, row 2) form exactly the T-piece pointing right ✓\n[fig:1]\n" +
        "- a: the square piece leaves the bottom square alone. c and d: the leftover squares never match the other piece.\nSo, option b fills the space.",
      sfigs: [region9({ "0,0": "#8b5cf6", "1,0": "#8b5cf6", "2,0": "#8b5cf6", "3,0": "#8b5cf6", "0,1": "#f97316", "1,1": "#f97316", "1,2": "#f97316", "2,1": "#f97316" })],
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Three faces of a white cube are painted red so that NO two painted faces are opposite each other. The cube is then cut into 64 equal small cubes.\n\nHow many small cubes have NO red paint at all?",
      options: ["24", "36", "27", "Cannot be determined"], answer: 2,
      solution: "- 64 small cubes means 4 cubes along each edge (4 × 4 × 4).\n- No two painted faces are opposite, so the three painted faces all meet at one corner (like the floor, the front wall and the left wall of a room).\n" +
        "- Remove one layer next to each painted face: along each edge 4 − 1 = 3 cubes are left unpainted.\n- Unpainted cubes: 3 × 3 × 3 = 27.\nSo, 27 small cubes have no paint.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A cube painted on ALL faces is cut into 27 equal small cubes.\n\nHow many small cubes have EXACTLY 2 painted faces?",
      options: ["8", "12", "6", "4"], answer: 1,
      solution: "- Cubes with exactly 2 painted faces lie on the edges of the big cube, but not at the corners.\n- A cube has 12 edges; each edge has 3 small cubes, of which 2 are corners → 1 middle cube per edge.\n- 12 × 1 = 12.\nSo, 12 small cubes.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A square paper is folded in half, and then in half again (making a smaller square). One hole is punched through the centre of the folded paper.\n\nHow many holes are there when the paper is opened?",
      options: ["1", "2", "8", "4"], answer: 3,
      solution: "- After two folds, there are 4 layers of paper.\n- One punch goes through all 4 layers → 4 holes.\n- Opening the paper shows one hole in the centre of each of the 4 quarter squares.\nSo, there are 4 holes.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "A, B, C, D, E, F, G and H are 8 friends. A, C, F and H are girls; the others are boys.\n- C, E and G play chess.\n- H and exactly ONE boy play carrom.\n- Everyone else plays Ludo, and D plays Ludo.\n\nHow many boys play Ludo?",
      options: ["2", "1", "3", "0"], answer: 1,
      solution: "Make a table of boys and games.\n- Boys: B, D, E, G.\n- Chess: C, E, G → boys E and G play chess.\n- Carrom: H and one boy. The boy must be B or D. D plays Ludo, so B plays carrom.\n" +
        "- Ludo: everyone else → A, D, F.\n- Boys in Ludo: only D.\nSo, 1 boy plays Ludo.",
    },
  ],
  8: [
    {
      for: 2, skill: "ALGORITHMIC",
      stem: "There are 27 coins that look the same, but ONE is a lighter fake. You have a pan balance with no weights.\n\nWhat is the LEAST number of weighings that will ALWAYS find the fake, even with bad luck?",
      options: ["4", "3", "5", "9"], answer: 1,
      solution: "Use the \"three groups\" idea: each weighing can split the coins into 3 equal groups.\n- Weighing 1: 9 coins vs 9 coins. If one side is lighter, the fake is there; if balanced, it is in the 9 coins not weighed → 9 coins left.\n" +
        "- Weighing 2: 3 vs 3 from those 9 → 3 coins left.\n- Weighing 3: 1 vs 1 → the lighter one is fake; if balanced, the third coin is fake.\n- 2 weighings can handle at most 3 × 3 = 9 coins, so 27 coins need 3.\nSo, 3 weighings.",
    },
    {
      for: 6, skill: "ALGORITHMIC",
      stem: "There are 10 weights that look the same; ONE is a lighter fake. Raju splits them into groups of 3, 3 and 4 and weighs the two groups of 3 against each other. He goes on the same way.\n\nWhat is the LEAST number of weighings that ALWAYS finds the fake?",
      options: ["2", "4", "3", "5"], answer: 2,
      solution: "Plan for the worst case at each step.\n- Weighing 1: 3 vs 3. Worst case: balanced → the fake is in the group of 4.\n- Weighing 2: from the 4, weigh 1 vs 1 (keep 2 aside). Worst case: balanced → the fake is in the 2 kept aside.\n" +
        "- Weighing 3: 1 vs 1 → the lighter one is fake.\n- 2 weighings can only handle up to 9 weights (3 × 3), and 10 is more than 9.\nSo, 3 weighings.",
    },
    {
      for: 5, skill: "ALGORITHMIC",
      stem: "In ONE weighing on a pan balance, you must ALWAYS be able to find a lighter fake weight.\n\nWhat is the LARGEST number of weights you can start with?",
      options: ["2", "4", "3", "9"], answer: 2,
      solution: "- With 3 weights: put 1 on each pan. If one side rises, it is the fake. If they balance, the fake is the weight left out ✓\n" +
        "- With 4 weights: 1 vs 1 can leave 2 unknown weights if balanced; 2 vs 2 leaves 2 weights on the lighter side. Either way, 1 weighing is not enough ✗\nSo, the largest number is 3.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "Look at the five balances. On a balance, the HEAVIER side goes down.\n\nWhich statement is DEFINITELY true?",
      fig: `<div style="display:flex;flex-wrap:wrap;gap:10px 18px;justify-content:center">${[tiltScale([w8("square")], [w8("circle")], 1, "1"), tiltScale([w8("hexagon")], [w8("star")], -1, "2"), tiltScale([w8("triangle")], [w8("circle")], -1, "3"), tiltScale([w8("square")], [w8("hexagon")], -1, "4"), tiltScale([w8("diamond"), w8("triangle")], [w8("circle")], 0, "5")].join("")}</div>`,
      options: ["The diamond is the lightest", "The circle is the 3rd heaviest", "The square is the 3rd heaviest", "The triangle is the lightest"], answer: 2,
      solution: "Write what each balance shows (> means heavier than).\n- 1: square > circle; 2: star > hexagon; 3: circle > triangle; 4: hexagon > square\n- Together: star > hexagon > square > circle > triangle\n" +
        "- 5: diamond + triangle = circle, so the diamond is lighter than the circle. But we do not know if the diamond is lighter or heavier than the triangle.\n" +
        "- So the top three are always star, hexagon, square → the square is 3rd heaviest ✓\n- The lightest could be the diamond or the triangle, so a and d are not definite; b is false.\nSo, option c.",
    },
    {
      for: 8, skill: "ALGORITHMIC",
      stem: "A faulty machine always shows every weight 3 kg LESS than the real weight. It shows Priya as 41 kg and Meena as 37 kg. Riya is really 5 kg heavier than Priya.\n\nWhat is the REAL total weight of Riya and Meena?",
      options: ["83 kg", "86 kg", "92 kg", "89 kg"], answer: 3,
      solution: "- Real weight = shown weight + 3 kg.\n- Priya: 41 + 3 = 44 kg → Riya: 44 + 5 = 49 kg\n- Meena: 37 + 3 = 40 kg\n- Total: 49 + 40 = 89 kg\nSo, the real total is 89 kg.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "A weighs 3 kg more than B. C weighs 5 kg less than A. D weighs 2 kg more than C.\n\nWhich two weigh the SAME?",
      options: ["A and D", "B and D", "B and C", "C and D"], answer: 1,
      solution: "Compare everyone with B.\n- A = B + 3\n- C = A − 5 = B + 3 − 5 = B − 2\n- D = C + 2 = B − 2 + 2 = B\nSo, B and D weigh the same.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "All the boxes weigh the same. QUESTION: How much does one box weigh?\nStatement 1: 4 boxes weigh 6 kg more than 2 boxes.\nStatement 2: 5 boxes and a 2 kg bag weigh the same as 3 boxes and an 8 kg bag.\n\nWhich is correct?",
      options: ["Statement 1 alone is enough, but not Statement 2", "Statement 2 alone is enough, but not Statement 1", "EACH statement alone is enough", "Both statements are needed together"], answer: 2,
      solution: "- Statement 1: 4 boxes − 2 boxes = 2 boxes = 6 kg → 1 box = 3 kg. Enough ✓\n" +
        "- Statement 2: take 3 boxes off both sides → 2 boxes + 2 kg = 8 kg → 2 boxes = 6 kg → 1 box = 3 kg. Enough ✓\nSo, each statement alone is enough.",
    },
    {
      for: 11, skill: "DECOMPOSITION",
      stem: "A + B = 60 kg, B + C = 85 kg and C + D = 70 kg. A weighs at least 15 kg and D weighs at least 20 kg.\n\nWhich of these CANNOT be the weight of B?",
      options: ["36 kg", "40 kg", "48 kg", "45 kg"], answer: 2,
      solution: "- A is at least 15 → B = 60 − A is at most 60 − 15 = 45 kg.\n- D is at least 20 → C = 70 − D is at most 50 → B = 85 − C is at least 85 − 50 = 35 kg.\n" +
        "- So, B is between 35 kg and 45 kg.\n- 36, 40 and 45 are possible; 48 is more than 45 ✗\nSo, B cannot be 48 kg.",
    },
    {
      for: 12, skill: "DECOMPOSITION",
      stem: "20 litres of water is poured into 5 buckets, and every bucket is left with exactly 2 litres of empty space. Three buckets hold 4, 7 and 5 litres when full. The other two buckets differ in size by 2 litres.\n\nWhat are the sizes of the other two buckets?",
      options: ["5 and 9 litres", "6 and 8 litres", "4 and 6 litres", "7 and 7 litres"], answer: 1,
      solution: "- Water in the known buckets: (4 − 2) + (7 − 2) + (5 − 2) = 2 + 5 + 3 = 10 litres.\n- Water in the other two: 20 − 10 = 10 litres.\n" +
        "- Each of them also has 2 litres empty → their sizes add up to 10 + 2 + 2 = 14 litres.\n- Two sizes that add to 14 and differ by 2: 6 and 8.\nCheck: 4 + 6 = 10 ✓\nSo, 6 and 8 litres.",
    },
    {
      for: 13, skill: "DECOMPOSITION",
      stem: "Four bags P, Q, R and S each weigh a whole number of kg (at least 1 kg). EXACTLY two of the bags weigh the same.\n- P + Q = 7 kg\n- Q + R = 9 kg\n- R + S = 8 kg\n\nWhich bag is DEFINITELY NOT one of the two equal bags?",
      options: ["P", "Q", "R", "S"], answer: 1,
      solution: "- R is 2 kg more than P (Q + R is 2 more than P + Q). S is 1 kg less than Q (R + S is 1 less than Q + R).\n- So P ≠ R and Q ≠ S. P = Q or Q = R would need half kilograms (7 and 9 are odd). So, the equal pair is P = S or R = S.\n" +
        "- P = S: Q = 4 → P 3, Q 4, R 5, S 3 ✓\n- R = S: Q = 5 → P 2, Q 5, R 4, S 4 ✓\n- Q is never in the equal pair.\nSo, bag Q.",
    },
    {
      for: 14, skill: "PATTERN",
      stem: "On a balance, the heavier side goes down.\n\nWhich balance is drawn WRONGLY (the odd one out)?",
      options: [tiltScale([kg(3), kg(4)], [kg(6)], 1), tiltScale([kg(5), kg(2)], [kg(4), kg(4)], -1), tiltScale([kg(6), kg(1)], [kg(3), kg(3)], -1), tiltScale([kg(9)], [kg(2), kg(3), kg(3)], 1)], optHtml: true, answer: 2,
      solution: "Add each side and check which side should go down.\n- a: 3 + 4 = 7 vs 6 → left is heavier and goes down ✓\n- b: 5 + 2 = 7 vs 4 + 4 = 8 → right goes down ✓\n" +
        "- c: 6 + 1 = 7 vs 3 + 3 = 6 → left is heavier, but the RIGHT side is drawn down ✗\n- d: 9 vs 2 + 3 + 3 = 8 → left goes down ✓\nSo, option c is the odd one out.",
    },
    {
      for: 16, skill: "DECOMPOSITION",
      stem: "The number under each bogie is how many passengers it can carry. A train uses THREE bogies, each of a DIFFERENT colour, one of them must be green, and the total number of passengers must be EVEN.\n\nWhat is the MAXIMUM number of passengers?",
      fig: row([bogie("#ef4444", 7), bogie("#ef4444", 4), bogie("#facc15", 9), bogie("#facc15", 5), bogie("#22c55e", 3), bogie("#22c55e", 6), bogie("#3b82f6", 8), bogie("#3b82f6", 2)], 8),
      options: ["23", "21", "22", "20"], answer: 2,
      solution: "- Best of each colour: green 6, yellow 9, blue 8, red 7.\n- Green 6 + yellow 9 + blue 8 = 23, but 23 is ODD ✗\n- Next try: 6 + 9 + 7 (red) = 22 → even ✓\n" +
        "- Can we beat 22? The only bigger total is 23, which is odd. Any other choice gives 22 or less.\nSo, the maximum is 22.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "8 identical-looking balls include ONE heavier ball. Meera puts 3 balls on each pan.\n\nWhich statement is true?",
      options: ["If the pans balance, she needs 2 more weighings", "Whatever happens, she needs only 1 more weighing", "If the pans do not balance, she needs 2 more weighings", "She cannot find the heavy ball in 2 weighings in all"], answer: 1,
      solution: "- If the pans balance: the heavy ball is one of the 2 left out → weigh them 1 vs 1 → 1 more weighing.\n" +
        "- If one pan goes down: the heavy ball is one of those 3 → weigh 1 vs 1; if they balance, it is the third → 1 more weighing.\nSo, whatever happens, 1 more weighing is enough.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "3 apples weigh the same as 2 oranges. One orange weighs 150 g.\n\nHow much do 4 apples weigh?",
      options: ["300 g", "450 g", "600 g", "400 g"], answer: 3,
      solution: "- 2 oranges = 2 × 150 = 300 g = 3 apples → 1 apple = 100 g.\n- 4 apples = 4 × 100 = 400 g.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "8 shops stand on the two sides of a road, 4 on each side, each shop exactly opposite one shop on the other side.\n- The Sweet shop is opposite the Electronics shop.\n- The Toy shop is next to the Electronics shop.\n- The Furniture shop is opposite the Toy shop.\n- The Clothes shop is next to the Toy shop.\n- The Dairy is next to the Furniture shop.\n- The Book shop is at one end, on the same side as the Toy shop.\n- The eighth shop is a Medical shop.\n\nWhich shop is opposite the Clothes shop?",
      options: ["Medical", "Dairy", "Furniture", "Sweet"], answer: 1,
      solution: "- The Toy shop has two neighbours, Electronics and Clothes, so these three are side by side with Toy in the middle: Electronics – Toy – Clothes.\n" +
        "- The Book shop is at an end of the same side, so that side is full: Book, Electronics, Toy, Clothes (or the same in reverse).\n" +
        "- Opposite side: Sweet is opposite Electronics and Furniture is opposite Toy.\n- Dairy is next to Furniture, but the spot opposite Electronics is taken by Sweet, so Dairy is opposite Clothes.\n- The Medical shop takes the last spot, opposite Book.\nSo, the Dairy is opposite the Clothes shop.",
    },
  ],
  9: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "QUESTION: 6 new students join a class. Can the whole class now be split into teams of 9 with nobody left over?\nStatement A: If 15 students had joined instead of 6, the class could be split into teams of 9 with nobody left over.\nStatement B: After the 6 students join, the class has an even number of students.\n\nWhich statement(s) are needed to answer the question?",
      options: ["Statement B alone is enough", "Statement A alone is enough", "Both statements are needed", "Neither statement is enough"], answer: 1,
      solution: "- Statement A: (class + 15) is a multiple of 9. Class + 6 is exactly 9 less than class + 15, and a multiple of 9 minus 9 is still a multiple of 9. So, YES, teams of 9 work. Enough ✓\n" +
        "- Statement B: an even number can be 18 (teams of 9 work) or 20 (they do not). Not enough ✗\nSo, Statement A alone is enough.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "48 soldiers stand in rows and columns, with the same number in every row and the same number in every column. Every row must have MORE than 3 soldiers, and every column must also have MORE than 3 soldiers.\n\nIn how many different ways can they stand?",
      options: ["6", "4", "8", "10"], answer: 1,
      solution: "List all the ways to write 48 as rows × soldiers in each row:\n1 × 48, 2 × 24, 3 × 16, 4 × 12, 6 × 8, 8 × 6, 12 × 4, 16 × 3, 24 × 2, 48 × 1\n" +
        "- The number of rows is the number of soldiers in each COLUMN, so it must be more than 3 → remove 1, 2 and 3 rows.\n- The soldiers in each row must be more than 3 → remove 16 × 3, 24 × 2 and 48 × 1.\n" +
        "- Left: 4 × 12, 6 × 8, 8 × 6, 12 × 4.\nSo, there are 4 ways.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "In a grid, the three numbers in each row must leave DIFFERENT remainders when divided by 3.\n\nWhich of these rows does NOT follow the rule?",
      options: ["104, 108, 112", "121, 128, 135", "110, 116, 122", "131, 133, 135"], answer: 2,
      solution: "Remainders on dividing by 3 can only be 0, 1 or 2. All three must appear.\n- a: 104 → 2, 108 → 0, 112 → 1 ✓\n- b: 121 → 1, 128 → 2, 135 → 0 ✓\n" +
        "- c: the numbers go up by 6, a multiple of 3, so the remainder never changes: 110, 116, 122 all leave 2 ✗\n- d: 131 → 2, 133 → 1, 135 → 0 ✓\nSo, row c breaks the rule.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "A three-digit number is divisible by 12 and leaves a remainder of 4 when divided by 8.\n\nHow many such numbers are there?",
      options: ["37", "75", "38", "25"], answer: 2,
      solution: "- Look at multiples of 12 divided by 8: 12 → remainder 4, 24 → 0, 36 → 4, 48 → 0, … The remainders take turns: 4, 0, 4, 0.\n" +
        "- So, we need the 1st, 3rd, 5th, … multiples of 12 (12 × an ODD number).\n- Three-digit multiples of 12 go from 108 = 12 × 9 to 996 = 12 × 83.\n" +
        "- Odd numbers from 9 to 83: 9, 11, 13, …, 83 → (83 − 9) ÷ 2 + 1 = 38.\nSo, there are 38 numbers.",
    },
    {
      for: 5, skill: "ALGORITHMIC",
      stem: "The SAME operator (+, −, × or ÷) must replace BOTH @ signs:\n12 @ 3 @ 2 > 10\n\nWhich operators make the statement true?",
      options: ["+ only", "× and ÷", "+ and ×", "−, + and ×"], answer: 2,
      solution: "Try each one (work from left to right):\n- +: 12 + 3 + 2 = 17 > 10 ✓\n- −: 12 − 3 − 2 = 7, not > 10 ✗\n- ×: 12 × 3 × 2 = 72 > 10 ✓\n- ÷: 12 ÷ 3 ÷ 2 = 4 ÷ 2 = 2 ✗\nSo, + and × work.",
    },
    {
      for: 6, skill: "ALGORITHMIC",
      stem: "Each letter gets the value of the expression above it (do × and ÷ before + and −):\n- A: 3 × 8 − 5\n- B: 45 ÷ 5 + 11\n- C: 6 × 6 − 20\n- D: 50 − 7 × 4\n- E: 9 + 9 ÷ 3\n- F: 72 ÷ 8 × 2\nThe letters, now in the order A B C D E F, are rearranged from the LARGEST value to the smallest.\n\nHow many letters stay in the same place?",
      options: ["0", "1", "2", "3"], answer: 1,
      solution: "Values:\n- A = 24 − 5 = 19\n- B = 9 + 11 = 20\n- C = 36 − 20 = 16\n- D = 50 − 28 = 22\n- E = 9 + 3 = 12\n- F = 9 × 2 = 18\n" +
        "Largest to smallest: D (22), B (20), A (19), F (18), C (16), E (12)\nCompare with A B C D E F place by place: only B stays in place 2.\nSo, 1 letter stays.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Captain Malhotra has between 100 and 200 soldiers.\n- In rows of 12, 5 soldiers are left over.\n- In rows of 15, 8 soldiers are left over.\n- In rows of 8, 1 soldier is left over.\n\nHow many soldiers are there?",
      options: ["173", "113", "53", "125"], answer: 1,
      solution: "- 5 left in rows of 12 means 7 more soldiers would fill another row (12 − 5 = 7). 8 left in rows of 15 also means 7 more would fill a row (15 − 8 = 7).\n" +
        "- So, (soldiers + 7) is a multiple of both 12 and 15, that is, a multiple of 60: 60, 120, 180, …\n- Soldiers: 53, 113, 173 → between 100 and 200: 113 or 173.\n" +
        "- Rows of 8: 113 = 8 × 14 + 1 ✓; 173 = 8 × 21 + 5 ✗\nSo, there are 113 soldiers.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "A worker at a pizza shop gets 3 slices for every day he works, plus 2 EXTRA slices on every 5th day (day 5, day 10, …). He works for 23 days. A pizza has 8 slices.\n\nHow much pizza does he get in all?",
      options: ["8 pizzas and 5 slices", "9 pizzas and 5 slices", "9 pizzas and 3 slices", "10 pizzas and 1 slice"], answer: 1,
      solution: "- Daily slices: 23 × 3 = 69.\n- Every 5th day up to day 23: days 5, 10, 15, 20 → 4 days × 2 = 8 extra slices.\n- Total: 69 + 8 = 77 slices.\n" +
        "- 77 ÷ 8 = 9 remainder 5 (9 × 8 = 72, 77 − 72 = 5).\nSo, 9 whole pizzas and 5 slices.",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "In each blank, put × if the digits on BOTH sides are ODD; otherwise put +. Then work out the value (× before +).\n\nWhich expression gives the HIGHEST value?",
      options: ["3 _ 5 _ 2 _ 7", "4 _ 7 _ 9 _ 2", "9 _ 1 _ 3 _ 6", "5 _ 7 _ 8 _ 1"], answer: 1,
      solution: "- a: 3 × 5 + 2 + 7 = 15 + 9 = 24\n- b: 4 + 7 × 9 + 2 = 4 + 63 + 2 = 69\n- c: 9 × 1 × 3 + 6 = 27 + 6 = 33\n- d: 5 × 7 + 8 + 1 = 35 + 9 = 44\nThe highest is 69.\nSo, option b.",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "Find the two missing terms of the series:\n4, 7, 14, 17, 34, ?, ?\n\nWhat is the SUM of the two missing terms?",
      options: ["108", "111", "105", "115"], answer: 1,
      solution: "The rule takes turns: + 3, then × 2.\n- 4 + 3 = 7, 7 × 2 = 14, 14 + 3 = 17, 17 × 2 = 34\n- Next: 34 + 3 = 37, then 37 × 2 = 74\n- Sum: 37 + 74 = 111\nSo, the sum is 111.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Which is the smallest number GREATER THAN 1 that leaves a remainder of 1 when divided by 2, by 3, by 4, by 5 and by 6?",
      options: ["31", "121", "61", "59"], answer: 2,
      solution: "- The number minus 1 must be divisible by 2, 3, 4, 5 and 6.\n- The smallest such number is 60 (4 × 3 × 5; it is also divisible by 2 and 6).\n- So, the number is 60 + 1 = 61.\nCheck: 61 = 6 × 10 + 1 = 4 × 15 + 1 ✓",
    },
    {
      for: "extra", skill: "PATTERN",
      stem: "What comes next? 2, 6, 5, 15, 14, 42, ?",
      options: ["41", "43", "84", "126"], answer: 0,
      solution: "The rule takes turns: × 3, then − 1.\n- 2 × 3 = 6, 6 − 1 = 5, 5 × 3 = 15, 15 − 1 = 14, 14 × 3 = 42\n- Next: 42 − 1 = 41.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "In each word, change EXACTLY ONE letter (without moving the other letters) to make a number name, such as TEN or NINE.\nFINE   FOUL   TOO   NONE   FIGHT   SEVER   TREE\n\nHow many of these words can be changed into a number name?",
      options: ["5", "7", "6", "8"], answer: 2,
      solution: "Check each word; the new word must have the same number of letters.\n- FINE → FIVE or NINE ✓\n- FOUL → FOUR ✓\n- TOO → TWO ✓\n- NONE → NINE ✓\n- FIGHT → EIGHT ✓\n- SEVER → SEVEN ✓\n" +
        "- TREE → THREE needs an extra letter, not a changed one ✗\nSo, 6 words.",
    },
  ],
  10: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "A TRANSPARENT sheet has some blue squares. It is folded along the vertical dotted line (left half onto the right half), and then along the horizontal dotted line (top half onto the bottom half).\n\nHow many squares of the folded sheet look blue?",
      fig: foldLines(4, 6, Object.fromEntries(T1_CELLS.map(([r, c]) => [`${r},${c}`, B10])), ["v", "h"], 26),
      options: ["4", "5", "6", "9"], answer: 1,
      solution: "The folded sheet has 2 rows × 3 columns = 6 squares. Each blue square lands on one of them; two blue squares can land on the SAME spot.\n" +
        "- Fold 1 (left onto right): column 1 ↔ 6, 2 ↔ 5, 3 ↔ 4.\n- Fold 2 (top onto bottom): row 1 ↔ 4, row 2 ↔ 3.\n" +
        "Number rows 1–4 and columns 1–6. Where each blue square lands (row, column):\n- (1, 1) and (4, 6) → both on bottom row, right column\n- (2, 5) and (3, 2) → top row, middle column\n" +
        "- (1, 4) and (4, 3) → bottom row, left column\n- (2, 1) and (3, 6) → top row, right column\n- (4, 5) → bottom row, middle column\n" +
        "Spots that are blue: 5 (only the top-left spot stays white).\nSo, 5 squares look blue.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "A sheet can be folded in half again and again (each fold halves the length OR the width).\n\nWhich sheet can NEVER be folded into a square this way?",
      options: ["40 cm × 10 cm", "48 cm × 6 cm", "36 cm × 12 cm", "50 cm × 25 cm"], answer: 2,
      solution: "Folding the longer side in half each time:\n- a: 40 → 20 → 10 → 10 cm × 10 cm square ✓ (2 folds)\n- b: 48 → 24 → 12 → 6 → 6 cm × 6 cm square ✓ (3 folds)\n" +
        "- c: 36 × 12 → 18 × 12 → 9 × 12 → 9 × 6 → 4.5 × 6 → … the sides never become equal, because 36 is 3 times 12, and halving only ever makes 2, 4, 8, … times ✗\n- d: 50 → 25 → 25 cm × 25 cm square ✓ (1 fold)\nSo, the 36 cm × 12 cm sheet.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "A square grey paper is folded along the dotted line (top half onto the bottom half). Two holes are then punched through the folded paper as shown.\n\nWhat does the paper look like when it is opened?",
      fig: row([cap(foldLines(4, 4, {}, ["h"], 20, PAPER), "Fold top onto bottom"), "→", cap(holes(2, 4, [[0, 1], [1, 3]]), "Punch holes")], 14),
      options: [holes(4, 4, [[0, 1], [1, 3], [2, 1], [3, 3]]), holes(4, 4, [[2, 1], [3, 3], [1, 2], [0, 0]]), holes(4, 4, [[2, 1], [3, 3]]), holes(4, 4, [[0, 3], [1, 1], [2, 1], [3, 3]])], optHtml: true, answer: 3,
      solution: "- The holes are punched in the bottom half: row 3 column 2 and row 4 column 4.\n- The top half was folded down onto the bottom half, so its holes are MIRROR images across the fold line.\n" +
        "- Row 3 ↔ row 2, and row 4 ↔ row 1. So, the top half gets holes at row 2 column 2 and row 1 column 4.\n" +
        "- a: copies the holes without flipping them. b: flips them left-right too. c: forgets the top layer.\nSo, option d.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Lines of symmetry: count them for a regular hexagon, a square and an equilateral triangle.\n\nWhat is the TOTAL?",
      options: ["12", "13", "10", "15"], answer: 1,
      solution: "- A regular shape with n equal sides has n lines of symmetry.\n- Regular hexagon: 6 (3 corner-to-corner + 3 side-middle to side-middle)\n- Square: 4 (2 diagonals + 2 mid-lines)\n- Equilateral triangle: 3\n- Total: 6 + 4 + 3 = 13",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "A symmetrical paper polygon is cut along a line of symmetry into two halves, and each half has 4 sides.\n\nHow many sides could the original polygon have?",
      options: ["4", "5", "6", "All of these"], answer: 3,
      solution: "It depends on where the cut goes.\n- 4 sides: a rectangle cut through the middles of two opposite sides → two rectangles (4 sides) ✓\n" +
        "- 5 sides: a house shape cut from the roof top to the middle of the floor → each half has 4 sides ✓\n- 6 sides: a hexagon cut from corner to opposite corner → two 4-sided halves ✓\nSo, all of these.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Image P is reflected in a mirror along a VERTICAL line to get Image R. Then Image R is reflected in a mirror along a HORIZONTAL line to get Image S.\n\nWhich option is Image S?",
      fig: cap(g4(PAT3), "Image P"),
      options: [g4(mirrorLR(PAT3, 4)), g4(mirTB(PAT3, 4)), g4(rotCW(PAT3, 4, 1)), g4(rotCW(PAT3, 4, 2))], optHtml: true, answer: 3,
      solution: "- Vertical mirror: left and right swap. The row of three is still on top, but now on the right side.\n- Horizontal mirror: top and bottom swap. The row of three moves to the bottom, on the right.\n" +
        "- Two mirror flips like this give the same result as a HALF TURN of Image P: the lone square goes from bottom-right to top-left.\n- a is only the first mirror, b is only the second mirror, c is a quarter turn.\nSo, option d.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "A mirror is placed to the RIGHT of each word.\n\nWhich word looks EXACTLY the same in the mirror?",
      options: ["NOON", "TOOT", "BOB", "SOS"], answer: 1,
      solution: "A mirror on the right reverses the order of the letters AND flips each letter left-right. So, the word must read the same backwards, and every letter must look the same when flipped.\n" +
        "- NOON: reads the same backwards, but N flips into a back-to-front N ✗\n- TOOT: T and O look the same when flipped, and TOOT backwards is TOOT ✓\n- BOB: B flips back-to-front ✗\n- SOS: S flips back-to-front ✗\nSo, TOOT.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Which capital letter looks the same after a HALF TURN and ALSO has a line of symmetry?",
      options: ["N", "Z", "H", "S"], answer: 2,
      solution: "- N, Z and S all look the same after a half turn, but none of them has a line of symmetry (folding them never makes the halves match) ✗\n" +
        "- H looks the same after a half turn, and it has 2 lines of symmetry (one up-down, one across) ✓\nSo, H.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A square grey paper is folded left half onto right half, and then top half onto bottom half. One hole is punched as shown.\n\nWhat does the paper look like when it is fully opened?",
      fig: row([cap(foldLines(4, 4, {}, ["v"], 20, PAPER), "Step 1"), "→", cap(foldLines(4, 2, {}, ["h"], 20, PAPER), "Step 2"), "→", cap(holes(2, 2, [[0, 1]]), "Step 3")], 10),
      options: [holes(4, 4, [[1, 0], [1, 3], [2, 0], [2, 3]]), holes(4, 4, [[0, 0], [0, 3], [3, 0], [3, 3]]), holes(4, 4, [[1, 1], [1, 2], [2, 1], [2, 2]]), holes(4, 4, [[2, 3], [1, 3], [0, 3], [3, 3]])], optHtml: true, answer: 0,
      solution: "Unfold in the reverse order.\n- The folded paper is the bottom-right quarter. The hole is in its top-right square → row 3, column 4 of the full sheet.\n" +
        "- Undo step 2 (top onto bottom): the mirror image across the horizontal fold → row 2, column 4. Holes: rows 2 and 3 on the right edge.\n" +
        "- Undo step 1 (left onto right): mirror across the vertical fold → rows 2 and 3 on the LEFT edge too.\n- 4 holes: in the middle two rows, at both side edges.\nSo, option a.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A clock seen in a mirror shows the time as 4:00.\n\nWhat is the real time?",
      options: ["4:00", "8:00", "2:00", "10:00"], answer: 1,
      solution: "- A mirror swaps left and right, so the hour hand seen at 4 is really at the mirror position of 4, which is 8 (they are equally far from 12 on opposite sides).\n- The minute hand at 12 stays at 12.\nSo, the real time is 8:00. (Shortcut: 12:00 − 4:00 = 8:00.)",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "How many of these capital letters have EXACTLY one line of symmetry?\nA, B, H, O, T, X, E",
      options: ["3", "4", "5", "2"], answer: 1,
      solution: "- A, T: one up-down line ✓ ✓\n- B, E: one across line ✓ ✓\n- H and X: 2 lines each ✗\n- O: 2 lines (in most fonts) ✗\nSo, 4 letters: A, B, T and E.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "A building has floors 1 to 10. Lift A is on floor 1 and Lift B is on floor 4. Both start going UP at the same moment, and Lift A moves TWICE as fast as Lift B. Each lift goes up to floor 10 and then straight back down, without stopping.\n\nOn which floor are the two lifts together for the FIRST time?",
      options: ["Floor 9", "Floor 8", "Floor 7", "Floor 10"], answer: 2,
      solution: "Make a table. In the time B moves 1 floor, A moves 2 floors.\n- Start: A 1, B 4\n- B moves 1: A 3, B 5\n- B moves 2: A 5, B 6\n- B moves 3: A 7, B 7 → together!\n" +
        "A is faster, so it catches B on the way up, at floor 7. (They meet again later at floor 9, after A turns round at floor 10, but that is the second time.)\nSo, floor 7.",
    },
  ],
  11: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "A regular hexagon of paper is cut along a straight line that passes through its CENTRE, in any direction (not only corner to corner).\n\nWhat can you say about the areas of the two pieces?",
      options: ["They are equal only if the cut joins two corners", "They are ALWAYS equal", "They depend on the direction of the cut", "One piece is always one third of the hexagon"], answer: 1,
      solution: "- A regular hexagon looks the same after a half turn about its centre.\n- Turn one piece half-way round the centre: it lands exactly on the other piece, because the cut line also turns onto itself.\n" +
        "- Pieces that fit exactly on each other have the same area.\n- This works for every line through the centre, not only corner to corner or side-middle to side-middle.\nSo, the areas are always equal.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A square sheet of side 12 cm is cut into 3 equal strips with cuts parallel to one side.\n\nBy how much is the TOTAL perimeter of the 3 strips more than the perimeter of the square?",
      options: ["24 cm", "36 cm", "48 cm", "96 cm"], answer: 2,
      solution: "- Square: 4 × 12 = 48 cm.\n- Each strip is 12 cm × 4 cm → perimeter 2 × (12 + 4) = 32 cm. Three strips: 3 × 32 = 96 cm.\n- Difference: 96 − 48 = 48 cm.\n" +
        "Another way: 2 cuts, each 12 cm long, and every cut becomes an edge of TWO strips → 2 × 2 × 12 = 48 cm extra.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Each grid has 9 equal squares. Some squares are fully shaded, some are half shaded and some have only a quarter shaded.\n\nWhich grid has the LARGEST shaded area?",
      options: [triGrid(TRI11.a, 30), triGrid(TRI11.b, 30), triGrid(TRI11.c, 30), triGrid(TRI11.d, 30)], optHtml: true, answer: 2,
      solution: "Every grid has 7 shaded pieces, so counting pieces is not enough. Count a full square as 1, a half as 1/2 and a quarter as 1/4.\n" +
        "- a: 2 full + 4 halves + 1 quarter = 2 + 2 + 1/4 = 4 1/4\n- b: 2 full + 3 halves + 2 quarters = 2 + 1 1/2 + 1/2 = 4\n" +
        "- c: 3 full + 3 halves + 1 quarter = 3 + 1 1/2 + 1/4 = 4 3/4\n- d: 3 full + 2 halves + 2 quarters = 3 + 1 + 1/2 = 4 1/2\nThe largest is 4 3/4 squares.\nSo, option c.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "A box (cuboid) has a length, a breadth and a height. The length is DOUBLED and the height is made HALF; the breadth does not change.\n\nHow many of the 6 faces keep the SAME area?",
      options: ["0", "4", "2", "6"], answer: 2,
      solution: "The 6 faces come in 3 pairs:\n- 2 faces of length × breadth → length doubles → area doubles ✗\n- 2 faces of breadth × height → height halves → area halves ✗\n" +
        "- 2 faces of length × height → length doubles but height halves → area stays the same ✓\nSo, 2 faces keep the same area.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "The orange shape is made of equal squares. One more equal square will be added at position 1, 2 or 3.\n\nAt which position does adding the square NOT change the perimeter?",
      fig: shape11(),
      options: ["Position 1", "Position 2", "Position 3", "At none of them"], answer: 1,
      solution: "A new square adds its 4 sides to the outline, but every side it SHARES with the shape is removed twice (once from the shape and once from the new square).\nChange = 4 − 2 × (shared sides)\n" +
        "- Position 1 (the hole): shares 4 sides → 4 − 8 = 4 sides LESS\n- Position 2: shares 2 sides (left and below) → 4 − 4 = no change ✓\n- Position 3: shares 1 side → 4 − 2 = 2 sides MORE\nSo, position 2.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "A circle fits exactly inside the big blue square. A red square fits exactly inside the circle, with its corners touching the circle.\n\nHow does the area of the red square compare with the area of the big square?",
      fig: nested11(),
      options: ["It is a quarter", "It is three quarters", "It is half", "They are equal"], answer: 2,
      solution: "- The red square's corners touch the middles of the big square's sides.\n- Draw the two mid-lines of the big square: they cut it into 4 small squares.\n" +
        "- In each small square, the red square covers exactly one half (a triangle cut off by the diagonal).\n- Half of every small square → half of the big square.\nSo, the red square is half the big square.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "QUESTION: How many metres of fence are needed to go once around a rectangular garden?\nInformation 1: The area of the garden is 48 square metres.\nInformation 2: The length of the garden is 3 times its breadth.\n\nWhich information is enough to answer the question?",
      options: ["Only 1", "Only 2", "Both 1 and 2 together", "Not even both together"], answer: 2,
      solution: "- Information 1 alone: 48 can be 6 × 8 (fence 28 m) or 4 × 12 (fence 32 m) or 3 × 16 … ✗\n- Information 2 alone: the shape is known, but not the size ✗\n" +
        "- Together: breadth × (3 × breadth) = 48 → breadth × breadth = 16 → breadth = 4 m, length = 12 m → fence = 2 × (12 + 4) = 32 m ✓\nSo, both are needed together.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "The big square has side 8 units and is divided into 16 equal small squares. Some parts are shaded grey.\n\nWhat is the total shaded area?",
      fig: triGrid(["F..h", ".t..", "H..F", "..b."], 40),
      options: ["12 sq. units", "16 sq. units", "10 sq. units", "14 sq. units"], answer: 3,
      solution: "- Each small square has side 8 ÷ 4 = 2 units → area 2 × 2 = 4 sq. units.\n- Full squares: 2 → 2 × 4 = 8\n- Half squares: 2 → 2 × 2 = 4\n- Quarter squares: 2 → 2 × 1 = 2\n- Total: 8 + 4 + 2 = 14 sq. units",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Four equal squares of side 3 cm are joined edge to edge. Riya makes a T shape, and Arun makes one big square.\n\nHow much LONGER is the perimeter of Riya's shape?",
      options: ["0 cm", "3 cm", "6 cm", "12 cm"], answer: 2,
      solution: "Count the outside edges (each 3 cm). Four squares have 4 × 4 = 16 edges; every place where two squares touch hides 2 edges.\n" +
        "- T shape: 3 touching places → 16 − 6 = 10 edges → 30 cm\n- Big square (2 × 2): 4 touching places → 16 − 8 = 8 edges → 24 cm\n- Difference: 30 − 24 = 6 cm",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A 2 cm × 2 cm square is cut out from one CORNER of an 8 cm × 5 cm rectangle.\n\nWhat is the perimeter of the new shape?",
      options: ["22 cm", "26 cm", "30 cm", "18 cm"], answer: 1,
      solution: "- Rectangle: 2 × (8 + 5) = 26 cm.\n- Cutting the corner removes 2 cm + 2 cm of the outline, but adds two new edges of 2 cm + 2 cm inside the notch.\n- The perimeter stays 26 cm.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A rectangle is 10 cm × 4 cm. A square has the SAME perimeter.\n\nHow much bigger is the area of the square?",
      options: ["9 sq. cm", "0 sq. cm", "4 sq. cm", "12 sq. cm"], answer: 0,
      solution: "- Rectangle: perimeter 2 × (10 + 4) = 28 cm, area 10 × 4 = 40 sq. cm.\n- Square: side 28 ÷ 4 = 7 cm, area 7 × 7 = 49 sq. cm.\n- Difference: 49 − 40 = 9 sq. cm.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Seven books are in one stack: Maths, English, Science, History, French, Geography and Art.\n- Maths has exactly 2 books above it.\n- French has 6 books above it.\n- Geography has only 1 book below it.\n- History is not above Maths, and it is not just below Maths.\n- Art is just above English.\n\nWhich books are JUST ABOVE and JUST BELOW Maths?",
      options: ["Art and History", "English and Science", "English and History", "Cannot be determined"], answer: 1,
      solution: "Number the places 1 (top) to 7 (bottom).\n- Maths: 3. French: 7. Geography: 6.\n- Free places: 1, 2, 4, 5. History is not at 1 or 2 (above Maths) and not at 4 → History: 5.\n" +
        "- Places 1, 2, 4 are left for Art, English and Science. Art is just above English → Art 1, English 2 (Art 2 and English 3 is impossible, 3 is Maths).\n- Science: 4.\n" +
        "Just above Maths: English (2). Just below Maths: Science (4).\nSo, option b.",
    },
  ],
  12: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Tom started playing cricket at 9:40 AM and played for 1 hour 35 minutes. Then the team had lunch. After lunch they played for another 50 minutes and stopped at 1:15 PM.\n\nHow long was the lunch break?",
      options: ["60 minutes", "75 minutes", "70 minutes", "80 minutes"], answer: 2,
      solution: "- First session ends: 9:40 AM + 1 h 35 min = 11:15 AM.\n- Second session starts: 1:15 PM − 50 min = 12:25 PM.\n- Lunch: 11:15 AM to 12:25 PM = 1 h 10 min = 70 minutes.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A light is ON for 5 minutes, then OFF for 3 minutes, and this repeats. It is switched ON at the start of the first minute.\n\nFor how many minutes is it ON during the first hour?",
      options: ["35", "40", "39", "37"], answer: 2,
      solution: "- One cycle = 5 ON + 3 OFF = 8 minutes.\n- 60 minutes = 7 full cycles (56 minutes) + 4 minutes.\n- ON time in 7 cycles: 7 × 5 = 35 minutes.\n" +
        "- The last 4 minutes start a new cycle, which begins with ON → 4 more minutes ON.\n- Total: 35 + 4 = 39 minutes.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Find the missing time:\n9:50 AM, 10:05 AM, 10:35 AM, 11:20 AM, ______, 1:35 PM",
      options: ["12:05 PM", "12:20 AM", "12:35 PM", "12:20 PM"], answer: 3,
      solution: "Find the gaps between the times:\n- 9:50 → 10:05: 15 min\n- 10:05 → 10:35: 30 min\n- 10:35 → 11:20: 45 min\n- The gaps grow by 15 minutes, so the next gap is 60 min: 11:20 AM + 60 min = 12:20 PM.\n" +
        "Check: 12:20 PM + 75 min = 1:35 PM ✓\nAfter 12 noon it is PM, so the answer is 12:20 PM.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Alarm A rings every 3 hours, starting at 7 AM. Alarm B rings every 4 hours, starting at 9 AM.\n\nFrom 7 AM to 11 PM (both included), how many times does AT LEAST ONE alarm ring?",
      options: ["8", "9", "10", "11"], answer: 1,
      solution: "- Alarm A: 7 AM, 10 AM, 1 PM, 4 PM, 7 PM, 10 PM → 6 times\n- Alarm B: 9 AM, 1 PM, 5 PM, 9 PM → 4 times\n" +
        "- At 1 PM both ring together, so that moment must be counted only once.\n- Moments with a ring: 6 + 4 − 1 = 9.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A leaves home at 5:45 PM and reaches a party after 85 minutes. B reaches 25 minutes before A. C reaches 15 minutes before B. D reaches 40 minutes after C.\n\nWho reaches at the SAME time as A?",
      options: ["B", "C", "D", "Cannot be determined"], answer: 2,
      solution: "- A: 5:45 PM + 85 min = 7:10 PM\n- B: 7:10 PM − 25 min = 6:45 PM\n- C: 6:45 PM − 15 min = 6:30 PM\n- D: 6:30 PM + 40 min = 7:10 PM\nSo, D reaches at the same time as A.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Four friends write at different speeds.\n- Mayank writes 3 pages in 12 minutes.\n- In 12 minutes, Rahul writes 2 pages more than Mayank.\n- In 20 minutes, Sachin writes half as many pages as Rahul writes in 24 minutes.\n- In 40 minutes, Virat writes 2 pages fewer than Sachin writes in 40 minutes.\n\nHow many pages does Virat write in 1 hour?",
      options: ["10", "12", "15", "8"], answer: 1,
      solution: "- Rahul: 3 + 2 = 5 pages in 12 min → 10 pages in 24 min.\n- Sachin: half of 10 = 5 pages in 20 min → 10 pages in 40 min.\n- Virat: 10 − 2 = 8 pages in 40 min → 4 pages in 20 min.\n" +
        "- 1 hour = 60 min = 3 × 20 min → 3 × 4 = 12 pages.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "A and B race to the End box. A must move 5 boxes and takes 6 seconds per box. B must move 8 boxes and takes 4 seconds per box, but B starts 10 seconds AFTER A.\n\nWho reaches first, and by how many seconds?",
      options: ["A, by 12 seconds", "B, by 12 seconds", "A, by 2 seconds", "They reach together"], answer: 0,
      solution: "Measure every time from the moment A starts.\n- A: 5 × 6 = 30 seconds.\n- B: starts at 10 s, then 8 × 4 = 32 seconds → reaches at 10 + 32 = 42 seconds.\n- A is first, by 42 − 30 = 12 seconds.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Mary and her sister leave home at 4:50 PM. They drive for 25 minutes, wait 15 minutes for a friend, and then walk for 10 minutes to the badminton court. They reach 20 minutes before the game starts.\n\nWhen does the game start?",
      options: ["5:40 PM", "5:50 PM", "6:10 PM", "6:00 PM"], answer: 3,
      solution: "- Time to reach: 25 + 15 + 10 = 50 minutes → 4:50 PM + 50 min = 5:40 PM.\n- The game starts 20 minutes later: 5:40 PM + 20 min = 6:00 PM.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "A clock LOSES 2 minutes every hour. It is set to the correct time at 8:00 AM.\n\nWhat time does it show when the correct time is 8:00 PM?",
      options: ["7:36 PM", "7:48 PM", "8:24 PM", "7:58 PM"], answer: 0,
      solution: "- From 8:00 AM to 8:00 PM is 12 hours.\n- The clock loses 2 minutes each hour → 12 × 2 = 24 minutes behind.\n- 8:00 PM − 24 min = 7:36 PM.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A and B take different trains. B's train leaves at 7:05 PM, and B reaches the station 8 minutes before it leaves. A reaches the station 12 minutes after B, and A is 6 minutes LATE for his train.\n\nAt what time was A's train?",
      options: ["7:09 PM", "7:03 PM", "7:15 PM", "6:57 PM"], answer: 1,
      solution: "- B reaches: 7:05 PM − 8 min = 6:57 PM.\n- A reaches: 6:57 PM + 12 min = 7:09 PM.\n- A is 6 minutes late, so his train left at 7:09 PM − 6 min = 7:03 PM.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A bus leaves at 19:45 and the trip takes 6 hours 30 minutes.\n\nWhen does it arrive?",
      options: ["01:15 next day", "02:15 next day", "26:15", "02:45 next day"], answer: 1,
      solution: "- 19:45 + 6 h = 25:45, which is 01:45 on the next day (25 − 24 = 1).\n- 01:45 + 30 min = 02:15 next day.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many minutes are there from 10:50 AM to 2:05 PM on the same day?",
      options: ["185", "195", "215", "205"], answer: 1,
      solution: "- 10:50 AM → 11:00 AM: 10 min\n- 11:00 AM → 2:00 PM: 3 h = 180 min\n- 2:00 PM → 2:05 PM: 5 min\n- Total: 10 + 180 + 5 = 195 minutes.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "All the arrows move EXACTLY one block, at the same time, in the direction they point. An arrow that moves off the grid is lost.\n\nWhich column has the MOST arrows after the move?",
      fig: cellTable(["→↓.←", "↑.→↓", ".←↑←", "↓→.."].map((r) => [...r].map(arrowCell)), 40),
      options: ["Column 1", "Column 2", "Column 3", "Column 4"], answer: 2,
      solution: "Number the columns 1 to 4 from the left, and follow every arrow:\n- Into column 1: the up arrow in column 1 (row 2) and the left arrow in column 2 (row 3) → 2\n" +
        "- Into column 2: the right arrow in column 1 (row 1) and the down arrow in column 2 (row 1) → 2\n" +
        "- Into column 3: the left arrow in column 4 (row 1), the up arrow in column 3 (row 3), the left arrow in column 4 (row 3) and the right arrow in column 2 (row 4) → 4\n" +
        "- Into column 4: the right arrow in column 3 (row 2) and the down arrow in column 4 (row 2) → 2\n- The down arrow in column 1 (row 4) moves off the grid.\nSo, column 3 has the most arrows.",
    },
  ],
  13: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "I am a three-digit number. My hundreds digit and ones digit are the same, and my tens digit is TWICE my ones digit (for example 121).\n\nWhich statement is ALWAYS true?",
      options: ["I am divisible by 11 only", "I am divisible by 22", "I am divisible by both 11 and 121", "I am divisible by 7"], answer: 2,
      solution: "- The ones digit can be 1, 2, 3 or 4 (twice it must still be one digit): the numbers are 121, 242, 363, 484.\n- 121 = 121 × 1, 242 = 121 × 2, 363 = 121 × 3, 484 = 121 × 4.\n" +
        "- So, every such number is a multiple of 121, and 121 = 11 × 11, so it is also a multiple of 11.\n- 22: 121 and 363 are odd ✗. 7: 121 ÷ 7 is not exact ✗.\nSo, option c.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Tom has 48 chocolates, 72 toys and 60 balloons. He makes the LARGEST possible number of identical gift boxes, using everything with nothing left over.\n\nHow many items are there in EACH box?",
      options: ["12", "20", "15", "24"], answer: 2,
      solution: "- The number of boxes must divide 48, 72 and 60 exactly. The largest such number (the HCF) is 12.\n  (Factors of 48 include 12, 24; 24 does not divide 60. 12 divides all three ✓)\n" +
        "- Each box: 48 ÷ 12 = 4 chocolates, 72 ÷ 12 = 6 toys, 60 ÷ 12 = 5 balloons.\n- Items in each box: 4 + 6 + 5 = 15.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Sam has 29 pencils and Mary has 19. Each of them must share their OWN pencils equally among 6 students with none left over. Before sharing, one of them may give some pencils to the other.\n\nWhat is the SMALLEST move that works?",
      options: ["Sam gives 5 pencils to Mary", "Mary gives 1 pencil to Sam", "Sam gives 1 pencil to Mary", "Mary gives 5 pencils to Sam"], answer: 1,
      solution: "Both numbers must become multiples of 6 (6, 12, 18, 24, 30, …). Total 48 stays the same.\n- a: 24 and 24 ✓ (5 pencils move)\n- b: 30 and 18 ✓ (only 1 pencil moves)\n" +
        "- c: 28 and 20 ✗\n- d: 34 and 14 ✗\nThe smallest move is Mary giving 1 pencil to Sam.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Box A takes only multiples of 5. Box B takes only multiples of 3. Box C takes only even numbers. Box D takes only multiples of 4.\nNumbers to put away: 4, 9, 10, 25, 27, 32, 35\n\nWhat is the MINIMUM number of boxes needed?",
      options: ["1", "3", "2", "4"], answer: 1,
      solution: "- 25 and 35 fit only in A (they are odd and not multiples of 3) → A is needed.\n- 9 and 27 fit only in B → B is needed.\n" +
        "- 4 and 32 are not multiples of 5 or 3 → they need C or D (one box takes both) → one more box.\n- 10 fits in A, which is already used.\nSo, 3 boxes (A, B and C, or A, B and D).",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A carrot is on tile 24. Rabbit A jumps 3 tiles at a time and takes 2 minutes per jump. Rabbit B jumps 4 tiles at a time and takes 3 minutes per jump. Both start on tile 0 at the same time.\n\nWho reaches the carrot first, and by how much?",
      options: ["Rabbit B, by 2 minutes", "Rabbit A, by 2 minutes", "They reach together", "Rabbit A, by 6 minutes"], answer: 1,
      solution: "- Rabbit A: 24 ÷ 3 = 8 jumps × 2 min = 16 minutes.\n- Rabbit B: 24 ÷ 4 = 6 jumps × 3 min = 18 minutes.\n- Rabbit A is first, by 18 − 16 = 2 minutes.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "In three of these pairs, the two numbers share a common factor bigger than 1. Which pair is the odd one out?",
      options: ["34, 51", "39, 65", "21, 50", "57, 95"], answer: 2,
      solution: "Look for hidden common factors:\n- 34 = 2 × 17, 51 = 3 × 17 → common factor 17\n- 39 = 3 × 13, 65 = 5 × 13 → common factor 13\n- 57 = 3 × 19, 95 = 5 × 19 → common factor 19\n" +
        "- 21 = 3 × 7, 50 = 2 × 5 × 5 → no common factor except 1 ✗\nSo, 21, 50 is the odd one out.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Seema has three ribbons of 84 cm, 126 cm and 210 cm. She cuts them all into pieces of the SAME length, as long as possible, with nothing left over.\n\nHow many pieces does she get in all?",
      options: ["42", "7", "10", "12"], answer: 2,
      solution: "- The piece length must divide 84, 126 and 210. The largest such length (HCF) is 42 cm:\n  84 = 2 × 42, 126 = 3 × 42, 210 = 5 × 42.\n- Pieces: 2 + 3 + 5 = 10.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Three bells ring every 6, 8 and 12 minutes. They all ring together at 9:00 AM.\n\nHow many times do they ring together from 9:00 AM to 11:00 AM (both included)?",
      options: ["5", "6", "7", "4"], answer: 1,
      solution: "- They ring together every LCM(6, 8, 12) minutes. Multiples of 12: 12, 24, … 24 is also a multiple of 8 and 6 → every 24 minutes.\n" +
        "- Times: 9:00, 9:24, 9:48, 10:12, 10:36, 11:00 → 6 times.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "QUESTION: Is A × B × C divisible by 6?\nStatement 1: A, B and C are three consecutive natural numbers.\nStatement 2: B is 35.\n\nWhich is enough to answer the question?",
      options: ["Only Statement 1", "Only Statement 2", "Both together", "Neither"], answer: 0,
      solution: "- Statement 1: in any three consecutive numbers, at least one is even and exactly one is a multiple of 3. So, the product is a multiple of 2 and of 3, that is, of 6. Answer: YES ✓\n" +
        "- Statement 2: B = 35 says nothing about A and C (A = 1, C = 1 gives 35, not divisible by 6; A = 6 gives 210, divisible) ✗\nSo, only Statement 1.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "QUESTION: What is the value of X?\nInformation 1: All the factors of X add up to 31.\nInformation 2: X has exactly 3 factors.\n\nWhich information is enough?",
      options: ["Only 1", "Only 2", "Both 1 and 2 together", "Not even both together"], answer: 2,
      solution: "- Information 1: 16 (1 + 2 + 4 + 8 + 16 = 31) and 25 (1 + 5 + 25 = 31) both work ✗\n- Information 2: 4, 9, 25, 49, … all have exactly 3 factors ✗\n" +
        "- Together: 16 has 5 factors, 25 has exactly 3 → X = 25 ✓\nSo, both together.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is the smallest number that can be divided exactly by 4, 6 and 10?",
      options: ["120", "60", "40", "30"], answer: 1,
      solution: "- Multiples of 10: 10, 20, 30, 40, 50, 60, …\n- 20 and 40 are not multiples of 6; 30 is not a multiple of 4.\n- 60 = 4 × 15 = 6 × 10 = 10 × 6 ✓\nSo, 60.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many factors does 36 have?",
      options: ["8", "6", "9", "12"], answer: 2,
      solution: "Find the factors in pairs: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6.\n- Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36 (6 is counted once) → 9 factors.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "The frame must be placed on the grid exactly over 6 squares, WITHOUT turning it. None of its grey squares may land on a grey square of the grid. (Its white squares may.)\n\nIn how many different places can the frame be put?",
      fig: row([cap(grid13(), "Grid"), cap(frame13(), "Frame")], 30),
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "The frame is 2 rows × 3 columns, so its top-left square can be in rows 1–4 and columns 1–4 of the grid: 16 places to check.\n" +
        "- For each place, check the frame's 4 grey squares: top-left, top-right, bottom-middle and bottom-right.\n- Only 3 places have no grey-on-grey clash: top-left corner at (row 1, column 2), (row 3, column 3) and (row 4, column 1).\n[fig:1]\nSo, the frame fits in 3 places.",
      sfigs: [row([grid13([0, 1]), grid13([2, 2]), grid13([3, 0])], 14)],
    },
  ],
  14: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "A town's streets form a grid 3 blocks wide (East–West) and 2 blocks tall (North–South). Aman starts at the South-West corner and walks only EAST or NORTH along the streets to the North-East corner.\n\nHow many different routes can he take?",
      options: ["6", "8", "12", "10"], answer: 3,
      solution: "Write at every street corner the number of ways to reach it. A corner can be reached only from the corner to its West or to its South, so add those two numbers.\n" +
        "- Bottom row (going East only): 1, 1, 1, 1\n- Middle row: 1, 2, 3, 4\n- Top row: 1, 3, 6, 10\nThe North-East corner gets 10.\nSo, there are 10 routes.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "P is to the West of Q. R is to the South of P. T is to the North of Q. S is to the East of T. V is to the West of R.\n\nIn which direction is S from V?",
      options: ["South-West", "North-West", "North-East", "South-East"], answer: 2,
      solution: "Draw the villages with Q in the middle.\n- P is left of Q, and R is below P. V is further left of R, on the same level as R.\n- T is above Q, and S is to the right of T.\n" +
        "- Compared with V, S is further to the RIGHT (East) and HIGHER (North).\nSo, S is North-East of V.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "A direction pole was knocked and turned, so that the pointer marked EAST now points NORTH. A traveller follows the pointer marked SOUTH-EAST.\n\nIn which direction is he REALLY going?",
      options: ["North-East", "South-West", "North-West", "South-East"], answer: 0,
      solution: "- East → North is a turn of 90° ANTICLOCKWISE. Every pointer has turned the same way.\n- The South-East pointer also turns 90° anticlockwise: South-East → North-East.\nSo, he is really going North-East.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Riya walks North, then East, then South, then East, then North, then West, and finally North.\n\nHow many RIGHT turns did she take?",
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "Check each change of direction (a right turn goes clockwise: N → E → S → W → N):\n- North → East: right ✓\n- East → South: right ✓\n- South → East: left\n- East → North: left\n- North → West: left\n- West → North: right ✓\nSo, 3 right turns.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "In the evening, Riya walks so that her shadow falls straight IN FRONT of her. Then she turns left and walks on.\n\nWhich direction is she walking now?",
      options: ["South", "North", "West", "East"], answer: 1,
      solution: "- In the evening, the sun is in the West, so shadows fall towards the East.\n- Her shadow is in front of her, so she is walking East.\n- A left turn from East points North.\nSo, she walks North.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Starting from the green block, a person can move only UP or RIGHT, one block at a time, and cannot enter a black block.\n\nHow many RED blocks can he NEVER reach?",
      fig: grid14(),
      options: ["3", "4", "5", "2"], answer: 1,
      solution: "Number rows 1–5 from the top and columns 1–5 from the left. Start is row 5, column 2.\n- Right is blocked by the black block, so first go UP into column 2. From any block of column 2 below the black block (rows 3–4), go right.\n" +
        "- Never reached: the red block at row 4 column 1 and row 2 column 1 (they are to the LEFT), row 1 column 2 (above the black block in column 2, and no way in from the left), and row 5 column 4 (it is below every path, and down moves are not allowed).\n[fig:1]\nSo, 4 red blocks.",
      sfigs: [grid14(["01", "10", "30", "43"])],
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Sam faces North. He makes 3 turns of 45° to the right, then 1 turn of 90° to the left. Bob faces West. He makes 2 turns of 45° to the left, then 3 turns of 90° to the right.\n\nWhich directions are they facing now?",
      options: ["Sam North-West, Bob East", "Sam North-East, Bob West", "Sam North-East, Bob East", "Sam East, Bob North"], answer: 2,
      solution: "- Sam: 3 × 45° = 135° right, then 90° left → 45° right in total. North → North-East.\n- Bob: 2 × 45° = 90° left, then 3 × 90° = 270° right → 180° right in total (a half turn). West → East.\nSo, Sam faces North-East and Bob faces East.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Four cars A, B, C and D all start going North.\n- A turns right, then left, then right.\n- B turns left twice.\n- C turns right four times.\n- D turns left three times.\n\nWhich two cars are now going in the SAME direction?",
      options: ["A and C", "B and D", "C and D", "A and D"], answer: 3,
      solution: "Count the turns (right = clockwise, left = anticlockwise).\n- A: right 2, left 1 → 1 right → East\n- B: 2 left → South\n- C: 4 right → a full turn → North\n- D: 3 left = 1 right → East\nSo, A and D both go East.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Two planes A and B are flying North, side by side, 10 m apart, with A on the right. After 50 m:\n- A turns right and flies 30 m, then turns left and flies 40 m.\n- B turns left and flies 50 m, then turns right and flies 40 m.\n\nHow far apart are they now?",
      options: ["80 m", "90 m", "100 m", "70 m"], answer: 1,
      solution: "- Both turn into North again and fly 40 m, so they end level with each other (same distance North).\n- East–West: A goes 30 m East and B goes 50 m West, and they started 10 m apart.\n" +
        "- Distance: 10 + 30 + 50 = 90 m.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Riya faces North-East. She turns 135° clockwise, and then 90° anticlockwise.\n\nWhich direction does she face?",
      options: ["South", "East", "South-East", "North"], answer: 1,
      solution: "- Net turn: 135° clockwise − 90° = 45° clockwise.\n- North-East turned 45° clockwise → East.\nSo, she faces East.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "At 9 AM, Ali stands with the sun behind him.\n\nWhich direction is he facing?",
      options: ["East", "North", "West", "South"], answer: 2,
      solution: "- In the morning, the sun is in the East.\n- The sun is behind him, so he faces the opposite way: West.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "Meena walks 6 m North, 4 m East, 3 m South and 4 m West.\n\nHow far is she from her starting point, and in which direction?",
      options: ["3 m North", "3 m South", "9 m North", "7 m East"], answer: 0,
      solution: "- East 4 m and West 4 m cancel out.\n- North 6 m and South 3 m → 3 m North.\nSo, she is 3 m North of the start.",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "A, B and C stand on the grid. Each takes the 5 steps shown, in order, one block per arrow:\n- BLACK arrow: move the SAME way as the arrow.\n- WHITE arrow: move the OPPOSITE way.\nThey score 1 point EACH time they step onto a star.\n\nWho scores the MOST points?",
      fig: row([grid14p(), `<div style="display:flex;gap:4px">${([["↑", false], ["→", true], ["→", false], ["↑", false], ["←", true]] as [string, boolean][]).map(([a, w]) => arrow14(a, w)).join("")}</div>`], 20),
      options: ["A", "B", "C", "All score the same"], answer: 2,
      solution: "The real moves are: up, LEFT (white →), right, up, RIGHT (white ←).\nNumber rows 1–5 from the top and columns 1–5 from the left.\n" +
        "- A (row 5, col 2): row 4 col 2, row 4 col 1 ★, row 4 col 2, row 3 col 2, row 3 col 3 ★ → 2 points\n" +
        "- B (row 5, col 4): row 4 col 4, row 4 col 3, row 4 col 4, row 3 col 4, row 3 col 5 ★ → 1 point\n" +
        "- C (row 4, col 3): row 3 col 3 ★, row 3 col 2, row 3 col 3 ★, row 2 col 3 ★, row 2 col 4 → 3 points\nSo, C scores the most.",
    },
  ],
  15: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Each shape has a value. The number at the end of each row is the total of the shapes in that row.\n\nWhat is the total of the LAST row?",
      fig: symRows([["sss", "12"], ["scc", "14"], ["ctt", "11"], ["tsct", "?"]]),
      options: ["14", "16", "15", "13"], answer: 2,
      solution: "Solve one row at a time, starting with the row that has only one kind of shape.\n- Row 1: 3 stars = 12 → star = 4\n- Row 2: 4 + 2 circles = 14 → 2 circles = 10 → circle = 5\n" +
        "- Row 3: 5 + 2 triangles = 11 → 2 triangles = 6 → triangle = 3\n- Row 4: triangle + star + circle + triangle = 3 + 4 + 5 + 3 = 15",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "In this pictograph, a full circle stands for 8 trees and a half circle for 4 trees.\n\nHow many MORE trees do Teams A and C have together than Team B?",
      fig: dataTable([["Team", "Trees planted"], ["A", picto(5, 1)], ["B", picto(6, 2)], ["C", picto(3, 3)]]),
      options: ["16", "20", "28", "24"], answer: 3,
      solution: "- A: 5 full + 1 half = 40 + 4 = 44\n- B: 6 full + 2 halves = 48 + 8 = 56\n- C: 3 full + 3 halves = 24 + 12 = 36\n- A + C = 44 + 36 = 80 → 80 − 56 = 24 more.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A factory works Monday to Saturday and packs:\n- Chargers on Monday, Tuesday and Thursday\n- Batteries on all days except Friday\n- Earphones on Monday, Wednesday and Saturday\n- Screens on all days except Thursday\n- Headphones on all days except Wednesday\n\nOn which days are AT LEAST FOUR kinds of items packed?",
      options: ["Monday and Tuesday only", "Monday, Tuesday and Saturday", "All days except Friday", "Monday, Tuesday, Wednesday and Saturday"], answer: 1,
      solution: "Make a table and count each day:\n- Monday: charger, battery, earphone, screen, headphone → 5 ✓\n- Tuesday: charger, battery, screen, headphone → 4 ✓\n" +
        "- Wednesday: battery, earphone, screen → 3\n- Thursday: charger, battery, headphone → 3\n- Friday: screen, headphone → 2\n- Saturday: battery, earphone, screen, headphone → 4 ✓\nSo, Monday, Tuesday and Saturday.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "The graph shows the candies on five tables. A table can hold at most 9 candies.\n\nHow many more candies can be put, in total, on the tables that now have FEWER than 6 candies?",
      fig: unitBars([["A", 6, "#f472b6"], ["B", 4, "#f472b6"], ["C", 8, "#f472b6"], ["D", 3, "#f472b6"], ["E", 7, "#f472b6"]], 14, 30, 14),
      options: ["9", "11", "13", "7"], answer: 1,
      solution: "- Tables with fewer than 6 candies: B (4) and D (3). Table A has exactly 6, which is not fewer than 6.\n- B: 9 − 4 = 5 more; D: 9 − 3 = 6 more.\n- Total: 5 + 6 = 11.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Seven towers A to G stand in a row.\n\nWhich two towers have the SAME number of SHORTER towers anywhere to their left?",
      fig: unitBars([["A", 5, "#93c5fd"], ["B", 7, "#93c5fd"], ["C", 3, "#93c5fd"], ["D", 8, "#93c5fd"], ["E", 2, "#93c5fd"], ["F", 6, "#93c5fd"], ["G", 9, "#93c5fd"]], 12, 26, 12),
      options: ["B and F", "C and D", "D and F", "B and G"], answer: 2,
      solution: "Heights: A 5, B 7, C 3, D 8, E 2, F 6, G 9. Count the shorter towers to the left of each:\n- B: A → 1\n- C: none → 0\n- D: A, B, C → 3\n- F: A, C, E → 3 (B and D are taller)\n- G: all 6 → 6\n" +
        "Only D and F share a number (3) among the options.\nSo, D and F.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Four friends each own one of these towers.\n- Tom owns the tower exactly in the middle between A and E.\n- Sam owns the tower just to the RIGHT of Tom's.\n- Paul owns the SHORTEST of the towers between D and H.\n- John owns the tower just to the RIGHT of Paul's.\n\nWhose tower is the TALLEST?",
      fig: unitBars([["A", 5, "#a5b4fc"], ["B", 7, "#a5b4fc"], ["C", 3, "#a5b4fc"], ["D", 8, "#a5b4fc"], ["E", 2, "#a5b4fc"], ["F", 6, "#a5b4fc"], ["G", 9, "#a5b4fc"], ["H", 4, "#a5b4fc"]], 12, 26, 12),
      options: ["Sam", "Tom", "Paul", "John"], answer: 0,
      solution: "Heights: A 5, B 7, C 3, D 8, E 2, F 6, G 9, H 4.\n- Tom: between A and E are B, C, D; the middle one is C (3).\n- Sam: just right of C is D (8).\n" +
        "- Paul: between D and H are E, F, G; the shortest is E (2).\n- John: just right of E is F (6).\n- Tallest: D (8), owned by Sam.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Sam must walk along the green path in Grid 1, from S to E. Every block on his path must have a ring. Grid 2 shows the rings that are already placed; they cannot be moved.\n\nHow many MORE rings does Sam need?",
      fig: row([cap(path15(false), "Grid 1: path"), cap(path15(true), "Grid 2: rings")], 24),
      options: ["6", "7", "9", "8"], answer: 3,
      solution: "- Count the path blocks in Grid 1: 4 along the top row, 2 down the right side, 2 to the left, 1 down, and 3 to the right along the bottom row → 12 blocks.\n" +
        "- Rings already ON the path: top row 2nd block, top row 4th block, 3rd row 3rd block, bottom row 4th block → 4 rings.\n- The other 3 rings are NOT on the path, so they do not help.\n- More rings needed: 12 − 4 = 8.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Which diagram shows the relationship between Animals, Birds and Pets?",
      options: [venn([[38, 58, 30, "Animals"], [112, 32, 24, "Birds"], [112, 88, 22, "Pets"]]), venn([[80, 58, 55, "Animals", -40], [56, 66, 26, "Birds"], [104, 66, 26, "Pets"]]), venn([[60, 58, 50, "Animals", -36], [60, 70, 26, "Birds"], [138, 58, 20, "Pets"]]), venn([[80, 58, 55, "Animals", -42], [80, 66, 40, "Birds", -26], [80, 76, 20, "Pets"]])], optHtml: true, answer: 1,
      solution: "- Every bird is an animal, and every pet is an animal → both circles must be INSIDE the Animals circle.\n- Some birds are pets (a pet parrot) and some are not (a crow) → the Birds and Pets circles must OVERLAP.\n" +
        "- Some pets are not birds (a dog) → Pets cannot be fully inside Birds.\n- a: nothing is inside Animals ✗; c: Pets is outside Animals ✗; d: Pets is fully inside Birds ✗\nSo, option b.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "40 students chose their favourite fruit. 12 chose apple and 7 chose banana. The number who chose grapes is 4 less than twice the number who chose banana. Everyone else chose mango.\n\nHow many students chose mango?",
      options: ["11", "10", "13", "9"], answer: 0,
      solution: "- Grapes: 2 × 7 − 4 = 10.\n- Apple + banana + grapes = 12 + 7 + 10 = 29.\n- Mango: 40 − 29 = 11.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "The average of 4 test marks is 15. Three of the marks are 12, 18 and 14.\n\nWhat is the fourth mark?",
      options: ["15", "16", "17", "14"], answer: 1,
      solution: "- Average 15 for 4 tests → total = 4 × 15 = 60.\n- Known marks: 12 + 18 + 14 = 44.\n- Fourth mark: 60 − 44 = 16.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "In a class, 18 students like cricket, 15 like football, and 7 like both. Every student likes at least one of the two.\n\nHow many students are in the class?",
      options: ["33", "40", "26", "25"], answer: 2,
      solution: "- Adding 18 + 15 = 33 counts the 7 students who like both TWICE.\n- Students: 33 − 7 = 26.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Sam stands on one of the blocks A, B, C or D. In Sam's row and column together (not counting his own block) there are EXACTLY 6 items, and there are MORE ice creams (◆) than pizzas (●).\n\nWhich block is Sam on?",
      fig: grid15(),
      options: ["A", "B", "C", "D"], answer: 3,
      solution: "Count the items in each block's row and column (ice creams + pizzas):\n- A (row 1, column 5): row has 2 ice creams + 1 pizza, column has 3 ice creams + 1 pizza → 7 items ✗\n" +
        "- B (row 3, column 2): row has 1 ice cream + 2 pizzas, column has 1 ice cream + 2 pizzas → 6 items, but more pizzas ✗\n" +
        "- C (row 4, column 4): row has 2 ice creams + 1 pizza, column has 1 ice cream → 4 items ✗\n- D (row 5, column 1): row has 2 ice creams + 1 pizza, column has 2 ice creams + 1 pizza → 6 items, more ice creams ✓\nSo, Sam is on D.",
    },
  ],
};
