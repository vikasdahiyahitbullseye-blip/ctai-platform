"use server";
// Checks a Scratch Lab chapter's practice answers. Students' results are saved (best score, last score, tries) and
// earn XP only for new correct answers beyond their best, so repeating a quiz can't farm XP. Staff can try it unsaved.
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { requireLab } from "@/lib/labs";
import { addXp } from "@/lib/progress";
import { XP } from "@/lib/gamification";
import { chapterFor } from "@/lib/scratchCourse";
import { grade } from "@/lib/codingPractice";
import { studentCodingClass } from "@/lib/student";

export async function checkCodingPractice(cls: number, n: number, answers: (string | null)[]) {
  const user = await requireUser("STUDENT", "TEACHER", "ADMIN");
  await requireLab(user, "scratch");
  const found = chapterFor(Number(cls), Number(n));
  if (!found || !Array.isArray(answers)) throw new Error("Chapter not found");
  const { checked, score, total } = grade(found.course.cls, found.chapter.n, answers.slice(0, 50).map((a) => (a == null ? null : String(a).slice(0, 40))));
  if (user.role !== "STUDENT") return { checked, score, total, best: score, xp: 0, saved: false };
  const own = await studentCodingClass(user.id);
  if (own !== null && own !== found.course.cls) throw new Error("These lessons are for another class.");
  const key = { userId_classLevel_chapter: { userId: user.id, classLevel: found.course.cls, chapter: found.chapter.n } };
  const before = await prisma.codingPracticeResult.findUnique({ where: key });
  const best = Math.max(before?.best ?? 0, score);
  await prisma.codingPracticeResult.upsert({
    where: key,
    create: { userId: user.id, classLevel: found.course.cls, chapter: found.chapter.n, total, best, last: score },
    update: { total, best, last: score, tries: { increment: 1 } },
  });
  const xp = (best - (before?.best ?? 0)) * XP.PRACTICE_CORRECT;
  await addXp(prisma, user.id, xp, `Coding practice: Class ${found.course.cls} chapter ${found.chapter.n}`);
  revalidatePath(`/student/coding/learn/${found.course.cls}`);
  return { checked, score, total, best, xp, saved: true };
}
