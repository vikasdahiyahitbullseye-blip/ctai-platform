// Screen pictures for the Operating systems module (Windows 11). Simplified and labelled for teaching.
import React from "react";
import { Badge, C, Note, SettingsNav, Svg, T, Tag, Win } from "./screenKit";

/** A File Explorer window: address bar, a search box and the navigation pane. Content goes to the right (x ≥ x + 160). */
function Explorer({ x, y, w, h, title, path, search = "Search", children }: { x: number; y: number; w: number; h: number; title: string; path: string; search?: string; children?: React.ReactNode }) {
  return (
    <Win x={x} y={y} w={w} h={h} title={title} icon="📁">
      <rect x={x + 10} y={y + 36} width={w - 190} height={24} rx={5} fill={C.surface2} />
      <T x={x + 20} y={y + 52} s={`←  →  ↑   ${path}`} size={11.5} />
      <rect x={x + w - 172} y={y + 36} width={162} height={24} rx={5} fill={C.surface2} stroke={search === "Search" ? "none" : C.brand} />
      <T x={x + w - 162} y={y + 52} s={`🔍 ${search}`} size={11.5} fill={search === "Search" ? C.muted : C.ink} />
      <rect x={x + 10} y={y + 68} width={140} height={h - 78} rx={5} fill={C.surface2} />
      {["Home", "Desktop", "Documents", "Pictures", "This PC"].map((n, i) => <T key={n} x={x + 20} y={y + 90 + i * 24} s={n} size={11.5} />)}
      {children}
    </Win>
  );
}

/** A row of files in Details view. */
function Rows({ x, y, cols, rows, widths, sel }: { x: number; y: number; cols: string[]; rows: string[][]; widths: number[]; sel?: number }) {
  const at = (k: number) => x + widths.slice(0, k).reduce((a, b) => a + b, 0);
  return (
    <g>
      {cols.map((c, k) => <T key={c} x={at(k) + 6} y={y} s={c} size={11} fill={C.muted} />)}
      <line x1={x} y1={y + 6} x2={at(cols.length)} y2={y + 6} stroke={C.line} />
      {rows.map((r, i) => <g key={i}>
        {i === sel && <rect x={x} y={y + 12 + i * 24} width={at(cols.length) - x} height={22} rx={4} fill={C.brandSoft} stroke={C.brand} />}
        {r.map((c, k) => <T key={k} x={at(k) + 6} y={y + 27 + i * 24} s={c} size={11.5} />)}
      </g>)}
    </g>
  );
}

const key = (x: number, y: number, w: number, label: string, fill: string, h = 26) => (
  <g key={`${x},${y}`}>
    <rect x={x} y={y} width={w} height={h} rx={4} fill={fill} stroke={C.ink} strokeWidth={0.8} />
    <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={label.length > 5 ? 8.5 : label.length > 2 ? 7.5 : 10} fill={C.ink}>{label}</text>
  </g>
);

