// A small spreadsheet: cells with values or formulas (=A1+B1, =SUM(A1:A5), =IF(B2>=40,"Pass","Fail") …),
// relative and $absolute references, copy/fill with reference shifting, formats, sort, filter and charts.
export type Value = number | string | boolean;
export type Cell = { raw: string; bold?: boolean; fmt?: "general" | "number" | "currency" | "percent" };
export type Chart = { type: "column" | "bar" | "line" | "pie"; range: string; title: string };
export type SheetConfig = { prompt?: string; cells?: Record<string, Cell | string>; cols?: number; rows?: number };
export type SheetState = {
  cells: Record<string, { raw: string; value: Value; bold: boolean; fmt: string }>;
  hidden: number[]; charts: Chart[]; events: string[]; saved: { name: string; type: string }[]; sortedBy: { col: string; desc: boolean } | null;
};

export const COLS = "ABCDEFGHIJ";
export const colIndex = (c: string) => COLS.indexOf(c.toUpperCase());
export const addr = (c: number, r: number) => `${COLS[c]}${r + 1}`;
export function parseAddr(a: string): [number, number] | null {
  const m = a.toUpperCase().replace(/\$/g, "").match(/^([A-J])(\d{1,2})$/);
  return m ? [colIndex(m[1]), Number(m[2]) - 1] : null;
}
export function rangeCells(r: string): string[] {
  const [a, b] = r.toUpperCase().replace(/\$/g, "").split(":");
  const p = parseAddr(a), q = parseAddr(b ?? a);
  if (!p || !q) return [];
  const out: string[] = [];
  for (let rr = Math.min(p[1], q[1]); rr <= Math.max(p[1], q[1]); rr++) for (let c = Math.min(p[0], q[0]); c <= Math.max(p[0], q[0]); c++) out.push(addr(c, rr));
  return out;
}

/** Shift the relative references in a formula by dr rows and dc columns ($ parts stay fixed). */
export function shiftFormula(raw: string, dr: number, dc: number): string {
  if (!raw.startsWith("=")) return raw;
  return raw.replace(/("[^"]*")|(\$?)([A-J])(\$?)(\d{1,2})(?![\d(])/gi, (m, str, d1, col, d2, row) => {
    if (str) return str;
    const c = d1 ? col.toUpperCase() : COLS[colIndex(col) + dc] ?? "#REF!";
    const r = d2 ? Number(row) : Number(row) + dr;
    return r < 1 || c === "#REF!" ? "#REF!" : `${d1}${c}${d2}${r}`;
  });
}

// ── formula evaluation ──────────────────────────────────────────────────────
type Tok = { t: "num" | "str" | "ref" | "range" | "fn" | "op" | "(" | ")" | ","; v: string };
function lex(src: string): Tok[] {
  const out: Tok[] = []; let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === '"') { const j = src.indexOf('"', i + 1); if (j < 0) throw new Error("#VALUE!"); out.push({ t: "str", v: src.slice(i + 1, j) }); i = j + 1; continue; }
    const num = src.slice(i).match(/^\d+(\.\d+)?/);
    if (num) { out.push({ t: "num", v: num[0] }); i += num[0].length; continue; }
    const rg = src.slice(i).match(/^\$?[A-Ja-j]\$?\d{1,2}:\$?[A-Ja-j]\$?\d{1,2}/);
    if (rg) { out.push({ t: "range", v: rg[0] }); i += rg[0].length; continue; }
    const fn = src.slice(i).match(/^[A-Za-z]+(?=\()/);
    if (fn) { out.push({ t: "fn", v: fn[0].toUpperCase() }); i += fn[0].length; continue; }
    const ref = src.slice(i).match(/^\$?[A-Ja-j]\$?\d{1,2}/);
    if (ref) { out.push({ t: "ref", v: ref[0] }); i += ref[0].length; continue; }
    const op = src.slice(i).match(/^(<=|>=|<>|[-+*/^&=<>%])/);
    if (op) { out.push({ t: "op", v: op[0] }); i += op[0].length; continue; }
    if ("(),".includes(ch)) { out.push({ t: ch as "(" | ")" | ",", v: ch }); i++; continue; }
    if (/[A-Za-z]/.test(ch)) throw new Error("#NAME?");
    throw new Error("#VALUE!");
  }
  return out;
}
const num = (v: Value): number => {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v === "") return 0;
  const n = Number(v); if (Number.isNaN(n)) throw new Error("#VALUE!"); return n;
};
const ERR = /^#(DIV\/0!|VALUE!|REF!|NAME\?|CIRC!|N\/A)$/;

