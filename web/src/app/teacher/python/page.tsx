// The Python Lab for teachers: the three levels (Classes 6–8) and the playground.
import Link from "next/link";
import { PYTHON_COURSE } from "@/lib/pythonCourse";
import { requireUser } from "@/lib/auth";
import { Card, PageHeader } from "@/components/ui";

export default async function TeacherPython() {
  await requireUser("TEACHER", "ADMIN");
  return (
    <div className="space-y-6">
      <PageHeader title="🐍 Python Lab" subtitle="Real Python for Classes 6–8, run in the browser — nothing to install. Each chapter has runnable examples, exercises that Python checks, practice questions and a timed chapter test."
        action={<Link href="/teacher/python/playground" className="text-sm font-bold text-brand underline">🧪 Playground</Link>} />
      <div className="grid gap-4 md:grid-cols-3">
        {PYTHON_COURSE.map((l) => (
          <Link key={l.cls} href={`/teacher/python/${l.cls}`} className="block rounded-2xl border-2 border-line p-5 hover:border-brand" data-testid="py-level">
            <div className="text-sm font-semibold text-muted">Class {l.cls} · Level {l.level}</div>
            <div className="font-display text-xl font-bold">{l.title}</div>
            <p className="mt-1 text-sm text-ink-2">{l.intro}</p>
            <ol className="mt-3 list-decimal pl-5 text-sm">{l.chapters.map((c) => <li key={c.n}>{c.title}</li>)}</ol>
          </Link>
        ))}
      </div>
      <Card title="How the checking works">
        <p className="text-sm text-ink-2">Programs run in each student&apos;s browser with Pyodide (the real Python interpreter compiled for the web). When a student presses <strong>Check my program</strong>, the program is run once for each test (with that test&apos;s input) and its output is compared with the expected output; some exercises also check that the program uses a particular statement (for example a for loop). The program and the number of tests passed are saved, and you can read each student&apos;s program on the chapter page. A program that runs too long is stopped automatically.</p>
      </Card>
    </div>
  );
}
