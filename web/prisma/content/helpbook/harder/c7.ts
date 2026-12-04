// Class 7: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, circ, sq, shape, type Shape } from "./draw";
import { INK, svg, txt, cellTable, dataTable, pie } from "./c4";

const lab = (fig: string, t: string) => `<div style="text-align:center">${fig}<div style="font-size:12px;font-weight:700;margin-top:3px">${t}</div></div>`;

// ---------- Chapter 1 helpers ----------
/** Four columns of three circles; given numbers are filled in, the rest are empty. */
const cols1 = (cols: (number | null)[][]) => row(cols.map((c, i) => lab(`<div style="display:flex;flex-direction:column;gap:6px;align-items:center;border:2px solid ${INK};border-radius:10px;padding:8px 10px">${c.map((v) => circ(v ?? "&nbsp;", v !== null)).join("")}</div>`, `Column ${"ABCD"[i]}`)), 16);

// ---------- Chapter 2 helpers ----------
/** A row of balls, each holding one digit or one operator. */
const balls2 = (s: string) => row(s.split(" ").map((k) => circ(k, "+−×÷".includes(k))), 4);
/** A pyramid of operation boxes; the stone moves to one of the two boxes just below. */
const pyr2 = (rows: string[][]) => {
  const w = 62, h = 34, gx = 10, gy = 16, W = rows[rows.length - 1].length * (w + gx) + 10;
  let o = "";
  rows.forEach((r, i) => r.forEach((t, j) => {
    const x = (W - r.length * (w + gx) + gx) / 2 + j * (w + gx), y = 30 + i * (h + gy);
    o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#e0f2fe" stroke="${INK}" stroke-width="2"/>${txt(x + w / 2, y + 22, t, 'font-size="15"')}`;
  }));
  return svg(W, 30 + rows.length * (h + gy), `${txt(W / 2, 18, "START (10)", 'font-size="13"')}` + o);
};
/** A 3 × 3 grid with shapes in some cells. */
const SHP2: Record<string, [Shape, string]> = { C: ["circle", "#f97316"], S: ["square", "#2563eb"], R: ["star", "#ca8a04"], T: ["triangle", "#ef4444"], H: ["hexagon", "#16a34a"], P: ["pentagon", "#7c3aed"] };
const shapeGrid2 = (g: string[]) => `<table class="htab" style="border-collapse:collapse"><tr><th></th>${[1, 2, 3].map((c) => `<th>Column ${c}</th>`).join("")}</tr>${g.map((r, i) => `<tr><th>Row ${i + 1}</th>${[...r].map((k) => `<td style="width:70px;height:58px;text-align:center">${k === "." ? "" : shape(SHP2[k][0], { fill: true, colour: SHP2[k][1], size: 36 })}</td>`).join("")}</tr>`).join("")}</table>`;

// ---------- Chapter 3 helpers ----------
/** A bar of 10 blocks with the first k shaded. */
const bar3 = (k: number) => cellTable([Array.from({ length: 10 }, () => "")], 18, (_r, c) => (c < k ? "#6b7280" : "#fff"));
const term3 = (k: number, kg: string, out: string) => row([bar3(k), `<b style="font-size:15px">${kg}</b>`, `<span style="font-size:20px;font-weight:800">→</span>`, `<b style="font-size:16px">${out}</b>`], 8);
/** A strip of cells; null cells are blank, string cells hold a label. */
const strip3 = (v: (number | string | null)[]) => cellTable([v.map((x) => (x === null ? "" : String(x)))], 44, (_r, c) => (typeof v[c] === "number" ? "#e5e7eb" : "#fff"));


// ---------- Chapter 4 helpers ----------
/** Pipelines from factory S to cities A–D, with demands. */
const pipes4 = () => {
  const N: Record<string, [number, number]> = { S: [40, 110], A: [160, 40], D: [160, 180], B: [290, 110], C: [420, 180] };
  const dem: Record<string, string> = { A: "300", B: "400", C: "700", D: "200" };
  const arrow = (a: string, b: string, lab = "") => {
    const [x1, y1] = N[a], [x2, y2] = N[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const sx = x1 + ux * 24, sy = y1 + uy * 24, ex = x2 - ux * 26, ey = y2 - uy * 26;
    return `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${INK}" stroke-width="2.5"/><path d="M${ex.toFixed(1)},${ey.toFixed(1)} l${(-ux * 10 - uy * 5).toFixed(1)},${(-uy * 10 + ux * 5).toFixed(1)} l${(uy * 10).toFixed(1)},${(-ux * 10).toFixed(1)} Z" fill="${INK}"/>` +
      (lab ? `<rect x="${((sx + ex) / 2 - 22).toFixed(1)}" y="${((sy + ey) / 2 - 11).toFixed(1)}" width="44" height="20" rx="4" fill="#fef3c7" stroke="${INK}"/>${txt((sx + ex) / 2, (sy + ey) / 2 + 4, lab, 'font-size="12"')}` : "");
  };
  let o = arrow("S", "A") + arrow("S", "D", "?") + arrow("A", "B", "350") + arrow("D", "B") + arrow("B", "C") + arrow("D", "C", "250");
  for (const k in N) { const [x, y] = N[k]; o += `<circle cx="${x}" cy="${y}" r="22" fill="${k === "S" ? "#fde68a" : "#bfdbfe"}" stroke="${INK}" stroke-width="2"/>${txt(x, y + 5, k, 'font-size="16"')}`; if (dem[k]) o += txt(x, y - 28, dem[k], 'font-size="12" fill="#b91c1c"'); }
  return svg(460, 215, o);
};
/** A number pyramid: rows from top to bottom. */
const pyr4 = (rows: string[][]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${rows.map((r) => row(r.map((k) => sq(k)), 4)).join("")}</div>`;

// ---------- Chapter 5 helpers ----------
/** A transparent square (side 120) with some of its diagonals and mid-lines. */
const sq5 = (diag: boolean, mid: boolean) => svg(130, 130, `<rect x="5" y="5" width="120" height="120" fill="#e0f2fe" fill-opacity="0.6" stroke="${INK}" stroke-width="2.5"/>` +
  (diag ? `<line x1="5" y1="5" x2="125" y2="125" stroke="${INK}" stroke-width="2"/><line x1="125" y1="5" x2="5" y2="125" stroke="${INK}" stroke-width="2"/>` : "") +
  (mid ? `<line x1="65" y1="5" x2="65" y2="125" stroke="${INK}" stroke-width="2"/><line x1="5" y1="65" x2="125" y2="65" stroke="${INK}" stroke-width="2"/>` : ""));
const grid5 = (g: (number | string)[][]) => cellTable(g.map((r) => r.map(String)), 40, (r, c) => (typeof g[r][c] === "string" ? "#fef3c7" : "#fff"));

// ---------- Chapter 6 helpers ----------
/** A 4 × 4 puzzle grid with given digits, letters and inequality signs between neighbouring cells. */
const fut6 = (cells: Record<string, string>, ineq: [number, number, number, number, string][]) => {
  const s = 46, g = 22, P = (i: number) => 4 + i * (s + g);
  let o = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const v = cells[`${r},${c}`] ?? "", letter = /[A-Z]/.test(v);
    o += `<rect x="${P(c)}" y="${P(r)}" width="${s}" height="${s}" rx="4" fill="${letter ? "#fef3c7" : "#fff"}" stroke="${INK}" stroke-width="2"/>${txt(P(c) + s / 2, P(r) + 30, v, 'font-size="20"')}`;
  }
  for (const [r1, c1, r2, c2, sign] of ineq) {
    const x = r1 === r2 ? P(c1) + s + g / 2 : P(c1) + s / 2, y = r1 === r2 ? P(r1) + s / 2 + 6 : P(r1) + s + g / 2 + 6;
    const t = r1 === r2 ? sign : sign === "<" ? "∧" : "∨";
    o += txt(x, y, t, 'font-size="18" fill="#b91c1c"');
  }
  return svg(P(4) - g + 8, P(4) - g + 8, o);
};
const digGrid6 = (g: number[][]) => cellTable(g.map((r) => r.map(String)), 40);
const redGrid6 = (g: string[][], red: number[]) => cellTable(g, 44, (r, c) => (red[c] === r ? "#fca5a5" : "#fff"));

// ---------- Chapter 7 helpers ----------
/** A 4 × 4 grid of dots; some dots are coloured. */
const dots7 = (col: Record<string, string>) => {
  let o = "";
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const c = col[`${x},${y}`];
    o += `<circle cx="${20 + x * 50}" cy="${170 - y * 50}" r="${c ? 9 : 4}" fill="${c ?? "#9ca3af"}" stroke="${c ? INK : "none"}" stroke-width="1.5"/>`;
  }
  return svg(190, 190, o);
};
/** Line figure from segments in a 0–4 × 0–2 box. */
const lines7 = (segs: [number, number, number, number][], sx = 60, w = 4, h = 2) => svg(w * sx + 16, h * sx + 16, segs.map(([a, b, c, d]) => `<line x1="${8 + a * sx}" y1="${8 + (h - b) * sx}" x2="${8 + c * sx}" y2="${8 + (h - d) * sx}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`).join(""));

