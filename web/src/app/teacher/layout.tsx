import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { canUploadVideos } from "@/lib/videos";
import { schoolHasComputer } from "@/lib/computer";
import { schoolLabs } from "@/lib/labs";

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const labs = await schoolLabs(user.schoolId);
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
        ...(labs.scratch ? [{ href: "/teacher/coding", label: "Scratch Lab" }] : []),
        ...(labs.python ? [{ href: "/teacher/python", label: "Python Lab" }] : []),
        ...((await schoolHasComputer(user.schoolId)) ? [{ href: "/teacher/computer", label: "Computer" }] : []),
        ...(labs.kaushal ? [{ href: "/teacher/kaushal", label: "Kaushal Bodh" }] : []),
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
