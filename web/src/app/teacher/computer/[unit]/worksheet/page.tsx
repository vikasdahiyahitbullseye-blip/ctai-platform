// Teacher: a printable worksheet for a Computer unit (or one lesson with ?lesson=n). ?key=1 prints the answer key.
// Options keep the shuffled order students see online, so the right answer is not always (a).
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { teacherUnit } from "@/lib/computer";
import { answerText, optionOrder } from "@/lib/codingPractice";
import { rich } from "@/components/CodingChapter";
import { ComputerPic } from "@/components/ComputerPics";
import { practicalsForLesson } from "@/lib/practicals";
import { shotsOf } from "@/lib/practicals/shotText";
import type { Practical } from "@/lib/practicals/types";
import { moduleOf, partLabel } from "../../../../../../prisma/content/computer";
import type { PracticeQ } from "../../../../../../prisma/content/computer/types";
import { PrintButton } from "../../../tests/[id]/print/PrintButton";

function Question({ q, n, k, isKey }: { q: PracticeQ; n: number; k: string; isKey: boolean }) {
  return (
    <li className="break-inside-avoid">
      <div className="flex gap-3 text-[14px]">
        <span className="font-bold">{n}.</span>
        <div className="flex-1">
          <p>{rich(q.q)}</p>
          {q.type === "mcq" && <div className="mt-1.5 grid grid-cols-2 gap-x-6 gap-y-1">{optionOrder(q, k).map((v, j) => <div key={v}>({String.fromCharCode(97 + j)}) {rich(q.options[v])}</div>)}</div>}
          {q.type === "tf" && !isKey && <p className="mt-1.5">True &nbsp;/&nbsp; False</p>}
          {q.type === "num" && !isKey && <div className="mt-2 w-48 border-b border-dotted border-black/60 pb-3">Answer:</div>}
          {isKey && <div className="mt-1.5 rounded border border-black/20 p-2 text-[13px]"><strong>Answer:</strong> {q.type === "mcq" ? `(${String.fromCharCode(97 + optionOrder(q, k).indexOf(q.answer))}) ` : ""}{rich(answerText(q))}<p className="mt-0.5 text-black/75">{rich(q.why)}</p></div>}
        </div>
      </div>
    </li>
  );
}

