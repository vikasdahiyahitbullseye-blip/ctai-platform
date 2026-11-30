import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { masteryFor, skillName, studentSummary } from "@/lib/progress";
import { dashboardSkills, CORE_CT_SKILLS } from "@/lib/constants";
import { MASTERY_LABEL } from "@/lib/mastery";
import { Card, PageHeader, Progress, Stat, MASTERY_TONE, btn, Empty } from "@/components/ui";
import { addObservation } from "@/app/actions/teacher";

import { adventure } from "@/lib/adventure";
import { LEVEL_LABEL, masteryNeeds } from "@/lib/chapterMastery";

const RATING = ["", "Needs support", "Developing", "Secure", "Exceeding"];

export default async function StudentProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser("TEACHER", "ADMIN");
  const enr = await prisma.enrollment.findFirst({ where: { userId: id, section: { teachers: { some: { userId: user.id } } } }, include: { user: true, section: true } });
  if (!enr) notFound();
  const student = enr.user;
  const skills = dashboardSkills(enr.section.classLevel);
  const [adv, mastery, summary, attempts, observations] = await Promise.all([
    adventure(prisma, id, enr.section.classLevel),
    masteryFor(prisma, [id], skills).then((m) => m[id]),
    studentSummary(prisma, id),
    prisma.attempt.findMany({ where: { userId: id, submittedAt: { not: null }, assessment: { kind: { not: "PUZZLE" } } }, include: { assessment: true }, orderBy: { submittedAt: "desc" }, take: 15 }),
    prisma.observation.findMany({ where: { studentId: id }, include: { observer: true }, orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title={student.name} subtitle={`Class ${enr.section.classLevel}-${enr.section.section} · Roll no. ${student.rollNo ?? "—"}`} action={<Link href={`/teacher/class/${enr.sectionId}`} className={btn.secondary}>Back to class</Link>} />
      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Level" value={summary.level} sub={summary.rank} />
        <Stat label="Total XP" value={summary.xp} />
        <Stat label="Streak" value={`${summary.streak} days`} />
        <Stat label="Badges" value={summary.badges.length} />
      </div>
      <Card title="Chapter levels and mastery" action={<span className="text-xs text-muted">{adv.islands.filter((i) => i.state.mastered).length} of {adv.islands.filter((i) => i.available).length} chapters mastered</span>}>
        <p className="mb-3 text-sm" data-testid="suggested">Suggested next for {student.name.split(" ")[0]}: {adv.suggestion ? <strong>{adv.suggestion.chapter.part === "AI" ? "AI " : ""}Chapter {adv.suggestion.chapter.number} · {adv.suggestion.chapter.title}</strong> : <strong>every chapter is mastered</strong>}{adv.suggestion?.reason === "advance" && <span className="text-good"> (after mastering {adv.suggestion.mastered!.title})</span>}</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-xs text-muted"><th className="py-2 font-medium">Chapter</th><th className="py-2 font-medium">Level</th><th className="py-2 text-right font-medium">Score</th><th className="py-2 text-right font-medium">Answers</th><th className="py-2 pl-4 font-medium">Still needed for mastery</th></tr></thead>
            <tbody>
              {adv.islands.filter((i) => i.available).map((i) => (
                <tr key={i.id} className={`border-t border-line ${adv.next?.id === i.id ? "bg-accent-soft" : ""}`}>
                  <td className="py-1.5">{i.part === "AI" ? "AI " : ""}{i.number}. {i.title}</td>
                  <td className="py-1.5">{i.state.mastered ? <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-white">🏆 Mastered</span> : i.state.answered ? LEVEL_LABEL[i.state.level] : <span className="text-muted">Not started</span>}</td>
                  <td className="py-1.5 text-right tabular-nums">{i.state.score !== null ? `${i.state.score}%` : "—"}</td>
                  <td className="py-1.5 text-right tabular-nums">{i.state.answered}</td>
                  <td className="py-1.5 pl-4 text-xs text-muted">{i.state.answered ? masteryNeeds(i.state).join("; ") || "—" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Skill mastery">
          <ul className="space-y-4">
            {skills.map((s) => (
              <li key={s}>
                <div className="mb-1 flex items-center justify-between"><span className="text-sm font-medium">{skillName(s)}</span><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${MASTERY_TONE[mastery[s].level]}`}>{MASTERY_LABEL[mastery[s].level]}</span></div>
                <Progress value={mastery[s].score ?? 0} label={skillName(s)} />
                <div className="mt-1 text-xs text-muted">{mastery[s].count} answers{mastery[s].score !== null ? ` · ${mastery[s].score}% weighted accuracy` : ""}</div>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Recent work">
          {attempts.length ? (
            <ul className="divide-y divide-line text-sm">
              {attempts.map((a) => (
                <li key={a.id} className="flex justify-between gap-3 py-2">
                  <span>{a.assessment.kind === "PRACTICE" ? `Practice · ${a.assessment.title}` : a.assessment.title}<span className="block text-xs text-muted">{a.submittedAt!.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span></span>
                  <span className="font-semibold tabular-nums">{a.score}/{a.maxScore}</span>
                </li>
              ))}
            </ul>
          ) : <Empty>No work submitted yet.</Empty>}
        </Card>
      </div>
      <Card title="Teacher observation journal">
        <form action={addObservation.bind(null, id)} className="mb-5 grid gap-3 rounded-xl bg-surface-2 p-4 sm:grid-cols-[1fr_1fr_2fr_auto] sm:items-end">
          <label className="text-xs text-muted">Skill<br />
            <select name="skill" className="mt-1 w-full rounded-lg border border-line bg-surface px-2 py-2 text-sm">{[...CORE_CT_SKILLS, ...skills.filter((s) => !CORE_CT_SKILLS.includes(s))].map((s) => <option key={s} value={s}>{skillName(s)}</option>)}</select>
          </label>
          <label className="text-xs text-muted">Rating<br />
            <select name="rating" defaultValue={3} className="mt-1 w-full rounded-lg border border-line bg-surface px-2 py-2 text-sm">{[1, 2, 3, 4].map((r) => <option key={r} value={r}>{r} — {RATING[r]}</option>)}</select>
          </label>
          <label className="text-xs text-muted">Note<br />
            <input name="note" maxLength={500} placeholder="What did you observe?" className="mt-1 w-full rounded-lg border border-line bg-surface px-2 py-2 text-sm" />
          </label>
          <button className={btn.primary}>Add</button>
        </form>
        {observations.length ? (
          <ul className="divide-y divide-line text-sm">
            {observations.map((o) => (
              <li key={o.id} className="py-2.5">
                <div className="flex flex-wrap items-center gap-2"><strong>{skillName(o.skill)}</strong><span className="text-muted">· {o.rating} — {RATING[o.rating]}</span><span className="ml-auto text-xs text-muted">{o.createdAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · {o.observer.name}</span></div>
                {o.note && <p className="mt-0.5 text-ink-2">{o.note}</p>}
              </li>
            ))}
          </ul>
        ) : <Empty>No observations yet.</Empty>}
      </Card>
    </div>
  );
}
