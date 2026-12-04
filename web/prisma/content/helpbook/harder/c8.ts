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

const set5 = (items: [number, boolean][]) => svg(items.length * 46 + 16, 62, `<rect x="2" y="2" width="${items.length * 46 + 12}" height="58" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>` + items.map(([n, b], i) => `<circle cx="${31 + i * 46}" cy="31" r="18" fill="${b ? INK : "#fff"}" stroke="${INK}" stroke-width="2"/>` + (b ? txt(31 + i * 46, 36, n).replace(`fill="${INK}"`, 'fill="#fff"') : txt(31 + i * 46, 36, n))).join(""));
const mul5 = (rows: string[]) => svg(150, 112, rows.map((r, i) => [...r].map((ch, j) => txt(30 + j * 28, 24 + i * 34 + (i === 2 ? 6 : 0), ch, 'font-size="20"')).join("")).join("") + `<line x1="10" y1="78" x2="140" y2="78" stroke="${INK}" stroke-width="2.5"/>`);

const shapes7 = (seq: string) => svg(Math.min(seq.length, 9) * 40 + 16, Math.ceil(seq.length / 9) * 40 + 16, [...seq].map((k, i) => { const x = 28 + (i % 9) * 40, y = 28 + Math.floor(i / 9) * 40; return k === "c" ? `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` : k === "s" ? `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="${INK}"/>` : `<polygon points="${x},${y - 14} ${x + 14},${y + 12} ${x - 14},${y + 12}" fill="#9ca3af" stroke="${INK}" stroke-width="2"/>`; }).join(""));

