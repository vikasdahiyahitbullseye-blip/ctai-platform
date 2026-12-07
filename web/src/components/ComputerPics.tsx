// Diagrams for the Computer module lessons, drawn as SVG in the theme's colours (light and dark).
import type { PicKey } from "../../prisma/content/computer";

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
};

export function ComputerPic({ name }: { name: PicKey }) {
  const P = PICS[name];
  return <figure className="my-3 overflow-x-auto rounded-2xl border border-line bg-surface p-3" data-testid={`pic-${name}`}><P /></figure>;
}
