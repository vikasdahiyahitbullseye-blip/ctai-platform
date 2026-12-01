// Turning: people turning on a compass, clock hands, and rotating pictures (help books and CBSE).
import type { Obj, Visual, Vec3 } from "../../../src/lib/visual3d";
import { step } from "./build";
import { label, clock, regular, circlePts, INKC, type Shape } from "./kits";

const V: Record<string, Visual> = {};
const FR = { view: "front" as const };
const CAM = { yaw: 0, pitch: 62 };
const NAME = ["North", "East", "South", "West"];
const dirName = (deg: number) => NAME[(((Math.round(deg / 90) % 4) + 4) % 4)];

/** A compass (ground disc and N/E/S/W) centred at x = dx. */
const compassAt = (p: string, dx = 0, r = 2.1): Obj[] => [
  { id: `${p}g`, kind: "plane", pos: [dx, -0.02, 0], rot: [90, 0, 0], w: r * 2.2, h: r * 2.2, color: "#e2e8f0" },
  label(`${p}N`, "N", [dx, 0.2, -r], "#e11d48", 0.45), label(`${p}E`, "E", [dx + r, 0.2, 0], INKC, 0.45), label(`${p}S`, "S", [dx, 0.2, r], INKC, 0.45), label(`${p}W`, "W", [dx - r, 0.2, 0], INKC, 0.45),
];
/** The person: an arrow pointing the way they face (`deg` clockwise from North; keep it cumulative so the turn animates the right way). */
const person = (id: string, deg: number, dx = 0, color = "#f97316", glow = false): Obj =>
  ({ id, kind: "solid", shape: "pointer", pos: [dx, 0, 0], size: [1.1, 0.15, 1.7], rot: [0, -deg, 0], color, glow });
const q = (n: number) => (n === 0 ? "no turn" : `${Math.abs(n) === 2 ? "½" : Math.abs(n) === 3 ? "¾" : "¼"} turn ${n > 0 ? "clockwise" : "anticlockwise"}`);

/** One person making a list of turns (in quarter turns, + = clockwise). */
export function turns(title: string, who: string, start: number, moves: number[], end: string, intro?: string): Visual {
  let d = start;
  const steps = [step(intro ?? `${who} faces **${NAME[start / 90]}**. Count each turn in quarter turns: clockwise = +1, anticlockwise = −1, a half turn = 2.`, [...compassAt("c"), person("p", d)], CAM)];
  moves.forEach((m, k) => {
    d += m * 90;
    steps.push(step(`**Turn ${k + 1}:** ${q(m)} (${m > 0 ? "+" : "−"}${Math.abs(m)}) → facing **${dirName(d)}**.`, [...compassAt("c"), person("p", d)], CAM));
  });
  steps.push(step(end, [...compassAt("c"), person("p", d, 0, "#f97316", true)], CAM));
  if (steps.length > 8) { const keep = [steps[0], ...steps.slice(steps.length - 7)]; return { title, steps: keep }; }
  return { title, steps };
}
V["HB-5-CT-03-1"] = turns("Five turns", "Ravi", 0, [1, 1, -1, 2, 1], "Total: 1 + 1 − 1 + 2 + 1 = **4** quarter turns = one full turn, so Ravi is back where he started, facing **North**.\n\n**Answer: option b, North.**");
V["HB-5-CT-03-11"] = turns("Facing at the end", "Pratik", 270, [-2, 1, 2], "Total: −2 + 1 + 2 = **+1**, one quarter turn clockwise from West: **North**.\n\n**Answer: option a, North.**");
V["HB-5-CT-03-12"] = turns("Facing at the end", "Tara", 0, [3, -2, -1], "Total: 3 − 2 − 1 = **0** — the turns cancel out. Tara faces **North** again.\n\n**Answer: option d, North.**");

