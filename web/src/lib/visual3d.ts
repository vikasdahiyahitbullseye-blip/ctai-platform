// Step-by-step 3-D explanations for visual-thinking questions (docs/SPEC.md §6a).
// A Visual is a list of steps; each step is a full description of the scene (objects + camera) plus the words for that step.
// The player animates from one step to the next: objects with the same id move, turn, fold and fade between steps,
// new objects fade in and missing ones fade out. Units: one small cube = 1; y is up.

export type Vec3 = [number, number, number];

type Base = { id: string; opacity?: number; glow?: boolean };

/** A unit cube (or box) with dark edges, as in the books' cube drawings. */
export type CubeObj = Base & { kind: "cube"; pos: Vec3; size?: Vec3; color?: string; label?: string; faces?: Partial<Record<FaceName, string>>; faceText?: Partial<Record<FaceName, string>> };
export type FaceName = "top" | "bottom" | "front" | "back" | "left" | "right";
/**
 * A flat piece of paper or card on a hinge, for folding paper and cube nets. In its own frame it lies flat (y = 0)
 * over the rectangle x0..x0+w, z0..z0+h. Its frame sits at `at` in the parent's frame and turns `angle` degrees about `axis`.
 */
export type PanelObj = Base & {
  kind: "panel"; parent?: string; at?: Vec3; axis?: "x" | "z"; angle?: number;
  x0?: number; z0?: number; w: number; h: number; color?: string; back?: string; text?: string; textColor?: string;
  holes?: [number, number][]; cells?: { x: number; z: number; color: string }[]; lift?: number; grid?: boolean;
  /** Half-circle or circle cuts: centre (panel units), radius, start angle and sweep in degrees (0° = +x, 90° = towards −z). */
  arcs?: [number, number, number, number, number][];
  /** Transparent sheet: the paper is see-through, its coloured cells are not. */
  clearPaper?: boolean;
};
export type SolidObj = Base & {
  kind: "solid"; shape: "prism" | "pyramid" | "cone" | "cylinder" | "sphere" | "lshape" | "pointer";
  pos: Vec3; size: Vec3; rot?: Vec3; color?: string; dots?: Vec3[];
  /** Colours by the direction a face points (after `rot`): top, bottom, front (+z), back, right (+x), left. Sloping faces count as the side they lean to. */
  shade?: Partial<Record<FaceName, string>>;
};
/** A standing card (letters, a pixel pattern or a flag) for mirrors and turns. Turns `spin` degrees in its own plane; `flipX`/`flipY` mirror it. */
export type CardObj = Base & {
  kind: "card"; pos: Vec3; w: number; h: number; spin?: number; flipX?: number; flipY?: number; yaw?: number;
  text?: string; pixels?: string[]; flag?: boolean; color?: string; ink?: string;
  /** Filled shapes drawn on the card; points in card units 0…1 (x to the right, y downwards). */
  shapes?: { pts: [number, number][]; color?: string; stroke?: string; open?: boolean; width?: number }[];
  /** Folding the card about its own centre lines (degrees): `foldX` about the horizontal line, `foldY` about the vertical line; applied before `spin`. */
  foldX?: number; foldY?: number;
  /** Grid lines [columns, rows]; `dots` are punched holes (centres, card units). */
  grid?: [number, number]; dots?: [number, number][];
  /** A clock face with numbers; `hand` draws only a clock hand pointing at 12 (turn it with `spin`). */
  dial?: boolean; hand?: boolean;
  /** No background or border (for a hand or a shape laid over another card). */
  clear?: boolean;
};
/** A thin rectangle: a mirror, a cutting plane or a shadow wall. */
export type PlaneObj = Base & { kind: "plane"; pos: Vec3; rot?: Vec3; w: number; h: number; color?: string };
export type LabelObj = Base & { kind: "label"; pos: Vec3; text: string; color?: string; size?: number };
export type LineObj = Base & { kind: "line"; points: Vec3[]; color?: string; dashed?: boolean; width?: number };
export type ArrowObj = Base & { kind: "arrow"; from: Vec3; to: Vec3; color?: string };
export type DieObj = Base & { kind: "die"; pos: Vec3; faces: Partial<Record<FaceName, number>>; size?: number };

export type Obj = CubeObj | PanelObj | SolidObj | CardObj | PlaneObj | LabelObj | LineObj | ArrowObj | DieObj;

/** Camera: a named view, or angles in degrees (yaw round the scene, pitch above the ground). `zoom` > 1 comes closer. */
export type Camera = { view?: "iso" | "book" | "corner" | "top" | "front" | "right" | "left" | "back" | "iso-left"; yaw?: number; pitch?: number; zoom?: number; target?: Vec3 };

export type Step = { text: string; objects: Obj[]; camera?: Camera };
export type Visual = { title: string; steps: Step[] };

export const VIEWS: Record<NonNullable<Camera["view"]>, { yaw: number; pitch: number }> = {
  iso: { yaw: 30, pitch: 26 }, book: { yaw: 24, pitch: 22 }, corner: { yaw: 45, pitch: 32 }, "iso-left": { yaw: -35, pitch: 30 }, top: { yaw: 0, pitch: 89 },
  front: { yaw: 0, pitch: 4 }, right: { yaw: 90, pitch: 4 }, left: { yaw: -90, pitch: 4 }, back: { yaw: 180, pitch: 4 },
};

/** Checks a visual for mistakes an author can make: empty steps, repeated ids, panels whose parent is missing. */
export function checkVisual(v: Visual): string[] {
  const errs: string[] = [];
  if (!v.steps.length) errs.push("no steps");
  v.steps.forEach((s, i) => {
    if (!s.text.trim()) errs.push(`step ${i + 1}: no text`);
    const ids = new Set<string>();
    for (const o of s.objects) {
      if (ids.has(o.id)) errs.push(`step ${i + 1}: repeated id ${o.id}`);
      ids.add(o.id);
    }
    for (const o of s.objects) if (o.kind === "panel" && o.parent && !ids.has(o.parent)) errs.push(`step ${i + 1}: panel ${o.id} has no parent ${o.parent}`);
  });
  return errs;
}
