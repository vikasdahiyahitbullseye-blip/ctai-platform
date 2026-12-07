// Program a robot on a grid with Forward, Turn left, Turn right and Repeat blocks.
export type Dir = "N" | "E" | "S" | "W";
export type Cmd = { k: "F" | "L" | "R" } | { k: "REP"; n: number; body: Cmd[] };
export type RobotConfig = {
  w: number; h: number; start: { x: number; y: number; dir: Dir }; star: { x: number; y: number };
  walls?: [number, number][]; gems?: [number, number][]; program?: Cmd[]; repeat?: boolean; prompt: string;
};
export type RobotState = { program: Cmd[]; blocks: number; usedRepeat: boolean; runs: number; reached: boolean; crashed: boolean; gems: number; allGems: boolean; turns: number };
export const countBlocks = (p: Cmd[]): number => p.reduce((n, c) => n + 1 + (c.k === "REP" ? countBlocks(c.body) : 0), 0);
export const hasRepeat = (p: Cmd[]): boolean => p.some((c) => c.k === "REP");
const turn = (d: Dir, k: "L" | "R"): Dir => { const o: Dir[] = ["N", "E", "S", "W"]; const i = o.indexOf(d); return o[(i + (k === "R" ? 1 : 3)) % 4]; };
export type Pose = { x: number; y: number; dir: Dir };
/** Flattens the program into the robot's positions after each step. Stops at a wall or the edge (crash). */
export function trace(cfg: RobotConfig, program: Cmd[]): { path: Pose[]; crashed: boolean; turns: number } {
  const path: Pose[] = [{ ...cfg.start }];
  let crashed = false; let turns = 0; let steps = 0;
  const walls = new Set((cfg.walls ?? []).map(([x, y]) => `${x},${y}`));
  const run = (cmds: Cmd[]) => {
    for (const c of cmds) {
      if (crashed || steps > 400) return;
      const p = path[path.length - 1];
      if (c.k === "REP") { for (let i = 0; i < c.n && !crashed; i++) run(c.body); continue; }
      steps++;
      if (c.k === "F") {
        const nx = p.x + (p.dir === "E" ? 1 : p.dir === "W" ? -1 : 0), ny = p.y + (p.dir === "S" ? 1 : p.dir === "N" ? -1 : 0);
        if (nx < 0 || ny < 0 || nx >= cfg.w || ny >= cfg.h || walls.has(`${nx},${ny}`)) { crashed = true; return; }
        path.push({ x: nx, y: ny, dir: p.dir });
      } else { turns++; path.push({ ...p, dir: turn(p.dir, c.k) }); }
    }
  };
  run(program);
  return { path, crashed, turns };
}
