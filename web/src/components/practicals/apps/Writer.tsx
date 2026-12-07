"use client";
// Word processor simulator. A contentEditable page with a ribbon (Home, Insert, Layout, Mailings). After every change
// the page is read back into the WriterState model (paragraphs, runs with their look, lists, tables, pictures).
import { useCallback, useEffect, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { WCOLOURS, colourName, type Layout, type Para, type Run, type Table, type WriterConfig, type WriterState } from "@/lib/practicals/apps/writer";

const FONTS = ["Calibri", "Arial", "Times New Roman", "Georgia", "Comic Sans MS", "Courier New", "Verdana"];
const SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36, 48, 72];
const HIGHLIGHTS: Record<string, string> = { yellow: "#ffff00", green: "#00ff00", sky: "#00ffff", pink: "#ff00ff" };
const svg = (body: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">${body}</svg>`)}`;
const PICTURES: { alt: string; src: string }[] = [
  { alt: "sun", src: svg(`<rect width="120" height="90" fill="#bde3ff"/><circle cx="60" cy="45" r="22" fill="#ffd21f"/><g stroke="#ffb000" stroke-width="5">${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${60 + 30 * Math.cos(a)}" y1="${45 + 30 * Math.sin(a)}" x2="${60 + 40 * Math.cos(a)}" y2="${45 + 40 * Math.sin(a)}"/>`; }).join("")}</g>`) },
  { alt: "tree", src: svg(`<rect width="120" height="90" fill="#e8f7e4"/><rect x="54" y="52" width="12" height="30" fill="#8a5a2b"/><circle cx="60" cy="38" r="26" fill="#2e9e44"/>`) },
  { alt: "rocket", src: svg(`<rect width="120" height="90" fill="#1d2440"/><path d="M60 10 C75 25 75 55 70 65 L50 65 C45 55 45 25 60 10Z" fill="#eef"/><circle cx="60" cy="35" r="7" fill="#3f8efc"/><path d="M50 65 L55 82 L60 70 L65 82 L70 65Z" fill="#ff7a1a"/>`) },
  { alt: "earth", src: svg(`<rect width="120" height="90" fill="#0b1530"/><circle cx="60" cy="45" r="32" fill="#2f7de1"/><path d="M40 30 C50 22 62 28 58 38 C54 46 44 42 40 50 C34 44 34 36 40 30Z M66 52 C76 46 86 54 80 64 C74 70 64 66 66 52Z" fill="#3fbf5f"/>`) },
];
const SHAPES: { alt: string; src: string }[] = [
  { alt: "star", src: svg(`<polygon points="60,5 72,35 105,35 78,55 88,86 60,67 32,86 42,55 15,35 48,35" fill="#ffc000" stroke="#c08000" stroke-width="2"/>`) },
  { alt: "arrow", src: svg(`<polygon points="5,35 75,35 75,15 115,45 75,75 75,55 5,55" fill="#4472c4"/>`) },
  { alt: "heart", src: svg(`<path d="M60 85 C10 55 15 10 45 12 C55 13 60 25 60 25 C60 25 65 13 75 12 C105 10 110 55 60 85Z" fill="#e04060"/>`) },
  { alt: "callout", src: svg(`<path d="M8 8 H112 V60 H50 L30 84 L34 60 H8Z" fill="#fff" stroke="#333" stroke-width="3"/>`) },
];
const BLOCKS = "P,H1,H2,H3,BLOCKQUOTE,LI,DIV";
type Tab = "home" | "insert" | "layout" | "mailings";
function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="flex flex-col justify-between border-r border-black/10 px-2"><div className="flex flex-wrap items-center gap-0.5">{children}</div><span className="text-center text-[10px] text-black/50">{label}</span></div>;
}

export default function Writer({ config, onChange }: AppProps<WriterConfig, WriterState>) {
  const ed = useRef<HTMLDivElement>(null);
  const range = useRef<Range | null>(null);
  const [tab, setTab] = useState<Tab>("home");
  const [events, setEvents] = useState<string[]>([]);
  const [saved, setSaved] = useState<{ name: string; type: string }[]>([]);
  const [layout, setLayout] = useState<Layout>({ orientation: "portrait", margins: "normal", size: "A4", header: "", footer: "", pageNumbers: false, pageColour: null });
  const [showHF, setShowHF] = useState(false);
  const [replaced, setReplaced] = useState(0);
  const [dlg, setDlg] = useState<null | "save" | "find" | "table" | "merged">(null);
  const [fname, setFname] = useState("Document1");
  const [ftype, setFtype] = useState("docx");
  const [find, setFind] = useState(""); const [repl, setRepl] = useState(""); const [found, setFound] = useState<number | null>(null);
  const [grid, setGrid] = useState<[number, number]>([0, 0]);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [preview, setPreview] = useState(false);
  const [rec, setRec] = useState(0);
  const [merged, setMerged] = useState(0);
  const [title, setTitle] = useState("Document1");
  const [doc, setDoc] = useState<{ paras: Para[]; text: string; words: number; tables: Table[]; images: string[]; shapes: string[]; fields: string[] }>({ paras: [], text: "", words: 0, tables: [], images: [], shapes: [], fields: [] });
  const [cur, setCur] = useState<{ font: string; size: number; b: boolean; i: boolean; u: boolean }>({ font: "Calibri", size: 11, b: false, i: false, u: false });
  const ev = useCallback((e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e])), []);
  const tabs: Tab[] = config.tabs ?? (config.merge ? ["home", "insert", "layout", "mailings"] : ["home", "insert", "layout"]);

  // ── read the page back into the model ─────────────────────────────────────
  const read = useCallback(() => {
    const root = ed.current; if (!root) return;
    const paras: Para[] = []; const tables: Table[] = [];
    const runOf = (el: Element, text: string): Run => {
      const cs = getComputedStyle(el);
      let hl: string | null = null;
      for (let e: Element | null = el; e && e !== root; e = e.parentElement) { const bg = getComputedStyle(e).backgroundColor; const n = colourName(bg); if (n !== "none" && e.tagName !== "TD" && e.tagName !== "TH") { hl = Object.entries(HIGHLIGHTS).find(([, v]) => colourName(v) === n)?.[0] ?? n; break; } }
      return { text, b: Number(cs.fontWeight) >= 600, i: cs.fontStyle === "italic", u: (cs.textDecorationLine || cs.textDecoration).includes("underline") || !!el.closest("u"), colour: colourName(cs.color), size: Math.round(parseFloat(cs.fontSize) * 0.75 * 2) / 2, font: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), highlight: hl };
    };
    const blockOf = (el: Element) => {
      const tag = el.tagName;
      const cs = getComputedStyle(el);
      const runs: Run[] = [];
      const walk = (n: Node) => {
        if (n.nodeType === 3) { const t = n.textContent ?? ""; if (t) runs.push(runOf(n.parentElement!, t)); return; }
        if (n.nodeType !== 1) return;
        const e = n as Element;
        if (e.tagName === "BR") { runs.push({ ...runOf(e.parentElement!, " ") }); return; }
        if (e.tagName === "TABLE" || (e !== el && BLOCKS.split(",").includes(e.tagName))) return;
        e.childNodes.forEach(walk);
      };
      el.childNodes.forEach(walk);
      const text = runs.map((r) => r.text).join("");
      const a = cs.textAlign;
      const align = a === "center" ? "center" : a === "right" || a === "end" ? "right" : a === "justify" ? "justify" : "left";
      const lh = parseFloat(cs.lineHeight) / parseFloat(cs.fontSize);
      const p: Para = {
        tag: tag === "H1" ? "h1" : tag === "H2" ? "h2" : tag === "H3" ? "h3" : tag === "BLOCKQUOTE" ? "quote" : tag === "LI" ? "li" : "p",
        list: tag === "LI" ? (el.parentElement?.tagName === "OL" ? "ol" : "ul") : null, align,
        spacing: Number.isFinite(lh) ? Math.round(lh * 4) / 4 : 1.15, text: text.replace(/ /g, " "), runs,
      };
      paras.push(p);
    };
    const visit = (el: Element) => {
      if (el.tagName === "TABLE") {
        const rows = [...el.querySelectorAll("tr")];
        const cells = rows.map((r) => [...r.children].map((c) => (c.textContent ?? "").replace(/ /g, " ").trim()));
        const first = rows[0]?.children[0];
        tables.push({ rows: rows.length, cols: Math.max(0, ...cells.map((r) => r.length)), cells, headerBold: !!first && [...rows[0].children].every((c) => {
          if (c.tagName === "TH") return true;
          const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let any = false;
          while (w.nextNode()) { const t = w.currentNode as Text; if (!t.data.trim()) continue; any = true; if (Number(getComputedStyle(t.parentElement!).fontWeight) < 600) return false; }
          return any;
        }) });
        el.querySelectorAll("td,th").forEach((c) => { if (![...c.children].some((k) => BLOCKS.includes(k.tagName))) blockOf(c); else [...c.children].forEach(visit); });
        return;
      }
      if (el.tagName === "UL" || el.tagName === "OL") { [...el.children].forEach(visit); return; }
      if (BLOCKS.split(",").includes(el.tagName)) {
        blockOf(el);
        [...el.children].filter((k) => k.tagName === "TABLE" || k.tagName === "UL" || k.tagName === "OL" || BLOCKS.split(",").includes(k.tagName)).forEach(visit);
        return;
      }
      if (el.tagName === "IMG") return;
      blockOf(el);
    };
    // Loose text directly in the root becomes its own paragraph.
    let loose: Node[] = [];
    const flush = () => { if (loose.length) { const d = document.createElement("p"); root.insertBefore(d, loose[0]); loose.forEach((n) => d.appendChild(n)); loose = []; } };
    [...root.childNodes].forEach((n) => { if (n.nodeType === 3 || (n.nodeType === 1 && ["SPAN", "B", "I", "U", "FONT", "STRONG", "EM", "A"].includes((n as Element).tagName))) loose.push(n); else flush(); });
    flush();
    [...root.children].forEach(visit);
    const imgs = [...root.querySelectorAll("img")];
    const text = paras.map((p) => p.text).join("\n");
    const fields = [...new Set([...root.querySelectorAll("[data-field]")].map((f) => f.getAttribute("data-field")!))];
    setDoc({ paras, text, words: (text.match(/\S+/g) ?? []).length, tables, images: imgs.filter((i) => i.dataset.kind === "picture").map((i) => i.alt), shapes: imgs.filter((i) => i.dataset.kind === "shape").map((i) => i.alt), fields });
    const sel = window.getSelection();
    const n = sel?.anchorNode; const el = n ? (n.nodeType === 3 ? n.parentElement : (n as Element)) : null;
    if (el && root.contains(el)) { const r = runOf(el, ""); setCur({ font: FONTS.find((f) => f.toLowerCase() === r.font.toLowerCase()) ?? r.font, size: r.size, b: r.b, i: r.i, u: r.u }); }
  }, []);

  useEffect(() => {
    const root = ed.current!;
    root.innerHTML = config.html ?? "<p><br></p>";
    document.execCommand("styleWithCSS", false, "true");
    read();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(read); });
    mo.observe(root, { subtree: true, childList: true, characterData: true, attributes: true });
    const onSel = () => { const s = window.getSelection(); if (s && s.rangeCount && root.contains(s.anchorNode)) { range.current = s.getRangeAt(0).cloneRange(); cancelAnimationFrame(raf); raf = requestAnimationFrame(read); } };
    document.addEventListener("selectionchange", onSel);
    return () => { mo.disconnect(); document.removeEventListener("selectionchange", onSel); cancelAnimationFrame(raf); };
  }, [config.html, read]);

  useEffect(() => {
    onChange({ paras: doc.paras, text: doc.text, words: doc.words, tables: doc.tables, images: doc.images, shapes: doc.shapes, events, saved, layout, replaced, merge: { fields: doc.fields, previewed: preview || events.includes("preview"), merged } });
  }, [doc, events, saved, layout, replaced, preview, merged, onChange]);

  // ── commands ──────────────────────────────────────────────────────────────
  const restore = () => { ed.current?.focus(); const s = window.getSelection(); if (range.current && s) { s.removeAllRanges(); s.addRange(range.current); } };
  const INLINE = ["bold", "italic", "underline", "foreColor", "hiliteColor", "fontName", "fontSize"];
  /** Run an editing command. Browsers skip inline styles across several table cells, so do those one cell at a time. */
  const exec = (name: string, value?: string) => {
    document.execCommand("styleWithCSS", false, "true");
    const sel = window.getSelection();
    const r = sel && sel.rangeCount ? sel.getRangeAt(0) : null;
    const cells = r && INLINE.includes(name) ? [...ed.current!.querySelectorAll("td,th")].filter((c) => r.intersectsNode(c)) : [];
    if (cells.length < 2) { document.execCommand(name, false, value); return; }
    cells.forEach((c) => { const cr = document.createRange(); cr.selectNodeContents(c); sel!.removeAllRanges(); sel!.addRange(cr); document.execCommand(name, false, value); });
    sel!.removeAllRanges(); sel!.addRange(r!);
  };
  const cmd = (name: string, value?: string, e?: string) => { restore(); exec(name, value); if (e) ev(e); read(); };
  const hasSel = () => { const s = window.getSelection(); return !!s && !s.isCollapsed && !!ed.current?.contains(s.anchorNode); };
  const size = (pt: number) => {
    restore(); if (!hasSel()) { ev("size-nosel"); return; }
    exec("fontSize", "7");
    ed.current!.querySelectorAll<HTMLElement>('span[style*="xxx-large"], font[size="7"]').forEach((s) => { s.removeAttribute("size"); s.style.fontSize = `${pt}pt`; });
    ev("size"); read();
  };
  const blocksInSel = (): HTMLElement[] => {
    const s = window.getSelection(); const root = ed.current!;
    if (!s || !s.rangeCount) return [];
    const r = s.getRangeAt(0);
    const all = [...root.querySelectorAll<HTMLElement>(BLOCKS.replace(/,DIV/, ""))];
    const hit = all.filter((b) => r.intersectsNode(b) && ![...b.querySelectorAll(BLOCKS)].some((k) => r.intersectsNode(k) && k !== b));
    if (hit.length) return hit;
    const n = s.anchorNode; const el = n?.nodeType === 3 ? n.parentElement : (n as HTMLElement | null);
    const b = el?.closest<HTMLElement>(BLOCKS); return b && root.contains(b) ? [b] : [];
  };
  const spacing = (v: number) => { restore(); blocksInSel().forEach((b) => (b.style.lineHeight = String(v))); ev("spacing"); read(); };
  const clip = useRef<string>("");
  const copy = (cut: boolean) => {
    restore(); const s = window.getSelection(); if (!s || s.isCollapsed) return;
    const d = document.createElement("div"); d.appendChild(s.getRangeAt(0).cloneContents()); clip.current = d.innerHTML;
    if (cut) document.execCommand("delete"); ev(cut ? "cut" : "copy"); read();
  };
  const paste = () => { if (!clip.current) return; restore(); document.execCommand("insertHTML", false, clip.current); ev("paste"); read(); };
  const insertTable = (r: number, c: number) => {
    const cell = (i: number) => `<td style="border:1px solid #888;padding:4px 6px;min-width:60px">${i === 0 ? "" : ""}<br></td>`;
    const html = `<table style="border-collapse:collapse;margin:6px 0"><tbody>${Array.from({ length: r }, () => `<tr>${Array.from({ length: c }, (_, i) => cell(i)).join("")}</tr>`).join("")}</tbody></table><p><br></p>`;
    restore(); document.execCommand("insertHTML", false, html); ev("table"); setDlg(null); read();
  };
  const cellAt = () => { const s = window.getSelection(); const n = s?.anchorNode; const el = n?.nodeType === 3 ? n.parentElement : (n as HTMLElement | null); return el?.closest("td,th") as HTMLTableCellElement | null; };
  const addRow = () => {
    restore(); const c = cellAt(); if (!c) return; const tr = c.parentElement as HTMLTableRowElement;
    const nr = tr.cloneNode(true) as HTMLTableRowElement; nr.querySelectorAll("td,th").forEach((x) => (x.innerHTML = "<br>")); tr.after(nr); ev("addrow"); read();
  };
  const addCol = () => {
    restore(); const c = cellAt(); if (!c) return; const idx = c.cellIndex; const tb = c.closest("table")!;
    tb.querySelectorAll("tr").forEach((tr) => { const ref = tr.children[idx] as HTMLElement | undefined; const n = (ref ?? tr.lastElementChild!).cloneNode(false) as HTMLElement; n.innerHTML = "<br>"; (ref ?? tr.lastElementChild!).after(n); });
    ev("addcol"); read();
  };
  const delRow = () => { restore(); const c = cellAt(); if (!c) return; const tr = c.parentElement!; const tb = tr.closest("table")!; if (tb.querySelectorAll("tr").length > 1) tr.remove(); else tb.remove(); ev("delrow"); read(); };
  const insertImg = (p: { alt: string; src: string }, kind: "picture" | "shape") => {
    restore(); document.execCommand("insertHTML", false, `<img src="${p.src}" alt="${p.alt}" data-kind="${kind}" style="width:${kind === "picture" ? 160 : 90}px;vertical-align:middle" />`); ev(kind); read();
  };
  const replaceAll = () => {
    if (!find) return;
    const root = ed.current!; let n = 0;
    const re = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = []; while (w.nextNode()) nodes.push(w.currentNode as Text);
    nodes.forEach((t) => { const m = t.data.match(re); if (m) { n += m.length; t.data = t.data.replace(re, repl); } });
    setReplaced((r) => r + n); setFound(n); if (n) ev("replace"); read();
  };
  const findCount = () => { const n = find ? (ed.current!.innerText.match(new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")) ?? []).length : 0; setFound(n); ev("find"); };
  const field = (f: string) => { restore(); document.execCommand("insertHTML", false, `<span contenteditable="false" data-field="${f}" style="background:#e7eefb;border-radius:3px;padding:0 2px">«${f}»</span>&nbsp;`); ev("field"); read(); };
  useEffect(() => {
    const rows = config.merge?.rows ?? [];
    ed.current?.querySelectorAll<HTMLElement>("[data-field]").forEach((s) => { const f = s.dataset.field!; s.textContent = preview ? rows[rec]?.[f] ?? `«${f}»` : `«${f}»`; });
  }, [preview, rec, config.merge, doc.fields.length]);
  const mergedLetters = () => {
    const html = ed.current?.innerHTML ?? "";
    return (config.merge?.rows ?? []).map((r) => html.replace(/<span[^>]*data-field="([^"]+)"[^>]*>[^<]*<\/span>/g, (_, f) => r[f] ?? ""));
  };
  const pageW = layout.orientation === "landscape" ? 700 : 520;
  const pad = layout.margins === "narrow" ? 20 : layout.margins === "wide" ? 64 : 40;
  const mb = (e: React.MouseEvent) => e.preventDefault();
  const B = "rounded px-1.5 py-0.5 text-xs hover:bg-black/5 disabled:opacity-40";
  const on = (b: boolean) => (b ? "bg-sky-100 ring-1 ring-sky-400" : "");

  return (
    <div className="w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-[#f3f3f3] text-[#1b1b1b]" data-app="writer"
      onKeyDown={(e) => { const k = e.key.toLowerCase(); if ((e.ctrlKey || e.metaKey) && k === "s") { e.preventDefault(); setDlg("save"); } if ((e.ctrlKey || e.metaKey) && k === "z") ev("undo"); if ((e.ctrlKey || e.metaKey) && k === "f") { e.preventDefault(); setDlg("find"); } }}>
      <div className="flex items-center justify-between bg-[#2b579a] px-3 py-1.5 text-xs text-white"><span>📘 {title} - Writer</span><span>—  ☐  ✕</span></div>
      <div className="flex gap-1 bg-[#2b579a] px-2 text-xs text-white">
        <button type="button" onMouseDown={mb} onClick={() => setDlg("save")} className="rounded-t px-3 py-1 hover:bg-white/20" data-testid="w-file">File › Save as</button>
        {tabs.map((t) => <button key={t} type="button" onMouseDown={mb} onClick={() => setTab(t)} className={`rounded-t px-3 py-1 capitalize ${tab === t ? "bg-[#f3f3f3] text-[#2b579a]" : "hover:bg-white/20"}`} data-tab={t}>{t}</button>)}
      </div>
      <div className="flex min-h-[64px] flex-wrap bg-[#f3f3f3] py-1" onMouseDown={(e) => { if (!["SELECT", "INPUT", "OPTION"].includes((e.target as HTMLElement).tagName)) e.preventDefault(); }}>
        {tab === "home" && <>
          <Group label="Clipboard">
            <button type="button" className={B} onClick={() => copy(true)} data-testid="w-cut">✂️ Cut</button>
            <button type="button" className={B} onClick={() => copy(false)} data-testid="w-copy">⧉ Copy</button>
            <button type="button" className={B} onClick={paste} data-testid="w-paste">📋 Paste</button>
            <button type="button" className={B} onClick={() => cmd("undo", undefined, "undo")} data-testid="w-undo">↶</button>
            <button type="button" className={B} onClick={() => cmd("redo", undefined, "redo")} data-testid="w-redo">↷</button>
          </Group>
          <Group label="Font">
            <select value={FONTS.includes(cur.font) ? cur.font : ""} onChange={(e) => cmd("fontName", e.target.value, "font")} className="w-28 rounded border border-black/20 text-xs" data-testid="w-font"><option value="" disabled>{cur.font}</option>{FONTS.map((f) => <option key={f} value={f} style={{ fontFamily: f }}>{f}</option>)}</select>
            <select value={SIZES.includes(cur.size) ? cur.size : ""} onChange={(e) => size(Number(e.target.value))} className="w-14 rounded border border-black/20 text-xs" data-testid="w-size"><option value="" disabled>{cur.size}</option>{SIZES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
            <button type="button" className={`${B} font-bold ${on(cur.b)}`} onClick={() => cmd("bold", undefined, "bold")} data-testid="w-bold" aria-label="Bold">B</button>
            <button type="button" className={`${B} italic ${on(cur.i)}`} onClick={() => cmd("italic", undefined, "italic")} data-testid="w-italic" aria-label="Italic">I</button>
            <button type="button" className={`${B} underline ${on(cur.u)}`} onClick={() => cmd("underline", undefined, "underline")} data-testid="w-underline" aria-label="Underline">U</button>
            <select value="" onChange={(e) => cmd("foreColor", e.target.value, "colour")} className="rounded border border-black/20 text-xs" data-testid="w-colour"><option value="">A Colour</option>{Object.entries(WCOLOURS).map(([n, v]) => <option key={n} value={v}>{n}</option>)}</select>
            <select value="" onChange={(e) => cmd("hiliteColor", e.target.value, "highlight")} className="rounded border border-black/20 text-xs" data-testid="w-highlight"><option value="">🖍 Highlight</option>{Object.entries(HIGHLIGHTS).map(([n, v]) => <option key={n} value={v}>{n}</option>)}</select>
          </Group>
          <Group label="Paragraph">
            <button type="button" className={B} onClick={() => cmd("insertUnorderedList", undefined, "bullets")} data-testid="w-bullets" title="Bullets">• ≡</button>
            <button type="button" className={B} onClick={() => cmd("insertOrderedList", undefined, "numbering")} data-testid="w-numbering" title="Numbering">1. ≡</button>
            {(["Left", "Center", "Right", "Full"] as const).map((a) => <button key={a} type="button" className={B} onClick={() => cmd(`justify${a}`, undefined, "align")} data-testid={`w-align-${a.toLowerCase()}`} title={a === "Full" ? "Justify" : `Align ${a.toLowerCase()}`}>{a === "Left" ? "⫷" : a === "Center" ? "☰" : a === "Right" ? "⫸" : "▤"}</button>)}
            <select value="" onChange={(e) => spacing(Number(e.target.value))} className="rounded border border-black/20 text-xs" data-testid="w-spacing"><option value="">↕ Line spacing</option>{[1, 1.15, 1.5, 2].map((v) => <option key={v} value={v}>{v}</option>)}</select>
          </Group>
          <Group label="Styles">
            {([["P", "Normal"], ["H1", "Heading 1"], ["H2", "Heading 2"], ["BLOCKQUOTE", "Quote"]] as const).map(([t, n]) => <button key={t} type="button" className={`${B} border border-black/10 bg-white`} onClick={() => cmd("formatBlock", t, "style")} data-style={n}>{n}</button>)}
          </Group>
          <Group label="Editing"><button type="button" className={B} onClick={() => setDlg("find")} data-testid="w-find">🔍 Find & Replace</button></Group>
        </>}
        {tab === "insert" && <>
          <Group label="Tables"><button type="button" className={B} onClick={() => setDlg("table")} data-testid="w-table">▦ Table</button>
            <button type="button" className={B} onClick={addRow} data-testid="w-addrow">+ Row below</button><button type="button" className={B} onClick={addCol} data-testid="w-addcol">+ Column right</button><button type="button" className={B} onClick={delRow} data-testid="w-delrow">− Delete row</button></Group>
          <Group label="Pictures">{PICTURES.map((p) => <button key={p.alt} type="button" onClick={() => insertImg(p, "picture")} title={p.alt} data-pic={p.alt} className="rounded p-0.5 hover:bg-black/5"><span role="img" aria-label={p.alt} className="block h-8 w-11 rounded bg-cover" style={{ backgroundImage: `url("${p.src}")` }} /></button>)}</Group>
          <Group label="Shapes">{SHAPES.map((p) => <button key={p.alt} type="button" onClick={() => insertImg(p, "shape")} title={p.alt} data-shape={p.alt} className="rounded p-0.5 hover:bg-black/5"><span role="img" aria-label={p.alt} className="block h-7 w-9 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${p.src}")` }} /></button>)}</Group>
          <Group label="Header & Footer">
            <button type="button" className={B} onClick={() => { setShowHF(true); ev("header"); }} data-testid="w-header">▔ Header & Footer</button>
            <label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={layout.pageNumbers} onChange={(e) => { setLayout({ ...layout, pageNumbers: e.target.checked }); setShowHF(true); ev("pagenum"); }} data-testid="w-pagenum" /># Page numbers</label>
          </Group>
          <Group label="Symbols"><button type="button" className={B} onClick={() => cmd("insertText", "©", "symbol")} data-testid="w-symbol">Ω ©</button><button type="button" className={B} onClick={() => cmd("insertText", "→", "symbol")}>→</button><button type="button" className={B} onClick={() => cmd("insertText", "✓", "symbol")}>✓</button></Group>
        </>}
        {tab === "layout" && <>
          <Group label="Margins"><select value={layout.margins} onChange={(e) => { setLayout({ ...layout, margins: e.target.value as Layout["margins"] }); ev("margins"); }} className="rounded border border-black/20 text-xs" data-testid="w-margins"><option value="normal">Normal (2.54 cm)</option><option value="narrow">Narrow (1.27 cm)</option><option value="wide">Wide (5.08 cm)</option></select></Group>
          <Group label="Orientation">{(["portrait", "landscape"] as const).map((o) => <button key={o} type="button" className={`${B} capitalize ${on(layout.orientation === o)}`} onClick={() => { setLayout({ ...layout, orientation: o }); ev("orientation"); }} data-orient={o}>{o === "portrait" ? "▯" : "▭"} {o}</button>)}</Group>
          <Group label="Size">{(["A4", "Letter"] as const).map((o) => <button key={o} type="button" className={`${B} ${on(layout.size === o)}`} onClick={() => { setLayout({ ...layout, size: o }); ev("size-page"); }} data-psize={o}>{o}</button>)}</Group>
          <Group label="Page colour"><select value={layout.pageColour ?? ""} onChange={(e) => { setLayout({ ...layout, pageColour: e.target.value || null }); ev("pagecolour"); }} className="rounded border border-black/20 text-xs" data-testid="w-pagecolour"><option value="">No colour</option><option value="#fff8e1">cream</option><option value="#e8f4fd">light blue</option><option value="#eafbea">light green</option></select></Group>
        </>}
        {tab === "mailings" && config.merge && <>
          <Group label="Recipients"><span className="px-1 text-xs">📋 {config.merge.rows.length} recipients</span></Group>
          <Group label="Insert merge field">{config.merge.fields.map((f) => <button key={f} type="button" className={`${B} border border-black/10 bg-white`} onClick={() => field(f)} data-field-btn={f}>«{f}»</button>)}</Group>
          <Group label="Preview">
            <button type="button" className={`${B} ${on(preview)}`} onClick={() => { setPreview(!preview); ev("preview"); }} data-testid="w-preview">👁 Preview results</button>
            <button type="button" className={B} disabled={!preview} onClick={() => setRec((r) => (r + config.merge!.rows.length - 1) % config.merge!.rows.length)}>◀</button>
            <span className="text-xs">{rec + 1}</span>
            <button type="button" className={B} disabled={!preview} onClick={() => setRec((r) => (r + 1) % config.merge!.rows.length)} data-testid="w-next">▶</button>
          </Group>
          <Group label="Finish"><button type="button" className={B} onClick={() => { setMerged(config.merge!.rows.length); ev("merge"); setDlg("merged"); }} data-testid="w-merge">✅ Finish & Merge</button></Group>
        </>}
      </div>
      <div className="h-[360px] overflow-auto bg-[#d6d6d6] p-4">
        <div className="mx-auto bg-white shadow" style={{ width: pageW, minHeight: layout.orientation === "landscape" ? 300 : 420, background: layout.pageColour ?? "#fff" }} data-testid="w-page" data-orientation={layout.orientation}>
          {showHF && <input value={layout.header} onChange={(e) => setLayout({ ...layout, header: e.target.value })} placeholder="Header: type here" className="block w-full border-b border-dashed border-sky-400 bg-transparent px-3 py-1 text-center text-xs outline-none" data-testid="w-header-text" />}
          <div ref={ed} contentEditable suppressContentEditableWarning spellCheck={false} data-testid="w-editor"
            onCopy={() => ev("copy")} onCut={() => ev("cut")} onPaste={() => ev("paste")}
            onClick={(e) => { const t = e.target as HTMLElement; setImg(t.tagName === "IMG" ? (t as HTMLImageElement) : null); }}
            className="wdoc min-h-[300px] outline-none" style={{ padding: pad, fontFamily: "Calibri, Carlito, sans-serif", fontSize: "11pt", lineHeight: 1.15 }} />
          {showHF && <div className="flex items-center gap-2 border-t border-dashed border-sky-400 px-3 py-1 text-xs"><input value={layout.footer} onChange={(e) => setLayout({ ...layout, footer: e.target.value })} placeholder="Footer: type here" className="flex-1 bg-transparent outline-none" data-testid="w-footer-text" />{layout.pageNumbers && <span>Page 1</span>}</div>}
        </div>
      </div>
      <style>{`.wdoc h1{font-size:20pt;color:#2f5496;font-weight:600;margin:6px 0}.wdoc h2{font-size:15pt;color:#2f5496;font-weight:600;margin:6px 0}.wdoc p{margin:0 0 6px}.wdoc blockquote{font-style:italic;color:#555;border-left:3px solid #2f5496;padding-left:8px;margin:6px 0}.wdoc ul{list-style:disc;padding-left:24px}.wdoc ol{list-style:decimal;padding-left:24px}.wdoc img{display:inline-block}`}</style>
      <div className="flex items-center justify-between bg-[#2b579a] px-3 py-0.5 text-[11px] text-white">
        <span>Page 1 of 1 · {doc.words} words · {layout.orientation} · {layout.size}</span>
        {img && <span className="flex items-center gap-1">Picture size:{([["S", 90], ["M", 160], ["L", 260]] as const).map(([n, w]) => <button key={n} type="button" onClick={() => { img.style.width = `${w}px`; ev("picsize"); read(); }} className="rounded bg-white/20 px-1.5" data-picsize={n}>{n}</button>)}</span>}
      </div>
      {dlg && (
        <div className="border-t-2 border-black/20 bg-white p-3 text-sm">
          {dlg === "save" && <div className="flex flex-wrap items-center gap-2"><b>Save as</b> File name: <input value={fname} onChange={(e) => setFname(e.target.value)} className="rounded border px-2 py-1" data-testid="w-fname" />
            <select value={ftype} onChange={(e) => setFtype(e.target.value)} className="rounded border px-1 py-1" data-testid="w-ftype"><option value="docx">Word Document (*.docx)</option><option value="pdf">PDF (*.pdf)</option><option value="txt">Plain Text (*.txt)</option></select>
            <button type="button" className="rounded bg-[#2b579a] px-3 py-1 text-white" data-testid="w-dosave" onClick={() => { const n = fname.trim().replace(/\.(docx|pdf|txt)$/i, ""); if (!n) return; setSaved((s) => [...s, { name: n, type: ftype }]); setTitle(`${n}.${ftype}`); ev("save"); setDlg(null); }}>Save</button>
            <button type="button" className="rounded border px-3 py-1" onClick={() => setDlg(null)}>Cancel</button></div>}
          {dlg === "find" && <div className="flex flex-wrap items-center gap-2"><b>Find</b><input value={find} onChange={(e) => setFind(e.target.value)} className="w-32 rounded border px-2 py-1" data-testid="w-findtext" />
            <button type="button" className="rounded border px-2 py-1" onClick={findCount} data-testid="w-findnext">Find all</button>
            <b>Replace with</b><input value={repl} onChange={(e) => setRepl(e.target.value)} className="w-32 rounded border px-2 py-1" data-testid="w-repltext" />
            <button type="button" className="rounded bg-[#2b579a] px-3 py-1 text-white" onClick={replaceAll} data-testid="w-replall">Replace All</button>
            <button type="button" className="rounded border px-3 py-1" onClick={() => setDlg(null)}>Close</button>
            {found !== null && <span className="text-xs font-semibold" data-testid="w-found">{found} found</span>}</div>}
          {dlg === "table" && <div><b>Insert table</b> <span className="text-xs">{grid[0] ? `${grid[0]} rows × ${grid[1]} columns` : "point at the grid"}</span>
            <div className="mt-1 inline-grid grid-cols-6 gap-0.5" onMouseLeave={() => setGrid([0, 0])}>{Array.from({ length: 36 }, (_, i) => { const r = Math.floor(i / 6) + 1, c = (i % 6) + 1; return <button key={i} type="button" onMouseEnter={() => setGrid([r, c])} onClick={() => insertTable(r, c)} data-cell={`${r}x${c}`} className={`h-5 w-5 border ${r <= grid[0] && c <= grid[1] ? "border-[#2b579a] bg-sky-200" : "border-black/30"}`} />; })}</div>
            <button type="button" className="ml-3 rounded border px-3 py-1" onClick={() => setDlg(null)}>Cancel</button></div>}
          {dlg === "merged" && <div><b>✅ Merged {merged} letters</b><div className="mt-2 grid max-h-48 grid-cols-3 gap-2 overflow-auto">{mergedLetters().map((h, i) => <div key={i} className="rounded border p-2 text-[10px]" dangerouslySetInnerHTML={{ __html: h }} />)}</div><button type="button" className="mt-2 rounded border px-3 py-1" onClick={() => setDlg(null)}>Close</button></div>}
        </div>
      )}
    </div>
  );
}
