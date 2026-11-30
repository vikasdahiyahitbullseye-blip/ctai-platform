import { describe, expect, it } from "vitest";
import { HELPBOOK } from "../../../prisma/content/helpbook";
import { cbseQuestions } from "../../../prisma/content/cbse";
import { standaloneHelpbook, standaloneCbseStem, HB_STANDALONE } from "../../../prisma/content/standalone";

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
  });
});