/** A lesson's practical on paper: its screenshots with captions and the tasks as a tick list. */
function PracticalBox({ p }: { p: Practical }) {
  const shots = shotsOf(p);
  return (
    <div className="mt-4 break-inside-avoid rounded border border-black/40 p-3" data-testid="worksheet-practical">
      <p className="text-sm font-bold">🧪 Practical on the computer: {p.title}</p>
      <p className="text-[13px]">{p.goal}</p>
      {shots.length > 0 && (
        <div className={`mt-2 grid gap-3 ${shots.length > 1 ? "grid-cols-2" : "mx-auto max-w-[120mm] grid-cols-1"}`}>
          {shots.map((s) => (
            <figure key={s.kind}>
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static screenshots */}
              <img src={s.src} alt={`Screenshot: ${p.title}`} width={s.w} height={s.h} className="block h-auto w-full border border-black/30" />
              <figcaption className="mt-1 text-[11px] leading-snug">{s.label && <strong>{s.label}: </strong>}{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <p className="mt-2 text-[13px] font-semibold">Do it on the platform (Computer → this lesson → Practical). Tick each task when it is done:</p>
      <ul className="mt-1 space-y-0.5 text-[13px]">{p.tasks.map((t) => <li key={t.id}>☐ {rich(t.text)}</li>)}</ul>
    </div>
  );
}

export default async function ComputerWorksheet({ params, searchParams }: { params: Promise<{ unit: string }>; searchParams: Promise<{ key?: string; lesson?: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { unit: key } = await params;
  const sp = await searchParams;
  const isKey = sp.key === "1";
  const found = await teacherUnit(user.schoolId, key);
  if (!found || found.unit.lessons.length === 0) notFound();
  const { unit } = found;
  const only = sp.lesson ? Number(sp.lesson) : null;
  if (only !== null && !unit.lessons[only - 1]) notFound();
  const mod = moduleOf(unit.module);
  const lessons = unit.lessons.map((l, i) => ({ l, n: i + 1 })).filter((x) => only === null || x.n === only);
  const href = (o: { key?: boolean; lesson?: number | null }) => {
    const q = new URLSearchParams();
    if (o.key) q.set("key", "1");
    if (o.lesson) q.set("lesson", String(o.lesson));
    const s = q.toString();
    return `/teacher/computer/${key}/worksheet${s ? `?${s}` : ""}`;
  };
  let count = 0;
  return (
    <div className="mx-auto max-w-[210mm] bg-white p-8 text-black print:p-0" data-testid="computer-worksheet-page">
      <div className="no-print mb-6 space-y-2 rounded-xl bg-[#eef1f7] p-3 text-sm">
        <div className="flex items-center justify-between gap-3"><span>Worksheet preview — print or save as PDF.</span><PrintButton /></div>
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <Link href={href({ key: isKey, lesson: null })} className={only === null ? "font-bold" : "underline"}>Whole unit</Link>
          {unit.lessons.map((_, i) => <Link key={i} href={href({ key: isKey, lesson: i + 1 })} className={only === i + 1 ? "font-bold" : "underline"}>Lesson {i + 1}</Link>)}
          <span>·</span>
          <Link href={href({ key: !isKey, lesson: only })} className="underline">{isKey ? "Question sheet" : "Answer key"}</Link>
          <Link href={`/teacher/computer/${key}`} className="underline">Back to the unit</Link>
        </div>
      </div>
      <header className="border-b-2 border-black pb-3 text-center">
        <div className="text-xl font-bold uppercase">{user.school.name}</div>
        <div className="text-lg font-semibold">Computer Worksheet: {only ? unit.lessons[only - 1].title : unit.title}{isKey ? " — Answer Key" : ""}</div>
        <div className="text-sm">{mod.title} · {partLabel(unit.part)}</div>
      </header>
      {!isKey && <div className="mt-3 grid grid-cols-3 gap-4 text-sm"><div>Name: ____________________</div><div>Roll no.: ________</div><div>Date: ________</div></div>}
      <p className="mt-3 text-sm italic">Read each question carefully. Circle the right option, write True or False, or write your answer on the line.</p>
      {lessons.map(({ l, n }) => {
        const pic = l.ideas.find((s) => s.pic)?.pic;
        return (
          <section key={n} className="mt-6">
            <h2 className="break-after-avoid border-b border-black/40 pb-1 text-base font-bold">Lesson {n}: {l.title}</h2>
            {pic && !isKey && (
              <div className="mt-3 break-inside-avoid">
                <p className="mb-1 text-sm font-semibold">Look at the picture. Use it to help you answer.</p>
                <div className="mx-auto max-w-[150mm]"><ComputerPic name={pic} /></div>
              </div>
            )}
            <ol className="mt-3 space-y-4">
              {l.practice.map((q, i) => <Question key={i} q={q} n={++count} k={`computer.${key}.${n}.${i}`} isKey={isKey} />)}
            </ol>
            {!isKey && practicalsForLesson(key, n).map((p) => <PracticalBox key={p.id} p={p} />)}
            {l.words.length > 0 && (
              <div className="mt-4 break-inside-avoid">
                <p className="text-sm font-bold">Key words: write what each word means.</p>
                <table className="mt-1 w-full text-[13px]">
                  <tbody>{l.words.slice(0, 6).map(([w, m]) => (
                    <tr key={w}><td className="w-40 border border-black/40 p-1.5 font-semibold">{w}</td><td className="border border-black/40 p-1.5">{isKey ? m : " "}</td></tr>
                  ))}</tbody>
                </table>
              </div>
            )}
          </section>
        );
      })}
      <footer className="mt-8 border-t border-black/30 pt-2 text-center text-xs">Hitbullseye Computer modules · original questions</footer>
    </div>
  );
}
