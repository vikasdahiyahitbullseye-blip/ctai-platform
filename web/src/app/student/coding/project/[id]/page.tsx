// A student's program in the Scratch Lab editor, with the exercise instructions, hand-in and the teacher's feedback.
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { canEdit, projectFor, STATUS_LABEL } from "@/lib/coding";
import { deleteProject, renameProject, submitProject } from "@/app/actions/coding";
import { CodingEditor } from "@/components/CodingEditor";
import { Markdown } from "@/components/Markdown";
import { Pill, btn } from "@/components/ui";

export default async function StudentProject({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser("STUDENT");
  const p = await projectFor((await params).id);
  if (!p || p.ownerId !== user.id) notFound();
  const ex = p.exercise;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/student/coding" className="text-sm font-bold text-brand underline">← Scratch Lab</Link>
        {ex ? <h1 className="text-2xl font-extrabold">{p.title}</h1> : (
          <form action={renameProject.bind(null, p.id)} className="flex items-center gap-2">
            <input name="title" defaultValue={p.title} maxLength={80} aria-label="Program name" className="rounded-xl border border-line bg-surface px-3 py-1.5 text-xl font-extrabold" />
            <button className={btn.secondary}>Rename</button>
          </form>
        )}
        {ex && <Pill tone={p.status === "MARKED" ? "good" : p.status === "SUBMITTED" ? "brand" : "warn"}>{STATUS_LABEL[p.status]}</Pill>}
      </div>
      {ex && (
        <details open={p.status === "DRAFT"} className="rounded-2xl border-2 border-line bg-surface p-4">
          <summary className="cursor-pointer font-extrabold">📋 What to do{ex.dueAt ? ` · due ${ex.dueAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}` : ""} · {ex.maxMarks} marks</summary>
          <div className="mt-2"><Markdown text={ex.instructions} /></div>
        </details>
      )}
      {p.feedback && (
        <div className="rounded-2xl border-2 border-good bg-good-soft p-4" data-testid="coding-feedback">
          <div className="font-extrabold">{p.status === "MARKED" ? `✅ Marked: ${p.marks} / ${ex?.maxMarks}` : "↩ Your teacher returned this for changes"}</div>
          <p className="mt-1 whitespace-pre-line text-sm">{p.feedback}</p>
        </div>
      )}
      <CodingEditor projectId={p.id} hasFile={!!p.fileId} canSave={canEdit(user, p)} handIn={ex && p.status === "DRAFT" ? submitProject.bind(null, p.id) : undefined} />
      <div className="flex flex-wrap gap-3">
        {ex && p.status === "SUBMITTED" && <span className="self-center text-sm font-semibold">Handed in — your teacher will look at it soon. You can still run it.</span>}
        {!ex && <form action={deleteProject.bind(null, p.id)}><button className={btn.secondary}>🗑 Delete this program</button></form>}
      </div>
    </div>
  );
}
