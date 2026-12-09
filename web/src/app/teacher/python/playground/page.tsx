// Python playground for teachers (for demonstrations): kept in this browser.
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { Playground } from "@/components/python/Playground";
import { Card, PageHeader } from "@/components/ui";

export default async function TeacherPlayground() {
  await requireUser("TEACHER", "ADMIN");
  return (
    <div className="space-y-6">
      <PageHeader title="🧪 Python playground" subtitle="Write and run any program — handy for showing an idea on the board." action={<Link href="/teacher/python" className="text-sm text-brand underline">← Python Lab</Link>} />
      <Card><Playground /></Card>
    </div>
  );
}
