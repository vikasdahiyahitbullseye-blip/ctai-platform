// One Scratch Lab exercise: its instructions and every student's program, with status and marks.
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { requireSectionAccess } from "@/lib/teacher";
import { STATUS_LABEL } from "@/lib/coding";
import { PageHeader, Card, Pill } from "@/components/ui";
import { Markdown } from "@/components/Markdown";

export default async function CodingExercisePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const ex = await prisma.codingExercise.findUnique({ where: { id: (await params).id }, include: { section: true, projects: true } });
  if (!ex) notFound();
  await requireSectionAccess(user.id, ex.sectionId);
  const { created } = await searchParams;
  const students = (await prisma.enrollment.findMany({ where: { sectionId: ex.sectionId, user: { active: true } }, include: { user: true } })).map((e) => e.user).sort((a, b) => a.name.localeCompare(b.name));
  const byStudent = new Map(ex.projects.map((p) => [p.ownerId, p]));
  return (
    <div className="space-y-6">
      <Link href="/teacher/coding" className="text-sm font-bold text-brand underline">← Scratch Lab</Link>
      <PageHeader title={ex.title} subtitle={`Class ${ex.section.classLevel}${ex.section.section} · ${ex.maxMarks} marks${ex.dueAt ? ` · due ${ex.dueAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}` : ""}${ex.starterId ? " · with a starter program" : ""}`} />
      {created && <div className="rounded-2xl border-2 border-good bg-good-soft p-3 font-semibold">✅ Exercise set. Students of the class see it in their Scratch Lab.</div>}
      <Card title="Instructions"><Markdown text={ex.instructions} />{ex.starterId && <p className="mt-2 text-sm"><a className="text-brand underline" href={`/api/coding/exercises/${ex.id}/starter`}>Download the starter program (.sb3)</a></p>}</Card>
      <Card title={`Students (${students.length})`}>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-muted"><th className="py-2">Student</th><th>Status</th><th>Marks</th><th>Last change</th><th /></tr></thead>
          <tbody>
            {students.map((s) => {
              const p = byStudent.get(s.id);
              return (
                <tr key={s.id} className="border-t border-line" data-testid="coding-row">
                  <td className="py-2 font-semibold">{s.name}</td>
                  <td>{p ? <Pill tone={p.status === "MARKED" ? "good" : p.status === "SUBMITTED" ? "brand" : "warn"}>{STATUS_LABEL[p.status]}</Pill> : <span className="text-muted">Not started</span>}</td>
                  <td>{p?.status === "MARKED" ? `${p.marks} / ${ex.maxMarks}` : "—"}</td>
                  <td className="text-muted">{p ? p.updatedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "—"}</td>
                  <td>{p && <Link className="font-bold text-brand underline" href={`/teacher/coding/project/${p.id}`}>{p.status === "SUBMITTED" ? "Open and mark" : "Open"}</Link>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
