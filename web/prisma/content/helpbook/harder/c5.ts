// Class 5: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, shape } from "./draw";
import { INK, svg, txt, cellTable, dataTable, digitCircles, pie } from "./c4";

// ---------- Chapter 1 helpers ----------
/** Digits written inside pentagons (P) and circles (C). */
const digitShapes = (items: [("P" | "C"), number][]) => row(items.map(([k, d]) => svg(44, 44, (k === "P"
  ? `<polygon points="22,3 41,17 34,40 10,40 3,17" fill="#fde68a" stroke="${INK}" stroke-width="2"/>`
  : `<circle cx="22" cy="22" r="18" fill="#bae6fd" stroke="${INK}" stroke-width="2"/>`) + txt(22, 29, d, 'font-size="17"'))), 6);
/** A row of digits; dark circles mark digits that stayed in place. */
const fixedRow = (digits: string, dark: number[]) => digitCircles([...digits].map((d, i) => [Number(d), dark.includes(i)] as [number, boolean]));

const SH = "#9ca3af";
const shadedPie = (n: number, k: number) => pie(n, Array.from({ length: n }, (_, i) => (i < k ? SH : null)), 32);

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
};
