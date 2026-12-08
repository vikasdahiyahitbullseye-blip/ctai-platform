// Kaushal Mela: the school's gallery of completed Kaushal Bodh projects.
import { requireUser } from "@/lib/auth";
import { KaushalMela } from "@/components/kaushal/Mela";

export default async function StudentMela() {
  const user = await requireUser("STUDENT");
  return <KaushalMela schoolId={user.schoolId} back="/student/kaushal" />;
}