/** Two people side by side. */
function twoPeople(title: string, a: { name: string; start: number; moves: number[] }, b: { name: string; start: number; moves: number[] }, texts: string[], extraA = 0, extraB = 0): Visual {
  const L = -2.6, R = 2.6;
  const scene = (da: number, db: number, glow = false): Obj[] => [...compassAt("a", L, 1.9), ...compassAt("b", R, 1.9), person("pa", da, L, "#f97316", glow), person("pb", db, R, "#8b5cf6", glow), label("na", a.name, [L, 0.2, 2.6], "#f97316", 0.45), label("nb", b.name, [R, 0.2, 2.6], "#8b5cf6", 0.45)];
  const sa = a.start + a.moves.reduce((s, m) => s + m, 0) * 90, sb = b.start + b.moves.reduce((s, m) => s + m, 0) * 90;
  const steps = [step(texts[0], scene(a.start, b.start), CAM), step(texts[1], scene(sa, b.start), CAM), step(texts[2], scene(sa, sb), CAM)];
  if (texts[3]) steps.push(step(texts[3], scene(sa + extraA * 90, sb + extraB * 90, true), CAM));
  return { title, steps };
}
V["HB-5-CT-03-16"] = twoPeople("Meena and Naveen", { name: "Meena", start: 180, moves: [1] }, { name: "Naveen", start: 270, moves: [-1, 2] }, [
  "**Meena** (orange) faces **South**; **Naveen** (purple) faces **West**.",
  "Meena makes a ¼ turn clockwise: South → **West**.",
  "Naveen makes a ¼ turn anticlockwise (West → South) and then a half turn (South → **North**).",
  "Meena faces West and Naveen faces North: the two arrows make a **right angle**.\n\n**Answer: option b, at right angles.**",
]);
V["CBSE-5-CT-03-08"] = twoPeople("Rohan and Kamini", { name: "Rohan", start: 90, moves: [2] }, { name: "Kamini", start: 90, moves: [-2, 1] }, [
  "**Rohan** (orange) and **Kamini** (purple) both face **East**.",
  "Rohan takes 2 quarter turns clockwise: East → South → **West**.",
  "Kamini takes 2 quarter turns anticlockwise (East → North → West) and then 1 clockwise (West → **North**).",
  "Rohan faces West and Kamini faces North. Option a (Rohan ¼ clockwise → North) makes them face the **same** way ✗. Option c (Rohan 2 anticlockwise → East) makes a right angle ✗. **Option b:** Kamini ¼ clockwise → **East**, exactly **opposite** to Rohan ✓.\n\n**Answer: option b.**",
], 0, 1);

// ----- clocks -----
function clockTurns(title: string, start: number, moves: number[], end: string, intro: string): Visual {
  let d = start * 30;
  const steps = [step(intro, clock(d), FR)];
  moves.forEach((m, k) => { d += m * 90; steps.push(step(`**Turn ${k + 1}:** ${q(m)} (${m > 0 ? "+" : "−"}${Math.abs(m)} quarter turns). The hand now points at **${((((d / 30) % 12) + 12) % 12) || 12}**.`, clock(d), FR)); });
  steps.push(step(end, clock(d, "#e11d48", true), FR));
  return { title, steps };
}
V["HB-5-CT-03-3"] = clockTurns("Turning the minute hand", 0, [3, -2], "Total: 3 − 2 = **+1** quarter turn clockwise from 12, so the hand points at **3**.\n\n**Answer: option d, 3.**", "The hand points at **12**. A quarter turn moves it **3 numbers**; ¾ turn = 3 quarter turns, ½ turn = 2.");
V["HB-5-CT-03-4"] = clockTurns("Turning a clock hand", 6, [2, 1, -3], "Total: 2 + 1 − 3 = **0** — the hand is back where it started, at **6**.\n\n**Answer: option a, 6.**", "The hand points at **6**. A quarter turn moves it **3 numbers**.");
V["HB-5-CT-03-P2"] = {
  title: "Right angles turned by the hour hand",
  steps: [
    step("At **3 PM** the hour hand points at 3. It moves one number every hour; a **right angle** (quarter turn) is 3 numbers = 3 hours.", clock(90), FR),
    step("From 3 PM to **3 AM** is 12 hours: the hand goes **all the way round** once = **4 right angles**.", clock(450), FR),
    step("From 3 AM to **9 AM** is 6 more hours: the hand goes from 3 to 9, **half a turn** = **2 right angles**.", clock(630), FR),
    step("Total: 4 + 2 = **6 right angles**.\n\n**Answer: option d, 6.**", clock(630, "#e11d48", true), FR),
  ],
};

