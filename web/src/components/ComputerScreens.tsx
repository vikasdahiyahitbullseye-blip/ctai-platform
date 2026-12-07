// Drawn screen pictures (mock-ups) of Windows 11 and Microsoft Office screens for the Computer lessons.
// Simplified and labelled for teaching; colours are the theme's CSS variables, so they work in light and dark mode.
// Emoji sit in their own <text> elements (the slide exporter swaps them for images).
import React from "react";

export const SCREEN_KEYS = ["aboutPc", "storage", "taskManager", "calcProgrammer"] as const;
export type ScreenKey = (typeof SCREEN_KEYS)[number];

const C = { line: "var(--line)", ink: "var(--ink)", muted: "var(--muted)", brand: "var(--brand)", brandSoft: "var(--brand-soft)", accent: "var(--accent)", accentSoft: "var(--accent-soft)", good: "var(--good)", goodSoft: "var(--good-soft)", warn: "var(--warn)", warnSoft: "var(--warn-soft)", surface: "var(--surface)", surface2: "var(--surface-2)" };

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="mx-auto h-auto w-full" style={{ maxWidth: w, minWidth: w > 440 ? 440 : undefined }} fontFamily="inherit">
      <defs>
        <marker id="cs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={C.brand} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

/** A Windows 11 window: rounded frame, title bar with an icon and title, and the three window buttons. */
function Win({ x, y, w, h, title, icon, children }: { x: number; y: number; w: number; h: number; title: string; icon?: string; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <rect x={x + 1} y={y + 1} width={w - 2} height={28} rx={8} fill={C.surface2} />
      {icon && <text x={x + 12} y={y + 20} fontSize={13}>{icon}</text>}
      <text x={x + (icon ? 32 : 12)} y={y + 19} fontSize={12} fill={C.ink}>{title}</text>
      {["—", "☐", "✕"].map((s, i) => <text key={s} x={x + w - 78 + i * 26} y={y + 19} textAnchor="middle" fontSize={12} fill={C.ink}>{s}</text>)}
      {children}
    </g>
  );
}

/** A teaching label in the brand colour with an arrow pointing at (tx, ty). */
function Tag({ x, y, tx, ty, text, anchor = "start" }: { x: number; y: number; tx: number; ty: number; text: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <g>
      <line x1={x} y1={y + (ty > y ? 4 : -12)} x2={tx} y2={ty} stroke={C.brand} strokeWidth={1.8} markerEnd="url(#cs-arrow)" />
      <text x={x} y={y} textAnchor={anchor} fontSize={12} fontWeight={700} fill={C.brand}>{text}</text>
    </g>
  );
}

const T = ({ x, y, s, size = 12, bold, fill = C.ink, anchor }: { x: number; y: number; s: string; size?: number; bold?: boolean; fill?: string; anchor?: "start" | "middle" | "end" }) =>
  <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 400} fill={fill} textAnchor={anchor}>{s}</text>;

/** Settings' left-hand menu, with one item highlighted. */
function SettingsNav({ x, y, active }: { x: number; y: number; active: string }) {
  const items = ["System", "Bluetooth & devices", "Network & internet", "Personalisation", "Apps", "Accounts", "Privacy & security", "Windows Update"];
  return (
    <g>
      {items.map((n, i) => <g key={n}>
        {n === active && <rect x={x} y={y + i * 26 - 15} width={150} height={22} rx={5} fill={C.brandSoft} />}
        {n === active && <rect x={x} y={y + i * 26 - 11} width={3} height={14} rx={1.5} fill={C.brand} />}
        <T x={x + 12} y={y + i * 26} s={n} size={11.5} bold={n === active} />
      </g>)}
    </g>
  );
}

function Bar({ x, y, w, used, tone = C.brand }: { x: number; y: number; w: number; used: number; tone?: string }) {
  return <g><rect x={x} y={y} width={w} height={10} rx={5} fill={C.line} /><rect x={x} y={y} width={w * used} height={10} rx={5} fill={tone} /></g>;
}

