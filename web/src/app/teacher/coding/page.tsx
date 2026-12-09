// Scratch Lab for teachers: set exercises for a class (with an optional starter program) and keep your own programs.
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { teacherSections } from "@/lib/teacher";
import { createExercise, createProject } from "@/app/actions/coding";
import { PageHeader, Card, Pill, Empty, btn } from "@/components/ui";

export default async function TeacherCoding() {
  const user = await requireUser("TEACHER", "ADMIN");
  const sections = (await teacherSections(user.id)).map((s) => s.section);
  const [exercises, mine] = await Promise.all([
    prisma.codingExercise.findMany({ where: { sectionId: { in: sections.map((s) => s.id) } }, include: { section: true, projects: { select: { status: true } } }, orderBy: { createdAt: "desc" } }),
    prisma.codingProject.findMany({ where: { ownerId: user.id, exerciseId: null }, orderBy: { updatedAt: "desc" } }),
  ]);
  const field = "w-full rounded-xl border border-line bg-surface px-3 py-2";
  return (
    <div className="space-y-6">
      <PageHeader title="💻 Scratch Lab" subtitle="Block-based programming in the browser, using the open-source Scratch 3 editor. Set an exercise for a class, start students from a ready-made program if you like, then run and mark what they hand in."
        action={<Link href="/teacher/coding/learn" className={btn.secondary} data-testid="coding-course">📘 Course: chapters and theory (Classes 3–8)</Link>} />
      <Card title="Exercises">
        {exercises.length === 0 ? <Empty>No exercises yet — set one below.</Empty> : (
          <ul className="divide-y divide-line">
            {exercises.map((ex) => {
              const n = (s: string) => ex.projects.filter((p) => p.status === s).length;
              return (
                <li key={ex.id} className="flex flex-wrap items-center gap-3 py-3">
                  <Link href={`/teacher/coding/exercise/${ex.id}`} className="font-bold text-brand underline">{ex.title}</Link>
                  <Pill>Class {ex.section.classLevel}{ex.section.section}</Pill>
                  <span className="text-sm text-muted">{ex.projects.length} started · {n("SUBMITTED")} to mark · {n("MARKED")} marked</span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
      <Card title="Set an exercise">
        {sections.length === 0 ? <Empty>You are not assigned to a class yet.</Empty> : (
          <form action={createExercise} className="grid gap-3 md:grid-cols-2" data-testid="coding-exercise-form">
            <label className="text-sm font-semibold">Class
              <select name="sectionId" className={field} required>{sections.map((s) => <option key={s.id} value={s.id}>Class {s.classLevel}{s.section}</option>)}</select>
            </label>
            <label className="text-sm font-semibold">Title<input name="title" required maxLength={80} placeholder="e.g. Make the cat dance" className={field} /></label>
            <label className="text-sm font-semibold md:col-span-2">Instructions for students
              <textarea name="instructions" required rows={5} maxLength={4000} className={field} placeholder={"What should the program do? For example:\n- When the green flag is clicked, the cat says Hello.\n- It moves 10 steps 4 times, using a repeat block."} />
            </label>
            <label className="text-sm font-semibold">Starter program (optional) — upload a .sb3 file
              <input type="file" name="starter" accept=".sb3" className={field} />
            </label>
            <label className="text-sm font-semibold">…or start from one of your programs
              <select name="fromProject" className={field} defaultValue=""><option value="">— none —</option>{mine.filter((p) => p.fileId).map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</select>
            </label>
            <label className="text-sm font-semibold">Marks<input type="number" name="maxMarks" min={1} max={100} defaultValue={10} className={field} /></label>
            <label className="text-sm font-semibold">Due date (optional)<input type="date" name="dueAt" className={field} /></label>
            <div className="md:col-span-2"><button className={btn.primary}>Set the exercise</button></div>
          </form>
        )}
      </Card>
      <Card title="My programs" action={
        <form action={createProject} className="flex gap-2">
          <input name="title" placeholder="Program name" maxLength={80} className="w-44 rounded-xl border border-line bg-surface px-3 py-2 text-sm" aria-label="Name of your new program" />
          <button className={btn.secondary}>+ New program</button>
        </form>}>
        <p className="mb-3 text-sm text-muted">Build a starter or a demo here, save it, and choose it when you set an exercise. Students get their own copy.</p>
        {mine.length === 0 ? <Empty>No programs yet.</Empty> : (
          <ul className="flex flex-wrap gap-2">{mine.map((p) => <li key={p.id}><Link href={`/teacher/coding/project/${p.id}`} className="block rounded-xl border border-line px-3 py-2 text-sm font-semibold hover:border-brand">{p.title}</Link></li>)}</ul>
        )}
      </Card>
    </div>
  );
}
