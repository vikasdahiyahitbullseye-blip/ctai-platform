// Class 8: new help-book questions, one level harder than the CBSE handbook questions of each chapter.
import type { HQ } from "./types";
import { row, circ, sq, shape } from "./draw";
import { INK, svg, txt, cellTable, dataTable } from "./c4";

const lab = (fig: string, t: string) => `<div style="text-align:center">${fig}<div style="font-size:12px;font-weight:700;margin-top:3px">${t}</div></div>`;

// ---------- Chapter 4 helpers ----------
/** Line figure from segments, y measured upwards. */
const lines4 = (segs: [number, number, number, number][], w: number, h: number, sx = 60) => svg(w * sx + 16, h * sx + 16, segs.map(([a, b, c, d]) => `<line x1="${8 + a * sx}" y1="${8 + (h - b) * sx}" x2="${8 + c * sx}" y2="${8 + (h - d) * sx}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`).join(""));
const RECT = (x1: number, y1: number, x2: number, y2: number): [number, number, number, number][] => [[x1, y1, x2, y1], [x2, y1, x2, y2], [x2, y2, x1, y2], [x1, y2, x1, y1]];
const letters4 = (g: string[]) => cellTable(g.map((r) => [...r]), 40);
/** A board of black and white circles. */
const board4 = (g: string[]) => svg(g[0].length * 34 + 8, g.length * 34 + 8, g.map((r, i) => [...r].map((k, j) => `<circle cx="${21 + j * 34}" cy="${21 + i * 34}" r="13" fill="${k === "B" ? INK : "#fff"}" stroke="${INK}" stroke-width="2"/>`).join("")).join(""));

