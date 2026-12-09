// Student: one logbook step of a Kaushal Bodh project: what to do, then the logbook entry, checked on save.
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { schoolHasLab } from "@/lib/labs";
import { parseData, studentProject } from "@/lib/kaushal";
import { checkStep, publicField, stepsOf } from "@/lib/kaushalCheck";
import { Pill } from "@/components/ui";
import { ActivityInfo } from "@/components/kaushal/Info";
import { StepForm } from "@/components/kaushal/StepForm";
import { SKILL_INFO } from "../../../../../../prisma/content/kaushal";

const EXTRA: Record<string, string> = {
  others: "Talk to people who do this kind of work, or to classmates and family who helped you. What did they teach you?",
  time: "Look back at your project. Make a list of what you did and how long each part took.",
  think: "Think about your whole project and answer in your own words.",
};

export default async function StudentKaushalStep({ params }: { params: Promise<{ key: string; step: string }> }) {
  const user = await requireUser("STUDENT");
  const { key, step } = await params;
  const p = await studentProject(user, key);
  if (!p) redirect("/student/kaushal");
  const steps = stepsOf(p), i = steps.findIndex((s) => s.id === step);
  if (i < 0) redirect(`/student/kaushal/${key}`);
  const s = steps[i];
  const entry = await prisma.kaushalEntry.findUnique({ where: { userId_project_step: { userId: user.id, project: key, step } } });
  const data = parseData(entry?.data);
  const next = steps[i + 1] ? { href: `/student/kaushal/${key}/${steps[i + 1].id}`, label: steps[i + 1].title.replace(/^Activity \d+: /, "") } : { href: `/student/kaushal/${key}/quiz`, label: "Project quiz" };
  const activity = s.id.startsWith("a") ? p.activities[Number(s.id.slice(1)) - 1] : null;
  return (
    <div className="space-y-5">
      <Link href={`/student/kaushal/${key}`} className="text-sm font-bold text-brand">← {p.icon} {p.title}</Link>
      <div className="rounded-3xl border-2 border-line bg-surface p-5 shadow-sm">
        <p className="text-sm font-bold text-muted">Step {i + 1} of {steps.length}</p>
        <h1 className="font-display text-2xl font-extrabold">{s.title}</h1>
        <p className="mt-2 flex flex-wrap gap-1">{s.skills.map((k) => <Pill key={k} tone="brand">{SKILL_INFO[k]}</Pill>)}</p>
        <div className="mt-4">{activity ? <ActivityInfo a={activity} /> : <p className="text-ink-2">{EXTRA[s.id]}</p>}</div>
      </div>
      <h2 className="font-display text-xl font-extrabold">📒 My logbook</h2>
      <StepForm project={key} step={step} fields={s.fields.map(publicField)} initial={data} initialResults={entry ? checkStep(s, data).results : null} next={next} scratchLab={await schoolHasLab(user.schoolId, "scratch")} />
    </div>
  );
}
