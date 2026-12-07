// A Paint-style drawing app: shapes, pencil, text, fill bucket, colours, select, copy and paste, resize,
// rotate, flip, crop, and Save as / Open with a file name and type.
export type ShapeKind = "rect" | "ellipse" | "line" | "triangle" | "star" | "heart" | "pencil" | "text";
export type Shape = {
  id: string; kind: ShapeKind; x: number; y: number; w: number; h: number;
  stroke: string; fill: string | null; size: number; rot: number; flipH: boolean; flipV: boolean;
  points?: [number, number][]; text?: string; font?: number;
};
export type PaintFile = { name: string; type: "png" | "jpg" | "bmp" | "gif"; shapes: Shape[]; w: number; h: number };
export type PaintConfig = { prompt?: string; files?: PaintFile[]; start?: Shape[] };
export type PaintState = {
  shapes: Shape[]; canvas: { w: number; h: number }; colours: string[]; events: string[];
  saved: { name: string; type: string }[]; opened: string[]; selected: number;
};

export const COLOURS: Record<string, string> = {
  black: "#000000", grey: "#7f7f7f", red: "#ed1c24", orange: "#ff7f27", yellow: "#fff200",
  green: "#22b14c", blue: "#3f48cc", sky: "#00a2e8", purple: "#a349a4", pink: "#ffaec9", brown: "#b97a57", white: "#ffffff",
};
/** The name of a colour value (e.g. "#ed1c24" → "red"), or the value itself. */
export const colourName = (v: string | null) => (v ? Object.entries(COLOURS).find(([, c]) => c === v)?.[0] ?? v : "none");

export const ofKind = (s: PaintState, k: ShapeKind) => s.shapes.filter((x) => x.kind === k);
export const has = (s: PaintState, k: ShapeKind, n = 1) => ofKind(s, k).length >= n;
export const filled = (s: PaintState, k: ShapeKind, colour?: string) =>
  ofKind(s, k).some((x) => x.fill !== null && (!colour || colourName(x.fill) === colour));
export const did = (s: PaintState, e: string) => s.events.includes(e);
export const savedAs = (s: PaintState, name: string, type?: string) =>
  s.saved.some((f) => f.name.toLowerCase() === name.toLowerCase() && (!type || f.type === type));
/** Text shapes contain this text (case-insensitive). */
export const hasText = (s: PaintState, t: string) => ofKind(s, "text").some((x) => (x.text ?? "").toLowerCase().includes(t.toLowerCase()));
