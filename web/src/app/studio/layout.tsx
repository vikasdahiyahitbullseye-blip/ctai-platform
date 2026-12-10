import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { canUploadVideos } from "@/lib/videos";

export default async function StudioLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("CONTENT", "SUPERADMIN");
  return (
    <AppShell
      user={user}
      nav={[
        { href: "/studio", label: "Studio home", icon: "🏠" },
        { href: "/studio/questions", label: "Questions", icon: "❓" },
        { href: "/studio/import", label: "Import", icon: "📥" },
        { href: "/studio/plan", label: "Teaching plan", icon: "🗓️" },
        { href: "/studio/resources", label: "Resources", icon: "📂" },
        { href: "/studio/projects", label: "Project kits", icon: "🧰" },
        { href: "/studio/connections", label: "Subject links", icon: "🔗" },
        ...((await canUploadVideos(user)) ? [{ href: "/videos", label: "Concept videos", icon: "🎬" }] : []),
        ...(user.role === "SUPERADMIN" ? [{ href: "/review", label: "Approve questions", icon: "✅" }, { href: "/hq", label: "HQ", icon: "🏢" }] : []),
      ]}
    >
      {children}
    </AppShell>
  );
}
