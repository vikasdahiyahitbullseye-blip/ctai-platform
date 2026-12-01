// The CBSE-kind engines (prisma/content/gen/v3/kinds): every engine, in every chapter it is meant for, makes questions
// whose key is not among the wrong answers, with no template text left over, and a valid 3-D explanation when it has one.
import { describe, expect, it } from "vitest";
import { KIND_ENGINES } from "../../../prisma/content/gen/v3/kinds";
import { themes } from "../../../prisma/content/gen/v3/themes";
import { kindFits } from "../../../prisma/content/gen/v3/cbseKinds";
import { render, supports } from "../../../prisma/content/gen/v3/core";
import { R } from "../../../prisma/content/gen/util";
import { fromRecipe } from "../../../prisma/content/visuals/recipes";

describe("CBSE-kind engines", () => {
  const TH = themes();
  for (const e of KIND_ENGINES) {
    it(`${e.id} makes sound questions in its chapters`, () => {
      for (const [cls, keys] of Object.entries(e.at ?? {})) for (const key of keys) {
        const [part, ch] = key.split("-");
        const t = TH.find((x) => x.cls === Number(cls) && x.part === part && x.ch === Number(ch));
        expect(t, `${e.id} ${cls}-${key} has a chapter`).toBeTruthy();
        expect(kindFits(e.id, Number(cls), part, Number(ch))).toBe(true);
        const r = R(Number(cls) * 97 + Number(ch));
        let made = 0;
        for (let i = 0; i < 45; i++) {
          const d = ((i % 3) + 1) as 1 | 2 | 3;
          const p = e.make({ cls: Number(cls), theme: t!, r }, d, i % 2 === 0);
          if (!p) continue;
          made++;
          const show = p.show ?? ((v: unknown) => String(v));
          expect(p.wrong.map(show)).not.toContain(show(p.answer));
          expect(`${p.ctx} ${p.ask} ${p.say} ${p.solution} ${String(p.answer)}`).not.toMatch(/undefined|NaN|\[object|\$\{/);
          if (p.visual) { const v = fromRecipe(p.visual); expect(v, `${e.id} visual ${p.visual.kit}`).toBeTruthy(); expect(v!.steps.length).toBeGreaterThanOrEqual(3); expect(v!.steps.length).toBeLessThanOrEqual(8); }
          for (const ty of ["MCQ", "TRUE_FALSE", "FILL_BLANK", "NUMERIC"] as const) if (supports(p, ty)) { const q = render(p, ty); if (q?.type === "MCQ") expect(new Set(q.options).size).toBe(q.options!.length); }
        }
        expect(made, `${e.id} ${cls}-${key} makes questions`).toBeGreaterThan(5);
      }
    });
  }
});
