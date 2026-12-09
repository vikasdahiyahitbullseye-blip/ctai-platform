import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { canUploadVideos } from "@/lib/videos";
import { schoolHasComputer } from "@/lib/computer";
import { schoolHasKaushal } from "@/lib/kaushal";

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("TEACHER", "ADMIN");
  return (
    <AppShell
      user={user}
      nav={[
        { href: "/teacher", label: "My classes" },
        { href: "/teacher/plan", label: "Year plan" },
        { href: "/teacher/library", label: "Library" },
        { href: "/teacher/generator", label: "Test generator" },
        { href: "/teacher/tests", label: "Tests" },
        { href: "/teacher/assignments", label: "Homework" },
        { href: "/teacher/projects", label: "Projects" },
        { href: "/teacher/coding", label: "Coding Lab" },
        { href: "/teacher/python", label: "Python Lab" },
        ...((await schoolHasComputer(user.schoolId)) ? [{ href: "/teacher/computer", label: "Computer" }] : []),
        ...((await schoolHasKaushal(user.schoolId)) ? [{ href: "/teacher/kaushal", label: "Kaushal Bodh" }] : []),
        { href: "/teacher/curriculum", label: "Curriculum map" },
        { href: "/teacher/resources", label: "Resources" },
        { href: "/teacher/questions", label: "Question bank" },
        { href: "/teacher/visuals", label: "3-D explanations" },
        ...((await canUploadVideos(user)) ? [{ href: "/videos", label: "Concept videos" }] : []),
      ]}
    >
      {children}
    </AppShell>
  );
}
