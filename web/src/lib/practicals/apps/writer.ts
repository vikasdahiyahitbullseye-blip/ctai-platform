// A Word-style word processor. The editor's page is read back into this plain model after every change, so
// tasks can check the words, how they look (bold, size, colour…), paragraphs, lists, tables, pictures and layout.
export type Run = { text: string; b: boolean; i: boolean; u: boolean; colour: string; size: number; font: string; highlight: string | null };
export type Para = { tag: "p" | "h1" | "h2" | "h3" | "quote" | "li"; list: "ul" | "ol" | null; align: "left" | "center" | "right" | "justify"; spacing: number; text: string; runs: Run[] };
export type Table = { rows: number; cols: number; cells: string[][]; headerBold: boolean };
export type Layout = { orientation: "portrait" | "landscape"; margins: "normal" | "narrow" | "wide"; size: "A4" | "Letter"; header: string; footer: string; pageNumbers: boolean; pageColour: string | null };
export type MergeData = { fields: string[]; rows: Record<string, string>[] };
export type WriterConfig = { prompt?: string; html?: string; merge?: MergeData; tabs?: ("home" | "insert" | "layout" | "mailings")[] };
export type WriterState = {
  paras: Para[]; text: string; words: number; tables: Table[]; images: string[]; shapes: string[];
  events: string[]; saved: { name: string; type: string }[]; layout: Layout; replaced: number;
  merge: { fields: string[]; previewed: boolean; merged: number };
};

export const WCOLOURS: Record<string, string> = {
  black: "#000000", red: "#c00000", orange: "#ed7d31", yellow: "#ffff00", green: "#00b050", blue: "#0070c0",
  darkblue: "#002060", purple: "#7030a0", grey: "#7f7f7f", white: "#ffffff",
};
/** "rgb(192, 0, 0)" or "#c00000" → "red" (or the hex if it is not one of ours). */
export function colourName(css: string): string {
  const m = css.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  let hex = css.toLowerCase();
  if (m) {
    if (m[4] !== undefined && Number(m[4]) === 0) return "none";
    hex = "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
  }
  return Object.entries(WCOLOURS).find(([, v]) => v === hex)?.[0] ?? hex;
}

const low = (s: string) => s.toLowerCase();
const clean = (s: string) => s.replace(/\s+/g, " ").trim();
export const did = (s: WriterState, e: string) => s.events.includes(e);
export const hasText = (s: WriterState, t: string) => low(clean(s.text)).includes(low(clean(t)));
export const paraWith = (s: WriterState, t: string) => s.paras.find((p) => low(clean(p.text)).includes(low(clean(t))));
/** Every non-space letter of `phrase` (first place it appears) passes `test`. */
export function styled(s: WriterState, phrase: string, test: (r: Run) => boolean): boolean {
  for (const p of s.paras) {
    const chars: Run[] = [];
    let text = "";
    for (const r of p.runs) for (const ch of r.text) { chars.push(r); text += ch; }
    const at = low(text).indexOf(low(phrase));
    if (at < 0) continue;
    let any = false;
    for (let i = at; i < at + phrase.length; i++) { if (/\s/.test(text[i])) continue; any = true; if (!test(chars[i])) return false; }
    return any;
  }
  return false;
}
export const listItems = (s: WriterState, kind: "ul" | "ol") => s.paras.filter((p) => p.tag === "li" && p.list === kind && p.text.trim());
export const savedAs = (s: WriterState, name: string, type?: string) => s.saved.some((f) => low(f.name) === low(name) && (!type || f.type === type));
export const count = (s: WriterState, word: string) => (low(s.text).match(new RegExp(`\\b${word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "g")) ?? []).length;
