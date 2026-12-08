// Class 8 "Learn it" theory, matched to the concepts in Think, Play & Solve Help Book · Class 8.
import { T, type ChapterTheory } from "./types";

export const THEORY8: Record<string, ChapterTheory> = {
  "8-CT-1": T({
    intro: "A perfect square is a number times itself; a perfect cube is a number used three times as a factor. Their prime factors and last digits follow clear patterns.",
    concepts: [
      {
        title: "Squares, cubes and prime factors",
        text: "Write the number as a product of primes. It is a **perfect square** when every prime appears an **even** number of times, and a **perfect cube** when every prime appears a **multiple of 3** times.",
        example: { q: "By what smallest number must 1,800 be multiplied to make a perfect square? To make a perfect cube?", steps: ["1800 = 2³ × 3² × 5².", "Square: every power must be even; only 2³ is odd, so multiply by 2 (3600 = 60²).", "Cube: every power must be a multiple of 3; 3² and 5² each need one more, so multiply by 3 × 5 = 15 (27000 = 30³)."], answer: "2 for a square; 15 for a cube" },
      },
      {
        title: "Last digits",
        text: "Squares can only end in **0, 1, 4, 5, 6 or 9**, so a number ending in 2, 3, 7 or 8 is never a square. Cubes can end in any digit, and a cube is odd exactly when the number cubed is odd.",
        table: [
          ["n ends in", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
          ["n² ends in", "1", "4", "9", "6", "5", "6", "9", "4", "1"],
          ["n³ ends in", "1", "8", "7", "4", "5", "6", "3", "2", "9"],
        ],
        example: { q: "Which of 1,444, 2,207, 6,083 and 7,056 cannot be perfect squares, without working out any square roots?", steps: ["Squares never end in 2, 3, 7 or 8.", "2,207 ends in 7 and 6,083 ends in 3.", "(The other two are squares: 38² = 1,444 and 84² = 7,056.)"], answer: "2,207 and 6,083" },
      },
      {
        title: "Useful square patterns",
        text: "The sum of the first n odd numbers is **n²**: 1 + 3 + 5 + 7 = 16. A number that is both a square and a cube is a **6th power**: 1, 64, 729, …",
        remember: "Between a² and (a + 1)² there are no other squares, so to count squares in a range, find the first and last square roots.",
        example: { q: "Find 1 + 3 + 5 + … + 49. Which number between 100 and 1000 is both a square and a cube?", steps: ["The odd numbers from 1 to 49 are the first 25 odd numbers, so the sum is 25² = 625.", "A square that is also a cube is a 6th power: 2⁶ = 64, 3⁶ = 729, 4⁶ = 4096."], answer: "625; 729" },
      },
      {
        title: "Painted cubes",
        text: "A painted cube of side n is cut into n³ small cubes. Corners (3 faces painted): **8**. Edges (2 faces): **12 × (n − 2)**. Faces (1 face): **6 × (n − 2)²**. Inside (none): **(n − 2)³**.",
        fig: { kind: "cubes", heights: [3, 3, 3], colour: "blue", alt: "One face of a 3 by 3 by 3 cube built from small cubes" },
        example: { q: "A painted 5 × 5 × 5 cube is cut into 125 small cubes. How many have exactly 1 painted face, and how many have none?", steps: ["Here n − 2 = 3.", "1 face: 6 × 3² = 54.", "None: 3³ = 27. Check: 8 + 36 + 54 + 27 = 125."], answer: "54 with one face; 27 with none" },
      },
    ],
    tip: "Split numbers into primes before anything else. Square and cube questions almost always become easy once you can see the prime factors.",
  }),
  "8-CT-2": T({
    intro: "Exponents are a short way of writing repeated multiplication. They help us compare huge numbers, find last digits and count the ways of choosing things.",
    concepts: [
      {
        title: "Laws of exponents",
        text: "aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, and a⁰ = 1. To compare powers, make the **bases** the same (8² = 2⁶) or the **exponents** the same, or simply work out small values.",
        example: { q: "Simplify (2⁵ × 4³) ÷ 8³. Which is bigger, 2⁶⁰ or 3⁴⁰?", steps: ["4³ = 2⁶ and 8³ = 2⁹, so 2⁵⁺⁶⁻⁹ = 2² = 4.", "Make the exponents the same: 2⁶⁰ = (2³)²⁰ = 8²⁰ and 3⁴⁰ = (3²)²⁰ = 9²⁰.", "9²⁰ > 8²⁰."], answer: "4; 3⁴⁰ is bigger" },
      },
      {
        title: "Last digits of powers",
        text: "Only the last digit of the base matters, and the last digits **repeat in cycles**: 2 → 2, 4, 8, 6; 3 → 3, 9, 7, 1; 7 → 7, 9, 3, 1; 8 → 8, 4, 2, 6 (every 4). 4 and 9 repeat every 2; 0, 1, 5, 6 never change.",
        example: { q: "What is the last digit of 7⁹⁸ + 3⁹⁸?", steps: ["Both cycles repeat every 4, and 98 = 4 × 24 + 2, so use the 2nd place in each cycle.", "7: 7, 9, 3, 1 → 9. 3: 3, 9, 7, 1 → 9.", "9 + 9 = 18, which ends in 8."], answer: "8" },
      },
      {
        title: "Zeros at the end",
        text: "Each end zero needs one factor 2 and one factor 5. Write the number in prime powers and count the smaller of the two: 8¹⁵ × 25⁹ = 2⁴⁵ × 5¹⁸ ends in **18 zeros**.",
        example: { q: "How many zeros are at the end of 4¹² × 5¹⁵ × 3?", steps: ["4¹² = 2²⁴.", "There are 24 twos and 15 fives; each zero needs one of each.", "The smaller count is 15."], answer: "15 zeros" },
      },
      {
        title: "Counting ways",
        text: "If a choice has a ways and the next has b ways, together there are **a × b** ways. A 3-digit code from 1–6 with no repeats and an even first digit: 3 × 5 × 4 = **60**. Each item can be in or out, so n items give **2ⁿ** groups.",
        remember: "For 'cannot both' rules, count all the ways and subtract the forbidden ones.",
        example: { q: "How many 4-digit PINs can be made from the digits 0–9 with no digit repeated and an odd last digit?", steps: ["Fill the restricted place first: the last digit has 5 choices (1, 3, 5, 7, 9).", "Then 9, 8 and 7 choices for the other three places.", "5 × 9 × 8 × 7 = 2,520."], answer: "2,520" },
      },
    ],
    tip: "Look for the cycle. Write the first few powers or cases in a row; a repeating pattern usually appears within 4 or 5 terms.",
  }),
  "8-CT-3": T({
    intro: "Numbers can be written in many systems. Our usual system is base 10, computers use base 2 and puzzles use base 3, Roman numerals and abacus beads.",
    concepts: [
      {
        title: "Place value in any base",
        text: "In base b the places are worth 1, b, b², b³, … from the right, and the digits go from 0 to **b − 1**. So base 2 uses 0 and 1, base 3 uses 0, 1, 2 and base 6 uses 0 to 5.",
        table: [
          ["Base", "Place values", "Example"],
          ["10 (decimal)", "1000, 100, 10, 1", "84 = 8 tens + 4 ones"],
          ["2 (binary)", "32, 16, 8, 4, 2, 1", "45 = (101101)₂"],
          ["3 (ternary)", "81, 27, 9, 3, 1", "59 = (2012)₃"],
        ],
        example: { q: "What are (2012)₃ and (154)₆ in our usual numbers?", steps: ["(2012)₃ = 2 × 27 + 0 × 9 + 1 × 3 + 2 = 59.", "(154)₆ = 1 × 36 + 5 × 6 + 4 = 70."], answer: "59 and 70" },
      },
      {
        title: "Converting to another base",
        text: "**Repeated division**: divide by the base again and again, then read the remainders from the **last to the first**. Or take the biggest place value that fits each time.",
        fig: { kind: "binary", bits: [1, 1, 0, 1], alt: "Binary cards 8, 4, 2, 1 showing 1101 = 13" },
        example: { q: "Write 100 in binary and in base 3.", steps: ["Binary: 100 = 64 + 32 + 4, so 1100100.", "Base 3 by repeated division: 100 ÷ 3 = 33 r 1, 33 ÷ 3 = 11 r 0, 11 ÷ 3 = 3 r 2, 3 ÷ 3 = 1 r 0, 1 ÷ 3 = 0 r 1.", "Read upwards: 10201. Check: 81 + 18 + 1 = 100."], answer: "(1100100)₂ and (10201)₃" },
      },
      {
        title: "Measuring with pipes",
        text: "Binary pipes 1, 2, 4, 8, 16, 32 (one of each) can measure **every** whole height from 1 to 63, because each pipe is either used or not: 2⁶ − 1 = 63 heights. Ternary pipes 1, 3, 9, 27, … allow up to 2 of each.",
        remember: "In base b, 'the largest number with n digits' is bⁿ − 1: in base 3, (22222)₃ = 3⁵ − 1 = 242.",
        example: { q: "Which of the binary pipes 1, 2, 4, 8, 16, 32 make a height of 45? With ternary pipes 1, 3, 9, 27 (up to 2 of each), what is the tallest height?", steps: ["45 = 32 + 13 = 32 + 8 + 5 = 32 + 8 + 4 + 1.", "Ternary: 2 × (1 + 3 + 9 + 27) = 80."], answer: "32, 8, 4 and 1; 80" },
      },
      {
        title: "Roman numerals",
        text: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. A smaller symbol **before** a bigger one is subtracted: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900. So XLIX = 49.",
        example: { q: "Write 1994 in Roman numerals. What number is MCDXLIV?", steps: ["1994 = 1000 + 900 + 90 + 4 = M CM XC IV.", "MCDXLIV = M (1000) + CD (400) + XL (40) + IV (4)."], answer: "MCMXCIV; 1444" },
      },
      {
        title: "Abacus moves",
        text: "Each pole is a place. Moving one bead from a low pole to a high pole makes the number much bigger; moving it from a high pole to a low pole makes it much smaller. Choose the move by the size of the place.",
        fig: { kind: "abacus", labels: ["L", "TTh", "Th", "H", "T", "O"], beads: [5, 2, 7, 0, 3, 8], alt: "An abacus showing 5,27,038" },
        example: { q: "An abacus shows 5,27,038. One bead is moved from the ones pole to the ten-thousands pole. What number does it show now, and how much bigger is it?", steps: ["Ones: 8 → 7. Ten-thousands: 2 → 3.", "New number: 5,37,037.", "Change: + 10,000 − 1 = 9,999."], answer: "5,37,037; 9,999 bigger" },
      },
    ],
    tip: "Write the place values above the digits before converting. In base problems, most mistakes come from using a digit that the base does not allow.",
  }),
  "8-CT-4": T({
    intro: "A quadrilateral has four sides and four angles adding up to 360°. Special quadrilaterals are defined by their parallel sides, equal sides, angles and diagonals.",
    concepts: [
      {
        title: "The family of quadrilaterals",
        text: "Know the properties of each shape; puzzles about colours or labels are solved by matching them.",
        table: [
          ["Shape", "Sides", "Angles", "Diagonals"],
          ["Parallelogram", "opposite sides parallel and equal", "opposite equal; neighbours add to 180°", "bisect each other"],
          ["Rectangle", "as parallelogram", "all 90°", "equal and bisect each other"],
          ["Rhombus", "all four equal", "opposite equal", "perpendicular, bisect each other and the angles"],
          ["Square", "all four equal", "all 90°", "equal, perpendicular, bisect each other"],
          ["Trapezium", "exactly one pair parallel", "co-interior angles add to 180°", "no special rule"],
          ["Kite", "two pairs of equal neighbouring sides", "one pair of equal opposite angles", "perpendicular; one bisects the other"],
        ],
        example: { q: "My diagonals bisect each other and are equal, but they are not perpendicular. Which quadrilateral am I?", steps: ["Diagonals that bisect each other: a parallelogram, rectangle, rhombus or square.", "Equal diagonals: a rectangle or a square.", "Not perpendicular: not a square."], answer: "A rectangle (that is not a square)" },
      },
      {
        title: "Angles in quadrilaterals",
        text: "The angles add to **360°**. In a trapezium ABCD with AB ∥ DC, ∠A + ∠D = 180°, so ∠A = 65° gives ∠D = 115°. A diagonal of a rhombus bisects the corner angles: from a 64° corner it makes 32° with each side.",
        remember: "65°, 115°, 75°, 105° add to 360° but cannot be a parallelogram: its opposite angles must be equal.",
        example: { q: "In parallelogram ABCD, ∠A is 40° more than ∠B. Find all four angles.", steps: ["Neighbouring angles add to 180°: ∠B + 40 + ∠B = 180, so ∠B = 70° and ∠A = 110°.", "Opposite angles are equal: ∠C = 110°, ∠D = 70°."], answer: "110°, 70°, 110°, 70°" },
      },
      {
        title: "Counting rectangles and squares",
        text: "A rectangle in a grid is fixed by choosing **2 horizontal** and **2 vertical** lines. A grid of 2 × 4 squares has 3 horizontal and 5 vertical lines: 3 × 10 = **30** rectangles. Count squares size by size.",
        fig: { kind: "pixels", n: 4, cells: [[1, 0, "blue"], [1, 1, "blue"], [1, 2, "blue"], [1, 3, "blue"], [2, 0, "teal"], [2, 1, "teal"], [2, 2, "teal"], [2, 3, "teal"]], alt: "A grid of 2 rows and 4 columns of squares" },
        example: { q: "How many rectangles and how many squares are in a grid of 3 × 4 squares?", steps: ["Lines: 4 horizontal and 5 vertical. Rectangles: 6 × 10 = 60.", "Squares: side 1: 12, side 2: 2 × 3 = 6, side 3: 1 × 2 = 2.", "12 + 6 + 2 = 20."], answer: "60 rectangles, 20 squares" },
      },
      {
        title: "Joining and cutting",
        text: "Two identical equilateral triangles joined along a side make a **rhombus**. Two identical right triangles mirrored across the hypotenuse make a **kite**. Cutting the largest square again and again from a 13 × 8 rectangle gives squares of 8, 5, 3, 2, 1, 1: **6 squares**.",
        example: { q: "The largest possible square is cut from a 21 × 13 rectangle, then from the piece left, and so on. How many squares are cut?", steps: ["21 × 13 → square 13, leaving 13 × 8.", "→ square 8 (leaves 8 × 5) → square 5 (5 × 3) → square 3 (3 × 2) → square 2 (2 × 1) → squares 1 and 1.", "13, 8, 5, 3, 2, 1, 1."], answer: "7 squares" },
      },
    ],
    tip: "When a question names a property, go down the table and tick every shape that has it. Remember that a square is also a rectangle and a rhombus.",
  }),
  "8-CT-5": T({
    intro: "Divisibility rules, remainders and counting multiples let us answer questions about very large sets of numbers without listing them all.",
    concepts: [
      {
        title: "Divisibility rules",
        text: "Check a number quickly before dividing.",
        table: [
          ["Divisible by", "Rule"],
          ["2, 5, 10", "last digit (even; 0 or 5; 0)"],
          ["3, 9", "sum of the digits divisible by 3, 9"],
          ["4, 8", "last 2 digits divisible by 4; last 3 by 8"],
          ["6, 12", "by 2 and 3; by 3 and 4"],
          ["11", "(sum of odd-place digits) − (sum of even-place digits) is 0 or a multiple of 11"],
        ],
        example: { q: "Which digit A makes 7A42 divisible by 11?", steps: ["Odd places from the right: 2 and A. Even places: 4 and 7.", "(2 + A) − (4 + 7) = A − 9 must be 0 or a multiple of 11.", "A = 9. Check: 7942 = 11 × 722."], answer: "9" },
      },
      {
        title: "Working with remainders",
        text: "The remainder of a sum or product depends only on the remainders. 23 leaves 5 and 38 leaves 2 when divided by 9, so 23 × 38 leaves the same remainder as 5 × 2 = 10, which is **1**.",
        remember: "A number that leaves remainder 1 when divided by 2, 3, 4, 5 and 6 is 1 more than a multiple of their LCM, 60: so 61.",
        example: { q: "What is the remainder when 47 × 59 is divided by 7?", steps: ["47 leaves 5 and 59 leaves 3.", "5 × 3 = 15, which leaves 1.", "Check: 47 × 59 = 2773 = 7 × 396 + 1."], answer: "1" },
      },
      {
        title: "Counting multiples",
        text: "From 1 to N there are N ÷ k multiples of k (whole part only). For 'multiples of a **or** b', add both counts and subtract the multiples of **both** (the LCM), which were counted twice.",
        fig: { kind: "venn", left: "Multiples of 6", right: "Multiples of 8", a: "12", both: "4", b: "8", outside: "1 to 100", alt: "Venn diagram of multiples of 6 and 8 up to 100" },
        example: { q: "How many numbers from 1 to 100 are divisible by 6 or by 8?", steps: ["Multiples of 6: 16. Multiples of 8: 12.", "Both means multiples of 24: 4 (counted twice).", "16 + 12 − 4 = 24."], answer: "24" },
      },
      {
        title: "Flipping lamps and divisors",
        text: "If lamp n is flipped once for each of its divisors, it ends ON only when it has an **odd** number of divisors. Divisors come in pairs except for perfect squares, so only the **square-numbered** lamps stay ON.",
        example: { q: "100 lamps are OFF. Person k flips every k-th lamp, for k = 1 to 100. How many lamps end ON? Is lamp 48 ON?", steps: ["Lamp n is flipped once for each divisor of n.", "Only square numbers have an odd number of divisors: 1, 4, 9, …, 100.", "48 is not a square (divisor pairs 1–48, 2–24, 3–16, 4–12, 6–8)."], answer: "10 lamps; lamp 48 is OFF" },
      },
      {
        title: "Consecutive numbers",
        text: "For an odd count of equally spaced numbers, the **middle** one is the average. Five consecutive odd numbers adding to 205 have middle 41, so they are 37, 39, 41, 43, 45.",
        example: { q: "Seven consecutive even numbers add up to 280. What is the largest?", steps: ["The middle (4th) number is the average: 280 ÷ 7 = 40.", "They are 34, 36, 38, 40, 42, 44, 46."], answer: "46" },
      },
    ],
    tip: "Before counting, ask: can I count the opposite (what is NOT allowed) or use a rule instead of a list?",
  }),
  "8-CT-6": T({
    intro: "The distributive law says that multiplying a sum is the same as multiplying each part and adding. It explains algebraic identities and many mental-maths shortcuts.",
    concepts: [
      {
        title: "The distributive law",
        text: "a × (b + c) = a × b + a × c. With two brackets, multiply every term by every term: (a + b)(c + d) = ac + ad + bc + bd. An area model shows each product as a rectangle: 7 × 23 = 7 × 20 + 7 × 3 = 140 + 21 = **161**.",
        fig: { kind: "areamodel", height: 7, widths: [20, 3], labels: ["20", "3"], hLabel: "7", alt: "Area model: 7 × 23 split into 7 × 20 and 7 × 3" },
        example: { q: "Expand (2x + 3)(x + 5).", steps: ["Multiply every term by every term: 2x × x = 2x², 2x × 5 = 10x, 3 × x = 3x, 3 × 5 = 15.", "Collect like terms: 10x + 3x = 13x."], answer: "2x² + 13x + 15" },
      },
      {
        title: "Identities",
        text: "These are true for **every** value of the letters.",
        points: ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "(a + b)(a − b) = a² − b²", "(x + a)(x + b) = x² + (a + b)x + ab"],
        example: { q: "a + b = 9 and ab = 14. Find a² + b².", steps: ["(a + b)² = a² + 2ab + b², so 81 = a² + b² + 28.", "a² + b² = 81 − 28 = 53. (Check with a = 2, b = 7: 4 + 49.)"], answer: "53" },
      },
      {
        title: "Clever multiplication",
        text: "Write the numbers as the same distance from a round number: 47 × 53 = (50 − 3)(50 + 3) = 2500 − 9 = **2491**, and 105 × 95 = 100² − 5² = **9975**.",
        remember: "A 15 m square changed to (15 + 3) × (15 − 3) loses 3² = 9 m² of area: 216 m².",
        example: { q: "Work out 98² and 104 × 96 without long multiplication.", steps: ["98² = (100 − 2)² = 10000 − 400 + 4 = 9604.", "104 × 96 = (100 + 4)(100 − 4) = 10000 − 16 = 9984."], answer: "9604 and 9984" },
      },
      {
        title: "Adding equations",
        text: "If 7 mangoes + 3 apples cost ₹140 and 3 mangoes + 7 apples cost ₹100, adding gives 10 mangoes + 10 apples = ₹240, so 5 mangoes + 5 apples = **₹120**. Look for a combination before solving for each price.",
        example: { q: "3 pens and 2 pencils cost ₹50. 2 pens and 3 pencils cost ₹45. Find the cost of 1 pen and 1 pencil together, and of each.", steps: ["Add: 5 pens + 5 pencils = ₹95, so 1 pen + 1 pencil = ₹19.", "Subtract: 1 pen − 1 pencil = ₹5.", "Pen = (19 + 5) ÷ 2 = ₹12, pencil = ₹7."], answer: "₹19 together; pen ₹12, pencil ₹7" },
      },
    ],
    tip: "Expand both sides into separate terms. Equal expressions must have the same terms, which also lets you check your algebra with a small number like x = 1.",
  }),
  "8-CT-7": T({
    intro: "A ratio compares two quantities of the same kind. Proportional reasoning uses ratios to share, mix, scale and compare rates.",
    concepts: [
      {
        title: "Ratios and sharing",
        text: "A ratio a : b means a parts to b parts. Write both quantities in the **same units** and simplify: 45 min : 2 h = 45 : 120 = 3 : 8. To share in a ratio, add the parts and find one part.",
        example: { q: "Share ₹1,200 among A, B and C in the ratio 2 : 3 : 5.", steps: ["2 + 3 + 5 = 10 parts, so one part = ₹120.", "A: 2 × 120, B: 3 × 120, C: 5 × 120."], answer: "₹240, ₹360, ₹600" },
      },
      {
        title: "Mixtures",
        text: "When only one ingredient is added, the other stays the same. 40 L of milk and water in 3 : 2 has 24 L milk and 16 L water. For 1 : 1 the water must also be 24 L, so add **8 L**.",
        fig: { kind: "fraction", shape: "bar", parts: 5, shaded: 3, colour: "blue", alt: "A bar of 5 parts: 3 parts milk, 2 parts water" },
        example: { q: "60 L of milk and water are mixed 7 : 3. How much water must be added to make the ratio 3 : 2?", steps: ["Milk: 7/10 × 60 = 42 L. Water: 18 L.", "Milk stays 42 L; for 3 : 2, water = 42 × 2 ÷ 3 = 28 L.", "28 − 18 = 10 L."], answer: "10 L" },
      },
      {
        title: "Unit rates and best buys",
        text: "Divide to find the value for **one** unit (or for 100 g), then compare. Pack B: 400 g for ₹92 is ₹23 per 100 g, cheaper than ₹24 per 100 g for the others.",
        remember: "Map scales are proportions too: if 1 cm stands for 5 km, then 7.5 cm stands for 37.5 km.",
        example: { q: "Pack A: 250 g for ₹60. Pack B: 400 g for ₹92. Pack C: 1 kg for ₹235. Which is the best buy?", steps: ["Price per 100 g: A ₹24, B ₹23, C ₹23.50.", "B is the cheapest per 100 g."], answer: "Pack B" },
      },
      {
        title: "Direct and inverse proportion",
        text: "**Direct**: both grow together (more cookies need more flour). **Inverse**: one grows as the other shrinks (more workers need fewer days). 6 workers take 10 days, so the job is 60 worker-days, and 4 workers take **15 days**.",
        example: { q: "12 workers can build a wall in 15 days. After 5 days, 4 workers leave. How many more days will the rest take?", steps: ["The job is 12 × 15 = 180 worker-days.", "In 5 days, 12 × 5 = 60 are done; 120 remain.", "8 workers: 120 ÷ 8 = 15 days."], answer: "15 more days" },
      },
      {
        title: "Rates of work",
        text: "Add the parts of the job done **per hour**. Pipe A fills a tank in 6 h (1/6 per hour) and pipe B in 3 h (1/3 per hour): together 1/6 + 1/3 = 1/2 per hour, so **2 hours**. A pipe that empties counts as a minus.",
        example: { q: "Pipe A fills a tank in 4 hours and pipe B in 6 hours. Pipe C empties it in 12 hours. With all three open, how long does the empty tank take to fill?", steps: ["Per hour: 1/4 + 1/6 − 1/12.", "= 3/12 + 2/12 − 1/12 = 4/12 = 1/3 of the tank.", "So it takes 3 hours."], answer: "3 hours" },
      },
    ],
    tip: "Ask first: when one quantity doubles, does the other double (direct) or halve (inverse)? That decides whether you multiply or divide.",
  }),
};