// ----- rotating shapes: smallest turn that looks the same -----
export function rotSym(title: string, pts: [number, number][], color: string, tries: { deg: number; ok: boolean; text: string }[], end: string, intro: string): Visual {
  const mark: Shape = { pts: circlePts(pts[0][0] + (0.5 - pts[0][0]) * 0.22, pts[0][1] + (0.5 - pts[0][1]) * 0.22, 0.04, 16), color: "#e11d48" };
  const card = (spin: number, glow = false): Obj => ({ id: "s", kind: "card", pos: [0, 1.3, 0], w: 2.6, h: 2.6, clear: true, shapes: [{ pts, color, stroke: INKC, width: 8 }, mark], spin, glow });
  const k = 2.6 / 3.7;
  const ghost: Obj = { id: "g", kind: "card", pos: [0, 1.3, -0.05], w: 3.7, h: 3.7, clear: true, opacity: 0.35, shapes: [{ pts: pts.map(([x, y]) => [0.5 + (x - 0.5) * k, 0.5 + (y - 0.5) * k] as [number, number]), color: "#e5e7eb", stroke: "#9ca3af", width: 6 }] };
  return {
    title, steps: [
      step(intro, [ghost, card(0)], FR),
      ...tries.map((t) => step(t.text, [ghost, card(t.deg, t.ok)], FR)),
      step(end, [ghost, card(tries[tries.length - 1].deg, true)], FR),
    ],
  };
}
V["HB-6-CT-02-5"] = rotSym("Turning a regular hexagon", regular(6, 0.44, -90), "#fde68a", [
  { deg: 30, ok: false, text: "Turn **30°** clockwise: a corner now points straight up where a flat side used to be — it does **not** fit the outline ✗." },
  { deg: 60, ok: true, text: "Turn **60°**: each corner has moved to the **next** corner, and the hexagon fits its outline exactly ✓ (only the red dot shows it moved)." },
], "6 equal corners share a full turn: 360° ÷ 6 = **60°**.\n\n**Answer: option c, 60 degrees.**", "A regular hexagon with its outline drawn behind it. The red dot marks one corner so we can see the turn.");
V["HB-6-CT-02-6"] = rotSym("Turning a regular pentagon", regular(5, 0.44, -90), "#bbf7d0", [
  { deg: 36, ok: false, text: "Turn **36°**: the pentagon points **down** — it does not fit the outline ✗." },
  { deg: 72, ok: true, text: "Turn **72°**: each corner moves to the next corner and the shape fits exactly ✓." },
], "5 equal corners share a full turn: 360° ÷ 5 = **72°**.\n\n**Answer: option a, 72 degrees.**", "A regular pentagon with its outline drawn behind it. The red dot marks one corner so we can see the turn.");
V["CBSE-6-CT-02-03"] = rotSym("Turning an equilateral triangle", regular(3, 0.46, -90), "#bfdbfe", [
  { deg: -60, ok: false, text: "Turn **60°** anticlockwise: the triangle points **down** — it does not fit ✗." },
  { deg: -120, ok: true, text: "Turn **120°** anticlockwise: each corner lands on the next corner, and side AC now lies flat where AB was ✓. (The 60° inside each corner leaves 180° − 60° = 120° to turn.)" },
], "The smallest turn is 360° ÷ 3 = **120°**.\n\n**Answer: option c, 120 degrees.**", "An equilateral triangle ABC with its outline behind it. The red dot marks corner C at the top.");

