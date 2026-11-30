// Makes every bank question stand on its own. In the printed books some questions lean on the one before
// ("In the same diagram…", "the tent in Question 8") or on an activity's introduction; on the platform each question
// is shown by itself (practice, tests, worksheets), so these get their own picture and/or the missing context here.
// The books themselves are unchanged.
import type { Fig } from "../../src/lib/figures";
import type { HelpbookRow } from "./helpbook";

type HbFix = { stem: string; figFrom?: string; figure?: Fig };

/** Help-book questions, keyed "<class>-<chapter>-<label>". `figFrom` borrows the picture of that question in the same chapter. */
export const HB_STANDALONE: Record<string, HbFix> = {
  "3-2-2": { figFrom: "1", stem: "Look at Tara's robot made of solid shapes. Which solid has she NOT used?" },
  "3-2-10": { figFrom: "8", stem: "This tent is shaped like a triangular prism. How many edges does it have?" },
  "3-2-12": { figFrom: "11", stem: "Solids are sorted into this diagram. In which part should a CUBE go?" },
  "3-3-6": { figFrom: "5", stem: "This is a part of a number chart. Start at 143. Move one box DOWN and then one box to the RIGHT. Where are you now?" },
  "3-3-19": { figFrom: "18", stem: "Move from START to END, going only RIGHT or DOWN, and add the numbers on every box you pass (START and END too). Which path gives a total of EXACTLY 200?" },
  "3-4-2": { figFrom: "1", stem: "Riya travels from Home to Nani's Village. How much LONGER is the route Home → B → Village than the shortest route?" },
  "3-7-5": { figFrom: "4", stem: "In this table, each box has (row number × column number), and the star hides one of the numbers. How many boxes have the number 12? (Count the box under the star too.)" },
  "3-10-4": { figFrom: "3", stem: "Look at the heights of the four children. How much taller is the tallest child than the shortest child?" },
  "3-14-20": { figFrom: "1", stem: "Look at the map of the fair. Which stalls on the map are in the SAME column as the Gate?" },
  // Pictographs whose picture was missing (the counts are the ones used in the worked solutions).
  "5-15-3": {
    stem: "The pictograph shows the number of trees planted by two teams. A full tree stands for 10 trees and a half tree stands for 5 trees. How many more trees did Team A plant than Team B?",
    figure: { kind: "pictograph", title: "Trees planted", labels: ["Team A", "Team B"], counts: [3.5, 2.5], icon: "🌳", per: 10, key: "= 10 trees (half = 5)", alt: "Pictograph: Team A 3½ trees, Team B 2½ trees; one tree = 10 trees" },
  },
  "5-15-4": {
    stem: "The pictograph shows the number of trees planted by three teams. A full tree stands for 10 trees and a half tree stands for 5 trees. How many trees did the three teams plant in all?",
    figure: { kind: "pictograph", title: "Trees planted", labels: ["Team X", "Team Y", "Team Z"], counts: [2.5, 1.5, 3], icon: "🌳", per: 10, key: "= 10 trees (half = 5)", alt: "Pictograph: Team X 2½ trees, Team Y 1½ trees, Team Z 3 trees; one tree = 10 trees" },
  },
  "6-4-5": {
    stem: "The sales of 4 juice stores are shown in the pictograph. Each symbol stands for x litres, where x is a whole number, and the sales of any one store are less than 100 litres. What is the MAXIMUM possible total quantity (in litres) sold by all the stores?",
    figure: { kind: "pictograph", title: "Juice sold", labels: ["Store A", "Store B", "Store C", "Store D"], counts: [8, 5, 6, 3], icon: "🧃", per: 0, key: "= x litres", alt: "Pictograph: Store A 8 symbols, Store B 5, Store C 6, Store D 3; each symbol = x litres" },
  },
  "6-4-6": {
    stem: "The sales of 4 bread stores are shown in the pictograph. Each symbol stands for x loaves, where x is a whole number, and the sales of any one store are less than 120 loaves. What is the MAXIMUM possible total quantity (in loaves) sold by all the stores?",
    figure: { kind: "pictograph", title: "Bread sold", labels: ["Store A", "Store B", "Store C", "Store D"], counts: [7, 4, 5, 2], icon: "🍞", per: 0, key: "= x loaves", alt: "Pictograph: Store A 7 symbols, Store B 4, Store C 5, Store D 2; each symbol = x loaves" },
  },
  "6-4-11": {
    stem: "The pictograph shows how many students like four fruits (each symbol = 5 students). Let X be the number of students who like Watermelon and Y the number who like Muskmelon.\n• X is half the total number of students who like Strawberry and Banana\n• Y equals the total number of students who like Pear and Mango\nWhich fruit has a number of students equal to the difference between X and Y?",
    figure: { kind: "pictograph", title: "Favourite fruit", labels: ["Strawberry", "Banana", "Pear", "Mango"], counts: [6, 4, 1, 2], icon: "🙂", per: 5, key: "= 5 students", alt: "Pictograph: Strawberry 6 symbols, Banana 4, Pear 1, Mango 2; each symbol = 5 students" },
  },
  "6-4-12": {
    stem: "The pictograph shows how many students like four fruits (each symbol = 4 students). Let X be the number of students who like Watermelon and Y the number who like Muskmelon.\n• X is half the total number of students who like Strawberry and Banana\n• Y equals the total number of students who like Pear and Mango\nWhich fruit has a number of students equal to the difference between X and Y?",
    figure: { kind: "pictograph", title: "Favourite fruit", labels: ["Strawberry", "Banana", "Pear", "Mango"], counts: [6, 4, 1, 3], icon: "🙂", per: 4, key: "= 4 students", alt: "Pictograph: Strawberry 6 symbols, Banana 4, Pear 1, Mango 3; each symbol = 4 students" },
  },
  "6-4-14": {
    stem: "The pictograph shows the books sold in four months, with some symbols missing. Each full symbol stands for 20 books (a half symbol stands for 10). Extra symbols (full or half) may be added, but none can be removed. After adding, the following must be true:\n• The number of books increases by 30 for every gap of 2 months\n• The number in each row is a multiple of 10\nWhat is the MINIMUM number of symbols that must be added?",
    figure: { kind: "pictograph", title: "Books sold", labels: ["Jan", "Mar", "May", "Jul"], counts: [2, 3, 3, 4], icon: "📚", per: 20, key: "= 20 books (half = 10)", alt: "Pictograph: Jan 2 symbols, Mar 3, May 3, Jul 4; each symbol = 20 books" },
  },
};

