"use client";
// Database simulator: Design view (fields, data types, primary key), Datasheet (edit, add, delete, sort),
// Form (one record at a time), Query designer (fields, criteria, sort, run, save) and Report (group and summarise).
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { coerce, runQuery, type Cell, type Criterion, type DbConfig, type DbState, type Field, type FieldType, type Query, type Row } from "@/lib/practicals/apps/db";

const TYPES: FieldType[] = ["Short Text", "Number", "Currency", "Date", "Yes/No"];
type View = "datasheet" | "design" | "form" | "query" | "report";
const show = (v: Cell, t?: FieldType) => (v === null || v === undefined ? "" : typeof v === "boolean" ? (v ? "☑" : "☐") : t === "Currency" && typeof v === "number" ? `₹${v}` : String(v));

export default function Db({ config, onChange }: AppProps<DbConfig, DbState>) {
  const [fields, setFields] = useState<Field[]>(() => config.fields.map((f) => ({ ...f })));
  const [rows, setRows] = useState<Row[]>(() => config.rows.map((r) => ({ ...r })));
  const [view, setView] = useState<View>("datasheet");
  const [events, setEvents] = useState<string[]>([]);
  const [queries, setQueries] = useState<Query[]>([]);
  const [report, setReport] = useState<DbState["report"]>(null);
  const [sortedBy, setSortedBy] = useState<DbState["sortedBy"]>(null);
  const [selRow, setSelRow] = useState<number | null>(null);
  const [formAt, setFormAt] = useState(0);
  const [newField, setNewField] = useState("");
  const [q, setQ] = useState<{ fields: string[]; criteria: Record<string, { op: Criterion["op"]; value: string }>; sort: string; desc: boolean; name: string }>({ fields: [], criteria: {}, sort: "", desc: false, name: "Query1" });
  const [result, setResult] = useState<Row[] | null>(null);
  const [rg, setRg] = useState({ by: "", avg: "" });
  const [msg, setMsg] = useState<string | null>(null);
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));

  useEffect(() => { onChange({ table: config.table, fields, rows, queries, events, report, sortedBy }); }, [config.table, fields, rows, queries, events, report, sortedBy, onChange]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 3000); return () => clearTimeout(t); }, [msg]);

  const pk = fields.find((f) => f.pk);
  const dupKeys = pk ? rows.map((r) => r[pk.name]).filter((v, i, a) => v !== null && a.indexOf(v) !== i) : [];
  const setCell = (i: number, f: Field, raw: string) => {
    const v = coerce(f.type, raw);
    if (raw.trim() && v === null) { setMsg(`“${raw}” is not a valid ${f.type} for ${f.name}.`); ev("typeerror"); return; }
    if (f.pk && v !== null && rows.some((r, j) => j !== i && r[f.name] === v)) { setMsg(`${f.name} ${raw} is already used. A primary key must be unique.`); ev("pkerror"); return; }
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [f.name]: v } : r))); ev("edit");
  };
  const addRecord = (r?: Row) => { setRows((rs) => [...rs, r ?? Object.fromEntries(fields.map((f) => [f.name, null]))]); ev("addrecord"); };
  const sortBy = (f: string, desc: boolean) => {
    setRows((rs) => [...rs].sort((x, y) => { const a = x[f], b = y[f]; const k = typeof a === "number" && typeof b === "number" ? a - b : String(a ?? "").localeCompare(String(b ?? "")); return desc ? -k : k; }));
    setSortedBy({ field: f, desc }); ev("sort");
  };
  const changeType = (i: number, t: FieldType) => {
    const f = fields[i];
    const lost = rows.filter((r) => r[f.name] !== null && coerce(t, String(r[f.name])) === null).length;
    setFields((fs) => fs.map((x, j) => (j === i ? { ...x, type: t } : x)));
    setRows((rs) => rs.map((r) => ({ ...r, [f.name]: r[f.name] === null ? null : coerce(t, String(r[f.name])) })));
    ev("type"); if (lost) setMsg(`${lost} value(s) did not fit ${t} and were cleared.`);
  };
  const runQ = (save: boolean) => {
    if (!q.fields.length) { setMsg("Tick at least one field to show."); return; }
    const criteria: Criterion[] = Object.entries(q.criteria).filter(([, c]) => c.value.trim()).map(([field, c]) => ({ field, op: c.op, value: c.value }));
    const sort = q.sort ? { field: q.sort, desc: q.desc } : null;
    const res = runQuery(rows, { fields: q.fields, criteria, sort });
    setResult(res); ev("runquery");
    if (save) { setQueries((qs) => [...qs.filter((x) => x.name !== q.name), { name: q.name, fields: q.fields, criteria, sort, results: res }]); ev("savequery"); setMsg(`Saved query “${q.name}”.`); }
  };
  const makeReport = () => {
    if (!rg.by) return;
    const groups = new Map<string, Row[]>(); rows.forEach((r) => { const k = String(r[rg.by] ?? "(blank)"); groups.set(k, [...(groups.get(k) ?? []), r]); });
    const out = [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([key, rs]) => { const nums = rg.avg ? rs.map((r) => r[rg.avg]).filter((v): v is number => typeof v === "number") : []; return { key, count: rs.length, avg: rg.avg && nums.length ? Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100 : null }; });
    setReport({ groupBy: rg.by, avg: rg.avg || null, groups: out }); ev("report");
  };
  const B = "rounded border px-2 py-1 text-xs hover:bg-black/5";
  const fr = rows[formAt];

  return (
    <div className="w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-white text-[#1b1b1b]" data-app="db">
      <div className="flex items-center justify-between bg-[#a4373a] px-3 py-1.5 text-xs text-white"><span>🗃️ School.db — Database</span><span>Table: {config.table} · {rows.length} records</span></div>
      <div className="flex gap-1 bg-[#a4373a] px-2 text-xs text-white">
        {([["datasheet", "▦ Datasheet"], ["design", "📐 Design view"], ["form", "📋 Form"], ["query", "🔎 Query"], ["report", "📄 Report"]] as [View, string][]).map(([v, n]) => <button key={v} type="button" onClick={() => setView(v)} className={`rounded-t px-3 py-1 ${view === v ? "bg-white text-[#a4373a]" : "hover:bg-white/20"}`} data-view={v}>{n}</button>)}
      </div>
      {msg && <p className="bg-amber-50 px-3 py-1 text-xs text-amber-900" data-testid="db-msg">{msg}</p>}
      <div className="h-[420px] overflow-auto p-3 text-sm">
        {view === "datasheet" && <>
          <div className="mb-2 flex flex-wrap gap-1">
            <button type="button" className={B} onClick={() => addRecord()} data-testid="db-newrec">➕ New record</button>
            <button type="button" className={B} disabled={selRow === null} onClick={() => { if (selRow === null) return; setRows((rs) => rs.filter((_, i) => i !== selRow)); setSelRow(null); ev("deleterecord"); }} data-testid="db-delrec">🗑 Delete record</button>
            {dupKeys.length > 0 && <span className="text-xs text-red-700">⚠️ Duplicate {pk?.name}: {dupKeys.join(", ")}</span>}
          </div>
          <table className="border-collapse text-xs">
            <thead><tr><th className="w-6 border bg-gray-100" />{fields.map((f) => <th key={f.name} className="border bg-gray-100 px-1 py-1 text-left font-semibold">
              <span className="flex items-center gap-1">{f.pk && "🔑"}{f.name}<button type="button" title="Sort A→Z" onClick={() => sortBy(f.name, false)} data-sort={`${f.name}-asc`}>▲</button><button type="button" title="Sort Z→A" onClick={() => sortBy(f.name, true)} data-sort={`${f.name}-desc`}>▼</button></span></th>)}</tr></thead>
            <tbody>{rows.map((r, i) => (
              <tr key={i} className={selRow === i ? "bg-sky-50" : ""}><td className="cursor-pointer border bg-gray-50 text-center" onClick={() => setSelRow(i)} data-rowsel={i}>{selRow === i ? "▶" : ""}</td>
                {fields.map((f) => <td key={f.name} className="border p-0">{f.type === "Yes/No"
                  ? <input type="checkbox" checked={!!r[f.name]} onChange={(e) => setCell(i, f, e.target.checked ? "yes" : "no")} className="mx-2" />
                  : <input key={`${i}-${f.name}-${String(r[f.name])}`} defaultValue={show(r[f.name])} onBlur={(e) => { if (e.target.value !== show(r[f.name])) setCell(i, f, e.target.value); }} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} onFocus={() => setSelRow(i)}
                      className={`w-full min-w-[70px] px-1 py-0.5 outline-none focus:bg-yellow-50 ${f.type === "Number" || f.type === "Currency" ? "text-right" : ""}`} data-dbcell={`${i}-${f.name}`} />}</td>)}
              </tr>))}</tbody>
          </table>
        </>}
        {view === "design" && <>
          <table className="w-full border-collapse text-xs"><thead><tr className="bg-gray-100"><th className="border p-1">Key</th><th className="border p-1 text-left">Field name</th><th className="border p-1 text-left">Data type</th><th className="border p-1" /></tr></thead>
            <tbody>{fields.map((f, i) => <tr key={i}>
              <td className="border text-center"><button type="button" title="Set primary key" onClick={() => { setFields((fs) => fs.map((x, j) => ({ ...x, pk: j === i }))); ev("pk"); }} className={f.pk ? "" : "opacity-25"} data-pk={f.name}>🔑</button></td>
              <td className="border p-0"><input value={f.name} onChange={(e) => { const n = e.target.value; const old = f.name; setFields((fs) => fs.map((x, j) => (j === i ? { ...x, name: n } : x))); setRows((rs) => rs.map((r) => { const { [old]: v, ...rest } = r; return { ...rest, [n]: v ?? null }; })); ev("rename"); }} className="w-full px-1 py-0.5" data-fname={i} /></td>
              <td className="border p-0"><select value={f.type} onChange={(e) => changeType(i, e.target.value as FieldType)} className="w-full" data-ftype={f.name}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></td>
              <td className="border text-center"><button type="button" onClick={() => { setFields((fs) => fs.filter((_, j) => j !== i)); setRows((rs) => rs.map((r) => { const { [f.name]: _drop, ...rest } = r; void _drop; return rest; })); ev("deletefield"); }} className="px-1" aria-label={`Delete ${f.name}`}>✕</button></td></tr>)}</tbody></table>
          <div className="mt-2 flex gap-2"><input value={newField} onChange={(e) => setNewField(e.target.value)} placeholder="New field name" className="rounded border px-2 py-1 text-xs" data-testid="db-newfield" />
            <button type="button" className={B} onClick={() => { const n = newField.trim(); if (!n || fields.some((f) => f.name.toLowerCase() === n.toLowerCase())) return; setFields((fs) => [...fs, { name: n, type: "Short Text" }]); setRows((rs) => rs.map((r) => ({ ...r, [n]: null }))); setNewField(""); ev("addfield"); }} data-testid="db-addfield">➕ Add field</button></div>
          <p className="mt-3 text-xs text-gray-600">A <b>primary key</b> 🔑 is a field whose value is different for every record, such as an ID number.</p>
        </>}
        {view === "form" && <div className="max-w-md">
          {fr ? fields.map((f) => <label key={`${formAt}-${f.name}`} className="mb-2 flex items-center gap-2 text-xs"><span className="w-28 text-right font-semibold">{f.pk && "🔑 "}{f.name}</span>
            {f.type === "Yes/No" ? <input type="checkbox" checked={!!fr[f.name]} onChange={(e) => setCell(formAt, f, e.target.checked ? "yes" : "no")} /> : <input defaultValue={show(fr[f.name])} onBlur={(e) => { if (e.target.value !== show(fr[f.name])) setCell(formAt, f, e.target.value); }} className="flex-1 rounded border px-2 py-1" data-formfield={f.name} />}</label>) : <p className="text-xs">No records.</p>}
          <div className="mt-3 flex items-center gap-2 text-xs"><button type="button" className={B} onClick={() => setFormAt((a) => Math.max(0, a - 1))}>◀</button><span>Record {formAt + 1} of {rows.length}</span><button type="button" className={B} onClick={() => setFormAt((a) => Math.min(rows.length - 1, a + 1))} data-testid="db-formnext">▶</button>
            <button type="button" className={B} onClick={() => { addRecord(); setFormAt(rows.length); ev("formnew"); }} data-testid="db-formnew">➕ New (blank) record</button></div>
        </div>}
        {view === "query" && <>
          <table className="border-collapse text-xs"><tbody>
            <tr><th className="border bg-gray-100 px-2 text-left">Field</th>{fields.map((f) => <td key={f.name} className="border px-2 font-semibold">{f.name}</td>)}</tr>
            <tr><th className="border bg-gray-100 px-2 text-left">Show</th>{fields.map((f) => <td key={f.name} className="border text-center"><input type="checkbox" checked={q.fields.includes(f.name)} onChange={(e) => setQ({ ...q, fields: e.target.checked ? fields.map((x) => x.name).filter((n) => n === f.name || q.fields.includes(n)) : q.fields.filter((n) => n !== f.name) })} data-qshow={f.name} /></td>)}</tr>
            <tr><th className="border bg-gray-100 px-2 text-left">Criteria</th>{fields.map((f) => { const c = q.criteria[f.name] ?? { op: "=", value: "" }; return <td key={f.name} className="border p-0.5"><div className="flex"><select value={c.op} onChange={(e) => setQ({ ...q, criteria: { ...q.criteria, [f.name]: { ...c, op: e.target.value as Criterion["op"] } } })} className="text-[11px]" data-qop={f.name}>{["=", "<>", ">", "<", ">=", "<=", "like"].map((o) => <option key={o}>{o}</option>)}</select><input value={c.value} onChange={(e) => setQ({ ...q, criteria: { ...q.criteria, [f.name]: { ...c, value: e.target.value } } })} className="w-16 border px-1" data-qval={f.name} /></div></td>; })}</tr>
            <tr><th className="border bg-gray-100 px-2 text-left">Sort</th>{fields.map((f) => <td key={f.name} className="border p-0.5"><select value={q.sort === f.name ? (q.desc ? "desc" : "asc") : ""} onChange={(e) => setQ({ ...q, sort: e.target.value ? f.name : q.sort === f.name ? "" : q.sort, desc: e.target.value === "desc" })} className="text-[11px]" data-qsort={f.name}><option value="">—</option><option value="asc">Ascending</option><option value="desc">Descending</option></select></td>)}</tr>
          </tbody></table>
          <p className="mt-1 text-[11px] text-gray-500">Text criteria: =7B · like A* (starts with A) · like *a (ends with a). Number criteria: &gt;= 60.</p>
          <div className="mt-2 flex items-center gap-2"><button type="button" className="rounded bg-[#a4373a] px-3 py-1 text-xs text-white" onClick={() => runQ(false)} data-testid="db-run">❗ Run</button>
            <input value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} className="rounded border px-2 py-1 text-xs" data-testid="db-qname" /><button type="button" className={B} onClick={() => runQ(true)} data-testid="db-saveq">💾 Save query</button></div>
          {result && <div className="mt-3"><p className="mb-1 text-xs font-semibold">{result.length} record(s)</p><table className="border-collapse text-xs" data-testid="db-result"><thead><tr>{q.fields.map((f) => <th key={f} className="border bg-gray-100 px-2">{f}</th>)}</tr></thead><tbody>{result.map((r, i) => <tr key={i}>{q.fields.map((f) => <td key={f} className="border px-2">{show(r[f])}</td>)}</tr>)}</tbody></table></div>}
          {queries.length > 0 && <p className="mt-3 text-xs">Saved queries: {queries.map((x) => x.name).join(", ")}</p>}
        </>}
        {view === "report" && <>
          <div className="flex flex-wrap items-center gap-2 text-xs">Group by <select value={rg.by} onChange={(e) => setRg({ ...rg, by: e.target.value })} className="rounded border" data-testid="db-groupby"><option value="">choose</option>{fields.map((f) => <option key={f.name}>{f.name}</option>)}</select>
            and show the average of <select value={rg.avg} onChange={(e) => setRg({ ...rg, avg: e.target.value })} className="rounded border" data-testid="db-avg"><option value="">(none)</option>{fields.filter((f) => f.type === "Number" || f.type === "Currency").map((f) => <option key={f.name}>{f.name}</option>)}</select>
            <button type="button" className="rounded bg-[#a4373a] px-3 py-1 text-white" onClick={makeReport} data-testid="db-makereport">Create report</button></div>
          {report && <div className="mt-3 max-w-md rounded border p-4 shadow" data-testid="db-report"><h3 className="text-lg font-bold">{config.table} by {report.groupBy}</h3>
            {report.groups.map((g) => <div key={g.key} className="mt-2 border-b pb-1"><p className="font-semibold">{report.groupBy}: {g.key}</p><p className="text-xs">Records: {g.count}{g.avg !== null && ` · Average ${report.avg}: ${g.avg}`}</p></div>)}
            <p className="mt-2 text-xs text-gray-500">Page 1 of 1</p></div>}
        </>}
      </div>
    </div>
  );
}
