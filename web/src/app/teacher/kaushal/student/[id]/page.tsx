// Teacher: a student's Kaushal Bodh logbooks, read-only, with the automatic check result for every entry.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { logbook, progressFor, reportSections } from "@/lib/kaushal";
import { checkStep, publicField, stepsOf } from "@/lib/kaushalCheck";
import { PageHeader, Pill, Progress } from "@/components/ui";
import { StepForm } from "@/components/kaushal/StepForm";
import { PART_INFO, projectKey } from "../../../../../../prisma/content/kaushal";

export default async function TeacherKaushalStudent({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { id } = await params;
  const sections = await reportSections(user);
  const enr = await prisma.enrollment.findFirst({ where: { userId: id, sectionId: { in: sections.map((s) => s.id) } }, include: { user: true, section: true } });
  if (!enr) notFound();
  const rows = (await progressFor([id])).get(id)!;
  const books = await Promise.all(rows.map((r) => (r.project ? logbook(id, projectKey(r.project)) : Promise.resolve({}))));
  const quizzes = await prisma.kaushalQuizResult.findMany({ where: { userId: id } });
  return (
    <div className="space-y-6">
      <Link href={`/teacher/kaushal?section=${enr.sectionId}`} className="text-sm font-semibold text-brand">← Class {enr.section.classLevel}-{enr.section.section} report</Link>
      <PageHeader title={enr.user.name} subtitle="Kaushal Bodh logbooks (read-only; checked automatically)" />
      {rows.map((r, i) => {
        if (!r.project) return <section key={r.part} className="rounded-2xl border border-line bg-surface p-5"><h2 className="font-semibold">{PART_INFO[r.part].icon} {PART_INFO[r.part].title}</h2><p className="text-sm text-muted">No project chosen yet.</p></section>;
        const p = r.project, key = projectKey(p), book = books[i] as Awaited<ReturnType<typeof logbook>>, q = quizzes.find((x) => x.project === key);
        return (
          <section key={r.part} className="space-y-3 rounded-2xl border border-line bg-surface p-5" data-testid="student-logbook">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold">{PART_INFO[r.part].icon} {p.icon} {p.title}</h2>
              <span className="text-sm font-bold">{r.progress!.pct}% <Pill tone={r.progress!.complete ? "good" : "default"}>{r.progress!.complete ? "Complete" : r.progress!.band}</Pill></span>
            </div>
            <Progress value={r.progress!.pct} label={p.title} />
            <p className="text-xs text-muted">Quiz: {q ? `best ${q.best}/${q.total} in ${q.tries} tr${q.tries === 1 ? "y" : "ies"}` : "not taken"}</p>
            {stepsOf(p).map((s) => {
              const e = book[s.id];
              return (
                <details key={s.id} className="rounded-xl border border-line">
                  <summary className="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm font-semibold">
                    <span>{e?.ok ? "✅" : e ? "🟡" : "⬜"}</span>{s.title}
                    <span className="ml-auto text-xs font-normal text-muted">{e ? `updated ${e.updatedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}` : "not started"}</span>
                  </summary>
                  {e && <div className="p-3"><StepForm project={key} step={s.id} fields={s.fields.map(publicField)} initial={e.data} initialResults={checkStep(s, e.data).results} next={null} readOnly /></div>}
                </details>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
