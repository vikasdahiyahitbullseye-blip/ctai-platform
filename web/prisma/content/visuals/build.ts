// Helpers for writing step-by-step 3-D explanations (src/lib/visual3d.ts). x = right, y = up, z = towards the viewer.
import type { Camera, CubeObj, Obj, PanelObj, Step, Vec3 } from "../../../src/lib/visual3d";

export const step = (text: string, objects: Obj[], camera?: Camera): Step => ({ text, objects, camera });

/** Unit cubes at grid cells [x, y, z] (the cell's lower corner). */
export function cubes(cells: Vec3[], opts: Partial<CubeObj> = {}, prefix = "c"): CubeObj[] {
  return cells.map(([x, y, z]) => ({ id: `${prefix}${x}_${y}_${z}`, kind: "cube", pos: [x, y, z], color: "#c7d2fe", ...opts }));
}

/** Moves objects (cubes, dice, solids, labels, cards, planes) by an offset; panels are moved by their hinge position. */
export function shift<T extends Obj>(objs: T[], d: Vec3): T[] {
  return objs.map((o) => {
    if ("pos" in o && o.pos) return { ...o, pos: [o.pos[0] + d[0], o.pos[1] + d[1], o.pos[2] + d[2]] as Vec3 };
    return o;
  });
}
export const patch = <T extends Obj>(objs: T[], p: Partial<T>): T[] => objs.map((o) => ({ ...o, ...p }));
export const label = (id: string, text: string, pos: Vec3, color?: string, size?: number): Obj => ({ id, kind: "label", text, pos, color, size });
export const edge = (id: string, a: Vec3, b: Vec3, color = "#e11d48", width = 0.05): Obj => ({ id, kind: "line", points: [a, b], color, width });

/**
 * A cube net on a grid. `cells` maps "col,row" to the face's text; `root` is the face that stays on the floor.
 * Faces are hinged to the face they touch (a spanning tree from the root). `fold(name)` gives 0 (flat) … 1 (folded up)
 * for each face, so steps can fold some faces and not others.
 */
export function cubeNet(cells: Record<string, string>, root: string, fold: (name: string) => number, opts: { color?: string; highlight?: string[] } = {}): PanelObj[] {
  const pos = new Map(Object.entries(cells).map(([k, v]) => [v, k.split(",").map(Number) as [number, number]]));
  const at = (c: number, r: number) => [...pos].find(([, p]) => p[0] === c && p[1] === r)?.[0];
  const out: PanelObj[] = [];
  const seen = new Set([root]);
  const queue: { name: string; x0: number; z0: number }[] = [{ name: root, x0: 0, z0: 0 }];
  const [rc, rr] = pos.get(root)!;
  out.push({ id: `f-${root}`, kind: "panel", w: 1, h: 1, x0: 0, z0: 0, at: [-rc - 0.5 + 0.5, 0, -rr], text: root, color: opts.highlight?.includes(root) ? "#fca5a5" : opts.color ?? "#fde68a", glow: opts.highlight?.includes(root) });
  out[0].at = [0, 0, 0];
  while (queue.length) {
    const { name, x0, z0 } = queue.shift()!;
    const [c, r] = pos.get(name)!;
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      const child = at(c + dc, r + dr);
      if (!child || seen.has(child)) continue;
      seen.add(child);
      const f = fold(child);
      const base = { id: `f-${child}`, kind: "panel" as const, parent: `f-${name}`, w: 1, h: 1, text: child, color: opts.highlight?.includes(child) ? "#fca5a5" : opts.color ?? "#fde68a", glow: opts.highlight?.includes(child) };
      let p: PanelObj;
      if (dc === 1) p = { ...base, at: [x0 + 1, 0, z0], axis: "z", angle: 90 * f, x0: 0, z0: 0 };
      else if (dc === -1) p = { ...base, at: [x0, 0, z0], axis: "z", angle: -90 * f, x0: -1, z0: 0 };
      else if (dr === 1) p = { ...base, at: [x0, 0, z0 + 1], axis: "x", angle: -90 * f, x0: 0, z0: 0 };
      else p = { ...base, at: [x0, 0, z0], axis: "x", angle: 90 * f, x0: 0, z0: -1 };
      out.push(p);
      queue.push({ name: child, x0: p.x0!, z0: p.z0! });
    }
  }
  return out;
}
