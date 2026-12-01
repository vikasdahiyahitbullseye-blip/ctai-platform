import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentSection } from "@/lib/student";
import { dashboardSkills } from "@/lib/constants";
import { skillName } from "@/lib/progress";
import { Card, PageHeader, Progress, btn, Empty } from "@/components/ui";
import { startPractice } from "@/app/actions/student";
import { adventure } from "@/lib/adventure";
import { LEVEL_LABEL } from "@/lib/chapterMastery";
import Link from "next/link";

export default async function PracticePage() {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  if (!section) return <Empty>Not enrolled.</Empty>;
  const chapters = await prisma.chapter.findMany({
    where: { classLevel: section.classLevel },
    orderBy: [{ part: "desc" }, { number: "asc" }],
    include: { _count: { select: { questions: { where: { isPuzzle: false } } } } },
  });
  const responses = await prisma.response.findMany({
    where: { attempt: { userId: user.id }, correct: { not: null } },
    select: { correct: true, question: { select: { chapterId: true } } },
  });
  const stats = new Map<string, { n: number; c: number }>();
  for (const r of responses) {
    const s = stats.get(r.question.chapterId) ?? { n: 0, c: 0 };
    s.n++;
    if (r.correct) s.c++;
    stats.set(r.question.chapterId, s);
  }
  const parts = [...new Set(chapters.map((c) => c.part))];
  const adv = await adventure(prisma, user.id, section.classLevel);
  const island = new Map(adv.islands.map((i) => [i.id, i]));

  return (
    <div>
      <PageHeader title="Practice" subtitle="Each set has 15 questions covering every kind of question in the chapter. A set starts at your level for that chapter, then gets harder when you're on a roll and easier when you need help. Master a chapter and we'll suggest the next one."
        action={<Link href="/student/solved" className={btn.secondary} data-testid="view-solved">📖 View solved questions</Link>} />
      <Card title="Practise a thinking skill" className="mb-6">
        <div className="flex flex-wrap gap-2">
          {dashboardSkills(section.classLevel).map((s) => (
            <form key={s} action={startPractice}>
              <input type="hidden" name="skill" value={s} />
              <button className={btn.secondary}>{skillName(s)}</button>
            </form>
          ))}
        </div>
      </Card>
      {parts.map((part) => (
        <Card key={part} title={part === "CT" ? "Computational Thinking — chapters" : "Artificial Intelligence — chapters"} className="mb-6">
          <ul className="grid gap-3 sm:grid-cols-2">
            {chapters.filter((c) => c.part === part).map((c) => {
              const s = stats.get(c.id);
              const acc = s ? Math.round((s.c / s.n) * 100) : null;
              const available = c._count.questions > 0;
              return (
                <li key={c.id} className={`flex flex-col justify-between gap-3 rounded-xl border p-4 ${adv.next?.id === c.id ? "border-accent ring-2 ring-accent/30" : "border-line"}`}>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">Chapter {c.number}
                      {adv.next?.id === c.id && <span className="rounded-full bg-accent px-2 py-0.5 font-bold text-white">Suggested next</span>}
                      {island.get(c.id)?.state.mastered ? <span className="rounded-full bg-good-soft px-2 py-0.5 font-bold text-good">🏆 Mastered</span>
                        : island.get(c.id)?.state.answered ? <span className="rounded-full bg-surface-2 px-2 py-0.5 font-bold">Level: {LEVEL_LABEL[island.get(c.id)!.state.level]}</span> : null}
                    </div>
                    <div className="font-semibold">{c.title}</div>
                  </div>
                  {available ? (
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <Progress value={acc ?? 0} label={`Accuracy in ${c.title}`} />
                        <div className="mt-1 text-xs text-muted">{acc === null ? "Not started" : <>{acc}% correct · <Link href={`/student/solved?ch=${c.id}`} className="font-semibold text-brand underline" data-testid="chapter-solved">{s!.n} answered — see solutions</Link></>}</div>
                      </div>
                      <form action={startPractice}>
                        <input type="hidden" name="chapterId" value={c.id} />
                        <button className={btn.primary}>Practise</button>
                      </form>
                    </div>
                  ) : (
                    <div className="text-xs text-muted">Questions coming soon</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
