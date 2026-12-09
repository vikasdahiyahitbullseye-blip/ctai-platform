// A program in the Scratch Lab editor for a teacher: their own program (editable), or a student's (run it and mark it).
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { canEdit, canMark, canView, projectFor, STATUS_LABEL } from "@/lib/coding";
import { deleteProject, markProject, renameProject } from "@/app/actions/coding";
import { CodingEditor } from "@/components/CodingEditor";
import { Markdown } from "@/components/Markdown";
import { Card, Pill, btn } from "@/components/ui";

export default async function TeacherProject({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const p = await projectFor((await params).id);
  if (!p || !canView(user, p)) notFound();
  const own = p.ownerId === user.id, ex = p.exercise;
  const field = "w-full rounded-xl border border-line bg-surface px-3 py-2";
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link href={ex ? `/teacher/coding/exercise/${ex.id}` : "/teacher/coding"} className="text-sm font-bold text-brand underline">← {ex ? ex.title : "Scratch Lab"}</Link>
        {own && !ex ? (
          <form action={renameProject.bind(null, p.id)} className="flex items-center gap-2">
            <input name="title" defaultValue={p.title} maxLength={80} aria-label="Program name" className="rounded-xl border border-line bg-surface px-3 py-1.5 text-xl font-extrabold" />
            <button className={btn.secondary}>Rename</button>
          </form>
        ) : <h1 className="text-2xl font-extrabold">{p.owner.name} — {p.title}</h1>}
        {ex && <Pill tone={p.status === "MARKED" ? "good" : p.status === "SUBMITTED" ? "brand" : "warn"}>{STATUS_LABEL[p.status]}</Pill>}
        {p.fileId && <a className="text-sm text-brand underline" href={`/api/coding/projects/${p.id}/file`}>Download (.sb3)</a>}
      </div>
      {ex && <details className="rounded-2xl border-2 border-line bg-surface p-4"><summary className="cursor-pointer font-extrabold">📋 Exercise instructions · {ex.maxMarks} marks</summary><div className="mt-2"><Markdown text={ex.instructions} /></div></details>}
      {p.fileId || own ? <CodingEditor projectId={p.id} hasFile={!!p.fileId} canSave={canEdit(user, p)} /> : <Card><p>The student has not saved a program yet.</p></Card>}
      {canMark(user, p) && (
        <Card title={p.status === "SUBMITTED" ? "Mark this program" : p.status === "MARKED" ? `Marked: ${p.marks} / ${ex!.maxMarks}` : "The student is still working on it"}>
          <form action={markProject.bind(null, p.id)} className="grid gap-3 md:grid-cols-[140px_1fr]" data-testid="coding-mark-form">
            <label className="text-sm font-semibold">Marks (out of {ex!.maxMarks})<input type="number" name="marks" min={0} max={ex!.maxMarks} defaultValue={p.marks ?? undefined} className={field} /></label>
            <label className="text-sm font-semibold">Feedback for the student<textarea name="feedback" rows={3} maxLength={2000} defaultValue={p.feedback ?? ""} className={field} placeholder="What works well, and one thing to improve." /></label>
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <button name="action" value="mark" className={btn.primary}>Save marks</button>
              {p.status !== "DRAFT" && <button name="action" value="return" className={btn.secondary}>↩ Return for changes</button>}
            </div>
          </form>
        </Card>
      )}
      {own && !ex && <form action={deleteProject.bind(null, p.id)}><button className={btn.secondary}>🗑 Delete this program</button></form>}
    </div>
  );
}
