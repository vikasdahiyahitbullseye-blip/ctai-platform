"use client";
// In-platform tools used by some Kaushal Bodh activities. Each tool keeps its own state, checks the student's work
// itself, and reports `done: true` when the activity's goal is met. The state is saved with the logbook step.
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { ToolKey } from "../../../prisma/content/kaushal/types";
import { btn } from "../ui";

export type ToolState = { done?: boolean; [k: string]: unknown };
type ToolProps = { value: ToolState | undefined; onChange: (v: ToolState) => void };

export function Tool({ tool, scratchLab = true, ...props }: ToolProps & { tool: ToolKey; scratchLab?: boolean }) {
  if (tool === "ai-trainer") return <AiTrainer {...props} />;
  if (tool === "circuit") return <CircuitSim {...props} />;
  if (tool === "advert") return <AdMaker {...props} />;
  return <ScratchTool {...props} lab={scratchLab} />;
}

const Goal = ({ ok, children }: { ok: boolean; children: React.ReactNode }) => (
  <li className={`flex items-start gap-2 text-sm font-bold ${ok ? "text-good" : "text-muted"}`}><span aria-hidden>{ok ? "✅" : "⬜"}</span>{children}</li>
);

// ---------------------------------------------------------------------------------------------- Scratch Lab (Scratch)
function ScratchTool({ value, onChange, lab }: ToolProps & { lab: boolean }) {
  // Without the Scratch Lab (an add-on the school may not have), the student builds it in the Scratch editor the
  // teacher provides and ticks the box; the platform cannot look for the saved program then.
  if (!lab) return (
    <div className="space-y-3 rounded-2xl border-2 border-brand/40 bg-brand/5 p-4" data-testid="tool-scratch">
      <p className="text-sm text-ink-2">Build this in the <strong>Scratch editor</strong> your teacher gives you. Give your program a clear name, save it, show it to your teacher, then tick below.</p>
      <label className="flex w-fit items-center gap-2 rounded-xl border-2 border-line bg-surface px-3 py-2 text-sm font-bold">
        <input type="checkbox" checked={!!value?.done} onChange={(e) => onChange({ done: e.target.checked })} data-testid="scratch-done" /> I have saved my program and shown it to my teacher
      </label>
    </div>
  );
  return (
    <div className="space-y-3 rounded-2xl border-2 border-brand/40 bg-brand/5 p-4" data-testid="tool-scratch">
      <p className="text-sm text-ink-2">Build this in the <strong>Scratch Lab</strong> (Scratch editor). Give your program a clear name and save it there, then come back and tick below.</p>
      <div className="flex flex-wrap gap-2">
        <Link href="/student/coding" target="_blank" className={btn.secondary}>💻 Open the Scratch Lab</Link>
        <label className="flex items-center gap-2 rounded-xl border-2 border-line bg-surface px-3 py-2 text-sm font-bold">
          <input type="checkbox" checked={!!value?.done} onChange={(e) => onChange({ done: e.target.checked })} data-testid="scratch-done" /> I have saved my program in the Scratch Lab
        </label>
      </div>
      <p className="text-xs text-muted">When you save this step, the platform checks that your Scratch Lab has a saved program.</p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------- AI Trainer
const GRID = 16;
const COLORS = ["#2563eb", "#db2777", "#16a34a", "#d97706"];
type Example = { c: number; px: string };

function AiTrainer({ value, onChange }: ToolProps) {
  const [classes, setClasses] = useState<string[]>(() => (value?.classes as string[]) ?? ["", ""]);
  const [examples, setExamples] = useState<Example[]>(() => (value?.examples as Example[]) ?? []);
  const [tests, setTests] = useState<number>(() => Number(value?.tests ?? 0));
  const [active, setActive] = useState(0);
  const [guess, setGuess] = useState<{ c: number; sure: number } | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  const named = classes.map((c) => c.trim()).filter(Boolean);
  const counts = classes.map((_, i) => examples.filter((e) => e.c === i).length);
  const ready = named.length >= 2 && classes.every((c, i) => !c.trim() || counts[i] >= 5) && classes.filter((c, i) => c.trim() && counts[i] >= 5).length >= 2;
  const done = ready && tests >= 5;

  useEffect(() => { onChange({ done, classes, examples, tests }); }, [done, classes, examples, tests]); // eslint-disable-line react-hooks/exhaustive-deps

  const ctx = () => canvas.current!.getContext("2d")!;
  const clear = () => { const c = ctx(); c.fillStyle = "#fff"; c.fillRect(0, 0, 224, 224); setGuess(null); };
  useEffect(clear, []);
  const pos = (e: React.PointerEvent) => { const r = canvas.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 224, ((e.clientY - r.top) / r.height) * 224]; };
  const down = (e: React.PointerEvent) => { drawing.current = true; canvas.current!.setPointerCapture(e.pointerId); const [x, y] = pos(e); const c = ctx(); c.beginPath(); c.moveTo(x, y); };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const [x, y] = pos(e); const c = ctx();
    c.strokeStyle = "#111"; c.lineWidth = 14; c.lineCap = "round"; c.lineJoin = "round"; c.lineTo(x, y); c.stroke();
  };
  /** The drawing shrunk to a 16 × 16 grid of 0/1, the "features" the model compares. */
  const sample = () => {
    const d = ctx().getImageData(0, 0, 224, 224).data, cell = 224 / GRID;
    let s = "";
    for (let gy = 0; gy < GRID; gy++) for (let gx = 0; gx < GRID; gx++) {
      let dark = 0;
      for (let y = 0; y < cell; y += 2) for (let x = 0; x < cell; x += 2) if (d[((Math.floor(gy * cell + y)) * 224 + Math.floor(gx * cell + x)) * 4] < 128) dark++;
      s += dark > 2 ? "1" : "0";
    }
    return s;
  };
  const empty = (s: string) => !s.includes("1");
  const add = () => {
    const px = sample();
    if (empty(px) || !classes[active].trim()) return;
    setExamples((x) => [...x, { c: active, px }].slice(-60));
    clear();
  };
  const test = () => {
    const px = sample();
    if (empty(px) || !ready) return;
    const dist = (a: string, b: string) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; };
    const near = examples.filter((e) => classes[e.c].trim()).map((e) => ({ c: e.c, d: dist(px, e.px) })).sort((a, b) => a.d - b.d).slice(0, 3);
    const votes = new Map<number, number>();
    for (const n of near) votes.set(n.c, (votes.get(n.c) ?? 0) + 1);
    const [c, v] = [...votes.entries()].sort((a, b) => b[1] - a[1])[0];
    setGuess({ c, sure: Math.round((v / near.length) * 100) });
    setTests((t) => t + 1);
  };

  return (
    <div className="space-y-3 rounded-2xl border-2 border-brand/40 bg-brand/5 p-4" data-testid="tool-ai-trainer">
      <p className="text-sm text-ink-2">Teach a computer to recognise drawings. Name two or three classes (for example <em>sun</em>, <em>house</em>, <em>fish</em>), draw at least 5 examples of each, then draw new pictures and see what your model guesses. It compares your drawing with the 3 most similar examples (the &quot;nearest neighbours&quot;).</p>
      <div className="flex flex-wrap gap-2">
        {classes.map((c, i) => (
          <div key={i} className={`flex items-center gap-1 rounded-xl border-2 bg-surface px-2 py-1 ${active === i ? "border-brand" : "border-line"}`}>
            <input type="radio" name="ai-class" checked={active === i} onChange={() => setActive(i)} aria-label={`Draw examples for class ${i + 1}`} />
            <input value={c} maxLength={20} placeholder={`Class ${i + 1}`} onChange={(e) => setClasses((x) => x.map((y, j) => (j === i ? e.target.value : y)))} className="w-24 bg-transparent text-sm font-bold outline-none" style={{ color: COLORS[i] }} data-testid={`ai-class-${i}`} />
            <span className="text-xs font-bold text-muted">{counts[i]}</span>
          </div>
        ))}
        {classes.length < 4 && <button type="button" className={btn.ghost} onClick={() => setClasses((x) => [...x, ""])}>+ Class</button>}
      </div>
      <div className="flex flex-wrap items-start gap-4">
        <canvas ref={canvas} width={224} height={224} onPointerDown={down} onPointerMove={move} onPointerUp={() => (drawing.current = false)}
          className="touch-none rounded-xl border-2 border-line bg-white" style={{ width: 224, height: 224 }} aria-label="Drawing area" data-testid="ai-canvas" />
        <div className="space-y-2">
          <button type="button" className={btn.primary} onClick={add} data-testid="ai-add">➕ Add as example of “{classes[active] || `Class ${active + 1}`}”</button><br />
          <button type="button" className={btn.secondary} onClick={test} disabled={!ready} data-testid="ai-test">🔍 Test: what is this?</button><br />
          <button type="button" className={btn.ghost} onClick={clear}>🧽 Clear</button>
          {guess && <p className="rounded-xl bg-surface p-2 text-sm font-extrabold" data-testid="ai-guess">My guess: <span style={{ color: COLORS[guess.c] }}>{classes[guess.c]}</span> ({guess.sure}% of nearest examples agree)</p>}
        </div>
      </div>
      <ul className="space-y-1">
        <Goal ok={named.length >= 2}>At least two classes named</Goal>
        <Goal ok={ready}>At least 5 examples for every named class</Goal>
        <Goal ok={tests >= 5}>Tested your model at least 5 times ({tests})</Goal>
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------- Circuit simulator
type Rules = { dark: number; motion: boolean; hot: number };
const SCENARIOS = [
  { name: "Evening, someone walks in", light: 15, motion: true, temp: 27, bulb: true, fan: false },
  { name: "Sunny afternoon, room empty", light: 85, motion: false, temp: 36, bulb: false, fan: true },
  { name: "Night, room empty", light: 10, motion: false, temp: 24, bulb: false, fan: false },
  { name: "Hot night, someone reading", light: 12, motion: true, temp: 34, bulb: true, fan: true },
];
const auto = (r: Rules, s: { light: number; motion: boolean; temp: number }) => ({ bulb: s.light < r.dark && (!r.motion || s.motion), fan: s.temp > r.hot });

function CircuitSim({ value, onChange }: ToolProps) {
  const [battery, setBattery] = useState(false);
  const [sw, setSw] = useState({ bulb: false, fan: false });
  const [ran, setRan] = useState<{ bulb: boolean; fan: boolean }>(() => (value?.ran as { bulb: boolean; fan: boolean }) ?? { bulb: false, fan: false });
  const [rules, setRules] = useState<Rules>(() => (value?.rules as Rules) ?? { dark: 50, motion: false, hot: 40 });
  const [sense, setSense] = useState({ light: 60, motion: false, temp: 28 });
  const [checked, setChecked] = useState<boolean[] | null>(() => (value?.passed ? SCENARIOS.map(() => true) : null));
  const bulbOn = battery && sw.bulb, fanOn = battery && sw.fan;
  useEffect(() => { if (bulbOn || fanOn) setRan((r) => ({ bulb: r.bulb || bulbOn, fan: r.fan || fanOn })); }, [bulbOn, fanOn]);
  const passed = !!checked && checked.every(Boolean);
  const done = ran.bulb && ran.fan && passed;
  useEffect(() => { onChange({ done, ran, rules, passed }); }, [done, ran, rules, passed]); // eslint-disable-line react-hooks/exhaustive-deps
  const live = auto(rules, sense);

  const Bulb = ({ on }: { on: boolean }) => <span className={`text-4xl transition ${on ? "drop-shadow-[0_0_12px_#facc15]" : "opacity-30 grayscale"}`} aria-label={on ? "bulb on" : "bulb off"}>💡</span>;
  const Fan = ({ on }: { on: boolean }) => <span className={`inline-block text-4xl ${on ? "animate-spin" : "opacity-30 grayscale"}`} aria-label={on ? "fan on" : "fan off"}>🌀</span>;
  const Switch = ({ on, set, label, id }: { on: boolean; set: () => void; label: string; id: string }) => (
    <button type="button" onClick={set} className={`rounded-xl border-2 px-3 py-1.5 text-sm font-extrabold ${on ? "border-good bg-good-soft text-good" : "border-line bg-surface"}`} aria-pressed={on} data-testid={id}>{label}: {on ? "ON" : "OFF"}</button>
  );

  return (
    <div className="space-y-4 rounded-2xl border-2 border-brand/40 bg-brand/5 p-4" data-testid="tool-circuit">
      <section>
        <h4 className="font-extrabold">1 · Build the circuit</h4>
        <p className="text-sm text-ink-2">Connect the battery, then close each switch. The bulb and the fan are in <strong>parallel</strong>: each has its own switch.</p>
        <div className="mt-2 flex flex-wrap items-center gap-4">
          <Switch on={battery} set={() => setBattery((b) => !b)} label="🔋 Battery wire" id="c-battery" />
          <div className="flex items-center gap-2"><Switch on={sw.bulb} set={() => setSw((s) => ({ ...s, bulb: !s.bulb }))} label="Switch 1" id="c-sw1" /><Bulb on={bulbOn} /></div>
          <div className="flex items-center gap-2"><Switch on={sw.fan} set={() => setSw((s) => ({ ...s, fan: !s.fan }))} label="Switch 2" id="c-sw2" /><Fan on={fanOn} /></div>
        </div>
        {!battery && (sw.bulb || sw.fan) && <p className="mt-1 text-sm font-bold text-warn">The switch is closed but nothing works. What is missing from the circuit?</p>}
      </section>
      <section>
        <h4 className="font-extrabold">2 · Automate it with sensors</h4>
        <p className="text-sm text-ink-2">A controller reads the sensors and switches things for you. Set the rules:</p>
        <div className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
          <label className="font-bold">Bulb ON when light level is below <input type="number" min={0} max={100} value={rules.dark} onChange={(e) => { setRules({ ...rules, dark: Number(e.target.value) }); setChecked(null); }} className="w-16 rounded border border-line px-1" data-testid="r-dark" /></label>
          <label className="font-bold"><input type="checkbox" checked={rules.motion} onChange={(e) => { setRules({ ...rules, motion: e.target.checked }); setChecked(null); }} data-testid="r-motion" /> …and only if motion is detected</label>
          <label className="font-bold">Fan ON when temperature is above <input type="number" min={10} max={50} value={rules.hot} onChange={(e) => { setRules({ ...rules, hot: Number(e.target.value) }); setChecked(null); }} className="w-16 rounded border border-line px-1" data-testid="r-hot" /> °C</label>
        </div>
        <div className="mt-3 grid gap-2 rounded-xl bg-surface p-3 text-sm sm:grid-cols-3">
          <label>☀️ Light {sense.light}<input type="range" min={0} max={100} value={sense.light} onChange={(e) => setSense({ ...sense, light: Number(e.target.value) })} className="w-full" /></label>
          <label>🌡️ Temperature {sense.temp} °C<input type="range" min={10} max={45} value={sense.temp} onChange={(e) => setSense({ ...sense, temp: Number(e.target.value) })} className="w-full" /></label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={sense.motion} onChange={(e) => setSense({ ...sense, motion: e.target.checked })} /> 🚶 Motion</label>
          <div className="flex items-center gap-4 sm:col-span-3"><Bulb on={live.bulb} /><Fan on={live.fan} /><span className="text-xs text-muted">Move the sliders to try your rules.</span></div>
        </div>
        <button type="button" className={`${btn.primary} mt-3`} onClick={() => setChecked(SCENARIOS.map((s) => { const o = auto(rules, s); return o.bulb === s.bulb && o.fan === s.fan; }))} data-testid="c-run">▶ Run the four test situations</button>
        {checked && (
          <ul className="mt-2 space-y-1 text-sm">
            {SCENARIOS.map((s, i) => <li key={s.name} className={checked[i] ? "text-good" : "text-bad"}>{checked[i] ? "✅" : "❌"} {s.name} (light {s.light}, {s.temp} °C{s.motion ? ", motion" : ""}): bulb should be {s.bulb ? "ON" : "OFF"}, fan {s.fan ? "ON" : "OFF"}</li>)}
          </ul>
        )}
      </section>
      <ul className="space-y-1">
        <Goal ok={ran.bulb}>Lit the bulb with a switch</Goal>
        <Goal ok={ran.fan}>Ran the fan with a switch</Goal>
        <Goal ok={passed}>Your rules pass all four test situations (save electricity: lights only when needed)</Goal>
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------- Ad maker
const PICS = ["🥭", "🧃", "🍪", "👟", "🎒", "🪴", "🧴", "🚲", "📚", "🧵", "🪔", "🥤"];
const THEMES = [["#fef3c7", "#92400e"], ["#dcfce7", "#166534"], ["#e0e7ff", "#3730a3"], ["#fce7f3", "#9d174d"]];
const FALSE_CLAIMS = /\b(100\s*%|guarantee|guaranteed|best in the world|number one|no\.? ?1|cures?|miracle)\b/i;
type Ad = { product: string; headline: string; tagline: string; pic: string; offer: string; contact: string; theme: number };

function AdMaker({ value, onChange }: ToolProps) {
  const [ad, setAd] = useState<Ad>(() => Object.assign({ product: "", headline: "", tagline: "", pic: PICS[0], offer: "", contact: "", theme: 0 }, value?.ad as Partial<Ad> | undefined));
  const wc = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
  const goals = useMemo(() => ({
    filled: !!(ad.product.trim() && ad.headline.trim() && ad.tagline.trim() && ad.offer.trim() && ad.contact.trim()),
    short: wc(ad.headline) > 0 && wc(ad.headline) <= 8 && wc(ad.tagline) <= 12,
    honest: !FALSE_CLAIMS.test(`${ad.headline} ${ad.tagline} ${ad.offer}`),
  }), [ad]);
  const done = goals.filled && goals.short && goals.honest;
  useEffect(() => { onChange({ done, ad }); }, [done, ad]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (k: keyof Ad) => (e: React.ChangeEvent<HTMLInputElement>) => setAd({ ...ad, [k]: e.target.value });
  const [bg, fg] = THEMES[ad.theme];
  const input = "w-full rounded-xl border-2 border-line bg-surface px-3 py-2 text-sm";
  return (
    <div className="space-y-3 rounded-2xl border-2 border-brand/40 bg-brand/5 p-4" data-testid="tool-advert">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="block text-sm font-bold">Product or service<input className={input} value={ad.product} onChange={set("product")} maxLength={40} data-testid="ad-product" /></label>
          <label className="block text-sm font-bold">Headline (up to 8 words)<input className={input} value={ad.headline} onChange={set("headline")} maxLength={70} data-testid="ad-headline" /></label>
          <label className="block text-sm font-bold">Tagline (up to 12 words)<input className={input} value={ad.tagline} onChange={set("tagline")} maxLength={90} data-testid="ad-tagline" /></label>
          <label className="block text-sm font-bold">Call to action or offer<input className={input} value={ad.offer} onChange={set("offer")} maxLength={70} placeholder="e.g. Visit our stall at the school fair" data-testid="ad-offer" /></label>
          <label className="block text-sm font-bold">Where to find it<input className={input} value={ad.contact} onChange={set("contact")} maxLength={70} placeholder="e.g. Room 8B, Saturday 10 am" data-testid="ad-contact" /></label>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Picture">{PICS.map((p) => <button type="button" key={p} onClick={() => setAd({ ...ad, pic: p })} className={`rounded-lg border-2 px-1.5 text-2xl ${ad.pic === p ? "border-brand" : "border-transparent"}`}>{p}</button>)}</div>
          <div className="flex gap-2" role="group" aria-label="Colours">{THEMES.map(([b, f], i) => <button type="button" key={i} onClick={() => setAd({ ...ad, theme: i })} className={`h-7 w-7 rounded-full border-2 ${ad.theme === i ? "border-ink" : "border-line"}`} style={{ background: b, outline: `3px solid ${f}`, outlineOffset: -8 }} aria-label={`Colour ${i + 1}`} />)}</div>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl p-5 text-center shadow-inner" style={{ background: bg, color: fg }} data-testid="ad-preview">
          <span className="text-6xl" aria-hidden>{ad.pic}</span>
          <p className="text-2xl font-black leading-tight">{ad.headline || "Your headline"}</p>
          <p className="text-sm font-bold italic">{ad.tagline || "A short, catchy tagline"}</p>
          <p className="rounded-full px-4 py-1 text-sm font-extrabold text-white" style={{ background: fg }}>{ad.offer || "Call to action"}</p>
          <p className="text-xs font-bold">{ad.product}{ad.product && ad.contact ? " · " : ""}{ad.contact}</p>
        </div>
      </div>
      <ul className="space-y-1">
        <Goal ok={goals.filled}>Every part of the advert filled in</Goal>
        <Goal ok={goals.short}>Headline of up to 8 words and tagline of up to 12</Goal>
        <Goal ok={goals.honest}>Honest: no claims you cannot prove (“100%”, “guaranteed”, “best in the world”, “cures”)</Goal>
      </ul>
    </div>
  );
}
