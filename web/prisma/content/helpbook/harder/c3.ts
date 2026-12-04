// Class 3: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { strip, row, box, circ, diamond, table, shape, type Shape, iso, grid, views, solid, flat, poly, type Vox } from "./draw";

// ---------- Chapter 1 helpers ----------
const pairBox = (left: [number, boolean], right: [number, boolean], label: string) =>
  box(`<div>${circ(left[0], left[1])}${circ(right[0], right[1])}</div><div style="border:1.5px solid #1f2340;border-radius:4px;padding:1px 8px;font-weight:800">${label}</div>`, "min-width:84px");
const shapeBox = (items: [Shape, Shape?][], out: string) =>
  box(`<div style="display:flex;align-items:center;gap:8px"><div style="width:118px;display:flex;flex-wrap:wrap;justify-content:center">${items.map(([s, inner]) => shape(s, { inner })).join("")}</div><b style="font-size:18px">→</b>${out}</div>`);
const sumTerm = (a: string, b: string, d: string, above: boolean) => {
  const pair = `<div style="display:flex"><span style="border:1.5px solid #1f2340;padding:4px 8px;font-weight:800;font-size:12px">${a}</span><span style="border:1.5px solid #1f2340;border-left:0;padding:4px 8px;font-weight:800;font-size:12px">${b}</span></div>`;
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${above ? diamond(d) + pair : pair + diamond(d)}</div>`;
};
const tiles = (letters: string) => `<div style="position:relative;width:260px;height:110px;border:1.5px solid #1f2340;border-radius:8px">${[...letters].map((l, i) =>
  `<span style="position:absolute;left:${14 + (i % 6) * 40 + ((i * 7) % 11)}px;top:${14 + Math.floor(i / 6) * 46 + ((i * 13) % 17)}px;transform:rotate(${((i * 47) % 70) - 35}deg);display:inline-flex;width:26px;height:26px;align-items:center;justify-content:center;border:1.5px solid #4f46e5;border-radius:5px;background:#eef0ff;font-weight:800">${l}</span>`).join("")}</div>`;
const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];


// ---------- Chapter 2 helpers ----------
const W = "#ffffff", G = "#cbd5e1";
/** A staircase solid seen from the front-right: steps of 1 unit, n steps, depth d. */
function stairs(n: number, s = 26, d = 2.2) {
  const P = (x: number, y: number, z: number): [number, number] => [x * s + y * s * 0.55, 10 + (n + 1) * s - z * s - y * s * 0.45];
  const f = (ps: [number, number][], c: string) => `<polygon points="${ps.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="${c}" stroke="#1f2340" stroke-width="1.6" stroke-linejoin="round"/>`;
  let out = "";
  for (let k = n; k >= 1; k--) {
    const x0 = n - k, x1 = x0 + 1; // step k has its top at height k, from x0 to x1
    out += f([P(x0, 0, k), P(x1, 0, k), P(x1, d, k), P(x0, d, k)], "#e0e7ff");
    out += f([P(x1, 0, k), P(x1, d, k), P(x1, d, k - 1), P(x1, 0, k - 1)], "#a5b4fc");
  }
  const front: [number, number][] = [P(0, 0, 0), P(n, 0, 0)];
  for (let k = 1; k <= n; k++) front.push(P(n - k + 1, 0, k), P(n - k, 0, k));
  out += f(front, "#c7d2fe");
  return `<svg width="${(n + 1) * s + d * s * 0.55 + 10}" height="${(n + 2) * s}" viewBox="-4 -4 ${(n + 1) * s + d * s * 0.55 + 14} ${(n + 2) * s}">${out}</svg>`;
}
type Face = "front" | "back" | "left" | "right" | "top" | "bottom";
/** Transparent open boxes in a flat arrangement (rows from the top); grey faces are coloured. */
function glassBoxes(rows: Face[][][], s = 40, o = 15) {
  let out = "";
  const H = rows.length, Wd = rows[0].length;
  const q = (pts: number[][], fill: string, op = 1) => `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="${fill}" fill-opacity="${op}" stroke="#1f2340" stroke-width="1.5" stroke-linejoin="round"/>`;
  rows.forEach((r, i) => r.forEach((faces, j) => {
    const x = 4 + j * s, y = 4 + o + i * s; // front square top-left
    const F = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], B = F.map(([a, b]) => [a + o, b - o]);
    const grey = (f: Face) => (faces.includes(f) ? "#94a3b8" : "#ffffff");
    const op = (f: Face) => (faces.includes(f) ? 0.6 : 0);
    out += q(B, grey("back"), op("back"));
    out += q([F[0], B[0], B[3], F[3]], grey("left"), op("left"));
    out += q([F[3], B[3], B[2], F[2]], grey("bottom"), op("bottom"));
    out += q([F[0], B[0], B[1], F[1]], grey("top"), op("top"));
    out += q([F[1], B[1], B[2], F[2]], grey("right"), op("right"));
    out += q(F, grey("front"), faces.includes("front") ? 0.45 : 0);
  }));
  const w = 8 + Wd * s + o, h = 8 + H * s + o;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${out}</svg>`;
}
/** A pentagonal prism drawn as a wire frame, with coloured dots on its corners (front 5, then back 5). */
function dottedPrism(cols: string[]) {
  const fr = [[45, 14], [80, 40], [67, 82], [23, 82], [10, 40]].map(([a, b]) => [a + 4, b + 44]);
  const bk = fr.map(([a, b]) => [a + 118, b - 22]);
  const ln = (a: number[], b: number[]) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#1f2340" stroke-width="1.8"/>`;
  let out = "";
  for (let i = 0; i < 5; i++) out += ln(fr[i], fr[(i + 1) % 5]) + ln(bk[i], bk[(i + 1) % 5]) + ln(fr[i], bk[i]);
  [...fr, ...bk].forEach((p, i) => { out += `<circle cx="${p[0]}" cy="${p[1]}" r="5.5" fill="${cols[i]}" stroke="#1f2340" stroke-width="1"/>`; });
  return `<svg width="214" height="136" viewBox="0 0 214 136">${out}</svg>`;
}
const wall = (rows: string[], col = "#fde68a") => { const H = rows.length; const v: Vox[] = []; rows.forEach((r, i) => [...r].forEach((ch, x) => { if (ch === "#") v.push([x, 0, H - 1 - i, col]); })); return iso(v, { s: 16 }); };
const RD = "#ef4444", GN = "#22c55e", BL = "#3b82f6";
const ch2Top: Vox[] = [[0, 0, 0, W], [1, 0, 0, W], [1, 0, 1, RD], [2, 0, 0, W], [0, 1, 0, W], [0, 1, 1, W], [0, 1, 2, BL], [1, 1, 0, W], [1, 1, 1, GN], [2, 1, 0, W]];
const ch2Side: Vox[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 0, 1], [0, 1, 0], [1, 1, 0], [0, 1, 1], [0, 1, 2]];

// ---------- Chapter 3 helpers ----------
function abacus(beads: number[], labels = ["Hundreds", "Tens", "Ones"]) {
  const w = 70 * beads.length + 20;
  let out = `<line x1="6" y1="150" x2="${w - 6}" y2="150" stroke="#1f2340" stroke-width="4"/>`;
  beads.forEach((n, i) => {
    const x = 45 + i * 70;
    out += `<line x1="${x}" y1="20" x2="${x}" y2="150" stroke="#1f2340" stroke-width="3"/><text x="${x}" y="168" font-size="12" text-anchor="middle" font-weight="700">${labels[i]}</text>`;
    for (let k = 0; k < n; k++) out += `<ellipse cx="${x}" cy="${141 - k * 12}" rx="13" ry="6" fill="#4f46e5" stroke="#1f2340"/>`;
  });
  return `<svg width="${w}" height="174" viewBox="0 0 ${w} 174">${out}</svg>`;
}
const nb = (t: string | number) => `<span style="display:inline-flex;min-width:46px;height:28px;align-items:center;justify-content:center;border:1.5px solid #1f2340;border-radius:8px;font-weight:800;margin:2px;background:#fff">${t}</span>`;
const seriesTerm = (cells: (number | null)[], out: string) => box(`<div style="display:flex;align-items:center;gap:4px">${cells.map((c) => nb(c ?? "&nbsp;")).join("")}<b style="font-size:18px;margin:0 4px">➜</b>${out}</div>`);
/** Four digits at the corners of a box (top-left, top-right, bottom-left, bottom-right) and a pointer to one of them. */
function cornerBox(d: [number, number, number, number], to: number) {
  const pos = [[12, 14], [86, 14], [12, 62], [86, 62]], [tx, ty] = pos[to];
  const t = d.map((v, i) => `<text x="${pos[i][0]}" y="${pos[i][1] + 5}" font-size="14" font-weight="800" text-anchor="middle">${v}</text>`).join("");
  return `<svg width="100" height="78" viewBox="0 0 100 78"><rect x="1" y="1" width="98" height="76" rx="4" fill="#fff" stroke="#1f2340" stroke-width="1.5"/>${t}<line x1="50" y1="39" x2="${50 + (tx - 50) * 0.62}" y2="${39 + (ty - 39) * 0.62}" stroke="#1f2340" stroke-width="2.5"/><circle cx="50" cy="39" r="4" fill="#1f2340"/></svg>`;
}
/** A 5 × 6 snakes-and-ladders board (1–6 left to right at the bottom, 7–12 right to left, and so on). */
function snakesBoard(ladders: [number, number, string][], snakes: [number, number, string][]) {
  const c = 46, at = (n: number) => { const r = Math.floor((n - 1) / 6), k = (n - 1) % 6, col = r % 2 ? 5 - k : k; return [col * c + c / 2, (4 - r) * c + c / 2]; };
  let out = "";
  for (let n = 1; n <= 30; n++) { const [x, y] = at(n); out += `<rect x="${x - c / 2}" y="${y - c / 2}" width="${c}" height="${c}" fill="${n === 1 || n === 30 ? "#fef9c3" : "#fff"}" stroke="#94a3b8"/><text x="${x - c / 2 + 3}" y="${y - c / 2 + 12}" font-size="10.5" font-weight="700" fill="#475569">${n}</text>`; }
  for (const [h, t, col] of snakes) {
    const [x1, y1] = at(h), [x2, y2] = at(t), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = (-dy / L) * 10, ny = (dx / L) * 10;
    out += `<path d="M${x1} ${y1} C ${x1 + dx / 3 + nx} ${y1 + dy / 3 + ny}, ${x1 + (2 * dx) / 3 - nx} ${y1 + (2 * dy) / 3 - ny}, ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity=".9"/><circle cx="${x1}" cy="${y1}" r="8" fill="${col}" stroke="#1f2340"/><circle cx="${x1 - 2.5}" cy="${y1 - 2}" r="1.8" fill="#fff"/><circle cx="${x1 + 2.5}" cy="${y1 - 2}" r="1.8" fill="#fff"/>`;
  }
  for (const [a, b, col] of ladders) {
    const [x1, y1] = at(a), [x2, y2] = at(b), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = (-dy / L) * 7, ny = (dx / L) * 7;
    out += `<line x1="${x1 + nx}" y1="${y1 + ny}" x2="${x2 + nx}" y2="${y2 + ny}" stroke="${col}" stroke-width="3.5"/><line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x2 - nx}" y2="${y2 - ny}" stroke="${col}" stroke-width="3.5"/>`;
    const k = Math.max(3, Math.round(L / 16));
    for (let i = 1; i < k; i++) { const px = x1 + (dx * i) / k, py = y1 + (dy * i) / k; out += `<line x1="${px + nx}" y1="${py + ny}" x2="${px - nx}" y2="${py - ny}" stroke="${col}" stroke-width="2.5"/>`; }
  }
  return `<svg width="${6 * c + 2}" height="${5 * c + 2}" viewBox="-1 -1 ${6 * c + 2} ${5 * c + 2}">${out}</svg>`;
}
const dotPts: [number, number][] = [[0, 0], [0, 1], [0, 3], [0, 5], [1, 1], [1, 2], [1, 3], [1, 4], [2, 0], [2, 1], [2, 2], [2, 4], [3, 0], [3, 2], [3, 3], [3, 5], [4, 1], [4, 2], [4, 4], [4, 5], [5, 0], [5, 3], [5, 4], [5, 5]];
const dotsFig = (line?: [number, number][]) => `<svg width="170" height="170" viewBox="0 0 170 170">${line ? `<line x1="${15 + line[0][0] * 28}" y1="${155 - line[0][1] * 28}" x2="${15 + line[1][0] * 28}" y2="${155 - line[1][1] * 28}" stroke="#ef4444" stroke-width="3"/>` : ""}${dotPts.map(([x, y]) => `<circle cx="${15 + x * 28}" cy="${155 - y * 28}" r="5" fill="#1f2340"/>`).join("")}</svg>`;
/** A winding path of 24 blocks (4 rows of 6, the direction changing on every row) with items on some blocks. */
function rabbitPath(items: Record<number, Shape>, mark: number[] = []) {
  const c = 40;
  let out = "";
  for (let n = 1; n <= 24; n++) {
    const r = Math.floor((n - 1) / 6), k = (n - 1) % 6, col = r % 2 ? 5 - k : k, x = 70 + col * c, y = 8 + r * c;
    out += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="#fff" stroke="${mark.includes(n) ? "#ef4444" : "#1f2340"}" stroke-width="${mark.includes(n) ? 3 : 1.5}"/>`;
    if (items[n]) out += `<g transform="translate(${x + 8} ${y + 8}) scale(0.6)">${shape(items[n], { fill: true, size: 40 }).replace(/<svg[^>]*>|<\/svg>/g, "")}</g>`;
  }
  out += `<text x="6" y="34" font-size="13" font-weight="800">START</text><text x="6" y="${8 + 3 * c + 26}" font-size="13" font-weight="800">END</text>`;
  return `<svg width="${80 + 6 * c}" height="${16 + 4 * c}" viewBox="0 0 ${80 + 6 * c} ${16 + 4 * c}">${out}</svg>`;
}
const pent = (t: number) => `<span class="htri" style="width:34px;height:34px"><svg viewBox="0 0 40 40"><polygon points="20,2 38,15 31,37 9,37 2,15" fill="#fff" stroke="#1f2340" stroke-width="2.5"/></svg><b style="bottom:8px">${t}</b></span>`;
const ch3Items: Record<number, Shape> = { 3: "circle", 6: "triangle", 9: "pentagon", 12: "square", 14: "star", 18: "diamond", 20: "hexagon", 24: "star" };

// ---------- Chapter 4 ----------
const jar = (label: string, balls: number[], hidden = false) => `<div style="text-align:center"><div style="width:96px;height:10px;border:1.5px solid #1f2340;border-radius:3px;margin:0 auto 2px;background:${hidden ? "#9ca3af" : "#fff"}"></div><div style="width:92px;height:86px;border:1.5px solid #1f2340;border-radius:14px;margin:0 auto;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:3px;padding:4px;box-sizing:border-box;background:${hidden ? "#9ca3af" : "#fff"}">${hidden ? "" : balls.map((b) => `<span style="display:inline-flex;width:22px;height:22px;border:1.5px solid #1f2340;border-radius:50%;align-items:center;justify-content:center;font-size:12px;font-weight:700">${b}</span>`).join("")}</div><b>${label}</b></div>`;
const SH: Record<string, string> = { circle: '<circle cx="45" cy="42" r="38"/>', pentagon: '<polygon points="45,4 86,33 70,80 20,80 4,33"/>', triangle: '<polygon points="45,2 88,82 2,82"/>', square: '<rect x="4" y="6" width="82" height="72"/>' };
const digitShape = (s: Shape, t: string) => `<span style="position:relative;display:inline-block;width:90px;height:86px"><svg width="90" height="86" viewBox="0 0 90 86"><g fill="#fff" stroke="#1f2340" stroke-width="2.5">${SH[s]}</g></svg><b style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;padding-top:${s === "triangle" ? 30 : s === "pentagon" ? 8 : 0}px">${t}</b></span>`;
const pairOpt = (a: Shape, b: Shape) => `${shape(a, { size: 30 })} , ${shape(b, { size: 30 })}`;
const candy = `<svg width="30" height="16" viewBox="0 0 30 16"><polygon points="0,2 8,8 0,14" fill="#fca5a5" stroke="#1f2340" stroke-width="1.2"/><polygon points="30,2 22,8 30,14" fill="#fca5a5" stroke="#1f2340" stroke-width="1.2"/><ellipse cx="15" cy="8" rx="8" ry="6" fill="#ef4444" stroke="#1f2340" stroke-width="1.2"/></svg>`;
const candyBox = (n: number, label: string) => `<div style="text-align:center"><div style="width:86px;height:78px;border:2px solid #1f2340;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:2px 4px;padding:4px;box-sizing:border-box">${candy.repeat(n)}</div><b>${label}</b></div>`;
const apple = (half = false) => `<svg width="22" height="22" viewBox="0 0 22 22">${half ? `<clipPath id="hc"><rect x="0" y="0" width="11" height="22"/></clipPath>` : ""}<g ${half ? 'clip-path="url(#hc)"' : ""}><circle cx="11" cy="12" r="9" fill="#ef4444" stroke="#1f2340" stroke-width="1.2"/><rect x="10" y="1" width="2" height="5" fill="#78350f"/></g></svg>`;
const picto = (rows: [string, number][]) => `<div style="display:flex;flex-direction:column;align-items:center">` + table(["Day", "Apples sold"], rows.map(([d, n]) => [d, `<span style="display:inline-flex;gap:3px">${apple().repeat(Math.floor(n))}${n % 1 ? apple(true) : ""}</span>`])) + `<div style="font-size:13px;margin-top:4px">${apple()} = 4 apples &nbsp; ${apple(true)} = 2 apples</div></div>`;
const lineLR = `<svg width="300" height="34" viewBox="0 0 300 34"><line x1="8" y1="10" x2="292" y2="10" stroke="#1f2340" stroke-width="2"/><polygon points="0,10 10,5 10,15" fill="#1f2340"/><polygon points="300,10 290,5 290,15" fill="#1f2340"/><text x="2" y="30" font-size="12" font-weight="700">LEFT</text><text x="256" y="30" font-size="12" font-weight="700">RIGHT</text></svg>`;

// ---------- Chapter 5 ----------
const cg = (rows: string[], sz = 20, grey = "#9ca3af") => grid(rows.map((r) => [...r].map((c) => (c === "#" ? grey : c === "o" ? "#fff" : c === "r" ? "#fca5a5" : null))), sz);
const stripFig = (hl?: [number, number]) => `<svg width="244" height="64" viewBox="0 0 244 64"><rect x="2" y="2" width="240" height="60" fill="#fff" stroke="#1f2340" stroke-width="2.5"/>${[1, 2, 3].map((k) => `<line x1="${2 + k * 60}" y1="2" x2="${2 + k * 60}" y2="62" stroke="#1f2340" stroke-width="2.5"/>`).join("")}${hl ? `<rect x="${4 + hl[0] * 60}" y="5" width="${(hl[1] - hl[0]) * 60 - 4}" height="54" fill="none" stroke="#ef4444" stroke-width="3"/>` : ""}</svg>`;
const SHP: Record<string, (x: number, y: number) => string> = {
  circle: (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#2563eb"/>`,
  square: (x, y) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="#facc15"/>`,
  triangle: (x, y) => `<polygon points="${x},${y - 14} ${x + 14},${y + 12} ${x - 14},${y + 12}" fill="#22c55e"/>`,
  star: (x, y) => `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => { const r = k % 2 ? 6 : 15, a = -Math.PI / 2 + (k * Math.PI) / 5; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(" ")}" fill="#a855f7"/>`,
};
const foldSheet = (cells: string[][]) => `<svg width="300" height="190" viewBox="0 0 300 190"><rect x="2" y="2" width="296" height="166" fill="#fff" stroke="#1f2340" stroke-width="2"/><line x1="150" y1="0" x2="150" y2="172" stroke="#ef4444" stroke-width="3" stroke-dasharray="5 4"/>${cells.map((r, i) => r.map((c, j) => SHP[c](30 + j * 80 - (j > 1 ? 0 : 0), 32 + i * 52)).join("")).join("")}<text x="60" y="185" font-size="13" font-weight="700">Part A</text><text x="200" y="185" font-size="13" font-weight="700">Part B</text></svg>`;
const ex = (pts: string, extra = "") => `<svg width="64" height="64" viewBox="0 0 64 64"><polygon points="${pts}" fill="#fff" stroke="#1f2340" stroke-width="2.5" stroke-linejoin="round"/>${extra}</svg>`;
const hexPts = [0, 1, 2, 3, 4, 5].map((k) => `${(32 + 28 * Math.cos((k * Math.PI) / 3)).toFixed(1)},${(32 + 28 * Math.sin((k * Math.PI) / 3)).toFixed(1)}`).join(" ");
const pentPts = [0, 1, 2, 3, 4].map((k) => `${(32 + 29 * Math.cos(-Math.PI / 2 + (k * 2 * Math.PI) / 5)).toFixed(1)},${(34 + 29 * Math.sin(-Math.PI / 2 + (k * 2 * Math.PI) / 5)).toFixed(1)}`).join(" ");
const buildTerm = (n: number) => { const g = ["oooo", "oooo", "oooo", "oooo"].map((r) => [...r].map(() => ".")); let k = 0; for (let col = 0; k < 2 * n; col++) for (let i = 0; i < 4 && k < 2 * n; i++, k++) g[col % 2 ? i : 3 - i][col] = "o"; return cg(g.map((r) => r.join("")), 16); };
// An L-shaped corner piece at (x, y) with its two arms pointing in directions d1, d2.
const D: Record<string, [number, number]> = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] };
const corner = (x: number, y: number, a: string, b: string) => `<path d="M${x + D[a][0] * 30},${y + D[a][1] * 30} L${x},${y} L${x + D[b][0] * 30},${y + D[b][1] * 30}" fill="none" stroke="#f97316" stroke-width="10" stroke-linejoin="miter"/>`;
const frameFig = `<svg width="200" height="200" viewBox="0 0 200 200"><g stroke="#84cc16" stroke-width="10"><line x1="65" y1="20" x2="135" y2="20"/><line x1="65" y1="180" x2="135" y2="180"/><line x1="20" y1="65" x2="20" y2="135"/><line x1="180" y1="65" x2="180" y2="135"/></g>${corner(20, 20, "u", "r")}${corner(180, 20, "r", "d")}${corner(180, 180, "r", "u")}${corner(20, 180, "r", "u")}<text x="2" y="12" font-size="11" font-weight="700">P</text><text x="188" y="12" font-size="11" font-weight="700">Q</text><text x="188" y="198" font-size="11" font-weight="700">R</text><text x="2" y="198" font-size="11" font-weight="700">S</text></svg>`;
const hidFig = `<svg width="130" height="130" viewBox="0 0 130 130"><g fill="none" stroke="#1f2340" stroke-width="2.5"><rect x="5" y="5" width="120" height="120"/><line x1="5" y1="5" x2="125" y2="125"/><line x1="125" y1="5" x2="5" y2="125"/><circle cx="65" cy="65" r="34"/><line x1="65" y1="5" x2="65" y2="31"/><line x1="65" y1="99" x2="65" y2="125"/></g></svg>`;
const hOpt = (inner: string) => `<svg width="56" height="56" viewBox="0 0 56 56"><g fill="none" stroke="#1f2340" stroke-width="2.5">${inner}</g></svg>`;
type Pc = { t: "L" | "sq" | "bar" | "tri"; d: string };
const PU = 36;
const blocksFig = (hl: string | null = null) => { const pcs: Pc[] = [
  { t: "L", d: "M0,0 h1 v1 h1 v1 h-2 z".replace(/./g, (c) => c) },
]; void pcs; const u = PU; const cell = (x: number, y: number) => `M${x * u},${y * u} h${u} v${u} h${-u} z`;
  const items: [Pc["t"], string][] = [
    ["L", `M0,0 h${u} v${u} h${u} v${u} h${-2 * u} z`], // (0,0),(0,1),(1,1)
    ["L", `M${2 * u},0 h${2 * u} v${2 * u} h${-u} v${-u} h${-u} z`], // (2,0),(3,0),(3,1)
    ["L", `M${2 * u},${u} h${u} v${2 * u} h${-2 * u} v${-u} h${u} z`], // (2,1),(2,2),(1,2)
    ["L", `M${5 * u},${u} h${u} v${u} h${u} v${u} h${-2 * u} z`], // (5,1),(5,2),(6,2)
    ["sq", cell(0, 2)], ["sq", cell(4, 0)],
    ["bar", `M${4 * u},${u} h${u} v${2 * u} h${-u} z`], ["bar", `M${5 * u},0 h${2 * u} v${u} h${-2 * u} z`], ["bar", `M${7 * u},${u} h${u} v${2 * u} h${-u} z`],
    ["tri", `M${u},0 v${u} h${u} z`], ["tri", `M${3 * u},${2 * u} v${u} h${u} z`], ["tri", `M${6 * u},${u} v${u} h${u} z`],
  ];
  let n = 0;
  return `<svg width="${8 * u + 6}" height="${3 * u + 6}" viewBox="-3 -3 ${8 * u + 6} ${3 * u + 6}">${items.map(([t, d]) => { const on = hl === t; if (on) n++; return `<path d="${d}" fill="${on ? "#fecaca" : "#d1d5db"}" stroke="${on ? "#dc2626" : "#1f2340"}" stroke-width="${on ? 3 : 2}"/>`; }).join("")}</svg>`;
};
const blockOpt = (t: string) => ({ L: `<svg width="48" height="48" viewBox="-2 -2 52 52"><path d="M0,0 h24 v24 h24 v24 h-48 z" fill="#d1d5db" stroke="#1f2340" stroke-width="2"/></svg>`, tri: `<svg width="30" height="30" viewBox="-2 -2 30 30"><path d="M0,0 v24 h24 z" fill="#d1d5db" stroke="#1f2340" stroke-width="2"/></svg>`, bar: `<svg width="30" height="52" viewBox="-2 -2 30 52"><path d="M0,0 h24 v48 h-24 z" fill="#d1d5db" stroke="#1f2340" stroke-width="2"/></svg>` } as Record<string, string>)[t];
const pix: number[][] = [[1, 1, 0, 0, 1, 1], [0, 0, 1, 1, 0, 0], [1, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 1], [0, 1, 1, 0, 1, 0]];
const pixFig = (marks: [number, number][] = []) => `<svg width="${6 * 26 + 4}" height="${5 * 26 + 4}" viewBox="0 0 ${6 * 26 + 4} ${5 * 26 + 4}">${pix.map((r, i) => r.map((v, j) => `<rect x="${2 + j * 26}" y="${2 + i * 26}" width="26" height="26" fill="${v ? "#1f2340" : "#fff"}" stroke="#94a3b8" stroke-width="1"/>`).join("")).join("")}${marks.map(([i, j], k) => `<rect x="${3 + j * 26}" y="${3 + i * 26}" width="50" height="50" fill="none" stroke="${["#ef4444", "#f59e0b", "#22c55e", "#3b82f6"][k]}" stroke-width="3.5"/>`).join("")}</svg>`;
const pixX = `<div style="text-align:center"><svg width="56" height="56" viewBox="0 0 56 56"><rect x="2" y="2" width="26" height="26" fill="#1f2340"/><rect x="28" y="2" width="26" height="26" fill="#fff" stroke="#94a3b8"/><rect x="2" y="28" width="26" height="26" fill="#fff" stroke="#94a3b8"/><rect x="28" y="28" width="26" height="26" fill="#1f2340"/><rect x="2" y="2" width="52" height="52" fill="none" stroke="#1f2340" stroke-width="1.5"/></svg><br><b>Image X</b></div>`;
const punch = `<svg width="330" height="90" viewBox="0 0 330 90"><g fill="#fff" stroke="#1f2340" stroke-width="2"><rect x="2" y="5" width="80" height="80"/><line x1="42" y1="5" x2="42" y2="85" stroke-dasharray="4 3" stroke="#ef4444"/><rect x="122" y="5" width="40" height="80"/><line x1="122" y1="45" x2="162" y2="45" stroke-dasharray="4 3" stroke="#ef4444"/><rect x="202" y="25" width="40" height="40"/><circle cx="216" cy="40" r="5" fill="#1f2340"/></g><g font-size="20" font-weight="800" fill="#1f2340"><text x="92" y="52">➜</text><text x="172" y="52">➜</text></g><text x="252" y="38" font-size="11">fold line on</text><text x="252" y="52" font-size="11">the right and</text><text x="252" y="66" font-size="11">at the bottom</text></svg>`;

