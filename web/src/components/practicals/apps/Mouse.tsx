"use client";
// Mouse playground: pop balloons (click), open a folder (double-click), use a right-click menu, drag files into
// a folder, scroll to the end of a list and point at an icon to see its tooltip.
import { useEffect, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { MouseConfig, MouseState } from "@/lib/practicals/apps/mouse";

const COLORS = ["#ff6b6b", "#4dabf7", "#ffd43b", "#69db7c", "#da77f2", "#ffa94d", "#38d9a9", "#f783ac"];
const FILES = ["story.txt", "song.mp3", "photo.jpg"];

export default function Mouse({ config, onChange }: AppProps<MouseConfig, MouseState>) {
  const balloons = config.balloons ?? 6;
  const [popped, setPopped] = useState<number[]>([]);
  const [opened, setOpened] = useState(false);
  const [menuAt, setMenuAt] = useState<{ x: number; y: number } | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [dropped, setDropped] = useState<string[]>([]);
  const [drag, setDrag] = useState<{ name: string; x: number; y: number } | null>(null);
  const [scrolledEnd, setScrolledEnd] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tripleOk, setTripleOk] = useState(false);
  const folderRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    onChange({ popped: popped.length, balloons, opened, menu, dropped, toDrop: FILES.length, scrolledEnd, hovered, tripleOk });
  }, [popped, balloons, opened, menu, dropped, scrolledEnd, hovered, tripleOk, onChange]);

  const startDrag = (name: string, e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDrag({ name, x: e.clientX, y: e.clientY });
  };
  const moveDrag = (e: React.PointerEvent) => drag && setDrag({ ...drag, x: e.clientX, y: e.clientY });
  const endDrag = (e: React.PointerEvent) => {
    if (!drag) return;
    const r = folderRef.current?.getBoundingClientRect();
    if (r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) setDropped((d) => (d.includes(drag.name) ? d : [...d, drag.name]));
    setDrag(null);
  };
  const area = areaRef.current?.getBoundingClientRect();

  return (
    <div ref={areaRef} className="relative grid gap-3 p-2 sm:grid-cols-2" data-app="mouse" onClick={() => setMenuAt(null)}>
      <section className="rounded-2xl border-2 border-line p-3">
        <h3 className="font-bold">1 · Click: pop the balloons</h3>
        <p className="text-xs text-muted">Point at a balloon and press the left button once.</p>
        <div className="mt-2 flex flex-wrap gap-3">
          {Array.from({ length: balloons }, (_, i) => popped.includes(i)
            ? <span key={i} className="flex h-14 w-10 items-center justify-center text-xl">💥</span>
            : <button key={i} type="button" aria-label={`Balloon ${i + 1}`} onClick={() => setPopped((p) => [...p, i])} data-balloon={i}
              className="h-14 w-10 rounded-[50%_50%_45%_45%] shadow-inner transition hover:scale-110" style={{ background: COLORS[i % COLORS.length] }} />)}
        </div>
        <p className="mt-1 text-sm font-semibold">Popped: {popped.length} / {balloons}</p>
      </section>

      <section className="rounded-2xl border-2 border-line p-3">
        <h3 className="font-bold">2 · Double-click: open the folder</h3>
        <p className="text-xs text-muted">Press the left button twice, quickly.</p>
        <button type="button" onDoubleClick={() => setOpened(true)} className="mt-2 flex flex-col items-center rounded-lg p-2 hover:bg-brand-soft" data-testid="mouse-folder">
          <span className="text-5xl">{opened ? "📂" : "📁"}</span><span className="text-sm">Holiday photos</span>
        </button>
        {opened && <p className="text-sm font-semibold text-good">Opened! Inside: beach.jpg, hills.jpg, cake.jpg</p>}
      </section>

      <section className="rounded-2xl border-2 border-line p-3">
        <h3 className="font-bold">3 · Right-click: open the shortcut menu</h3>
        <p className="text-xs text-muted">Press the right button on the picture, then choose <strong>Properties</strong>.</p>
        <div onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); setMenuAt({ x: e.clientX, y: e.clientY }); }} data-testid="mouse-rightclick"
          className="mt-2 flex h-24 w-36 cursor-context-menu items-center justify-center rounded-lg bg-gradient-to-br from-sky-300 to-emerald-300 text-4xl">🏞️</div>
        {menu && <p className="mt-1 text-sm font-semibold">{menu === "Properties" ? "✓ Properties: hills.jpg · 2.4 MB · JPEG image" : `You chose ${menu}. Now try Properties.`}</p>}
      </section>

      <section className="rounded-2xl border-2 border-line p-3">
        <h3 className="font-bold">4 · Drag and drop: tidy the files</h3>
        <p className="text-xs text-muted">Hold the left button on a file, move it onto the folder, then let go.</p>
        <div className="mt-2 flex items-end gap-4">
          <div className="flex flex-col gap-2">
            {FILES.filter((f) => !dropped.includes(f)).map((f) => (
              <span key={f} onPointerDown={(e) => startDrag(f, e)} onPointerMove={moveDrag} onPointerUp={endDrag} data-file={f}
                className={`cursor-grab touch-none select-none rounded-lg border border-line bg-surface px-2 py-1 text-sm ${drag?.name === f ? "opacity-40" : ""}`}>📄 {f}</span>
            ))}
          </div>
          <div ref={folderRef} className="flex flex-col items-center rounded-xl border-2 border-dashed border-brand p-3" data-testid="mouse-dropzone">
            <span className="text-5xl">🗂️</span><span className="text-sm">My Work ({dropped.length})</span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-line p-3">
        <h3 className="font-bold">5 · Scroll: reach the end of the list</h3>
        <p className="text-xs text-muted">Roll the scroll wheel, or drag the scroll bar.</p>
        <ul onScroll={(e) => { const t = e.currentTarget; if (t.scrollTop + t.clientHeight >= t.scrollHeight - 4) setScrolledEnd(true); }} data-testid="mouse-scroll"
          className="mt-2 h-28 overflow-y-scroll rounded-lg border border-line p-2 text-sm">
          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "January", "February", "March", "April", "May"].map((d) => <li key={d}>{d}</li>)}
          <li className="font-bold text-good">🎉 You reached the end!</li>
        </ul>
      </section>

      <section className="rounded-2xl border-2 border-line p-3">
        <h3 className="font-bold">6 · Point: see the tooltip</h3>
        <p className="text-xs text-muted">Rest the pointer on the icon without clicking.</p>
        <div className="relative mt-2 inline-block" onMouseEnter={() => setHovered(true)} data-testid="mouse-hover">
          <span className="text-5xl">🗑️</span>
          {hovered && <span className="absolute left-14 top-2 whitespace-nowrap rounded bg-ink px-2 py-1 text-xs text-white">Recycle Bin: deleted files go here</span>}
        </div>
        <h3 className="mt-3 font-bold">Bonus · Triple-click a line to select it</h3>
        <p onClick={(e) => { if (e.detail >= 3) setTripleOk(true); }} className="cursor-text select-text rounded bg-surface-2 p-2 text-sm" data-testid="mouse-triple">
          The quick brown fox jumps over the lazy dog.</p>
        {tripleOk && <p className="text-sm font-semibold text-good">✓ The whole line is selected.</p>}
      </section>

      {menuAt && area && (
        <ul className="absolute z-20 w-44 rounded-lg border border-line bg-surface py-1 text-sm shadow-lg" style={{ left: menuAt.x - area.left, top: menuAt.y - area.top }} onClick={(e) => e.stopPropagation()}>
          {["Open", "Copy", "Rename", "Delete", "Properties"].map((m) => <li key={m}><button type="button" onClick={() => { setMenu(m); setMenuAt(null); }} className="w-full px-3 py-1.5 text-left hover:bg-brand-soft" data-menu={m}>{m}</button></li>)}
        </ul>
      )}
      {drag && <span className="pointer-events-none fixed z-30 rounded-lg border border-brand bg-surface px-2 py-1 text-sm shadow" style={{ left: drag.x + 8, top: drag.y + 8 }}>📄 {drag.name}</span>}
    </div>
  );
}
