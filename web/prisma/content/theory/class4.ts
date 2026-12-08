// Class 4 "Learn it" theory, matched to the concepts in Think, Play & Solve Help Book · Class 4.
import { T, type ChapterTheory } from "./types";

export const THEORY4: Record<string, ChapterTheory> = {
  "4-CT-1": T({
    intro: "A cube can be opened out into a flat net. Shapes can be cut, coloured and counted with clear rules.",
    concepts: [
      {
        title: "Nets of a cube",
        text: "A **net** is a flat shape that folds up into a solid. A cube's net has **6 squares**. When folded, squares that are **one square apart in a straight line** become **opposite faces**.",
        fig: { kind: "lettergrid", rows: [".T..", "PQRS", "..U."], colour: "blue", alt: "A cube net with letters T, P, Q, R, S, U" },
        remember: "Opposite faces never touch. On a dice, opposite faces add up to 7.",
        example: { q: "The net above is folded into a cube. Which letter is opposite T, and which letters share an edge with Q?", steps: ["In the row P Q R S, faces one square apart are opposite: P and R, Q and S.", "T and U are the two flaps; they fold to the top and the bottom, so they are opposite.", "Q touches every face except the one opposite it (S)."], answer: "U is opposite T; Q shares an edge with P, R, T and U" },
      },
      {
        title: "Cutting shapes",
        text: "One straight cut across a square can make a triangle and a pentagon, two triangles, two rectangles, or a triangle and a quadrilateral. The cut adds new corners where it meets the edges.",
        example: { q: "One straight cut cuts off a corner of a square sheet. How many corners do the two pieces have altogether?", steps: ["The small piece is a triangle: 3 corners.", "The big piece keeps 3 corners of the square and gets 2 new ones where the cut meets the edges: 5 corners (a pentagon).", "3 + 5 = 8."], answer: "8 corners" },
      },
      {
        title: "Counting hidden triangles",
        text: "Count small triangles first, then triangles made of 2, 3 or 4 small ones. A square with both diagonals has 4 small and 4 larger triangles: **8** in all.",
        example: { q: "Two lines are drawn from the top corner of a triangle down to its base. How many triangles are there in the figure?", steps: ["The base now has 4 points on it.", "Every triangle uses the top corner and two of these points.", "Small ones: 3. Made of two: 2. The whole triangle: 1.", "3 + 2 + 1 = 6."], answer: "6 triangles" },
      },
      {
        title: "Colouring faces",
        text: "To colour a solid so that faces sharing an edge are different, find the face that touches the most others. On a cube, give each pair of **opposite faces** the same colour: 3 colours are enough.",
        example: { q: "What is the least number of colours needed to paint a square pyramid so that faces sharing an edge are different?", steps: ["The square base shares an edge with all 4 triangles, so it needs its own colour.", "The 4 triangles go round in a ring; each touches the two next to it.", "Colour them in turn with two colours: red, blue, red, blue.", "1 + 2 = 3."], answer: "3 colours" },
      },
      {
        title: "Hidden faces of stacked cubes",
        text: "Each cube has 6 faces. Faces that touch the floor or another cube cannot be seen. **Hidden faces = 6 × cubes − visible faces**.",
        example: { q: "4 cubes are placed in a straight row on the floor. How many of their faces are hidden?", steps: ["4 cubes have 4 × 6 = 24 faces.", "4 faces touch the floor.", "There are 3 joins, and each join hides 2 faces: 3 × 2 = 6.", "4 + 6 = 10 hidden (so 14 can be seen)."], answer: "10 faces" },
      },
    ],
    tip: "Make a paper net and fold it. Once you have seen it fold, you can picture it in your head.",
  }),
  "4-CT-2": T({
    intro: "We follow paths and turns, count different routes, and imagine how block towers look from the top, front and side.",
    concepts: [
      {
        title: "Following paths and turns",
        text: "When walking a path, notice every **turn**: a right turn is a quarter turn clockwise, a left turn anticlockwise. Your **left and right** depend on which way you are facing, not on the page.",
        fig: { kind: "gridmap", rows: 4, cols: 5, path: [[3, 0], [3, 2], [1, 2], [1, 4]], items: [{ r: 3, c: 0, icon: "🐝" }, { r: 1, c: 4, icon: "🌻" }], alt: "A path with turns on a grid" },
        example: { q: "Ravi faces north. He turns right, turns right again, turns left and then makes a half turn. Which way does he face now?", steps: ["Right from north: east.", "Right again: south.", "Left from south: east.", "A half turn from east: west."], answer: "West" },
      },
      {
        title: "Counting paths",
        text: "To count paths that only go one way (for example, right or down), write at each point **how many ways there are to reach it**. Each number is the sum of the numbers you can arrive from.",
        example: { q: "Roads form a grid 3 blocks wide and 2 blocks tall. Moving only right or up, how many shortest paths go from the bottom-left corner to the top-right corner?", steps: ["Bottom row of corners: 1, 1, 1, 1 (only one way along the edge).", "Middle row: 1, 1 + 1 = 2, 2 + 1 = 3, 3 + 1 = 4.", "Top row: 1, 1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10."], answer: "10 paths" },
      },
      {
        title: "Views of block towers",
        text: "From the **top** you see the top of every tower: one square for each tower, whatever its height. From the **front** you see how tall each column is. From the **side** you see the tallest tower in each row.",
        fig: { kind: "cubes", heights: [1, 3, 2], colour: "green", alt: "Towers of 1, 3 and 2 cubes" },
        remember: "The top view shows WHERE the towers are; the front view shows HOW TALL they are.",
        example: { q: "Towers of 2, 4, 1 and 3 cubes stand in a row from left to right. How many squares do you see from the top, from the front and from the left side?", steps: ["Top: one square for each tower = 4.", "Front: you see every column = 2 + 4 + 1 + 3 = 10.", "Left side: the towers hide each other, so you see only the tallest = 4."], answer: "Top 4, front 10, side 4" },
      },
    ],
    tip: "Put your finger on the start and trace the path one step at a time, saying each turn out loud.",
  }),
  "4-CT-3": T({
    intro: "Numbers are odd or even. Knowing how odd and even numbers behave helps solve tricks and puzzles.",
    concepts: [
      {
        title: "Odd and even",
        text: "**Even** numbers can be put in pairs with nothing left over and end in 0, 2, 4, 6 or 8. **Odd** numbers always have one left over and end in 1, 3, 5, 7 or 9.",
        table: [["", "Even", "Odd"], ["Even +", "Even", "Odd"], ["Odd +", "Odd", "Even"], ["Even ×", "Even", "Even"], ["Odd ×", "Even", "Odd"]],
        remember: "A product is odd only when BOTH numbers are odd.",
        example: { q: "Without working them out, is 23 + 45 + 67 + 89 + 11 odd or even? Is 13 × 15 × 17 odd or even?", steps: ["All five numbers in the sum are odd. Two odds make an even, so four odds make an even and the fifth makes it odd.", "Odd × odd = odd, so the product of three odd numbers is odd."], answer: "Both are odd (235 and 3315)" },
      },
      {
        title: "Parity: the coin-flip magic",
        text: "**Parity** means whether something is odd or even. If every row and column of coins has an even number of black coins, flipping one coin makes its row AND its column odd. The odd row and odd column meet at the flipped coin, so you can find it!",
        fig: { kind: "pixels", n: 4, cells: [[0, 0, "purple"], [0, 1, "purple"], [1, 1, "purple"], [1, 2, "purple"], [2, 2, "purple"], [2, 3, "purple"], [3, 0, "purple"], [3, 3, "purple"]], alt: "A grid of coins: every row and every column has 2 black (purple) coins" },
        example: { q: "In a 4 × 4 grid every row and column had an even number of black coins. Then one coin was flipped. Now the rows have 2, 2, 3, 2 black coins and the columns have 2, 3, 2, 2. Which coin was flipped?", steps: ["Row 3 is the only odd row.", "Column 2 is the only odd column.", "They meet at one coin. Row 3 went from 2 to 3, so it turned from white to black."], answer: "The coin in row 3, column 2" },
      },
      {
        title: "Consecutive numbers",
        text: "**Consecutive** numbers come one after another: 7, 8, 9. Consecutive **odd** numbers go up by 2: 3, 5, 7, 9. Consecutive **even** numbers also go up by 2: 4, 6, 8.",
        example: { q: "Three consecutive odd numbers add up to 63. What is the largest of them?", steps: ["The middle number is 63 ÷ 3 = 21.", "Consecutive odd numbers go up by 2: 19, 21, 23.", "Check: 19 + 21 + 23 = 63."], answer: "23" },
      },
      {
        title: "Number patterns",
        text: "To find a rule, look at what changes each time: +2, ×2, or adding a growing amount (+1, +2, +3 …). Check that the rule works for **every** step.",
        example: { q: "What comes next: 3, 4, 7, 12, 19, ?", steps: ["The jumps are +1, +3, +5, +7.", "The jumps are odd numbers in order, so the next jump is +9.", "19 + 9 = 28."], answer: "28" },
      },
    ],
    tip: "Before trying lots of numbers, ask: must the answer be odd or even? It can cross out half the choices at once.",
  }),
  "4-CT-4": T({
    intro: "We sort numbers step by step, build and compare 4-digit numbers, and use place value to solve digit puzzles.",
    concepts: [
      {
        title: "Sorting networks",
        text: "In a **sorting network**, numbers travel along lines. At each **comparator** (a link between two lines) the two numbers are compared: the smaller goes up, the bigger goes down. After all comparators, the numbers come out in order.",
        remember: "A sorting network always does the same comparisons, whatever numbers go in. That is an algorithm.",
        example: { q: "7, 3, 9, 1 enter a sorting network on lines 1 to 4 (top to bottom). Comparators join lines 1–2 and 3–4, then lines 1–3 and 2–4. What is on each line now?", steps: ["Lines 1–2: 7 and 3 → 3 up, 7 down. Lines 3–4: 9 and 1 → 1 up, 9 down. Now 3, 7, 1, 9.", "Lines 1–3: 3 and 1 → 1 up, 3 down. Lines 2–4: 7 and 9 → 7 up, 9 down.", "Now 1, 7, 3, 9: the smallest and biggest are in place, but lines 2 and 3 still need one more comparator."], answer: "1, 7, 3, 9" },
      },
      {
        title: "4-digit numbers and place value",
        text: "In 4,527 the 4 is worth **4 thousand**, 5 is 5 hundreds, 2 is 2 tens and 7 is 7 ones.",
        fig: { kind: "abacus", labels: ["Th", "H", "T", "O"], beads: [4, 5, 2, 7], alt: "An abacus showing 4527" },
        example: { q: "What is the difference between the place values of the two 6s in 6,463?", steps: ["The first 6 is in the thousands place: 6000.", "The second 6 is in the tens place: 60.", "6000 − 60 = 5940."], answer: "5940" },
      },
      {
        title: "Comparing numbers",
        text: "Compare from the **left**: thousands first, then hundreds, tens, ones. The first place where the digits differ decides which number is bigger.",
        example: { q: "Arrange 4,089, 4,809, 4,098 and 4,890 from smallest to largest.", steps: ["All have 4 thousands.", "Hundreds: 4,089 and 4,098 have 0; 4,809 and 4,890 have 8.", "Tens: 4,089 (8) < 4,098 (9) and 4,809 (0) < 4,890 (9)."], answer: "4,089 < 4,098 < 4,809 < 4,890" },
      },
      {
        title: "Largest and smallest numbers",
        text: "For the **largest** number, arrange digits from biggest to smallest; for the **smallest**, from smallest to biggest, but never start with 0.",
        example: { q: "Using 0, 3, 5 and 8 once each, find the difference between the largest and the smallest 4-digit numbers.", steps: ["Largest: digits from biggest to smallest = 8530.", "Smallest: 0 cannot be first, so start with 3, then 0, 5, 8 = 3058.", "8530 − 3058 = 5472."], answer: "5472" },
      },
    ],
    tip: "When a digit is unknown (X), try the comparison place by place from the left.",
  }),
  "4-CT-5": T({
    intro: "A fraction names equal parts of a whole or of a group. Fractions help us share and measure.",
    concepts: [
      {
        title: "Fractions of a shape",
        text: "A **fraction** has a top number (how many parts are taken) and a bottom number (how many **equal** parts in all). 3/8 means 3 of 8 equal parts.",
        fig: { kind: "fraction", shape: "bar", parts: 8, shaded: 3, colour: "green", alt: "3 of 8 parts shaded" },
        remember: "The parts must be equal. Two half-squares make one whole square.",
        example: { q: "A rectangle is cut into 12 equal parts. 1/4 of it is coloured red and 1/3 is coloured blue. What fraction is not coloured?", steps: ["1/4 of 12 parts = 3 parts red.", "1/3 of 12 parts = 4 parts blue.", "12 − 3 − 4 = 5 parts left."], answer: "5/12" },
      },
      {
        title: "Fractions of a quantity",
        text: "To find a fraction of an amount, divide by the bottom number and multiply by the top. A quarter of 60 = 60 ÷ 4 = 15; three quarters = 15 × 3 = 45.",
        example: { q: "Riya had ₹120. She spent 3/4 of it on books and then 1/3 of what was left on a pen. How much money is left?", steps: ["1/4 of 120 = 30, so 3/4 = 90 spent on books. 120 − 90 = 30 left.", "1/3 of 30 = 10 spent on the pen.", "30 − 10 = 20."], answer: "₹20" },
      },
      {
        title: "Comparing fractions",
        text: "With the **same bottom number**, more parts means more: 5/8 > 3/8. With the **same top number**, more parts means smaller parts: 1/3 > 1/4.",
        fig: { kind: "sequence", frames: [{ kind: "fraction", shape: "circle", parts: 3, shaded: 1, colour: "red", alt: "" }, { kind: "fraction", shape: "circle", parts: 4, shaded: 1, colour: "blue", alt: "" }], alt: "One third is bigger than one quarter" },
        example: { q: "Arrange 2/9, 2/5, 2/7 and 4/9 from smallest to largest.", steps: ["Same top number 2: more parts means smaller parts, so 2/9 < 2/7 < 2/5.", "2/5 is the same as 4/10, and 4/10 < 4/9 (tenths are smaller than ninths)."], answer: "2/9 < 2/7 < 2/5 < 4/9" },
      },
      {
        title: "Equal sharing",
        text: "If ₹72 buys some notebooks of the same price, the price must divide 72 exactly. Sharing equally always means **dividing with nothing left over**.",
        example: { q: "₹72 buys some notebooks, all at the same price. The price is more than ₹10 but less than ₹20. How many notebooks could have been bought?", steps: ["The price must divide 72 exactly.", "Numbers from 11 to 19 that divide 72: 12 (72 ÷ 12 = 6) and 18 (72 ÷ 18 = 4)."], answer: "6 notebooks at ₹12 or 4 notebooks at ₹18" },
      },
    ],
    tip: "Draw the whole as a bar and split it. Pictures make fraction puzzles much easier.",
  }),
  "4-CT-6": T({
    intro: "We measure lengths, add up perimeters and find the shortest way from one place to another.",
    concepts: [
      {
        title: "Measuring and comparing lengths",
        text: "Lengths are measured in **mm, cm, m and km**. 10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km. Always compare lengths in the **same unit**.",
        example: { q: "Arrange 2 m 5 cm, 250 cm, 2100 mm and 2 m 45 cm from shortest to longest.", steps: ["Change all to cm: 2 m 5 cm = 205 cm, 2100 mm = 210 cm, 2 m 45 cm = 245 cm.", "205 < 210 < 245 < 250."], answer: "2 m 5 cm, 2100 mm, 2 m 45 cm, 250 cm" },
      },
      {
        title: "Perimeter",
        text: "The **perimeter** is the distance all the way round a shape. Count the outside edges only. Removing a corner block can keep the perimeter the same; removing a middle block can make it bigger.",
        fig: { kind: "pixels", n: 4, cells: [[1, 0, "orange"], [1, 1, "orange"], [1, 2, "orange"], [2, 1, "orange"]], alt: "A shape made of 4 squares" },
        example: { q: "A 5 cm × 3 cm rectangle has a 1 cm square cut out of one corner. What is the perimeter of the new shape?", steps: ["The rectangle's perimeter is 5 + 3 + 5 + 3 = 16 cm.", "The cut removes 1 cm from two sides but adds two new 1 cm edges inside the corner.", "So the perimeter does not change."], answer: "16 cm" },
      },
      {
        title: "Shortest paths",
        text: "To find the **shortest route** between two places on a road map, add the lengths of each possible route and compare. On a grid, the shortest path uses only the moves that bring you closer.",
        remember: "A straight route is shortest, but obstacles can force a detour.",
        example: { q: "Route A: Home → Park 350 m, Park → School 480 m. Route B: Home → Market 520 m, Market → School 290 m. Route C: Home → Temple 400 m, Temple → Market 150 m, Market → School 290 m. Which route is shortest?", steps: ["A: 350 + 480 = 830 m.", "B: 520 + 290 = 810 m.", "C: 400 + 150 + 290 = 840 m."], answer: "Route B, 810 m" },
      },
    ],
    tip: "For perimeter, walk your pencil round the outside and count every edge as you pass it.",
  }),
  "4-CT-7": T({
    intro: "Money problems, collecting and removing, and number puzzles all need careful step-by-step thinking.",
    concepts: [
      {
        title: "Spending and comparing",
        text: "If two people start with the same money and one spends ₹80 more, the other has **₹80 more left**. Differences stay the same when both change by the same amount.",
        example: { q: "Anu and Binu each had ₹500. Anu spent ₹180 and Binu spent ₹95. Then each got ₹50 from their aunt. Who has more now, and by how much?", steps: ["Anu: 500 − 180 + 50 = 370. Binu: 500 − 95 + 50 = 455.", "455 − 370 = 85.", "Quick check: the difference is just 180 − 95, because both started and gained the same."], answer: "Binu, by ₹85" },
      },
      {
        title: "Adding and removing in steps",
        text: "When things are taken out and put in, keep a running total and write it after **each** step.",
        example: { q: "A box has 48 apples. 15 are taken out, 21 are put in, and then half of the apples are taken out. How many are left?", steps: ["48 − 15 = 33.", "33 + 21 = 54.", "Half of 54 = 27 taken out, so 27 left."], answer: "27 apples" },
      },
      {
        title: "Symbol and digit puzzles",
        text: "When symbols stand for numbers or operations (★ = +, ◆ = −), rewrite the puzzle with numbers first. When letters stand for digits, use the **ones column** first and check each guess.",
        remember: "The largest 2-digit number with different digits is 98; the smallest is 10.",
        example: { q: "AB and BA are 2-digit numbers made from digits A and B. AB + BA = 99 and A − B = 5. What is AB?", steps: ["AB + BA = 11 × (A + B), so A + B = 99 ÷ 11 = 9.", "A + B = 9 and A − B = 5 give A = 7, B = 2.", "Check: 72 + 27 = 99."], answer: "72" },
      },
    ],
    tip: "Rewrite a puzzle in plain numbers before you start solving it.",
  }),
  "4-CT-8": T({
    intro: "We compare weights with balances and measure liquids with jugs and buckets.",
    concepts: [
      {
        title: "Balance puzzles",
        text: "A **level** balance means both sides weigh the same. You can **replace** something with what it balances, or take the same thing off both sides.",
        fig: { kind: "balance", left: { icon: "🍍", n: 2 }, right: [500, 100], unit: "g", alt: "Two pineapples balance 600 g" },
        example: { q: "3 apples and 1 melon balance 1 kg 200 g. 1 melon balances 5 apples. What does a melon weigh?", steps: ["Replace the melon with 5 apples: 8 apples balance 1200 g.", "1 apple = 1200 ÷ 8 = 150 g.", "1 melon = 5 × 150 = 750 g."], answer: "750 g" },
      },
      {
        title: "Litres and buckets",
        text: "To measure an exact amount with buckets, combine **filling** and **pouring away**. With 4 L and 1 L buckets you can measure 5 L (4 + 1) or 3 L (4 − 1).",
        fig: { kind: "jug", max: 1000, step: 100, labelEvery: 2, level: 600, unit: "ml", alt: "A jug with 600 mL" },
        remember: "1 litre = 1000 mL and 1 kg = 1000 g.",
        example: { q: "You have a 5 L bucket and a 3 L bucket. How can you measure exactly 4 L?", steps: ["Fill the 5 L bucket and pour into the 3 L bucket: 2 L stay in the 5 L bucket.", "Empty the 3 L bucket and pour the 2 L into it.", "Fill the 5 L bucket again and top up the 3 L bucket (it takes 1 L)."], answer: "4 L is left in the 5 L bucket" },
      },
      {
        title: "Heavier, taller: putting things in order",
        text: "With clues like 'A is heavier than B', draw the people in order from lightest to heaviest. Use **one clue at a time** and check them all at the end.",
        example: { q: "P is heavier than Q. R is lighter than Q. S is heavier than P. T is heavier than Q but lighter than P. Who is the second lightest?", steps: ["R is below Q; T is between Q and P; S is above P.", "Lightest to heaviest: R, Q, T, P, S."], answer: "Q" },
      },
    ],
    tip: "Write the balance as a number sentence: 2 ○ = 1 □. Then replace step by step.",
  }),
  "4-CT-9": T({
    intro: "Equal groups lead to multiplication and division. Doubling and tripling make numbers grow very quickly.",
    concepts: [
      {
        title: "Multiplying and dividing",
        text: "**Multiplication** puts equal groups together; **division** splits a total into equal groups. They undo each other: 6 × 4 = 24, so 24 ÷ 4 = 6.",
        fig: { kind: "icons", items: Array.from({ length: 12 }, () => ({ icon: "🥚" })), cols: 6, alt: "12 eggs in 2 rows of 6" },
        example: { q: "Eggs are packed in trays of 2 rows of 6. A shop has 150 eggs. How many full trays can it fill, and how many eggs are left over?", steps: ["One tray holds 2 × 6 = 12 eggs.", "12 × 12 = 144, and 12 × 13 = 156 is too many.", "150 − 144 = 6."], answer: "12 trays, 6 eggs left over" },
      },
      {
        title: "Doubling and halving",
        text: "When something **doubles** every day, the day before it was full it was **half full**. Working backwards, halve once for each day.",
        example: { q: "Water lilies double every day and cover a pond on day 20. On which day was a quarter of the pond covered?", steps: ["Day 19: half covered (it doubled to full on day 20).", "Day 18: a quarter covered."], answer: "Day 18" },
      },
      {
        title: "'Times as many' puzzles",
        text: "'Four times the number' means 4 groups of the number. If adding 36 to a number makes it four times as big, then 36 is **3 times** the number, so the number is 12.",
        remember: "Draw bars: one bar for the number, four bars for four times. The difference is three bars.",
        example: { q: "When 45 is added to a number, it becomes 4 times as big. What is the number?", steps: ["4 times the number = the number + 3 more times the number.", "So 45 = 3 times the number.", "45 ÷ 3 = 15. Check: 15 + 45 = 60 = 4 × 15."], answer: "15" },
      },
      {
        title: "Multiples in a row",
        text: "Positions that are multiples of 12 in a row of 60 are 12, 24, 36, 48 and 60: one every 12 places.",
        example: { q: "In a row of 60 chairs, every 4th chair is red and every 6th chair is blue. How many chairs are both red and blue?", steps: ["A chair is both if its place is a multiple of 4 and of 6, that is, of 12.", "Multiples of 12 up to 60: 12, 24, 36, 48, 60."], answer: "5 chairs" },
      },
    ],
    tip: "Bar drawings turn 'times as many' sentences into simple pictures.",
  }),
  "4-CT-10": T({
    intro: "Big animals and big numbers: we use digits, money and logical rules to solve puzzles.",
    concepts: [
      {
        title: "Digit puzzles",
        text: "Clues like 'one even digit occurs twice' limit which digits can be used. List the possibilities in an organised way, then count them.",
        example: { q: "Using only the digits 1, 2 and 3, how many 3-digit numbers have one digit used exactly twice and another digit used once?", steps: ["Choose the repeated digit: 3 ways. Choose the single digit: 2 ways.", "Place the single digit first, second or third: 3 ways (for example 112, 121, 211).", "3 × 2 × 3 = 18."], answer: "18 numbers" },
      },
      {
        title: "Money and differences",
        text: "If Asha has ₹15 more than Bina, write Asha = Bina + 15. Comparing everyone with **one person** makes the puzzle easy.",
        example: { q: "Asha has ₹15 more than Bina. Chetan has ₹10 less than Bina. Together they have ₹155. How much does Bina have?", steps: ["Write everyone using Bina: Asha = Bina + 15, Chetan = Bina − 10.", "3 × Bina + 15 − 10 = 155, so 3 × Bina = 150.", "Bina = 50."], answer: "₹50" },
      },
      {
        title: "Reversed numbers",
        text: "Reversing a number swaps its digits around: 123 becomes 321. A number that is the **same** when reversed is a **palindrome**, like 12321.",
        example: { q: "How many 3-digit palindromes have digits that add up to 10?", steps: ["A palindrome looks like ABA, so A + B + A = 10.", "A = 1, B = 8; A = 2, B = 6; A = 3, B = 4; A = 4, B = 2; A = 5, B = 0.", "A = 6 would need B = −2, so stop."], answer: "5 (181, 262, 343, 424, 505)" },
      },
      {
        title: "Rules in rows and columns",
        text: "In grid puzzles every row and column follows the **same rule**. Find the rule from a complete row, then check it on a complete column before using it.",
        example: { q: "Every row follows the same rule: 3, 5, 15 | 4, 6, 24 | 7, 2, ?", steps: ["Try the first row: 3 × 5 = 15.", "Check the second row: 4 × 6 = 24. The rule works.", "7 × 2 = 14."], answer: "14" },
      },
    ],
    tip: "Pick one person or one number as the 'base' and describe everything else from it.",
  }),
  "4-CT-11": T({
    intro: "Folding, mirrors and symmetry help us see how shapes match and flip.",
    concepts: [
      {
        title: "Lines of symmetry",
        text: "A **line of symmetry** splits a shape into two halves that match when folded. Some letters have a **vertical** line (A, M, T), some a **horizontal** one (B, D, E), some both (H, I, O) and some none (F, P).",
        fig: { kind: "pixels", n: 6, cells: [[1, 1, "blue"], [1, 4, "blue"], [2, 2, "pink"], [2, 3, "pink"], [3, 2, "pink"], [3, 3, "pink"], [4, 1, "blue"], [4, 4, "blue"]], mirror: "middle", alt: "A symmetric design with its line of symmetry" },
        example: { q: "How many of the letters H, O, X, A, E, I, M have both a vertical and a horizontal line of symmetry?", steps: ["Vertical only: A, M. Horizontal only: E.", "Both: H, O, X, I."], answer: "4 letters" },
      },
      {
        title: "Mirror images",
        text: "A **vertical mirror** swaps left and right; a **horizontal mirror** (like water) swaps top and bottom. Squares near the mirror stay near the mirror.",
        remember: "In a mirror, each point moves to the same distance on the other side of the mirror line.",
        example: { q: "The word BOX is held up to a mirror standing on its right, and then seen in still water below it. Which letters look the same in each?", steps: ["A side mirror needs a vertical line of symmetry: O and X have one, B does not.", "Water needs a horizontal line of symmetry: B, O and X all have one."], answer: "Side mirror: O and X; water: B, O and X" },
      },
      {
        title: "Folding and punching",
        text: "When folded paper is punched, the hole goes through **every layer**. When you unfold it, each hole appears again, reflected across each fold line.",
        example: { q: "A square sheet is folded in half three times. Then 2 holes are punched through it. How many holes are there when it is opened?", steps: ["Each fold doubles the layers: 2, 4, 8.", "Each punch goes through all 8 layers.", "2 × 8 = 16."], answer: "16 holes" },
      },
    ],
    tip: "Unfold in your head one fold at a time, starting with the LAST fold.",
  }),
  "4-CT-12": T({
    intro: "Clocks and calendars help us work out durations, schedules and days of the week.",
    concepts: [
      {
        title: "Durations",
        text: "To find how long something lasts, count from the start time to the end time: first to the next hour, then whole hours, then minutes.",
        fig: { kind: "clock", h: 9, m: 45, alt: "A clock showing 9:45" },
        example: { q: "A film starts at 9:45 am and lasts 2 hours 35 minutes. When does it end?", steps: ["9:45 to 10:00 is 15 minutes; 2 h 20 min are left.", "10:00 + 2 hours = 12:00.", "12:00 + 20 minutes = 12:20 pm."], answer: "12:20 pm" },
      },
      {
        title: "Repeating schedules",
        text: "If something repeats every few days (work 5 days, rest 1), the pattern repeats every 6 days. Find the **cycle length** first, then use it to jump ahead.",
        example: { q: "A guard works 5 days and then rests 1 day. He starts work on Monday the 1st. On which date and day is his 3rd rest day?", steps: ["The pattern repeats every 6 days, so rest days are the 6th, 12th and 18th.", "The 18th is 17 days after the 1st; 17 = 2 weeks + 3 days.", "Monday + 3 days = Thursday."], answer: "Thursday the 18th" },
      },
      {
        title: "Calendars and days of the week",
        text: "Days repeat every **7 days**. 30 days later is 2 days further on in the week (30 = 4 weeks + 2 days). A **leap year** has 29 days in February and 366 days in all.",
        remember: "April, June, September and November have 30 days. February has 28 (29 in a leap year). The rest have 31.",
        example: { q: "1 January 2025 was a Wednesday. What day was 1 March 2025?", steps: ["From 1 January to 1 March: 31 (January) + 28 (February) = 59 days.", "59 = 8 weeks + 3 days.", "Wednesday + 3 days = Saturday."], answer: "Saturday" },
      },
      {
        title: "Fast and slow clocks",
        text: "A clock that **loses** 10 minutes every hour shows 50 minutes for each real hour. After 3 real hours it is 30 minutes behind.",
        example: { q: "A clock gains 5 minutes every hour. It is set right at 8:00 am. What does it show at 2:00 pm?", steps: ["From 8:00 am to 2:00 pm is 6 hours.", "It gains 6 × 5 = 30 minutes.", "It shows 2:00 + 30 minutes."], answer: "2:30 pm" },
      },
    ],
    tip: "Use a number line of hours or a mini calendar to count, instead of doing it all in your head.",
  }),
  "4-CT-13": T({
    intro: "At the museum we compare, share, solve 'times as many' puzzles and decide which clues are enough.",
    concepts: [
      {
        title: "Comparing with 'times as many'",
        text: "'A ship carries five times as many as a boat' means ship = 5 × boat. If you know one, you can find the other.",
        example: { q: "A ship carries 5 times as many people as a boat. Together they carry 180 people. How many does the ship carry?", steps: ["Ship + boat = 5 boats + 1 boat = 6 boats.", "6 boats = 180, so 1 boat = 30.", "Ship = 5 × 30 = 150."], answer: "150 people" },
      },
      {
        title: "Cutting a cube into small cubes",
        text: "If a cube is cut into **27** equal cubes, there are 3 along each edge (3 × 3 × 3 = 27). So each small cube's side is the big side ÷ 3.",
        fig: { kind: "cubes", heights: [3, 3, 3], colour: "purple", alt: "A front view of a cube built from small cubes" },
        example: { q: "A cube with 12 cm sides is cut into 64 equal small cubes. How long is each small cube's side?", steps: ["4 × 4 × 4 = 64, so there are 4 small cubes along each edge.", "12 ÷ 4 = 3."], answer: "3 cm" },
      },
      {
        title: "Symbol equations",
        text: "When shapes stand for numbers (△ + △ = 10), solve the **simplest equation** first, then put that value into the others.",
        example: { q: "△ + △ = 14, △ + ○ = 12 and ○ × □ = 25. What is □?", steps: ["△ + △ = 14, so △ = 7.", "7 + ○ = 12, so ○ = 5.", "5 × □ = 25, so □ = 5."], answer: "5" },
      },
      {
        title: "Is the information enough?",
        text: "Some questions ask whether given statements are **sufficient**. Check each statement on its own, then both together. Only say 'enough' if there is exactly one possible answer.",
        remember: "Enough information = only ONE answer is possible.",
        example: { q: "How old is Ravi? Statement 1: Ravi is 3 years older than Sita. Statement 2: Sita is 9 years old.", steps: ["Statement 1 alone: Sita's age is unknown, so Ravi's is too.", "Statement 2 alone says nothing about Ravi.", "Together: 9 + 3 = 12. Exactly one answer, so both together are enough."], answer: "Both statements together are needed: 12 years" },
      },
    ],
    tip: "Start with the clue that tells you the most, and use its answer in the next clue.",
  }),
  "4-CT-14": T({
    intro: "Data is information we collect. Tables, charts and surveys help us find answers and patterns.",
    concepts: [
      {
        title: "Reading tables",
        text: "A **table** has rows and columns. Read across a row and down a column to find one value. To compare, add up a row or a column.",
        table: [["Name", "Maths", "EVS", "Total"], ["A", "18", "15", "33"], ["B", "16", "19", "35"]],
        example: { q: "Use the table above. Who has the higher total, and in which subject is the gap between A and B bigger?", steps: ["Totals: A = 18 + 15 = 33, B = 16 + 19 = 35. B is higher.", "Maths gap: 18 − 16 = 2. EVS gap: 19 − 15 = 4."], answer: "B has the higher total; the gap is bigger in EVS" },
      },
      {
        title: "Bar charts and patterns",
        text: "A **bar chart** shows amounts as bars. Read the scale carefully. If the bars follow a pattern (each month 5 more), you can predict the next one.",
        fig: { kind: "bars", title: "Notebooks sold", labels: ["Jan", "Feb", "Mar", "Apr"], values: [10, 15, 20, 25], step: 5, showValues: true, alt: "Bar chart rising by 5 each month" },
        example: { q: "A shop sold 20 bags in January, 25 in February, 30 in March and 35 in April. If the pattern goes on, in which month will it first sell more than 50 bags?", steps: ["Each month adds 5: May 40, June 45, July 50.", "50 is not more than 50, so the next month: August 55."], answer: "August" },
      },
      {
        title: "Marks with plus and minus",
        text: "When a test gives marks for correct answers and takes marks away for wrong ones, **score = correct × marks − wrong × penalty**.",
        example: { q: "A test gives 4 marks for each correct answer and takes away 1 mark for each wrong one. Riya answered 25 questions and scored 60. How many were correct?", steps: ["If all 25 were wrong, she would get −25.", "Each wrong answer changed to a correct one adds 4 + 1 = 5 marks.", "From −25 to 60 is 85 more marks: 85 ÷ 5 = 17 correct. Check: 68 − 8 = 60."], answer: "17 correct" },
      },
      {
        title: "Logical deductions",
        text: "In 'who is who' puzzles, make a **grid** with people down the side and options across the top. Put ✓ and ✗ from each clue until only one choice is left in each row.",
        example: { q: "Amit, Bela and Chetan each like a different fruit: apple, banana or mango. Amit likes neither apple nor mango. Bela does not like apple. Who likes mango?", steps: ["Amit: not apple, not mango, so banana.", "Bela: not apple, and banana is taken, so mango.", "Chetan gets apple."], answer: "Bela" },
      },
    ],
    tip: "Make a table before you start. Organised data answers questions quickly.",
  }),
};
