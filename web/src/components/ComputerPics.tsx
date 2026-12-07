// Diagrams for the Computer module lessons, drawn as SVG in the theme's colours (light and dark).
import React from "react";
import type { PicKey } from "../../prisma/content/computer";
import { SCREENS } from "./ComputerScreens";

const C = { line: "var(--line)", ink: "var(--ink)", muted: "var(--muted)", brand: "var(--brand)", brandSoft: "var(--brand-soft)", accent: "var(--accent)", accentSoft: "var(--accent-soft)", good: "var(--good)", goodSoft: "var(--good-soft)", warn: "var(--warn)", warnSoft: "var(--warn-soft)", surface: "var(--surface)" };

function Box({ x, y, w, h, fill, stroke, label, sub, size = 15 }: { x: number; y: number; w: number; h: number; fill: string; stroke: string; label: string; sub?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke={stroke} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -4 : 5)} textAnchor="middle" fontSize={size} fontWeight={700} fill={C.ink}>{label}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize={12} fill={C.muted}>{sub}</text>}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.muted} strokeWidth={2.5} markerEnd="url(#cp-arrow)" />;
}

const Defs = () => (
  <defs>
    <marker id="cp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill={C.muted} />
    </marker>
  </defs>
);

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="mx-auto h-auto w-full" style={{ maxWidth: w, minWidth: w > 440 ? 440 : undefined }} fontFamily="inherit">
      <Defs />{children}
    </svg>
  );
}

function Tree({ w, root, kids, label }: { w: number; root: [string, string?]; kids: { title: string; items: string[]; tone: "brand" | "accent" | "good" }[]; label: string }) {
  const n = kids.length, kw = (w - 40 - (n - 1) * 20) / n;
  const tone = { brand: [C.brandSoft, C.brand], accent: [C.accentSoft, C.accent], good: [C.goodSoft, C.good] } as const;
  const maxItems = Math.max(...kids.map((k) => k.items.length));
  const h = 150 + maxItems * 22;
  return (
    <Svg w={w} h={h} label={label}>
      <Box x={w / 2 - 110} y={8} w={220} h={46} fill={C.surface} stroke={C.ink} label={root[0]} sub={root[1]} />
      {kids.map((k, i) => {
        const x = 20 + i * (kw + 20);
        return (
          <g key={k.title}>
            <Arrow x1={w / 2} y1={54} x2={x + kw / 2} y2={92} />
            <Box x={x} y={94} w={kw} h={38} fill={tone[k.tone][0]} stroke={tone[k.tone][1]} label={k.title} size={14} />
            {k.items.map((it, j) => <text key={it} x={x + kw / 2} y={154 + j * 22} textAnchor="middle" fontSize={13} fill={C.ink}>{it}</text>)}
          </g>
        );
      })}
    </Svg>
  );
}

