// Student: Kaushal Bodh home. Pick one project for each kind of work, then follow its logbook.
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { kaushalGrade, progressFor } from "@/lib/kaushal";
import { chooseKaushalProject } from "@/app/actions/kaushal";
import { Card, PageHeader, Pill, Progress, btn } from "@/components/ui";
import { PARTS, PART_INFO, projectKey, projectsFor, totalPeriods, NCERT_BOOKS } from "../../../../prisma/content/kaushal";

export default async function StudentKaushal() {
  const user = await requireUser("STUDENT");
  const grade = await kaushalGrade(user);
  if (!grade) return (
    <div className="space-y-6">
      <PageHeader title="🛠️ Kaushal Bodh" />
      <Card><p className="text-ink-2" data-testid="kaushal-closed">Kaushal Bodh projects are for Classes 6, 7 and 8 in schools that have switched them on.</p></Card>
    </div>
  );
  const rows = (await progressFor([user.id])).get(user.id)!;
  return (
    <div className="space-y-6">
      <PageHeader title="🛠️ Kaushal Bodh" subtitle={`Class ${grade} · learn real skills by doing real work`}
        action={<Link href="/student/kaushal/mela" className={btn.secondary}>🎪 Kaushal Mela</Link>} />
      <p className="text-ink-2">Choose <strong>one project in each kind of work</strong>. Each project has activities to do with your hands, a logbook to fill in (with photos), and a short quiz. The platform checks your logbook as you go: green means done.</p>
      {PARTS.map((part) => {
        const info = PART_INFO[part], row = rows.find((r) => r.part === part)!;
        return (
          <section key={part} className="space-y-3" data-testid={`part-${part}`}>
            <h2 className="font-display text-xl font-extrabold"><span aria-hidden>{info.icon}</span> {info.title} <span className="text-sm font-bold text-muted">· {info.blurb}</span></h2>
            <div className="grid gap-4 md:grid-cols-2">
              {projectsFor(grade, part).map((p) => {
                const key = projectKey(p), mine = row.project && projectKey(row.project) === key, prog = mine ? row.progress! : null;
                return (
                  <div key={key} className={`rounded-3xl border-2 bg-surface p-5 shadow-sm ${mine ? "border-brand" : "border-line"}`} data-testid="kaushal-project">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-4xl" aria-hidden>{p.icon}</span>
                      {mine ? <Pill tone={prog!.complete ? "good" : "brand"}>{prog!.complete ? "✓ Complete" : "My project"}</Pill> : <Pill>About {totalPeriods(p)} periods</Pill>}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-extrabold">{p.title}</h3>
                    <p className="mt-1 text-sm text-ink-2">{p.summary}</p>
                    {prog ? (
                      <div className="mt-3 space-y-2">
                        <Progress value={prog.pct} label={`${p.title} progress`} />
                        <p className="text-xs font-bold text-muted">{prog.stepsDone} / {prog.steps} logbook steps · quiz {prog.quizBest ?? "–"} / {prog.quizTotal} · {prog.pct}% · {prog.band}</p>
                        <Link href={`/student/kaushal/${key}`} className={btn.primary} data-testid="kaushal-open">{prog.stepsDone ? "Continue" : "Start"} →</Link>
                      </div>
                    ) : (
                      <form action={chooseKaushalProject.bind(null, key)} className="mt-3">
                        <button className={btn.secondary} data-testid="kaushal-choose">{row.project ? "Switch to this project" : "Choose this project"}</button>
                        {row.project && <p className="mt-1 text-xs text-muted">Your logbook for {row.project.title} is kept if you switch back.</p>}
                      </form>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
      <p className="text-xs text-muted">Projects follow NCERT&apos;s <em>Kaushal Bodh</em> books. Read them free on <a href={NCERT_BOOKS} className="font-bold text-brand underline" target="_blank" rel="noreferrer">NCERT&apos;s textbook site</a>.</p>
    </div>
  );
}
