"use client";
// Presentation simulator: slide thumbnails, layouts, title and bullet text, themes, background, pictures, video, audio,
// charts, transitions, animations, speaker notes, reorder/duplicate/delete and a slide show.
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { EFFECTS, THEMES, TRANSITIONS, type Anim, type Layout, type Media, type Slide, type SlidesConfig, type SlidesState } from "@/lib/practicals/apps/slides";

const THEME: Record<string, { bg: string; ink: string; accent: string }> = {
  Office: { bg: "#ffffff", ink: "#1f2937", accent: "#2f5597" },
  Ocean: { bg: "linear-gradient(135deg,#0b4f6c,#01baef)", ink: "#ffffff", accent: "#fcd34d" },
  Sunrise: { bg: "linear-gradient(135deg,#ff9a56,#ffd36e)", ink: "#3b1f0b", accent: "#9a3412" },
  Forest: { bg: "linear-gradient(135deg,#14532d,#4d7c0f)", ink: "#f0fdf4", accent: "#bef264" },
  Night: { bg: "#111827", ink: "#e5e7eb", accent: "#a78bfa" },
};
const BGS: Record<string, string> = { white: "#ffffff", cream: "#fff8e1", sky: "#dbeafe", mint: "#dcfce7", black: "#111111" };
const PICS: Record<string, string> = { earth: "🌍", volcano: "🌋", lion: "🦁", rocket: "🚀", tree: "🌳", robot: "🤖" };
const LAYOUTS: { k: Layout; name: string }[] = [
  { k: "title", name: "Title Slide" }, { k: "content", name: "Title and Content" }, { k: "two", name: "Two Content" }, { k: "section", name: "Section Header" }, { k: "blank", name: "Blank" },
];
let seq = 0;
const nid = () => `sl${Date.now().toString(36)}${(seq++).toString(36)}`;
const blank = (layout: Layout): Slide => ({ id: nid(), layout, title: "", body: [], body2: layout === "two" ? [] : undefined, bg: null, transition: null, anims: [], media: [], notes: "" });
type Tab = "home" | "design" | "insert" | "transitions" | "animations" | "show";

function MediaBox({ m, big }: { m: Media; big?: boolean }) {
  const sz = big ? "text-7xl" : "text-5xl";
  if (m.kind === "picture") return <span className={sz} role="img" aria-label={m.name}>{PICS[m.name] ?? "🖼️"}</span>;
  if (m.kind === "video") return <span className={`flex items-center justify-center rounded bg-black/80 px-3 text-white ${big ? "h-24 w-40 text-sm" : "h-6 w-10 text-[8px]"}`}>▶ {big && m.name}</span>;
  if (m.kind === "audio") return <span className={sz}>🔊</span>;
  return <span className={`flex items-end gap-0.5 ${big ? "h-20" : "h-5"}`}>{[40, 70, 55, 90].map((h, i) => <span key={i} className="w-3 bg-sky-500" style={{ height: `${h}%` }} />)}</span>;
}

