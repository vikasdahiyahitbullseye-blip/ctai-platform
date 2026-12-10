import { Suspense } from "react";
import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { homeFor } from "@/lib/auth";
import { StaffSideNav, StaffBottomNav, type NavItem } from "./StaffNav";

const ROLE_LABEL: Record<string, string> = {
  TEACHER: "Teacher", ADMIN: "School admin", GROUPADMIN: "Group admin", CONTENT: "Content team", REVIEWER: "Reviewer", SUPERADMIN: "Super admin",
};

/** The panel for teachers, admins and the HQ team: the same layout as the student panel (left menu with the logo,
 *  the profile and Sign out at its foot; a top bar and bottom menu on phones), in the same colours and fonts. */
export function AppShell({ user, nav, children }: { user: { name: string; role: string; school: { name: string } }; nav: NavItem[]; children: React.ReactNode }) {
  const home = homeFor(user.role);
  const role = ROLE_LABEL[user.role] ?? user.role;
  const initials = user.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";
  const avatar = (size: string) => (
    <span className={`flex ${size} shrink-0 items-center justify-center rounded-full bg-brand font-display font-extrabold text-white`} aria-hidden>{initials}</span>
  );
  return (
    <div className="kid">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;700;800&display=swap" />
      <div className="mx-auto flex max-w-7xl gap-6 px-4 pb-24 pt-4 lg:pb-8">
        <aside className="no-print sticky top-4 hidden h-[calc(100dvh-2rem)] w-60 shrink-0 flex-col rounded-3xl border-2 border-line bg-surface p-4 shadow-sm lg:flex">
          <Link href={home} className="mb-1 flex shrink-0 items-center gap-2 px-2 font-display text-xl font-extrabold text-brand">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white" aria-hidden>◎</span> Think Quest
          </Link>
          <div className="mb-3 px-2 text-xs font-extrabold uppercase tracking-wide text-muted">{role} panel</div>
          <div className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1">
            <Suspense fallback={null}><StaffSideNav items={nav} /></Suspense>
          </div>
          <div className="mt-3 shrink-0 rounded-2xl bg-surface-2 p-3">
            <div className="flex items-center gap-3">
              {avatar("h-11 w-11 text-base")}
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold">{user.name}</div>
                <div className="truncate text-xs font-bold text-muted">{role} · {user.school.name}</div>
              </div>
            </div>
            <form action={logout} className="mt-2"><button className="w-full rounded-xl border-2 border-line bg-surface px-3 py-1.5 text-sm font-bold text-ink-2 hover:border-bad hover:text-bad">↪ Sign out</button></form>
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="no-print mb-4 flex items-center justify-between gap-2 rounded-2xl border-2 border-line bg-surface px-3 py-2 lg:hidden">
            <Link href={home} className="font-display text-lg font-extrabold text-brand">◎ Think Quest</Link>
            <div className="flex min-w-0 items-center gap-2 text-sm font-extrabold">
              <span className="truncate text-xs text-muted">{role}</span>
              {avatar("h-8 w-8 text-xs")}
              <form action={logout}><button className="rounded-lg px-1.5 py-1 text-xs font-bold text-muted hover:text-bad" aria-label="Sign out">↪ Sign out</button></form>
            </div>
          </header>
          <main>{children}</main>
        </div>
      </div>
      <Suspense fallback={null}><StaffBottomNav items={nav} /></Suspense>
    </div>
  );
}
