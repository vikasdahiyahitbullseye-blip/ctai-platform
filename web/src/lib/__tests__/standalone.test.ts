import { describe, expect, it } from "vitest";
import { HELPBOOK } from "../../../prisma/content/helpbook";
import { cbseQuestions } from "../../../prisma/content/cbse";
import { standaloneHelpbook, standaloneCbseStem, trimCbseSolution, HB_STANDALONE } from "../../../prisma/content/standalone";

// A question shown on its own must not point at another question's picture or at text it does not contain.
const LEANS = /\bsame (diagram|picture|figure|grid|map|table|chart|image)\b|\bin question \d|\b(robot|picture|map|grid|table|diagram|chart) again\b|\b(methods?|what you saw) above\b|\bthe pictograph\b|\bthe picture shows\b/i;
const NEEDS_PICTURE = /\b(the|this|these) (diagram|picture|figure|chart|pictograph|robot|tent)\b/i;

describe("bank questions stand on their own", () => {
  it("help-book questions have their own picture when they refer to one", () => {
    for (const r of HELPBOOK) {
      const q = standaloneHelpbook(r, HELPBOOK);
      const where = `HB ${r.c}-${r.ch}-${r.label}: ${q.stem.slice(0, 80)}`;
      if (!q.figure) {
        expect(LEANS.test(q.stem), where).toBe(false);
        expect(NEEDS_PICTURE.test(q.stem), where).toBe(false);
      }
      expect(/\n- (Store|Banana|Jan)\b/.test(q.stem), where).toBe(false); // picture labels pasted into the stem
    }
  });
  it("questions that continue the one before carry its picture", () => {
    // In the books, a question with no picture right after one with a picture often reuses it.
    for (const key of ["3-1-A2", "3-3-10", "3-4-6", "3-4-10", "3-6-3", "3-12-2", "3-13-4", "3-13-8", "3-14-2", "3-14-14", "7-6-A3", "7-6-A4"]) {
      const [c, ch, label] = key.split("-");
      const r = HELPBOOK.find((x) => x.c === +c && x.ch === +ch && x.label === label)!;
      expect(standaloneHelpbook(r, HELPBOOK).figure, key).toBeTruthy();
    }
  });
  it("every help-book fix has a picture", () => {
    for (const key of Object.keys(HB_STANDALONE)) {
      const [c, ch, label] = key.split("-");
      const r = HELPBOOK.find((x) => x.c === +c && x.ch === +ch && x.label === label)!;
      expect(r, key).toBeTruthy();
      expect(standaloneHelpbook(r, HELPBOOK).figure, key).toBeTruthy();
    }
  });
  it("CBSE activity questions carry their activity's context", () => {
    for (const q of cbseQuestions()) {
      const stem = standaloneCbseStem(q.code, q.stem);
      expect(/\b(methods?|what you saw) above\b|\bthis method\b(?![^?]*\*\*)/i.test(stem) && !stem.includes("**"), q.code).toBe(false);
    }
    expect(standaloneCbseStem("CBSE-5-CT-08-01", "x")).toContain("9 weights");
    for (const q of cbseQuestions()) {
      const stem = standaloneCbseStem(q.code, q.stem);
      expect(/^\s*[a-z]/.test(stem), `${q.code} starts mid-sentence`).toBe(false);
      expect(/^\s*\d{1,2}\.\s/.test(stem), `${q.code} starts with a book question number`).toBe(false);
    }
  });
  it("CBSE solutions stop at their own answer (no next question or page heading appended)", () => {
    for (const q of cbseQuestions()) {
      if (q.type === "SHORT") continue;
      const sol = trimCbseSolution(q.solution);
      expect(/\nAnswer:\s*\(?[a-d]\b|PART 2\b/.test(sol), q.code).toBe(false);
    }
  });
});