// ---------- Chapter 6 ----------
const marbleBoxes = (h: number, t: number, u: number) => row([["Hundreds", h], ["Tens", t], ["Units", u]].map(([l, n]) => `<div style="text-align:center"><div style="width:64px;height:80px;border:2px solid #1f2340;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:4px">${'<span style="width:12px;height:12px;border-radius:50%;background:#1f2340;display:inline-block"></span>'.repeat(n as number)}</div><b style="font-size:12px">${l}</b></div>`), 12);
const blk = (n: number) => n === 0 ? `<span style="display:inline-block;width:6px"></span>` : `<span style="display:inline-grid;grid-template-rows:repeat(${Math.min(n, 3)},12px);grid-auto-flow:column;gap:2px;margin:0 3px">${'<span style="width:10px;height:10px;border:1.5px solid #1f2340;display:inline-block"></span>'.repeat(n)}</span>`;
const numRow = (gaps: (number | string)[], nums: (number | string)[]) => `<div style="display:flex;align-items:center;margin:5px 0">${gaps.map((g, i) => (typeof g === "string" ? `<b style="margin:0 6px;font-size:18px">${g}</b>` : blk(g)) + (i < nums.length ? `<span style="display:inline-flex;width:40px;height:40px;border:2px solid #1f2340;align-items:center;justify-content:center;font-weight:800;font-size:20px">${nums[i]}</span>` : "")).join("")}</div>`;

// ---------- Chapter 7 ----------
// 16 circles on a diamond, numbered clockwise from the top; the first n (or the last n when anti) are shaded.
const ring = (num: number, n: number, anti = false) => {
  const pts: [number, number][] = []; const C: [number, number][] = [[50, 6], [94, 50], [50, 94], [6, 50]];
  for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) { const [a, b] = C[k], [c, d] = C[(k + 1) % 4]; pts.push([a + ((c - a) * j) / 4, b + ((d - b) * j) / 4]); }
  return `<svg width="84" height="84" viewBox="0 0 100 100">${pts.map(([x, y], i) => { const on = anti ? i === 0 || i > 16 - n : i < n; return `<circle cx="${x}" cy="${y}" r="5.5" fill="${on ? "#1f2340" : "#fff"}" stroke="#1f2340" stroke-width="1.5"/>`; }).join("")}<text x="50" y="58" text-anchor="middle" font-size="24" font-weight="800">${num}</text></svg>`;
};
const triCell = (a: number, b: number, c: number, m: number | string) => `<svg width="110" height="96" viewBox="0 0 110 96"><polygon points="22,16 88,16 55,72" fill="#fff" stroke="#1f2340" stroke-width="2"/><g font-size="15" font-weight="700" text-anchor="middle"><text x="12" y="14">${a}</text><text x="98" y="14">${b}</text><text x="55" y="90">${c}</text><text x="55" y="38">${m}</text></g></svg>`;
const wheel = (centre: number, secs: [number, number, number | string][]) => {
  const P = (r: number, deg: number) => [55 + r * Math.cos((deg * Math.PI) / 180), 55 + r * Math.sin((deg * Math.PI) / 180)].map((v) => (v * 2).toFixed(1));
  let g = `<circle cx="110" cy="110" r="104" fill="#fff" stroke="#1f2340" stroke-width="2"/><circle cx="110" cy="110" r="70" fill="none" stroke="#1f2340" stroke-width="2"/><circle cx="110" cy="110" r="22" fill="#fff" stroke="#1f2340" stroke-width="2"/>`;
  secs.forEach(([a, b, o], i) => {
    const mid = -90 + i * 60, e = mid + 30;
    const [x1, y1] = P(11, e), [x2, y2] = P(52, e); g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1f2340" stroke-width="2"/>`;
    const [m1, n1] = P(11, mid), [m2, n2] = P(35, mid); g += `<line x1="${m1}" y1="${n1}" x2="${m2}" y2="${n2}" stroke="#1f2340" stroke-width="1.2"/>`;
    const t = (r: number, d: number, v: number | string) => { const [x, y] = P(r, d); return `<text x="${x}" y="${(+y + 6).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="700">${v}</text>`; };
    g += t(24, mid - 13, a) + t(24, mid + 13, b) + t(43, mid, o);
  });
  return `<svg width="220" height="220" viewBox="0 0 220 220">${g}<text x="110" y="116" text-anchor="middle" font-size="17" font-weight="800">${centre}</text></svg>`;
};
const hashFig = (v: number, h: number, vc: string, hc: string) => `<svg width="80" height="70" viewBox="0 0 80 70">${Array.from({ length: h }, (_, i) => `<line x1="2" x2="78" y1="${10 + (i * 50) / Math.max(h - 1, 1)}" y2="${10 + (i * 50) / Math.max(h - 1, 1)}" stroke="${hc}" stroke-width="3"/>`).join("")}${Array.from({ length: v }, (_, i) => `<line y1="2" y2="68" x1="${18 + (i * 44) / Math.max(v - 1, 1)}" x2="${18 + (i * 44) / Math.max(v - 1, 1)}" stroke="${vc}" stroke-width="3"/>`).join("")}</svg>`;
const bigNum = (t: string | number, c: string) => `<span style="font-size:34px;font-weight:900;color:${c}">${t}</span>`;
const rods = (r: [string, number, number][]) => { const L = 7, h = 22; return `<svg width="300" height="${L * h + 6}" viewBox="0 0 300 ${L * h + 6}">${Array.from({ length: L }, (_, i) => `<rect x="70" y="${3 + i * h}" width="226" height="${h}" fill="#fff" stroke="#1f2340" stroke-width="1.2"/><text x="4" y="${3 + i * h + 16}" font-size="13" font-weight="700">Level ${L - i}</text>`).join("")}${r.map(([n, lo, hi], k) => `<rect x="${92 + k * 52}" y="${3 + (L - hi) * h + 2}" width="26" height="${(hi - lo + 1) * h - 4}" rx="4" fill="#fde68a" stroke="#1f2340" stroke-width="2"/><text x="${105 + k * 52}" y="${3 + (L - hi) * h + ((hi - lo + 1) * h) / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800">${n}</text>`).join("")}</svg>`; };

// ---------- Chapter 8 ----------
const arcShape = (d: string, w = 90, h = 90) => `<svg width="${w * 0.8}" height="${h * 0.8}" viewBox="0 0 ${w} ${h}"><path d="${d}" fill="#fff" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/></svg>`;
const QUARTER = arcShape("M10,80 L10,10 A70,70 0 0 1 80,80 Z");
const SEMI = arcShape("M5,70 A40,40 0 0 1 85,70 Z", 90, 80);
const CIRC = arcShape("M5,45 A40,40 0 1 1 85,45 A40,40 0 1 1 5,45 Z");
const EIGHTH = arcShape("M10,80 L80,80 A70,70 0 0 0 59.5,30.5 Z");
const cube3 = (top: string, front: string, right: string) => `<svg width="150" height="120" viewBox="0 0 150 120"><g fill="#fff" stroke="#1f2340" stroke-width="2.5" stroke-linejoin="round"><polygon points="10,40 90,40 90,115 10,115"/><polygon points="10,40 40,10 120,10 90,40"/><polygon points="90,40 120,10 120,85 90,115"/></g><g font-size="22" font-weight="800" text-anchor="middle"><text x="50" y="86">${front}</text><text x="66" y="32">${top}</text><text x="106" y="70">${right}</text></g></svg>`;
const staircase = (cols: [string, number[]][]) => { const s = 30, H = Math.max(...cols.map(([, v]) => v.length)); let g = ""; cols.forEach(([lab, v], i) => { v.forEach((n, j) => { const y = (H - j) * s + 16; g += `<rect x="${4 + i * s}" y="${y - s + 14}" width="${s}" height="${s}" fill="#fff" stroke="#1f2340" stroke-width="1.5"/><text x="${4 + i * s + 15}" y="${y + 6}" text-anchor="middle" font-size="14">${n}</text>`; }); g += `<text x="${4 + i * s + 15}" y="${(H - v.length) * s + 26}" text-anchor="middle" font-size="15" font-weight="800" fill="#6d28d9">${lab}</text>`; }); return `<svg width="${cols.length * s + 8}" height="${H * s + 34}" viewBox="0 0 ${cols.length * s + 8} ${H * s + 34}">${g}</svg>`; };
const kid = (name: string, age: number, c: string) => `<div style="text-align:center;margin:0 6px"><svg width="40" height="56" viewBox="0 0 40 56"><circle cx="20" cy="12" r="10" fill="#fcd9b6" stroke="#1f2340" stroke-width="1.5"/><path d="M6,54 L10,26 H30 L34,54 Z" fill="${c}" stroke="#1f2340" stroke-width="1.5"/></svg><div style="font-size:12px;font-weight:700">${name}<br>(${age} yrs)</div></div>`;
const setA = (ds: number[]) => `<div style="display:flex;align-items:center;gap:8px;font-weight:900;font-size:22px">SET A: ${ds.map((d) => `<span style="display:inline-flex;width:40px;height:40px;border:2px solid #1f2340;border-radius:50%;align-items:center;justify-content:center">${d}</span>`).join("")}</div>`;

// ---------- Chapter 9 ----------
const vennFig = `<svg width="372" height="270" viewBox="0 0 248 180"><g fill="none" stroke="#1f2340" stroke-width="1.6"><rect x="12" y="42" width="88" height="61"/><circle cx="75" cy="125" r="42"/><polygon points="80,165 130,68 180,165"/><rect x="120" y="32" width="115" height="81"/><circle cx="205" cy="95" r="42"/></g><g font-size="12" font-weight="700" text-anchor="middle">${([[3, 40, 64], [6, 75, 100], [4, 52, 138], [9, 104, 141], [1, 145, 152], [8, 132, 106], [7, 165, 58], [2, 195, 88], [5, 210, 130]] as const).map(([d, x, y]) => `<text x="${x}" y="${y}">${d}</text>`).join("")}</g></svg>`;
const SHPATH: Record<string, string> = { sq: '<rect x="2" y="2" width="30" height="30"/>', tri: '<polygon points="17,2 32,32 2,32"/>', pent: '<polygon points="17,2 32,13 26,32 8,32 2,13"/>' };
const wordShapes = (w: string, sh: string, from: number, n: number) => `<span style="display:inline-flex;align-items:flex-end;gap:2px">${[...w].map((ch, i) => i >= from && i < from + n ? `<span style="position:relative;display:inline-block;width:34px;height:34px"><svg width="34" height="34" viewBox="0 0 34 34"><g fill="#fff" stroke="#1f2340" stroke-width="1.6">${SHPATH[sh]}</g></svg><b style="position:absolute;left:0;right:0;bottom:${sh === "sq" ? 9 : 5}px;text-align:center;font-size:${sh === "sq" ? 15 : 12}px">${ch}</b></span>` : `<b style="display:inline-block;width:20px;text-align:center;font-size:15px;padding-bottom:6px">${ch}</b>`).join("")}</span>`;

