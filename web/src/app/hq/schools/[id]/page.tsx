import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { Card, PageHeader, btn } from "@/components/ui";
import { EditSchoolForm } from "@/components/EditForms";
import { ComputerPlanForm } from "@/components/ComputerPlanForm";
import { schoolPlan } from "@/lib/computer";
import { LAB_NAMES, schoolLabs, type LabKey } from "@/lib/labs";
import { setSchoolLab } from "@/app/actions/labs";
import { MODULES, PLAN_CLASSES, UNITS, partLabel } from "../../../../../prisma/content/computer";

const LABS: { key: LabKey; icon: string; about: string }[] = [
  { key: "scratch", icon: "💻", about: "Block programming with the Scratch editor inside the platform, for Classes 3–8: lessons, practice, chapter tests and exercises the teacher sets and marks." },
  { key: "python", icon: "🐍", about: "Python for Classes 6–8: lessons, exercises that Python checks in the browser, practice and chapter tests." },
  { key: "kaushal", icon: "🛠️", about: "Vocational projects for Classes 6–8 with logbooks that are checked automatically, and a progress report for teachers." },
];

export default async function EditSchool({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("SUPERADMIN");
  const { id } = await params;
  const s = await prisma.school.findUnique({ where: { id }, include: { group: true, users: { where: { role: "ADMIN" }, select: { name: true, username: true } } } });
  if (!s || s.isHq) notFound();
  const { granted, plan } = await schoolPlan(s.id);
  const labs = await schoolLabs(s.id);
  const modules = MODULES.map((m) => ({
    ...m,
    parts: UNITS.filter((u) => u.module === m.key).map((u) => ({ part: u.part, label: partLabel(u.part), title: u.title, ready: u.lessons.length > 0 })),
  }));
  return (
    <div className="space-y-6">
      <PageHeader title="Edit school" subtitle={s.name} action={<Link href="/hq" className="text-sm font-semibold text-brand">← Back to schools</Link>} />
      <Card title="School details"><EditSchoolForm school={{ id: s.id, name: s.name, city: s.city, code: s.code, session: s.session }} /></Card>
      <Card title="🖥️ Computer modules">
        <ComputerPlanForm schoolId={s.id} modules={modules} classes={[...PLAN_CLASSES]} granted={granted}
          plan={Object.fromEntries(plan.map((r) => [`${r.classLevel}_${r.module}`, r.part]))} />
      </Card>
      <Card title="🧪 Add-on labs">
        <p className="mb-3 text-sm text-ink-2">Give these only to the schools that have taken them. A lab that is off does not appear in the school&apos;s menus, and its pages are closed. Switching a lab off keeps the students&apos; work; switching it on again brings it back.</p>
        <ul className="divide-y divide-line">
          {LABS.map((l) => (
            <li key={l.key} className="flex flex-wrap items-center gap-3 py-3" data-testid={`lab-${l.key}`}>
              <span className="text-2xl" aria-hidden>{l.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{LAB_NAMES[l.key]} <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-bold ${labs[l.key] ? "bg-good-soft text-good" : "bg-surface-2 text-muted"}`} data-testid={`lab-${l.key}-state`}>{labs[l.key] ? "On" : "Off"}</span></div>
                <div className="text-sm text-ink-2">{l.about}</div>
              </div>
              <form action={setSchoolLab.bind(null, s.id, l.key, !labs[l.key])}>
                <button className={labs[l.key] ? btn.secondary : btn.primary} data-testid={`lab-${l.key}-toggle`}>{labs[l.key] ? "Switch off" : "Switch on"}</button>
              </form>
            </li>
          ))}
        </ul>
        {labs.kaushal && !labs.scratch && <p className="mt-2 rounded-xl bg-warn-soft p-3 text-sm text-ink-2">Kaushal Bodh is on but the Scratch Lab is off. The Class 6 Scratch project will ask students to build it in the school&apos;s own Scratch editor and tick it themselves, instead of the platform finding their saved program.</p>}
      </Card>
      <Card title="People">
        <p className="text-sm text-ink-2">School admins: {s.users.map((u) => `${u.name} (${u.username})`).join(", ") || "none"}. {s.group ? `Part of ${s.group.name}.` : ""}</p>
        <p className="mt-1 text-xs text-muted">The school&apos;s own admin (or its group admin) edits its students, teachers and admins.</p>
      </Card>
    </div>
  );
}
