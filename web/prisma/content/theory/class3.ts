// Class 3 "Learn it" theory, matched to the concepts in Think, Play & Solve Help Book · Class 3.
import { T, type ChapterTheory } from "./types";

export const THEORY3: Record<string, ChapterTheory> = {
  "3-CT-1": T({
    intro: "Number names are made of letters, and letters can be counted, sorted and turned into secret codes.",
    concepts: [
      {
        title: "Letters in number names",
        text: "Every number has a **name**. We can count the letters in it, find its **vowels** (A, E, I, O, U) and its **consonants** (all the other letters).",
        table: [["Name", "Letters", "Vowels"], ["ONE", "3", "O, E"], ["THREE", "5", "E, E"], ["SEVEN", "5", "E, E"], ["EIGHTEEN", "8", "E, I, E, E"]],
        remember: "Count slowly and touch each letter once. Repeated letters count every time they appear.",
        example: { q: "Which number between 10 and 20 has a name with 7 letters and 3 vowels, and does not start with F?", steps: ["The 7-letter names from 11 to 19 are FIFTEEN and SIXTEEN.", "Both have 3 vowels: I, E, E.", "FIFTEEN starts with F, so it is left out."], answer: "SIXTEEN (16)" },
      },
      {
        title: "Dictionary order",
        text: "Words are put in **dictionary order** by looking at the first letter. If the first letters are the same, we look at the second letter, and so on.",
        example: { q: "The names of 2, 3, 4, 5, 6 and 7 are written in dictionary order. Which name comes 4th?", steps: ["The names are TWO, THREE, FOUR, FIVE, SIX, SEVEN.", "F words: FIVE, FOUR (I comes before O).", "S words: SEVEN, SIX (E comes before I). T words: THREE, TWO (H comes before W).", "Order: FIVE, FOUR, SEVEN, SIX, THREE, TWO."], answer: "SIX" },
      },
      {
        title: "Caesar cipher: a secret code",
        text: "In a **Caesar cipher** every letter moves forward by the same number of places, called the **shift**. After Z we go back to A, like going round a circle.",
        points: ["To **code** a message, move each letter forward by the shift.", "To **decode**, move each letter back by the same shift.", "The same letter always becomes the same code letter."],
        remember: "A shift of 26 brings every letter back to itself, because there are 26 letters.",
        example: { q: "In a Caesar cipher, DOG is coded as GRJ. Using the same shift, what is the code for ZOO?", steps: ["D → G is a shift of 3 (check: O → R, G → J).", "Z moves 3 places: A, B, C. So Z → C.", "O → R and O → R."], answer: "CRR" },
      },
      {
        title: "Shape codes and hidden words",
        text: "Sometimes each letter is shown by a **shape** or a picture. Find which shape stands for which letter from a word you know, then use it to read or write new words. Hidden words can also be found by crossing out letters or reading a grid across and down.",
        example: { q: "How many number names are hidden in TWONESIXTEN? The letters of a name must be together and in order.", steps: ["Read from the left: TWO (T-W-O).", "The O of TWO also starts ONE (O-N-E).", "Then SIX (S-I-X) and TEN (T-E-N).", "No other name fits, for example SIXTEEN needs two Es."], answer: "4 names: TWO, ONE, SIX, TEN" },
      },
    ],
    tip: "When a puzzle uses a code, first write down what each symbol means in a small table. Then use the table, one letter at a time.",
  }),
  "3-CT-2": T({
    intro: "Toys and objects around us are made of solid shapes. Each solid has faces, edges and corners, and looks different from different sides.",
    concepts: [
      {
        title: "Solid shapes",
        text: "Common solid shapes are the **cube**, **cuboid**, **cylinder**, **cone**, **sphere** and **pyramid**.",
        table: [["Solid", "Example", "Can it roll?"], ["Cube", "Dice", "No"], ["Cylinder", "Tin can", "Yes, on its curved side"], ["Cone", "Party cap", "Yes, in a circle"], ["Sphere", "Ball", "Yes, every way"]],
        example: { q: "I can roll and I can be stacked. I have exactly 2 flat faces. Which solid am I?", steps: ["Solids that roll: cylinder, cone, sphere.", "A sphere has no flat face and a cone has only 1.", "A cylinder has 2 flat faces (top and bottom), so it can also be stacked."], answer: "A cylinder" },
      },
      {
        title: "Faces, edges and corners",
        text: "A **face** is a flat or curved surface. An **edge** is where two faces meet. A **corner** (vertex) is where edges meet.",
        table: [["Solid", "Faces", "Edges", "Corners"], ["Cube", "6", "12", "8"], ["Square pyramid", "5", "8", "5"], ["Triangular prism (tent)", "5", "9", "6"]],
        remember: "Solids with flat faces can be stacked. Solids with a curved surface can roll. A cylinder can do both!",
        example: { q: "Add the faces of a cube and the corners of a square pyramid, then take away the edges of a triangular prism.", steps: ["A cube has 6 faces.", "A square pyramid has 5 corners.", "A triangular prism has 9 edges.", "6 + 5 − 9 = 2."], answer: "2" },
      },
      {
        title: "Counting cubes",
        text: "To count cubes in a stack, count **one layer or one tower at a time**. Some cubes are hidden behind or under others, so think about them too.",
        fig: { kind: "cubes", heights: [3, 2, 1], colour: "orange", alt: "A staircase of cubes: 3, 2 and 1 high" },
        example: { q: "The staircase above has towers 3, 2 and 1 cubes high. How many more cubes are needed to make a full block 3 towers wide and 3 cubes high?", steps: ["A full block has 3 towers of 3 cubes: 3 × 3 = 9 cubes.", "The staircase has 3 + 2 + 1 = 6 cubes.", "9 − 6 = 3."], answer: "3 more cubes" },
      },
      {
        title: "Views from different sides",
        text: "The same object looks different from the **front**, the **side** and the **top**. A cone looks like a triangle from the side but a circle from the top. From any one place you can see at most **3 faces** of a cube.",
        example: { q: "A tin (a cylinder) lies on its side on a table. What shape do you see from the front and from the top?", steps: ["Lying down, its curved side faces you from the front and from the top.", "The curved side of a cylinder seen straight on looks like a rectangle.", "You would see a circle only from either end."], answer: "A rectangle both times" },
      },
    ],
    tip: "Imagine walking round the object, or build it with blocks. Ask: what would I see from here?",
  }),
  "3-CT-3": T({
    intro: "Numbers up to 200 can be built with hundreds, tens and ones, and placed on number lines and charts.",
    concepts: [
      {
        title: "Hundreds, tens and ones",
        text: "In a 3-digit number each digit has a **place**. In 175, the 1 means 1 **hundred**, the 7 means 7 **tens** and the 5 means 5 **ones**.",
        fig: { kind: "abacus", labels: ["H", "T", "O"], beads: [1, 7, 5], alt: "An abacus showing 175" },
        remember: "10 ones make 1 ten. 10 tens make 1 hundred. So 12 small cubes are 1 ten and 2 ones.",
        example: { q: "Riya has 1 hundred block, 13 tens and 15 ones. What number does she have?", steps: ["13 tens = 130.", "15 ones = 1 ten and 5 ones = 15.", "100 + 130 + 15 = 245."], answer: "245" },
      },
      {
        title: "Abacus and moving beads",
        text: "On an abacus each bead on the **Hundreds** rod is worth 100, on the **Tens** rod 10, and on the **Ones** rod 1. Moving one bead from Ones to Tens adds 10 but takes away 1, so the number grows by 9.",
        example: { q: "The abacus shows 175. One bead is moved from the Ones rod to the Hundreds rod. What number does it show now?", steps: ["Before: H 1, T 7, O 5.", "After: H 2, T 7, O 4.", "So the number is 274 (it grew by 100 − 1 = 99)."], answer: "274" },
      },
      {
        title: "Number lines and jumps",
        text: "On a **number line** numbers grow to the right. Jumping forward by the same amount each time makes a **pattern**.",
        fig: { kind: "numberline", min: 100, max: 200, step: 10, labelEvery: 2, jumps: { from: 100, size: 30, count: 3, colour: "green", icon: "🐸" }, alt: "A frog jumping 30 at a time from 100" },
        example: { q: "A frog starts at 100 and jumps 30 each time. A rabbit starts at 110 and jumps 20 each time. On which number do they first both land?", steps: ["Frog: 130, 160, 190 …", "Rabbit: 130, 150, 170, 190 …", "The first number in both lists is 130."], answer: "130" },
      },
      {
        title: "Number charts and patterns",
        text: "On a number chart with 10 boxes in a row, moving **one box right adds 1** and moving **one box down adds 10**. In a pattern, find the **step** between numbers first, then continue it.",
        example: { q: "On a 1–100 chart, Asha starts on 23. She moves 3 boxes down and then 4 boxes right. Where is she now?", steps: ["Each box down adds 10: 23 → 33 → 43 → 53.", "Each box right adds 1: 53 → 54 → 55 → 56 → 57."], answer: "57" },
      },
    ],
    tip: "Say the number out loud in hundreds, tens and ones. It helps you see which digit changes.",
  }),
  "3-CT-4": T({
    intro: "Holiday stories are full of adding and taking away: distances on maps, money, family members and things we count.",
    concepts: [
      {
        title: "Adding and taking away in stories",
        text: "Read the story and decide: are things being **put together** (add) or **taken away / compared** (subtract)? Write what you know before you work it out.",
        example: { q: "A bus starts with 40 people. At the first stop 12 get off and 16 get on. At the second stop half of the people get off. How many are on the bus now?", steps: ["40 − 12 = 28.", "28 + 16 = 44.", "Half of 44 get off: 44 − 22 = 22."], answer: "22 people" },
      },
      {
        title: "Routes on a map",
        text: "To find the length of a **route**, add the lengths of all its parts. To compare two routes, find each total and subtract.",
        example: { q: "Route 1: Home → Shop 25 km, Shop → Park 18 km. Route 2: Home → Lake 30 km, Lake → Park 9 km. Which route is shorter, and by how much?", steps: ["Route 1: 25 + 18 = 43 km.", "Route 2: 30 + 9 = 39 km.", "43 − 39 = 4 km."], answer: "Route 2 (via the Lake), by 4 km" },
      },
      {
        title: "Pictographs",
        text: "A **pictograph** shows data with pictures. Always read the **key** first: one picture may stand for more than one thing.",
        fig: { kind: "pictograph", title: "Bananas eaten", labels: ["Mon", "Tue", "Wed"], counts: [3, 5, 2], icon: "🍌", per: 2, alt: "Pictograph of bananas eaten, key: one picture = 2" },
        remember: "Number = pictures × key. On Tuesday: 5 × 2 = 10 bananas.",
        example: { q: "In the pictograph above, on which two days together were 14 bananas eaten?", steps: ["Key: 1 picture = 2 bananas.", "Mon 3 × 2 = 6, Tue 5 × 2 = 10, Wed 2 × 2 = 4.", "10 + 4 = 14."], answer: "Tuesday and Wednesday" },
      },
      {
        title: "Family trees and positions",
        text: "A **family tree** shows how people are related. **Cousins** are children of your parents' brothers and sisters. In a line, if you are 5th from one end, there are 4 people before you on that side.",
        example: { q: "In a line, Meena is 5th from the front and 8th from the back. How many children are in the line?", steps: ["4 children are in front of Meena.", "7 children are behind her.", "4 + 1 + 7 = 12 (or 5 + 8 − 1, because Meena is counted twice)."], answer: "12 children" },
      },
    ],
    tip: "For long stories, follow the changes one step at a time and write the new total after each step.",
  }),
  "3-CT-5": T({
    intro: "Flat shapes have sides and corners. We can fold them, turn them, count shapes hidden in figures and cover floors with them.",
    concepts: [
      {
        title: "Sides and corners",
        text: "A **triangle** has 3 sides and 3 corners, a **square** and a **rectangle** have 4, a **pentagon** 5 and a **hexagon** 6. A square has 4 equal sides and 4 square corners. A **rhombus** has 4 equal sides but its corners are not square.",
        fig: { kind: "shapes", cols: 4, rows: 1, items: [{ r: 0, c: 0, shape: "triangle", colour: "red" }, { r: 0, c: 1, shape: "square", colour: "blue" }, { r: 0, c: 2, shape: "circle", colour: "green" }, { r: 0, c: 3, shape: "star", colour: "orange" }], alt: "A triangle, a square, a circle and a star" },
        example: { q: "Rahul draws 2 triangles, 1 pentagon and 3 squares. How many corners are there in all?", steps: ["2 triangles: 2 × 3 = 6.", "1 pentagon: 5.", "3 squares: 3 × 4 = 12.", "6 + 5 + 12 = 23."], answer: "23 corners" },
      },
      {
        title: "Counting shapes in a figure",
        text: "Big figures hide small shapes. Count **in an organised way**: first the single small shapes, then shapes made of 2 pieces, then 3, and so on.",
        example: { q: "A rectangle is divided into 3 small rectangles side by side. How many rectangles are there in all?", steps: ["Single pieces: 3.", "Two pieces together: 2 (left pair, right pair).", "All three together: 1.", "3 + 2 + 1 = 6."], answer: "6 rectangles" },
      },
      {
        title: "Turning shapes",
        text: "A **half turn** turns a shape upside down. A **quarter turn** turns it one corner round. The shape stays the same; only its direction changes.",
        fig: { kind: "sequence", frames: [{ kind: "arrow", dir: 0, colour: "purple", alt: "" }, { kind: "arrow", dir: 1, colour: "purple", alt: "" }, { kind: "arrow", dir: 2, colour: "purple", alt: "" }], alt: "An arrow turning a quarter turn each time" },
        example: { q: "An arrow points up. It makes 3 quarter turns clockwise and then a half turn. Which way does it point now?", steps: ["Quarter turns: up → right → down → left.", "A half turn from left points right."], answer: "Right" },
      },
      {
        title: "Tiling",
        text: "Shapes **tile** a floor if they cover it with **no gaps and no overlaps**. Squares, rectangles, triangles and hexagons tile. Circles cannot, because they leave gaps.",
        remember: "Matchstick squares in a row: 1 square uses 4 sticks, and each new square needs only 3 more.",
        example: { q: "Matchstick squares are made in a row. How many matchsticks make 6 squares?", steps: ["The first square needs 4 sticks.", "Each of the other 5 squares needs 3 more: 5 × 3 = 15.", "4 + 15 = 19."], answer: "19 matchsticks" },
      },
    ],
    tip: "Colour or tick each shape as you count it so you never count it twice.",
  }),
  "3-CT-6": T({
    intro: "In 3-digit numbers the place of a digit decides its value. We can make, compare and find numbers from clues.",
    concepts: [
      {
        title: "Place value",
        text: "In 472, 4 is worth **400**, 7 is worth **70** and 2 is worth **2**. 6 hundreds and 4 ones is 604: a **0** keeps the tens place empty.",
        fig: { kind: "abacus", labels: ["H", "T", "O"], beads: [4, 7, 2], alt: "An abacus showing 472" },
        example: { q: "What is the difference between the place values of the two 3s in 383?", steps: ["The first 3 is in the hundreds place: 300.", "The last 3 is in the ones place: 3.", "300 − 3 = 297."], answer: "297" },
      },
      {
        title: "Making the largest and smallest numbers",
        text: "To make the **largest** number, put the biggest digit in the hundreds place, then the next biggest, and so on. For the **smallest**, put the smallest digit first, but a 3-digit number cannot start with 0.",
        remember: "Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.",
        example: { q: "Using three of the digits 4, 0, 7 and 2 (no repeats), make the largest and the smallest 3-digit even numbers. Find their difference.", steps: ["Largest even: 7 hundreds, 4 tens, and an even ones digit from 0 and 2: 742.", "Smallest even: 2 hundreds (0 cannot go first), 0 tens, and the even digit left, 4: 204.", "742 − 204 = 538."], answer: "538" },
      },
      {
        title: "Comparing numbers",
        text: "Compare **hundreds first**. If they are the same, compare tens, then ones. So 299 is less than 300, even though 9 is bigger than 0.",
        example: { q: "What is the largest digit that can go in the box so that 4☐7 is less than 457?", steps: ["The hundreds are the same (4).", "If the tens digit is 5, then 457 is not less than 457.", "So the tens digit must be less than 5. The largest is 4 (447)."], answer: "4" },
      },
      {
        title: "Number clues",
        text: "\"Who am I?\" puzzles give clues about digits. Use **one clue at a time** to cross out numbers that do not fit, until only one is left.",
        example: { q: "I am a 3-digit number between 300 and 400. My tens digit is double my hundreds digit. My ones digit is 1 less than my tens digit. Who am I?", steps: ["Between 300 and 400, so the hundreds digit is 3.", "Tens digit = 2 × 3 = 6.", "Ones digit = 6 − 1 = 5."], answer: "365" },
      },
    ],
    tip: "Write a little H | T | O table and fill it in from the clues.",
  }),
  "3-CT-7": T({
    intro: "When things come in equal groups, we can multiply instead of counting one by one, and share things out equally.",
    concepts: [
      {
        title: "Equal groups and arrays",
        text: "An **array** has equal rows. **Rows × number in each row** gives the total.",
        fig: { kind: "icons", items: Array.from({ length: 12 }, () => ({ icon: "🍬" })), cols: 4, alt: "3 rows of 4 sweets" },
        example: { q: "A tray has 4 rows of 5 cups. Riya fills 3 trays and then 2 cups break. How many cups are left?", steps: ["One tray: 4 × 5 = 20 cups.", "3 trays: 3 × 20 = 60 cups.", "60 − 2 = 58."], answer: "58 cups" },
      },
      {
        title: "Skip counting and tables",
        text: "Jumping by the same number on a number line is **skip counting**: 4, 8, 12, 16 … These are the numbers in the table of 4. A number like 12 is in the table of 3 AND the table of 4.",
        example: { q: "Which numbers between 20 and 40 are in both the table of 3 and the table of 4?", steps: ["Table of 4 between 20 and 40: 24, 28, 32, 36.", "Which are also in the table of 3? 24 (3 × 8) and 36 (3 × 12)."], answer: "24 and 36" },
      },
      {
        title: "Sharing and leftovers",
        text: "**Sharing** splits things into equal groups. Sometimes some are **left over**.",
        remember: "Multiplying is quick adding of equal groups. Sharing is the opposite.",
        example: { q: "37 children go on a trip in cars that seat 4 children each. How many cars are needed so that every child gets a seat?", steps: ["4 × 9 = 36, so 9 cars seat 36 children.", "1 child is left over and needs one more car.", "9 + 1 = 10."], answer: "10 cars" },
      },
    ],
    tip: "Draw the groups as dots or circles. A quick drawing shows you whether to multiply or share.",
  }),
  "3-CT-8": T({
    intro: "A half and a quarter are equal parts of a whole. Fair sharing means everyone gets the same amount.",
    concepts: [
      {
        title: "Halves and quarters",
        text: "A **half** is one of **2 equal parts**. A **quarter** is one of **4 equal parts**. The parts must be the same size.",
        fig: { kind: "sequence", frames: [{ kind: "fraction", shape: "circle", parts: 2, shaded: 1, colour: "orange", alt: "" }, { kind: "fraction", shape: "circle", parts: 4, shaded: 1, colour: "blue", alt: "" }], alt: "A half and a quarter of a circle" },
        remember: "Two quarters make a half. Four quarters make a whole.",
        example: { q: "A cake is cut into 8 equal pieces. Asha eats a quarter of the cake and Ravi eats half of the cake. How many pieces are left?", steps: ["A quarter of 8 pieces = 2 pieces.", "Half of 8 pieces = 4 pieces.", "8 − 2 − 4 = 2."], answer: "2 pieces" },
      },
      {
        title: "Half of a number",
        text: "Half of a number of things means sharing them between 2. Half of 64 is 32; half again is 16; half again is 8. A quarter is half of a half.",
        example: { q: "Find: half of 36 + a quarter of 20 − half of 14.", steps: ["Half of 36 = 18.", "A quarter of 20 = 5.", "Half of 14 = 7.", "18 + 5 − 7 = 16."], answer: "16" },
      },
      {
        title: "Folding and symmetry",
        text: "If a shape can be **folded** so that both parts match exactly, the fold line is a **line of symmetry**. Each part is a half. A cut on folded paper appears on **both** halves when you open it.",
        example: { q: "A square sheet is folded in half, then in half again. One hole is punched through all the layers. How many holes are there when it is opened?", steps: ["After 2 folds the paper has 4 layers.", "The punch goes through every layer.", "Each layer gets 1 hole."], answer: "4 holes" },
      },
    ],
    tip: "To check if parts are halves, ask: are they exactly the same size? Fold or draw to check.",
  }),
  "3-CT-9": T({
    intro: "We can add and subtract 3-digit numbers by place, estimate answers, and solve number puzzles.",
    concepts: [
      {
        title: "Adding and subtracting by place",
        text: "Add or subtract the **ones**, then the **tens**, then the **hundreds**. If the ones add up to 10 or more, carry 1 ten. If you cannot take away, borrow 1 ten.",
        example: { q: "A school has 425 children. 178 come by bus and 96 come by car. The rest walk. How many walk?", steps: ["425 − 178 = 247 (borrow in the ones and the tens).", "247 − 96 = 151."], answer: "151 children" },
      },
      {
        title: "Estimating",
        text: "To **estimate**, round each number to the nearest ten or hundred and add. 298 + 207 is close to 300 + 200 = 500. Estimating helps check if an answer makes sense.",
        example: { q: "Estimate 398 + 211 + 189 by rounding each number to the nearest hundred. How close is the estimate?", steps: ["398 → 400, 211 → 200, 189 → 200.", "Estimate: 400 + 200 + 200 = 800.", "Exact: 398 + 211 + 189 = 798, only 2 away."], answer: "About 800 (exact 798)" },
      },
      {
        title: "Number puzzles",
        text: "In **number pyramids** each block is the sum of the two blocks below it. In **missing-digit sums**, work column by column from the ones. **Working backwards** undoes each step: if you added 150, take 150 away.",
        remember: "Adding any two odd numbers gives an even number. Adding three odd numbers gives an odd number.",
        example: { q: "The same digit is missing from both boxes: 3☐5 + 1☐2 = 487. What is the missing digit?", steps: ["Ones: 5 + 2 = 7, no carry.", "Hundreds: 3 + 1 = 4, so the tens add to 8 with no carry.", "☐ + ☐ = 8, so ☐ = 4 (345 + 142 = 487)."], answer: "4" },
      },
    ],
    tip: "After any sum, check by doing the opposite: subtract to check an addition, add to check a subtraction.",
  }),
  "3-CT-10": T({
    intro: "We measure length and height to compare things, put them in order and solve problems.",
    concepts: [
      {
        title: "Measuring length",
        text: "Length is measured in **centimetres (cm)** and **metres (m)**. 1 m = 100 cm. On a ruler, start measuring from **0**.",
        fig: { kind: "ruler", cm: 8, start: 0, length: 6, colour: "yellow", alt: "A pencil 6 cm long on a ruler" },
        example: { q: "A pencil lies on a ruler from the 2 cm mark to the 9 cm mark. An eraser lies from the 4 cm mark to the 7 cm mark. How much longer is the pencil?", steps: ["Pencil: 9 − 2 = 7 cm (it does not start at 0).", "Eraser: 7 − 4 = 3 cm.", "7 − 3 = 4 cm."], answer: "4 cm" },
      },
      {
        title: "Comparing and ordering",
        text: "If Raj is taller than Sam and Sam is taller than Tom, then **Raj is taller than Tom**. Put clues in a line from shortest to tallest to see the order.",
        remember: "Taller than, shorter than: draw the people in a line and place each clue.",
        example: { q: "Asha is taller than Bina. Chetan is shorter than Bina but taller than Diya. Who is the second shortest?", steps: ["Asha is above Bina; Chetan is below Bina; Diya is below Chetan.", "From tallest: Asha, Bina, Chetan, Diya."], answer: "Chetan" },
      },
      {
        title: "Cuts and gaps",
        text: "Cutting a 60 cm cake into 12 cm pieces makes 5 pieces but needs only **4 cuts**: the last piece needs no cut. Flags along a rope need one more flag than gaps if there is a flag at both ends.",
        example: { q: "Flags are put every 30 cm along a rope 1 m 50 cm long, with a flag at each end. How many flags are there?", steps: ["1 m 50 cm = 150 cm.", "150 ÷ 30 = 5 gaps.", "With a flag at both ends, flags = gaps + 1 = 6."], answer: "6 flags" },
      },
      {
        title: "Positions in a row",
        text: "If Aman is 4th from the left and 3rd from the right, the row has 4 + 3 − 1 = **6** children: Aman is counted twice, so take away 1.",
        example: { q: "In a row, Aman is 7th from the left and Bela is 4th from the right. There are 3 children between them, and Bela is to the right of Aman. How many children are in the row?", steps: ["Aman is in place 7. After 3 children, Bela is in place 11.", "Bela is 4th from the right, so 3 children are on her right.", "11 + 3 = 14."], answer: "14 children" },
      },
    ],
    tip: "Draw a quick line or row of dots. Many length puzzles become easy when you can see them.",
  }),
  "3-CT-11": T({
    intro: "Weight tells how heavy something is; capacity tells how much a container holds.",
    concepts: [
      {
        title: "Balances",
        text: "When a **balance** is level, both sides weigh the **same**. The heavier side goes down.",
        fig: { kind: "balance", left: { icon: "🍎", n: 2 }, right: [200], unit: "g", alt: "Two apples balance 200 g" },
        example: { q: "Two equal apples balance 200 g (see the picture). An orange balances one apple and a 50 g weight. How much do 2 apples and 1 orange weigh together?", steps: ["1 apple = 200 ÷ 2 = 100 g.", "1 orange = 100 + 50 = 150 g.", "2 apples + 1 orange = 200 + 150 = 350 g."], answer: "350 g" },
      },
      {
        title: "Kilograms and grams",
        text: "Weight is measured in **kilograms (kg)** and **grams (g)**. **1 kg = 1000 g**. 1 kg of cotton weighs exactly the same as 1 kg of iron: it is just bigger.",
        example: { q: "A pumpkin weighs 1 kg 250 g. A melon weighs 650 g more than the pumpkin. What do they weigh together?", steps: ["Pumpkin = 1250 g.", "Melon = 1250 + 650 = 1900 g.", "Together: 1250 + 1900 = 3150 g = 3 kg 150 g."], answer: "3 kg 150 g" },
      },
      {
        title: "Litres and millilitres",
        text: "Capacity is measured in **litres (L)** and **millilitres (mL)**. **1 L = 1000 mL**, so a 1-litre jug fills four 250 mL glasses.",
        fig: { kind: "jug", max: 1000, step: 100, labelEvery: 1, level: 750, unit: "ml", alt: "A jug with 750 mL of water" },
        remember: "Things that weigh the same can look different sizes, and big containers can hold little.",
        example: { q: "The jug above has 750 mL of water. Two 250 mL glasses are poured out of it. How much more water is needed to fill the jug to 1 L?", steps: ["Poured out: 2 × 250 = 500 mL.", "Left in the jug: 750 − 500 = 250 mL.", "To reach 1 L (1000 mL): 1000 − 250 = 750 mL."], answer: "750 mL" },
      },
      {
        title: "Comparing with chains",
        text: "If a cat weighs as much as 4 rabbits and a dog as much as 3 cats, then a dog weighs as much as 3 × 4 = **12 rabbits**.",
        example: { q: "A cat weighs as much as 4 rabbits. A dog weighs as much as 3 cats. How many rabbits balance 2 dogs and 1 cat?", steps: ["1 dog = 3 cats = 3 × 4 = 12 rabbits.", "2 dogs = 24 rabbits.", "24 + 4 (for the cat) = 28."], answer: "28 rabbits" },
      },
    ],
    tip: "With balance puzzles, take the same thing off both sides. The balance stays level.",
  }),
  "3-CT-12": T({
    intro: "Money is used to buy, pay and give change. We also exchange and share things fairly.",
    concepts: [
      {
        title: "Paying and change",
        text: "**Change = money given − cost**. You can also count up from the cost to the money given.",
        fig: { kind: "money", items: [50, 20, 10, 5], alt: "₹50, ₹20, ₹10 and ₹5" },
        example: { q: "Riya buys 3 pens at ₹12 each and a notebook for ₹25. She pays with a ₹100 note. What change does she get?", steps: ["3 pens: 3 × 12 = ₹36.", "Total: 36 + 25 = ₹61.", "Change: 100 − 61 = ₹39."], answer: "₹39" },
      },
      {
        title: "Making amounts",
        text: "The same amount can be made in different ways. ₹10 can be ₹5 + ₹5, or ₹2 + ₹2 + ₹2 + ₹2 + ₹2. List the ways in order so you do not miss any.",
        example: { q: "In how many ways can you make ₹10 using only ₹5 and ₹2 coins?", steps: ["Two ₹5 coins: 5 + 5.", "No ₹5 coin: five ₹2 coins.", "One ₹5 coin leaves ₹5, which cannot be made with ₹2 coins."], answer: "2 ways" },
      },
      {
        title: "Giving and getting",
        text: "When one person **gives** to another, one total goes **down** and the other goes **up** by the same amount. If Aman gives Bina 5 cards and they become equal, Aman had 10 more cards than Bina at the start.",
        remember: "When everyone in a circle gives 2 to the next person at the same time, everyone still has the same amount!",
        example: { q: "Aman has 20 cards and Bina has 12. How many cards must Aman give Bina so that they have the same number?", steps: ["The difference is 20 − 12 = 8.", "Giving 1 card makes the gap 2 smaller, so give half of 8.", "Check: Aman 20 − 4 = 16, Bina 12 + 4 = 16."], answer: "4 cards" },
      },
    ],
    tip: "Write each person's amount after every exchange in a small table.",
  }),
  "3-CT-13": T({
    intro: "Clocks, calendars and timetables help us know when things happen and how long they take.",
    concepts: [
      {
        title: "Reading a clock",
        text: "The **short hand** shows the hour. The **long hand** shows the minutes: each number means 5 minutes. **Quarter past 6** is 6:15, **half past** is :30, **quarter to 7** is 6:45.",
        fig: { kind: "clock", h: 6, m: 15, alt: "A clock showing quarter past 6" },
        remember: "The minute hand goes all the way round once every hour.",
        example: { q: "The clock shows quarter past 6. What time will it be 2 hours 50 minutes later?", steps: ["Quarter past 6 = 6:15.", "2 hours later: 8:15.", "50 minutes more: 8:15 → 9:00 is 45 minutes, then 5 more minutes: 9:05."], answer: "9:05" },
      },
      {
        title: "Time taken",
        text: "To find how long something takes, count forward from the start: first to the next hour, then whole hours, then the minutes.",
        example: { q: "A train leaves at 10:50 and arrives at 1:20. How long is the journey?", steps: ["10:50 → 11:00 is 10 minutes.", "11:00 → 1:00 is 2 hours.", "1:00 → 1:20 is 20 minutes.", "10 + 20 = 30 minutes, plus 2 hours."], answer: "2 hours 30 minutes" },
      },
      {
        title: "Calendars",
        text: "A week has **7 days**, so the same day of the week comes back every 7 dates. Months have 30 or 31 days, except **February** (28, or 29 in a leap year).",
        fig: { kind: "calendar", month: "March", start: 3, days: 31, marks: [{ d: 20, colour: "purple" }], alt: "A March calendar" },
        example: { q: "Today is Tuesday. What day of the week was it 17 days ago?", steps: ["17 = 14 + 3. 14 days (2 weeks) ago was also a Tuesday.", "Go back 3 more days: Monday, Sunday, Saturday."], answer: "Saturday" },
      },
    ],
    tip: "For 'after many days' questions, take away full weeks of 7 first.",
  }),
  "3-CT-14": T({
    intro: "At the fair we use maps, directions, mirror images and symmetry.",
    concepts: [
      {
        title: "Grid maps",
        text: "A grid map names each box by its **column letter** and **row number**, like C2. To walk from one box to another, count the boxes across and down.",
        fig: { kind: "gridmap", rows: 4, cols: 4, compass: true, items: [{ r: 0, c: 0, icon: "🚪" }, { r: 1, c: 2, icon: "🎡" }, { r: 3, c: 3, icon: "🎈" }], alt: "A fair map on a grid" },
        example: { q: "On a grid map, columns are A, B, C … from left to right and rows are 1, 2, 3 … from top to bottom. Riya starts in B1, walks 3 boxes right and then 2 boxes down. Which box is she in?", steps: ["3 boxes right from column B: C, D, E.", "2 boxes down from row 1: rows 2, 3."], answer: "E3" },
      },
      {
        title: "Directions and turns",
        text: "On a map, **North** is up. Facing North, a **right turn** makes you face East; two right turns make you face South. A right turn is a quarter turn **clockwise**.",
        remember: "North, East, South, West go clockwise: Never Eat Soggy Waffles!",
        example: { q: "Ravi faces East. He makes 3 right turns. Which direction does he face now?", steps: ["Each right turn is a quarter turn clockwise.", "East → South → West → North."], answer: "North" },
      },
      {
        title: "Mirror images",
        text: "A **mirror** swaps left and right but keeps top and bottom. In still **water**, a picture is flipped upside down.",
        fig: { kind: "pixels", n: 3, cells: [[0, 0, "blue"], [1, 0, "blue"], [1, 1, "red"], [2, 0, "blue"]], mirror: "right", alt: "A picture next to a mirror" },
        example: { q: "Which words look the same in a mirror placed upright next to them: MOM, DAD, TOOT?", steps: ["A mirror swaps left and right, so the word is reversed and each letter is flipped.", "M, O and T look the same when flipped. D does not.", "MOM and TOOT read the same backwards and use only such letters."], answer: "MOM and TOOT" },
      },
      {
        title: "Lines of symmetry",
        text: "A shape has a **line of symmetry** if both sides of the line match. A square has 4, an equilateral triangle has 3, a rectangle has 2, and a circle has many.",
        example: { q: "How many lines of symmetry do a square, a rectangle and an equilateral triangle have altogether?", steps: ["Square: 4.", "Rectangle: 2.", "Equilateral triangle: 3.", "4 + 2 + 3 = 9."], answer: "9" },
      },
    ],
    tip: "To check a mirror image, hold a small mirror (or imagine one) on the line and look.",
  }),
};
