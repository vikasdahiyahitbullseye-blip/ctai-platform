// Student: one Kaushal Bodh project: what it is about, then the logbook steps and the quiz.
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { logbook, studentProject } from "@/lib/kaushal";
import { projectProgress, stepsOf, QUIZ_PASS } from "@/lib/kaushalCheck";
import { Progress, Pill, btn } from "@/components/ui";
import { ProjectHead, ProjectInfo } from "@/components/kaushal/Info";
import { SKILLS, SKILL_INFO } from "../../../../../prisma/content/kaushal";

export default async function StudentKaushalProject({ params }: { params: Promise<{ key: string }> }) {
  const user = await requireUser("STUDENT");
  const { key } = await params;
  const p = await studentProject(user, key);
  if (!p) redirect("/student/kaushal");
  const [book, quiz] = await Promise.all([logbook(user.id, key), prisma.kaushalQuizResult.findUnique({ where: { userId_project: { userId: user.id, project: key } } })]);
  const steps = stepsOf(p);
  const prog = projectProgress(p, Object.entries(book).filter(([, e]) => e.ok).map(([s]) => s), quiz?.best ?? null);
  const next = steps.find((s) => !book[s.id]?.ok);
  return (
    <div className="space-y-6">
      <Link href="/student/kaushal" className="text-sm font-bold text-brand">← Kaushal Bodh</Link>
      <ProjectHead p={p} />
      <section className="rounded-3xl border-2 border-brand/40 bg-brand/5 p-5" data-testid="kaushal-progress">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold">My progress: {prog.pct}% <Pill tone={prog.complete ? "good" : "brand"}>{prog.complete ? "Complete 🎉" : prog.band}</Pill></h2>
          {next ? <Link href={`/student/kaushal/${key}/${next.id}`} className={btn.primary} data-testid="kaushal-next">{prog.stepsDone ? "Continue" : "Start"}: {next.title.replace(/^Activity \d+: /, "")} →</Link>
            : !prog.complete && <Link href={`/student/kaushal/${key}/quiz`} className={btn.primary}>Take the quiz →</Link>}
        </div>
        <Progress value={prog.pct} className="mt-3" label="Project progress" />
        <div className="mt-3 grid gap-x-6 gap-y-1 text-xs sm:grid-cols-2">
          {SKILLS.map((k) => prog.skills[k] != null && <div key={k} className="flex items-center gap-2"><span className="w-56 font-bold text-ink-2">{SKILL_INFO[k]}</span><Progress value={prog.skills[k]!} className="h-1.5 max-w-32" label={SKILL_INFO[k]} /><span className="font-bold text-muted">{prog.skills[k]}%</span></div>)}
        </div>
      </section>
      <ProjectInfo p={p} />
      <section className="space-y-2">
        <h2 className="font-display text-xl font-extrabold">📒 My logbook</h2>
        <ol className="space-y-2" data-testid="kaushal-steps">
          {steps.map((s, i) => {
            const e = book[s.id];
            return (
              <li key={s.id}>
                <Link href={`/student/kaushal/${key}/${s.id}`} className={`flex items-center gap-3 rounded-2xl border-2 bg-surface px-4 py-3 hover:border-brand ${e?.ok ? "border-good/50" : "border-line"}`}>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${e?.ok ? "bg-good text-white" : e ? "bg-warn-soft text-warn" : "bg-surface-2 text-muted"}`}>{e?.ok ? "✓" : i + 1}</span>
                  <span className="flex-1 font-bold">{s.title}</span>
                  <span className="text-xs font-bold text-muted">{e?.ok ? "Done" : e ? "Needs more work" : `${s.periods} period${s.periods > 1 ? "s" : ""}`}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <Link href={`/student/kaushal/${key}/quiz`} className={`flex items-center gap-3 rounded-2xl border-2 bg-surface px-4 py-3 hover:border-brand ${quiz && quiz.best >= quiz.total * QUIZ_PASS ? "border-good/50" : "border-line"}`} data-testid="kaushal-quiz-link">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-2 text-sm" aria-hidden>❓</span>
              <span className="flex-1 font-bold">Project quiz (10 questions)</span>
              <span className="text-xs font-bold text-muted">{quiz ? `Best ${quiz.best} / ${quiz.total}` : `Pass: ${Math.ceil(p.quiz.length * QUIZ_PASS)} / ${p.quiz.length}`}</span>
            </Link>
          </li>
        </ol>
      </section>
    </div>
  );
}
