// A badge drawn as a glossy shield: a two-tone gradient, a light inner rim, a shine across the top and a white
// line icon (Lucide, ISC licence). Locked badges are grey with their icon and a small padlock, so students can see what to aim for. Works in server and client components.
import type { LucideIcon } from "lucide-react";
import {
  Rocket, Eye, Trophy, Puzzle, Shapes, Blocks, ListOrdered, Telescope, Bot, TrendingUp, Flame, Handshake, Star,
  NotebookPen, Gamepad2, Joystick, Compass, Swords, Sparkles, CircleCheckBig, Footprints, Target, BookOpenCheck,
  Award, Brain, Library, Zap, Users, Crown, ChartColumn, ShieldCheck, Lock, Hammer, Medal,
} from "lucide-react";

/** Gradient colours: light top → deep bottom. */
const C = {
  green: ["#6ee7a0", "#16a34a"], teal: ["#5eead4", "#0d9488"], cyan: ["#67e8f9", "#0891b2"], sky: ["#7dd3fc", "#0284c7"],
  blue: ["#93c5fd", "#2563eb"], indigo: ["#a5b4fc", "#4f46e5"], violet: ["#c4b5fd", "#7c3aed"], purple: ["#e9a8fb", "#a21caf"],
  pink: ["#f9a8d4", "#db2777"], rose: ["#fda4af", "#e11d48"], red: ["#fca5a5", "#dc2626"], orange: ["#fdba74", "#ea580c"],
  amber: ["#fcd34d", "#d97706"], gold: ["#fde68a", "#ca8a04"], lime: ["#bef264", "#65a30d"],
} as const;

export const BADGE_LOOK: Record<string, { icon: LucideIcon; color: keyof typeof C }> = {
  FIRST_STEPS: { icon: Rocket, color: "sky" },
  SHARP_EYE: { icon: Eye, color: "teal" },
  PERFECT_SCORE: { icon: Trophy, color: "gold" },
  PUZZLE_STREAK_5: { icon: Puzzle, color: "violet" },
  PATTERN_PRO: { icon: Shapes, color: "indigo" },
  DECOMPOSER: { icon: Blocks, color: "orange" },
  ALGORITHM_ACE: { icon: ListOrdered, color: "blue" },
  BIG_PICTURE: { icon: Telescope, color: "purple" },
  AI_EXPLORER: { icon: Bot, color: "cyan" },
  COMEBACK: { icon: TrendingUp, color: "lime" },
  STREAK_7: { icon: Flame, color: "red" },
  TEAM_PLAYER: { icon: Handshake, color: "green" },
  SHOWCASE: { icon: Star, color: "amber" },
  HOMEWORK_HERO: { icon: NotebookPen, color: "pink" },
  GAME_ON: { icon: Gamepad2, color: "green" },
  GAME_MASTER: { icon: Joystick, color: "violet" },
  GAME_EXPLORER: { icon: Compass, color: "teal" },
  CHALLENGER: { icon: Swords, color: "rose" },
  TIDY_THINKER: { icon: Sparkles, color: "sky" },
  CENTURY: { icon: CircleCheckBig, color: "blue" },
  MARATHON: { icon: Footprints, color: "orange" },
  SHARP_SHOOTER: { icon: Target, color: "red" },
  CBSE_SCHOLAR: { icon: BookOpenCheck, color: "green" },
  STAR_COLLECTOR: { icon: Award, color: "gold" },
  PUZZLE_MASTER: { icon: Brain, color: "pink" },
  HOMEWORK_CHAMPION: { icon: Library, color: "indigo" },
  STREAK_30: { icon: Zap, color: "amber" },
  SQUAD_UP: { icon: Users, color: "cyan" },
  PODIUM: { icon: Crown, color: "gold" },
  DATA_DETECTIVE: { icon: ChartColumn, color: "teal" },
  ETHICS_GUARDIAN: { icon: ShieldCheck, color: "purple" },
  KAUSHAL_FIRST: { icon: Hammer, color: "lime" },
  KAUSHAL_ALL: { icon: Medal, color: "rose" },
};

const SHIELD = "M50 4C64 11 78 14 93 14V50C93 79 74 97 50 108C26 97 7 79 7 50V14C22 14 36 11 50 4Z";

export function BadgeIcon({ code, size = 64, locked = false, label }: { code: string; size?: number; locked?: boolean; label?: string }) {
  const look = BADGE_LOOK[code] ?? { icon: Award, color: "blue" as const };
  const [light, deep] = locked ? ["#e2e8f0", "#94a3b8"] : C[look.color];
  const Icon = look.icon;
  const id = `b-${code}-${locked ? "l" : "u"}`;
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size * 1.12 }} role="img" aria-label={label ?? (locked ? "Locked badge" : "Badge")}>
      <svg viewBox="0 0 100 112" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor={light} />
            <stop offset="1" stopColor={deep} />
          </linearGradient>
          <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id={`${id}-c`}><path d={SHIELD} /></clipPath>
        </defs>
        {/* soft shadow */}
        <ellipse cx="50" cy="108" rx="30" ry="3.5" fill="#000" opacity={locked ? 0.08 : 0.15} />
        <path d={SHIELD} fill={`url(#${id}-g)`} />
        {/* darker lower edge for depth */}
        <path d={SHIELD} fill="none" stroke={deep} strokeWidth="3" opacity="0.6" />
        {/* light inner rim */}
        <path d={SHIELD} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5" transform="translate(50 56) scale(0.84) translate(-50 -56)" />
        {/* shine */}
        <g clipPath={`url(#${id}-c)`}>
          <path d="M0 0H100V40C70 52 30 30 0 46Z" fill={`url(#${id}-s)`} />
        </g>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center" style={{ paddingBottom: size * 0.06 }}>
        <Icon color="#fff" strokeWidth={2.4} size={size * 0.44} style={{ filter: `drop-shadow(0 1px 1px ${deep})`, opacity: locked ? 0.85 : 1 }} aria-hidden />
      </span>
      {locked && (
        <span className="absolute flex items-center justify-center rounded-full border-2 border-white bg-slate-500 shadow" style={{ width: size * 0.34, height: size * 0.34, right: -size * 0.02, bottom: size * 0.04 }}>
          <Lock color="#fff" strokeWidth={2.6} size={size * 0.18} aria-hidden />
        </span>
      )}
    </span>
  );
}