export function evaluate(cells: Record<string, Cell>, at: string, stack: Set<string> = new Set()): Value {
  const c = cells[at];
  if (!c || c.raw === "") return "";
  if (!c.raw.startsWith("=")) { const n = Number(c.raw); return c.raw.trim() !== "" && !Number.isNaN(n) ? n : c.raw; }
  if (stack.has(at)) return "#CIRC!";
  stack.add(at);
  try {
    const toks = lex(c.raw.slice(1)); let p = 0;
    const peek = () => toks[p]; const take = () => toks[p++];
    const get = (a: string): Value => { const v = evaluate(cells, a.toUpperCase().replace(/\$/g, ""), stack); if (typeof v === "string" && ERR.test(v)) throw new Error(v); return v; };
    const args = (): (Value | Value[])[] => {
      const out: (Value | Value[])[] = []; take();
      if (peek()?.t === ")") { take(); return out; }
      for (;;) {
        if (peek()?.t === "range") out.push(rangeCells(take().v).map(get)); else out.push(cmp());
        const t = take(); if (t?.t === ")") return out; if (t?.t !== ",") throw new Error("#VALUE!");
      }
    };
    const flat = (a: (Value | Value[])[]) => a.flatMap((x) => (Array.isArray(x) ? x : [x]));
    const nums = (a: (Value | Value[])[]) => a.flatMap((x) => (Array.isArray(x) ? x.filter((v) => typeof v === "number") as number[] : [num(x)]));
    const crit = (v: Value, c: Value) => {
      const s = String(c); const m = s.match(/^(<=|>=|<>|<|>|=)?(.*)$/)!; const op = m[1] ?? "="; const rhs = m[2];
      const a = typeof v === "number" && rhs !== "" && !Number.isNaN(Number(rhs)) ? Number(rhs) : rhs.toLowerCase();
      const l = typeof a === "number" ? (typeof v === "number" ? v : NaN) : String(v).toLowerCase();
      return op === "=" ? l === a : op === "<>" ? l !== a : op === "<" ? l < a : op === ">" ? l > a : op === "<=" ? l <= a : l >= a;
    };
    const call = (fn: string): Value => {
      const a = args();
      switch (fn) {
        case "SUM": return nums(a).reduce((x, y) => x + y, 0);
        case "AVERAGE": { const n = nums(a); if (!n.length) throw new Error("#DIV/0!"); return n.reduce((x, y) => x + y, 0) / n.length; }
        case "MAX": { const n = nums(a); return n.length ? Math.max(...n) : 0; }
        case "MIN": { const n = nums(a); return n.length ? Math.min(...n) : 0; }
        case "COUNT": return flat(a).filter((v) => typeof v === "number").length;
        case "COUNTA": return flat(a).filter((v) => v !== "").length;
        case "COUNTIF": return (Array.isArray(a[0]) ? a[0] : [a[0]]).filter((v) => crit(v, a[1] as Value)).length;
        case "IF": return (a[0] as Value) === true || (typeof a[0] === "number" && a[0] !== 0) ? (a[1] as Value) ?? true : (a[2] as Value) ?? false;
        case "ROUND": return Math.round(num(a[0] as Value) * 10 ** num((a[1] as Value) ?? 0)) / 10 ** num((a[1] as Value) ?? 0);
        case "ABS": return Math.abs(num(a[0] as Value));
        default: throw new Error("#NAME?");
      }
    };
    const atom = (): Value => {
      const t = take(); if (!t) throw new Error("#VALUE!");
      if (t.t === "num") return Number(t.v);
      if (t.t === "str") return t.v;
      if (t.t === "ref") { const v = get(t.v); return v; }
      if (t.t === "fn") return call(t.v);
      if (t.t === "(") { const v = cmp(); if (take()?.t !== ")") throw new Error("#VALUE!"); return v; }
      if (t.t === "op" && t.v === "-") return -num(unary());
      if (t.t === "op" && t.v === "+") return num(unary());
      throw new Error("#VALUE!");
    };
    const unary = (): Value => { let v = atom(); while (peek()?.t === "op" && peek().v === "%") { take(); v = num(v) / 100; } return v; };
    const pow = (): Value => { let v = unary(); while (peek()?.t === "op" && peek().v === "^") { take(); v = num(v) ** num(unary()); } return v; };
    const mul = (): Value => { let v = pow(); while (peek()?.t === "op" && "*/".includes(peek().v)) { const o = take().v; const r = num(pow()); if (o === "/" && r === 0) throw new Error("#DIV/0!"); v = o === "*" ? num(v) * r : num(v) / r; } return v; };
    const add = (): Value => { let v = mul(); while (peek()?.t === "op" && "+-".includes(peek().v)) { const o = take().v; const r = num(mul()); v = o === "+" ? num(v) + r : num(v) - r; } return v; };
    const cat = (): Value => { let v = add(); while (peek()?.t === "op" && peek().v === "&") { take(); v = `${v}${add()}`; } return v; };
    const cmp = (): Value => {
      const v = cat();
      if (peek()?.t === "op" && ["=", "<>", "<", ">", "<=", ">="].includes(peek().v)) {
        const o = take().v; const r = cat();
        const [x, y] = typeof v === "number" && typeof r === "number" ? [v, r] : [String(v).toLowerCase(), String(r).toLowerCase()];
        return o === "=" ? x === y : o === "<>" ? x !== y : o === "<" ? x < y : o === ">" ? x > y : o === "<=" ? x <= y : x >= y;
      }
      return v;
    };
    const v = cmp();
    if (p < toks.length) throw new Error("#VALUE!");
    return typeof v === "number" && !Number.isFinite(v) ? "#DIV/0!" : v;
  } catch (e) {
    const m = (e as Error).message; return ERR.test(m) ? m : "#VALUE!";
  } finally { stack.delete(at); }
}

