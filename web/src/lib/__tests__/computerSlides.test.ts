import { describe, it, expect } from "vitest";
import JSZip from "jszip";
import { PRACTICALS } from "../practicals";
import { shotsOf } from "../practicals/shotText";
import { answerText, buildComputerDeck, computerPicPng, deckFileName, quickCheck } from "../computerSlides";
import { UNITS, unitKey } from "../../../prisma/content/computer";
import type { PicKey } from "../../../prisma/content/computer";

describe("Computer module slide decks", () => {
  it("quick check takes four questions with each question type the lesson has", () => {
    for (const u of UNITS) for (const l of u.lessons) {
      const qs = quickCheck(l.practice);
      expect(qs.length).toBe(4);
      expect(new Set(qs).size).toBe(4);
      for (const t of ["mcq", "tf", "num"]) if (l.practice.some((q) => q.type === t)) expect(qs.some((q) => q.type === t)).toBe(true);
    }
  });

  it("answers name the right option, and the right option is not always A", () => {
    const letters = new Set<string>();
    for (const u of UNITS) for (const l of u.lessons) for (const q of l.practice) if (q.type === "mcq") {
      const a = answerText(q);
      expect(a.endsWith(q.options[q.answer])).toBe(true);
      letters.add(a[0]);
    }
    expect([...letters].sort()).toEqual(["A", "B", "C", "D"]);
  });

  it("every diagram renders to a PNG", async () => {
    const pics = new Set(UNITS.flatMap((u) => u.lessons.flatMap((l) => l.ideas.map((i) => i.pic).filter(Boolean)))) as Set<PicKey>;
    for (const p of pics) {
      const img = await computerPicPng(p, 1);
      expect(img.data.startsWith("image/png;base64,"), p).toBe(true);
      expect(img.w).toBeGreaterThan(100);
    }
  });

  it("builds a deck for all 36 units", async () => {
    for (const u of UNITS) {
      const { buffer, name } = await buildComputerDeck(unitKey(u));
      expect(name).toBe(deckFileName(u));
      expect(name).toMatch(/^Computer-[A-Za-z0-9-]+\.pptx$/);
      const zip = await JSZip.loadAsync(buffer);
      const slides = Object.keys(zip.files).filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f));
      // Title, overview, topics, per lesson (divider + ideas + key words + activity + 4 × question/answer), wrap-up.
      expect(slides.length, unitKey(u)).toBeGreaterThanOrEqual(3 + u.lessons.length * 11 + 3);
      // Every practical screenshot of the unit is in the deck as a JPEG.
      const shots = PRACTICALS.filter((p) => p.unit === unitKey(u)).reduce((a, p) => a + shotsOf(p).length, 0);
      const jpegs = Object.keys(zip.files).filter((f) => /^ppt\/media\/.*\.(jpe?g)$/.test(f));
      expect(jpegs.length, unitKey(u)).toBe(shots);
    }
  }, 60_000);
});
