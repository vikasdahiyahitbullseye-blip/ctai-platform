// Teacher: a printable paper logbook for a Kaushal Bodh project (for work away from the computer).
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { schoolHasKaushal } from "@/lib/kaushal";
import { stepsOf } from "@/lib/kaushalCheck";
import { PrintButton } from "../../../../tests/[id]/print/PrintButton";
import { PART_INFO, projectByKey, type Field } from "../../../../../../../prisma/content/kaushal";

function Blank({ f }: { f: Field }) {
  switch (f.kind) {
    case "text": return <div className="mt-1 space-y-5 pt-3">{Array.from({ length: Math.min(5, Math.max(2, Math.ceil((f.min ?? 6) / 8))) }, (_, i) => <div key={i} className="border-b border-dotted border-black/50" />)}</div>;
    case "choice": return <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1">{f.options.map((o) => <span key={o}>☐ {o}</span>)}</div>;
    case "number": return <div className="mt-1">Answer: ________ {f.unit ?? ""}</div>;
    case "checklist": return <ul className="mt-1">{f.items.map((it) => <li key={it}>☐ {it}</li>)}</ul>;
    case "photo": return <div className="mt-1 flex h-28 items-center justify-center border border-dashed border-black/50 text-xs text-black/50">Paste a photo or draw your work here</div>;
    case "tool": return <div className="mt-1 text-xs italic">Done on the platform.</div>;
    case "table": return (
      <table className="mt-1 w-full border-collapse text-xs">
        <thead><tr>{f.cols.map((c) => <th key={c} className="border border-black/60 px-1 py-0.5 text-left">{c}</th>)}</tr></thead>
        <tbody>{Array.from({ length: f.rows + 1 }, (_, r) => <tr key={r}>{f.cols.map((c) => <td key={c} className="h-6 border border-black/60" />)}</tr>)}</tbody>
      </table>
    );
  }
}

export default async function KaushalLogbookPrint({ params }: { params: Promise<{ key: string }> }) {
  const user = await requireUser("TEACHER", "ADMIN");
  const { key } = await params;
  const p = projectByKey(key);
  if (!p || !(await schoolHasKaushal(user.schoolId))) notFound();
  return (
    <div className="mx-auto max-w-[210mm] bg-white p-8 text-[13px] text-black print:p-0" data-testid="kaushal-logbook-print">
      <div className="no-print mb-6 flex items-center justify-between gap-3 rounded-xl bg-[#eef1f7] p-3 text-sm"><span>Paper logbook: print or save as PDF. Students who fill it on paper can still enter it online later.</span><PrintButton /></div>
      <header className="mb-4 border-b-2 border-black pb-2">
        <p className="text-xs font-bold uppercase">Kaushal Bodh · Class {p.grade} · {PART_INFO[p.part].title}</p>
        <h1 className="text-2xl font-bold">{p.icon} {p.title}: My logbook</h1>
        <p className="mt-2">Name: ______________________ Class/Section: ________ Started on: ___________</p>
      </header>
      <section className="mb-4 grid grid-cols-2 gap-4">
        <div><h2 className="font-bold">What will I need?</h2><ul className="list-disc pl-5">{p.materials.map((m) => <li key={m}>{m.replace(/\*\*/g, "")}</li>)}</ul></div>
        <div><h2 className="font-bold">Keeping safe</h2><ul className="list-disc pl-5">{p.safety.map((m) => <li key={m}>{m.replace(/\*\*/g, "")}</li>)}</ul></div>
      </section>
      {stepsOf(p).map((s, i) => (
        <section key={s.id} className="mb-5 break-inside-avoid-page">
          <h2 className="mb-1 border-b border-black/40 text-base font-bold">{i + 1}. {s.title}</h2>
          {s.id.startsWith("a") && <ol className="mb-2 list-decimal pl-5 text-xs">{p.activities[Number(s.id.slice(1)) - 1].steps.map((t) => <li key={t}>{t.replace(/\*\*/g, "")}</li>)}</ol>}
          {s.fields.map((f) => <div key={f.id} className="mb-3 break-inside-avoid"><p className="font-semibold">{f.label}</p><Blank f={f} /></div>)}
        </section>
      ))}
    </div>
  );
}
