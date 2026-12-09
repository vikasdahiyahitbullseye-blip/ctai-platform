// Python playground for students: write and run any program (kept in this browser, not saved to the platform).
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { Playground } from "@/components/python/Playground";
import { Card, PageHeader } from "@/components/ui";

export default async function StudentPlayground() {
  await requireUser("STUDENT");
  return (
    <div className="space-y-6">
      <PageHeader title="🧪 Python playground" subtitle="Try out your own ideas. Your program stays in this browser until you change it." action={<Link href="/student/python" className="text-sm text-brand underline">← Python Lab</Link>} />
      <Card><Playground /></Card>
    </div>
  );
}
