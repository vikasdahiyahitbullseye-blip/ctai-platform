// The compact answer-key layout (letters in a grid, longer answers in rows), shared by the answer key at the end of
// the printed book (answer-key-pages.ts) and the per-chapter CBSE answer key (practice-pages.ts, HB_CBSE_KEY=1).
import { esc } from "./bookHtml";
import type { KeyRow } from "./bookData";

export const keyCss = `<style>
  .keyhead { text-align: center; margin: 4px 0 14px; } .keyhead h1 { font-size: 30px; margin: 4px 0; } .keyhead p { color: #3b3f5c; margin: 0; }
  .kc { border: 1px solid #e2e8f0; border-radius: 12px; padding: 9px 14px 10px; margin: 0 0 10px; break-inside: avoid; }
  .kt { display: flex; gap: 10px; align-items: center; margin-bottom: 6px; }
  .kt .chip { min-width: 50px; padding: 4px 8px; border-radius: 9px; } .kt .chip small { font-size: 8.5px; } .kt .chip b { font-size: 18px; }
  .kt h2 { font-size: 15px; margin: 0; color: #26237a; }
  .ks { font-weight: 800; font-size: 11px; color: #4f46e5; letter-spacing: .04em; margin: 6px 0 3px; text-transform: uppercase; }
  .grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; }
  .cell { display: flex; justify-content: space-between; border: 1px solid #e2e8f0; border-radius: 7px; padding: 3px 8px; font-size: 12px; }
  .grid.w { grid-template-columns: repeat(4, 1fr); margin-top: 4px; } .cell b { color: #26237a; margin-right: 8px; } .cell span { font-weight: 800; color: #f97316; }
  .rows div { display: flex; gap: 8px; padding: 2px 0; border-bottom: 1px dashed #e2e8f0; font-size: 11.5px; } .rows div b { min-width: 28px; color: #26237a; }
  .rows div span { color: #1f2340; }
</style>`;

export function keySection(name: string, rows: KeyRow[]) {
  if (!rows.length) return "";
  const letters = rows.filter((r) => r.type === "MCQ");
  const words = rows.filter((r) => r.type !== "MCQ" && r.answer.length <= 24);
  const long = rows.filter((r) => r.type !== "MCQ" && r.answer.length > 24);
  const cells = (rs: KeyRow[], cls: string) => rs.length ? `<div class="grid ${cls}">${rs.map((r) => `<div class="cell"><b>${esc(r.label)}</b><span>${esc(r.answer)}</span></div>`).join("")}</div>` : "";
  return `<div class="ks">${name}</div>${cells(letters, "")}${cells(words, "w")}
    ${long.length ? `<div class="rows" style="margin-top:5px">${long.map((r) => `<div><b>${esc(r.label)}</b><span>${esc(r.answer).replace(/\n/g, "<br>")}</span></div>`).join("")}</div>` : ""}`;
}

