// Python Lab, Level 3 (Class 8): Loops, lists and functions.
import { mcq, tf, num, py, type PyLevel } from "./types";

export const C8: PyLevel = {
  cls: 8,
  level: 3,
  title: "Loops, lists and functions",
  intro: "Make Python repeat work with for and while loops, use loop patterns to count, add up and search, keep many values in lists, and build your own functions.",
  chapters: [
    {
      n: 1,
      title: "The for loop",
      concepts: "Iteration, for loop, range(stop), range(start, stop), range(start, stop, step), loop variable, looping over a string",
      goal: "Repeat instructions a set number of times with for and range().",
      learn: [
        "Computers are great at repeating work without getting bored. Doing something again and again is called **iteration**, and a **loop** is the code that does it. Instead of writing `print(\"Hello\")` five times, write a loop that runs one print five times.",
        "`for i in range(5):` runs its indented block 5 times. Each time round, the **loop variable** `i` takes the next value: 0, 1, 2, 3, 4. Note that `range(5)` starts at 0 and stops **before** 5.",
        "`range` can take more values. `range(1, 6)` gives 1, 2, 3, 4, 5 — start at 1, stop before 6. `range(2, 11, 2)` gives 2, 4, 6, 8, 10 — the third value is the **step**. A negative step counts down: `range(10, 0, -1)` gives 10, 9, … 1.",
        "The loop variable can be used inside the block: `for n in range(1, 11): print(7, \"x\", n, \"=\", 7 * n)` prints the 7 times table. Like if, the block is indented and the line before it ends with a colon.",
        "A for loop can also go through the characters of a string: `for ch in \"CAT\":` runs three times, with ch as \"C\", \"A\" and \"T\".",
        "Use a for loop when you know **how many times** to repeat, or when you go through **each item** of something.",
      ],
      examples: [
        { caption: "Repeat five times, and look at the loop variable.", code: py`
for i in range(5):
    print("Round", i)
print("Done!")` },
        { caption: "A times table with range(start, stop).", code: py`
n = int(input("Which table? "))
for k in range(1, 11):
    print(n, "x", k, "=", n * k)`, input: ["7"] },
        { caption: "Steps, counting down, and a string.", code: py`
for e in range(2, 11, 2):
    print(e, end=" ")
print()
for c in range(5, 0, -1):
    print(c, end=" ")
print("Lift off!")
for ch in "PYTHON":
    print(ch)` },
      ],
      points: [
        "`for i in range(n):` repeats a block n times, with i = 0, 1, … n − 1.",
        "`range(start, stop)` stops before stop; `range(start, stop, step)` jumps by step.",
        "A negative step counts down.",
        "`for ch in text:` goes through each character.",
      ],
      words: [
        ["Iteration", "repeating a set of instructions"],
        ["Loop", "code that repeats a block"],
        ["Loop variable", "the variable that takes the next value each time round"],
        ["range( )", "makes a sequence of whole numbers for a for loop"],
        ["Step", "how much range( ) jumps from one number to the next"],
      ],
      mistakes: [
        ["Expecting `range(1, 10)` to include 10.", "range stops before the stop value: use `range(1, 11)` for 1 to 10."],
        ["Forgetting the colon after the for line.", "`for i in range(5):`"],
        ["Indenting the line meant to run once after the loop.", "Lines after the loop go back to the edge."],
        ["Counting down with `range(10, 0)`.", "Counting down needs a negative step: `range(10, 0, -1)`."],
      ],
      check: [
        { q: "Which numbers does `range(4)` give?", a: "0, 1, 2, 3" },
        { q: "Which numbers does `range(3, 13, 3)` give?", a: "3, 6, 9, 12" },
        { q: "How many times does `for ch in \"loop\":` run?", a: "4 — once for each character." },
      ],
      exercises: [
        {
          title: "Count to ten",
          task: "Use a for loop to show the numbers 1 to 10, each on its own line.",
          starter: py`
for i in range(10):
    print(i)`,
          tests: [{ output: "1\n2\n3\n4\n5\n6\n7\n8\n9\n10" }],
          mustUse: [["\\bfor\\b", "Use a for loop."]],
          hint: "range(10) gives 0 to 9. You need range(1, 11).",
          solution: py`
for i in range(1, 11):
    print(i)`,
        },
        {
          title: "Any times table",
          task: "Read a number n and show its table from 1 to 10 in this form (for n = 6):\n\n```\n6 x 1 = 6\n6 x 2 = 12\n…\n6 x 10 = 60\n```",
          starter: py`
n = int(input("Table of: "))
`,
          tests: [{ input: ["6"], output: Array.from({ length: 10 }, (_, i) => `6 x ${i + 1} = ${6 * (i + 1)}`).join("\n") }, { input: ["13"], output: Array.from({ length: 10 }, (_, i) => `13 x ${i + 1} = ${13 * (i + 1)}`).join("\n") }],
          mustUse: [["\\bfor\\b", "Use a for loop."], ["range\\s*\\(", "Use range( ) to count from 1 to 10."]],
          hint: "for k in range(1, 11): print(n, \"x\", k, \"=\", n * k)",
          solution: py`
n = int(input("Table of: "))
for k in range(1, 11):
    print(n, "x", k, "=", n * k)`,
        },
        {
          title: "Countdown",
          task: "Read a whole number and count down from it to 1, one number per line, then show `Lift off!`. For 3:\n\n```\n3\n2\n1\nLift off!\n```",
          starter: py`
start = int(input("Start from: "))
`,
          tests: [{ input: ["3"], output: "3\n2\n1\nLift off!" }, { input: ["5"], output: "5\n4\n3\n2\n1\nLift off!" }, { input: ["1"], output: "1\nLift off!" }],
          mustUse: [["\\bfor\\b", "Use a for loop."], ["-\\s*1\\s*\\)", "Count down with a step of -1 in range( )."]],
          hint: "range(start, 0, -1) gives start, start − 1, … 1.",
          solution: py`
start = int(input("Start from: "))
for n in range(start, 0, -1):
    print(n)
print("Lift off!")`,
        },
      ],
      practice: [
        num("How many lines does this program show?", 5, "range(5) gives 5 values, so the block runs 5 times.", py`
for i in range(5):
    print("Hi")`),
        mcq("Which numbers does `range(1, 5)` give?", ["1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "1, 5"], 0, "range stops before the stop value."),
        mcq("Which numbers does `range(0, 10, 3)` give?", ["0, 3, 6, 9", "0, 3, 6, 9, 12", "3, 6, 9", "0, 10, 3"], 0, "Start at 0 and jump by 3 while below 10."),
        num("What is the last number this program shows?", 4, "range(5) gives 0 to 4.", py`
for i in range(5):
    print(i)`),
        mcq("What does this program show?", ["T, O, P on three lines", "TOP on one line", "3", "An error"], 0, "The loop goes through each character and prints it on its own line.", py`
for ch in "TOP":
    print(ch)`),
        tf("`range(10, 0, -1)` counts down from 10 to 1.", true, "A negative step counts down, stopping before 0."),
        num("What is the last number this program shows?", 50, "The last k is 10, and 5 × 10 = 50.", py`
for k in range(1, 11):
    print(5 * k)`),
        mcq("When is a for loop the best choice?", ["When you know how many times to repeat", "When you never want to repeat", "When you want to make a decision", "When you want to store text"], 0, "for loops repeat a known number of times, or once for each item."),
      ],
      test: [
        num("How many times does the block run?", 3, "range(2, 5) gives 2, 3 and 4.", py`
for i in range(2, 5):
    print(i)`),
        mcq("Which numbers does `range(5, 0, -2)` give?", ["5, 3, 1", "5, 3, 1, -1", "5, 4, 3, 2, 1", "0, 2, 4"], 0, "Start at 5 and step down by 2 while above 0."),
        mcq("What is missing in `for i in range(5)`?", ["A colon at the end", "Brackets around i", "The word do", "Nothing"], 0, "Like if, the for line ends with a colon."),
        num("What is the last number this program shows?", 20, "range(4, 21, 4) gives 4, 8, 12, 16, 20.", py`
for n in range(4, 21, 4):
    print(n)`),
        num("How many lines does this program show?", 4, "\"code\" has 4 characters, so 4 lines.", py`
for ch in "code":
    print(ch)`),
        mcq("Which loop shows 1 to 100?", ["for i in range(1, 101):", "for i in range(100):", "for i in range(1, 100):", "for i in range(0, 100, 1):"], 0, "Stop before 101 to include 100, and start at 1."),
        tf("The loop variable of `for i in range(3):` starts at 1.", false, "range starts at 0 unless you give a start."),
        num("How many lines does this program show?", 3, "The loop prints twice, then Done prints once after the loop.", py`
for i in range(2):
    print("Go")
print("Done")`),
        mcq("Repeating instructions again and again is called…", ["Iteration", "Selection", "Assignment", "Indentation"], 0, "Repetition in a program is iteration."),
        num("What is the first number this program shows?", 10, "range(10, 0, -1) starts at 10.", py`
for c in range(10, 0, -1):
    print(c)`),
      ],
    },
    {
      n: 2,
      title: "The while loop",
      concepts: "while loop, loop condition, updating the variable, infinite loops, input checking, guessing games",
      goal: "Repeat instructions while a condition is True, and make sure the loop ends.",
      learn: [
        "A `while` loop repeats its block **as long as a condition is True**. Python checks the condition; if it is True, the block runs, and then Python checks again. When the condition is False, the loop ends and the program goes on.",
        "Use while when you **do not know in advance** how many times to repeat: keep asking until the password is right, keep doubling until the number passes 1000, keep a game going until the player says stop.",
        "Something inside the loop must change, so that the condition becomes False one day. A counting loop has three parts: **start** the variable before the loop (`n = 1`), **test** it in the condition (`while n <= 5:`), and **change** it in the block (`n = n + 1`).",
        "If the condition never becomes False, the loop never stops — an **infinite loop**. Forgetting `n = n + 1` is the usual cause. In IDLE, press Ctrl + C to stop one. In this lab, press **■ Stop**; a program that runs too long is stopped for you.",
        "A while loop is perfect for checking input: `while age < 0:` ask again. The loop only ends when the user types an acceptable value.",
      ],
      examples: [
        { caption: "Counting with while: start, test, change.", code: py`
n = 1
while n <= 5:
    print(n)
    n = n + 1
print("Finished at", n)` },
        { caption: "Repeat until a goal is reached — we don't know how many times.", code: py`
money = 100
years = 0
while money < 200:
    money = money * 1.1
    years = years + 1
print("It doubles in", years, "years")` },
        { caption: "Keep asking until the answer is right. (The Input box has three tries.)", code: py`
secret = "python"
guess = input("Password: ")
while guess != secret:
    print("Wrong, try again.")
    guess = input("Password: ")
print("Access granted!")`, input: ["snake", "Python", "python"] },
      ],
      points: [
        "`while condition:` repeats the block as long as the condition is True.",
        "Start the variable, test it, and change it inside the loop.",
        "A loop whose condition never becomes False is an infinite loop.",
        "Use while when you don't know how many times to repeat; for when you do.",
      ],
      words: [
        ["while loop", "repeats a block as long as its condition is True"],
        ["Infinite loop", "a loop that never ends because its condition never becomes False"],
        ["Counter", "a variable that counts how many times something happened"],
        ["Ctrl + C", "the keys that stop a running program in IDLE"],
      ],
      mistakes: [
        ["Forgetting to change the variable inside the loop.", "Add the update, like `n = n + 1`, or the loop never ends."],
        ["Not giving the variable a value before the loop.", "Set it first: `n = 1`, then `while n <= 5:`."],
        ["Using `if` when the question must be asked again and again.", "if checks once; while keeps checking."],
        ["Changing the variable the wrong way (`n = n - 1` while waiting for n > 10).", "Make sure each change brings the condition closer to False."],
      ],
      check: [
        { q: "When does a while loop stop?", a: "When its condition becomes False." },
        { q: "What is an infinite loop?", a: "A loop that never ends because its condition stays True." },
        { q: "How many times does `n = 10` / `while n > 10:` run?", a: "0 times — the condition is False from the start." },
      ],
      exercises: [
        {
          title: "Count by fives",
          task: "Use a **while** loop to show 5, 10, 15 … 50, one per line.",
          starter: py`
n = 5
`,
          tests: [{ output: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50].join("\n") }],
          mustUse: [["\\bwhile\\b", "Use a while loop."]],
          hint: "while n <= 50: print n, then add 5 to n.",
          solution: py`
n = 5
while n <= 50:
    print(n)
    n = n + 5`,
        },
        {
          title: "Doubling",
          task: "Read a starting number (a whole number of at least 1). Keep doubling it until it is more than 1000. Show each value on its own line, starting with the number itself. For 100:\n\n```\n100\n200\n400\n800\n1600\n```",
          starter: py`
x = int(input("Start: "))
`,
          tests: [{ input: ["100"], output: "100\n200\n400\n800\n1600" }, { input: ["300"], output: "300\n600\n1200" }, { input: ["1500"], output: "1500" }],
          mustUse: [["\\bwhile\\b", "Use a while loop."]],
          hint: "Print x first. Then, while x <= 1000: double x and print it.",
          solution: py`
x = int(input("Start: "))
print(x)
while x <= 1000:
    x = x * 2
    print(x)`,
        },
        {
          title: "Guess the number",
          task: "The secret number is 7. Keep reading guesses until the user guesses 7. After each wrong guess show `Too low` or `Too high`. When the guess is right, show `Got it in N tries!` (counting all the guesses).",
          starter: py`
secret = 7
tries = 0
`,
          tests: [{ input: ["3", "9", "7"], output: "Too low\nToo high\nGot it in 3 tries!" }, { input: ["7"], output: "Got it in 1 tries!" }, { input: ["1", "2", "10", "8", "7"], output: "Too low\nToo low\nToo high\nToo high\nGot it in 5 tries!" }],
          mustUse: [["\\bwhile\\b", "Use a while loop to keep asking."]],
          hint: "Read the first guess before the loop (tries = 1). While guess != secret: say low or high, read again, add 1 to tries.",
          solution: py`
secret = 7
tries = 1
guess = int(input("Guess: "))
while guess != secret:
    if guess < secret:
        print("Too low")
    else:
        print("Too high")
    guess = int(input("Guess: "))
    tries = tries + 1
print(f"Got it in {tries} tries!")`,
        },
      ],
      practice: [
        num("How many lines does this program show?", 3, "n is 1, 2, 3 while n <= 3, so 3 prints.", py`
n = 1
while n <= 3:
    print(n)
    n = n + 1`),
        mcq("What is wrong with this loop?", ["n never changes, so it never ends", "The colon is missing", "while needs brackets", "Nothing"], 0, "Without n = n + 1 inside, n <= 5 is always True: an infinite loop.", py`
n = 1
while n <= 5:
    print(n)`),
        num("What number does this program show?", 16, "x doubles 1 → 2 → 4 → 8 → 16; then 16 < 10 is False.", py`
x = 1
while x < 10:
    x = x * 2
print(x)`),
        tf("A while loop's block can run zero times.", true, "If the condition is False at the start, the block never runs."),
        mcq("Which keys stop a running program in IDLE?", ["Ctrl + C", "Ctrl + S", "Alt + F4", "Ctrl + Z"], 0, "Ctrl + C interrupts a running program."),
        mcq("When is a while loop better than a for loop?", ["When you don't know how many times to repeat", "When you go through each letter of a word", "When you count from 1 to 10", "Never"], 0, "while repeats until a condition changes."),
        num("What number does this program show?", 5, "k goes 20 → 15 → 10 → 5 → 0, so the loop runs 4 times and c is 4. The program shows c + 1 = 5.", py`
k = 20
c = 0
while k > 0:
    k = k - 5
    c = c + 1
print(c + 1)`),
        mcq("Which three parts does a counting while loop need?", ["Start the variable, test it, change it", "Print, input, stop", "if, elif, else", "range, step, stop"], 0, "Start before, test in the condition, change in the block."),
      ],
      test: [
        num("How many lines does this program show?", 4, "n is 0, 2, 4, 6 while n < 8: four prints.", py`
n = 0
while n < 8:
    print(n)
    n = n + 2`),
        num("What number does this program show?", 10, "n is set to 10 and 10 < 5 is False, so the loop never runs.", py`
n = 10
while n < 5:
    n = n + 1
print(n)`),
        mcq("A loop that never stops is called…", ["An infinite loop", "A nested loop", "A for loop", "A broken loop"], 0, "Its condition never becomes False."),
        num("What number does this program show?", 15, "total adds 1 + 2 + 3 + 4 + 5 = 15.", py`
i = 1
total = 0
while i <= 5:
    total = total + i
    i = i + 1
print(total)`),
        mcq("Which loop keeps asking until the user types \"yes\"?", ["while ans != \"yes\":  ans = input()", "if ans != \"yes\":  ans = input()", "for ans in \"yes\":  ans = input()", "while ans == \"yes\":  ans = input()"], 0, "Repeat while the answer is not yet \"yes\"."),
        tf("The condition of a while loop is checked before each round.", true, "Python checks it, runs the block if True, then checks again."),
        num("What number does this program show?", 81, "3 → 9 → 27 → 81; 81 < 50 is False.", py`
x = 3
while x < 50:
    x = x * 3
print(x)`),
        mcq("What is the usual cause of an infinite counting loop?", ["Forgetting to change the counter inside the loop", "Using a colon", "Printing inside the loop", "Starting the counter at 1"], 0, "If the counter never changes, the condition never becomes False."),
        num("How many times does Hello show?", 0, "5 > 10 is False at the start, so the block runs 0 times.", py`
n = 5
while n > 10:
    print("Hello")
    n = n + 1`),
        mcq("In this lab, how do you stop a program that keeps running?", ["Press ■ Stop", "Close the browser", "Press F5", "Type stop in the code"], 0, "Stop ends the program; very long runs are also stopped for you."),
      ],
    },
    {
      n: 3,
      title: "Loop patterns",
      concepts: "Running total, counter, maximum, break, continue, nested loops, star patterns",
      goal: "Use loops to add up, count, find the biggest value, stop early, and draw patterns.",
      learn: [
        "Some loop **patterns** come up again and again. The **running total**: set `total = 0` before the loop, add each value inside it (`total = total + n`), and print after it. The **counter**: set `count = 0`, add 1 each time something is true.",
        "To find the **biggest** value, keep the best so far: start with the first value, and inside the loop, `if n > biggest: biggest = n`.",
        "`break` ends a loop at once, even in the middle — handy for stopping as soon as you find what you are looking for, or when the user types `stop`. `continue` skips the rest of the block and goes on to the next round.",
        "`while True:` with a `break` inside is a common way to say \"repeat until something happens\". The break is the only way out, so make sure it can be reached.",
        "A loop inside a loop is a **nested loop**. The inner loop runs completely for each round of the outer loop. Nested loops draw grids and patterns: the outer loop makes the rows; the inner loop makes what goes in one row. Python's `print(\"*\" * n)` can also make a row in one go.",
      ],
      examples: [
        { caption: "Running total and counter: add 1 to 10, and count the even numbers.", code: py`
total = 0
evens = 0
for n in range(1, 11):
    total = total + n
    if n % 2 == 0:
        evens = evens + 1
print("Total:", total)
print("Even numbers:", evens)` },
        { caption: "Add numbers until the user types 0 — while True with break.", code: py`
total = 0
while True:
    n = int(input("Number (0 to stop): "))
    if n == 0:
        break
    total = total + n
print("Total:", total)`, input: ["12", "5", "8", "0"] },
        { caption: "Patterns: a triangle, then a grid with a nested loop.", code: py`
for row in range(1, 5):
    print("*" * row)

for r in range(3):
    for c in range(4):
        print("#", end=" ")
    print()` },
      ],
      points: [
        "Running total: start at 0 before the loop, add inside, print after.",
        "Counter: start at 0, add 1 when the thing you count happens.",
        "Biggest so far: compare each value with the best and keep the larger.",
        "`break` leaves the loop; `continue` jumps to the next round.",
        "In a nested loop the inner loop runs fully for each outer round.",
      ],
      words: [
        ["Running total", "a variable that adds up values as the loop goes"],
        ["break", "ends the loop straight away"],
        ["continue", "skips the rest of this round and starts the next one"],
        ["Nested loop", "a loop inside another loop"],
      ],
      mistakes: [
        ["Setting `total = 0` inside the loop.", "Set it once, before the loop; inside, it would restart every round."],
        ["Printing the total inside the loop when only the final total is wanted.", "Move the print after the loop (back to the edge)."],
        ["`while True:` with no break.", "Make sure a break can be reached, or the loop never ends."],
        ["Starting `biggest = 0` when all values may be negative.", "Start with the first value instead."],
      ],
      check: [
        { q: "Where should `total = 0` go: before, inside or after the loop?", a: "Before the loop." },
        { q: "What does `break` do?", a: "It ends the loop at once." },
        { q: "An outer loop runs 3 times and an inner loop 4 times. How many times does the inner block run?", a: "12 (3 × 4)." },
      ],
      exercises: [
        {
          title: "Sum to n",
          task: "Read a whole number n and show the total of 1 + 2 + … + n using a loop. For 10:\n\n`Total: 55`",
          starter: py`
n = int(input("n: "))
total = 0
`,
          tests: [{ input: ["10"], output: "Total: 55" }, { input: ["100"], output: "Total: 5050" }, { input: ["1"], output: "Total: 1" }],
          mustUse: [["\\bfor\\b|\\bwhile\\b", "Use a loop to add the numbers."]],
          hint: "for k in range(1, n + 1): total = total + k",
          solution: py`
n = int(input("n: "))
total = 0
for k in range(1, n + 1):
    total = total + k
print("Total:", total)`,
        },
        {
          title: "Class average",
          task: "Read marks one by one until the user types `-1`. Then show how many marks there were, their total and the highest mark. For 40, 75, 62, -1:\n\n```\nCount: 3\nTotal: 177\nHighest: 75\n```",
          starter: py`
count = 0
total = 0
highest = -1
`,
          tests: [{ input: ["40", "75", "62", "-1"], output: "Count: 3\nTotal: 177\nHighest: 75" }, { input: ["90", "-1"], output: "Count: 1\nTotal: 90\nHighest: 90" }, { input: ["0", "0", "5", "-1"], output: "Count: 3\nTotal: 5\nHighest: 5" }],
          mustUse: [["\\bbreak\\b|\\bwhile\\b", "Use a loop that stops at -1."]],
          hint: "while True: read m; if m == -1: break; then count += 1, total += m, and if m > highest: highest = m.",
          solution: py`
count = 0
total = 0
highest = -1
while True:
    m = int(input("Mark (-1 to stop): "))
    if m == -1:
        break
    count = count + 1
    total = total + m
    if m > highest:
        highest = m
print("Count:", count)
print("Total:", total)
print("Highest:", highest)`,
        },
        {
          title: "Number staircase",
          task: "Read a whole number n and use **nested loops** to show this pattern (for n = 4):\n\n```\n1\n1 2\n1 2 3\n1 2 3 4\n```",
          starter: py`
n = int(input("Rows: "))
`,
          tests: [{ input: ["4"], output: "1\n1 2\n1 2 3\n1 2 3 4" }, { input: ["1"], output: "1" }, { input: ["6"], output: "1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5\n1 2 3 4 5 6" }],
          mustUse: [["for[^\\n]*\\n(?:[ \\t]*\\n)*[ \\t]+for\\b|for[\\s\\S]*\\n[ \\t]+for\\b", "Use a for loop inside another for loop."]],
          hint: "Outer: for row in range(1, n + 1). Inner: for k in range(1, row + 1): print(k, end=\" \"). Then print() to end the row.",
          solution: py`
n = int(input("Rows: "))
for row in range(1, n + 1):
    for k in range(1, row + 1):
        print(k, end=" ")
    print()`,
        },
      ],
      practice: [
        num("What number does this program show?", 10, "0 + 1 + 2 + 3 + 4 = 10.", py`
total = 0
for n in range(5):
    total = total + n
print(total)`),
        num("What number does this program show?", 3, "3, 6 and 9 divide by 3: the counter reaches 3.", py`
count = 0
for n in range(1, 11):
    if n % 3 == 0:
        count = count + 1
print(count)`),
        num("What is the last number this program shows?", 4, "break ends the loop when n is 5, before it is printed.", py`
for n in range(1, 10):
    if n == 5:
        break
    print(n)`),
        num("How many numbers does this program show?", 4, "continue skips the even numbers: 1, 3, 5, 7 are shown.", py`
for n in range(1, 9):
    if n % 2 == 0:
        continue
    print(n)`),
        num("How many stars does this program show in all?", 12, "The inner print runs 3 × 4 = 12 times.", py`
for r in range(3):
    for c in range(4):
        print("*", end="")
    print()`),
        mcq("Where should `total = 0` go?", ["Before the loop", "Inside the loop", "After the loop", "Anywhere"], 0, "Inside the loop it would be reset every round."),
        num("What number does this program show?", 9, "The biggest-so-far pattern keeps the largest value: 9.", py`
nums = [4, 9, 2, 7]
biggest = nums[0]
for n in nums:
    if n > biggest:
        biggest = n
print(biggest)`),
        tf("`while True:` loops need a break that can be reached, or they never end.", true, "while True is always True; only break gets out."),
      ],
      test: [
        num("What number does this program show?", 20, "2 + 4 + 6 + 8 = 20.", py`
total = 0
for n in range(2, 10, 2):
    total = total + n
print(total)`),
        mcq("What does `continue` do?", ["Skips the rest of this round and starts the next", "Ends the loop", "Ends the program", "Repeats the same round"], 0, "continue moves on to the next round."),
        num("What is the last number this program shows?", 3, "When n is 4, break ends the loop before printing.", py`
n = 1
while True:
    if n == 4:
        break
    print(n)
    n = n + 1`),
        num("How many lines does this program show?", 4, "The outer loop runs 4 times; each ends with one print( ) for a new line.", py`
for row in range(1, 5):
    print("*" * row)`),
        num("How many stars are on the last line?", 5, "The last row is 5, and \"*\" * 5 is five stars.", py`
for row in range(1, 6):
    print("*" * row)`),
        num("What number does this program show?", 6, "\"python\" has 6 characters and none of them is a space, so the counter reaches 6.", py`
count = 0
for ch in "python":
    if ch != " ":
        count = count + 1
print(count)`),
        mcq("An outer loop runs 5 times and the inner loop runs 2 times for each. How many times does the inner block run?", ["10", "7", "5", "2"], 0, "5 × 2 = 10."),
        mcq("What is wrong here: `for n in range(5): total = 0; total = total + n` (all inside the loop)?", ["total is reset to 0 every round", "range is wrong", "The colon is missing", "Nothing"], 0, "Set total = 0 once, before the loop."),
        num("What number does this program show?", 1, "The smallest-so-far pattern: 5, 3, 8, 1 → 1.", py`
nums = [5, 3, 8, 1]
small = nums[0]
for n in nums:
    if n < small:
        small = n
print(small)`),
        tf("In a nested loop, the inner loop runs completely for each round of the outer loop.", true, "That is why a 3 × 4 nested loop runs the inner block 12 times."),
      ],
    },
    {
      n: 4,
      title: "Lists",
      concepts: "Lists, index (from 0), negative index, len(), changing items, append(), remove(), in, looping over a list, sum(), max(), min(), sorted()",
      goal: "Store many values in one list, change it, and go through it with a loop.",
      learn: [
        "A **list** keeps many values in order under one name. Write the values inside square brackets, separated by commas: `marks = [45, 38, 50, 42]` or `fruits = [\"mango\", \"apple\", \"banana\"]`.",
        "Each item has a position number called its **index**, and counting starts at **0**: `fruits[0]` is \"mango\" and `fruits[2]` is \"banana\". A negative index counts from the end: `fruits[-1]` is the last item. `len(fruits)` gives the number of items, 3. Asking for `fruits[3]` gives an **IndexError**.",
        "Lists can change. `fruits[1] = \"guava\"` replaces an item. `fruits.append(\"kiwi\")` adds an item to the end. `fruits.remove(\"mango\")` takes out the first item with that value. `\"kiwi\" in fruits` is True when the item is in the list.",
        "A for loop goes through a list item by item: `for f in fruits: print(f)`. That makes all the loop patterns work on lists — totals, counts, biggest values.",
        "Python also has ready-made helpers for lists of numbers: `sum(marks)` adds them, `max(marks)` and `min(marks)` give the biggest and smallest, and `sorted(marks)` gives a new list in order from smallest to biggest.",
        "An empty list is `[]`. A common plan is to start with `[]` and `append` values as the user types them.",
      ],
      examples: [
        { caption: "Making a list, indexes and len.", code: py`
fruits = ["mango", "apple", "banana"]
print(fruits[0])
print(fruits[-1])
print(len(fruits))
print(fruits)` },
        { caption: "Changing a list.", code: py`
fruits = ["mango", "apple", "banana"]
fruits[1] = "guava"
fruits.append("kiwi")
fruits.remove("mango")
print(fruits)
print("kiwi" in fruits)` },
        { caption: "Loops and helpers on a list of marks.", code: py`
marks = [45, 38, 50, 42]
for m in marks:
    print("Mark:", m)
print("Total:", sum(marks))
print("Highest:", max(marks), "Lowest:", min(marks))
print("Average:", sum(marks) / len(marks))
print("In order:", sorted(marks))` },
      ],
      points: [
        "A list holds many values in order: `[a, b, c]`.",
        "Indexes start at 0; `-1` is the last item; `len( )` counts the items.",
        "`list[i] = x` changes an item; `.append(x)` adds to the end; `.remove(x)` takes one out.",
        "`for item in list:` goes through every item.",
        "`sum`, `max`, `min` and `sorted` work on lists of numbers.",
      ],
      words: [
        ["List", "an ordered collection of values in square brackets"],
        ["Item (element)", "one value in a list"],
        ["Index", "the position of an item, starting at 0"],
        ["append( )", "adds an item to the end of a list"],
        ["IndexError", "the error for an index outside the list"],
      ],
      mistakes: [
        ["Thinking the first item is `list[1]`.", "The first item is `list[0]`."],
        ["Using `list[len(list)]` for the last item.", "The last item is `list[len(list) - 1]`, or simply `list[-1]`."],
        ["Writing `fruits.append = \"kiwi\"`.", "append is called with brackets: `fruits.append(\"kiwi\")`."],
        ["Using round brackets: `marks = (45, 38)`.", "Lists use square brackets: `[45, 38]`."],
      ],
      check: [
        { q: "In `colours = [\"red\", \"green\", \"blue\"]`, what is `colours[1]`?", a: "\"green\"" },
        { q: "What does `len([4, 8, 15, 16])` give?", a: "4" },
        { q: "How do you add \"pink\" to the end of colours?", a: "`colours.append(\"pink\")`" },
      ],
      exercises: [
        {
          title: "Shopping list",
          task: "Start with `items = [\"rice\", \"dal\", \"oil\"]`. Add `\"salt\"` to the end, change `\"oil\"` to `\"ghee\"`, then show each item on its own line with its number, like:\n\n```\n1 rice\n2 dal\n3 ghee\n4 salt\n```",
          starter: py`
items = ["rice", "dal", "oil"]
`,
          tests: [{ output: "1 rice\n2 dal\n3 ghee\n4 salt" }],
          mustUse: [["\\.append\\s*\\(", "Add salt with .append( )."], ["items\\s*\\[\\s*2\\s*\\]\\s*=|items\\s*\\[\\s*-\\s*1\\s*\\]\\s*=", "Change oil by giving items[2] a new value."], ["\\bfor\\b", "Show the items with a for loop."]],
          hint: "for i in range(len(items)): print(i + 1, items[i])",
          solution: py`
items = ["rice", "dal", "oil"]
items.append("salt")
items[2] = "ghee"
for i in range(len(items)):
    print(i + 1, items[i])`,
        },
        {
          title: "Marks report",
          task: "Read 5 marks (one per line) into a list. Then show the total, the highest, the lowest and the average (rounded to 1 decimal place). For 45, 38, 50, 42, 40:\n\n```\nTotal: 215\nHighest: 50\nLowest: 38\nAverage: 43.0\n```",
          starter: py`
marks = []
for i in range(5):
    m = int(input("Mark: "))
`,
          tests: [{ input: ["45", "38", "50", "42", "40"], output: "Total: 215\nHighest: 50\nLowest: 38\nAverage: 43.0" }, { input: ["10", "20", "30", "40", "51"], output: "Total: 151\nHighest: 51\nLowest: 10\nAverage: 30.2" }],
          mustUse: [["\\.append\\s*\\(", "Add each mark to the list with .append( )."]],
          hint: "Inside the loop: marks.append(m). After it: sum(marks), max(marks), min(marks), round(sum(marks) / len(marks), 1).",
          solution: py`
marks = []
for i in range(5):
    m = int(input("Mark: "))
    marks.append(m)
print("Total:", sum(marks))
print("Highest:", max(marks))
print("Lowest:", min(marks))
print("Average:", round(sum(marks) / len(marks), 1))`,
        },
        {
          title: "Is it on the list?",
          task: "The class monitor list is `[\"Asha\", \"Kabir\", \"Meera\", \"Dev\"]`. Read a name and show `Asha is a monitor` (with the name typed) if it is in the list, otherwise `Meena is not a monitor`.",
          starter: py`
monitors = ["Asha", "Kabir", "Meera", "Dev"]
name = input("Name: ")
`,
          tests: [{ input: ["Kabir"], output: "Kabir is a monitor" }, { input: ["Dev"], output: "Dev is a monitor" }, { input: ["Meena"], output: "Meena is not a monitor" }],
          mustUse: [["\\bin\\s+monitors\\b", "Use in to check the list."]],
          hint: "if name in monitors:",
          solution: py`
monitors = ["Asha", "Kabir", "Meera", "Dev"]
name = input("Name: ")
if name in monitors:
    print(name, "is a monitor")
else:
    print(name, "is not a monitor")`,
        },
      ],
      practice: [
        mcq("In `pets = [\"cat\", \"dog\", \"fish\"]`, what is `pets[1]`?", ["\"dog\"", "\"cat\"", "\"fish\"", "An error"], 0, "Indexes start at 0, so index 1 is the second item."),
        num("What number does this program show?", 4, "The list has 4 items.", py`print(len([7, 3, 9, 1]))`),
        mcq("What does `pets[-1]` give for the list above?", ["\"fish\"", "\"cat\"", "\"dog\"", "An error"], 0, "-1 is the last item."),
        num("What number does this program show?", 30, "sum adds 5 + 10 + 15 = 30.", py`print(sum([5, 10, 15]))`),
        mcq("Which line adds 6 to the end of the list nums?", ["nums.append(6)", "nums.add(6)", "nums[6]", "append(nums, 6)"], 0, "append adds an item to the end."),
        num("What number does this program show?", 3, "After append the list has 3 items.", py`
a = [1, 2]
a.append(5)
print(len(a))`),
        mcq("What error do you get for `[1, 2, 3][3]`?", ["IndexError", "NameError", "TypeError", "No error"], 0, "The indexes are 0, 1 and 2; 3 is outside the list."),
        mcq("What does this program show?", ["[1, 4, 7]", "[7, 1, 4]", "[7, 4, 1]", "1 4 7"], 0, "sorted gives the items from smallest to biggest.", py`print(sorted([7, 1, 4]))`),
      ],
      test: [
        num("What number does this program show?", 50, "max gives the biggest value.", py`print(max([45, 38, 50, 42]))`),
        mcq("What is the index of the first item in a list?", ["0", "1", "-1", "It depends"], 0, "Python counts positions from 0."),
        mcq("What does this program show?", ["['a', 'z', 'c']", "['a', 'b', 'c']", "['z', 'b', 'c']", "An error"], 0, "c[1] = \"z\" replaces the second item.", py`
c = ["a", "b", "c"]
c[1] = "z"
print(c)`),
        num("What number does this program show?", 12, "The loop adds every item: 2 + 4 + 6 = 12.", py`
total = 0
for n in [2, 4, 6]:
    total = total + n
print(total)`),
        mcq("What is `\"pen\" in [\"pen\", \"book\"]`?", ["True", "False", "0", "An error"], 0, "in checks whether the item is in the list."),
        num("What number does this program show?", 2, "remove takes out 5, leaving [3, 8]: 2 items.", py`
x = [3, 5, 8]
x.remove(5)
print(len(x))`),
        mcq("Which line makes an empty list?", ["names = []", "names = ()", "names = list", "names = {}"], 0, "Empty square brackets make an empty list."),
        num("What number does this program show?", 9, "-1 is the last item, 9.", py`
n = [4, 1, 9]
print(n[-1])`),
        num("What number does this program show?", 1, "min gives the smallest value.", py`print(min([6, 1, 8, 3]))`),
        mcq("Lists are written with…", ["Square brackets [ ]", "Round brackets ( )", "Curly brackets { }", "Quote marks \" \""], 0, "A list uses square brackets."),
      ],
    },
    {
      n: 5,
      title: "Functions",
      concepts: "Built-in and user-defined functions, def, calling a function, parameters and arguments, return, reusing code",
      goal: "Define functions with parameters and return values, and call them to reuse code.",
      learn: [
        "A **function** is a named block of code that does one job. You have used many already — `print()`, `input()`, `len()`, `round()` — these are **built-in** functions. Now you will make your own: **user-defined** functions.",
        "`def` defines a function: `def greet():` then an indented block. Defining a function does not run it. To run it, **call** it by its name with brackets: `greet()`. You can call it as many times as you like — that is the point: write once, use often.",
        "A function can take **parameters** — names in the brackets that receive values: `def greet(name):`. When you call `greet(\"Asha\")`, the value \"Asha\" is the **argument**, and inside the function `name` is \"Asha\". A function can have several parameters: `def area(length, width):`.",
        "`return` sends a value **back** to the line that called the function, so it can be stored or used: `def square(n): return n * n`, then `print(square(5) + 1)` shows 26. When Python reaches `return`, the function ends.",
        "Printing and returning are different: `print` only shows a value; `return` hands it back for the program to use. A function without a return gives back `None`.",
        "Functions keep programs tidy. Break a big problem into small functions with clear names (`average`, `is_even`, `grade`) — this is **decomposition**, the same idea you used in computational thinking.",
      ],
      examples: [
        { caption: "Define once, call many times.", code: py`
def line():
    print("-" * 20)

line()
print("REPORT CARD")
line()` },
        { caption: "Parameters and arguments.", code: py`
def greet(name, times):
    for i in range(times):
        print("Hello,", name)

greet("Asha", 2)
greet("Kabir", 1)` },
        { caption: "return sends a value back.", code: py`
def square(n):
    return n * n

def is_even(n):
    return n % 2 == 0

print(square(5) + 1)
print(is_even(10), is_even(7))
total = square(3) + square(4)
print("Total:", total)` },
      ],
      points: [
        "`def name(parameters):` defines a function; its block is indented.",
        "A function runs only when it is called: `name(arguments)`.",
        "Parameters receive the arguments given in the call.",
        "`return` sends a value back and ends the function.",
        "Functions let you reuse code and split a problem into parts.",
      ],
      words: [
        ["Function", "a named block of code that does one job"],
        ["def", "the keyword that defines a function"],
        ["Call", "running a function by writing its name with brackets"],
        ["Parameter", "a name in the function's brackets that receives a value"],
        ["Argument", "the value given to a parameter when the function is called"],
        ["return", "sends a value back from a function"],
      ],
      mistakes: [
        ["Defining a function but never calling it.", "Call it: `greet()` — defining does not run it."],
        ["Calling a function before its def line.", "Put the def above the code that calls it."],
        ["Printing inside a function when the value is needed later.", "Use `return`, then print or use the result outside."],
        ["Giving the wrong number of arguments.", "Give one argument for each parameter: `area(4, 5)` for `def area(l, w)`."],
      ],
      check: [
        { q: "What keyword starts a function definition?", a: "def" },
        { q: "In `def add(a, b):` and the call `add(2, 3)`, which are the parameters and which the arguments?", a: "a and b are parameters; 2 and 3 are arguments." },
        { q: "What does a function give back if it has no return?", a: "None" },
      ],
      exercises: [
        {
          title: "Area function",
          task: "Write a function `area(length, width)` that **returns** the area of a rectangle. Then read a length and a width and show `Area: 40` (for 8 and 5) using your function.",
          starter: py`
def area(length, width):
    # return the area

l = int(input("Length: "))
w = int(input("Width: "))
`,
          tests: [{ input: ["8", "5"], output: "Area: 40" }, { input: ["3", "3"], output: "Area: 9" }, { input: ["12", "10"], output: "Area: 120" }],
          mustUse: [["def\\s+area\\s*\\(", "Define the function area."], ["\\breturn\\b", "Use return to send the area back."], ["area\\s*\\(\\s*l\\s*,\\s*w\\s*\\)|area\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)\\s*\\)", "Call area( ) with the two numbers."]],
          hint: "Inside the function: return length * width. Below: print(\"Area:\", area(l, w)).",
          solution: py`
def area(length, width):
    return length * width

l = int(input("Length: "))
w = int(input("Width: "))
print("Area:", area(l, w))`,
        },
        {
          title: "Grade function",
          task: "Write a function `grade(marks)` that returns `\"A\"` for 80 or more, `\"B\"` for 60–79, `\"C\"` for 40–59 and `\"D\"` below 40. Then read 3 marks and show the grade of each, like:\n\n```\n85 A\n52 C\n30 D\n```",
          starter: py`
def grade(marks):
    pass

for i in range(3):
    m = int(input("Marks: "))
`,
          tests: [{ input: ["85", "52", "30"], output: "85 A\n52 C\n30 D" }, { input: ["80", "79", "40"], output: "80 A\n79 B\n40 C" }],
          mustUse: [["def\\s+grade\\s*\\(", "Define the function grade."], ["\\breturn\\b", "Return the grade letter."]],
          hint: "Inside: if marks >= 80: return \"A\", elif … . In the loop: print(m, grade(m)).",
          solution: py`
def grade(marks):
    if marks >= 80:
        return "A"
    elif marks >= 60:
        return "B"
    elif marks >= 40:
        return "C"
    else:
        return "D"

for i in range(3):
    m = int(input("Marks: "))
    print(m, grade(m))`,
        },
        {
          title: "Prime checker",
          task: "Write a function `is_prime(n)` that returns `True` if n is a prime number (it has exactly two factors: 1 and itself) and `False` otherwise. Then read a number and show, for example, `13 is prime` or `12 is not prime`. (1 is not prime.)",
          starter: py`
def is_prime(n):
    pass

n = int(input("Number: "))
`,
          tests: [{ input: ["13"], output: "13 is prime" }, { input: ["12"], output: "12 is not prime" }, { input: ["2"], output: "2 is prime" }, { input: ["1"], output: "1 is not prime" }, { input: ["97"], output: "97 is prime" }, { input: ["91"], output: "91 is not prime" }],
          mustUse: [["def\\s+is_prime\\s*\\(", "Define the function is_prime."], ["\\breturn\\b", "Return True or False."]],
          hint: "If n < 2 return False. Then for d in range(2, n): if n % d == 0: return False. After the loop: return True.",
          solution: py`
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

n = int(input("Number: "))
if is_prime(n):
    print(n, "is prime")
else:
    print(n, "is not prime")`,
        },
      ],
      practice: [
        mcq("Which keyword defines a function?", ["def", "func", "function", "define"], 0, "Python uses def."),
        num("What number does this program show?", 26, "square(5) returns 25, and 25 + 1 = 26.", py`
def square(n):
    return n * n
print(square(5) + 1)`),
        num("How many lines does this program show?", 2, "The function is called twice; each call prints one line.", py`
def hello():
    print("Hello!")
hello()
hello()`),
        mcq("In `def add(a, b):`, a and b are…", ["Parameters", "Arguments", "Returns", "Keywords"], 0, "Names in the def brackets are parameters."),
        tf("Defining a function runs its code straight away.", false, "The code runs only when the function is called."),
        num("What number does this program show?", 7, "add(3, 4) returns 7.", py`
def add(a, b):
    return a + b
print(add(3, 4))`),
        mcq("What is the difference between print and return in a function?", ["print shows a value; return sends it back to be used", "They are the same", "return shows a value on the screen", "print ends the function"], 0, "return hands the value back to the caller."),
        num("What number does this program show?", 20, "double(double(5)) = double(10) = 20.", py`
def double(x):
    return x * 2
print(double(double(5)))`),
      ],
      test: [
        num("What number does this program show?", 12, "area(3, 4) returns 12.", py`
def area(l, w):
    return l * w
print(area(3, 4))`),
        mcq("In the call `greet(\"Asha\")`, \"Asha\" is…", ["An argument", "A parameter", "A keyword", "A return value"], 0, "Values given in the call are arguments."),
        mcq("What does a function without return give back?", ["None", "0", "An error", "True"], 0, "Without return, a function gives back None."),
        num("What number does this program show?", 10, "The function returns as soon as it reaches return, so the line after it never runs.", py`
def f():
    return 10
    print("never")
print(f())`),
        mcq("What is wrong with this program?", ["The function is never called", "def is spelled wrong", "The colon is missing", "Nothing"], 0, "Defining it is not enough; nothing calls banner( ), so nothing is shown.", py`
def banner():
    print("*** WELCOME ***")`),
        num("What number does this program show?", 25, "square(3) + square(4) = 9 + 16 = 25.", py`
def square(n):
    return n * n
print(square(3) + square(4))`),
        tf("A function can be called many times.", true, "Write once, use as often as you like."),
        mcq("What does `is_even(7)` return for `def is_even(n): return n % 2 == 0`?", ["False", "True", "1", "7"], 0, "7 % 2 is 1, so 1 == 0 is False."),
        num("What number does this program show?", 6, "biggest(6, 2) returns a, since 6 > 2.", py`
def biggest(a, b):
    if a > b:
        return a
    return b
print(biggest(6, 2))`),
        mcq("Splitting a big program into small functions is an example of…", ["Decomposition", "Iteration", "Indentation", "Assignment"], 0, "Breaking a problem into parts is decomposition."),
      ],
    },
  ],
};
