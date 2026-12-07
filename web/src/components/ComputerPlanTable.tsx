// Read-only view of a school's Computer modules plan (school admins and teachers). Only the super-admin changes it.
import { schoolPlan } from "@/lib/computer";
import { MODULES, PLAN_CLASSES, UNITS, partLabel } from "../../prisma/content/computer";
import { Card } from "./ui";

export async function ComputerPlanTable({ schoolId, className = "" }: { schoolId: string; className?: string }) {
  const { granted, plan } = await schoolPlan(schoolId);
  if (!granted.length) return null;
  const mods = MODULES.filter((m) => granted.includes(m.key));
  const cell = (c: number, m: string) => {
    const r = plan.find((x) => x.classLevel === c && x.module === m);
    const u = r && UNITS.find((x) => x.module === r.module && x.part === r.part);
    return u ? <><span className="font-semibold">{partLabel(u.part)}</span><span className="block text-xs text-muted">{u.title}</span></> : <span className="text-muted">—</span>;
  };
  return (
    <Card title="🖥️ Computer modules plan" className={className}>
      <div className="overflow-x-auto" data-testid="computer-plan-table">
        <table className="w-full min-w-[560px] text-sm">
          <thead><tr className="text-left text-muted"><th className="p-2">Class</th>{mods.map((m) => <th key={m.key} className="p-2">{m.icon} {m.title}</th>)}</tr></thead>
          <tbody>{PLAN_CLASSES.map((c) => <tr key={c} className="border-t border-line"><td className="p-2 font-semibold">Class {c}</td>{mods.map((m) => <td key={m.key} className="p-2 align-top">{cell(c, m.key)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted">Set by Hitbullseye. To change which modules or parts your school uses, contact your Hitbullseye coordinator.</p>
    </Card>
  );
}
