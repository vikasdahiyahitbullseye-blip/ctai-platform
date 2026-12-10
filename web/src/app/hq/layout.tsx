import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { canUploadVideos } from "@/lib/videos";

export default async function HqLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("SUPERADMIN");
  return <AppShell user={user} nav={[{ href: "/hq", label: "Schools", icon: "🏫" }, { href: "/review", label: "Approve questions", icon: "✅" }, { href: "/hq/staff", label: "Staff accounts", icon: "👥" }, { href: "/hq/slides", label: "Class slides", icon: "🖼️" }, { href: "/hq/settings", label: "Settings", icon: "⚙️" }, { href: "/studio", label: "Content studio", icon: "🎨" }, ...(await canUploadVideos(user) ? [{ href: "/videos", label: "Concept videos", icon: "🎬" }] : [])]}>{children}</AppShell>;
}
