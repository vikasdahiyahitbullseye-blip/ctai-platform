// Class 5: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, shape } from "./draw";
import { INK, svg, txt, cellTable, dataTable, digitCircles, pie, pgrid, cellsOf, mapCells, arrowCell, type Cells } from "./c4";

// ---------- Chapter 1 helpers ----------
/** Digits written inside pentagons (P) and circles (C). */
const digitShapes = (items: [("P" | "C"), number][]) => row(items.map(([k, d]) => svg(44, 44, (k === "P"
  ? `<polygon points="22,3 41,17 34,40 10,40 3,17" fill="#fde68a" stroke="${INK}" stroke-width="2"/>`
  : `<circle cx="22" cy="22" r="18" fill="#bae6fd" stroke="${INK}" stroke-width="2"/>`) + txt(22, 29, d, 'font-size="17"'))), 6);
/** A row of digits; dark circles mark digits that stayed in place. */
const fixedRow = (digits: string, dark: number[]) => digitCircles([...digits].map((d, i) => [Number(d), dark.includes(i)] as [number, boolean]));

const SH = "#9ca3af";
const shadedPie = (n: number, k: number) => pie(n, Array.from({ length: n }, (_, i) => (i < k ? SH : null)), 32);

// ---------- Chapter 3 helpers ----------
const rotCW = (cs: Cells, n: number, k = 1): Cells => { let o = cs; for (let i = 0; i < ((k % 4) + 4) % 4; i++) o = mapCells(o, (r, c) => [c, n - 1 - r]); return o; };
const mirrorLR = (cs: Cells, n: number): Cells => mapCells(cs, (r, c) => [r, n - 1 - c]);
const PAT3 = cellsOf(["XXX.", "X...", "XX..", "...X"], { X: "#4f46e5" });
const PAT9 = cellsOf(["XX.", "X..", "..X"], { X: "#0d9488" });
const g4 = (cs: Cells) => pgrid(4, 4, cs, 16);
const g3 = (cs: Cells) => pgrid(3, 3, cs, 18);
/** 8 seats round a table, numbered clockwise from the top; "" = empty chair. */
function table8(names: string[]) {
  let out = `<circle cx="90" cy="90" r="44" fill="#fde68a" stroke="${INK}" stroke-width="2"/>`;
  names.forEach((n, i) => { const a = (i * 45 - 90) * Math.PI / 180, x = 90 + 70 * Math.cos(a), y = 90 + 70 * Math.sin(a);
    out += `<circle cx="${x}" cy="${y}" r="15" fill="${n ? "#e0e7ff" : "#fff"}" stroke="${INK}" stroke-width="1.6" ${n ? "" : 'stroke-dasharray="3 2"'}/>${txt(x, y + 5, n || "", 'font-size="13"')}`; });
  return svg(180, 180, out + `<path d="M150,30 A80,80 0 0 1 166,60" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#cw8)"/><defs><marker id="cw8" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`);
}
/** Blocks in a row: G = grey, W = white. */
const blockRow = (pat: string) => cellTable([["↑", ...[...pat].map(() => "")].map((t, i) => (i === 0 ? arrowCell(t) : ""))], 34, (_r, c) => (c === 0 ? "#fff" : pat[c - 1] === "G" ? "#9ca3af" : "#fff"));
const BIRDS = ["...B.", "B...B", ".B.BB", "B..B."];
const birdGrid = (coloured: string[] = []) => cellTable(BIRDS.map((r, i) => [...r].map((k) => (k === "B" ? `<span style="font-size:18px">●</span>` : ""))), 32, (r, c) => (coloured.includes(`${r}${c}`) ? "#fca5a5" : BIRDS[r][c] === "B" ? "#e0f2fe" : "#fff"));

const RING4: [number, number][] = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0]];
const frame4 = (red: number, blue: number, green: number) => { const cs: Cells = {}; cs[`${RING4[red][0]},${RING4[red][1]}`] = "#ef4444"; cs[`${RING4[blue][0]},${RING4[blue][1]}`] = "#3b82f6"; cs[`${RING4[green][0]},${RING4[green][1]}`] = "#22c55e"; cs["1,1"] = cs["1,2"] = cs["2,1"] = cs["2,2"] = "#e5e7eb"; return pgrid(4, 4, cs, 18); };

// ---------- Chapter 4 helpers ----------
const colCells = (vals: string[]) => cellTable(vals.map((v) => [v]), 36, (r) => (vals[r] ? "#fff" : "#cbd5e1"));
const cmpBoxes = (parts: string[]) => `<div style="display:flex;align-items:center;gap:8px">${parts.map((p) => (/^[A-Z]$/.test(p) ? `<span class="hsq" style="width:40px;height:40px;font-size:18px">${p}</span>` : `<b style="font-size:24px">${p}</b>`)).join("")}</div>`;