// ----- rotating pictures: which one is a flip? -----
const rot = (p: string[]): string[] => p[0].split("").map((_, c) => p.map((row) => row[c]).reverse().join(""));
V["HB-5-CT-03-7"] = {
  title: "Which picture needs a flip?",
  steps: (() => {
    const O = ["###", ".#.", "#.."];
    const opts = [["#..", "##.", "#.#"], ["###", ".#.", "..#"], ["#.#", ".##", "..#"], ["..#", ".#.", "###"]];
    const g = (id: string, pos: Vec3, spin = 0, extra: Partial<Obj> = {}): Obj => ({ id, kind: "card", pos, w: 1.3, h: 1.3, pixels: O, ink: "#1f2340", spin, ...extra } as Obj);
    const op = (glow: number[], bad = -1) => [...opts.map((o, k) => ({ id: `o${k}`, kind: "card", pos: [(k - 1.5) * 1.7, -0.6, 0], w: 1.2, h: 1.2, pixels: o, ink: "#1f2340", glow: glow.includes(k), opacity: k === bad ? 0.5 : 1 }) as Obj), ...opts.map((_, k) => label(`l${k}`, "abcd"[k], [(k - 1.5) * 1.7, -1.45, 0], INKC, 0.4))];
    void rot;
    return [
      step("The original pattern (top) and the four options. Turning keeps a picture the same way round; only a **flip** (mirror) can make a mirror image.", [g("t", [0, 1.4, 0]), ...op([])], FR),
      step("Turn the original **¼ clockwise**: it matches option **c** ✓.", [g("t", [0, 1.4, 0], 90), ...op([2])], FR),
      step("Turn it **½**: it matches option **d** ✓.", [g("t", [0, 1.4, 0], 180), ...op([2, 3])], FR),
      step("Turn it **¾**: it matches option **a** ✓.", [g("t", [0, 1.4, 0], 270), ...op([0, 2, 3])], FR),
      step("Option **b** has the black row on top like the original but its lone square on the **other side** — it is a mirror image, which no turn can give.\n\n**Answer: option b.**", [g("t", [0, 1.4, 0], 360), ...op([0, 2, 3], 1)], FR),
    ];
  })(),
};
V["CBSE-5-CT-03-04"] = {
  title: "Which picture is not a turn?",
  steps: (() => {
    const K = "#111827", W = "#ffffff";
    const r = (x0: number, y0: number, x1: number, y1: number): Shape => ({ pts: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], color: W });
    const Q: Shape[] = [{ pts: [[0, 0], [1, 0], [1, 1], [0, 1]], color: K }, r(0.28, 0.04, 0.5, 0.5), r(0.53, 0.26, 0.96, 0.5), r(0.04, 0.52, 0.5, 0.74), r(0.76, 0.52, 0.96, 0.96)];
    const card = (id: string, pos: Vec3, spin = 0, flip = 1, glow = false, w = 1.5): Obj => ({ id, kind: "card", pos, w, h: w, clear: true, shapes: Q, spin, flipX: flip, glow });
    const xs = [-3, -1, 1, 3];
    const labs = ["¼ turn", "½ turn", "¾ turn", "flipped"].map((t, k) => label(`t${k}`, t, [xs[k], -0.4, 0], k === 3 ? "#e11d48" : INKC, 0.35));
    return [
      step("The question image: a black square with **4 white bars** that swirl around the middle. Turning it any number of times keeps the swirl going the **same way**.", [card("q", [0, 1.3, 0], 0, 1, false, 2.2)], FR),
      step("Here it is after a ¼, ½ and ¾ turn. Every turned picture still swirls the same way round.", [card("q", [0, 2.2, 0], 0, 1, false, 1.4), ...[90, 180, 270].map((d, k) => card(`r${k}`, [xs[k], 0.6, 0], d)), ...labs.slice(0, 3)], FR),
      step("Options **a, c and d** each match one of these turns. Option **b** swirls the **other way** — it matches only the **flipped** (mirror) picture, which no turn can make.\n\n**Answer: option b.**", [card("q", [0, 2.2, 0], 0, 1, false, 1.4), ...[90, 180, 270].map((d, k) => card(`r${k}`, [xs[k], 0.6, 0], d)), card("f", [xs[3], 0.6, 0], 0, -1, true), ...labs], FR),
    ];
  })(),
};
V["CBSE-5-CT-03-05"] = {
  title: "Turn Image 2 and lay it on Image 1",
  steps: (() => {
    const at = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]]; // TL, top, TR, right, BR, bottom, BL, left (x, y-down)
    const img1 = ["A", "9", "B", "●", "C", "0", "D", "●"], img2 = ["H", "●", "G", "8", "F", "1", "E", "●"];
    const S = 0.85;
    const node = (id: string, t: string, cx: number, k: number, z = 0, glow = false, ink = INKC, off = 0): Obj => ({ id, kind: "card", pos: [cx + at[k][0] * S + off, 1.4 - at[k][1] * S - off, z], w: 0.55, h: 0.55, text: t, ink, glow, clear: off !== 0 && !glow, ...(glow ? { color: "#fde047" } : {}) });
    const frame = (id: string, cx: number, spin = 0, z = -0.02): Obj => ({ id, kind: "card", pos: [cx, 1.4, z], w: 2 * S, h: 2 * S, clear: true, spin, shapes: [{ pts: [[0.02, 0.02], [0.98, 0.02], [0.98, 0.98], [0.02, 0.98]], color: "rgba(0,0,0,0)", stroke: INKC, width: 8 }] });
    const one = (glow: string[] = []) => [frame("f1", -1.6), ...img1.map((t, k) => node(`a${k}`, t, -1.6, k, 0, glow.includes(t)))];
    const two = (cx: number, turned: boolean, z = 0, glow: string[] = []) => { const off = z > 0 ? 0.24 : 0; return [{ ...frame("f2", cx + off, turned ? 90 : 0, z - 0.02), pos: [cx + off, 1.4 - off, z - 0.02] } as Obj, ...img2.map((t, k) => node(`b${t}${k}`, t, cx, turned ? (k + 2) % 8 : k, z, glow.includes(t), "#7c3aed", off))]; };
    const labs = [label("l1", "Image 1", [-1.6, 0.1, 0], INKC, 0.38), label("l2", "Image 2", [1.6, 0.1, 0], INKC, 0.38)];
    return [
      step("**Image 1** (left) and **Image 2** (right): each has 4 corners and 4 middle points.", [...one(), ...two(1.6, false), ...labs], FR),
      step("Turn Image 2 a **right angle clockwise**: every point moves two places round the square. E goes to the top-left, H top-right, G bottom-right, F bottom-left; **1** moves to the left side, **8** to the bottom.", [...one(), ...two(1.6, true), ...labs], FR),
      step("Laying it on Image 1 puts each point on the point in the **same place**. Compare place by place (highlighted): A and **E** are both top-left, so they overlap ✓ (a). 9 is at the top, 8 at the bottom — **opposite** ✓ (b). B is top-right, F bottom-left — **diagonal** ✓ (c).", [...one(["A", "9", "B"]), ...two(1.6, true, 0, ["E", "8", "F"]), ...labs], FR),
      step("But **9** is in the middle of the top side while **1** is in the middle of the left side — they do **not** overlap. Statement d is NOT true.\n\n**Answer: option d.**", [...one(["9"]), ...two(1.6, true, 0, ["1"]), ...labs], FR),
    ];
  })(),
};

export const TURNING = V;
