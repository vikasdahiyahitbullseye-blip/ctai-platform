// Class 5: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, shape } from "./draw";
import { INK, svg, txt, cellTable, dataTable, digitCircles } from "./c4";

// ---------- Chapter 1 helpers ----------
/** Digits written inside pentagons (P) and circles (C). */
const digitShapes = (items: [("P" | "C"), number][]) => row(items.map(([k, d]) => svg(44, 44, (k === "P"
  ? `<polygon points="22,3 41,17 34,40 10,40 3,17" fill="#fde68a" stroke="${INK}" stroke-width="2"/>`
  : `<circle cx="22" cy="22" r="18" fill="#bae6fd" stroke="${INK}" stroke-width="2"/>`) + txt(22, 29, d, 'font-size="17"'))), 6);
/** A row of digits; dark circles mark digits that stayed in place. */
const fixedRow = (digits: string, dark: number[]) => digitCircles([...digits].map((d, i) => [Number(d), dark.includes(i)] as [number, boolean]));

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
};