export const SCREENS: Record<ScreenKey, () => React.ReactElement> = {
  aboutPc: () => (
    <Svg w={640} h={336} label="Windows 11 Settings, System, About: device specifications show the device name, processor, installed RAM (8.00 GB) and system type (64-bit operating system); below are the Windows specifications with the edition and version.">
      <Win x={10} y={10} w={620} h={300} title="Settings" icon="⚙️">
        <SettingsNav x={22} y={64} active="System" />
        <T x={190} y={62} s="System  ›  About" size={17} bold />
        <rect x={190} y={76} width={425} height={124} rx={8} fill={C.surface2} />
        <T x={202} y={96} s="Device specifications" bold />
        {[["Device name", "CLASSROOM-PC-07"], ["Processor", "Intel Core i5 · 2.40 GHz"], ["Installed RAM", "8.00 GB"], ["System type", "64-bit operating system"]].map(([k, v], i) => <g key={k}>
          <T x={210} y={120 + i * 22} s={k} fill={C.muted} /><T x={340} y={120 + i * 22} s={v} bold={k === "Installed RAM" || k === "Processor"} />
        </g>)}
        <rect x={190} y={210} width={425} height={80} rx={8} fill={C.surface2} />
        <T x={202} y={230} s="Windows specifications" bold />
        {[["Edition", "Windows 11 Home"], ["Version", "24H2"]].map(([k, v], i) => <g key={k}><T x={210} y={254 + i * 22} s={k} fill={C.muted} /><T x={340} y={254 + i * 22} s={v} /></g>)}
      </Win>
      <Tag x={560} y={326} tx={400} ty={166} text="RAM = primary memory" anchor="middle" />
      <Tag x={624} y={64} tx={500} ty={136} text="The CPU (processor)" anchor="end" />
    </Svg>
  ),
  storage: () => (
    <Svg w={640} h={340} label="Windows 11 Settings, System, Storage: the Local Disk C: shows 312 GB used of 476 GB; bars show how much space Apps, Documents, Pictures, Temporary files and Other use.">
      <Win x={10} y={10} w={620} h={300} title="Settings" icon="⚙️">
        <SettingsNav x={22} y={64} active="System" />
        <T x={190} y={62} s="System  ›  Storage" size={17} bold />
        <rect x={190} y={76} width={425} height={58} rx={8} fill={C.surface2} />
        <text x={204} y={100} fontSize={15}>💽</text>
        <T x={228} y={98} s="Local Disk (C:)" bold />
        <T x={600} y={98} s="312 GB used · 164 GB free" anchor="end" fill={C.muted} />
        <Bar x={204} y={110} w={396} used={312 / 476} />
        <T x={204} y={156} s="How the space is used" bold />
        <rect x={198} y={240} width={410} height={22} rx={5} fill={C.warnSoft} />
        {[["Apps & features", 0.36, "112 GB"], ["Documents", 0.12, "38 GB"], ["Pictures", 0.24, "74 GB"], ["Temporary files", 0.07, "21 GB"], ["Other", 0.22, "67 GB"]].map(([n, u, s], i) => <g key={n as string}>
          <T x={204} y={182 + i * 24} s={n as string} />
          <Bar x={340} y={173 + i * 24} w={190} used={u as number} tone={n === "Temporary files" ? C.warn : C.accent} />
          <T x={600} y={182 + i * 24} s={s as string} anchor="end" fill={C.muted} />
        </g>)}
      </Win>
      <T x={320} y={330} s="Tip: temporary files can be cleaned up to free space." anchor="middle" bold fill={C.warn} />
    </Svg>
  ),
  taskManager: () => (
    <Svg w={640} h={310} label="Task Manager, Performance page: CPU at 34 percent, Memory 5.2 of 7.8 GB used (67 percent), Disk 0 (C:) at 8 percent, and Wi-Fi; the CPU graph and its speed are shown on the right.">
      <Win x={10} y={10} w={620} h={290} title="Task Manager" icon="📊">
        <rect x={11} y={39} width={44} height={260} fill={C.surface2} />
        {["☰", "▦", "📈", "⟳", "👥"].map((s, i) => <text key={s} x={33} y={66 + i * 34} textAnchor="middle" fontSize={14} fill={C.ink}>{s}</text>)}
        <rect x={20} y={112} width={3} height={22} rx={1.5} fill={C.brand} />
        <T x={70} y={62} s="Performance" size={16} bold />
        {[["CPU", "34%  2.9 GHz", C.brand], ["Memory", "5.2/7.8 GB (67%)", C.accent], ["Disk 0 (C:)", "SSD  8%", C.good], ["Wi-Fi", "S: 0.2 R: 1.6 Mbps", C.warn]].map(([n, v, col], i) => <g key={n}>
          {i === 0 && <rect x={66} y={74} width={190} height={50} rx={6} fill={C.brandSoft} />}
          <polyline points={[0, 1, 2, 3, 4, 5, 6].map((k) => `${74 + k * 8},${i * 54 + 112 - ((k * 37 + i * 13) % 20)}`).join(" ")} fill="none" stroke={col} strokeWidth={1.5} />
          <T x={136} y={94 + i * 54} s={n} bold />
          <T x={136} y={112 + i * 54} s={v} size={11} fill={C.muted} />
          {n === "Memory" && <T x={136} y={180} s="← RAM in use" size={11} bold fill={C.brand} />}
        </g>)}
        <T x={270} y={62} s="CPU" size={18} bold />
        <T x={610} y={62} s="Intel Core i5" anchor="end" fill={C.muted} />
        <rect x={270} y={74} width={340} height={140} fill={C.brandSoft} stroke={C.brand} />
        <polyline points={Array.from({ length: 35 }, (_, k) => `${270 + k * 10},${190 - ((k * 23) % 37) - (k > 22 ? 30 : 10)}`).join(" ")} fill="none" stroke={C.brand} strokeWidth={2} />
        <T x={270} y={230} s="% Utilisation over 60 seconds" size={11} fill={C.muted} />
        {[["Utilisation", "34%"], ["Speed", "2.90 GHz"], ["Processes", "182"], ["Cores", "4"]].map(([k, v], i) => <g key={k}>
          <T x={270 + i * 86} y={256} s={k} size={11} fill={C.muted} /><T x={270 + i * 86} y={278} s={v} size={15} bold />
        </g>)}
      </Win>
    </Svg>
  ),
  calcProgrammer: () => (
    <Svg w={560} h={330} label="Windows Calculator in Programmer mode: the number 13 is shown, and below it HEX D, DEC 13, OCT 15 and BIN 1101, the same number in four number systems.">
      <Win x={10} y={10} w={360} h={310} title="Calculator" icon="🧮">
        <T x={26} y={60} s="☰   Programmer" size={15} bold />
        <T x={354} y={108} s="13" size={34} bold anchor="end" />
        {[["HEX", "D"], ["DEC", "13"], ["OCT", "15"], ["BIN", "1101"]].map(([k, v], i) => <g key={k}>
          {k === "DEC" && <rect x={20} y={124 + i * 24} width={4} height={16} rx={2} fill={C.brand} />}
          <T x={32} y={137 + i * 24} s={k} bold={k === "DEC" || k === "BIN"} />
          <T x={90} y={137 + i * 24} s={v} bold={k === "DEC" || k === "BIN"} fill={k === "BIN" ? C.brand : C.ink} />
        </g>)}
        {["7", "8", "9", "4", "5", "6", "1", "2", "3"].map((d, i) => <g key={d}>
          <rect x={150 + (i % 3) * 64} y={222 + Math.floor(i / 3) * 30} width={58} height={25} rx={5} fill={C.surface2} />
          <T x={179 + (i % 3) * 64} y={239 + Math.floor(i / 3) * 30} s={d} anchor="middle" />
        </g>)}
        {["AND", "OR", "NOT"].map((d, i) => <g key={d}><rect x={22} y={222 + i * 30} width={110} height={25} rx={5} fill={C.surface2} /><T x={77} y={239 + i * 30} s={d} anchor="middle" size={11} /></g>)}
      </Win>
      <T x={392} y={80} s="The same number in" bold />
      <T x={392} y={98} s="four number systems:" bold />
      {[["DEC", "decimal, base 10"], ["BIN", "binary, base 2"], ["OCT", "octal, base 8"], ["HEX", "hexadecimal, base 16"]].map(([k, v], i) => <g key={k}><T x={392} y={128 + i * 22} s={k} bold fill={C.brand} /><T x={430} y={128 + i * 22} s={v} /></g>)}
      <Tag x={392} y={244} tx={160} ty={204} text="13 = 1101 in binary" />
      <T x={392} y={270} s="8 + 4 + 0 + 1 = 13" fill={C.muted} />
    </Svg>
  ),
};
