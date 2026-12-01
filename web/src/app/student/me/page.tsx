import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentSummary } from "@/lib/progress";
import { parseAvatar, ANIMALS, BACKGROUNDS, ACCESSORIES } from "@/lib/avatar";
import { AvatarBuilder } from "./AvatarBuilder";
import { BADGES } from "@/lib/gamification";
import { BadgeIcon } from "@/components/BadgeIcon";

export default async function MePage() {
  const user = await requireUser("STUDENT");
  const s = await studentSummary(prisma, user.id);
  const badges = s.badges.length;
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">🙂 Me</h1>
      <AvatarBuilder initial={parseAvatar(user.avatar)} level={s.level} animals={ANIMALS} backgrounds={BACKGROUNDS} accessories={ACCESSORIES} />
      <section className="grid gap-4 sm:grid-cols-4">
        {[["Level", `${s.level}`, s.rank], ["Total XP", `⭐ ${s.xp}`, `${s.toNext} to next level`], ["Streak", `🔥 ${s.streak}`, "days in a row"], ["Badges", `🏅 ${badges}`, "earned so far"]].map(([l, v, sub]) => (
          <div key={l} className="rounded-3xl border-2 border-line bg-surface p-4"><div className="text-xs font-bold uppercase text-muted">{l}</div><div className="text-2xl font-extrabold">{v}</div><div className="text-xs font-semibold text-muted">{sub}</div></div>
        ))}
      </section>
      <section className="rounded-3xl border-2 border-line bg-surface p-5" data-testid="badge-shelf">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-extrabold">My badges</h2><Link href="/student/rewards" className="text-sm font-bold text-brand underline">See all</Link></div>
        {badges === 0 ? <p className="text-sm text-muted">Finish your first practice set to earn your first badge!</p> : (
          <ul className="flex flex-wrap gap-4">
            {[...s.badges].sort((a, b) => b.awardedAt.getTime() - a.awardedAt.getTime()).filter((b) => BADGES[b.code]).slice(0, 12).map((b) => (
              <li key={b.code} className="flex w-20 flex-col items-center gap-1 text-center" title={BADGES[b.code].description}>
                <BadgeIcon code={b.code} size={56} label={`${BADGES[b.code].name} badge`} />
                <span className="text-xs font-bold leading-tight">{BADGES[b.code].name}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <div className="flex flex-wrap gap-3">
        <Link href="/student/progress" className="kbtn">📈 My skill progress</Link>
        <Link href="/student/leaderboard" className="kbtn kbtn-ghost">🏆 Leaderboard &amp; groups</Link>
        <Link href="/student/rewards" className="kbtn kbtn-ghost">🏅 Badges</Link>
        <Link href="/student/projects" className="kbtn kbtn-ghost">🚀 Projects</Link>
        <Link href="/account" className="kbtn kbtn-ghost">🔑 Change password</Link>
        <form action={logout}><button className="kbtn kbtn-ghost">↪ Sign out</button></form>
      </div>
    </div>
  );
}
