// A small database (DBMS) app: one table with a design view (field names, data types, primary key), a datasheet,
// a form, a query designer (fields, criteria, sort) and a grouped report.
export type FieldType = "Short Text" | "Number" | "Currency" | "Date" | "Yes/No";
export type Field = { name: string; type: FieldType; pk?: boolean };
export type Cell = string | number | boolean | null;
export type Row = Record<string, Cell>;
export type Criterion = { field: string; op: "=" | "<>" | ">" | "<" | ">=" | "<=" | "like"; value: string };
export type Query = { name: string; fields: string[]; criteria: Criterion[]; sort: { field: string; desc: boolean } | null; results: Row[] };
export type DbConfig = { prompt?: string; table: string; fields: Field[]; rows: Row[] };
export type DbState = { table: string; fields: Field[]; rows: Row[]; queries: Query[]; events: string[]; report: { groupBy: string; avg: string | null; groups: { key: string; count: number; avg: number | null }[] } | null; sortedBy: { field: string; desc: boolean } | null };

/** Turn typed text into a value of the field's type (null if it does not fit). */
export function coerce(type: FieldType, v: string): Cell {
  const t = v.trim();
  if (t === "") return null;
  if (type === "Number" || type === "Currency") { const n = Number(t.replace(/[₹,]/g, "")); return Number.isNaN(n) ? null : n; }
  if (type === "Yes/No") return /^(yes|true|1|y)$/i.test(t);
  if (type === "Date") return /^\d{4}-\d{2}-\d{2}$/.test(t) ? t : null;
  return t;
}
/** Does a value pass one criterion? `like` uses * as a wildcard (e.g. A* = starts with A). */
export function passes(v: Cell, c: Criterion): boolean {
  if (c.value.trim() === "") return true;
  if (c.op === "like") { const re = new RegExp(`^${c.value.trim().replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".")}$`, "i"); return re.test(String(v ?? "")); }
  const n = Number(c.value);
  const [a, b] = typeof v === "number" && !Number.isNaN(n) ? [v, n] : [String(v ?? "").toLowerCase(), c.value.trim().toLowerCase()];
  switch (c.op) { case "=": return a === b; case "<>": return a !== b; case ">": return a > b; case "<": return a < b; case ">=": return a >= b; case "<=": return a <= b; }
  return false;
}
export function runQuery(rows: Row[], q: Omit<Query, "results" | "name">): Row[] {
  let out = rows.filter((r) => q.criteria.every((c) => passes(r[c.field], c)));
  if (q.sort) { const { field, desc } = q.sort; out = [...out].sort((x, y) => { const a = x[field], b = y[field]; const k = typeof a === "number" && typeof b === "number" ? a - b : String(a ?? "").localeCompare(String(b ?? "")); return desc ? -k : k; }); }
  return out.map((r) => Object.fromEntries(q.fields.map((f) => [f, r[f] ?? null])));
}

const low = (s: string) => s.toLowerCase().trim();
export const did = (s: DbState, e: string) => s.events.includes(e);
export const field = (s: DbState, name: string) => s.fields.find((f) => low(f.name) === low(name));
export const rowWhere = (s: DbState, f: string, v: Cell) => s.rows.find((r) => (typeof v === "string" ? low(String(r[f] ?? "")) === low(v) : r[f] === v));
export const queryWhere = (s: DbState, test: (q: Query) => boolean) => s.queries.some(test);
