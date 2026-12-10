"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export type NavItem = { href: string; label: string; icon: string };

/** The item for the current page: the one whose path is the longest match (so "/teacher" is not lit up on
 *  "/teacher/tests"); an item with a query string ("/review?state=APPROVED") matches only that exact query. */
function useActiveHref(items: NavItem[]) {
  const path = usePathname();
  const search = useSearchParams().toString();
  let best: string | null = null;
  let bestLen = -1;
  for (const n of items) {
    const [p, q = ""] = n.href.split("?");
    if (q !== search) continue;
    if ((path === p || path.startsWith(p + "/")) && p.length > bestLen) { best = n.href; bestLen = p.length; }
  }
  return best;
}

export function StaffSideNav({ items }: { items: NavItem[] }) {
  const active = useActiveHref(items);
  return (
    <nav className="space-y-1" aria-label="Main">
      {items.map((n) => (
        <Link key={n.href} href={n.href} aria-current={active === n.href ? "page" : undefined}
          className={`flex items-center gap-3 rounded-2xl px-4 py-2 text-[15px] font-extrabold transition ${active === n.href ? "bg-brand text-white shadow-[0_4px_0_var(--brand-ink)]" : "text-ink-2 hover:bg-surface-2"}`}>
          <span className="text-lg" aria-hidden>{n.icon}</span>{n.label}
        </Link>
      ))}
    </nav>
  );
}

/** Phones: the first four items and a "More" button that opens the whole menu as a sheet. */
export function StaffBottomNav({ items }: { items: NavItem[] }) {
  const active = useActiveHref(items);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const first = items.slice(0, items.length > 5 ? 4 : 5);
  const more = items.length > first.length;
  const moreActive = more && active !== null && !first.some((n) => n.href === active);
  const cell = (on: boolean) => `flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-bold ${on ? "text-brand" : "text-muted"}`;
  return (
    <>
      {open && (
        <div className="no-print fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-x-0 bottom-0 max-h-[75dvh] overflow-y-auto rounded-t-3xl border-t-2 border-line bg-surface p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-lg font-extrabold">Menu</span>
              <button onClick={() => setOpen(false)} className="rounded-lg px-2 py-1 text-sm font-bold text-muted hover:text-ink" aria-label="Close menu">✕</button>
            </div>
            <StaffSideNav items={items} />
          </div>
        </div>
      )}
      <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-surface/95 backdrop-blur lg:hidden" aria-label="Main">
        <div className="mx-auto flex max-w-xl justify-between px-1 pb-[env(safe-area-inset-bottom)]">
          {first.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active === n.href ? "page" : undefined} className={cell(active === n.href)}>
              <span className={`text-xl transition ${active === n.href ? "scale-125" : ""}`} aria-hidden>{n.icon}</span>
              <span className="max-w-full truncate px-0.5">{n.label}</span>
            </Link>
          ))}
          {more && (
            <button onClick={() => setOpen(true)} className={cell(moreActive)} aria-expanded={open}>
              <span className={`text-xl transition ${moreActive ? "scale-125" : ""}`} aria-hidden>☰</span>More
            </button>
          )}
        </div>
      </nav>
    </>
  );
}