export const C8: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "PATTERN",
      stem: "All the terms below follow the same theme.\n(2, 3) → 35\n(1, 4) → 65\n(3, 5) → 152\n(A, B) → 559, where A and B are single-digit numbers and A < B\n\nWhat is the value of A + B?",
      options: ["13", "12", "14", "15"], answer: 0,
      solution: "Find the rule: the number after the arrow is the sum of the CUBES of the two numbers.\n- 2³ + 3³ = 8 + 27 = 35 ✓\n- 1³ + 4³ = 1 + 64 = 65 ✓\n- 3³ + 5³ = 27 + 125 = 152 ✓\n" +
        "So, A³ + B³ = 559. Try subtracting cubes from 559:\n- 559 − 1 = 558, 559 − 8 = 551, 559 − 27 = 532, 559 − 64 = 495, 559 − 125 = 434 → none is a cube\n- 559 − 216 = 343 = 7³ ✓\nSo, A = 6 and B = 7. A + B = 13",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "Sam writes a list of natural numbers. The list contains FOUR perfect cubes and FOUR perfect squares. No number in the list has more than three digits.\n\nWhat is the MINIMUM number of distinct numbers he must have written?",
      options: ["5", "4", "6", "8"], answer: 0,
      solution: "To use as few numbers as possible, use numbers that are BOTH perfect squares and perfect cubes.\nSuch a number is a sixth power: 1⁶ = 1, 2⁶ = 64, 3⁶ = 729 (4⁶ = 4096 has four digits).\n" +
        "- 1, 64 and 729 count as 3 squares and 3 cubes.\n- One more cube (for example 8) and one more square (for example 4) are needed. They cannot be the same number, because no other number up to 999 is both.\n" +
        "Minimum = 3 + 1 + 1 = 5 numbers (for example 1, 4, 8, 64, 729).",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "AB is a two-digit number (A is the tens digit and B is the ones digit). Its cube is a 5-digit number whose ones digit is C, such that A < C < B.\n\nHow many different values can C have?",
      options: ["1", "2", "3", "0"], answer: 0,
      solution: "Cubes of 22 to 46 have 5 digits (21³ = 9261 and 47³ = 103823). So, A is 2, 3 or 4.\n" +
        "The ones digit of a cube depends only on the ones digit B:\n0→0, 1→1, 2→8, 3→7, 4→4, 5→5, 6→6, 7→3, 8→2, 9→9\n" +
        "We need C < B, so B = 7 (C = 3) or B = 8 (C = 2). For the others, C is equal to or more than B.\n" +
        "- B = 7, C = 3: A < 3 → A = 2 → AB = 27, and 27³ = 19683 ✓\n- B = 8, C = 2: A < 2 → A = 1 → 18³ = 5832 has only 4 digits ✗\nSo, C can only be 3. It has 1 value.",
    },
    {
      for: 4, skill: "ABSTRACT",
      stem: "72 × k is BOTH a perfect square and a perfect cube, where k is a natural number.\n\nWhat is the SMALLEST possible value of k?",
      options: ["648", "72", "216", "3"], answer: 0,
      solution: "Write 72 using prime factors: 72 = 2 × 2 × 2 × 3 × 3 = 2³ × 3²\n" +
        "- For a perfect square, each power must be a multiple of 2.\n- For a perfect cube, each power must be a multiple of 3.\n- For both, each power must be a multiple of 6.\n" +
        "So, 72 × k must be at least 2⁶ × 3⁶. Then k = 2³ × 3⁴ = 8 × 81 = 648.\nCheck: 72 × 648 = 46656 = 216² = 36³ ✓",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "Two symbols stand for operations:\na ◆ b = a² + b²\na ▲ b = a³ − b²\n\nWhat is the value of (3 ▲ 2) ◆ (2 ▲ 3)?",
      options: ["530", "528", "532", "470"], answer: 0,
      solution: "Work out the brackets first.\n- 3 ▲ 2 = 3³ − 2² = 27 − 4 = 23\n- 2 ▲ 3 = 2³ − 3² = 8 − 9 = −1\n" +
        "Now 23 ◆ (−1) = 23² + (−1)² = 529 + 1 = 530\n(The square of −1 is +1, not −1.)",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "WXYZ is a 4-digit number that is the square of a multiple of 7.\n\nWhat is the HIGHEST possible remainder when WXYZ is divided by 100?",
      options: ["81", "96", "64", "69"], answer: 0,
      solution: "4-digit squares come from 32 to 99. The multiples of 7 in this range are 35, 42, 49, 56, 63, 70, 77, 84, 91 and 98.\n" +
        "The remainder on dividing by 100 is the number formed by the last two digits:\n- 35² = 1225 → 25, 42² = 1764 → 64, 49² = 2401 → 1\n- 56² = 3136 → 36, 63² = 3969 → 69, 70² = 4900 → 0\n- 77² = 5929 → 29, 84² = 7056 → 56, 91² = 8281 → 81, 98² = 9604 → 4\n" +
        "The highest remainder is 81.",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "A teacher wrote this pattern on the board:\n2³ − 1³ = 1 + 6 × (1)\n3³ − 2³ = 1 + 6 × (1 + 2)\n4³ − 3³ = 1 + 6 × (1 + 2 + 3)\n\nUsing the same pattern, what is the value of 21³ − 20³?",
      options: ["1261", "1241", "1281", "1361"], answer: 0,
      solution: "Check the pattern: 4³ − 3³ = 64 − 27 = 37, and 1 + 6 × 6 = 37 ✓\nFor 21³ − 20³, the bracket goes from 1 to 20:\n1 + 2 + … + 20 = 20 × 21 ÷ 2 = 210\n" +
        "21³ − 20³ = 1 + 6 × 210 = 1 + 1260 = 1261\nCheck: 9261 − 8000 = 1261 ✓",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "How many perfect squares from 1 to 1000 are multiples of 6?",
      options: ["5", "6", "4", "10"], answer: 0,
      solution: "If a perfect square n × n is a multiple of 6, it is a multiple of 2 and of 3. Then n itself must be a multiple of 2 and of 3 (a prime that divides n × n also divides n). So, n is a multiple of 6.\n" +
        "Squares of multiples of 6 up to 1000:\n6² = 36, 12² = 144, 18² = 324, 24² = 576, 30² = 900 (36² = 1296 is too big)\nSo, there are 5 such squares.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "A number machine takes an input n, cubes it, adds n, and then divides the result by n.\nFor example: 2 → (8 + 2) ÷ 2 = 5\nThree inputs A, B and C give the outputs 26, 65 and 145.\n\nWhat is A + B + C?",
      options: ["25", "23", "27", "24"], answer: 0,
      solution: "The machine does (n³ + n) ÷ n = n² + 1.\nCheck: 2 → 4 + 1 = 5 ✓\n" +
        "- n² + 1 = 26 → n² = 25 → A = 5\n- n² + 1 = 65 → n² = 64 → B = 8\n- n² + 1 = 145 → n² = 144 → C = 12\nA + B + C = 5 + 8 + 12 = 25",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "What will come in place of \"?\"\n8, 27, 125, 343, 1331, ?",
      options: ["2197", "1728", "2744", "2401"], answer: 0,
      solution: "The terms are cubes: 8 = 2³, 27 = 3³, 125 = 5³, 343 = 7³, 1331 = 11³.\nThe numbers 2, 3, 5, 7, 11 are the prime numbers in order. The next prime is 13.\n13³ = 13 × 13 × 13 = 169 × 13 = 2197",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "Which of the following can be the LAST TWO digits of a perfect square?",
      options: ["44", "54", "66", "77"], answer: 0,
      solution: "- 44: 12² = 144 and 38² = 1444 end in 44 ✓\n- A square ending in 4 always has an EVEN tens digit (…04, 24, 44, 64, 84). So, 54 is not possible ✗\n- A square ending in 6 always has an ODD tens digit (…16, 36, 56, 76, 96). So, 66 is not possible ✗\n- 77: no square ends in 7 at all (squares end in 0, 1, 4, 5, 6 or 9) ✗\nSo, 44 can be the last two digits.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A 4 × 4 × 4 cube is painted red on all its faces. It is then cut into 64 small cubes of the same size.\n\nHow many small cubes have EXACTLY two red faces?",
      options: ["24", "8", "16", "32"], answer: 0,
      solution: "A small cube has exactly two red faces when it lies on an edge of the big cube but not at a corner.\n- A cube has 12 edges.\n- Each edge has 4 small cubes; the 2 at the ends are corner cubes (3 red faces).\n- So, each edge has 4 − 2 = 2 cubes with exactly two red faces.\nTotal = 12 × 2 = 24",
    },
  ],
  2: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "Seven terms are written in exponential form, from left to right:\n2⁹, 3⁶, 5⁴, 7³, 2¹¹, 6⁴, 4⁶\nThe terms are rearranged in ASCENDING order of their values, from left to right.\n\nHow many terms stay in the SAME position as before?",
      options: ["2", "1", "3", "0"], answer: 0,
      solution: "Find the value of each term:\n- 2⁹ = 512, 3⁶ = 729, 5⁴ = 625, 7³ = 343\n- 2¹¹ = 2048, 6⁴ = 1296, 4⁶ = 4096\n" +
        "Ascending order: 7³ (343), 2⁹ (512), 5⁴ (625), 3⁶ (729), 6⁴ (1296), 2¹¹ (2048), 4⁶ (4096)\n" +
        "Compare position by position with the original order 2⁹, 3⁶, 5⁴, 7³, 2¹¹, 6⁴, 4⁶:\n- 3rd position: 5⁴ in both ✓\n- 7th position: 4⁶ in both ✓\n- All other positions have changed.\nSo, 2 terms stay in the same position.",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the series?\n5, 13, 35, 97, ?",
      options: ["275", "291", "259", "243"], answer: 0,
      solution: "Each term is the sum of a power of 3 and a power of 2 with the same exponent:\n- 3¹ + 2¹ = 3 + 2 = 5\n- 3² + 2² = 9 + 4 = 13\n- 3³ + 2³ = 27 + 8 = 35\n- 3⁴ + 2⁴ = 81 + 16 = 97\n" +
        "Next: 3⁵ + 2⁵ = 243 + 32 = 275",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A team is to be formed from 7 students: A, B, C, D, E, F and G, where:\n- Exactly one of A and B must be in the team\n- C and D must either both be in the team or both be out\n- E and F must either both be in the team or both be out\n- G can be in the team only if C is in the team\n- The team must have AT LEAST 4 members\n\nHow many different teams are possible?",
      options: ["6", "4", "8", "5"], answer: 0,
      solution: "Choose A or B: 2 ways. Then decide about the pairs (C, D), (E, F) and G.\nPossible choices for the rest (G needs C):\n- C, D only → team of 3 ✗ (fewer than 4)\n- C, D, G → team of 4 ✓\n- E, F only → team of 3 ✗\n- C, D, E, F → team of 5 ✓\n- C, D, E, F, G → team of 6 ✓\n- E, F, G → not allowed (G without C) ✗\n- Nothing else → team of 1 ✗\n" +
        "So, there are 3 good choices for the rest, each with A or with B.\nTotal = 3 × 2 = 6 teams",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "X, Y and Z are single-digit whole numbers. XY is a two-digit number formed by the digits X and Y. It is given that\n50000 < (XY)ᶻ < 60000\n\nWhat is the MINIMUM possible value of XY?",
      options: ["15", "37", "16", "14"], answer: 0,
      solution: "A smaller XY needs a larger power Z. Check the powers that land between 50000 and 60000.\n" +
        "- Z = 3: 37³ = 50653 ✓ (36³ = 46656 is too small)\n- Z = 4: 15⁴ = 50625 ✓ (14⁴ = 38416 is too small, 16⁴ = 65536 is too big)\n- Z = 5: 8⁵ = 32768 and 9⁵ = 59049, but 8 and 9 are not two-digit numbers; 10⁵ = 100000 is too big ✗\n- Higher Z: 10ᶻ is already too big ✗\n" +
        "So, the minimum value of XY is 15.",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "A number is called a perfect power if it can be written as aᵇ, where a and b are whole numbers greater than 1 (for example, 8 = 2³).\n\nHow many perfect powers are there from 1 to 100?",
      options: ["12", "13", "10", "11"], answer: 0,
      solution: "List them by type, and do not count any number twice.\n- Squares: 4, 9, 16, 25, 36, 49, 64, 81, 100 → 9\n- Cubes: 8, 27, 64 → 8 and 27 are new (64 is already counted)\n" +
        "- Fifth powers: 32 → new\n- Fourth and sixth powers (16, 81, 64) are already squares, and 2⁷ = 128 is too big\n" +
        "Total = 9 + 2 + 1 = 12 (1 is not counted, because 1 = 1ᵇ needs a base greater than 1).",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A bag can carry a load of at most 30 units. The load and points of each book are shown in the table. For every Atlas put in the bag, at least one Novel must also be put in. There are only 3 Science books, but many Novels and Atlases.\n\nWhat is the MAXIMUM number of points that can be earned?",
      fig: dataTable([["Book", "Load (units)", "Points"], ["Novel", "3", "8"], ["Science", "5", "15"], ["Atlas", "7", "22"]]),
      options: ["90", "85", "88", "84"], answer: 0,
      solution: "Compare points per unit of load:\n- Science: 15 ÷ 5 = 3 points per unit\n- Atlas with its Novel: (22 + 8) ÷ (7 + 3) = 30 ÷ 10 = 3 points per unit\n- Novel alone: 8 ÷ 3 ≈ 2.67 points per unit (less)\n" +
        "An Atlas can never be taken without a Novel, so no choice earns more than 3 points per unit. With 30 units, the maximum is 30 × 3 = 90 points, if the bag is filled exactly.\n" +
        "This is possible: 2 Atlas + 2 Novels (20 units, 60 points) + 2 Science (10 units, 30 points) = 30 units and 90 points ✓\nSo, the maximum is 90 points.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Riya has 3 shirts (one of them is red), 4 trousers (one of them is blue) and 2 pairs of shoes. She never wears the red shirt with the blue trousers.\n\nHow many different outfits (shirt, trousers and shoes) can she make?",
      options: ["22", "24", "20", "18"], answer: 0,
      solution: "Without any rule: 3 × 4 × 2 = 24 outfits.\nOutfits with the red shirt AND the blue trousers: 1 × 1 × 2 = 2 (one for each pair of shoes).\nAllowed outfits = 24 − 2 = 22",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Sam has ₹6000 in coins:\n- The number of ₹1 coins is a power of 10\n- The number of ₹2 coins is a power of 5\n- The number of ₹5 coins is a power of 2\n- The rest of the money is in ₹10 coins\nThe money in ₹1 coins, in ₹2 coins and in ₹5 coins is each at least ₹500.\n\nWhat is the MAXIMUM possible number of coins Sam has?",
      options: ["2256", "2128", "2064", "2156"], answer: 0,
      solution: "- ₹1 coins: a power of 10 worth at least ₹500 → 1000 coins (₹1000). 10000 coins would be too much.\n- ₹2 coins: 5ⁿ coins worth at least ₹500 → 5ⁿ ≥ 250 → 625 coins (₹1250). 3125 coins would be ₹6250, too much.\n" +
        "- ₹5 coins: 2ⁿ coins worth at least ₹500 → 2ⁿ ≥ 100 → 128, 256 or 512 coins. 1024 coins would be ₹5120, and 1000 + 1250 + 5120 > 6000 ✗\n" +
        "Each ₹5 coin replaces half of a ₹10 coin, so more ₹5 coins give more coins in all. Take 512 coins (₹2560).\n" +
        "Money left = 6000 − 1000 − 1250 − 2560 = ₹1190 → 119 coins of ₹10\nTotal coins = 1000 + 625 + 512 + 119 = 2256",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "Look at the last digits of the powers of 7:\n7¹ = 7, 7² = 49, 7³ = 343, 7⁴ = 2401, 7⁵ = 16807, …\n\nWhat is the LAST digit of 7²⁰²⁶?",
      options: ["9", "7", "3", "1"], answer: 0,
      solution: "The last digits repeat in a cycle of 4: 7, 9, 3, 1, 7, 9, 3, 1, …\nDivide the power by 4: 2026 = 4 × 506 + 2. The remainder is 2.\n" +
        "Remainder 1 → 7, remainder 2 → 9, remainder 3 → 3, remainder 0 → 1\nSo, the last digit of 7²⁰²⁶ is 9.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Which of the following numbers is the LARGEST?",
      options: ["2¹⁰⁰", "3⁶⁰", "5⁴⁰", "7³⁰"], answer: 0,
      solution: "Write every number as a power with the same exponent, 10:\n- 2¹⁰⁰ = (2¹⁰)¹⁰ = 1024¹⁰\n- 3⁶⁰ = (3⁶)¹⁰ = 729¹⁰\n- 5⁴⁰ = (5⁴)¹⁰ = 625¹⁰\n- 7³⁰ = (7³)¹⁰ = 343¹⁰\n" +
        "With the same exponent, the larger base gives the larger number. 1024 is the largest base.\nSo, 2¹⁰⁰ is the largest.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many zeros are there at the end of the number 2¹⁵ × 5¹² × 3²?",
      options: ["12", "15", "27", "14"], answer: 0,
      solution: "Each zero at the end comes from one 2 × 5 = 10.\nThere are 12 fives and 15 twos, so we can make only 12 pairs:\n2¹⁵ × 5¹² × 3² = 10¹² × 2³ × 3² = 72 × 10¹²\n72 does not end in 0, so the number ends with exactly 12 zeros.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "What is the value of (2⁵ × 4³) ÷ 8³?",
      options: ["4", "8", "2", "16"], answer: 0,
      solution: "Write everything as a power of 2:\n- 4³ = (2²)³ = 2⁶\n- 8³ = (2³)³ = 2⁹\n(2⁵ × 2⁶) ÷ 2⁹ = 2¹¹ ÷ 2⁹ = 2² = 4",
    },
  ],
  3: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Binary pipes come in lengths of 1, 2, 4, 8, 16, 32, 64 and 128 inches, and at most ONE pipe of each length can be used.\n\nHow many pipes are needed to measure a height of exactly 183 inches?",
      options: ["6", "5", "7", "8"], answer: 0,
      solution: "Take the largest pipe that fits each time:\n- 183 − 128 = 55\n- 55 − 32 = 23 (64 is too long)\n- 23 − 16 = 7\n- 7 − 4 = 3 (8 is too long)\n- 3 − 2 = 1\n- 1 − 1 = 0\n" +
        "Pipes used: 128, 32, 16, 4, 2 and 1 → 6 pipes\nIn binary, 183 = 10110111, which has six 1s.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "What is (101101)₂ + (10011)₂, written in binary?",
      options: ["(1000000)₂", "(111111)₂", "(1100000)₂", "(1000010)₂"], answer: 0,
      solution: "Change both numbers to decimal:\n- (101101)₂ = 32 + 8 + 4 + 1 = 45\n- (10011)₂ = 16 + 2 + 1 = 19\n" +
        "45 + 19 = 64 = 2⁶\n64 in binary is a 1 followed by six 0s: (1000000)₂",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "How is 200 written in base 3 (ternary)?",
      options: ["(21102)₃", "(21012)₃", "(20112)₃", "(22102)₃"], answer: 0,
      solution: "The place values in base 3 are 81, 27, 9, 3 and 1.\n- 200 ÷ 81 = 2, remainder 38\n- 38 ÷ 27 = 1, remainder 11\n- 11 ÷ 9 = 1, remainder 2\n- 2 ÷ 3 = 0, remainder 2\n- 2 ÷ 1 = 2\n" +
        "So, 200 = (21102)₃\nCheck: 2 × 81 + 1 × 27 + 1 × 9 + 0 × 3 + 2 × 1 = 162 + 27 + 9 + 2 = 200 ✓",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "In a certain base b, the sum 25 + 13 = 41 is correct (all three numbers are written in base b).\n\nWhat is the value of b?",
      options: ["7", "8", "6", "9"], answer: 0,
      solution: "In base b, the number 25 means 2 × b + 5, 13 means b + 3, and 41 means 4 × b + 1.\n(2b + 5) + (b + 3) = 4b + 1\n3b + 8 = 4b + 1\nb = 7\n" +
        "Check in base 7: 5 + 3 = 8 = 1 seven and 1, so write 1 and carry 1; 2 + 1 + 1 = 4 → 41 ✓",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "Find the two missing terms in the sequence, in order from left to right.\nXII, IX, XIV, VII, XVI, V, ____, ____",
      options: ["XVIII, III", "XVII, IV", "XVIII, IV", "XIIX, III"], answer: 0,
      solution: "Change the Roman numerals to numbers: 12, 9, 14, 7, 16, 5, ?, ?\nThere are two series, taking turns:\n- 1st, 3rd, 5th terms: 12, 14, 16 → +2 each time → next 18\n- 2nd, 4th, 6th terms: 9, 7, 5 → −2 each time → next 3\n" +
        "18 = XVIII and 3 = III. (XIIX is not a correct way to write 18.)",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "Which of the following Roman numerals has the LARGEST value?",
      options: ["MCMXL", "MCMIV", "MDCCCXCIX", "MCMXXXIX"], answer: 0,
      solution: "Change each to a number:\n- MCMXL = 1000 + 900 + 40 = 1940\n- MCMIV = 1000 + 900 + 4 = 1904\n- MDCCCXCIX = 1000 + 500 + 300 + 90 + 9 = 1899\n- MCMXXXIX = 1000 + 900 + 30 + 9 = 1939\n" +
        "The largest is MCMXL = 1940. (A longer Roman numeral is not always larger.)",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "An abacus shows the number 4,07,352 using beads on six poles (lakhs, ten thousands, thousands, hundreds, tens, ones). Exactly ONE bead is moved from one pole to another pole.\n\nWhat is the difference between the LARGEST and the SMALLEST numbers that can be shown after the move?",
      options: ["1,99,998", "2,00,000", "1,99,999", "1,90,998"], answer: 0,
      solution: "Largest: add the bead to the pole with the highest place value (lakhs) and take it from the pole with the lowest place value that has a bead (ones).\n4 → 5 lakhs and 2 → 1 ones: 5,07,351\n" +
        "Smallest: take the bead from the lakhs pole and add it to the ones pole.\n4 → 3 lakhs and 2 → 3 ones: 3,07,353\n" +
        "Difference = 5,07,351 − 3,07,353 = 1,99,998",
    },
    {
      for: 8, skill: "ALGORITHMIC",
      stem: "Two 2-digit numbers, 52 and 37, are shown by balls on four poles: tens and ones of the first number, and tens and ones of the second number. You must move EXACTLY ONE ball from one pole to any other pole.\n\nWhat is the MINIMUM possible difference between the two numbers after the move?",
      options: ["4", "5", "6", "3"], answer: 0,
      solution: "The difference now is 52 − 37 = 15. To bring the numbers closer, move a ball from the first number to the second.\n" +
        "- Tens of 52 → tens of 37: 42 and 47 → 5\n- Tens of 52 → ones of 37: 42 and 38 → 4\n- Ones of 52 → tens of 37: 51 and 47 → 4\n- Ones of 52 → ones of 37: 51 and 38 → 13\n- Tens of 52 → ones of 52: 43 and 37 → 6\n" +
        "Moves that take balls from 37 (or move a ball inside 37) make the difference larger: for example 52 and 46 → 6, 53 and 36 → 17.\nThe minimum difference is 4.",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "In base 5, only the digits 0, 1, 2, 3 and 4 are used.\n\nHow many 3-digit numbers in base 5 have their digits in STRICTLY INCREASING order from left to right?",
      options: ["4", "10", "6", "5"], answer: 0,
      solution: "In increasing order, the smallest digit comes first. A number cannot start with 0, so 0 cannot be used at all.\n" +
        "Choose 3 different digits from 1, 2, 3, 4 and write them in increasing order:\n123, 124, 134, 234\nSo, there are 4 such numbers.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Five blocks are in a row as shown. They must be arranged in ascending order (1, 2, 3, 4, 5) from left to right. In one move, you may swap only two blocks that are NEXT to each other.\n\nWhat is the MINIMUM number of swaps required?",
      fig: row([4, 1, 3, 5, 2].map((n) => sq(n)), 6),
      options: ["5", "4", "6", "3"], answer: 0,
      solution: "Each swap of two neighbours fixes exactly one pair that is in the wrong order. So, count the pairs in the wrong order (a bigger number to the left of a smaller one):\n" +
        "- 4 is before 1, 3 and 2 → 3 pairs\n- 3 is before 2 → 1 pair\n- 5 is before 2 → 1 pair\nTotal = 5 pairs, so at least 5 swaps are needed.\n" +
        "5 swaps are enough: 41352 → 14352 → 13452 → 13425 → 13245 → 12345\nSo, the minimum is 5.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "In base 16 (hexadecimal), the digits are 0–9 and then A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.\n\nWhat is (2F)₁₆ in our usual decimal system?",
      options: ["47", "45", "215", "31"], answer: 0,
      solution: "The place values in base 16 are 16 and 1.\n(2F)₁₆ = 2 × 16 + F × 1 = 32 + 15 = 47",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "What is the SMALLEST number that has exactly 4 digits when written in binary AND exactly 3 digits when written in base 3?",
      options: ["9", "8", "10", "15"], answer: 0,
      solution: "- 4 digits in binary: from (1000)₂ = 8 to (1111)₂ = 15\n- 3 digits in base 3: from (100)₃ = 9 to (222)₃ = 26\n" +
        "Numbers in both ranges: 9 to 15. The smallest is 9.\nCheck: 9 = (1001)₂ and 9 = (100)₃ ✓ (8 = (22)₃ has only 2 digits in base 3.)",
    },
  ],
  4: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Raj coloured five shapes: a trapezium, a parallelogram, a square, a kite and a rhombus (that is not a square). He used Red, Yellow, Green, Blue and Pink, one colour for each shape.\n- The Red shape has no parallel sides\n- The shape with all sides equal but no right angle is neither Yellow nor Blue\n- The shape with exactly one pair of parallel sides is Blue or Pink\n- The square is neither Green nor Yellow\n- The shape whose diagonals are equal AND perpendicular is not Blue\n\nWhich shape is coloured Blue?",
      options: ["Trapezium", "Square", "Parallelogram", "Rhombus"], answer: 0,
      solution: "- No parallel sides → the kite. So, the kite is Red.\n- All sides equal, no right angle → the rhombus. It is Green or Pink.\n- Exactly one pair of parallel sides → the trapezium. It is Blue or Pink.\n- The square is Blue or Pink (not Green or Yellow, and Red is taken).\n" +
        "The trapezium and the square take Blue and Pink between them. So, the rhombus is Green, and the parallelogram gets the last colour, Yellow.\n" +
        "- Diagonals equal and perpendicular → the square. It is not Blue, so the square is Pink.\nSo, the trapezium is Blue.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A rectangle is divided by its two mid-lines (one vertical, one horizontal), and one diagonal is drawn from the top-left corner to the bottom-right corner.\n\nHow many quadrilaterals are there in the figure?",
      fig: lines4([...RECT(0, 0, 4, 2), [2, 0, 2, 2], [0, 1, 4, 1], [0, 2, 4, 0]], 4, 2),
      options: ["13", "9", "11", "15"], answer: 0,
      solution: "The diagonal passes through the centre, where the two mid-lines cross.\nStep 1: Rectangles made by the mid-lines alone. There are 3 vertical lines and 3 horizontal lines: 3 × 3 = 9 rectangles (4 small, 2 + 2 halves, 1 whole).\n" +
        "Step 2: Quadrilaterals that use part of the diagonal as a side. The diagonal cuts the top-left and bottom-right small rectangles into triangles. Each of these quadrilaterals is one whole small rectangle joined to one such triangle:\n- Bottom-left rectangle + the triangle below the diagonal in the bottom-right rectangle (the bottom half below the diagonal)\n- Bottom-left rectangle + the triangle below the diagonal in the top-left rectangle (the left half below the diagonal)\n- Top-right rectangle + the triangle above the diagonal in the top-left rectangle (the top half above the diagonal)\n- Top-right rectangle + the triangle above the diagonal in the bottom-right rectangle (the right half above the diagonal)\n→ 4 more\n" +
        "Total = 9 + 4 = 13 quadrilaterals",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "How many rectangles are there in the figure below?\nNote: Count all squares as rectangles too.",
      fig: lines4([...RECT(0, 0, 3, 3), [1, 0, 1, 3], [0, 1, 3, 1], [2, 1, 2, 3], [1, 2, 3, 2]], 3, 3),
      options: ["19", "16", "18", "21"], answer: 0,
      solution: "Look at the figure in three parts. The top-right part is a 2 × 2 block of four small squares; the bottom row and the left column are not cut as finely.\n" +
        "- Inside the 2 × 2 block: 4 small squares + 4 rectangles of two squares + 1 big square = 9\n" +
        "- Rectangles that use the LEFT column: with the bottom row → bottom-left square, the whole bottom row; with the top two rows → left column piece, left column + one column of the block, left column + the whole block; with all three rows → the left column, the whole figure = 7\n" +
        "- Rectangles that start in the bottom row but not in the left column: the bottom piece on the right, the bottom piece with the middle row on the right, and the bottom piece with both upper rows on the right = 3\n" +
        "Total = 9 + 7 + 3 = 19 rectangles",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "In quadrilateral ABCD:\n- ∠A = ∠C\n- ∠B is 30° less than twice ∠A\n- ∠D = 90°\n\nWhat is the measure of ∠B?",
      options: ["120°", "105°", "75°", "90°"], answer: 0,
      solution: "The angles of a quadrilateral add up to 360°.\nLet ∠A = ∠C = x. Then ∠B = 2x − 30.\nx + (2x − 30) + x + 90 = 360\n4x + 60 = 360\n4x = 300 → x = 75°\n∠B = 2 × 75 − 30 = 120°\nCheck: 75 + 120 + 75 + 90 = 360 ✓",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Which property is ALWAYS true for a rhombus, but NOT always true for a rectangle and NOT always true for a kite?",
      options: ["The diagonals bisect each other at right angles", "The diagonals are perpendicular", "The diagonals bisect each other", "Opposite angles are equal"], answer: 0,
      solution: "Check each property for the three shapes.\n- Diagonals perpendicular: rhombus ✓, kite ✓ → also true for a kite ✗\n- Diagonals bisect each other: rhombus ✓, rectangle ✓ → also true for a rectangle ✗\n" +
        "- Opposite angles equal: rhombus ✓, rectangle ✓ → also true for a rectangle ✗\n- Diagonals bisect each other at right angles: rhombus ✓. A rectangle's diagonals are not perpendicular (unless it is a square), and in a kite only one diagonal is cut in half ✓\n" +
        "So, only \"the diagonals bisect each other at right angles\" fits.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "In the grid, each letter stands for a shape: S = Square, R = Rhombus, K = Kite, T = Trapezium, P = Parallelogram.\n\nHow many pairs of letters that are next to each other (in a row or a column) BOTH stand for shapes whose diagonals bisect each other?",
      fig: letters4(["SKP", "RTS", "PRK", "SPT"]),
      options: ["7", "6", "8", "5"], answer: 0,
      solution: "The diagonals bisect each other in a square, a rhombus and a parallelogram (S, R, P), but not in a kite or a trapezium (K, T).\n" +
        "Pairs in rows:\n- Row 1: S-K ✗, K-P ✗\n- Row 2: R-T ✗, T-S ✗\n- Row 3: P-R ✓, R-K ✗\n- Row 4: S-P ✓, P-T ✗\n" +
        "Pairs in columns:\n- Column 1: S-R ✓, R-P ✓, P-S ✓\n- Column 2: K-T ✗, T-R ✗, R-P ✓\n- Column 3: P-S ✓, S-K ✗, K-T ✗\n" +
        "Total = 2 + 5 = 7 pairs",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Set = (each angle of a square, the angle at which the diagonals of a kite meet, the angle between the hour and minute hands at 3:00)\n\nWhich option does NOT belong to this set?",
      options: ["Each exterior angle of a regular hexagon", "Sum of the two acute angles of a right-angled triangle", "Each angle where the diagonals of a rhombus meet", "Half of a straight angle"], answer: 0,
      solution: "Every element of the set is 90°:\n- Each angle of a square = 90°\n- The diagonals of a kite meet at 90°\n- At 3:00 the hands make 90°\n" +
        "Check the options:\n- Exterior angle of a regular hexagon = 360° ÷ 6 = 60° ✗\n- Two acute angles of a right triangle add up to 180° − 90° = 90° ✓\n- The diagonals of a rhombus meet at 90° ✓\n- Half of a straight angle = 180° ÷ 2 = 90° ✓\nSo, the exterior angle of a regular hexagon does not belong.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Two identical copies of a shape are joined along one full side (they may be turned or flipped, but must not overlap).\n\nFor which shape can the result NEVER be a quadrilateral?",
      options: ["Regular hexagon", "Scalene triangle", "Trapezium", "Rectangle"], answer: 0,
      solution: "- Scalene triangle: turn one copy around and join along any side → a parallelogram ✓\n- Trapezium: turn one copy around and join along a slanted side → the parallel sides line up, making a parallelogram ✓\n- Rectangle: join along any side → a bigger rectangle ✓\n" +
        "- Regular hexagon: each has 6 sides. Joining along one side leaves 5 + 5 = 10 sides; no two outer sides line up into one straight side, so the shape has 10 sides ✗\nSo, two regular hexagons can never form a quadrilateral.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Sheet A is a transparent rectangle with two vertical lines drawn on it. Sheet B is a transparent right-angled triangle of the same length and height. Sheet B is placed exactly on sheet A so that its two shorter sides lie on the bottom and right edges of the rectangle.\n\nHow many quadrilaterals can be seen in the final figure?",
      fig: row([lab(lines4([...RECT(0, 0, 4, 2), [1, 0, 1, 2], [3, 0, 3, 2]], 4, 2, 40), "Sheet A"), lab(lines4([[0, 0, 4, 0], [4, 0, 4, 2], [4, 2, 0, 0]], 4, 2, 40), "Sheet B")], 24),
      options: ["12", "6", "9", "10"], answer: 0,
      solution: "In the final figure, the triangle adds the diagonal from the bottom-left corner to the top-right corner.\n" +
        "Step 1: Rectangles from the 4 vertical lines (2 edges + 2 drawn lines) and the top and bottom edges: 3 + 2 + 1 = 6.\n" +
        "Step 2: Quadrilaterals with part of the diagonal as a side. The diagonal crosses both drawn lines, so it cuts each of the three strips into an upper and a lower part.\n- Above the diagonal: left strip, middle strip, left + middle strips → 3 (the right strip's upper part is a triangle)\n- Below the diagonal: right strip, middle strip, middle + right strips → 3 (the left strip's lower part is a triangle)\n" +
        "Total = 6 + 6 = 12 quadrilaterals",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A quadrilateral has diagonals that are EQUAL and BISECT each other, but they are NOT perpendicular.\n\nWhich of the following MUST be true?",
      options: ["Every angle is 90°", "All four sides are equal", "It has 4 lines of symmetry", "Only one pair of sides is parallel"], answer: 0,
      solution: "- Diagonals that bisect each other → the shape is a parallelogram.\n- A parallelogram with equal diagonals is a rectangle, so every angle is 90° ✓\n" +
        "- The diagonals are not perpendicular, so it is NOT a square. Its sides are not all equal ✗, and it has only 2 lines of symmetry, not 4 ✗\n- A rectangle has two pairs of parallel sides ✗\nSo, every angle must be 90°.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Each interior angle of a regular polygon is 156°.\n\nHow many sides does the polygon have?",
      options: ["15", "12", "18", "10"], answer: 0,
      solution: "Each exterior angle = 180° − 156° = 24°.\nThe exterior angles of any polygon add up to 360°.\nNumber of sides = 360 ÷ 24 = 15",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "In a parallelogram, one angle is three times its adjacent angle.\n\nWhat is the measure of the SMALLEST angle of the parallelogram?",
      options: ["45°", "60°", "30°", "135°"], answer: 0,
      solution: "Adjacent angles of a parallelogram add up to 180°.\nx + 3x = 180 → 4x = 180 → x = 45°\nThe angles are 45°, 135°, 45° and 135°. The smallest is 45°.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Two boards X and Y have black and white circles. Clicking a circle on Board Y changes its colour (black to white, or white to black).\n\nWhat is the MINIMUM number of clicks needed to turn Board Y into the MIRROR IMAGE of Board X (mirror placed on the right side of Board X)?",
      fig: row([lab(board4(["BWWW", "WBBW", "BBWB"]), "Board X"), lab(board4(["WWBB", "WBBW", "BWBW"]), "Board Y")], 30),
      options: ["2", "6", "4", "3"], answer: 0,
      solution: "A mirror on the right flips each row from left to right.\nMirror image of Board X:\n- Row 1: B W W W → W W W B\n- Row 2: W B B W → W B B W\n- Row 3: B B W B → B W B B\n" +
        "Compare with Board Y:\n- Row 1: W W B B vs W W W B → the 3rd circle differs\n- Row 2: W B B W vs W B B W → same\n- Row 3: B W B W vs B W B B → the 4th circle differs\n" +
        "Only 2 circles are different, so 2 clicks are enough. (Copying Board X without mirroring would need 6 clicks.)",
    },
  ],
};