export const C8: Record<number, HQ[]> = {
  1: [
    {
      for: 1, skill: "PATTERN",
      stem: "All the terms below follow the same theme.\n(2, 3) → 35\n(1, 4) → 65\n(3, 5) → 152\n(A, B) → 559, where A and B are single-digit numbers and A < B\n\nWhat is the value of A + B?",
      options: ["12", "14", "15", "13"], answer: 3,
      solution: "Find the rule: the number after the arrow is the sum of the CUBES of the two numbers.\n- 2³ + 3³ = 8 + 27 = 35 ✓\n- 1³ + 4³ = 1 + 64 = 65 ✓\n- 3³ + 5³ = 27 + 125 = 152 ✓\n" +
        "So, A³ + B³ = 559. Try subtracting cubes from 559:\n- 559 − 1 = 558, 559 − 8 = 551, 559 − 27 = 532, 559 − 64 = 495, 559 − 125 = 434 → none is a cube\n- 559 − 216 = 343 = 7³ ✓\nSo, A = 6 and B = 7. A + B = 13",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "Sam writes a list of natural numbers. The list contains FOUR perfect cubes and FOUR perfect squares. No number in the list has more than three digits.\n\nWhat is the MINIMUM number of distinct numbers he must have written?",
      options: ["6", "4", "5", "8"], answer: 2,
      solution: "To use as few numbers as possible, use numbers that are BOTH perfect squares and perfect cubes.\nSuch a number is a sixth power: 1⁶ = 1, 2⁶ = 64, 3⁶ = 729 (4⁶ = 4096 has four digits).\n" +
        "- 1, 64 and 729 count as 3 squares and 3 cubes.\n- One more cube (for example 8) and one more square (for example 4) are needed. They cannot be the same number, because no other number up to 999 is both.\n" +
        "Minimum = 3 + 1 + 1 = 5 numbers (for example 1, 4, 8, 64, 729).",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "AB is a two-digit number (A is the tens digit and B is the ones digit). Its cube is a 5-digit number whose ones digit is C, such that A < C < B.\n\nHow many different values can C have?",
      options: ["0", "1", "2", "3"], answer: 1,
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
      options: ["532", "528", "470", "530"], answer: 3,
      solution: "Work out the brackets first.\n- 3 ▲ 2 = 3³ − 2² = 27 − 4 = 23\n- 2 ▲ 3 = 2³ − 3² = 8 − 9 = −1\n" +
        "Now 23 ◆ (−1) = 23² + (−1)² = 529 + 1 = 530\n(The square of −1 is +1, not −1.)",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "WXYZ is a 4-digit number that is the square of a multiple of 7.\n\nWhat is the HIGHEST possible remainder when WXYZ is divided by 100?",
      options: ["81", "69", "96", "64"], answer: 0,
      solution: "4-digit squares come from 32 to 99. The multiples of 7 in this range are 35, 42, 49, 56, 63, 70, 77, 84, 91 and 98.\n" +
        "The remainder on dividing by 100 is the number formed by the last two digits:\n- 35² = 1225 → 25, 42² = 1764 → 64, 49² = 2401 → 1\n- 56² = 3136 → 36, 63² = 3969 → 69, 70² = 4900 → 0\n- 77² = 5929 → 29, 84² = 7056 → 56, 91² = 8281 → 81, 98² = 9604 → 4\n" +
        "The highest remainder is 81.",
    },
    {
      for: 7, skill: "PATTERN",
      stem: "A teacher wrote this pattern on the board:\n2³ − 1³ = 1 + 6 × (1)\n3³ − 2³ = 1 + 6 × (1 + 2)\n4³ − 3³ = 1 + 6 × (1 + 2 + 3)\n\nUsing the same pattern, what is the value of 21³ − 20³?",
      options: ["1241", "1281", "1261", "1361"], answer: 2,
      solution: "Check the pattern: 4³ − 3³ = 64 − 27 = 37, and 1 + 6 × 6 = 37 ✓\nFor 21³ − 20³, the bracket goes from 1 to 20:\n1 + 2 + … + 20 = 20 × 21 ÷ 2 = 210\n" +
        "21³ − 20³ = 1 + 6 × 210 = 1 + 1260 = 1261\nCheck: 9261 − 8000 = 1261 ✓",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "How many perfect squares from 1 to 1000 are multiples of 6?",
      options: ["4", "5", "6", "10"], answer: 1,
      solution: "If a perfect square n × n is a multiple of 6, it is a multiple of 2 and of 3. Then n itself must be a multiple of 2 and of 3 (a prime that divides n × n also divides n). So, n is a multiple of 6.\n" +
        "Squares of multiples of 6 up to 1000:\n6² = 36, 12² = 144, 18² = 324, 24² = 576, 30² = 900 (36² = 1296 is too big)\nSo, there are 5 such squares.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "A number machine takes an input n, cubes it, adds n, and then divides the result by n.\nFor example: 2 → (8 + 2) ÷ 2 = 5\nThree inputs A, B and C give the outputs 26, 65 and 145.\n\nWhat is A + B + C?",
      options: ["24", "23", "25", "27"], answer: 2,
      solution: "The machine does (n³ + n) ÷ n = n² + 1.\nCheck: 2 → 4 + 1 = 5 ✓\n" +
        "- n² + 1 = 26 → n² = 25 → A = 5\n- n² + 1 = 65 → n² = 64 → B = 8\n- n² + 1 = 145 → n² = 144 → C = 12\nA + B + C = 5 + 8 + 12 = 25",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "What will come in place of \"?\"\n8, 27, 125, 343, 1331, ?",
      options: ["1728", "2744", "2401", "2197"], answer: 3,
      solution: "The terms are cubes: 8 = 2³, 27 = 3³, 125 = 5³, 343 = 7³, 1331 = 11³.\nThe numbers 2, 3, 5, 7, 11 are the prime numbers in order. The next prime is 13.\n13³ = 13 × 13 × 13 = 169 × 13 = 2197",
    },
    {
      for: "extra", skill: "ABSTRACT",
      stem: "Which of the following can be the LAST TWO digits of a perfect square?",
      options: ["66", "44", "54", "77"], answer: 1,
      solution: "- 44: 12² = 144 and 38² = 1444 end in 44 ✓\n- A square ending in 4 always has an EVEN tens digit (…04, 24, 44, 64, 84). So, 54 is not possible ✗\n- A square ending in 6 always has an ODD tens digit (…16, 36, 56, 76, 96). So, 66 is not possible ✗\n- 77: no square ends in 7 at all (squares end in 0, 1, 4, 5, 6 or 9) ✗\nSo, 44 can be the last two digits.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "A 4 × 4 × 4 cube is painted red on all its faces. It is then cut into 64 small cubes of the same size.\n\nHow many small cubes have EXACTLY two red faces?",
      options: ["24", "32", "8", "16"], answer: 0,
      solution: "A small cube has exactly two red faces when it lies on an edge of the big cube but not at a corner.\n- A cube has 12 edges.\n- Each edge has 4 small cubes; the 2 at the ends are corner cubes (3 red faces).\n- So, each edge has 4 − 2 = 2 cubes with exactly two red faces.\nTotal = 12 × 2 = 24",
    },
  ],
  2: [
    {
      for: 1, skill: "ALGORITHMIC",
      stem: "Seven terms are written in exponential form, from left to right:\n2⁹, 3⁶, 5⁴, 7³, 2¹¹, 6⁴, 4⁶\nThe terms are rearranged in ASCENDING order of their values, from left to right.\n\nHow many terms stay in the SAME position as before?",
      options: ["1", "3", "2", "0"], answer: 2,
      solution: "Find the value of each term:\n- 2⁹ = 512, 3⁶ = 729, 5⁴ = 625, 7³ = 343\n- 2¹¹ = 2048, 6⁴ = 1296, 4⁶ = 4096\n" +
        "Ascending order: 7³ (343), 2⁹ (512), 5⁴ (625), 3⁶ (729), 6⁴ (1296), 2¹¹ (2048), 4⁶ (4096)\n" +
        "Compare position by position with the original order 2⁹, 3⁶, 5⁴, 7³, 2¹¹, 6⁴, 4⁶:\n- 3rd position: 5⁴ in both ✓\n- 7th position: 4⁶ in both ✓\n- All other positions have changed.\nSo, 2 terms stay in the same position.",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "What will come in place of \"?\" in the series?\n5, 13, 35, 97, ?",
      options: ["259", "291", "243", "275"], answer: 3,
      solution: "Each term is the sum of a power of 3 and a power of 2 with the same exponent:\n- 3¹ + 2¹ = 3 + 2 = 5\n- 3² + 2² = 9 + 4 = 13\n- 3³ + 2³ = 27 + 8 = 35\n- 3⁴ + 2⁴ = 81 + 16 = 97\n" +
        "Next: 3⁵ + 2⁵ = 243 + 32 = 275",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "A team is to be formed from 7 students: A, B, C, D, E, F and G, where:\n- Exactly one of A and B must be in the team\n- C and D must either both be in the team or both be out\n- E and F must either both be in the team or both be out\n- G can be in the team only if C is in the team\n- The team must have AT LEAST 4 members\n\nHow many different teams are possible?",
      options: ["5", "6", "4", "8"], answer: 1,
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
      options: ["13", "12", "10", "11"], answer: 1,
      solution: "List them by type, and do not count any number twice.\n- Squares: 4, 9, 16, 25, 36, 49, 64, 81, 100 → 9\n- Cubes: 8, 27, 64 → 8 and 27 are new (64 is already counted)\n" +
        "- Fifth powers: 32 → new\n- Fourth and sixth powers (16, 81, 64) are already squares, and 2⁷ = 128 is too big\n" +
        "Total = 9 + 2 + 1 = 12 (1 is not counted, because 1 = 1ᵇ needs a base greater than 1).",
    },
    {
      for: 6, skill: "DECOMPOSITION",
      stem: "A bag can carry a load of at most 30 units. The load and points of each book are shown in the table. For every Atlas put in the bag, at least one Novel must also be put in. There are only 3 Science books, but many Novels and Atlases.\n\nWhat is the MAXIMUM number of points that can be earned?",
      fig: dataTable([["Book", "Load (units)", "Points"], ["Novel", "3", "8"], ["Science", "5", "15"], ["Atlas", "7", "22"]]),
      options: ["88", "85", "84", "90"], answer: 3,
      solution: "Compare points per unit of load:\n- Science: 15 ÷ 5 = 3 points per unit\n- Atlas with its Novel: (22 + 8) ÷ (7 + 3) = 30 ÷ 10 = 3 points per unit\n- Novel alone: 8 ÷ 3 ≈ 2.67 points per unit (less)\n" +
        "An Atlas can never be taken without a Novel, so no choice earns more than 3 points per unit. With 30 units, the maximum is 30 × 3 = 90 points, if the bag is filled exactly.\n" +
        "This is possible: 2 Atlas + 2 Novels (20 units, 60 points) + 2 Science (10 units, 30 points) = 30 units and 90 points ✓\nSo, the maximum is 90 points.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Riya has 3 shirts (one of them is red), 4 trousers (one of them is blue) and 2 pairs of shoes. She never wears the red shirt with the blue trousers.\n\nHow many different outfits (shirt, trousers and shoes) can she make?",
      options: ["22", "18", "24", "20"], answer: 0,
      solution: "Without any rule: 3 × 4 × 2 = 24 outfits.\nOutfits with the red shirt AND the blue trousers: 1 × 1 × 2 = 2 (one for each pair of shoes).\nAllowed outfits = 24 − 2 = 22",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Sam has ₹6000 in coins:\n- The number of ₹1 coins is a power of 10\n- The number of ₹2 coins is a power of 5\n- The number of ₹5 coins is a power of 2\n- The rest of the money is in ₹10 coins\nThe money in ₹1 coins, in ₹2 coins and in ₹5 coins is each at least ₹500.\n\nWhat is the MAXIMUM possible number of coins Sam has?",
      options: ["2128", "2064", "2256", "2156"], answer: 2,
      solution: "- ₹1 coins: a power of 10 worth at least ₹500 → 1000 coins (₹1000). 10000 coins would be too much.\n- ₹2 coins: 5ⁿ coins worth at least ₹500 → 5ⁿ ≥ 250 → 625 coins (₹1250). 3125 coins would be ₹6250, too much.\n" +
        "- ₹5 coins: 2ⁿ coins worth at least ₹500 → 2ⁿ ≥ 100 → 128, 256 or 512 coins. 1024 coins would be ₹5120, and 1000 + 1250 + 5120 > 6000 ✗\n" +
        "Each ₹5 coin replaces half of a ₹10 coin, so more ₹5 coins give more coins in all. Take 512 coins (₹2560).\n" +
        "Money left = 6000 − 1000 − 1250 − 2560 = ₹1190 → 119 coins of ₹10\nTotal coins = 1000 + 625 + 512 + 119 = 2256",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "Look at the last digits of the powers of 7:\n7¹ = 7, 7² = 49, 7³ = 343, 7⁴ = 2401, 7⁵ = 16807, …\n\nWhat is the LAST digit of 7²⁰²⁶?",
      options: ["3", "7", "1", "9"], answer: 3,
      solution: "The last digits repeat in a cycle of 4: 7, 9, 3, 1, 7, 9, 3, 1, …\nDivide the power by 4: 2026 = 4 × 506 + 2. The remainder is 2.\n" +
        "Remainder 1 → 7, remainder 2 → 9, remainder 3 → 3, remainder 0 → 1\nSo, the last digit of 7²⁰²⁶ is 9.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "Which of the following numbers is the LARGEST?",
      options: ["2¹⁰⁰", "7³⁰", "3⁶⁰", "5⁴⁰"], answer: 0,
      solution: "Write every number as a power with the same exponent, 10:\n- 2¹⁰⁰ = (2¹⁰)¹⁰ = 1024¹⁰\n- 3⁶⁰ = (3⁶)¹⁰ = 729¹⁰\n- 5⁴⁰ = (5⁴)¹⁰ = 625¹⁰\n- 7³⁰ = (7³)¹⁰ = 343¹⁰\n" +
        "With the same exponent, the larger base gives the larger number. 1024 is the largest base.\nSo, 2¹⁰⁰ is the largest.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "How many zeros are there at the end of the number 2¹⁵ × 5¹² × 3²?",
      options: ["15", "27", "12", "14"], answer: 2,
      solution: "Each zero at the end comes from one 2 × 5 = 10.\nThere are 12 fives and 15 twos, so we can make only 12 pairs:\n2¹⁵ × 5¹² × 3² = 10¹² × 2³ × 3² = 72 × 10¹²\n72 does not end in 0, so the number ends with exactly 12 zeros.",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "What is the value of (2⁵ × 4³) ÷ 8³?",
      options: ["2", "4", "8", "16"], answer: 1,
      solution: "Write everything as a power of 2:\n- 4³ = (2²)³ = 2⁶\n- 8³ = (2³)³ = 2⁹\n(2⁵ × 2⁶) ÷ 2⁹ = 2¹¹ ÷ 2⁹ = 2² = 4",
    },
  ],
  3: [
    {
      for: 1, skill: "DECOMPOSITION",
      stem: "Binary pipes come in lengths of 1, 2, 4, 8, 16, 32, 64 and 128 inches, and at most ONE pipe of each length can be used.\n\nHow many pipes are needed to measure a height of exactly 183 inches?",
      options: ["6", "8", "5", "7"], answer: 0,
      solution: "Take the largest pipe that fits each time:\n- 183 − 128 = 55\n- 55 − 32 = 23 (64 is too long)\n- 23 − 16 = 7\n- 7 − 4 = 3 (8 is too long)\n- 3 − 2 = 1\n- 1 − 1 = 0\n" +
        "Pipes used: 128, 32, 16, 4, 2 and 1 → 6 pipes\nIn binary, 183 = 10110111, which has six 1s.",
    },
    {
      for: 2, skill: "DECOMPOSITION",
      stem: "What is (101101)₂ + (10011)₂, written in binary?",
      options: ["(111111)₂", "(1100000)₂", "(1000010)₂", "(1000000)₂"], answer: 3,
      solution: "Change both numbers to decimal:\n- (101101)₂ = 32 + 8 + 4 + 1 = 45\n- (10011)₂ = 16 + 2 + 1 = 19\n" +
        "45 + 19 = 64 = 2⁶\n64 in binary is a 1 followed by six 0s: (1000000)₂",
    },
    {
      for: 3, skill: "DECOMPOSITION",
      stem: "How is 200 written in base 3 (ternary)?",
      options: ["(20112)₃", "(21102)₃", "(21012)₃", "(22102)₃"], answer: 1,
      solution: "The place values in base 3 are 81, 27, 9, 3 and 1.\n- 200 ÷ 81 = 2, remainder 38\n- 38 ÷ 27 = 1, remainder 11\n- 11 ÷ 9 = 1, remainder 2\n- 2 ÷ 3 = 0, remainder 2\n- 2 ÷ 1 = 2\n" +
        "So, 200 = (21102)₃\nCheck: 2 × 81 + 1 × 27 + 1 × 9 + 0 × 3 + 2 × 1 = 162 + 27 + 9 + 2 = 200 ✓",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "In a certain base b, the sum 25 + 13 = 41 is correct (all three numbers are written in base b).\n\nWhat is the value of b?",
      options: ["9", "8", "7", "6"], answer: 2,
      solution: "In base b, the number 25 means 2 × b + 5, 13 means b + 3, and 41 means 4 × b + 1.\n(2b + 5) + (b + 3) = 4b + 1\n3b + 8 = 4b + 1\nb = 7\n" +
        "Check in base 7: 5 + 3 = 8 = 1 seven and 1, so write 1 and carry 1; 2 + 1 + 1 = 4 → 41 ✓",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "Find the two missing terms in the sequence, in order from left to right.\nXII, IX, XIV, VII, XVI, V, ____, ____",
      options: ["XVII, IV", "XVIII, III", "XVIII, IV", "XIIX, III"], answer: 1,
      solution: "Change the Roman numerals to numbers: 12, 9, 14, 7, 16, 5, ?, ?\nThere are two series, taking turns:\n- 1st, 3rd, 5th terms: 12, 14, 16 → +2 each time → next 18\n- 2nd, 4th, 6th terms: 9, 7, 5 → −2 each time → next 3\n" +
        "18 = XVIII and 3 = III. (XIIX is not a correct way to write 18.)",
    },
    {
      for: 6, skill: "PATTERN",
      stem: "Which of the following Roman numerals has the LARGEST value?",
      options: ["MCMXL", "MDCCCXCIX", "MCMIV", "MCMXXXIX"], answer: 0,
      solution: "Change each to a number:\n- MCMXL = 1000 + 900 + 40 = 1940\n- MCMIV = 1000 + 900 + 4 = 1904\n- MDCCCXCIX = 1000 + 500 + 300 + 90 + 9 = 1899\n- MCMXXXIX = 1000 + 900 + 30 + 9 = 1939\n" +
        "The largest is MCMXL = 1940. (A longer Roman numeral is not always larger.)",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "An abacus shows the number 4,07,352 using beads on six poles (lakhs, ten thousands, thousands, hundreds, tens, ones). Exactly ONE bead is moved from one pole to another pole.\n\nWhat is the difference between the LARGEST and the SMALLEST numbers that can be shown after the move?",
      options: ["1,90,998", "2,00,000", "1,99,998", "1,99,999"], answer: 2,
      solution: "Largest: add the bead to the pole with the highest place value (lakhs) and take it from the pole with the lowest place value that has a bead (ones).\n4 → 5 lakhs and 2 → 1 ones: 5,07,351\n" +
        "Smallest: take the bead from the lakhs pole and add it to the ones pole.\n4 → 3 lakhs and 2 → 3 ones: 3,07,353\n" +
        "Difference = 5,07,351 − 3,07,353 = 1,99,998",
    },
    {
      for: 8, skill: "ALGORITHMIC",
      stem: "Two 2-digit numbers, 52 and 37, are shown by balls on four poles: tens and ones of the first number, and tens and ones of the second number. You must move EXACTLY ONE ball from one pole to any other pole.\n\nWhat is the MINIMUM possible difference between the two numbers after the move?",
      options: ["5", "6", "3", "4"], answer: 3,
      solution: "The difference now is 52 − 37 = 15. To bring the numbers closer, move a ball from the first number to the second.\n" +
        "- Tens of 52 → tens of 37: 42 and 47 → 5\n- Tens of 52 → ones of 37: 42 and 38 → 4\n- Ones of 52 → tens of 37: 51 and 47 → 4\n- Ones of 52 → ones of 37: 51 and 38 → 13\n- Tens of 52 → ones of 52: 43 and 37 → 6\n" +
        "Moves that take balls from 37 (or move a ball inside 37) make the difference larger: for example 52 and 46 → 6, 53 and 36 → 17.\nThe minimum difference is 4.",
    },
    {
      for: 9, skill: "PATTERN",
      stem: "In base 5, only the digits 0, 1, 2, 3 and 4 are used.\n\nHow many 3-digit numbers in base 5 have their digits in STRICTLY INCREASING order from left to right?",
      options: ["6", "4", "10", "5"], answer: 1,
      solution: "In increasing order, the smallest digit comes first. A number cannot start with 0, so 0 cannot be used at all.\n" +
        "Choose 3 different digits from 1, 2, 3, 4 and write them in increasing order:\n123, 124, 134, 234\nSo, there are 4 such numbers.",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "Five blocks are in a row as shown. They must be arranged in ascending order (1, 2, 3, 4, 5) from left to right. In one move, you may swap only two blocks that are NEXT to each other.\n\nWhat is the MINIMUM number of swaps required?",
      fig: row([4, 1, 3, 5, 2].map((n) => sq(n)), 6),
      options: ["3", "4", "5", "6"], answer: 2,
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
      options: ["10", "8", "15", "9"], answer: 3,
      solution: "- 4 digits in binary: from (1000)₂ = 8 to (1111)₂ = 15\n- 3 digits in base 3: from (100)₃ = 9 to (222)₃ = 26\n" +
        "Numbers in both ranges: 9 to 15. The smallest is 9.\nCheck: 9 = (1001)₂ and 9 = (100)₃ ✓ (8 = (22)₃ has only 2 digits in base 3.)",
    },
  ],
  4: [
    {
      for: 1, skill: "ABSTRACT",
      stem: "Raj coloured five shapes: a trapezium, a parallelogram, a square, a kite and a rhombus (that is not a square). He used Red, Yellow, Green, Blue and Pink, one colour for each shape.\n- The Red shape has no parallel sides\n- The shape with all sides equal but no right angle is neither Yellow nor Blue\n- The shape with exactly one pair of parallel sides is Blue or Pink\n- The square is neither Green nor Yellow\n- The shape whose diagonals are equal AND perpendicular is not Blue\n\nWhich shape is coloured Blue?",
      options: ["Rhombus", "Square", "Trapezium", "Parallelogram"], answer: 2,
      solution: "- No parallel sides → the kite. So, the kite is Red.\n- All sides equal, no right angle → the rhombus. It is Green or Pink.\n- Exactly one pair of parallel sides → the trapezium. It is Blue or Pink.\n- The square is Blue or Pink (not Green or Yellow, and Red is taken).\n" +
        "The trapezium and the square take Blue and Pink between them. So, the rhombus is Green, and the parallelogram gets the last colour, Yellow.\n" +
        "- Diagonals equal and perpendicular → the square. It is not Blue, so the square is Pink.\nSo, the trapezium is Blue.",
    },
    {
      for: 2, skill: "ABSTRACT",
      stem: "A rectangle is divided by its two mid-lines (one vertical, one horizontal), and one diagonal is drawn from the top-left corner to the bottom-right corner.\n\nHow many quadrilaterals are there in the figure?",
      fig: lines4([...RECT(0, 0, 4, 2), [2, 0, 2, 2], [0, 1, 4, 1], [0, 2, 4, 0]], 4, 2),
      options: ["9", "11", "15", "13"], answer: 3,
      solution: "The diagonal passes through the centre, where the two mid-lines cross.\nStep 1: Rectangles made by the mid-lines alone. There are 3 vertical lines and 3 horizontal lines: 3 × 3 = 9 rectangles (4 small, 2 + 2 halves, 1 whole).\n" +
        "Step 2: Quadrilaterals that use part of the diagonal as a side. The diagonal cuts the top-left and bottom-right small rectangles into triangles. Each of these quadrilaterals is one whole small rectangle joined to one such triangle:\n- Bottom-left rectangle + the triangle below the diagonal in the bottom-right rectangle (the bottom half below the diagonal)\n- Bottom-left rectangle + the triangle below the diagonal in the top-left rectangle (the left half below the diagonal)\n- Top-right rectangle + the triangle above the diagonal in the top-left rectangle (the top half above the diagonal)\n- Top-right rectangle + the triangle above the diagonal in the bottom-right rectangle (the right half above the diagonal)\n→ 4 more\n" +
        "Total = 9 + 4 = 13 quadrilaterals",
    },
    {
      for: 3, skill: "ABSTRACT",
      stem: "How many rectangles are there in the figure below?\nNote: Count all squares as rectangles too.",
      fig: lines4([...RECT(0, 0, 3, 3), [1, 0, 1, 3], [0, 1, 3, 1], [2, 1, 2, 3], [1, 2, 3, 2]], 3, 3),
      options: ["18", "19", "16", "21"], answer: 1,
      solution: "Look at the figure in three parts. The top-right part is a 2 × 2 block of four small squares; the bottom row and the left column are not cut as finely.\n" +
        "- Inside the 2 × 2 block: 4 small squares + 4 rectangles of two squares + 1 big square = 9\n" +
        "- Rectangles that use the LEFT column: with the bottom row → bottom-left square, the whole bottom row; with the top two rows → left column piece, left column + one column of the block, left column + the whole block; with all three rows → the left column, the whole figure = 7\n" +
        "- Rectangles that start in the bottom row but not in the left column: the bottom piece on the right, the bottom piece with the middle row on the right, and the bottom piece with both upper rows on the right = 3\n" +
        "Total = 9 + 7 + 3 = 19 rectangles",
    },
    {
      for: 4, skill: "DECOMPOSITION",
      stem: "In quadrilateral ABCD:\n- ∠A = ∠C\n- ∠B is 30° less than twice ∠A\n- ∠D = 90°\n\nWhat is the measure of ∠B?",
      options: ["120°", "90°", "105°", "75°"], answer: 0,
      solution: "The angles of a quadrilateral add up to 360°.\nLet ∠A = ∠C = x. Then ∠B = 2x − 30.\nx + (2x − 30) + x + 90 = 360\n4x + 60 = 360\n4x = 300 → x = 75°\n∠B = 2 × 75 − 30 = 120°\nCheck: 75 + 120 + 75 + 90 = 360 ✓",
    },
    {
      for: 5, skill: "ABSTRACT",
      stem: "Which property is ALWAYS true for a rhombus, but NOT always true for a rectangle and NOT always true for a kite?",
      options: ["The diagonals are perpendicular", "The diagonals bisect each other", "The diagonals bisect each other at right angles", "Opposite angles are equal"], answer: 2,
      solution: "Check each property for the three shapes.\n- Diagonals perpendicular: rhombus ✓, kite ✓ → also true for a kite ✗\n- Diagonals bisect each other: rhombus ✓, rectangle ✓ → also true for a rectangle ✗\n" +
        "- Opposite angles equal: rhombus ✓, rectangle ✓ → also true for a rectangle ✗\n- Diagonals bisect each other at right angles: rhombus ✓. A rectangle's diagonals are not perpendicular (unless it is a square), and in a kite only one diagonal is cut in half ✓\n" +
        "So, only \"the diagonals bisect each other at right angles\" fits.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "In the grid, each letter stands for a shape: S = Square, R = Rhombus, K = Kite, T = Trapezium, P = Parallelogram.\n\nHow many pairs of letters that are next to each other (in a row or a column) BOTH stand for shapes whose diagonals bisect each other?",
      fig: letters4(["SKP", "RTS", "PRK", "SPT"]),
      options: ["8", "7", "6", "5"], answer: 1,
      solution: "The diagonals bisect each other in a square, a rhombus and a parallelogram (S, R, P), but not in a kite or a trapezium (K, T).\n" +
        "Pairs in rows:\n- Row 1: S-K ✗, K-P ✗\n- Row 2: R-T ✗, T-S ✗\n- Row 3: P-R ✓, R-K ✗\n- Row 4: S-P ✓, P-T ✗\n" +
        "Pairs in columns:\n- Column 1: S-R ✓, R-P ✓, P-S ✓\n- Column 2: K-T ✗, T-R ✗, R-P ✓\n- Column 3: P-S ✓, S-K ✗, K-T ✗\n" +
        "Total = 2 + 5 = 7 pairs",
    },
    {
      for: 7, skill: "ABSTRACT",
      stem: "Set = (each angle of a square, the angle at which the diagonals of a kite meet, the angle between the hour and minute hands at 3:00)\n\nWhich option does NOT belong to this set?",
      options: ["Each exterior angle of a regular hexagon", "Half of a straight angle", "Sum of the two acute angles of a right-angled triangle", "Each angle where the diagonals of a rhombus meet"], answer: 0,
      solution: "Every element of the set is 90°:\n- Each angle of a square = 90°\n- The diagonals of a kite meet at 90°\n- At 3:00 the hands make 90°\n" +
        "Check the options:\n- Exterior angle of a regular hexagon = 360° ÷ 6 = 60° ✗\n- Two acute angles of a right triangle add up to 180° − 90° = 90° ✓\n- The diagonals of a rhombus meet at 90° ✓\n- Half of a straight angle = 180° ÷ 2 = 90° ✓\nSo, the exterior angle of a regular hexagon does not belong.",
    },
    {
      for: 8, skill: "ABSTRACT",
      stem: "Two identical copies of a shape are joined along one full side (they may be turned or flipped, but must not overlap).\n\nFor which shape can the result NEVER be a quadrilateral?",
      options: ["Scalene triangle", "Trapezium", "Rectangle", "Regular hexagon"], answer: 3,
      solution: "- Scalene triangle: turn one copy around and join along any side → a parallelogram ✓\n- Trapezium: turn one copy around and join along a slanted side → the parallel sides line up, making a parallelogram ✓\n- Rectangle: join along any side → a bigger rectangle ✓\n" +
        "- Regular hexagon: each has 6 sides. Joining along one side leaves 5 + 5 = 10 sides; no two outer sides line up into one straight side, so the shape has 10 sides ✗\nSo, two regular hexagons can never form a quadrilateral.",
    },
    {
      for: 9, skill: "ABSTRACT",
      stem: "Sheet A is a transparent rectangle with two vertical lines drawn on it. Sheet B is a transparent right-angled triangle of the same length and height. Sheet B is placed exactly on sheet A so that its two shorter sides lie on the bottom and right edges of the rectangle.\n\nHow many quadrilaterals can be seen in the final figure?",
      fig: row([lab(lines4([...RECT(0, 0, 4, 2), [1, 0, 1, 2], [3, 0, 3, 2]], 4, 2, 40), "Sheet A"), lab(lines4([[0, 0, 4, 0], [4, 0, 4, 2], [4, 2, 0, 0]], 4, 2, 40), "Sheet B")], 24),
      options: ["12", "9", "6", "10"], answer: 0,
      solution: "In the final figure, the triangle adds the diagonal from the bottom-left corner to the top-right corner.\n" +
        "Step 1: Rectangles from the 4 vertical lines (2 edges + 2 drawn lines) and the top and bottom edges: 3 + 2 + 1 = 6.\n" +
        "Step 2: Quadrilaterals with part of the diagonal as a side. The diagonal crosses both drawn lines, so it cuts each of the three strips into an upper and a lower part.\n- Above the diagonal: left strip, middle strip, left + middle strips → 3 (the right strip's upper part is a triangle)\n- Below the diagonal: right strip, middle strip, middle + right strips → 3 (the left strip's lower part is a triangle)\n" +
        "Total = 6 + 6 = 12 quadrilaterals",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "A quadrilateral has diagonals that are EQUAL and BISECT each other, but they are NOT perpendicular.\n\nWhich of the following MUST be true?",
      options: ["Only one pair of sides is parallel", "All four sides are equal", "Every angle is 90°", "It has 4 lines of symmetry"], answer: 2,
      solution: "- Diagonals that bisect each other → the shape is a parallelogram.\n- A parallelogram with equal diagonals is a rectangle, so every angle is 90° ✓\n" +
        "- The diagonals are not perpendicular, so it is NOT a square. Its sides are not all equal ✗, and it has only 2 lines of symmetry, not 4 ✗\n- A rectangle has two pairs of parallel sides ✗\nSo, every angle must be 90°.",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "Each interior angle of a regular polygon is 156°.\n\nHow many sides does the polygon have?",
      options: ["12", "15", "18", "10"], answer: 1,
      solution: "Each exterior angle = 180° − 156° = 24°.\nThe exterior angles of any polygon add up to 360°.\nNumber of sides = 360 ÷ 24 = 15",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "In a parallelogram, one angle is three times its adjacent angle.\n\nWhat is the measure of the SMALLEST angle of the parallelogram?",
      options: ["30°", "60°", "135°", "45°"], answer: 3,
      solution: "Adjacent angles of a parallelogram add up to 180°.\nx + 3x = 180 → 4x = 180 → x = 45°\nThe angles are 45°, 135°, 45° and 135°. The smallest is 45°.",
    },
    {
      for: "P", skill: "ABSTRACT",
      stem: "Two boards X and Y have black and white circles. Clicking a circle on Board Y changes its colour (black to white, or white to black).\n\nWhat is the MINIMUM number of clicks needed to turn Board Y into the MIRROR IMAGE of Board X (mirror placed on the right side of Board X)?",
      fig: row([lab(board4(["BWWW", "WBBW", "BBWB"]), "Board X"), lab(board4(["WWBB", "WBBW", "BWBW"]), "Board Y")], 30),
      options: ["2", "3", "6", "4"], answer: 0,
      solution: "A mirror on the right flips each row from left to right.\nMirror image of Board X:\n- Row 1: B W W W → W W W B\n- Row 2: W B B W → W B B W\n- Row 3: B B W B → B W B B\n" +
        "Compare with Board Y:\n- Row 1: W W B B vs W W W B → the 3rd circle differs\n- Row 2: W B B W vs W B B W → same\n- Row 3: B W B W vs B W B B → the 4th circle differs\n" +
        "Only 2 circles are different, so 2 clicks are enough. (Copying Board X without mirroring would need 6 clicks.)",
    },
  ],
  5: [
    {
      for: 1, skill: "LOGICAL",
      stem: "A, B, C, D, E and F are six different whole numbers. The smallest of them is 12. When they are arranged in ascending order, the difference between any two consecutive numbers is 7.\n- B is the greatest number and F is the smallest\n- D is 21 more than C\n- A is less than E\n- E is an odd number\n\nWhich letter stands for a number that is divisible by 13?",
      options: ["C", "D", "A", "E"], answer: 2,
      solution: "The numbers go up by 7, starting from 12: 12, 19, 26, 33, 40, 47\n- B is the greatest → B = 47. F is the smallest → F = 12.\n- The numbers left for A, C, D and E are 19, 26, 33 and 40.\n" +
        "- D is 21 more than C. From the numbers left, the only such pair is 19 and 40 (40 − 19 = 21). So, C = 19 and D = 40.\n- A and E are 26 and 33. E is odd → E = 33, and A = 26. (Check: A = 26 is less than E = 33 ✓)\n" +
        "Now check divisibility by 13: 26 = 13 × 2. None of 12, 19, 33, 40 or 47 is a multiple of 13.\nSo, A is the number divisible by 13.",
    },
    {
      for: 2, skill: "PATTERN",
      stem: "A panel has three bulbs, A, B and C. Each bulb has one fixed divisor greater than 3. A bulb glows when the number entered is divisible by its divisor. The table shows which bulbs glowed for some numbers.\n\nWhat is the smallest number greater than 100 for which bulbs A and C glow but bulb B does NOT glow?",
      fig: dataTable([["Number entered", "42", "48", "56", "35", "72", "20"], ["Bulbs that glowed", "A, B", "A, C", "B, C", "B", "A, C", "C"]]),
      options: ["104", "108", "112", "120"], answer: 1,
      solution: "Find the divisor of each bulb from the numbers that made it glow.\n- Bulb A glows for 42, 48 and 72. Their common divisors greater than 3 are only 6. So, A's divisor is 6. (Check: A does not glow for 56, 35 or 20, and none of them is divisible by 6 ✓)\n" +
        "- Bulb B glows for 42, 56 and 35. Their common divisor greater than 3 is 7. So, B's divisor is 7.\n- Bulb C glows for 48, 56, 72 and 20. Their common divisor greater than 3 is 4. So, C's divisor is 4. (42 and 35 are not divisible by 4 ✓)\n" +
        "A and C glow → the number is divisible by both 6 and 4, that is, by 12.\nMultiples of 12 greater than 100: 108, 120, 132, …\n108 ÷ 7 is not a whole number, so B does not glow ✓\nSo, the number is 108.",
    },
    {
      for: 3, skill: "ALGORITHMIC",
      stem: "Using the digits in the box, without repeating any digit, Meena forms the largest possible 6-digit number that is divisible by 36.\n\nWhich number does she form?",
      fig: cellTable([["1", "2", "3", "4", "6", "7", "8", "9"]], 40),
      options: ["986724", "987642", "987264", "987624"], answer: 3,
      solution: "36 = 4 × 9. So, the number must be divisible by both 9 and 4.\nStep 1 (divisible by 9): The sum of the digits must be a multiple of 9.\nSum of all 8 digits = 1 + 2 + 3 + 4 + 6 + 7 + 8 + 9 = 40. We leave out 2 digits. To get a digit sum of 36, the two left-out digits must add up to 4: (1, 3).\n" +
        "(A digit sum of 27 would need the left-out digits to add up to 13, which gives a smaller number, because 9 or 8 or 7 or 6 would be left out.)\nSo, we use the digits 2, 4, 6, 7, 8, 9.\n" +
        "Step 2 (divisible by 4): The last two digits must form a multiple of 4.\nThe largest arrangement is 987642, but 42 is not a multiple of 4.\nKeep 9, 8, 7 in front and try the last three places with 2, 4, 6: 987624 → 24 is a multiple of 4 ✓\n" +
        "987642 ✗ (42 ÷ 4 is not whole). 987264 and 986724 are also divisible by 36, but both are smaller than 987624.\nSo, the number is 987624.",
    },
    {
      for: 4, skill: "LOGICAL",
      stem: "Arun picks three different two-digit numbers such that:\n- Each number is divisible by 6\n- No number is a multiple of 12\n- No number is a multiple of 9\n\nWhat is the LEAST possible sum of the three numbers?",
      options: ["138", "90", "120", "186"], answer: 0,
      solution: "Step 1: Two-digit multiples of 6: 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96\n" +
        "Step 2: Remove multiples of 12: 12, 24, 36, 48, 60, 72, 84, 96\nLeft: 18, 30, 42, 54, 66, 78, 90\n" +
        "Step 3: Remove multiples of 9: 18, 54, 90\nLeft: 30, 42, 66, 78\n" +
        "Step 4: Take the three smallest: 30 + 42 + 66 = 138\nSo, the least possible sum is 138.",
    },
    {
      for: 5, skill: "DECOMPOSITION",
      stem: "The numbers of the SET are put into boxes using these rules:\n- A multiple of 4 (but not of 6) goes to Box 1\n- A multiple of 6 (but not of 4) goes to Box 2\n- A multiple of both 4 and 6 goes ONLY to Box 3\n- Any other number is not put in any box\n\nWhat is the ratio of the number of BLACK circles in Box 3 to the number of WHITE circles in Box 2?",
      fig: set5([[8, true], [16, false], [12, true], [6, false], [18, true], [48, false], [20, true], [15, false], [24, true], [27, false], [30, true], [42, false], [36, true], [10, false], [9, true]]),
      options: ["5 : 2", "3 : 2", "3 : 1", "2 : 1"], answer: 1,
      solution: "A multiple of both 4 and 6 is a multiple of 12.\nBlack circles: 8, 12, 18, 20, 24, 30, 36, 9\n- Box 3 (multiples of 12): 12, 24, 36 → 3\n- Box 1: 8, 20\n- Box 2: 18, 30\n- No box: 9\n" +
        "White circles: 16, 6, 48, 15, 27, 42, 10\n- Box 3: 48\n- Box 1: 16\n- Box 2 (multiples of 6 but not 4): 6, 42 → 2\n- No box: 15, 27, 10\n" +
        "Black circles in Box 3 : White circles in Box 2 = 3 : 2",
    },
    {
      for: 6, skill: "ALGORITHMIC",
      stem: "Ashish and Devika choose two different numbers from 2 to 24 (both included). The two numbers are multiplied, and the product is divided by 25.\n- If the remainder is 1, Ashish wins\n- If the remainder is 0, Devika wins\n- Otherwise, the game is a draw\n\nWhat is the minimum possible sum of the two numbers for which Ashish wins?",
      options: ["26", "20", "15", "23"], answer: 2,
      solution: "Ashish wins when the product is 1 more than a multiple of 25: 26, 51, 76, 101, 126, …\nWrite each as a product of two different numbers from 2 to 24:\n- 26 = 2 × 13 → sum 15\n- 51 = 3 × 17 → sum 20\n- 76 = 4 × 19 → sum 23\n- 101 is prime ✗\n- 126 = 9 × 14 → sum 23, or 7 × 18 → sum 25\n" +
        "Could a sum below 15 work? Two numbers with a sum of 14 or less have a product of at most 7 × 7 = 49. The only product of the form 25k + 1 up to 49 is 26, whose smallest sum is 15. So, nothing smaller is possible.\nSo, the minimum sum is 15 (2 and 13).",
    },
    {
      for: 7, skill: "LOGICAL",
      stem: "The six faces of a die show the numbers 3, 6, 9, 12, 15 and 18.\n- The three multiples of 6 are on faces that meet at one corner (no two of them are opposite each other)\n- The sum of the numbers on any two opposite faces is greater than 18\n\nWhich number is on the face opposite 9?",
      options: ["12", "18", "6", "Cannot be determined"], answer: 0,
      solution: "The multiples of 6 are 6, 12 and 18. No two of them are opposite, so each one is opposite an odd number: 3, 9 or 15.\n" +
        "Now use: opposite faces add up to more than 18.\n- 3: 3 + 6 = 9 ✗, 3 + 12 = 15 ✗, 3 + 18 = 21 ✓ → 3 is opposite 18\n- 9: 9 + 6 = 15 ✗, 9 + 12 = 21 ✓ (18 is already used) → 9 is opposite 12\n- 15 is opposite the last number, 6: 15 + 6 = 21 ✓\n" +
        "So, 12 is on the face opposite 9.",
    },
    {
      for: 8, skill: "LOGICAL",
      stem: "In 2018, Kavya's age was a multiple of 8. In 2022, her age was a multiple of 6. In 2026, her age is a multiple of 5. She is less than 100 years old.\n\nWhat is Kavya's age in 2026?",
      options: ["50 years", "30 years", "60 years", "40 years"], answer: 3,
      solution: "Let her age in 2026 be A.\n- In 2018 (8 years earlier) her age was A − 8, a multiple of 8. So, A is a multiple of 8.\n- In 2022 (4 years earlier) her age was A − 4, a multiple of 6.\n- A is a multiple of 5.\n" +
        "A is a multiple of both 8 and 5, so it is a multiple of 40: 40 or 80 (less than 100).\n- A = 40: A − 4 = 36 = 6 × 6 ✓\n- A = 80: A − 4 = 76, not a multiple of 6 ✗\n" +
        "So, Kavya is 40 years old in 2026. (Check: 32 in 2018 ✓, 36 in 2022 ✓, 40 in 2026 ✓)",
    },
    {
      for: 9, skill: "LOGICAL",
      stem: "The middle number of 5 consecutive odd numbers is 7p.\n- Exactly two of the five numbers are divisible by 3\n- The smallest of the five numbers is divisible by 5\n\nWhich of these could be the value of p?",
      options: ["3", "5", "7", "9"], answer: 2,
      solution: "The five numbers are 7p − 4, 7p − 2, 7p, 7p + 2, 7p + 4. Check each option.\n" +
        "- p = 3: 17, 19, 21, 23, 25 → smallest 17 is not divisible by 5 ✗\n- p = 5: 31, 33, 35, 37, 39 → smallest 31 is not divisible by 5 ✗\n" +
        "- p = 7: 45, 47, 49, 51, 53 → smallest 45 is divisible by 5 ✓; divisible by 3: 45 and 51 → exactly two ✓\n- p = 9: 59, 61, 63, 65, 67 → smallest 59 is not divisible by 5 ✗\n" +
        "So, p could be 7.",
    },
    {
      for: 10, skill: "ALGORITHMIC",
      stem: "In the multiplication below, M, N, P and Q are four different single-digit natural numbers. MN is a two-digit number and PQN is a three-digit number.\n\nWhat is the LARGEST possible value of P + Q?",
      fig: mul5([" MN", "× N", "PQN"]),
      options: ["11", "12", "9", "13"], answer: 1,
      solution: "N × N must end in N. Squares ending in the same digit: 1 × 1 = 1, 5 × 5 = 25, 6 × 6 = 36.\n- N = 1: MN × 1 = MN, a two-digit number ✗\n" +
        "- N = 5 (M cannot be 5): 25 × 5 = 125 ✗ (Q = M), 35 × 5 = 175, 45 × 5 = 225 ✗ (2 repeats), 65 × 5 = 325, 75 × 5 = 375 ✗ (Q = M), 85 × 5 = 425, 95 × 5 = 475\n" +
        "- N = 6 (M cannot be 6): 26 × 6 = 156, 36 × 6 = 216, 46 × 6 = 276, 56 × 6 = 336 ✗ (3 repeats), 76 × 6 = 456, 86 × 6 = 516, 96 × 6 = 576\n(For M = 1 the product has only two digits.)\n" +
        "P + Q for the valid products: 175 → 8, 325 → 5, 425 → 6, 475 → 11, 156 → 6, 216 → 3, 276 → 9, 456 → 9, 516 → 6, 576 → 12\n" +
        "So, the largest value of P + Q is 12 (96 × 6 = 576).",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "5A4B6 is a five-digit number, where A and B are digits (they may be equal). The number is divisible by 72.\n\nHow many such numbers are possible?",
      options: ["4", "2", "1", "3"], answer: 3,
      solution: "72 = 8 × 9. The number must be divisible by both 8 and 9.\nStep 1 (divisible by 8): The last three digits 4B6 must be a multiple of 8.\n406, 416, 426, …, 496 → only 416, 456 and 496 are multiples of 8 → B = 1, 5 or 9\n" +
        "Step 2 (divisible by 9): 5 + A + 4 + B + 6 = 15 + A + B must be a multiple of 9.\n- B = 1: 16 + A → A = 2 → 52416\n- B = 5: 20 + A → A = 7 → 57456\n- B = 9: 24 + A → A = 3 → 53496\n" +
        "So, 3 numbers are possible.",
    },
    {
      for: "extra", skill: "PATTERN",
      stem: "A number leaves a remainder of 2 when divided by 3, by 4, by 5 and by 6. It is also divisible by 7.\n\nWhat is the smallest such number?",
      options: ["182", "242", "122", "62"], answer: 0,
      solution: "LCM of 3, 4, 5 and 6 = 60.\nSo, the number is 2 more than a multiple of 60: 62, 122, 182, 242, …\nCheck divisibility by 7:\n- 62 ÷ 7 → remainder 6 ✗\n- 122 ÷ 7 → remainder 3 ✗\n- 182 ÷ 7 = 26 ✓\nSo, the smallest such number is 182.",
    },
    {
      for: "P", skill: "LOGICAL",
      stem: "There are 13 switches in a row. 4 of them are light switches and the rest are fan switches.\n- Between any two consecutive light switches, there are AT LEAST two fan switches\n- The switches at both ends are fan switches\n- The 7th switch from the left is a fan switch\n\nWhich of these is definitely a FAN switch?",
      options: ["5th switch from the left", "4th switch from the left", "2nd switch from the right", "6th switch from the right"], answer: 1,
      solution: "Number the switches 1 to 13 from the left. Switches 1 and 13 are fans, so the lights are among 2 to 12. Four lights with at least two fans between them need at least 4 + 3 × 2 = 10 places, and there are 11 places (2 to 12). So, there is only one spare place.\n" +
        "All possible arrangements (L = light):\n- Lights at 2, 5, 8, 11\n- Lights at 2, 5, 8, 12\n- Lights at 2, 5, 9, 12\n- Lights at 2, 6, 9, 12\n- Lights at 3, 6, 9, 12\n(7 is a fan in all of these ✓)\n" +
        "- 4th from the left: never a light → definitely a fan ✓\n- 5th from the left: a light in three cases ✗\n- 2nd from the right (12th): a light in four cases ✗\n- 6th from the right (8th): a light in two cases ✗\n" +
        "So, the 4th switch from the left is definitely a fan switch.",
    },
  ],
  6: [
    {
      for: 1, skill: "PATTERN",
      stem: "Look at the numbers in the boxes.\n\nWhat will come in place of “?”",
      fig: cellTable([["1", "2", "6", "30", "210", "?"]], 52),
      options: ["2310", "2520", "1470", "1890"], answer: 0,
      solution: "Find how each number is made from the one before it.\n- 1 × 2 = 2\n- 2 × 3 = 6\n- 6 × 5 = 30\n- 30 × 7 = 210\nThe multipliers are 2, 3, 5, 7: the prime numbers in order.\nThe next prime number is 11.\n210 × 11 = 2310\nSo, 2310 comes in place of “?”.",
    },
    {
      for: 2, skill: "LOGICAL",
      stem: "On a weighing scale, the left pan holds a weight of (a + b)² and the right pan holds a weight of a² + b² + 12, where a and b are whole numbers.\n\nFor how many pairs (a, b) does the scale balance?\nNote: (2, 3) and (3, 2) are different pairs.",
      options: ["2", "1", "4", "For every pair"], answer: 2,
      solution: "Expand the left pan: (a + b)² = a² + b² + 2ab\nThe scale balances when both sides are equal:\na² + b² + 2ab = a² + b² + 12\n2ab = 12\nab = 6\n" +
        "Pairs of whole numbers with a product of 6: (1, 6), (6, 1), (2, 3), (3, 2)\n(0 does not work, because 0 × anything = 0.)\nSo, the scale balances for 4 pairs.",
    },
    {
      for: 3, skill: "GENERALISATION",
      stem: "There are 59 sets of marbles, numbered 1 to 59. Set number k has k marbles. The marbles in set 59 are sold at ₹1 each, those in set 58 at ₹2 each, those in set 57 at ₹3 each, and so on (set k is sold at ₹(60 − k) per marble).\n\nWhat is the difference between the MAXIMUM and the MINIMUM amount for which a whole set can be sold?",
      options: ["59² − 30²", "30² − 29²", "30²", "29²"], answer: 3,
      solution: "Amount for set k = k × (60 − k)\nWrite k = 30 + d. Then 60 − k = 30 − d.\nAmount = (30 + d)(30 − d) = 30² − d²\n" +
        "- Maximum: d = 0, that is, set 30 → 30² = 900\n- Minimum: d is as far from 0 as possible, that is, set 1 or set 59 (d = ±29) → 30² − 29² = 59\n" +
        "Difference = 30² − (30² − 29²) = 29²\nCheck: 900 − 59 = 841 = 29² ✓",
    },
    {
      for: 4, skill: "ALGORITHMIC",
      stem: "A merchant has (21² − 1) coins. He shares them among some children. The number of children is equal to the number of different prime factors of 210.\n- First, each child gets 5 packs of 8 coins\n- Next, ONLY IF the coins left are more than half of the original number, each child gets 3 more packs of 8 coins\n- Finally, ONLY IF the coins left are a multiple of 8, each child gets 2 more packs of 8 coins\n\nHow many coins are left with the merchant at the end?",
      options: ["184", "120", "56", "280"], answer: 1,
      solution: "Total coins = 21² − 1 = (21 − 1)(21 + 1) = 20 × 22 = 440\n210 = 2 × 3 × 5 × 7 → 4 different prime factors → 4 children\n" +
        "Step 1: Each child gets 5 × 8 = 40 coins → 4 × 40 = 160\nLeft = 440 − 160 = 280\n" +
        "Step 2: Half of 440 = 220. 280 is more than 220, so each child gets 3 × 8 = 24 more → 4 × 24 = 96\nLeft = 280 − 96 = 184\n" +
        "Step 3: 184 = 8 × 23, a multiple of 8. So, each child gets 2 × 8 = 16 more → 4 × 16 = 64\nLeft = 184 − 64 = 120\n" +
        "So, 120 coins are left.",
    },
    {
      for: 5, skill: "GENERALISATION",
      stem: "ABC is a three-digit number and CBA is the number with its digits reversed. A is greater than C.\n\nWhich statement about ABC − CBA is DEFINITELY true?",
      options: ["It is divisible by 9, but never by 11", "It is always divisible by 198", "It is always divisible by 99", "It depends on the value of B"], answer: 2,
      solution: "Write the numbers using place values.\nABC = 100A + 10B + C\nCBA = 100C + 10B + A\n" +
        "ABC − CBA = (100A + 10B + C) − (100C + 10B + A) = 99A − 99C = 99(A − C)\n" +
        "So, the difference is always a multiple of 99, and B does not matter at all.\n- Divisible by 198? Only when A − C is even. Example: 312 − 213 = 99, not divisible by 198 ✗\n- Never divisible by 11? 99 = 9 × 11, so it is always divisible by 11 ✗\n" +
        "So, ABC − CBA is always divisible by 99.",
    },
    {
      for: 6, skill: "LOGICAL",
      stem: "A, B and C are three different digits from 1 to 9 such that:\nA + (B × C) = 30\n\nHow many digits from 1 to 9 can NEVER be the value of A?",
      options: ["3", "6", "5", "4"], answer: 1,
      solution: "For each value of A, B × C = 30 − A must be a product of two different digits, both different from A.\n" +
        "- A = 1: 29 (prime) ✗\n- A = 2: 28 = 4 × 7 ✓\n- A = 3: 27 = 3 × 9, but 3 is already A ✗\n- A = 4: 26 = 2 × 13 ✗\n- A = 5: 25 = 5 × 5 ✗ (not different digits)\n" +
        "- A = 6: 24 = 3 × 8 ✓\n- A = 7: 23 (prime) ✗\n- A = 8: 22 = 2 × 11 ✗\n- A = 9: 21 = 3 × 7 ✓\n" +
        "A can be only 2, 6 or 9. So, 6 digits (1, 3, 4, 5, 7, 8) can never be A.",
    },
    {
      for: 7, skill: "DECOMPOSITION",
      stem: "Ravi multiplied two two-digit numbers using a grid. He split each number into tens and ones, but some labels are hidden.\n\nWhich multiplication did Ravi do?",
      fig: cellTable([["×", "?", "?"], ["?", "600", "150"], ["?", "80", "20"]], 56),
      options: ["24 × 35", "34 × 52", "43 × 25", "34 × 25"], answer: 3,
      solution: "Let the row labels be a (tens) and b (ones), and the column labels c (tens) and d (ones).\n" +
        "- a × c = 600 and b × c = 80 → a : b = 600 : 80 = 15 : 2\n- a × d = 150 and b × d = 20 → also 15 : 2 ✓\n" +
        "a = 7.5 × b, so b must be even, and a must be a multiple of 10. Try b = 2 → a = 15 ✗ (not a multiple of 10); b = 4 → a = 30 ✓; b = 6 → a = 45 ✗; b = 8 → a = 60, but then c = 10 and d = 2.5 ✗\n" +
        "So, a = 30, b = 4 → c = 600 ÷ 30 = 20, d = 150 ÷ 30 = 5\nThe numbers are 30 + 4 = 34 and 20 + 5 = 25.\n" +
        "Check: 34 × 25 = (30 + 4)(20 + 5) = 600 + 150 + 80 + 20 = 850 ✓",
    },
    {
      for: 8, skill: "DECOMPOSITION",
      stem: "Three painters A, B and C each paint 4 rooms on every day they work. They are scheduled to work for 60 days, starting on a Wednesday.\n- A does not work on Saturdays and Sundays\n- B does not work on every 6th day (Day 6, Day 12, Day 18, …)\n- C does not work on Sundays\n\nWhich expression gives the total number of rooms painted?",
      options: ["4 × (43 + 50 + 52)", "4 × (42 + 50 + 52)", "4 × (43 + 50 + 51)", "4 × (44 + 48 + 52)"], answer: 0,
      solution: "60 days = 8 weeks (56 days) + 4 more days. The 4 extra days are Wednesday, Thursday, Friday and Saturday.\n" +
        "- A: 8 weeks × 5 weekdays = 40, plus Wednesday, Thursday, Friday = 3 → 43 days\n- B: days off = 60 ÷ 6 = 10 → 60 − 10 = 50 days\n- C: Sundays in 60 days = 8 (one in each full week; the extra days have no Sunday) → 60 − 8 = 52 days\n" +
        "Each painter paints 4 rooms per working day.\nTotal rooms = 4 × 43 + 4 × 50 + 4 × 52 = 4 × (43 + 50 + 52) = 580",
    },
    {
      for: 9, skill: "DECOMPOSITION",
      stem: "A train runs from A to D, stopping at B and C. Every passenger buys one ticket for each part of the journey travelled (A → B, B → C, C → D). Ticket prices: A → B = ₹2, B → C = ₹3, C → D = ₹1. Everyone still on the train gets off at D.\n\nWhat is the total cost of all the tickets bought?",
      fig: dataTable([["Station", "A", "B", "C"], ["Passengers who get on", "120", "40", "30"], ["Passengers who get off", "0", "50", "60"]]),
      options: ["₹610", "₹720", "₹650", "₹590"], answer: 2,
      solution: "Count the passengers on the train for each part of the journey.\n- A → B: 120 passengers → 120 × ₹2 = ₹240\n- At B: 50 get off and 40 get on → 120 − 50 + 40 = 110\n- B → C: 110 passengers → 110 × ₹3 = ₹330\n" +
        "- At C: 60 get off and 30 get on → 110 − 60 + 30 = 80\n- C → D: 80 passengers → 80 × ₹1 = ₹80\nTotal = ₹240 + ₹330 + ₹80 = ₹650",
    },
    {
      for: 10, skill: "ABSTRACT",
      stem: "In a code, 2(pq + rs) is written as PQ_2_RS, 3(kl + mn) is written as KL_3_MN and 4(gh + ij) is written as GH_4_IJ.\n\nWhat is the code for the SIMPLIFIED form of this expression?\n(a + c)(b + d) + (a − c)(b − d) + ab + cd",
      options: ["AB_2_CD", "AB_3_CD", "AD_3_BC", "AC_3_BD"], answer: 1,
      solution: "Expand each product.\n(a + c)(b + d) = ab + ad + bc + cd\n(a − c)(b − d) = ab − ad − bc + cd\n" +
        "Add them: the terms ad and bc cancel → 2ab + 2cd\nNow add ab + cd: 2ab + 2cd + ab + cd = 3ab + 3cd = 3(ab + cd)\n" +
        "Using the code pattern, 3(ab + cd) is written as AB_3_CD.",
    },
    {
      for: "extra", skill: "GENERALISATION",
      stem: "Without multiplying directly, find the value of 1001² − 999².",
      options: ["2000", "4004", "1998", "4000"], answer: 3,
      solution: "Use the identity a² − b² = (a + b)(a − b).\n1001² − 999² = (1001 + 999)(1001 − 999) = 2000 × 2 = 4000",
    },
    {
      for: "extra", skill: "PATTERN",
      stem: "Tara notices a pattern:\n- 4 × 6 + 1 = 25 = 5²\n- 9 × 11 + 1 = 100 = 10²\n- 19 × 21 + 1 = 400 = 20²\n\nUsing the same idea, what is 47 × 53 + 9?",
      options: ["2500", "2491", "2509", "2401"], answer: 0,
      solution: "In each line, the two numbers are the same distance from a middle number:\n(n − 1)(n + 1) = n² − 1, so (n − 1)(n + 1) + 1 = n².\n" +
        "Here, 47 and 53 are each 3 away from 50:\n47 × 53 = (50 − 3)(50 + 3) = 50² − 3² = 2500 − 9 = 2491\n47 × 53 + 9 = 2491 + 9 = 2500 = 50²",
    },
  ],
  7: [
    {
      for: 1, skill: "LOGICAL",
      stem: "A basket has bananas, apples, cherries and strawberries.\n- The number of bananas is one-fourth the number of cherries and three times the number of apples\n- There are 5 more strawberries than apples\n- Every kind of fruit numbers fewer than 30, and the number of strawberries is a multiple of 7\n\nFill in the blank: For every 4 bananas, there are proportionately 16 ________.",
      options: ["Strawberries", "Apples", "Cherries", "All of the above"], answer: 2,
      solution: "Let the number of apples be A.\nBananas = 3A, Cherries = 4 × Bananas = 12A, Strawberries = A + 5\n" +
        "Cherries are fewer than 30 → 12A < 30 → A = 1 or 2\n- A = 1: Strawberries = 6, not a multiple of 7 ✗\n- A = 2: Strawberries = 7 ✓\n" +
        "So, Apples = 2, Bananas = 6, Cherries = 24, Strawberries = 7.\n4 : 16 = 1 : 4. Which fruit is in the ratio 1 : 4 with bananas?\nBananas : X = 1 : 4 → X = 6 × 4 = 24 → Cherries\n" +
        "(Bananas : Strawberries = 6 : 7 and Bananas : Apples = 6 : 2 do not match.)\nSo, the answer is Cherries.",
    },
    {
      for: 2, skill: "LOGICAL",
      stem: "A : B and C : D are two equal ratios (A : B = C : D), where A, B, C and D are DIFFERENT single-digit natural numbers.\n- A is 3 less than C\n- D is 4 times B\n\nWhat is the HIGHEST difference between any two of A, B, C and D?",
      options: ["6", "7", "5", "4"], answer: 1,
      solution: "A : B = C : D means A ÷ B = C ÷ D, so A × D = B × C.\nPut A = C − 3 and D = 4B:\n(C − 3) × 4B = B × C\n4(C − 3) = C\n4C − 12 = C\n3C = 12 → C = 4, so A = 1\n" +
        "D = 4B must be a single digit → B = 1 or 2.\n- B = 1 → D = 4, but 4 is already C and 1 is already A ✗\n- B = 2 → D = 8 ✓\n" +
        "So, A = 1, B = 2, C = 4, D = 8. Check: 1 : 2 = 4 : 8 ✓\nHighest difference = 8 − 1 = 7",
    },
    {
      for: 3, skill: "ALGORITHMIC",
      stem: "A 60-litre mixture has milk and water in the ratio 7 : 3.\n- First, some water is added so that the ratio of milk to water becomes 3 : 2\n- Then, 20 litres of this new mixture is taken out and replaced with 20 litres of water\n\nWhat is the ratio of milk to water at the end?",
      options: ["3 : 4", "3 : 2", "1 : 1", "4 : 5"], answer: 0,
      solution: "Start: Milk = 7/10 × 60 = 42 L, Water = 18 L\n" +
        "Step 1: Milk stays 42 L. For milk : water = 3 : 2, water = 42 × 2/3 = 28 L. So, 10 L of water is added. Total = 70 L.\n" +
        "Step 2: The 20 L taken out has milk and water in the ratio 3 : 2 → milk 12 L, water 8 L.\nMilk = 42 − 12 = 30 L, Water = 28 − 8 + 20 = 40 L\n" +
        "Final ratio = 30 : 40 = 3 : 4",
    },
    {
      for: 4, skill: "LOGICAL",
      stem: "Seven friends A, B, C, D, E, F and G stand in a line at positions 1 to 7 (from left to right).\n- The positions of A and C are in the ratio 1 : 3\n- E is at one of the ends\n- F is at an even-numbered position\n- B and D stand next to each other\n- The positions of G and D are in the ratio 1 : 2\n\nWhat is the position of F?",
      options: ["4", "6", "2", "Cannot be determined"], answer: 1,
      solution: "A : C = 1 : 3 → (A, C) = (1, 3) or (2, 6).\nG : D = 1 : 2 → (G, D) = (1, 2), (2, 4) or (3, 6).\n" +
        "- If A = 2 and C = 6: every choice for (G, D) uses 2 or 6, which are taken ✗\n" +
        "- So, A = 1 and C = 3. Then (G, D) = (2, 4), because 1 and 3 are taken.\n" +
        "B is next to D (position 4) → B = 5 (3 is taken).\nE is at an end → E = 7 (1 is taken).\nThe only place left is 6, and it is even ✓ → F = 6\n" +
        "Final line: A(1), G(2), C(3), D(4), B(5), F(6), E(7)\nSo, F is at position 6.",
    },
    {
      for: 5, skill: "PATTERN",
      stem: "In the picture, the ratio of circles to squares is 2 : 3.\n\nWhich ratio is in proportion to (squares + triangles) : circles?",
      fig: shapes7("sctsststttstttcsttsctcctscs"),
      options: ["21 : 9", "7 : 3", "12 : 6", "14 : 4"], answer: 3,
      solution: "Count the shapes:\n- Circles: 6\n- Squares: 9 (Check: 6 : 9 = 2 : 3 ✓)\n- Triangles: 12\n" +
        "(Squares + Triangles) : Circles = (9 + 12) : 6 = 21 : 6 = 7 : 2\nCheck the options: 14 : 4 = 7 : 2 ✓; 21 : 9 = 7 : 3 ✗; 7 : 3 ✗; 12 : 6 = 2 : 1 ✗\nSo, 14 : 4 is in proportion.",
    },
    {
      for: 6, skill: "ABSTRACT",
      stem: "The figure is a grid of 2 rows and 4 columns. Two of the small squares are shaded.\n\nWhat is the ratio of rectangles that are COMPLETELY unshaded to rectangles that are ONLY PARTLY shaded (they contain both shaded and unshaded squares)?\nNote: Count all squares as rectangles too.",
      fig: cellTable([["", "", "", ""], ["", "", "", ""]], 46, (r, c) => ((r === 0 && c === 1) || (r === 1 && c === 2) ? "#9ca3af" : "#fff")),
      options: ["1 : 2", "5 : 7", "5 : 9", "10 : 21"], answer: 2,
      solution: "Total rectangles in a 2 × 4 grid = (rows choices) × (column choices) = 3 × 10 = 30\n" +
        "Number the columns 1 to 4. The shaded squares are in column 2 of the top row and column 3 of the bottom row.\n" +
        "Completely unshaded rectangles:\n- Top row only (avoid column 2): column 1, column 3, column 4, columns 3–4 → 4\n- Bottom row only (avoid column 3): column 1, column 2, columns 1–2, column 4 → 4\n" +
        "- Both rows (avoid columns 2 and 3): column 1, column 4 → 2\nTotal = 10\n" +
        "Completely shaded rectangles: the 2 shaded squares → 2\nOnly partly shaded = 30 − 10 − 2 = 18\n" +
        "Ratio = 10 : 18 = 5 : 9",
    },
    {
      for: 7, skill: "ALGORITHMIC",
      stem: "Three children have ages in the ratio 3 : 4 : 5. Each has pocket money equal to ₹4 less than their age in years, and together they have ₹48.\n\nWhat is the MINIMUM extra money that must be added (without taking any money away) so that their amounts are in the same ratio as their ages?\nNote: All amounts are in whole rupees.",
      options: ["₹9", "₹10", "₹15", "₹12"], answer: 3,
      solution: "Let the ages be 3k, 4k and 5k.\nMoney: (3k − 4) + (4k − 4) + (5k − 4) = 48 → 12k − 12 = 48 → k = 5\n" +
        "Ages: 15, 20, 25. Money now: ₹11, ₹16, ₹21\nThe new amounts must be 3m, 4m, 5m (whole rupees, so m is a whole number), and none can be less than the money each child has now:\n" +
        "- 3m ≥ 11 → m ≥ 4 (3 × 4 = 12)\n- 4m ≥ 16 → m ≥ 4\n- 5m ≥ 21 → m ≥ 5 (5 × 4 = 20 is too little)\n" +
        "So, m = 5 → new amounts ₹15, ₹20, ₹25 → total ₹60\nExtra money = 60 − 48 = ₹12",
    },
    {
      for: 8, skill: "ALGORITHMIC",
      stem: "A digital clock shows time in 24-hour HH : MM format (HH from 00 to 23, MM from 00 to 59).\n\nFor how many times in a day is HH : MM in proportion to 1 : y, where y is a single-digit natural number (1 to 9)?\nNote: HH = 00 is not counted, because 0 : MM cannot equal 1 : y.",
      options: ["120", "89", "115", "207"], answer: 0,
      solution: "HH : MM = 1 : y means MM = y × HH. MM can be at most 59, so y × HH ≤ 59.\nCount the values of y (1 to 9) for each hour:\n" +
        "- HH = 1 to 6: y × HH ≤ 54 for all 9 values → 6 × 9 = 54\n- HH = 7: y ≤ 8 → 8\n- HH = 8: y ≤ 7 → 7\n- HH = 9: y ≤ 6 → 6\n- HH = 10, 11: y ≤ 5 → 5 + 5 = 10\n" +
        "- HH = 12 to 14: y ≤ 4 → 3 × 4 = 12\n- HH = 15 to 19: y ≤ 3 → 5 × 3 = 15\n- HH = 20 to 23: y ≤ 2 → 4 × 2 = 8\n" +
        "Total = 54 + 8 + 7 + 6 + 10 + 12 + 15 + 8 = 120",
    },
    {
      for: 9, skill: "LOGICAL",
      stem: "A fruit seller sells packs of apples and mangoes.\n- The price of one apple and one mango are in the ratio 3 : 5, and both prices are whole numbers greater than ₹10\n- Every pack is the same: apples and mangoes are in the ratio 1 : 3, and the number of apples is even\n- The seller collected ₹4320 in all\n\nWhat is the MAXIMUM possible number of packs sold?",
      options: ["40", "24", "20", "30"], answer: 3,
      solution: "Let one apple cost ₹3t and one mango ₹5t. 3t > 10 → t ≥ 4.\nLet a pack have a apples and 3a mangoes, where a is even, so a ≥ 2.\n" +
        "Cost of one pack = a × 3t + 3a × 5t = 18at\nNumber of packs × 18at = 4320 → packs × a × t = 240\n" +
        "For the most packs, a and t must be as small as possible: a = 2, t = 4\nPacks = 240 ÷ (2 × 4) = 30\n" +
        "Check: apple ₹12, mango ₹20, a pack of 2 apples and 6 mangoes costs 24 + 120 = ₹144; 30 × 144 = ₹4320 ✓",
    },
    {
      for: 10, skill: "PATTERN",
      stem: "In each row, the two numbers form a fraction (first ÷ second), which is written in its simplest form. The blocks show the simplified fraction in a fixed way.\n\nWhich blocks will come in place of “?”",
      fig: dataTable([["Numbers", "Blocks"], ["6, 9", "■■□"], ["8, 20", "■■□□□"], ["12, 16", "■■■□"], ["18, 30", "?"]]),
      options: ["■■■□□", "■■■□□□□□", "■■□□□", "■■■■■□□□"], answer: 0,
      solution: "Simplify each fraction and compare with the blocks.\n- 6/9 = 2/3 → ■■□: 2 shaded, 3 blocks in all\n- 8/20 = 2/5 → ■■□□□: 2 shaded, 5 blocks in all\n- 12/16 = 3/4 → ■■■□: 3 shaded, 4 blocks in all\n" +
        "Rule: the numerator is the number of shaded blocks, and the denominator is the TOTAL number of blocks (not the number of white blocks).\n" +
        "18/30 = 3/5 → 3 shaded blocks and 5 blocks in all → ■■■□□",
    },
    {
      for: "extra", skill: "ALGORITHMIC",
      stem: "12 identical taps fill a tank in 15 minutes. All 12 taps are opened together, and after 5 minutes, 4 of the taps are closed.\n\nHow long does it take to fill the tank in all?",
      options: ["22.5 minutes", "20 minutes", "25 minutes", "18 minutes"], answer: 1,
      solution: "The work needed = 12 taps × 15 minutes = 180 tap-minutes.\nIn the first 5 minutes: 12 × 5 = 60 tap-minutes done.\nWork left = 180 − 60 = 120 tap-minutes, now with 8 taps.\nTime = 120 ÷ 8 = 15 minutes\nTotal time = 5 + 15 = 20 minutes",
    },
    {
      for: "extra", skill: "DECOMPOSITION",
      stem: "₹840 is shared among A, B and C so that A : B = 2 : 3 and B : C = 4 : 5.\n\nHow much does C get?",
      options: ["₹300", "₹280", "₹360", "₹375"], answer: 2,
      solution: "Make B the same in both ratios. The LCM of 3 and 4 is 12.\nA : B = 2 : 3 = 8 : 12\nB : C = 4 : 5 = 12 : 15\nSo, A : B : C = 8 : 12 : 15\n" +
        "Total parts = 8 + 12 + 15 = 35\nOne part = 840 ÷ 35 = ₹24\nC = 15 × 24 = ₹360",
    },
    {
      for: "P", skill: "LOGICAL",
      stem: "Sam stacks 5 blocks one on top of another. The blocks show a circle, a triangle, a rectangle, a star and a square.\n- At least 2 blocks are below the circle block\n- At least 1 block is above the triangle block\n- The rectangle block is immediately above the star block\n- The square block is not next to the circle block\n- The square block is not at the top\n\nHow many different stacks are possible?",
      options: ["5", "4", "6", "3"], answer: 0,
      solution: "Number the places 1 (top) to 5 (bottom). The circle has at least 2 blocks below it → circle is at 1, 2 or 3.\nThe rectangle and star are a pair (rectangle just above star). The triangle is not at 1.\n" +
        "Circle at 1: square cannot be at 2. The pair can be at 2–3, 3–4 or 4–5.\n- Pair at 2–3: triangle and square fill 4 and 5 → Circle, Rect, Star, Triangle, Square and Circle, Rect, Star, Square, Triangle → 2\n" +
        "- Pair at 3–4: places 2 and 5 left; square cannot be at 2 → triangle 2, square 5 → 1\n- Pair at 4–5: places 2 and 3; square cannot be at 2 → triangle 2, square 3 → 1\n" +
        "Circle at 2: square cannot be at 1 or 3. The pair cannot use 1–2 or 2–3, so it is at 3–4 or 4–5.\n- Pair at 3–4: places 1 and 5 left; square at 5, triangle at 1 ✗ (triangle cannot be on top)\n- Pair at 4–5: places 1 and 3 left; square at neither ✗\n" +
        "Circle at 3: square cannot be at 2 or 4, or at 1 (top) → square at 5. The pair is at 1–2. Triangle at 4 ✓ → Rect, Star, Circle, Triangle, Square → 1\n" +
        "Total = 2 + 1 + 1 + 1 = 5 stacks",
    },
  ],
};
