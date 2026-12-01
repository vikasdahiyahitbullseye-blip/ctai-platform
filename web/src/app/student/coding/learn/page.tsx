// Sends the student to the lessons for their own class.
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { studentSection } from "@/lib/student";
import { courseFor, COURSE_CLASSES } from "@/lib/scratchCourse";

export default async function LearnHome() {
  const user = await requireUser("STUDENT");
  const section = await studentSection(user.id);
  redirect(`/student/coding/learn/${courseFor(section?.classLevel)?.cls ?? COURSE_CLASSES[0]}`);
}