/** The help-book row as it should appear on the platform: its own picture and a stem that does not point elsewhere. */
export function standaloneHelpbook(r: HelpbookRow, all: HelpbookRow[]): { stem: string; figure: Fig | null } {
  const own: Fig | null = r.fig ? { kind: "image", src: r.fig[0], w: r.fig[1], h: r.fig[2], alt: `Figure for: ${r.stem.slice(0, 120)}` } : null;
  const fix = HB_STANDALONE[`${r.c}-${r.ch}-${r.label}`];
  if (!fix) return { stem: r.stem, figure: own };
  if (fix.figure) return { stem: fix.stem, figure: fix.figure };
  const src = fix.figFrom ? all.find((x) => x.c === r.c && x.ch === r.ch && x.label === fix.figFrom) : undefined;
  const borrowed: Fig | null = src?.fig ? { kind: "image", src: src.fig[0], w: src.fig[1], h: src.fig[2], alt: `Figure for: ${fix.stem.slice(0, 120)}` } : own;
  return { stem: fix.stem, figure: borrowed };
}

// ----- CBSE handbook activity questions: the activity's introduction, which the question needs -----
const COINS = "**Coin Flip Magic.** Coins are black on one side and white on the other. Someone lays them out in a 4 × 4 grid, any side up. You then add one more row and one more column (making a 5 × 5 grid) so that every row and every column has an **even** number of black sides up (zero counts as even). With your eyes closed, someone flips any one coin. The row and the column that now have an **odd** number of black coins show which coin was flipped.";
const SORT = "**Sorting network.** Numbers start on the input circles and move forward along the lines. Each rectangle is a **comparison box**: the two numbers that meet there are compared; the **smaller** number follows the **blue** line and the **bigger** number follows the **orange** line. Here the input numbers are {78, 56, 23, 113}.";
const WEIGHTS = "**Activity: finding a fake weight.** There are 9 weights that look the same, but one of them is a lighter, fake weight. Using only a balance scale, we want to find the fake weight in the fewest weighings, always assuming the worst luck (the fake is found at the last possible step).";
const CIRCLE = "**Activity.** A circle has 12 equally spaced points, numbered 1 to 12.";
const DECIMAL = "**Measuring height with decimal pipes.** You have PVC pipes of lengths 1 inch, 10 inches, 100 inches, … (powers of 10), and 9 pipes of each length.";
const BINARY = "**Binary pipes.** Instead of decimal pipes, use pipes of lengths 1, 2, 4, 8, 16, 32, 64, … inches (powers of 2), with exactly **one** pipe of each length. For example, 55 = 32 + 16 + 4 + 2 + 1, so 55 in binary is (110111)₂.";
const TERNARY = "**Ternary pipes.** Now use pipes of lengths 1, 3, 9, 27, 81, … inches (powers of 3), with **two** pipes of each length. For example, 55 = 2 × 27 + 1 × 1, so 55 in base 3 is (2001)₃.";

