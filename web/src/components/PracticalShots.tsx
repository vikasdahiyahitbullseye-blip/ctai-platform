// Screenshots of a lesson's practicals, shown in the lesson explanation: what the practice app looks like
// when it opens and after every task is done (activity apps have one picture of the activity in progress).
import Link from "next/link";
import type { Practical } from "@/lib/practicals/types";
import { SHOTS, type ShotKind } from "@/lib/practicals/shots";

const APP_NAME: Record<string, string> = {
  desktop: "Windows desktop", files: "File Explorer", mouse: "mouse practice screen", typing: "typing practice screen",
  paint: "Paint app", writer: "Writer (word processor)", slides: "Slides app", sheet: "spreadsheet",
  browser: "web browser", mail: "SchoolMail app", html: "web page editor", db: "database",
};

const ONE: Record<string, string> = {
  sorter: "Sorting in progress: tap an item, then tap the box it belongs in. Press Check my sorting at the end.",
  order: "The steps start jumbled. Use ▲ and ▼ to move each step into place, then press Check my order.",
  spot: "Click any part that looks wrong. A flag appears and the box below explains why it is a warning sign.",
  password: "The meter shows how strong a password is. This one uses a pet's name and a birth year, so it is weak and easy to guess.",
  binary: "Each card is a place value. The 8, 4 and 1 cards are face up, so the number is 8 + 4 + 1 = 13.",
  robot: "Add blocks to the program, then press Run. The dotted line shows the path the robot took.",
};

function caption(p: Practical, kind: ShotKind, both: boolean) {
  if (!both) return ONE[p.app] ?? "The practice app.";
  if (kind === "start") return `The ${APP_NAME[p.app] ?? "practice app"} as it looks when you open this practical.`;
  return `The same screen after every task is done. ${p.goal}`;
}

export function PracticalShots({ items, base }: { items: Practical[]; base: string }) {
  const list = items.filter((p) => SHOTS[`${p.unit}/${p.id}`]);
  if (!list.length) return null;
  return (
    <div className="space-y-8" data-testid="practical-shots">
      {list.map((p) => {
        const s = SHOTS[`${p.unit}/${p.id}`];
        const kinds = (["start", "done"] as const).filter((k) => s[k]);
        const both = kinds.length > 1;
        return (
          <section key={p.id} className="space-y-3">
            <h3 className="font-display text-lg font-bold">{p.title}</h3>
            {kinds.map((k, i) => {
              const [w, h] = s[k]!;
              return (
                <figure key={k} className="space-y-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static WebP screenshots */}
                  <img src={`/practicals/${p.unit}/${p.id}-${k}.webp`} alt={`Screenshot: ${p.title}, ${k === "start" ? "at the start" : "finished"}`}
                    width={w} height={h} loading="lazy" className="block h-auto w-full max-w-[810px] rounded-xl border border-line shadow-sm" />
                  <figcaption className="text-sm text-ink-2">{both && <strong>{i + 1}. {k === "start" ? "Start" : "Finished"}: </strong>}{caption(p, k, both)}</figcaption>
                </figure>
              );
            })}
            <Link href={`${base}/practical/${p.id}`} className="inline-block text-sm font-semibold text-brand underline">🧪 Try it yourself →</Link>
          </section>
        );
      })}
    </div>
  );
}