function SlideView({ s, theme, scale = 1, play }: { s: Slide; theme: string; scale?: number; play?: boolean }) {
  const t = THEME[theme];
  const bg = s.bg ? BGS[s.bg] ?? s.bg : t.bg;
  const ink = s.bg === "black" ? "#fff" : s.bg ? "#1f2937" : t.ink;
  const anim = (target: Anim["target"]) => { const a = s.anims.find((x) => x.target === target); return play && a ? `sl-${a.effect.replace(" ", "").toLowerCase()}` : ""; };
  const list = (b: string[]) => <ul className="list-disc space-y-1 pl-6">{b.filter((x) => x.trim()).map((x, i) => <li key={i}>{x}</li>)}</ul>;
  return (
    <div className={`relative overflow-hidden ${play && s.transition ? `sl-t-${s.transition.toLowerCase()}` : ""}`} style={{ width: 520 * scale, height: 293 * scale, background: bg, color: ink }}>
      <div style={{ width: 520, height: 293, transform: `scale(${scale})`, transformOrigin: "0 0" }} className="flex flex-col p-6">
        {s.layout === "title" || s.layout === "section" ? (
          <div className={`flex flex-1 flex-col justify-center ${s.layout === "title" ? "items-center text-center" : ""}`}>
            <h2 className={`text-3xl font-bold ${anim("title")}`} style={{ color: s.bg ? ink : t.accent }}>{s.title || <span className="opacity-40">Click to add title</span>}</h2>
            {s.layout === "title" && <p className={`mt-2 text-lg ${anim("body")}`}>{s.body.join(" ")}</p>}
          </div>
        ) : s.layout === "blank" ? null : (
          <>
            <h2 className={`text-2xl font-bold ${anim("title")}`} style={{ color: s.bg ? ink : t.accent }}>{s.title || <span className="opacity-40">Click to add title</span>}</h2>
            <div className={`mt-3 flex min-h-0 flex-1 gap-4 overflow-hidden text-base ${anim("body")}`}>
              <div className="flex-1">{list(s.body)}</div>
              {s.layout === "two" && <div className="flex-1">{list(s.body2 ?? [])}</div>}
            </div>
          </>
        )}
        {s.media.length > 0 && <div className={`mt-auto flex shrink-0 items-end justify-end gap-3 leading-none ${anim("media")}`}>{s.media.map((m, i) => <MediaBox key={i} m={m} big={s.layout === "blank" || s.layout === "section" ? true : undefined} />)}</div>}
      </div>
    </div>
  );
}

