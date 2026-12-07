// Drawing helpers for the screen pictures (Windows 11 / Office mock-ups).
import React from "react";

export const C = { line: "var(--line)", ink: "var(--ink)", muted: "var(--muted)", brand: "var(--brand)", brandSoft: "var(--brand-soft)", accent: "var(--accent)", accentSoft: "var(--accent-soft)", good: "var(--good)", goodSoft: "var(--good-soft)", warn: "var(--warn)", warnSoft: "var(--warn-soft)", bad: "var(--bad)", badSoft: "var(--bad-soft)", surface: "var(--surface)", surface2: "var(--surface-2)" };

export function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: React.ReactNode }) {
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
export function Win({ x, y, w, h, title, icon, children }: { x: number; y: number; w: number; h: number; title: string; icon?: string; children?: React.ReactNode }) {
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
export function Tag({ x, y, tx, ty, text, anchor = "start" }: { x: number; y: number; tx: number; ty: number; text: string; anchor?: "start" | "middle" | "end" }) {
  // Beside the text when the target is level with it; above or below it otherwise.
  const w = text.length * 6.6;
  const level = Math.abs(ty - (y - 4)) < 24 && anchor !== "middle";
  const sx = level ? (anchor === "start" ? x + w + 4 : x - w - 4) : x + (anchor === "start" ? Math.min(w / 2, 40) : anchor === "end" ? -Math.min(w / 2, 40) : 0);
  const sy = level ? y - 4 : ty > y ? y + 4 : y - 14;
  return (
    <g>
      <line x1={sx} y1={sy} x2={tx} y2={ty} stroke={C.brand} strokeWidth={1.8} markerEnd="url(#cs-arrow)" />
      <text x={x} y={y} textAnchor={anchor} fontSize={12} fontWeight={700} fill={C.brand}>{text}</text>
    </g>
  );
}

export const T = ({ x, y, s, size = 12, bold, fill = C.ink, anchor }: { x: number; y: number; s: string; size?: number; bold?: boolean; fill?: string; anchor?: "start" | "middle" | "end" }) =>
  <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 400} fill={fill} textAnchor={anchor}>{s}</text>;

/** Settings' left-hand menu, with one item highlighted. */
export function SettingsNav({ x, y, active }: { x: number; y: number; active: string }) {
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

export function Bar({ x, y, w, used, tone = C.brand }: { x: number; y: number; w: number; used: number; tone?: string }) {
  return <g><rect x={x} y={y} width={w} height={10} rx={5} fill={C.line} /><rect x={x} y={y} width={w * used} height={10} rx={5} fill={tone} /></g>;
}


/** A numbered step badge placed next to the part of the screen it refers to. */
export function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return <g><circle cx={x} cy={y} r={10} fill={C.brand} /><text x={x} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">{n}</text></g>;
}

/** A caption line under a picture. */
export const Note = ({ x, y, s }: { x: number; y: number; s: string }) => <text x={x} y={y} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.brand}>{s}</text>;
