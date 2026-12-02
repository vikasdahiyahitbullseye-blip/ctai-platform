// An open project for students: what it is about, its steps, and buttons to start a team or join a classmate's.
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentSection } from "@/lib/student";
import { sectionAllows } from "@/lib/unlocks";
import { PHASES } from "@/lib/projects";
import { Markdown } from "@/components/Markdown";
import { SubjectChips } from "@/components/ProjectBits";
import { Card, PageHeader, btn } from "@/components/ui";
import { joinOpenTeam, startOpenProject } from "@/app/actions/unlocks";

export default async function OpenProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  const kit = await prisma.projectKit.findUnique({ where: { id }, include: { milestones: { orderBy: { position: "asc" } } } });
  if (!section || !kit || !kit.published || kit.kind !== "PROJECT" || kit.classLevel !== section.classLevel) notFound();
  if (!(await sectionAllows(prisma, section, "PROJECT", kit.id))) notFound();
  const run = await prisma.projectRun.findFirst({ where: { kitId: kit.id, sectionId: section.id, selfServe: true, status: "ACTIVE" }, include: { teams: { include: { members: { include: { user: true } } }, orderBy: { name: "asc" } } } });
  const mine = run?.teams.find((t) => t.members.some((m) => m.userId === user.id));
  if (mine) redirect(`/student/projects/${mine.id}`);
  return (
    <div className="space-y-6">
      <PageHeader title={<span>{kit.emoji} {kit.title}</span>} subtitle={kit.tagline} action={<Link href="/student/projects" className="text-sm text-brand underline">← My projects</Link>} />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card title="What is this project about?">
          <p className="text-lg font-semibold text-brand-ink">“{kit.drivingQuestion}”</p>
          <p className="mt-3 text-ink-2">{kit.overview}</p>
          <div className="mt-3 space-y-2 text-sm"><SubjectChips codes={kit.subjects.split(",")} /><div><strong>You will make:</strong> {kit.finalProduct}</div></div>
        </Card>
        <Card title="Get started">
          <div className="space-y-4" data-testid="open-project-start">
            <form action={startOpenProject.bind(null, kit.id)}>
              <button className={`${btn.primary} w-full`}>🚀 Start my own team</button>
            </form>
            {run && run.teams.length > 0 && (
              <div>
                <div className="mb-2 text-sm font-bold">…or join a classmate&apos;s team</div>
                <ul className="space-y-2">
                  {run.teams.map((t) => (
                    <li key={t.id} className="flex items-center justify-between gap-2 rounded-xl border border-line p-2 text-sm">
                      <span><strong>{t.name}</strong><br /><span className="text-muted">{t.members.map((m) => m.user.name.split(" ")[0]).join(", ")}</span></span>
                      {t.members.length >= 5 ? <span className="text-xs text-muted">Full</span> : (
                        <form action={joinOpenTeam.bind(null, kit.id, t.id)}><button className={btn.secondary}>Join</button></form>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="text-xs text-muted">Teams can have up to 5 students. Your teacher checks each step you hand in.</p>
          </div>
        </Card>
      </div>
      <Card title={`The ${kit.milestones.length} steps`}>
        <ol className="space-y-3">
          {kit.milestones.map((m) => (
            <li key={m.id} className="rounded-2xl border border-line p-4">
              <div className="flex items-center gap-2"><span className="text-xl" aria-hidden>{PHASES[m.phase]?.emoji}</span><strong>{m.position}. {m.title}</strong></div>
              <div className="mt-1 text-sm"><Markdown text={m.studentTask} /></div>
              <div className="mt-1 text-xs text-muted">Hand in: {m.deliverable}</div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
