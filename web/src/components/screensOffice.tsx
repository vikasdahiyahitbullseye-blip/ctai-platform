// Screen pictures for the Office applications module: Paint, Word, PowerPoint and Excel (simplified and labelled).
import React from "react";
import { Badge, C, Note, Svg, T, Tag } from "./screenKit";

const APP = { word: "#2b579a", excel: "#217346", ppt: "#b7472a", paint: "#3a6ea5" } as const;

/** An Office window: coloured title bar, tabs, and a ribbon strip (children draw the groups and the content). */
function Office({ x, y, w, h, app, title, tabs, active, ribbonH = 64, children }: { x: number; y: number; w: number; h: number; app: keyof typeof APP; title: string; tabs: string[]; active: string; ribbonH?: number; children?: React.ReactNode }) {
  let tx = x + 12;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x + 8} ${y} H${x + w - 8} Q${x + w} ${y} ${x + w} ${y + 8} V${y + 26} H${x} V${y + 8} Q${x} ${y} ${x + 8} ${y} Z`} fill={APP[app]} />
      <text x={x + 12} y={y + 18} fontSize={11.5} fill="#ffffff">💾  ↶  ↷</text>
      <text x={x + w / 2} y={y + 18} textAnchor="middle" fontSize={12} fill="#ffffff">{title}</text>
      <text x={x + w - 14} y={y + 18} textAnchor="end" fontSize={12} fill="#ffffff">—   ☐   ✕</text>
      <rect x={x + 1} y={y + 26} width={w - 2} height={24} fill={C.surface2} />
      {tabs.map((t) => {
        const tw = t.length * 6.6 + 16, at = tx;
        tx += tw;
        return (
          <g key={t}>
            {t === active && <rect x={at} y={y + 47} width={tw - 4} height={3} rx={1.5} fill={APP[app]} />}
            <text x={at + (tw - 4) / 2} y={y + 42} textAnchor="middle" fontSize={11.5} fontWeight={t === active ? 700 : 400} fill={t === "File" ? APP[app] : C.ink}>{t}</text>
          </g>
        );
      })}
      <line x1={x + 1} y1={y + 50 + ribbonH} x2={x + w - 1} y2={y + 50 + ribbonH} stroke={C.line} strokeWidth={1.5} />
      {children}
    </g>
  );
}

/** A ribbon group: content, then its name centred at the bottom and a divider on the right. */
function Group({ x, y, w, h = 64, label, children }: { x: number; y: number; w: number; h?: number; label: string; children?: React.ReactNode }) {
  return (
    <g>
      {children}
      <text x={x + w / 2} y={y + h - 6} textAnchor="middle" fontSize={9.5} fill={C.muted}>{label}</text>
      <line x1={x + w} y1={y + 6} x2={x + w} y2={y + h - 6} stroke={C.line} />
    </g>
  );
}

const Btn = ({ x, y, w, s, on, size = 11 }: { x: number; y: number; w: number; s: string; on?: boolean; size?: number }) => (
  <g><rect x={x} y={y} width={w} height={20} rx={4} fill={on ? C.brandSoft : C.surface2} stroke={on ? C.brand : "none"} /><text x={x + w / 2} y={y + 14} textAnchor="middle" fontSize={size} fill={C.ink}>{s}</text></g>
);

/** A spreadsheet grid. cells[r][c] is the text in row r+1, column c (A, B, …). */
function Grid({ x, y, cols, widths, cells, sel, rowH = 22, bold = [0] }: { x: number; y: number; cols: string[]; widths: number[]; cells: string[][]; sel?: [number, number]; rowH?: number; bold?: number[] }) {
  const cx = (k: number) => x + 30 + widths.slice(0, k).reduce((a, b) => a + b, 0);
  return (
    <g>
      {cols.map((c, k) => <g key={c}><rect x={cx(k)} y={y} width={widths[k]} height={18} fill={C.surface2} stroke={C.line} /><T x={cx(k) + widths[k] / 2} y={y + 13} s={c} size={10.5} anchor="middle" bold /></g>)}
      {cells.map((row, r) => <g key={r}>
        <rect x={x} y={y + 18 + r * rowH} width={30} height={rowH} fill={C.surface2} stroke={C.line} /><T x={x + 15} y={y + 33 + r * rowH} s={String(r + 1)} size={10.5} anchor="middle" bold />
        {cols.map((_, k) => {
          const on = sel && sel[0] === r && sel[1] === k;
          const v = row[k] ?? "";
          const isNum = /^-?[\d.,]+%?$/.test(v);
          return <g key={k}>
            <rect x={cx(k)} y={y + 18 + r * rowH} width={widths[k]} height={rowH} fill={on ? C.goodSoft : C.surface} stroke={on ? C.good : C.line} strokeWidth={on ? 2.5 : 1} />
            <T x={isNum ? cx(k) + widths[k] - 6 : cx(k) + 6} y={y + 33 + r * rowH} s={v} size={11} anchor={isNum ? "end" : "start"} bold={bold.includes(r) && !isNum} />
          </g>;
        })}
      </g>)}
    </g>
  );
}

const WORD_TABS = ["File", "Home", "Insert", "Design", "Layout", "References", "Mailings", "Review", "View"];
const PPT_TABS = ["File", "Home", "Insert", "Design", "Transitions", "Animations", "Slide Show", "View"];
const XL_TABS = ["File", "Home", "Insert", "Page Layout", "Formulas", "Data", "Review", "View"];
const PAINT_TABS = ["File", "Edit", "View"];

/** Paint's toolbar (Windows 11 Paint): Image, Tools, Brushes, Shapes and Colours groups. */
function PaintBar({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Group x={x} y={y} w={92} label="Image"><Btn x={x + 6} y={y + 8} w={38} s="⬚▾" /><Btn x={x + 48} y={y + 8} w={38} s="⌗" /><Btn x={x + 6} y={y + 32} w={38} s="⤢" /><Btn x={x + 48} y={y + 32} w={38} s="⟳" /></Group>
      <Group x={x + 92} y={y} w={112} label="Tools">{["✏️", "🪣", "A", "◻", "💧", "🔍"].map((s, i) => <Btn key={s} x={x + 98 + (i % 3) * 34} y={y + 8 + Math.floor(i / 3) * 24} w={30} s={s} on={i === 0} />)}</Group>
      <Group x={x + 204} y={y} w={54} label="Brushes"><Btn x={x + 210} y={y + 8} w={42} s="🖌️" size={13} /></Group>
      <Group x={x + 258} y={y} w={140} label="Shapes">{["╱", "〜", "○", "□", "△", "☆", "♡", "⬠"].map((s, i) => <text key={s} x={x + 272 + (i % 4) * 32} y={y + 22 + Math.floor(i / 4) * 22} textAnchor="middle" fontSize={13} fill={C.ink}>{s}</text>)}</Group>
      <Group x={x + 398} y={y} w={188} label="Colours">
        <circle cx={x + 416} cy={y + 24} r={11} fill="#e03131" stroke={C.ink} /><circle cx={x + 432} cy={y + 36} r={9} fill="#ffffff" stroke={C.ink} />
        {["#000000", "#7f7f7f", "#e03131", "#f08c00", "#ffd43b", "#2f9e44", "#1c7ed6", "#7048e8", "#ffffff", "#c3c3c3", "#f783ac", "#ffa94d", "#ffec99", "#8ce99a", "#74c0fc", "#b197fc"].map((f, i) => <circle key={i} cx={x + 456 + (i % 8) * 15} cy={y + 16 + Math.floor(i / 8) * 18} r={6} fill={f} stroke={C.line} />)}
      </Group>
    </g>
  );
}

export const OFFICE_SCREENS = {
  paint: () => (
    <Svg w={640} h={350} label="The Paint window: the File, Edit and View menus at the top; the toolbar with the Image group, Tools (pencil, fill with colour, text, eraser, colour picker, magnifier), Brushes, Shapes and Colours with Colour 1 and Colour 2; the white canvas; and the status bar showing the pointer position and the canvas size.">
      <Office x={10} y={10} w={620} h={300} app="paint" title="Untitled - Paint" tabs={PAINT_TABS} active="" ribbonH={60}>
        <PaintBar x={14} y={60} />
        <rect x={11} y={121} width={618} height={160} fill={C.surface2} />
        <rect x={30} y={132} width={420} height={138} fill="#ffffff" stroke={C.line} />
        <circle cx={120} cy={196} r={34} fill="#ffd43b" stroke="#f08c00" strokeWidth={3} />
        <rect x={200} y={176} width={110} height={70} fill="#74c0fc" stroke="#1c7ed6" strokeWidth={3} />
        <polygon points="200,176 255,140 310,176" fill="#e03131" />
        <text x={340} y={240} fontSize={16} fill="#2f9e44" fontWeight={700}>My house</text>
        <rect x={446} y={266} width={7} height={7} fill={C.surface} stroke={C.ink} />
        <rect x={11} y={282} width={618} height={26} fill={C.surface} />
        <T x={24} y={299} s="⌖ 212, 98px      ⬚ 800 × 500px      🔍 100%" size={11} fill={C.muted} />
      </Office>
      <Note x={320} y={336} s="Tools: pencil, fill, text, eraser, colour picker, magnifier  ·  Colour 1 = left click, Colour 2 = right click" />
    </Svg>
  ),
  paintSave: () => (
    <Svg w={640} h={290} label="Paint's File menu with Save as open: PNG picture, JPEG picture, BMP picture, GIF picture and Other formats. PNG keeps sharp edges and is best for drawings; JPEG is smaller and best for photos.">
      <Office x={10} y={10} w={620} h={260} app="paint" title="My house.png - Paint" tabs={PAINT_TABS} active="File" ribbonH={0}>
        <rect x={20} y={54} width={200} height={200} rx={8} fill={C.surface} stroke={C.ink} />
        {["New   Ctrl+N", "Open   Ctrl+O", "Save   Ctrl+S", "Save as  ›", "Print  ›", "Image properties", "Exit"].map((n, i) => <g key={n}>
          {i === 3 && <rect x={26} y={60 + i * 27} width={188} height={24} rx={4} fill={C.brandSoft} />}
          <T x={36} y={77 + i * 27} s={n} size={11.5} bold={i === 3} />
        </g>)}
        <rect x={224} y={130} width={190} height={130} rx={8} fill={C.surface} stroke={C.ink} />
        {[["PNG picture", true], ["JPEG picture", false], ["BMP picture", false], ["GIF picture", false], ["Other formats", false]].map(([n, on], i) => <g key={n as string}>
          {on && <rect x={230} y={136 + i * 24} width={178} height={22} rx={4} fill={C.goodSoft} />}
          <T x={240} y={152 + i * 24} s={n as string} size={11.5} bold={on as boolean} />
        </g>)}
        <T x={440} y={150} s=".png  best for drawings: sharp edges," size={11} />
        <T x={440} y={166} s="        no quality lost" size={11} />
        <T x={440} y={190} s=".jpg  best for photos: smaller file," size={11} />
        <T x={440} y={206} s="        a little quality lost" size={11} />
        <T x={440} y={230} s=".bmp  large, no compression" size={11} />
        <T x={440} y={254} s=".gif  few colours, small animations" size={11} />
      </Office>
      <Note x={320} y={286} s="Save (Ctrl + S) keeps the same name and type; Save as lets you choose a new name, place or type." />
    </Svg>
  ),
  paintSelect: () => (
    <Svg w={640} h={330} label="In Paint, a rectangular selection (dashed box) is drawn around a tree. The Image group's Rotate menu is open: Rotate right 90°, Rotate left 90°, Rotate 180°, Flip vertical and Flip horizontal. Crop and Resize are next to it.">
      <Office x={10} y={10} w={620} h={300} app="paint" title="Garden.png - Paint" tabs={PAINT_TABS} active="" ribbonH={60}>
        <PaintBar x={14} y={60} />
        <rect x={11} y={121} width={618} height={180} fill={C.surface2} />
        <rect x={30} y={132} width={420} height={160} fill="#ffffff" stroke={C.line} />
        <rect x={70} y={196} width={14} height={60} fill="#8d5524" /><circle cx={77} cy={180} r={34} fill="#2f9e44" />
        <rect x={34} y={140} width={88} height={122} fill="none" stroke={C.ink} strokeDasharray="5 4" strokeWidth={1.5} />
        <circle cx={300} cy={190} r={26} fill="#ffd43b" />
        <rect x={150} y={86} width={190} height={146} rx={8} fill={C.surface} stroke={C.ink} />
        {["⟳  Rotate right 90°", "⟲  Rotate left 90°", "↻  Rotate 180°", "⇅  Flip vertical", "⇆  Flip horizontal"].map((n, i) => <g key={n}>
          {i === 4 && <rect x={156} y={92 + i * 27} width={178} height={24} rx={4} fill={C.brandSoft} />}
          <T x={166} y={109 + i * 27} s={n} size={11.5} bold={i === 4} />
        </g>)}
      </Office>
      <Badge x={30} y={268} n={1} /><Badge x={340} y={92} n={2} />
      <Note x={320} y={326} s="1 Select part of the picture   ·   2 Rotate or flip only that part (or the whole picture if nothing is selected)" />
    </Svg>
  ),
  resize: () => (
    <Svg w={640} h={300} label="Paint's Resize and Skew box: resize By percentage or By pixels, with Horizontal and Vertical boxes and a Maintain aspect ratio tick; below, Skew in degrees for Horizontal and Vertical; OK and Cancel buttons.">
      <rect x={160} y={10} width={320} height={270} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={176} y={34} s="Resize and Skew" size={14} bold />
      <T x={176} y={60} s="Resize" size={12} bold />
      <circle cx={192} cy={78} r={6} fill={C.brand} /><T x={204} y={82} s="Percentage" size={11.5} />
      <circle cx={312} cy={78} r={6} fill="none" stroke={C.ink} /><T x={324} y={82} s="Pixels" size={11.5} />
      {[["⇔ Horizontal:", "50"], ["⇕ Vertical:", "50"]].map(([k, v], i) => <g key={k}><T x={184} y={112 + i * 30} s={k} size={11.5} /><rect x={300} y={98 + i * 30} width={90} height={22} rx={4} fill={C.surface} stroke={C.line} /><T x={310} y={113 + i * 30} s={v} size={11.5} /></g>)}
      <rect x={184} y={160} width={12} height={12} rx={2} fill={C.brand} /><T x={189} y={170} s="✓" size={10} fill="#ffffff" anchor="middle" /><T x={204} y={171} s="Maintain aspect ratio" size={11.5} />
      <T x={176} y={198} s="Skew (degrees)" size={12} bold />
      {[["Horizontal:", "0"], ["Vertical:", "0"]].map(([k, v], i) => <g key={k}><T x={184} y={222 + i * 26} s={k} size={11.5} /><rect x={300} y={209 + i * 26} width={90} height={20} rx={4} fill={C.surface} stroke={C.line} /><T x={310} y={223 + i * 26} s={v} size={11.5} /></g>)}
      <rect x={404} y={222} width={60} height={22} rx={5} fill={C.brand} /><T x={434} y={237} s="OK" size={11.5} anchor="middle" bold fill="#ffffff" />
      <rect x={404} y={250} width={60} height={22} rx={5} fill={C.surface2} stroke={C.line} /><T x={434} y={265} s="Cancel" size={11.5} anchor="middle" />
      <T x={500} y={110} s="800 × 600 at 50%" size={12} bold fill={C.brand} />
      <T x={500} y={128} s="→ 400 × 300" size={12} bold fill={C.brand} />
      <T x={500} y={170} s="Aspect ratio kept:" size={11} />
      <T x={500} y={186} s="the picture is not" size={11} />
      <T x={500} y={202} s="stretched." size={11} />
      <Note x={320} y={296} s="Resize changes the size; Skew slants the picture by an angle." />
    </Svg>
  ),
  word: () => (
    <Svg w={640} h={380} label="The Word window: the title bar with Save, Undo and Redo; the tabs File, Home, Insert, Design, Layout, References, Mailings, Review and View; the Home tab's groups Clipboard, Font, Paragraph and Styles; the page with a heading, text and the blinking cursor; and the status bar with page number, word count, view buttons and zoom.">
      <Office x={10} y={10} w={620} h={340} app="word" title="My trip - Word" tabs={WORD_TABS} active="Home">
        <Group x={14} y={60} w={70} label="Clipboard"><Btn x={20} y={68} w={58} s="📋 Paste" size={10.5} /><Btn x={20} y={92} w={27} s="✂" /><Btn x={51} y={92} w={27} s="⎘" /></Group>
        <Group x={84} y={60} w={196} label="Font">
          <rect x={90} y={68} width={110} height={20} rx={3} fill={C.surface} stroke={C.line} /><T x={96} y={82} s="Calibri" size={11} />
          <rect x={204} y={68} width={34} height={20} rx={3} fill={C.surface} stroke={C.line} /><T x={210} y={82} s="11" size={11} />
          <Btn x={242} y={68} w={32} s="A⁺A⁻" size={9} />
          {["B", "I", "U", "ab", "x²", "A", "🖍"].map((s, i) => <Btn key={s} x={90 + i * 27} y={92} w={24} s={s} on={s === "B"} size={s === "I" ? 11 : 11} />)}
        </Group>
        <Group x={280} y={60} w={170} label="Paragraph">
          {["•≡", "1≡", "⇤", "⇥", "¶"].map((s, i) => <Btn key={s} x={286 + i * 32} y={68} w={28} s={s} />)}
          {["≡L", "≡C", "≡R", "≡J", "↕"].map((s, i) => <Btn key={s} x={286 + i * 32} y={92} w={28} s={s} on={s === "≡C"} />)}
        </Group>
        <Group x={450} y={60} w={176} label="Styles">{[["Normal", false], ["Heading 1", true], ["Title", false]].map(([s, on], i) => <g key={s as string}><rect x={456 + i * 56} y={68} width={52} height={44} rx={4} fill={on ? C.brandSoft : C.surface2} stroke={on ? C.brand : "none"} /><T x={482 + i * 56} y={94} s={s as string} size={9.5} anchor="middle" bold={on as boolean} /></g>)}</Group>
        <rect x={11} y={125} width={618} height={196} fill={C.surface2} />
        <rect x={150} y={134} width={340} height={186} fill="#ffffff" stroke={C.line} />
        <text x={320} y={164} textAnchor="middle" fontSize={17} fontWeight={700} fill={APP.word}>My Trip to Jaipur</text>
        {["Last winter we visited the Pink City. We saw", "the Hawa Mahal, Amber Fort and Jantar Mantar,", "where huge stone instruments measure time.", "The best part was the camel ride|"].map((l, i) => <text key={i} x={172} y={192 + i * 20} fontSize={11.5} fill="#141a2b">{l}</text>)}
        <rect x={11} y={322} width={618} height={26} fill={C.surface} />
        <T x={24} y={339} s="Page 1 of 1     58 words     English (India)" size={11} fill={C.muted} />
        <T x={616} y={339} s="📖  ▭  🌐    −──●──+  100%" size={11} fill={C.muted} anchor="end" />
      </Office>
      <Note x={320} y={372} s="Quick Access (top left): Save, Undo, Redo  ·  Zoom slider (bottom right)" />
    </Svg>
  ),
  wordTable: () => (
    <Svg w={640} h={350} label="In Word, Insert, Table shows a grid: moving over 4 columns and 3 rows (4 × 3 Table) highlights them. Clicking inserts the table, and the Table Design and Layout tabs appear for borders, shading, and adding or deleting rows and columns.">
      <Office x={10} y={10} w={620} h={310} app="word" title="Timetable - Word" tabs={[...WORD_TABS.slice(0, 7), "Table Design", "Layout "]} active="Insert">
        <Group x={14} y={60} w={80} label="Pages"><Btn x={20} y={68} w={68} s="Cover page" size={9.5} /><Btn x={20} y={92} w={68} s="Page break" size={9.5} /></Group>
        <Group x={94} y={60} w={60} label="Tables"><Btn x={100} y={68} w={48} s="▦ Table" size={10} on /></Group>
        <Group x={154} y={60} w={170} label="Illustrations">{["🖼 Pictures", "◇ Shapes", "☺ Icons", "📊 Chart"].map((s, i) => <Btn key={s} x={160 + (i % 2) * 80} y={68 + Math.floor(i / 2) * 24} w={76} s={s} size={9.5} />)}</Group>
        <Group x={324} y={60} w={120} label="Text"><Btn x={330} y={68} w={52} s="Text box" size={9.5} /><Btn x={386} y={68} w={52} s="WordArt" size={9.5} /></Group>
        <rect x={96} y={100} width={150} height={150} rx={6} fill={C.surface} stroke={C.ink} />
        <T x={106} y={118} s="4 × 3 Table" size={11.5} bold />
        {Array.from({ length: 40 }, (_, i) => { const c = i % 8, r = Math.floor(i / 8); return <rect key={i} x={106 + c * 16} y={126 + r * 16} width={13} height={13} fill={c < 4 && r < 3 ? C.brandSoft : C.surface} stroke={c < 4 && r < 3 ? C.brand : C.line} />; })}
        <T x={106} y={226} s="⊞ Insert Table…" size={11} />
        <T x={106} y={242} s="✎ Draw Table" size={11} />
        <rect x={290} y={134} width={320} height={176} fill="#ffffff" stroke={C.line} />
        {[["Day", "Period 1", "Period 2", "Period 3"], ["Mon", "Maths", "English", "Computers"], ["Tue", "Science", "Hindi", "Art"]].map((r, i) => r.map((c, k) => <g key={`${i}${k}`}><rect x={302 + k * 74} y={150 + i * 28} width={74} height={28} fill={i === 0 ? C.brandSoft : "#ffffff"} stroke="#141a2b" /><text x={308 + k * 74} y={168 + i * 28} fontSize={11} fontWeight={i === 0 ? 700 : 400} fill="#141a2b">{c}</text></g>))}
        <T x={302} y={260} s="A table has rows (across) and columns (down);" size={11} />
        <T x={302} y={276} s="each box is a cell. 4 columns × 3 rows = 12 cells." size={11} />
      </Office>
      <Note x={320} y={342} s="Click inside a table and the Table Design and Layout tabs appear." />
    </Svg>
  ),
  ppt: () => (
    <Svg w={640} h={370} label="The PowerPoint window: tabs including Design, Transitions, Animations and Slide Show; the slide thumbnails on the left; the current slide with a title placeholder 'Click to add title' and a content placeholder; the notes pane below; and the status bar with Normal, Slide Sorter, Reading and Slide Show view buttons.">
      <Office x={10} y={10} w={620} h={340} app="ppt" title="Our Solar System - PowerPoint" tabs={PPT_TABS} active="Home">
        <Group x={14} y={60} w={110} label="Slides"><Btn x={20} y={68} w={98} s="➕ New Slide ▾" size={10} on /><Btn x={20} y={92} w={98} s="▤ Layout ▾" size={10} /></Group>
        <Group x={124} y={60} w={176} label="Font">{["B", "I", "U", "S", "A"].map((s, i) => <Btn key={s} x={130 + i * 32} y={80} w={28} s={s} />)}</Group>
        <Group x={300} y={60} w={130} label="Paragraph">{["•≡", "1≡", "≡C", "⇥"].map((s, i) => <Btn key={s} x={306 + i * 30} y={80} w={26} s={s} />)}</Group>
        <Group x={430} y={60} w={196} label="Drawing">{["□", "○", "△", "→", "☆"].map((s, i) => <Btn key={s} x={436 + i * 36} y={80} w={32} s={s} />)}</Group>
        <rect x={11} y={125} width={110} height={196} fill={C.surface2} />
        {[1, 2, 3].map((n) => <g key={n}><T x={20} y={150 + (n - 1) * 58} s={String(n)} size={10} /><rect x={32} y={136 + (n - 1) * 58} width={80} height={48} rx={2} fill="#ffffff" stroke={n === 2 ? APP.ppt : C.line} strokeWidth={n === 2 ? 2.5 : 1} /></g>)}
        <rect x={140} y={134} width={300} height={170} fill="#ffffff" stroke={C.line} />
        <rect x={160} y={146} width={260} height={40} fill="none" stroke="#868e96" strokeDasharray="4 3" />
        <text x={290} y={172} textAnchor="middle" fontSize={15} fill="#868e96">Click to add title</text>
        <rect x={160} y={196} width={260} height={96} fill="none" stroke="#868e96" strokeDasharray="4 3" />
        <text x={176} y={218} fontSize={11.5} fill="#868e96">• Click to add text</text>
        {["▦", "📊", "🖼", "🎬"].map((s, i) => <text key={s} x={250 + i * 26} y={262} fontSize={14} textAnchor="middle" fill="#868e96">{s}</text>)}
        <rect x={140} y={308} width={300} height={14} fill={C.surface2} /><T x={146} y={319} s="Click to add notes" size={9.5} fill={C.muted} />
        <T x={460} y={160} s="Placeholders: dotted boxes" size={11} bold />
        <T x={460} y={176} s="ready for a title, text," size={11} />
        <T x={460} y={192} s="a table, chart, picture" size={11} />
        <T x={460} y={208} s="or video." size={11} />
        <rect x={11} y={322} width={618} height={26} fill={C.surface} />
        <T x={24} y={339} s="Slide 2 of 3     English (India)" size={11} fill={C.muted} />
        <T x={616} y={339} s="Notes   ▭ Normal   ▦ Sorter   📖 Reading   ▶ Slide Show" size={10.5} fill={C.muted} anchor="end" />
      </Office>
      <Note x={320} y={366} s="Slide thumbnails on the left  ·  Views: Normal, Slide Sorter, Reading, Slide Show (F5)" />
    </Svg>
  ),
  excel: () => (
    <Svg w={640} h={380} label="The Excel window: Name Box showing D2 and the formula bar showing =B2+C2; the grid with column letters and row numbers holding names and marks; the sheet tabs Sheet1 and plus at the bottom; and the status bar showing the Average, Count and Sum of the selected cells.">
      <Office x={10} y={10} w={620} h={350} app="excel" title="Marks - Excel" tabs={XL_TABS} active="Home" ribbonH={40}>
        {["📋", "B", "I", "U", "≡", "%", "₹", "⊞", "Σ AutoSum ▾", "⇅ Sort & Filter ▾"].map((s, i) => <Btn key={s} x={16 + [0, 32, 58, 84, 116, 150, 176, 202, 240, 340][i]} y={68} w={s.length > 3 ? 92 : 24} s={s} size={10.5} />)}
        <rect x={16} y={98} width={60} height={22} rx={3} fill={C.surface} stroke={C.ink} /><T x={46} y={113} s="D2" size={11.5} anchor="middle" bold />
        <rect x={82} y={98} width={540} height={22} rx={3} fill={C.surface} stroke={C.ink} /><T x={92} y={113} s="fx    =B2+C2" size={11.5} />
        <Grid x={16} y={128} cols={["A", "B", "C", "D", "E"]} widths={[120, 90, 90, 90, 100]}
          cells={[["Name", "Maths", "Science", "Total", ""], ["Asha", "78", "85", "163", ""], ["Rohan", "64", "70", "134", ""], ["Meera", "91", "88", "179", ""], ["Kabir", "55", "62", "117", ""], ["", "", "", "", ""]]} sel={[1, 3]} />
        <rect x={11} y={288} width={618} height={26} fill={C.surface2} />
        <rect x={20} y={292} width={60} height={20} rx={3} fill={C.surface} stroke={APP.excel} /><T x={50} y={306} s="Sheet1" size={11} anchor="middle" bold fill={APP.excel} />
        <T x={92} y={306} s="⊕" size={13} />
        <rect x={11} y={330} width={618} height={26} fill={C.surface} />
        <T x={616} y={347} s="Average: 148.25    Count: 4    Sum: 593" size={11} fill={C.muted} anchor="end" />
      </Office>
      <Badge x={14} y={96} n={1} /><Badge x={600} y={96} n={2} /><Badge x={380} y={344} n={3} />
      <Note x={320} y={376} s="1 Name Box: the active cell  ·  2 Formula bar  ·  3 Status bar: quick totals" />
    </Svg>
  ),
  layout: () => (
    <Svg w={640} h={330} label="Word's Layout tab: Margins (Normal, Narrow, Wide), Orientation (Portrait or Landscape), Size (A4), Columns, and Breaks. The page shows the margins as dotted lines, a header at the top and a footer with the page number at the bottom.">
      <Office x={10} y={10} w={620} h={310} app="word" title="Project report - Word" tabs={WORD_TABS} active="Layout">
        <Group x={14} y={60} w={300} label="Page Setup">{["▭ Margins", "↻ Orientation", "▯ Size", "▥ Columns", "⤓ Breaks"].map((s, i) => <Btn key={s} x={20 + (i % 3) * 98} y={68 + Math.floor(i / 3) * 24} w={92} s={s} size={10} on={i === 1} />)}</Group>
        <Group x={314} y={60} w={160} label="Paragraph"><T x={322} y={82} s="Indent  ⇤ 0 cm  ⇥ 0 cm" size={10} /><T x={322} y={104} s="Spacing  ↑ 0 pt  ↓ 8 pt" size={10} /></Group>
        <rect x={110} y={94} width={130} height={60} rx={6} fill={C.surface} stroke={C.ink} />
        <T x={122} y={114} s="▯  Portrait" size={11.5} bold /><T x={122} y={140} s="▭  Landscape" size={11.5} />
        <rect x={11} y={125} width={618} height={194} fill={C.surface2} />
        <rect x={250} y={134} width={150} height={180} fill="#ffffff" stroke={C.line} />
        <rect x={268} y={152} width={114} height={144} fill="none" stroke="#868e96" strokeDasharray="3 3" />
        <text x={325} y={146} textAnchor="middle" fontSize={8.5} fill="#868e96">Header: Science Project</text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={272} y={162 + i * 14} width={i % 3 === 2 ? 70 : 106} height={5} fill="#ced4da" />)}
        <text x={325} y={308} textAnchor="middle" fontSize={8.5} fill="#868e96">Footer: Page 1</text>
        <rect x={430} y={174} width={180} height={110} fill="#ffffff" stroke={C.line} />
        <text x={520} y={192} textAnchor="middle" fontSize={9} fill="#868e96">Landscape (wide)</text>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={446} y={202 + i * 14} width={148} height={5} fill="#ced4da" />)}
        <T x={40} y={190} s="Margin = blank space" size={11} bold fill={C.brand} />
        <T x={40} y={206} s="around the text" size={11} fill={C.brand} />
        <T x={40} y={240} s="Header and footer repeat" size={11} />
        <T x={40} y={256} s="on every page" size={11} />
        <T x={40} y={272} s="(Insert → Header/Footer)" size={11} fill={C.muted} />
      </Office>
    </Svg>
  ),
  mailMerge: () => (
    <Svg w={640} h={350} label="Mail merge in Word: the Mailings tab groups Start Mail Merge, Select Recipients, Insert Merge Field, Preview Results and Finish and Merge. A letter with the fields «Name» and «Class» is joined with a list of three students to make three personal letters.">
      <Office x={10} y={10} w={620} h={190} app="word" title="Invitation - Word" tabs={WORD_TABS} active="Mailings">
        {["① Start Mail Merge ▾", "② Select Recipients ▾", "③ Insert Merge Field ▾", "④ Preview Results", "⑤ Finish & Merge ▾"].map((s, i) => <Btn key={s} x={16 + i * 122} y={78} w={116} s={s} size={9.5} on={i === 2} />)}
        <rect x={20} y={124} width={250} height={70} fill="#ffffff" stroke={C.line} />
        <text x={30} y={144} fontSize={11} fill="#141a2b">Dear <tspan fill={APP.word} fontWeight={700}>«Name»</tspan> of Class <tspan fill={APP.word} fontWeight={700}>«Class»</tspan>,</text>
        <text x={30} y={162} fontSize={11} fill="#141a2b">You are invited to Sports Day on</text>
        <text x={30} y={180} fontSize={11} fill="#141a2b">15 December at 9 a.m.</text>
        <rect x={330} y={120} width={280} height={74} rx={4} fill={C.surface} stroke={C.line} />
        <T x={340} y={136} s="Recipient list (Excel sheet)" size={10.5} bold fill={C.muted} />
        {[["Name", "Class"], ["Asha", "6A"], ["Rohan", "6B"], ["Meera", "7A"]].map((r, i) => r.map((c, k) => <T key={`${i}${k}`} x={346 + k * 110} y={152 + i * 13} s={c} size={10.5} bold={i === 0} />))}
      </Office>
      <T x={320} y={222} s="Letter (main document) + list (data source)  →  one letter for each person" size={12} anchor="middle" bold />
      {[["Asha", "6A"], ["Rohan", "6B"], ["Meera", "7A"]].map(([n, c], i) => <g key={n}>
        <rect x={40 + i * 200} y={236} width={170} height={84} rx={4} fill="#ffffff" stroke={C.line} />
        <text x={50 + i * 200} y={256} fontSize={10.5} fill="#141a2b">Dear <tspan fontWeight={700}>{n}</tspan> of Class <tspan fontWeight={700}>{c}</tspan>,</text>
        <text x={50 + i * 200} y={274} fontSize={10.5} fill="#141a2b">You are invited to Sports</text>
        <text x={50 + i * 200} y={292} fontSize={10.5} fill="#141a2b">Day on 15 December…</text>
      </g>)}
      <Note x={320} y={342} s="Fields in «» are filled in from each row of the list." />
    </Svg>
  ),
  animPane: () => (
    <Svg w={640} h={360} label="PowerPoint's Animations tab with effects Appear, Fade, Fly In and Wipe, Effect Options, and Start (On Click, With Previous, After Previous) with Duration. The Animation Pane on the right lists the order of effects: 1 Title, Fade; 2 Rocket picture, Fly In; 3 Text, Wipe.">
      <Office x={10} y={10} w={620} h={320} app="ppt" title="Space - PowerPoint" tabs={PPT_TABS} active="Animations">
        <Group x={14} y={60} w={260} label="Animation">{[["✳", "None"], ["★", "Appear"], ["◐", "Fade"], ["➶", "Fly In"], ["▤", "Wipe"]].map(([ic, n], i) => <g key={n}><rect x={20 + i * 50} y={66} width={46} height={40} rx={4} fill={n === "Fly In" ? C.brandSoft : C.surface2} stroke={n === "Fly In" ? C.brand : "none"} /><T x={43 + i * 50} y={84} s={ic} size={13} anchor="middle" /><T x={43 + i * 50} y={100} s={n} size={9} anchor="middle" /></g>)}</Group>
        <Group x={274} y={60} w={80} label="Effects"><Btn x={280} y={70} w={68} s="Options ▾" size={10} /></Group>
        <Group x={354} y={60} w={272} label="Timing">
          <T x={362} y={80} s="▶ Start:" size={10.5} /><rect x={412} y={68} width={110} height={18} rx={3} fill={C.surface} stroke={C.line} /><T x={418} y={81} s="After Previous ▾" size={10} />
          <T x={362} y={104} s="⏱ Duration:" size={10.5} /><rect x={430} y={92} width={60} height={18} rx={3} fill={C.surface} stroke={C.line} /><T x={436} y={105} s="01.00" size={10} />
          <Btn x={530} y={68} w={90} s="Animation Pane" size={9.5} on />
        </Group>
        <rect x={11} y={125} width={618} height={204} fill={C.surface2} />
        <rect x={30} y={136} width={330} height={186} fill="#0b1d3a" stroke={C.line} />
        <text x={195} y={170} textAnchor="middle" fontSize={17} fill="#ffffff" fontWeight={700}>Journey to the Moon</text>
        <text x={110} y={248} fontSize={38}>🚀</text>
        <text x={210} y={230} fontSize={11} fill="#dee2e6">• 384,400 km away</text>
        <text x={210} y={250} fontSize={11} fill="#dee2e6">• About 3 days by rocket</text>
        <T x={72} y={240} s="2" size={11} bold fill="#ffd43b" /><T x={44} y={170} s="1" size={11} bold fill="#ffd43b" /><T x={202} y={222} s="3" size={11} bold fill="#ffd43b" />
        <rect x={380} y={136} width={240} height={186} fill={C.surface} stroke={C.line} />
        <T x={392} y={156} s="Animation Pane" size={12} bold />
        <Btn x={392} y={164} w={90} s="▶ Play From" size={10} />
        {[["1", "★ Title 1: Journey…", "Fade · On Click"], ["2", "➶ Picture 3 (rocket)", "Fly In · After Previous"], ["3", "▤ Content 2: 384,400…", "Wipe · On Click"]].map(([n, a, b], i) => <g key={n}>
          <rect x={390} y={192 + i * 42} width={222} height={38} rx={4} fill={i === 1 ? C.brandSoft : C.surface2} />
          <T x={398} y={208 + i * 42} s={n} size={11} bold /><T x={414} y={208 + i * 42} s={a} size={10.5} /><T x={414} y={224 + i * 42} s={b} size={9.5} fill={C.muted} />
        </g>)}
      </Office>
      <Note x={320} y={352} s="Animations move things on a slide; Transitions play between slides." />
    </Svg>
  ),
  fillHandle: () => (
    <Svg w={640} h={330} label="Copying a formula in Excel with the fill handle: C2 holds =B2*$E$1 and is dragged down to C5. The relative reference B2 changes to B3, B4, B5, but the absolute reference $E$1 (the rate 12) stays the same. The copied formulas are shown beside the grid.">
      <rect x={10} y={10} width={60} height={22} rx={3} fill={C.surface} stroke={C.ink} /><T x={40} y={25} s="C2" size={11.5} anchor="middle" bold />
      <rect x={76} y={10} width={554} height={22} rx={3} fill={C.surface} stroke={C.ink} /><T x={86} y={25} s="fx    =B2*$E$1" size={11.5} />
      <Grid x={10} y={42} cols={["A", "B", "C", "D", "E"]} widths={[100, 70, 90, 30, 70]}
        cells={[["Item", "Qty", "Cost (₹)", "", "12"], ["Pencil", "5", "60", "", ""], ["Eraser", "3", "36", "", ""], ["Sharpener", "2", "24", "", ""], ["Ruler", "4", "48", "", ""]]} sel={[1, 2]} />
      <rect x={200} y={102} width={90} height={88} fill="none" stroke={C.good} strokeWidth={2} strokeDasharray="5 3" />
      <rect x={286} y={186} width={8} height={8} fill={C.good} stroke="#ffffff" />
      <T x={348} y={40} s="rate in E1 ↓" size={10.5} fill={C.muted} />
      {[["C2", "=B2*$E$1", "5 × 12 = 60"], ["C3", "=B3*$E$1", "3 × 12 = 36"], ["C4", "=B4*$E$1", "2 × 12 = 24"], ["C5", "=B5*$E$1", "4 × 12 = 48"]].map(([c, f, v], i) => <g key={c}>
        <T x={430} y={84 + i * 22} s={c} size={11.5} bold /><text x={460} y={84 + i * 22} fontSize={11.5} fontFamily="Consolas, monospace" fill={C.ink}>{f}</text><T x={560} y={84 + i * 22} s={v} size={11} fill={C.muted} />
      </g>)}
      <T x={430} y={186} s="B2 → B3 → B4: relative (changes)" size={11.5} bold fill={C.brand} />
      <T x={430} y={206} s="$E$1: absolute (stays fixed)" size={11.5} bold fill={C.accent} />
      <Tag x={110} y={240} tx={286} ty={192} text="Fill handle: drag the small square down" />
      <T x={20} y={276} s="Order of operations: brackets first, then × and ÷, then + and −." size={12} bold />
      <T x={20} y={298} s="=2+3*4 gives 14, but =(2+3)*4 gives 20." size={12} />
      <T x={20} y={320} s="Every formula starts with =. Press F4 while typing a reference to add the $ signs." size={11.5} fill={C.muted} />
    </Svg>
  ),
  functions: () => (
    <Svg w={640} h={330} label="Excel functions: the AutoSum menu lists Sum, Average, Count Numbers, Max and Min. Below the marks in B2 to B6, rows 7 to 11 show =SUM(B2:B6) = 400, =AVERAGE(B2:B6) = 80, =MAX(B2:B6) = 95, =MIN(B2:B6) = 62 and =COUNT(B2:B6) = 5.">
      <rect x={10} y={10} width={150} height={146} rx={8} fill={C.surface} stroke={C.ink} />
      <T x={22} y={30} s="Σ AutoSum ▾" size={12} bold />
      {["Σ  Sum", "Average", "Count Numbers", "Max", "Min", "More Functions…"].map((n, i) => <g key={n}>{i === 0 && <rect x={16} y={38} width={138} height={20} rx={4} fill={C.brandSoft} />}<T x={24} y={52 + i * 18} s={n} size={11} /></g>)}
      <Grid x={180} y={10} cols={["A", "B"]} widths={[170, 150]} rowH={21}
        cells={[["Student", "Marks"], ["Asha", "78"], ["Rohan", "95"], ["Meera", "88"], ["Kabir", "62"], ["Tara", "77"], ["Total =SUM(B2:B6)", "400"], ["Average =AVERAGE(B2:B6)", "80"], ["Highest =MAX(B2:B6)", "95"], ["Lowest =MIN(B2:B6)", "62"], ["How many =COUNT(B2:B6)", "5"]]} bold={[0, 6, 7, 8, 9, 10]} />
      <rect x={210} y={154} width={320} height={106} fill="none" stroke={C.brand} strokeWidth={2} />
      <T x={20} y={190} s="B2:B6 is a range:" size={11.5} bold fill={C.brand} />
      <T x={20} y={208} s="all cells from B2" size={11.5} />
      <T x={20} y={226} s="to B6 (5 cells)." size={11.5} />
      <T x={20} y={262} s="Function = ready-made" size={11.5} bold />
      <T x={20} y={280} s="formula: name, then" size={11.5} />
      <T x={20} y={298} s="the range in brackets." size={11.5} />
    </Svg>
  ),
  chart: () => (
    <Svg w={640} h={330} label="Sort, filter and chart in Excel: the column headings have filter arrows; the Marks column is sorted largest to smallest. A column chart titled Test Marks shows one bar per student, with the marks axis on the left and names along the bottom.">
      <Grid x={10} y={10} cols={["A", "B"]} widths={[110, 90]} rowH={22}
        cells={[["Name   ▾", "Marks ▾"], ["Rohan", "95"], ["Meera", "88"], ["Asha", "78"], ["Tara", "77"], ["Kabir", "62"]]} />
      <rect x={216} y={34} width={90} height={92} rx={6} fill={C.surface} stroke={C.ink} />
      {["↓ Largest to", "   Smallest", "↑ Smallest to", "   Largest", "☑ Filter…"].map((n, i) => <T key={n} x={222} y={50 + i * 17} s={n} size={10} bold={i < 2} />)}
      <T x={20} y={180} s="Sort: puts rows in order." size={11.5} bold />
      <T x={20} y={198} s="Filter: shows only the rows" size={11.5} bold />
      <T x={20} y={216} s="you want (e.g. Marks > 80)" size={11.5} />
      <T x={20} y={234} s="and hides the others." size={11.5} />
      <T x={20} y={270} s="Insert → Charts →" size={11.5} fill={C.muted} />
      <T x={20} y={288} s="Column / Bar / Line / Pie" size={11.5} fill={C.muted} />
      <rect x={316} y={10} width={314} height={300} rx={6} fill="#ffffff" stroke={C.line} />
      <text x={465} y={36} textAnchor="middle" fontSize={14} fontWeight={700} fill="#141a2b">Test Marks</text>
      {[0, 25, 50, 75, 100].map((v, i) => <g key={v}><line x1={350} y1={260 - i * 50} x2={615} y2={260 - i * 50} stroke="#e9ecef" /><text x={342} y={264 - i * 50} textAnchor="end" fontSize={10} fill="#495057">{v}</text></g>)}
      {[["Rohan", 95], ["Meera", 88], ["Asha", 78], ["Tara", 77], ["Kabir", 62]].map(([n, v], i) => <g key={n as string}>
        <rect x={362 + i * 50} y={260 - (v as number) * 2} width={32} height={(v as number) * 2} fill={APP.excel} />
        <text x={378 + i * 50} y={254 - (v as number) * 2} textAnchor="middle" fontSize={10} fill="#141a2b">{v}</text>
        <text x={378 + i * 50} y={278} textAnchor="middle" fontSize={10.5} fill="#141a2b">{n}</text>
      </g>)}
      <text x={318} y={160} fontSize={10} fill="#495057" transform="rotate(-90 318 160)" textAnchor="middle">Marks</text>
      <text x={482} y={300} textAnchor="middle" fontSize={10} fill="#495057">Student</text>
      <T x={470} y={56} s="Chart title" size={9.5} fill={C.muted} />
    </Svg>
  ),
};
