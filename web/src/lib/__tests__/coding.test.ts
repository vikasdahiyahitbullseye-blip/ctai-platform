// Scratch Lab demo starters: valid Scratch 3 project files whose scripts are correctly linked.
import { describe, expect, it } from "vitest";
import JSZip from "jszip";
import { starterSb3, DEMO_EXERCISES } from "../../../prisma/content/coding/demo";

type B = { opcode: string; next: string | null; parent: string | null; topLevel: boolean; inputs: Record<string, unknown> };
describe("Scratch Lab starters", () => {
  it("has one demo exercise per class, 3 to 8", () => expect(DEMO_EXERCISES.map((e) => e.cls).sort()).toEqual([3, 4, 5, 6, 7, 8]));
  for (const kind of ["empty", "dance", "squareBug"] as const) {
    it(`${kind}: a .sb3 with linked blocks`, async () => {
      const buf = await starterSb3(kind);
      expect(buf.subarray(0, 2).toString()).toBe("PK");
      const zip = await JSZip.loadAsync(buf);
      const project = JSON.parse(await zip.file("project.json")!.async("string"));
      const cat = project.targets.find((t: { isStage: boolean }) => !t.isStage);
      for (const c of cat.costumes) expect(zip.file(c.md5ext), c.md5ext).toBeTruthy();
      const blocks = cat.blocks as Record<string, B>;
      for (const [id, b] of Object.entries(blocks)) {
        if (b.next) expect(blocks[b.next].parent).toBe(id);
        if (b.parent) expect(blocks[b.parent]).toBeTruthy();
        expect(b.topLevel).toBe(b.parent === null);
        const sub = b.inputs.SUBSTACK as [number, string] | undefined;
        if (sub) expect(blocks[sub[1]].parent).toBe(id);
      }
      if (kind === "squareBug") expect(Object.values(blocks).find((b) => b.opcode === "control_repeat")!.inputs.TIMES).toEqual([1, [4, "3"]]);
    });
  }
});
