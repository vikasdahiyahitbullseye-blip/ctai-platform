// Class 6: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, grid, shape, circ, sq, type Shape } from "./draw";
import { INK, svg, txt, cellTable, pie } from "./c4";

// ---------- Chapter 1 helpers ----------
const lab = (fig: string, t: string) => `<div style="text-align:center">${fig}<div style="font-size:12px;font-weight:700;margin-top:3px">${t}</div></div>`;
/** Term n of a block pyramid: rows of 1, 3, 5, … blocks. */
const pyr = (n: number, s = 14) => grid(Array.from({ length: n }, (_, i) => Array.from({ length: 2 * n - 1 }, (_, j) => (Math.abs(j - (n - 1)) <= i ? "#fbbf24" : null))), s);
/** Term n: an (n+2) × (n+2) square with a grey border and white inside. */
const frame1 = (n: number, s = 14) => grid(Array.from({ length: n + 2 }, (_, i) => Array.from({ length: n + 2 }, (_, j) => (i === 0 || j === 0 || i === n + 1 || j === n + 1 ? "#6b7280" : "#fff"))), s);
/** Term n of the T pattern: a top row of 2n+1 circles and a stem of n+1 circles. */
const tee = (n: number) => {
  const d = 16, w = (2 * n + 1) * d + 4, h = (n + 2) * d + 4, cx = 2 + n * d + d / 2;
  let o = "";
  for (let i = 0; i < 2 * n + 1; i++) o += `<circle cx="${2 + i * d + d / 2}" cy="${2 + d / 2}" r="6.5" fill="#93c5fd" stroke="${INK}" stroke-width="1.4"/>`;
  for (let k = 1; k <= n + 1; k++) o += `<circle cx="${cx}" cy="${2 + k * d + d / 2}" r="6.5" fill="#93c5fd" stroke="${INK}" stroke-width="1.4"/>`;
  return svg(w, h, o);
};
const g2 = (a: (number | string)[]) => cellTable([[String(a[0]), String(a[1])], [String(a[2]), String(a[3])]], 30);
const csc = (t: number | string, m: number | string, b: number | string) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${circ(t)}${sq(m)}${circ(b)}</div>`;
const QM = `<span class="hsq" style="width:44px;height:44px">?</span>`;
const SH1: Record<string, [Shape, string]> = { T: ["triangle", "#ef4444"], S: ["square", "#2563eb"], C: ["circle", "#f97316"], D: ["diamond", "#16a34a"], P: ["pentagon", "#7c3aed"], H: ["hexagon", "#ca8a04"] };
const shotBoxes = (boxes: string[]) => row(boxes.map((b, i) => lab(`<div style="border:2px solid ${INK};border-radius:8px;padding:6px;display:flex;gap:4px;min-height:34px;align-items:center">${[...b].map((k) => shape(SH1[k][0], { fill: true, colour: SH1[k][1], size: 26 })).join("")}</div>`, `Box ${"ABCD"[i]}`)), 10);

// ---------- Chapter 2 helpers ----------
const DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
/** A round table with eight seats and a compass. */
const table2 = () => svg(220, 200, `<circle cx="100" cy="100" r="52" fill="#fde68a" stroke="${INK}" stroke-width="2"/>` +
  DIRS.map((d, i) => { const a = (i * Math.PI) / 4, x = 100 + 72 * Math.sin(a), y = 100 - 72 * Math.cos(a), tx = 100 + 38 * Math.sin(a), ty = 100 - 38 * Math.cos(a);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="#bfdbfe" stroke="${INK}" stroke-width="1.5"/>${txt(tx, ty + 4, d, 'font-size="11"')}`; }).join("") +
  `<line x1="196" y1="48" x2="196" y2="14" stroke="${INK}" stroke-width="2"/><path d="M190,22 L196,10 L202,22 Z" fill="${INK}"/>${txt(196, 62, "N")}`);
