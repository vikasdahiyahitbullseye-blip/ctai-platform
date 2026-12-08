// Teacher: Kaushal Bodh. The class progress report (computed automatically, nothing to mark) and the projects.
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { overallPct, progressFor, reportSections, schoolHasKaushal } from "@/lib/kaushal";
import { bandOf } from "@/lib/kaushalCheck";
import { Card, Empty, PageHeader, Pill, Progress, btn } from "@/components/ui";
import { GRADES, PARTS, PART_INFO, SKILLS, SKILL_INFO, projectKey, projectsFor, totalPeriods, NCERT_BOOKS } from "../../../../prisma/content/kaushal";

const tone = (band: string) => (band === "Advanced" || band === "Proficient" ? "good" : band === "Developing" ? "warn" : "bad");
const day = (d: Date | null) => (d ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "–");

export default async function TeacherKaushal({ searchParams }: { searchParams: Promise<{ section?: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  if (!(await schoolHasKaushal(user.schoolId))) return <Empty>Kaushal Bodh is not switched on for your school.</Empty>;
  const sections = await reportSections(user);
  const { section: sid } = await searchParams;
  const sec = sections.find((s) => s.id === sid) ?? sections[0];
  const students = sec ? (await prisma.enrollment.findMany({ where: { sectionId: sec.id, user: { active: true, role: "STUDENT" } }, include: { user: { select: { id: true, name: true } } } })).map((e) => e.user).sort((a, b) => a.name.localeCompare(b.name)) : [];
  const prog = await progressFor(students.map((s) => s.id));
  const all = [...prog.values()].flat().filter((r) => r.progress);
  const avg = (k: (typeof SKILLS)[number]) => { const v = all.map((r) => r.progress!.skills[k]).filter((x): x is number => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const classPct = students.length ? Math.round(students.reduce((a, s) => a + overallPct(prog.get(s.id)!), 0) / students.length) : 0;
  const grades = sections.length ? [...new Set(sections.map((s) => s.classLevel))] : [...GRADES];
  return (
    <div className="space-y-6">
      <PageHeader title="🛠️ Kaushal Bodh" subtitle="Vocational projects for Classes 6–8. Students' logbooks and quizzes are checked automatically; this report updates by itself."
        action={<Link href="/teacher/kaushal/mela" className={btn.secondary}>🎪 Kaushal Mela</Link>} />
      {sections.length > 1 && (
        <nav className="flex flex-wrap gap-2" aria-label="Class">
          {sections.map((s) => <Link key={s.id} href={`/teacher/kaushal?section=${s.id}`} className={s.id === sec?.id ? btn.primary : btn.secondary}>Class {s.classLevel}-{s.section}</Link>)}
        </nav>
      )}
      {sec ? (
        <Card title={`Progress report: Class ${sec.classLevel}-${sec.section}`} action={<span className="text-sm font-bold text-muted">Class average {classPct}% · {bandOf(classPct)}</span>}>
          {students.length === 0 ? <Empty>No students in this class yet.</Empty> : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm" data-testid="kaushal-report">
                <thead className="text-left text-xs uppercase text-muted">
                  <tr><th className="py-2">Student</th>{PARTS.map((p) => <th key={p}>{PART_INFO[p].icon} {PART_INFO[p].title.replace(/^Work (with|in) /, "")}</th>)}<th>Overall</th><th>Last active</th><th /></tr>
                </thead>
                <tbody>
                  {students.map((s) => {
                    const rows = prog.get(s.id)!, pct = overallPct(rows), last = rows.reduce<Date | null>((a, r) => (r.lastActive && (!a || r.lastActive > a) ? r.lastActive : a), null);
                    return (
                      <tr key={s.id} className="border-t border-line align-top">
                        <td className="py-2 font-semibold">{s.name}</td>
                        {rows.map((r) => (
                          <td key={r.part} className="py-2 pr-3">
                            {r.project ? (
                              <div className="space-y-1">
                                <div className="text-xs">{r.project.icon} {r.project.title}</div>
                                <Progress value={r.progress!.pct} className="max-w-36" label={`${s.name}: ${r.project.title}`} />
                                <div className="text-xs text-muted">{r.progress!.stepsDone}/{r.progress!.steps} steps · quiz {r.progress!.quizBest ?? "–"}/{r.progress!.quizTotal} {r.progress!.complete && "· ✓"}</div>
                              </div>
                            ) : <span className="text-xs text-muted">Not chosen</span>}
                          </td>
                        ))}
                        <td className="py-2"><span className="font-bold">{pct}%</span> <Pill tone={tone(bandOf(pct))}>{bandOf(pct)}</Pill></td>
                        <td className="py-2 text-xs text-muted">{day(last)}</td>
                        <td className="py-2"><Link href={`/teacher/kaushal/student/${s.id}`} className="text-xs font-bold text-brand">Logbook →</Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <div className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            <p className="text-xs font-bold uppercase text-muted sm:col-span-2">Skill areas (class average of chosen projects)</p>
            {SKILLS.map((k) => { const v = avg(k); return <div key={k} className="flex items-center gap-3 text-sm"><span className="w-60 text-ink-2">{SKILL_INFO[k]}</span><Progress value={v ?? 0} className="max-w-40" label={SKILL_INFO[k]} /><span className="w-10 text-right font-bold">{v == null ? "–" : `${v}%`}</span></div>; })}
          </div>
          <p className="mt-4 text-xs text-muted">How it is worked out: logbook steps count 80% and the project quiz 20%. A step is done when every entry passes the automatic checks (enough of the student&apos;s own words, complete tables, photos, tools finished). A project is complete when all steps are done and the quiz is passed (6/10). Bands: Advanced 90%+, Proficient 70%+, Developing 40%+, otherwise Beginning.</p>
        </Card>
      ) : <Card><p className="text-ink-2">You do not teach a Class 6, 7 or 8 section. You can still read the projects below.</p></Card>}
      {grades.map((g) => (
        <Card key={g} title={`Class ${g} projects`}>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {projectsFor(g).map((p) => (
              <Link key={projectKey(p)} href={`/teacher/kaushal/project/${projectKey(p)}`} className="rounded-2xl border border-line p-4 hover:border-brand">
                <p className="text-xs font-bold text-muted">{PART_INFO[p.part].icon} {PART_INFO[p.part].title}</p>
                <p className="font-semibold">{p.icon} {p.title}</p>
                <p className="text-xs text-muted">{p.activities.length} activities · about {totalPeriods(p)} periods</p>
              </Link>
            ))}
          </div>
        </Card>
      ))}
      <p className="text-xs text-muted">Projects follow NCERT&apos;s <em>Kaushal Bodh</em> books (read free on <a href={NCERT_BOOKS} className="text-brand underline" target="_blank" rel="noreferrer">NCERT&apos;s textbook site</a>); all text here is our own.</p>
    </div>
  );
}
