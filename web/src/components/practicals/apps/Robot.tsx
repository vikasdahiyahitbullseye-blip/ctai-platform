"use client";
// Robot programming: build a program from Forward / Turn left / Turn right / Repeat blocks and run it on a grid.
import { useEffect, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { countBlocks, hasRepeat, trace, type Cmd, type Pose, type RobotConfig, type RobotState } from "@/lib/practicals/apps/robot";

const NAME = { F: "Move forward", L: "Turn left", R: "Turn right" } as const;
const ROT = { N: -90, E: 0, S: 90, W: 180 } as const;
type Path = number[];

function at(p: Cmd[], path: Path): Cmd[] {
  let list = p;
  for (const i of path) { const c = list[i]; if (c?.k !== "REP") return list; list = c.body; }
  return list;
}
const clone = (p: Cmd[]): Cmd[] => JSON.parse(JSON.stringify(p));

export default function Robot({ config, onChange }: AppProps<RobotConfig, RobotState>) {
  const [prog, setProg] = useState<Cmd[]>(() => clone(config.program ?? []));
  const [target, setTarget] = useState<Path>([]);
  const [pose, setPose] = useState<Pose>(config.start);
  const [visited, setVisited] = useState<Pose[]>([config.start]);
  const [result, setResult] = useState<{ reached: boolean; crashed: boolean; gems: number; turns: number } | null>(null);
  const [runs, setRuns] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const gemsTotal = config.gems?.length ?? 0;
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  useEffect(() => {
    onChange({ program: prog, blocks: countBlocks(prog), usedRepeat: hasRepeat(prog), runs, reached: !!result?.reached, crashed: !!result?.crashed, gems: result?.gems ?? 0, allGems: !!result && result.gems === gemsTotal, turns: result?.turns ?? 0 });
  }, [prog, runs, result, gemsTotal, onChange]);

  const edit = (f: (list: Cmd[]) => void) => { setResult(null); setProg((p) => { const n = clone(p); f(at(n, target)); return n; }); };
  const add = (c: Cmd) => edit((l) => l.push(c));
  const reset = () => { if (timer.current) clearInterval(timer.current); setPose(config.start); setVisited([config.start]); setResult(null); };
  const run = () => {
    reset();
    const t = trace(config, prog);
    let i = 0;
    timer.current = setInterval(() => {
      i++;
      if (i >= t.path.length) {
        clearInterval(timer.current!);
        const end = t.path[t.path.length - 1];
        const gems = (config.gems ?? []).filter(([x, y]) => t.path.some((p) => p.x === x && p.y === y)).length;
        setResult({ reached: !t.crashed && end.x === config.star.x && end.y === config.star.y, crashed: t.crashed, gems, turns: t.turns });
        setRuns((r) => r + 1);
        return;
      }
      setPose(t.path[i]); setVisited(t.path.slice(0, i + 1));
    }, 280);
  };

  const block = (c: Cmd, path: Path): React.ReactNode => {
    const i = path[path.length - 1];
    const parent = path.slice(0, -1);
    const del = () => { setResult(null); setProg((p) => { const n = clone(p); at(n, parent).splice(i, 1); return n; }); setTarget([]); };
    const up = () => { if (i === 0) return; setResult(null); setProg((p) => { const n = clone(p); const l = at(n, parent); [l[i - 1], l[i]] = [l[i], l[i - 1]]; return n; }); };
    if (c.k === "REP") {
      const sel = target.join() === path.join();
      return (
        <li key={path.join("-")} className={`rounded-xl border-2 p-2 ${sel ? "border-accent bg-accent-soft" : "border-[#e8590c] bg-[#fff4e6] dark:bg-[#3b2614]"}`}>
          <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
            Repeat
            <input type="number" min={1} max={20} value={c.n} onChange={(e) => { const v = Math.max(1, Math.min(20, Number(e.target.value) || 1)); setResult(null); setProg((p) => { const n = clone(p); const b = at(n, parent)[i]; if (b.k === "REP") b.n = v; return n; }); }}
              className="w-14 rounded border border-line bg-surface px-1" aria-label="Times to repeat" /> times
            <button type="button" onClick={() => setTarget(sel ? [] : path)} className="rounded-lg border border-line bg-surface px-2 py-0.5 text-xs">{sel ? "✓ adding inside" : "Add inside"}</button>
            <button type="button" onClick={up} className="ml-auto text-xs" aria-label="Move up">▲</button>
            <button type="button" onClick={del} className="text-xs text-bad" aria-label="Delete block">✕</button>
          </div>
          <ol className="ml-4 mt-2 space-y-1.5 border-l-4 border-[#e8590c] pl-2">{c.body.length ? c.body.map((b, j) => block(b, [...path, j])) : <li className="text-xs text-muted">Empty: choose “Add inside”, then add blocks.</li>}</ol>
        </li>
      );
    }
    return (
      <li key={path.join("-")} className="flex items-center gap-2 rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white">
        {NAME[c.k]}<button type="button" onClick={up} className="ml-auto text-xs" aria-label="Move up">▲</button><button type="button" onClick={del} className="text-xs" aria-label="Delete block">✕</button>
      </li>
    );
  };

  const cell = 44;
  const wall = new Set((config.walls ?? []).map(([x, y]) => `${x},${y}`));
  return (
    <div className="grid gap-4 p-2 md:grid-cols-[auto_minmax(0,1fr)]" data-app="robot">
      <div className="space-y-2">
        <p className="max-w-sm text-sm font-semibold">{config.prompt}</p>
        <svg width={config.w * cell} height={config.h * cell} className="rounded-lg border-2 border-ink/60" role="img" aria-label="Robot grid">
          {Array.from({ length: config.w * config.h }, (_, i) => { const x = i % config.w, y = Math.floor(i / config.w); return <rect key={i} x={x * cell} y={y * cell} width={cell} height={cell} fill={wall.has(`${x},${y}`) ? "var(--ink)" : (x + y) % 2 ? "var(--surface)" : "var(--surface-2)"} stroke="var(--line)" />; })}
          {visited.length > 1 && <polyline points={visited.map((p) => `${p.x * cell + cell / 2},${p.y * cell + cell / 2}`).join(" ")} fill="none" stroke="var(--brand)" strokeWidth={3} strokeDasharray="4 3" />}
          {(config.gems ?? []).map(([x, y]) => <text key={`${x},${y}`} x={x * cell + cell / 2} y={y * cell + cell / 2 + 7} textAnchor="middle" fontSize={20}>{visited.some((p) => p.x === x && p.y === y) ? "" : "💎"}</text>)}
          <text x={config.star.x * cell + cell / 2} y={config.star.y * cell + cell / 2 + 8} textAnchor="middle" fontSize={24}>⭐</text>
          <g transform={`translate(${pose.x * cell + cell / 2} ${pose.y * cell + cell / 2}) rotate(${ROT[pose.dir]})`} style={{ transition: "transform .25s" }}>
            <rect x={-14} y={-12} width={26} height={24} rx={5} fill="var(--brand)" /><circle cx={2} cy={-5} r={3} fill="#fff" /><circle cx={2} cy={5} r={3} fill="#fff" /><path d="M13 -6 L20 0 L13 6 Z" fill="var(--brand)" />
          </g>
        </svg>
        {result && <p className={`rounded-lg p-2 text-sm font-semibold ${result.reached ? "bg-good-soft text-good" : "bg-bad-soft text-bad"}`} data-testid="robot-result">
          {result.reached ? `⭐ Reached the star!${gemsTotal ? ` Gems: ${result.gems} / ${gemsTotal}.` : ""}` : result.crashed ? "💥 The robot hit a wall or the edge. Debug your program." : "The robot stopped before the star. Debug your program."}</p>}
      </div>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {(["F", "L", "R"] as const).map((k) => <button key={k} type="button" onClick={() => add({ k })} className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white" data-add={k}>+ {NAME[k]}</button>)}
          {config.repeat !== false && <button type="button" onClick={() => add({ k: "REP", n: 2, body: [] })} className="rounded-lg bg-[#e8590c] px-3 py-1.5 text-sm font-semibold text-white" data-add="REP">+ Repeat</button>}
        </div>
        <p className="text-xs text-muted">{target.length ? "New blocks go inside the highlighted Repeat." : "New blocks go at the end of the program."} Blocks: {countBlocks(prog)}</p>
        <ol className="min-h-24 space-y-1.5 rounded-xl border-2 border-dashed border-line p-2" data-testid="robot-program">{prog.length ? prog.map((c, i) => block(c, [i])) : <li className="text-sm text-muted">Your program is empty.</li>}</ol>
        <div className="flex gap-2">
          <button type="button" onClick={run} className="whitespace-nowrap rounded-xl bg-good px-4 py-2 text-sm font-bold text-white" data-testid="robot-run">▶ Run</button>
          <button type="button" onClick={reset} className="whitespace-nowrap rounded-xl border border-line px-4 py-2 text-sm font-semibold">Put robot back</button>
          <button type="button" onClick={() => { setProg([]); setTarget([]); reset(); }} className="whitespace-nowrap rounded-xl border border-line px-4 py-2 text-sm font-semibold">Clear program</button>
        </div>
      </div>
    </div>
  );
}
