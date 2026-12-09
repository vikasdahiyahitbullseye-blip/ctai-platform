"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const STUDENT_NAV = [
  { href: "/student", label: "Home", icon: "🏠" },
  { href: "/student/map", label: "Adventure", icon: "🗺️" },
  { href: "/student/practice", label: "Practice", icon: "🎯" },
  { href: "/student/tests", label: "Homework", icon: "📝" },
  { href: "/student/projects", label: "Projects", icon: "🚀" },
  { href: "/student/coding", label: "Scratch Lab", icon: "💻" },
  { href: "/student/python", label: "Python Lab", icon: "🐍" },
  { href: "/student/computer", label: "Computer", icon: "🖥️" },
  { href: "/student/kaushal", label: "Kaushal Bodh", icon: "🛠️" },
  { href: "/student/games", label: "Games", icon: "🧩" },
  { href: "/student/leaderboard", label: "Leaderboard", icon: "🏆" },
  { href: "/student/rewards", label: "Rewards", icon: "🏅" },
  { href: "/student/me", label: "Me", icon: "🙂" },
];

function isActive(path: string, href: string) {
  return href === "/student" ? path === "/student" : path.startsWith(href);
}

type Flags = { computer?: boolean; kaushal?: boolean; python?: boolean; scratch?: boolean };
/** The menu for a student; Computer, Kaushal Bodh, the Scratch Lab and the Python Lab show only when their school has
 *  them (switched on by the super-admin), and the Python Lab only for the classes it is written for (6–8). */
const navFor = ({ computer = false, kaushal = false, python = false, scratch = false }: Flags) =>
  STUDENT_NAV.filter((n) => (computer || n.href !== "/student/computer") && (kaushal || n.href !== "/student/kaushal") && (python || n.href !== "/student/python") && (scratch || n.href !== "/student/coding"));

export function SideNav(flags: Flags) {
  const path = usePathname();
  return (
    <nav className="space-y-1" aria-label="Main">
      {navFor(flags).map((n) => (
        <Link key={n.href} href={n.href} aria-current={isActive(path, n.href) ? "page" : undefined}
          className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 text-base font-extrabold transition ${isActive(path, n.href) ? "bg-brand text-white shadow-[0_4px_0_var(--brand-ink)]" : "text-ink-2 hover:bg-surface-2"}`}>
          <span className="text-xl" aria-hidden>{n.icon}</span>{n.label}
        </Link>
      ))}
    </nav>
  );
}

export function BottomNav(flags: Flags) {
  const path = usePathname();
  // Phones have room for about seven items: Computer, Kaushal Bodh and Python Lab take the places of Me (the header's
  // avatar opens Me), then Games (also on the Home page), then Python Lab itself (linked from the Scratch Lab page).
  let items = navFor(flags).filter((n) => n.href !== "/student/rewards" && n.href !== "/student/projects" && n.href !== "/student/leaderboard");
  for (const drop of ["/student/me", "/student/games", "/student/python"]) if (items.length > 7) items = items.filter((n) => n.href !== drop);
  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-surface/95 backdrop-blur lg:hidden" aria-label="Main">
      <div className="mx-auto flex max-w-xl justify-between px-1 pb-[env(safe-area-inset-bottom)]">
        {items.map((n) => (
          <Link key={n.href} href={n.href} aria-current={isActive(path, n.href) ? "page" : undefined} className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-bold ${isActive(path, n.href) ? "text-brand" : "text-muted"}`}>
            <span className={`text-xl transition ${isActive(path, n.href) ? "scale-125" : ""}`} aria-hidden>{n.icon}</span>{n.href === "/student/kaushal" ? "Kaushal" : n.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