export const C5: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Statement: A 6-digit number has 0 in its units place, and its other five digits are all ODD and all DIFFERENT.\n\nWhich of these MUST be true?",
      options: ["The number is always greater than 135790", "The sum of its digits is always 25", "The number can be a multiple of 100", "The digit 1 can appear twice"], answer: 1,
      solution: "There are only five odd digits: 1, 3, 5, 7 and 9. Five DIFFERENT odd digits must be exactly these five, in some order.\n" +
        "- So, the digit sum is always 1 + 3 + 5 + 7 + 9 + 0 = 25 ✓\n- The smallest such number is 135790 itself, so it is not always GREATER than 135790 ✗\n" +
        "- A multiple of 100 needs 0 in the tens place too, but the tens digit is odd ✗\n- Digits cannot repeat ✗\nSo, the sum of its digits is always 25.",
    },
    {
      for: 2, skill: "ALGORITHMIC",
      stem: "Rohan's 6-digit password uses the digits 1, 2 and 3, each EXACTLY twice.\nStatement 1: No two neighbouring digits are the same.\nStatement 2: The first three digits go up from left to right.\nStatement 3: The last three digits go down from left to right.\n\nWhich statements are enough to find the password?",
      options: ["Statements 1 and 2", "Statements 1 and 3", "Statements 2 and 3", "All three statements"], answer: 2,
      solution: "- Statements 2 and 3: the first three digits go up, so they are 1, 2, 3. The last three go down, so they are 3, 2, 1. The password is 123321 — exactly one answer ✓\n" +
        "- Statements 1 and 2: the start is 123, and the rest can be 123, 132, 213 or 231 (4 passwords) ✗\n- Statements 1 and 3: the end is 321, and the start can be 132, 231, 312 or 321 (4 passwords) ✗\n" +
        "- All three together: 123321 has two 3s next to each other, which breaks Statement 1, so no password fits all three.\nSo, Statements 2 and 3 are enough.",
    },
    {
      for: 3, skill: "PATTERN",
      stem: "In each row, the digits of the number are arranged from the LARGEST to the SMALLEST. A digit that stays in the same place is shown in a dark circle.\n\nWhat will come in place of \"?\"",
      fig: `<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${row([fixedRow("47291", []), "→", fixedRow("97421", [1, 4])], 10)}${row([fixedRow("63852", []), "→", fixedRow("86532", [4])], 10)}${row([fixedRow("75263", []), "→", `<span class="hsq" style="width:60px">?</span>`], 10)}</div>`,
      options: [fixedRow("76532", [0, 1]), fixedRow("76532", [0]), fixedRow("76532", []), fixedRow("23567", [])], optHtml: true, answer: 1,
      solution: "Arrange 7, 5, 2, 6, 3 from largest to smallest: 7 6 5 3 2.\nCompare place by place with 7 5 2 6 3:\n- 1st: 7 and 7 → same ✓ (dark)\n- 2nd: 5 and 6 ✗\n- 3rd: 2 and 5 ✗\n- 4th: 6 and 3 ✗\n- 5th: 3 and 2 ✗\n" +
        "Only the 7 stays in its place, so only the first circle is dark.\nOption a also darkens the 6, option c darkens nothing, and option d arranges from smallest to largest.\nSo, option b is correct.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "A 6-digit number has all DIFFERENT digits, and its digits add up to 20.\n\nWhat is the SMALLEST possible value of its largest digit?",
      options: ["5", "7", "9", "6"], answer: 3,
      solution: "To keep the largest digit small, use the smallest digits possible.\n- If the largest digit is 5, the digits must be 0, 1, 2, 3, 4, 5, which add up to only 15 ✗\n" +
        "- If the largest digit is 6, the biggest sum possible is 6 + 5 + 4 + 3 + 2 + 1 = 21. Using 0 instead of 1 gives 6 + 5 + 4 + 3 + 2 + 0 = 20 ✓ (for example, 654320).\nSo, the largest digit can be as small as 6.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Rule 1: Make the LARGEST 6-digit EVEN number using all the digits in the pentagons once each.\nRule 2: Make the SMALLEST 4-digit ODD number using four different digits from the circles.\n\nWhat is the sum of the two numbers?",
      fig: digitShapes([["P", 3], ["C", 7], ["P", 8], ["C", 0], ["P", 1], ["P", 6], ["C", 2], ["P", 9], ["C", 4], ["P", 5], ["C", 1]]),
      options: ["986333", "987342", "986343", "986533"], answer: 2,
      solution: "Pentagons: 3, 8, 1, 6, 9, 5.\n- From largest to smallest: 986531, but it is odd. The last digit must be 8 or 6.\n- Keep the big digits in front and move the smaller even digit, 6, to the end: 985316. (Putting 8 at the end gives 965318, which is smaller.)\n" +
        "Circles: 7, 0, 2, 4, 1.\n- The last digit must be odd: 1 or 7.\n- If the first digit is 1, the last must be 7: 1027. (Starting with 2 gives 2041, which is bigger.)\n" +
        "Sum: 985316 + 1027 = 986343\nSo, the sum is 986343.",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "Pick 5 of these digits WITHOUT changing their order, and read them from left to right to make a 5-digit number.\n\nWhat is the GREATEST multiple of 5 that can be made?",
      fig: cellTable([["7", "3", "9", "4", "6", "2", "8", "5"]], 34),
      options: ["94685", "96825", "96285", "98625"], answer: 2,
      solution: "A multiple of 5 ends in 0 or 5. There is no 0, so the number must end with the last digit, 5.\nNow choose the best 4 digits from 7 3 9 4 6 2 8, keeping their order:\n" +
        "- 1st digit: the biggest digit that still leaves 3 digits after it is 9.\n- 2nd: after 9 come 4 6 2 8; it must leave 2 digits after it, so choose from 4 and 6 → 6.\n- 3rd and 4th: after 6 come 2 and 8, so both are used → 2, 8.\n" +
        "Number: 96285.\n- 96825 and 98625 change the order of the digits ✗\n- 94685 can be made, but it is smaller.\nSo, the greatest is 96285.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "The digits 2 9 4 7 1 6 are written in a row. In one move, you may swap any two digits (they need not be next to each other).\n\nAt the LEAST, how many moves are needed to make the SECOND LARGEST 6-digit number?",
      options: ["3", "5", "4", "2"], answer: 2,
      solution: "The largest number is 976421, so the second largest is 976412 (swap the last two digits).\nNow fix the places one by one, from the left:\n" +
        "- 2 9 4 7 1 6 → swap 2 and 9 → 9 2 4 7 1 6 (move 1)\n- Swap 2 and 7 → 9 7 4 2 1 6 (move 2)\n- Swap 4 and 6 → 9 7 6 2 1 4 (move 3)\n- Swap 2 and 4 → 9 7 6 4 1 2 (move 4)\n" +
        "Each move put at least one digit into its final place, and no single swap could have fixed two places at once here, so 4 moves is the least.\nSo, 4 moves are needed.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "X is an 8-digit number with all digits different. Three 6-digit numbers P, Q and R are made using digits of X, with no digit repeated inside any one number.\n\nAt the LEAST, how many digits must be in ALL THREE numbers?",
      options: ["2", "3", "4", "1"], answer: 0,
      solution: "Each 6-digit number leaves out 2 of X's 8 digits.\n- Together, P, Q and R leave out at most 2 + 2 + 2 = 6 different digits.\n- A digit is in all three numbers if none of them leaves it out.\n" +
        "- So, at least 8 − 6 = 2 digits are in all three.\nExample: X = ABCDEFGH, P leaves out A and B, Q leaves out C and D, R leaves out E and F. Then only G and H are in all three.\nSo, at least 2 digits.",
    },
    {
      for: 9, skill: "ALGORITHMIC",
      stem: "In a 7-digit number, the number formed by its FIRST four digits is the same as the number formed by its LAST four digits (in the same order).\n\nAt the LEAST, how many times must some digit appear in the number?",
      options: ["2", "4", "7", "3"], answer: 3,
      solution: "Write the number as d1 d2 d3 d4 d5 d6 d7. The first four digits equal the last four:\n- d1 = d4, d2 = d5, d3 = d6, d4 = d7\n" +
        "So, d1 = d4 = d7. The number looks like A B C A B C A.\n- A appears 3 times, B and C twice each (if A, B, C are different, e.g. 1231231).\n" +
        "- A always appears at least 3 times, and with A, B, C different no digit appears more.\nSo, some digit must appear at least 3 times.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "6-digit numbers are made using only the digits 2, 6 and 9, with each of them used at least once.\n\nWhich digit is in the HUNDREDS place of the THIRD largest such number?",
      options: ["9", "6", "2", "Either 6 or 9"], answer: 1,
      solution: "Keep as many 9s in front as possible, and use 6 and 2 once each.\n- Largest: 999962\n- Second largest: 999926\n- Third largest: 999692 (the next arrangement moves the 6 one place to the left)\n" +
        "Check: 999662 and 999629 are smaller than 999692.\nIn 999692 the hundreds digit is 6.\nSo, the answer is 6.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many 4-digit numbers have ALL ODD digits that get BIGGER from left to right (like 1357)?",
      options: ["10", "5", "4", "120"], answer: 1,
      solution: "The odd digits are 1, 3, 5, 7, 9. Any 4 of them can be written in only one increasing order.\n- So, count the ways to leave out ONE odd digit: 5 ways.\n" +
        "- The numbers: 3579 (no 1), 1579 (no 3), 1379 (no 5), 1359 (no 7), 1357 (no 9).\nSo, there are 5 such numbers.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is the difference between the PLACE VALUE and the FACE VALUE of 6 in 4,36,128?",
      options: ["6000", "5994", "5996", "594"], answer: 1,
      solution: "- In 4,36,128, the digit 6 is in the thousands place, so its place value is 6,000.\n- Its face value is the digit itself: 6.\n- Difference: 6000 − 6 = 5994\nSo, the difference is 5994.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Five boxes (red, blue, green, yellow and white) are stacked one on top of another.\n- The red box is below the blue box.\n- There are exactly two boxes between the green and the yellow box.\n- The white box is just above the green box.\n- The red box is at the top or at the bottom.\n- The blue box is not at the top.\n\nWhich box is in the MIDDLE?",
      options: ["Green", "Blue", "White", "Yellow"], answer: 2,
      solution: "- Red is below blue, so red cannot be at the top: red is at the bottom (place 1).\n- Green and yellow have 2 boxes between them: places (2, 5) or (5, 2).\n" +
        "- White is just above green, so green cannot be at the top: green is in place 2, yellow in place 5, white in place 3.\n- Blue is in place 4 (not the top ✓, above red ✓).\nFrom the bottom: red, green, white, blue, yellow.\nSo, the white box is in the middle.",
    },
  ],
  2: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Sam had some chocolates.\n- He gave Asha 3 more than half of them.\n- He gave Bina 2 more than half of the chocolates that were left.\n- He gave the remaining 4 chocolates to Chirag.\n\nHow many chocolates did Sam have at the start?",
      options: ["24", "36", "30", "28"], answer: 2,
      solution: "Work backwards from the end.\n- Before Bina: Bina took half of the rest + 2, leaving half − 2 = 4. So, half of the rest was 6, and the rest was 12.\n" +
        "- Before Asha: Asha took half + 3, leaving half − 3 = 12. So, half was 15, and Sam had 30.\n" +
        "Check: Asha gets 15 + 3 = 18, leaving 12. Bina gets 6 + 2 = 8, leaving 4 for Chirag ✓\nSo, Sam had 30 chocolates.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "Groups A, B and C have the same number of members. Each person does exactly one activity: 1, 2 or 3.\n- Group A: one-third do Activity 1, half do Activity 3, the rest do Activity 2.\n- Group B: one-quarter do Activity 1, the rest do Activity 2.\n- Group C: three-quarters do Activity 3, the rest do Activity 1.\n\nWhich activity is done by the FEWEST people?",
      options: ["Activity 2", "Activity 1", "Activity 3", "Activities 1 and 2 have the same number"], answer: 1,
      solution: "Suppose each group has 12 members (12 can be split into halves, thirds and quarters).\n- Group A: Activity 1 → 4, Activity 3 → 6, Activity 2 → 12 − 4 − 6 = 2\n- Group B: Activity 1 → 3, Activity 2 → 9\n- Group C: Activity 3 → 9, Activity 1 → 3\n" +
        "Totals: Activity 1 = 4 + 3 + 3 = 10, Activity 2 = 2 + 9 = 11, Activity 3 = 6 + 9 = 15.\n(The same order holds for any group size, since 5/6 < 11/12 < 5/4 of a group.)\nSo, Activity 1 is done by the fewest people.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "$ = 24, @ = three-quarters of $, and # = one-third of @.\nWork from left to right, doing × and ÷ before −.\n\nWhat is the value of $ ÷ # × @ − # ?",
      options: ["70", "72", "66", "60"], answer: 2,
      solution: "- $ = 24\n- @ = 3/4 of 24 = 18\n- # = 1/3 of 18 = 6\n- $ ÷ # × @ − # = 24 ÷ 6 × 18 − 6\n- 24 ÷ 6 = 4, then 4 × 18 = 72, then 72 − 6 = 66\n(72 forgets to take away #.)\nSo, the value is 66.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Four circles of the SAME size are divided into equal parts, and some parts are shaded grey.\n\nWhat fraction of the TOTAL area of the four circles is shaded?",
      fig: row([shadedPie(2, 1), shadedPie(3, 2), shadedPie(4, 3), shadedPie(6, 1)], 16),
      options: ["7/15", "25/48", "25/12", "1/2"], answer: 1,
      solution: "The parts are of different sizes in different circles, so we cannot just count parts (7 shaded out of 15 parts is wrong).\n" +
        "Shaded area, in circles: 1/2 + 2/3 + 3/4 + 1/6.\n- Use twelfths: 6/12 + 8/12 + 9/12 + 2/12 = 25/12 of a circle.\n" +
        "- There are 4 circles = 48/12 of a circle.\n- Fraction shaded: 25/12 ÷ 4 = 25/48.\nSo, 25/48 of the total area is shaded.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "A piece of land is shared.\n- Raj gets 1/3 of the land.\n- Rahul gets half of the land that is left after Raj.\n- Riya gets 1/3 of what Raj and Rahul got together.\n\nWhat fraction of the land is NOT given to anyone?",
      options: ["2/9", "1/9", "1/3", "None; it is all given away"], answer: 1,
      solution: "- Raj: 1/3. Left: 2/3.\n- Rahul: half of 2/3 = 1/3.\n- Raj and Rahul together: 1/3 + 1/3 = 2/3.\n- Riya: 1/3 of 2/3 = 2/9.\n" +
        "- Given away: 2/3 + 2/9 = 6/9 + 2/9 = 8/9.\n- Not given: 1 − 8/9 = 1/9.\nSo, 1/9 of the land is not given to anyone.",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "In each row, the fraction in the last box follows the same rule using the three fractions before it.\n\nWhat are A and B?",
      fig: cellTable([["1/12", "2/12", "3/12", "1/2"], ["2/15", "3/15", "5/15", "2/3"], ["3/20", "5/20", "7/20", "A/B"]], 70, (_r, c) => (c === 3 ? "#e0e7ff" : "#fff")),
      options: ["A = 15, B = 20", "A = 4, B = 3", "A = 3, B = 5", "A = 3, B = 4"], answer: 3,
      solution: "Rule: add the three fractions and write the answer in its simplest form.\n- Row 1: 1/12 + 2/12 + 3/12 = 6/12 = 1/2 ✓\n- Row 2: 2/15 + 3/15 + 5/15 = 10/15 = 2/3 ✓\n" +
        "- Row 3: 3/20 + 5/20 + 7/20 = 15/20 = 3/4\n(15/20 is not in its simplest form; divide both by 5.)\nSo, A = 3 and B = 4.",
    },
    {
      for: 7, skill: "EVALUATION",
      stem: "Statement: Kiran has 20 coins. Two-fifths of them are 5-rupee coins and the rest are 2-rupee coins.\n\nWhich of these can we conclude?",
      options: ["Kiran has more 5-rupee coins than 2-rupee coins", "Kiran has 12 five-rupee coins", "Kiran has Rs 64 in all", "Three-fifths of her MONEY is in 2-rupee coins"], answer: 2,
      solution: "- 5-rupee coins: 2/5 of 20 = 8 coins → Rs 40\n- 2-rupee coins: 20 − 8 = 12 coins → Rs 24\n- Total: 40 + 24 = Rs 64 ✓\n" +
        "- She has fewer 5-rupee coins (8) than 2-rupee coins (12) ✗\n- 12 is the number of 2-rupee coins, not 5-rupee coins ✗\n- 3/5 of the COINS are 2-rupee coins, but their money is only Rs 24 out of Rs 64 ✗\nSo, Kiran has Rs 64 in all.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "A round cake is cut with 3 straight cuts, each going straight down from the top (no cut is flat across the cake). The pieces are not moved between cuts.\n\nWhat is the MOST number of pieces the cake can be cut into?",
      options: ["6", "8", "7", "9"], answer: 2,
      solution: "- Cut 1 makes 2 pieces.\n- Cut 2 can cross cut 1 once, adding 2 pieces → 4.\n- Cut 3 can cross both earlier cuts at two DIFFERENT points (not through their crossing point), passing through 3 pieces and splitting each → 4 + 3 = 7.\n" +
        "(If all three cuts go through the centre, there are only 6 pieces. 8 needs a flat cut across the cake, which is not allowed here.)\nSo, the most is 7 pieces.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "If you take 4 times me, you get one whole and one-third. If you take me away from one whole, you are left with 2 times me.\n\nWho am I?",
      options: ["1/4", "1/3", "2/3", "1/6"], answer: 1,
      solution: "- One whole and one-third = 3/3 + 1/3 = 4/3.\n- 4 times me = 4/3, so I am 4/3 ÷ 4 = 1/3.\n" +
        "Check the second clue: 1 − 1/3 = 2/3, and 2 times 1/3 = 2/3 ✓\nSo, I am 1/3.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Four buyers come into a shop one after another. Each buyer buys HALF of the chocolates in the shop at that time, plus 1 more. After the fourth buyer, no chocolates are left.\n\nHow many chocolates were there at the start?",
      options: ["16", "30", "31", "62"], answer: 1,
      solution: "Work backwards. If a buyer leaves L chocolates, the shop had 2 × (L + 1) before that buyer.\n- Before buyer 4: 2 × (0 + 1) = 2\n- Before buyer 3: 2 × (2 + 1) = 6\n- Before buyer 2: 2 × (6 + 1) = 14\n- Before buyer 1: 2 × (14 + 1) = 30\n" +
        "Check: 30 → buys 16, left 14 → buys 8, left 6 → buys 4, left 2 → buys 2, left 0 ✓\nSo, there were 30 chocolates.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is 3/4 of 2/3 of 3/5 of 200?",
      options: ["80", "45", "60", "90"], answer: 2,
      solution: "Work from the inside out.\n- 3/5 of 200: 200 ÷ 5 × 3 = 120\n- 2/3 of 120: 120 ÷ 3 × 2 = 80\n- 3/4 of 80: 80 ÷ 4 × 3 = 60\nSo, the answer is 60.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A tank is 1/3 full of water. After 15 litres are added, it is 3/4 full.\n\nHow many litres does the full tank hold?",
      options: ["45", "60", "20", "36"], answer: 3,
      solution: "- The 15 litres filled 3/4 − 1/3 of the tank.\n- 3/4 − 1/3 = 9/12 − 4/12 = 5/12.\n- 5/12 of the tank = 15 litres, so 1/12 = 3 litres.\n- Full tank: 12 × 3 = 36 litres.\nSo, the tank holds 36 litres.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Eight cards each show a WHOLE NUMBER, and all eight numbers are different. Each card A, B, C and D shows a number that is either 1 more or 1 less than the card just above it.\n\nWhat is A + B + C + D?",
      fig: cellTable([["2", "5", "7", "4"], ["A", "B", "C", "D"]], 44, (r) => (r === 1 ? "#e0e7ff" : "#fff")),
      options: ["16", "20", "18", "Cannot be found"], answer: 2,
      solution: "List the choices: A is 1 or 3, B is 4 or 6, C is 6 or 8, D is 3 or 5.\n- B cannot be 4 (4 is already on a card), so B = 6.\n- C cannot be 6 (B is 6), so C = 8.\n" +
        "- D cannot be 5 (already on a card), so D = 3.\n- A cannot be 3 (D is 3), so A = 1.\nAll eight numbers 2, 5, 7, 4, 1, 6, 8, 3 are different ✓\nA + B + C + D = 1 + 6 + 8 + 3 = 18.",
    },
  ],
  3: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "P and Q stand in a playground. P makes 3 right-angle turns clockwise. Q makes 1 right-angle turn anticlockwise and then a half turn. Now both face the same direction, and P faces WEST.\n\nWhich direction was Q facing at the start?",
      options: ["South", "North", "East", "West"], answer: 0,
      solution: "- Q now faces the same way as P: West.\n- Q's turns: 1 right angle anticlockwise + a half turn (2 right angles, either way) = 1 right angle CLOCKWISE in total.\n" +
        "- Undo it: from West, turn 1 right angle anticlockwise → South.\nCheck: South → 1 right angle anticlockwise → East → half turn → West ✓\nSo, Q was facing South.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "An arrow starts pointing UP and passes through the six blocks from left to right. Each time it enters a GREY block it turns a right angle CLOCKWISE; each time it enters a WHITE block it turns a right angle ANTICLOCKWISE.\n\nWhich way does it point after the last block?",
      fig: blockRow("GWGGWG"),
      options: [arrowCell("↑"), arrowCell("→"), arrowCell("↓"), arrowCell("←")], optHtml: true, answer: 2,
      solution: "Count the turns instead of following every step.\n- Grey blocks: 4 → 4 right angles clockwise\n- White blocks: 2 → 2 right angles anticlockwise\n- Together: 4 − 2 = 2 right angles clockwise = a half turn\n" +
        "Up turned by a half turn points DOWN.\nSo, the arrow points down.",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "Prachi faces North. She turns 1 right angle clockwise, then 2 right angles clockwise, then 3, then 4, and finally 5 right angles clockwise.\n\nWhich direction does she face now?",
      options: ["North", "West", "East", "South"], answer: 1,
      solution: "- Total: 1 + 2 + 3 + 4 + 5 = 15 right angles clockwise.\n- Every 4 right angles is a full turn and brings her back to the same direction: 15 = 4 + 4 + 4 + 3.\n" +
        "- So, it is the same as 3 right angles clockwise: North → East → South → West.\nSo, she faces West.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "The picture can be turned clockwise or anticlockwise as many times as you like, but it cannot be flipped over.\n\nWhich option can you NOT get?",
      fig: g4(PAT3),
      options: [g4(rotCW(PAT3, 4, 1)), g4(rotCW(PAT3, 4, 2)), g4(rotCW(PAT3, 4, 3)), g4(mirrorLR(PAT3, 4))], optHtml: true, answer: 3,
      solution: "Follow the long row of three squares and the lone square in the far corner.\n- Option a: the picture turned a right angle clockwise ✓\n- Option b: the picture turned a half turn ✓\n- Option c: the picture turned a right angle anticlockwise ✓\n" +
        "- Option d: the picture is flipped like a mirror image. In the original, going clockwise round the picture, the long row comes just before the lone square; in option d the order is reversed. Turning can never flip a picture, so this cannot be made.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Image 2 is turned a right angle ANTICLOCKWISE and then placed exactly on top of Image 1.\n\nWhich statement is NOT true?",
      fig: row([`<div style="text-align:center">${cellTable([["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]], 30)}<div style="font-size:12px;font-weight:800">Image 1</div></div>`, `<div style="text-align:center">${cellTable([["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"]], 30)}<div style="font-size:12px;font-weight:800">Image 2</div></div>`], 30),
      options: ["3 lies on A", "9 is just above 8", "1 and 9 are at opposite corners", "7 lies on G"], answer: 3,
      solution: "Turning Image 2 a right angle anticlockwise moves its right column to the top row:\n- New top row: 3 6 9\n- New middle row: 2 5 8\n- New bottom row: 1 4 7\n" +
        "Place it on Image 1: A–3, B–6, C–9, D–2, E–5, F–8, G–1, H–4, I–7.\n- a: 3 lies on A ✓\n- b: 9 (top right) is just above 8 (middle right) ✓\n- c: 1 is bottom-left and 9 is top-right ✓\n- d: 7 lies on I, not G ✗\nSo, statement d is not true.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Pratik faces North. He makes a 3/4 turn clockwise, then a 1/2 turn anticlockwise, then a 3/4 turn anticlockwise.\n\nWhich direction does he face at the end?",
      options: ["North", "South", "East", "West"], answer: 1,
      solution: "Count in quarter turns (right angles).\n- 3/4 turn clockwise = 3 quarter turns clockwise\n- 1/2 turn anticlockwise = 2 quarter turns anticlockwise\n- 3/4 turn anticlockwise = 3 quarter turns anticlockwise\n" +
        "Total: 3 − 2 − 3 = −2, that is 2 quarter turns anticlockwise = a half turn.\nNorth turned half-way round is South.\nSo, he faces South.",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "Six friends sit round a table with two empty chairs, as shown. B, C and D each move ONE seat clockwise, all at the same time. Two new friends then sit on the two empty chairs.\n\nWho sits BETWEEN the two new friends?",
      fig: table8(["A", "B", "", "C", "D", "", "E", "F"]),
      options: ["B", "A", "C", "F"], answer: 0,
      solution: "Number the chairs 1 to 8 clockwise from the top: A 1, B 2, empty 3, C 4, D 5, empty 6, E 7, F 8.\n" +
        "- B moves from 2 to 3, C from 4 to 5, D from 5 to 6 (chair 5 is free for C because D moves at the same time).\n- Now: A 1, empty 2, B 3, empty 4, C 5, D 6, E 7, F 8.\n" +
        "- The new friends sit in chairs 2 and 4, and B is in chair 3, between them.\nSo, B sits between the two new friends.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Rohan and Kamini face East. Rohan makes 3 quarter turns clockwise. Kamini makes 2 quarter turns anticlockwise and then 3 quarter turns clockwise.\n\nWhich of these would make them face the SAME direction?\n(a) Rohan makes 2 more quarter turns clockwise.\n(b) Kamini makes 1 more quarter turn clockwise.\n(c) Kamini makes a half turn.",
      options: ["Only (a)", "Only (b)", "Only (c)", "Both (a) and (c)"], answer: 3,
      solution: "- Rohan: East → 3 quarter turns clockwise → North.\n- Kamini: 3 − 2 = 1 quarter turn clockwise in total, East → South.\nThey now face opposite ways.\n" +
        "- (a) Rohan turns 2 quarter turns from North → South, the same as Kamini ✓\n- (b) Kamini turns from South to West; Rohan faces North ✗\n- (c) Kamini turns half-way round from South → North, the same as Rohan ✓\nSo, both (a) and (c) work.",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "In this series, the first picture turns 1 right angle clockwise to give the second. The second turns 2 right angles clockwise to give the third.\n\nIf the pattern continues, what comes in place of \"?\"",
      fig: row([g3(PAT9), "→", g3(rotCW(PAT9, 3, 1)), "→", g3(rotCW(PAT9, 3, 3)), "→", `<span class="hsq" style="width:56px;height:56px;font-size:22px">?</span>`], 8),
      options: [g3(rotCW(PAT9, 3, 1)), g3(PAT9), g3(rotCW(PAT9, 3, 2)), g3(rotCW(PAT9, 3, 3))], optHtml: true, answer: 2,
      solution: "The turns grow by 1 each time: 1, 2, so the next turn is 3 right angles clockwise.\n- The third picture turned 3 right angles clockwise is the same as turning it 1 right angle ANTICLOCKWISE.\n" +
        "- Counting from the first picture: 1 + 2 + 3 = 6 right angles = one full turn + 2 right angles, so the answer is the FIRST picture turned a half turn.\n" +
        "- In the first picture, the L-shape is in the top-left corner and the single square is bottom-right. After a half turn, the L-shape is bottom-right and the single square is top-left. Only option c shows this.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Three coloured boxes sit on the outside ring of the grid. At the same time:\n- the RED box moves 5 boxes clockwise,\n- the BLUE box moves 3 boxes anticlockwise,\n- the GREEN box moves 4 boxes clockwise.\nThe boxes move only along the outside ring.\n\nHow will the grid look after the moves?",
      fig: frame4(0, 4, 8),
      options: [frame4(5, 7, 0), frame4(7, 1, 0), frame4(5, 1, 0), frame4(5, 1, 4)], optHtml: true, answer: 2,
      solution: "The outside ring has 12 boxes. Follow each coloured box along the ring.\n- Red starts at the top-left corner. 5 clockwise: along the top row 3 boxes to the top-right corner, then 2 down → right side, third row.\n" +
        "- Blue starts at the right side, second row. 3 anticlockwise: up to the top-right corner, then left 2 → top row, second box.\n- Green starts at the bottom row, second box. 4 clockwise: left 1 to the bottom-left corner, then up 3 → top-left corner.\n" +
        "- Option a moves blue the wrong way, option b moves red the wrong way, and option d moves green the wrong way.\nSo, the answer is option c.",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "The minute hand of a clock points to 12. It turns 3 right angles clockwise and then 5 right angles anticlockwise.\n\nWhich number does it point to now?",
      options: ["3", "9", "12", "6"], answer: 3,
      solution: "- Net turn: 3 clockwise − 5 anticlockwise = 2 right angles anticlockwise = a half turn.\n- A half turn from 12 brings the hand to 6.\nSo, it points to 6.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "Ravi faces North. He walks 4 steps, turns right, walks 3 steps, turns right, walks 4 steps, turns left and walks 2 steps.\n\nWhich direction is he facing, and how far is he from where he started?",
      options: ["East, 5 steps", "South, 5 steps", "East, 9 steps", "West, 5 steps"], answer: 0,
      solution: "- North 4 steps; right turn → East, 3 steps; right turn → South, 4 steps.\n- He is now back on his starting line, 3 steps East of the start.\n- Left turn from South → East, 2 more steps → 3 + 2 = 5 steps East of the start.\nSo, he faces East and is 5 steps from the start.",
    },
    {
      for: "P", skill: "DECOMPOSITION",
      stem: "Colour some EMPTY blocks so that every bird has EXACTLY ONE coloured block next to it. (Blocks are next to each other only if they share a side.)\n\nWhat is the MINIMUM number of blocks that must be coloured?",
      fig: birdGrid(),
      options: ["2", "3", "4", "5"], answer: 1,
      solution: "There are 8 birds. An empty block can touch at most 3 birds, so 2 blocks can look after at most 6 birds; at least 3 blocks are needed.\n" +
        "Number the rows 1–4 from the top and the blocks 1–5 from the left.\n- Row 3, block 1 touches the birds at row 2 block 1, row 4 block 1 and row 3 block 2 → colour it (3 birds).\n" +
        "- Row 2, block 4 touches the birds at row 1 block 4, row 2 block 5 and row 3 block 4 → colour it (3 birds).\n- Row 4, block 5 touches the last two birds, at row 3 block 5 and row 4 block 4 → colour it (2 birds).\n" +
        "No bird is touched twice, so every bird has exactly one coloured neighbour.\n[fig:1]\nSo, the minimum is 3.",
      sfigs: [birdGrid(["13", "20", "34"])],
    },
  ],
  4: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "A six-digit number has 4 odd digits and 2 even digits. Asha subtracts 1 from each ODD digit and adds 1 to each EVEN digit.\n\nWhich statement about the sum of the six NEW digits is DEFINITELY true?",
      options: ["It is odd", "It is even", "It is a multiple of 4", "Cannot be determined"], answer: 1,
      solution: "- Odd − 1 = even, so the 4 odd digits all become EVEN.\n- Even + 1 = odd, so the 2 even digits both become ODD.\n- New digits: 4 even + 2 odd.\n" +
        "- Even + even + even + even = even, and odd + odd = even.\n- Even + even = EVEN.\nCheck with 135722: new digits 0, 2, 4, 6, 3, 3 → sum 18 (even, but not a multiple of 4, so option c is not always true).\nSo, the sum is always even.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "A has 9 gold coins, B has 20 silver coins and C has 6 bronze coins.\n- C can give B 2 bronze coins for 1 silver coin.\n- B can give A 3 silver coins for 1 gold coin.\nFIRST, C exchanges as many coins as possible with B. THEN, B exchanges as many silver coins as possible with A.\n\nHow many coins does A have at the end?",
      options: ["17", "21", "19", "14"], answer: 2,
      solution: "Step 1: C and B\n- C gives 6 bronze coins → gets 6 ÷ 2 = 3 silver coins from B.\n- B now has 20 − 3 = 17 silver coins.\n" +
        "Step 2: B and A\n- 17 silver coins: B can give 15 (5 groups of 3) and keeps 2.\n- B gets 5 gold coins from A.\n" +
        "Step 3: A's coins\n- Gold: 9 − 5 = 4\n- Silver: 15\n- Total: 4 + 15 = 19\nSo, A has 19 coins.",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "Fill all the shaded cells so that the numbers in the column are in DESCENDING order (largest at the top) and no number is used twice.\n\nIn how many different ways can this be done?",
      fig: colCells(["40", "", "", "35", "", "", "31"]),
      options: ["9", "12", "24", "18"], answer: 3,
      solution: "Split the column into two parts at 35.\nTop part (between 40 and 35):\n- Two cells, numbers from 36, 37, 38, 39.\n- Choose any 2; the larger goes on top: (39, 38), (39, 37), (39, 36), (38, 37), (38, 36), (37, 36) → 6 ways.\n" +
        "Bottom part (between 35 and 31):\n- Two cells, numbers from 32, 33, 34: (34, 33), (34, 32), (33, 32) → 3 ways.\n" +
        "Each top choice goes with each bottom choice: 6 × 3 = 18.\nSo, there are 18 ways.",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "Meera has Rs 50. She buys 2 pens and 3 notebooks and has Rs 8 left. A notebook costs Rs 4 MORE than a pen.\n\nWhat is the cost of one notebook?",
      options: ["Rs 10", "Rs 6", "Rs 8", "Rs 12"], answer: 0,
      solution: "- Money spent: 50 − 8 = Rs 42.\n- Think of each notebook as \"a pen + Rs 4\". 3 notebooks = 3 pens + Rs 12.\n- So, 2 pens + 3 pens + Rs 12 = Rs 42 → 5 pens = Rs 30 → 1 pen = Rs 6.\n" +
        "- 1 notebook = 6 + 4 = Rs 10.\nCheck: 2 × 6 + 3 × 10 = 12 + 30 = 42 ✓\nSo, a notebook costs Rs 10.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "For each number below, SWAP the tens digit and the ones digit, and then SUBTRACT 1.\n4436, 2657, 3528, 1604, 1283, 8091, 1342, 3069, 2345, 1020, 7788\n\nFor how many numbers is the result ODD and also GREATER than the original number?",
      options: ["3", "5", "4", "6"], answer: 2,
      solution: "Use two shortcuts instead of working out every number.\n- ODD: after the swap, the ones digit is the old TENS digit. Subtracting 1 makes the result odd only if this digit is EVEN.\n" +
        "- GREATER: the swapped number is bigger only if the old ones digit is bigger than the old tens digit. Subtracting 1 does not change this.\n" +
        "Check each number (tens, ones):\n- 4436 (3, 6) tens odd ✗; 2657 (5, 7) ✗; 3528 (2, 8) ✓ → 3581; 1604 (0, 4) ✓ → 1639\n- 1283 (8, 3) ones smaller ✗; 8091 (9, 1) ✗; 1342 (4, 2) ✗; 3069 (6, 9) ✓ → 3095\n- 2345 (4, 5) ✓ → 2353; 1020 (2, 0) ✗; 7788 (8, 8) swap gives the same, then smaller ✗\nSo, 4 numbers work.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "Place numbers from 1, 2, 3, 4, 5 and 6 in the boxes so that all the comparisons are true. No number can be used twice. Box B contains 2.\n\nHow many different arrangements are possible?",
      fig: cmpBoxes(["A", ">", "B", "<", "C", "<", "D", ">", "E"]),
      options: ["12", "20", "16", "24"], answer: 1,
      solution: "B = 2, so A and C must be 3 or more. D is bigger than C, so D is 4 or more. Only E can be 1.\n" +
        "Case 1: 1 is NOT used. A, C, D, E use all of 3, 4, 5, 6, and D must beat both C and E.\n- D = 6: A, C, E take 3, 4, 5 in any order → 6 ways.\n- D = 5: C and E are 3 and 4 (2 ways), A = 6 → 2 ways.\n- D = 4 or 3: impossible.\n→ 8 ways\n" +
        "Case 2: 1 IS used. Then E = 1 (D > 1 is always true).\n- A, C, D use 3 of the numbers 3, 4, 5, 6 → 4 choices of which 3.\n- For each choice, A can be any of the 3 numbers and the other two go to C and D, smaller to C → 3 ways.\n→ 4 × 3 = 12 ways\n" +
        "Total: 8 + 12 = 20.\nSo, there are 20 arrangements.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Bob has 5 coins worth Rs 1, 3, 4, 5 and 8, named A, B, C, D and E (not in this order).\n- B + C = D\n- A + D = E\n- C is worth more than A.\n\nWhich TWO coins can Bob use to pay EXACTLY Rs 7?",
      options: ["Coins B and E", "Coins C and D", "Coins B and C", "Coins A and C"], answer: 3,
      solution: "- E = A + D = A + B + C, so E is the sum of three other coins. It must be the largest coin, 8.\n- Three coins adding to 8: 1 + 3 + 4 = 8 → A, B, C are 1, 3, 4, so D = 5.\n" +
        "- B + C = 5 → B and C are 1 and 4, so A = 3.\n- C > A = 3 → C = 4 and B = 1.\nSo, A = 3, B = 1, C = 4, D = 5, E = 8.\n" +
        "- Rs 7 = 3 + 4 = A + C ✓ (B + E = 9, C + D = 9, B + C = 5)\nSo, Bob uses coins A and C.",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Using only the digits 5, 0 and 9 (digits may be repeated), how many different three-digit numbers can you make that are GREATER than 500 and can be divided exactly by 5?",
      options: ["11", "9", "12", "18"], answer: 0,
      solution: "Fill the places one by one.\n- Ones: divisible by 5 → 0 or 5 (2 choices).\n- Hundreds: more than 500 → 5 or 9 (2 choices).\n- Tens: 5, 0 or 9 (3 choices).\n" +
        "- Numbers: 2 × 3 × 2 = 12. List: 500, 505, 550, 555, 590, 595, 900, 905, 950, 955, 990, 995.\n- But 500 is NOT greater than 500, so remove it: 12 − 1 = 11.\nSo, 11 numbers can be made.",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "X is a four-digit number made of ODD digits only, and it has exactly 3 DIFFERENT digits.\n\nWhat is the difference between the LARGEST and the SMALLEST possible sums of the digits of X?",
      options: ["16", "18", "22", "20"], answer: 3,
      solution: "Four digits, exactly 3 different → one digit is used twice.\nLargest sum:\n- Use the 3 largest odd digits 9, 7, 5 and repeat the largest, 9 → 9 + 9 + 7 + 5 = 30 (e.g. 9975).\n" +
        "Smallest sum:\n- Use the 3 smallest odd digits 1, 3, 5 and repeat the smallest, 1 → 1 + 1 + 3 + 5 = 10 (e.g. 1135).\nDifference: 30 − 10 = 20.\nSo, the answer is 20.",
    },
    {
      for: 10, skill: "DECOMPOSITION",
      stem: "A, B, C and D each walk some distance.\n- The person who walked the LEAST walked 12 km, and another person walked 5 times this distance.\n- C walked 8 km more than B, and D walked twice as far as C.\n- A did not walk the least.\nNow only B and C walk further, the SAME extra distance each, until B and C together have walked as far as A and D together.\n\nHow much further does EACH of them walk?",
      options: ["68 km", "34 km", "28 km", "40 km"], answer: 1,
      solution: "- C walked more than B, and D walked more than C, so neither C nor D walked the least. A did not either, so B walked the least: B = 12 km.\n" +
        "- C = 12 + 8 = 20 km, D = 2 × 20 = 40 km.\n- Someone walked 5 × 12 = 60 km. B, C and D are already known, so A = 60 km.\n" +
        "- A + D = 60 + 40 = 100 km; B + C = 12 + 20 = 32 km.\n- Together B and C must walk 100 − 32 = 68 km more, the same each: 68 ÷ 2 = 34 km.\nCheck: (12 + 34) + (20 + 34) = 46 + 54 = 100 ✓\nSo, each walks 34 km further.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many two-digit EVEN numbers have digits that add up to 9?",
      options: ["4", "6", "5", "9"], answer: 2,
      solution: "Two-digit numbers with digit sum 9: 18, 27, 36, 45, 54, 63, 72, 81, 90.\n- Even ones end in 0, 2, 4, 6 or 8: 18, 36, 54, 72, 90.\nSo, there are 5.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A pen costs Rs 3 more than a pencil. 4 pencils and 2 pens cost Rs 42 in all.\n\nWhat is the cost of one pen?",
      options: ["Rs 9", "Rs 6", "Rs 8", "Rs 12"], answer: 0,
      solution: "- Each pen = a pencil + Rs 3, so 2 pens = 2 pencils + Rs 6.\n- 4 pencils + 2 pencils + Rs 6 = Rs 42 → 6 pencils = Rs 36 → 1 pencil = Rs 6.\n- 1 pen = 6 + 3 = Rs 9.\nCheck: 4 × 6 + 2 × 9 = 24 + 18 = 42 ✓\nSo, a pen costs Rs 9.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Count all the rectangles in the grid that contain the black circle. (Squares also count as rectangles.)",
      fig: cellTable([["", "●", "", ""], ["", "", "", ""]], 44),
      options: ["8", "10", "14", "12"], answer: 3,
      solution: "A rectangle is fixed by choosing which ROWS it covers and which COLUMNS it covers. Number the rows 1–2 from the top and the columns 1–4 from the left. The circle is in row 1, column 2.\n" +
        "- Rows: the rectangle must cover row 1 → rows 1 only, or rows 1–2 → 2 ways.\n- Columns: it must cover column 2. Start at column 1 or 2 (2 ways), end at column 2, 3 or 4 (3 ways) → 2 × 3 = 6 ways.\n" +
        "- Rectangles: 2 × 6 = 12.\nSo, 12 rectangles contain the circle.",
    },
  ],
};
