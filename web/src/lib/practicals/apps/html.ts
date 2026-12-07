// An HTML and CSS editor with a live preview. The page is read back into a list of elements with their text,
// attributes and computed style, so tasks can check what the student built.
export type El = { tag: string; text: string; attrs: Record<string, string>; parent: string; style: { color: string; background: string; fontSize: number; textAlign: string; fontWeight: number; fontFamily: string; border: boolean; fontStyle: string } };
export type HtmlConfig = { prompt?: string; start?: string };
export type HtmlState = { code: string; title: string; els: El[]; problems: string[]; events: string[]; saved: string[]; css: string };

const NAMED: Record<string, string> = {
  black: "0,0,0", white: "255,255,255", red: "255,0,0", green: "0,128,0", blue: "0,0,255", yellow: "255,255,0", orange: "255,165,0",
  purple: "128,0,128", pink: "255,192,203", gray: "128,128,128", grey: "128,128,128", navy: "0,0,128", teal: "0,128,128", maroon: "128,0,0",
  brown: "165,42,42", lime: "0,255,0", aqua: "0,255,255", lightblue: "173,216,230", lightgreen: "144,238,144", lightyellow: "255,255,224",
  darkgreen: "0,100,0", darkblue: "0,0,139", skyblue: "135,206,235", gold: "255,215,0", silver: "192,192,192", violet: "238,130,238",
};
/** "rgb(0, 0, 255)" → "blue" (or the rgb triple); transparent → "none". */
export function cssColour(v: string): string {
  const m = v.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m) return v;
  if (m[4] !== undefined && Number(m[4]) === 0) return "none";
  const t = `${m[1]},${m[2]},${m[3]}`;
  return Object.entries(NAMED).find(([, x]) => x === t)?.[0] ?? t;
}
const VOID = new Set(["br", "hr", "img", "meta", "link", "input", "area", "base", "col", "embed", "source", "track", "wbr", "!doctype"]);
/** Tags opened but never closed, or closed in the wrong order. */
export function tagProblems(code: string): string[] {
  const out: string[] = []; const stack: { tag: string; line: number }[] = [];
  const src = code.replace(/<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, " "));
  const re = /<(\/?)([a-zA-Z!][a-zA-Z0-9]*)([^>]*)>/g; let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    const tag = m[2].toLowerCase(); const line = src.slice(0, m.index).split("\n").length;
    if (VOID.has(tag) || m[3].trim().endsWith("/")) continue;
    if (tag === "style" || tag === "script") { const end = src.toLowerCase().indexOf(`</${tag}>`, re.lastIndex); if (end < 0) { out.push(`<${tag}> on line ${line} is never closed.`); break; } re.lastIndex = end + tag.length + 3; continue; }
    if (!m[1]) { stack.push({ tag, line }); continue; }
    const i = stack.map((x) => x.tag).lastIndexOf(tag);
    if (i < 0) { out.push(`</${tag}> on line ${line} has no matching <${tag}>.`); continue; }
    for (const x of stack.splice(i).slice(1).reverse()) if (!["p", "li", "td", "th", "tr"].includes(x.tag)) out.push(`<${x.tag}> on line ${x.line} is not closed before </${tag}>.`);
  }
  for (const x of stack) if (!["p", "li", "td", "th", "tr", "html", "body", "head"].includes(x.tag)) out.push(`<${x.tag}> on line ${x.line} is never closed.`);
  return out;
}

const low = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
export const did = (s: HtmlState, e: string) => s.events.includes(e);
export const all = (s: HtmlState, tag: string) => s.els.filter((e) => e.tag === tag);
export const first = (s: HtmlState, tag: string) => s.els.find((e) => e.tag === tag);
export const withText = (s: HtmlState, tag: string, text: string) => s.els.find((e) => e.tag === tag && low(e.text).includes(low(text)));
export const inside = (s: HtmlState, tag: string, parent: string) => s.els.filter((e) => e.tag === tag && e.parent === parent);
/** The code (not the page) contains this, ignoring case and spaces. */
export const codeHas = (s: HtmlState, t: string) => s.code.toLowerCase().replace(/\s+/g, "").includes(t.toLowerCase().replace(/\s+/g, ""));
