// Shared data for the front pages and the answer key of the printed help books: the Practice Questions
// (prisma/content/helpbook/harder) and the CBSE Handbook questions (from the seeded bank), with the same
// numbering as the question pages (harder-pages.ts and practice-pages.ts).
import { PrismaClient } from "@prisma/client";
import { CURRICULUM } from "../../src/lib/constants";
import { HARDER } from "../../prisma/content/helpbook/harder";
import type { HQ } from "../../prisma/content/helpbook/harder/types";

export type KeyRow = { label: string; type: string; answer: string };
export type ChapterData = { part: "CT" | "AI"; n: number; title: string; practice: KeyRow[]; cbse: KeyRow[] };

const L = (i: number) => String.fromCharCode(97 + i);

/** Practice Questions in page order: the numbered ones, then the Thinking Spot ("TS"). */
export function practiceRows(qs: HQ[]): KeyRow[] {
  const spot = (q: HQ) => q.for === "P";
  const ordered = [...qs.filter((q) => !spot(q)), ...qs.filter(spot)];
  return ordered.map((q, i) => ({ label: spot(q) ? "TS" : String(i + 1), type: "MCQ", answer: L(q.answer) }));
}

export async function bookData(db: PrismaClient, cls: number): Promise<ChapterData[]> {
  const list = [...CURRICULUM[cls].CT.map((title, i) => ({ part: "CT" as const, n: i + 1, title })), ...(CURRICULUM[cls].AI ?? []).map((title, i) => ({ part: "AI" as const, n: i + 1, title }))];
  const out: ChapterData[] = [];
  for (const { part, n, title } of list) {
    const prefix = `CBSE-${cls}-${part}-${String(n).padStart(2, "0")}-`;
    const rows = (await db.question.findMany({ where: { classLevel: cls, status: "PUBLISHED", source: "CBSE", code: { startsWith: prefix } } })).sort((x, y) => x.code.localeCompare(y.code));
    let k = 0;
    const cbse = rows.map((r): KeyRow => {
      const label = /Thinking Spot$/.test(r.sourceRef ?? "") ? "TS" : String(++k);
      const a = JSON.parse(r.answer);
      const answer = r.type === "MCQ" ? L(Number(a)) : r.type === "TRUE_FALSE" ? (a ? "True" : "False") : Array.isArray(a) ? String(a[0]) : String(a);
      return { label, type: r.type, answer };
    });
    const practice = part === "CT" ? practiceRows(HARDER[cls]?.[n] ?? []) : [];
    out.push({ part, n, title, practice, cbse });
  }
  return out;
}