export const OS_SCREENS = {
  startMenu: () => (
    <Svg w={640} h={400} label="The Windows 11 Start menu: a search box at the top, pinned apps in a grid with an All button, recommended files, and at the bottom your name and the power button. The power menu is open with Sleep, Shut down and Restart.">
      <rect x={120} y={10} width={400} height={340} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <rect x={140} y={26} width={360} height={28} rx={14} fill={C.surface2} />
      <T x={156} y={45} s="🔍 Search for apps, settings and documents" size={11.5} fill={C.muted} />
      <T x={146} y={80} s="Pinned" bold />
      <rect x={440} y={67} width={60} height={20} rx={5} fill={C.surface2} /><T x={470} y={81} s="All  ›" size={11} anchor="middle" />
      {[["🌐", "Edge"], ["📝", "Word"], ["📊", "Excel"], ["🎨", "Paint"], ["🧮", "Calculator"], ["🗒️", "Notepad"], ["📁", "File Explorer"], ["⚙️", "Settings"], ["📷", "Camera"], ["🕐", "Clock"], ["🛍️", "Store"], ["🖼️", "Photos"]].map(([ic, n], i) => <g key={n}>
        <text x={170 + (i % 6) * 58} y={114 + Math.floor(i / 6) * 58} textAnchor="middle" fontSize={20}>{ic}</text>
        <T x={170 + (i % 6) * 58} y={132 + Math.floor(i / 6) * 58} s={n} size={9.5} anchor="middle" />
      </g>)}
      <T x={146} y={224} s="Recommended" bold />
      {[["📄", "Science project.docx", "Yesterday"], ["🖼️", "Diwali card.png", "2 days ago"]].map(([ic, n, d], i) => <g key={n}>
        <text x={150} y={252 + i * 30} fontSize={14}>{ic}</text><T x={172} y={250 + i * 30} s={n} size={11.5} /><T x={172} y={263 + i * 30} s={d} size={9.5} fill={C.muted} />
      </g>)}
      <line x1={121} y1={306} x2={519} y2={306} stroke={C.line} />
      <circle cx={152} cy={328} r={12} fill={C.brandSoft} /><T x={152} y={332} s="A" size={11} bold anchor="middle" />
      <T x={172} y={332} s="Asha" size={12} />
      <circle cx={490} cy={328} r={13} fill={C.brandSoft} stroke={C.brand} strokeWidth={1.5} /><T x={490} y={333} s="⏻" size={14} anchor="middle" />
      <rect x={530} y={226} width={104} height={90} rx={8} fill={C.surface} stroke={C.ink} />
      {["🌙 Sleep", "⏻ Shut down", "↻ Restart"].map((n, i) => <g key={n}>
        {i === 1 && <rect x={536} y={258} width={92} height={24} rx={5} fill={C.brandSoft} />}
        <T x={544} y={250 + i * 28} s={n} size={11.5} bold={i === 1} />
      </g>)}
      <line x1={504} y1={324} x2={530} y2={300} stroke={C.muted} strokeDasharray="3 3" />
      <rect x={0} y={356} width={640} height={36} rx={4} fill={C.surface2} stroke={C.line} />
      <rect x={298} y={364} width={20} height={20} rx={4} fill={C.brand} />
      <Tag x={20} y={40} tx={138} ty={40} text="Search box" />
      <Tag x={20} y={100} tx={140} ty={110} text="Pinned apps" />
      <Tag x={612} y={78} tx={503} ty={78} text="All apps" anchor="end" />
      <Tag x={20} y={340} tx={292} ty={374} text="Start button" />
      <Tag x={590} y={345} tx={505} ty={330} text="Power button" anchor="middle" />
    </Svg>
  ),
  mouse: () => (
    <Svg w={560} h={300} label="A mouse seen from above: the left button for click, double-click and drag; the right button for the shortcut menu; and the scroll wheel between them for moving up and down a page.">
      <path d="M200 60 Q280 20 360 60 L370 220 Q280 300 190 220 Z" fill={C.surface2} stroke={C.ink} strokeWidth={2} />
      <path d="M200 60 Q240 40 278 38 L278 140 L196 140 Z" fill={C.brandSoft} stroke={C.ink} strokeWidth={1.5} />
      <path d="M282 38 Q320 40 360 60 L364 140 L282 140 Z" fill={C.accentSoft} stroke={C.ink} strokeWidth={1.5} />
      <rect x={270} y={62} width={20} height={44} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <line x1={274} y1={76} x2={286} y2={76} stroke={C.muted} /><line x1={274} y1={84} x2={286} y2={84} stroke={C.muted} /><line x1={274} y1={92} x2={286} y2={92} stroke={C.muted} />
      <path d="M280 10 Q282 0 300 0" fill="none" stroke={C.ink} strokeWidth={2} />
      <T x={20} y={60} s="Left button" size={14} bold fill={C.brand} />
      {["Click: select", "Double-click: open", "Drag: hold and move"].map((s, i) => <T key={s} x={20} y={82 + i * 20} s={s} />)}
      <line x1={120} y1={110} x2={225} y2={110} stroke={C.brand} strokeWidth={1.8} markerEnd="url(#cs-arrow)" />
      <T x={400} y={60} s="Right button" size={14} bold fill={C.accent} />
      {["Right-click: opens the", "shortcut menu"].map((s, i) => <T key={s} x={400} y={82 + i * 20} s={s} />)}
      <line x1={396} y1={104} x2={340} y2={110} stroke={C.accent} strokeWidth={1.8} markerEnd="url(#cs-arrow)" />
      <T x={400} y={190} s="Scroll wheel" size={14} bold />
      {["Roll it to move up or", "down a long page"].map((s, i) => <T key={s} x={400} y={212 + i * 20} s={s} />)}
      <line x1={396} y1={186} x2={292} y2={90} stroke={C.muted} strokeWidth={1.8} markerEnd="url(#cs-arrow)" />
      <T x={280} y={290} s="Rest your palm on the body; index finger on the left button." size={12} anchor="middle" fill={C.muted} />
    </Svg>
  ),
  keyboard: () => {
    const fn = C.accentSoft, alpha = C.surface, sp = C.brandSoft, nav = C.goodSoft, numpad = C.warnSoft;
    const rows: [number, number, string, string][][] = [
      [[0, 30, "Esc", sp], ...Array.from({ length: 12 }, (_, i) => [46 + i * 31 + (i > 3 ? 8 : 0) + (i > 7 ? 8 : 0), 27, `F${i + 1}`, fn] as [number, number, string, string])],
      [...["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="].map((k, i) => [i * 30, 28, k, alpha] as [number, number, string, string]), [390, 58, "Backspace", sp]],
      [[0, 44, "Tab", sp], ...["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]"].map((k, i) => [46 + i * 30, 28, k, alpha] as [number, number, string, string]), [406, 42, "\\", alpha]],
      [[0, 52, "Caps Lock", sp], ...["A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'"].map((k, i) => [54 + i * 30, 28, k, alpha] as [number, number, string, string]), [384, 64, "Enter", sp]],
      [[0, 68, "Shift", sp], ...["Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"].map((k, i) => [70 + i * 30, 28, k, alpha] as [number, number, string, string]), [370, 78, "Shift", sp]],
      [[0, 40, "Ctrl", sp], [42, 34, "⊞", sp], [78, 36, "Alt", sp], [116, 210, "Space bar", sp], [328, 36, "Alt", sp], [366, 40, "Ctrl", sp]],
    ];
    return (
      <Svg w={640} h={330} label="A keyboard: function keys F1 to F12 along the top, the number row, alphabet (typing) keys, special keys such as Esc, Tab, Caps Lock, Shift, Ctrl, the Windows key, Alt, the space bar, Enter and Backspace, the arrow keys, and the numeric keypad on the right.">
        <rect x={6} y={6} width={628} height={232} rx={10} fill={C.surface2} stroke={C.ink} strokeWidth={1.5} />
        {rows.map((r, j) => r.map(([x, w, l, f]) => key(16 + x, 16 + j * 34 + (j > 0 ? 6 : 0), w, l, f)))}
        {[[0, 1, "↑"], [-1, 2, "←"], [0, 2, "↓"], [1, 2, "→"]].map(([dx, dy, l]) => key(498 + (dx as number) * 30, 158 + ((dy as number) - 1) * 32, 28, l as string, nav))}
        {["Num", "/", "*", "-", "7", "8", "9", "+", "4", "5", "6", "", "1", "2", "3", "Ent", "0", "0", ".", ""].map((l, i) => l === "" ? null : key(552 + (i % 4) * 19, 56 + Math.floor(i / 4) * 34, 18, l, numpad))}
        {[["Function keys", fn], ["Typing keys", alpha], ["Special keys", sp], ["Arrow keys", nav], ["Numeric keypad", numpad]].map(([n, f], i) => <g key={n}>
          <rect x={20 + i * 124} y={258} width={18} height={18} rx={4} fill={f} stroke={C.ink} strokeWidth={0.8} />          <T x={44 + i * 124} y={272} s={n} size={12} />
        </g>)}
        <T x={320} y={310} s="Shift + letter → capital letter · Caps Lock → all capitals · Backspace deletes to the left · Enter starts a new line" size={11} anchor="middle" fill={C.muted} />
      </Svg>
    );
  },
  altTab: () => (
    <Svg w={640} h={260} label="The Alt + Tab switcher: the screen dims and shows a thumbnail of every open window in a row (Notepad, Paint, Calculator). Paint is highlighted; letting go of Alt switches to it.">
      <rect x={10} y={10} width={620} height={200} rx={8} fill={C.ink} opacity={0.12} />
      <rect x={60} y={40} width={520} height={140} rx={10} fill={C.surface} stroke={C.ink} />
      {[["🗒️", "Notepad"], ["🎨", "Paint"], ["🧮", "Calculator"]].map(([ic, n], i) => <g key={n}>
        <rect x={82 + i * 166} y={56} width={142} height={108} rx={8} fill={i === 1 ? C.brandSoft : C.surface2} stroke={i === 1 ? C.brand : C.line} strokeWidth={i === 1 ? 3 : 1} />
        <text x={94 + i * 166} y={76} fontSize={12}>{ic}</text><T x={112 + i * 166} y={75} s={n} size={11.5} bold={i === 1} />
        <rect x={94 + i * 166} y={86} width={118} height={66} rx={4} fill={C.surface} stroke={C.line} />
      </g>)}
      <T x={320} y={236} s="Hold Alt, tap Tab to move to the next window, then let go of Alt to switch to it." size={12.5} anchor="middle" bold />
      <T x={320} y={254} s="Windows key + Tab opens Task View, which shows the same windows bigger." size={11.5} anchor="middle" fill={C.muted} />
    </Svg>
  ),
  snap: () => (
    <Svg w={640} h={300} label="Snap layouts: pointing at a window's Maximise button shows layout choices (two halves, two thirds, three columns, four quarters). Choosing the left half puts the window on the left; the other half then shows the other open windows to fill it.">
      <Win x={10} y={10} w={300} h={170} title="Notepad" icon="🗒️" />
      <rect x={232} y={13} width={22} height={22} rx={4} fill={C.brandSoft} stroke={C.brand} />
      <rect x={130} y={44} width={176} height={96} rx={8} fill={C.surface} stroke={C.ink} />
      {[[[0, 0, 36, 34], [38, 0, 36, 34]], [[0, 0, 48, 34], [50, 0, 24, 34]], [[0, 0, 23, 34], [25, 0, 24, 34], [51, 0, 23, 34]], [[0, 0, 36, 16], [38, 0, 36, 16], [0, 18, 36, 16], [38, 18, 36, 16]]].map((lay, i) => <g key={i}>
        {lay.map(([x, y, w, h], k) => <rect key={k} x={142 + (i % 2) * 82 + x} y={52 + Math.floor(i / 2) * 44 + y} width={w} height={h} rx={3} fill={i === 0 && k === 0 ? C.brand : C.surface2} stroke={C.line} />)}
      </g>)}
      <Tag x={20} y={210} tx={150} ty={70} text="Point at Maximise, pick a zone" />
      <rect x={340} y={10} width={290} height={180} rx={8} fill={C.surface2} stroke={C.ink} strokeWidth={1.5} />
      <rect x={346} y={16} width={136} height={168} rx={6} fill={C.surface} stroke={C.brand} strokeWidth={2} />
      <T x={414} y={40} s="🗒️ Notepad" size={11} anchor="middle" bold />
      <T x={414} y={100} s="left half" size={11} anchor="middle" fill={C.muted} />
      <rect x={488} y={16} width={136} height={168} rx={6} fill={C.surface} stroke={C.line} />
      <T x={556} y={40} s="Choose a window:" size={10.5} anchor="middle" fill={C.muted} />
      {["🌐 Edge", "🎨 Paint"].map((n, i) => <g key={n}><rect x={500} y={54 + i * 58} width={112} height={48} rx={5} fill={C.surface2} stroke={i === 0 ? C.brand : C.line} /><T x={556} y={82 + i * 58} s={n} size={11} anchor="middle" /></g>)}
      <T x={485} y={222} s="Keyboard: Windows key + ← or → snaps the" size={12} anchor="middle" />
      <T x={485} y={240} s="active window to the left or right half." size={12} anchor="middle" />
      <T x={320} y={286} s="Two apps side by side: read on one side, write notes on the other." size={12} anchor="middle" fill={C.muted} />
    </Svg>
  ),
  personalise: () => (
    <Svg w={640} h={340} label="Settings, Personalisation: a preview of the desktop at the top, then Background (Picture, with a choice of photos), Colours (light or dark mode and accent colour), Themes, Lock screen, Start and Taskbar.">
      <Win x={10} y={10} w={620} h={300} title="Settings" icon="⚙️">
        <SettingsNav x={22} y={64} active="Personalisation" />
        <T x={190} y={62} s="Personalisation" size={17} bold />
        <rect x={190} y={74} width={160} height={92} rx={6} fill={C.brandSoft} stroke={C.ink} />
        <rect x={196} y={152} width={148} height={10} rx={2} fill={C.surface} />
        <rect x={214} y={88} width={64} height={40} rx={3} fill={C.surface} stroke={C.line} />
        <T x={364} y={92} s="Select a theme to apply" size={11} fill={C.muted} />
        {[C.brandSoft, C.accentSoft, C.goodSoft, C.ink].map((f, i) => <rect key={i} x={364 + i * 62} y={102} width={56} height={40} rx={5} fill={f} stroke={i === 0 ? C.brand : C.line} strokeWidth={i === 0 ? 2.5 : 1} />)}
        {[["🖼️", "Background", "Picture, solid colour or slideshow"], ["🎨", "Colours", "Light or dark mode, accent colour"], ["🖌️", "Themes", "Background, colours, sounds together"], ["🔒", "Lock screen", "Picture shown before you sign in"], ["▦", "Taskbar", "Taskbar items and alignment"]].map(([ic, n, d], i) => <g key={n}>
          <rect x={190} y={176 + i * 25} width={425} height={22} rx={5} fill={i === 0 ? C.brandSoft : C.surface2} />
          <text x={200} y={192 + i * 25} fontSize={12}>{ic}</text><T x={222} y={192 + i * 25} s={n} size={11.5} bold /><T x={330} y={192 + i * 25} s={d} size={11} fill={C.muted} /><T x={604} y={192 + i * 25} s="›" anchor="end" />
        </g>)}
      </Win>
      <Note x={320} y={330} s="Click Background to change the desktop picture; Colours for light or dark mode." />
    </Svg>
  ),
  saveAs: () => (
    <Svg w={640} h={320} label="The Save As box: the address bar shows This PC, Documents, Class Work; folders are listed; at the bottom you type the File name and choose Save as type, then click Save.">
      <Win x={10} y={10} w={620} h={290} title="Save As" icon="💾">
        <rect x={20} y={46} width={420} height={24} rx={5} fill={C.surface2} />
        <T x={30} y={62} s="←  →  ↑    This PC  ›  Documents  ›  Class Work" size={11.5} />
        <rect x={450} y={46} width={170} height={24} rx={5} fill={C.surface2} /><T x={460} y={62} s="🔍 Search Class Work" size={11} fill={C.muted} />
        <rect x={20} y={78} width={130} height={140} rx={5} fill={C.surface2} />
        {["Desktop", "Documents", "Pictures", "This PC"].map((n, i) => <T key={n} x={30} y={100 + i * 24} s={`📁 ${n}`} size={11.5} bold={n === "Documents"} />)}
        {[["📁", "English"], ["📁", "Maths"], ["📄", "Poem.txt"]].map(([ic, n], i) => <g key={n}><text x={168} y={100 + i * 24} fontSize={12}>{ic}</text><T x={190} y={100 + i * 24} s={n} size={11.5} /></g>)}
        <T x={30} y={244} s="File name:" size={11.5} /><rect x={120} y={230} width={360} height={22} rx={4} fill={C.surface} stroke={C.brand} strokeWidth={2} /><T x={128} y={245} s="My story|" size={12} />
        <T x={30} y={274} s="Save as type:" size={11.5} /><rect x={120} y={260} width={360} height={22} rx={4} fill={C.surface} stroke={C.line} /><T x={128} y={275} s="Text documents (*.txt)  ▾" size={11.5} />
        <rect x={496} y={244} width={58} height={26} rx={5} fill={C.brand} /><T x={525} y={261} s="Save" size={12} anchor="middle" bold fill="#ffffff" />
        <rect x={562} y={244} width={58} height={26} rx={5} fill={C.surface2} stroke={C.line} /><T x={591} y={261} s="Cancel" size={12} anchor="middle" />
      </Win>
      <Badge x={446} y={68} n={1} /><Badge x={108} y={241} n={2} /><Badge x={525} y={283} n={3} />
      <Note x={320} y={318} s="1 Choose the folder   ·   2 Type the file name   ·   3 Click Save" />
    </Svg>
  ),
  recycleBin: () => (
    <Svg w={640} h={300} label="The Recycle Bin window: deleted files are listed with their original location and the date deleted. One file is selected, and the toolbar shows Restore the selected items and Empty Recycle Bin.">
      <Win x={10} y={10} w={620} h={270} title="Recycle Bin" icon="🗑️">
        <rect x={20} y={44} width={600} height={30} rx={5} fill={C.surface2} />
        <rect x={28} y={48} width={176} height={22} rx={4} fill={C.goodSoft} stroke={C.good} /><T x={36} y={63} s="↩ Restore the selected items" size={11} bold />
        <rect x={214} y={48} width={140} height={22} rx={4} fill={C.warnSoft} stroke={C.warn} /><T x={222} y={63} s="🗑 Empty Recycle Bin" size={11} bold />
        <Rows x={24} y={100} cols={["Name", "Original location", "Date deleted", "Size"]} widths={[170, 220, 130, 70]} sel={1}
          rows={[["📄 old notes.txt", "C:\\Users\\Asha\\Documents", "12-08-2026 10:15", "2 KB"], ["🖼️ Holi photo.jpg", "C:\\Users\\Asha\\Pictures", "13-08-2026 09:02", "3.1 MB"], ["📄 test.txt", "C:\\Users\\Asha\\Documents", "13-08-2026 11:40", "1 KB"], ["📁 Draft", "C:\\Users\\Asha\\Desktop", "14-08-2026 14:25", "—"]]} />
        <T x={24} y={262} s="Files deleted from a pen drive, or with Shift + Delete, skip the Recycle Bin and cannot be restored from here." size={11} fill={C.warn} bold />
      </Win>
      <Note x={320} y={296} s="Select a file, then Restore: it goes back to its original folder." />
    </Svg>
  ),
  contextMenu: () => (
    <Svg w={640} h={320} label="Right-clicking a file in File Explorer opens the shortcut menu. Icons along the top are Cut, Copy, Rename, Share and Delete; below are Open, Open with, Compress to ZIP file, Copy as path and Properties. Ctrl + X cuts, Ctrl + C copies, Ctrl + V pastes.">
      <Explorer x={10} y={10} w={620} h={290} title="Documents" path="This PC › Documents">
        {[["📁", "Class Work"], ["📄", "Poem.txt"], ["📊", "Marks.xlsx"]].map(([ic, n], i) => <g key={n}>
          {i === 1 && <rect x={176} y={82 + i * 26} width={130} height={22} rx={4} fill={C.brandSoft} stroke={C.brand} />}
          <text x={184} y={98 + i * 26} fontSize={12}>{ic}</text><T x={206} y={98 + i * 26} s={n} size={11.5} />
        </g>)}
        <rect x={290} y={118} width={210} height={168} rx={8} fill={C.surface} stroke={C.ink} />
        {["✂️", "📋", "✏️", "↗", "🗑️"].map((s, i) => <g key={s}><rect x={300 + i * 39} y={126} width={32} height={26} rx={5} fill={C.surface2} /><text x={316 + i * 39} y={144} textAnchor="middle" fontSize={13}>{s}</text></g>)}
        {["Open", "Open with  ›", "Compress to ZIP file", "Copy as path", "Properties", "Show more options"].map((n, i) => <T key={n} x={306} y={176 + i * 19} s={n} size={11.5} />)}
      </Explorer>
      <T x={520} y={140} s="Cut (Ctrl + X)" size={11.5} bold fill={C.brand} />
      <T x={520} y={160} s="Copy (Ctrl + C)" size={11.5} bold fill={C.brand} />
      <T x={520} y={180} s="Rename (F2)" size={11.5} bold fill={C.brand} />
      <T x={520} y={200} s="Delete (Del)" size={11.5} bold fill={C.brand} />
      <T x={520} y={230} s="Paste: Ctrl + V" size={11.5} bold />
      <T x={520} y={248} s="in the new folder" size={11.5} />
      <Note x={320} y={316} s="Top row of the menu: Cut, Copy, Rename, Share, Delete" />
    </Svg>
  ),
  searchSort: () => (
    <Svg w={640} h={300} label="File Explorer search and sort: 'treasure' is typed in the search box at the top right and matching files are listed in Details view with Name, Date modified, Type and Size. The Sort menu offers Name, Date modified, Type and Size, with Ascending or Descending.">
      <Explorer x={10} y={10} w={620} h={270} title="Search results in Documents" path="This PC › Documents" search="treasure">
        <rect x={170} y={68} width={450} height={26} rx={4} fill={C.surface2} />
        <T x={180} y={85} s="⇅ Sort ▾      ☰ View ▾      Details" size={11.5} />
        <Rows x={170} y={114} cols={["Name", "Date modified", "Type", "Size"]} widths={[150, 130, 100, 70]}
          rows={[["treasure.txt", "10-08-2026 08:10", "Text Document", "1 KB"], ["treasure map.png", "09-08-2026 17:45", "PNG File", "420 KB"], ["Treasure hunt.docx", "02-08-2026 12:30", "Word document", "18 KB"]]} />
        <rect x={180} y={196} width={160} height={78} rx={6} fill={C.surface} stroke={C.ink} />
        {["✓ Name", "  Date modified", "  Type", "  Size"].map((n, i) => <T key={n} x={190} y={212 + i * 18} s={n} size={11} bold={i === 0} />)}
        <T x={352} y={212} s="Ascending (A → Z, oldest → newest)" size={11} />
        <T x={352} y={230} s="Descending (Z → A, newest → oldest)" size={11} />
      </Explorer>
      <Note x={320} y={296} s="Type part of the name in the search box; sort the results by any column." />
    </Svg>
  ),
  extensions: () => (
    <Svg w={640} h={318} label="In File Explorer, View, Show, File name extensions is ticked, so every file name ends with its extension: story.docx, marks.xlsx, slides.pptx, photo.jpg, song.mp3, notes.txt, page.html and setup.exe, with the program that opens each.">
      <Explorer x={10} y={10} w={620} h={280} title="Class Work" path="This PC › Documents › Class Work">
        <rect x={420} y={66} width={200} height={50} rx={6} fill={C.surface} stroke={C.ink} />
        <T x={430} y={84} s="View › Show ›" size={11} fill={C.muted} />
        <rect x={428} y={92} width={184} height={20} rx={4} fill={C.brandSoft} /><T x={436} y={106} s="✓ File name extensions" size={11.5} bold />
        <Rows x={170} y={136} cols={["Name", "Opens with"]} widths={[150, 150]}
          rows={[["story.docx", "Word"], ["marks.xlsx", "Excel"], ["slides.pptx", "PowerPoint"], ["photo.jpg", "Photos"], ["song.mp3", "Media Player"], ["notes.txt", "Notepad"]]} />
        <T x={480} y={164} s="page.html → browser" size={11.5} />
        <T x={480} y={188} s="setup.exe → a program" size={11.5} />
        <T x={480} y={212} s="music.wav, video.mp4" size={11.5} />
        <T x={480} y={236} s="report.pdf → PDF reader" size={11.5} />
      </Explorer>
      <Note x={320} y={310} s="The extension is the part after the dot: it tells Windows which app opens the file." />
    </Svg>
  ),
  processes: () => (
    <Svg w={640} h={300} label="Task Manager, Processes page: Apps are listed with their CPU and Memory use. Notepad is selected and shows Not responding; the End task button at the top right closes it.">
      <Win x={10} y={10} w={620} h={270} title="Task Manager" icon="📊">
        <rect x={11} y={39} width={44} height={240} fill={C.surface2} />
        {["☰", "▦", "📈", "⟳", "👥"].map((s, i) => <text key={s} x={33} y={66 + i * 34} textAnchor="middle" fontSize={14} fill={C.ink}>{s}</text>)}
        <rect x={20} y={78} width={3} height={22} rx={1.5} fill={C.brand} />
        <T x={70} y={62} s="Processes" size={16} bold />
        <rect x={512} y={46} width={104} height={26} rx={5} fill={C.brand} /><T x={564} y={63} s="⊘ End task" size={12} bold anchor="middle" fill="#ffffff" />
        <Rows x={66} y={96} cols={["Name", "Status", "CPU", "Memory"]} widths={[200, 140, 80, 100]} sel={2}
          rows={[["Apps (3)", "", "", ""], ["🌐 Microsoft Edge", "", "12%", "350 MB"], ["🗒️ Notepad", "Not responding", "0%", "20 MB"], ["🎨 Paint", "", "1%", "60 MB"], ["Background processes (84)", "", "", ""], ["Windows Security", "", "0.2%", "18 MB"]]} />
      </Win>
      <Note x={320} y={298} s="Select the app that is not responding, then click End task." />
    </Svg>
  ),
  cmd: () => (
    <Svg w={640} h={290} label="Command Prompt, a character user interface: the prompt C:\Users\Asha> waits for a typed command. dir lists the files and folders, mkdir Projects makes a folder, and cd Projects moves into it.">
      <rect x={10} y={10} width={620} height={250} rx={8} fill="#0c0c0c" stroke={C.ink} strokeWidth={1.5} />
      <rect x={11} y={11} width={618} height={26} rx={8} fill="#2b2b2b" />
      <text x={24} y={29} fontSize={12} fill="#f2f2f2">C:\WINDOWS\system32\cmd.exe</text>
      {[["C:\\Users\\Asha>", "dir"], ["", " Directory of C:\\Users\\Asha"], ["", "10-08-2026  08:10    <DIR>          Documents"], ["", "10-08-2026  08:12    <DIR>          Pictures"], ["", "11-08-2026  09:30             1,204 notes.txt"], ["C:\\Users\\Asha>", "mkdir Projects"], ["C:\\Users\\Asha>", "cd Projects"], ["C:\\Users\\Asha\\Projects>", "_"]].map(([p, c], i) => (
        <text key={i} x={24} y={62 + i * 24} fontSize={12.5} fontFamily="Consolas, 'Courier New', monospace" fill="#cccccc">{p}{p ? <tspan fill="#ffd866" fontWeight={700}>{c}</tspan> : c}</text>
      ))}
      <T x={320} y={282} s="CUI: you type commands. GUI: you click icons, windows and menus." size={12.5} anchor="middle" bold />
    </Svg>
  ),
  winSecurity: () => (
    <Svg w={640} h={320} label="Windows Security, Virus and threat protection: the shield shows No current threats and the time of the last scan; the Quick scan button starts a scan; Protection updates says security intelligence is up to date.">
      <Win x={10} y={10} w={620} h={300} title="Windows Security" icon="🛡️">
        {["Home", "Virus & threat protection", "Account protection", "Firewall & network protection", "App & browser control", "Device security"].map((n, i) => <g key={n}>
          {i === 1 && <rect x={18} y={56 + i * 28} width={186} height={24} rx={5} fill={C.brandSoft} />}
          <T x={28} y={72 + i * 28} s={n} size={11.5} bold={i === 1} />
        </g>)}
        <circle cx={250} cy={76} r={20} fill={C.goodSoft} stroke={C.good} strokeWidth={2} /><T x={250} y={82} s="✓" size={18} bold anchor="middle" fill={C.good} />
        <T x={280} y={74} s="Virus & threat protection" size={16} bold />
        <T x={280} y={92} s="Protection for your device against threats." size={11} fill={C.muted} />
        <rect x={230} y={110} width={385} height={96} rx={8} fill={C.surface2} />
        <T x={244} y={132} s="Current threats" bold />
        <T x={244} y={152} s="No current threats." size={11.5} />
        <T x={244} y={170} s="Last scan: today, 09:41 (quick scan) · 0 threats found" size={11} fill={C.muted} />
        <rect x={244} y={178} width={86} height={22} rx={5} fill={C.brand} /><T x={287} y={193} s="Quick scan" size={11.5} bold anchor="middle" fill="#ffffff" />
        <T x={344} y={193} s="Scan options  ·  Protection history" size={11} fill={C.brand} />
        <rect x={230} y={216} width={385} height={70} rx={8} fill={C.surface2} />
        <T x={244} y={238} s="Virus & threat protection updates" bold />
        <T x={244} y={258} s="Security intelligence is up to date." size={11.5} fill={C.good} />
        <T x={244} y={276} s="Check for updates" size={11} fill={C.brand} />
      </Win>
    </Svg>
  ),
};
