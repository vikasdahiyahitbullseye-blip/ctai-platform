// Teacher: the school's Computer modules plan and the units each class studies.
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { schoolUnits } from "@/lib/computer";
import { ComputerPlanTable } from "@/components/ComputerPlanTable";
import { Card, Empty, PageHeader, Pill } from "@/components/ui";
import { moduleOf, partLabel, unitKey } from "../../../../prisma/content/computer";

export default async function TeacherComputer() {
  const user = await requireUser("TEACHER", "ADMIN");
  const units = await schoolUnits(user.schoolId);
  return (
    <div className="space-y-6">
      <PageHeader title="🖥️ Computer" subtitle="Lessons, practice questions and unit tests for the Computer modules your school uses. Open a unit to teach from it and to see your students' results." />
      {units.length === 0 ? <Card><Empty>Your school has no Computer modules yet.</Empty></Card> : (
        <>
          <ComputerPlanTable schoolId={user.schoolId} />
          <Card title="Units">
            <ul className="grid gap-3 md:grid-cols-2" data-testid="teacher-units">
              {units.map(({ unit: u, classes }) => {
                const m = moduleOf(u.module);
                return (
                  <li key={unitKey(u)}>
                    <Link href={`/teacher/computer/${unitKey(u)}`} className="block rounded-2xl border border-line p-4 hover:border-brand">
                      <span className="text-sm text-muted">{m.icon} {m.title} · {partLabel(u.part)}</span>
                      <span className="block font-display text-lg font-bold">{u.title}</span>
                      <span className="mt-1 flex flex-wrap gap-2 text-xs">{classes.map((c) => <Pill key={c} tone="brand">Class {c}</Pill>)}
                        {u.lessons.length ? <Pill>{u.lessons.length} lessons</Pill> : <Pill tone="warn">Coming soon</Pill>}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Card>
        </>
      )}
    </div>
  );
}
