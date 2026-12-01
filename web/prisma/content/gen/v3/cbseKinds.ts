import { KIND_ENGINES } from "./kinds";
// Which chapters' CBSE handbook questions contain each kind of question our engines make (read from the CBSE
// Student/Teacher Handbooks, Classes 3–8). Used to keep a generated question only where the CBSE book asks the same
// kind of question: in its own chapter if that chapter has the kind, else in another chapter of the class that has it.
// Keys: engine id → class → chapter keys ("CT-n" or "AI-n"). An engine with no entry for a class matches no chapter there.
export const KIND_CHAPTERS: Record<string, Record<number, string[]>> = {
  "v3-number-seq": { 3: ["CT-7", "CT-9"], 4: ["CT-3", "CT-5", "CT-9"], 5: ["CT-8", "CT-9", "CT-13"], 6: ["CT-1", "CT-10"], 7: ["CT-3", "CT-8"], 8: ["CT-2", "CT-3"] },
  "v3-numgrid": { 3: ["CT-7", "CT-9"], 4: ["CT-3", "CT-5", "CT-9"], 5: ["CT-8", "CT-9", "CT-13"], 6: ["CT-1", "CT-10"], 7: ["CT-3", "CT-8"], 8: ["CT-2", "CT-3"] },
  "v3-machine": { 6: ["CT-10"], 8: ["CT-1"] },
  "v3-calendar": { 3: ["CT-13"], 4: ["CT-12"], 6: ["CT-5"], 7: ["CT-4"] },
  "v3-clock-add": { 3: ["CT-13"], 4: ["CT-12"], 5: ["CT-12"] },
  "v3-clock-seq": { 4: ["CT-12"], 5: ["CT-12"] },
  "v3-schedule": { 4: ["CT-12", "CT-13"], 5: ["CT-12"], 7: ["CT-2"], 8: ["CT-6"] },
  "v3-turns": { 5: ["CT-3", "CT-14"] },
  "v3-grid-walk": { 3: ["CT-3", "CT-11", "CT-14"], 4: ["CT-2", "CT-9"], 5: ["CT-12", "CT-14", "CT-15"] },
  "v3-grid-ref": { 3: ["CT-14"], 5: ["CT-14"] },
  "v3-jumps": { 3: ["CT-4", "CT-10"], 5: ["CT-5", "CT-13"], 6: ["CT-10"] },
  "v3-repeat-until": { 3: ["CT-3"], 4: ["CT-9", "CT-12"], 5: ["CT-5"], 7: ["CT-8"] },
  "v3-groups": { 3: ["CT-7"], 4: ["CT-5", "CT-9", "CT-13"], 5: ["CT-6", "CT-9", "CT-13"] },
  "v3-total-parts": { 3: ["CT-4", "CT-12"], 4: ["CT-7", "CT-10"], 5: ["CT-4"] },
  "v3-model": { 4: ["CT-9", "CT-13"] },
  "v3-regroup": { 3: ["CT-6", "CT-9"], 4: ["CT-4"], 5: ["CT-1"], 7: ["CT-1"] },
  "v3-sort-pass": { 4: ["CT-4"], 5: ["CT-1"], 8: ["CT-3"] },
  "v3-sort-rule": { 5: ["CT-13"], 6: ["CT-5"] },
  "v3-venn": { 3: ["CT-9"], 4: ["CT-14"], 5: ["CT-15"], 6: ["CT-7"] },
  "v3-read-picture": { 3: ["CT-10"], 4: ["CT-14"], 5: ["CT-15"], 6: ["CT-4"] },
  "v3-count-shapes": { 3: ["CT-5"], 4: ["CT-1"], 5: ["CT-4"], 7: ["CT-7"], 8: ["CT-4"] },
  "v3-shape-features": { 3: ["CT-2"], 4: ["CT-1"], 7: ["CT-5"] },
  "v3-area-split": { 4: ["CT-6"], 5: ["CT-11"], 6: ["CT-6"] },
  "v3-angle-parts": { 6: ["CT-2"], 7: ["CT-5"] },
  "v3-grow-sticks": { 5: ["CT-7"], 6: ["CT-1", "CT-8"] },
  "v3-grow-dots": { 3: ["CT-5"], 6: ["CT-1"] },
  "v3-beads": { 3: ["CT-4"], 6: ["CT-1"] },
  "v3-not-needed": { 3: ["CT-7", "CT-12"], 4: ["CT-3", "CT-12", "CT-13"], 5: ["CT-8", "CT-9", "CT-11", "CT-13"], 7: ["CT-7", "CT-8"] },
  "v3-letter-code": { 3: ["CT-1"], 6: ["CT-5", "CT-10"], 7: ["CT-2"] },
  // AI chapters (CBSE AI exercises: identify AI or automation / ML type / AI domain / data type / chart / ethics term …)
  "v3-ai-or-not": { 6: ["AI-1"] },
  "v3-ai-rules": { 6: ["AI-1"] },
  "v3-learn-type": { 6: ["AI-1"], 7: ["AI-1"] },
  "v3-ai-domain": { 7: ["AI-1", "AI-2"] },
  "v3-industry": { 7: ["AI-2"], 8: ["AI-2"] },
  "v3-data-kind": { 6: ["AI-2"], 7: ["AI-3"] },
  "v3-chart-choice": { 7: ["AI-3"] },
  "v3-data-bars": { 6: ["AI-3"], 7: ["AI-3"] },
  "v3-lifecycle": { 8: ["AI-1"] },
  "v3-accuracy-ticks": { 8: ["AI-1"] },
  "v3-train-split": { 7: ["AI-1"], 8: ["AI-1"] },
  "v3-ethics-principle": { 6: ["AI-4"], 7: ["AI-4"], 8: ["AI-4"] },
  "v3-fairness": { 7: ["AI-4"], 8: ["AI-3", "AI-4"] },
  "v3-bias-bars": { 7: ["AI-4"], 8: ["AI-3"] },
  "v3-safety": { 6: ["AI-4"] },
  "v3-password": { 6: ["AI-4"] },
  // ---- CBSE-level families (gen/cbse_level*.ts): the chapters whose CBSE questions ask the same kind ----
  "c-order-clues": { 3: ["CT-10", "CT-11"], 4: ["CT-8"], 5: ["CT-8", "CT-11"], 6: ["CT-4"] },
  "c-match-jobs": { 4: ["CT-2", "CT-14"], 5: ["CT-1"], 7: ["CT-1"], 8: ["CT-4"] },
  "c-wrong-term": { 6: ["CT-1"] },
  "c-repeat-count": { 6: ["CT-1"] },
  "c-block-first": { 3: ["CT-5"], 6: ["CT-1"] },
  "c-circle-steps": { 5: ["CT-13"], 6: ["CT-5"] },
  "c-circle-seats": { 4: ["CT-2"], 5: ["CT-3"], 6: ["CT-2"] },
  "c-clock-arrival": { 4: ["CT-12"], 6: ["CT-2"] },
  "c-clock-right": { 6: ["CT-2"], 7: ["CT-5"] },
  "c-pick-sums": { 6: ["CT-3"] },
  "c-money-plan": { 3: ["CT-12"], 4: ["CT-7"], 5: ["CT-4"] },
  "c-time-plan": { 3: ["CT-13"], 4: ["CT-12"], 5: ["CT-12"] },
  "c-tank": { 3: ["CT-11"], 4: ["CT-8"], 5: ["CT-2", "CT-8"], 6: ["CT-7"], 7: ["CT-8"] },
  "c-fraction-share": { 3: ["CT-8"], 4: ["CT-5"], 5: ["CT-2"], 6: ["CT-7"], 7: ["CT-8"] },
  "c-ribbon": { 4: ["CT-6"], 5: ["CT-5"] },
  "c-token-box": { 6: ["CT-10"] },
  "c-days-later": { 3: ["CT-13"], 4: ["CT-12"] },
  "c-exam-wrong": { 5: ["CT-2"], 6: ["CT-7"], 7: ["CT-8"] },
  "c-multiples": { 5: ["CT-13"], 6: ["CT-5"], 8: ["CT-5"] },
  "c-rect-count": { 3: ["CT-5"], 5: ["CT-4"], 8: ["CT-4"] },
  "c-caesar": { 3: ["CT-1"], 6: ["CT-10"] },
  "c-palindrome": { 5: ["CT-1"], 6: ["CT-3"] },
  "c-lift-moves": { 5: ["CT-10"], 6: ["CT-10"] },
  "c-groups-left": { 3: ["CT-7"], 4: ["CT-3"], 5: ["CT-6", "CT-9", "CT-13"], 8: ["CT-5"] },
  "c-base": { 8: ["CT-3"] },
  "c-work-backwards": { 7: ["CT-2"] },
  "c-number-machine": { 6: ["CT-10"], 7: ["CT-2"], 8: ["CT-1"] },
  "c-name-clues": { 3: ["CT-1"] },
  "c-ages": { 4: ["CT-13"], 7: ["CT-4"] },
  "c-triangle-count": { 7: ["CT-7"] },
  "c-painted-cube": { 5: ["CT-7"] },
  "c-roman": { 8: ["CT-3"] },
  "c-quick-product": { 8: ["CT-6"] },
  "c-quad-angles": { 8: ["CT-4"] },
  "c-last-digit": { 8: ["CT-2"] },
  "c-intersections": { 7: ["CT-5"] },
  "c-decimal-shift": { 7: ["CT-3"] },
  "c-decimal-series": { 7: ["CT-3"] },
  "c-consecutive": { 6: ["CT-5"], 8: ["CT-5"] },
  "c-angle-ratio": { 6: ["CT-2"], 7: ["CT-5", "CT-7"] },
  "c-ratio": { 8: ["CT-7"] },
  "c-make-cube": { 8: ["CT-1"] },
  "c-operator-swap": { 7: ["CT-2"] },
  "c-prime-dates": { 6: ["CT-5"] },
  "c-power-order": { 8: ["CT-2"] },
  "c-digit-clues": { 3: ["CT-3", "CT-6", "CT-9"], 4: ["CT-4", "CT-10"], 5: ["CT-1", "CT-13"], 6: ["CT-3"], 7: ["CT-1", "CT-6"] },
  "c-match-grid": { 5: ["CT-7"], 6: ["CT-8"] },
  "c-fold-perimeter": { 5: ["CT-10", "CT-11"], 6: ["CT-6"] },
  // no CBSE question of this kind: "c-meter-steps", "c-zeros-end"
  // ---- scenario families for the AI chapters (gen/scenario.ts) ----
  "s-ai-split": { 7: ["AI-1"], 8: ["AI-1"] },
  "s-ai-ethics": { 6: ["AI-4"], 7: ["AI-4"], 8: ["AI-4"] },
  "s-ai-accuracy": { 8: ["AI-1"] },
  "s-ai-rules": { 6: ["AI-1"] },
  "s-ai-bias": { 7: ["AI-4"], 8: ["AI-3", "AI-4"] },
  "s-ai-domain-learning": { 6: ["AI-1"], 7: ["AI-1"] },
  "s-ai-chart": { 6: ["AI-2"], 7: ["AI-3"] },
  "s-online-safety": { 6: ["AI-4"] },
  "s-ai-lifecycle": { 8: ["AI-1"] },
  "s-data-mean": { 6: ["AI-3"], 7: ["AI-3"] },
  // no CBSE question of this kind in any chapter: "v3-area-model", "v3-mean-data", "v3-nearest"
};

