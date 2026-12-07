"use client";
// Paint simulator: draw shapes (outline colour 1, fill colour 2), pencil, text, fill bucket, eraser, select and move,
// copy/cut/paste, resize, rotate, flip, crop, undo, and File › New / Save as / Open.
import { useEffect, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { COLOURS, colourName, type PaintConfig, type PaintFile, type PaintState, type Shape, type ShapeKind } from "@/lib/practicals/apps/paint";

type Tool = "select" | "pencil" | "text" | "fill" | "eraser" | Exclude<ShapeKind, "pencil" | "text">;
const SHAPES: { k: Tool; icon: string; name: string }[] = [
  { k: "line", icon: "╱", name: "Line" }, { k: "rect", icon: "▭", name: "Rectangle" }, { k: "ellipse", icon: "◯", name: "Oval" },
  { k: "triangle", icon: "△", name: "Triangle" }, { k: "star", icon: "☆", name: "Star" }, { k: "heart", icon: "♡", name: "Heart" },
];
const TOOLS: { k: Tool; icon: string; name: string }[] = [
  { k: "select", icon: "⬚", name: "Select" }, { k: "pencil", icon: "✏️", name: "Pencil" }, { k: "fill", icon: "🪣", name: "Fill with colour" },
  { k: "text", icon: "A", name: "Text" }, { k: "eraser", icon: "🧽", name: "Eraser" },
];
let seq = 0;
const nid = () => `s${Date.now().toString(36)}${(seq++).toString(36)}`;
const clone = (x: Shape[]) => x.map((s) => ({ ...s, points: s.points?.map((p) => [...p] as [number, number]) }));

function norm(s: Shape): Shape {
  if (s.kind === "line" || s.kind === "pencil") return s;
  return { ...s, x: Math.min(s.x, s.x + s.w), y: Math.min(s.y, s.y + s.h), w: Math.abs(s.w), h: Math.abs(s.h) };
}
function starPts(x: number, y: number, w: number, h: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.4 : 1;
    pts.push(`${x + w / 2 + (r * w * Math.cos(a)) / 2},${y + h / 2 + (r * h * Math.sin(a)) / 2}`);
  }
  return pts.join(" ");
}
function ShapeSvg({ s, sel }: { s: Shape; sel?: boolean }) {
  const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
  const tf = `rotate(${s.rot} ${cx} ${cy}) translate(${cx} ${cy}) scale(${s.flipH ? -1 : 1} ${s.flipV ? -1 : 1}) translate(${-cx} ${-cy})`;
  const p = { stroke: s.stroke, strokeWidth: s.size, fill: s.fill ?? "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  let el: React.ReactNode;
  switch (s.kind) {
    case "rect": el = <rect x={s.x} y={s.y} width={s.w} height={s.h} {...p} />; break;
    case "ellipse": el = <ellipse cx={cx} cy={cy} rx={s.w / 2} ry={s.h / 2} {...p} />; break;
    case "line": el = <line x1={s.x} y1={s.y} x2={s.x + s.w} y2={s.y + s.h} {...p} />; break;
    case "triangle": el = <polygon points={`${cx},${s.y} ${s.x + s.w},${s.y + s.h} ${s.x},${s.y + s.h}`} {...p} />; break;
    case "star": el = <polygon points={starPts(s.x, s.y, s.w, s.h)} {...p} />; break;
    case "heart": el = <path d={`M ${cx} ${s.y + s.h} C ${s.x - s.w * 0.1} ${s.y + s.h * 0.55}, ${s.x + s.w * 0.05} ${s.y - s.h * 0.1}, ${cx} ${s.y + s.h * 0.28} C ${s.x + s.w * 0.95} ${s.y - s.h * 0.1}, ${s.x + s.w * 1.1} ${s.y + s.h * 0.55}, ${cx} ${s.y + s.h} Z`} {...p} />; break;
    case "pencil": el = <polyline points={(s.points ?? []).map((q) => q.join(",")).join(" ")} {...p} fill="none" />; break;
    case "text": el = <text x={s.x} y={s.y + (s.font ?? 20)} fontSize={s.font ?? 20} fill={s.stroke} fontFamily="Segoe UI, sans-serif">{s.text}</text>; break;
  }
  return (
    <g transform={tf} data-shape={s.kind} pointerEvents={s.kind === "line" || s.kind === "pencil" ? "visibleStroke" : "visible"}>
      {el}
      {sel && <rect x={s.x - 4} y={s.y - 4} width={Math.abs(s.w) + 8} height={Math.abs(s.h) + 8} fill="none" stroke="#0067c0" strokeDasharray="4 3" />}
    </g>
  );
}
const bbox = (pts: [number, number][]) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(1, Math.max(...xs) - Math.min(...xs)), h: Math.max(1, Math.max(...ys) - Math.min(...ys)) };
};

