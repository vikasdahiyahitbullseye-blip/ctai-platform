// Opens the course at the teacher's first class (or Class 3).
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { teacherSections } from "@/lib/teacher";
import { courseFor, COURSE_CLASSES } from "@/lib/scratchCourse";

export default async function TeacherLearnHome() {
  const user = await requireUser("TEACHER", "ADMIN");
  const first = (await teacherSections(user.id)).map((s) => s.section.classLevel).sort((a, b) => a - b).find((c) => courseFor(c));
  redirect(`/teacher/coding/learn/${first ?? COURSE_CLASSES[0]}`);
}
