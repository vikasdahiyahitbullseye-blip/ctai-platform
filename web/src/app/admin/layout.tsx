import { AppShell } from "@/components/AppShell";
import { requireSchoolAdmin } from "@/lib/auth";
import { canUploadVideos } from "@/lib/videos";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireSchoolAdmin();
  return (
    <AppShell
      user={user}
      nav={[
        ...(user.role === "GROUPADMIN" ? [{ href: "/group", label: `← All schools (${user.school.name})`, icon: "🏫" }] : []),
        { href: "/admin", label: "Overview", icon: "🏠" },
        { href: "/admin/classes", label: "Classes", icon: "🏫" },
        { href: "/admin/teachers", label: "Teachers", icon: "🧑‍🏫" },
        { href: "/admin/students", label: "Students", icon: "🎒" },
        { href: "/admin/import", label: "Bulk import", icon: "📥" },
        { href: "/admin/bulk-edit", label: "Bulk edit", icon: "✏️" },
        { href: "/admin/audit", label: "Activity log", icon: "📜" },
        ...((await canUploadVideos(user)) ? [{ href: "/videos", label: "Concept videos", icon: "🎬" }] : []),
      ]}
    >
      {children}
    </AppShell>
  );
}