export default function Paint({ config, onChange }: AppProps<PaintConfig, PaintState>) {
  const [shapes, setShapes] = useState<Shape[]>(() => clone(config.start ?? []));
  const [canvas, setCanvas] = useState({ w: 600, h: 340 });
  const [hist, setHist] = useState<{ shapes: Shape[]; canvas: { w: number; h: number } }[]>([]);
  const [tool, setTool] = useState<Tool>("rect");
  const [c1, setC1] = useState(COLOURS.black);
  const [c2, setC2] = useState(COLOURS.yellow);
  const [which, setWhich] = useState<1 | 2>(1);
  const [fillOn, setFillOn] = useState(false);
  const [size, setSize] = useState(3);
  const [font, setFont] = useState(24);
  const [sel, setSel] = useState<string | null>(null);
  const [clip, setClip] = useState<Shape | null>(null);
  const [draw, setDraw] = useState<{ id: string; ox: number; oy: number; move?: boolean } | null>(null);
  const [typing, setTyping] = useState<{ x: number; y: number; text: string } | null>(null);
  const [events, setEvents] = useState<string[]>([]);
  const [saved, setSaved] = useState<PaintFile[]>([]);
  const [opened, setOpened] = useState<string[]>([]);
  const [dlg, setDlg] = useState<null | "save" | "open" | "resize">(null);
  const [fname, setFname] = useState("Untitled");
  const [ftype, setFtype] = useState<PaintFile["type"]>("png");
  const [pct, setPct] = useState(50);
  const [title, setTitle] = useState("Untitled");
  const [msg, setMsg] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));
  const snap = () => setHist((h) => [...h.slice(-30), { shapes: clone(shapes), canvas }]);
  const upd = (id: string, f: (s: Shape) => Shape) => setShapes((xs) => xs.map((s) => (s.id === id ? f(s) : s)));

  useEffect(() => {
    const cols = new Set<string>();
    shapes.forEach((s) => { cols.add(colourName(s.stroke)); if (s.fill) cols.add(colourName(s.fill)); });
    onChange({ shapes: clone(shapes), canvas, colours: [...cols], events, saved: saved.map((f) => ({ name: f.name, type: f.type })), opened, selected: sel ? 1 : 0 });
  }, [shapes, canvas, events, saved, opened, sel, onChange]);

  const pt = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return [Math.round(((e.clientX - r.left) / r.width) * canvas.w), Math.round(((e.clientY - r.top) / r.height) * canvas.h)] as [number, number];
  };
  const hitId = (e: React.PointerEvent) => (e.target as Element).closest("[data-sid]")?.getAttribute("data-sid") ?? null;

  const down = (e: React.PointerEvent) => {
    if (typing) { commitText(); return; }
    const [x, y] = pt(e); const hit = hitId(e);
    if (tool === "select") {
      setSel(hit);
      if (hit) { snap(); setDraw({ id: hit, ox: x, oy: y, move: true }); (e.target as Element).setPointerCapture?.(e.pointerId); }
      return;
    }
    if (tool === "fill") { if (hit) { snap(); upd(hit, (s) => (s.kind === "line" || s.kind === "pencil" || s.kind === "text" ? { ...s, stroke: c1 } : { ...s, fill: c1 })); ev("fill"); } return; }
    if (tool === "eraser") { if (hit) { snap(); setShapes((xs) => xs.filter((s) => s.id !== hit)); ev("erase"); } return; }
    if (tool === "text") { setTyping({ x, y, text: "" }); return; }
    snap();
    const id = nid();
    const s: Shape = { id, kind: tool === "pencil" ? "pencil" : tool, x, y, w: 0, h: 0, stroke: c1, fill: tool === "pencil" || tool === "line" ? null : fillOn ? c2 : null, size, rot: 0, flipH: false, flipV: false, points: tool === "pencil" ? [[x, y]] : undefined };
    setShapes((xs) => [...xs, s]); setDraw({ id, ox: x, oy: y });
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!draw) return;
    const [x, y] = pt(e);
    if (draw.move) { const dx = x - draw.ox, dy = y - draw.oy; upd(draw.id, (s) => ({ ...s, x: s.x + dx, y: s.y + dy, points: s.points?.map(([a, b]) => [a + dx, b + dy] as [number, number]) })); setDraw({ ...draw, ox: x, oy: y }); if (dx || dy) ev("move"); return; }
    upd(draw.id, (s) => {
      if (s.kind === "pencil") { const points = [...(s.points ?? []), [x, y] as [number, number]]; return { ...s, points, ...bbox(points) }; }
      let w = x - draw.ox, h = y - draw.oy;
      if (e.shiftKey && s.kind !== "line") { const m = Math.max(Math.abs(w), Math.abs(h)); w = Math.sign(w || 1) * m; h = Math.sign(h || 1) * m; }
      return { ...s, w, h };
    });
  };
  const up = () => {
    if (!draw) return;
    if (!draw.move) {
      setShapes((xs) => xs.map((s) => {
        if (s.id !== draw.id) return s;
        if (s.kind === "pencil") return (s.points?.length ?? 0) < 2 ? { ...s, points: [...(s.points ?? []), [s.x + 1, s.y + 1]], w: 1, h: 1 } : s;
        if (Math.abs(s.w) < 6 && Math.abs(s.h) < 6) return norm({ ...s, w: 80, h: s.kind === "line" ? 0 : 60 });
        return norm(s);
      }));
      const s = shapes.find((x) => x.id === draw.id);
      if (s) ev(`draw-${s.kind}`);
    }
    setDraw(null);
  };
  const commitText = () => {
    if (!typing) return;
    if (typing.text.trim()) { snap(); setShapes((xs) => [...xs, { id: nid(), kind: "text", x: typing.x, y: typing.y, w: Math.max(20, typing.text.length * font * 0.55), h: font * 1.25, stroke: c1, fill: null, size: 1, rot: 0, flipH: false, flipV: false, text: typing.text, font }]); ev("text"); }
    setTyping(null);
  };

  const selected = shapes.find((s) => s.id === sel) ?? null;
  const act = (name: string, f: (s: Shape) => Shape) => { if (!selected) { setMsg("Select a shape first (⬚ Select, then click a shape)."); return; } snap(); upd(selected.id, f); ev(name); };
  const copy = (cut = false) => { if (!selected) return setMsg("Select a shape first."); setClip({ ...selected }); ev(cut ? "cut" : "copy"); if (cut) { snap(); setShapes((xs) => xs.filter((s) => s.id !== selected.id)); setSel(null); } };
  const paste = () => {
    if (!clip) return;
    snap(); const id = nid();
    const dx = 24, dy = 24;
    setShapes((xs) => [...xs, { ...clip, id, x: clip.x + dx, y: clip.y + dy, points: clip.points?.map(([a, b]) => [a + dx, b + dy] as [number, number]) }]);
    setClip({ ...clip, x: clip.x + dx, y: clip.y + dy, points: clip.points?.map(([a, b]) => [a + dx, b + dy] as [number, number]) });
    setSel(id); setTool("select"); ev("paste");
  };
  const del = () => { if (!selected) return; snap(); setShapes((xs) => xs.filter((s) => s.id !== selected.id)); setSel(null); ev("delete"); };
  const undo = () => { const last = hist[hist.length - 1]; if (!last) return; setShapes(last.shapes); setCanvas(last.canvas); setHist((h) => h.slice(0, -1)); ev("undo"); };
  const resize = () => {
    const k = pct / 100; snap();
    if (selected) upd(selected.id, (s) => ({ ...s, w: s.w * k, h: s.h * k, size: s.size, font: s.font ? Math.round(s.font * k) : s.font, points: s.points?.map(([a, b]) => [s.x + (a - s.x) * k, s.y + (b - s.y) * k] as [number, number]) }));
    else { setShapes((xs) => xs.map((s) => ({ ...s, x: s.x * k, y: s.y * k, w: s.w * k, h: s.h * k, font: s.font ? Math.round(s.font * k) : s.font, points: s.points?.map(([a, b]) => [a * k, b * k] as [number, number]) }))); setCanvas((c) => ({ w: Math.round(c.w * k), h: Math.round(c.h * k) })); }
    ev(selected ? "resize-shape" : "resize-image"); if (pct > 100) ev("bigger"); if (pct < 100) ev("smaller"); setDlg(null);
  };
  const crop = () => {
    if (!selected) return setMsg("Select the part to keep first, then Crop.");
    snap();
    const { x, y, w, h } = norm(selected), pad = 6;
    const ox = Math.max(0, x - pad), oy = Math.max(0, y - pad);
    setShapes((xs) => xs.filter((s) => s.x + Math.abs(s.w) > ox && s.y + Math.abs(s.h) > oy && s.x < x + w + pad && s.y < y + h + pad)
      .map((s) => ({ ...s, x: s.x - ox, y: s.y - oy, points: s.points?.map(([a, b]) => [a - ox, b - oy] as [number, number]) })));
    setCanvas({ w: Math.round(w + pad * 2), h: Math.round(h + pad * 2) }); ev("crop");
  };
  const save = () => {
    const name = fname.trim().replace(/\.(png|jpe?g|bmp|gif)$/i, "");
    if (!name) return;
    setSaved((f) => [...f.filter((x) => !(x.name === name && x.type === ftype)), { name, type: ftype, shapes: clone(shapes), w: canvas.w, h: canvas.h }]);
    setTitle(`${name}.${ftype}`); ev("save"); setDlg(null); setMsg(`Saved as ${name}.${ftype}`);
  };
  const openFile = (f: PaintFile) => { setShapes(clone(f.shapes)); setCanvas({ w: f.w, h: f.h }); setOpened((o) => (o.includes(f.name) ? o : [...o, f.name])); setTitle(`${f.name}.${f.type}`); setFname(f.name); setSel(null); setHist([]); ev("open"); setDlg(null); };
  const key = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    const ctrl = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (ctrl && k === "c") copy(); else if (ctrl && k === "x") copy(true); else if (ctrl && k === "v") paste();
    else if (ctrl && k === "z") undo(); else if (ctrl && k === "s") { e.preventDefault(); setDlg("save"); }
    else if (e.key === "Delete") del(); else return;
    e.preventDefault();
  };
  const files = [...(config.files ?? []), ...saved];
  const btn = "flex flex-col items-center rounded px-1.5 py-0.5 text-[11px] leading-tight hover:bg-black/5 disabled:opacity-40";
  const on = (b: boolean) => (b ? "bg-sky-100 ring-1 ring-sky-400" : "");

  return (
    <div className="w-[780px] select-none overflow-hidden rounded-xl border-2 border-ink/60 bg-[#f3f3f3] text-[#1b1b1b] outline-none" tabIndex={0} onKeyDown={key} data-app="paint">
      <div className="flex items-center justify-between bg-white px-3 py-1.5 text-xs"><span>🎨 {title} - Paint</span><span>—  ☐  ✕</span></div>
      <div className="flex gap-3 border-b border-black/10 bg-white px-2 py-1 text-xs">
        <button type="button" onClick={() => { snap(); setShapes([]); setCanvas({ w: 600, h: 340 }); setTitle("Untitled"); setSel(null); ev("new"); }} data-testid="paint-new">📄 New</button>
        <button type="button" onClick={() => setDlg("open")} data-testid="paint-open">📂 Open</button>
        <button type="button" onClick={() => setDlg("save")} data-testid="paint-save">💾 Save as</button>
        <button type="button" onClick={undo} disabled={!hist.length} className="disabled:opacity-40" data-testid="paint-undo">↶ Undo</button>
        <span className="ml-auto text-black/50">Ctrl+C copy · Ctrl+V paste · Ctrl+Z undo · hold Shift for a perfect circle or square</span>
      </div>
      <div className="flex flex-wrap items-stretch gap-2 border-b border-black/10 bg-white px-2 py-1.5">
        <div className="flex flex-col items-center border-r border-black/10 pr-2">
          <div className="grid grid-cols-3 gap-0.5">
            <button type="button" className={btn} onClick={() => copy(true)} data-testid="paint-cut">✂️ Cut</button>
            <button type="button" className={btn} onClick={() => copy()} data-testid="paint-copy">⧉ Copy</button>
            <button type="button" className={btn} onClick={paste} disabled={!clip} data-testid="paint-paste">📋 Paste</button>
          </div><span className="text-[10px] text-black/50">Clipboard</span>
        </div>
        <div className="flex flex-col items-center border-r border-black/10 pr-2">
          <div className="flex gap-0.5">
            <button type="button" className={btn} onClick={crop} data-testid="paint-crop">⛶ Crop</button>
            <button type="button" className={btn} onClick={() => setDlg("resize")} data-testid="paint-resize">⤢ Resize</button>
            <select className="rounded border border-black/20 text-[11px]" value="" onChange={(e) => {
              const v = e.target.value; e.target.value = "";
              if (v === "r90") act("rotate", (s) => ({ ...s, rot: (s.rot + 90) % 360 }));
              if (v === "l90") act("rotate", (s) => ({ ...s, rot: (s.rot + 270) % 360 }));
              if (v === "180") act("rotate", (s) => ({ ...s, rot: (s.rot + 180) % 360 }));
              if (v === "fh") act("flip", (s) => ({ ...s, flipH: !s.flipH }));
              if (v === "fv") act("flip", (s) => ({ ...s, flipV: !s.flipV }));
            }} data-testid="paint-rotate">
              <option value="">⟳ Rotate / Flip</option><option value="r90">Rotate right 90°</option><option value="l90">Rotate left 90°</option><option value="180">Rotate 180°</option><option value="fh">Flip horizontal</option><option value="fv">Flip vertical</option>
            </select>
          </div><span className="text-[10px] text-black/50">Image</span>
        </div>
        <div className="flex flex-col items-center border-r border-black/10 pr-2">
          <div className="flex gap-0.5">{TOOLS.map((t) => <button key={t.k} type="button" title={t.name} aria-label={t.name} className={`${btn} ${on(tool === t.k)} text-base`} onClick={() => { setTool(t.k); if (t.k !== "select") setSel(null); }} data-tool={t.k}>{t.icon}</button>)}</div>
          <span className="text-[10px] text-black/50">Tools</span>
        </div>
        <div className="flex flex-col items-center border-r border-black/10 pr-2">
          <div className="flex gap-0.5">{SHAPES.map((t) => <button key={t.k} type="button" title={t.name} aria-label={t.name} className={`${btn} ${on(tool === t.k)} text-base`} onClick={() => { setTool(t.k); setSel(null); }} data-tool={t.k}>{t.icon}</button>)}</div>
          <label className="flex items-center gap-1 text-[10px]"><input type="checkbox" checked={fillOn} onChange={(e) => setFillOn(e.target.checked)} data-testid="paint-fillon" /> Fill: solid (Colour 2)</label>
        </div>
        <div className="flex flex-col items-center border-r border-black/10 pr-2 text-[11px]">
          <select value={size} onChange={(e) => setSize(Number(e.target.value))} className="rounded border border-black/20" data-testid="paint-size">{[1, 3, 5, 8, 12].map((n) => <option key={n} value={n}>{n}px</option>)}</select>
          <select value={font} onChange={(e) => setFont(Number(e.target.value))} className="mt-0.5 rounded border border-black/20" data-testid="paint-font">{[16, 24, 32, 48].map((n) => <option key={n} value={n}>Text {n}</option>)}</select>
          <span className="text-[10px] text-black/50">Size</span>
        </div>
        <div className="flex items-center gap-2">
          {([1, 2] as const).map((n) => (
            <button key={n} type="button" onClick={() => setWhich(n)} className={`flex flex-col items-center rounded p-1 text-[10px] ${on(which === n)}`} data-testid={`paint-c${n}`}>
              <span className="h-6 w-6 rounded border border-black/30" style={{ background: n === 1 ? c1 : c2 }} />Colour {n}
            </button>
          ))}
          <div className="grid grid-cols-6 gap-0.5">{Object.entries(COLOURS).map(([name, v]) => <button key={name} type="button" title={name} aria-label={name} onClick={() => (which === 1 ? setC1(v) : setC2(v))} className="h-5 w-5 rounded-sm border border-black/30" style={{ background: v }} data-colour={name} />)}</div>
        </div>
      </div>
      <div className="relative flex h-[360px] items-start justify-start overflow-auto bg-[#cdd5e0] p-3">
        <svg ref={svgRef} width={canvas.w} height={canvas.h} viewBox={`0 0 ${canvas.w} ${canvas.h}`} className="shrink-0 bg-white shadow"
          style={{ cursor: tool === "select" ? "default" : tool === "text" ? "text" : "crosshair", touchAction: "none" }}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onMouseDown={(e) => { if (tool === "text" || typing) e.preventDefault(); }} data-testid="paint-canvas">
          {shapes.map((s) => <g key={s.id} data-sid={s.id}><ShapeSvg s={s} sel={s.id === sel} /></g>)}
        </svg>
        {typing && (
          <input autoFocus value={typing.text} onChange={(e) => setTyping({ ...typing, text: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter") commitText(); if (e.key === "Escape") setTyping(null); }}
            className="absolute rounded border border-dashed border-sky-600 bg-white/80 px-1 outline-none" style={{ left: 12 + typing.x, top: 12 + typing.y, fontSize: font, color: c1, width: 260 }} placeholder="Type, then Enter" data-testid="paint-text" />
        )}
      </div>
      <div className="flex justify-between bg-white px-3 py-1 text-[11px] text-black/60">
        <span>{canvas.w} × {canvas.h}px · {shapes.length} shapes{selected ? ` · selected: ${selected.kind}` : ""}</span>
        {msg && <span className="font-semibold text-[#0067c0]">{msg}</span>}
      </div>
      {dlg && (
        <div className="border-t-2 border-black/20 bg-white p-3 text-sm">
          {dlg === "save" && <div className="flex flex-wrap items-center gap-2">
            <b>Save as</b> File name: <input value={fname} onChange={(e) => setFname(e.target.value)} className="rounded border px-2 py-1" data-testid="paint-fname" />
            Save as type: <select value={ftype} onChange={(e) => setFtype(e.target.value as PaintFile["type"])} className="rounded border px-1 py-1" data-testid="paint-ftype"><option value="png">PNG (*.png)</option><option value="jpg">JPEG (*.jpg)</option><option value="bmp">Bitmap (*.bmp)</option><option value="gif">GIF (*.gif)</option></select>
            <button type="button" className="rounded bg-[#0067c0] px-3 py-1 text-white" onClick={save} data-testid="paint-dosave">Save</button>
            <button type="button" className="rounded border px-3 py-1" onClick={() => setDlg(null)}>Cancel</button>
          </div>}
          {dlg === "open" && <div>
            <b>Open</b> <span className="text-xs text-black/60">Pictures folder</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {files.length === 0 && <span className="text-xs">No pictures saved yet.</span>}
              {files.map((f) => <button key={`${f.name}.${f.type}`} type="button" onDoubleClick={() => openFile(f)} onClick={() => openFile(f)} className="rounded border px-3 py-2 hover:bg-sky-50" data-file={`${f.name}.${f.type}`}>🖼️ {f.name}.{f.type}</button>)}
              <button type="button" className="rounded border px-3 py-1" onClick={() => setDlg(null)}>Cancel</button>
            </div>
          </div>}
          {dlg === "resize" && <div className="flex flex-wrap items-center gap-2">
            <b>Resize {selected ? "the selected shape" : "the whole picture"}</b> by percentage:
            <input type="number" min={10} max={300} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-20 rounded border px-2 py-1" data-testid="paint-pct" /> %
            <button type="button" className="rounded bg-[#0067c0] px-3 py-1 text-white" onClick={resize} data-testid="paint-doresize">OK</button>
            <button type="button" className="rounded border px-3 py-1" onClick={() => setDlg(null)}>Cancel</button>
          </div>}
        </div>
      )}
    </div>
  );
}
