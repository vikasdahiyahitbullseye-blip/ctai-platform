// Screen pictures and diagrams for the Computing and Web module: sequences, loops and debugging on a grid,
// algorithms and flowcharts, binary, HTML in Notepad and the browser, CSS, an Access-style database, networks
// and an app wireframe (simplified and labelled; made-up names and data).
import React from "react";
import { Badge, C, Note, Svg, T } from "./screenKit";

function AppWin({ x, y, w, h, title, tone = C.brand, children }: { x: number; y: number; w: number; h: number; title: string; tone?: string; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x + 8} ${y} H${x + w - 8} Q${x + w} ${y} ${x + w} ${y + 8} V${y + 26} H${x} V${y + 8} Q${x} ${y} ${x + 8} ${y} Z`} fill={tone} />
      <text x={x + 12} y={y + 18} fontSize={12} fill="#ffffff" fontWeight={700}>{title}</text>
      <text x={x + w - 14} y={y + 18} textAnchor="end" fontSize={12} fill="#ffffff">—   ☐   ✕</text>
      {children}
    </g>
  );
}

/** A line of code in a monospace font. */
const Code = ({ x, y, s, fill = C.ink, size = 11, bold }: { x: number; y: number; s: string; fill?: string; size?: number; bold?: boolean }) =>
  <text x={x} y={y} fontSize={size} fontFamily="ui-monospace, Consolas, monospace" fontWeight={bold ? 700 : 400} fill={fill} xmlSpace="preserve">{s}</text>;

const Arrow = ({ x1, y1, x2, y2, tone = C.ink }: { x1: number; y1: number; x2: number; y2: number; tone?: string }) =>
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={tone} strokeWidth={1.6} markerEnd="url(#cs-arrow)" />;

/* Flowchart shapes, centred on (cx, cy). */
const Oval = ({ cx, cy, s }: { cx: number; cy: number; s: string }) => <g><rect x={cx - 44} y={cy - 14} width={88} height={28} rx={14} fill={C.goodSoft} stroke={C.good} strokeWidth={1.5} /><T x={cx} y={cy + 4} s={s} size={11.5} bold anchor="middle" /></g>;
const Para = ({ cx, cy, s, w = 120 }: { cx: number; cy: number; s: string; w?: number }) => <g><path d={`M${cx - w / 2 + 12} ${cy - 15} H${cx + w / 2 + 6} L${cx + w / 2 - 6} ${cy + 15} H${cx - w / 2 - 6} Z`} fill={C.accentSoft} stroke={C.accent} strokeWidth={1.5} /><T x={cx} y={cy + 4} s={s} size={11} anchor="middle" /></g>;
const Rect = ({ cx, cy, s, w = 120 }: { cx: number; cy: number; s: string; w?: number }) => <g><rect x={cx - w / 2} y={cy - 15} width={w} height={30} fill={C.brandSoft} stroke={C.brand} strokeWidth={1.5} /><T x={cx} y={cy + 4} s={s} size={11} anchor="middle" /></g>;
const Diamond = ({ cx, cy, s, w = 120, h = 46 }: { cx: number; cy: number; s: string; w?: number; h?: number }) => <g><path d={`M${cx} ${cy - h / 2} L${cx + w / 2} ${cy} L${cx} ${cy + h / 2} L${cx - w / 2} ${cy} Z`} fill={C.warnSoft} stroke={C.warn} strokeWidth={1.5} /><T x={cx} y={cy + 4} s={s} size={11} anchor="middle" /></g>;

/** A 5 × 4 grid of squares with its top-left corner at (x, y). */
function Grid({ x, y, cell = 44 }: { x: number; y: number; cell?: number }) {
  return <g>{Array.from({ length: 20 }, (_, i) => <rect key={i} x={x + (i % 5) * cell} y={y + Math.floor(i / 5) * cell} width={cell} height={cell} fill={(i + Math.floor(i / 5)) % 2 ? C.surface : C.surface2} stroke={C.line} />)}</g>;
}
const Robot = ({ cx, cy }: { cx: number; cy: number }) => <g><rect x={cx - 13} y={cy - 12} width={26} height={22} rx={5} fill={C.brand} /><circle cx={cx - 5} cy={cy - 2} r={3} fill="#ffffff" /><circle cx={cx + 5} cy={cy - 2} r={3} fill="#ffffff" /><line x1={cx} y1={cy - 12} x2={cx} y2={cy - 18} stroke={C.brand} strokeWidth={2} /><path d={`M${cx + 14} ${cy - 4} l7 3 l-7 3 z`} fill={C.brand} /></g>;
const Star = ({ cx, cy }: { cx: number; cy: number }) => <path d={`M${cx} ${cy - 13} L${cx + 4} ${cy - 4} L${cx + 13} ${cy - 4} L${cx + 6} ${cy + 3} L${cx + 9} ${cy + 12} L${cx} ${cy + 6} L${cx - 9} ${cy + 12} L${cx - 6} ${cy + 3} L${cx - 13} ${cy - 4} L${cx - 4} ${cy - 4} Z`} fill="#fcc419" stroke="#e67700" />;

/** A browser window with one tab; content is drawn from (x + 12, y + 70). */
function Browser({ x, y, w, h, tab, url, children }: { x: number; y: number; w: number; h: number; tab: string; url: string; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <rect x={x + 1} y={y + 1} width={w - 2} height={58} rx={8} fill={C.surface2} />
      <rect x={x + 10} y={y + 6} width={130} height={22} rx={5} fill={C.surface} stroke={C.line} />
      <T x={x + 20} y={y + 21} s={tab} size={11} bold />
      <T x={x + 128} y={y + 21} s="✕" size={10} fill={C.muted} />
      <rect x={x + 10} y={y + 33} width={w - 20} height={20} rx={10} fill={C.surface} stroke={C.line} />
      <T x={x + 22} y={y + 47} s={url} size={10.5} fill={C.muted} />
      {children}
    </g>
  );
}

export const COMP_SCREENS = {
  robotGrid: () => (
    <Svg w={640} h={290} label="A robot on a 5 by 4 grid must reach a star. The sequence is: 1 move forward 3, 2 turn left, 3 move forward 2, 4 pick up the star. The path is drawn as arrows: three squares right along the bottom row, then two squares up to the star.">
      <Grid x={30} y={30} />
      <Robot cx={52} cy={164} />
      <Star cx={184} cy={74} />
      <Arrow x1={70} y1={162} x2={176} y2={162} tone={C.brand} />
      <Arrow x1={184} y1={146} x2={184} y2={92} tone={C.brand} />
      <Badge x={124} y={146} n={1} /><Badge x={200} y={160} n={2} /><Badge x={202} y={118} n={3} /><Badge x={206} y={64} n={4} />
      <rect x={290} y={30} width={320} height={176} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={306} y={54} s="Sequence (steps in order)" size={13} bold />
      {["Move forward 3", "Turn left", "Move forward 2", "Pick up the star"].map((s, i) => <g key={s}><Badge x={318} y={80 + i * 30} n={i + 1} /><Code x={336} y={84 + i * 30} s={s} size={12} /></g>)}
      <T x={306} y={196} s="Swap steps 1 and 2 and the robot ends somewhere else." size={11} fill={C.muted} />
      <rect x={290} y={216} width={320} height={34} rx={8} fill={C.brandSoft} />
      <T x={306} y={238} s="A computer does exactly what it is told, in order." size={11.5} bold />
      <Note x={320} y={278} s="Clear, complete steps in the right order make a working sequence." />
    </Svg>
  ),
  loopDance: () => (
    <Svg w={640} h={290} label="Two programs that do the same thing. On the left, eight lines: step, turn, step, turn, step, turn, step, turn. On the right, a loop block: repeat 4 times, containing step and turn. The loop is shorter and easier to check and change.">
      <rect x={30} y={20} width={200} height={232} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={46} y={44} s="Without a loop (8 lines)" size={12} bold />
      {Array.from({ length: 8 }, (_, i) => <Code key={i} x={52} y={70 + i * 22} s={`${i + 1}  ${i % 2 ? "turn right" : "step"}`} size={12} />)}
      <T x={320} y={136} s="=" size={36} bold anchor="middle" fill={C.brand} />
      <T x={320} y={160} s="same result" size={11} anchor="middle" fill={C.muted} />
      <rect x={410} y={20} width={200} height={232} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={426} y={44} s="With a loop (3 lines)" size={12} bold />
      <path d="M430 66 H590 V94 H460 V150 H590 V172 H430 Z" fill="#ffa94d" stroke="#e8590c" strokeWidth={1.5} />
      <T x={442} y={85} s="repeat 4 times" size={12} bold fill="#ffffff" />
      <rect x={462} y={100} width={110} height={20} rx={4} fill={C.brand} /><T x={472} y={114} s="step" size={11.5} bold fill="#ffffff" />
      <rect x={462} y={124} width={110} height={20} rx={4} fill={C.brand} /><T x={472} y={138} s="turn right" size={11.5} bold fill="#ffffff" />
      <T x={426} y={200} s="4 × (step + turn) = 8 actions" size={11.5} bold />
      <T x={426} y={220} s="Change 4 to 10 and it does 20." size={11} fill={C.muted} />
      <Note x={320} y={278} s="A loop repeats the steps inside it: shorter code, fewer mistakes." />
    </Svg>
  ),
  debugGrid: () => (
    <Svg w={640} h={300} label="Debugging. The robot should reach the star, but step 2 says turn right instead of turn left, so the robot goes down off the grid. The bug is marked in red and fixed to turn left. Below are the four debugging steps: follow, find, fix, test.">
      <Grid x={30} y={20} cell={40} />
      <Robot cx={50} cy={140} />
      <Star cx={170} cy={60} />
      <Arrow x1={66} y1={138} x2={162} y2={138} tone={C.brand} />
      <line x1={170} y1={150} x2={170} y2={186} stroke={C.bad} strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#cs-arrow)" />
      <T x={182} y={178} s="✕ off the grid!" size={11} bold fill={C.bad} />
      <rect x={260} y={20} width={350} height={150} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={276} y={44} s="Program with a bug" size={13} bold />
      <Code x={280} y={70} s="1  Move forward 3" size={12} />
      <rect x={272} y={80} width={330} height={24} rx={5} fill={C.badSoft} stroke={C.bad} />
      <Code x={280} y={97} s="2  Turn right" size={12} bold fill={C.bad} />
      <T x={420} y={97} s="← bug: should be Turn left" size={11} bold fill={C.bad} />
      <Code x={280} y={124} s="3  Move forward 2" size={12} />
      <Code x={280} y={150} s="4  Pick up the star" size={12} />
      {[["Follow", "Run it one step at a time"], ["Find", "Step 2 goes wrong"], ["Fix", "Change it to Turn left"], ["Test", "Run again: star ✓"]].map(([h, s], i) => <g key={h}>
        <rect x={30 + i * 148} y={196} width={136} height={58} rx={8} fill={i === 3 ? C.goodSoft : C.brandSoft} stroke={i === 3 ? C.good : C.brand} />
        <Badge x={48 + i * 148} y={214} n={i + 1} /><T x={64 + i * 148} y={218} s={h} size={12.5} bold />
        <T x={40 + i * 148} y={242} s={s} size={10.5} />
        {i < 3 && <Arrow x1={167 + i * 148} y1={225} x2={177 + i * 148} y2={225} />}
      </g>)}
      <Note x={320} y={286} s="Usually only one step is wrong: find it, fix it, then test again." />
    </Svg>
  ),
  algoIPO: () => (
    <Svg w={640} h={300} label="An algorithm to find the area of a rectangle. Input: length 8 and width 5. Process: area equals length times width. Output: area 40. Below, the algorithm written as numbered steps: 1 Start, 2 Read L, 3 Read W, 4 A = L × W, 5 Print A, 6 Stop.">
      {[["INPUT", "L = 8, W = 5", C.accentSoft, C.accent], ["PROCESS", "A = L × W", C.brandSoft, C.brand], ["OUTPUT", "A = 40", C.goodSoft, C.good]].map(([h, s, f, st], i) => <g key={h}>
        <rect x={30 + i * 210} y={20} width={170} height={74} rx={10} fill={f} stroke={st} strokeWidth={1.5} />
        <T x={115 + i * 210} y={46} s={h} size={13} bold anchor="middle" />
        <Code x={115 + i * 210 - s.length * 3.4} y={74} s={s} size={12.5} bold />
        {i < 2 && <Arrow x1={202 + i * 210} y1={57} x2={238 + i * 210} y2={57} />}
      </g>)}
      <rect x={30} y={112} width={380} height={146} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={46} y={134} s="Algorithm: area of a rectangle" size={12.5} bold />
      {["1. Start", "2. Read length L", "3. Read width W", "4. A = L × W", "5. Print A", "6. Stop"].map((s, i) => <Code key={s} x={52 + (i > 2 ? 180 : 0)} y={162 + (i % 3) * 26} s={s} size={12} />)}
      <rect x={428} y={112} width={182} height={146} rx={10} fill={C.brandSoft} stroke={C.brand} />
      <T x={442} y={136} s="A good algorithm" size={12.5} bold />
      {["has a Start and a Stop", "has clear, exact steps", "uses input → process →", "gives output", "always gives the right result"].map((s, i) => <T key={i} x={442} y={160 + i * 19} s={(i === 3 ? "    " : "✓ ") + s} size={11} />)}
      <Note x={320} y={286} s="Same method, any numbers: L = 12, W = 3 gives A = 36." />
    </Svg>
  ),
  flowArea: () => (
    <Svg w={640} h={380} label="A flowchart for the area of a rectangle, top to bottom: Start (oval), Read L, W (parallelogram), A = L × W (rectangle), Print A (parallelogram), Stop (oval), joined by arrows. On the right, a key names each shape: oval is terminal for start and stop, parallelogram is input or output, rectangle is process, diamond is decision, arrow is flow line.">
      <Oval cx={150} cy={34} s="Start" />
      <Arrow x1={150} y1={48} x2={150} y2={82} />
      <Para cx={150} cy={98} s="Read L, W" />
      <Arrow x1={150} y1={113} x2={150} y2={147} />
      <Rect cx={150} cy={163} s="A = L × W" />
      <Arrow x1={150} y1={178} x2={150} y2={212} />
      <Para cx={150} cy={228} s="Print A" />
      <Arrow x1={150} y1={243} x2={150} y2={277} />
      <Oval cx={150} cy={292} s="Stop" />
      <Badge x={248} y={98} n={1} /><Badge x={248} y={163} n={2} /><Badge x={248} y={228} n={3} />
      <rect x={300} y={20} width={310} height={300} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={316} y={44} s="Flowchart symbols" size={13} bold />
      <Oval cx={364} cy={74} s="Start" /><T x={420} y={70} s="Terminal" size={11.5} bold /><T x={420} y={86} s="Start and Stop" size={10.5} fill={C.muted} />
      <Para cx={364} cy={122} s="Read" w={80} /><T x={420} y={118} s="Input / Output" size={11.5} bold /><T x={420} y={134} s="read or print data (1, 3)" size={10.5} fill={C.muted} />
      <Rect cx={364} cy={170} s="A = L × W" w={84} /><T x={420} y={166} s="Process" size={11.5} bold /><T x={420} y={182} s="a calculation or action (2)" size={10.5} fill={C.muted} />
      <Diamond cx={364} cy={222} s="N > 5?" w={84} h={40} /><T x={420} y={218} s="Decision" size={11.5} bold /><T x={420} y={234} s="a yes/no question, 2 exits" size={10.5} fill={C.muted} />
      <Arrow x1={330} y1={270} x2={398} y2={270} /><T x={420} y={266} s="Flow line" size={11.5} bold /><T x={420} y={282} s="shows the order of steps" size={10.5} fill={C.muted} />
      <circle cx={364} cy={302} r={9} fill={C.surface} stroke={C.ink} /><T x={420} y={306} s="Connector: joins long charts" size={10.5} fill={C.muted} />
      <Note x={320} y={366} s="Each kind of step has its own shape; arrows show the order." />
    </Svg>
  ),
  traceLoop: () => (
    <Svg w={640} h={400} label="A loop flowchart that prints 1 to 5: Start, N = 1, Print N, N = N + 1, then a decision: is N greater than 5? No goes back up to Print N; Yes goes to Stop. On the right, a trace table with columns N, printed and N > 5?, showing N from 1 to 6, the numbers 1 to 5 printed, and No, No, No, No, Yes.">
      <Oval cx={140} cy={30} s="Start" />
      <Arrow x1={140} y1={44} x2={140} y2={70} />
      <Rect cx={140} cy={86} s="N = 1" w={100} />
      <Arrow x1={140} y1={101} x2={140} y2={127} />
      <Para cx={140} cy={143} s="Print N" w={100} />
      <Arrow x1={140} y1={158} x2={140} y2={184} />
      <Rect cx={140} cy={200} s="N = N + 1" w={100} />
      <Arrow x1={140} y1={215} x2={140} y2={238} />
      <Diamond cx={140} cy={265} s="N > 5 ?" w={120} h={50} />
      <path d="M80 265 H30 V143 H74" fill="none" stroke={C.ink} strokeWidth={1.6} markerEnd="url(#cs-arrow)" />
      <T x={36} y={258} s="No" size={11.5} bold fill={C.bad} />
      <Arrow x1={140} y1={290} x2={140} y2={322} />
      <T x={148} y={310} s="Yes" size={11.5} bold fill={C.good} />
      <Oval cx={140} cy={337} s="Stop" />
      <Badge x={220} y={265} n={1} />
      <rect x={300} y={20} width={310} height={262} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={316} y={44} s="Trace table" size={13} bold />
      {["N", "Printed", "N > 5 ?"].map((h, i) => <T key={h} x={330 + i * 92} y={70} s={h} size={11.5} bold />)}
      <line x1={316} y1={78} x2={596} y2={78} stroke={C.line} />
      {[1, 2, 3, 4, 5].map((n, i) => <g key={n}><Code x={334} y={100 + i * 24} s={`${n}`} size={12} /><Code x={426} y={100 + i * 24} s={`${n}`} size={12} /><Code x={514} y={100 + i * 24} s={`${n + 1} → No`} size={12} fill={C.bad} /></g>)}
      <rect x={312} y={218} width={286} height={24} rx={5} fill={C.goodSoft} />
      <Code x={334} y={235} s="6" size={12} bold /><Code x={426} y={235} s="–" size={12} /><Code x={514} y={235} s="Yes → Stop" size={12} bold fill={C.good} />
      <T x={316} y={268} s="Output: 1 2 3 4 5 (printed 5 times)" size={11.5} bold />
      <rect x={300} y={292} width={310} height={58} rx={10} fill={C.warnSoft} stroke={C.warn} />
      <T x={312} y={314} s="1  The condition is checked after each pass." size={11} />
      <T x={312} y={334} s="Without N = N + 1 the loop never ends." size={11} />
      <Note x={320} y={386} s="Tracing means following the chart step by step and writing down each value." />
    </Svg>
  ),
  binaryCards: () => (
    <Svg w={640} h={290} label="Binary place-value cards 16, 8, 4, 2 and 1. Cards 16, 4 and 2 are face up (1) and cards 8 and 1 are face down (0), so the binary number 10110 equals 16 + 4 + 2 = 22. Each place is worth twice the place to its right.">
      {[16, 8, 4, 2, 1].map((v, i) => {
        const on = [1, 0, 1, 1, 0][i];
        return <g key={v}>
          <T x={86 + i * 112} y={30} s={`2${["⁴", "³", "²", "¹", "⁰"][i]} = ${v}`} size={11.5} anchor="middle" fill={C.muted} />
          <rect x={40 + i * 112} y={40} width={92} height={120} rx={10} fill={on ? C.surface : C.ink} stroke={C.ink} strokeWidth={1.5} />
          {on ? Array.from({ length: v }, (_, d) => <circle key={d} cx={40 + i * 112 + 16 + (d % 4) * 20} cy={56 + Math.floor(d / 4) * 22} r={6} fill={C.brand} />) : <T x={86 + i * 112} y={106} s="face down" size={10.5} anchor="middle" fill="#ffffff" />}
          <T x={86 + i * 112} y={190} s={`${on}`} size={24} bold anchor="middle" fill={on ? C.brand : C.muted} />
        </g>;
      })}
      <rect x={40} y={208} width={540} height={40} rx={8} fill={C.brandSoft} stroke={C.brand} />
      <T x={310} y={233} s="10110₂  =  16 + 0 + 4 + 2 + 0  =  22₁₀" size={14} bold anchor="middle" />
      <Note x={320} y={276} s="Add the place values where there is a 1. Five bits can count from 0 to 31." />
    </Svg>
  ),
  divLadder: () => (
    <Svg w={640} h={320} label="Converting 25 to binary by repeated division by 2: 25 ÷ 2 = 12 remainder 1; 12 ÷ 2 = 6 remainder 0; 6 ÷ 2 = 3 remainder 0; 3 ÷ 2 = 1 remainder 1; 1 ÷ 2 = 0 remainder 1. Reading the remainders from bottom to top gives 11001. Check: 16 + 8 + 1 = 25.">
      <T x={60} y={30} s="Divide" size={12} bold /><T x={170} y={30} s="Quotient" size={12} bold /><T x={270} y={30} s="Remainder" size={12} bold />
      <line x1={50} y1={40} x2={350} y2={40} stroke={C.line} />
      {[[25, 12, 1], [12, 6, 0], [6, 3, 0], [3, 1, 1], [1, 0, 1]].map(([a, q, r], i) => <g key={a}>
        <Code x={60} y={66 + i * 34} s={`${a} ÷ 2`} size={13} />
        <Code x={186} y={66 + i * 34} s={`${q}`} size={13} />
        <rect x={282} y={48 + i * 34} width={28} height={26} rx={6} fill={C.brandSoft} stroke={C.brand} />
        <Code x={292} y={66 + i * 34} s={`${r}`} size={13} bold fill={C.brand} />
      </g>)}
      <line x1={330} y1={202} x2={330} y2={56} stroke={C.accent} strokeWidth={3} markerEnd="url(#cs-arrow)" />
      <T x={340} y={136} s="read" size={11} bold fill={C.accent} /><T x={340} y={150} s="upward" size={11} bold fill={C.accent} />
      <rect x={410} y={40} width={200} height={90} rx={10} fill={C.goodSoft} stroke={C.good} />
      <T x={510} y={66} s="Answer" size={12} bold anchor="middle" />
      <Code x={460} y={104} s="11001₂" size={24} bold fill={C.good} />
      <rect x={410} y={146} width={200} height={110} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={424} y={168} s="Check it back:" size={12} bold />
      <Code x={424} y={192} s="16 8 4 2 1" size={12} fill={C.muted} />
      <Code x={424} y={212} s=" 1 1 0 0 1" size={12} bold />
      <T x={424} y={240} s="16 + 8 + 1 = 25 ✓" size={12} bold />
      <Note x={320} y={300} s="Divide by 2 until the quotient is 0, then read the remainders from the bottom up." />
    </Svg>
  ),
  binAdd: () => (
    <Svg w={640} h={300} label="Binary addition: 1011 + 0110 = 10001 with carries written above the columns; check 11 + 6 = 17. On the right, grouping: binary 101110 split into threes from the right, 101 and 110, gives octal 56; binary 10101111 split into fours, 1010 and 1111, gives hexadecimal AF.">
      <rect x={30} y={20} width={280} height={230} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={46} y={44} s="Add: 1011₂ + 0110₂" size={13} bold />
      {["1", "1", "1", "", ""].map((c, i) => c && <Code key={i} x={98 + i * 30} y={76} s={c} size={12} bold fill={C.bad} />)}
      <T x={244} y={76} s="carries" size={10.5} fill={C.bad} />
      <Code x={124} y={104} s="1 0 1 1" size={20} />
      <Code x={96} y={136} s="+" size={20} /><Code x={124} y={136} s="0 1 1 0" size={20} />
      <line x1={90} y1={148} x2={246} y2={148} stroke={C.ink} strokeWidth={2} />
      <Code x={100} y={178} s="1 0 0 0 1" size={20} bold fill={C.brand} />
      <T x={46} y={210} s="1 + 1 = 10 → write 0, carry 1" size={11} />
      <T x={46} y={230} s="Check: 11 + 6 = 17 = 10001₂ ✓" size={11} bold />
      <rect x={330} y={20} width={280} height={108} rx={10} fill={C.accentSoft} stroke={C.accent} />
      <T x={346} y={44} s="Binary → octal: groups of 3" size={12.5} bold />
      <Code x={370} y={76} s="101   110" size={18} />
      <T x={394} y={110} s="5" size={18} bold anchor="middle" fill={C.accent} /><T x={466} y={110} s="6" size={18} bold anchor="middle" fill={C.accent} />
      <T x={520} y={110} s="= 56₈" size={16} bold />
      <rect x={330} y={142} width={280} height={108} rx={10} fill={C.brandSoft} stroke={C.brand} />
      <T x={346} y={166} s="Binary → hex: groups of 4" size={12.5} bold />
      <Code x={360} y={198} s="1010   1111" size={18} />
      <T x={404} y={232} s="A" size={18} bold anchor="middle" fill={C.brand} /><T x={494} y={232} s="F" size={18} bold anchor="middle" fill={C.brand} />
      <T x={540} y={232} s="= AF₁₆" size={16} bold />
      <Note x={320} y={284} s="Group from the right; add zeros on the left if a group is short." />
    </Svg>
  ),
  notepadBrowser: () => (
    <Svg w={640} h={320} label="Left: Notepad with the file my.html, showing the code: DOCTYPE html, html, head with title My Page, body with h1 Hello, world! and a paragraph. Right: the same file open in a browser; the tab shows My Page (from the title tag) and the page shows the heading Hello, world! and the paragraph (from the body).">
      <AppWin x={10} y={14} w={320} h={250} title="my.html – Notepad" tone="#495057">
        <T x={22} y={56} s="File   Edit   View" size={11} fill={C.muted} />
        {[["<!DOCTYPE html>", C.muted], ["<html>", C.ink], ["  <head>", C.ink], ["    <title>My Page</title>", C.brand], ["  </head>", C.ink], ["  <body>", C.ink], ["    <h1>Hello, world!</h1>", C.good], ["    <p>I am learning HTML.</p>", C.good], ["  </body>", C.ink], ["</html>", C.ink]].map(([s, f], i) => <Code key={i} x={22} y={82 + i * 18} s={s} size={11.5} fill={f} />)}
      </AppWin>
      <Browser x={350} y={14} w={280} h={250} tab="My Page" url="C:/Users/Asha/my.html">
        <T x={366} y={110} s="Hello, world!" size={22} bold />
        <T x={366} y={140} s="I am learning HTML." size={12} />
      </Browser>
      <Badge x={302} y={136} n={1} /><Badge x={490} y={24} n={1} />
      <Badge x={302} y={208} n={2} /><Badge x={570} y={110} n={2} />
      <T x={20} y={290} s="1  The <title> text appears on the browser tab." size={11.5} />
      <T x={330} y={290} s="2  Everything in <body> appears on the page." size={11.5} />
      <Note x={320} y={312} s="Save as my.html with Save as type: All files, then double-click to open it." />
    </Svg>
  ),
  headingsDemo: () => (
    <Svg w={640} h={330} label="HTML code on the left and how the browser shows it on the right: h1 Water as a big heading, h2 Formula as a smaller heading, a paragraph with H2O written using sub for the small 2, a bold word, then an hr line, and a paragraph with E = mc2 using sup. A comment line in the code is not shown on the page.">
      <rect x={10} y={14} width={320} height={270} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={24} y={36} s="Code" size={12.5} bold />
      {[["<h1>Water</h1>", C.brand], ["<h2>Formula</h2>", C.brand], ["<p>Water is H<sub>2</sub>O.", C.ink], ["  It is <b>vital</b> for life.</p>", C.ink], ["<!-- by Asha, 7B -->", C.muted], ["<hr>", C.accent], ["<h2>Energy</h2>", C.brand], ["<p>E = mc<sup>2</sup></p>", C.ink]].map(([s, f], i) => <Code key={i} x={24} y={64 + i * 26} s={s} size={11.5} fill={f} />)}
      <Browser x={350} y={14} w={280} h={270} tab="Water" url="water.html">
        <T x={364} y={100} s="Water" size={24} bold />
        <T x={364} y={128} s="Formula" size={17} bold />
        <text x={364} y={154} fontSize={12} fill={C.ink} xmlSpace="preserve">Water is H<tspan fontSize={8} dy={3}>2</tspan><tspan dy={-3}>{"O. It is\u00a0"}</tspan><tspan fontWeight={700}>vital</tspan> for life.</text>
        <line x1={364} y1={172} x2={616} y2={172} stroke={C.muted} strokeWidth={1.5} />
        <T x={364} y={200} s="Energy" size={17} bold />
        <text x={364} y={226} fontSize={12} fill={C.ink}>E = mc<tspan fontSize={8} dy={-5}>2</tspan></text>
        <T x={364} y={266} s="(the comment is not shown)" size={10.5} fill={C.muted} />
      </Browser>
      <Badge x={316} y={112} n={1} /><Badge x={316} y={190} n={2} />
      <T x={20} y={304} s="1  <sub> lowers text (H₂O); <sup> raises it (mc²)." size={11.5} />
      <T x={330} y={304} s="2  <hr> draws a line across the page." size={11.5} />
      <Note x={320} y={326} s="Tags decide how text looks; extra spaces in the code are ignored." />
    </Svg>
  ),
  tableDemo: () => (
    <Svg w={640} h={360} label="Code on the left and the browser result on the right: an unordered list with two items shown as bullets; a table with a header row Place and Distance and two data rows (Fort, 5 km; Lake, 12 km) shown with borders; a link Visit our state site, shown underlined in blue; an image of a tiger with alt text.">
      <rect x={10} y={14} width={330} height={300} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={24} y={36} s="Code" size={12.5} bold />
      {[["<ul>", C.brand], ["  <li>Fort</li> <li>Lake</li>", C.ink], ["</ul>", C.brand], ['<table border="1">', C.accent], ["  <tr><th>Place</th><th>Distance</th></tr>", C.ink], ["  <tr><td>Fort</td><td>5 km</td></tr>", C.ink], ["  <tr><td>Lake</td><td>12 km</td></tr>", C.ink], ["</table>", C.accent], ['<a href="https://tour.example.in">', C.good], ["  Visit our state site</a>", C.good], ['<img src="tiger.jpg" alt="A tiger">', C.bad]].map(([s, f], i) => <Code key={i} x={20} y={60 + i * 22} s={s} size={10} fill={f} />)}
      <Browser x={356} y={14} w={274} h={300} tab="My City" url="city.html">
        <T x={370} y={92} s="•  Fort" size={12} /><T x={370} y={112} s="•  Lake" size={12} />
        {[["Place", "Distance"], ["Fort", "5 km"], ["Lake", "12 km"]].map((r, i) => r.map((c, j) => <g key={`${i}${j}`}><rect x={370 + j * 90} y={126 + i * 24} width={90} height={24} fill={i ? C.surface : C.surface2} stroke={C.ink} /><T x={378 + j * 90} y={142 + i * 24} s={c} size={11.5} bold={!i} /></g>))}
        <text x={370} y={222} fontSize={12} fill="#1c7ed6" textDecoration="underline">Visit our state site</text>
        <rect x={370} y={234} width={110} height={66} rx={6} fill="#ffe8cc" stroke="#e8590c" />
        <path d="M384 290 q20 -40 40 -18 q18 -32 44 0" fill="none" stroke="#e8590c" strokeWidth={3} />
        <T x={490} y={262} s="tiger.jpg" size={10.5} fill={C.muted} />
      </Browser>
      <Badge x={330} y={84} n={1} /><Badge x={330} y={170} n={2} /><Badge x={330} y={258} n={3} />
      <T x={14} y={336} s="1 <ul>/<li> makes bullets   2 <tr> row, <th> header, <td> cell   3 href = address, src = picture file" size={11} />
      <Note x={320} y={354} s="alt text is shown if the picture cannot load and is read aloud by screen readers." />
    </Svg>
  ),
  cssDemo: () => (
    <Svg w={640} h={340} label="A CSS rule explained: h1 is the selector; inside the braces, color: navy and text-align: center are declarations, each a property and a value ending with a semicolon. Below, the same page before CSS (plain black heading on the left) and after CSS (centred navy heading, yellow highlighted note with a border and padding).">
      <rect x={110} y={14} width={420} height={70} rx={10} fill={C.surface2} stroke={C.line} />
      <Code x={130} y={46} s="h1 {  color: navy;  text-align: center;  }" size={15} bold />
      <T x={140} y={72} s="selector" size={11} bold fill={C.bad} anchor="middle" />
      <T x={204} y={72} s="property" size={11} bold fill={C.brand} anchor="middle" />
      <T x={264} y={72} s="value" size={11} bold fill={C.good} anchor="middle" />
      <T x={456} y={72} s="; ends each declaration" size={10.5} fill={C.muted} anchor="middle" />
      <rect x={30} y={104} width={270} height={170} rx={10} fill={C.surface} stroke={C.line} strokeWidth={1.5} />
      <T x={44} y={126} s="Before CSS" size={11} bold fill={C.muted} />
      <T x={44} y={160} s="My City" size={22} bold />
      <T x={44} y={190} s="Our city has a fort and a lake." size={12} />
      <T x={44} y={214} s="Note: the fort opens at 9 a.m." size={12} />
      <Arrow x1={306} y1={190} x2={334} y2={190} />
      <rect x={340} y={104} width={270} height={170} rx={10} fill={C.surface} stroke={C.brand} strokeWidth={1.5} />
      <T x={354} y={126} s="After CSS" size={11} bold fill={C.brand} />
      <T x={475} y={160} s="My City" size={22} bold anchor="middle" fill="#1b2a6b" />
      <T x={354} y={190} s="Our city has a fort and a lake." size={12} />
      <rect x={354} y={202} width={242} height={34} rx={4} fill="#fff3bf" stroke="#f08c00" strokeWidth={2} />
      <T x={366} y={224} s="Note: the fort opens at 9 a.m." size={12} />
      <Code x={350} y={258} s='.note { background-color: yellow;' size={9.5} fill={C.muted} />
      <Code x={350} y={270} s='  border: 2px solid orange; padding: 8px; }' size={9.5} fill={C.muted} />
      <T x={30} y={298} s="padding = space inside the border   ·   margin = space outside it" size={11.5} bold />
      <Note x={320} y={326} s="HTML gives the structure; CSS changes only how it looks." />
    </Svg>
  ),
  accessTable: () => (
    <Svg w={640} h={330} label="A database program window for School database. The navigation pane lists the objects: Tables (Students), Queries, Forms and Reports. The Students table is open in Datasheet view with fields AdmNo (marked with a key as the primary key), Name, Class and Marks, and four records. Labels show that a column is a field and a row is a record.">
      <AppWin x={10} y={10} w={620} h={270} title="School : Database" tone="#a61e4d">
        <rect x={11} y={36} width={150} height={243} fill={C.surface2} />
        <T x={22} y={58} s="All objects" size={11.5} bold />
        {[["Tables", true], ["  ▦ Students", false], ["Queries", true], ["  ▤ Class7B_Top", false], ["Forms", true], ["  ▭ StudentForm", false], ["Reports", true], ["  ▥ ClassList", false]].map(([s, h], i) => <T key={i} x={22} y={84 + i * 22} s={s as string} size={11} bold={h as boolean} fill={h ? "#a61e4d" : C.ink} />)}
        <rect x={172} y={40} width={90} height={22} rx={4} fill={C.surface} stroke={C.line} /><T x={182} y={55} s="Students" size={11} bold />
        {["AdmNo", "Name", "Class", "Marks"].map((h, j) => <g key={h}><rect x={176 + j * 104} y={72} width={104} height={26} fill={j === 3 ? C.brandSoft : C.surface2} stroke={C.line} /><T x={184 + j * 104} y={90} s={(j === 0 ? "🔑 " : "") + h} size={11.5} bold /></g>)}
        {[["1021", "Riya", "7B", "85"], ["1022", "Arjun", "7A", "78"], ["1023", "Sana", "7B", "92"], ["1024", "Dev", "7A", "64"]].map((r, i) => r.map((c, j) => <g key={`${i}${j}`}><rect x={176 + j * 104} y={98 + i * 26} width={104} height={26} fill={i === 2 ? C.accentSoft : j === 3 ? C.brandSoft : C.surface} stroke={C.line} /><T x={184 + j * 104} y={116 + i * 26} s={c} size={11.5} /></g>))}
        <T x={184} y={226} s="Record: ◂ 3 of 4 ▸" size={10.5} fill={C.muted} />
        <T x={176} y={262} s="Datasheet view" size={11} bold fill={C.muted} />
      </AppWin>
      <Badge x={540} y={62} n={1} /><Badge x={604} y={162} n={2} /><Badge x={170} y={85} n={3} />
      <T x={20} y={302} s="1  A column is a field (Marks)    2  A row is a record (Sana)    3  The key field AdmNo is unique" size={11.5} />
      <Note x={320} y={322} s="Tables store data; queries ask questions; forms enter it; reports print it." />
    </Svg>
  ),
  queryGrid: () => (
    <Svg w={640} h={360} label="A query design grid. Columns: Name, Class and Marks from the Students table. Sort is descending under Marks; Show is ticked; the criteria are 7B under Class and greater than 80 under Marks. Running the query shows only Sana 92 and Riya 85. Below, the same query in SQL: SELECT Name, Marks FROM Students WHERE Class = 7B AND Marks > 80.">
      <AppWin x={10} y={10} w={620} h={190} title="Query1 : Query Design" tone="#a61e4d">
        {["Field:", "Table:", "Sort:", "Show:", "Criteria:"].map((h, i) => <T key={h} x={24} y={62 + i * 26} s={h} size={11.5} bold />)}
        {[["Name", "Students", "", "☑", ""], ["Class", "Students", "", "☐", '"7B"'], ["Marks", "Students", "Descending", "☑", ">80"]].map((col, j) => col.map((c, i) => <g key={`${i}${j}`}>
          <rect x={100 + j * 170} y={46 + i * 26} width={170} height={26} fill={i === 4 && c ? C.warnSoft : C.surface} stroke={C.line} />
          <T x={110 + j * 170} y={64 + i * 26} s={c} size={11.5} bold={i === 4} />
        </g>))}
      </AppWin>
      <Badge x={616} y={150} n={1} /><Badge x={616} y={98} n={2} />
      <rect x={30} y={212} width={250} height={96} rx={10} fill={C.goodSoft} stroke={C.good} />
      <T x={44} y={234} s="Run ▶  Result" size={12} bold />
      {[["Name", "Marks"], ["Sana", "92"], ["Riya", "85"]].map((r, i) => r.map((c, j) => <g key={`${i}${j}`}><rect x={44 + j * 110} y={242 + i * 20} width={110} height={20} fill={i ? C.surface : C.surface2} stroke={C.line} /><T x={52 + j * 110} y={256 + i * 20} s={c} size={11} bold={!i} /></g>))}
      <rect x={300} y={212} width={310} height={96} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={314} y={234} s="The same query in SQL" size={12} bold />
      <Code x={314} y={258} s="SELECT Name, Marks FROM Students" size={11} />
      <Code x={314} y={276} s={`WHERE Class = "7B" AND Marks > 80`} size={11} />
      <Code x={314} y={294} s="ORDER BY Marks DESC;" size={11} />
      <T x={20} y={330} s="1  Criteria on the same row must both be true (AND).   2  Untick Show to hide a column." size={11.5} />
      <Note x={320} y={352} s="A query finds only the records that match its criteria." />
    </Svg>
  ),
  networkSizes: () => (
    <Svg w={640} h={290} label="Networks by size, from smallest to largest: PAN, a personal area network of a few metres, such as a phone and earbuds over Bluetooth; LAN, a local area network in a room, school or building; MAN, a metropolitan area network across a city, such as a city cable network; WAN, a wide area network across countries, the biggest being the internet.">
      {[["PAN", "Personal", "a few metres", ["Phone + earbuds", "by Bluetooth"], 24], ["LAN", "Local", "a room or building", ["School computer lab", "by Ethernet / Wi-Fi"], 29], ["MAN", "Metropolitan", "a city", ["City cable TV or", "a bank's city branches"], 34], ["WAN", "Wide", "countries, the world", ["The internet", "(the largest WAN)"], 40]].map(([k, n, r, ex, rad], i) => <g key={k as string}>
        <rect x={20 + i * 154} y={20} width={142} height={220} rx={10} fill={C.surface2} stroke={C.line} />
        <circle cx={91 + i * 154} cy={90} r={rad as number} fill={C.brandSoft} stroke={C.brand} strokeWidth={1.5} />
        <T x={91 + i * 154} y={95} s={k as string} size={14} bold anchor="middle" fill={C.brand} />
        <T x={91 + i * 154} y={150} s={`${n} Area Network`} size={10.5} bold anchor="middle" />
        <T x={91 + i * 154} y={170} s={r as string} size={10.5} anchor="middle" fill={C.muted} />
        {(ex as string[]).map((e, j) => <T key={j} x={91 + i * 154} y={198 + j * 16} s={e} size={10.5} anchor="middle" />)}
        {i < 3 && <Arrow x1={162 + i * 154} y1={90} x2={174 + i * 154} y2={90} />}
      </g>)}
      <Note x={320} y={274} s="Smallest to largest: PAN → LAN → MAN → WAN." />
    </Svg>
  ),
  lanDevices: () => (
    <Svg w={640} h={330} label="A school lab network in a star layout. Four computers and a printer connect by cables to a central switch. The switch connects to a router, which connects through a modem and the internet service provider to the internet. An access point connected to the switch gives Wi-Fi to a laptop. Each computer has a network card with a MAC address and an IP address like 192.168.1.11.">
      {[0, 1, 2, 3].map(i => <g key={i}>
        <rect x={30 + i * 90} y={24} width={60} height={40} rx={4} fill={C.surface2} stroke={C.ink} /><rect x={52 + i * 90} y={64} width={16} height={8} fill={C.ink} />
        <T x={60 + i * 90} y={48} s={`PC ${i + 1}`} size={11} bold anchor="middle" />
        <T x={60 + i * 90} y={90} s={`.1.1${i + 1}`} size={9.5} anchor="middle" fill={C.muted} />
        <line x1={60 + i * 90} y1={96} x2={210} y2={160} stroke={C.brand} strokeWidth={2} />
      </g>)}
      <rect x={30} y={212} width={70} height={44} rx={6} fill={C.surface2} stroke={C.ink} /><T x={65} y={238} s="Printer" size={11} bold anchor="middle" />
      <line x1={100} y1={230} x2={170} y2={180} stroke={C.brand} strokeWidth={2} />
      <rect x={160} y={160} width={110} height={34} rx={6} fill={C.brandSoft} stroke={C.brand} strokeWidth={1.5} /><T x={215} y={182} s="Switch" size={12} bold anchor="middle" />
      <line x1={270} y1={177} x2={320} y2={177} stroke={C.brand} strokeWidth={2} />
      <rect x={320} y={160} width={90} height={34} rx={6} fill={C.accentSoft} stroke={C.accent} strokeWidth={1.5} /><T x={365} y={182} s="Router" size={12} bold anchor="middle" />
      <line x1={410} y1={177} x2={450} y2={177} stroke={C.accent} strokeWidth={2} />
      <rect x={450} y={160} width={70} height={34} rx={6} fill={C.surface2} stroke={C.ink} /><T x={485} y={182} s="Modem" size={12} bold anchor="middle" />
      <Arrow x1={520} y1={177} x2={548} y2={177} />
      <ellipse cx={590} cy={177} rx={40} ry={28} fill={C.goodSoft} stroke={C.good} strokeWidth={1.5} /><T x={590} y={174} s="ISP →" size={10.5} bold anchor="middle" /><T x={590} y={188} s="Internet" size={10.5} bold anchor="middle" />
      <line x1={215} y1={194} x2={250} y2={236} stroke={C.brand} strokeWidth={2} />
      <rect x={220} y={236} width={100} height={30} rx={6} fill={C.surface2} stroke={C.ink} /><T x={270} y={256} s="Access point" size={11} bold anchor="middle" />
      {[0, 1, 2].map(i => <path key={i} d={`M${330 + i * 8} ${244 - i * 4} q8 ${8 + i * 4} 0 ${16 + i * 8}`} fill="none" stroke={C.brand} strokeWidth={1.5} />)}
      <rect x={366} y={240} width={56} height={26} rx={3} fill={C.surface2} stroke={C.ink} /><T x={394} y={258} s="Laptop" size={10} anchor="middle" />
      <rect x={410} y={24} width={222} height={110} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={422} y={44} s="Who does what" size={12} bold />
      {["Switch: sends data to the right PC", "Router: joins the lab to other networks", "Modem: converts signals for the line", "Access point: adds Wi-Fi", "NIC: each PC's network card"].map((s, i) => <T key={i} x={422} y={64 + i * 16} s={s} size={10} />)}
      <T x={20} y={296} s="Every device has a unique MAC address (on its card) and an IP address (like 192.168.1.11)." size={11} />
      <Note x={320} y={318} s="All PCs connect to one central switch: a star topology." />
    </Svg>
  ),
  wireframe: () => (
    <Svg w={640} h={360} label="A wireframe for a school Lost and Found app with three phone screens. Home: buttons I lost something and I found something, and a list link. Report: boxes for item, colour, place and a photo, and a Submit button. List: found items such as a blue water bottle and a red pencil box, each with a Claim button. Arrows show which button opens which screen. Below are the six steps of making an app: plan, design, develop, test, publish, maintain.">
      {[["Home", 30], ["Report an item", 240], ["Found items", 450]].map(([t, x]) => <g key={t as string}>
        <rect x={x as number} y={14} width={160} height={232} rx={18} fill={C.surface} stroke={C.ink} strokeWidth={2} />
        <rect x={(x as number) + 10} y={30} width={140} height={24} rx={5} fill={C.surface2} />
        <T x={(x as number) + 18} y={47} s={t as string} size={11.5} bold />
      </g>)}
      <rect x={44} y={70} width={132} height={60} rx={6} fill="none" stroke={C.muted} strokeDasharray="4 3" /><T x={110} y={104} s="school logo" size={10.5} anchor="middle" fill={C.muted} />
      <rect x={44} y={144} width={132} height={30} rx={6} fill={C.brand} /><T x={110} y={163} s="I lost something" size={11} bold anchor="middle" fill="#ffffff" />
      <rect x={44} y={184} width={132} height={30} rx={6} fill={C.brand} /><T x={110} y={203} s="I found something" size={11} bold anchor="middle" fill="#ffffff" />
      <T x={110} y={234} s="See found items ›" size={10.5} anchor="middle" fill={C.brand} />
      {["Item", "Colour", "Where?"].map((s, i) => <g key={s}><T x={254} y={78 + i * 40} s={s} size={10.5} fill={C.muted} /><rect x={254} y={83 + i * 40} width={132} height={22} rx={4} fill={C.surface} stroke={C.line} /></g>)}
      <rect x={254} y={192} width={60} height={22} rx={4} fill="none" stroke={C.muted} strokeDasharray="4 3" /><T x={284} y={207} s="+ photo" size={10} anchor="middle" fill={C.muted} />
      <rect x={322} y={192} width={64} height={22} rx={4} fill={C.good} /><T x={354} y={207} s="Submit" size={10.5} bold anchor="middle" fill="#ffffff" />
      {["Blue bottle", "Red pencil box", "Black jumper"].map((s, i) => <g key={s}><rect x={462} y={66 + i * 52} width={136} height={44} rx={6} fill={C.surface2} stroke={C.line} /><T x={470} y={84 + i * 52} s={s} size={10.5} bold /><T x={470} y={100 + i * 52} s="Lab 2 · Monday" size={9.5} fill={C.muted} /><rect x={550} y={82 + i * 52} width={42} height={18} rx={4} fill={C.brand} /><T x={571} y={95 + i * 52} s="Claim" size={9.5} bold anchor="middle" fill="#ffffff" /></g>)}
      <Arrow x1={178} y1={198} x2={238} y2={150} tone={C.accent} />
      <path d="M166 234 C 300 270, 380 270, 448 200" fill="none" stroke={C.accent} strokeWidth={1.6} strokeDasharray="5 4" markerEnd="url(#cs-arrow)" />
      {["Plan", "Design", "Develop", "Test", "Publish", "Maintain"].map((s, i) => <g key={s}>
        <rect x={20 + i * 104} y={286} width={90} height={28} rx={14} fill={i === 1 ? C.brand : C.brandSoft} stroke={C.brand} />
        <T x={65 + i * 104} y={304} s={`${i + 1} ${s}`} size={11} bold anchor="middle" fill={i === 1 ? "#ffffff" : C.ink} />
        {i < 5 && <Arrow x1={110 + i * 104} y1={300} x2={122 + i * 104} y2={300} />}
      </g>)}
      <Note x={320} y={344} s="A wireframe is a quick sketch of screens and buttons, drawn in the Design step." />
    </Svg>
  ),
};