// The CBSE-kind engines (kinds/*.ts) carry their own chapter lists.
for (const e of KIND_ENGINES) if (e.at) KIND_CHAPTERS[e.id] = e.at;

/** The families (c-…, s-…) whose kind each chapter's CBSE questions ask: "<class>-<part>-<chapter>" → family ids. */
export function familiesFor(prefix: string): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [id, m] of Object.entries(KIND_CHAPTERS)) if (id.startsWith(prefix)) for (const [cls, keys] of Object.entries(m)) for (const k of keys) (out[`${cls}-${k}`] ??= []).push(id);
  return out;
}

/** At most this many questions of one kind are placed in a chapter (so moved questions don't pile up in one place). */
export const KIND_CAP = 8;

/** True when this chapter's CBSE handbook questions include the engine's kind of question. */
export const kindFits = (engine: string, cls: number, part: string, ch: number) => !!KIND_CHAPTERS[engine]?.[cls]?.includes(`${part}-${ch}`);

/**
 * The old help-book "More practice" sets, placed by kind: a question stays in its chapter when that chapter's CBSE
 * questions are of the same kind, moves to another chapter of the class that has the kind, and is dropped otherwise
 * (or when its kind already has KIND_CAP questions there). They are no longer printed in the books.
 */
export function placeByKind<T extends { family?: string; ch: number; part?: "CT" | "AI" | "EVS"; ref?: string }>(byClass: Record<number, T[]>): Record<number, T[]> {
  const out: Record<number, T[]> = {};
  const per = new Map<string, number>();
  const bump = (k: string) => per.set(k, (per.get(k) ?? 0) + 1);
  for (const [clsS, list] of Object.entries(byClass)) {
    const cls = Number(clsS);
    const keep: T[] = [], later: T[] = [];
    for (const q of list) {
      const own = `${q.part ?? "CT"}-${q.ch}`;
      const k = `${cls}|${own}|${q.family}`;
      if (q.family && KIND_CHAPTERS[q.family]?.[cls]?.includes(own) && (per.get(k) ?? 0) < KIND_CAP) { bump(k); keep.push({ ...q, ref: undefined }); }
      else later.push(q);
    }
    for (const q of later) {
      const list2 = q.family ? KIND_CHAPTERS[q.family]?.[cls] ?? [] : [];
      const own = `${q.part ?? "CT"}-${q.ch}`;
      if (!list2.length || list2.includes(own)) continue; // no matching chapter, or its own chapter is already full
      const to = [...list2].sort((a, b) => (per.get(`${cls}|${a}|${q.family}`) ?? 0) - (per.get(`${cls}|${b}|${q.family}`) ?? 0))[0];
      const k = `${cls}|${to}|${q.family}`;
      if ((per.get(k) ?? 0) >= KIND_CAP) continue;
      bump(k);
      const [part, ch] = to.split("-");
      keep.push({ ...q, part: part as T["part"], ch: Number(ch), ref: undefined });
    }
    out[cls] = keep;
  }
  return out;
}

/** Where a generated question of this engine belongs: its own chapter if the CBSE book asks this kind there, else
 * another chapter of the class that does (the one with fewest such questions so far), else nowhere (null). */
export function cbseHome(engine: string, cls: number, chapterKey: string, load: Map<string, number>): string | null {
  const list = KIND_CHAPTERS[engine]?.[cls];
  if (!list?.length) return null;
  if (list.includes(chapterKey)) return chapterKey;
  return [...list].sort((a, b) => (load.get(`${cls}-${a}`) ?? 0) - (load.get(`${cls}-${b}`) ?? 0))[0];
}
