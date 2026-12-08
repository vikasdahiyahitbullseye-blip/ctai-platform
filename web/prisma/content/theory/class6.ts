// Class 6 "Learn it" theory, matched to the concepts in Think, Play & Solve Help Book · Class 6.
import { T, type ChapterTheory } from "./types";

export const THEORY6: Record<string, ChapterTheory> = {
  "6-CT-1": T({
    intro: "A pattern is a rule that tells us how each term comes from the one before or from its position. Find the rule, test it on every term, then use it to predict.",
    concepts: [
      {
        title: "Finding the rule of a number series",
        text: "Look at the **differences** between neighbouring terms first. If they are not equal, look at the differences of the differences, or try multiplying.",
        table: [
          ["Series", "What changes", "Rule"],
          ["4, 9, 14, 19, …", "+5 every time", "add 5"],
          ["3, 5, 9, 15, 23, …", "+2, +4, +6, +8", "the gap grows by 2"],
          ["2, 5, 11, 23, 47, …", "×2 then +1", "double and add 1"],
          ["5#6, $7$, 8#9, …", "two styles take turns", "alternating series"],
        ],
        example: { q: "What comes next: 1, 2, 6, 15, 31, ?", steps: ["Differences: 1, 4, 9, 16.", "These are square numbers 1², 2², 3², 4², so the next difference is 5² = 25.", "31 + 25 = 56."], answer: "56" },
      },
      {
        title: "Special number sequences",
        text: "Some sequences appear again and again in puzzles. Learn to recognise them.",
        points: [
          "**Square numbers** 1, 4, 9, 16, 25, … (n × n). The sum of the first n odd numbers is n × n: 1 + 3 + 5 = 9.",
          "**Triangular numbers** 1, 3, 6, 10, 15, … (1 + 2 + … + n). They make staircases and triangles of dots.",
          "**Repeating counts** 1, 2, 2, 3, 3, 3, … : the number k appears k times.",
        ],
        fig: { kind: "cubes", heights: [1, 2, 3, 4], colour: "orange", alt: "A staircase of 1, 2, 3 and 4 cubes: 10 cubes, a triangular number" },
        example: { q: "In the sequence 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, … (each number k appears k times), what is the 40th term?", steps: ["The last k is at position 1 + 2 + … + k, a triangular number.", "The 8s end at position 36 and the 9s end at position 45.", "Position 40 is between them, so it is a 9."], answer: "9" },
      },
      {
        title: "Growing shape patterns",
        text: "Count how much each new term **adds**. If every term adds the same amount, term n = (first term) + (n − 1) × (amount added). A shape that adds 4 blocks each time and starts at 5 has **4n + 1** blocks.",
        example: { q: "Term 1 of a block pattern has 5 blocks and each new term adds 4. How many blocks are in term 25, and which term has 121 blocks?", steps: ["Term n = 5 + (n − 1) × 4 = 4n + 1.", "Term 25: 4 × 25 + 1 = 101.", "4n + 1 = 121 gives 4n = 120, n = 30."], answer: "101 blocks; term 30" },
      },
      {
        title: "Sets and pyramids",
        text: "In a **set** of numbers, every number follows the same rule (e.g. multiples of 4). Find the rule first, then spot the number that breaks it. In a **pyramid** where each level has a fixed number fewer cubes, start with 1 cube at the top to fit in the most levels.",
        remember: "Always check your rule against EVERY term, not just the first two.",
        example: { q: "A pyramid has 1 cube at the top and each level has 2 more cubes than the level above. What is the greatest number of levels you can build with 50 cubes?", steps: ["Levels: 1, 3, 5, 7, … cubes.", "Running totals: 1, 4, 9, 16, 25, 36, 49, 64 (square numbers).", "49 ≤ 50 < 64, so 7 levels (1 cube is left over)."], answer: "7 levels" },
      },
    ],
    tip: "Write the differences under the series in a second row. Patterns hidden in the numbers often show up clearly in the gaps.",
  }),
  "6-CT-2": T({
    intro: "Angles measure turning. Directions, clock hands, rotating shapes and lines meeting at a point all use the same few facts about degrees.",
    concepts: [
      {
        title: "Angles you must know",
        text: "A **full turn** is 360°, a **straight angle** is 180° and a **right angle** is 90°. Angles on a straight line add up to **180°**, angles round a point add up to **360°**, and the angles of a triangle add up to **180°**.",
        fig: { kind: "angle", deg: 135, colour: "blue", alt: "An angle of 135 degrees" },
        remember: "Two lines that are both perpendicular to the same line are parallel to each other.",
        example: { q: "One angle of a triangle is 60°. Of the other two, one is twice the other. What is the largest angle?", steps: ["The other two add up to 180° − 60° = 120°.", "Smaller + 2 × smaller = 3 × smaller = 120°, so the smaller is 40° and the other 80°.", "Angles: 60°, 40°, 80°."], answer: "80°" },
      },
      {
        title: "Directions and turns",
        text: "The 8 compass directions are **45°** apart: N, NE, E, SE, S, SW, W, NW. A clockwise turn of 90° from North faces East; a turn of 135° from North faces South-East.",
        points: ["People round a table facing the centre: their **left** is the next seat clockwise when you look down from above.", "Equal gaps round a table: with 8 seats each seat turns the facing direction by 360° ÷ 8 = 45°."],
        example: { q: "Ravi faces North-East. He turns 135° clockwise and then 90° anticlockwise. Which way does he face now?", steps: ["Measure clockwise from North: North-East is 45°.", "45° + 135° = 180° (South).", "180° − 90° = 90° (East)."], answer: "East" },
      },
      {
        title: "Clock angles",
        text: "The minute hand moves **6° per minute**. The hour hand moves **30° per hour**, which is **½° per minute**. Measure both from 12 and take the difference; if it is more than 180°, subtract it from 360° to get the smaller angle.",
        fig: { kind: "clock", h: 4, m: 30, alt: "A clock showing 4:30" },
        example: { q: "What is the smaller angle between the hands of a clock at 7:20?", steps: ["Minute hand: 20 × 6° = 120°.", "Hour hand: 7 × 30° + 20 × ½° = 210° + 10° = 220°.", "220° − 120° = 100°."], answer: "100°" },
      },
      {
        title: "How often hands meet or make a right angle",
        text: "In 12 hours the minute hand goes round 12 times and the hour hand once, so the minute hand **gains 11 turns**. The hands overlap once per gained turn (**11 times**) and make 90° twice per gained turn (**22 times**).",
        example: { q: "How many times do the hands of a clock make a right angle between 12 noon and 6 pm?", steps: ["In 6 hours the minute hand gains 6 × 11/12 = 5½ turns on the hour hand.", "The gap passes 90° or 270° twice in each full gained turn: 10 times in 5 turns.", "In the last half turn the gap passes 90° once more (at 6:00 it is 180°)."], answer: "11 times" },
      },
      {
        title: "Turning shapes",
        text: "A regular shape with n equal corners looks the same after a turn of **360° ÷ n**. A regular pentagon fits itself after 72°, a regular hexagon after 60°.",
        example: { q: "What is the smallest turn after which a regular octagon fits onto itself, and how many times does it fit in one full turn?", steps: ["A regular octagon has 8 equal corners.", "360° ÷ 8 = 45°."], answer: "45°; 8 times" },
      },
    ],
    tip: "Draw a quick sketch with the angles you know marked on it. Then use '180° on a line' and '180° in a triangle' to fill in the rest.",
  }),
  "6-CT-3": T({
    intro: "Number play puzzles mix digits, sums and small rules. The key skills are making the biggest or smallest choice, listing cases neatly and checking every condition.",
    concepts: [
      {
        title: "Biggest and smallest choices",
        text: "To get the **highest sum** of three numbers from a set, take the three biggest. For the **second highest**, swap the smallest of those three for the next number down.",
        example: { q: "From {4, 9, 12, 15, 20, 7}, three numbers are chosen. What are the highest and the second highest possible sums?", steps: ["Highest: the three biggest, 20 + 15 + 12 = 47.", "Second highest: swap the smallest of them (12) for the next number down (9): 20 + 15 + 9 = 44."], answer: "47 and 44" },
      },
      {
        title: "Using big values to save steps",
        text: "To reach a total in the **fewest** steps, use the largest values allowed. To use the **most** steps, use the smallest. If a die game must end with three 6s (18 points) and the total is 31, the other rolls add to 13, and with at most 5 each you need at least 3 more rolls: **6 rolls**.",
        example: { q: "A frog must cover exactly 23 m using jumps of 5 m or 2 m. What are the fewest and the most jumps it can take?", steps: ["23 is odd, so it needs an odd number of 5 m jumps: 1 or 3 (5 would be 25).", "Three 5 m jumps leave 8 m = four 2 m jumps: 7 jumps.", "One 5 m jump leaves 18 m = nine 2 m jumps: 10 jumps."], answer: "Fewest 7, most 10" },
      },
      {
        title: "Palindromes and digit rules",
        text: "A **palindrome** reads the same forwards and backwards (12321). In a 5-digit palindrome the 1st and 5th digits match and the 2nd and 4th match, so only three digits are free.",
        remember: "A number cannot start with 0.",
        example: { q: "How many 5-digit palindromes have 0 as the middle digit and digits adding up to 10?", steps: ["The number looks like ab0ba, so 2a + 2b = 10 and a + b = 5.", "a cannot be 0: a = 1, 2, 3, 4, 5 with b = 4, 3, 2, 1, 0."], answer: "5 (14041, 23032, 32023, 41014, 50005)" },
      },
      {
        title: "Neighbours in a grid",
        text: "Cells are **neighbours** when they share a side (not just a corner). A cell bigger than all its neighbours is a 'supercell'. Check each cell against its neighbours one by one, in order, so none is missed.",
        fig: { kind: "lettergrid", rows: ["385", "917", "264"], colour: "teal", alt: "A 3 by 3 grid of digits" },
        example: { q: "In the grid 3 8 2 / 5 1 9 / 7 4 6, a supercell is bigger than every cell sharing a side with it. How many supercells are there?", steps: ["8: neighbours 3, 2, 1. Yes.", "9: neighbours 2, 1, 6. Yes.", "7: neighbours 5, 4. Yes.", "Every other cell has a bigger neighbour (for example 6 is next to 9)."], answer: "3 supercells: 8, 9 and 7" },
      },
    ],
    tip: "Make a short list of all the cases in order (smallest to largest). Crossing out cases that break a rule is faster than guessing.",
  }),
  "6-CT-4": T({
    intro: "Data is information collected as numbers. Tally marks, pictographs and bar graphs present it so that we can read it quickly and draw conclusions.",
    concepts: [
      {
        title: "Tally marks and tables",
        text: "Tally marks are grouped in fives (four lines and one across: 卌) so that they are easy to count. A frequency table lists each item with how many times it occurs.",
        example: { q: "A tally shows 卌 卌 卌 ||| for Red and 卌 卌 |||| for Blue. How many more chose Red, and how many chose in all?", steps: ["Red: 3 fives + 3 = 18.", "Blue: 2 fives + 4 = 14.", "18 − 14 = 4 and 18 + 14 = 32."], answer: "4 more; 32 in all" },
      },
      {
        title: "Pictographs",
        text: "Each symbol stands for a fixed number given in the **key**; half a symbol stands for half that number. Value of a row = number of symbols × key.",
        fig: { kind: "pictograph", title: "Juice sold (litres)", labels: ["Store A", "Store B", "Store C"], counts: [3, 5, 4], icon: "🧃", per: 10, alt: "Pictograph: each juice box stands for 10 litres" },
        example: { q: "In a pictograph, each juice box = 10 L. Monday has 4½ boxes, Tuesday 3 and Wednesday 6. What is the total, and which day is closest to the average?", steps: ["Monday 45 L, Tuesday 30 L, Wednesday 60 L. Total 135 L.", "Average: 135 ÷ 3 = 45 L.", "Monday has exactly 45 L."], answer: "135 L; Monday" },
      },
      {
        title: "Bar graphs",
        text: "The height of each bar shows its value, read against the **scale** on the side. Check the scale step first (1, 2, 5, 10, …). Bars make comparisons easy: tallest, shortest, the difference between two bars, or bars that add up to another bar.",
        fig: { kind: "bars", title: "Marbles collected", labels: ["Mia", "Neil", "Ola", "Pav"], values: [26, 12, 34, 32], step: 10, showValues: true, alt: "Bar graph of marbles collected" },
        example: { q: "A bar graph shows marbles: A 35, B 25, C 15, D 50. Which two bars add up to another bar, and how many more marbles has D than C?", steps: ["Try pairs: A + C = 35 + 15 = 50 = D. (B + C = 40 and A + B = 60 match no bar.)", "D − C = 50 − 15 = 35."], answer: "A and C make D; 35 more" },
      },
      {
        title: "Groups that overlap",
        text: "When students can be in more than one group, list each student's groups. 'Exactly two groups' means in two and **not** in the third. A Venn diagram helps keep the counts apart.",
        remember: "A conclusion must follow from the data. If two answers fit all the clues, the answer 'cannot be determined' is correct.",
        example: { q: "Art has 12 members, Music 10 and Sports 15. 4 are in Art and Music only, 3 in Music and Sports only, 2 in Art and Sports only and 1 in all three. How many are in exactly one club, and how many children in all?", steps: ["Art only: 12 − 4 − 2 − 1 = 5. Music only: 10 − 4 − 3 − 1 = 2. Sports only: 15 − 3 − 2 − 1 = 9.", "Exactly one: 5 + 2 + 9 = 16.", "In all: 16 + (4 + 3 + 2) + 1 = 26."], answer: "16 in exactly one; 26 in all" },
      },
    ],
    tip: "Before answering, say in words what one bar or one symbol stands for. Most mistakes in data questions come from misreading the key or the scale.",
  }),
  "6-CT-5": T({
    intro: "Every whole number is built from primes by multiplying. Factors, multiples and primes explain patterns on circles, in sums of consecutive numbers and in number codes.",
    concepts: [
      {
        title: "Factors, multiples and primes",
        text: "A **factor** divides a number exactly; a **multiple** is the number times 1, 2, 3, … A **prime** has exactly two factors (1 and itself); a **composite** number has more than two. 1 is neither.",
        fig: { kind: "numgrid", from: 1, to: 30, cols: 10, marks: [{ v: 2, colour: "orange" }, { v: 3, colour: "orange" }, { v: 5, colour: "orange" }, { v: 7, colour: "orange" }, { v: 11, colour: "orange" }, { v: 13, colour: "orange" }, { v: 17, colour: "orange" }, { v: 19, colour: "orange" }, { v: 23, colour: "orange" }, { v: 29, colour: "orange" }], alt: "Numbers 1 to 30 with the 10 primes marked" },
        remember: "2 is the only even prime. The single-digit primes are 2, 3, 5 and 7.",
        example: { q: "What is the sum of all the prime numbers between 30 and 50?", steps: ["Remove even numbers and multiples of 3, 5 and 7.", "The primes are 31, 37, 41, 43, 47.", "31 + 37 + 41 + 43 + 47 = 199."], answer: "199" },
      },
      {
        title: "Prime factorisation and common factors",
        text: "Break a number into primes with a factor tree: 150 = 2 × 3 × 5 × 5. The **HCF** of two numbers is the biggest number that divides both; **co-prime** numbers have HCF 1.",
        example: { q: "Find the HCF of 84 and 126 using prime factors.", steps: ["84 = 2 × 2 × 3 × 7.", "126 = 2 × 3 × 3 × 7.", "Common primes: 2, 3 and 7, so HCF = 2 × 3 × 7 = 42."], answer: "42" },
      },
      {
        title: "Points on a circle",
        text: "On a circle with **n** equally spaced points, start anywhere and jump **k** points each time. You return to the start after **n ÷ HCF(n, k)** jumps. If n and k are co-prime, you visit every point.",
        example: { q: "12 points are equally spaced on a circle. Starting at one, you jump 8 points each time. After how many jumps are you back at the start, and how many points do you visit?", steps: ["HCF(12, 8) = 4.", "Jumps to return: 12 ÷ 4 = 3.", "So only 3 points are visited (for example 0, 8, 4)."], answer: "3 jumps; 3 points" },
      },
      {
        title: "Sums of consecutive numbers",
        text: "Write the numbers as n, n + 1, n + 2, … Five consecutive numbers add to 5n + 10 = **5 × (n + 2)**, always a multiple of 5. Four consecutive numbers add to 4n + 6, always even but not always a multiple of 4.",
        example: { q: "Can 100 be written as the sum of 5 consecutive numbers? Of 4 consecutive numbers?", steps: ["5 numbers: 5n + 10 = 100 gives n = 18: 18 + 19 + 20 + 21 + 22 = 100.", "4 numbers: 4n + 6 = 100 gives 4n = 94, not a whole number."], answer: "5 numbers: yes (18 to 22); 4 numbers: no" },
      },
    ],
    tip: "To show a statement is not always true, one counter-example is enough. To show it is always true, use a general form like n, n + 1, n + 2.",
  }),
  "6-CT-6": T({
    intro: "Perimeter is the distance round a shape; area is the space inside it. Cutting, folding and joining shapes changes them in ways we can predict.",
    concepts: [
      {
        title: "Perimeter and area of rectangles",
        text: "For a rectangle of length l and breadth b: perimeter = **2 × (l + b)**, area = **l × b**. For a square of side s: perimeter 4s, area s × s.",
        fig: { kind: "areamodel", height: 6, widths: [9], labels: ["9 cm"], hLabel: "6 cm", alt: "A 9 cm by 6 cm rectangle" },
        example: { q: "A rectangle and a square both have a perimeter of 36 cm. The rectangle is 12 cm long. Which has the bigger area, and by how much?", steps: ["Rectangle: breadth = 36 ÷ 2 − 12 = 6 cm, area 12 × 6 = 72 cm².", "Square: side 36 ÷ 4 = 9 cm, area 81 cm².", "81 − 72 = 9."], answer: "The square, by 9 cm²" },
      },
      {
        title: "Triangles, parallelograms and trapeziums",
        text: "A triangle is **half** of the rectangle with the same base and height: area = ½ × base × height. A parallelogram has area base × height. A trapezium has area ½ × (sum of the parallel sides) × height.",
        remember: "Joining the midpoints of a square's sides makes a square with HALF the area.",
        example: { q: "A trapezium has parallel sides 10 cm and 6 cm and a height of 5 cm. A triangle with the same height has the same area. What is the triangle's base?", steps: ["Trapezium: ½ × (10 + 6) × 5 = 40 cm².", "Triangle: ½ × base × 5 = 40, so base × 5 = 80.", "Base = 16 cm."], answer: "16 cm" },
      },
      {
        title: "Joining and cutting shapes",
        text: "When shapes are joined, edges that touch are **hidden**, so the perimeter drops while the area stays the same. Cutting a square along its diagonal keeps the area but each new piece has a long new side (the diagonal), which is longer than a side.",
        example: { q: "Three squares of side 4 cm are joined to make an L shape. What are its area and perimeter?", steps: ["Area: 3 × 16 = 48 cm².", "Three separate squares have perimeter 3 × 16 = 48 cm.", "There are 2 joins, and each hides 2 sides of 4 cm: 48 − 16 = 32 cm."], answer: "Area 48 cm², perimeter 32 cm" },
      },
      {
        title: "Folding",
        text: "Folding a sheet in half halves one side. A 24 cm × 12 cm sheet (perimeter 72 cm) becomes 12 × 12 (48 cm) and then 12 × 6 (36 cm).",
        example: { q: "A 32 cm × 20 cm sheet is folded in half across its longer side, and then in half again across its longer side. What is the perimeter after each fold?", steps: ["Start: 32 × 20, perimeter 104 cm.", "First fold halves 32: 16 × 20, perimeter 72 cm.", "Now 20 is longer: 16 × 10, perimeter 52 cm."], answer: "72 cm, then 52 cm" },
      },
    ],
    tip: "Draw the shape on squared paper and count squares for area and unit edges for perimeter. It is the quickest check of any formula.",
  }),
  "6-CT-7": T({
    intro: "A fraction names equal parts of a whole or of a group. To compare, order or combine fractions, make them speak the same 'language' first.",
    concepts: [
      {
        title: "Equivalent fractions",
        text: "Multiplying or dividing the top and bottom by the same number gives the same amount: 3/4 = 6/8 = 9/12.",
        fig: { kind: "fraction", shape: "bar", parts: 8, shaded: 6, colour: "blue", alt: "A bar with 6 of 8 parts shaded: 6/8 = 3/4" },
        example: { q: "Fill in the blanks: 3/5 = ?/35 = 27/?", steps: ["35 = 5 × 7, so the top is 3 × 7 = 21.", "27 = 3 × 9, so the bottom is 5 × 9 = 45."], answer: "21/35 and 27/45" },
      },
      {
        title: "Comparing and ordering fractions",
        text: "Use **one** of these: write them with a common denominator, change them to decimals (divide top by bottom), or compare to ½ or 1 first.",
        example: { q: "Arrange 5/8, 2/3 and 7/12 from smallest to largest.", steps: ["A common denominator is 24.", "5/8 = 15/24, 2/3 = 16/24, 7/12 = 14/24."], answer: "7/12 < 5/8 < 2/3" },
      },
      {
        title: "Fraction of a quantity",
        text: "To find 2/3 of 24, divide by the bottom and multiply by the top: 24 ÷ 3 × 2 = 16. If 1/4 of the children are sons, 3/4 are daughters: the parts always add up to 1 whole.",
        example: { q: "In a class of 36, 2/3 are girls. 1/4 of the girls and 1/3 of the boys wear glasses. How many children wear glasses, and what fraction of the class is that?", steps: ["Girls: 2/3 of 36 = 24. Boys: 12.", "Glasses: 1/4 of 24 = 6 girls and 1/3 of 12 = 4 boys.", "10 of 36 = 10/36 = 5/18."], answer: "10 children; 5/18" },
      },
      {
        title: "Adding and subtracting",
        text: "Use a common denominator: 7/9 + 5/6 = 14/18 + 15/18 = 29/18. A fraction **between** two fractions can be found by writing both with a bigger common denominator, or by taking their average.",
        remember: "With people in two groups, 'both' is counted twice: both = group 1 + group 2 + neither − total.",
        example: { q: "Work out 3/4 + 5/6 − 2/3, and find a fraction between 1/3 and 1/2.", steps: ["Use twelfths: 9/12 + 10/12 − 8/12 = 11/12.", "1/3 = 4/12 and 1/2 = 6/12, so 5/12 lies between them."], answer: "11/12; for example 5/12" },
      },
    ],
    tip: "Turn 'of' into '×' and 'what fraction' into 'part ÷ whole'. Then the question becomes a simple calculation.",
  }),
  "6-CT-8": T({
    intro: "Construction puzzles ask you to fit pieces into squares and rectangles, count the shapes hidden in a figure and work with matchstick grids.",
    concepts: [
      {
        title: "Fitting pieces",
        text: "First check **area**: the pieces must have exactly as many squares as the space. Then fill the hardest spots first: corners and narrow gaps. If pieces cannot be turned or flipped, compare shapes exactly as drawn.",
        fig: { kind: "pixels", n: 4, cells: [[0, 0, "orange"], [0, 1, "orange"], [0, 2, "orange"], [1, 0, "orange"], [1, 1, "blue"], [1, 2, "blue"], [2, 0, "green"], [2, 1, "green"], [2, 2, "blue"], [3, 0, "green"], [3, 1, "pink"], [3, 2, "pink"], [3, 3, "pink"], [2, 3, "pink"], [1, 3, "purple"], [0, 3, "purple"]], alt: "A 4 by 4 square tiled by five coloured pieces" },
        example: { q: "L-shaped pieces of 4 squares are used without gaps or overlaps. How many are needed for a 4 × 6 rectangle? Can a 3 × 5 rectangle be covered?", steps: ["4 × 6 = 24 squares, so 24 ÷ 4 = 6 pieces. Two L pieces make a 2 × 4 block, and three such blocks make 4 × 6.", "3 × 5 = 15 squares, which is not a multiple of 4."], answer: "6 pieces; no" },
      },
      {
        title: "Counting squares in a grid",
        text: "Count size by size. An n × n grid has n² squares of side 1, (n − 1)² of side 2, and so on: a 3 × 3 grid has **9 + 4 + 1 = 14** squares.",
        remember: "In a grid that is not square, count separately for each size: a 2 × 3 grid has 6 + 2 = 8 squares.",
        example: { q: "How many squares of all sizes are in a 4 × 4 grid?", steps: ["Side 1: 4 × 4 = 16. Side 2: 3 × 3 = 9.", "Side 3: 2 × 2 = 4. Side 4: 1.", "16 + 9 + 4 + 1 = 30."], answer: "30" },
      },
      {
        title: "Matchstick grids",
        text: "A grid with r rows and c columns of squares has (r + 1) horizontal lines of c sticks and (c + 1) vertical lines of r sticks. To break all squares, remove sticks that are **shared** by many squares.",
        fig: { kind: "matchsticks", squares: 3, alt: "Three squares in a row made of 10 matchsticks" },
        example: { q: "How many matchsticks make a grid of 2 rows and 3 columns of squares?", steps: ["Horizontal: 2 + 1 = 3 lines of 3 sticks = 9.", "Vertical: 3 + 1 = 4 lines of 2 sticks = 8.", "9 + 8 = 17."], answer: "17 matchsticks" },
      },
      {
        title: "Tiling a floor",
        text: "The floor's area must be a multiple of the tile's area, but that is not enough: the tile's shape must fit the corners and edges too. Try placing tiles from one corner, row by row.",
        example: { q: "Can a 3 m × 8 m floor be covered exactly by 2 m × 2 m tiles?", steps: ["Area check: 24 m² ÷ 4 m² = 6 tiles, so the area fits.", "But the 3 m side cannot be filled by 2 m tiles (2 is too short, 4 too long)."], answer: "No, even though the area is right" },
      },
    ],
    tip: "Shade or number the pieces as you place them. A drawing shows a gap or an overlap that is easy to miss in your head.",
  }),
  "6-CT-9": T({
    intro: "A shape is symmetric when one half matches the other. Mirrors, folding and turning are three ways of testing symmetry.",
    concepts: [
      {
        title: "Lines of symmetry",
        text: "A line of symmetry splits a shape into two **mirror halves**. A regular polygon with n sides has n lines of symmetry.",
        table: [
          ["Shape", "Lines of symmetry"],
          ["Square", "4"],
          ["Rectangle (not a square)", "2"],
          ["Rhombus (not a square)", "2"],
          ["Isosceles trapezium", "1"],
          ["Equilateral triangle / regular hexagon", "3 / 6"],
        ],
        example: { q: "Add up the lines of symmetry of a square, a rhombus (not a square), an isosceles trapezium and a regular hexagon.", steps: ["Square 4, rhombus 2, isosceles trapezium 1, regular hexagon 6.", "4 + 2 + 1 + 6 = 13."], answer: "13" },
      },
      {
        title: "Symmetric letters and mirror words",
        text: "Letters with a **vertical** line: A H I M O T U V W X Y. Letters with a **horizontal** line: B C D E H I K O X. A side mirror flips left-right, so a word looks the same only if it reads the same backwards and every letter has a vertical line (WOW). A water image flips top-bottom (BOX).",
        example: { q: "Which of TOOT, MAM, NOON and HIDE look the same in a side mirror? Which of BOX, HIDE and CODE look the same in water?", steps: ["Side mirror: the word must read the same backwards with letters that have a vertical line. TOOT and MAM work; N has no vertical line; HIDE is not a palindrome.", "Water: every letter needs a horizontal line. B, O, X, H, I, D, E, C all have one."], answer: "TOOT and MAM; all three" },
      },
      {
        title: "Folding and cutting",
        text: "When a folded sheet is cut, every hole appears **twice**: once where it is cut and once as its mirror image across the fold. Two folds give four copies.",
        fig: { kind: "pixels", n: 6, cells: [[1, 1, "purple"], [1, 4, "purple"], [2, 2, "pink"], [2, 3, "pink"], [4, 1, "purple"], [4, 4, "purple"], [3, 2, "pink"], [3, 3, "pink"]], mirror: "middle", alt: "A pattern that is symmetric about the middle line" },
        example: { q: "A sheet is folded in half and then in half again. Two holes are cut through it away from the folds. How many holes are there when it is opened?", steps: ["Two folds make 4 layers.", "Each cut goes through all 4 layers: 2 × 4 = 8."], answer: "8 holes" },
      },
      {
        title: "Rotational symmetry",
        text: "A shape has rotational symmetry if it fits onto itself before a full turn. The smallest such turn is 360° ÷ (number of matching positions): a square fits after 90°, an equilateral triangle after 120°.",
        remember: "Mirror image = flip. Rotation = turn. A flipped shape cannot always be made by turning.",
        example: { q: "Give the order of rotational symmetry and the smallest turn for a regular hexagon, the letter S, the letter H and an equilateral triangle.", steps: ["Regular hexagon: fits 6 times, 360° ÷ 6 = 60°.", "S and H: fit after a half turn, order 2, 180°.", "Equilateral triangle: order 3, 120°."], answer: "6 (60°), 2 (180°), 2 (180°), 3 (120°)" },
      },
    ],
    tip: "Hold a pencil along the line you are testing and compare the squares or points pair by pair on each side.",
  }),
  "6-CT-10": T({
    intro: "Negative numbers are numbers less than zero. They describe temperatures below 0 °C, floors below the ground and money owed.",
    concepts: [
      {
        title: "Integers on a number line",
        text: "Integers are … −3, −2, −1, 0, 1, 2, 3, … Numbers get **bigger to the right**. So −2 > −7, because −2 is to the right of −7.",
        fig: { kind: "numberline", min: -6, max: 6, step: 1, labelEvery: 1, marks: [{ v: -4, label: "−4", colour: "blue" }, { v: 3, label: "+3", colour: "orange" }], alt: "A number line from −6 to 6 with −4 and 3 marked" },
        example: { q: "Arrange −7, 3, −2, 0, −12 and 5 from smallest to largest. What is the difference between the largest and the smallest?", steps: ["On the number line, the further left, the smaller: −12, −7, −2, 0, 3, 5.", "5 − (−12) = 5 + 12 = 17."], answer: "−12 < −7 < −2 < 0 < 3 < 5; difference 17" },
      },
      {
        title: "Adding and subtracting",
        text: "Adding a positive number moves **right**; adding a negative number moves **left**. Subtracting a number is the same as adding its opposite: 5 − (−3) = 5 + 3 = 8.",
        example: { q: "Work out −8 + 15 − (−6) + (−9).", steps: ["−8 + 15 = 7.", "Subtracting −6 is adding 6: 7 + 6 = 13.", "Adding −9 is subtracting 9: 13 − 9 = 4."], answer: "4" },
      },
      {
        title: "Tokens and scorecards",
        text: "Think of +1 and −1 tokens: a pair of +1 and −1 makes 0. A scorecard that adds the amount above a target and subtracts the amount below it gives (cost − target) for each item; the total is the sum of these.",
        remember: "A positive plus a negative: subtract the sizes and keep the sign of the bigger one. 8 + (−11) = −3.",
        example: { q: "The target price is ₹50. Five items cost ₹62, ₹45, ₹50, ₹38 and ₹71. What is the scorecard total, and what is the total cost?", steps: ["Each item scores cost − 50: +12, −5, 0, −12, +21.", "Total: 12 − 5 + 0 − 12 + 21 = 16.", "Total cost = 5 × 50 + 16 = 266."], answer: "+16; ₹266" },
      },
      {
        title: "Series with negative numbers",
        text: "Many series simply keep subtracting: 48, 34, 20, 6, −8, … (subtract 14). Some series are two series mixed: look at the odd and even positions separately.",
        example: { q: "Find the next two terms: 15, 8, 12, 4, 9, 0, ?, ?", steps: ["Odd positions: 15, 12, 9 (subtract 3), so next is 6.", "Even positions: 8, 4, 0 (subtract 4), so next is −4."], answer: "6, −4" },
      },
    ],
    tip: "Draw a small number line and move along it for each step. Lifts, temperatures and scores all become simple jumps.",
  }),
};