export default function Slides({ config, onChange }: AppProps<SlidesConfig, SlidesState>) {
  const [slides, setSlides] = useState<Slide[]>(() => (config.slides ?? [blank("title")]).map((s) => ({ ...s, body: [...s.body], body2: s.body2 ? [...s.body2] : undefined, anims: [...s.anims], media: [...s.media] })));
  const [cur, setCur] = useState(0);
  const [theme, setTheme] = useState("Office");
  const [tab, setTab] = useState<Tab>("home");
  const [events, setEvents] = useState<string[]>([]);
  const [saved, setSaved] = useState<{ name: string; type: string }[]>([]);
  const [show, setShow] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const [ended, setEnded] = useState(false);
  const [layoutPick, setLayoutPick] = useState(false);
  const [target, setTarget] = useState<Anim["target"]>("title");
  const [dlg, setDlg] = useState(false);
  const [fname, setFname] = useState("Presentation1");
  const [ftype, setFtype] = useState("pptx");
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));
  const s = slides[cur];
  const upd = (f: (x: Slide) => Slide) => setSlides((xs) => xs.map((x, i) => (i === cur ? f(x) : x)));

  useEffect(() => { onChange({ slides, theme, events, saved, shown, showEnded: ended }); }, [slides, theme, events, saved, shown, ended, onChange]);
  useEffect(() => {
    if (show === null) return;
    setShown((n) => Math.max(n, show + 1));
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setShow(null); ev("show-esc"); }
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") next();
      if (e.key === "ArrowLeft") setShow((v) => (v !== null && v > 0 ? v - 1 : v));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => setShow((v) => { if (v === null) return v; if (v + 1 >= slides.length) { setEnded(true); return null; } return v + 1; });

  const addSlide = (layout: Layout) => { const n = blank(layout); setSlides((xs) => [...xs.slice(0, cur + 1), n, ...xs.slice(cur + 1)]); setCur(cur + 1); setLayoutPick(false); ev("newslide"); };
  const move = (d: -1 | 1) => { const j = cur + d; if (j < 0 || j >= slides.length) return; setSlides((xs) => { const c = [...xs]; [c[cur], c[j]] = [c[j], c[cur]]; return c; }); setCur(j); ev("move"); };
  const dup = () => { const c = { ...s, id: nid(), body: [...s.body], body2: s.body2 ? [...s.body2] : undefined, anims: [...s.anims], media: [...s.media] }; setSlides((xs) => [...xs.slice(0, cur + 1), c, ...xs.slice(cur + 1)]); setCur(cur + 1); ev("duplicate"); };
  const del = () => { if (slides.length < 2) return; setSlides((xs) => xs.filter((_, i) => i !== cur)); setCur(Math.max(0, cur - 1)); ev("delete"); };
  const addMedia = (m: Media) => { upd((x) => ({ ...x, media: [...x.media, m] })); ev(m.kind); };
  const B = "rounded px-2 py-1 text-xs hover:bg-black/5 disabled:opacity-40";
  const on = (b: boolean) => (b ? "bg-orange-100 ring-1 ring-orange-400" : "");

  if (show !== null) return (
    <div className="flex h-[520px] w-[780px] cursor-pointer flex-col items-center justify-center rounded-xl bg-black" onClick={next} data-app="slides" data-testid="sl-show">
      <SlideView key={`${show}-${slides[show].id}`} s={slides[show]} theme={theme} scale={1.42} play />
      <p className="mt-2 text-xs text-white/60">Slide {show + 1} of {slides.length} · click or → for next · Esc to end</p>
    </div>
  );

  return (
    <div className="w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-[#f3f3f3] text-[#1b1b1b]" data-app="slides">
      <style>{`.sl-fade{animation:slf .9s both}.sl-flyin{animation:slfly .8s both}.sl-zoom{animation:slz .7s both}.sl-bounce{animation:slb 1s both}.sl-appear{animation:slf .05s both}
        .sl-t-fade{animation:slf .8s both}.sl-t-push{animation:slpush .7s both}.sl-t-wipe{animation:slwipe .8s both}.sl-t-split{animation:slsplit .8s both}.sl-t-cube{animation:slcube .8s both}
        @keyframes slf{from{opacity:0}to{opacity:1}}@keyframes slfly{from{transform:translateY(60px);opacity:0}to{transform:none;opacity:1}}@keyframes slz{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}
        @keyframes slb{0%{transform:translateY(-80px);opacity:0}60%{transform:translateY(10px);opacity:1}80%{transform:translateY(-5px)}100%{transform:none}}
        @keyframes slpush{from{transform:translateX(100%)}to{transform:none}}@keyframes slwipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@keyframes slsplit{from{clip-path:inset(0 50%)}to{clip-path:inset(0)}}@keyframes slcube{from{transform:perspective(800px) rotateY(-80deg);opacity:.3}to{transform:none;opacity:1}}`}</style>
      <div className="flex items-center justify-between bg-[#b7472a] px-3 py-1.5 text-xs text-white"><span>📙 {fname} - Slides</span><span>—  ☐  ✕</span></div>
      <div className="flex gap-1 bg-[#b7472a] px-2 text-xs text-white">
        <button type="button" onClick={() => setDlg(true)} className="rounded-t px-3 py-1 hover:bg-white/20" data-testid="sl-file">File › Save as</button>
        {(["home", "design", "insert", "transitions", "animations", "show"] as Tab[]).map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-t px-3 py-1 ${tab === t ? "bg-[#f3f3f3] text-[#b7472a]" : "hover:bg-white/20"}`} data-tab={t}>{t === "show" ? "Slide Show" : t[0].toUpperCase() + t.slice(1)}</button>)}
      </div>
      <div className="flex min-h-[44px] flex-wrap items-center gap-1 border-b border-black/10 px-2 py-1">
        {tab === "home" && <>
          <div className="relative"><button type="button" className={`${B} font-semibold`} onClick={() => setLayoutPick(!layoutPick)} data-testid="sl-new">➕ New Slide ▾</button>
            {layoutPick && <div className="absolute left-0 top-8 z-10 w-48 rounded border bg-white p-1 shadow-lg">{LAYOUTS.map((l) => <button key={l.k} type="button" className="block w-full rounded px-2 py-1 text-left text-xs hover:bg-orange-50" onClick={() => addSlide(l.k)} data-layout={l.k}>{l.name}</button>)}</div>}</div>
          <select value={s.layout} onChange={(e) => { const k = e.target.value as Layout; upd((x) => ({ ...x, layout: k, body2: k === "two" ? x.body2 ?? [] : x.body2 })); ev("layout"); }} className="rounded border text-xs" data-testid="sl-layout">{LAYOUTS.map((l) => <option key={l.k} value={l.k}>Layout: {l.name}</option>)}</select>
          <button type="button" className={B} onClick={dup} data-testid="sl-dup">⧉ Duplicate</button>
          <button type="button" className={B} onClick={del} disabled={slides.length < 2} data-testid="sl-del">🗑 Delete</button>
          <button type="button" className={B} onClick={() => move(-1)} disabled={cur === 0} data-testid="sl-up">▲ Move up</button>
          <button type="button" className={B} onClick={() => move(1)} disabled={cur === slides.length - 1} data-testid="sl-down">▼ Move down</button>
        </>}
        {tab === "design" && <>
          <span className="text-xs">Themes:</span>
          {THEMES.map((t) => <button key={t} type="button" onClick={() => { setTheme(t); ev("theme"); }} className={`h-8 w-14 rounded border text-[10px] font-bold ${theme === t ? "ring-2 ring-orange-500" : ""}`} style={{ background: THEME[t].bg, color: THEME[t].ink }} data-theme-pick={t}>{t}</button>)}
          <span className="ml-2 text-xs">Background:</span>
          <select value={s.bg ?? ""} onChange={(e) => { upd((x) => ({ ...x, bg: e.target.value || null })); ev("background"); }} className="rounded border text-xs" data-testid="sl-bg"><option value="">Theme</option>{Object.keys(BGS).map((b) => <option key={b} value={b}>{b}</option>)}</select>
        </>}
        {tab === "insert" && <>
          <span className="text-xs">Pictures:</span>
          {Object.entries(PICS).map(([k, v]) => <button key={k} type="button" onClick={() => addMedia({ kind: "picture", name: k })} className={`${B} text-lg`} title={k} data-pic={k}>{v}</button>)}
          <button type="button" className={B} onClick={() => addMedia({ kind: "video", name: "volcano.mp4" })} data-testid="sl-video">🎬 Video</button>
          <button type="button" className={B} onClick={() => addMedia({ kind: "audio", name: "birds.mp3" })} data-testid="sl-audio">🔊 Audio</button>
          <button type="button" className={B} onClick={() => addMedia({ kind: "chart", name: "column" })} data-testid="sl-chart">📊 Chart</button>
          <button type="button" className={B} disabled={!s.media.length} onClick={() => { upd((x) => ({ ...x, media: x.media.slice(0, -1) })); ev("removemedia"); }}>✕ Remove last</button>
        </>}
        {tab === "transitions" && <>
          {[null, ...TRANSITIONS].map((t) => <button key={t ?? "none"} type="button" className={`${B} ${on(s.transition === t)}`} onClick={() => { upd((x) => ({ ...x, transition: t })); ev("transition"); }} data-trans={t ?? "None"}>{t ?? "None"}</button>)}
          <button type="button" className={`${B} font-semibold`} onClick={() => { setSlides((xs) => xs.map((x) => ({ ...x, transition: s.transition }))); ev("applyall"); }} data-testid="sl-applyall">⇉ Apply to all</button>
        </>}
        {tab === "animations" && <>
          <select value={target} onChange={(e) => setTarget(e.target.value as Anim["target"])} className="rounded border text-xs" data-testid="sl-target"><option value="title">Animate: Title</option><option value="body">Animate: Text</option><option value="media">Animate: Picture / media</option></select>
          {EFFECTS.map((e) => <button key={e} type="button" className={`${B} ${on(s.anims.some((a) => a.target === target && a.effect === e))}`} onClick={() => { upd((x) => ({ ...x, anims: [...x.anims.filter((a) => a.target !== target), { target, effect: e }] })); ev("animation"); }} data-effect={e}>✨ {e}</button>)}
          <button type="button" className={B} onClick={() => upd((x) => ({ ...x, anims: x.anims.filter((a) => a.target !== target) }))}>None</button>
        </>}
        {tab === "show" && <>
          <button type="button" className={`${B} font-semibold`} onClick={() => { setShow(0); setEnded(false); ev("show"); }} data-testid="sl-start">▶ From Beginning</button>
          <button type="button" className={B} onClick={() => { setShow(cur); setEnded(false); ev("show-current"); }} data-testid="sl-current">▷ From Current Slide</button>
        </>}
      </div>
      <div className="flex h-[400px]">
        <ol className="w-[150px] shrink-0 space-y-2 overflow-auto border-r border-black/10 p-2">
          {slides.map((x, i) => (
            <li key={x.id}><button type="button" onClick={() => setCur(i)} className={`flex w-full gap-1 text-left ${i === cur ? "" : "opacity-80"}`} data-thumb={i}>
              <span className="w-3 text-[10px]">{i + 1}{x.transition ? "★" : ""}</span>
              <span className={`overflow-hidden rounded border-2 ${i === cur ? "border-[#b7472a]" : "border-black/10"}`}><SlideView s={x} theme={theme} scale={0.22} /></span>
            </button></li>
          ))}
        </ol>
        <div className="flex min-w-0 flex-1 flex-col items-center gap-2 overflow-auto bg-[#e5e5e5] p-3">
          <SlideView s={s} theme={theme} />
          <div className="w-[520px] space-y-1 text-xs">
            {s.layout !== "blank" && <input value={s.title} onChange={(e) => upd((x) => ({ ...x, title: e.target.value }))} placeholder={s.layout === "title" ? "Title" : "Slide title"} className="w-full rounded border px-2 py-1 text-sm font-semibold" data-testid="sl-title" />}
            {(s.layout === "content" || s.layout === "two" || s.layout === "title") && (
              <div className="flex gap-1">
                <textarea value={s.body.join("\n")} onChange={(e) => upd((x) => ({ ...x, body: e.target.value.split("\n") }))} rows={3} placeholder={s.layout === "title" ? "Subtitle" : "One bullet point per line"} className="flex-1 rounded border px-2 py-1" data-testid="sl-body" />
                {s.layout === "two" && <textarea value={(s.body2 ?? []).join("\n")} onChange={(e) => upd((x) => ({ ...x, body2: e.target.value.split("\n") }))} rows={3} placeholder="Right side: one bullet per line" className="flex-1 rounded border px-2 py-1" data-testid="sl-body2" />}
              </div>
            )}
            <input value={s.notes} onChange={(e) => { upd((x) => ({ ...x, notes: e.target.value })); }} onBlur={() => s.notes.trim() && ev("notes")} placeholder="🗒 Click to add speaker notes" className="w-full rounded border border-dashed px-2 py-1" data-testid="sl-notes" />
          </div>
        </div>
      </div>
      <div className="flex justify-between bg-[#b7472a] px-3 py-0.5 text-[11px] text-white"><span>Slide {cur + 1} of {slides.length} · Theme: {theme}</span>{ended && <span>✓ Slide show finished</span>}</div>
      {dlg && <div className="flex flex-wrap items-center gap-2 border-t-2 border-black/20 bg-white p-3 text-sm"><b>Save as</b><input value={fname} onChange={(e) => setFname(e.target.value)} className="rounded border px-2 py-1" data-testid="sl-fname" />
        <select value={ftype} onChange={(e) => setFtype(e.target.value)} className="rounded border px-1 py-1" data-testid="sl-ftype"><option value="pptx">Presentation (*.pptx)</option><option value="pdf">PDF (*.pdf)</option><option value="mp4">Video (*.mp4)</option></select>
        <button type="button" className="rounded bg-[#b7472a] px-3 py-1 text-white" data-testid="sl-dosave" onClick={() => { const n = fname.trim().replace(/\.(pptx|pdf|mp4)$/i, ""); if (!n) return; setSaved((x) => [...x, { name: n, type: ftype }]); ev("save"); setDlg(false); }}>Save</button>
        <button type="button" className="rounded border px-3 py-1" onClick={() => setDlg(false)}>Cancel</button></div>}
    </div>
  );
}