// ---------- Chapter 8 helpers ----------
const WHEAT = "#facc15", RICE = "#4ade80", WATER = "#60a5fa";
/** The farm: four quarters, each divided differently. */
const farm8 = () => {
  const r = (x: number, y: number, w: number, h: number, f: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="1.5"/>`;
  let o = r(5, 5, 50, 50, WHEAT) + r(55, 5, 50, 50, WHEAT) + r(5, 55, 50, 50, WHEAT) + r(55, 55, 50, 50, RICE);
  o += `<polygon points="105,5 205,5 205,105" fill="${WHEAT}" stroke="${INK}" stroke-width="1.5"/><polygon points="105,5 105,105 205,105" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
  o += r(5, 105, 100, 100, WATER);
  [WHEAT, RICE, RICE, "#fff"].forEach((f, i) => (o += r(105 + i * 25, 105, 25, 100, f)));
  o += `<rect x="5" y="5" width="200" height="200" fill="none" stroke="${INK}" stroke-width="3"/>`;
  const key = [[WHEAT, "Wheat"], [RICE, "Rice"], [WATER, "Water"], ["#fff", "Unused"]].map(([f, t], i) => `<rect x="222" y="${30 + i * 28}" width="18" height="18" fill="${f}" stroke="${INK}"/>${txt(280, 44 + i * 28, t, 'font-size="13"')}`).join("");
  return svg(320, 212, o + key);
};
const pieLab8 = (n: number, k: number, f: string) => row([pie(n, Array.from({ length: n }, (_, i) => (i < k ? "#f97316" : null)), 30), `<b style="font-size:17px">${f}</b>`], 6);
/** Apples (red circles) and flowers (pink stars) on a grid. */
const field8 = (g: string[]) => `<table class="htab" style="border-collapse:collapse">${g.map((r) => `<tr>${[...r].map((k) => `<td style="width:38px;height:38px;text-align:center;padding:0">${k === "F" ? shape("star", { fill: true, colour: "#ec4899", size: 26 }) : k === "A" ? shape("circle", { fill: true, colour: "#dc2626", size: 22 }) : ""}</td>`).join("")}</tr>`).join("")}</table>`;

export const C7: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "X is a 6-digit number formed using exactly three different digits. One digit appears once, another appears twice and the third appears three times. X is divisible by 5.\n\nWhen 3,50,000 is added to X, the result Y is still a 6-digit number. What is the HIGHEST possible value of Y?",
      options: ["9,99,955", "9,96,650", "9,99,885", "9,96,655"], answer: 3,
      solution: "Y = X + 3,50,000 must be less than 10,00,000. So, X must be less than 6,50,000.\n" +
        "To make Y as large as possible, X must be as large as possible.\n- X starts with 6 (it cannot start with 7 or more).\n- The second digit cannot be 5 or more, because then X would be 6,50,000 or more. So, the second digit is at most 4.\n" +
        "X is divisible by 5, so its last digit is 0 or 5. The digits 6 and 4 are already used, so 0 or 5 must be the third digit of X.\n" +
        "To make X largest, let 6 appear three times, 5 appear twice (5 is larger than 0) and 4 appear once.\nX = 6 4 _ _ _ 5, and the blanks hold 6, 6 and 5. The largest arrangement is 6 4 6 6 5 5.\n" +
        "Check: 6 appears three times, 5 twice and 4 once ✓, the last digit is 5 ✓, 6,46,655 < 6,50,000 ✓\nY = 6,46,655 + 3,50,000 = 9,96,655",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Ravi multiplies all the whole numbers from 1 to 30 on a calculator:\n1 × 2 × 3 × 4 × … × 29 × 30\n\nHow many zeros are there at the END of the product?",
      options: ["3", "6", "7", "8"], answer: 2,
      solution: "Every zero at the end of a product comes from one 2 × 5 pair (2 × 5 = 10).\nThere are plenty of 2s (every even number gives at least one 2), so we only need to count the 5s.\n" +
        "Numbers from 1 to 30 that contain the factor 5:\n- 5, 10, 15, 20, 30 → one 5 each = 5 fives\n- 25 = 5 × 5 → two 5s\n" +
        "Total number of 5s = 5 + 2 = 7\nSo, the product ends with 7 zeros.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Sam forms two different 6-digit numbers, X and Y, using the digits 0 to 9 (no digit is repeated within a number). Exactly two digits are common to X and Y.\n- The digit 8 appears in the same position in both numbers\n- The digits of Y are in ascending order, Y has exactly two odd digits, and Y is the largest such number\n- X contains 3, and the number of odd digits on the left of 3 is equal to the number of odd digits on its right\n\nIf X is the largest possible number, what is X − Y?",
      options: ["4,06,381", "4,06,391", "4,06,301", "4,16,391"], answer: 1,
      solution: "Find Y first.\nY has 6 different digits in ascending order, with exactly two odd digits, and it contains 8. To make Y largest, use the largest digits allowed.\n" +
        "- Even digits: Y cannot start with 0, so its even digits are 2, 4, 6 and 8.\n- Two odd digits: the largest are 7 and 9.\nIn ascending order, Y = 2,46,789. The digit 8 is in the tens place.\n" +
        "Now find X. X also has 8 in the tens place, so 8 is one common digit. Exactly one more digit of X is from Y's digits (2, 4, 6, 7, 9).\nThe other four digits of X must come from 0, 1, 3 and 5, so X uses all four of them.\n" +
        "- If the extra common digit is 9 or 7, X has four odd digits other than 3 (for example 9, 1, 5 with 3). Three other odd digits cannot be split equally on both sides of 3.\n- So, the extra digit is even. The largest is 6.\n" +
        "X = 6 _ _ _ 8 _ with 0, 1, 3, 5 in the blanks. The odd digits other than 3 are 1 and 5, so one must be on each side of 3.\nThe largest arrangement is 6 5 3 1 8 0: left of 3 → 5 (one odd), right of 3 → 1 (one odd) ✓\n" +
        "X − Y = 6,53,180 − 2,46,789 = 4,06,391",
    },
    {
      for: 4, skill: "PATTERN",
      stem: "The SAME non-zero digit is written in every blank of both comparisons below.\n4 _ 8 _ 2 7  >  4 8 _ 2 _ 9\n6 _ 5 _ 1 _  <  _ 6 _ 5 1 _\n\nWhat is the sum of all the digits for which BOTH comparisons are true?",
      options: ["17", "9", "30", "8"], answer: 0,
      solution: "Compare the digits from the left, one place at a time.\nComparison 1: 4 _ 8 _ 2 7 > 4 8 _ 2 _ 9\nThe lakh digits are both 4. Then the blank is compared with 8.\n" +
        "- If the digit is 9: 9 > 8, so the comparison is true.\n- If the digit is 8: 4,88,827 > 4,88,289 ✓ (the thousands digit 8 > 2)\n- If the digit is less than 8, the left number is smaller. ✗\nSo, comparison 1 is true for 8 and 9.\n" +
        "Comparison 2: 6 _ 5 _ 1 _ < _ 6 _ 5 1 _\nThe first digit 6 is compared with the blank.\n- If the digit is 7, 8 or 9, the right number is larger ✓\n- If the digit is 6: 6,65,616 < 6,66,516 ✓\n- If the digit is less than 6, the left number is larger ✗\nSo, comparison 2 is true for 6, 7, 8 and 9.\n" +
        "Both are true for 8 and 9 only. Sum = 8 + 9 = 17",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "If each of the given terms follows the same theme, what will come in place of \"?\"\n10 lakh → 1 million\n75 lakh → 7.5 million\n3 crore → 30 million\n4 crore 20 lakh → ?",
      options: ["420 million", "4.2 million", "402 million", "42 million"], answer: 3,
      solution: "Each term changes a number from the Indian system to the International system.\n- 10 lakh = 10,00,000 = 1,000,000 = 1 million\n- So, 1 lakh = 0.1 million and 1 crore = 100 lakh = 10 million.\n" +
        "Check: 75 lakh = 75 × 0.1 = 7.5 million ✓, 3 crore = 3 × 10 = 30 million ✓\n" +
        "4 crore 20 lakh = 4 × 10 million + 20 × 0.1 million = 40 + 2 = 42 million\nIn digits: 4,20,00,000 = 42,000,000",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Six number tokens are given: 1, 2, 3, 4, 6 and 8. Arrange ALL of them to form a 6-digit number such that:\n- The hundreds digit is double the thousands digit\n- No two consecutive digits (like 3 and 4) are next to each other\n- The difference between the first and the last digit is as small as possible\n\nHow many different 6-digit numbers can be formed?",
      options: ["5", "More than 5", "3", "4"], answer: 0,
      solution: "Step 1: Hundreds digit = 2 × thousands digit. The possible pairs (thousands, hundreds) are (1, 2), (2, 4), (3, 6) and (4, 8).\n(1, 2) is not allowed because 1 and 2 are consecutive and would be next to each other.\n" +
        "Step 2: The smallest possible difference between two tokens is 1, so the first and last digits should differ by 1. Check each pair.\n" +
        "Case (2, 4): _ _ 2 4 _ _ → left: 1, 3, 6, 8. No two of these differ by 1. ✗\n" +
        "Case (3, 6): _ _ 3 6 _ _ → left: 1, 2, 4, 8. First and last = 1 and 2 (either order), middle blanks = 4 and 8.\n- 1 8 3 6 4 2 ✓ (1 4 3 6 8 2 fails: 4 is next to 3)\n- 2 8 3 6 4 1 ✓ (2 4 3 6 8 1 fails)\n" +
        "Case (4, 8): _ _ 4 8 _ _ → left: 1, 2, 3, 6. First and last = (1, 2) or (2, 3), in either order.\n- 1 _ 4 8 _ 2 with 3, 6: 1 3 4 8 6 2 ✗ (3 next to 4), 1 6 4 8 3 2 ✗ (3 next to 2)\n- 2 _ 4 8 _ 1 with 3, 6: 2 6 4 8 3 1 ✓\n- 2 _ 4 8 _ 3 with 1, 6: 2 6 4 8 1 3 ✓\n- 3 _ 4 8 _ 2 with 1, 6: 3 1 4 8 6 2 ✓ (3 6 4 8 1 2 fails: 1 next to 2)\n" +
        "The numbers are 1,83,642, 2,83,641, 2,64,831, 2,64,813 and 3,14,862.\nSo, 5 numbers can be formed.",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "Two five-digit numbers are formed using all the digits from 0 to 9, each digit used exactly once. Some digits are already placed:\nNumber 1:  _ 2 _ 6 _\nNumber 2:  _ 5 _ 9 _\nNo two consecutive digits (like 4 and 5) are present in the same number.\n\nWhat is the MINIMUM possible difference between the two numbers?",
      options: ["6,673", "67,063", "6,277", "7,277"], answer: 2,
      solution: "The digits not yet used are 0, 1, 3, 4, 7 and 8.\nNumber 1 has 2 and 6, so it cannot have 1, 3, 7 (consecutive to 2 or 6). Number 2 has 5 and 9, so it cannot have 4 or 8.\n" +
        "So, Number 1 gets 0, 4 and 8, and Number 2 gets 1, 3 and 7.\nFor the smallest difference, the first digits must be as close as possible.\n" +
        "- Number 1 can start with 4 or 8 (not 0). Number 2 can start with 1, 3 or 7.\n- Close pairs: 4 and 3, or 8 and 7.\n" +
        "Pair 4 and 3: make Number 1 as small as possible and Number 2 as large as possible.\nNumber 1 = 4 2 0 6 8 = 42,068 and Number 2 = 3 5 7 9 1 = 35,791 → difference = 6,277\n" +
        "Pair 8 and 7: Number 1 = 8 2 0 6 4 = 82,064 and Number 2 = 7 5 3 9 1 = 75,391 → difference = 6,673\nThe minimum difference is 6,277.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "A, B, C, D, E and F each have a different number card among ten, one hundred, one thousand, ten thousand, one lakh and ten lakh.\n- C's number has an odd number of zeros, and more than 2 zeros\n- A's number has 3 zeros fewer than D's number, and A does not have the smallest card\n- B's number has more zeros than C's number\n- F has the card with the fewest zeros\n- E's number is 100 times A's number\n\nWhich number card does E have?",
      options: ["One lakh", "Ten thousand", "One thousand", "Ten lakh"], answer: 1,
      solution: "Number of zeros on the cards: ten (1), hundred (2), thousand (3), ten thousand (4), one lakh (5), ten lakh (6).\n" +
        "- F has the fewest zeros, so F has ten (1 zero).\n- C has an odd number of zeros, more than 2 → C has 3 or 5 zeros.\n- D has 3 more zeros than A, and A does not have 1 zero → (A, D) = (2, 5) or (3, 6).\n" +
        "If C has 5 zeros, B must have 6. Then (A, D) can be neither (2, 5) nor (3, 6). ✗\nSo, C has 3 zeros (one thousand). Then (A, D) = (2, 5): A has one hundred and D has one lakh.\n" +
        "E's number is 100 times A's, so E has 2 more zeros than A: 2 + 2 = 4 zeros → ten thousand.\nB gets the last card, ten lakh (6 zeros > 3 ✓).\nSo, E has the ten thousand card.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "Asha, Bina, Chetan, Dev and Esha each have a different profession (Doctor, Lawyer, Pilot, Engineer, Teacher) and a different salary (₹30,000, ₹40,000, ₹50,000, ₹60,000, ₹70,000 per month).\n- The pilot earns the highest\n- Bina is the lawyer and Dev is the engineer; neither of them earns ₹50,000\n- Asha earns more than Bina, and the doctor earns more than Dev\n- The teacher earns less than the lawyer, but exactly ₹10,000 more than the engineer\n- Esha is not the pilot, and Chetan earns more than Esha\n\nWhich option shows Esha's profession and salary?",
      options: ["Doctor – ₹40,000", "Doctor – ₹50,000", "Teacher – ₹40,000", "Teacher – ₹50,000"], answer: 2,
      solution: "Bina is the lawyer and Dev is the engineer. Asha, Chetan and Esha are the doctor, pilot and teacher.\n" +
        "- The teacher earns ₹10,000 more than Dev and less than Bina: Dev < Teacher < Bina.\n- The pilot earns ₹70,000, so Bina can earn at most ₹60,000. Bina does not earn ₹50,000.\n- If Bina earned ₹40,000, the teacher would earn ₹30,000 and Dev would earn less than ₹30,000 ✗. So, Bina earns ₹60,000.\n" +
        "- Dev does not earn ₹50,000, so Dev earns ₹30,000 or ₹40,000.\n- If Dev earned ₹40,000, the teacher would earn ₹50,000 and the doctor would get the last salary, ₹30,000, which is less than Dev's ✗.\n- So, Dev = ₹30,000, Teacher = ₹40,000, Doctor = ₹50,000, Pilot = ₹70,000.\n" +
        "Asha earns more than Bina (₹60,000), so Asha is the pilot (₹70,000).\nChetan earns more than Esha, so Chetan is the doctor (₹50,000) and Esha is the teacher (₹40,000).\nSo, Esha is the Teacher with ₹40,000.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "The clues to the 6-digit password of Nisha's laptop are given below.\n18 ten thousands, 47 thousands, 136 hundreds, 59 tens, 4 ones\nThe password is the total of these values, reduced by 15 hundreds.\n\nWhat is Nisha's password?",
      options: ["2,41,194", "2,38,694", "2,39,794", "2,39,694"], answer: 3,
      solution: "Find the value of each clue:\n- 18 ten thousands = 18 × 10,000 = 1,80,000\n- 47 thousands = 47 × 1,000 = 47,000\n- 136 hundreds = 136 × 100 = 13,600\n- 59 tens = 59 × 10 = 590\n- 4 ones = 4\n" +
        "Total = 1,80,000 + 47,000 + 13,600 + 590 + 4 = 2,41,194\nReduce by 15 hundreds = 1,500:\n2,41,194 − 1,500 = 2,39,694\nSo, the password is 239694.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A whole number, when rounded to the nearest thousand, becomes 4,57,000. When it is rounded to the nearest hundred, it becomes 4,56,600. The number is also a multiple of 25.\n\nHow many such numbers are there?",
      options: ["100", "4", "5", "2"], answer: 1,
      solution: "Rounded to the nearest hundred = 4,56,600 → the number is from 4,56,550 to 4,56,649.\nRounded to the nearest thousand = 4,57,000 → the number is from 4,56,500 to 4,57,499.\n" +
        "Both are true for numbers from 4,56,550 to 4,56,649.\nMultiples of 25 in this range end in 00, 25, 50 or 75:\n4,56,550, 4,56,575, 4,56,600, 4,56,625\n" +
        "(4,56,650 is too large: it rounds to 4,56,700.)\nSo, there are 4 such numbers.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "The pages of a book are numbered from 1 to 1,250.\n\nHow many digits are used in all to print the page numbers?",
      options: ["3,893", "3,894", "3,890", "4,893"], answer: 0,
      solution: "Split the pages into groups by the number of digits.\n- Pages 1 to 9: 9 pages × 1 digit = 9\n- Pages 10 to 99: 90 pages × 2 digits = 180\n- Pages 100 to 999: 900 pages × 3 digits = 2,700\n- Pages 1,000 to 1,250: 251 pages × 4 digits = 1,004\n" +
        "Total = 9 + 180 + 2,700 + 1,004 = 3,893 digits",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Columns A, B, C and D have 3 circles each. Some numbers are already filled in. The numbers used are 1, 2, 4 and 5, and:\n- Each number appears as many times as its value in all four columns together (1 appears once, 2 appears twice, and so on)\n- Each column contains AT LEAST TWO different numbers\n- Column A is the ONLY column with three different numbers\n\nWhich column has the highest sum?",
      fig: cols1([[2, null, null], [1, null, null], [null, null, null], [4, 4, null]]),
      options: ["Column A", "Column D", "Column C", "Columns A and B"], answer: 2,
      solution: "In total there are 1 + 2 + 4 + 5 = 12 numbers, one in each circle.\n" +
        "- The only 1 is in column B. Column A has three different numbers and already has 2, but no 1 → column A = 2, 4, 5.\n" +
        "- Column B has the 1 and exactly two different numbers, so its other two circles hold the same number. After column A and the two 4s in column D, the numbers left are one 2, one 4 and four 5s. Only 5 is left twice or more → column B = 1, 5, 5.\n" +
        "- Left: 2, 4, 5, 5 for column C (3 circles) and the last circle of column D.\n- Column D = 4, 4, ? → the ? cannot be 4 (4 is used up). If it were 5, column C would get 2, 4, 5 (three different numbers ✗). So, column D = 4, 4, 2 and column C = 4, 5, 5.\n" +
        "Sums: A = 2 + 4 + 5 = 11, B = 1 + 5 + 5 = 11, C = 4 + 5 + 5 = 14, D = 4 + 4 + 2 = 10\nSo, column C has the highest sum.",
    },
  ],
  2: [
    {
      for: 1, skill: "PATTERN",
      stem: "In each expression below, INTERCHANGE the first and the last operators. Then find the value of each new expression.\n\nWhich expression is the odd one out?",
      options: ["41 + 14 ÷ 7 − 25", "52 − 2 × 24 + 36", "47 − 4 × 6 + 6", "10 + 9 − 32 × 6"], answer: 2,
      solution: "Interchange the first and last operators, then solve using the order of operations (× and ÷ before + and −).\n" +
        "- 47 − 4 × 6 + 6 → 47 + 4 × 6 − 6 = 47 + 24 − 6 = 65\n- 52 − 2 × 24 + 36 → 52 + 2 × 24 − 36 = 52 + 48 − 36 = 64\n- 41 + 14 ÷ 7 − 25 → 41 − 14 ÷ 7 + 25 = 41 − 2 + 25 = 64\n- 10 + 9 − 32 × 6 → 10 × 9 − 32 + 6 = 90 − 32 + 6 = 64\n" +
        "Three new expressions give 64, but 47 − 4 × 6 + 6 gives 65.\nSo, 47 − 4 × 6 + 6 is the odd one out.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "A seminar runs from 10:00 AM to 2:00 PM. Every student spends AT LEAST 1 hour in the seminar. Students enter and leave only at the times shown in the table.\n\nWhat is the MAXIMUM possible number of students who spent at least 2 hours in the seminar?",
      fig: dataTable([["Time", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM"], ["Entered", "80", "60", "50", "0", "0"], ["Left", "0", "30", "60", "70", "30"]]),
      options: ["160", "120", "140", "130"], answer: 3,
      solution: "Total students = 80 + 60 + 50 = 190. To get the maximum, at every exit time let the students who came EARLIEST leave first.\n" +
        "- 11:00 AM: 30 leave. Only the 10:00 batch is inside, so these 30 stayed just 1 hour. (10:00 batch left: 50)\n" +
        "- 12:00 PM: 60 leave. Take all 50 left from the 10:00 batch (2 hours ✓) and 10 from the 11:00 batch (only 1 hour). (11:00 batch left: 50)\n" +
        "- 1:00 PM: 70 leave. Take the 50 from the 11:00 batch (2 hours ✓) and 20 from the 12:00 batch (only 1 hour). (12:00 batch left: 30)\n" +
        "- 2:00 PM: the last 30 of the 12:00 batch leave (2 hours ✓).\n" +
        "Students who stayed only 1 hour = 30 + 10 + 20 = 60 (this cannot be smaller, as each exit had too few early students).\nMaximum with at least 2 hours = 190 − 60 = 130",
    },
    {
      for: 3, skill: "ALGORITHMIC",
      stem: "In the condition 8 @ 7 # 15 < 4 × 2 × 5, the symbols @ and # each stand for one of the operators +, −, × and ÷.\n\nWhich choice makes the condition FALSE?",
      options: ["@ = −, # = ×", "@ = ×, # = −", "@ = ÷, # = ×", "@ = +, # = ÷"], answer: 1,
      solution: "The right side is 4 × 2 × 5 = 40. The left side must be less than 40.\nSolve each choice using the order of operations:\n" +
        "- @ = ×, # = −: 8 × 7 − 15 = 56 − 15 = 41. 41 < 40 is false ✗\n- @ = −, # = ×: 8 − 7 × 15 = 8 − 105 = −97 < 40 ✓\n- @ = ÷, # = ×: 8 ÷ 7 × 15 = 120 ÷ 7 ≈ 17.1 < 40 ✓\n- @ = +, # = ÷: 8 + 7 ÷ 15 ≈ 8.5 < 40 ✓\n" +
        "So, @ = × and # = − makes the condition false.",
    },
    {
      for: 4, skill: "ALGORITHMIC",
      stem: "A bus has 48 seats, and some seats are occupied, with one passenger in each seat.\n- At the first stop, one-third of the passengers get off and 9 get in\n- At the second stop, 6 get off and 14 get in\n- At the third stop, one-third of the passengers get off\n- At the fourth stop, 10 passengers get in\nAfter this, three-quarters of the seats are occupied.\n\nWhich expression gives the number of passengers at the beginning?",
      options: ["6 × 6 − 3", "6 × 6 − 1", "6 × 6 − 4", "5 × 5 + 5"], answer: 0,
      solution: "Work backwards from the end.\n- At the end: three-quarters of 48 = 36 passengers\n- Before the fourth stop: 36 − 10 = 26\n" +
        "- At the third stop, one-third got off, so two-thirds stayed. Two-thirds of the number was 26, so the number was 26 ÷ 2 × 3 = 39.\n- At the second stop: −6 + 14 = +8. Before it: 39 − 8 = 31\n" +
        "- At the first stop, one-third got off (two-thirds stayed) and 9 got in. Two-thirds of the number = 31 − 9 = 22, so the number = 22 ÷ 2 × 3 = 33.\n" +
        "Check forward: 33 → 22 + 9 = 31 → 31 − 6 + 14 = 39 → 26 → 36 ✓\nThe expressions give 33, 32, 35 and 30. Only 6 × 6 − 3 = 33.",
    },
    {
      for: 5, skill: "ALGORITHMIC",
      stem: "In the expression below, n is a whole number and each blank is filled with either '×3' or '−6'.\n(((n ____ ) ____ ) ____ ) ____ = 150\n\nWhat is the LEAST possible value of n?",
      options: ["20", "18", "56", "8"], answer: 1,
      solution: "Multiplying makes a number grow fast, so the more '×3' we use, the smaller n can be.\n" +
        "Four '×3': n × 81 = 150 → not a whole number ✗\nThree '×3' and one '−6' (try each position of '−6'):\n" +
        "- (n − 6) × 27 = 150 ✗\n- (n × 3 − 6) × 9 = 150 → 27n = 204 ✗\n- (n × 9 − 6) × 3 = 150 → 27n = 168 ✗\n- n × 27 − 6 = 150 → 27n = 156 ✗\n" +
        "Two '×3' and two '−6': to keep n small, do the multiplications first:\nn × 3 × 3 − 6 − 6 = 150 → 9n = 162 → n = 18 ✓\n" +
        "The other orders with two '×3' do not give a whole number, and with only one '×3', n must be 56 or more.\nThe least possible value of n is 18.",
    },
    {
      for: 6, skill: "ALGORITHMIC",
      stem: "Which two operators should be interchanged to get the MINIMUM value of the expression below?\n9 × 6 + 4 − 3 ÷ 1",
      options: ["× and −", "+ and ÷", "No change", "× and ÷"], answer: 3,
      solution: "The present value is 9 × 6 + 4 − 3 ÷ 1 = 54 + 4 − 3 = 55.\nThe biggest part of the value comes from 9 × 6. Changing the × between the two largest numbers will reduce the value the most.\n" +
        "- × and ÷: 9 ÷ 6 + 4 − 3 × 1 = 1.5 + 4 − 3 = 2.5\n- × and −: 9 − 6 + 4 × 3 ÷ 1 = 3 + 12 = 15\n- + and ÷: 9 × 6 ÷ 4 − 3 + 1 = 13.5 − 2 = 11.5\n- No change: 55\n" +
        "The minimum value, 2.5, comes from interchanging × and ÷.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "In a certain code, 2 is coded as 6, 3 is coded as 24 and 5 is coded as 120. In the same way, 4 is coded as A and 6 is coded as B.\n\nIf C = A + B, which of the following is correct?",
      options: ["C = 270", "C > 280", "C < 260", "C = 280"], answer: 0,
      solution: "Find the rule:\n- 2 → 2 × 2 × 2 − 2 = 8 − 2 = 6 ✓\n- 3 → 3 × 3 × 3 − 3 = 27 − 3 = 24 ✓\n- 5 → 5 × 5 × 5 − 5 = 125 − 5 = 120 ✓\nSo, each number is multiplied by itself three times, and then the number is subtracted.\n" +
        "A = 4 × 4 × 4 − 4 = 64 − 4 = 60\nB = 6 × 6 × 6 − 6 = 216 − 6 = 210\nC = A + B = 60 + 210 = 270\nSo, C = 270.",
    },
    {
      for: 8, skill: "ALGORITHMIC",
      stem: "Each ball holds one digit or one operator. Each ball with an operator is swapped with the ball immediately to its LEFT, to form a new expression.\n\nWhat is the value of NEW EXPRESSION − ORIGINAL EXPRESSION?",
      fig: balls2("9 7 + 2 1 ÷ 6 3 × 6"),
      options: ["82", "−72", "72", "62"], answer: 2,
      solution: "Original expression: 97 + 21 ÷ 63 × 6\n21 ÷ 63 = 1/3, and 1/3 × 6 = 2. So, the value = 97 + 2 = 99.\n" +
        "Swap each operator ball with the ball on its left:\n- + swaps with 7 → 9 + 7 2 …\n- ÷ swaps with 1 → … 7 2 ÷ 1 6 …\n- × swaps with 3 → … 1 6 × 3 6\nNew expression: 9 + 72 ÷ 16 × 36\n" +
        "72 ÷ 16 = 4.5, and 4.5 × 36 = 162. So, the value = 9 + 162 = 171.\nNew − Original = 171 − 99 = 72",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "A stone with a value of 10 starts at the top. At each row it moves to one of the two boxes just below it, and its value changes by the operation in that box.\n\nWhat is the MAXIMUM value the stone can have after the last row?",
      fig: pyr2([["+6"], ["×2", "+20"], ["−8", "×3", "+15"], ["×2", "−12", "×2", "+40"]]),
      options: ["192", "240", "204", "216"], answer: 3,
      solution: "After the top box: 10 + 6 = 16. Now follow each path.\n" +
        "Through ×2 (16 × 2 = 32):\n- −8 → 24 → ×2 = 48 or −12 = 12\n- ×3 → 96 → −12 = 84 or ×2 = 192\n" +
        "Through +20 (16 + 20 = 36):\n- ×3 → 108 → −12 = 96 or ×2 = 216\n- +15 → 51 → ×2 = 102 or +40 = 91\n" +
        "The maximum value is 216 (path +6, +20, ×3, ×2).\nNote: choosing ×2 in the second row looks better than +20 at first, but adding 20 before multiplying gives a bigger total.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "A and B stand for two DIFFERENT operators from +, −, × and ÷. Both equations below are true.\n18 A 3 B 2 = 12\n20 A 5 B 2 = 8\n\nWhat is the value of 36 B 4 A 12?",
      options: ["12", "3", "8", "48"], answer: 0,
      solution: "Find which pairs make the first equation true:\n- A = ÷, B = ×: 18 ÷ 3 × 2 = 6 × 2 = 12 ✓\n- A = −, B = ×: 18 − 3 × 2 = 18 − 6 = 12 ✓\n(No other pair gives 12.)\n" +
        "Check both pairs in the second equation:\n- A = ÷, B = ×: 20 ÷ 5 × 2 = 4 × 2 = 8 ✓\n- A = −, B = ×: 20 − 5 × 2 = 10 ✗\nSo, A = ÷ and B = ×.\n" +
        "36 B 4 A 12 = 36 × 4 ÷ 12 = 144 ÷ 12 = 12",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "One pair of brackets is to be placed in the expression below.\n6 + 18 ÷ 3 × 2 − 1\n\nWhat is the LARGEST value that can be obtained?",
      options: ["35", "17", "23", "15"], answer: 2,
      solution: "Without brackets: 6 + 18 ÷ 3 × 2 − 1 = 6 + 12 − 1 = 17.\nTo make the value larger, the brackets should make an addition happen BEFORE a multiplication.\n" +
        "- (6 + 18) ÷ 3 × 2 − 1 = 24 ÷ 3 × 2 − 1 = 16 − 1 = 15\n- (6 + 18 ÷ 3) × 2 − 1 = (6 + 6) × 2 − 1 = 24 − 1 = 23\n- 6 + 18 ÷ (3 × 2) − 1 = 6 + 3 − 1 = 8\n- 6 + 18 ÷ 3 × (2 − 1) = 6 + 6 = 12\n" +
        "The largest value is 23.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Each blank below is filled with one of +, −, × or ÷ (an operator may be used more than once).\n9 ___ 3 ___ 2 ___ 4 = 10\n\nIn how many different ways can the blanks be filled?",
      options: ["1", "2", "3", "4"], answer: 1,
      solution: "Think about the size of the numbers. 9 is close to 10, so look for ways to change 9 by a small amount, or to rebuild 10.\n" +
        "- 9 + 3 + 2 − 4 = 10 ✓\n- 9 ÷ 3 × 2 + 4 = 6 + 4 = 10 ✓\nOther tries do not work, for example:\n- 9 − 3 + 2 + 4 = 12 ✗\n- 9 × 3 − 2 × 4 = 19 ✗\n- 9 + 3 × 2 − 4 = 11 ✗\n" +
        "Checking all 64 ways confirms that only these 2 ways give 10.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Tom, Sam, Mariya, John, Rita and Bob each chose a different shape from the grid below.\n- Sam's shape is in Row 2, but not in Column 2\n- Tom's shape is in the same column as Sam's shape\n- John's shape is in Row 1, but not in the same column as Tom's shape\n- Mariya's shape is in Row 3, in the same column as John's shape\n- Rita's shape has five or more corners, and is not in Row 3\n\nWhich shape did Bob choose?",
      fig: shapeGrid2(["C.S", ".RT", "HP."]),
      options: ["Hexagon", "Star", "Circle", "Pentagon"], answer: 3,
      solution: "- Sam: Row 2 has the star (Column 2) and the triangle (Column 3). Not Column 2 → Sam has the triangle.\n- Tom: same column as Sam (Column 3). The other shape in Column 3 is the square → Tom has the square.\n" +
        "- John: Row 1 has the circle (Column 1) and the square (Column 3). Not Tom's column → John has the circle.\n- Mariya: Row 3, Column 1 → Mariya has the hexagon.\n" +
        "- Rita: five or more corners and not in Row 3 → the star (the pentagon is in Row 3, the hexagon is taken).\n- Bob gets the last shape, the pentagon.",
    },
  ],
  3: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "Two decimal numbers differ by 5.94. In the SMALLER number, the decimal point is moved two places to the right. After this change, both numbers become equal.\n\nWhat was the LARGER of the two original numbers?",
      options: ["6", "6.6", "0.06", "5.94"], answer: 0,
      solution: "Let the smaller number be x. The larger number is x + 5.94.\nMoving the decimal point two places to the right makes a number 100 times as large. So, 100x = x + 5.94.\n" +
        "100x − x = 5.94\n99x = 5.94\nx = 5.94 ÷ 99 = 0.06\nThe larger number = 0.06 + 5.94 = 6\nCheck: 0.06 → 6 (decimal point moved two places right) = the larger number ✓",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "If each of the given terms follows the same theme, what will come in place of \"?\"",
      fig: `<div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start">${term3(3, "2 kg", "1400")}${term3(6, "4.5 kg", "1800")}${term3(8, "7.5 kg", "?")}</div>`,
      options: ["6000", "150", "15000", "1500"], answer: 3,
      solution: "Each bar has 10 blocks, so the shaded part is a fraction out of 10.\nLook at the first term: 3 of 10 blocks are shaded, so 7 of 10 blocks (0.7) are NOT shaded.\n" +
        "0.7 × 2 kg = 1.4 kg = 1.4 × 1000 g = 1400 g ✓\nSo, the rule is: unshaded fraction × the weight, written in grams.\n" +
        "Check the second term: 4 of 10 unshaded → 0.4 × 4.5 kg = 1.8 kg = 1800 g ✓\n" +
        "Question term: 8 shaded, so 2 of 10 unshaded → 0.2 × 7.5 kg = 1.5 kg = 1500 g\nSo, 1500 will come in place of \"?\"",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "Find the next term of the series:\n7.25, 8.5, 8.375, 9.625, 9.5, 10.75, 10.625, ___",
      options: ["11.5", "11.875", "11.75", "12"], answer: 1,
      solution: "Find the change from each term to the next:\n- 7.25 → 8.5: +1.25\n- 8.5 → 8.375: −0.125\n- 8.375 → 9.625: +1.25\n- 9.625 → 9.5: −0.125\n" +
        "The series adds 1.25 and subtracts 0.125, one after the other.\nThe last step (10.75 → 10.625) was −0.125, so the next step is +1.25.\n10.625 + 1.25 = 11.875",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Three sensors A, B and C measure the length of the SAME rod, each in a different unit. Only one sensor shows the correct length. Of the other two, one shows a value 10 times greater and the other a value 10 times smaller than the correct length (in its own unit).\n\nWhich sensor shows the correct length?",
      fig: dataTable([["Sensor", "A", "B", "C"], ["Unit", "metres", "millimetres", "kilometres"], ["Reading", "0.3125", "3125", "0.03125"]]),
      options: ["Cannot be determined", "Sensor A", "Sensor B", "Sensor C"], answer: 2,
      solution: "Remember: 1 m = 1000 mm and 1 km = 1000 m.\nAssume each sensor is correct in turn and check the other two.\n" +
        "Sensor A correct: length = 0.3125 m = 312.5 mm and 0.0003125 km.\n- B shows 3125 = 10 × 312.5 ✓\n- C should then show 0.0003125 ÷ 10 = 0.00003125, but it shows 0.03125 ✗\n" +
        "Sensor C correct: length = 0.03125 km = 31.25 m.\n- A shows 0.3125, which is 100 times smaller than 31.25 ✗\n" +
        "Sensor B correct: length = 3125 mm = 3.125 m = 0.003125 km.\n- A shows 0.3125 = 3.125 ÷ 10 (10 times smaller) ✓\n- C shows 0.03125 = 0.003125 × 10 (10 times greater) ✓\nSo, sensor B shows the correct length.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "In each term, the number after the arrow is the average of the two numbers in the brackets. The two numbers in the brackets of each new term are the second number and the result of the previous term.\n(6, 2) → 4\n(2, 4) → 3\n(4, 3) → 3.5\n…\n\nWhat is the result of the 6th term?",
      options: ["3.375", "3.3125", "3.34375", "3.25"], answer: 1,
      solution: "Average of two numbers = (first + second) ÷ 2. Continue the terms:\n- Term 1: (6, 2) → 4\n- Term 2: (2, 4) → 3\n- Term 3: (4, 3) → 3.5\n" +
        "- Term 4: (3, 3.5) → 6.5 ÷ 2 = 3.25\n- Term 5: (3.5, 3.25) → 6.75 ÷ 2 = 3.375\n- Term 6: (3.25, 3.375) → 6.625 ÷ 2 = 3.3125\nSo, the result of the 6th term is 3.3125.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A number line from 0 to 1 is marked at every 0.1 (0, 0.1, 0.2, …, 1). Five friends A, B, C, D and E each choose a different marked point such that:\n- A's point is 0.3 to the right of D's point\n- C's point is at least 0.5, and B's point is the highest of all\n- E's point is an odd number of tenths (0.1, 0.3, 0.5, …)\n- No two friends choose points next to each other\n\nWhat is the LEAST possible sum of their points?",
      options: ["2.4", "2.2", "2.5", "2.6"], answer: 0,
      solution: "To get the least sum, each point must be as small as possible.\n- Only D can be at 0 (A is to the right of D, C is at least 0.5, B is the highest and E is odd). So, D = 0 and A = 0.3.\n" +
        "- E is odd: 0.1 is next to D (0) ✗, 0.3 is taken. So, E is at least 0.5.\n- C is at least 0.5. C and E cannot both be at 0.5, and they cannot be next to each other. The smallest choice is 0.5 and 0.7 (in either order).\n" +
        "- B is the highest and cannot be next to 0.7, so B = 0.9.\n" +
        "Least sum = 0 + 0.3 + 0.5 + 0.7 + 0.9 = 2.4",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "A DECIMAL NUMBER is formed using each of the digits 1, 2, 3, 4, 5 and 7 exactly once, such that:\n- The sum of the digits before the decimal point equals the sum of the digits after it\n- The digits before the decimal point are in descending order, and the digits after it are in ascending order\n- 74.13 < the number < 5321.47\n\nHow many such numbers are there?",
      options: ["1", "3", "2", "4"], answer: 2,
      solution: "The sum of all the digits is 1 + 2 + 3 + 4 + 5 + 7 = 22, so each side must add up to 11.\nGroups of digits with sum 11:\n" +
        "- 7, 4 → other side 1, 2, 3, 5 → 74.1235\n- 5, 4, 2 → other side 1, 3, 7 → 542.137\n- 7, 3, 1 → other side 2, 4, 5 → 731.245\n- 5, 3, 2, 1 → other side 4, 7 → 5321.47\n(The other side of each group gives the same numbers again, with the digits swapped over.)\n" +
        "Check the condition 74.13 < number < 5321.47:\n- 74.1235 < 74.13 ✗ (compare the hundredths: 2 < 3)\n- 542.137 ✓\n- 731.245 ✓\n- 5321.47 is not less than 5321.47 ✗\nSo, there are 2 such numbers.",
    },
    {
      for: 8, skill: "PATTERN",
      stem: "Raj measures two objects with a ruler marked in centimetres, where each small line is 0.2 cm apart.\n- On Day 1, Object A is 9.6 cm long. It becomes 1 line shorter on Day 2, 2 lines shorter on Day 3, 3 lines shorter on Day 4, and so on\n- On Day 1, Object B is 0.8 cm long. It becomes 2 lines longer on Day 2, 3 lines longer on Day 3, 4 lines longer on Day 4, and so on\n\nOn which day is Object B longer than Object A for the FIRST time?",
      options: ["Day 6", "Day 8", "Day 5", "Day 7"], answer: 3,
      solution: "One line = 0.2 cm. Write the lengths day by day.\n" +
        "Object A (− 0.2, − 0.4, − 0.6, …): 9.6, 9.4, 9.0, 8.4, 7.6, 6.6, 5.4\nObject B (+ 0.4, + 0.6, + 0.8, …): 0.8, 1.2, 1.8, 2.6, 3.6, 4.8, 6.2\n" +
        "- Day 6: A = 6.6 cm, B = 4.8 cm → A is longer\n- Day 7: A = 5.4 cm, B = 6.2 cm → B is longer ✓\nSo, Object B is longer for the first time on Day 7.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "In each number below, INTERCHANGE the tens digit and the tenths digit.\n517.84, 548.29, 592.43, 536.81, 541.85, 508.46\n\nAfter the change, how many numbers are greater than 548.4?",
      options: ["4", "3", "2", "5"], answer: 1,
      solution: "The tens digit is the middle digit before the decimal point, and the tenths digit is the first digit after it.\n" +
        "- 517.84 → 587.14 > 548.4 ✓\n- 548.29 → 528.49 ✗\n- 592.43 → 542.93 ✗\n- 536.81 → 586.31 ✓\n- 541.85 → 581.45 ✓\n- 508.46 → 548.06 ✗ (548.06 < 548.40)\n" +
        "So, 3 numbers are greater than 548.4.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Seven decimal numbers are given:\nA = 2.45, B = 0.389, C = 13.2, D = 0.7, E = 5.06, F = 1.8, G = 0.052\n1. Arrange them in ascending order (Arrangement 1).\n2. For numbers in odd positions (1st, 3rd, 5th, 7th), move the decimal point one place to the right. For numbers in even positions, move it one place to the left.\n3. Arrange the new numbers in ascending order (Arrangement 2).\n\nIn Arrangement 2, which pair has exactly three numbers between them?",
      options: ["G and C", "B and A", "F and A", "E and D"], answer: 2,
      solution: "Arrangement 1 (ascending): G (0.052), B (0.389), D (0.7), F (1.8), A (2.45), E (5.06), C (13.2)\n" +
        "Change the numbers:\n- Odd positions (× 10): G = 0.52, D = 7, A = 24.5, C = 132\n- Even positions (÷ 10): B = 0.0389, F = 0.18, E = 0.506\n" +
        "Arrangement 2: B (0.0389), F (0.18), E (0.506), G (0.52), D (7), A (24.5), C (132)\n" +
        "- F and A: E, G, D are between them → 3 ✓\n- B and A: 4 numbers between ✗\n- E and D: 1 number between ✗\n- G and C: 2 numbers between ✗\nSo, F and A have exactly three numbers between them.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many decimal numbers with exactly two decimal places lie between 3.4 and 3.75, such that the hundredths digit is GREATER than the tenths digit?",
      options: ["12", "15", "10", "14"], answer: 0,
      solution: "The numbers are 3.41, 3.42, …, 3.74. Group them by the tenths digit.\n" +
        "- Tenths digit 4: hundredths 5 to 9 → 3.45, 3.46, 3.47, 3.48, 3.49 (5 numbers)\n- Tenths digit 5: hundredths 6 to 9 → 3.56 to 3.59 (4 numbers)\n- Tenths digit 6: hundredths 7 to 9 → 3.67, 3.68, 3.69 (3 numbers)\n- Tenths digit 7: hundredths 8 or 9 → 3.78, 3.79 are more than 3.75 ✗\n" +
        "Total = 5 + 4 + 3 = 12",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A punched card has four holes. From left to right the holes stand for 0.5, 0.25, 0.125 and 0.0625. A number is shown by punching some of the holes and adding the values of the punched holes. For example, punching the 1st and 3rd holes shows 0.5 + 0.125 = 0.625.\n\nWhich of these numbers can NOT be shown on this card?",
      options: ["0.4375", "0.6875", "0.8125", "0.7"], answer: 3,
      solution: "Every hole value is a multiple of 0.0625 (0.5 = 8 × 0.0625, 0.25 = 4 × 0.0625, 0.125 = 2 × 0.0625). So, any number on the card is a whole number of 0.0625s, from 0 up to 15 × 0.0625 = 0.9375.\n" +
        "- 0.6875 = 0.5 + 0.125 + 0.0625 ✓\n- 0.4375 = 0.25 + 0.125 + 0.0625 ✓\n- 0.8125 = 0.5 + 0.25 + 0.0625 ✓\n- 0.7 ÷ 0.0625 = 11.2, not a whole number ✗\nSo, 0.7 cannot be shown.",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "The numbers 2, 3, 5, 11 and 15 are to be placed in the empty cells of the strip below, one in each cell, so that the sum of any two cells next to each other is GREATER than 9 but LESS than 17.\n\nWhat will come in place of A and B?",
      fig: strip3([7, "A", 13, "", 10, "", "B", 1, ""]),
      options: ["A = 5, B = 3", "A = 3, B = 11", "A = 2, B = 11", "A = 3, B = 5"], answer: 1,
      solution: "Start with the numbers that have the fewest choices.\n- 15: its neighbour must be less than 2, so 15 can only be next to 1. The last cell has only one neighbour, 1 → the last cell = 15.\n" +
        "- 13: its neighbours must be less than 4. So, A and the cell after 13 must be 2 and 3.\n- 7 + A must be more than 9, so A = 3 (7 + 2 = 9 is not more than 9). The cell after 13 = 2. Check: 13 + 2 = 15 ✓, 2 + 10 = 12 ✓\n" +
        "- 5 and 11 are left for the cell after 10 and B. B is next to 1: 1 + 5 = 6 ✗, so B = 11 (1 + 11 = 12 ✓).\n- The cell after 10 = 5: 10 + 5 = 15 ✓, 5 + 11 = 16 ✓\nSo, A = 3 and B = 11.",
    },
  ],
  4: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "It is given that @ means 'greater than', # means 'equal to', $ means 'not less than', & means 'less than' and % means 'not greater than'.\nGiven: P @ Q # R & S\n\nWhich of the following is DEFINITELY true?",
      options: ["P @ S", "R $ P", "Q % S", "S # Q"], answer: 2,
      solution: "Replace the symbols: P @ Q # R & S means P > Q = R < S.\nSo, P > Q, Q = R and R < S. This also gives Q < S.\n" +
        "- Q % S means Q is not greater than S. Since Q < S, this is true ✓\n- P @ S means P > S. Both P and S are greater than Q, but we cannot compare P and S ✗\n" +
        "- R $ P means R is not less than P. But R = Q < P, so this is false ✗\n- S # Q means S = Q. But Q < S, so this is false ✗\nSo, only Q % S is definitely true.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "A factory S sends goods to four cities A, B, C and D through pipelines (arrows). The red number above each city is its demand. The demands are met exactly, and nothing is left in the pipelines. 350 units go from A to B and 250 units go from D to C.\n\nHow many units are sent from S to D?",
      fig: pipes4(),
      options: ["700", "750", "1150", "950"], answer: 3,
      solution: "Work from the end of the pipelines back to the factory.\n" +
        "City C (demand 700) gets goods from B and D: B → C + 250 = 700, so B → C = 450.\n" +
        "City B (demand 400) also passes 450 units on to C, so B must receive 400 + 450 = 850.\nB gets goods from A and D: 350 + D → B = 850, so D → B = 500.\n" +
        "City D (demand 200) passes 500 units to B and 250 units to C.\nS → D = 200 + 500 + 250 = 950 units",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Each letter in Set 1 stands for a different number from Set 2.\nSet 1: A, B, C, P, Q, R\nSet 2: 1, 3, 4, 6, 7, 9\n- A − C = 3\n- P + Q = R, with P > Q\n- B is greater than both A and C\n\nFind the value of (5P + 2B) − (3P + 2C) + (A − 2B).",
      options: ["10", "14", "12", "16"], answer: 1,
      solution: "Pairs with A − C = 3: (A, C) = (4, 1), (6, 3), (7, 4) or (9, 6).\n" +
        "- (4, 1): left 3, 6, 7, 9 → 6 + 3 = 9 gives P = 6, Q = 3, R = 9, and B = 7 > 4 ✓\n- (6, 3): left 1, 4, 7, 9 → no two of them add up to the third ✗\n" +
        "- (7, 4): left 1, 3, 6, 9 → 6 + 3 = 9 leaves B = 1, which is not greater than 7 ✗\n- (9, 6): left 1, 3, 4, 7 → 3 + 4 = 7 leaves B = 1 ✗, 1 + 3 = 4 leaves B = 7 < 9 ✗\n" +
        "So, A = 4, B = 7, C = 1, P = 6, Q = 3, R = 9.\nSimplify first: (5P + 2B) − (3P + 2C) + (A − 2B) = 5P + 2B − 3P − 2C + A − 2B = 2P − 2C + A\n" +
        "= 2 × 6 − 2 × 1 + 4 = 12 − 2 + 4 = 14",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "The sum of the ages of five people is 62 years. Each of them is at least 9 years old, and no two of them have the same age (ages are whole numbers).\n\nWhat is the MAXIMUM possible age of the oldest person?",
      options: ["20 years", "26 years", "22 years", "18 years"], answer: 0,
      solution: "To make the oldest person as old as possible, the other four must be as young as possible.\nThey are at least 9 years old and all different, so the youngest possible ages are 9, 10, 11 and 12.\n" +
        "9 + 10 + 11 + 12 = 42\nOldest = 62 − 42 = 20 years\nCheck: 9 + 10 + 11 + 12 + 20 = 62 ✓ and all ages are different ✓",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A, B and C are whole numbers such that:\n- A > B > C\n- A + B = 14\n- A − C is a multiple of 5\n\nHow many different values can C have?",
      options: ["3", "5", "4", "6"], answer: 2,
      solution: "Since A > B and A + B = 14, and B must be more than C (at least 1), the pairs are:\n(13, 1), (12, 2), (11, 3), (10, 4), (9, 5), (8, 6). For each pair, C is less than B; check if A − C is a multiple of 5.\n" +
        "- A = 13, B = 1: C = 0 → 13 ✗\n- A = 12, B = 2: C = 0, 1 → 12, 11 ✗\n- A = 11, B = 3: C = 1 → 10 ✓\n- A = 10, B = 4: C = 0 → 10 ✓\n- A = 9, B = 5: C = 4 → 5 ✓\n- A = 8, B = 6: C = 3 → 5 ✓\n" +
        "C can be 0, 1, 3 or 4. So, C can have 4 different values.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "The sum of the present ages of a father and his two children is 60 years. Six years ago, the sum of their ages was 44 years.\n\nWhat is the present age of the younger child?",
      options: ["3 years", "4 years", "2 years", "6 years"], answer: 1,
      solution: "If all three were alive 6 years ago, each would have been 6 years younger:\nSum 6 years ago = 60 − 3 × 6 = 42 years.\nBut the sum was 44, not 42. So, the younger child was NOT born 6 years ago.\n" +
        "Let the younger child's present age be y. Six years ago, only the father and the elder child were counted:\n60 − y − 6 − 6 = 44\n48 − y = 44\ny = 4\nSo, the younger child is 4 years old.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "A, B and Z are natural numbers such that A + B = Z, and:\n- The value of B is three times the value of A\n- The value of B is greater than 7\n- The value of Z is less than 15\n\nWhat is the value of B + Z?",
      options: ["21", "18", "24", "16"], answer: 0,
      solution: "B = 3A, so Z = A + B = A + 3A = 4A.\n- B > 7 → 3A > 7 → A > 2.33…, so A is at least 3.\n- Z < 15 → 4A < 15 → A < 3.75, so A is at most 3.\n" +
        "So, A = 3. Then B = 3 × 3 = 9 and Z = 4 × 3 = 12.\nB + Z = 9 + 12 = 21",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "In the number pyramid below, each number is the sum of the two numbers just below it. P and Q are unknown, and R is the middle number of the second row from the bottom.\n\nWhat is the value of P × Q + R?",
      fig: pyr4([["30"], ["?", "15"], ["?", "R", "?"], ["2", "P", "3", "Q"]]),
      options: ["32", "24", "36", "28"], answer: 3,
      solution: "Build the pyramid from the bottom row: 2, P, 3, Q.\n- Second row from the bottom: 2 + P, P + 3 (= R), 3 + Q\n- Next row: (2 + P) + (P + 3) = 2P + 5, and (P + 3) + (3 + Q) = P + Q + 6\n- Top: (2P + 5) + (P + Q + 6) = 3P + Q + 11\n" +
        "From the picture: P + Q + 6 = 15 → P + Q = 9\nand 3P + Q + 11 = 30 → 3P + Q = 19\nSubtract: (3P + Q) − (P + Q) = 19 − 9 → 2P = 10 → P = 5, Q = 4\n" +
        "R = P + 3 = 8\nP × Q + R = 5 × 4 + 8 = 28",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "6A, 6B and C8 are 2-digit numbers, where A, B and C are digits, such that:\n6A > 6B > C8 and A + B + C = 16\n\nWhat is the MAXIMUM possible value of 2B + 5C?",
      options: ["35", "31", "39", "33"], answer: 0,
      solution: "C has the bigger multiplier (5), so try to make C as large as possible.\n- 6B is at most 69, so C8 < 69 → C is at most 6.\n- If C = 6: 68 < 6B → B = 9, and then 6A > 69 is impossible ✗\n" +
        "- If C = 5: 58 < 6B is always true. A + B = 11 with A > B: (9, 2), (8, 3), (7, 4), (6, 5). Largest B = 5 → 2 × 5 + 5 × 5 = 35\n- If C = 4: A + B = 12 with A > B, largest B = 5 → 10 + 20 = 30 (smaller)\n" +
        "So, the maximum value is 35 (A = 6, B = 5, C = 5: 66 > 65 > 58 ✓).",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "In a month of 31 days, four dates are marked on the calendar. The marked dates are consecutive multiples of a number k, and each marked date is exactly 6 days after the previous one. The first marked date is the SECOND Thursday of the month.\n\nWhich day of the week is the last day of the month?",
      options: ["Monday", "Thursday", "Tuesday", "Wednesday"], answer: 2,
      solution: "Consecutive multiples of k are k apart. They are 6 days apart, so k = 6.\nThe multiples of 6 in the month are 6, 12, 18, 24 and 30. Four consecutive ones are either 6, 12, 18, 24 or 12, 18, 24, 30.\n" +
        "The second Thursday of a month falls on a date from 8 to 14, so the first marked date cannot be 6. It must be 12.\nSo, the 12th is a Thursday.\n" +
        "The 31st is 31 − 12 = 19 days later. 19 = 2 weeks + 5 days.\nThursday + 5 days = Tuesday\nSo, the last day of the month is a Tuesday.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "a, b and c are numbers such that a is twice b, b is three times c, and a + b + c = 50.\n\nWhat is the value of a?",
      options: ["25", "30", "15", "20"], answer: 1,
      solution: "Write everything in terms of c:\n- b = 3c\n- a = 2b = 2 × 3c = 6c\n" +
        "a + b + c = 6c + 3c + c = 10c = 50 → c = 5\nb = 3 × 5 = 15, a = 6 × 5 = 30\nCheck: 30 + 15 + 5 = 50 ✓",
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "Two matchstick patterns grow step by step. Term n of Pattern X uses 4n + 6 matchsticks, and term n of Pattern Y uses 6n − 10 matchsticks.\n\nFor the term where both patterns use the same number of matchsticks, how many matchsticks does each pattern use?",
      options: ["40", "8", "32", "38"], answer: 3,
      solution: "Set the two rules equal:\n4n + 6 = 6n − 10\n6 + 10 = 6n − 4n\n16 = 2n\nn = 8\n" +
        "Matchsticks in term 8:\n- Pattern X: 4 × 8 + 6 = 38\n- Pattern Y: 6 × 8 − 10 = 38 ✓\nSo, each pattern uses 38 matchsticks (8 is the term number, not the number of matchsticks).",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "In the addition below, each letter stands for a different digit, and no number starts with 0.\nAB + BA = CAC\n\nWhat is the value of A + B + C?",
      options: ["12", "10", "11", "13"], answer: 0,
      solution: "AB means 10A + B, and BA means 10B + A.\nAB + BA = 10A + B + 10B + A = 11A + 11B = 11 × (A + B)\n" +
        "The sum of two 2-digit numbers is less than 200, so the 3-digit number CAC starts with 1 → C = 1.\nSo, 11 × (A + B) = 1A1, which ends in 1. Then A + B must end in 1. As A + B is at most 17, A + B = 11.\n" +
        "11 × 11 = 121 = 1A1 → A = 2, and B = 11 − 2 = 9.\nCheck: 29 + 92 = 121 ✓\nA + B + C = 2 + 9 + 1 = 12",
    },
  ],
  5: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Each side of a square is divided into FOUR equal parts by marking points on it. Using these points as endpoints, line segments are drawn inside the square, such that each segment is parallel to a side of the square.\n\nWhat is the MAXIMUM number of squares that can be found in the resulting figure?",
      options: ["16", "25", "30", "36"], answer: 2,
      solution: "The most squares appear when every possible segment is drawn: 3 vertical and 3 horizontal segments, making a 4 × 4 grid.\nCount the squares of each size:\n" +
        "- 1 × 1 squares: 4 × 4 = 16\n- 2 × 2 squares: 3 × 3 = 9\n- 3 × 3 squares: 2 × 2 = 4\n- 4 × 4 square (the whole square): 1\n" +
        "Total = 16 + 9 + 4 + 1 = 30",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A prism has a REGULAR PENTAGON as its top and bottom faces (a regular pentagon has no two sides parallel).\n\nHow many PAIRS of parallel edges does this prism have?",
      options: ["5", "15", "10", "20"], answer: 1,
      solution: "A pentagonal prism has 15 edges: 5 on the top, 5 on the bottom and 5 standing edges.\n" +
        "- The 5 standing edges are all parallel to one another. Pairs among 5 edges = 4 + 3 + 2 + 1 = 10\n- Each top edge is parallel to the bottom edge just below it → 5 pairs\n- No two edges of the same pentagon are parallel, and a top or bottom edge is never parallel to a standing edge.\n" +
        "Total = 10 + 5 = 15 pairs",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Rhea has three solids: a cube, a prism whose top and bottom are REGULAR HEXAGONS, and a prism whose top and bottom are triangles.\n\nHow many pairs of PARALLEL FACES are there in all three solids together?",
      options: ["10", "7", "9", "8"], answer: 3,
      solution: "Count the pairs in each solid.\n- Cube: 6 faces in 3 opposite pairs → 3 pairs\n" +
        "- Hexagonal prism: the top and bottom → 1 pair. A regular hexagon has 3 pairs of parallel sides, so its 6 side faces form 3 parallel pairs → 3 + 1 = 4 pairs\n" +
        "- Triangular prism: only the top and bottom are parallel (a triangle has no parallel sides) → 1 pair\n" +
        "Total = 3 + 4 + 1 = 8 pairs",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "The minute hand of a clock is pointing EXACTLY at one of the 12 numbers, and the hour hand and minute hand are perpendicular to each other.\n\nHow many such times are there in 12 hours?",
      options: ["2", "4", "22", "24"], answer: 0,
      solution: "If the minute hand points exactly at a number, the time is a whole multiple of 5 minutes.\nThe hour hand moves too: it moves 0.5° every minute, so it is exactly on a number only at o'clock times.\n" +
        "- At o'clock times, the minute hand is at 12. It is perpendicular to the hour hand at 3:00 and 9:00 ✓\n- At other times (like 6:15 or 12:15), the hour hand has moved away from its number. For example, at 6:15 the hour hand is at 187.5° and the minute hand at 90°, so the angle is 97.5°, not 90° ✗\n" +
        "Checking every 5-minute time confirms that only 3:00 and 9:00 work.\nSo, there are 2 such times.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "If each of the given terms follows the same theme, what will come in place of \"?\"\n3:00 → 90\n4:30 → 45\n7:20 → 100\n2:40 → ?",
      options: ["200", "160", "140", "150"], answer: 1,
      solution: "Each number is the smaller angle (in degrees) between the hour hand and the minute hand at that time.\n" +
        "In 1 minute, the minute hand turns 6° and the hour hand turns 0.5°.\n- 4:30 → hour hand 4 × 30 + 15 = 135°, minute hand 180° → 45° ✓\n- 7:20 → hour hand 210 + 10 = 220°, minute hand 120° → 100° ✓\n" +
        "2:40 → hour hand 2 × 30 + 40 × 0.5 = 80°, minute hand 40 × 6 = 240°\nAngle = 240 − 80 = 160° (less than 180°, so it is the smaller angle)",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Figures A and B are drawn on two transparent squares of the same size. Figure A is placed exactly on top of figure B (without rotation).\n\nHow many right-angled triangles can be seen in the resulting figure?",
      fig: row([lab(sq5(true, false), "Figure A"), lab(sq5(false, true), "Figure B")], 30),
      options: ["20", "8", "16", "12"], answer: 2,
      solution: "The resulting figure is a square with both diagonals and both mid-lines. The four lines meet at the centre.\nCount the triangles by size:\n" +
        "- Smallest: each quarter of the square is cut by a diagonal into 2 triangles → 4 × 2 = 8\n- Medium: the centre with two neighbouring corners (two half-diagonals and a side) → 4\n- Large: half of the square cut by a diagonal → 4\n" +
        "Every one of these has a right angle (at a corner of the square, at the centre, or where a mid-line meets a side).\nTotal = 8 + 4 + 4 = 16 right-angled triangles",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "In triangle ABC, point P lies on AB and point Q lies on BC such that PQ is parallel to AC. Point R lies on AC such that QR is parallel to AB.\n\nWhich of the following quadrilaterals MUST be a parallelogram?",
      options: ["APQR", "BPRC", "PQCR", "BQRP"], answer: 0,
      solution: "A parallelogram has both pairs of opposite sides parallel.\n- APQR: AP lies on AB, and QR ∥ AB, so AP ∥ QR. PQ ∥ AC, and RA lies on AC, so PQ ∥ RA. Both pairs are parallel ✓\n" +
        "- BPRC: BP lies on AB and RC lies on AC. AB and AC meet at A, so they are not parallel ✗\n- PQCR: PQ ∥ CR, but QC (on BC) and RP are not parallel in general ✗\n- BQRP: BP ∥ QR, but BQ (on BC) and RP are not parallel in general ✗\n" +
        "So, APQR must be a parallelogram.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Two straight lines intersect at a point. Going around the point, three of the four angles formed are (3x + 10)°, (5y − 20)° and (2x + 40)°, in this order.\n\nWhat is the value of x + y?",
      options: ["46", "40", "60", "50"], answer: 3,
      solution: "Going around the point, the 1st and 3rd angles are vertically opposite, so they are equal:\n3x + 10 = 2x + 40 → x = 30\nSo, the 1st angle = 3 × 30 + 10 = 100°.\n" +
        "The 2nd angle is next to the 1st angle on a straight line, so they add up to 180°:\n5y − 20 = 180 − 100 = 80 → 5y = 100 → y = 20\n" +
        "x + y = 30 + 20 = 50",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "A computer draws three straight lines L1, L2 and L3 through one point. The angles were planned as: L1 to L2 = 40°, L2 to L3 = 60° and L3 to L1 = 80° (these three angles lie side by side on one side). Because of an error, L1 was turned so that the angle between L1 and L2 became 55°. L2 and L3 did not move, and the three angles still lie side by side.\n\nWhat are the planned (expected) and the drawn (resultant) measures of the angle VERTICALLY OPPOSITE to the angle between L3 and L1?",
      options: ["100° and 115°", "65° and 80°", "80° and 65°", "80° and 95°"], answer: 2,
      solution: "Three lines through a point make angles that lie side by side and add up to 180° on one side.\n" +
        "Planned: 40° + 60° + 80° = 180° ✓. The angle between L3 and L1 = 80°, so its vertically opposite angle = 80°.\n" +
        "Drawn: L1 to L2 = 55°, L2 to L3 = 60° (unchanged), so L3 to L1 = 180° − 55° − 60° = 65°. Its vertically opposite angle = 65°.\n" +
        "So, the expected angle is 80° and the resultant angle is 65°.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "Five straight lines are drawn on a sheet. Exactly two of them are parallel, and no three lines pass through the same point.\n\nHow many points of intersection are there?",
      options: ["10", "9", "8", "7"], answer: 1,
      solution: "If no two lines were parallel, every pair of lines would meet once.\nNumber of pairs of 5 lines = 4 + 3 + 2 + 1 = 10\n" +
        "No three lines meet at one point, so each pair gives a different point.\nThe two parallel lines never meet, so one pair gives no point.\nPoints of intersection = 10 − 1 = 9",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "At what time between 4 o'clock and 5 o'clock do the hour hand and the minute hand point in exactly OPPOSITE directions (in a straight line)?",
      options: ["52 4/11 minutes past 4", "50 minutes past 4", "55 minutes past 4", "54 6/11 minutes past 4"], answer: 3,
      solution: "At 4:00 the hour hand is at 120° and the minute hand is at 0°.\nAfter m minutes:\n- Minute hand = 6m°\n- Hour hand = 120 + 0.5m°\n" +
        "Opposite directions → the minute hand is 180° ahead of the hour hand:\n6m − (120 + 0.5m) = 180\n5.5m = 300\nm = 300 ÷ 5.5 = 600/11 = 54 6/11\nSo, the hands are opposite at 54 6/11 minutes past 4.",
    },
    {
      for: "P", skill: "PATTERN",
      stem: "A, B and C are different numbers, each one of 2, 4 and 7. They are placed in the grid so that no two consecutive numbers (like 4 and 5) are next to each other in any direction: vertically, horizontally or diagonally.\n\nWhat are the values of A and B?",
      fig: grid5([[6, 1, 1, 8], [6, 9, 5, 1], ["B", "A", "C", 1]]),
      options: ["A = 2, B = 4", "A = 7, B = 4", "A = 4, B = 2", "A = 2, B = 7"], answer: 0,
      solution: "Start with the cell that has the most neighbours given.\n" +
        "- C touches 9, 5, 1, 1 and A. C cannot be 2 (next to 1) or 4 (next to 5). So, C = 7 (7 is not next to 6 or 8 here) ✓\n" +
        "- A touches 6, 9, 5, B and C = 7. A cannot be 4 (next to 5). So, A = 2 ✓ (2 is not next to 1 or 3)\n- B gets the last number, 4. B touches 6, 9 and A = 2 → no consecutive numbers ✓\n" +
        "So, A = 2 and B = 4.",
    },
  ],
  6: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Form the LARGEST four-digit ODD number by selecting exactly one digit from each row and each column of the grid below (the selected digits can be arranged in any order).\n\nWhat is the sum of the digits of this number?",
      fig: digGrid6([[7, 2, 9, 4], [8, 5, 3, 6], [1, 9, 6, 8], [4, 7, 2, 5]]),
      options: ["31", "33", "30", "29"], answer: 0,
      solution: "Rows are numbered 1 to 4 from the top, and columns 1 to 4 from the left.\nTo make the number large, pick the largest digits, but only one from each row and each column.\n" +
        "- The two 9s are in (row 1, column 3) and (row 3, column 2). They are in different rows and columns, so take both.\n- Rows 2 and 4 and columns 1 and 4 are left. The cells are: row 2 → 8 (column 1) or 6 (column 4); row 4 → 4 (column 1) or 5 (column 4).\n" +
        "- Choice 1: 8 and 5 → digits 9, 9, 8, 5\n- Choice 2: 6 and 4 → digits 9, 9, 6, 4 (no odd digit for the ones place ✗)\n" +
        "With 9, 9, 8, 5, the number must end in an odd digit. The largest odd number is 9985 (ending in 5 keeps both 9s in front).\nSum of the digits = 9 + 9 + 8 + 5 = 31",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "S, T and N are different digits, and no number starts with 0.\nSS + TT = NTN\n(SS and TT are 2-digit numbers, and NTN is a 3-digit number.)\n\nWhat is the value of N + S?",
      options: ["12", "11", "10", "3"], answer: 2,
      solution: "SS = 11 × S and TT = 11 × T, so SS + TT = 11 × (S + T).\nThe sum of two 2-digit numbers is less than 200, so N = 1. The sum is 1T1.\n" +
        "1T1 must be a multiple of 11. Try T = 0 to 9: 101, 111, 121, 131, … Only 121 = 11 × 11 works.\nSo, T = 2 and S + T = 11 → S = 9.\n" +
        "Check: 99 + 22 = 121 ✓\nN + S = 1 + 9 = 10",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Each row and each column of the grid must contain the digits 1, 2, 3 and 4 exactly once (so each row and column adds up to 10). All the inequality signs between neighbouring cells must be followed (∧ means the upper cell is smaller, ∨ means the upper cell is larger).\n\nFind the values of A and B.",
      fig: fut6({ "0,0": "2", "3,2": "2", "2,1": "A", "1,2": "B" }, [[1, 0, 2, 0, "<"], [2, 1, 3, 1, ">"], [2, 1, 2, 2, ">"], [0, 1, 1, 1, "<"], [1, 2, 1, 3, "<"]]),
      options: ["A = 3, B = 1", "A = 3, B = 4", "A = 4, B = 2", "A = 4, B = 3"], answer: 3,
      solution: "Rows 1 to 4 go from the top; columns 1 to 4 go from the left.\nStep 1: Place the 2s. Rows 1 and 4 already have a 2 (in columns 1 and 3). So, the 2s of rows 2 and 3 go in columns 2 and 4.\n" +
        "- If row 2 had its 2 in column 4, then B < 2 → B = 1. Row 3 would have its 2 in column 2 (that is A = 2), and A > the cell on its right → that cell = 1. But column 3 would then have two 1s ✗\n- So, row 2 has 2 in column 2, and row 3 has 2 in column 4.\n" +
        "Step 2: Column 2 → the top cell is less than 2, so it is 1. A is greater than the cell below it, so A = 4 and the cell below = 3.\n" +
        "Step 3: Row 3 is _, 4, _, 2 → the other two cells are 1 and 3. Column 1: row 2 < row 3. If row 3 had 1 in column 1, row 2 would need a number less than 1 ✗. So, row 3 = 3, 4, 1, 2, and row 2 starts with 1.\n" +
        "Step 4: Row 2 is 1, 2, B, _ → B and the last cell are 3 and 4, with B < the last cell. So, B = 3.\nSo, A = 4 and B = 3.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "In the grid below, look at each cell.\n\nHow many cells contain a digit EQUAL to the sum of all the other digits in its row and its column combined?",
      fig: digGrid6([[1, 0, 9, 3], [9, 1, 5, 1], [0, 5, 0, 1], [1, 1, 0, 7]]),
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "For a cell, add the other three digits of its row and the other three digits of its column. Only large digits can work, so check those first.\n" +
        "- 9 in row 1, column 3: row → 1 + 0 + 3 = 4, column → 5 + 0 + 0 = 5, total 9 ✓\n- 9 in row 2, column 1: row → 1 + 5 + 1 = 7, column → 1 + 0 + 1 = 2, total 9 ✓\n- 7 in row 4, column 4: row → 1 + 1 + 0 = 2, column → 3 + 1 + 1 = 5, total 7 ✓\n" +
        "- 5 in row 2, column 3: row → 9 + 1 + 1 = 11 ✗\n- 5 in row 3, column 2: row → 0 + 0 + 1 = 1, column → 0 + 1 + 1 = 2, total 3 ✗\n- Every 0 and 1 has a larger total around it ✗, and 3 in row 1: 1 + 0 + 9 + 1 + 1 + 7 = 19 ✗\n" +
        "So, 3 cells have this property.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "Using the digits 0, 3, 5 and 8, form the LARGEST and the SMALLEST four-digit numbers such that each number has exactly two different digits, and each of those digits is used exactly twice.\n\nWhat is the difference between the two numbers?",
      options: ["5825", "5552", "5862", "5852"], answer: 3,
      solution: "Largest number: use the two largest digits, 8 and 5, each twice, in descending order → 8855.\n" +
        "Smallest number: it cannot start with 0, so it must start with 3 (the smallest non-zero digit). Use 3 and 0, each twice.\nThe smallest arrangement starting with 3 is 3003 (smaller than 3030 and 3300).\n" +
        "Difference = 8855 − 3003 = 5852",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A three-digit number has three different digits. Its digits are reversed to form another three-digit number.\n\nThe difference between these two numbers CANNOT be:",
      options: ["396", "459", "495", "594"], answer: 1,
      solution: "Let the number be abc = 100a + 10b + c. The reversed number is cba = 100c + 10b + a.\nDifference = (100a + c) − (100c + a) = 99a − 99c = 99 × (a − c)\n" +
        "So, the difference is always a multiple of 99.\n- 495 = 99 × 5 ✓ (for example 621 − 126)\n- 594 = 99 × 6 ✓ (for example 752 − 257)\n- 396 = 99 × 4 ✓ (for example 512 − 215)\n- 459 ÷ 99 = 4.6…, not a multiple of 99 ✗\nSo, the difference cannot be 459.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "A five-digit number has exactly three odd digits and two even digits.\n\nWhich of the following could be the sum of its digits?",
      options: ["24", "38", "41", "30"], answer: 2,
      solution: "The sum of three odd digits is odd (odd + odd = even, even + odd = odd).\nAdding even digits does not change this. So, the sum of the digits must be ODD.\n" +
        "24, 38 and 30 are even, so they are not possible.\nCheck that 41 is possible: the largest sum is 9 + 9 + 9 + 8 + 8 = 43. For 41, use 9, 9, 9, 8, 6 → for example 99986 ✓\nSo, the sum could be 41.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "The grid is filled with eight different digits from 1 to 9 such that:\n- Both rows have the same sum, and the sum is even\n- In each column, the larger digit is in the RED cell\nSome digits are given.\n\nWhat is the sum of the digits in the WHITE cells?",
      fig: redGrid6([["", "6", "", ""], ["8", "", "", "2"]], [0, 1, 0, 1]),
      options: ["18", "17", "20", "16"], answer: 0,
      solution: "Columns 1 to 4 go from the left.\n- Column 4: the red cell 2 is larger, so the top cell = 1.\n- Column 1: the red top cell is larger than 8, so it is 9.\n- Column 2: the red bottom cell is larger than 6; 8 and 9 are used, so it is 7.\n" +
        "Top row: 9, 6, x, 1 → sum = 16 + x. Bottom row: 8, 7, z, 2 → sum = 17 + z.\nThe sums are equal: 16 + x = 17 + z → x = z + 1. Column 3 has the red cell on top, so x > z ✓\n" +
        "Digits left: 3, 4, 5 → (x, z) = (4, 3) or (5, 4). The sum must be even: 16 + 4 = 20 ✓, 16 + 5 = 21 ✗. So, x = 4 and z = 3.\n" +
        "White cells: 8 (column 1), 6 (column 2), 3 (column 3), 1 (column 4)\nSum = 8 + 6 + 3 + 1 = 18",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "A computer draws rectangles whose lengths and breadths follow a series:\n1 × 4, 4 × 5, 5 × 9, 9 × 14, 14 × 23, …\n\nWhat is the area of the FIRST rectangle in this series whose area is more than 1000 square units?",
      options: ["2160 sq. units", "851 sq. units", "2220 sq. units", "1369 sq. units"], answer: 2,
      solution: "Each new side is the sum of the two sides of the previous rectangle: 1 + 4 = 5, 4 + 5 = 9, 5 + 9 = 14, 9 + 14 = 23, …\nThe next rectangle uses the breadth of the previous one as its length.\n" +
        "- 14 × 23 = 322\n- Next: 23 × (14 + 23) = 23 × 37 = 851\n- Next: 37 × (23 + 37) = 37 × 60 = 2220\n" +
        "851 is less than 1000, and 2220 is more than 1000.\nSo, the first rectangle with area more than 1000 is 37 × 60 = 2220 sq. units.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A 3 × 3 grid is filled with the numbers 1 to 9, each used once, such that every pair of neighbouring numbers in a ROW differs by exactly 3.\n\nWhich of the following MUST be true?",
      options: ["The centre cell must be 5", "The middle column contains 4, 5 and 6", "A column can have three odd numbers", "A row can have three odd numbers"], answer: 1,
      solution: "Find the possible rows. The middle number differs by 3 from both ends, and the ends are different, so one end is 3 less and the other is 3 more than the middle.\n" +
        "Middle 4 → 1, 4, 7; middle 5 → 2, 5, 8; middle 6 → 3, 6, 9 (other middles need a number below 1 or above 9).\n" +
        "These three rows use all of 1 to 9, so the rows are exactly {1, 4, 7}, {2, 5, 8} and {3, 6, 9}, in some order and direction.\n" +
        "- The middle column always holds 4, 5 and 6 ✓\n- The centre cell can be 4, 5 or 6, not only 5 ✗\n- Each column has one number from the row 2, 5, 8; in the outer columns that is 2 or 8 (even), and the middle column has 4 and 6 ✗\n- Every row has an even number (4, 2/8 or 6) ✗\nSo, the middle column must contain 4, 5 and 6.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "A light board has five lights standing for 16, 8, 4, 2 and 1 (from left to right). A number is shown by switching on some lights and adding their values. For example, on-off-on-on-off shows 16 + 4 + 2 = 22.\n\nHow many numbers from 1 to 31 are shown with EXACTLY three lights on?",
      options: ["15", "5", "6", "10"], answer: 3,
      solution: "Each number from 1 to 31 has exactly one pattern of lights, so count the ways to choose 3 lights out of 5.\nList the lights that are OFF instead (2 lights off):\n" +
        "16 & 8, 16 & 4, 16 & 2, 16 & 1, 8 & 4, 8 & 2, 8 & 1, 4 & 2, 4 & 1, 2 & 1 → 10 ways\nFor example, 16 & 8 off shows 4 + 2 + 1 = 7.\nSo, 10 numbers are shown with exactly three lights on.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many three-digit numbers have a digit sum of exactly 5?",
      options: ["15", "12", "21", "10"], answer: 0,
      solution: "The hundreds digit is at least 1. Count by the hundreds digit:\n- 1: the other two digits add to 4 → 04, 13, 22, 31, 40 → 5\n- 2: add to 3 → 03, 12, 21, 30 → 4\n- 3: add to 2 → 02, 11, 20 → 3\n- 4: add to 1 → 01, 10 → 2\n- 5: add to 0 → 00 → 1\n" +
        "Total = 5 + 4 + 3 + 2 + 1 = 15",
    },
    {
      for: "P", skill: "ALGORITHMIC",
      stem: "Nine bulbs are arranged in a 3 × 3 grid, each with its own switch. Pressing a switch lights up ONLY the bulbs directly above, below, left and right of it (not diagonal, and not its own bulb). A bulb stays lit once it is lit.\n\nWhat is the MINIMUM number of switches you need to press to light up all nine bulbs?",
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "Count how many bulbs each switch lights: a corner switch lights 2, an edge switch lights 3, and the centre switch lights 4.\nTwo switches can light at most 4 + 3 = 7 bulbs, which is less than 9. So, at least 3 switches are needed.\n" +
        "Three switches can do it: press the three switches of the middle column.\n- Top-middle lights top-left, top-right and centre\n- Centre lights top-middle, bottom-middle, middle-left and middle-right\n- Bottom-middle lights bottom-left, bottom-right and centre\nAll nine bulbs are lit. So, the minimum is 3.",
    },
  ],
  7: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "An equilateral triangle, a square and a regular hexagon all have the SAME perimeter, 12 cm.\n\nWhich of the following shows their areas correctly?",
      options: ["Triangle > Square > Hexagon", "Square > Hexagon > Triangle", "All three areas are equal", "Hexagon > Square > Triangle"], answer: 3,
      solution: "Find the side of each shape: triangle 12 ÷ 3 = 4 cm, square 12 ÷ 4 = 3 cm, hexagon 12 ÷ 6 = 2 cm.\n" +
        "- Square: 3 × 3 = 9 sq. cm\n- Equilateral triangle of side 4: its height is about 3.46 cm, so its area ≈ ½ × 4 × 3.46 ≈ 6.9 sq. cm\n" +
        "- Regular hexagon of side 2: it is made of 6 equilateral triangles of side 2. Each has height ≈ 1.73 cm and area ≈ ½ × 2 × 1.73 ≈ 1.73 sq. cm. Total ≈ 6 × 1.73 ≈ 10.4 sq. cm\n" +
        "So, Hexagon (≈ 10.4) > Square (9) > Triangle (≈ 6.9).\nFor the same perimeter, a regular shape with more sides encloses more area.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "FOUR identical paper pieces, each an equilateral triangle, are joined edge to edge, with no gaps or overlaps.\n\nWhich of the following figures CAN be formed?",
      options: ["Parallelogram", "Regular hexagon", "Trapezium", "Rhombus"], answer: 0,
      solution: "Try the possible arrangements of 4 triangles.\n- In a single strip, the triangles point up and down in turn. With 4 triangles, the top and bottom edges are each 2 units long and the slanted ends are parallel → a parallelogram ✓\n" +
        "- 1 triangle on top of a row of 3 makes a bigger equilateral triangle (side 2).\n" +
        "- A trapezium from a strip needs an odd number of triangles (3, 5, …), because the bottom edge must be 1 unit longer than the top edge ✗\n- A rhombus of side 1 uses 2 triangles, and of side 2 uses 8 triangles; 4 is not possible ✗\n- A regular hexagon needs 6 triangles ✗\nSo, a parallelogram can be formed.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "On the dot grid below, the dots of the same colour are joined to form triangles (red with red, blue with blue, green with green). The grid dots are equally spaced.\n\nWhich type of triangle is NOT formed?",
      fig: dots7({ "0,0": "#ef4444", "2,0": "#ef4444", "0,2": "#ef4444", "1,1": "#3b82f6", "3,1": "#3b82f6", "2,3": "#3b82f6", "0,3": "#22c55e", "1,2": "#22c55e", "3,2": "#22c55e" }),
      options: ["Right-angled isosceles", "Right-angled scalene", "Acute-angled isosceles", "Obtuse-angled scalene"], answer: 1,
      solution: "Use the grid squares to compare the sides and angles. Take the bottom-left dot as (0, 0).\n" +
        "- Red: (0, 0), (2, 0), (0, 2). Two sides are 2 units along the grid lines and meet at a right angle → right-angled isosceles.\n" +
        "- Blue: (1, 1), (3, 1), (2, 3). The base is 2 units; the top dot is exactly above the middle of the base, so the two slanted sides are equal. All angles are less than 90° → acute-angled isosceles.\n" +
        "- Green: (0, 3), (1, 2), (3, 2). The angle at (1, 2) is between a slanted side going up-left and a side going right, which is 135° → obtuse-angled. All three sides have different lengths → scalene.\n" +
        "So, a right-angled scalene triangle is not formed.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "Question: What is the measure of the LARGEST angle of triangle ABC?\nInformation 1: The angles of the triangle are in the ratio 2 : 3 : 4.\nInformation 2: The triangle is isosceles, and one of its angles is 100°.\n\nTo answer the question, which information is sufficient?",
      options: ["Only 1", "Only 2", "Either 1 or 2 alone is sufficient", "Both 1 and 2 together are needed"], answer: 2,
      solution: "Check each piece of information on its own.\n" +
        "Information 1: Angles = 2x, 3x, 4x → 9x = 180° → x = 20°. The angles are 40°, 60°, 80°. Largest = 80° ✓ (sufficient)\n" +
        "Information 2: A triangle can have only one angle of 100° (two would add up to more than 180°). So, the 100° angle is the odd one, and the other two are equal: (180 − 100) ÷ 2 = 40° each. Largest = 100° ✓ (sufficient)\n" +
        "Each piece of information answers the question by itself. (They describe different triangles, but the question only asks which is sufficient.)",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "The sides of a triangle are whole numbers of centimetres, and its perimeter is 15 cm.\n\nHow many DIFFERENT triangles are possible? (Triangles with the same three side lengths count as one.)",
      options: ["5", "7", "6", "8"], answer: 1,
      solution: "Let the sides be a ≤ b ≤ c with a + b + c = 15. In a triangle, the two shorter sides together must be longer than the longest side: a + b > c.\n" +
        "Since a + b = 15 − c, we need 15 − c > c → c < 7.5, so c is at most 7. Also c is the largest, so c is at least 5.\n" +
        "- c = 7: a + b = 8 → (1, 7), (2, 6), (3, 5), (4, 4) → 4 triangles\n- c = 6: a + b = 9, b ≤ 6 → (3, 6), (4, 5) → 2 triangles\n- c = 5: a + b = 10, b ≤ 5 → (5, 5) → 1 triangle\n" +
        "Total = 4 + 2 + 1 = 7 triangles",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "The angles of a triangle are 2x°, (3x − 10)° and (x + 40)°.\n\nWhat type of triangle is it?",
      options: ["Right-angled isosceles", "Obtuse-angled scalene", "Acute-angled isosceles", "Acute-angled scalene"], answer: 2,
      solution: "The angles of a triangle add up to 180°:\n2x + (3x − 10) + (x + 40) = 180\n6x + 30 = 180\n6x = 150 → x = 25\n" +
        "The angles are:\n- 2x = 50°\n- 3x − 10 = 65°\n- x + 40 = 65°\nAll angles are less than 90° → acute-angled. Two angles are equal, so two sides are equal → isosceles.",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "An isosceles triangle has a perimeter of 40 cm, and all its side lengths are whole numbers. The two equal sides are multiples of 3.\n\nHow many different lengths can the third side have?",
      options: ["3", "2", "4", "6"], answer: 0,
      solution: "Let each equal side be a (a multiple of 3), and the third side be b = 40 − 2a.\nFor a triangle, b > 0 and b < a + a = 2a.\n" +
        "- a = 3, 6 or 9: b = 34, 28 or 22, which is not less than 2a ✗\n- a = 12: b = 16 < 24 ✓\n- a = 15: b = 10 < 30 ✓\n- a = 18: b = 4 < 36 ✓\n- a = 21: b = −2 ✗\n" +
        "The third side can be 16 cm, 10 cm or 4 cm. So, 3 different lengths.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Question: Are triangles X and Y similar?\nInformation 1: Two angles of triangle X are 50° and 60°.\nInformation 2: Two angles of triangle Y are 70° and 50°.\n\nTo answer the question, which information is sufficient?",
      options: ["Only 1", "Only 2", "Question cannot be answered even if both are used", "Both 1 and 2 together"], answer: 3,
      solution: "Two triangles are similar if their three angles are equal.\n- Information 1 alone tells us nothing about triangle Y ✗\n- Information 2 alone tells us nothing about triangle X ✗\n" +
        "Together:\n- Triangle X: 50°, 60° and 180° − 110° = 70°\n- Triangle Y: 70°, 50° and 180° − 120° = 60°\nBoth have angles 50°, 60° and 70°, so they are similar.\nBoth pieces of information together are needed.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Three of the six corners of a regular hexagon are joined to form a triangle.\n\nHow many of these triangles are RIGHT-ANGLED?",
      options: ["12", "6", "8", "20"], answer: 0,
      solution: "Name the corners A, B, C, D, E, F in order. Each angle of a regular hexagon is 120°.\nLook at triangle ABD:\n- Triangle BCD has BC = CD and angle C = 120°, so angle CBD = (180 − 120) ÷ 2 = 30°.\n- Angle ABD = angle ABC − angle CBD = 120° − 30° = 90° ✓\n" +
        "In the same way, any triangle that uses a LONG diagonal (AD, BE or CF) as a side has a right angle at its third corner.\n- 3 long diagonals × 4 other corners each = 12 right-angled triangles\n" +
        "The other triangles have no long diagonal: ACE and BDF are equilateral (60° angles), and triangles like ABC have a 120° angle. None of them is right-angled.\nSo, 12 triangles are right-angled.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "The figure is made of two equal squares placed side by side, with both diagonals of each square drawn.\n\nHow many RIGHT-ANGLED triangles are there in the figure?",
      fig: lines7([[0, 0, 4, 0], [4, 0, 4, 2], [4, 2, 0, 2], [0, 2, 0, 0], [2, 0, 2, 2], [0, 0, 2, 2], [0, 2, 2, 0], [2, 0, 4, 2], [2, 2, 4, 0]]),
      options: ["16", "14", "18", "20"], answer: 2,
      solution: "Count inside each square first. The two diagonals of a square meet at right angles at its centre.\n- Small triangles (centre and one side of the square): 4 in each square → 8\n- Half-squares (cut by one diagonal): 4 in each square → 8\n" +
        "Now look for triangles that use both squares:\n- The lower-left corner, the lower-right corner and the top-middle point: its sides are a diagonal of each square, which meet at 90° at the top-middle point ✓\n- In the same way, the top-left corner, the top-right corner and the bottom-middle point ✓\n→ 2 more\n" +
        "Every triangle found has a right angle. Total = 8 + 8 + 2 = 18",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "In a triangle, one angle is twice the second angle, and the third angle is 20° more than the second angle.\n\nWhat is the LARGEST angle of the triangle?",
      options: ["60°", "80°", "40°", "100°"], answer: 1,
      solution: "Let the second angle be x. Then the first angle is 2x, and the third angle is x + 20.\n2x + x + (x + 20) = 180\n4x + 20 = 180\n4x = 160 → x = 40°\n" +
        "The angles are 80°, 40° and 60°. The largest angle is 80°.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "An exterior angle of a triangle is 110°. The two interior angles opposite to it are in the ratio 2 : 3.\n\nWhat is the LARGEST interior angle of the triangle?",
      options: ["66°", "110°", "44°", "70°"], answer: 3,
      solution: "An exterior angle equals the sum of the two interior opposite angles.\n2x + 3x = 110° → 5x = 110° → x = 22°\nThe two opposite angles are 44° and 66°.\n" +
        "The third interior angle is next to the exterior angle on a straight line: 180° − 110° = 70°.\nThe interior angles are 44°, 66° and 70°. The largest is 70° (110° is outside the triangle).",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "In the figure, four lines are drawn from the top corner of a big triangle to its base. A horizontal line cuts across the triangle halfway up.\n\nHow many triangles are there in the figure?",
      fig: lines7([[6, 6, 0, 0], [6, 6, 3, 0], [6, 6, 7, 0], [6, 6, 12, 0], [0, 0, 12, 0], [3, 3, 9, 3]], 22, 12, 6),
      options: ["10", "9", "12", "15"], answer: 2,
      solution: "Every triangle in this figure has its top at the top corner and its base on either the base line or the horizontal line.\n" +
        "Triangles with the base on the bottom line: choose any 2 of the 4 lines from the top corner. Pairs of 4 lines = 3 + 2 + 1 = 6.\n" +
        "Triangles with the base on the horizontal line: again, any 2 of the 4 lines → 6.\nTotal = 6 + 6 = 12 triangles",
    },
  ],
  8: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Samuel received some chocolates on his birthday.\n- He kept one-fourth of the chocolates for himself\n- He gave two-fifths of the remaining chocolates to his sister\n- He gave one-third of what was then left to his brother\n- The last 18 chocolates were shared among his friends\n\nHow many chocolates did Samuel receive in total?",
      options: ["60", "72", "48", "90"], answer: 0,
      solution: "Work backwards from the end.\n- After giving one-third to his brother, two-thirds were left = 18. So, before the brother: 18 ÷ 2 × 3 = 27\n" +
        "- After giving two-fifths to his sister, three-fifths were left = 27. So, before the sister: 27 ÷ 3 × 5 = 45\n- After keeping one-fourth, three-fourths were left = 45. So, the total: 45 ÷ 3 × 4 = 60\n" +
        "Check: 60 → keeps 15, left 45 → sister 18, left 27 → brother 9, left 18 ✓",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "If each of the given terms follows the same theme, what will come in place of \"?\"\n(2/3, 3/4) → 1/2\n(4/5, 5/8) → 1/2\n(3/7, 7/9) → 1/3\n(5/6, 2/5) → ?",
      options: ["2/3", "7/11", "1/3", "3/11"], answer: 2,
      solution: "The number after the arrow is the PRODUCT of the two fractions.\n- 2/3 × 3/4 = 6/12 = 1/2 ✓\n- 4/5 × 5/8 = 20/40 = 1/2 ✓\n- 3/7 × 7/9 = 21/63 = 1/3 ✓\n" +
        "Question term: 5/6 × 2/5 = 10/30 = 1/3",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A bus started its journey from Delhi.\n- At Agra, one-fourth of the passengers got off and 24 new passengers got on\n- At Gwalior, one-fourth of the passengers got off and 10 new passengers got on\n- At Bhopal, half of the passengers got off and no one got on\nWhen the bus left Bhopal, there were 50 passengers.\n\nHow many passengers boarded the bus at Delhi?",
      options: ["120", "128", "144", "Cannot be determined"], answer: 1,
      solution: "Work backwards from Bhopal.\n- Half got off at Bhopal and 50 were left, so before Bhopal: 50 × 2 = 100\n" +
        "- At Gwalior, 10 got on: before they got on, 100 − 10 = 90. This is three-fourths of the passengers who reached Gwalior: 90 ÷ 3 × 4 = 120\n" +
        "- At Agra, 24 got on: 120 − 24 = 96. This is three-fourths of the passengers from Delhi: 96 ÷ 3 × 4 = 128\n" +
        "Check: 128 → 96 + 24 = 120 → 90 + 10 = 100 → 50 ✓",
    },
    {
      for: 4, skill: "ALGORITHMIC",
      stem: "Question: What fraction of the juice in a jug is left after Day 2?\nStatement 1: On Day 1, one-fourth of the juice is drunk.\nStatement 2: On Day 2, two-thirds of the juice left after Day 1 is drunk.\nStatement 3: The jug had 2 litres of juice at the start.\n\nWhich statements are sufficient to answer the question?",
      options: ["Statement 3 alone", "All three statements are needed", "Statements 2 and 3 together", "Statements 1 and 2 together"], answer: 3,
      solution: "The question asks for a FRACTION, so the actual amount (Statement 3) is not needed.\n" +
        "Using Statements 1 and 2:\n- After Day 1: 1 − 1/4 = 3/4 of the juice is left\n- On Day 2, 2/3 of this is drunk, so 1/3 of it is left: 1/3 × 3/4 = 1/4\n" +
        "So, 1/4 of the juice is left. Statement 1 alone or Statement 2 alone is not enough, because each describes only one day.\nStatements 1 and 2 together are sufficient.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "A square farm is divided into four equal quarters. Each quarter is divided further and used as shown.\n\nWhat fraction of the whole farm is used for WHEAT?",
      fig: farm8(),
      options: ["5/16", "3/8", "1/4", "7/16"], answer: 1,
      solution: "Each quarter is 1/4 of the farm.\n- Top-left quarter: cut into 4 equal squares, 3 of them wheat → 3/4 × 1/4 = 3/16\n- Top-right quarter: cut into 2 equal triangles, 1 is wheat → 1/2 × 1/4 = 1/8 = 2/16\n" +
        "- Bottom-left quarter: all water → 0\n- Bottom-right quarter: cut into 4 equal strips, 1 is wheat → 1/4 × 1/4 = 1/16\n" +
        "Wheat = 3/16 + 2/16 + 1/16 = 6/16 = 3/8",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "A wire is bent to form a rectangle with length L and breadth B. Then the length is increased by one-fourth of itself, and the breadth is decreased by one-fourth of itself. After this change:\n- The perimeter stays the same\n- The area decreases by 25 sq. cm\n\nWhat is the length of the wire?",
      options: ["40 cm", "100 cm", "60 cm", "80 cm"], answer: 3,
      solution: "New length = L + L/4 = 5L/4, new breadth = B − B/4 = 3B/4.\nThe perimeter stays the same: 5L/4 + 3B/4 = L + B → L/4 = B/4 → L = B.\nSo, the first shape is a square of side L.\n" +
        "Old area = L × L. New area = 5L/4 × 3L/4 = 15/16 of L × L.\nDecrease = 1/16 of L × L = 25 → L × L = 400 → L = 20 cm\n" +
        "Length of the wire = perimeter = 4 × 20 = 80 cm",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "A sequence of fractions is given below:\n64/3, 16, 12, 9, 27/4, …\n\nWhich term is the FIRST term of the sequence that is less than 1?",
      options: ["11th term", "10th term", "12th term", "13th term"], answer: 2,
      solution: "Each term is 3/4 of the previous term: 64/3 × 3/4 = 16, 16 × 3/4 = 12, 12 × 3/4 = 9, 9 × 3/4 = 27/4.\nContinue (approximate values):\n" +
        "- 6th: 81/16 ≈ 5.06\n- 7th: 243/64 ≈ 3.80\n- 8th: 729/256 ≈ 2.85\n- 9th: 2187/1024 ≈ 2.14\n- 10th: 6561/4096 ≈ 1.60\n- 11th: 19683/16384 ≈ 1.20\n- 12th: 59049/65536 ≈ 0.90\n" +
        "The 11th term is still more than 1 (19683 > 16384), and the 12th term is less than 1 (59049 < 65536).\nSo, the 12th term is the first term less than 1.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "A box has 120 chalks. Each day, a teacher uses one chalk. When a chalk becomes 1/5 of its original size, she sets the piece aside. Whenever she has 5 such pieces, she joins them to make one full chalk and uses it.\n\nFor how many days will the 120 chalks last?",
      options: ["149", "150", "144", "145"], answer: 0,
      solution: "Every chalk used gives one small piece, and 5 pieces make 1 new chalk.\n- 120 chalks → 120 days, 120 pieces → 120 ÷ 5 = 24 new chalks\n- 24 chalks → 24 days, 24 pieces → 4 new chalks, 4 pieces left over\n" +
        "- 4 chalks → 4 days, 4 more pieces → 4 + 4 = 8 pieces → 1 new chalk, 3 pieces left over\n- 1 chalk → 1 day, 1 more piece → 3 + 1 = 4 pieces (not enough for a chalk)\n" +
        "Total days = 120 + 24 + 4 + 1 = 149",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "A grid has apples and flowers in some of its cells. A 3 × 3 square frame is placed on the grid, without rotating it and without going outside the grid, covering exactly 9 cells.\n\nIn how many different positions can the frame be placed so that AT LEAST one-third of the covered cells have flowers?",
      fig: field8(["F.FFAF", "F..FAA", "..AF..", "F..A.F", "......"]),
      options: ["4", "6", "5", "3"], answer: 2,
      solution: "One-third of 9 cells = 3 cells, so the frame must cover at least 3 flowers.\nThe grid has 5 rows and 6 columns, so the frame can start in rows 1–3 and columns 1–4: 3 × 4 = 12 positions.\n" +
        "Count the flowers in each position (top-left corner of the frame):\n- Starting in row 1: columns 1, 2, 3, 4 → 3, 4, 4, 4 flowers ✓✓✓✓\n- Starting in row 2: columns 1, 2, 3, 4 → 2, 2, 2, 3 flowers → only column 4 ✓\n- Starting in row 3: columns 1, 2, 3, 4 → 1, 1, 1, 2 flowers ✗\n" +
        "So, the frame can be placed in 4 + 1 = 5 positions.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "Each circle is divided into equal parts, and some parts are shaded. A fraction is written to the right of each circle.\n\nHow many of these fractions correctly show the shaded part of their circle?",
      fig: row([pieLab8(8, 3, "3/8"), pieLab8(6, 4, "2/3"), pieLab8(12, 9, "4/5"), pieLab8(10, 4, "2/5"), pieLab8(9, 6, "3/4")], 18),
      options: ["4", "2", "5", "3"], answer: 3,
      solution: "Count the shaded parts and all the parts, then simplify.\n- 3 of 8 parts → 3/8 ✓\n- 4 of 6 parts → 4/6 = 2/3 ✓\n- 9 of 12 parts → 9/12 = 3/4, not 4/5 ✗\n- 4 of 10 parts → 4/10 = 2/5 ✓\n- 6 of 9 parts → 6/9 = 2/3, not 3/4 ✗\n" +
        "So, 3 fractions are correct.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "The fractions 5/8, 7/12, 2/3 and 11/18 are arranged in descending order.\n\nWhich fraction is in the SECOND place?",
      options: ["5/8", "7/12", "2/3", "11/18"], answer: 0,
      solution: "Write all fractions with a common denominator. The LCM of 8, 12, 3 and 18 is 72.\n- 5/8 = 45/72\n- 7/12 = 42/72\n- 2/3 = 48/72\n- 11/18 = 44/72\n" +
        "Descending order: 48/72, 45/72, 44/72, 42/72 → 2/3, 5/8, 11/18, 7/12\nThe second fraction is 5/8.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Pipe A can fill an empty tank in 6 hours. Pipe B can empty the full tank in 10 hours. Both pipes are opened together when the tank is empty.\n\nIn how many hours will the tank be full?",
      options: ["16", "15", "4", "8"], answer: 1,
      solution: "In 1 hour:\n- Pipe A fills 1/6 of the tank\n- Pipe B empties 1/10 of the tank\n" +
        "Together in 1 hour: 1/6 − 1/10 = 5/30 − 3/30 = 2/30 = 1/15 of the tank\nSo, the tank is full in 15 hours.",
    },
    {
      for: "P", skill: "ALGORITHMIC",
      stem: "Use each of the digits 1, 2, 3, 4, 5 and 6 exactly once to make three fractions, and add them:\n□/□ + □/□ + □/□\n\nWhat is the SMALLEST possible sum?",
      options: ["23/20", "79/60", "6/5", "11/10"], answer: 0,
      solution: "To keep the sum small, use the small digits 1, 2, 3 as numerators and the large digits 4, 5, 6 as denominators.\n" +
        "Now pair them. Try the two extreme pairings:\n- 1/4 + 2/5 + 3/6 = 0.25 + 0.4 + 0.5 = 1.15\n- 1/6 + 2/5 + 3/4 = 0.167 + 0.4 + 0.75 ≈ 1.32\n" +
        "The largest numerator should go with the largest denominator, because dividing the biggest number by the biggest denominator reduces the total the most. Checking all 6 pairings confirms 1.15 is the smallest.\n" +
        "1/4 + 2/5 + 3/6 = 15/60 + 24/60 + 30/60 = 69/60 = 23/20",
    },
  ],
};
