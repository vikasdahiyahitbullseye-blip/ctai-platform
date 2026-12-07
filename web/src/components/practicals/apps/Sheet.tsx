"use client";
// Spreadsheet simulator: type values and formulas, formula bar, select ranges (Shift+click), copy/paste and fill with
// relative references, AutoSum, formats, bold, sort, filter, charts and Save as.
import { useEffect, useMemo, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { COLS, addr, display, evaluate, parseAddr, rangeCells, shiftFormula, type Cell, type Chart, type SheetConfig, type SheetState, type Value } from "@/lib/practicals/apps/sheet";

type Pos = { c: number; r: number };
const CHART_COLOURS = ["#4472c4", "#ed7d31", "#a5a5a5", "#ffc000", "#5b9bd5", "#70ad47", "#264478", "#9e480e"];

function ChartSvg({ ch, values, hidden }: { ch: Chart; values: (a: string) => Value; hidden: number[] }) {
  const cells = rangeCells(ch.range);
  const p = parseAddr(ch.range.split(":")[0])!, q = parseAddr(ch.range.split(":")[1] ?? ch.range)!;
  const cols = Math.abs(q[0] - p[0]) + 1;
  const rows: Value[][] = []; for (let i = 0; i < cells.length; i += cols) rows.push(cells.slice(i, i + cols).map(values));
  const data = rows.filter((r, i) => typeof r[r.length - 1] === "number" && !hidden.includes(Math.min(p[1], q[1]) + i + 1)).map((r) => ({ label: String(r[0]), v: r[r.length - 1] as number }));
  const W = 260, H = 140, max = Math.max(1, ...data.map((d) => d.v));
  return (
    <svg width={W} height={H + 40} className="rounded border bg-white" data-chart={ch.type}>
      <text x={W / 2} y={16} textAnchor="middle" fontSize={12} fontWeight={700}>{ch.title || "Chart Title"}</text>
      {ch.type === "pie" ? (() => {
        const tot = data.reduce((a, d) => a + d.v, 0) || 1; let a0 = -Math.PI / 2;
        return data.map((d, i) => { const a1 = a0 + (d.v / tot) * Math.PI * 2; const big = a1 - a0 > Math.PI ? 1 : 0; const [x0, y0, x1, y1] = [90 + 60 * Math.cos(a0), 90 + 60 * Math.sin(a0), 90 + 60 * Math.cos(a1), 90 + 60 * Math.sin(a1)]; a0 = a1;
          return <g key={i}><path d={`M90 90 L${x0} ${y0} A60 60 0 ${big} 1 ${x1} ${y1}Z`} fill={CHART_COLOURS[i % 8]} stroke="#fff" /><rect x={190} y={40 + i * 16} width={9} height={9} fill={CHART_COLOURS[i % 8]} /><text x={203} y={48 + i * 16} fontSize={10}>{d.label}</text></g>; });
      })() : ch.type === "line" ? (
        <g><polyline fill="none" stroke="#4472c4" strokeWidth={2.5} points={data.map((d, i) => `${30 + (i * (W - 50)) / Math.max(1, data.length - 1)},${H - (d.v / max) * (H - 40)}`).join(" ")} />
          {data.map((d, i) => <text key={i} x={30 + (i * (W - 50)) / Math.max(1, data.length - 1)} y={H + 14} fontSize={9} textAnchor="middle">{d.label}</text>)}<line x1={20} y1={H} x2={W - 10} y2={H} stroke="#999" /></g>
      ) : ch.type === "bar" ? (
        data.map((d, i) => { const h = (H - 30) / Math.max(1, data.length); return <g key={i}><text x={58} y={34 + i * h + h / 2} fontSize={9} textAnchor="end">{d.label}</text><rect x={62} y={28 + i * h + 2} width={(d.v / max) * (W - 90)} height={h - 4} fill="#4472c4" /><text x={66 + (d.v / max) * (W - 90)} y={34 + i * h + h / 2} fontSize={9}>{d.v}</text></g>; })
      ) : (
        <g>{data.map((d, i) => { const w = (W - 40) / Math.max(1, data.length); const h = (d.v / max) * (H - 40); return <g key={i}><rect x={25 + i * w + 4} y={H - h} width={w - 8} height={h} fill="#4472c4" /><text x={25 + i * w + w / 2} y={H - h - 3} fontSize={9} textAnchor="middle">{d.v}</text><text x={25 + i * w + w / 2} y={H + 14} fontSize={9} textAnchor="middle">{d.label.slice(0, 8)}</text></g>; })}<line x1={20} y1={H} x2={W - 10} y2={H} stroke="#999" /></g>
      )}
    </svg>
  );
}

export default function Sheet({ config, onChange }: AppProps<SheetConfig, SheetState>) {
  const NC = Math.min(config.cols ?? 8, COLS.length), NR = config.rows ?? 15;
  const [cells, setCells] = useState<Record<string, Cell>>(() => Object.fromEntries(Object.entries(config.cells ?? {}).map(([k, v]) => [k, typeof v === "string" ? { raw: v } : { ...v }])));
  const [sel, setSel] = useState<Pos>({ c: 0, r: 0 });
  const [anchor, setAnchor] = useState<Pos>({ c: 0, r: 0 });
  const [edit, setEdit] = useState<string | null>(null);
  const [clip, setClip] = useState<{ from: Pos; w: number; h: number; raws: Cell[] } | null>(null);
  const [events, setEvents] = useState<string[]>([]);
  const [hidden, setHidden] = useState<number[]>([]);
  const [charts, setCharts] = useState<Chart[]>([]);
  const [sortedBy, setSortedBy] = useState<SheetState["sortedBy"]>(null);
  const [saved, setSaved] = useState<{ name: string; type: string }[]>([]);
  const [tab, setTab] = useState<"home" | "data" | "insert">("home");
  const [flt, setFlt] = useState({ op: ">=", v: "" });
  const [dlg, setDlg] = useState(false);
  const [fname, setFname] = useState("Book1"); const [ftype, setFtype] = useState("xlsx");
  const box = useRef<HTMLDivElement>(null);
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));

  const values = useMemo(() => { const out: Record<string, Value> = {}; for (const k of Object.keys(cells)) out[k] = evaluate(cells, k); return out; }, [cells]);
  const v = (a: string) => values[a] ?? "";
  useEffect(() => {
    const out: SheetState["cells"] = {};
    for (const [k, c] of Object.entries(cells)) if (c.raw !== "" || c.bold) out[k] = { raw: c.raw, value: values[k] ?? "", bold: !!c.bold, fmt: c.fmt ?? "general" };
    onChange({ cells: out, hidden, charts, events, saved, sortedBy });
  }, [cells, values, hidden, charts, events, saved, sortedBy, onChange]);

  const lo = { c: Math.min(sel.c, anchor.c), r: Math.min(sel.r, anchor.r) }, hi = { c: Math.max(sel.c, anchor.c), r: Math.max(sel.r, anchor.r) };
  const inSel = (c: number, r: number) => c >= lo.c && c <= hi.c && r >= lo.r && r <= hi.r;
  const rangeText = `${addr(lo.c, lo.r)}${lo.c !== hi.c || lo.r !== hi.r ? `:${addr(hi.c, hi.r)}` : ""}`;
  const cur = addr(sel.c, sel.r);
  const setRaw = (a: string, raw: string, extra?: Partial<Cell>) => setCells((x) => ({ ...x, [a]: { ...x[a], raw, ...extra } }));
  const go = (c: number, r: number, extend = false) => { const p = { c: Math.max(0, Math.min(NC - 1, c)), r: Math.max(0, Math.min(NR - 1, r)) }; setSel(p); if (!extend) setAnchor(p); };
  const commit = (dc = 0, dr = 1) => { if (edit !== null) { setRaw(cur, edit.trim()); ev(edit.startsWith("=") ? "formula" : "edit"); setEdit(null); } go(sel.c + dc, sel.r + dr); box.current?.focus(); };
  const lastRow = () => Math.max(0, ...Object.entries(cells).filter(([, c]) => c.raw !== "").map(([k]) => parseAddr(k)![1]));
  const usedCols = () => Math.max(0, ...Object.entries(cells).filter(([, c]) => c.raw !== "").map(([k]) => parseAddr(k)![0]));

  const copy = () => { const raws: Cell[] = []; for (let r = lo.r; r <= hi.r; r++) for (let c = lo.c; c <= hi.c; c++) raws.push({ ...(cells[addr(c, r)] ?? { raw: "" }) }); setClip({ from: lo, w: hi.c - lo.c + 1, h: hi.r - lo.r + 1, raws }); ev("copy"); };
  const paste = () => {
    if (!clip) return;
    const tw = Math.max(clip.w, hi.c - lo.c + 1), th = Math.max(clip.h, hi.r - lo.r + 1);
    setCells((x) => { const n = { ...x }; for (let r = 0; r < th; r++) for (let c = 0; c < tw; c++) { const src = clip.raws[(r % clip.h) * clip.w + (c % clip.w)]; const tc = lo.c + c, tr = lo.r + r; if (tc >= NC || tr >= NR) continue; n[addr(tc, tr)] = { ...src, raw: shiftFormula(src.raw, tr - (clip.from.r + (r % clip.h)), tc - (clip.from.c + (c % clip.w))) }; } return n; });
    ev("paste");
  };
  const fill = (down: boolean) => {
    setCells((x) => { const n = { ...x }; for (let r = lo.r; r <= hi.r; r++) for (let c = lo.c; c <= hi.c; c++) { const src = down ? addr(c, lo.r) : addr(lo.c, r); if ((down && r === lo.r) || (!down && c === lo.c)) continue; const s = x[src] ?? { raw: "" }; n[addr(c, r)] = { ...s, raw: shiftFormula(s.raw, down ? r - lo.r : 0, down ? 0 : c - lo.c) }; } return n; });
    ev(down ? "filldown" : "fillright");
  };
  const autosum = (fn: string) => {
    const num = (a: string) => typeof values[a] === "number";
    let r = sel.r - 1; while (r >= 0 && num(addr(sel.c, r))) r--;
    let f: string | null = r < sel.r - 1 ? `${addr(sel.c, r + 1)}:${addr(sel.c, sel.r - 1)}` : null;
    if (!f) { let c = sel.c - 1; while (c >= 0 && num(addr(c, sel.r))) c--; if (c < sel.c - 1) f = `${addr(c + 1, sel.r)}:${addr(sel.c - 1, sel.r)}`; }
    if (!f) return;
    setRaw(cur, `=${fn}(${f})`); ev("autosum"); ev("formula");
  };
  const sort = (desc: boolean) => {
    const last = lastRow(); if (last < 2) return;
    const W = usedCols();
    const rows = Array.from({ length: last }, (_, i) => i + 1).map((r) => ({ r, key: values[addr(sel.c, r)] ?? "" }));
    rows.sort((a, b) => { const x = a.key, y = b.key; const k = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)); return desc ? -k : k; });
    setCells((x) => { const n = { ...x }; rows.forEach((row, i) => { for (let c = 0; c <= W; c++) { const s = x[addr(c, row.r)]; const t = addr(c, i + 1); if (s) n[t] = { ...s, raw: shiftFormula(s.raw, i + 1 - row.r, 0) }; else delete n[t]; } }); return n; });
    setSortedBy({ col: COLS[sel.c], desc }); ev("sort");
  };
  const filter = () => {
    const last = lastRow(); const h: number[] = [];
    for (let r = 1; r <= last; r++) {
      const x = values[addr(sel.c, r)] ?? ""; const n = Number(flt.v); const isN = flt.v.trim() !== "" && !Number.isNaN(n) && typeof x === "number";
      const ok = flt.op === "contains" ? String(x).toLowerCase().includes(flt.v.toLowerCase()) : isN ? (flt.op === ">=" ? x >= n : flt.op === "<=" ? x <= n : flt.op === ">" ? x > n : flt.op === "<" ? x < n : x === n) : flt.op === "=" && String(x).toLowerCase() === flt.v.toLowerCase();
      if (!ok) h.push(r + 1);
    }
    setHidden(h); ev("filter");
  };
  const key = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === "INPUT" || (e.target as HTMLElement).tagName === "SELECT") return;
    const ctrl = e.ctrlKey || e.metaKey, k = e.key;
    if (ctrl && k.toLowerCase() === "c") copy();
    else if (ctrl && k.toLowerCase() === "v") paste();
    else if (ctrl && k.toLowerCase() === "d") fill(true);
    else if (ctrl && k.toLowerCase() === "r") fill(false);
    else if (ctrl && k.toLowerCase() === "b") bold();
    else if (k.startsWith("Arrow")) { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[k]!; go(sel.c + d[0], sel.r + d[1], e.shiftKey); }
    else if (k === "Enter") go(sel.c, sel.r + 1);
    else if (k === "Tab") go(sel.c + 1, sel.r);
    else if (k === "Delete" || k === "Backspace") { setCells((x) => { const n = { ...x }; rangeCells(rangeText).forEach((a) => delete n[a]); return n; }); ev("clear"); }
    else if (k === "F2") setEdit(cells[cur]?.raw ?? "");
    else if (k.length === 1 && !ctrl && !e.altKey) { setEdit(k); }
    else return;
    e.preventDefault();
  };
  const bold = () => { const on = !cells[cur]?.bold; setCells((x) => { const n = { ...x }; rangeCells(rangeText).forEach((a) => (n[a] = { ...(n[a] ?? { raw: "" }), bold: on })); return n; }); ev("bold"); };
  const fmtAll = (fmt: Cell["fmt"]) => { setCells((x) => { const n = { ...x }; rangeCells(rangeText).forEach((a) => (n[a] = { ...(n[a] ?? { raw: "" }), fmt })); return n; }); ev("format"); };
  const B = "rounded px-2 py-1 text-xs hover:bg-black/5 disabled:opacity-40";
  const shownRows = Array.from({ length: NR }, (_, r) => r).filter((r) => !hidden.includes(r + 1));

  return (
    <div className="w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-[#f3f3f3] text-[#1b1b1b] outline-none" data-app="sheet" ref={box} tabIndex={0} onKeyDown={key}>
      <div className="flex items-center justify-between bg-[#217346] px-3 py-1.5 text-xs text-white"><span>📗 {fname} - Sheet</span><span>—  ☐  ✕</span></div>
      <div className="flex gap-1 bg-[#217346] px-2 text-xs text-white">
        <button type="button" onClick={() => setDlg(true)} className="rounded-t px-3 py-1 hover:bg-white/20" data-testid="sh-file">File › Save as</button>
        {(["home", "data", "insert"] as const).map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-t px-3 py-1 capitalize ${tab === t ? "bg-[#f3f3f3] text-[#217346]" : "hover:bg-white/20"}`} data-tab={t}>{t}</button>)}
      </div>
      <div className="flex min-h-[40px] flex-wrap items-center gap-1 border-b border-black/10 px-2 py-1">
        {tab === "home" && <>
          <button type="button" className={B} onClick={copy} data-testid="sh-copy">⧉ Copy</button>
          <button type="button" className={B} onClick={paste} disabled={!clip} data-testid="sh-paste">📋 Paste</button>
          <button type="button" className={`${B} font-bold`} onClick={bold} data-testid="sh-bold">B</button>
          <select value="" onChange={(e) => fmtAll(e.target.value as Cell["fmt"])} className="rounded border text-xs" data-testid="sh-fmt"><option value="">Number format</option><option value="general">General</option><option value="number">Number (0.00)</option><option value="currency">Currency (₹)</option><option value="percent">Percent (%)</option></select>
          <span className="mx-1 h-5 w-px bg-black/20" />
          <select value="" onChange={(e) => autosum(e.target.value)} className="rounded border text-xs font-semibold" data-testid="sh-autosum"><option value="">Σ AutoSum</option>{["SUM", "AVERAGE", "MAX", "MIN", "COUNT"].map((f) => <option key={f} value={f}>{f[0] + f.slice(1).toLowerCase()}</option>)}</select>
          <button type="button" className={B} onClick={() => fill(true)} data-testid="sh-filldown">⬇ Fill Down</button>
          <button type="button" className={B} onClick={() => fill(false)} data-testid="sh-fillright">➡ Fill Right</button>
        </>}
        {tab === "data" && <>
          <span className="text-xs">Column {COLS[sel.c]}:</span>
          <button type="button" className={B} onClick={() => sort(false)} data-testid="sh-sortasc">A→Z Sort smallest to largest</button>
          <button type="button" className={B} onClick={() => sort(true)} data-testid="sh-sortdesc">Z→A Sort largest to smallest</button>
          <span className="mx-1 h-5 w-px bg-black/20" />
          <span className="text-xs">▽ Filter:</span>
          <select value={flt.op} onChange={(e) => setFlt({ ...flt, op: e.target.value })} className="rounded border text-xs" data-testid="sh-fop">{[">=", "<=", ">", "<", "=", "contains"].map((o) => <option key={o}>{o}</option>)}</select>
          <input value={flt.v} onChange={(e) => setFlt({ ...flt, v: e.target.value })} className="w-20 rounded border px-1 text-xs" data-testid="sh-fval" />
          <button type="button" className={B} onClick={filter} data-testid="sh-filter">Apply</button>
          <button type="button" className={B} onClick={() => { setHidden([]); ev("clearfilter"); }} disabled={!hidden.length}>Clear</button>
        </>}
        {tab === "insert" && <>
          <span className="text-xs">Chart from {rangeText}:</span>
          {(["column", "bar", "line", "pie"] as const).map((t) => <button key={t} type="button" className={`${B} capitalize`} onClick={() => { setCharts((c) => [...c, { type: t, range: rangeText, title: "" }]); ev("chart"); }} data-chart-btn={t}>{t === "column" ? "📊" : t === "bar" ? "📶" : t === "line" ? "📈" : "🥧"} {t}</button>)}
        </>}
      </div>
      <div className="flex items-center gap-2 border-b border-black/10 bg-white px-2 py-1 text-sm">
        <span className="w-20 rounded border px-1 text-xs" data-testid="sh-name">{rangeText}</span><span className="text-black/50">fx</span>
        <input value={edit ?? cells[cur]?.raw ?? ""} onChange={(e) => setEdit(e.target.value)} onFocus={() => edit === null && setEdit(cells[cur]?.raw ?? "")}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commit(); } else if (e.key === "Tab") { e.preventDefault(); commit(1, 0); } else if (e.key === "Escape") { setEdit(null); box.current?.focus(); } }}
          className="flex-1 rounded border px-2 py-0.5 font-mono text-xs" data-testid="sh-bar" />
      </div>
      <div className="relative">
      <div className="h-[330px] overflow-auto bg-white">
        <table className="border-collapse text-xs" style={{ tableLayout: "fixed" }}>
          <thead><tr><th className="sticky top-0 w-8 border border-black/15 bg-[#e6e6e6]" />{Array.from({ length: NC }, (_, c) => <th key={c} className={`sticky top-0 w-[86px] border border-black/15 font-normal ${c >= lo.c && c <= hi.c ? "bg-[#d3e7d9]" : "bg-[#e6e6e6]"}`}>{COLS[c]}{hidden.length > 0 && c === sel.c ? " ▽" : ""}</th>)}</tr></thead>
          <tbody>{shownRows.map((r) => (
            <tr key={r}><th className={`border border-black/15 font-normal ${r >= lo.r && r <= hi.r ? "bg-[#d3e7d9]" : "bg-[#e6e6e6]"}`}>{r + 1}</th>
              {Array.from({ length: NC }, (_, c) => {
                const a = addr(c, r), cell = cells[a], val = values[a] ?? "", isCur = c === sel.c && r === sel.r;
                return (
                  <td key={c} onMouseDown={(e) => { if (edit !== null && !isCur) { setRaw(cur, edit.trim()); setEdit(null); } go(c, r, e.shiftKey); }} onDoubleClick={() => setEdit(cell?.raw ?? "")} data-cell={a}
                    className={`h-6 max-w-[86px] overflow-hidden whitespace-nowrap border border-black/15 px-1 ${isCur ? "outline outline-2 -outline-offset-1 outline-[#217346]" : ""} ${inSel(c, r) && !isCur ? "bg-[#e3f1e8]" : ""} ${typeof val === "number" ? "text-right" : ""} ${cell?.bold ? "font-bold" : ""} ${typeof val === "string" && val.startsWith("#") ? "text-red-600" : ""}`}>
                    {isCur && edit !== null ? <input autoFocus value={edit} onChange={(e) => setEdit(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commit(); } else if (e.key === "Tab") { e.preventDefault(); commit(1, 0); } else if (e.key === "Escape") { setEdit(null); box.current?.focus(); } }} onFocus={(e) => { const l = e.target.value.length; e.target.setSelectionRange(l, l); }} className="w-full font-mono outline-none" data-testid="sh-input" /> : display(val, cell?.fmt)}
                  </td>
                );
              })}
            </tr>
          ))}</tbody>
        </table>
      </div>
        {charts.length > 0 && <div className="absolute right-3 top-7 flex max-h-[296px] flex-col gap-2 overflow-auto rounded-lg border bg-white/95 p-2 shadow-lg" data-testid="sh-charts">{charts.map((ch, i) => (
          <div key={i} className="space-y-1">
            <ChartSvg ch={ch} values={v} hidden={hidden} />
            <div className="flex gap-1"><input value={ch.title} onChange={(e) => setCharts((cs) => cs.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} placeholder="Chart title" className="flex-1 rounded border px-1 text-xs" data-testid={`sh-ctitle-${i}`} />
              <select value={ch.type} onChange={(e) => setCharts((cs) => cs.map((x, j) => (j === i ? { ...x, type: e.target.value as Chart["type"] } : x)))} className="rounded border text-xs">{["column", "bar", "line", "pie"].map((t) => <option key={t}>{t}</option>)}</select>
              <button type="button" className="rounded border px-1 text-xs" onClick={() => setCharts((cs) => cs.filter((_, j) => j !== i))}>✕</button></div>
          </div>
        ))}</div>}
      </div>
      <div className="flex justify-between bg-[#217346] px-3 py-0.5 text-[11px] text-white"><span>Ready{hidden.length ? ` · filter on: ${hidden.length} rows hidden` : ""}</span><span>Shift+click selects a range · Ctrl+C / Ctrl+V · Ctrl+D fill down · F2 edit</span></div>
      {dlg && <div className="flex flex-wrap items-center gap-2 border-t-2 border-black/20 bg-white p-3 text-sm"><b>Save as</b><input value={fname} onChange={(e) => setFname(e.target.value)} className="rounded border px-2 py-1" data-testid="sh-fname" />
        <select value={ftype} onChange={(e) => setFtype(e.target.value)} className="rounded border px-1 py-1" data-testid="sh-ftype"><option value="xlsx">Workbook (*.xlsx)</option><option value="csv">CSV (*.csv)</option><option value="pdf">PDF (*.pdf)</option></select>
        <button type="button" className="rounded bg-[#217346] px-3 py-1 text-white" data-testid="sh-dosave" onClick={() => { const n = fname.trim().replace(/\.(xlsx|csv|pdf)$/i, ""); if (!n) return; setSaved((x) => [...x, { name: n, type: ftype }]); ev("save"); setDlg(false); }}>Save</button>
        <button type="button" className="rounded border px-3 py-1" onClick={() => setDlg(false)}>Cancel</button></div>}
    </div>
  );
}
