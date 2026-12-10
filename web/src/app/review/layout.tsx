import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { canUploadVideos } from "@/lib/videos";

export default async function ReviewLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("REVIEWER", "SUPERADMIN");
  return (
    <AppShell
      user={user}
      nav={[
        { href: "/review", label: "Approve questions", icon: "✅" },
        { href: "/review?state=APPROVED", label: "Approved", icon: "👍" },
        { href: "/review?state=REJECTED", label: "Rejected", icon: "🚫" },
        ...((await canUploadVideos(user)) ? [{ href: "/videos", label: "Concept videos", icon: "🎬" }] : []),
        ...(user.role === "SUPERADMIN" ? [{ href: "/hq", label: "HQ", icon: "🏢" }, { href: "/studio", label: "Content studio", icon: "🎨" }] : []),
      ]}
    >
      {children}
    </AppShell>
  );
}
