// Class 5 "Learn it" theory, matched to the concepts in Think, Play & Solve Help Book · Class 5.
import { T, type ChapterTheory } from "./types";

export const THEORY5: Record<string, ChapterTheory> = {
  "5-CT-1": T({
    intro: "Big numbers are built from digits in places. Clues about digits help us form, arrange and identify numbers.",
    concepts: [
      {
        title: "Place value in big numbers",
        text: "Places from the right: **ones, tens, hundreds, thousands, ten thousands, lakhs**. In 3,47,215 the 4 is worth 40,000.",
        fig: { kind: "abacus", labels: ["TTh", "Th", "H", "T", "O"], beads: [4, 7, 2, 1, 5], alt: "An abacus showing 47,215" },
        example: { q: "What is the sum of the place values of all the 3s in 3,43,035?", steps: ["The 3s are in the lakhs place (3,00,000), the thousands place (3,000) and the tens place (30).", "3,00,000 + 3,000 + 30 = 3,03,030."], answer: "3,03,030" },
      },
      {
        title: "Forming numbers from digits",
        text: "For the **largest** number, put digits from biggest to smallest; for the **smallest**, from smallest to biggest (no 0 first). For the **second largest**, swap the last two different digits of the largest.",
        example: { q: "Using 4, 0, 7, 2 and 9 once each, find the second largest and the second smallest 5-digit numbers.", steps: ["Largest: 97420. Swap its last two different digits: 97402.", "Smallest (0 cannot be first): 20479. Swap its last two digits: 20497."], answer: "Second largest 97402, second smallest 20497" },
      },
      {
        title: "Digit clues and certainty",
        text: "A clue may allow many numbers. A statement is **definitely true** only if it is true for **every** number the clues allow. One example that breaks it is enough to show it is not definite.",
        remember: "To show a statement is false, find ONE counter-example.",
        example: { q: "A 3-digit number has no 0 and its digits add up to 6. Which is definitely true: it is even, it is less than 500, or it has a repeated digit?", steps: ["The digits can be 1, 1, 4 or 1, 2, 3 or 2, 2, 2.", "123 is odd and has no repeated digit, so those two are not definite.", "The biggest possible hundreds digit is 4, so every such number is less than 500."], answer: "It is less than 500" },
      },
      {
        title: "Adjacent digits",
        text: "**Adjacent** digits are next to each other. In 47215, 4 and 7 are adjacent, but 4 and 2 are not.",
        example: { q: "How many 3-digit numbers can be made from 1, 2 and 3 (each used once) in which 1 and 2 are adjacent?", steps: ["There are 6 numbers in all: 123, 132, 213, 231, 312, 321.", "1 and 2 are apart only when 3 is in the middle: 132 and 231.", "6 − 2 = 4."], answer: "4 (123, 213, 312, 321)" },
      },
    ],
    tip: "Write blanks for each place (_ _ _ _ _) and fill them in as the clues allow.",
  }),
  "5-CT-2": T({
    intro: "Fractions describe parts of a whole and parts of a group. Working backwards undoes each step of a story.",
    concepts: [
      {
        title: "Fractions of a whole",
        text: "The bottom number says how many **equal parts**; the top number says how many are taken. Shapes may need to be split into equal small parts first.",
        fig: { kind: "fraction", shape: "grid", parts: 8, shaded: 3, rows: 2, colour: "purple", alt: "3 of 8 squares shaded" },
        example: { q: "A square is split into 4 equal triangles by its two diagonals. One of these triangles is then cut into 2 equal halves. What fraction of the square is one of the smallest triangles?", steps: ["Each big triangle is 1/4 of the square.", "Half of 1/4 is 1/8."], answer: "1/8" },
      },
      {
        title: "Fractions of a group and of 'what is left'",
        text: "3/4 of 20 = 15. Take care with 'of the **remaining** part': if Raj owns 3/8 of a field, 5/8 remains, and 2/5 of that is 2/5 × 5/8 = 2/8 = 1/4 of the field.",
        example: { q: "Meena read 1/3 of a book on Monday and 3/4 of the remaining pages on Tuesday. 30 pages are left. How many pages does the book have?", steps: ["After Monday, 2/3 of the book is left.", "Tuesday: 3/4 of 2/3 = 1/2 of the book. Left: 2/3 − 1/2 = 1/6.", "1/6 of the book = 30 pages, so the book has 180. Check: 60 + 90 + 30 = 180."], answer: "180 pages" },
      },
      {
        title: "Adding and subtracting fractions",
        text: "To add fractions, use the **same bottom number**: 1/2 = 3/6 and 1/3 = 2/6, so 1/2 + 1/3 = 5/6.",
        remember: "Equivalent fractions name the same amount: 1/2 = 2/4 = 3/6.",
        example: { q: "Ravi ate 1/4 of a pizza and Sita ate 1/3 of it. What fraction is left?", steps: ["Use twelfths: 1/4 = 3/12 and 1/3 = 4/12.", "Eaten: 3/12 + 4/12 = 7/12.", "Left: 12/12 − 7/12 = 5/12."], answer: "5/12" },
      },
      {
        title: "Working backwards",
        text: "When a story changes a number step by step, start at the end and **undo** each step in reverse order: 'half' becomes 'double', 'one more' becomes 'one less'.",
        example: { q: "I think of a number, double it, add 6 and then take half. I get 15. What was my number?", steps: ["Undo the last step first: double 15 = 30.", "Undo 'add 6': 30 − 6 = 24.", "Undo 'double': 24 ÷ 2 = 12. Check: 24, 30, 15."], answer: "12" },
      },
    ],
    tip: "Draw a bar for the whole and shade each part as the story goes.",
  }),
  "5-CT-3": T({
    intro: "An angle is an amount of turn. Turns can be quarter, half or full, clockwise or anticlockwise.",
    concepts: [
      {
        title: "Types of turns",
        text: "A **full turn** brings you back to where you started. A **half turn** faces the opposite way. A **quarter turn** is a right angle.",
        fig: { kind: "angle", deg: 90, colour: "blue", alt: "A right angle (quarter turn)" },
        table: [["Turn", "Right angles", "Degrees"], ["1/4 turn", "1", "90°"], ["1/2 turn", "2", "180°"], ["3/4 turn", "3", "270°"], ["Full turn", "4", "360°"]],
        example: { q: "Through how many degrees does the minute hand turn from 3:10 to 3:55?", steps: ["From 10 to 55 minutes is 45 minutes.", "60 minutes make a full turn (360°), so 15 minutes make a quarter turn (90°).", "45 minutes = 3 quarter turns = 270°."], answer: "270°" },
      },
      {
        title: "Clockwise and anticlockwise",
        text: "**Clockwise** is the way clock hands move. **Anticlockwise** is the other way. A 3/4 turn clockwise ends in the same place as a 1/4 turn anticlockwise.",
        example: { q: "An arrow points East and turns 3/4 of a turn clockwise. Which way does it point, and which smaller turn would give the same result?", steps: ["Clockwise quarter turns from East: South, West, North.", "3/4 clockwise = 1/4 anticlockwise, because together they make a full turn."], answer: "North; a 1/4 turn anticlockwise" },
      },
      {
        title: "Adding up turns",
        text: "Change all turns to the same direction (clockwise) and add them. Take away full turns: they change nothing. Turns the other way count as **minus**.",
        remember: "N → E → S → W is clockwise; each step is a quarter turn.",
        example: { q: "A wheel turns 1/2 clockwise, then 3/4 anticlockwise, then 1 1/4 clockwise. Where does it end up?", steps: ["Count in quarter turns, clockwise as +: +2, −3, +5.", "2 − 3 + 5 = 4 quarter turns = 1 full turn clockwise.", "A full turn changes nothing."], answer: "Back where it started" },
      },
      {
        title: "Turning pictures",
        text: "When a picture turns, every part turns with it. In a quarter turn clockwise, the **top** moves to the **right**.",
        example: { q: "A flag is at the top of a pole and points to the right. The picture is turned a quarter turn clockwise. Where is the flag now, and which way does it point?", steps: ["In a quarter turn clockwise, the top moves to the right.", "So the pole lies flat and the flag is at its right end.", "'Right' turns into 'down', so the flag points down."], answer: "At the right end, pointing down" },
      },
    ],
    tip: "Stand up and turn! Acting out turns is the quickest way to check your answer.",
  }),
  "5-CT-4": T({
    intro: "Odd and even numbers, exchanges and counting arrangements are useful when travelling and trading.",
    concepts: [
      {
        title: "Odd and even sums",
        text: "The sum of digits is odd only if there is an **odd number of odd digits**. 3 odd digits always give an odd sum.",
        remember: "odd + odd = even, even + even = even, odd + even = odd.",
        example: { q: "How many 3-digit numbers made from 1, 2, 3 and 4 (no digit repeated) have an odd digit sum?", steps: ["The sum is odd only with an odd number of odd digits. There are only 2 odd digits (1 and 3), so exactly one must be used.", "Digit sets: {1, 2, 4} and {3, 2, 4}.", "Each set makes 3 × 2 × 1 = 6 numbers: 6 + 6 = 12."], answer: "12" },
      },
      {
        title: "Exchanges",
        text: "When 1 gold = 4 silver and 1 silver = 3 bronze, then 1 gold = 4 × 3 = **12 bronze**. Change everything into the smallest unit to compare.",
        example: { q: "1 gold = 4 silver and 1 silver = 3 bronze. Ali has 2 gold and 1 silver. Bina has 30 bronze. Who has more, and by how many bronze?", steps: ["1 gold = 4 × 3 = 12 bronze.", "Ali: 2 × 12 + 3 = 27 bronze.", "Bina has 30, which is 3 more."], answer: "Bina, by 3 bronze" },
      },
      {
        title: "Counting arrangements",
        text: "To count arrangements, fill the places **one at a time** and multiply the choices. For 3-digit numbers from 5, 0, 9 (digits may repeat): first digit 2 choices (not 0), second 3, last 3 → 2 × 3 × 3 = 18.",
        example: { q: "How many 3-digit even numbers can be made from 1, 4, 7 and 8 if no digit repeats?", steps: ["Fill the last place first: it must be even, 4 or 8 (2 choices).", "First place: 3 digits left. Middle place: 2 left.", "2 × 3 × 2 = 12."], answer: "12" },
      },
      {
        title: "Distances on a line",
        text: "For walks north and south, count north as **+** and south as **−**. 4 N, 3 S, 2 N, 5 S: +4 − 3 + 2 − 5 = −2, so you end 2 km **south** of the start.",
        example: { q: "Mohan walks 6 km north, 9 km south, 4 km north and 3 km south. Where does he end up, and how far does he walk in all?", steps: ["Position: +6 − 9 + 4 − 3 = −2, so 2 km south of the start.", "Distance walked counts every part: 6 + 9 + 4 + 3 = 22 km."], answer: "2 km south of the start, after walking 22 km" },
      },
    ],
    tip: "For counting questions, draw boxes for each place and write the number of choices in each box.",
  }),
  "5-CT-5": T({
    intro: "We measure distances and positions, compare lengths, and work out when moving things meet.",
    concepts: [
      {
        title: "Positions on a line",
        text: "Put places on a **number line** from a starting point. The distance between two places is the bigger position minus the smaller one.",
        fig: { kind: "numberline", min: 0, max: 100, step: 10, labelEvery: 2, marks: [{ v: 40, label: "Hut", colour: "orange" }, { v: 100, label: "Tree", colour: "green" }], alt: "Hut at 40 m and tree at 100 m from the beach" },
        example: { q: "A hut is 40 m from the beach and a tree is 100 m from the beach on the same straight path. A well is halfway between them. How far is the well from the beach and from the tree?", steps: ["Gap between hut and tree: 100 − 40 = 60 m.", "Halfway: 60 ÷ 2 = 30 m past the hut, so 40 + 30 = 70 m from the beach.", "From the tree: 100 − 70 = 30 m."], answer: "70 m from the beach, 30 m from the tree" },
      },
      {
        title: "Meeting points",
        text: "When two people move **towards each other**, the gap closes by the sum of their speeds every second.",
        example: { q: "Two friends 300 m apart walk towards each other at 2 m and 3 m per second. When do they meet, and how far has the slower one walked?", steps: ["The gap closes by 2 + 3 = 5 m every second.", "300 ÷ 5 = 60 seconds.", "Slower friend: 2 × 60 = 120 m."], answer: "After 60 seconds; 120 m" },
      },
      {
        title: "Up and down puzzles",
        text: "A snail climbing 3 cm and slipping 1 cm gains 2 cm each round, but on the **last climb** it reaches the top before slipping back. Check the last step separately!",
        example: { q: "A snail climbs a 10 m wall. Each day it climbs 3 m and each night it slips back 2 m. On which day does it reach the top?", steps: ["Each full day and night it gains 1 m.", "After 7 days and nights it is at 7 m.", "On day 8 it climbs 3 m to 10 m and is at the top before night."], answer: "Day 8" },
      },
      {
        title: "Cuts and pieces",
        text: "A 40 m cloth cut into 1 m pieces needs **39 cuts**: the last piece is already separate.",
        remember: "Pieces = cuts + 1 (for a straight strip).",
        example: { q: "A 60 m rope is cut into 4 m pieces. Each cut takes 2 minutes. How long does the cutting take?", steps: ["60 ÷ 4 = 15 pieces.", "The last piece is already separate, so 15 − 1 = 14 cuts.", "14 × 2 = 28 minutes."], answer: "28 minutes" },
      },
    ],
    tip: "Draw a straight line, mark the start, and place everything on it.",
  }),
  "5-CT-6": T({
    intro: "Multiplication and division help us count large equal groups quickly on the farm and in everyday life.",
    concepts: [
      {
        title: "Grouping and totals",
        text: "**Total = number of groups × size of each group.** 24 groups of 25 bricks = 600 bricks.",
        example: { q: "A wall needs 24 rows of 25 bricks. Bricks come in packs of 40. How many packs are needed?", steps: ["Bricks: 24 × 25 = 600.", "Packs: 600 ÷ 40 = 15."], answer: "15 packs" },
      },
      {
        title: "Rows and seats",
        text: "A theatre with 6 rows and 5 seats in each row has 6 × 5 = 30 seats. Removing a row removes a whole group.",
        fig: { kind: "icons", items: Array.from({ length: 15 }, () => ({ icon: "🐄" })), cols: 5, alt: "3 rows of 5 cows" },
        example: { q: "A hall has 12 rows of 15 seats. 2 rows are closed and 9 seats in the other rows are broken. How many seats can be used?", steps: ["Open rows: 12 − 2 = 10, with 10 × 15 = 150 seats.", "150 − 9 = 141."], answer: "141 seats" },
      },
      {
        title: "Matches in a pool",
        text: "If every team plays every other team once, each pair plays one match. With 3 teams there are 3 matches; with 4 teams, 6 matches.",
        example: { q: "6 teams play in a pool, and every team plays every other team once. How many matches are played?", steps: ["Team 1 plays 5 new teams, team 2 plays 4 new ones, and so on.", "5 + 4 + 3 + 2 + 1 = 15."], answer: "15 matches" },
      },
      {
        title: "Marks with penalties",
        text: "If a correct answer gets 4 marks and a wrong one loses 1, then score = 4 × correct − wrong.",
        remember: "Multiplication and division undo each other. Use one to check the other.",
        example: { q: "A quiz gives +4 for a correct answer, −1 for a wrong one and 0 for no answer. Sam answered 18 questions and scored 52. How many did he get right?", steps: ["If all 18 were right: 72. Each wrong answer costs 4 + 1 = 5 marks.", "72 − 52 = 20, so 20 ÷ 5 = 4 were wrong.", "18 − 4 = 14 right. Check: 56 − 4 = 52."], answer: "14" },
      },
    ],
    tip: "Look for the group size first. Then ask: how many groups?",
  }),
  "5-CT-7": T({
    intro: "Shapes can be divided, folded and built into cubes. Patterns help us count without drawing everything.",
    concepts: [
      {
        title: "Dividing shapes into equal parts",
        text: "Lines parallel to the sides can split a triangle into 4, 9 or 16 small equal triangles. A rectangle can be split into 6 equal parts with just **3 straight lines** (1 one way and 2 the other).",
        example: { q: "Lines parallel to the sides split a triangle into 9 equal small triangles. How many lines are drawn?", steps: ["9 = 3 × 3, so each side is split into 3 equal parts.", "That needs 2 lines parallel to each side.", "3 sides × 2 lines = 6 lines."], answer: "6 lines" },
      },
      {
        title: "Folding paper",
        text: "Each fold **doubles** the layers: 1 fold → 2 layers, 2 → 4, 3 → 8, 4 → 16. One punch through all layers makes that many holes.",
        remember: "Layers after n folds: 2 × 2 × … (n times).",
        example: { q: "A paper is folded in half 4 times and then 3 holes are punched. How many holes are there when it is opened?", steps: ["Layers: 2, 4, 8, 16.", "Each punch goes through 16 layers.", "3 × 16 = 48."], answer: "48 holes" },
      },
      {
        title: "Cube nets",
        text: "Squares that are one apart in a straight line on a net become **opposite faces** of the cube.",
        fig: { kind: "lettergrid", rows: ["A...", "BCDE", "F..."], colour: "orange", alt: "A cube net" },
        example: { q: "A net has squares A, B, C, D in a row, with E above B and F below C. When it is folded into a cube, which face is opposite A, and which is opposite E?", steps: ["In the row, faces one square apart are opposite: A and C, B and D.", "E and F are the flaps above and below the row, so they are opposite."], answer: "C is opposite A; F is opposite E" },
      },
      {
        title: "Painted cubes",
        text: "When a big cube made of small cubes is painted outside, **corner** cubes have 3 painted faces, **edge** cubes 2, **face** cubes 1, and **inside** cubes none.",
        example: { q: "A 4 × 4 × 4 cube is painted outside and cut into 64 small cubes. How many have exactly 2 painted faces, and how many have none?", steps: ["2 painted faces: cubes along an edge but not at a corner, 2 on each of 12 edges = 24.", "None painted: the inside 2 × 2 × 2 = 8."], answer: "24 with 2 faces; 8 with none" },
      },
    ],
    tip: "Build a small version (2 × 2 × 2) first, find the pattern, then use it for the bigger one.",
  }),
  "5-CT-8": T({
    intro: "Balances and measuring containers help us compare weights and capacities and solve clever puzzles.",
    concepts: [
      {
        title: "The lighter-coin puzzle",
        text: "To find **one lighter coin** among 9, split them into **3 groups of 3**. Weigh two groups: if they balance, the light coin is in the third group; if not, it is in the lighter group. Then weigh 1 coin against 1 coin from that group.",
        fig: { kind: "balance", left: { icon: "🪙", n: 3 }, right: [3], unit: "coins", alt: "Three coins against three coins on a balance" },
        remember: "Splitting into 3 groups uses each weighing best: 9 coins need only 2 weighings.",
        example: { q: "Among 27 coins, one is lighter. What is the least number of weighings on a balance to find it?", steps: ["Split into 3 groups of 9: one weighing finds the group of 9.", "Split that into 3 groups of 3: one weighing finds the group of 3.", "Weigh 1 against 1: one more weighing."], answer: "3 weighings" },
      },
      {
        title: "Order from comparisons",
        text: "From 'A is heavier than B' and 'B is heavier than C', we know A > B > C. Put every clue on one line from lightest to heaviest.",
        example: { q: "Raj is heavier than Sam. Tom is lighter than Sam but heavier than Uma. Vic is heavier than Raj. Who is in the middle?", steps: ["Lightest to heaviest: Uma, Tom, Sam, Raj, Vic.", "The 3rd of 5 is in the middle."], answer: "Sam" },
      },
      {
        title: "Totals and differences",
        text: "If A + B = 50 and B + C = 70, then C is **20 more** than A. Comparing two sums shows the difference between the parts that are not shared.",
        example: { q: "A + B = 50, B + C = 70 and A + C = 60. What is B?", steps: ["Add all three: 2 × (A + B + C) = 180, so A + B + C = 90.", "B = 90 − (A + C) = 90 − 60 = 30."], answer: "30" },
      },
      {
        title: "Faulty scales",
        text: "A scale that always shows 3 kg too much adds 3 kg **every** time you weigh. Weighing two things together adds 3 kg once, not twice.",
        example: { q: "A scale always shows 3 kg too much. A bag shows 15 kg and a box shows 10 kg. What will the scale show for both together, and what is their real weight?", steps: ["Real weights: 15 − 3 = 12 kg and 10 − 3 = 7 kg, so 19 kg together.", "Together the scale adds 3 kg only once: 19 + 3 = 22 kg."], answer: "It shows 22 kg; the real weight is 19 kg" },
      },
    ],
    tip: "Write weights as short sentences (A + B = 50) and compare them.",
  }),
  "5-CT-9": T({
    intro: "Divisibility and remainders tell us how numbers split into rows, columns and groups.",
    concepts: [
      {
        title: "Divisibility",
        text: "A number is **divisible** by another if it splits into equal groups with nothing left. Quick tests: by **2** if it ends in 0, 2, 4, 6, 8; by **5** if it ends in 0 or 5; by **3** if its digit sum is divisible by 3.",
        example: { q: "Which digits can go in the box so that 47☐2 is divisible by 3?", steps: ["Digit sum: 4 + 7 + 2 + ☐ = 13 + ☐.", "13 + ☐ must be 15, 18 or 21.", "☐ = 2, 5 or 8."], answer: "2, 5 or 8" },
      },
      {
        title: "Remainders",
        text: "When 1234 soldiers stand in rows of 25: 25 × 49 = 1225, so there are 49 full rows and **9** soldiers left over. The remainder is always smaller than the group size.",
        example: { q: "1234 soldiers stand in rows of 25. How many more soldiers are needed to make one more full row?", steps: ["25 × 49 = 1225, so 49 full rows and 9 left over.", "A full row needs 25: 25 − 9 = 16."], answer: "16 soldiers" },
      },
      {
        title: "Rows and columns",
        text: "24 soldiers can stand in rectangles of 1 × 24, 2 × 12, 3 × 8 or 4 × 6 (and the other way round). These pairs are the **factor pairs** of 24.",
        fig: { kind: "icons", items: Array.from({ length: 24 }, () => ({ icon: "🥥" })), cols: 6, alt: "24 coconuts in 4 rows of 6" },
        example: { q: "In how many ways can 36 chairs be set out as a rectangle with at least 3 rows and at least 3 chairs in each row?", steps: ["Factor pairs of 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6.", "Allowed: 3 × 12, 4 × 9, 6 × 6, 9 × 4, 12 × 3."], answer: "5 ways" },
      },
      {
        title: "Order of operations",
        text: "Do **× and ÷ before + and −**, unless brackets say otherwise. 7 + 4 × 6 = 7 + 24 = 31.",
        example: { q: "Find 48 ÷ 6 + 2 × (9 − 4) − 3.", steps: ["Brackets first: 9 − 4 = 5.", "Then ÷ and ×: 48 ÷ 6 = 8 and 2 × 5 = 10.", "Then left to right: 8 + 10 − 3 = 15."], answer: "15" },
      },
    ],
    tip: "List multiples in a row (5, 10, 15 …) to see remainder patterns clearly.",
  }),
  "5-CT-10": T({
    intro: "Symmetry, mirror images, folding and punching show how shapes reflect.",
    concepts: [
      {
        title: "Lines of symmetry",
        text: "A regular shape has as many lines of symmetry as sides: an equilateral triangle 3, a square 4, a regular pentagon 5. A rectangle (not a square) has 2.",
        fig: { kind: "pixels", n: 6, cells: [[0, 2, "green"], [0, 3, "green"], [1, 1, "teal"], [1, 4, "teal"], [2, 0, "green"], [2, 5, "green"], [3, 1, "teal"], [3, 4, "teal"], [4, 2, "green"], [4, 3, "green"]], mirror: "middle", alt: "A design with a vertical line of symmetry" },
        example: { q: "Add up the lines of symmetry of a regular hexagon, a rectangle (not a square) and an isosceles triangle (not equilateral).", steps: ["Regular hexagon: 6.", "Rectangle: 2.", "Isosceles triangle: 1.", "6 + 2 + 1 = 9."], answer: "9" },
      },
      {
        title: "Mirror letters",
        text: "In a **vertical mirror**, letters like A, H, M, O, T, U, V, W, X, Y look the same. Lowercase b and d, p and q are mirror images of each other.",
        example: { q: "Which of these words look exactly the same in a mirror standing beside them: MOM, TOT, WOW, BOB?", steps: ["The word must read the same backwards, and every letter must look the same in a side mirror.", "M, O, T and W have a vertical line of symmetry; B does not."], answer: "MOM, TOT and WOW" },
      },
      {
        title: "Folding, cutting and punching",
        text: "Each fold doubles the layers. A paper folded **3 times** has 8 layers, so 2 punched holes become 16 holes when opened. Holes appear reflected across every fold line.",
        remember: "Unfold one fold at a time, starting with the last fold.",
        example: { q: "A square paper is folded in half left to right, then top to bottom. One hole is punched 1 cm from both fold lines. Where are the holes when it is opened?", steps: ["2 folds make 4 layers, so there are 4 holes.", "Each hole is reflected across both fold lines.", "So there is one hole in each quarter, each 1 cm from both fold lines."], answer: "4 holes, one in each quarter, near the centre" },
      },
    ],
    tip: "Use tracing paper or a mirror to check reflections.",
  }),
  "5-CT-11": T({
    intro: "Area is the space inside a shape; perimeter is the distance around it. Grandmother's quilt is full of both!",
    concepts: [
      {
        title: "Area and perimeter",
        text: "**Area** is counted in square units: a rectangle's area = length × breadth. **Perimeter** is the total length of the boundary: for a rectangle, 2 × (length + breadth).",
        fig: { kind: "areamodel", height: 3, widths: [5], labels: ["5 units"], hLabel: "3", alt: "A 3 by 5 rectangle" },
        example: { q: "A rectangle has a perimeter of 26 cm and a length of 8 cm. What is its area?", steps: ["Length + breadth = 26 ÷ 2 = 13 cm.", "Breadth = 13 − 8 = 5 cm.", "Area = 8 × 5 = 40 cm²."], answer: "40 cm²" },
      },
      {
        title: "Joining shapes",
        text: "When two shapes are joined along a side, the **area adds up** but the **perimeter loses** the shared side twice (once from each shape).",
        remember: "Joined perimeter = perimeter of A + perimeter of B − 2 × shared side.",
        example: { q: "Two 3 cm × 5 cm rectangles are joined along a 5 cm side. What are the area and the perimeter of the new shape?", steps: ["Area: 15 + 15 = 30 cm².", "Perimeters: 16 + 16 = 32 cm, but the shared side is lost twice: 32 − 10 = 22 cm."], answer: "Area 30 cm², perimeter 22 cm" },
      },
      {
        title: "Equal parts",
        text: "A line through the centre of a square or rectangle splits it into **two equal halves**. Half of a 4 × 4 grid is 8 small squares, whatever pattern you choose.",
        example: { q: "An 8 cm × 6 cm rectangle is cut by a straight line through its centre. What is the area of each part?", steps: ["A line through the centre of a rectangle always cuts it into two equal halves.", "Whole area: 8 × 6 = 48 cm². Half: 24 cm²."], answer: "24 cm² each" },
      },
      {
        title: "Border tiles",
        text: "In a 6 × 6 floor (36 tiles), the inside 4 × 4 has 16 tiles, so the **border** has 36 − 16 = 20 tiles.",
        example: { q: "An 8 × 8 floor has a border 2 tiles wide. How many tiles are in the border?", steps: ["All tiles: 8 × 8 = 64.", "Taking 2 rows off each side leaves an inside of 4 × 4 = 16.", "64 − 16 = 48."], answer: "48 tiles" },
      },
    ],
    tip: "Draw the shape on squared paper and count, then check with the formula.",
  }),
  "5-CT-12": T({
    intro: "We work with time: schedules, speeds and events that repeat again and again.",
    concepts: [
      {
        title: "Adding times",
        text: "Add hours to hours and minutes to minutes. If the minutes reach 60 or more, change 60 minutes into 1 hour.",
        fig: { kind: "clock", h: 10, m: 15, alt: "A clock showing 10:15" },
        example: { q: "A train leaves at 10:15 am and travels for 3 h 50 min. Then it waits 25 minutes at the station. When does it leave the station?", steps: ["10:15 + 3 h = 1:15 pm; + 50 min = 2:05 pm.", "2:05 + 25 min = 2:30 pm."], answer: "2:30 pm" },
      },
      {
        title: "Repeating events",
        text: "If something repeats every few minutes or hours, list the times or use **multiples**. An alarm every 3 hours from 8 AM rings at 8, 11, 2, 5, 8 …",
        remember: "Two repeating events meet again at a common multiple of their times.",
        example: { q: "Bell A rings every 4 minutes and Bell B every 6 minutes. Both ring at 9:00. When do they next ring together, and how many times do they ring together from 9:00 to 10:00?", steps: ["The smallest common multiple of 4 and 6 is 12.", "Together at 9:00, 9:12, 9:24, 9:36, 9:48 and 10:00."], answer: "Next at 9:12; 6 times" },
      },
      {
        title: "Speed: who is faster?",
        text: "Compare speeds by the **same time** or the **same distance**. 2 pages in 10 minutes = 6 pages in 30 minutes; 3 pages in 15 minutes = 6 pages in 30 minutes: the same speed.",
        example: { q: "Asha types 45 words in 3 minutes. Bala types 70 words in 5 minutes. Who is faster?", steps: ["Compare words in 1 minute.", "Asha: 45 ÷ 3 = 15. Bala: 70 ÷ 5 = 14."], answer: "Asha" },
      },
      {
        title: "Colour cycles",
        text: "In a pattern Red, Green, Blue, Yellow repeating, box 4 is Yellow, box 5 is Red again. Divide the box number by 4 and look at the **remainder**.",
        example: { q: "Boxes are coloured Red, Green, Blue, Yellow, then again. What colour is box 47, and how many of the first 47 boxes are red?", steps: ["47 = 11 × 4 + 3, so box 47 is the 3rd colour: Blue.", "Red boxes are 1, 5, 9 … 45: 11 full rounds plus box 45 = 12."], answer: "Blue; 12 red boxes" },
      },
    ],
    tip: "Draw a time line and mark the events on it.",
  }),
  "5-CT-13": T({
    intro: "Factors and multiples describe how numbers fit together, like animals jumping along a number line.",
    concepts: [
      {
        title: "Multiples",
        text: "The **multiples** of 3 are 3, 6, 9, 12 … the numbers you land on jumping 3 at a time.",
        fig: { kind: "numberline", min: 0, max: 24, step: 1, labelEvery: 3, jumps: { from: 0, size: 3, count: 6, colour: "green", icon: "🐰" }, alt: "A rabbit jumping 3 at a time" },
        example: { q: "How many multiples of 7 are there between 50 and 100?", steps: ["The first is 56 (7 × 8) and the last is 98 (7 × 14).", "From 8 to 14 there are 7 numbers."], answer: "7" },
      },
      {
        title: "Factors and primes",
        text: "A **factor** divides a number exactly. Factors of 12: 1, 2, 3, 4, 6, 12. A **prime** number has exactly **two** factors, 1 and itself (2, 3, 5, 7, 11 …).",
        remember: "1 is not prime. 2 is the only even prime.",
        example: { q: "How many prime numbers are there between 20 and 40?", steps: ["Cross out the even numbers and the multiples of 3 and 5.", "Left: 23, 29, 31, 37. None has another factor."], answer: "4" },
      },
      {
        title: "Common factors and multiples",
        text: "The **biggest common factor** helps split things into the largest equal groups. The **smallest common multiple** tells when two jumps land on the same number.",
        example: { q: "Ribbons of 36 cm and 48 cm are cut into equal pieces, as long as possible, with nothing wasted. How long is each piece, and how many pieces are there?", steps: ["The piece length must be a common factor of 36 and 48. The biggest is 12.", "36 ÷ 12 = 3 and 48 ÷ 12 = 4."], answer: "12 cm; 7 pieces" },
      },
      {
        title: "Patterns in numbers",
        text: "Among any 3 whole numbers in a row, one is always divisible by 3. Spot patterns like this to answer questions without long working.",
        example: { q: "Without multiplying, is 47 × 48 × 49 divisible by 3? Is it divisible by 6?", steps: ["Among 3 numbers in a row, one is a multiple of 3: here 48.", "48 is also even, so the product is divisible by 2 and by 3, that is, by 6."], answer: "Yes and yes" },
      },
    ],
    tip: "List factors in pairs (1 × 36, 2 × 18, …) so you never miss one.",
  }),
  "5-CT-14": T({
    intro: "Maps use directions, turns and grid positions to tell us exactly where things are and how to get there.",
    concepts: [
      {
        title: "Directions",
        text: "The four main directions are **North, East, South, West**. The sun rises in the East. Facing North, East is on your **right**; so if you jog with the rising sun on your **left**, you are facing **South**.",
        fig: { kind: "gridmap", rows: 3, cols: 3, compass: true, items: [{ r: 1, c: 1, icon: "🧒" }], alt: "A child in the middle of a map with a compass" },
        example: { q: "Early in the morning, Ravi's shadow falls to his right. Which way is he facing?", steps: ["In the morning the sun is in the East, so shadows point West.", "West is on his right.", "Facing South, West is on your right."], answer: "South" },
      },
      {
        title: "Positions on a grid",
        text: "A position like (3, 2) means 3 steps **East** from the origin and 2 steps **North**. The order matters: (3, 2) is not (2, 3).",
        example: { q: "Start at (2, 3). Move 4 East, then 5 North, then 6 West. Where are you?", steps: ["East adds to the first number: 2 + 4 = 6; West takes away: 6 − 6 = 0.", "North adds to the second number: 3 + 5 = 8."], answer: "(0, 8)" },
      },
      {
        title: "Turning while moving",
        text: "After each turn, your 'forward' changes. Facing North, turn right → East; turn right again → South. Keep track of which way you face after **every** turn.",
        remember: "Right turn = clockwise quarter turn. Left turn = anticlockwise quarter turn.",
        example: { q: "Facing North, Meera walks 5 m, turns right and walks 3 m, turns right and walks 5 m, then turns left and walks 2 m. Which way does she face, and where is she?", steps: ["North 5 m, then right → East 3 m, then right → South 5 m (back level with the start).", "Then left → East 2 m.", "She is 3 + 2 = 5 m east of the start."], answer: "Facing East, 5 m east of the start" },
      },
      {
        title: "Counting routes",
        text: "If you can only move East or North, the number of ways to reach a point is the sum of the ways to reach the point to its West and the point to its South.",
        example: { q: "Moving only East or North, how many routes go from (0, 0) to (3, 3)?", steps: ["Write the ways at each point; each is the sum from its West and South.", "Rows: 1, 1, 1, 1 | 1, 2, 3, 4 | 1, 3, 6, 10 | 1, 4, 10, 20."], answer: "20 routes" },
      },
    ],
    tip: "Draw a small compass in the corner of your working and turn it with you.",
  }),
  "5-CT-15": T({
    intro: "Pictures, tables and diagrams show data. Reading them carefully lets us answer questions and find patterns.",
    concepts: [
      {
        title: "Pictographs with half pictures",
        text: "If a full tree stands for 10, a **half tree** stands for 5. Always read the key and count the half pictures too.",
        fig: { kind: "pictograph", title: "Trees planted", labels: ["Team A", "Team B"], counts: [4, 3], icon: "🌳", per: 10, alt: "Pictograph of trees planted, key: one tree = 10" },
        example: { q: "In a pictograph one tree stands for 10. Class A has 4½ trees, Class B 3 trees and Class C 5½ trees. How many more did C plant than B, and how many in all?", steps: ["A: 45, B: 30, C: 55.", "C − B = 25. Total: 45 + 30 + 55 = 130."], answer: "25 more; 130 in all" },
      },
      {
        title: "Tables and totals",
        text: "In a table, row totals and column totals help you compare. The day with the most items is the column with the **largest total**.",
        example: { q: "A shop sold 12 story and 8 science books on Monday, 9 story and 15 science on Tuesday, and 14 story and 7 science on Wednesday. Which day sold the most, and which kind sold more overall?", steps: ["Day totals: 20, 24, 21. Tuesday is highest.", "Kind totals: story 12 + 9 + 14 = 35, science 8 + 15 + 7 = 30."], answer: "Tuesday; story books" },
      },
      {
        title: "Venn diagrams",
        text: "A **Venn diagram** shows groups that overlap. The middle part belongs to **both** groups.",
        fig: { kind: "venn", left: "Football", right: "Chess", a: "14", both: "8", b: "10", outside: "Neither: 8", alt: "Venn diagram of football and chess players" },
        remember: "Fill in the middle (both) first, then the 'only' parts.",
        example: { q: "In a class of 30, 18 play football, 15 play chess and 6 play both. How many play neither?", steps: ["Football only: 18 − 6 = 12. Chess only: 15 − 6 = 9.", "At least one game: 12 + 9 + 6 = 27.", "30 − 27 = 3."], answer: "3 children" },
      },
      {
        title: "Towers and leaders",
        text: "In a row of towers, a tower is a **leader** if every tower to its right is shorter. Check from the right end: the last tower is always a leader.",
        example: { q: "Towers stand in a row with heights 5, 9, 3, 7, 6, 2. Which towers are leaders?", steps: ["Start from the right: 2 is a leader.", "6 > 2: leader. 7 > 6: leader. 3 is not taller than 7.", "9 > 7: leader. 5 is not taller than 9."], answer: "9, 7, 6 and 2" },
      },
    ],
    tip: "For Venn diagrams, start with the overlap and work outwards.",
  }),
};