export function display(v: Value, fmt = "general"): string {
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v !== "number") return v;
  if (fmt === "currency") return `₹${v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (fmt === "percent") return `${Math.round(v * 10000) / 100}%`;
  if (fmt === "number") return v.toFixed(2);
  return String(Math.round(v * 1e9) / 1e9);
}

// ── task helpers ────────────────────────────────────────────────────────────
export const did = (s: SheetState, e: string) => s.events.includes(e);
export const val = (s: SheetState, a: string): Value => s.cells[a.toUpperCase()]?.value ?? "";
export const raw = (s: SheetState, a: string) => s.cells[a.toUpperCase()]?.raw ?? "";
export const isFormula = (s: SheetState, a: string, fn?: string) => { const r = raw(s, a).toUpperCase(); return r.startsWith("=") && (!fn || r.includes(`${fn.toUpperCase()}(`)); };
export const near = (v: Value, n: number) => typeof v === "number" && Math.abs(v - n) < 0.01;
/** Column values for rows from..to (1-based, inclusive). */
export const column = (s: SheetState, col: string, from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => val(s, `${col}${from + i}`));
export const savedAs = (s: SheetState, name: string, type?: string) => s.saved.some((f) => f.name.toLowerCase() === name.toLowerCase() && (!type || f.type === type));
