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
        { href: "/teacher", label: "My classes", icon: "🏠" },
        { href: "/teacher/plan", label: "Year plan", icon: "🗓️" },
        { href: "/teacher/library", label: "Library", icon: "📚" },
        { href: "/teacher/generator", label: "Test generator", icon: "⚙️" },
        { href: "/teacher/tests", label: "Tests", icon: "📝" },
        { href: "/teacher/assignments", label: "Homework", icon: "📒" },
        { href: "/teacher/projects", label: "Projects", icon: "🚀" },
        ...(labs.scratch ? [{ href: "/teacher/coding", label: "Scratch Lab", icon: "💻" }] : []),
        ...(labs.python ? [{ href: "/teacher/python", label: "Python Lab", icon: "🐍" }] : []),
        ...((await schoolHasComputer(user.schoolId)) ? [{ href: "/teacher/computer", label: "Computer", icon: "🖥️" }] : []),
        ...(labs.kaushal ? [{ href: "/teacher/kaushal", label: "Kaushal Bodh", icon: "🛠️" }] : []),
        { href: "/teacher/curriculum", label: "Curriculum map", icon: "🧭" },
        { href: "/teacher/resources", label: "Resources", icon: "📂" },
        { href: "/teacher/questions", label: "Question bank", icon: "❓" },
        { href: "/teacher/visuals", label: "3-D explanations", icon: "🧊" },
        ...((await canUploadVideos(user)) ? [{ href: "/videos", label: "Concept videos", icon: "🎬" }] : []),
      ]}
    >
      {children}
    </AppShell>
  );
}