const PICS: Record<PicKey, () => React.ReactElement> = {
  ...SCREENS,
  ipo: () => (
    <Svg w={620} h={210} label="Input goes to Process, which goes to Output; Process also saves to and reads from Storage.">
      <Box x={10} y={20} w={160} h={70} fill={C.brandSoft} stroke={C.brand} label="INPUT" sub="keyboard, mouse" />
      <Box x={230} y={20} w={160} h={70} fill={C.accentSoft} stroke={C.accent} label="PROCESS" sub="CPU" />
      <Box x={450} y={20} w={160} h={70} fill={C.goodSoft} stroke={C.good} label="OUTPUT" sub="monitor, printer" />
      <Box x={230} y={130} w={160} h={64} fill={C.warnSoft} stroke={C.warn} label="STORAGE" sub="hard disk, SSD" />
      <Arrow x1={170} y1={55} x2={228} y2={55} />
      <Arrow x1={390} y1={55} x2={448} y2={55} />
      <Arrow x1={295} y1={90} x2={295} y2={128} />
      <Arrow x1={325} y1={128} x2={325} y2={92} />
    </Svg>
  ),
  parts: () => (
    <Svg w={560} h={260} label="A desktop computer: monitor, CPU cabinet, keyboard and mouse.">
      <rect x={40} y={20} width={260} height={160} rx={10} fill={C.brandSoft} stroke={C.ink} strokeWidth={3} />
      <rect x={56} y={36} width={228} height={124} rx={4} fill={C.surface} stroke={C.line} strokeWidth={2} />
      <text x={170} y={104} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>Monitor</text>
      <rect x={150} y={180} width={40} height={20} fill={C.ink} /><rect x={115} y={198} width={110} height={8} rx={4} fill={C.ink} />
      <rect x={350} y={20} width={110} height={190} rx={10} fill={C.accentSoft} stroke={C.ink} strokeWidth={3} />
      <circle cx={405} cy={60} r={10} fill={C.good} /><rect x={370} y={90} width={70} height={8} rx={3} fill={C.line} /><rect x={370} y={106} width={70} height={8} rx={3} fill={C.line} />
      <text x={405} y={160} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>CPU</text>
      <text x={405} y={178} textAnchor="middle" fontSize={11} fill={C.muted}>(cabinet)</text>
      <rect x={40} y={218} width={260} height={34} rx={6} fill={C.surface} stroke={C.ink} strokeWidth={2.5} />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={52 + i * 24} y={226} width={18} height={8} rx={2} fill={C.line} />)}
      <text x={170} y={248} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>Keyboard</text>
      <ellipse cx={360} cy={236} rx={22} ry={16} fill={C.surface} stroke={C.ink} strokeWidth={2.5} />
      <line x1={360} y1={220} x2={360} y2={232} stroke={C.ink} strokeWidth={2} />
      <text x={410} y={242} fontSize={13} fontWeight={700} fill={C.ink}>Mouse</text>
    </Svg>
  ),
  io: () => (
    <Svg w={600} h={200} label="Input devices send data into the computer; output devices bring results out.">
      <Box x={10} y={20} w={170} h={160} fill={C.brandSoft} stroke={C.brand} label="" />
      <text x={95} y={46} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.brand}>INPUT</text>
      {["⌨️ Keyboard", "🖱️ Mouse", "🎤 Microphone", "📷 Webcam", "🖨️ Scanner"].map((t, i) => <text key={t} x={30} y={74 + i * 22} fontSize={13} fill={C.ink}>{t}</text>)}
      <Box x={230} y={60} w={140} h={80} fill={C.accentSoft} stroke={C.accent} label="Computer" sub="processes data" />
      <Box x={420} y={20} w={170} h={160} fill={C.goodSoft} stroke={C.good} label="" />
      <text x={505} y={46} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.good}>OUTPUT</text>
      {["🖥️ Monitor", "🖨️ Printer", "🔊 Speakers", "🎧 Headphones", "📽️ Projector"].map((t, i) => <text key={t} x={440} y={74 + i * 22} fontSize={13} fill={C.ink}>{t}</text>)}
      <Arrow x1={180} y1={100} x2={228} y2={100} /><Arrow x1={370} y1={100} x2={418} y2={100} />
    </Svg>
  ),
  softwareTree: () => <Tree w={620} root={["Software"]} label="Software divides into system software and application software."
    kids={[{ title: "System software", tone: "brand", items: ["Operating system", "Utility programs", "Device drivers", "Language translators"] }, { title: "Application software", tone: "accent", items: ["Word processor", "Spreadsheet", "Presentation", "Browser, games"] }]} />,
  memoryTree: () => <Tree w={620} root={["Memory"]} label="Memory divides into primary memory (RAM, ROM, cache) and secondary storage."
    kids={[{ title: "Primary memory", tone: "brand", items: ["RAM (volatile)", "ROM (non-volatile)", "Cache"] }, { title: "Secondary storage", tone: "good", items: ["HDD, SSD", "Pen drive, memory card", "CD, DVD, Blu-ray", "Cloud storage"] }]} />,
  units: () => {
    const u = ["bit", "nibble = 4 bits", "byte = 8 bits", "KB = 1024 bytes", "MB = 1024 KB", "GB = 1024 MB", "TB = 1024 GB", "PB = 1024 TB"];
    return (
      <Svg w={340} h={u.length * 34 + 20} label="Units of memory from bit to petabyte; each step up from byte is 1024 times bigger.">
        {u.map((t, i) => {
          const w = 130 + i * 28;
          return <g key={t}><rect x={(340 - w) / 2} y={10 + i * 34} width={w} height={28} rx={8} fill={i < 3 ? C.brandSoft : C.goodSoft} stroke={i < 3 ? C.brand : C.good} strokeWidth={1.5} />
            <text x={170} y={29 + i * 34} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{t}</text></g>;
        })}
      </Svg>
    );
  },
  generations: () => {
    const g = [["1st", "Vacuum tubes", "1940–56"], ["2nd", "Transistors", "1956–63"], ["3rd", "Integrated circuits", "1964–71"], ["4th", "Microprocessors", "1971–"], ["5th", "Artificial intelligence", "now →"]];
    return (
      <Svg w={640} h={150} label="Five generations of computers: vacuum tubes, transistors, integrated circuits, microprocessors, artificial intelligence.">
        <line x1={20} y1={40} x2={620} y2={40} stroke={C.line} strokeWidth={4} />
        {g.map(([n, t, y], i) => {
          const x = 70 + i * 125;
          return <g key={n}><circle cx={x} cy={40} r={18} fill={C.brand} /><text x={x} y={45} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">{n}</text>
            <text x={x} y={85} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>{t.split(" ")[0]}</text>
            <text x={x} y={102} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>{t.split(" ").slice(1).join(" ")}</text>
            <text x={x} y={125} textAnchor="middle" fontSize={12} fill={C.muted}>{y}</text></g>;
        })}
      </Svg>
    );
  },
  cpu: () => (
    <Svg w={620} h={250} label="Block diagram: input unit to CPU (control unit, ALU, registers) to output unit, with memory connected to the CPU.">
      <Box x={10} y={90} w={120} h={60} fill={C.brandSoft} stroke={C.brand} label="Input unit" size={14} />
      <rect x={170} y={20} width={280} height={150} rx={14} fill={C.surface} stroke={C.ink} strokeWidth={2.5} />
      <text x={310} y={42} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>CPU</text>
      <Box x={190} y={54} w={240} h={40} fill={C.accentSoft} stroke={C.accent} label="Control Unit (CU)" size={14} />
      <Box x={190} y={106} w={115} h={48} fill={C.warnSoft} stroke={C.warn} label="ALU" sub="+ − × ÷  > <" size={14} />
      <Box x={315} y={106} w={115} h={48} fill={C.goodSoft} stroke={C.good} label="Registers" size={14} />
      <Box x={490} y={90} w={120} h={60} fill={C.goodSoft} stroke={C.good} label="Output unit" size={14} />
      <Box x={230} y={196} w={160} h={46} fill={C.brandSoft} stroke={C.brand} label="Memory (RAM)" size={14} />
      <Arrow x1={130} y1={120} x2={168} y2={120} /><Arrow x1={450} y1={120} x2={488} y2={120} />
      <Arrow x1={295} y1={170} x2={295} y2={194} /><Arrow x1={325} y1={194} x2={325} y2={172} />
    </Svg>
  ),
  binary: () => {
    const pv = [8, 4, 2, 1], bits = [1, 1, 0, 1];
    return (
      <Svg w={520} h={170} label="1101 in binary: 8 plus 4 plus 0 plus 1 equals 13.">
        {pv.map((v, i) => (
          <g key={v}>
            <rect x={40 + i * 90} y={10} width={80} height={36} rx={8} fill={C.brandSoft} stroke={C.brand} strokeWidth={1.5} />
            <text x={80 + i * 90} y={34} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>{v}</text>
            <rect x={40 + i * 90} y={54} width={80} height={44} rx={8} fill={bits[i] ? C.goodSoft : C.surface} stroke={bits[i] ? C.good : C.line} strokeWidth={2} />
            <text x={80 + i * 90} y={84} textAnchor="middle" fontSize={22} fontWeight={800} fill={C.ink}>{bits[i]}</text>
          </g>
        ))}
        <text x={210} y={135} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>8 + 4 + 0 + 1 = 13</text>
        <text x={210} y={158} textAnchor="middle" fontSize={13} fill={C.muted}>place values (top) × digits (bottom)</text>
      </Svg>
    );
  },
  ports: () => {
    const p: [string, string, number][] = [["USB-A", "pen drive, mouse", 46], ["USB-C", "phone, charger", 30], ["HDMI", "monitor, projector", 52], ["Ethernet", "network cable", 40], ["Audio", "headphones, mic", 18]];
    return (
      <Svg w={620} h={150} label="Common ports: USB-A, USB-C, HDMI, Ethernet and audio jack.">
        {p.map(([n, use, w], i) => {
          const cx = 62 + i * 124;
          return <g key={n}>
            {n === "Audio" ? <circle cx={cx} cy={40} r={11} fill={C.surface} stroke={C.ink} strokeWidth={3} /> :
              <rect x={cx - w / 2} y={28} width={w} height={n === "Ethernet" ? 30 : n === "USB-C" ? 14 : 22} rx={n === "USB-C" ? 7 : 3} fill={C.surface} stroke={C.ink} strokeWidth={3} />}
            <text x={cx} y={88} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{n}</text>
            <text x={cx} y={108} textAnchor="middle" fontSize={11} fill={C.muted}>{use}</text>
          </g>;
        })}
      </Svg>
    );
  },
  desktop: () => (
    <Svg w={620} h={330} label="The Windows 11 desktop: icons at the top left, the wallpaper, and the taskbar at the bottom with Start, Search, pinned apps and the system tray.">
      <rect x={10} y={10} width={600} height={250} rx={8} fill={C.brandSoft} stroke={C.ink} strokeWidth={2} />
      {[["Recycle Bin", 30], ["This PC", 100], ["My Notes", 170]].map(([n, y]) => <g key={n as string}>
        <rect x={36} y={(y as number)} width={34} height={30} rx={5} fill={C.surface} stroke={C.brand} strokeWidth={2} />
        <text x={53} y={(y as number) + 46} textAnchor="middle" fontSize={12} fill={C.ink}>{n}</text>
      </g>)}
      <text x={390} y={140} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.muted}>Wallpaper (background)</text>
      <rect x={10} y={260} width={600} height={40} rx={6} fill={C.surface} stroke={C.ink} strokeWidth={2} />
      <rect x={228} y={268} width={24} height={24} rx={4} fill={C.brand} />
      <rect x={260} y={268} width={70} height={24} rx={12} fill={C.line} />
      {[0, 1, 2].map((i) => <rect key={i} x={340 + i * 32} y={268} width={24} height={24} rx={4} fill={C.accentSoft} stroke={C.accent} />)}
      <text x={512} y={286} textAnchor="middle" fontSize={13}>📶</text><text x={536} y={286} textAnchor="middle" fontSize={13}>🔊</text><text x={590} y={285} textAnchor="end" fontSize={12} fill={C.ink}>10:30</text>
      <Arrow x1={240} y1={318} x2={240} y2={296} /><text x={240} y={328} textAnchor="middle" fontSize={12} fill={C.ink}>Start</text>
      <Arrow x1={295} y1={318} x2={295} y2={296} /><text x={295} y={328} textAnchor="middle" fontSize={12} fill={C.ink}>Search</text>
      <Arrow x1={372} y1={318} x2={372} y2={296} /><text x={372} y={328} textAnchor="middle" fontSize={12} fill={C.ink}>Pinned apps</text>
      <Arrow x1={560} y1={318} x2={560} y2={302} /><text x={560} y={328} textAnchor="middle" fontSize={12} fill={C.ink}>System tray</text>
      <text x={86} y={118} fontSize={12} fill={C.muted}>← Desktop icons</text>
    </Svg>
  ),
  titlebar: () => (
    <Svg w={620} h={210} label="A window: title bar with the app name, and the Minimise, Maximise and Close buttons at the top right; the work area below and scroll bar on the right.">
      <rect x={10} y={30} width={600} height={160} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={2} />
      <rect x={10} y={30} width={600} height={36} rx={8} fill={C.brandSoft} stroke={C.ink} strokeWidth={2} />
      <text x={26} y={54} fontSize={14} fontWeight={700} fill={C.ink}>Notes.txt – Notepad</text>
      {[["—", 488], ["☐", 528], ["✕", 568]].map(([s, x]) => <g key={s as string}><rect x={x as number} y={34} width={36} height={28} rx={4} fill={s === "✕" ? C.warnSoft : C.surface} stroke={C.line} /><text x={(x as number) + 18} y={54} textAnchor="middle" fontSize={15} fill={C.ink}>{s}</text></g>)}
      <rect x={590} y={70} width={14} height={114} rx={7} fill={C.line} />
      <text x={300} y={130} textAnchor="middle" fontSize={14} fill={C.muted}>Work area</text>
      <text x={200} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.brand}>Title bar ↓</text>
      <text x={546} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.brand}>Window buttons ↓</text>
      <text x={300} y={160} textAnchor="middle" fontSize={12} fill={C.ink}>— Minimise   ☐ Maximise   ✕ Close</text>
      <text x={584} y={205} textAnchor="end" fontSize={12} fontWeight={700} fill={C.brand}>Scroll bar ↑</text>
    </Svg>
  ),
  explorer: () => (
    <Svg w={620} h={260} label="File Explorer: address bar at the top, the navigation pane on the left with Home, Desktop, Documents and This PC, and folders and files on the right.">
      <rect x={10} y={10} width={600} height={240} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={2} />
      <rect x={20} y={20} width={580} height={30} rx={6} fill={C.line} />
      <text x={32} y={40} fontSize={13} fill={C.ink}>← → ↑   This PC › Documents › School</text>
      <rect x={20} y={58} width={150} height={182} rx={6} fill={C.brandSoft} />
      {["Home", "Desktop", "Downloads", "Documents", "Pictures", "This PC"].map((n, i) => <text key={n} x={34} y={84 + i * 26} fontSize={13} fill={C.ink}>{i === 5 ? "💻 " : "📁 "}{n}</text>)}
      {[["Maths", "📁"], ["Science", "📁"], ["Project.docx", "📄"], ["Photo.png", "🖼️"]].map(([n, ic], i) => <g key={n}>
        <text x={210 + (i % 2) * 190} y={98 + Math.floor(i / 2) * 70} fontSize={26}>{ic}</text>
        <text x={246 + (i % 2) * 190} y={92 + Math.floor(i / 2) * 70} fontSize={13} fill={C.ink}>{n}</text>
      </g>)}
      <text x={95} y={236} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.brand}>Navigation pane</text>
      <text x={400} y={236} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.brand}>Contents of the open folder</text>
    </Svg>
  ),
  ribbon: () => (
    <Svg w={620} h={210} label="The ribbon in Word: tabs File, Home, Insert, Layout, Review and View; the Home tab has groups such as Clipboard, Font and Paragraph; the page is below.">
      <rect x={10} y={10} width={600} height={190} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={2} />
      {["File", "Home", "Insert", "Layout", "Review", "View"].map((n, i) => <g key={n}>
        {n === "Home" && <rect x={18 + i * 70} y={16} width={62} height={24} rx={5} fill={C.brandSoft} stroke={C.brand} />}
        <text x={49 + i * 70} y={33} textAnchor="middle" fontSize={13} fontWeight={n === "Home" ? 700 : 400} fill={C.ink}>{n}</text>
      </g>)}
      {[["Clipboard", ""], ["Font", "B I U  A"], ["Paragraph", "≡ • 1."], ["Styles", "Aa Aa"]].map(([g, ic], i) => <g key={g}>
        <rect x={18 + i * 148} y={46} width={140} height={58} rx={6} fill={C.accentSoft} stroke={C.accent} />
        {ic ? <text x={88 + i * 148} y={72} textAnchor="middle" fontSize={15} fill={C.ink}>{ic}</text>
          : <><text x={76 + i * 148} y={73} textAnchor="middle" fontSize={16}>📋</text><text x={100 + i * 148} y={73} textAnchor="middle" fontSize={16}>✂️</text></>}
        <text x={88 + i * 148} y={96} textAnchor="middle" fontSize={12} fill={C.muted}>{g}</text>
      </g>)}
      <rect x={160} y={114} width={300} height={80} fill={C.brandSoft} stroke={C.line} />
      <text x={310} y={150} textAnchor="middle" fontSize={13} fill={C.ink}>Page with the cursor |</text>
      <text x={500} y={140} fontSize={12} fill={C.ink}>↑ Groups</text>
      <text x={500} y={160} fontSize={12} fill={C.ink}>of commands</text>
      <text x={20} y={140} fontSize={12} fill={C.ink}>Tabs ↑ (top)</text>
    </Svg>
  ),
  sheet: () => {
    const cols = ["A", "B", "C", "D"];
    return (
      <Svg w={520} h={250} label="An Excel worksheet: Name Box shows B3, the formula bar shows its content, column letters across the top, row numbers down the side, and cell B3 highlighted.">
        <rect x={10} y={10} width={80} height={28} rx={4} fill={C.surface} stroke={C.ink} strokeWidth={2} />
        <text x={50} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>B3</text>
        <rect x={100} y={10} width={410} height={28} rx={4} fill={C.surface} stroke={C.ink} strokeWidth={2} />
        <text x={112} y={29} fontSize={13} fill={C.ink}>fx   =B2+5</text>
        <text x={50} y={54} textAnchor="middle" fontSize={11} fill={C.muted}>Name Box</text>
        <text x={300} y={54} textAnchor="middle" fontSize={11} fill={C.muted}>Formula bar</text>
        {cols.map((c, i) => <g key={c}><rect x={60 + i * 110} y={64} width={110} height={26} fill={C.line} stroke={C.surface} /><text x={115 + i * 110} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>{c}</text></g>)}
        {[1, 2, 3, 4, 5].map((r) => <g key={r}>
          <rect x={20} y={64 + r * 30} width={40} height={30} fill={C.line} stroke={C.surface} />
          <text x={40} y={84 + r * 30} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>{r}</text>
          {cols.map((c, i) => <rect key={c} x={60 + i * 110} y={64 + r * 30} width={110} height={30} fill={c === "B" && r === 3 ? C.goodSoft : C.surface} stroke={c === "B" && r === 3 ? C.good : C.line} strokeWidth={c === "B" && r === 3 ? 3 : 1} />)}
        </g>)}
        <text x={115} y={144} textAnchor="middle" fontSize={13} fill={C.ink}>10</text>
        <text x={225} y={144} textAnchor="middle" fontSize={13} fill={C.ink}>15</text>
        <text x={225} y={174} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>20</text>
        <text x={340} y={174} fontSize={12} fill={C.good}>← active cell B3 (=B2+5)</text>
      </Svg>
    );
  },
  url: () => (
    <Svg w={620} h={150} label="Parts of a URL: https:// is the protocol, www.ncert.nic.in is the domain name, and /textbook.php is the path.">
      <rect x={10} y={30} width={600} height={46} rx={23} fill={C.surface} stroke={C.ink} strokeWidth={2} />
      <text x={30} y={60} fontSize={18} fontFamily="monospace"><tspan fill={C.good} fontWeight={700}>https://</tspan><tspan fill={C.brand} fontWeight={700}>www.ncert.nic.in</tspan><tspan fill={C.accent} fontWeight={700}>/textbook.php</tspan></text>
      <text x={75} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.good}>Protocol</text>
      <text x={75} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>s = secure</text>
      <text x={260} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.brand}>Domain name</text>
      <text x={260} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>the website</text>
      <text x={460} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.accent}>Path</text>
      <text x={460} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>one page on the site</text>
    </Svg>
  ),
  email: () => (
    <Svg w={560} h={150} label="Parts of an email address: asha.verma is the username, @ means at, and school.edu.in is the domain name.">
      <text x={280} y={62} textAnchor="middle" fontSize={26} fontFamily="monospace"><tspan fill={C.brand} fontWeight={700}>asha.verma</tspan><tspan fill={C.warn} fontWeight={700}>@</tspan><tspan fill={C.good} fontWeight={700}>school.edu.in</tspan></text>
      <text x={150} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.brand}>Username</text>
      <text x={150} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>who it is</text>
      <text x={268} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.warn}>@</text>
      <text x={268} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>“at”</text>
      <text x={400} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.good}>Domain name</text>
      <text x={400} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>the mail service</text>
    </Svg>
  ),
  flowchart: () => (
    <Svg w={380} h={470} label="Flowchart to check a pass: Start (oval), Input marks (parallelogram), decision 'marks ≥ 40?' (diamond), Yes leads to Print Pass and No to Print Fail (parallelograms), then Stop (oval).">
      <ellipse cx={190} cy={34} rx={70} ry={24} fill={C.goodSoft} stroke={C.good} strokeWidth={2} /><text x={190} y={39} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>Start</text>
      <Arrow x1={190} y1={58} x2={190} y2={86} />
      <polygon points="130,88 270,88 250,132 110,132" fill={C.brandSoft} stroke={C.brand} strokeWidth={2} /><text x={190} y={115} textAnchor="middle" fontSize={14} fill={C.ink}>Input marks</text>
      <Arrow x1={190} y1={132} x2={190} y2={160} />
      <polygon points="190,162 270,212 190,262 110,212" fill={C.warnSoft} stroke={C.warn} strokeWidth={2} /><text x={190} y={217} textAnchor="middle" fontSize={14} fill={C.ink}>marks ≥ 40?</text>
      <line x1={110} y1={212} x2={70} y2={212} stroke={C.muted} strokeWidth={2.5} /><Arrow x1={70} y1={212} x2={70} y2={298} /><text x={88} y={204} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.good}>Yes</text>
      <line x1={270} y1={212} x2={310} y2={212} stroke={C.muted} strokeWidth={2.5} /><Arrow x1={310} y1={212} x2={310} y2={298} /><text x={292} y={204} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.warn}>No</text>
      <polygon points="22,300 138,300 118,344 2,344" fill={C.brandSoft} stroke={C.brand} strokeWidth={2} /><text x={70} y={327} textAnchor="middle" fontSize={14} fill={C.ink}>Print Pass</text>
      <polygon points="262,300 378,300 358,344 242,344" fill={C.brandSoft} stroke={C.brand} strokeWidth={2} /><text x={310} y={327} textAnchor="middle" fontSize={14} fill={C.ink}>Print Fail</text>
      <line x1={70} y1={344} x2={70} y2={380} stroke={C.muted} strokeWidth={2.5} /><line x1={310} y1={344} x2={310} y2={380} stroke={C.muted} strokeWidth={2.5} />
      <line x1={70} y1={380} x2={310} y2={380} stroke={C.muted} strokeWidth={2.5} /><Arrow x1={190} y1={380} x2={190} y2={410} />
      <ellipse cx={190} cy={434} rx={70} ry={24} fill={C.goodSoft} stroke={C.good} strokeWidth={2} /><text x={190} y={439} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>Stop</text>
    </Svg>
  ),
  topology: () => {
    const node = (x: number, y: number, k: string, hub = false) => <rect key={k} x={x - (hub ? 18 : 13)} y={y - 10} width={hub ? 36 : 26} height={20} rx={4} fill={hub ? C.accentSoft : C.brandSoft} stroke={hub ? C.accent : C.brand} strokeWidth={2} />;
    const ln = (x1: number, y1: number, x2: number, y2: number, k: string) => <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={2} />;
    const around = (cx: number, n: number, r: number) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i * 2 * Math.PI) / n - Math.PI / 2), 92 + r * Math.sin((i * 2 * Math.PI) / n - Math.PI / 2)]);
    const star = around(232, 5, 52), ring = around(388, 5, 52), mesh = around(544, 4, 50);
    const names: [string, number, string][] = [["Bus", 78, "one main cable"], ["Star", 232, "central switch"], ["Ring", 388, "a closed circle"], ["Mesh", 544, "many links"]];
    return (
      <Svg w={620} h={200} label="Network topologies: bus (nodes on one cable), star (nodes around a central switch), ring (nodes in a circle) and mesh (nodes linked to many others).">
        {ln(14, 92, 142, 92, "bus")}
        {[32, 78, 124].map((x, i) => <g key={x}>{ln(x, 92, x, i % 2 ? 126 : 58, `bl${x}`)}{node(x, i % 2 ? 134 : 50, `bn${x}`)}</g>)}
        {star.map((p, i) => ln(232, 92, p[0], p[1], `sl${i}`))}{star.map((p, i) => node(p[0], p[1], `sn${i}`))}{node(232, 92, "hub", true)}
        {ring.map((p, i) => ln(p[0], p[1], ring[(i + 1) % 5][0], ring[(i + 1) % 5][1], `rl${i}`))}{ring.map((p, i) => node(p[0], p[1], `rn${i}`))}
        {mesh.flatMap((a, i) => mesh.slice(i + 1).map((b, j) => ln(a[0], a[1], b[0], b[1], `ml${i}${j}`)))}{mesh.map((p, i) => node(p[0], p[1], `mn${i}`))}
        {names.map(([n, x, sub]) => <g key={n}><text x={x} y={176} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{n}</text><text x={x} y={193} textAnchor="middle" fontSize={11} fill={C.muted}>{sub}</text></g>)}
      </Svg>
    );
  },
  htmlPage: () => {
    const lines: [number, string, string][] = [[0, "<!DOCTYPE html>", C.muted], [0, "<html>", C.brand], [1, "<head>", C.accent], [2, "<title>My Page</title>", C.accent], [1, "</head>", C.accent], [1, "<body>", C.good], [2, "<h1>Hello!</h1>", C.good], [2, "<p>My first page.</p>", C.good], [1, "</body>", C.good], [0, "</html>", C.brand]];
    return (
      <Svg w={600} h={290} label="An HTML document: html contains head (with the title shown on the tab) and body (with what you see on the page), shown next to the browser result.">
        <rect x={10} y={10} width={290} height={270} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={2} />
        {lines.map(([ind, s, col], i) => <text key={i} x={24 + ind * 22} y={38 + i * 24} fontSize={14} fontFamily="monospace" fill={col} fontWeight={700}>{s}</text>)}
        <Arrow x1={304} y1={145} x2={336} y2={145} />
        <rect x={340} y={10} width={250} height={270} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={2} />
        <rect x={350} y={18} width={110} height={24} rx={6} fill={C.accentSoft} stroke={C.accent} /><text x={405} y={35} textAnchor="middle" fontSize={12} fill={C.ink}>My Page ✕</text>
        <line x1={340} y1={46} x2={590} y2={46} stroke={C.line} strokeWidth={2} />
        <text x={356} y={84} fontSize={24} fontWeight={700} fill={C.ink}>Hello!</text>
        <text x={356} y={112} fontSize={14} fill={C.ink}>My first page.</text>
        <text x={465} y={190} textAnchor="middle" fontSize={12} fill={C.accent}>title → browser tab</text>
        <text x={465} y={210} textAnchor="middle" fontSize={12} fill={C.good}>body → the page</text>
      </Svg>
    );
  },
};

/** The bare diagram element, for exports (slides). Colours are the theme's CSS variables. */
export const computerPicElement = (name: PicKey) => PICS[name]();

export function ComputerPic({ name }: { name: PicKey }) {
  const P = PICS[name];
  return <figure className="my-3 overflow-x-auto rounded-2xl border border-line bg-surface p-3" data-testid={`pic-${name}`}><P /></figure>;
}