// ---------- Chapter 10 ----------
type Kid = { h: number; c: string; label?: string; block?: number; blockLabel?: string; note?: string };
// Simple children drawn to scale (h = height in px), each on an optional block, standing on one floor line.
function people(kids: Kid[], gap = 46, levelLine = false) {
  const top = Math.max(...kids.map((k) => k.h + (k.block ?? 0))) + 14, W = kids.length * gap + 10, H = top + 34;
  let g = "";
  kids.forEach((k, i) => {
    const x = 10 + i * gap + gap / 2 - 5, base = top - (k.block ?? 0), r = Math.max(6, k.h * 0.12);
    if (k.block) g += `<rect x="${x - 17}" y="${base}" width="34" height="${k.block}" fill="#e5e7eb" stroke="#1f2340" stroke-width="1.5"/>${k.blockLabel ? `<text x="${x}" y="${base + k.block / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800">${k.blockLabel}</text>` : ""}`;
    const head = base - k.h;
    g += `<circle cx="${x}" cy="${head + r}" r="${r}" fill="#fcd9b6" stroke="#1f2340" stroke-width="1.4"/><path d="M${x - r * 1.2},${base - k.h * 0.38} L${x - r},${head + 2 * r + 2} H${x + r} L${x + r * 1.2},${base - k.h * 0.38} Z" fill="${k.c}" stroke="#1f2340" stroke-width="1.4"/><line x1="${x - r * 0.5}" y1="${base - k.h * 0.38}" x2="${x - r * 0.5}" y2="${base}" stroke="#1f2340" stroke-width="2.5"/><line x1="${x + r * 0.5}" y1="${base - k.h * 0.38}" x2="${x + r * 0.5}" y2="${base}" stroke="#1f2340" stroke-width="2.5"/>`;
    if (k.note) g += `<text x="${x}" y="${head - 4}" text-anchor="middle" font-size="11" font-weight="700">${k.note}</text>`;
    if (k.label) g += `<text x="${x}" y="${top + 18}" text-anchor="middle" font-size="12" font-weight="800">${k.label}</text>`;
  });
  g += `<line x1="2" y1="${top}" x2="${W - 2}" y2="${top}" stroke="#1f2340" stroke-width="2"/>`;
  if (levelLine) g += `<line x1="2" y1="${top - kids[0].h - (kids[0].block ?? 0)}" x2="${W - 2}" y2="${top - kids[0].h - (kids[0].block ?? 0)}" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}
const bars = (b: [string, number][]) => `<svg width="${b.length * 30 + 10}" height="140" viewBox="0 0 ${b.length * 30 + 10} 140">${b.map(([c, h], i) => `<rect x="${6 + i * 30}" y="${128 - h}" width="26" height="${h}" fill="${c}" stroke="#1f2340" stroke-width="1"/>`).join("")}<line x1="2" y1="128" x2="${b.length * 30 + 8}" y2="128" stroke="#1f2340" stroke-width="2"/><text x="${(b.length * 30 + 10) / 2}" y="139" text-anchor="middle" font-size="11" font-weight="800">Height bars</text></svg>`;
const rulerFig = () => { const u = 26; let g = ""; for (let i = 0; i < 12; i++) g += `<rect x="${4 + i * u}" y="4" width="${u}" height="18" fill="#fff" stroke="#1f2340" stroke-width="1.2"/><text x="${4 + i * u + u / 2}" y="17" text-anchor="middle" font-size="10">${i + 1}</text>`;
  g += `<g transform="translate(${4 + 2 * u},34)"><polygon points="0,9 16,2 16,16" fill="#fcd9b6" stroke="#1f2340" stroke-width="1.2"/><rect x="16" y="2" width="${7 * u - 30}" height="14" fill="#facc15" stroke="#1f2340" stroke-width="1.2"/><rect x="${7 * u - 14}" y="2" width="14" height="14" rx="3" fill="#f9a8d4" stroke="#1f2340" stroke-width="1.2"/></g>`;
  g += `<g transform="translate(${4 + 1 * u},62)"><rect x="0" y="0" width="${4 * u}" height="16" rx="3" fill="#f87171" stroke="#1f2340" stroke-width="1.2"/><rect x="${4 * u - 30}" y="0" width="30" height="16" fill="#60a5fa" stroke="#1f2340" stroke-width="1.2"/></g>`;
  return `<svg width="${12 * u + 8}" height="84" viewBox="0 0 ${12 * u + 8} 84">${g}</svg>`; };
const numLine = (pts: [string, number][]) => { const x = (v: number) => 14 + (v + 8) * 20; let g = `<line x1="4" y1="40" x2="${x(9) + 10}" y2="40" stroke="#1f2340" stroke-width="2"/>`; for (let v = -8; v <= 9; v++) g += `<line x1="${x(v)}" y1="34" x2="${x(v)}" y2="46" stroke="#1f2340" stroke-width="1.5"/><text x="${x(v)}" y="62" text-anchor="middle" font-size="11">${v}</text>`; pts.forEach(([n, v]) => (g += `<rect x="${x(v) - 6}" y="34" width="12" height="12" transform="rotate(45 ${x(v)} 40)" fill="#ef4444"/><text x="${x(v)}" y="22" text-anchor="middle" font-size="15" font-weight="800" fill="#dc2626">${n}</text>`)); return `<svg width="${x(9) + 16}" height="70" viewBox="0 0 ${x(9) + 16} 70">${g}</svg>`; };
const glassStrip = (st: string, cuts: number[] = []) => { const u = 30; return `<svg width="${st.length * u + 8}" height="44" viewBox="0 0 ${st.length * u + 8} 44">${[...st].map((ch, i) => `<rect x="${4 + i * u}" y="4" width="${u}" height="36" fill="#fff" stroke="#1f2340" stroke-width="1.5"/>${ch === "G" ? `<path d="M${4 + i * u + 8},12 h14 l-2,10 q-5,4 -10,0 z M${4 + i * u + 15},25 v7 M${4 + i * u + 10},33 h10" fill="none" stroke="#1f2340" stroke-width="1.6"/>` : ""}`).join("")}${cuts.map((c) => `<line x1="${4 + c * u}" y1="0" x2="${4 + c * u}" y2="44" stroke="#ef4444" stroke-width="4"/>`).join("")}</svg>`; };

// ---------- Chapter 11 ----------
// Circles hanging from a bar; each item is [x position, string length, number].
const hang = (items: [number, number, number | string][], w = 96) => `<svg width="${w}" height="112" viewBox="0 0 ${w} 112"><line x1="6" y1="8" x2="${w - 6}" y2="8" stroke="#1f2340" stroke-width="2.5"/>${items.map(([x, l, n]) => `<line x1="${x}" y1="8" x2="${x}" y2="${8 + l}" stroke="#1f2340" stroke-width="1.8"/><circle cx="${x}" cy="${8 + l + 11}" r="11" fill="#fff" stroke="#1f2340" stroke-width="1.8"/><text x="${x}" y="${8 + l + 16}" text-anchor="middle" font-size="13" font-weight="800">${n}</text>`).join("")}</svg>`;
const SYM: Record<string, string> = { c: `<span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:#1f2340;margin:0 1px"></span>`, s: `<span style="display:inline-block;width:20px;height:20px;background:#2563eb;margin:0 1px"></span>`, t: `<span style="display:inline-block;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:19px solid #16a34a;margin:0 1px"></span>`, o: `<span style="display:inline-block;width:18px;height:18px;border-radius:50%;border:2.5px solid #dc2626;margin:0 1px;box-sizing:border-box"></span>` };
const sy = (t: string) => `<span style="display:inline-flex;align-items:center;gap:2px;font-weight:900;font-size:20px">${[...t].map((ch) => SYM[ch] ?? `<span style="margin:0 6px">${ch}</span>`).join("")}</span>`;
// A balance scale. tilt: -1 = left side down, 0 = level, 1 = right side down.
const ball = (t: string, col = "#fff") => `<span style="display:inline-flex;width:22px;height:22px;border-radius:50%;border:1.8px solid #1f2340;background:${col};align-items:center;justify-content:center;font-size:11px;font-weight:800;margin:0 1px">${t}</span>`;
const scale = (left: string, right: string, tilt = 0) => { const dy = -tilt * 10; return `<div style="position:relative;width:200px;height:120px"><svg width="200" height="120" viewBox="0 0 200 120" style="position:absolute;left:0;top:0"><polygon points="100,26 88,114 112,114" fill="#1f2340"/><rect x="70" y="112" width="60" height="6" fill="#1f2340"/><line x1="25" y1="${26 + dy}" x2="175" y2="${26 - dy}" stroke="#1f2340" stroke-width="4"/><line x1="25" y1="${26 + dy}" x2="25" y2="${80 + dy}" stroke="#1f2340" stroke-width="1.5"/><line x1="175" y1="${26 - dy}" x2="175" y2="${80 - dy}" stroke="#1f2340" stroke-width="1.5"/><path d="M0,${80 + dy} h50 l-7,10 h-36 z" fill="#64748b"/><path d="M150,${80 - dy} h50 l-7,10 h-36 z" fill="#64748b"/></svg><div style="position:absolute;left:0;width:50px;bottom:${40 - dy}px;display:flex;flex-wrap:wrap-reverse;justify-content:center">${left}</div><div style="position:absolute;left:150px;width:50px;bottom:${40 + dy}px;display:flex;flex-wrap:wrap-reverse;justify-content:center">${right}</div></div>`; };
const blocks11 = (b: string, arcs: [number, number][] = []) => { const u = 30; return `<svg width="${b.length * u + 10}" height="${arcs.length ? 78 : 62}" viewBox="0 0 ${b.length * u + 10} ${arcs.length ? 78 : 62}">${[...b].map((ch, i) => `<text x="${5 + i * u + u / 2}" y="${arcs.length ? 36 : 14}" text-anchor="middle" font-size="12" font-weight="800">${i + 1}</text><rect x="${5 + i * u + 2}" y="${arcs.length ? 42 : 20}" width="${u - 4}" height="${u - 4}" fill="${ch === "W" ? "#fff" : ch === "B" ? "#1f2340" : "#9ca3af"}" stroke="#1f2340" stroke-width="1.5"/>`).join("")}${arcs.map(([a, c]) => `<path d="M${5 + (a - 1) * u + u / 2},22 Q${5 + ((a + c) / 2 - 1) * u + u / 2},${-6} ${5 + (c - 1) * u + u / 2},22" fill="none" stroke="#dc2626" stroke-width="2.5" marker-end="url(#ah)"/>`).join("")}<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#dc2626"/></marker></defs></svg>`; };

// ---------- Chapter 12 ----------
const pencilIcon = `<svg width="9" height="34" viewBox="0 0 9 34"><rect x="1" y="1" width="7" height="25" fill="#1f2340"/><polygon points="1,26 8,26 4.5,33" fill="#fcd9b6" stroke="#1f2340" stroke-width="1"/></svg>`;
const pencilTable = (kids: [string, number][]) => `<table style="border-collapse:collapse;border:2px solid #1f2340">${`<tr>${kids.map(([n]) => `<th style="border:1.5px solid #1f2340;padding:3px 12px;font-size:13px">${n}</th>`).join("")}</tr><tr>${kids.map(([, k]) => `<td style="border:1.5px solid #1f2340;padding:6px;text-align:center"><span style="display:inline-flex;gap:2px">${pencilIcon.repeat(k)}</span></td>`).join("")}</tr>`}</table>`;
const balloon = (n: number, black: boolean, sz = 1) => `<svg width="${34 * sz}" height="${52 * sz}" viewBox="0 0 34 52"><ellipse cx="17" cy="18" rx="14" ry="16" fill="${black ? "#1f2340" : "#fff"}" stroke="#1f2340" stroke-width="2"/><polygon points="17,34 13,39 21,39" fill="${black ? "#1f2340" : "#fff"}" stroke="#1f2340" stroke-width="1.5"/><path d="M17,39 q-4,6 0,12" fill="none" stroke="#1f2340" stroke-width="1.2"/><text x="17" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="${black ? "#fff" : "#1f2340"}">${n}</text></svg>`;
const boxRow = (label: string, ns: number[]) => `<div style="display:flex;gap:8px;margin:4px 0">${[`<b>${label}</b>`, ...ns.map(String)].map((t) => `<span style="display:inline-flex;min-width:52px;height:34px;border:1.5px solid #1f2340;align-items:center;justify-content:center;font-size:16px">${t}</span>`).join("")}</div>`;
const marbleBox = (n: number, l: string) => `<div style="text-align:center"><div style="border:2.5px solid #1f2340;padding:8px 14px;font-size:18px;font-weight:800">${n} Marbles</div><b>${l}</b></div>`;

// ---------- Chapter 13 ----------
// A clock face; hands point at positions 1–12 (long hand, short hand). Labels replace the numbers when given.
function clock(long: number, short: number, size = 70, labels?: string[]) {
  const P = (pos: number, r: number) => [50 + r * Math.sin((pos * Math.PI) / 6), 50 - r * Math.cos((pos * Math.PI) / 6)].map((v) => v.toFixed(1));
  let g = `<circle cx="50" cy="50" r="46" fill="#fff" stroke="#1f2340" stroke-width="2.5"/>`;
  for (let k = 1; k <= 12; k++) { const [x, y] = P(k, 36); const lab = labels ? labels[k - 1] : String(k); g += labels ? `<circle cx="${x}" cy="${y}" r="8" fill="#e0e7ff" stroke="#4338ca" stroke-width="1"/><text x="${x}" y="${(+y + 4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800">${lab}</text>` : `<text x="${x}" y="${(+y + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700">${lab}</text>`; }
  const [lx, ly] = P(long, labels ? 26 : 30), [sx, sy] = P(short, labels ? 17 : 19);
  g += `<line x1="50" y1="50" x2="${lx}" y2="${ly}" stroke="#1f2340" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="50" x2="${sx}" y2="${sy}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#1f2340"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">${g}</svg>`;
}
const LET13 = ["P", "B", "M", "R", "T", "H", "D", "S", "W", "F", "G", "K"];
const SG: Record<string, string> = {
  c: '<circle cx="15" cy="15" r="10" fill="#94a3b8" stroke="#1f2340" stroke-width="1.5"/>',
  s: '<polygon points="15,3 18,12 27,12 20,18 23,27 15,21 7,27 10,18 3,12 12,12" fill="#94a3b8" stroke="#1f2340" stroke-width="1.5"/>',
  t: '<polygon points="15,4 26,25 4,25" fill="#94a3b8" stroke="#1f2340" stroke-width="1.5"/>',
  q: '<rect x="5" y="5" width="20" height="20" fill="#94a3b8" stroke="#1f2340" stroke-width="1.5"/>',
  h: '<path d="M15,26 C3,17 4,6 10,6 C13,6 15,9 15,11 C15,9 17,6 20,6 C26,6 27,17 15,26 Z" fill="#94a3b8" stroke="#1f2340" stroke-width="1.5"/>',
};
const sg = (k: string) => `<svg width="30" height="30" viewBox="0 0 30 30">${SG[k]}</svg>`;
const shapeGrid = (g: string[][]) => `<table style="border-collapse:collapse;width:auto;margin:0 auto">${g.map((r) => `<tr>${r.map((c) => `<td style="border:1.5px solid #1f2340;width:36px;height:36px;text-align:center;font-weight:800;font-size:16px">${SG[c] ? sg(c) : c}</td>`).join("")}</tr>`).join("")}</table>`;

// ---------- Chapter 14 ----------
const carrotGrid = (G: string[], path: [number, number][] = []) => { const u = 34, n = G.length; let g = ""; G.forEach((r, i) => [...r].forEach((c, j) => { const on = path.some(([a, b]) => a === i && b === j); g += `<rect x="${4 + j * u}" y="${4 + i * u}" width="${u}" height="${u}" fill="${on ? "#fee2e2" : "#fff"}" stroke="#1f2340" stroke-width="1.5"/>`; if (c === "C") g += `<polygon points="${4 + j * u + 17},${4 + i * u + 29} ${4 + j * u + 11},${4 + i * u + 11} ${4 + j * u + 23},${4 + i * u + 11}" fill="#f97316" stroke="#9a3412" stroke-width="1"/><path d="M${4 + j * u + 17},${4 + i * u + 11} l-4,-6 M${4 + j * u + 17},${4 + i * u + 11} l4,-6" stroke="#16a34a" stroke-width="2"/>`; }));
  if (path.length) g += `<polyline points="${path.map(([a, b]) => `${4 + b * u + 17},${4 + a * u + 17}`).join(" ")}" fill="none" stroke="#dc2626" stroke-width="3"/>`;
  return `<svg width="${n * u + 70}" height="${n * u + 26}" viewBox="0 0 ${n * u + 70} ${n * u + 26}">${g}<text x="4" y="${n * u + 20}" font-size="11" font-weight="800">START (bottom-left box)</text><text x="${n * u + 8}" y="22" font-size="11" font-weight="800">END</text></svg>`; };
const mapGrid = (items: Record<string, string>, route?: [number, number][]) => { const u = 46; let g = ""; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { g += `<rect x="${4 + j * u}" y="${4 + i * u}" width="${u}" height="${u}" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>`; const t = items[`${i},${j}`]; if (t) g += `<rect x="${4 + j * u + 4}" y="${4 + i * u + 13}" width="${u - 8}" height="20" rx="5" fill="${t === "Dog" ? "#fde68a" : "#dbeafe"}" stroke="#1f2340" stroke-width="1"/><text x="${4 + j * u + u / 2}" y="${4 + i * u + 27}" text-anchor="middle" font-size="11" font-weight="800">${t}</text>`; }
  if (route) g += `<polyline points="${route.map(([a, b]) => `${4 + b * u + u / 2},${4 + a * u + u / 2}`).join(" ")}" fill="none" stroke="#dc2626" stroke-width="3" opacity="0.8"/>`;
  return `<svg width="${5 * u + 8}" height="${5 * u + 8}" viewBox="0 0 ${5 * u + 8} ${5 * u + 8}">${g}</svg>`; };
const mirrorV = `<svg width="16" height="100" viewBox="0 0 16 100"><line x1="4" y1="2" x2="4" y2="98" stroke="#1f2340" stroke-width="2.5"/>${Array.from({ length: 12 }, (_, k) => `<line x1="4" y1="${6 + k * 8}" x2="13" y2="${1 + k * 8}" stroke="#1f2340" stroke-width="1.2"/>`).join("")}</svg>`;
const ink = (rows: string[], sz = 22) => cg(rows.map((r) => r.replace(/\./g, "o")), sz, "#1f2340");
const foldGrid = (F: string[]) => `<svg width="230" height="172" viewBox="0 0 230 172">${F.map((r, i) => [...r].map((c, j) => `<rect x="${35 + j * 40}" y="${6 + i * 40}" width="40" height="40" fill="${c === "G" ? "#22c55e" : "#facc15"}" stroke="#1f2340" stroke-width="1.5"/>`).join("")).join("")}<line x1="20" y1="86" x2="210" y2="86" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 4"/><text x="4" y="91" font-size="15" font-weight="800">A</text><text x="214" y="91" font-size="15" font-weight="800">B</text></svg>`;
const letterGrid = (rows: string[], colours: Record<string, string> = {}) => `<table style="border-collapse:collapse;width:auto">${rows.map((r, i) => `<tr>${[...r].map((c, j) => `<td style="border:1.5px solid #1f2340;width:26px;height:26px;text-align:center;font-weight:800;background:${colours[`${i},${j}`] ?? "#fff"}">${c === "." ? "" : c}</td>`).join("")}</tr>`).join("")}</table>`;
const TILE: Record<string, string> = { L: "0,25", R: "50,25", U: "25,0", D: "25,50" };
const tile = (t: string, sz = 50, label = "") => `<svg width="${sz}" height="${sz}" viewBox="0 0 50 50"><rect x="1" y="1" width="48" height="48" fill="${t === "?" ? "#e5e7eb" : "#fff"}" stroke="#1f2340" stroke-width="1.5"/>${t === "?" ? `<text x="25" y="33" text-anchor="middle" font-size="22" font-weight="900">?</text>` : [...t].map((d) => `<line x1="25" y1="25" x2="${TILE[d].split(",")[0]}" y2="${TILE[d].split(",")[1]}" stroke="#1f2340" stroke-width="8"/>`).join("") + (t ? `<circle cx="25" cy="25" r="4" fill="#1f2340"/>` : "")}${label ? `<text x="25" y="${label === "Home" ? 12 : 46}" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">${label}</text>` : ""}</svg>`;
const tileGrid = (g: [string, string?][][]) => `<div style="display:inline-grid;grid-template-columns:repeat(${g[0].length},50px)">${g.flat().map(([t, l]) => tile(t, 50, l ?? "")).join("")}</div>`;
const circleFig = (vb = "0 0 150 150", w = 150, flip = false, noDiag = false, otherDiag = false) => `<svg width="${w}" height="${w}" viewBox="${vb}"><g ${flip ? 'transform="translate(250,0) scale(-1,1)"' : ""}><g fill="none" stroke="#1f2340"><circle cx="75" cy="75" r="60" stroke-width="6"/>${noDiag ? "" : otherDiag ? `<line x1="150" y1="0" x2="0" y2="150" stroke-width="2.5"/>` : `<line x1="0" y1="0" x2="150" y2="150" stroke-width="2.5"/>`}</g></g><g fill="none" stroke="#1f2340" stroke-width="2">${[0, 50, 100, 150].map((v) => `<line x1="${v}" y1="0" x2="${v}" y2="150"/><line x1="0" y1="${v}" x2="150" y2="${v}"/>`).join("")}</g></svg>`;
const dots14 = ["GWGW", "WGGW", "GWWG", "WGWW"];
const dotGrid = `<svg width="150" height="150" viewBox="0 0 150 150"><rect x="2" y="2" width="146" height="146" fill="#fff" stroke="#1f2340" stroke-width="1.5"/>${dots14.map((r, i) => [...r].map((c, j) => `<circle cx="${21 + j * 36}" cy="${21 + i * 36}" r="9" fill="${c === "G" ? "#94a3b8" : "#fff"}" stroke="#1f2340" stroke-width="1.8"/>`).join("")).join("")}</svg>`;
const patt = (pts: [number, number][]) => `<svg width="90" height="90" viewBox="-10 -10 90 90"><polyline points="${pts.map(([r, c]) => `${c * 30},${r * 30}`).join(" ")}" fill="none" stroke="#1f2340" stroke-width="3"/></svg>`;

export const C3: Record<number, HQ[]> = {
  1: [
    {
      for: 2, skill: "ALGORITHMIC",
      stem: "In a Caesar cipher, every letter moves forward by the same number of places. After Z, we go back to A.\n\nIf the message “FIZZY WAX” is encoded with a shift of **5** places, which is the correct encoded message?",
      options: ["JMDDC AEB", "KNEED BFD", "KNEED BFC", "ADUUT RVS"], answer: 2,
      solution: "Each letter is moved 5 places forward in the alphabet. When we pass Z, we carry on from A.\n- F → K, I → N\n- Z → A, B, C, D, E, so Z → E (and the second Z → E)\n- Y → Z, A, B, C, D, so Y → D\n- W → X, Y, Z, A, B, so W → B; A → F; X → Y, Z, A, B, C, so X → C\nSo, FIZZY → KNEED and WAX → BFC.\nOption a uses a shift of 4 and option d moves the letters backwards.",
    },
    {
      for: 3, skill: "ALGORITHMIC",
      stem: "In a Caesar cipher, the word MONKEY is encoded as WYXUOI.\n\nUsing the same shift, what is the code for ZEBRA?",
      options: ["JOLBK", "PURHQ", "IOLBK", "JOLBJ"], answer: 0,
      solution: "First find the shift. M → W: counting forward from M (N, O, P, Q, R, S, T, U, V, W) is 10 places.\nCheck with another letter: Y → I is also 10 places (Z, A, B, C, D, E, F, G, H, I). So, the shift is 10.\nNow move each letter of ZEBRA 10 places forward:\n- Z → J, E → O, B → L, R → B, A → K\nSo, ZEBRA → JOLBK.",
    },
    {
      for: 4, skill: "GENERALISATION",
      stem: "Riya encodes a word with a Caesar cipher using a shift of 9. Then she encodes the new word again with a shift of 20.\n\nWhich single shift would give the same final code in one step?",
      options: ["29", "11", "3", "17"], answer: 2,
      solution: "Two shifts one after the other add up: 9 + 20 = 29 places.\nThe alphabet has 26 letters, so moving 26 places brings every letter back to itself.\nMoving 29 places is the same as moving 26 places and then 3 more places.\nSo, a single shift of 3 gives the same code. (A shift of 29 is not used, because shifts go from 1 to 25.)",
    },
    {
      for: 1, skill: "PATTERN",
      stem: "Find the **largest** number whose name is hidden in the series below.\n\nNote: the letters of the number name must appear together, one after another, and be spelt correctly.",
      fig: strip("KTWENTYLNINETEENSEVNTYSIXTYQFORTEENTHREEX"),
      options: ["60", "70", "20", "14"], answer: 0,
      solution: "Look for number names, letter by letter:\n- K**TWENTY**L → TWENTY (20)\n- L**NINETEEN** → NINETEEN (19), which also hides NINE (9)\n- SEVNTY is not SEVENTY: one E is missing, so 70 is not hidden.\n- **SIXTY** → SIXTY (60), which also hides SIX (6)\n- FORTEEN is not FOURTEEN: the U is missing, so 14 is not hidden.\n- **THREE** → THREE (3)\nThe hidden numbers are 3, 6, 9, 19, 20 and 60. The largest is 60.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Meena's favourite number is between 10 and 20.\n- Its name has 7 letters.\n- Its name has exactly 3 vowels.\n- The first letter of its name appears twice in the name.\n\nWhat is Meena's favourite number?",
      options: ["16", "15", "17", "11"], answer: 1,
      solution: "Check one clue at a time.\n- Names with 7 letters between 10 and 20: FIFTEEN (15) and SIXTEEN (16). (ELEVEN and TWELVE have 6 letters, SEVENTEEN has 9, and the others have 8.)\n- Vowels: FIFTEEN has I, E, E = 3 vowels; SIXTEEN has I, E, E = 3 vowels. Both fit.\n- First letter twice: FIFTEEN starts with F, and F appears twice (F-I-F). SIXTEEN starts with S, which appears only once.\nSo, Meena's favourite number is 15.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Each box follows the same rule. What will come in place of “?”",
      fig: row([pairBox([5, false], [8, true], "EIGHT5"), pairBox([2, true], [7, false], "7TWO"), pairBox([3, false], [6, true], "SIX3"), pairBox([4, true], [9, false], "?")]),
      options: ["FOUR9", "NINE4", "9FOUR", "4NINE"], answer: 2,
      solution: "Look at the colour of each circle and at the size of each number.\n- The number in the black circle is written as a number name; the number in the white circle is written as a digit.\n- The bigger number is always written first: 8 before 5, 7 before 2, 6 before 3.\nIn the last box, 4 is in the black circle (FOUR) and 9 is in the white circle (9). 9 is bigger, so it comes first.\nSo, the answer is 9FOUR.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "Each term follows the same rule:\nNine-3 → 9 7 5\nTwelve-4 → 12 10 8 6\nSeven-2 → 7 5\n\nWhat will come in place of “?” in: Fifteen-3 → ?",
      options: ["15 14 13", "15 13 11", "13 11 9", "15 13 11 9"], answer: 1,
      solution: "In each term:\n- the number name tells where the series starts (Nine → 9),\n- the digit tells how many numbers there are (3 → three numbers),\n- each number is 2 less than the one before (9, 7, 5).\nFor Fifteen-3: start at 15 and write three numbers, going down by 2 each time: 15, 13, 11.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "Each box follows the same rule. Count every shape, including the small shapes drawn **inside** other shapes.\n\nWhich shape will come in place of “?”",
      fig: row([
        shapeBox([["triangle"], ["triangle", "square"], ["square"], ["triangle"], ["circle"]], shape("square")),
        shapeBox([["pentagon", "circle"], ["pentagon"], ["circle"], ["pentagon"], ["pentagon"], ["diamond"]], shape("circle")),
        shapeBox([["square"], ["square", "triangle"], ["star"], ["square"], ["triangle"]], shape("triangle")),
        shapeBox([["circle", "diamond"], ["circle"], ["triangle"], ["diamond"], ["circle"], ["pentagon"]], "<b style='font-size:22px'>?</b>"),
      ], 8),
      options: [shape("circle", { size: 32 }), shape("diamond", { size: 32 }), shape("triangle", { size: 32 }), shape("pentagon", { size: 32 })], optHtml: true, answer: 1,
      solution: "Count each kind of shape in a box, including the small shapes inside other shapes.\n- Box 1: triangles 3, squares 2 (one is inside a triangle), circle 1 → square is shown.\n- Box 2: pentagons 4, circles 2 (one is inside a pentagon), diamond 1 → circle is shown.\n- Box 3: squares 3, triangles 2 (one is inside a square), star 1 → triangle is shown.\nSo, the shape that appears **exactly twice** is shown after the arrow.\n- Box 4: circles 3, diamonds 2 (one is inside a circle), triangle 1, pentagon 1.\nSo, the diamond comes in place of “?”.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "Find the odd one out.",
      options: ["<span style='font-size:44px'>🚲</span>", "<span style='font-size:44px'>🛶</span>", "<span style='font-size:44px'>🛹</span>", "<span style='font-size:44px'>🚤</span>"], optHtml: true, answer: 3,
      solution: "Look for a property that only one picture has.\n- Land or water? The bicycle and the skateboard move on land; the canoe and the speedboat move on water. This makes two groups of two, so it does not give one odd picture.\n- How do they move? The bicycle (pedals), the canoe (paddles) and the skateboard (pushing with a foot) are all moved by a person's effort. The speedboat has an engine.\nSo, the speedboat is the odd one out.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "The names of the numbers given in the options are arranged in dictionary order.\n\nWhich number will come **third**?",
      options: ["14", "40", "19", "4"], answer: 0,
      solution: "Write the number names: 40 – FORTY, 19 – NINETEEN, 14 – FOURTEEN, 4 – FOUR.\n- FORTY, FOURTEEN and FOUR start with F, so they come before NINETEEN.\n- Compare the F words letter by letter: F-O-R and F-O-U. R comes before U, so FORTY is first.\n- FOUR and FOURTEEN start with the same four letters; FOUR is shorter, so FOUR comes before FOURTEEN.\nDictionary order: FORTY, FOUR, FOURTEEN, NINETEEN.\nSo, 14 (FOURTEEN) comes third.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Each shape has a letter in it. Each letter can be used **only once**.\n\nThe name of which number can be formed using the letters in the **circles** only?",
      fig: `<div>${[[circ("E"), "<span class='hsq'>T</span>", circ("V"), circ("N")], [circ("S"), circ("E"), "<span class='hsq'>F</span>", circ("I")], ["<span class='hsq'>O</span>", circ("H"), "<span class='hsq'>X</span>", "<span class='hsq'>W</span>"]].map((r) => `<div>${r.join("")}</div>`).join("")}</div>`,
      options: ["9", "6", "5", "7"], answer: 3,
      solution: "Letters in the circles: E, V, N, S, E, I, H. (T, F, O, X and W are in squares.)\n- 9 (NINE) needs two Ns, but there is only one N in a circle.\n- 7 (SEVEN) needs S, E, V, E, N. There are two Es in circles, so SEVEN can be formed.\n- 6 (SIX) needs X, which is in a square.\n- 5 (FIVE) needs F, which is in a square.\nSo, 7 can be formed.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "How many different number names are hidden in the group of letters below?\n\nNote: the letters of a name must appear together, in the same order, and be spelt correctly.",
      fig: strip("SEVNELEVENTWOLVEIGHTENINETHRE"),
      options: ["3", "4", "5", "6"], answer: 2,
      solution: "Go through the letters from left to right:\n- SEVN is not SEVEN (one E is missing).\n- **ELEVEN** (11) is hidden.\n- **TWO** (2) is hidden (TWOLV is not TWELVE).\n- **EIGHT** (8) is hidden, and its last letter starts **TEN** (10): EIGH**TEN**.\n- **NINE** (9) is hidden.\n- THRE is not THREE (one E is missing).\nThe hidden names are ELEVEN, TWO, EIGHT, TEN and NINE: 5 names.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Which of the following numbers **cannot** be spelt using the letters on the tiles below?\n\nNote: a letter on a tile can be used any number of times.",
      fig: tiles("FORTYSIXENV"),
      options: ["47", "14", "66", "79"], answer: 1,
      solution: "Letters on the tiles: F, O, R, T, Y, S, I, X, E, N, V.\n- 47: FORTY-SEVEN uses F, O, R, T, Y, S, E, V, N. All are on the tiles.\n- 66: SIXTY-SIX uses S, I, X, T, Y. All are on the tiles.\n- 14: FOURTEEN needs U. There is no U tile.\n- 79: SEVENTY-NINE uses S, E, V, N, T, Y, I. All are on the tiles.\nSo, 14 cannot be spelt.",
    },
    {
      for: 11, skill: "PATTERN",
      stem: "What will come in place of “?” in the series?",
      fig: row([sumTerm("2", "FOUR", "SIX", false), sumTerm("6", "EIGHT", "14", true), sumTerm("10", "TWELVE", "TWENTY-TWO", false), sumTerm("14", "SIXTEEN", "30", true), "<b style='font-size:26px'>?</b>"], 12),
      options: [sumTerm("18", "TWENTY", "38", false), sumTerm("18", "TWENTY", "THIRTY-EIGHT", true), sumTerm("EIGHTEEN", "20", "THIRTY-EIGHT", false), sumTerm("18", "TWENTY", "THIRTY-EIGHT", false)], optHtml: true, answer: 3,
      solution: "There are three rules in the series:\n- The rectangles show even numbers in order: 2, 4, 6, 8, 10, 12, 14, 16 … The left one is a number and the right one is a number name.\n- The diamond shows the sum of the two rectangles: 2 + 4 = 6, 6 + 8 = 14, 10 + 12 = 22, 14 + 16 = 30. It is written as a number name and a number, turn by turn.\n- The diamond is below, above, below, above … the rectangles.\nFor the fifth term: the rectangles are 18 and TWENTY; the sum is 18 + 20 = 38, written as a number name (THIRTY-EIGHT) because 30 was a number; the diamond is below.\nSo, option d is the answer.",
    },
    {
      for: 12, skill: "DECOMPOSITION",
      stem: "If you write the numbers below in words, which name has **exactly 2 vowels** and **exactly 4 consonants**?",
      options: ["12", "7", "3", "30"], answer: 0,
      solution: "Write each name and count its vowels (A, E, I, O, U) and consonants.\n- 7: SEVEN – vowels E, E (2); consonants S, V, N (3)\n- 3: THREE – vowels E, E (2); consonants T, H, R (3)\n- 30: THIRTY – vowel I (1); consonants T, H, R, T, Y (5)\n- 12: TWELVE – vowels E, E (2); consonants T, W, L, V (4)\nOnly TWELVE has 2 vowels and 4 consonants.",
    },
    {
      for: 13, skill: "DECOMPOSITION",
      stem: "X is a number from 11 to 20. The name of X has exactly 8 letters, and it does **not** start with a vowel.\n\nHow many different values can X have?\n\nNote: count a repeated letter every time it appears (NINE has 4 letters).",
      options: ["2", "4", "5", "3"], answer: 3,
      solution: "Count the letters in each name from 11 to 20:\n- ELEVEN 6, TWELVE 6, THIRTEEN 8, FOURTEEN 8, FIFTEEN 7, SIXTEEN 7, SEVENTEEN 9, EIGHTEEN 8, NINETEEN 8, TWENTY 6\nNames with 8 letters: THIRTEEN, FOURTEEN, EIGHTEEN and NINETEEN.\nEIGHTEEN starts with the vowel E, so it is left out.\nSo, X can be 13, 14 or 19: 3 values.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Asha, Ben, Chetan and Diya each went to the library on a different day of the same week (Sunday to Saturday).\n1. Chetan went on Wednesday and Diya went on Friday.\n2. Ben did not go on Monday or Saturday.\n3. Asha went on the day just after Ben's day.\n\nOn which day did Asha go to the library?",
      options: ["Tuesday", "Monday", "Either Monday or Thursday", "Saturday"], answer: 1,
      solution: "Make a table and fill in the clues.\n[fig:1]\n- Chetan has Wednesday and Diya has Friday, so nobody else can go on those days.\n- Ben cannot go on Monday or Saturday, so Ben's day is Sunday, Tuesday or Thursday.\n- Asha goes on the next day: after Sunday is Monday (free); after Tuesday is Wednesday (Chetan's day); after Thursday is Friday (Diya's day).\nSo, Ben went on Sunday and Asha went on Monday.",
      sfigs: [table(["", ...week], [["Ben", "✔", "✘", "✘", "✘", "✘", "✘", "✘"], ["Asha", "✘", "✔", "✘", "✘", "✘", "✘", "✘"], ["Chetan", "", "", "", "✔", "", "", ""], ["Diya", "", "", "", "", "", "✔", ""]])],
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "In a secret code, A = 1, B = 2, C = 3, … and Z = 26. The code of a word is the **sum** of its letter numbers. For example, BAD = 2 + 1 + 4 = 7.\n\nWhich number name has the code 39?",
      options: ["ONE", "NINE", "SIX", "TEN"], answer: 3,
      solution: "Find the number of each letter, then add.\n- ONE: O = 15, N = 14, E = 5 → 15 + 14 + 5 = 34\n- NINE: N = 14, I = 9, N = 14, E = 5 → 42\n- TEN: T = 20, E = 5, N = 14 → 20 + 5 + 14 = 39\n- SIX: S = 19, I = 9, X = 24 → 52\nSo, TEN has the code 39.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "The names of the numbers from 1 to 10 are written in dictionary order.\n\nWhich number comes **sixth**?",
      options: ["7", "6", "1", "9"], answer: 0,
      solution: "Write the ten names: ONE, TWO, THREE, FOUR, FIVE, SIX, SEVEN, EIGHT, NINE, TEN.\nSort them by the first letter, then the next letter:\n- E: EIGHT\n- F: FIVE, FOUR (I comes before O)\n- N: NINE\n- O: ONE\n- S: SEVEN, SIX (E comes before I)\n- T: TEN, THREE, TWO (E, H, W)\nOrder: EIGHT, FIVE, FOUR, NINE, ONE, SEVEN, SIX, TEN, THREE, TWO.\nThe sixth name is SEVEN, so the answer is 7.",
    },
  ],

  2: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "A solid is made of white and coloured cubes. Some cubes are stacked on top of others.\n\nWhich option shows the **top view** of the solid (what you see looking straight down from above)?",
      fig: iso(ch2Top, { s: 24 }),
      options: [grid([[BL, GN, W], [W, RD, W]], 24), grid([[W, GN, BL], [W, RD, W]], 24), grid([[BL, RD, W], [W, GN, W]], 24), grid([[W, GN, W], [W, RD, W]], 24)], optHtml: true, answer: 0,
      solution: "From the top we see the **highest** cube of each column, and the back row is at the top of the view.\n- Back row, from left to right: the tall column has a blue cube on top; the middle column has a green cube on top; the right cube is white.\n- Front row: white, then the red cube (on top of a white cube), then white.\nOption b is turned left to right, option c swaps the red and green cubes, and option d shows the white cube under the blue one, which cannot be seen from the top.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Count the number of faces (flat surfaces) of the solid below, including the faces you cannot see.",
      fig: stairs(3),
      options: ["8", "9", "12", "10"], answer: 3,
      solution: "Count the faces in groups.\n- The front face (shaped like steps) and the back face: 2 faces\n- The top of each step: 3 faces\n- The upright face in front of each step: 3 faces\n- The face on the left side and the bottom face: 2 faces\nTotal = 2 + 3 + 3 + 2 = 10 faces.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Shapes with **more than 5** edges are put in the yellow bucket. All the other shapes are put in the white bucket.\n\nOut of the shapes in the yellow bucket, how many have **8 or more** edges?",
      fig: row([
        poly("30,3 37,22 57,22 41,34 47,54 30,42 13,54 19,34 3,22 23,22"), poly("30,6 56,54 4,54"), poly("16,6 44,6 58,30 44,54 16,54 2,30"), poly("4,4 56,4 56,20 38,20 38,56 22,56 22,20 4,20"),
        poly("30,4 56,24 46,56 14,56 4,24"), poly("8,4 24,4 24,40 54,40 54,56 8,56"), poly("16,12 44,12 56,50 4,50"), poly("22,4 38,4 38,22 56,22 56,38 38,38 38,56 22,56 22,38 4,38 4,22 22,22"),
        poly("6,6 30,6 54,30 30,54 6,54 30,30"), poly("8,8 52,8 52,52 8,52"), poly("4,22 34,22 34,8 56,30 34,52 34,38 4,38"), poly("18,12 56,12 42,48 4,48"), poly("20,4 40,4 56,20 56,40 40,56 20,56 4,40 4,20"),
      ], 6) + `<div style="text-align:center;margin-top:4px"><span style="display:inline-block;width:44px;height:30px;background:#facc15;border:1.5px solid #1f2340;border-radius:0 0 8px 8px;margin-right:16px"></span><span style="display:inline-block;width:44px;height:30px;background:#fff;border:1.5px solid #1f2340;border-radius:0 0 8px 8px"></span></div>`,
      options: ["2", "4", "3", "5"], answer: 1,
      solution: "Count the edges (straight sides) of each shape.\n- More than 5 edges (yellow bucket): star 10, hexagon 6, T shape 8, L shape 6, plus sign 12, arrow head 6, arrow 7, octagon 8 → 8 shapes\n- 5 edges or fewer (white bucket): triangle 3, pentagon 5, trapezium 4, square 4, parallelogram 4\nIn the yellow bucket, the shapes with 8 or more edges are the star (10), the T shape (8), the plus sign (12) and the octagon (8).\nSo, 4 shapes.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "A large box is made of six small see-through boxes. Some sides of the small boxes are coloured grey (the front, back, top, bottom, left or right side).\n\nWhich box in the options is **not** a part of the large box? Note: the option boxes are not turned.",
      fig: glassBoxes([[["top", "left", "back"], ["top", "front"], ["right", "back"]], [["left", "bottom", "front"], ["bottom", "back"], ["right", "bottom", "front"]]]),
      options: [glassBoxes([[["top", "left", "back"]]]), glassBoxes([[["right", "bottom", "front"]]]), glassBoxes([[["left", "bottom", "back"]]]), glassBoxes([[["top", "front"]]])], optHtml: true, answer: 2,
      solution: "Name the grey sides of each small box.\n- Top row: (top, left, back), (top, front), (right, back)\n- Bottom row: (left, bottom, front), (bottom, back), (right, bottom, front)\nNow check the options.\n- Option a (top, left, back) is the top-left box.\n- Option b (right, bottom, front) is the bottom-right box.\n- Option c (left, bottom, back): the bottom-left box has its **front** side grey, not its back side. No small box has left, bottom and back sides grey.\n- Option d (top, front) is the top-middle box.\nSo, option c is not a part of the large box.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Six cubes are joined to make the block below. There is a dot on every corner of every cube. (Where corners meet, there is only one dot.)\n\nHow many dots are hidden?",
      fig: iso([[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0]], { s: 34, dots: true, colour: "#f8fafc" }),
      options: ["4", "5", "8", "6"], answer: 3,
      solution: "First count all the dots. The block is 3 cubes long, 2 cubes deep and 1 cube high.\n- Along the length there are 4 rows of corners, along the depth 3, and along the height 2.\n- Total dots = 4 × 3 × 2 = 24.\nNow count the dots we can see: 12 on the top face, and 6 more on the bottom edges of the front and right faces.\nVisible dots = 12 + 6 = 18.\nHidden dots = 24 − 18 = 6 (they are on the bottom of the block, at the back and on the left).",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "The solids below follow a pattern. What will come in place of A and B?",
      fig: row([solid("cone", "#fca5a5", 52), solid("cube", "#93c5fd", 52), solid("sphere", "#86efac", 52), solid("sphere", "#fcd34d", 52), solid("cone", "#c4b5fd", 52), solid("cube", "#fdba74", 52), "<b style='font-size:22px'>A</b>", solid("sphere", "#93c5fd", 52), solid("cone", "#86efac", 52), "<b style='font-size:22px'>B</b>"], 4),
      options: [row(["A =", solid("sphere", "#e2e8f0", 40), "B =", solid("cube", "#e2e8f0", 40)], 4), row(["A =", solid("cone", "#e2e8f0", 40), "B =", solid("cube", "#e2e8f0", 40)], 4), row(["A =", solid("sphere", "#e2e8f0", 40), "B =", solid("sphere", "#e2e8f0", 40)], 4), row(["A =", solid("cube", "#e2e8f0", 40), "B =", solid("cone", "#e2e8f0", 40)], 4)], optHtml: true, answer: 0,
      solution: "The colours change every time, so look only at the shapes.\nThe shapes repeat in groups of four: cone, cube, sphere, sphere.\n- Positions 1–4: cone, cube, sphere, sphere\n- Positions 5–8: cone, cube, **A**, sphere → A is the first sphere of the group.\n- Positions 9–10: cone, **B** → B is a cube.\nSo, A = sphere and B = cube.",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "Find the odd one out.",
      options: [box(row([solid("cylinder", "#93c5fd", 56), flat("circle", "#93c5fd", 38)], 4)), box(row([solid("prism", "#fcd34d", 56), flat("triangle", "#fcd34d", 38)], 4)), box(row([solid("pyramid", "#fca5a5", 56), flat("squareX", "#fca5a5", 38)], 4)), box(row([solid("cuboid", "#86efac", 56), flat("square", "#86efac", 38)], 4))], optHtml: true, answer: 1,
      solution: "In each box, check what the flat shape shows about the solid.\n- a: a standing cylinder seen from the top is a circle.\n- c: a square pyramid seen from the top is a square with lines from the corners to the tip in the middle.\n- d: a tall cuboid with a square top seen from the top is a square.\n- b: the prism is lying on its side. From the top we see a **rectangle**, not a triangle (the triangle is what we see from the front).\nSo, in a, c and d the flat shape is the top view of the solid, but not in b.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "If the solid below is seen from the direction of the arrow (from its right side), what will it look like?\n\nNote: you cannot turn the question or option pictures.",
      fig: row([iso(ch2Side, { s: 26, colour: "#f8fafc" }), "<b style='font-size:30px'>←</b>"], 10),
      options: [grid(views(ch2Side).right, 22), grid([[W, null], [W, W], [W, W]], 22), grid(views(ch2Side).front, 22), grid(views(ch2Side).top, 22)], optHtml: true, answer: 0,
      solution: "From the right side we see two columns: the front of the solid is on our **left** and the back is on our right.\n- Left column (front row of cubes): the bottom cube and the cube on top of it at the right end → 2 cubes high.\n- Right column (back row): the tall stack of 3 cubes.\nSo the view has 2 squares on the left and 3 squares on the right.\nOption b is turned left to right, option c is the view from the front and option d is the view from the top.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "How many edges of the solid below have dots of the **same colour** at both ends?",
      fig: dottedPrism([RD, RD, GN, BL, RD, GN, RD, GN, GN, BL]),
      options: ["3", "5", "4", "6"], answer: 1,
      solution: "The solid has 15 edges: 5 on the front face, 5 on the back face and 5 joining the front to the back. Check each group.\n- Front face: red–red (top to right), red–green, green–blue, blue–red, red–red (left to top) → 2 edges\n- Back face: green–red, red–green, green–green, green–blue, blue–green → 1 edge\n- Front to back: red–green, red–red, green–green, blue–green, red–blue → 2 edges\nTotal = 2 + 1 + 2 = 5 edges.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Which of the options can be made by putting the three pieces below together?\n\nNote: the pieces can be moved, but **not** turned.",
      fig: row([wall(["#", "#", "#"], "#fca5a5"), "<b style='font-size:20px'>+</b>", wall([".#", "##"], "#93c5fd"), "<b style='font-size:20px'>+</b>", wall(["#", "#"], "#86efac")], 10),
      options: [wall(["##..", "#.##", "####"]), wall(["...#", "##.#", "####"]), wall(["#...", "#.##", "####"]), wall(["#...", "###.", "####"])], optHtml: true, answer: 2,
      solution: "The pieces have 3 + 3 + 2 = 8 cubes, and every option has 8 cubes, so we must check the shapes.\n- The tall piece (3 cubes) needs a column 3 cubes high. Only the left column of each option is 3 high, so it goes there.\n- The L piece needs two cubes side by side with one more cube above the **right** one.\n- The 2-cube piece needs a column 2 cubes high.\nIn option c: tall piece in column 1; L piece on the bottom of columns 2 and 3 with the cube above column 3; 2-cube piece in column 4. Everything fits.\nIn options a, b and d, after placing the tall piece the cubes left over cannot be split into the L piece and the 2-cube piece.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "A and B play a tennis game of 7 sets. All 7 sets are played, no set ends in a draw, and the player who wins more sets wins the game.\n- A won sets 1 and 2.\n- B won every set whose number is a multiple of 3.\n- A did not win set 4, and set 5 was won by the player who won set 4.\n- A won set 7.\n\nWho won the tennis game?",
      options: ["A", "The game ended in a tie", "B", "Cannot be determined"], answer: 2,
      solution: "Fill in the winner of each set.\n- Sets 1 and 2: A\n- Sets 3 and 6 (multiples of 3): B\n- Set 4: not A, so B. Set 5: the same player as set 4, so B.\n- Set 7: A\nA won sets 1, 2 and 7 = 3 sets. B won sets 3, 4, 5 and 6 = 4 sets.\nSo, B won the game.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Add the number of **edges** of a triangular prism and the number of **corners** of a square pyramid.\n\nWhat is the total?",
      fig: row([solid("prism", "#fcd34d", 64), solid("pyramid", "#fca5a5", 64)], 24),
      options: ["12", "13", "15", "14"], answer: 3,
      solution: "- A triangular prism has two triangle faces. Each triangle has 3 edges (3 + 3 = 6), and 3 more edges join the two triangles. Edges = 9.\n- A square pyramid has 4 corners around its square base and 1 corner at the tip. Corners = 5.\nTotal = 9 + 5 = 14.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "I am a solid. I have 5 faces, 8 edges and 5 corners.\n\nWhich solid am I?",
      options: ["Triangular prism", "Cube", "Square pyramid", "Cone"], answer: 2,
      solution: "Check each solid.\n- Triangular prism: 5 faces, 9 edges, 6 corners. The faces match, but the edges and corners do not.\n- Cube: 6 faces, 12 edges, 8 corners.\n- Square pyramid: 1 square face and 4 triangle faces = 5 faces; 4 edges on the base and 4 going up to the tip = 8 edges; 4 corners on the base and 1 at the tip = 5 corners.\n- Cone: 1 flat face and 1 curved surface, 1 curved edge and 1 corner.\nSo, I am a square pyramid.",
    },
  ],

  3: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Riya shows a number on the abacus below. She wants to change it to show **529**. She can add beads and take beads away.\n\nWhat is the smallest number of beads she must move (add or take away) in all?",
      fig: abacus([3, 5, 7]),
      options: ["7", "172", "1", "4"], answer: 0,
      solution: "The abacus shows 3 hundreds, 5 tens and 7 ones, that is 357.\nCompare each rod with 529:\n- Hundreds: 3 → 5, so add 2 beads.\n- Tens: 5 → 2, so take away 3 beads.\n- Ones: 7 → 9, so add 2 beads.\nBeads moved = 2 + 3 + 2 = 7.\n(172 is the difference 529 − 357, and 1 is only the change in the total number of beads; neither is the number of beads moved.)",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "Each term follows the same rule. What will come in place of “?”",
      fig: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${seriesTerm([null, 455, null], nb(445) + nb(465))}${seriesTerm([null, 450, null], nb(440) + nb(460))}${seriesTerm([402, null, null], nb(412) + nb(422))}${seriesTerm([null, null, 439], "<b style='font-size:20px;margin:0 30px'>?</b>")}</div>`,
      options: [nb(437) + nb(438), nb(419) + nb(429), nb(429) + nb(419), nb(449) + nb(459)], optHtml: true, answer: 1,
      solution: "In each term the three boxes hold numbers that go up by the **same step**, and the missing numbers are written in order after the arrow.\n- 445, 455, 465: the step is 10. 440, 450, 460: the step is 10. 402, 412, 422: the step is 10.\nIn the last term 439 is in the third box, so the two numbers before it are 439 − 20 = 419 and 439 − 10 = 429.\nSo, 419 and 429 (in this order).",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Each shape has a digit in it.\n\nWhat is the **largest** 3-digit number that can be made using only the digits in shapes that have **more than 3 corners**? Each digit can be used only once.",
      fig: `<div>${[[`<span class="htri"><svg viewBox="0 0 40 36"><polygon points="20,2 38,34 2,34" fill="#fff" stroke="#1f2340" stroke-width="2.5"/></svg><b>5</b></span>`, pent(2), circ(6)], [pent(8), circ(1), `<span class="htri"><svg viewBox="0 0 40 36"><polygon points="20,2 38,34 2,34" fill="#fff" stroke="#1f2340" stroke-width="2.5"/></svg><b>7</b></span>`], [`<span class="hsq">3</span>`, `<span class="htri"><svg viewBox="0 0 40 36"><polygon points="20,2 38,34 2,34" fill="#fff" stroke="#1f2340" stroke-width="2.5"/></svg><b>9</b></span>`, circ(4)]].map((r) => `<div style="display:flex;gap:10px;margin:3px 0">${r.join("")}</div>`).join("")}</div>`,
      options: ["964", "823", "873", "832"], answer: 3,
      solution: "Count the corners of each shape.\n- Triangles have 3 corners and circles have none, so their digits cannot be used.\n- Pentagons have 5 corners and the square has 4 corners. Their digits are 2, 8 (pentagons) and 3 (square).\nThe largest number from 2, 8 and 3 puts the biggest digit first: 8, then 3, then 2.\nSo, the answer is 832.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Sam has the numbers below. First he cancels all the numbers **less than 432** and all the numbers **greater than 567**. Then he cancels every number left whose **ones digit is odd**.\n\n451, 430, 568, 411, 392, 517, 534, 578, 420, 526, 566, 616, 571, 436, 498, 545\n\nHow many numbers are left?",
      options: ["4", "5", "6", "8"], answer: 1,
      solution: "Work in steps.\nStep 1: Cancel the numbers less than 432 (430, 411, 392, 420).\nStep 2: Cancel the numbers greater than 567 (568, 578, 616, 571).\nLeft: 451, 517, 534, 526, 566, 436, 498, 545 (8 numbers).\nStep 3: Cancel the numbers with an odd ones digit: 451, 517 and 545.\nLeft: 534, 526, 566, 436, 498.\nSo, 5 numbers are left.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "Each term follows the same rule. What will come in place of “?”",
      fig: `<div style="display:grid;grid-template-columns:auto auto auto;gap:4px 10px;align-items:center;justify-content:center">${[[[4, 7, 9, 6], 1, "97, 67, 47"], [[1, 3, 2, 5], 0, "51, 31, 21"], [[3, 7, 9, 0], 3, "90, 70, 30"], [[9, 5, 6, 8], 3, "?"]].map(([d, t, o]) => `${cornerBox(d as [number, number, number, number], t as number)}<b>➜</b><span style="border:1.5px solid #1f2340;padding:3px 10px;font-weight:800;min-width:96px;text-align:center">${o}</span>`).join("")}</div>`,
      options: ["58, 68, 98", "89, 86, 85", "98, 68, 58", "98, 58, 68"], answer: 2,
      solution: "Look at the first term: the pointer is on 7, and the numbers are 97, 67 and 47.\n- The digit the pointer is on is the **ones** digit of all three numbers.\n- Each of the other three digits is used as a tens digit.\n- The numbers are written from the largest to the smallest.\nCheck: second term 51, 31, 21 (pointer on 1); third term 90, 70, 30 (pointer on 0).\nLast term: the pointer is on 8, and the other digits are 9, 5 and 6. The numbers are 98, 58 and 68, written from largest to smallest: 98, 68, 58.",
    },
    {
      for: 6, skill: "ALGORITHMIC",
      stem: "From row 1 remove all the **even** numbers. From row 2 remove all the numbers **less than 4**. From row 3 remove all the numbers **greater than 5** and also the number 1.\n\nWhich row has the most numbers left?",
      fig: table(["", "", "", "", "", "", "", "", ""], [["Row 1", "8", "4", "1", "7", "2", "6", "9", "3"], ["Row 2", "5", "2", "7", "0", "3", "1", "6", "9"], ["Row 3", "4", "6", "8", "9", "5", "1", "6", "2"]]).replace(/<tr><th>.*?<\/tr>/, ""),
      options: ["Rows 1 and 2 have the same number left", "Row 1", "Row 2", "Row 3"], answer: 0,
      solution: "Follow the rule for each row.\n- Row 1: remove 8, 4, 2, 6 → left 1, 7, 9, 3 = 4 numbers\n- Row 2: remove 2, 0, 3, 1 → left 5, 7, 6, 9 = 4 numbers\n- Row 3: remove 6, 8, 9, 6 and 1 → left 4, 5, 2 = 3 numbers\nRows 1 and 2 both have 4 numbers left, more than row 3.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Look at the snakes-and-ladders board. If you climb a ladder and land on a snake's head at its top, you slide down that snake straight away.\n\nWhich ladder helps you the **most**?",
      fig: snakesBoard([[3, 12, "#ef4444"], [5, 22, "#2563eb"], [7, 18, "#16a34a"], [14, 26, "#1f2340"]], [[22, 3, "#f59e0b"], [26, 13, "#a855f7"], [29, 17, "#84cc16"]]),
      options: ["Black", "Blue", "Red", "Green"], answer: 3,
      solution: "Find where each ladder really leaves you, then count the steps gained.\n- Red: 3 → 12. No snake at 12. Gain = 12 − 3 = 9 steps.\n- Blue: 5 → 22, but a snake's head is at 22 and takes you down to 3. You end 2 steps **behind** where you started.\n- Green: 7 → 18. No snake at 18. Gain = 18 − 7 = 11 steps.\n- Black: 14 → 26, but the snake at 26 takes you down to 13. You end 1 step behind where you started.\nThe blue ladder is the longest, but the green ladder helps the most.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "In the picture below, what is the greatest number of dots that can be joined by drawing **one** straight line?",
      fig: dotsFig(),
      options: ["6", "4", "5", "7"], answer: 0,
      solution: "Check rows, columns and slanting lines.\n- Each row and each column has only 4 dots.\n- The slanting line from the bottom-left corner to the top-right corner passes through 6 dots.\n[fig:1]\n- The slanting line the other way (top-left to bottom-right) passes through only 5 dots, because one dot is missing.\nSo, the greatest number is 6.",
      sfigs: [dotsFig([[0, 0], [5, 5]])],
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "A rabbit moves along the path from START to END. In each jump it moves forward **3 blocks** (so it lands on the 3rd, 6th, 9th … block). It picks up the item only on **every 2nd** block it lands on.\n\nWhich of these items does the rabbit **not** pick up?",
      fig: rabbitPath(ch3Items),
      options: [shape("triangle", { fill: true, size: 34 }), shape("square", { fill: true, size: 34 }), shape("pentagon", { fill: true, size: 34 }), shape("diamond", { fill: true, size: 34 })], optHtml: true, answer: 2,
      solution: "Number the blocks 1 to 24 along the path (the path turns at the end of each row).\n- The rabbit lands on blocks 3, 6, 9, 12, 15, 18, 21 and 24.\n- It picks up on every 2nd landing: the 2nd, 4th, 6th and 8th landings, which are blocks 6, 12, 18 and 24.\n[fig:1]\nBlock 6 has the triangle, block 12 the square, block 18 the diamond and block 24 the star. The pentagon is on block 9: the rabbit lands there but does not pick it up.",
      sfigs: [rabbitPath(ch3Items, [6, 12, 18, 24])],
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "36 coins are put in stacks so that each stack has **2 more** coins than the stack before it. The last stack has 11 coins, and no coins are left over.\n\nHow many stacks are there?",
      options: ["4", "5", "7", "6"], answer: 3,
      solution: "Work backwards from the last stack: each stack before it has 2 coins fewer.\n- Stacks: 11, 9, 7, 5, 3, 1\n- Add as we go: 11, 20, 27, 32, 35, 36\nWe reach 36 coins with the stack of 1 coin, after 6 stacks.\nSo, there are 6 stacks.",
    },
    {
      for: "P", skill: "ALGORITHMIC",
      stem: "My 4-digit code uses the digits 2, 4, 6 and 8, each exactly once.\n1. The last digit is 2.\n2. 8 and 6 are not next to each other.\n3. The first digit is larger than the second digit.\n4. The first two digits add up to 10.\n\nWhat is my code?",
      options: ["8462", "4682", "6482", "6842"], answer: 2,
      solution: "The code is _ _ _ 2, and the first three digits are 4, 6 and 8 in some order.\nList the orders and check clues 2 and 3:\n- 4 6 8, 4 8 6, 6 8 4, 8 6 4: 8 and 6 are next to each other – not allowed.\n- 6 4 8: 6 > 4 ✓   8 4 6: 8 > 4 ✓\nClue 4: 6 + 4 = 10 ✓, but 8 + 4 = 12 ✗.\nSo, the code is 6482.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "I am a 3-digit number between 400 and 500.\n- My hundreds digit is 2 more than my ones digit.\n- My tens digit is the sum of my other two digits.\n\nWho am I?",
      options: ["426", "462", "442", "642"], answer: 1,
      solution: "- Between 400 and 500, so the hundreds digit is 4.\n- The hundreds digit is 2 more than the ones digit, so the ones digit is 4 − 2 = 2.\n- The tens digit is 4 + 2 = 6.\nSo, the number is 462.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "The numbers 506, 560, 605, 650 and 556 are arranged from the smallest to the largest.\n\nWhich number is in the **middle**?",
      options: ["556", "506", "605", "560"], answer: 3,
      solution: "Compare the hundreds digits first, then the tens, then the ones.\n- Hundreds digit 5: 506, 560, 556. Tens digits 0, 6, 5 → 506, 556, 560\n- Hundreds digit 6: 605, 650 → 605, 650\nOrder: 506, 556, 560, 605, 650.\nThe middle (3rd) number is 560.",
    },
  ],
  4: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Jars A, B, C and D together have 16 balls. Each ball has a number from 1 to 4 on it, and **each number appears exactly 4 times**. Jar D is covered.\n\nWhat is the sum of the numbers on the balls in Jar D?",
      fig: row([jar("Jar A", [1, 1, 2, 4]), jar("Jar B", [3, 1, 2]), jar("Jar C", [4, 4, 2]), jar("Jar D", [], true)], 16),
      options: ["12", "14", "18", "16"], answer: 3,
      solution: "Step 1: Count the balls in Jar D.\n- Jars A, B and C have 4 + 3 + 3 = 10 balls.\n- So, Jar D has 16 − 10 = 6 balls.\nStep 2: Find the numbers in Jar D. Each number must appear 4 times.\n- 1 appears 3 times (2 in A, 1 in B), so one 1 is in Jar D.\n- 2 appears 3 times (A, B, C), so one 2 is in Jar D.\n- 3 appears once (B), so three 3s are in Jar D.\n- 4 appears 3 times (1 in A, 2 in C), so one 4 is in Jar D.\nCheck: 1 + 1 + 3 + 1 = 6 balls ✓\nStep 3: Sum = 1 + 2 + 3 + 3 + 3 + 4 = 16.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "Each shape has three digits. In each shape, remove the **smallest** digit and make the **largest 2-digit number** from the two digits left.\n\nThe numbers of which two shapes have the **least** difference?",
      fig: row([digitShape("circle", "4, 8, 6"), digitShape("pentagon", "3, 9, 1"), digitShape("triangle", "7, 2, 8"), digitShape("square", "5, 9, 2")], 16),
      options: [pairOpt("pentagon", "square"), pairOpt("circle", "triangle"), pairOpt("circle", "pentagon"), pairOpt("triangle", "square")], optHtml: true, answer: 1,
      solution: "Remove the smallest digit, then put the larger digit in the tens place.\n- Circle: 4, 8, 6 → remove 4 → 86\n- Pentagon: 3, 9, 1 → remove 1 → 93\n- Triangle: 7, 2, 8 → remove 2 → 87\n- Square: 5, 9, 2 → remove 2 → 95\nDifferences: 87 − 86 = 1, 95 − 93 = 2, 93 − 86 = 7, 95 − 87 = 8.\nThe least difference is 1, between the circle and the triangle.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A, B, C and D have some money (in rupees): A = 40, B = 120, C = 170 and D = 70.\n\nB and C give some of their money to A and D so that all four end up with the **same** amount. How much money do B and C give **in all**?",
      options: ["60", "70", "90", "130"], answer: 2,
      solution: "Step 1: Find the equal share.\n- Total = 40 + 120 + 170 + 70 = 400 rupees\n- Each person should have 400 ÷ 4 = 100 rupees.\nStep 2: Find who gives and who gets.\n- B gives 120 − 100 = 20 and C gives 170 − 100 = 70.\n- A gets 100 − 40 = 60 and D gets 100 − 70 = 30.\nCheck: 20 + 70 = 90 = 60 + 30 ✓\nSo, B and C give 90 rupees in all.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Starting from the left end of a row, there are 4 kites, then 3 umbrellas, then 2 balls, then 5 bottles and then 3 caps.\n\nRiya takes away **all the umbrellas** and closes the gap. Which item is now **10th from the right** end?",
      fig: lineLR,
      options: ["Ball", "Umbrella", "Kite", "Bottle"], answer: 0,
      solution: "After the umbrellas are taken away, the row from left to right is: 4 kites, 2 balls, 5 bottles, 3 caps.\nCount from the right end:\n- Caps: 1st to 3rd\n- Bottles: 4th to 8th\n- Balls: 9th and 10th\nSo, the 10th item from the right is a ball.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "Rahul (a boy) has as many brothers as sisters. Each of his sisters has **twice** as many brothers as sisters.\n\nHow many children are there in Rahul's family?",
      options: ["5", "6", "8", "7"], answer: 3,
      solution: "Try the choices.\n- Suppose there are 4 boys and 3 girls (7 children).\n- Rahul has 3 brothers and 3 sisters: the same number ✓\n- Each sister has 4 brothers and 2 sisters: 4 is twice 2 ✓\nCheck the others: with 3 boys and 2 girls, a sister has 3 brothers and 1 sister ✗; with 4 boys and 4 girls, Rahul has 3 brothers but 4 sisters ✗.\nSo, there are 7 children.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "The boxes below have some candies. Candies can be **moved** from one box to another. No candy is added or taken away.\n\nWhat is the **smallest** number of candies that must be moved so that each box has exactly 3 candies?",
      fig: row([candyBox(5, "Box 1"), candyBox(1, "Box 2"), candyBox(4, "Box 3"), candyBox(2, "Box 4")], 14),
      options: ["2", "4", "3", "6"], answer: 2,
      solution: "Total candies = 5 + 1 + 4 + 2 = 12, and 12 = 4 × 3, so each box can have 3.\n- Box 1 has 2 extra and Box 3 has 1 extra: 3 extra candies.\n- Box 2 needs 2 and Box 4 needs 1: 3 candies are needed.\nMove 2 candies from Box 1 to Box 2 and 1 candy from Box 3 to Box 4.\nSo, the smallest number of candies to move is 3.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "A frog starts at 0 on a number line. In each jump it moves **5 steps forward** but then slips back **3 steps**.\n\nIn which jump does the frog reach 21 for the first time?",
      options: ["9", "8", "10", "11"], answer: 0,
      solution: "After each full jump (5 forward, 3 back) the frog is 2 steps further on.\n- After 8 full jumps it is at 8 × 2 = 16.\n- In the 9th jump it moves 5 steps forward from 16 and reaches 21 before slipping back.\nSo, the frog reaches 21 in the 9th jump. (Dividing 21 by 2 gives the wrong answer, because the frog reaches 21 before it slips.)",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "X, Y and Z start a game with 100 points each. After each round, the winner takes 10 points from **each** of the other two players. They played 6 rounds. X won 3 rounds, Y won 2 rounds and Z won 1 round. (No round ends in a draw.)\n\nWhat is the difference between the **highest** and the **lowest** final scores?",
      options: ["30", "60", "40", "50"], answer: 1,
      solution: "In a round, the winner gets 10 + 10 = 20 points and each of the others loses 10.\n- X: wins 3 rounds (+60), loses 3 rounds (−30) → 100 + 60 − 30 = 130\n- Y: wins 2 rounds (+40), loses 4 rounds (−40) → 100 + 40 − 40 = 100\n- Z: wins 1 round (+20), loses 5 rounds (−50) → 100 + 20 − 50 = 70\nCheck: 130 + 100 + 70 = 300, the same total they started with ✓\nDifference = 130 − 70 = 60.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Which number will you **never** get if you add two **different** two-digit numbers?",
      options: ["21", "197", "198", "120"], answer: 2,
      solution: "- The largest sum: the two largest different two-digit numbers, 99 + 98 = 197.\n- The smallest sum: 10 + 11 = 21.\nSo, every sum is between 21 and 197. 120 is possible (for example 60 + 60 is not allowed, but 59 + 61 = 120).\n198 is more than 197 (it needs 99 + 99, which are not different), so we can never get it.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A and B play a game. In each round, the winner gets **3 points** and the loser loses **1 point**. They start with 10 points each and play 6 rounds. (No round ends in a draw.) At the end A has 20 points.\n\nHow many points does B have?",
      options: ["10", "14", "16", "12"], answer: 3,
      solution: "Try the number of rounds A won.\n- Each win changes A's score by +3 and each loss by −1.\n- If A won 4 rounds and lost 2: 10 + 12 − 2 = 20 ✓ (3 wins gives 10 + 9 − 3 = 16; 5 wins gives 10 + 15 − 1 = 24.)\nSo, B won 2 rounds and lost 4.\nB's score = 10 + 2 × 3 − 4 × 1 = 10 + 6 − 4 = 12.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Three glasses A, B and C each have 8 cups of water.\n1. Half of the water in A is poured into C.\n2. Half of the water in C is poured into B.\n3. Half of the water in B is poured into A.\n\nWhich glass has the most water now?",
      options: ["A", "B", "C", "B and C have the same"], answer: 0,
      solution: "Keep track of each glass after every step.\n- Start: A = 8, B = 8, C = 8\n- Step 1: A gives 4 to C → A = 4, B = 8, C = 12\n- Step 2: C gives 6 to B → A = 4, B = 14, C = 6\n- Step 3: B gives 7 to A → A = 11, B = 7, C = 6\nSo, glass A has the most water.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "The pictograph shows the number of apples a shop sold in five days.\n\nOn which **two** days together were exactly **36** apples sold?",
      fig: picto([["Monday", 3.5], ["Tuesday", 5], ["Wednesday", 4], ["Thursday", 2.5], ["Friday", 4.5]]),
      options: ["Monday and Friday", "Tuesday and Wednesday", "Wednesday and Friday", "Tuesday and Thursday"], answer: 1,
      solution: "Each whole apple stands for 4 apples and each half apple for 2.\n- Monday: 3 × 4 + 2 = 14\n- Tuesday: 5 × 4 = 20\n- Wednesday: 4 × 4 = 16\n- Thursday: 2 × 4 + 2 = 10\n- Friday: 4 × 4 + 2 = 18\nCheck the choices: 14 + 18 = 32, 20 + 16 = 36 ✓, 16 + 18 = 34, 20 + 10 = 30.\nSo, Tuesday and Wednesday.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Asha buys 3 pencils at ₹7 each and 2 erasers at ₹5 each. She pays with a ₹50 note. The shopkeeper gives her the change using the **fewest** coins. He has ₹10, ₹5, ₹2 and ₹1 coins.\n\nHow many coins does Asha get?",
      options: ["4", "3", "5", "19"], answer: 0,
      solution: "Step 1: Cost = 3 × 7 + 2 × 5 = 21 + 10 = ₹31\nStep 2: Change = 50 − 31 = ₹19\nStep 3: Use the biggest coins first.\n- ₹10 → 9 left\n- ₹5 → 4 left\n- ₹2 + ₹2 → 0 left\nCoins = 10, 5, 2, 2, so Asha gets 4 coins.",
    },
  ],
  5: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Below is the top part of a grid. Which option will complete the grid so that **all** the grey boxes together form a **square**?",
      fig: `<div style="text-align:center">${cg(["ooooo", "o####", "o####"], 24)}<div style="font-weight:800;font-size:22px">?</div></div>`,
      options: [cg(["o####", "o####", "o####"], 16), cg(["o####", "o##o#", "ooooo"], 16), cg(["o####", "o####", "ooooo"], 16), cg(["####o", "o####", "ooooo"], 16)], optHtml: true, answer: 2,
      solution: "The grey part at the top is 4 boxes wide and 2 boxes tall. A square must be as tall as it is wide, so we need 2 more full rows of 4 grey boxes, exactly under the grey boxes, and nothing more.\n- Option a adds 3 rows: 5 tall and 4 wide, not a square.\n- Option b has a white box in the middle, so the grey part has a hole.\n- Option d's first row is shifted one box to the left, so the sides are not straight.\n- Option c adds exactly 2 rows of 4: the grey part is 4 by 4, a square.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "How many rectangles are there in the figure below?\n\nNote: count squares as rectangles too.",
      fig: stripFig(),
      options: ["4", "7", "12", "10"], answer: 3,
      solution: "Count the rectangles by how many small parts they use.\n- 1 part: 4 rectangles\n- 2 parts side by side: 3 rectangles (parts 1–2, 2–3, 3–4)\n- 3 parts: 2 rectangles (parts 1–3, 2–4)\n- 4 parts: 1 rectangle (the whole figure)\nTotal = 4 + 3 + 2 + 1 = 10.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "The sheet is folded along the red dotted line so that Part A lies on top of Part B.\n\nWhich shape lands exactly on the **same** shape?",
      fig: foldSheet([["circle", "triangle", "star", "square"], ["square", "star", "star", "circle"], ["triangle", "circle", "triangle", "circle"]]),
      options: ["Circle", "Star", "Square", "Triangle"], answer: 1,
      solution: "When the sheet is folded, the first column lands on the last column, and the second column lands on the third column, in the same row.\n- Row 1: circle on square, triangle on star ✗\n- Row 2: square on circle, star on star ✓\n- Row 3: triangle on circle, circle on triangle ✗\nOnly the star lands on a star.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Which of these shapes can **never** give a 4-sided figure when it is folded **once** into two equal halves?",
      options: [ex(pentPts), ex(hexPts), ex("32,6 60,56 4,56"), ex("16,12 48,12 60,52 4,52")], optHtml: true, answer: 2,
      solution: "Fold each shape along a line that cuts it into two equal halves and count the sides of the folded shape.\n- Pentagon: fold from the top corner to the middle of the bottom side → 4 sides.\n- Hexagon: fold from one corner to the opposite corner → 4 sides.\n- Trapezium: fold down the middle → 4 sides.\n- Triangle (all sides equal): every fold that makes equal halves goes from a corner to the middle of the opposite side, and the folded shape is always a triangle with 3 sides.\nSo, the triangle can never give a 4-sided figure.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "In each term, 2 more boxes are added in the same way. In which term will the boxes **first** form a complete square?",
      fig: row([1, 2, 3, 4].map((n) => `<div style="text-align:center">${buildTerm(n)}<br><b>Term ${n}</b></div>`), 18),
      options: ["4", "6", "16", "8"], answer: 3,
      solution: "Look at how the boxes are added.\n- Each term has 2 more boxes: 2, 4, 6, 8, …, so term n has 2 × n boxes.\n- The boxes fill columns 4 boxes tall: up the first column, down the second column, and so on.\nA column is 4 boxes tall, so the first complete square has 4 columns: 4 × 4 = 16 boxes.\n2 × 8 = 16, so the square is first formed in term 8.\n(Term 2 has 4 boxes, but they are in one tall column, which is not a square.)",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "The orange corner pieces must make a square frame with the green bars. A piece can only take **right turns** (a quarter turn clockwise each time).\n\nHow many right turns are needed in **all** to fit the four corner pieces at P, Q, R and S?",
      fig: frameFig,
      options: ["5", "3", "4", "6"], answer: 0,
      solution: "In the frame, each corner piece must have its two arms pointing along the frame.\n- P (top left) must point right and down. It points up and right: 1 right turn.\n- Q (top right) must point left and down. It points right and down: 1 right turn.\n- R (bottom right) must point left and up. It points right and up: 3 right turns (right turns move an arm right → down → left → up).\n- S (bottom left) must point right and up. It already does: 0 turns.\nTotal = 1 + 1 + 3 + 0 = 5 right turns.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Which of the following shapes is **not** hidden in the figure below?",
      fig: hidFig,
      options: [hOpt(`<polygon points="4,4 52,4 28,28"/>`), hOpt(`<circle cx="28" cy="28" r="22"/><line x1="12.4" y1="12.4" x2="43.6" y2="43.6"/><line x1="43.6" y1="12.4" x2="12.4" y2="43.6"/>`), hOpt(`<circle cx="28" cy="28" r="22"/><line x1="6" y1="28" x2="50" y2="28"/><line x1="28" y1="6" x2="28" y2="50"/>`), hOpt(`<rect x="4" y="4" width="48" height="48"/><line x1="4" y1="52" x2="52" y2="4"/>`)], optHtml: true, answer: 2,
      solution: "Look for each option in the figure.\n- Option a: the top side of the square and the two half-diagonals make this triangle.\n- Option b: the circle with the two diagonals crossing it.\n- Option d: the big square with one diagonal.\n- Option c needs a line going **across** the circle from left to right. The figure has an up-down line only outside the circle and no left-right line at all.\nSo, option c is not hidden.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "What will come in place of “?”\n\nNote: you cannot turn the pieces.",
      fig: `<div style="display:grid;grid-template-columns:auto 24px auto 24px auto;gap:6px 4px;align-items:center;justify-items:center;font-weight:800;font-size:20px">${cg(["###", "#..", "#.."], 18)}<span>+</span>${cg(["##", "##"], 18)}<span>=</span>${cg(["###", "###", "###"], 18)}${cg(["###", "##.", "#.."], 18)}<span>+</span><span>?</span><span>=</span>${cg(["###", "###", "###"], 18)}</div>`,
      options: [cg(["#.", "##"], 18), cg([".#", "##"], 18), cg(["##", ".#"], 18), cg(["##", "#."], 18)], optHtml: true, answer: 1,
      solution: "In the first line, the piece fills exactly the empty part to complete a 3 by 3 square.\nIn the second line the empty part is: the right box of the middle row and the two right boxes of the bottom row.\n- So the missing piece has 1 box on the right in its top row, and 2 boxes in its bottom row.\n- Option a is the mirror image, and options c and d are turned. Pieces cannot be turned.\nSo, option b is the answer.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Which piece will complete the square grid below?\n\nNote: you cannot turn the grid or the pieces.",
      fig: cg(["oooo", "oo..", "o...", "ooo."], 24),
      options: [cg(["##.", "###", "#.."], 18), cg([".#.", "###", "..#"], 18), cg([".##", "###", "..#"], 18), cg(["..#", "###", ".##"], 18)], optHtml: true, answer: 2,
      solution: "Look at the gap in the grid row by row.\n- Row 2: the last 2 boxes are missing.\n- Row 3: the last 3 boxes are missing.\n- Row 4: only the last box is missing.\nSo the piece is: top row 2 boxes on the right, middle row 3 boxes, bottom row 1 box on the right. That is option c.\n- Option a is its mirror image, option d is the piece turned upside down, and option b has only 1 box in its top row.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "The figure below is made of different blocks. Which block appears the **most** number of times?",
      fig: blocksFig(),
      options: [blockOpt("L"), blockOpt("tri"), blockOpt("bar"), "All of them appear the same number of times"], optHtml: true, answer: 0,
      solution: "Count each block (blocks can be turned).\n- L-shaped block: 4 times\n[fig:1]\n- Triangle: 3 times\n- Long rectangle: 3 times\n(There are also 2 small squares.)\nSo, the L-shaped block appears the most.",
      sfigs: [blocksFig("L")],
    },
    {
      for: 11, skill: "ABSTRACT",
      stem: "How many times is Image X present in the grid below?\n\nNote: Image X cannot be turned.",
      fig: row([pixFig(), pixX], 30),
      options: ["3", "4", "5", "7"], answer: 1,
      solution: "Image X is a 2 by 2 block: black at the top left and bottom right, white at the top right and bottom left.\nCheck every 2 by 2 block of the grid. It appears 4 times:\n[fig:1]\nThere are also 3 blocks with black at the top **right** and bottom **left**. That is Image X turned, so they do not count.\nSo, Image X is present 4 times.",
      sfigs: [pixFig([[0, 1], [1, 3], [2, 1], [3, 4]])],
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "A coach must make 3 teams of two players from six friends A, B, C, D, E and F. Each player is in exactly one team.\n- A cannot team up with B, C or D.\n- B cannot team up with D or F.\n- C cannot team up with F.\n\nWhich of these can be one of the teams?",
      options: ["C and E", "E and F", "B and F", "C and D"], answer: 3,
      solution: "A can only team up with E or F.\n- B and F: not allowed (rule 2).\n- E and F: then A has no partner left (B, C and D are not allowed). ✗\n- C and E: then A must team up with F, leaving B and D, who cannot be together. ✗\n- C and D: then A can team up with F, and B with E. All rules are kept ✓\nSo, C and D can be a team.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "How many squares of **any size** are there in the grid below?",
      fig: cg(["ooo", "ooo", "ooo"], 30),
      options: ["14", "9", "10", "13"], answer: 0,
      solution: "Count the squares by size.\n- 1 by 1 squares: 9\n- 2 by 2 squares: 4 (top left, top right, bottom left, bottom right)\n- 3 by 3 square: 1 (the whole grid)\nTotal = 9 + 4 + 1 = 14.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A square sheet is folded in half from left to right, and then in half again from top to bottom. A hole is punched as shown (not on a fold).\n\nHow many holes will there be when the sheet is opened?",
      fig: punch,
      options: ["1", "4", "2", "8"], answer: 1,
      solution: "After two folds, the small square has 4 layers of paper.\n- One punch goes through all 4 layers, so it makes 4 holes.\n- The hole is not on a fold, so the holes do not join together.\nWhen opened, there is one hole in each quarter of the sheet: 4 holes.",
    },
  ],
  6: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "How many 3-digit numbers can you make using only the digits 0, 4 and 5, if **exactly two** of the three digits are the same?",
      options: ["6", "12", "9", "15"], answer: 1,
      solution: "The hundreds digit cannot be 0, so it is 4 or 5. List the numbers in order.\n- Starting with 4: 400, 404, 440, 445, 454, 455 (6 numbers)\n- Starting with 5: 500, 505, 544, 545, 550, 554 (6 numbers)\n(444 and 555 are not counted because all three digits are the same, and 450, 405 are not counted because all three are different.)\nTotal = 6 + 6 = 12.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "In each number below, the **units** digit is moved to the **hundreds** place (for example, 314 becomes 431).\n\n314, 616, 511, 127, 814, 915, 118, 714, 263, 405\n\nHow many of the new numbers are **more than 300 but less than 600**?",
      options: ["4", "5", "6", "7"], answer: 2,
      solution: "Step 1: Move the units digit to the front:\n431, 661, 151, 712, 481, 591, 811, 471, 326, 540\nStep 2: Keep the numbers between 300 and 600:\n431, 481, 591, 471, 326, 540\nSo, 6 numbers.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "3-digit numbers are made using three of the digits 0, 4, 7 and 2. No digit is repeated within a number.\n\nWhat is the difference between the **second largest** and the **second smallest** of these numbers?",
      options: ["516", "536", "538", "533"], answer: 3,
      solution: "Largest numbers: start with the biggest digits.\n- Largest = 742, second largest = 740\nSmallest numbers: the hundreds digit cannot be 0, so start with 2, then use 0.\n- Smallest = 204, second smallest = 207\nDifference = 740 − 207 = 533.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "Find the odd one out.\n\nNote: It is not related to the number of letters, vowels or consonants in the words.",
      options: ["Forty-five tens and six ones", "Four hundreds and fifty-six ones", "Three hundreds, fifteen tens and six ones", "Four hundreds, five tens and sixteen ones"], answer: 3,
      solution: "Find the number each option stands for.\n- Option a: 45 tens = 450, and 6 ones → 456\n- Option b: 400 + 56 = 456\n- Option c: 300 + 15 tens (150) + 6 = 456\n- Option d: 400 + 50 + 16 = 466\nOptions a, b and c are all 456; option d is 466.\nSo, option d is the odd one out.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "In a 3-digit number:\n- the units digit is **3 times** the hundreds digit, and\n- the tens digit is the **sum** of the hundreds digit and the units digit.\n\nWhat is the **largest** such number?",
      options: ["143", "286", "268", "396"], answer: 1,
      solution: "Try the hundreds digit from 1 upwards.\n- Hundreds 1: units = 3, tens = 1 + 3 = 4 → 143\n- Hundreds 2: units = 6, tens = 2 + 6 = 8 → 286\n- Hundreds 3: units = 9, tens = 3 + 9 = 12, which is not a single digit ✗\nSo, the largest such number is 286. (396 does not work: 3 × 3 = 9 is right for the units, but the tens should be 12.)",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "The hundreds and units digits of a 3-digit number are swapped. The new number is **297 more** than the original number.\n\nWhich of these can be the original number?",
      options: ["316", "254", "613", "147"], answer: 0,
      solution: "Swap the first and last digits of each option and compare.\n- 254 → 452: 452 − 254 = 198\n- 613 → 316: the new number is smaller.\n- 316 → 613: 613 − 316 = 297 ✓\n- 147 → 741: 741 − 147 = 594\nSo, the original number can be 316.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Three friends remember Shreya's score.\n- Nishit: more than 240 but less than 300.\n- Nitigya: more than 270 but less than 330.\n- Riya: the units digit is 5 and the tens digit is even.\n\nIf all three remember correctly, what is Shreya's score?",
      options: ["265", "275", "285", "295"], answer: 2,
      solution: "- Nishit and Nitigya are both right, so the score is more than 270 and less than 300.\n- The units digit is 5: 275, 285 or 295.\n- The tens digit is even: 7 and 9 are odd, 8 is even.\nSo, Shreya's score is 285. (265 is not more than 270.)",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Lalit has 4 marbles and 3 boxes for hundreds, tens and units. He puts **all 4** marbles in the boxes to show a number. The picture shows 220.\n\nHow many of the numbers he can show are **3-digit numbers**?",
      fig: marbleBoxes(2, 2, 0),
      options: ["9", "10", "12", "15"], answer: 1,
      solution: "A 3-digit number needs at least 1 marble in the Hundreds box. List by the hundreds digit:\n- Hundreds 4: 400 (1 number)\n- Hundreds 3: 310, 301 (2 numbers)\n- Hundreds 2: 220, 211, 202 (3 numbers)\n- Hundreds 1: 130, 121, 112, 103 (4 numbers)\nTotal = 1 + 2 + 3 + 4 = 10.\n(Numbers like 40 or 13 have no marble in the Hundreds box, so they are not 3-digit numbers.)",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "In a 3-digit number, the **hundreds** digit tells how many 0s the number has, and the **tens** digit tells how many 1s the number has.\n\nWhat is the number?",
      options: ["100", "210", "200", "201"], answer: 2,
      solution: "Check each option.\n- 100: two 0s, but the hundreds digit is 1 ✗\n- 200: two 0s and the hundreds digit is 2 ✓; no 1s and the tens digit is 0 ✓\n- 210: one 0, but the hundreds digit is 2 ✗\n- 201: one 0, but the hundreds digit is 2 ✗\nSo, the number is 200.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "P and Q are 3-digit numbers. In each of them, **all three digits are different**.\n\nWhich of these can **never** be the difference P − Q?",
      options: ["885", "880", "850", "890"], answer: 3,
      solution: "The difference is greatest when P is as large as possible and Q is as small as possible.\n- Largest P with different digits: 987\n- Smallest Q with different digits: 102\n- Greatest difference = 987 − 102 = 885\n890 is more than 885, so it can never be the difference. (880 = 982 − 102 and 850 = 952 − 102 are possible.)",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "Every row follows the same rule. What will come in place of A and B?",
      fig: `<div style="display:inline-flex;flex-direction:column;align-items:flex-start">${numRow([1, 2, 3, 1, 2], [3, 5, 4, 3])}${numRow([2, 1, 1, 3, 0], [3, 2, 4, 3])}${numRow([0, 3, 2, 2, 2], [3, 5, 4, 4])}${numRow([2, 4, "B", 3, 1], [6, "A", 5, 4])}</div>`,
      options: [`A = 6, B = ${blk(2)}`, `A = 5, B = ${blk(2)}`, `A = 6, B = ${blk(3)}`, `A = 7, B = ${blk(3)}`], optHtml: true, answer: 0,
      solution: "The number in each box is the total of the small blocks just to its **left** and just to its **right**.\nCheck row 1: 3 = 1 + 2, 5 = 2 + 3, 4 = 3 + 1, 3 = 1 + 2 ✓\nLast row, working from the right:\n- 5 has 3 blocks on its right, so B = 5 − 3 = 2 blocks.\n- A has 4 blocks on its left and B (2 blocks) on its right, so A = 4 + 2 = 6.\nCheck: 6 = 2 + 4 ✓ and 4 = 3 + 1 ✓",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "All the 3-digit numbers whose digits add up to 5 are written from the smallest to the largest.\n\nWhich number is **4th** in the list?",
      options: ["131", "122", "140", "203"], answer: 0,
      solution: "Start with the smallest hundreds digit, 1. The other two digits must add up to 4.\n- Tens 0, units 4: 104 (1st)\n- Tens 1, units 3: 113 (2nd)\n- Tens 2, units 2: 122 (3rd)\n- Tens 3, units 1: 131 (4th)\nSo, the 4th number is 131.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many numbers between 300 and 400 have digits that add up to 6?",
      options: ["3", "5", "4", "6"], answer: 2,
      solution: "The hundreds digit is 3, so the tens and units digits add up to 6 − 3 = 3.\n- 0 + 3 → 303\n- 1 + 2 → 312\n- 2 + 1 → 321\n- 3 + 0 → 330\nSo, there are 4 such numbers.",
    },
  ],
  7: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "A class at the museum must be split into groups of 6 with no one left over. The same class must **also** be split into groups of 8 with no one left over.\n\nHow many students can be in the class?\n\nNote: the number in the option is the number of students in that class.",
      options: ["36", "42", "32", "48"], answer: 3,
      solution: "The number must be in the 6 times table **and** in the 8 times table.\n- 36 = 6 × 6, but 36 ÷ 8 leaves 4 ✗\n- 42 = 6 × 7, but 42 ÷ 8 leaves 2 ✗\n- 48 = 6 × 8 and 48 = 8 × 6 ✓\n- 32 = 8 × 4, but 32 ÷ 6 leaves 2 ✗\nSo, the class can have 48 students.",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "What will come in place of “?” in the series?",
      fig: row([ring(1, 1), ring(3, 3), ring(6, 6), ring(10, 10), `<b style="font-size:30px">?</b>`], 12),
      options: [ring(14, 14), ring(15, 15, true), ring(15, 15), ring(16, 16)], optHtml: true, answer: 2,
      solution: "Two things change in the series.\n- The numbers go up by 2, then 3, then 4: 1, 3, 6, 10. The next number is 10 + 5 = 15.\n- The number of black circles is the same as the number in the middle, and the shading starts at the top circle and goes **clockwise** (to the right).\nSo, the next term has 15 in the middle and 15 black circles going clockwise from the top: only the circle just to the left of the top stays white. That is option c.\n(Option b goes anticlockwise, so its white circle is just to the right of the top.)",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "I have some sweets. If I put 3, 4 or 6 sweets in a pack, 2 sweets are left over each time. If I put 5 sweets in a pack, none are left over.\n\nWhat is the **smallest** number of sweets I can have? (I make more than one pack.)",
      options: ["26", "50", "38", "110"], answer: 1,
      solution: "With 5 in a pack none are left, so the number is in the 5 times table: 10, 15, 20, 25, 30, 35, 40, 45, 50, …\n2 are left with packs of 3, 4 and 6, so (number − 2) must be in the 3, 4 and 6 times tables. The smallest such numbers are 12, 24, 36, 48, …, so the number is 14, 26, 38, 50, …\nThe smallest number in both lists is 50.\nCheck: 50 = 16 × 3 + 2 = 12 × 4 + 2 = 8 × 6 + 2 = 10 × 5 ✓",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Which statements are needed to answer the question below?\n\nQuestion: Which number am I?\nStatement 1: I am a 2-digit number in the 9 times table.\nStatement 2: My two digits are the same.",
      options: ["Both statements 1 and 2 are needed", "Only statement 1 is needed", "Only statement 2 is needed", "It cannot be answered even with both statements"], answer: 0,
      solution: "- Statement 1 alone: 18, 27, 36, 45, 54, 63, 72, 81, 90, 99 are all possible. Not enough.\n- Statement 2 alone: 11, 22, 33, …, 99 are all possible. Not enough.\n- Both together: the only number in both lists is 99.\nSo, both statements are needed.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "PQ and RS are 2-digit numbers, and **RS is an even number**.\n\nHow many different values can RS have?",
      fig: `<div style="font-size:26px;font-weight:900">RS = 3 × PQ</div>`,
      options: ["11", "23", "12", "24"], answer: 2,
      solution: "Step 1: RS must be less than 100.\n- PQ is at least 10, and 3 × 33 = 99 but 3 × 34 = 102, so PQ can be 10 to 33.\nStep 2: RS = 3 × PQ is even only when PQ is even.\n- PQ = 10, 12, 14, …, 32\n- RS = 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96\nSo, RS can have 12 different values.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "Reema puts 3 × 4 cups in the first stack, 4 × 5 cups in the second stack and 5 × 6 cups in the third stack.\n\nIf the pattern continues, how many cups will she put in the **sixth** stack?",
      options: ["56", "63", "81", "72"], answer: 3,
      solution: "Both numbers go up by 1 in each stack.\n- 1st: 3 × 4 = 12\n- 2nd: 4 × 5 = 20\n- 3rd: 5 × 6 = 30\n- 4th: 6 × 7 = 42\n- 5th: 7 × 8 = 56\n- 6th: 8 × 9 = 72\nSo, the sixth stack has 72 cups.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "I have some toys. I take 3 times the number of toys and add 6 more. When I divide them equally into groups of 12, I get 5 groups.\n\nHow many toys do I have?",
      options: ["20", "18", "22", "54"], answer: 1,
      solution: "Work backwards.\n- 5 groups of 12 = 60 toys.\n- Before adding 6: 60 − 6 = 54.\n- 54 is 3 times my toys, so I have 54 ÷ 3 = 18 toys.\nCheck: 3 × 18 + 6 = 60 = 5 × 12 ✓",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "All the triangles follow the same pattern. What will come in place of “?”",
      fig: `<div style="display:grid;grid-template-columns:auto auto;border:2px solid #1f2340">${[[7, 4, 3, 16], [8, 3, 2, 18], [6, 5, 1, 25], [9, 6, 4, "?"]].map(([a, b, c, m]) => `<div style="border:1px solid #1f2340">${triCell(a as number, b as number, c as number, m)}</div>`).join("")}</div>`,
      options: ["30", "26", "42", "50"], answer: 0,
      solution: "Find the rule from the first triangle: 7 − 3 = 4, and 4 × 4 = 16.\nSo, the middle number = (top-left number − bottom number) × top-right number.\nCheck: (8 − 2) × 3 = 18 ✓ and (6 − 1) × 5 = 25 ✓\nLast triangle: (9 − 4) × 6 = 5 × 6 = 30.\n(9 × 6 − 4 = 50 works for none of the other triangles.)",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "What will come in place of “?”",
      fig: wheel(4, [[5, 6, 26], [3, 7, 17], [8, 2, 12], [9, 3, 23], [4, 4, 12], [7, 5, "?"]]),
      options: ["35", "39", "48", "31"], answer: 3,
      solution: "In each part, look at the two inner numbers, the outer number and the 4 in the centre.\n- 5 × 6 = 30, and 30 − 4 = 26\n- 3 × 7 = 21, and 21 − 4 = 17\n- 8 × 2 = 16, and 16 − 4 = 12\nSo, outer number = (product of the two inner numbers) − centre number.\nFor the last part: 7 × 5 = 35, and 35 − 4 = 31.",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "What will come in place of “?”",
      fig: `<div style="display:grid;grid-template-columns:auto auto auto;gap:6px 14px;align-items:center">${hashFig(2, 3, "#dc2626", "#7c3aed")}<b>➜</b>${bigNum(6, "#7c3aed")}${hashFig(4, 2, "#6b7280", "#16a34a")}<b>➜</b>${bigNum(8, "#6b7280")}${hashFig(3, 5, "#b45309", "#0ea5e9")}<b>➜</b><b style="font-size:30px">?</b></div>`,
      options: [bigNum(15, "#0ea5e9"), bigNum(15, "#b45309"), bigNum(8, "#0ea5e9"), bigNum(8, "#b45309")], optHtml: true, answer: 0,
      solution: "- The number is the number of up-down lines × the number of across lines: 2 × 3 = 6 and 4 × 2 = 8.\n- The number is written in the colour of the lines there are **more** of: 3 purple lines > 2 red lines, so 6 is purple; 4 grey lines > 2 green lines, so 8 is grey.\nLast figure: 3 brown up-down lines and 5 blue across lines.\n- Number = 3 × 5 = 15\n- There are more blue lines, so 15 is blue.\nSo, option a.",
    },
    {
      for: "P", skill: "ALGORITHMIC",
      stem: "Four rods A, B, C and D are placed at different levels as shown.\n- Rod A moves 1 level down.\n- Rod B moves 2 levels down.\n- Rod C moves 2 levels up.\n- Rod D moves 1 level down.\n\nHow many levels are common to **all four** rods now?",
      fig: rods([["A", 2, 5], ["B", 4, 6], ["C", 1, 3], ["D", 3, 6]]),
      options: ["0", "2", "1", "3"], answer: 1,
      solution: "Write the levels of each rod before and after it moves.\n- A: levels 2 to 5 → 1 down → levels 1 to 4\n- B: levels 4 to 6 → 2 down → levels 2 to 4\n- C: levels 1 to 3 → 2 up → levels 3 to 5\n- D: levels 3 to 6 → 1 down → levels 2 to 5\nLevels shared by all four: 3 and 4.\nSo, 2 levels are common.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "36 children come to a party. Each table seats 5 children. Every child must get a seat.\n\nWhat is the **smallest** number of tables needed?",
      options: ["6", "7", "8", "9"], answer: 2,
      solution: "- 7 tables seat 7 × 5 = 35 children, so 1 child is still standing.\n- One more table is needed for that child.\nSo, the smallest number of tables is 7 + 1 = 8.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "A box of chocolates has 4 rows with 6 chocolates in each row. Meena buys 3 boxes. She eats 6 chocolates and shares the rest equally among 6 friends.\n\nHow many chocolates does each friend get?",
      options: ["10", "11", "12", "13"], answer: 1,
      solution: "Step 1: One box = 4 × 6 = 24 chocolates.\nStep 2: Three boxes = 3 × 24 = 72 chocolates.\nStep 3: After eating 6: 72 − 6 = 66 chocolates.\nStep 4: Each friend gets 66 ÷ 6 = 11 chocolates.",
    },
  ],
  8: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "A piece of paper was folded **once** into two equal halves, and the folded paper looks like the shape below.\n\nWhat was the shape of the paper before the fold?",
      fig: QUARTER,
      options: [CIRC, SEMI, EIGHTH, arcShape("M10,80 L10,10 H80 V80 Z")], optHtml: true, answer: 1,
      solution: "The folded shape is a quarter of a circle. One fold makes the shape half as big, so the paper was **two** quarter circles joined together.\n- Two quarter circles joined along a straight edge make a semicircle.\n- A circle folded once gives a semicircle, not a quarter circle (it needs 2 folds).\nSo, the paper was a semicircle (option b).",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "The alphabet is split into two equal halves: A to M and N to Z. The second half is then written **backwards**, from Z to N.\n\nWhich letter of the backwards half is in the same position as J in the first half?",
      options: ["W", "V", "P", "Q"], answer: 3,
      solution: "Step 1: Find the position of J in the first half.\n- A(1), B(2), C(3), D(4), E(5), F(6), G(7), H(8), I(9), J(10). J is 10th.\nStep 2: Write the second half backwards and count to 10.\n- Z(1), Y(2), X(3), W(4), V(5), U(6), T(7), S(8), R(9), Q(10)\nSo, the letter is Q. (W is 10th only if the second half is written forwards.)",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A, B and C each have to cover 24 m.\n- A has covered half the distance.\n- B has covered half of what A has covered.\n- C has covered half of the distance B **still has to cover**.\n\nHow much **more** distance does C still have to cover than A?",
      options: ["3 m", "6 m", "9 m", "12 m"], answer: 0,
      solution: "Find what each person has covered and what is left.\n- A: half of 24 = 12 m covered, 24 − 12 = 12 m left.\n- B: half of 12 = 6 m covered, 24 − 6 = 18 m left.\n- C: half of 18 = 9 m covered, 24 − 9 = 15 m left.\nC still has 15 m and A has 12 m to cover.\nDifference = 15 − 12 = 3 m.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Fill in the blank.\n\nHalf of (double of 9) + Double of (half of 10) − Half of 14 = ____",
      options: ["10", "14", "12", "16"], answer: 2,
      solution: "Work out the brackets first.\n- Double of 9 = 18, and half of 18 = 9\n- Half of 10 = 5, and double of 5 = 10\n- Half of 14 = 7\nSo, 9 + 10 − 7 = 12.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "‘#’ means half of 10, ‘$’ means double of #, and ‘&’ means one less than half of $.\n\nWhich of these gives **7**?",
      options: ["$ − # + &", "# + & − 2", "$ − &", "# + $ − &"], answer: 1,
      solution: "Step 1: Find the value of each symbol, in order.\n- # = half of 10 = 5\n- $ = double of # = double of 5 = 10\n- & = one less than half of $ = 5 − 1 = 4\nStep 2: Check each option.\n- Option a: 10 − 5 + 4 = 9\n- Option b: 5 + 4 − 2 = 7 ✓\n- Option c: 10 − 4 = 6\n- Option d: 5 + 10 − 4 = 11",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "A round paper is cut into **8 equal slices**, like a pizza. Riya joins some slices to make a semicircle. Tom joins some of the other slices to make a quarter circle.\n\nHow many slices are left?",
      options: ["2", "3", "4", "6"], answer: 0,
      solution: "- A semicircle is half of the circle: half of 8 = 4 slices.\n- A quarter circle is half of a semicircle: half of 4 = 2 slices.\n- Slices used = 4 + 2 = 6.\nSlices left = 8 − 6 = 2.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Three circular sheets A, B and C have different sizes. Each fold folds the sheet into two equal halves.\n- Sheet A is folded to get a quarter circle.\n- Sheet B is folded to get a semicircle.\n- Sheet C is folded to get one-eighth of a circle.\n\nWhich sheet needs the **most** folds?",
      options: ["A", "B", "C", "All of them need the same number of folds"], answer: 2,
      solution: "The size of the sheet does not matter. Each fold halves the shape.\n- 1 fold: circle → semicircle (B needs 1 fold)\n- 2 folds: semicircle → quarter circle (A needs 2 folds)\n- 3 folds: quarter circle → one-eighth circle (C needs 3 folds)\nSo, sheet C needs the most folds.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "On this cube:\n- the bottom face has the sum of the top and front numbers,\n- the back face has double the number on the right face, and\n- the left face has the sum of the bottom and right numbers.\n\nWhat is the sum of the numbers on the three faces you **cannot** see?",
      fig: cube3("3", "2", "1"),
      options: ["11", "12", "14", "13"], answer: 3,
      solution: "From the picture: top = 3, front = 2, right = 1. The faces we cannot see are the bottom, back and left.\n- Bottom = top + front = 3 + 2 = 5\n- Back = double of right = 2 × 1 = 2\n- Left = bottom + right = 5 + 1 = 6\nSum = 5 + 2 + 6 = 13.",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "Three friends play a game on the staircase. A friend stands on a step and wins if the numbers in the column under that step add up to **half** or **double** of his or her age.\n\nOn which step can **no one** win?",
      fig: row([staircase([["E", [2, 7, 4, 6, 5]], ["D", [3, 8, 6, 5]], ["C", [4, 9, 5]], ["B", [5, 7]], ["A", [6]]]), kid("Ron", 6, "#ef4444"), kid("Nia", 9, "#3b82f6"), kid("Tina", 12, "#facc15")], 8),
      options: ["Step A", "Step B", "Step D", "Step E"], answer: 2,
      solution: "Winning sums:\n- Ron (6): half = 3, double = 12\n- Nia (9): half is not a whole number, double = 18\n- Tina (12): half = 6, double = 24\nNow add each column:\n- A: 6 → half of Tina's age ✓\n- B: 5 + 7 = 12 → double of Ron's age ✓\n- C: 4 + 9 + 5 = 18 → double of Nia's age ✓\n- D: 3 + 8 + 6 + 5 = 22 ✗\n- E: 2 + 7 + 4 + 6 + 5 = 24 → double of Tina's age ✓\nSo, no one can win on step D.",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "What will come in place of “?”",
      fig: `<div style="font-weight:800;font-size:20px;line-height:1.8">2_3_8 → 4_5_4<br>5_4_6 → 7_7_3<br>6_7_10 → ?</div>`,
      options: ["8_14_5", "8_13_5", "7_13_5", "8_13_20"], answer: 1,
      solution: "Compare each number with the one below it.\n- 1st number: add 2 (2 → 4, 5 → 7)\n- 2nd number: double it, then take away 1 (3 → 5, 4 → 7)\n- 3rd number: half of it (8 → 4, 6 → 3)\nSo, 6_7_10 → 8_13_5.",
    },
    {
      for: "P", skill: "ALGORITHMIC",
      stem: "Sam removes **three** digits from SET A so that the sum of the removed digits is equal to the sum of the digits left.\n\nWhich of these 3-digit numbers can **not** be made using the digits left (each digit used once)?",
      fig: setA([1, 2, 3, 4, 5, 7]),
      options: ["254", "713", "137", "451"], answer: 3,
      solution: "Step 1: Total = 1 + 2 + 3 + 4 + 5 + 7 = 22. Each group must add up to 22 ÷ 2 = 11.\nStep 2: Find three digits that add up to 11:\n- 1 + 3 + 7 = 11 (the digits left are 2, 4, 5)\n- 2 + 4 + 5 = 11 (the digits left are 1, 3, 7)\nSo the digits left are either 2, 4, 5 or 1, 3, 7.\n- 254 uses 2, 4, 5 ✓; 713 and 137 use 1, 3, 7 ✓\n- 451 uses 4 and 5 from one group and 1 from the other ✗\nSo, 451 cannot be made.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Riya has some stickers. She gives half of them to Tom. Then she gives half of the stickers left to Sara. Now Riya has 6 stickers.\n\nHow many stickers did Riya have at the start?",
      options: ["24", "12", "18", "36"], answer: 0,
      solution: "Work backwards.\n- After giving half to Sara, 6 are left. So before that she had 6 × 2 = 12.\n- After giving half to Tom, 12 were left. So at the start she had 12 × 2 = 24.\nCheck: 24 → 12 → 6 ✓",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A pizza is cut into 8 equal slices. Asha eats a **quarter** of the pizza. Ravi eats **half** of the slices that are left.\n\nHow many slices are left now?",
      options: ["2", "4", "5", "3"], answer: 3,
      solution: "- A quarter of 8 slices = 2 slices. Asha eats 2, so 8 − 2 = 6 are left.\n- Ravi eats half of 6 = 3 slices.\n- Slices left = 6 − 3 = 3.",
    },
  ],
  9: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "In a 3-digit number:\n- the tens digit is **twice** the hundreds digit, and\n- the units digit is the **difference** between the tens digit and the hundreds digit.\n\nWhat is the **largest** possible sum of the digits?",
      options: ["16", "12", "18", "21"], answer: 0,
      solution: "The tens digit is twice the hundreds digit, so (hundreds, tens) can be (1, 2), (2, 4), (3, 6) or (4, 8).\nThe units digit is tens − hundreds:\n- 1, 2 → 1 → 121, sum 4\n- 2, 4 → 2 → 242, sum 8\n- 3, 6 → 3 → 363, sum 12\n- 4, 8 → 4 → 484, sum 16\nSo, the largest possible sum is 16. (21 comes from 489, but there the units digit is not 8 − 4.)",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Two numbers, each **less than 10**, multiply to give 36.\n\nWhich of these is **definitely** true?",
      options: ["Their sum is 13", "Their sum is 12", "Both numbers are even", "Their sum is more than 11"], answer: 3,
      solution: "List the pairs of numbers less than 10 that multiply to 36:\n- 4 × 9 = 36 (sum 13)\n- 6 × 6 = 36 (sum 12)\n(2 × 18 and 3 × 12 are not allowed, because 18 and 12 are not less than 10.)\nCheck the options:\n- Sum is 13 or sum is 12: each is true for only one pair.\n- Both even: not true for 4 and 9.\n- Sum more than 11: 13 and 12 are both more than 11 ✓",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Look at the figure below.\n\nX = (the **smallest** 3-digit number made using different digits that are inside exactly **two** shapes) + (the **largest** digit that is inside only **one circle** and no other shape)\n\nWhat is the value of X?",
      fig: vennFig,
      options: ["273", "275", "277", "291"], answer: 0,
      solution: "Step 1: Find the digits that are inside exactly two shapes.\n- 6 (rectangle and circle), 9 (circle and triangle), 8 (triangle and rectangle), 2 (rectangle and circle)\n- Smallest 3-digit number using different digits from 6, 9, 8, 2: 268\nStep 2: Find the digits inside only one circle.\n- 4 (left circle only) and 5 (right circle only). The largest is 5.\n- 9 is in a circle, but it is also in the triangle, so it does not count.\nX = 268 + 5 = 273.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Add the **largest** 2-digit number and the **smallest** 3-digit number that has all different digits. Then take away the **smallest** 2-digit number whose two digits are the same.\n\nWhat do you get?",
      options: ["178", "188", "190", "200"], answer: 2,
      solution: "- Largest 2-digit number = 99\n- Smallest 3-digit number with all different digits = 102 (100 and 101 repeat digits)\n- Smallest 2-digit number with both digits the same = 11\nSo, 99 + 102 − 11 = 201 − 11 = 190.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "“X” is the difference between two **different** 3-digit numbers (the larger number minus the smaller number).\n\nWhich of these is **definitely not** true about X?",
      options: ["X can be a 1-digit number", "X can be 900", "X can have all its digits the same", "None of the above"], answer: 1,
      solution: "Check each option.\n- a: 101 − 100 = 1, a 1-digit number. Possible.\n- b: The largest difference is 999 − 100 = 899. 900 is more than 899, so it is not possible.\n- c: 655 − 100 = 555. Possible.\nSo, option b is definitely not true.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "The digits of each option are rearranged to make the **smallest** possible 3-digit number.\n\nWhich option gives the **largest** number after rearranging?",
      options: ["803", "571", "640", "925"], answer: 2,
      solution: "The smallest 3-digit number uses the smallest digit that is not 0 first, then 0 if there is one.\n- 803 → 308\n- 571 → 157\n- 640 → 406\n- 925 → 259\nThe largest of 308, 157, 406 and 259 is 406, from option c.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Asha, Bina and Chetan take turns, always in the order Asha → Bina → Chetan → Asha …, picking **one** needle each time from a box until it is empty. Who picks the last needle?\n\nStatement 1: There are 301 needles in the box.\nStatement 2: Bina picks the first needle.\n\nWhich statements are enough to answer the question?",
      options: ["Only statement 1", "Only statement 2", "The question cannot be answered even with both statements", "Both statements 1 and 2 together"], answer: 3,
      solution: "- Statement 1 alone: 301 = 3 × 100 + 1, so after 100 full rounds 1 needle is left, and the person who started picks it. But we do not know who started.\n- Statement 2 alone: we know who starts, but not how many needles there are.\n- Both together: the order is Bina → Chetan → Asha. After 100 rounds, the last needle goes to the first person, Bina.\nSo, both statements are needed.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Find the next term in the series:\n\n205, 216, 238, 271, 282, 304, 337, ____",
      options: ["346", "359", "348", "370"], answer: 2,
      solution: "Find the jumps between the terms.\n- 205 → 216: +11\n- 216 → 238: +22\n- 238 → 271: +33\n- 271 → 282: +11, 282 → 304: +22, 304 → 337: +33\nThe jumps repeat +11, +22, +33. The next jump is +11.\n337 + 11 = 348.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Raj's phone password is a 3-digit number.\n- The first digit is not 0.\n- The second digit is 3 times the first digit.\n- The third digit is 1 less than the second digit.\n\nWhat is the **sum** of all the passwords that follow these rules?",
      options: ["530", "795", "663", "897"], answer: 1,
      solution: "Try the first digit from 1 upwards.\n- 1: second = 3, third = 2 → 132\n- 2: second = 6, third = 5 → 265\n- 3: second = 9, third = 8 → 398\n- 4: second = 12, not a digit ✗\nSum = 132 + 265 + 398 = 795.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "There are 450 students in a school. 210 play cricket, 180 play football and 60 play **both** games.\n\nHow many students play **neither** game?",
      options: ["60", "180", "240", "120"], answer: 3,
      solution: "Step 1: Students who play only cricket = 210 − 60 = 150\nStep 2: Students who play only football = 180 − 60 = 120\nStep 3: Students who play at least one game = 150 + 120 + 60 = 330\nStep 4: Students who play neither = 450 − 330 = 120.",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "What will come in place of “?”",
      fig: `<div style="display:grid;grid-template-columns:auto auto auto;gap:8px 14px;align-items:center;font-weight:800">SQUARE<span>⟶</span>${wordShapes("SQUARE", "sq", 2, 4)}TRIANGLE<span>⟶</span>${wordShapes("TRIANGLE", "tri", 5, 3)}PENTAGON<span>⟶</span><b style="font-size:24px">?</b></div>`,
      options: [wordShapes("PENTAGON", "pent", 0, 5), wordShapes("PENTAGON", "pent", 3, 5), wordShapes("PENTAGON", "sq", 3, 5), wordShapes("PENTAGON", "pent", 2, 6)], optHtml: true, answer: 1,
      solution: "- The shape named by the word is drawn around some of its letters.\n- The number of letters inside shapes equals the number of sides of the shape: a square has 4 sides, so 4 letters; a triangle has 3 sides, so 3 letters.\n- The letters inside shapes are the **last** ones of the word: U A R E, and G L E.\nA pentagon has 5 sides, so the last 5 letters of PENTAGON (T A G O N) are drawn inside pentagons. That is option b.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "The same digit is missing from both boxes.\n\n4 ☐ 7 + 2 ☐ 6 = 693\n\nWhat is the missing digit?",
      options: ["4", "2", "3", "5"], answer: 0,
      solution: "- Units: 7 + 6 = 13. Write 3, carry 1.\n- Hundreds: 4 + 2 = 6 ✓ (so there is no carry from the tens).\n- Tens: ☐ + ☐ + 1 = 9, so ☐ + ☐ = 8 and ☐ = 4.\nCheck: 447 + 246 = 693 ✓",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Mohan reads 128 pages on Monday. On Tuesday he reads 47 pages **more** than on Monday. On Wednesday he reads 39 pages **fewer** than on Tuesday.\n\nHow many pages does he read in the three days?",
      options: ["400", "425", "478", "439"], answer: 3,
      solution: "- Monday: 128 pages\n- Tuesday: 128 + 47 = 175 pages\n- Wednesday: 175 − 39 = 136 pages\nTotal = 128 + 175 + 136 = 439 pages.",
    },
  ],
  10: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "The height bars show the heights of the five children, but not in the same order. Rahul is related to the red bar and Akshay to the blue bar.\n\nWhich colour is Riya related to?",
      fig: row([people([{ h: 62, c: "#a855f7", label: "Riya" }, { h: 48, c: "#64748b", label: "Rahul" }, { h: 80, c: "#ef4444", label: "Akshay" }, { h: 70, c: "#f472b6", label: "Meena" }, { h: 55, c: "#22c55e", label: "Tom" }], 52), bars([["#22c55e", 75], ["#9ca3af", 90], ["#ef4444", 60], ["#0ea5e9", 120], ["#facc15", 105]])], 24),
      options: ["Yellow", "Green", "Red", "Grey"], answer: 3,
      solution: "Rahul (the shortest child) is red, the shortest bar, and Akshay (the tallest) is blue, the tallest bar. So the bars go in the same order as the heights.\n- Children from tallest to shortest: Akshay, Meena, Riya, Tom, Rahul\n- Bars from tallest to shortest: blue, yellow, grey, green, red\nRiya is 3rd tallest, so she is related to the 3rd tallest bar, grey.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "The pencil and the eraser are placed under a row of numbered boxes. Each box is 1 unit long.\n\nHow much **longer** is the pencil than the eraser?",
      fig: rulerFig(),
      options: ["4 units", "5 units", "3 units", "11 units"], answer: 2,
      solution: "Neither object starts at box 1, so count the boxes each one covers.\n- The pencil starts at box 3 and ends at box 9: boxes 3 to 9 = 7 units.\n- The eraser starts at box 2 and ends at box 5: boxes 2 to 5 = 4 units.\nDifference = 7 − 4 = 3 units.\n(Taking 9 − 5 = 4 is wrong, because the two objects start at different boxes.)",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A rope is 2 m long, a ribbon is 150 cm long, a thread is 95 cm long and a wire is 1 m 20 cm long.\n\nWhat is the difference between the lengths of the **longest** and the **shortest** of these?",
      options: ["105 cm", "50 cm", "95 cm", "115 cm"], answer: 0,
      solution: "Change all the lengths to centimetres (1 m = 100 cm).\n- Rope = 2 m = 200 cm\n- Ribbon = 150 cm\n- Thread = 95 cm\n- Wire = 1 m 20 cm = 120 cm\nLongest = rope (200 cm), shortest = thread (95 cm).\nDifference = 200 − 95 = 105 cm.",
    },
    {
      for: 4, skill: "ALGORITHMIC",
      stem: "When the girls below are arranged from the tallest to the shortest, Misha is **not** 1st, **not** 2nd and **not** last. In the picture, Misha is not standing at either end.\n\nWho is Misha?",
      fig: people([{ h: 66, c: "#f472b6", label: "1" }, { h: 80, c: "#a855f7", label: "2" }, { h: 58, c: "#38bdf8", label: "3" }, { h: 72, c: "#facc15", label: "4" }, { h: 50, c: "#f97316", label: "5" }], 52),
      options: ["1", "3", "4", "5"], answer: 1,
      solution: "Step 1: Arrange the girls from tallest to shortest: 2, 4, 1, 3, 5.\nStep 2: Misha is not 1st (girl 2), not 2nd (girl 4) and not last (girl 5). So Misha is girl 1 or girl 3.\nStep 3: Misha is not at either end of the picture, so she is not girl 1.\nSo, Misha is girl 3.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A row of kids is shown below.\n\nHow many kids are taller than **both** of their immediate neighbours?\n\nNote: the kids at the two ends have only one neighbour, so they do not count.",
      fig: people([50, 80, 62, 45, 48, 82, 75, 55, 66, 52].map((h, i) => ({ h, c: ["#f97316", "#38bdf8", "#facc15", "#22c55e", "#a855f7"][i % 5], label: String(i + 1) })), 34),
      options: ["4", "5", "3", "6"], answer: 2,
      solution: "Check each kid from 2 to 9 with the kid on each side.\n- Kid 2: taller than kid 1 and kid 3 ✓\n- Kid 3: shorter than kid 2 ✗\n- Kid 4: shorter than kids 3 and 5 ✗\n- Kid 5: shorter than kid 6 ✗\n- Kid 6: taller than kid 5 and kid 7 ✓\n- Kid 7: shorter than kid 6 ✗\n- Kid 8: shorter than kids 7 and 9 ✗\n- Kid 9: taller than kid 8 and kid 10 ✓\nSo, 3 kids (2, 6 and 9).",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "A man starts at point X. In each turn he jumps forward and is then dragged backward. Both distances grow by 1 foot every turn, as shown in the table.\n\nIn which turn does he first touch a pole that is **15 feet** away from X?",
      fig: table(["Turn", "Jumps forward", "Dragged backward"], [["1", "4 feet", "2 feet"], ["2", "5 feet", "3 feet"], ["3", "6 feet", "4 feet"], ["4", "7 feet", "5 feet"], ["5", "8 feet", "6 feet"]]),
      options: ["5", "4", "6", "7"], answer: 0,
      solution: "Track where he is after each forward jump and each drag.\n- Turn 1: 0 + 4 = 4, back 2 → 2\n- Turn 2: 2 + 5 = 7, back 3 → 4\n- Turn 3: 4 + 6 = 10, back 4 → 6\n- Turn 4: 6 + 7 = 13, back 5 → 8\n- Turn 5: 8 + 8 = 16, which is past 15 feet, so he touches the pole.\nSo, he touches the pole in turn 5.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Four girls stand on blocks. The number above each girl is the height of the **top of her head** from the floor, and the number in brackets under each block is the block's height (in cm).\n\nOn which block is the **tallest** girl standing?",
      fig: people([[60, 10, "20", "140", "#f472b6"], [57.5, 15, "30", "145", "#a855f7"], [55, 20, "40", "150", "#38bdf8"], [61.5, 7.5, "15", "138", "#facc15"]].map(([h, b, bl, n, c], i) => ({ h: h as number, block: b as number, c: c as string, note: n as string, label: `Block ${i + 1} (${bl} cm)` })), 112),
      options: ["Block 1", "Block 2", "Block 3", "Block 4"], answer: 3,
      solution: "A girl's own height = height of the top of her head − height of the block.\n- Block 1: 140 − 20 = 120 cm\n- Block 2: 145 − 30 = 115 cm\n- Block 3: 150 − 40 = 110 cm\n- Block 4: 138 − 15 = 123 cm\nThe girl on block 3 looks the tallest only because her block is the highest. The tallest girl (123 cm) is on block 4.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Look at the points on the number line. A line segment is named by any two of the letters (AB, AC, …).\n\nHow many of these segments are **exactly 1 unit longer** than some other segment?",
      fig: numLine([["A", -6], ["B", -3], ["C", 1], ["D", 4], ["E", 8]]),
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "Find the length of all 10 segments:\n- AB = 3, AC = 7, AD = 10, AE = 14\n- BC = 4, BD = 7, BE = 11\n- CD = 3, CE = 7, DE = 4\nThe lengths are 3, 4, 7, 10, 11 and 14. Look for a length that is 1 more than another length:\n- 4 = 3 + 1: BC and DE\n- 11 = 10 + 1: BE\n(7, 10 and 14 have no length 1 less than them.)\nSo, 3 segments: BC, DE and BE.",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "Four kids stand on blocks so that the tops of their heads are all at the **same level** (the dashed line).\n\nWhich option arranges the kids from the tallest to the shortest?",
      fig: people([{ h: 52, block: 30, c: "#f97316", blockLabel: "A" }, { h: 37, block: 45, c: "#38bdf8", blockLabel: "B" }, { h: 64, block: 18, c: "#22c55e", blockLabel: "C" }, { h: 44, block: 38, c: "#a855f7", blockLabel: "D" }], 56, true),
      options: ["B > D > A > C", "C > D > A > B", "A > C > D > B", "C > A > D > B"], answer: 3,
      solution: "All the heads are at the same level, so the kid on the **lowest** block must be the **tallest**, and the kid on the highest block must be the shortest.\n- Blocks from lowest to highest: C, A, D, B\nSo, from tallest to shortest: C > A > D > B.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A tower is (6 + 9) cm taller than a building. A pole is (4 + 8) cm shorter than the building. A flag is 5 cm taller than the pole.\n\nHow much taller is the tallest of the four than the shortest?",
      options: ["27 cm", "15 cm", "22 cm", "32 cm"], answer: 0,
      solution: "Compare everything with the pole.\n- Building = pole + 12 (because the pole is 4 + 8 = 12 cm shorter)\n- Tower = building + 15 = pole + 27\n- Flag = pole + 5\nOrder: tower > building > flag > pole.\nTallest − shortest = tower − pole = 27 cm.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "The strip below has 15 blocks. Cut it with **2 cuts** into three sections: one of 3 blocks, one of 5 blocks and one of 7 blocks (in any order).\n\nWhat is the **greatest** number of glasses that can be in one section?",
      fig: glassStrip("..GGG.GGG..G..G"),
      options: ["4", "5", "6", "7"], answer: 1,
      solution: "The 7-block section can hold the most glasses. Blocks 3 to 9 hold 6 glasses, but a 7-block section can only start at block 1, 4, 6 or 9 (the other two sections must fit in the rest of the strip).\n- Blocks 1–7: 4 glasses\n- Blocks 4–10: 5 glasses (3 blocks before it, 5 blocks after it) ✓\n- Blocks 6–12: 4 glasses\n- Blocks 9–15: 3 glasses\n[fig:1]\nA 5-block section can hold at most 4 glasses and a 3-block section at most 3, so the greatest number is 5.",
      sfigs: [glassStrip("..GGG.GGG..G..G", [3, 10])],
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "The blue ribbon is 6 cm long. The red ribbon is 3 times as long as the blue ribbon. The green ribbon is 4 cm shorter than the red ribbon.\n\nWhat is the total length of the three ribbons?",
      options: ["30 cm", "34 cm", "38 cm", "42 cm"], answer: 2,
      solution: "- Blue = 6 cm\n- Red = 3 × 6 = 18 cm\n- Green = 18 − 4 = 14 cm\nTotal = 6 + 18 + 14 = 38 cm.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A table is 8 of Riya's handspans long, or 6 of her father's handspans long. Riya's handspan is 12 cm.\n\nHow long is her father's handspan?",
      options: ["14 cm", "18 cm", "24 cm", "16 cm"], answer: 3,
      solution: "Step 1: Length of the table = 8 × 12 = 96 cm\nStep 2: The same 96 cm is 6 of the father's handspans.\nFather's handspan = 96 ÷ 6 = 16 cm.",
    },
  ],
  11: [
    {
      for: 1, skill: "PATTERN",
      stem: "Each term follows the same rule. What will come in place of “?”",
      fig: row([hang([[22, 20, 2], [48, 40, 4], [74, 64, 9]]), hang([[22, 64, 8], [48, 20, 1], [74, 40, 6]]), hang([[22, 40, 5], [48, 64, 7], [74, 20, 3]]), `<div style="width:96px;height:112px;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900">?</div>`].map((x) => `<div style="border:1.5px solid #1f2340;padding:2px">${x}</div>`), 8),
      options: [hang([[22, 20, 9], [48, 40, 5], [74, 64, 1]]), hang([[22, 40, 6], [48, 64, 7], [74, 20, 2]]), hang([[22, 20, 3], [48, 40, 4], [74, 64, 9]]), hang([[22, 64, 6], [48, 20, 2], [74, 40, 7]])], optHtml: true, answer: 1,
      solution: "Two things are true in every term.\n- The shortest string holds the smallest number and the longest string holds the largest number.\n- The three numbers add up to 15: 2 + 4 + 9, 8 + 1 + 6, 5 + 7 + 3.\nCheck the options:\n- a: 9 is on the shortest string ✗\n- b: 2 (shortest), 6 (middle), 7 (longest), and 2 + 6 + 7 = 15 ✓\n- c: the order is right, but 3 + 4 + 9 = 16 ✗\n- d: the sum is 15, but 6 is on the longest string and 7 on the middle one ✗",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "One blue square weighs the same as **two** black circles. Find the odd one out.",
      options: [sy("sc<cccc"), sy("ss>ccc"), sy("scc=cccc"), sy("ssc<ccccc")], optHtml: true, answer: 3,
      solution: "Change every square into 2 circles and count.\n- a: 1 square + 1 circle = 3 circles, and 3 < 4 ✓\n- b: 2 squares = 4 circles, and 4 > 3 ✓\n- c: 1 square + 2 circles = 4 circles, and 4 = 4 ✓\n- d: 2 squares + 1 circle = 5 circles, but 5 is **not** less than 5 ✗\nSo, option d is the odd one out.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "The three scales below are balanced using four types of balls A, B, C and D.\n\nWhich option correctly shows how their weights compare?",
      fig: row([scale(ball("A"), ball("B") + ball("C")), scale(ball("C") + ball("D"), ball("B") + ball("D") + ball("D")), scale(ball("D") + ball("D"), ball("C"))], 10),
      options: ["A > C > D > B", "C > A > B = D", "A > C > B = D", "A > B > C > D"], answer: 2,
      solution: "Use one scale at a time.\n- Scale 2: take one D off both sides. C balances B + D.\n- Scale 3: C balances D + D. So B + D = D + D, which means B weighs the same as D.\n- Scale 1: A balances B + C, so A is heavier than C.\n- C = D + D, so C is heavier than D (and B).\nSo, A > C > B = D.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "A pumpkin weighs 1 kg 250 g. A watermelon weighs 650 g more than the pumpkin. A musk melon weighs **half** as much as the watermelon.\n\nWhat is the total weight of the three fruits?",
      options: ["4 kg 100 g", "3 kg 150 g", "3 kg 950 g", "4 kg 150 g"], answer: 0,
      solution: "Change everything to grams (1 kg = 1000 g).\n- Pumpkin = 1 kg 250 g = 1250 g\n- Watermelon = 1250 + 650 = 1900 g\n- Musk melon = half of 1900 = 950 g\nTotal = 1250 + 1900 + 950 = 4100 g = 4 kg 100 g.",
    },
    {
      for: 5, skill: "ALGORITHMIC",
      stem: "A weighing machine can measure weights from 20 kg to 120 kg. Each group below is put on the machine **together**.\n\nWhich group can the machine **not** weigh?",
      options: ["Two suitcases of 9 kg each and a bag of 3 kg", "A boy of 30 kg and his father of 45 kg", "A man of 58 kg carrying a sack of 65 kg", "Four boxes of 6 kg each"], answer: 2,
      solution: "Add the weights in each group and check that the total is from 20 kg to 120 kg.\n- a: 9 + 9 + 3 = 21 kg ✓\n- b: 58 + 65 = 123 kg, more than 120 kg ✗\n- c: 30 + 45 = 75 kg ✓\n- d: 4 × 6 = 24 kg ✓\nSo, the machine cannot weigh group b.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A, B, C, D and E carry bags of different weights.\n- A's bag is heavier than everyone else's bag.\n- C's bag is heavier than B's bag but lighter than D's bag.\n- E's bag is heavier than C's bag but lighter than D's bag.\n\nWhose bag is the **third heaviest**?",
      options: ["E", "C", "D", "B"], answer: 0,
      solution: "- A is the heaviest.\n- From clue 2: D > C > B.\n- From clue 3: E is between D and C: D > E > C.\nPutting it together: A > D > E > C > B.\nThe third heaviest bag is E's.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Look at the two balanced scales. Choose the **incorrect** option.",
      fig: row([scale(SYM.o, SYM.t + SYM.t), scale(SYM.s, SYM.o + SYM.t)], 16),
      options: [sy("s=ttt"), sy("ss>oot"), sy("st=oo"), sy("oo<s")], optHtml: true, answer: 3,
      solution: "From the scales: 1 circle = 2 triangles, and 1 square = 1 circle + 1 triangle = 3 triangles.\nCount everything in triangles:\n- a: square = 3, three triangles = 3. Equal ✓\n- b: 2 squares = 6, 2 circles + 1 triangle = 5, and 6 > 5 ✓\n- c: square + triangle = 4, 2 circles = 4. Equal ✓\n- d: 2 circles = 4, square = 3. 4 is **not** less than 3 ✗\nSo, option d is incorrect.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "There are 4 balls of different weights. The heavier side of a scale goes down.\n\nWhich ball is the **heaviest**?",
      fig: row([scale(ball("", "#22c55e"), ball("", "#ef4444"), -1), scale(ball("", "#0ea5e9"), ball("", "#ef4444"), -1), scale(ball("", "#facc15"), ball("", "#0ea5e9"), 1)], 10),
      options: ["Blue ball", "Green ball", "Yellow ball", "Cannot be determined"], answer: 3,
      solution: "Read each scale.\n- Scale 1: green goes down, so Green > Red.\n- Scale 2: blue goes down, so Blue > Red.\n- Scale 3: blue goes down, so Blue > Yellow.\nBlue is heavier than red and yellow, and green is heavier than red. But green and blue were **never** compared, so we cannot tell which of them is heavier.\nSo, the heaviest ball cannot be determined.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "You have 27 balls. All weigh the same except one, which is a little heavier.\n\nUsing a balance scale, what is the **smallest** number of weighings that will always find the heavier ball?",
      options: ["4", "3", "5", "6"], answer: 1,
      solution: "Split the balls into **three** equal groups each time, not two.\n- Weighing 1: 9 balls against 9 balls. If one side goes down, the heavy ball is there; if they balance, it is in the 9 balls left out. Now we have 9 balls.\n- Weighing 2: 3 against 3 in the same way. Now we have 3 balls.\n- Weighing 3: 1 ball against 1 ball. The heavier one goes down; if they balance, it is the third ball.\nSo, 3 weighings are enough. (Splitting into halves, 13 and 13 or 14 and 13, needs more weighings.)",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A recipe needs 750 ml of milk. Milk is sold in 1-litre packets. Leena makes the recipe 6 times.\n\nHow many packets must she buy?",
      options: ["5", "4", "6", "7"], answer: 0,
      solution: "Step 1: Milk needed = 6 × 750 ml = 4500 ml.\nStep 2: 1 litre = 1000 ml, so 4 packets give only 4000 ml, which is not enough.\nStep 3: 5 packets give 5000 ml, which is enough (500 ml is left over).\nSo, she must buy 5 packets.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Sam moves from block 1 to block 15, only forward.\n- On a **white** block, he skips the next **two** blocks.\n- On a **black** block, he skips the next **one** block.\n- On a **grey** block, he moves to the next block (no skip).\n\nHow many black and white blocks does he skip in all?",
      fig: blocks11("WBGBWBBGWBGWBBW"),
      options: ["Black – 4, White – 2", "Black – 5, White – 2", "Black – 5, White – 1", "Black – 4, White – 1"], answer: 2,
      solution: "Follow Sam's path:\n[fig:1]\n- Block 1 (white): skips 2 (black) and 3 (grey) → lands on 4\n- Block 4 (black): skips 5 (white) → lands on 6\n- Block 6 (black): skips 7 (black) → lands on 8\n- Block 8 (grey): no skip → lands on 9\n- Block 9 (white): skips 10 (black) and 11 (grey) → lands on 12\n- Block 12 (white): skips 13 (black) and 14 (black) → lands on 15\nSkipped: black blocks 2, 7, 10, 13, 14 = 5; white block 5 = 1.",
      sfigs: [blocks11("WBGBWBBGWBGWBBW", [[1, 4], [4, 6], [6, 8], [8, 9], [9, 12], [12, 15]])],
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A jug holds 2 litres of water. A glass holds 250 ml.\n\nHow many glasses can be filled from 3 full jugs?",
      options: ["8", "24", "12", "30"], answer: 1,
      solution: "- One jug = 2 litres = 2000 ml.\n- Glasses from one jug = 2000 ÷ 250 = 8 (because 4 glasses make 1000 ml).\n- Glasses from 3 jugs = 3 × 8 = 24.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Apples cost ₹40 for 1 kg. Riya buys 1 kg 500 g of apples and pays with a ₹100 note.\n\nHow much change does she get?",
      options: ["₹40", "₹20", "₹50", "₹60"], answer: 0,
      solution: "- 1 kg costs ₹40, so 500 g (half a kilogram) costs ₹20.\n- 1 kg 500 g costs 40 + 20 = ₹60.\n- Change = 100 − 60 = ₹40.",
    },
  ],
  12: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Aman, Bob, Tom and Ravi have pencils as shown.\n- First, Bob gives 2 pencils to Tom and 1 pencil to Aman.\n- Then, Aman gives **half** of his pencils to Ravi.\n\nWho has the **most** pencils at the end?",
      fig: pencilTable([["Aman", 5], ["Bob", 7], ["Tom", 3], ["Ravi", 4]]),
      options: ["Aman", "Bob", "Tom", "Ravi"], answer: 3,
      solution: "At the start: Aman 5, Bob 7, Tom 3, Ravi 4.\nStep 1: Bob gives 2 to Tom and 1 to Aman.\n- Aman 6, Bob 4, Tom 5, Ravi 4\nStep 2: Aman gives half of 6, which is 3, to Ravi.\n- Aman 3, Bob 4, Tom 5, Ravi 7\nSo, Ravi has the most pencils.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Sam has ₹50. He gives half of it to Ram. Then he buys 3 pencils and 1 ruler.\n\nWhich of these can he **not** buy with the money left?",
      fig: table(["Item", "Price"], [["Pencil", "₹3"], ["Chocolate", "₹2"], ["Eraser", "₹1"], ["Ruler", "₹4"], ["Sharpener", "₹5"]]),
      options: ["2 sharpeners and 1 chocolate", "3 rulers and 1 eraser", "4 pencils", "5 chocolates and 2 erasers"], answer: 1,
      solution: "Step 1: Half of ₹50 = ₹25 goes to Ram, so Sam has ₹25.\nStep 2: 3 pencils = 3 × 3 = ₹9, 1 ruler = ₹4. He spends 9 + 4 = ₹13.\nStep 3: Money left = 25 − 13 = ₹12.\nCheck each option:\n- a: 2 × 5 + 2 = ₹12 ✓\n- b: 4 × 3 = ₹12 ✓\n- c: 3 × 4 + 1 = ₹13, more than ₹12 ✗\n- d: 5 × 2 + 2 × 1 = ₹12 ✓\nSo, he cannot buy 3 rulers and 1 eraser.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Sam shoots **three** of the six balloons below. The balloons he shoots are **not all the same colour**.\n\nWhich of these **cannot** be the sum of the numbers on the balloons he shoots?",
      fig: row([balloon(1, true), balloon(3, false), balloon(2, true, 1.2), balloon(5, false, 0.9), balloon(6, true, 1.1), balloon(9, false)], 10),
      options: ["19", "8", "17", "20"], answer: 0,
      solution: "Black balloons: 1, 2, 6. White balloons: 3, 5, 9.\nCheck each sum with three balloons that are not all the same colour:\n- 8 = 2 + 1 + 5 ✓ (black, black, white)\n- 17 = 9 + 6 + 2 ✓\n- 20 = 9 + 6 + 5 ✓\n- 19: without the 9 the largest sum is 6 + 5 + 3 = 14. With the 9, the other two must add up to 10, and no two of 1, 2, 3, 5, 6 add up to 10.\nSo, 19 cannot be the sum.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Marbles can be moved **from Box 1** into Box 2 and Box 3. After moving, Box 1 must still have **more** marbles than each of the other two boxes.\n\nWhat is the **greatest** number of marbles that can be moved out of Box 1?",
      fig: row([marbleBox(25, "Box 1"), marbleBox(6, "Box 2"), marbleBox(10, "Box 3")], 14),
      options: ["8", "9", "12", "10"], answer: 3,
      solution: "Total marbles = 25 + 6 + 10 = 41. We want Box 1 to keep as few marbles as possible.\n- If Box 1 keeps 14: the other two boxes have 41 − 14 = 27 together, so one of them has at least 14. Box 1 would not have more ✗\n- If Box 1 keeps 15: the other two have 26 together, for example 14 in Box 3 and 12 in Box 2. Both are less than 15 ✓\nSo, Box 1 keeps 15 and the greatest number moved is 25 − 15 = 10 (4 to Box 3 and 6 to Box 2).",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "Which **two** numbers should be exchanged between Row 1 and Row 2 so that the two rows have the **same** sum?",
      fig: `<div>${boxRow("Row 1", [8, 4, 9, 6])}${boxRow("Row 2", [5, 7, 2, 3])}</div>`,
      options: ["9 and 5", "8 and 3", "7 and 2", "4 and 9"], answer: 1,
      solution: "Row 1: 8 + 4 + 9 + 6 = 27. Row 2: 5 + 7 + 2 + 3 = 17.\n- Difference = 27 − 17 = 10, so each row must end with 22.\n- Row 1 must give a number that is 5 **more** than the number it gets from Row 2 (10 ÷ 2 = 5).\n- 8 (Row 1) and 3 (Row 2): 8 − 3 = 5 ✓\nCheck: Row 1 = 3 + 4 + 9 + 6 = 22, Row 2 = 5 + 7 + 2 + 8 = 22 ✓\n(7 and 2 are both in Row 2, and 4 and 9 are both in Row 1, so they cannot be exchanged between the rows.)",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Four friends A, B, C and D have 6 chocolates each.\n1. A gives 2 chocolates to C.\n2. B gives **half** of his chocolates to A.\n3. C gives 3 chocolates to D.\n4. D gives 1 chocolate to B.\n\nWho has the most chocolates at the end, and how many?",
      options: ["D – 8", "A – 7", "D – 9", "C – 8"], answer: 0,
      solution: "Go step by step.\n- Start: A 6, B 6, C 6, D 6\n- Step 1: A 4, B 6, C 8, D 6\n- Step 2: B gives 3 to A → A 7, B 3, C 8, D 6\n- Step 3: C 5, D 9\n- Step 4: D 8, B 4\nEnd: A 7, B 4, C 5, D 8. So, D has the most, with 8 chocolates.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Aman has 3 blue and 2 red balloons. Bob has 1 red, 3 blue and 2 green balloons.\n- First, Bob gives **3** balloons of the **same** colour to Aman.\n- Then, Aman gives **1** balloon of **each** colour he has to Bob.\n\nWhat is the difference between the numbers of **blue** balloons they have now?",
      options: ["2", "3", "4", "5"], answer: 2,
      solution: "Step 1: Bob has only 1 red and 2 green, so the only colour he has 3 of is blue. He gives 3 blue.\n- Aman: 6 blue, 2 red. Bob: 1 red, 2 green.\nStep 2: Aman has blue and red, so he gives 1 blue and 1 red to Bob.\n- Aman: 5 blue, 1 red. Bob: 1 blue, 2 red, 2 green.\nDifference in blue balloons = 5 − 1 = 4.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Four friends have some pairs of shoes.\n- Mary has 8 pairs.\n- Mary and Sam together have 14 pairs.\n- Sam and Tom together have 11 pairs.\n- Tom and Ria together have 9 pairs.\n\nHow many pairs do Ria and Mary have together?",
      options: ["12", "10", "13", "14"], answer: 0,
      solution: "Find each person in turn.\n- Sam = 14 − 8 = 6\n- Tom = 11 − 6 = 5\n- Ria = 9 − 5 = 4\nRia and Mary together = 4 + 8 = 12 pairs.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "A has some notes, each of ₹10, ₹20 or ₹50. A has **four** notes that add up to ₹100.\n\nWhich of these is **definitely** true?",
      options: ["A has only 1 type of note", "A has only 2 types of notes", "A has all 3 types of notes", "Either option a or option b"], answer: 2,
      solution: "Try to make ₹100 with exactly 4 notes.\n- With no ₹50 note: four notes of ₹20 or ₹10 make at most 4 × 20 = ₹80 ✗\n- With two ₹50 notes: already ₹100 with 2 notes, and 2 more notes would make it more ✗\n- With one ₹50 note: the other 3 notes must make ₹50. 20 + 20 + 10 = 50 ✓ (10 + 10 + 10 = 30 and 20 + 20 + 20 = 60 do not work)\nSo the only way is 50 + 20 + 20 + 10, which uses all 3 types of notes.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Question: How much money do A and B have together?\n\nStatement 1: A has twice as much as B, and A and B together have ₹30 more than C. C has ₹60.\nStatement 2: A has ₹60.\n\nWhich statement(s) are needed to answer the question?",
      options: ["Statement 2 alone is enough", "Statement 1 alone is enough", "Both statements are needed", "It cannot be answered even with both statements"], answer: 1,
      solution: "- Statement 1 alone: A and B together have ₹30 more than C, and C has ₹60. So A + B = 60 + 30 = ₹90. This answers the question (we do not need to know A and B separately).\n- Statement 2 alone: we know A has ₹60, but not how much B has. Not enough.\nSo, Statement 1 alone is enough.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "A parking area has 5 slots. Each slot can hold **either** 1 car, **or** 2 scooters, **or** 3 bicycles (vehicles of different kinds cannot share a slot). There are 4 cars, 5 scooters and 4 bicycles.\n\nWhat is the **greatest** number of vehicles that can be parked?",
      options: ["8", "10", "9", "11"], answer: 2,
      solution: "Fill each slot with the vehicles that fit the most in one slot.\n- Slot 1: 3 bicycles (1 bicycle is left)\n- Slot 2: 2 scooters (3 scooters left)\n- Slot 3: 2 scooters (1 scooter left)\n- Slot 4: now every kind fits only 1 in a slot (1 bicycle, 1 scooter or 1 car), so 1 vehicle\n- Slot 5: 1 vehicle\nTotal = 3 + 2 + 2 + 1 + 1 = 9 vehicles.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Four friends must share a bill of ₹180 equally. One friend has only ₹30, so he pays ₹30 and the other three share the rest of the bill equally.\n\nHow much does each of the other three friends pay?",
      options: ["₹45", "₹55", "₹60", "₹50"], answer: 3,
      solution: "- The friend pays ₹30, so ₹180 − ₹30 = ₹150 is left.\n- The other three share it: 150 ÷ 3 = ₹50 each.\n(₹45 is the equal share when all four pay the same, which does not happen here.)",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Ria shares 38 stickers among 6 friends as **equally as possible** and gives away all of them.\n\nHow many friends get 7 stickers?",
      options: ["1", "3", "2", "6"], answer: 2,
      solution: "- 6 friends × 6 stickers = 36 stickers, so 38 − 36 = 2 stickers are left over.\n- To keep the shares as equal as possible, 2 friends get 1 extra sticker each.\nSo, 2 friends get 7 stickers and 4 friends get 6.",
    },
  ],
  13: [
    {
      for: 1, skill: "PATTERN",
      stem: "Both hands of the clocks move by their own rule. What will come in place of “?”\n\n(The black hand is the long hand and the red hand is the short hand.)",
      fig: row([clock(12, 1), clock(2, 3), clock(5, 5), clock(9, 7), `<b style="font-size:28px">?</b>`], 10),
      options: [clock(2, 9), clock(3, 9), clock(2, 8), clock(9, 2)], optHtml: true, answer: 0,
      solution: "Look at each hand on its own.\n- Long hand: 12 → 2 → 5 → 9. It moves 2, then 3, then 4 steps. Next it moves 5 steps: 9 → 10, 11, 12, 1, 2. So it points at 2.\n- Short hand: 1 → 3 → 5 → 7. It moves 2 steps each time, so next it points at 9.\nSo, the long hand is at 2 and the short hand is at 9 (option a). In option d the hands are swapped.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "1st July is a Monday. A school event takes place twice in July, only on **Saturdays** that have **even-numbered** dates.\n\nWhich could be the dates of the event?",
      options: ["6th and 13th July", "6th and 20th July", "13th and 27th July", "7th and 21st July"], answer: 1,
      solution: "Step 1: Find the Saturdays in July.\n- 1st July is Monday, so 6th July is Saturday.\n- Adding 7 each time: 6th, 13th, 20th, 27th July are Saturdays.\nStep 2: Keep only the even dates: 6th and 20th.\nSo, the event is on 6th and 20th July. (7th and 21st are Sundays.)",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "The day before yesterday was **3 days after** Friday.\n\nWhich day of the week is tomorrow?",
      options: ["Tuesday", "Wednesday", "Thursday", "Friday"], answer: 2,
      solution: "- 3 days after Friday is Monday. So, the day before yesterday was Monday.\n- Yesterday was Tuesday, so today is Wednesday.\n- Tomorrow is Thursday.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Cricket matches are held every day from Monday to Saturday.\n- Tim watches on Wednesday and on the 2 days after Wednesday.\n- Sam watches on the day before Thursday and on Saturday.\n- Rita watches every day except Wednesday and Friday.\n\nOn which day do Tim and Sam **both** watch a match, but Rita does **not**?",
      options: ["Thursday", "Friday", "Saturday", "Wednesday"], answer: 3,
      solution: "List the days for each person.\n- Tim: Wednesday, Thursday, Friday\n- Sam: Wednesday (the day before Thursday) and Saturday\n- Rita: Monday, Tuesday, Thursday, Saturday\nTim and Sam both watch only on Wednesday, and Rita does not watch on Wednesday.\nSo, the answer is Wednesday.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "The day after tomorrow is **4 days before** Sunday.\n\nWhich day was the day before yesterday?",
      options: ["Thursday", "Friday", "Saturday", "Sunday"], answer: 2,
      solution: "- 4 days before Sunday is Wednesday. So, the day after tomorrow is Wednesday.\n- Then tomorrow is Tuesday and today is Monday.\n- Yesterday was Sunday, so the day before yesterday was Saturday.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Anish left for a trip on a Tuesday and came back on the **Friday of the next week**.\n\nFor how many days was he away? (Count the day he left and the day he came back.)",
      options: ["9", "10", "12", "11"], answer: 3,
      solution: "Count the days one by one.\n- First week: Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, Monday = 7 days\n- Next week: Tuesday, Wednesday, Thursday, Friday = 4 days\nTotal = 7 + 4 = 11 days.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "The teacher entered the class at 8:30 AM.\n- Tom entered 3 minutes before the teacher.\n- Sam entered 4 minutes after Tom.\n- Riya entered 2 minutes after the teacher.\n- George entered 6 minutes after Riya.\n\nWho entered the class **just before** George?",
      options: ["Sam", "Riya", "Tom", "The teacher"], answer: 1,
      solution: "Make a table of times.\n[fig:1]\nIn order: Tom (8:27), teacher (8:30), Sam (8:31), Riya (8:32), George (8:38).\nSo, Riya entered just before George.",
      sfigs: [table(["Person", "Time"], [["Teacher", "8:30 AM"], ["Tom (3 min before the teacher)", "8:27 AM"], ["Sam (4 min after Tom)", "8:31 AM"], ["Riya (2 min after the teacher)", "8:32 AM"], ["George (6 min after Riya)", "8:38 AM"]])],
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "This clock has letters in place of numbers. It shows 2 o'clock now.\n\nWhich letters will the two hands point to **5 hours later**?",
      fig: clock(12, 2, 150, LET13),
      options: ["B and K", "D and H", "K and D", "K and T"], answer: 2,
      solution: "- 5 hours after 2 o'clock is 7 o'clock.\n- At 7 o'clock the long hand points at 12 and the short hand points at 7.\n- On this clock, the letter at 12 is K and the letter at 7 is D.\n[fig:1]\nSo, the hands point to K and D. (T is at 5, which is the number of hours, not the time.)",
      sfigs: [clock(12, 7, 150, LET13)],
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Mariya's swimming class is **3 days after** the day after tomorrow. If yesterday was Friday, on which day is her swimming class?",
      options: ["Thursday", "Tuesday", "Wednesday", "Friday"], answer: 0,
      solution: "- Yesterday was Friday, so today is Saturday.\n- The day after tomorrow is Monday.\n- 3 days after Monday is Thursday.\nSo, the class is on Thursday.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "In June (30 days), every Sunday is a holiday and no two holidays are on days next to each other. 1st June is a Sunday.\n\nWhat is the **greatest** number of holidays June can have?",
      options: ["12", "15", "16", "13"], answer: 3,
      solution: "Step 1: Sundays: 1st, 8th, 15th, 22nd and 29th = 5 holidays.\nStep 2: The days next to a Sunday cannot be holidays: 2, 7, 9, 14, 16, 21, 23, 28, 30.\nStep 3: Between two Sundays 4 days are left (for example 3, 4, 5, 6). No two may be next to each other, so at most 2 of them (like 3 and 5) can be holidays. There are 4 such groups: 4 × 2 = 8 holidays.\nTotal = 5 + 8 = 13. (Without the Sunday rule, June could have 15 holidays: 1, 3, 5, …, 29.)",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "In the grid, each number tells how many **different** shapes there are in its row and its column together.\n\nWhat should replace A and B?",
      fig: shapeGrid([["t", "A", "3", "t"], ["h", "3", "B", "c"], ["s", "h", "t", "t"], ["5", "c", "q", "q"]]),
      options: [`A = 3 and B = ${sg("s")}`, `A = 4 and B = ${sg("s")}`, `A = 3 and B = ${sg("c")}`, `A = 4 and B = ${sg("t")}`], optHtml: true, answer: 0,
      solution: "Find B first, using the numbers in B's row and column.\n- The 3 in row 2: its row has heart, B, circle; its column has heart, circle. So heart, circle and B must make 3 shapes: B is not a heart or a circle.\n- The 3 in row 1: its row has only triangles; its column has B, triangle, square. So B must be a new shape, not a triangle or a square.\nThe only shape left is the star, so B = star.\nNow A: its row has triangles; its column has heart and circle. Different shapes: triangle, heart, circle = 3.\nSo, A = 3 and B = star.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "5th March is a Tuesday. Which day of the week is 28th March?",
      options: ["Tuesday", "Thursday", "Wednesday", "Friday"], answer: 1,
      solution: "- Adding 7 days keeps the same day: 12th, 19th and 26th March are also Tuesdays.\n- 26th is Tuesday, 27th is Wednesday, so 28th is Thursday.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A film starts at 10:45 AM and lasts 1 hour 40 minutes. At what time does it end?",
      options: ["11:25 AM", "12:05 PM", "12:35 PM", "12:25 PM"], answer: 3,
      solution: "- 10:45 + 1 hour = 11:45\n- 11:45 + 15 minutes = 12:00\n- 40 − 15 = 25 minutes more: 12:00 + 25 minutes = 12:25\nSo, the film ends at 12:25 PM.",
    },
  ],
  14: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "A rabbit starts in the bottom-left box and must reach the top-right box (END). It can move only **right** or **up**, one box at a time.\n\nWhat is the **greatest** number of carrots it can collect?",
      fig: carrotGrid([".CC..", "C.C..", "...C.", "..C..", ".CCC."]),
      options: ["3", "4", "6", "5"], answer: 3,
      solution: "Going for the nearest carrot each time does not give the most carrots. Plan the whole path.\n- Go right along the bottom row: 2 carrots.\n- Go up the middle column: the carrot just above, then 2 more carrots higher up (3 carrots).\n- Go right along the top row to END.\n[fig:1]\nTotal = 2 + 3 = 5 carrots. Other paths give fewer: for example, going straight up the first column and then along the top row collects only 3.",
      sfigs: [carrotGrid([".CC..", "C.C..", "...C.", "..C..", ".CCC."], [[4, 0], [4, 1], [4, 2], [3, 2], [2, 2], [1, 2], [0, 2], [0, 3], [0, 4]])],
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "The dog moves on the map: **3 boxes right**, then **2 boxes up**, then **2 boxes left**, then **1 box up**.\n\nWhich objects does it pass over or stop on?",
      fig: mapGrid({ "4,0": "Dog", "4,2": "Car", "3,3": "Cat", "2,2": "Tree", "1,1": "Ball", "3,1": "Drum", "4,4": "Kite", "2,4": "Book", "0,3": "Bag" }),
      options: ["Car, Cat, Tree, Ball", "Car, Kite, Book, Tree", "Car, Drum, Tree, Ball", "Car, Cat, Book, Bag"], answer: 0,
      solution: "Follow the moves box by box from the dog.\n- 3 right: passes the Car and stops 3 boxes along (the Kite is 4 boxes along, so it is not reached).\n- 2 up: passes the Cat.\n- 2 left: passes the Tree.\n- 1 up: stops on the Ball.\n[fig:1]\nSo, the objects are the Car, Cat, Tree and Ball.",
      sfigs: [mapGrid({ "4,0": "Dog", "4,2": "Car", "3,3": "Cat", "2,2": "Tree", "1,1": "Ball", "3,1": "Drum", "4,4": "Kite", "2,4": "Book", "0,3": "Bag" }, [[4, 0], [4, 3], [2, 3], [2, 1], [1, 1]])],
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "The left half of a picture is shown. The full picture is the same on both sides of the dotted line.\n\nWhich option is the **right half**?",
      fig: `<div style="display:flex;align-items:center">${ink(["#.#", "##.", ".#.", "#.."])}<div style="border-left:3px dashed #dc2626;height:96px;margin-left:4px"></div></div>`,
      options: [ink(["#.#", "##.", ".#.", "#.."]), ink(["#.#", ".##", ".#.", "..#"]), ink(["#.#", ".##", "##.", "..#"]), ink(["..#", ".#.", ".##", "#.#"])], optHtml: true, answer: 1,
      solution: "The right half must be the mirror image of the left half: each row is read backwards.\n- Row 1: # . # → # . #\n- Row 2: # # . → . # #\n- Row 3: . # . → . # .\n- Row 4: # . . → . . #\nThat is option b.\n- Option a is the same as the left half, not its mirror image.\n- Option c has a mistake in row 3.\n- Option d is option b turned upside down.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Which word will **not** look exactly the same when seen in a mirror placed upright next to it?",
      options: ["WOW", "TOOT", "AHA", "BOB"], answer: 3,
      solution: "In a mirror, the order of the letters is reversed and each letter is flipped left to right. A word looks the same only if\n- it reads the same backwards, and\n- every letter looks the same when flipped left to right.\nWOW, TOOT and AHA read the same backwards, and W, O, T, A, H all look the same in a mirror.\nBOB reads the same backwards, but B looks different in a mirror (ꓭ). So, BOB will not look the same.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "A mirror is placed along the line AB. How will the mirror image of the picture look?",
      fig: `<div style="display:flex;align-items:center;gap:4px">${ink(["##.#", ".#..", "..##"], 26)}<div style="text-align:center;font-weight:800">A${mirrorV}B</div><b style="font-size:24px;margin-left:10px">?</b></div>`,
      options: [ink(["##.#", ".#..", "..##"]), ink(["#.##", "..#.", "##.."]), ink(["..##", ".#..", "##.#"]), ink(["#.##", ".#..", "##.."])], optHtml: true, answer: 1,
      solution: "In a mirror, left and right swap but top and bottom stay the same. Read each row backwards:\n- Row 1: ##.# → #.##\n- Row 2: .#.. → ..#.\n- Row 3: ..## → ##..\nThat is option b.\n- Option a is the picture itself.\n- Option c is the picture turned upside down.\n- Option d has row 2 wrong.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "The sheet is folded along the line AB so that the top half lies on the bottom half.\n\nHow many pairs of **same-coloured** squares will lie on top of each other?\n\nNote: count two squares on top of each other as 1 pair.",
      fig: foldGrid(["GYYG", "YGYY", "GYGY", "YYGG"]),
      options: ["1", "2", "4", "3"], answer: 3,
      solution: "When folded along AB, row 1 lies on row 4 and row 2 lies on row 3, in the same column.\n- Row 1 and row 4: green/yellow, yellow/yellow ✓, yellow/green, green/green ✓ → 2 pairs\n- Row 2 and row 3: yellow/green, green/yellow, yellow/green, yellow/yellow ✓ → 1 pair\nTotal = 3 pairs.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "The letters S K A T E D are written in a row and a mirror is placed just after the last letter. The reflections appear in places 1 to 6 (place 1 is next to the mirror).\n\nWhich letter's reflection is in the **4th** place, and how many of the 6 reflections look **exactly** like the letters themselves?",
      fig: `<div style="display:flex;align-items:center;gap:6px;font-size:22px;font-weight:900;letter-spacing:6px">S K A T E D${mirrorV}<span style="font-size:14px;letter-spacing:8px">_ _ _ _ _ _<br>1 2 3 4 5 6</span></div>`,
      options: ["A, 2", "T, 2", "A, 3", "K, 1"], answer: 0,
      solution: "In the mirror, the letter nearest the mirror comes first. So the reflections, from place 1 to place 6, are of D, E, T, A, K, S.\n- The 4th place has the reflection of A.\n- Letters that look the same when flipped left to right: A and T. S, K, E and D look different.\nSo, the answer is A, and 2 reflections look the same.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "The grid on the right is reflected in a mirror placed along the line AB. The reflection falls on the grid on the left.\n\nWhich letters will be reflected on the **blue**, **green** and **red** blocks?",
      fig: `<div style="display:flex;align-items:center;gap:8px">${letterGrid([".....", "....", "....", "....", "...."].map((r) => r.slice(0, 4)), { "2,1": "#60a5fa", "4,3": "#4ade80", "0,0": "#f87171" })}<div style="text-align:center;font-weight:800">A${mirrorV}B</div>${letterGrid(["ABCD", "EFGH", "IJKL", "MNOP", "QRST"])}</div>`,
      options: ["J, T, A", "K, T, D", "K, Q, D", "J, Q, A"], answer: 2,
      solution: "In a mirror, the column next to the mirror reflects the column next to the mirror. So column 4 of the left grid shows column 1 of the right grid, column 3 shows column 2, and so on. The row stays the same.\n- Blue: row 3, column 2 of the left grid → row 3, column 3 of the right grid = K\n- Green: row 5, column 4 → row 5, column 1 = Q\n- Red: row 1, column 1 → row 1, column 4 = D\nSo, the letters are K, Q and D.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "The road goes from Home to School through every road tile. Two tiles are missing (?).\n\nWhich tiles fill the two gaps, first the top one and then the bottom one? (Tiles cannot be turned.)",
      fig: tileGrid([[["R", "Home"], ["LR"], ["?"]], [["RD"], ["LU"], ["UD"]], [["R", "School"], ["?"], ["UL"]]]),
      options: [tile("LD", 44) + " and " + tile("LR", 44), tile("LR", 44) + " and " + tile("LD", 44), tile("LD", 44) + " and " + tile("UD", 44), tile("LU", 44) + " and " + tile("LR", 44)], optHtml: true, answer: 0,
      solution: "Follow the road from Home.\n- Home → the tile on its right → the top gap. The road comes in from the left and must go down to the tile below (which runs up–down). So the top gap needs a tile joining **left** and **down**.\n- The road goes down to the bottom-right tile, which turns left into the bottom gap. From there it must go left to School. So the bottom gap needs a tile joining **right** and **left** (a straight across tile).\nSo, option a.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Which option will complete the question image?",
      fig: `<div style="position:relative;display:inline-block">${circleFig()}<div style="position:absolute;left:101px;top:101px;width:48px;height:48px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900">?</div></div>`,
      options: [circleFig("100 100 50 50", 60, true), circleFig("100 100 50 50", 60, false, true), circleFig("100 100 50 50", 60), circleFig("0 100 50 50", 60)], optHtml: true, answer: 2,
      solution: "The missing part is the bottom-right box. In the full picture:\n- the thick circle curves through this box (from its left side to its top side), and\n- the thin straight line from the top-left corner ends at the bottom-right corner, so it crosses this box from its top-left corner to its bottom-right corner.\nOnly option c has both. Option a is the mirror image of the box (the curve and the line go the wrong way), option b has no line, and option d is the bottom-left box.",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "Which pattern **can** be drawn by joining dots in the grid so that **no two dots of the same colour** are joined directly?\n\nNote: the patterns cannot be turned.",
      fig: dotGrid,
      options: [patt([[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]]), patt([[0, 0], [1, 0], [1, 1], [1, 2], [0, 2]]), patt([[0, 0], [1, 0], [2, 0], [2, 1], [1, 1]]), patt([[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]])], optHtml: true, answer: 2,
      solution: "Each line must join a grey dot and a white dot, so the colours along the pattern must change at every step.\nTry every place in the grid for each pattern:\n- Options a, b and d: wherever they are placed, at least one line joins two dots of the same colour.\n- Option c fits in the first column: starting at the top-left dot, the dots go grey, white, grey, then across to white, then up to grey. The colours change at every step ✓\nSo, option c can be drawn.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Riya faces North. She turns right, then right again, and then left.\n\nWhich direction is she facing now?",
      options: ["North", "East", "South", "West"], answer: 1,
      solution: "- Facing North, turn right → East\n- Turn right again → South\n- Turn left → East\nSo, she faces East.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "On a map, the school is 3 blocks east and 2 blocks north of Ravi's home. The park is 1 block west and 4 blocks south of the school.\n\nWhere is the park from Ravi's home?",
      options: ["2 blocks east and 2 blocks south", "4 blocks east and 2 blocks north", "2 blocks east and 6 blocks south", "2 blocks west and 2 blocks south"], answer: 0,
      solution: "Work out east–west and north–south separately.\n- East–west: 3 blocks east, then 1 block west → 3 − 1 = 2 blocks east\n- North–south: 2 blocks north, then 4 blocks south → 4 − 2 = 2 blocks south\nSo, the park is 2 blocks east and 2 blocks south of the home.",
    },
  ],
};
