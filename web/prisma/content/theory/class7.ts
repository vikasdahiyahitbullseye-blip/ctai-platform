// Class 7 "Learn it" theory, matched to the concepts in Think, Play & Solve Help Book · Class 7.
import { T, type ChapterTheory } from "./types";

export const THEORY7: Record<string, ChapterTheory> = {
  "7-CT-1": T({
    intro: "Large numbers are read and written using place value. India uses lakhs and crores; most of the world uses millions and billions. Digit clues help us build or identify a number.",
    concepts: [
      {
        title: "Indian and international systems",
        text: "In the Indian system commas come after the first 3 digits from the right and then after every 2 digits. In the international system they come after every 3 digits.",
        table: [
          ["Indian", "Digits", "International"],
          ["1 lakh = 1,00,000", "6", "100 thousand"],
          ["10 lakh = 10,00,000", "7", "1 million"],
          ["1 crore = 1,00,00,000", "8", "10 million"],
          ["100 crore", "10", "1 billion"],
        ],
        example: { q: "Read 4,56,07,800 in the Indian system and write it with international commas.", steps: ["Indian groups (3, then 2s from the right): 4 | 56 | 07 | 800 = 4 crore 56 lakh 7 thousand 8 hundred.", "International groups of 3: 45,607,800 = 45 million 607 thousand 800."], answer: "4 crore 56 lakh 7 thousand 800 = 45,607,800" },
      },
      {
        title: "Forming numbers with conditions",
        text: "For the **largest** number, put the biggest allowed digits on the left; for the **smallest**, put the smallest (but never 0 first). When adding lakhs, only the lakh digit and the digits to its left change, unless there is a carry.",
        remember: "A 7-digit number can start at 10,00,000; the largest 6-digit number is 9,99,999.",
        example: { q: "Using 0, 2, 5, 7, 8 and 9 once each, form the smallest 6-digit even number greater than 5,00,000.", steps: ["The first digit must be at least 5; choose 5.", "Put the rest as small as possible: 0, 2, 7, then 9 and 8, so that the last digit is even.", "502798 (502789 is odd)."], answer: "5,02,798" },
      },
      {
        title: "Zeros at the end of a product",
        text: "Each zero at the end comes from a factor **10 = 2 × 5**. Count the 5s (there are always more 2s). In 1 × 2 × … × 12 the 5s come only from 5 and 10, so the product ends in **2 zeros**.",
        example: { q: "How many zeros are at the end of 1 × 2 × 3 × … × 30?", steps: ["Each zero needs one 5 (2s are plentiful).", "5s come from 5, 10, 15, 20, 30 (one each) and 25 (two).", "5 + 2 = 7."], answer: "7 zeros" },
      },
      {
        title: "Steps to reach a target",
        text: "When a counter adds the same amount each time, find how much is still needed and divide by the step. If it does not divide exactly, one more step is needed to go **past** the target.",
        example: { q: "A counter starts at 1,250 and adds 175 each step. After how many steps does it first go past 5,000?", steps: ["Still needed: 5,000 − 1,250 = 3,750.", "3,750 ÷ 175 = 21 remainder 75, so 21 steps reach only 4,925.", "One more step: 22 steps reach 5,100."], answer: "22 steps" },
      },
    ],
    tip: "Draw place-value boxes (L, TTh, Th, H, T, O) and fill them one clue at a time. Mark digits that are already used.",
  }),
  "7-CT-2": T({
    intro: "An arithmetic expression is a set of numbers joined by operations. Its value depends on the order in which we do the operations.",
    concepts: [
      {
        title: "Order of operations",
        text: "Work out **brackets** first, then **× and ÷** from left to right, then **+ and −** from left to right.",
        remember: "If a question says 'from left to right', ignore the usual order and do each step as you read it.",
        example: { q: "Work out 72 ÷ (4 + 2) × 3 − 5 × 2 + 8.", steps: ["Brackets: 4 + 2 = 6.", "× and ÷ from left to right: 72 ÷ 6 = 12, 12 × 3 = 36, and 5 × 2 = 10.", "+ and − from left to right: 36 − 10 + 8 = 34."], answer: "34" },
      },
      {
        title: "Terms in an expression",
        text: "The **terms** are the parts joined by + or −. In 20 + 4 × 3 − 6 the terms are 20, 4 × 3 and −6. Changing the order of terms does not change the value; swapping an operator changes it.",
        example: { q: "In 20 + 4 × 3 − 6, change exactly one operator to make the value as large as possible. What is the largest value?", steps: ["+ to ×: 20 × 4 × 3 − 6 = 234.", "− to ×: 20 + 4 × 3 × 6 = 92. − to +: 20 + 12 + 6 = 38.", "× to +: 20 + 4 + 3 − 6 = 21."], answer: "234 (change + to ×)" },
      },
      {
        title: "Working backwards",
        text: "To find a starting number, start from the result and **undo** each step in reverse order: undo × 3 by ÷ 3, undo − 15 by + 15, undo 'half get off' by doubling.",
        example: { q: "At stop 1, half the passengers get off and 4 get on. At stop 2, half get off and 3 get on. Now there are 15. How many were on the bus at the start?", steps: ["Undo stop 2: 15 − 3 = 12, then double: 24.", "Undo stop 1: 24 − 4 = 20, then double: 40.", "Check: 40 → 20 + 4 = 24 → 12 + 3 = 15."], answer: "40" },
      },
      {
        title: "Codes made from operations",
        text: "Some puzzles hide a rule such as 'square and add 1' (1 → 2, 3 → 10, 5 → 26). Test the rule on **every** example before using it on the new number.",
        example: { q: "A code turns 2 → 5, 3 → 11 and 4 → 19. What does 6 become?", steps: ["Try 'square, then add the number, then take 1': 4 + 2 − 1 = 5.", "Test: 9 + 3 − 1 = 11 and 16 + 4 − 1 = 19. The rule works.", "6: 36 + 6 − 1 = 41."], answer: "41" },
      },
    ],
    tip: "Rewrite the expression neatly, underline the part you will do first, and write each new line under the last one.",
  }),
  "7-CT-3": T({
    intro: "Digits after the decimal point show parts smaller than one. The same place-value idea also explains binary numbers on punched cards.",
    concepts: [
      {
        title: "Decimal place value",
        text: "After the point the places are **tenths, hundredths, thousandths**. In 4.537 the 3 is worth 3/100. Multiplying by 10 moves every digit one place left (the point seems to move one place right).",
        fig: { kind: "numberline", min: 0, max: 1, step: 0.1, labelEvery: 2, decimals: 1, marks: [{ v: 0.3, label: "0.3", colour: "orange" }, { v: 0.7, label: "0.7", colour: "blue" }], alt: "A number line from 0 to 1 marked in tenths" },
        example: { q: "What is the difference between the place values of the two 7s in 74.0571?", steps: ["The first 7 is in the tens place: 70.", "The second 7 is in the thousandths place: 0.007.", "70 − 0.007 = 69.993."], answer: "69.993" },
      },
      {
        title: "Comparing decimals",
        text: "Compare the whole-number parts first, then the tenths, then the hundredths, and so on. Writing extra zeros helps: 0.5 = 0.500 > 0.475.",
        remember: "In a product of decimals, the answer has as many decimal places as both numbers together: 0.004 × 0.03 = 0.00012.",
        example: { q: "Arrange 0.5, 0.475, 0.45 and 0.5025 from largest to smallest.", steps: ["Write all with 4 decimal places: 0.5000, 0.4750, 0.4500, 0.5025.", "Compare digit by digit from the left."], answer: "0.5025 > 0.5 > 0.475 > 0.45" },
      },
      {
        title: "Decimal series",
        text: "Find the differences between terms. They may be constant, alternate (−1.6, +0.9, −1.6, …) or follow a rule such as 'each term is the average of the two before it'.",
        example: { q: "Find the next two terms: 10.4, 8.8, 9.7, 8.1, 9.0, ?, ?", steps: ["Differences: −1.6, +0.9, −1.6, +0.9: they alternate.", "9.0 − 1.6 = 7.4, then 7.4 + 0.9 = 8.3."], answer: "7.4, 8.3" },
      },
      {
        title: "Binary numbers and punched cards",
        text: "In binary each place is worth **double** the place to its right: 16, 8, 4, 2, 1. Each place holds 0 or 1 (an O-hole or a U-hole). With n holes there are **2 × 2 × … = 2ⁿ** different cards.",
        fig: { kind: "binary", bits: [1, 0, 1, 1, 0], alt: "Binary cards 16, 8, 4, 2, 1 showing 10110 = 22" },
        example: { q: "What number is 11011 in binary? How many different cards can be made with 6 holes?", steps: ["Place values 16, 8, 4, 2, 1: 16 + 8 + 2 + 1 = 27.", "Each hole has 2 choices: 2 × 2 × 2 × 2 × 2 × 2 = 64."], answer: "27; 64 cards" },
      },
    ],
    tip: "Line decimals up by their points (or write them with the same number of decimal places) before you compare, add or subtract.",
  }),
  "7-CT-4": T({
    intro: "Letters can stand for numbers. An expression with letters works for every value, which lets us describe rules, ages, flows and puzzles in short form.",
    concepts: [
      {
        title: "Writing expressions",
        text: "Turn words into symbols: '5 more than x' is x + 5; 'twice y' is 2y; 'the sum of A and B' is A + B. If three cousins' ages add to 45, then 6 years ago they added to 45 − 3 × 6 = **27**.",
        example: { q: "A father is 3 times as old as his son. In 12 years he will be twice as old as his son. How old are they now?", steps: ["Let the son be s; the father is 3s.", "In 12 years: 3s + 12 = 2(s + 12) = 2s + 24.", "So s = 12 and the father is 36."], answer: "Son 12, father 36" },
      },
      {
        title: "Like terms and simplifying",
        text: "Terms with the same letter are **like terms** and can be combined: 3P + 2Q − P = 2P + 2Q. Expand brackets first: (4A − 2C) − (P + 2B) = 4A − 2C − P − 2B.",
        remember: "A minus sign before a bracket changes the sign of every term inside it.",
        example: { q: "Simplify 5x + 3y − 2(x − 4y) + 7.", steps: ["Expand: −2(x − 4y) = −2x + 8y.", "Collect like terms: 5x − 2x = 3x and 3y + 8y = 11y."], answer: "3x + 11y + 7" },
      },
      {
        title: "Symbols for relations",
        text: "Puzzles may use symbols for >, <, ≥, ≤ and =. Translate each symbol, then combine the facts: a > b and b ≥ c together give a > c.",
        example: { q: "@ means >, # means < and $ means =. P @ Q, Q $ R and R @ S. Is P @ S true? Is S # Q true?", steps: ["Translate: P > Q, Q = R, R > S.", "Chain: P > Q = R > S.", "So P > S and S < Q."], answer: "Both are true" },
      },
      {
        title: "Remainders and repeating cycles",
        text: "Days of the week repeat every 7 days, so only the **remainder on dividing by 7** matters.",
        fig: { kind: "calendar", month: "Days repeat every 7", start: 3, days: 14, marks: [{ d: 1, colour: "orange" }, { d: 8, colour: "orange" }], alt: "Two weeks of a calendar: day 1 and day 8 fall on the same weekday" },
        example: { q: "15 August 2026 is a Saturday. What day is 15 August 2027?", steps: ["There is no 29 February between them, so 365 days pass.", "365 = 52 weeks + 1 day.", "Saturday + 1 = Sunday."], answer: "Sunday" },
      },
      {
        title: "Number pyramids",
        text: "In an addition pyramid each brick is the sum of the two bricks below it. Write the unknown bricks as letters, write an equation for each brick, and solve from the bottom up.",
        example: { q: "In an addition pyramid the bottom row is 3, x, 5 and the top brick is 30. Find x.", steps: ["Middle row: 3 + x and x + 5.", "Top: (3 + x) + (x + 5) = 2x + 8 = 30.", "2x = 22, so x = 11."], answer: "11" },
      },
    ],
    tip: "Give every unknown a letter and write each clue as an equation. Then solve the simplest equation first and substitute.",
  }),
  "7-CT-5": T({
    intro: "Lines on a flat surface either cross (intersect) or never meet (parallel). The angles they make follow fixed rules, which help us count shapes and find unknown angles.",
    concepts: [
      {
        title: "Angles at crossing lines",
        text: "When two lines cross, **vertically opposite** angles are equal and **neighbouring** angles add up to 180° (a linear pair).",
        fig: { kind: "lines", segs: [[0, 30, 100, 30], [0, 75, 100, 75], [25, 100, 75, 0]], colour: "green", alt: "Two parallel lines crossed by a transversal" },
        example: { q: "Two straight lines cross. One angle is 3 times its neighbour. Find all four angles.", steps: ["Neighbouring angles add to 180°: x + 3x = 180°, so x = 45°.", "Vertically opposite angles are equal."], answer: "45°, 135°, 45°, 135°" },
      },
      {
        title: "Parallel lines and a transversal",
        text: "A line crossing two parallel lines makes **corresponding** angles equal, **alternate** angles equal and **co-interior** angles (on the same side, between the lines) adding up to 180°.",
        remember: "A quadrilateral whose opposite sides lie on two pairs of parallel lines is a parallelogram.",
        example: { q: "Two parallel lines are cut by a transversal. Two co-interior angles are (2x + 20)° and (3x + 10)°. Find them.", steps: ["Co-interior angles add up to 180°: 5x + 30 = 180.", "x = 30, so the angles are 80° and 100°."], answer: "80° and 100°" },
      },
      {
        title: "Counting intersection points",
        text: "n lines with no two parallel and no three through one point meet in **n × (n − 1) ÷ 2** points. Parallel lines never meet, so subtract the pairs inside each parallel group.",
        example: { q: "7 lines are drawn; 3 of them are parallel to each other, no other two are parallel and no three meet at one point. How many crossing points are there?", steps: ["If no lines were parallel: 7 × 6 ÷ 2 = 21.", "The 3 parallel lines lose 3 × 2 ÷ 2 = 3 crossings.", "21 − 3 = 18."], answer: "18" },
      },
      {
        title: "Counting squares and parallelograms",
        text: "A square divided into n × n parts has 1² + 2² + … + n² squares (n = 4 gives 30). With m parallel lines crossed by k parallel lines, each parallelogram uses 2 lines of each set: (m choose 2) × (k choose 2). 4 lines and 5 lines give 6 × 10 = 60.",
        example: { q: "3 parallel lines are crossed by 4 other parallel lines. How many parallelograms are formed?", steps: ["Choose 2 of the 3 lines: 3 ways.", "Choose 2 of the 4 lines: 4 × 3 ÷ 2 = 6 ways.", "3 × 6 = 18."], answer: "18" },
      },
      {
        title: "Parallel edges and faces of solids",
        text: "In a prism the two end faces are parallel, and in a regular base with an even number of sides opposite sides are parallel too. A hexagonal prism has 1 + 3 = 4 pairs of parallel faces.",
        example: { q: "How many pairs of parallel faces does an octagonal prism have? A triangular prism?", steps: ["Octagonal prism: the 2 ends (1 pair) and 8 side faces in opposite pairs (4 pairs): 5.", "Triangular prism: only the 2 ends; a triangle has no parallel sides."], answer: "5 pairs; 1 pair" },
      },
    ],
    tip: "Mark equal angles with the same colour on your drawing. Most angle questions are solved by spotting one straight line or one pair of parallel lines.",
  }),
  "7-CT-6": T({
    intro: "These puzzles use logic cards, digit tricks and number grids. Many become easy once you see the rule hidden behind them.",
    concepts: [
      {
        title: "Punched cards for logic",
        text: "Each card shows ON (U-hole) or OFF (O-hole) for every light. A deck with all combinations of n lights has **2ⁿ** cards. Each statement that fixes one light throws away **half** the cards that are left.",
        fig: { kind: "binary", bits: [0, 1, 0], alt: "A card for Red, Green, Blue: OFF, ON, OFF" },
        example: { q: "A deck has every card for 4 lights. We are told 'Red is ON' and then 'Blue is OFF'. How many cards are left?", steps: ["4 lights: 2 × 2 × 2 × 2 = 16 cards.", "Each statement keeps half: 16 → 8 → 4."], answer: "4 cards" },
      },
      {
        title: "Odd and even sums",
        text: "Even + even = even, odd + odd = even, odd + even = odd. So a sum of digits is odd exactly when it has an **odd number of odd digits**. Three odd and three even digits always give an odd sum.",
        example: { q: "Can six odd numbers add up to 51?", steps: ["Odd + odd = even, so six odds make three evens, which add to an even number.", "51 is odd."], answer: "No" },
      },
      {
        title: "Reversing digits",
        text: "For a two-digit number with digits a and b (value 10a + b): number + reversal = **11 × (a + b)** and number − reversal = **9 × (a − b)**.",
        remember: "52 + 25 = 77 = 11 × 7, and 52 − 25 = 27 = 9 × 3.",
        example: { q: "A 2-digit number minus its reversal is 54, and its digits add up to 10. What is the number?", steps: ["Number − reversal = 9 × (a − b) = 54, so a − b = 6.", "a + b = 10, so a = 8 and b = 2.", "Check: 82 − 28 = 54."], answer: "82" },
      },
      {
        title: "Magic squares and grids",
        text: "In a 3 × 3 magic square using 1 to 9, every row, column and diagonal adds to **15**, and 5 is in the centre. In other grid puzzles, start with the cell that has the fewest possible values.",
        example: { q: "A 3 × 3 magic square uses 1 to 9. Its top row is 8, 1, 6. What is in the centre and in the bottom-right corner?", steps: ["The centre is always 5.", "The diagonal 8, 5, ? must add to 15, so ? = 2."], answer: "Centre 5, bottom-right 2" },
      },
      {
        title: "Sequences that add the two before",
        text: "In 1, 3, 4, 7, 11, 18, 29, … each term is the **sum of the two terms before it**. Rectangles 2 × 5, 5 × 7, 7 × 12, … use the same rule.",
        example: { q: "Find the next two terms: 1, 3, 4, 7, 11, 18, 29, ?, ?", steps: ["Each term is the sum of the two before it.", "18 + 29 = 47 and 29 + 47 = 76."], answer: "47, 76" },
      },
    ],
    tip: "When a grid puzzle seems stuck, write the possible values in pencil in each cell, then cross them out clue by clue.",
  }),
  "7-CT-7": T({
    intro: "A triangle is made by three intersecting lines. Its sides and angles follow simple rules that decide whether a triangle can exist and how triangles compare.",
    concepts: [
      {
        title: "Angles of a triangle",
        text: "The three angles add up to **180°**. In an **isosceles** triangle the two angles opposite the equal sides are equal; in an **equilateral** triangle every angle is 60°.",
        fig: { kind: "lines", segs: [[10, 90, 90, 90], [10, 90, 50, 10], [50, 10, 90, 90]], colour: "purple", alt: "An equilateral triangle" },
        example: { q: "In an isosceles triangle, the angle between the equal sides is 30° more than each base angle. Find the angles.", steps: ["Let each base angle be b; the third angle is b + 30.", "b + b + b + 30 = 180, so 3b = 150 and b = 50.", "Third angle: 80°."], answer: "50°, 50°, 80°" },
      },
      {
        title: "Can the triangle exist?",
        text: "Any two sides together must be **longer** than the third side (the triangle inequality). 3, 4, 8 cannot make a triangle because 3 + 4 < 8.",
        example: { q: "Two sides of a triangle are 5 cm and 9 cm. The third side is a whole number of cm. How many lengths are possible?", steps: ["It must be longer than 9 − 5 = 4 and shorter than 9 + 5 = 14.", "So 5, 6, …, 13."], answer: "9 lengths" },
      },
      {
        title: "Similar triangles",
        text: "Triangles are **similar** when they have the same shape: all angles equal and all sides in the **same ratio**. A triangle with sides 5, 12, 13 and a similar one with shortest side 15 has scale factor 3, so sides 15, 36, 39.",
        remember: "One equal angle and one side ratio are not enough to prove two triangles are similar.",
        example: { q: "A 3 m pole casts a 2 m shadow. At the same time a tree casts a 10 m shadow. How tall is the tree?", steps: ["The pole and its shadow and the tree and its shadow make similar triangles.", "Scale factor: 10 ÷ 2 = 5.", "Height: 3 × 5 = 15 m."], answer: "15 m" },
      },
      {
        title: "Counting triangles in a figure",
        text: "From a top corner joined to k points on the base (ends included), every triangle uses the top and **two** of the base points: k × (k − 1) ÷ 2 triangles. 5 base points give 10 triangles.",
        example: { q: "The top corner of a triangle is joined to 4 points on its base (between the two base corners). How many triangles are in the figure?", steps: ["The base now has 4 + 2 = 6 points.", "Each triangle uses the top and 2 base points: 6 × 5 ÷ 2 = 15."], answer: "15" },
      },
    ],
    tip: "For data-sufficiency questions, test each piece of information alone first, then together. Look for a triangle that fits the facts but gives a different answer.",
  }),
  "7-CT-8": T({
    intro: "Fractions describe parts of a whole that keeps changing: what is shared, what is left and what happens next. Careful reading of 'of what' is the key.",
    concepts: [
      {
        title: "Fraction of the remainder",
        text: "'1/3 of what is left' is a fraction **of a fraction**: multiply. If 1/4 is used on Monday, 3/4 is left, and 1/3 of that is 1/3 × 3/4 = 1/4 of the whole.",
        fig: { kind: "fraction", shape: "bar", parts: 4, shaded: 1, colour: "orange", alt: "A bar with 1 of 4 parts shaded" },
        example: { q: "1/4 of a tank is used on Monday, 1/3 of the rest on Tuesday and 1/2 of what is then left on Wednesday. What fraction of the tank is left?", steps: ["After Monday: 3/4.", "Tuesday uses 1/3 of 3/4 = 1/4, leaving 1/2.", "Wednesday uses half of 1/2, leaving 1/4."], answer: "1/4" },
      },
      {
        title: "Working back to the whole",
        text: "When the final amount is known, find what **fraction of the whole** it is, then divide.",
        example: { q: "Ravi spent 2/5 of his money on a bag and 1/3 of the rest on lunch. He has ₹240 left. How much did he have?", steps: ["After the bag: 3/5 left. Lunch: 1/3 of 3/5 = 1/5.", "Left: 3/5 − 1/5 = 2/5 of his money = ₹240.", "1/5 = 120, so the whole is ₹600."], answer: "₹600" },
      },
      {
        title: "Changes in a full tank",
        text: "If a tank goes from 3/5 full to 4/5 full when 30 litres are added, then 1/5 of the tank is 30 litres, so the tank holds **150 litres**.",
        remember: "Subtract the two fractions to find what fraction the known amount fills.",
        example: { q: "A tank is 2/3 full. After 45 litres are used it is 1/4 full. How much does the tank hold?", steps: ["Fraction used: 2/3 − 1/4 = 8/12 − 3/12 = 5/12.", "5/12 of the tank = 45 L, so 1/12 = 9 L.", "Whole tank: 12 × 9 = 108 L."], answer: "108 litres" },
      },
      {
        title: "Multiplying and dividing fractions",
        text: "Multiply tops and multiply bottoms: 2/3 × 5/7 = 10/21. Dividing by a fraction is multiplying by its **reciprocal**: 3/4 ÷ 1/2 = 3/4 × 2 = 3/2.",
        example: { q: "How many pieces of 3/4 m can be cut from a rope 6 3/4 m long?", steps: ["6 3/4 = 27/4.", "27/4 ÷ 3/4 = 27/4 × 4/3 = 9."], answer: "9 pieces" },
      },
      {
        title: "Is the information enough?",
        text: "To find a fraction you need parts of the same whole. 'Riya ate 2 more pieces' cannot become a fraction unless you know how many pieces there are.",
        example: { q: "Asha ate 1/4 of a cake and Bala ate 3 pieces. What fraction is left? Statement 1: the cake had 12 pieces. Statement 2: Asha ate 3 pieces.", steps: ["Statement 1 alone: Asha ate 3, Bala 3, so 6 of 12 are left = 1/2.", "Statement 2 alone: 3 pieces = 1/4, so the cake had 12 pieces, again 1/2 left."], answer: "Either statement alone is enough: 1/2 is left" },
      },
    ],
    tip: "Draw a bar for the whole and cut it into the parts as the story goes. Label each piece with its fraction and, when you know it, its amount.",
  }),
};