/** A regular hexagon of six triangles with the given colours, clockwise from the top. */
const hexColour = (cols: string[]) => svg(130, 120, cols.map((c, i) => {
  const P = (k: number) => [65 + 55 * Math.cos(((k * 60 - 120) * Math.PI) / 180), 60 + 55 * Math.sin(((k * 60 - 120) * Math.PI) / 180)].map((v) => v.toFixed(1)).join(",");
  return `<polygon points="65,60 ${P(i)} ${P(i + 1)}" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
}).join(""));
/** A clock showing h:m, with the smaller angle between its hands shaded. */
const clock2 = (h: number, m: number) => {
  const r = 34, c = 38, hA = (h % 12) * 30 + m / 2, mA = m * 6, pt = (a: number, l: number) => [c + l * Math.sin((a * Math.PI) / 180), c - l * Math.cos((a * Math.PI) / 180)];
  let [a1, a2] = [Math.min(hA, mA), Math.max(hA, mA)];
  if (a2 - a1 > 180) [a1, a2] = [a2, a1 + 360];
  const [x1, y1] = pt(a1, r), [x2, y2] = pt(a2, r), [hx, hy] = pt(hA, 20), [mx, my] = pt(mA, 29);
  const ticks = Array.from({ length: 12 }, (_, i) => { const [p, q] = pt(i * 30, r - 5), [u, v] = pt(i * 30, r); return `<line x1="${p.toFixed(1)}" y1="${q.toFixed(1)}" x2="${u.toFixed(1)}" y2="${v.toFixed(1)}" stroke="${INK}" stroke-width="${i % 3 ? 1 : 2.2}"/>`; }).join("");
  return svg(76, 76, `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${c} ${c} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#fca5a5"/>` + ticks +
    `<line x1="${c}" y1="${c}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="2.5" fill="${INK}"/>`);
};
/** Segment PQ with eight equally spaced points; only P and Q are named. */
const seg2 = () => svg(330, 44, `<line x1="15" y1="20" x2="315" y2="20" stroke="${INK}" stroke-width="2.5"/>` + Array.from({ length: 8 }, (_, i) => `<circle cx="${15 + i * (300 / 7)}" cy="20" r="4.5" fill="${INK}"/>`).join("") + txt(15, 40, "P") + txt(315, 40, "Q"));

export const C6: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "PATTERN",
      stem: "The following series follows a fixed pattern: 1, 3, 3, 5, 5, 5, 7, 7, 7, 7, 9, …\n\nWhat is the 60th term of the series?",
      options: ["19", "21", "23", "20"], answer: 1,
      solution: "The series uses the odd numbers in order. The 1st odd number (1) appears once, the 2nd odd number (3) appears twice, the 3rd odd number (5) appears 3 times, and so on.\n" +
        "Count how many terms are used up:\n- After 1: 1 term\n- After 3: 1 + 2 = 3 terms\n- After 5: 3 + 3 = 6 terms\n- Continue: 10, 15, 21, 28, 36, 45, 55, 66\n" +
        "After the 10th odd number, 55 terms are used. The 11th odd number fills terms 56 to 66, so it is the 60th term.\nThe 11th odd number is 2 × 11 − 1 = 21.\nSo, the 60th term is 21.",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "The following number series is based on a pattern. One term is incorrect.\n1, 2, 6, 15, 31, 57, 92, 141\n\nIdentify the incorrect term.",
      options: ["15", "92", "57", "141"], answer: 2,
      solution: "Step 1: Find the differences between consecutive terms.\n- 2 − 1 = 1, 6 − 2 = 4, 15 − 6 = 9, 31 − 15 = 16\n- 57 − 31 = 26, 92 − 57 = 35, 141 − 92 = 49\n" +
        "Step 2: Identify the pattern.\nThe first differences are 1, 4, 9, 16: the square numbers. The next ones should be 25, 36 and 49.\n" +
        "Step 3: Verify the terms.\n31 + 25 = 56, not 57. With 56: 92 − 56 = 36 ✓ and 141 − 92 = 49 ✓\nThe correct series is 1, 2, 6, 15, 31, 56, 92, 141.\nSo, 57 is the incorrect term.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Look at the series:\n1@*, @5*, 7@*, @11*, 13@*, @17*, 19@*, …\n\nWhat is the 10th term of the series?",
      options: ["28@*", "@29@", "@29*", "29@*"], answer: 2,
      solution: "Each term is a group of three consecutive numbers: 1-2-3, 4-5-6, 7-8-9, and so on.\n- An even number is replaced by \"@\".\n- A multiple of 3 is replaced by \"*\" (even if it is also even, like 6 and 12).\n- Every other number is written as it is.\n" +
        "Check: 4-5-6 → @ 5 * ✓, 13-14-15 → 13 @ * ✓\nThe 10th term uses the numbers 28, 29 and 30 (the 10th group of three ends at 3 × 10 = 30).\n- 28 is even → @\n- 29 is written as it is\n- 30 is a multiple of 3 → *\nSo, the 10th term is @29*.",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "The first four terms of a block series are shown below. Each term adds a new bottom row with 2 more blocks than the row above it.\n\nHow many blocks are in the BOTTOM row of the first term that has MORE than 150 blocks?",
      fig: row([1, 2, 3, 4].map((n) => lab(pyr(n), `Term ${n}`)), 18),
      options: ["23", "13", "27", "25"], answer: 3,
      solution: "Count the blocks in each term:\n- Term 1: 1\n- Term 2: 1 + 3 = 4\n- Term 3: 1 + 3 + 5 = 9\n- Term 4: 1 + 3 + 5 + 7 = 16\nThe totals are square numbers: term n has n × n blocks.\n" +
        "- Term 12: 12 × 12 = 144 (not more than 150)\n- Term 13: 13 × 13 = 169 (more than 150) ✓\nSo, term 13 is the first such term. Its bottom row is the 13th odd number: 2 × 13 − 1 = 25 blocks.\nSo, the bottom row has 25 blocks.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the given series?",
      fig: row([g2([1, 2, 9, 3]), "→", g2([2, 4, 7, 6]), "→", g2([3, 8, 5, 11]), "→", g2([4, 16, 3, 20]), "→", QM], 8),
      options: [g2([5, 32, 1, 36]), g2([5, 30, 1, 35]), g2([5, 32, 1, 37]), g2([5, 32, 2, 37])], optHtml: true, answer: 2,
      solution: "Look at each position separately.\n- Top-left: 1, 2, 3, 4 (+1 each time) → 5\n- Top-right: 2, 4, 8, 16 (×2 each time) → 32\n- Bottom-left: 9, 7, 5, 3 (−2 each time) → 1\n" +
        "- Bottom-right: it is the sum of the top two numbers: 1 + 2 = 3, 2 + 4 = 6, 3 + 8 = 11, 4 + 16 = 20 → 5 + 32 = 37\nSo, the next grid is 5, 32, 1, 37.\nOption a has the wrong bottom-right number, option b doubles 16 wrongly, and option d has the wrong bottom-left number.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the given series?",
      fig: row([csc(3, 2, 1), csc(5, 3, 2), csc(9, 5, 4), csc(17, 10, 7), QM], 18),
      options: [csc(33, 21, 12), csc(33, 22, 11), csc(32, 21, 11), csc(33, 23, 10)], optHtml: true, answer: 1,
      solution: "Look at each position separately.\nTop circles: 3, 5, 9, 17. Each number is doubled and then 1 is subtracted: 3 × 2 − 1 = 5, 5 × 2 − 1 = 9, 9 × 2 − 1 = 17. Next: 17 × 2 − 1 = 33.\n" +
        "Bottom circles: 1, 2, 4, 7. The differences are +1, +2, +3, so the next is 7 + 4 = 11.\n" +
        "Middle squares: each is the top number minus the bottom number: 3 − 1 = 2, 5 − 2 = 3, 9 − 4 = 5, 17 − 7 = 10. Next: 33 − 11 = 22.\nSo, the missing figure has 33 (top), 22 (middle) and 11 (bottom).",
    },
    {
      for: 7, skill: "GENERALISATION",
      stem: "The first three terms of a pattern of grey and white tiles are shown below. Each term is a square with a grey border.\n\nIf the pattern continues, how many GREY tiles are in the term that has 64 white tiles?",
      fig: row([1, 2, 3].map((n) => lab(frame1(n), `Term ${n}`)), 18),
      options: ["32", "100", "40", "36"], answer: 3,
      solution: "Count the tiles in each term:\n- Term 1: 3 × 3 square, 1 white, 8 grey\n- Term 2: 4 × 4 square, 4 white, 12 grey\n- Term 3: 5 × 5 square, 9 white, 16 grey\n" +
        "The white tiles form an n × n square, and the grey tiles go up by 4 each time: grey = 4 × (n + 1).\n64 white tiles = 8 × 8, so it is term 8.\nGrey tiles = 4 × (8 + 1) = 36.\n(Check: term 8 is a 10 × 10 square: 100 − 64 = 36 ✓)\nSo, there are 36 grey tiles.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Set P: (2, 6, 12, 21, 30, 41)\nSet Q: (17, 20, 25, 29, 33, 37, 42)\n\nTWO numbers from Set P must be interchanged with two numbers from Set Q so that both sets follow a pattern. Which two numbers from Set P are moved?",
      options: ["12 and 30", "21 and 30", "21 and 41", "6 and 41"], answer: 2,
      solution: "Step 1: Examine Set Q.\nMost of its numbers, 17, 25, 29, 33, 37, go up by 4. The full pattern would be 17, 21, 25, 29, 33, 37, 41.\nSo, 20 should be 21 and 42 should be 41.\n" +
        "Step 2: Check Set P.\nSet P contains 21 and 41, so the two swaps are possible: 21 ↔ 20 and 41 ↔ 42.\n" +
        "Step 3: Verify.\n- Set P becomes 2, 6, 12, 20, 30, 42. The differences are +4, +6, +8, +10, +12 ✓\n- Set Q becomes 17, 21, 25, 29, 33, 37, 41 (+4 each time) ✓\nSo, 21 and 41 are moved from Set P.",
    },
    {
      for: 9, skill: "GENERALISATION",
      stem: "The first three terms of a series of circles are shown below. If the pattern continues in the same manner, which term will have EXACTLY 200 circles?",
      fig: row([1, 2, 3].map((n) => lab(tee(n), `Term ${n}`)), 22),
      options: ["Term 65", "Term 66", "Term 67", "Term 68"], answer: 1,
      solution: "Count the circles in each term:\n- Term 1: top row 3, stem 2 → 5 circles\n- Term 2: top row 5, stem 3 → 8 circles\n- Term 3: top row 7, stem 4 → 11 circles\n" +
        "Each term has 3 more circles than the one before. Term n has (2n + 1) + (n + 1) = 3n + 2 circles.\n3n + 2 = 200 → 3n = 198 → n = 66\nCheck: term 66 has 133 circles in the top row and 67 in the stem: 133 + 67 = 200 ✓\nSo, term 66 has exactly 200 circles.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A tower is built from cubes. Each level is a solid SQUARE of cubes, and the side of each level is 2 cubes shorter than the side of the level below it.\n\nIf the tower uses at most 100 cubes, what is the MAXIMUM number of levels it can have?",
      options: ["3", "4", "5", "6"], answer: 1,
      solution: "To get the most levels, the top level must be as small as possible.\n- Top level with side 1: the sides from the top are 1, 3, 5, 7, … and the levels use 1, 9, 25, 49, … cubes.\n" +
        "  1 + 9 + 25 + 49 = 84 cubes for 4 levels. A 5th level needs 81 more cubes (84 + 81 = 165), which is too many.\n" +
        "- Top level with side 2: the sides are 2, 4, 6, 8, … and the levels use 4, 16, 36, 64, …\n  4 + 16 + 36 = 56 for 3 levels; a 4th level makes 120, which is too many.\nSo, the tower can have at most 4 levels.",
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "Look at the pattern:\n1 = 1 × 1\n1 + 3 = 2 × 2\n1 + 3 + 5 = 3 × 3\n1 + 3 + 5 + 7 = 4 × 4\n\nUsing this pattern, find 21 + 23 + 25 + … + 39.",
      options: ["400", "290", "300", "310"], answer: 2,
      solution: "The pattern says the sum of the first n odd numbers is n × n.\n- 1 + 3 + … + 39: 39 is the 20th odd number, so the sum is 20 × 20 = 400.\n" +
        "- 1 + 3 + … + 19: 19 is the 10th odd number, so the sum is 10 × 10 = 100.\n21 + 23 + … + 39 is the first sum without the second: 400 − 100 = 300.\nSo, the sum is 300.",
    },
    {
      for: "extra", skill: "PATTERN",
      stem: "Numbers are written in rows of 6. The first row goes left to right, the second row goes right to left, and so on, as shown.\n\nWhich number will be DIRECTLY BELOW 50?",
      fig: cellTable([["1", "2", "3", "4", "5", "6"], ["12", "11", "10", "9", "8", "7"], ["13", "14", "15", "16", "17", "18"], ["…", "…", "…", "…", "…", "…"]], 34),
      options: ["56", "59", "62", "58"], answer: 1,
      solution: "Each row has 6 numbers, so row 8 ends at 6 × 8 = 48 and row 9 has 49 to 54.\nRow 9 is an odd row, so it goes left to right: 49 is in column 1 and 50 is in column 2.\n" +
        "Row 10 has 55 to 60 and goes right to left: column 1 is 60, column 2 is 59.\nSo, 59 is directly below 50.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "You must shoot exactly ONE item from each box, in any order, to eliminate it from its box. When an item is shot, the same item in each box NEXT to it is also eliminated. An item that is already eliminated cannot be shot.\n\nWhat is the MAXIMUM number of items that can be eliminated after all 4 shots?",
      fig: shotBoxes(["TSC", "TCDP", "CPH", "PSD"]),
      options: ["8", "10", "9", "7"], answer: 2,
      solution: "One shot can eliminate at most 3 items (one in its box and one in each neighbour). Boxes A and D have only one neighbour, so their shots eliminate at most 2.\nSo, the most possible is 2 + 3 + 3 + 2 = 10. Can we reach 10?\n" +
        "- For 3 from box B, the shot item must also be in A and C: only the circle.\n- For 3 from box C, the shot item must also be in B and D: only the pentagon.\n" +
        "- For 2 from box D, the shot item must also be in C: only the pentagon. But boxes C and D cannot both shoot the pentagon, because the first shot removes the other one. So, 10 is impossible.\n" +
        "9 is possible:\n- Box A: shoot the triangle (also removes the triangle in B) → 2\n- Box B: shoot the circle (also removes the circles in A and C) → 3\n- Box C: shoot the pentagon (also removes the pentagons in B and D) → 3\n- Box D: shoot the diamond → 1\n" +
        "Total = 2 + 3 + 3 + 1 = 9.\nSo, the maximum is 9.",
    },
  ],
  2: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Eight friends sit at equal distances around a round table, each facing the centre. The seats point North, North-East, East, South-East, South, South-West, West and North-West from the centre, as shown. (Left and right are as seen by the person sitting, facing the centre.)\n- A is facing South-West.\n- B is facing a direction 135° clockwise from the direction A is facing.\n- C sits exactly opposite B.\n- D sits second to the right of C.\n\nWhat is the angle between the directions that A and D are facing?",
      fig: table2(),
      options: ["45 degrees", "90 degrees", "135 degrees", "180 degrees"], answer: 2,
      solution: "Everyone faces the centre, so each person faces the direction opposite to their seat.\n- A faces South-West, so A sits in the North-East seat.\n" +
        "- 135° clockwise from South-West: South-West → West (45°) → North-West (90°) → North (135°). So, B faces North and sits in the South seat.\n- C sits opposite B, in the North seat, and faces South.\n" +
        "- C faces South, so C's right hand points West. The first seat to C's right is North-West and the second is West. So, D sits in the West seat and faces East.\n" +
        "A faces South-West and D faces East. Going clockwise from East: South-East (45°), South (90°), South-West (135°).\nSo, the angle between their directions is 135 degrees.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Sam's dance session starts at 2:20 PM and lasts 1 hour 20 minutes.\n\nWhat is the SMALLER angle between the hour hand and the minute hand of the clock when the session ends?",
      options: ["150 degrees", "130 degrees", "120 degrees", "140 degrees"], answer: 1,
      solution: "The session ends at 2:20 + 1:20 = 3:40 PM.\n- The minute hand moves 360° in 60 minutes, so 6° each minute. At 40 minutes it is at 40 × 6° = 240° from 12 (pointing at 8).\n" +
        "- The hour hand moves 30° each hour, so 0.5° each minute. At 3:40 it is at 3 × 30° + 40 × 0.5° = 90° + 20° = 110° from 12 (between 3 and 4).\n" +
        "Angle between them = 240° − 110° = 130°.\n(If you forget that the hour hand also moves, you get 150°, which is wrong.)\nSo, the smaller angle is 130 degrees.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "A regular hexagon is made of six equal triangles coloured as shown.\n\nAt minimum, by how many degrees should it be rotated anticlockwise so that it looks EXACTLY like the original figure?",
      fig: hexColour(["#ef4444", "#ef4444", "#3b82f6", "#ef4444", "#ef4444", "#3b82f6"]),
      options: ["60 degrees", "120 degrees", "360 degrees", "180 degrees"], answer: 3,
      solution: "The six triangles meet at the centre, so each triangle covers 360° ÷ 6 = 60°.\nGoing around, the colours are: red, red, blue, red, red, blue. The block \"red, red, blue\" repeats after 3 triangles.\n" +
        "- 60° moves every triangle one place: a blue triangle lands where a red one was ✗\n- 120° moves two places: again a blue lands on a red place ✗\n- 180° moves three places: red, red, blue lands on red, red, blue ✓\n" +
        "So, the smallest rotation is 3 × 60° = 180 degrees. (Without the colours, a plain hexagon would need only 60°.)",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "Each circle is divided into equal parts, and the number below each circle follows the same rule.\n\nWhat number will come in place of \"?\"",
      fig: row([[6, 2, "120"], [8, 3, "135"], [12, 5, "150"], [10, 3, "?"]].map(([n, k, t]) => lab(pie(n as number, Array.from({ length: n as number }, (_, i) => (i < (k as number) ? "#f59e0b" : null)), 32), t as string)), 22),
      options: ["108", "96", "120", "72"], answer: 0,
      solution: "The number is the angle (in degrees) made by the shaded parts at the centre.\n- 6 parts: each is 360° ÷ 6 = 60°; 2 shaded → 120 ✓\n- 8 parts: each is 45°; 3 shaded → 135 ✓\n- 12 parts: each is 30°; 5 shaded → 150 ✓\n" +
        "For the last circle: 10 parts, each is 360° ÷ 10 = 36°; 3 shaded → 3 × 36 = 108.\nSo, 108 comes in place of \"?\".",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A and B visit a park in the evening.\n- When A arrived, the minute hand pointed at 6, and the hour hand was 45° anticlockwise from the minute hand.\n- When B arrived, the hour hand was between 4 and 5, and the minute hand was 155° clockwise from the hour hand.\n\nWhich of the following statements is true?",
      options: ["A arrived 20 minutes before B", "B arrived 20 minutes before A", "A arrived 30 minutes before B", "A and B arrived at the same time"], answer: 0,
      solution: "The minute hand moves 6° each minute and the hour hand moves 0.5° each minute (30° each hour).\nWhen A arrived:\n- The minute hand at 6 is 180° from 12.\n" +
        "- The hour hand is 45° anticlockwise from it: 180° − 45° = 135° from 12. That is 4 × 30° + 15°, exactly halfway between 4 and 5.\nSo, A arrived at 4:30.\n" +
        "When B arrived (between 4 and 5, after m minutes):\n- Hour hand: 120° + 0.5 × m; minute hand: 6 × m\n- 6m − (120 + 0.5m) = 155 → 5.5m = 275 → m = 50\nSo, B arrived at 4:50. (Check: hour hand 145°, minute hand 300°, gap 155° ✓)\n" +
        "So, A arrived 20 minutes before B.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "In each set, the number in the middle is the angle (in degrees) covered by BOTH shaded parts. The shaded part of a clock is the smaller angle between its hands.\n\nWhat will come in place of \"?\"",
      fig: `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${[[[4, 0], "45", [2, 30]], [[8, 0], "75", [10, 30]], [[5, 0], "?", [4, 30]]].map(([a, t, b]) => row([clock2(...(a as [number, number])), `<span style="font-weight:800;font-size:20px;min-width:34px;text-align:center">${t}</span>`, clock2(...(b as [number, number]))], 14)).join("")}</div>`,
      options: ["30", "15", "0", "45"], answer: 1,
      solution: "Measure each hand from 12, clockwise. The hour hand moves 30° for each hour and 15° in half an hour.\n- Set 1: 4:00 covers 0° to 120°. 2:30 has the hour hand at 75° and the minute hand at 180°, so it covers 75° to 180°. Both: 75° to 120° = 45 ✓\n" +
        "- Set 2: 8:00 covers 240° to 360°. 10:30 has the hour hand at 315° and the minute hand at 180°, so it covers 180° to 315°. Both: 240° to 315° = 75 ✓\n" +
        "Question set:\n- 5:00 covers 0° to 150°.\n- 4:30 has the hour hand at 4 × 30° + 15° = 135° and the minute hand at 180°, so it covers 135° to 180°.\n- Both: 135° to 150° = 15°.\nSo, 15 comes in place of \"?\".",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "How many times in a whole day (24 hours) do the hour hand and the minute hand of a clock make a RIGHT ANGLE (90°)?",
      options: ["22", "24", "48", "44"], answer: 3,
      solution: "In 12 hours, the minute hand goes round 12 times and the hour hand goes round once. So, the minute hand passes the hour hand 12 − 1 = 11 times.\n" +
        "Between one meeting of the hands and the next, the minute hand gains a full circle on the hour hand. On the way, the gap becomes 90° once and 270° (which is also a right angle) once: 2 right angles.\n" +
        "- In 12 hours: 11 × 2 = 22 right angles\n- In 24 hours: 22 × 2 = 44 right angles\n(It is not 2 right angles every hour, that is 48: the minute hand passes the hour hand only 11 times in 12 hours, not 12 times.)\nSo, the hands make a right angle 44 times a day.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Three corners of set squares are placed around a point P, side by side, with no gaps and no overlaps: a 90° corner, a 60° corner and a 45° corner. A fourth piece is then cut to fill the rest of the space around P exactly.\n\nWhat is the angle of the fourth piece at P, and what type of angle is it?",
      options: ["165°, a reflex angle", "195°, a reflex angle", "165°, an obtuse angle", "135°, an obtuse angle"], answer: 2,
      solution: "The angles around a point add up to 360°.\nThe three corners use 90° + 60° + 45° = 195°.\nThe fourth piece fills 360° − 195° = 165°.\n" +
        "- An acute angle is less than 90°.\n- An obtuse angle is more than 90° but less than 180°.\n- A reflex angle is more than 180°.\n165° is between 90° and 180°, so it is obtuse.\n(195° is the angle of the three corners together, not the fourth piece.)\nSo, the angle is 165°, an obtuse angle.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Sam draws three line segments BA, BC and BD from a common point B, with ∠ABC = 125° and ∠CBD = 145°, on either side of BC.\nHe then draws:\n- EF perpendicular to BD\n- GH perpendicular to AB\n- IJ perpendicular to GH\nNo two of the new segments lie on the same line.\n\nHow many pairs of PARALLEL line segments are on the sheet?",
      options: ["2", "4", "3", "5"], answer: 1,
      solution: "The angles around B add up to 360°, so ∠ABD = 360° − (125° + 145°) = 90°. So, AB is perpendicular to BD.\n" +
        "Two segments that are both perpendicular to the same line are parallel.\n- EF ⊥ BD and AB ⊥ BD → EF ∥ AB\n- GH ⊥ AB and BD ⊥ AB → GH ∥ BD\n- IJ ⊥ GH, and GH ∥ BD, so IJ ⊥ BD → IJ ∥ AB\n" +
        "Parallel groups:\n- AB, EF, IJ → 3 pairs (AB-EF, AB-IJ, EF-IJ)\n- BD, GH → 1 pair\nBC is not parallel to any of them.\nTotal = 3 + 1 = 4 pairs.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Six points C, D, E, F, G and H lie on a line segment PQ, so that all eight points (including P and Q) are at equal intervals.\n- G is exactly halfway between P and E.\n- C is immediately to the right of H.\n- D and H have exactly two points between them.\n- F is not next to G.\n- E is not next to Q.\n\nWhich segment among the following options is the LONGEST?",
      fig: seg2(),
      options: ["PC", "EF", "HQ", "GD"], answer: 3,
      solution: "Number the places 0 (P) to 7 (Q). G is halfway between P and E, so E is at place 2, 4 or 6 and G at 1, 2 or 3.\n- E at 6 is next to Q ✗ (last clue).\n" +
        "- E at 2, G at 1: H and C are side by side, and D is 3 places from H. The only way is H at 3, C at 4, D at 6. F takes place 5, and F is not next to G ✓\n" +
        "- E at 4, G at 2: H, C side by side and D 3 places from H; the free places are 1, 3, 5, 6. H at 5, C at 6 needs D at 2 (taken) ✗. No other way works ✗\n" +
        "So, the order is P, G, E, H, C, F, D, Q.\nLengths (in intervals): PC = 4, EF = 3, HQ = 4, GD = 6 − 1 = 5.\nSo, GD is the longest.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Riya stands facing North. She turns 135° clockwise, then 270° anticlockwise, and then 90° clockwise.\n\nWhich direction is she facing now?",
      options: ["North-East", "South-West", "North-West", "South-East"], answer: 2,
      solution: "Count clockwise turns as + and anticlockwise turns as −.\nTotal turn = +135° − 270° + 90° = −45°.\nSo, overall, she has turned 45° anticlockwise from North.\n45° anticlockwise from North is North-West.\n" +
        "Check step by step:\n- North, 135° clockwise → South-East\n- South-East, 270° anticlockwise (the same as 90° clockwise) → South-West\n- South-West, 90° clockwise → North-West ✓\nSo, she faces North-West.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "O is a point on the straight line AB. Rays OC and OD are drawn on the same side of AB, in the order A, C, D, B.\n- ∠AOC is twice ∠COD.\n- ∠DOB is three times ∠COD.\n\nWhat is ∠AOD?",
      options: ["60°", "120°", "90°", "150°"], answer: 2,
      solution: "The angles on a straight line add up to 180°: ∠AOC + ∠COD + ∠DOB = 180°.\nIf ∠COD is 1 part, ∠AOC is 2 parts and ∠DOB is 3 parts: 6 parts = 180°, so 1 part = 30°.\n" +
        "- ∠COD = 30°, ∠AOC = 60°, ∠DOB = 90°\n∠AOD = ∠AOC + ∠COD = 60° + 30° = 90°.\n(Check: ∠AOD + ∠DOB = 90° + 90° = 180° ✓)\nSo, ∠AOD = 90°.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Five ropes A, B, C, D and E each have a different length and a different colour: Blue, Red, Green, Yellow or White.\n- Rope B is longer than exactly two ropes.\n- The Green rope is shorter than B, but it is not the shortest.\n- The Blue rope is longer than D but shorter than the White rope.\n- Rope A is the longest, and it is not White.\n- Rope C is Yellow, and rope E is longer than C.\n\nWhich rope is Red?",
      options: ["A", "B", "D", "E"], answer: 0,
      solution: "Rank the ropes from shortest (1) to longest (5).\n- B is longer than exactly two ropes → B is 3rd.\n- A is the longest → A is 5th.\n- Green is 2nd (shorter than B but not the shortest).\n" +
        "- Blue is longer than D and shorter than White, so Blue is not 1st or 5th, and it is not 2nd (Green). So, Blue is 3rd or 4th.\n  If Blue were 4th, White would have to be 5th, but A (5th) is not White ✗. So, Blue is 3rd: B is Blue, and White is 4th or 5th → White is 4th.\n" +
        "- D is shorter than Blue (3rd), so D is 1st or 2nd. C is Yellow, so C is not 2nd (Green) or 4th (White): C is 1st, and D is 2nd (Green).\n- E is the 4th rope (longer than C ✓), so E is White.\n" +
        "- The colour left is Red, and the rope left is A.\nSo, rope A is Red.",
    },
  ],
};
