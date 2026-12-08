// Teacher: one Kaushal Bodh project to read before class: period plan, activities, logbook entries and quiz key.
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { schoolHasKaushal } from "@/lib/kaushal";
import { stepsOf } from "@/lib/kaushalCheck";
import { answerText } from "@/lib/codingPractice";
import { Card, Pill, btn } from "@/components/ui";
import { ActivityInfo, ProjectHead, ProjectInfo } from "@/components/kaushal/Info";
import { SKILL_INFO, projectByKey, type Field } from "../../../../../../prisma/content/kaushal";

const KIND: Record<Field["kind"], string> = { text: "written answer", choice: "choice (auto-marked)", number: "number", table: "table", checklist: "checklist", photo: "photo", tool: "in-platform tool" };

export default async function TeacherKaushalProject({ params }: { params: Promise<{ key: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { key } = await params;
  const p = projectByKey(key);
  if (!p || !(await schoolHasKaushal(user.schoolId))) notFound();
  const steps = stepsOf(p);
  let start = 1;
  return (
    <div className="space-y-6">
      <Link href="/teacher/kaushal" className="text-sm font-semibold text-brand">← Kaushal Bodh</Link>
      <ProjectHead p={p} />
      <div className="flex flex-wrap gap-2">
        <a href={`/api/kaushal/slides/${key}`} className={btn.primary} data-testid="kaushal-slides">⬇ Class slides (.pptx)</a>
        <Link href={`/teacher/kaushal/project/${key}/logbook`} className={btn.secondary} data-testid="kaushal-print">🖨 Printable logbook</Link>
      </div>
      <Card title="Period plan">
        <p className="mb-3 text-sm text-muted">Your role is to guide the hands-on work and keep it safe. Students record every step in their online logbook, which checks itself; their progress appears in your report.</p>
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted"><tr><th className="py-1">Periods</th><th>Step</th><th>Skill areas</th></tr></thead>
          <tbody>
            {steps.map((s) => {
              const from = start; start += s.periods;
              return <tr key={s.id} className="border-t border-line"><td className="py-1.5 tabular-nums">{s.periods > 1 ? `${from}–${from + s.periods - 1}` : from}</td><td>{s.title}</td><td className="text-xs text-muted">{s.skills.map((k) => SKILL_INFO[k]).join(" · ")}</td></tr>;
            })}
            <tr className="border-t border-line"><td className="py-1.5 tabular-nums">{start}</td><td>Project quiz (10 questions, on the platform)</td><td /></tr>
          </tbody>
        </table>
      </Card>
      <Card title="About the project"><ProjectInfo p={p} /></Card>
      {p.activities.map((a, i) => (
        <Card key={i} title={`Activity ${i + 1}: ${a.title}`} action={<Pill>{a.periods} period{a.periods > 1 ? "s" : ""}</Pill>}>
          <ActivityInfo a={a} />
          <div className="mt-4 rounded-xl bg-surface-2 p-3 text-sm">
            <p className="mb-1 font-semibold">Logbook entries (checked automatically)</p>
            <ul className="list-disc space-y-0.5 pl-5 text-ink-2">
              {a.fields.map((f) => <li key={f.id}>{f.label} <span className="text-xs text-muted">({KIND[f.kind]}{f.kind === "choice" && f.answer != null ? `: answer ${f.options[f.answer]}` : ""}{f.kind === "number" && f.answer != null ? `: answer ${f.answer}${f.unit ? ` ${f.unit}` : ""}` : ""})</span></li>)}
            </ul>
          </div>
        </Card>
      ))}
      <Card title="Think and answer (last logbook step)"><ol className="list-decimal space-y-1 pl-5 text-sm">{p.think.map((t, i) => <li key={i}>{t}</li>)}</ol></Card>
      <Card title="Project quiz: answer key">
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          {p.quiz.map((q, i) => <li key={i}><span className="font-medium">{q.q}</span><br /><span className="text-good">✓ {answerText(q)}</span> <span className="text-xs text-muted">{q.why}</span></li>)}
        </ol>
      </Card>
    </div>
  );
}
