// Screenshots of a lesson's practicals, shown in the lesson explanation: what the practice app looks like
// when it opens and after every task is done (activity apps have one picture of the activity in progress).
import Link from "next/link";
import type { Practical } from "@/lib/practicals/types";
import { shotsOf } from "@/lib/practicals/shotText";

export function PracticalShots({ items, base }: { items: Practical[]; base: string }) {
  const list = items.filter((p) => shotsOf(p).length);
  if (!list.length) return null;
  return (
    <div className="space-y-8" data-testid="practical-shots">
      {list.map((p) => (
        <section key={p.id} className="space-y-3">
          <h3 className="font-display text-lg font-bold">{p.title}</h3>
          {shotsOf(p).map((s, i) => (
            <figure key={s.kind} className="space-y-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static WebP screenshots */}
              <img src={s.src} alt={`Screenshot: ${p.title}, ${s.kind === "start" ? "at the start" : "finished"}`}
                width={s.w} height={s.h} loading="lazy" className="block h-auto w-full max-w-[810px] rounded-xl border border-line shadow-sm" />
              <figcaption className="text-sm text-ink-2">{s.label && <strong>{i + 1}. {s.label}: </strong>}{s.caption}</figcaption>
            </figure>
          ))}
          <Link href={`${base}/practical/${p.id}`} className="inline-block text-sm font-semibold text-brand underline">🧪 Try it yourself →</Link>
        </section>
      ))}
    </div>
  );
}
