// Python Lab for students: their level (Class 6 → Level 1, 7 → 2, 8 → 3) and the free playground.
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { studentPythonClass } from "@/lib/student";
import { PYTHON_COURSE } from "@/lib/pythonCourse";
import { Card, PageHeader } from "@/components/ui";

export default async function PythonHome() {
  const user = await requireUser("STUDENT");
  const own = await studentPythonClass(user.id);
  if (own) redirect(`/student/python/${own}`);
  return (
    <div className="space-y-6">
      <PageHeader title="🐍 Python Lab" subtitle="Write real Python programs and run them right here in the browser." />
      <Card>
        <p>The Python lessons are for Classes {PYTHON_COURSE.map((l) => l.cls).join(", ")}. You can still try Python in the playground.</p>
        <Link href="/student/python/playground" className="mt-3 inline-block font-bold text-brand underline">Open the playground →</Link>
      </Card>
    </div>
  );
}
