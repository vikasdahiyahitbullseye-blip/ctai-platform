// Scratch Lab for students: exercises set by the teacher for their class, and their own programs.
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentPythonClass, studentSection } from "@/lib/student";
import { levelFor } from "@/lib/pythonCourse";
import { schoolHasLab } from "@/lib/labs";
import { STATUS_LABEL } from "@/lib/coding";
import { courseFor } from "@/lib/scratchCourse";
import { createProject, startExercise } from "@/app/actions/coding";
import { PageHeader, Card, Pill, Empty, btn } from "@/components/ui";
import { Markdown } from "@/components/Markdown";

const tone = (s?: string) => (s === "MARKED" ? "good" : s === "SUBMITTED" ? "brand" : s ? "warn" : "default") as "good" | "brand" | "warn" | "default";

export default async function CodingLab() {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  const [exercises, mine] = await Promise.all([
    section ? prisma.codingExercise.findMany({ where: { sectionId: section.id }, include: { projects: { where: { ownerId: user.id } } }, orderBy: { createdAt: "desc" } }) : [],
    prisma.codingProject.findMany({ where: { ownerId: user.id, exerciseId: null }, orderBy: { updatedAt: "desc" } }),
  ]);
  const course = courseFor(section?.classLevel) ?? courseFor(3)!;
  const pyLevel = (await schoolHasLab(user.schoolId, "python")) ? levelFor(await studentPythonClass(user.id)) : null;
  return (
    <div className="space-y-6">
      <PageHeader title="💻 Scratch Lab" subtitle="Build programs with blocks: drag blocks together, press the green flag to run them, and save your work here. Your teacher's exercises are first." />
      <Link href={`/student/coding/learn/${course.cls}`} className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-brand/40 bg-brand/5 p-4 hover:border-brand" data-testid="coding-lessons">
        <span className="text-3xl">📘</span>
        <span className="flex-1"><span className="block font-extrabold">Coding lessons · Class {course.cls}</span><span className="text-sm text-ink-2">{course.chapters.length} chapters — {course.theme}. Learn the idea, see the blocks, then try it.</span></span>
        <span className="font-bold text-brand">Open →</span>
      </Link>
      {pyLevel && (
        <Link href={`/student/python/${pyLevel.cls}`} className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-good/40 bg-good/5 p-4 hover:border-good" data-testid="coding-python">
          <span className="text-3xl">🐍</span>
          <span className="flex-1"><span className="block font-extrabold">Python Lab · Level {pyLevel.level}</span><span className="text-sm text-ink-2">{pyLevel.title}: write real Python programs and let Python check them.</span></span>
          <span className="font-bold text-good">Open →</span>
        </Link>
      )}
      <Card title="Exercises from your teacher">
        {exercises.length === 0 ? <Empty>No coding exercises yet.</Empty> : (
          <ul className="grid gap-3 md:grid-cols-2">
            {exercises.map((ex) => {
              const p = ex.projects[0];
              return (
                <li key={ex.id} className="flex flex-col gap-3 rounded-2xl border-2 border-line p-4" data-testid="coding-exercise">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-extrabold">{ex.title}</span>
                    <Pill tone={tone(p?.status)}>{p ? STATUS_LABEL[p.status] : "Not started"}</Pill>
                    {p?.status === "MARKED" && <Pill tone="good">{p.marks} / {ex.maxMarks}</Pill>}
                  </div>
                  <div className="line-clamp-3 text-sm text-ink-2"><Markdown text={ex.instructions} /></div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                    {ex.dueAt && <span>Due {ex.dueAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>}
                    {ex.starterId && <span>Starts from a ready-made program</span>}
                  </div>
                  <form action={startExercise.bind(null, ex.id)}><button className={btn.primary}>{p ? "Open" : "Start"}</button></form>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
      <Card title="My programs" action={
        <form action={createProject} className="flex gap-2">
          <input name="title" placeholder="Name of your program" maxLength={80} className="w-48 rounded-xl border border-line bg-surface px-3 py-2 text-sm" aria-label="Name of your new program" />
          <button className={btn.primary} data-testid="coding-new">+ New program</button>
        </form>}>
        {mine.length === 0 ? <Empty>Make your own program: an animation, a story or a game.</Empty> : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mine.map((p) => (
              <li key={p.id}>
                <Link href={`/student/coding/project/${p.id}`} className="block rounded-2xl border-2 border-line p-4 hover:border-brand">
                  <div className="font-bold">{p.title}</div>
                  <div className="text-xs text-muted">Last changed {p.updatedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
