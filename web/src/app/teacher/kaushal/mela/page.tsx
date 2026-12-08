import { requireUser } from "@/lib/auth";
import { KaushalMela } from "@/components/kaushal/Mela";

export default async function TeacherMela() {
  const user = await requireUser("TEACHER", "ADMIN");
  return <KaushalMela schoolId={user.schoolId} back="/teacher/kaushal" />;
}