/** Context put before a CBSE question's stem (and, optionally, a reworded stem), keyed by question code. */
export const CBSE_CONTEXT: Record<string, { context: string; stem?: string }> = {
  "CBSE-4-CT-03-01": { context: COINS },
  "CBSE-4-CT-03-02": { context: COINS, stem: "Using this trick, can you identify which coin was flipped in the given grid pattern?" },
  "CBSE-4-CT-03-03": { context: COINS },
  "CBSE-4-CT-03-04": { context: COINS },
  "CBSE-4-CT-04-01": { context: SORT },
  "CBSE-4-CT-04-02": { context: SORT },
  "CBSE-4-CT-04-03": { context: `${SORT} Now the rule is **reversed**: in each comparison box the bigger number follows the blue line and the smaller number follows the orange line.` },
  "CBSE-5-CT-08-01": { context: `${WEIGHTS} Taking two weights at a time can be done in two ways. **Method one:** keep one weight fixed on the right pan and put a new weight on the left pan at each weighing. **Method two:** put two new weights on the scale at every weighing.`, stem: "Is one of these methods faster (fewer weighings) than the other, and if yes which one?" },
  "CBSE-5-CT-08-02": { context: WEIGHTS },
  "CBSE-5-CT-08-03": { context: `${WEIGHTS} **A faster way:** put 4 weights on each pan and keep 1 weight aside.` },
  "CBSE-5-CT-08-04": { context: `${WEIGHTS} **A faster way:** put 4 weights on each pan and keep 1 weight aside.` },
  "CBSE-5-CT-08-05": { context: `${WEIGHTS} **The fastest way:** divide the 9 weights into 3 equal groups of 3 and weigh two of the groups against each other.` },
  "CBSE-5-CT-08-06": { context: `${WEIGHTS} **The fastest way:** divide the 9 weights into 3 equal groups of 3 and weigh two of the groups against each other.`, stem: "How many weighings does this method need to find the fake weight?" },
  "CBSE-6-CT-05-01": { context: `${CIRCLE} Start at 2 and join it to 2 + 2 = 4; add 2 again and join 4 to 6; keep adding 2 (after 12, count on from 1) until you reach the starting point.` },
  "CBSE-6-CT-05-02": { context: `${CIRCLE} This time start at 3 and keep adding **3**, joining each point to the next (after 12, count on from 1).` },
  "CBSE-8-CT-03-01": { context: DECIMAL },
  "CBSE-8-CT-03-02": { context: BINARY },
  "CBSE-8-CT-03-03": { context: BINARY },
  "CBSE-8-CT-03-04": { context: BINARY },
  "CBSE-8-CT-03-05": { context: TERNARY },
  "CBSE-8-CT-03-06": { context: TERNARY },
  "CBSE-8-CT-03-07": { context: TERNARY },
};

export function standaloneCbseStem(code: string, stem: string): string {
  const c = CBSE_CONTEXT[code];
  return c ? `${c.context}\n\n${c.stem ?? stem}` : stem;
}
