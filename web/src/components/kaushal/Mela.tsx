// Kaushal Mela: completed projects in a school, with each student's first logbook photo as the cover.
import Link from "next/link";
import { completedInSchool, coverPhoto } from "@/lib/kaushal";
import { Empty, PageHeader, Pill } from "@/components/ui";
import { PART_INFO, projectKey } from "../../../prisma/content/kaushal";

export async function KaushalMela({ schoolId, back }: { schoolId: string; back: string }) {
  const done = (await completedInSchool(schoolId)).slice(0, 60);
  const covers = await Promise.all(done.map((d) => coverPhoto(d.user.id, projectKey(d.project))));
  return (
    <div className="space-y-6">
      <Link href={back} className="text-sm font-bold text-brand">← Kaushal Bodh</Link>
      <PageHeader title="🎪 Kaushal Mela" subtitle="Projects finished by students of our school" />
      {done.length === 0 ? <Empty>No finished projects yet. The first ones will appear here.</Empty> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="mela">
          {done.map((d, i) => (
            <figure key={`${d.user.id}-${projectKey(d.project)}`} className="overflow-hidden rounded-3xl border-2 border-line bg-surface shadow-sm">
              {covers[i]
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={`/api/kaushal/cover/${d.user.id}/${projectKey(d.project)}`} alt={`${d.project.title} by ${d.user.name}`} className="h-44 w-full object-cover" />
                : <div className="flex h-44 items-center justify-center bg-surface-2 text-6xl" aria-hidden>{d.project.icon}</div>}
              <figcaption className="p-4">
                <p className="font-display text-lg font-extrabold">{d.project.icon} {d.project.title}</p>
                <p className="text-sm font-bold text-ink-2">{d.user.name} · Class {d.project.grade}</p>
                <p className="mt-1"><Pill tone="good">{PART_INFO[d.project.part].title}</Pill></p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
