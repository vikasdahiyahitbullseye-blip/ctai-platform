"use client";
// A Windows 11-style desktop to practise with: Start menu and search, pin to taskbar, open/move/minimise/
// maximise/snap/close windows, Task view, Show desktop, Settings (personalise, display, about) and power options.
import { useEffect, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { DesktopConfig, DesktopState, WinApp, WinMode } from "@/lib/practicals/apps/desktop";

const APP: Record<WinApp, { name: string; icon: string }> = {
  notepad: { name: "Notepad", icon: "📝" }, calculator: { name: "Calculator", icon: "🧮" }, paint: { name: "Paint", icon: "🎨" },
  settings: { name: "Settings", icon: "⚙️" }, explorer: { name: "File Explorer", icon: "📁" }, clock: { name: "Clock", icon: "⏰" },
};
const ORDER: WinApp[] = ["explorer", "notepad", "calculator", "paint", "settings", "clock"];
const BACKS: Record<string, string> = {
  Bloom: "linear-gradient(135deg,#1e3c72,#2a5298 45%,#6dd5ed)", Sunset: "linear-gradient(135deg,#ff7e5f,#feb47b)",
  Forest: "linear-gradient(135deg,#134e5e,#71b280)", Lavender: "linear-gradient(135deg,#8e7cc3,#c3b1e1)", Plain: "#2b2d42",
};
const ACCENTS = ["#0067c0", "#c239b3", "#10893e", "#e81123", "#ff8c00"];
const W = 780, H = 460, BAR = 44;
type Win = { app: WinApp; mode: WinMode; x: number; y: number; z: number };

export default function Desktop({ config, onChange }: AppProps<DesktopConfig, DesktopState>) {
  const [wins, setWins] = useState<Win[]>([]);
  const [z, setZ] = useState(1);
  const [start, setStart] = useState(false);
  const [q, setQ] = useState("");
  const [pinned, setPinned] = useState<WinApp[]>(config.pinned ?? ["explorer", "notepad"]);
  const [ctx, setCtx] = useState<WinApp | null>(null);
  const [powerMenu, setPowerMenu] = useState(false);
  const [power, setPower] = useState<DesktopState["power"]>("on");
  const [snapFor, setSnapFor] = useState<WinApp | null>(null);
  const [taskView, setTaskView] = useState(false);
  const [bg, setBg] = useState("Bloom");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [accent, setAccent] = useState(ACCENTS[0]);
  const [bright, setBright] = useState(100);
  const [night, setNight] = useState(false);
  const [note, setNote] = useState(""); const [saved, setSaved] = useState("");
  const [calc, setCalc] = useState(""); const [calcOut, setCalcOut] = useState("");
  const [page, setPage] = useState<"Personalisation" | "Display" | "About">("Personalisation");
  const [log, setLog] = useState({ opened: [] as WinApp[], closed: [] as WinApp[], minimised: [] as WinApp[], maximised: [] as WinApp[], moved: [] as WinApp[], searched: [] as WinApp[], restored: false, switches: 0, taskView: false, startOpened: false, desktopShown: false, properOff: false, about: false });
  const drag = useRef<{ app: WinApp; dx: number; dy: number } | null>(null);
  const snapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const add = <K extends keyof typeof log>(k: K, a: WinApp) => setLog((l) => ({ ...l, [k]: (l[k] as WinApp[]).includes(a) ? l[k] : [...(l[k] as WinApp[]), a] }));
  const flag = (k: "restored" | "taskView" | "startOpened" | "desktopShown" | "properOff" | "about") => setLog((l) => ({ ...l, [k]: true }));

  useEffect(() => {
    const left = wins.find((w) => w.mode === "left")?.app, right = wins.find((w) => w.mode === "right")?.app;
    onChange({
      open: wins.map((w) => ({ app: w.app, mode: w.mode })), opened: log.opened, closed: log.closed, minimised: log.minimised, maximised: log.maximised,
      restoredFromTaskbar: log.restored, moved: log.moved, snapped: { left, right }, switches: log.switches, taskView: log.taskView, startOpened: log.startOpened,
      searchedOpen: log.searched, pinned, background: bg, theme, accent, brightness: bright, nightLight: night, power, poweredOffProperly: log.properOff,
      desktopShown: log.desktopShown, notepadSaved: saved, calc: calcOut, aboutSeen: log.about,
    });
  }, [wins, log, pinned, bg, theme, accent, bright, night, power, saved, calcOut, onChange]);

  const top = () => { setZ((v) => v + 1); return z + 1; };
  const open = (a: WinApp, viaSearch = false) => {
    setStart(false); setQ("");
    if (viaSearch) add("searched", a);
    add("opened", a);
    if (a === "settings" && page === "About") flag("about");
    setWins((ws) => ws.some((w) => w.app === a) ? ws.map((w) => (w.app === a ? { ...w, mode: w.mode === "min" ? "normal" : w.mode, z: top() } : w))
      : [...ws, { app: a, mode: "normal", x: 110 + ws.length * 36, y: 16 + ws.length * 26, z: top() }]);
  };
  const setMode = (a: WinApp, mode: WinMode) => {
    if (mode === "min") add("minimised", a);
    if (mode === "max") add("maximised", a);
    setWins((ws) => ws.map((w) => (w.app === a ? { ...w, mode, z: mode === "min" ? w.z : top() } : w)));
    setSnapFor(null);
  };
  const close = (a: WinApp) => { add("closed", a); setWins((ws) => ws.filter((w) => w.app !== a)); };
  const focus = (a: WinApp) => {
    const w = wins.find((x) => x.app === a);
    const isTop = w && w.z === Math.max(...wins.map((x) => x.z)) && w.mode !== "min";
    if (w?.mode === "min") setLog((l) => ({ ...l, restored: true }));
    if (!isTop) setLog((l) => ({ ...l, switches: l.switches + 1 }));
    setWins((ws) => ws.map((x) => (x.app === a ? { ...x, mode: x.mode === "min" ? "normal" : x.mode, z: top() } : x)));
  };
  const taskbarClick = (a: WinApp) => {
    const w = wins.find((x) => x.app === a);
    if (!w) return open(a);
    const isTop = w.z === Math.max(...wins.map((x) => x.z)) && w.mode !== "min";
    if (isTop) setMode(a, "min"); else focus(a);
  };
  const shutDown = (kind: DesktopState["power"]) => {
    setPowerMenu(false); setStart(false);
    if (kind === "off" || kind === "restart") { if (wins.length === 0 || saved) flag("properOff"); setWins([]); }
    setPower(kind);
  };

  const dark = theme === "dark";
  const winBg = dark ? "#202020" : "#ffffff", ink = dark ? "#f3f3f3" : "#1b1b1b", sub = dark ? "#2b2b2b" : "#f3f3f3", line = dark ? "#3a3a3a" : "#e0e0e0";
  const matches = ORDER.filter((a) => APP[a].name.toLowerCase().includes(q.toLowerCase()));

  if (power !== "on") return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-black text-white" style={{ width: W, height: H + BAR }} data-app="desktop">
      <p className="text-lg">{power === "sleep" ? "😴 The computer is asleep." : power === "restart" ? "🔄 Restarting…" : "⏻ The computer is shut down."}</p>
      <button type="button" onClick={() => setPower("on")} className="rounded-full border border-white/50 px-4 py-2 text-sm" data-testid="desk-poweron">
        {power === "sleep" ? "Move the mouse to wake it" : "Press the power button"}</button>
    </div>
  );

  const content = (a: WinApp) => {
    if (a === "notepad") return (
      <div className="flex h-full flex-col">
        <div className="flex gap-3 px-2 py-1 text-xs" style={{ background: sub }}><button type="button" onClick={() => setSaved(note)} data-testid="np-save">💾 File › Save</button>{saved && saved === note && <span className="opacity-70">Saved as notes.txt</span>}</div>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} className="flex-1 resize-none p-2 font-mono text-sm outline-none" style={{ background: winBg, color: ink }} data-testid="np-text" />
      </div>
    );
    if (a === "calculator") return (
      <div className="space-y-2 p-2">
        <div className="rounded p-2 text-right font-mono text-xl" style={{ background: sub }} data-testid="calc-display">{calcOut || calc || "0"}</div>
        <div className="grid grid-cols-4 gap-1">{["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "C", "0", "=", "+"].map((k) => (
          <button key={k} type="button" data-key={k} className="rounded py-1.5 text-sm font-semibold" style={{ background: k === "=" ? accent : sub, color: k === "=" ? "#fff" : ink }}
            onClick={() => {
              if (k === "C") { setCalc(""); setCalcOut(""); return; }
              if (k === "=") { const expr = calc.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-"); if (/^[\d+\-*/.]+$/.test(expr)) { try { setCalcOut(String(Function(`return (${expr})`)())); } catch { setCalcOut("Error"); } } return; }
              setCalcOut(""); setCalc((c) => (calcOut && /\d/.test(k) ? k : (calcOut || c) + k));
            }}>{k}</button>))}</div>
      </div>
    );
    if (a === "settings") return (
      <div className="flex h-full text-sm">
        <ul className="w-32 shrink-0 space-y-1 p-2" style={{ background: sub }}>
          {(["Personalisation", "Display", "About"] as const).map((p) => <li key={p}><button type="button" onClick={() => { setPage(p); if (p === "About") flag("about"); }} className="w-full rounded px-2 py-1 text-left" style={{ background: page === p ? accent : "transparent", color: page === p ? "#fff" : ink }} data-page={p}>{p === "About" ? "System › About" : p}</button></li>)}
        </ul>
        <div className="flex-1 space-y-3 overflow-auto p-3">
          {page === "Personalisation" && <>
            <p className="font-bold">Background</p>
            <div className="flex flex-wrap gap-2">{Object.entries(BACKS).map(([k, v]) => <button key={k} type="button" onClick={() => setBg(k)} title={k} data-bg={k} className="h-10 w-14 rounded" style={{ background: v, outline: bg === k ? `3px solid ${accent}` : "none", outlineOffset: 2 }} />)}</div>
            <p className="font-bold">Choose your mode</p>
            <div className="flex gap-2">{(["light", "dark"] as const).map((t) => <button key={t} type="button" onClick={() => setTheme(t)} data-theme-btn={t} className="rounded border px-3 py-1" style={{ borderColor: theme === t ? accent : line }}>{t === "light" ? "☀️ Light" : "🌙 Dark"}</button>)}</div>
            <p className="font-bold">Accent colour</p>
            <div className="flex gap-2">{ACCENTS.map((c) => <button key={c} type="button" aria-label={`Accent ${c}`} onClick={() => setAccent(c)} data-accent={c} className="h-7 w-7 rounded-full" style={{ background: c, outline: accent === c ? `2px solid ${ink}` : "none", outlineOffset: 2 }} />)}</div>
          </>}
          {page === "Display" && <>
            <label className="block font-bold">Brightness: {bright}%<input type="range" min={20} max={100} value={bright} onChange={(e) => setBright(Number(e.target.value))} className="block w-full" data-testid="desk-bright" /></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={night} onChange={(e) => setNight(e.target.checked)} data-testid="desk-night" /> Night light (warmer colours, easier on the eyes at night)</label>
          </>}
          {page === "About" && <dl className="space-y-1"><dt className="font-bold">Device name</dt><dd>CLASSROOM-PC-07</dd><dt className="font-bold">Processor</dt><dd>Intel Core i5 · 2.40 GHz</dd><dt className="font-bold">Installed RAM</dt><dd>8.00 GB</dd><dt className="font-bold">System type</dt><dd>64-bit operating system</dd><dt className="font-bold">Edition</dt><dd>Windows 11 Home</dd></dl>}
        </div>
      </div>
    );
    if (a === "explorer") return <div className="grid grid-cols-4 gap-3 p-3 text-center text-xs">{["Desktop", "Documents", "Downloads", "Pictures", "Music", "Videos"].map((f) => <div key={f}><div className="text-3xl">📁</div>{f}</div>)}</div>;
    if (a === "clock") return <div className="flex h-full items-center justify-center font-mono text-3xl">{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>;
    return <div className="flex h-full items-center justify-center text-sm opacity-70">🎨 A blank canvas. (Paint has its own practicals.)</div>;
  };

  const rect = (w: Win) => w.mode === "max" ? { left: 0, top: 0, width: W, height: H } : w.mode === "left" ? { left: 0, top: 0, width: W / 2, height: H }
    : w.mode === "right" ? { left: W / 2, top: 0, width: W / 2, height: H } : { left: w.x, top: w.y, width: 380, height: 260 };

  return (
    <div className="relative select-none overflow-hidden rounded-xl" style={{ width: W, height: H + BAR, background: BACKS[bg], filter: `brightness(${bright}%)${night ? " sepia(0.35)" : ""}` }} data-app="desktop"
      onPointerMove={(e) => { const d = drag.current; if (!d) return; const r = e.currentTarget.getBoundingClientRect(); setWins((ws) => ws.map((w) => (w.app === d.app ? { ...w, x: Math.max(-200, Math.min(W - 80, e.clientX - r.left - d.dx)), y: Math.max(0, Math.min(H - 30, e.clientY - r.top - d.dy)) } : w))); }}
      onPointerUp={() => { if (drag.current) add("moved", drag.current.app); drag.current = null; }}
      onClick={() => { setCtx(null); }}>
      {/* desktop icons */}
      <div className="absolute left-2 top-2 space-y-3 text-center text-xs text-white drop-shadow">
        {(["explorer", "notepad"] as WinApp[]).map((a) => <button key={a} type="button" onDoubleClick={() => open(a)} className="block w-16 rounded p-1 hover:bg-white/20" data-desk-icon={a}><span className="block text-3xl">{APP[a].icon}</span>{APP[a].name}</button>)}
        <div className="w-16 p-1"><span className="block text-3xl">🗑️</span>Recycle Bin</div>
      </div>
      {/* windows */}
      {wins.filter((w) => w.mode !== "min").map((w) => (
        <div key={w.app} className="absolute flex flex-col overflow-hidden rounded-lg shadow-2xl" style={{ ...rect(w), zIndex: w.z, background: winBg, color: ink, border: `1px solid ${line}` }} onPointerDown={() => focus(w.app)} data-win={w.app} data-mode={w.mode}>
          <div className="flex h-8 shrink-0 items-center gap-2 pl-2 text-xs" style={{ background: sub }}
            onPointerDown={(e) => { if (w.mode !== "normal" || (e.target as HTMLElement).closest("button")) return; const r = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect(); drag.current = { app: w.app, dx: e.clientX - r.left, dy: e.clientY - r.top }; }}
            onDoubleClick={() => setMode(w.app, w.mode === "max" ? "normal" : "max")} data-titlebar={w.app}>
            <span>{APP[w.app].icon}</span><span className="flex-1 truncate">{APP[w.app].name}</span>
            <button type="button" aria-label="Minimise" onClick={() => setMode(w.app, "min")} className="h-8 w-9 hover:bg-black/10" data-btn="min">—</button>
            <span className="relative" onMouseEnter={() => { snapTimer.current = setTimeout(() => setSnapFor(w.app), 450); }} onMouseLeave={() => { if (snapTimer.current) clearTimeout(snapTimer.current); }}>
              <button type="button" aria-label={w.mode === "normal" ? "Maximise" : "Restore down"} onClick={() => setMode(w.app, w.mode === "normal" ? "max" : "normal")} className="h-8 w-9 hover:bg-black/10" data-btn="max">{w.mode === "normal" ? "☐" : "❐"}</button>
              {snapFor === w.app && (
                <span className="absolute right-0 top-8 z-50 flex gap-2 rounded-lg p-2 shadow-xl" style={{ background: winBg, border: `1px solid ${line}` }} onMouseLeave={() => setSnapFor(null)}>
                  <span className="block text-[10px] opacity-70">Snap layouts</span>
                  {(["left", "right"] as const).map((side) => (
                    <button key={side} type="button" onClick={() => setMode(w.app, side)} aria-label={`Snap ${side}`} data-snap={side} className="flex h-8 w-12 gap-0.5 rounded border p-0.5" style={{ borderColor: line }}>
                      <span className="flex-1 rounded-sm" style={{ background: side === "left" ? accent : sub }} /><span className="flex-1 rounded-sm" style={{ background: side === "right" ? accent : sub }} />
                    </button>
                  ))}
                </span>
              )}
            </span>
            <button type="button" aria-label="Close" onClick={() => close(w.app)} className="h-8 w-10 hover:bg-[#e81123] hover:text-white" data-btn="close">✕</button>
          </div>
          <div className="min-h-0 flex-1">{content(w.app)}</div>
        </div>
      ))}
      {/* Start menu */}
      {start && (
        <div className="absolute bottom-[52px] left-1/2 z-[900] w-[420px] -translate-x-1/2 rounded-xl p-3 shadow-2xl" style={{ background: dark ? "#2b2b2b" : "#f3f3f3", color: ink }} onClick={(e) => e.stopPropagation()} data-testid="start-menu">
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && matches[0]) open(matches[0], true); }}
            placeholder="🔍 Type here to search" className="mb-3 w-full rounded-full border px-3 py-1.5 text-sm outline-none" style={{ background: winBg, borderColor: line, color: ink }} data-testid="start-search" />
          <p className="mb-2 text-xs font-bold">{q ? "Best match" : "Pinned"}</p>
          <div className="grid grid-cols-4 gap-2">
            {(q ? matches : ORDER).map((a) => (
              <button key={a} type="button" onClick={() => open(a, !!q)} onContextMenu={(e) => { e.preventDefault(); setCtx(a); }} className="relative rounded p-2 text-center text-xs hover:bg-black/10" data-start-app={a}>
                <span className="block text-2xl">{APP[a].icon}</span>{APP[a].name}
                {ctx === a && (
                  <span className="absolute left-1/2 top-full z-10 w-36 -translate-x-1/2 rounded-md p-1 text-left shadow-lg" style={{ background: winBg, border: `1px solid ${line}` }}>
                    <span role="button" tabIndex={0} onClick={(e) => { e.stopPropagation(); setPinned((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a])); setCtx(null); }} className="block rounded px-2 py-1 hover:bg-black/10" data-pin={a}>
                      {pinned.includes(a) ? "📌 Unpin from taskbar" : "📌 Pin to taskbar"}</span>
                  </span>
                )}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[11px] opacity-70">Tip: right-click an app to pin it to the taskbar.</p>
          <div className="relative mt-3 flex items-center justify-between border-t pt-2 text-sm" style={{ borderColor: line }}>
            <span>👤 Student</span>
            <button type="button" onClick={() => setPowerMenu(!powerMenu)} aria-label="Power" className="rounded px-2 py-1 hover:bg-black/10" data-testid="start-power">⏻</button>
            {powerMenu && (
              <span className="absolute bottom-10 right-0 w-36 rounded-md p-1 shadow-lg" style={{ background: winBg, border: `1px solid ${line}` }}>
                {([["sleep", "😴 Sleep"], ["off", "⏻ Shut down"], ["restart", "🔄 Restart"]] as const).map(([k, label]) => <button key={k} type="button" onClick={() => shutDown(k)} className="block w-full rounded px-2 py-1 text-left hover:bg-black/10" data-power={k}>{label}</button>)}
              </span>
            )}
          </div>
        </div>
      )}
      {/* Task view */}
      {taskView && (
        <div className="absolute inset-x-0 top-0 z-[950] flex flex-wrap items-center justify-center gap-4 bg-black/60 p-6" style={{ height: H }} onClick={() => setTaskView(false)}>
          {wins.length === 0 && <p className="text-white">No windows are open.</p>}
          {wins.map((w) => <button key={w.app} type="button" onClick={(e) => { e.stopPropagation(); setTaskView(false); focus(w.app); }} className="w-40 rounded-lg bg-white/90 p-3 text-center text-sm text-black" data-tv={w.app}><span className="block text-3xl">{APP[w.app].icon}</span>{APP[w.app].name}</button>)}
        </div>
      )}
      {/* taskbar */}
      <div className="absolute inset-x-0 bottom-0 z-[1000] flex items-center justify-center gap-1 backdrop-blur" style={{ height: BAR, background: dark ? "rgba(32,32,32,.92)" : "rgba(243,243,243,.92)", color: ink }} onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Start" onClick={() => { setStart(!start); setCtx(null); setPowerMenu(false); if (!start) flag("startOpened"); }} className="flex h-9 w-9 items-center justify-center rounded hover:bg-black/10" data-testid="start-btn">
          <span className="grid grid-cols-2 gap-0.5">{[0, 1, 2, 3].map((i) => <span key={i} className="h-2 w-2 rounded-[1px]" style={{ background: accent }} />)}</span>
        </button>
        <button type="button" aria-label="Search" onClick={() => { setStart(true); flag("startOpened"); }} className="h-9 w-9 rounded hover:bg-black/10">🔍</button>
        <button type="button" aria-label="Task view" onClick={() => { setTaskView(!taskView); flag("taskView"); }} className="h-9 w-9 rounded hover:bg-black/10" data-testid="taskview-btn">🗗</button>
        {[...pinned, ...wins.map((w) => w.app).filter((a) => !pinned.includes(a))].map((a) => {
          const w = wins.find((x) => x.app === a);
          return <button key={a} type="button" onClick={() => taskbarClick(a)} aria-label={APP[a].name} title={APP[a].name} className="relative h-9 w-10 rounded text-xl hover:bg-black/10" data-task={a}>
            {APP[a].icon}{w && <span className="absolute bottom-0.5 left-1/2 h-1 -translate-x-1/2 rounded-full" style={{ width: w.mode === "min" ? 6 : 14, background: w.mode === "min" ? "#888" : accent }} />}
          </button>;
        })}
        <span className="absolute right-8 text-xs">{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        <button type="button" aria-label="Show desktop" title="Show desktop" onClick={() => { setWins((ws) => ws.map((w) => ({ ...w, mode: "min" }))); flag("desktopShown"); }} className="absolute right-0 h-full w-2 border-l" style={{ borderColor: line }} data-testid="show-desktop" />
      </div>
    </div>
  );
}
