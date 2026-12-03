// Small HTML drawings for the printed help-book questions (styles in scripts/harder-pages.ts).
export const strip = (s: string) => `<div class="hstrip">${s}</div>`;
export const row = (items: string[], gap = 10) => `<div class="hrow" style="gap:${gap}px">${items.join("")}</div>`;
export const box = (inner: string, extra = "") => `<div class="hbox" style="${extra}">${inner}</div>`;
export const circ = (t: string | number, dark = false) => `<span class="hcirc${dark ? " dark" : ""}">${t}</span>`;
export const sq = (t: string | number) => `<span class="hsq">${t}</span>`;
export const tri = (t: string | number) => `<span class="htri"><svg viewBox="0 0 40 36"><polygon points="20,2 38,34 2,34" fill="#fff" stroke="#1f2340" stroke-width="2.5"/></svg><b>${t}</b></span>`;
export const diamond = (t: string | number) => `<span class="hdia"${String(t).length > 7 ? ' style="width:138px"' : ""}><svg viewBox="0 0 100 44" preserveAspectRatio="none"><polygon points="50,2 98,22 50,42 2,22" fill="#fff" stroke="#1f2340" stroke-width="2"/></svg><b>${t}</b></span>`;
export const table = (head: string[], rows: string[][], firstBold = true) =>
  `<table class="htab"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c, i) => `<td${i === 0 && firstBold ? ' class="b"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</table>`;
export const big = (s: string) => `<span style="font-size:20px">${s}</span>`;

export type Shape = "triangle" | "square" | "circle" | "pentagon" | "diamond" | "star" | "hexagon";
const PATH: Record<Shape, string> = {
  triangle: "M20 4 L36 34 L4 34 Z",
  square: "M6 6 H34 V34 H6 Z",
  circle: "M20 4 A16 16 0 1 1 19.99 4 Z",
  pentagon: "M20 3 L37 15 L31 35 L9 35 L3 15 Z",
  diamond: "M20 2 L38 20 L20 38 L2 20 Z",
  star: "M20 2 L25 15 L38 15 L27.5 23 L31.5 37 L20 28.5 L8.5 37 L12.5 23 L2 15 L15 15 Z",
  hexagon: "M11 4 H29 L38 20 L29 36 H11 L2 20 Z",
};
/** A shape (40×40 box); filled black or outlined, with an optional small shape inside. */
export function shape(s: Shape, o: { fill?: boolean; inner?: Shape; size?: number; colour?: string } = {}) {
  const size = o.size ?? 26, ink = o.colour ?? "#1f2340";
  const inner = o.inner ? `<path d="${PATH[o.inner]}" transform="translate(12.5 13) scale(0.38)" fill="${o.fill ? "#fff" : ink}"/>` : "";
  return `<svg class="hshape" width="${size}" height="${size}" viewBox="0 0 40 40"><path d="${PATH[s]}" fill="${o.fill ? ink : "#fff"}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>${inner}</svg>`;
}

// ---------- Solids ----------
const C30 = Math.cos(Math.PI / 6), S30 = 0.5;
export type Vox = [number, number, number, string?]; // x (right), y (back), z (up), colour
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};
/** Isometric drawing of unit cubes, seen from the front-right and above. dots: a dot on every visible corner. */
export function iso(vox: Vox[], o: { s?: number; dots?: boolean; colour?: string } = {}) {
  const s = o.s ?? 22, base = o.colour ?? "#fde68a";
  const has = new Set(vox.map(([x, y, z]) => `${x},${y},${z}`));
  const P = (x: number, y: number, z: number): [number, number] => [(x + y) * C30 * s, (x - y) * S30 * s - z * s];
  const pts: [number, number][] = [];
  for (const [x, y, z] of vox) for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) pts.push(P(x + dx, y + dy, z + dz));
  const minX = Math.min(...pts.map((p) => p[0])) - 6, minY = Math.min(...pts.map((p) => p[1])) - 6;
  const W = Math.max(...pts.map((p) => p[0])) - minX + 6, H = Math.max(...pts.map((p) => p[1])) - minY + 6;
  const poly = (ps: [number, number][], fill: string) => `<polygon points="${ps.map(([a, b]) => `${(a - minX).toFixed(1)},${(b - minY).toFixed(1)}`).join(" ")}" fill="${fill}" stroke="#1f2340" stroke-width="1.3" stroke-linejoin="round"/>`;
  const order = [...vox].sort((a, b) => (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]) || a[2] - b[2]);
  let out = "";
  for (const [x, y, z, col] of order) {
    const c = col ?? base;
    if (!has.has(`${x},${y - 1},${z}`)) out += poly([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], shade(c, 0.86));
    if (!has.has(`${x + 1},${y},${z}`)) out += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], shade(c, 0.68));
    if (!has.has(`${x},${y},${z + 1}`)) out += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], shade(c, 1.04));
  }
  if (o.dots) for (const [px, py] of visibleCorners(vox).map(([a, b, c]) => P(a, b, c))) out += `<circle cx="${(px - minX).toFixed(1)}" cy="${(py - minY).toFixed(1)}" r="3" fill="#1f2340"/>`;
  return `<svg width="${W.toFixed(0)}" height="${H.toFixed(0)}" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}">${out}</svg>`;
}
/** Corners on the faces seen in iso() (top, front, right) of a box-shaped solid. */
export function visibleCorners(vox: Vox[]) {
  const mx = Math.max(...vox.map((v) => v[0])) + 1, my = Math.min(...vox.map((v) => v[1])), mz = Math.max(...vox.map((v) => v[2])) + 1;
  const all = new Set<string>();
  for (const [x, y, z] of vox) for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) all.add(`${x + dx},${y + dy},${z + dz}`);
  return [...all].map((k) => k.split(",").map(Number)).filter(([x, y, z]) => x === mx || y === my || z === mz);
}
/** A flat view as a grid of squares: rows from top to bottom; null = empty, otherwise a fill colour. */
export function grid(rows: (string | null)[][], s = 20) {
  const W = rows[0].length * s + 4, H = rows.length * s + 4;
  let out = "";
  rows.forEach((r, i) => r.forEach((c, j) => { if (c) out += `<rect x="${2 + j * s}" y="${2 + i * s}" width="${s}" height="${s}" fill="${c}" stroke="#1f2340" stroke-width="1.5"/>`; }));
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${out}</svg>`;
}
/** Views of a cube solid: top (back row at the top), front (from the front), right (from the right side: front on the left). */
export function views(vox: Vox[], fill = "#fff") {
  const xs = vox.map((v) => v[0]), ys = vox.map((v) => v[1]), zs = vox.map((v) => v[2]);
  const [x0, x1, y0, y1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys), Math.min(...zs), Math.max(...zs)];
  const rng = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const topCol = (x: number, y: number) => { const v = vox.filter((q) => q[0] === x && q[1] === y).sort((a, b) => b[2] - a[2])[0]; return v ? (v[3] ?? fill) : null; };
  return {
    top: rng(y0, y1).reverse().map((y) => rng(x0, x1).map((x) => topCol(x, y))),
    front: rng(z0, z1).reverse().map((z) => rng(x0, x1).map((x) => (vox.some((q) => q[0] === x && q[2] === z) ? fill : null))),
    right: rng(z0, z1).reverse().map((z) => rng(y0, y1).map((y) => (vox.some((q) => q[1] === y && q[2] === z) ? fill : null))),
  };
}

/** Simple drawings of solid shapes (about 70 × 70). */
export function solid(kind: "cube" | "cuboid" | "cylinder" | "cone" | "sphere" | "pyramid" | "prism", colour = "#93c5fd", size = 70) {
  const c = colour, d = shade(colour, 0.75), l = shade(colour, 1.08), st = `stroke="#1f2340" stroke-width="1.6" stroke-linejoin="round"`;
  const body: Record<string, string> = {
    cube: `<polygon points="12,26 44,26 44,62 12,62" fill="${c}" ${st}/><polygon points="12,26 26,12 58,12 44,26" fill="${l}" ${st}/><polygon points="44,26 58,12 58,48 44,62" fill="${d}" ${st}/>`,
    cuboid: `<polygon points="20,22 40,22 40,66 20,66" fill="${c}" ${st}/><polygon points="20,22 30,12 50,12 40,22" fill="${l}" ${st}/><polygon points="40,22 50,12 50,56 40,66" fill="${d}" ${st}/>`,
    cylinder: `<path d="M16 18 V56 A19 7 0 0 0 54 56 V18" fill="${c}" ${st}/><ellipse cx="35" cy="18" rx="19" ry="7" fill="${l}" ${st}/>`,
    cone: `<path d="M35 8 L54 56 A19 7 0 0 1 16 56 Z" fill="${c}" ${st}/>`,
    sphere: `<circle cx="35" cy="36" r="26" fill="${c}" ${st}/><ellipse cx="27" cy="27" rx="8" ry="5" fill="#fff" opacity=".55"/>`,
    pyramid: `<polygon points="35,8 12,52 40,62" fill="${c}" ${st}/><polygon points="35,8 40,62 60,46" fill="${d}" ${st}/>`,
    prism: `<polygon points="8,58 22,30 36,58" fill="${c}" ${st}/><polygon points="22,30 50,16 64,44 36,58" fill="${l}" ${st}/>`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 70 70">${body[kind]}</svg>`;
}
/** A flat shape outline for "view" answers. */
export function flat(kind: "circle" | "circleDot" | "square" | "squareX" | "rect" | "tallRect" | "triangle", colour = "#93c5fd", size = 46) {
  const st = `fill="${colour}" stroke="#1f2340" stroke-width="2"`;
  const body: Record<string, string> = {
    circle: `<circle cx="23" cy="23" r="18" ${st}/>`,
    circleDot: `<circle cx="23" cy="23" r="18" ${st}/><circle cx="23" cy="23" r="2.5" fill="#1f2340"/>`,
    square: `<rect x="6" y="6" width="34" height="34" ${st}/>`,
    squareX: `<rect x="6" y="6" width="34" height="34" ${st}/><path d="M6 6 L40 40 M40 6 L6 40" stroke="#1f2340" stroke-width="1.6"/>`,
    rect: `<rect x="3" y="12" width="40" height="22" ${st}/>`,
    tallRect: `<rect x="13" y="3" width="20" height="40" ${st}/>`,
    triangle: `<polygon points="23,5 42,40 4,40" ${st}/>`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 46 46">${body[kind]}</svg>`;
}
/** A polygon shape from points in a 0–60 box. */
export const poly = (pts: string, colour = "#60a5fa", size = 40) => `<svg width="${size}" height="${size}" viewBox="0 0 60 60"><polygon points="${pts}" fill="${colour}" stroke="#1e3a8a" stroke-width="2" stroke-linejoin="round"/></svg>`;
