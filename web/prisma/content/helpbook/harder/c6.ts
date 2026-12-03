// Class 6: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, grid, shape, circ, sq, type Shape } from "./draw";
import { INK, svg, txt, cellTable } from "./c4";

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
};
