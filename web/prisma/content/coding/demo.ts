// Demo Scratch Lab content: one exercise per class of the demo school, some with a starter program. Starter programs are
// made from base.sb3 (the editor's default project: the cat on a white stage) with scripts added to the cat.
import JSZip from "jszip";
import { readFileSync } from "node:fs";
import path from "node:path";

type Block = { opcode: string; inputs?: Record<string, unknown>; fields?: Record<string, unknown>; substack?: Block[] };
const num = (v: number | string) => [1, [4, String(v)]];
const text = (v: string) => [1, [10, v]];

/** Turns a list of scripts (each a list of blocks, a C-block holding `substack`) into project.json blocks. */
function toBlocks(scripts: Block[][]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  let n = 0;
  const stack = (list: Block[], parent: string | null, top: boolean, x = 0, y = 0): string | null => {
    const ids = list.map(() => `b${++n}`);
    list.forEach((b, i) => {
      const inputs: Record<string, unknown> = { ...(b.inputs ?? {}) };
      if (b.substack) { const first = stack(b.substack, ids[i], false); if (first) inputs.SUBSTACK = [2, first]; }
      out[ids[i]] = { opcode: b.opcode, next: ids[i + 1] ?? null, parent: i === 0 ? parent : ids[i - 1], inputs, fields: b.fields ?? {}, shadow: false, topLevel: top && i === 0, ...(top && i === 0 ? { x, y } : {}) };
    });
    return ids[0] ?? null;
  };
  scripts.forEach((s, k) => stack(s, null, true, 40, 40 + k * 260));
  return out;
}

const SCRIPTS: Record<string, Block[][]> = {
  empty: [],
  dance: [[
    { opcode: "event_whenflagclicked" },
    { opcode: "looks_sayforsecs", inputs: { MESSAGE: text("Let's dance!"), SECS: num(2) } },
    { opcode: "control_repeat", inputs: { TIMES: num(10) }, substack: [{ opcode: "looks_nextcostume" }, { opcode: "motion_movesteps", inputs: { STEPS: num(10) } }, { opcode: "control_wait", inputs: { DURATION: num(0.2) } }] },
  ]],
  // a deliberate bug: to walk round a square the loop must repeat 4 times, not 3
  squareBug: [[
    { opcode: "event_whenflagclicked" },
    { opcode: "motion_gotoxy", inputs: { X: num(-80), Y: num(-80) } },
    { opcode: "motion_pointindirection", inputs: { DIRECTION: [1, [8, "90"]] } },
    { opcode: "control_repeat", inputs: { TIMES: num(3) }, substack: [{ opcode: "motion_movesteps", inputs: { STEPS: num(160) } }, { opcode: "control_wait", inputs: { DURATION: num(0.5) } }, { opcode: "motion_turnleft", inputs: { DEGREES: num(90) } }] },
  ]],
};

/** A Scratch 3 project file: the base project with `scripts` on the cat. */
export async function starterSb3(kind: keyof typeof SCRIPTS): Promise<Buffer> {
  const zip = await JSZip.loadAsync(readFileSync(path.join(process.cwd(), "prisma", "content", "coding", "base.sb3")));
  const project = JSON.parse(await zip.file("project.json")!.async("string"));
  const cat = project.targets.find((t: { isStage: boolean }) => !t.isStage);
  cat.blocks = toBlocks(SCRIPTS[kind]);
  zip.file("project.json", JSON.stringify(project));
  return zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
}

export type DemoExercise = { cls: number; title: string; instructions: string; starter: keyof typeof SCRIPTS | null; maxMarks: number };
export const DEMO_EXERCISES: DemoExercise[] = [
  { cls: 3, title: "Make the cat dance", starter: "empty", maxMarks: 10, instructions: "Make the cat dance when the green flag is clicked.\n\n- Use **when green flag clicked** to start.\n- Use **next costume** and **wait** so the cat changes its pose.\n- Put them inside a **repeat** block so the dance goes on.\n- Bonus: add a sound or make the cat say something." },
  { cls: 4, title: "Fix the square walk", starter: "squareBug", maxMarks: 10, instructions: "The cat should walk all the way round a **square** and come back to where it started — but it stops one side short.\n\n- Press the green flag and watch.\n- Find the bug and fix it.\n- Then make the cat say \"Done!\" when it is back home." },
  { cls: 5, title: "Catch counter", starter: null, maxMarks: 10, instructions: "Make a game with a **score**.\n\n- Make a variable called **score** and set it to 0 when the green flag is clicked.\n- Every time the cat is clicked, change the score by 1 and move the cat to a random position.\n- When the score reaches 10, the cat says \"You win!\"." },
  { cls: 6, title: "Clone rain", starter: null, maxMarks: 15, instructions: "Make it rain!\n\n- Paint a small raindrop sprite and hide it.\n- Every 0.2 seconds, **create a clone** of it at a random x position at the top.\n- Each clone glides down to the bottom and then deletes itself.\n- Bonus: count the drops with a variable." },
  { cls: 7, title: "Times-table quiz", starter: null, maxMarks: 15, instructions: "Build a quiz that asks 5 times-table questions.\n\n- Use **pick random** to choose two numbers from 2 to 12.\n- **Ask** the question and check the **answer** with an **if–else** block.\n- Keep a **score** and say it at the end.\n- Make a **custom block** called *ask one question*." },
  { cls: 8, title: "Class marks dashboard", starter: null, maxMarks: 20, instructions: "Make a program that works with a **list** of marks.\n\n- Ask for 6 marks and add each one to a list called **marks**.\n- Work out the **highest**, the **lowest** and the **average** mark.\n- Show the results on the stage, and test it with marks you choose." },
];
