import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { Card, PageHeader, btn } from "@/components/ui";
import { EditSchoolForm } from "@/components/EditForms";
import { ComputerPlanForm } from "@/components/ComputerPlanForm";
import { schoolPlan } from "@/lib/computer";
import { schoolHasKaushal } from "@/lib/kaushal";
import { setSchoolKaushal } from "@/app/actions/kaushal";
import { MODULES, PLAN_CLASSES, UNITS, partLabel } from "../../../../../prisma/content/computer";

export default async function EditSchool({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("SUPERADMIN");
  const { id } = await params;
  const s = await prisma.school.findUnique({ where: { id }, include: { group: true, users: { where: { role: "ADMIN" }, select: { name: true, username: true } } } });
  if (!s || s.isHq) notFound();
  const { granted, plan } = await schoolPlan(s.id);
  const kaushal = await schoolHasKaushal(s.id);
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
      <Card title="🛠️ Kaushal Bodh (vocational projects, Classes 6–8)">
        <form action={setSchoolKaushal.bind(null, s.id, !kaushal)} className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-ink-2" data-testid="kaushal-state">{kaushal ? "On: students of Classes 6–8 see Kaushal Bodh; teachers see the automatic progress report." : "Off: the school does not see Kaushal Bodh."}</span>
          <button className={kaushal ? btn.secondary : btn.primary} data-testid="kaushal-toggle">{kaushal ? "Switch off" : "Switch on"}</button>
        </form>
        <p className="mt-2 text-xs text-muted">Switching off hides the section; students&apos; logbooks are kept.</p>
      </Card>
      <Card title="People">
        <p className="text-sm text-ink-2">School admins: {s.users.map((u) => `${u.name} (${u.username})`).join(", ") || "none"}. {s.group ? `Part of ${s.group.name}.` : ""}</p>
        <p className="mt-1 text-xs text-muted">The school&apos;s own admin (or its group admin) edits its students, teachers and admins.</p>
      </Card>
    </div>
  );
}
