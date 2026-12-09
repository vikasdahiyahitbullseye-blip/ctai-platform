// Python Lab, Level 2 (Class 7): Making decisions — operators, conditions, if, elif and nested decisions.
import { mcq, tf, num, py, type PyLevel } from "./types";

export const C7: PyLevel = {
  cls: 7,
  level: 2,
  title: "Making decisions",
  intro: "Do maths with all of Python's operators, compare values, and write programs that choose what to do with if, elif and else.",
  chapters: [
    {
      n: 1,
      title: "Operators and expressions",
      concepts: "Arithmetic operators + - * / // % **, order of operations, round(), f-strings",
      goal: "Work out answers with all the arithmetic operators, in the right order, and show them neatly.",
      learn: [
        "An **operator** is a sign that does a job with values; the values are called **operands**. `7 + 3` is an **expression** made of two operands and one operator. Python has seven arithmetic operators: `+` add, `-` subtract, `*` multiply, `/` divide, `//` **floor division**, `%` **modulus** and `**` **power**.",
        "`/` gives the exact answer as a float: `7 / 2` is `3.5`. `//` gives only the whole-number part of the answer: `7 // 2` is `3`. `%` gives the **remainder**: `7 % 2` is `1`. Together they answer \"how many groups, and how many left over?\" — 17 sweets shared by 5 children: `17 // 5` = 3 each, `17 % 5` = 2 left.",
        "`**` raises to a power: `2 ** 3` is 2 × 2 × 2 = 8, and `5 ** 2` is 25 (5 squared).",
        "Python follows the **order of operations**, like maths: first brackets `( )`, then `**`, then `*`, `/`, `//` and `%`, then `+` and `-`. Operators of the same level go left to right. So `2 + 3 * 4` is 14, but `(2 + 3) * 4` is 20. When in doubt, add brackets.",
        "`round(x)` rounds to the nearest whole number, and `round(x, 2)` keeps 2 decimal places: `round(3.14159, 2)` is `3.14`.",
        "An **f-string** puts values straight into text. Write `f` before the quote mark and put names or expressions in curly brackets: `print(f\"{name} scored {marks} marks\")`. Anything in `{ }` is worked out and put into the text.",
      ],
      examples: [
        { caption: "All seven arithmetic operators.", code: py`
a = 17
b = 5
print(a + b, a - b, a * b)
print(a / b)
print(a // b, a % b)
print(2 ** 10)` },
        { caption: "Order of operations — brackets change the answer.", code: py`
print(2 + 3 * 4)
print((2 + 3) * 4)
print(10 - 4 - 3)
print(2 * 3 ** 2)` },
        { caption: "Sharing sweets, with an f-string.", code: py`
sweets = int(input("Sweets: "))
children = int(input("Children: "))
print(f"Each child gets {sweets // children} sweets.")
print(f"{sweets % children} sweets are left over.")`, input: ["23", "4"] },
      ],
      points: [
        "`/` divides exactly (float); `//` keeps the whole-number part; `%` gives the remainder.",
        "`**` is power: `3 ** 2` is 9.",
        "Order: brackets, `**`, then `* / // %`, then `+ -`; left to right within a level.",
        "`round(x, n)` rounds to n decimal places.",
        "f-strings: `f\"text {value} text\"` puts values into text.",
      ],
      words: [
        ["Operator", "a sign that does a job with values, like + or %"],
        ["Operand", "a value an operator works on"],
        ["Expression", "operands and operators that work out to a value, like 7 + 3"],
        ["Floor division //", "division that keeps only the whole-number part"],
        ["Modulus %", "the remainder after division"],
        ["f-string", "a string starting with f in which {values} are filled in"],
      ],
      mistakes: [
        ["Using `x` or `×` to multiply.", "Python multiplies with `*`."],
        ["Writing `2 ^ 3` for a power.", "Power is `2 ** 3` in Python."],
        ["Expecting `10 / 2` to give 5.", "`/` always gives a float: 5.0. Use `//` for a whole number."],
        ["Forgetting the f: `\"Total {t}\"` shows the brackets.", "Write `f\"Total {t}\"`."],
      ],
      check: [
        { q: "What is `20 % 6`?", a: "2 — 20 = 3 × 6 + 2." },
        { q: "What is `20 // 6`?", a: "3" },
        { q: "What is `3 + 2 ** 2`?", a: "7 — the power is done first: 3 + 4." },
      ],
      exercises: [
        {
          title: "Minutes and seconds",
          task: "Read a number of seconds and show it as minutes and seconds, using `//` and `%`. For 135:\n\n`2 minutes 15 seconds`",
          starter: py`
total = int(input("Seconds: "))
`,
          tests: [{ input: ["135"], output: "2 minutes 15 seconds" }, { input: ["60"], output: "1 minutes 0 seconds" }, { input: ["59"], output: "0 minutes 59 seconds" }, { input: ["3725"], output: "62 minutes 5 seconds" }],
          mustUse: [["//", "Use // to find the whole minutes."], ["%", "Use % to find the seconds left over."]],
          hint: "There are 60 seconds in a minute: minutes = total // 60, seconds = total % 60.",
          solution: py`
total = int(input("Seconds: "))
minutes = total // 60
seconds = total % 60
print(f"{minutes} minutes {seconds} seconds")`,
        },
        {
          title: "Square and cube",
          task: "Read a whole number n and show its square and its cube using `**`. For 4:\n\n`Square: 16`\n\n`Cube: 64`",
          starter: py`
n = int(input("n: "))
`,
          tests: [{ input: ["4"], output: "Square: 16\nCube: 64" }, { input: ["10"], output: "Square: 100\nCube: 1000" }, { input: ["-3"], output: "Square: 9\nCube: -27" }],
          mustUse: [["\\*\\*\\s*2", "Use ** 2 for the square."], ["\\*\\*\\s*3", "Use ** 3 for the cube."]],
          hint: "n ** 2 is n squared.",
          solution: py`
n = int(input("n: "))
print("Square:", n ** 2)
print("Cube:", n ** 3)`,
        },
        {
          title: "Shopping bill",
          task: "Read the price of one notebook (a decimal number) and how many are bought (a whole number). Show the bill rounded to 2 decimal places. For 45.5 and 3:\n\n`Bill: Rs 136.5`",
          starter: py`
price = float(input("Price: "))
qty = int(input("How many: "))
`,
          tests: [{ input: ["45.5", "3"], output: "Bill: Rs 136.5" }, { input: ["19.99", "3"], output: "Bill: Rs 59.97" }, { input: ["10", "7"], output: "Bill: Rs 70.0" }],
          mustUse: [["round\\s*\\(", "Use round( , 2) to keep 2 decimal places."]],
          hint: "bill = round(price * qty, 2), then print(\"Bill: Rs\", bill).",
          solution: py`
price = float(input("Price: "))
qty = int(input("How many: "))
bill = round(price * qty, 2)
print("Bill: Rs", bill)`,
        },
      ],
      practice: [
        num("What number does this program show?", 3, "7 // 2 keeps the whole-number part of 3.5.", py`print(7 // 2)`),
        num("What number does this program show?", 1, "7 = 3 × 2 + 1, so the remainder is 1.", py`print(7 % 2)`),
        num("What number does this program show?", 14, "Multiplication first: 3 × 4 = 12, then 2 + 12 = 14.", py`print(2 + 3 * 4)`),
        num("What number does this program show?", 81, "3 ** 4 = 3 × 3 × 3 × 3 = 81.", py`print(3 ** 4)`),
        mcq("What does this program show?", ["Total: 30", "Total: {a + b}", "Total: a + b", "An error"], 0, "In an f-string, the expression in { } is worked out.", py`
a = 10
b = 20
print(f"Total: {a + b}")`),
        mcq("Which operator gives the remainder?", ["%", "//", "/", "**"], 0, "% is the modulus operator: the remainder."),
        num("What number does this program show?", 3.14, "round(x, 2) keeps 2 decimal places.", py`print(round(3.14159, 2))`),
        tf("`(2 + 3) * 4` and `2 + 3 * 4` give the same answer.", false, "With brackets it is 20; without, it is 14."),
      ],
      test: [
        num("What number does this program show?", 4, "26 = 4 × 6 + 2, so the whole-number part is 4.", py`print(26 // 6)`),
        num("What number does this program show?", 2, "26 = 4 × 6 + 2: the remainder is 2.", py`print(26 % 6)`),
        num("What number does this program show?", 18, "Power first: 3 ** 2 = 9, then 2 × 9 = 18.", py`print(2 * 3 ** 2)`),
        num("What number does this program show?", 3, "Left to right: 10 − 4 = 6, then 6 − 3 = 3.", py`print(10 - 4 - 3)`),
        mcq("What does `print(9 / 3)` show?", ["3.0", "3", "0", "3.3"], 0, "/ always gives a float."),
        mcq("Which expression tells you whether 15 children can be put in teams of 4 with nobody left out?", ["15 % 4 == 0", "15 / 4", "15 ** 4", "15 - 4"], 0, "If the remainder is 0, nobody is left out."),
        num("What number does this program show?", 1000, "10 ** 3 = 10 × 10 × 10.", py`print(10 ** 3)`),
        mcq("What does this program show?", ["Area is 12", "Area is {l * w}", "Area is l * w", "An error"], 0, "The f-string works out l × w = 12.", py`
l = 4
w = 3
print(f"Area is {l * w}")`),
        num("What number does this program show?", 8, "round( ) rounds 7.6 to the nearest whole number, 8.", py`print(round(7.6))`),
        mcq("In `a + b`, what are a and b called?", ["Operands", "Operators", "Keywords", "Prompts"], 0, "The values an operator works on are operands."),
      ],
    },
    {
      n: 2,
      title: "Comparisons and logic",
      concepts: "Comparison operators == != > < >= <=, True and False, logical operators and, or, not",
      goal: "Write conditions that are True or False, and combine them with and, or and not.",
      learn: [
        "A **comparison** asks a question about two values, and the answer is a bool: `True` or `False`. Python's comparison operators are: `==` equal to, `!=` not equal to, `>` greater than, `<` less than, `>=` greater than or equal to, `<=` less than or equal to.",
        "Take care: `=` **stores** a value, while `==` **compares** two values. `x = 5` puts 5 in x; `x == 5` asks \"is x 5?\" and gives True or False.",
        "Strings can be compared too: `\"cat\" == \"cat\"` is True, and `\"Cat\" == \"cat\"` is False, because capital letters are different characters.",
        "**Logical operators** join conditions. `and` is True only when **both** sides are True: `age >= 13 and age <= 19` checks for a teenager. `or` is True when **at least one** side is True: `day == \"Sat\" or day == \"Sun\"`. `not` turns True into False and False into True.",
        "A condition with `and`, `or` and `not` can be worked out step by step, like a sum: first each comparison, then `not`, then `and`, then `or`. Brackets make long conditions easier to read.",
        "Conditions are the questions a program asks before it decides what to do. In the next chapter, `if` uses them to choose.",
      ],
      examples: [
        { caption: "Comparisons give True or False.", code: py`
x = 7
print(x > 5)
print(x == 10)
print(x != 10)
print(x <= 7)
print("cat" == "Cat")` },
        { caption: "and, or, not.", code: py`
age = 15
print(age >= 13 and age <= 19)
day = "Sun"
print(day == "Sat" or day == "Sun")
print(not day == "Sun")` },
        { caption: "Is the number even? (an even number has remainder 0 when divided by 2)", code: py`
n = int(input("A number: "))
print(n, "is even:", n % 2 == 0)`, input: ["14"] },
      ],
      points: [
        "Comparisons (`== != > < >= <=`) give True or False.",
        "`=` stores; `==` compares.",
        "`and`: both must be True. `or`: at least one must be True. `not`: the opposite.",
        "Capital and small letters are different in string comparisons.",
      ],
      words: [
        ["Condition", "an expression that is True or False"],
        ["Comparison operator", "==, !=, >, <, >= or <="],
        ["Logical operator", "and, or, not — they join or turn round conditions"],
        ["Boolean (bool)", "the type of True and False"],
      ],
      mistakes: [
        ["Writing `if x = 5` to compare.", "Compare with `==`: `x == 5`."],
        ["Writing `=>` or `=<`.", "The = comes second: `>=`, `<=`."],
        ["`age > 12 and < 20`.", "Each side needs its own comparison: `age > 12 and age < 20`."],
        ["`day == \"Sat\" or \"Sun\"`.", "Write the comparison twice: `day == \"Sat\" or day == \"Sun\"`."],
      ],
      check: [
        { q: "What is `10 >= 10`?", a: "True" },
        { q: "What is `5 > 3 and 2 > 4`?", a: "False — the second part is False." },
        { q: "What is `not (3 == 3)`?", a: "False" },
      ],
      exercises: [
        {
          title: "Pass or not?",
          task: "Read a mark (a whole number). The pass mark is 33. Show `Passed: True` or `Passed: False` using a comparison — no if needed. For 45:\n\n`Passed: True`",
          starter: py`
mark = int(input("Mark: "))
`,
          tests: [{ input: ["45"], output: "Passed: True" }, { input: ["33"], output: "Passed: True" }, { input: ["32"], output: "Passed: False" }],
          mustUse: [[">=|<", "Compare the mark with 33."]],
          hint: "print(\"Passed:\", mark >= 33)",
          solution: py`
mark = int(input("Mark: "))
print("Passed:", mark >= 33)`,
        },
        {
          title: "Teenager check",
          task: "Read an age. Show `Teenager: True` if the age is from 13 to 19 (both included), otherwise `Teenager: False`. Use `and`.",
          starter: py`
age = int(input("Age: "))
`,
          tests: [{ input: ["15"], output: "Teenager: True" }, { input: ["13"], output: "Teenager: True" }, { input: ["19"], output: "Teenager: True" }, { input: ["12"], output: "Teenager: False" }, { input: ["20"], output: "Teenager: False" }],
          mustUse: [["\\band\\b", "Join the two comparisons with and."]],
          hint: "age >= 13 and age <= 19",
          solution: py`
age = int(input("Age: "))
print("Teenager:", age >= 13 and age <= 19)`,
        },
        {
          title: "Holiday?",
          task: "Read a day name (like `Sun`). Show `Holiday: True` if it is `Sat` or `Sun`, otherwise `Holiday: False`. Use `or`.",
          starter: py`
day = input("Day: ")
`,
          tests: [{ input: ["Sun"], output: "Holiday: True" }, { input: ["Sat"], output: "Holiday: True" }, { input: ["Mon"], output: "Holiday: False" }],
          mustUse: [["\\bor\\b", "Join the two comparisons with or."], ["==", "Compare the day with == ."]],
          hint: "day == \"Sat\" or day == \"Sun\"",
          solution: py`
day = input("Day: ")
print("Holiday:", day == "Sat" or day == "Sun")`,
        },
      ],
      practice: [
        mcq("What does `print(8 > 3)` show?", ["True", "False", "8", "An error"], 0, "8 is greater than 3."),
        mcq("Which operator means \"not equal to\"?", ["!=", "<>", "=!", "=="], 0, "In Python, not equal is !=."),
        mcq("What does this program show?", ["False", "True", "5", "An error"], 0, "x is 5, so x == 6 is False.", py`
x = 5
print(x == 6)`),
        mcq("What is `True and False`?", ["False", "True", "Error", "None"], 0, "and needs both sides to be True."),
        mcq("What is `True or False`?", ["True", "False", "Error", "None"], 0, "or needs only one side to be True."),
        mcq("What does `\"Red\" == \"red\"` give?", ["False", "True", "Error", "Red"], 0, "Capital R and small r are different."),
        tf("`x = 10` compares x with 10.", false, "= stores 10 in x; == compares."),
        mcq("Which condition checks that n is between 1 and 10 (both included)?", ["n >= 1 and n <= 10", "n >= 1 or n <= 10", "n > 1 and n < 10", "1 <= n or n >= 10"], 0, "Both must be true, and >= / <= include the ends."),
      ],
      test: [
        mcq("What does `print(4 <= 4)` show?", ["True", "False", "4", "An error"], 0, "<= includes equal values."),
        mcq("What is `not False`?", ["True", "False", "0", "Error"], 0, "not turns False into True."),
        mcq("What does this program show?", ["True", "False", "7", "An error"], 0, "7 % 2 is 1, and 1 != 0 is True.", py`
n = 7
print(n % 2 != 0)`),
        mcq("Which line has a mistake?", ["if age => 18:", "if age >= 18:", "if age == 18:", "if age != 18:"], 0, "Greater than or equal is written >=."),
        mcq("What is `5 > 3 and 10 < 2`?", ["False", "True", "Error", "5"], 0, "The second comparison is False, so and gives False."),
        mcq("What is `5 > 3 or 10 < 2`?", ["True", "False", "Error", "3"], 0, "The first comparison is True, so or gives True."),
        mcq("Which condition is True when the day is Saturday or Sunday?", ["day == \"Sat\" or day == \"Sun\"", "day == \"Sat\" and day == \"Sun\"", "day == \"Sat\" or \"Sun\"", "day = \"Sat\" or day = \"Sun\""], 0, "Each side needs its own comparison with ==, joined by or."),
        mcq("What type is the result of a comparison?", ["bool", "int", "str", "float"], 0, "Comparisons give True or False, which are bool values."),
        tf("`and` gives True when at least one side is True.", false, "That is or. and needs both sides to be True."),
        mcq("A number is a multiple of 5 when…", ["n % 5 == 0", "n // 5 == 0", "n / 5 == 1", "n ** 5 == 0"], 0, "A multiple of 5 leaves remainder 0 when divided by 5."),
      ],
    },
    {
      n: 3,
      title: "if and else",
      concepts: "if statement, condition, colon, indentation and blocks, else, flowcharts of a decision",
      goal: "Write programs that do one thing or another depending on a condition.",
      learn: [
        "Until now, every line of a program ran. With `if`, a program can **decide**. `if` checks a condition; if it is True, the lines under it run; if it is False, they are skipped.",
        "The rules: write `if`, then the condition, then a **colon** `:`. The lines that belong to the if are **indented** — moved in by 4 spaces. These indented lines form a **block**. The first line that is not indented is after the if, and it always runs.",
        "`else` gives the other path. Its block runs when the condition is False. `else` has no condition, ends with a colon, and lines up with its `if`. So exactly one of the two blocks runs, never both.",
        "In a **flowchart**, a decision is a diamond with two exits: Yes (True) and No (False). An if-else is exactly that diamond written in Python.",
        "Indentation matters in Python: it is how Python knows which lines are inside the if. Wrong indentation gives an **IndentationError**, or worse, a program that runs but does the wrong thing. In this lab, pressing Enter after a line ending in `:` moves in by 4 spaces for you.",
      ],
      examples: [
        { caption: "if with no else: the message shows only when it is cold.", code: py`
temp = int(input("Temperature: "))
if temp < 15:
    print("It is cold. Take a jacket!")
print("Have a good day.")`, input: ["10"] },
        { caption: "if and else: exactly one path runs.", code: py`
n = int(input("A number: "))
if n % 2 == 0:
    print(n, "is even")
else:
    print(n, "is odd")`, input: ["7"] },
        { caption: "A block can have many lines.", code: py`
marks = int(input("Marks: "))
if marks >= 33:
    print("Passed!")
    print("Well done.")
else:
    print("Not passed this time.")
    print("Practise and try again.")`, input: ["58"] },
      ],
      points: [
        "`if condition:` — the indented block runs only when the condition is True.",
        "`else:` — its block runs when the condition is False. Exactly one block runs.",
        "Indent the block by 4 spaces; the first line back at the edge is after the if.",
        "if-else is the Yes/No diamond of a flowchart.",
      ],
      words: [
        ["if statement", "runs a block only when its condition is True"],
        ["else", "the block that runs when the if condition is False"],
        ["Block", "lines indented together, which run together"],
        ["Indentation", "the spaces at the start of a line (4 for each level)"],
        ["Colon", "the : that ends the if and else lines"],
      ],
      mistakes: [
        ["Forgetting the colon: `if x > 5`.", "End the line with a colon: `if x > 5:`."],
        ["Not indenting the block.", "Move the lines inside the if in by 4 spaces."],
        ["Giving else a condition: `else x < 5:`.", "else has no condition: `else:`."],
        ["Indenting a line that should always run.", "Lines after the if-else go back to the edge."],
      ],
      check: [
        { q: "What must end an if line?", a: "A colon `:`." },
        { q: "Can the if block and the else block both run?", a: "No — exactly one of them runs." },
        { q: "How does Python know which lines are inside an if?", a: "They are indented (moved in by 4 spaces)." },
      ],
      exercises: [
        {
          title: "Even or odd",
          task: "Read a whole number. Show `Even` if it is even, otherwise `Odd`.",
          starter: py`
n = int(input("Number: "))
`,
          tests: [{ input: ["8"], output: "Even" }, { input: ["13"], output: "Odd" }, { input: ["0"], output: "Even" }],
          mustUse: [["\\bif\\b", "Use if."], ["\\belse\\b", "Use else."]],
          hint: "n % 2 == 0 means even.",
          solution: py`
n = int(input("Number: "))
if n % 2 == 0:
    print("Even")
else:
    print("Odd")`,
        },
        {
          title: "Bigger number",
          task: "Read two whole numbers and show the bigger one: `Bigger: 42`. If they are equal, show either.",
          starter: py`
a = int(input("First: "))
b = int(input("Second: "))
`,
          tests: [{ input: ["42", "17"], output: "Bigger: 42" }, { input: ["3", "9"], output: "Bigger: 9" }, { input: ["5", "5"], output: "Bigger: 5" }],
          mustUse: [["\\bif\\b", "Use if to compare the numbers."]],
          hint: "if a > b: print a, else: print b.",
          solution: py`
a = int(input("First: "))
b = int(input("Second: "))
if a > b:
    print("Bigger:", a)
else:
    print("Bigger:", b)`,
        },
        {
          title: "Ticket price",
          task: "A museum ticket costs Rs 50 for children under 12 and Rs 100 for everyone else. Read the age and show the price, like:\n\n`Ticket: Rs 50`",
          starter: py`
age = int(input("Age: "))
`,
          tests: [{ input: ["8"], output: "Ticket: Rs 50" }, { input: ["11"], output: "Ticket: Rs 50" }, { input: ["12"], output: "Ticket: Rs 100" }, { input: ["40"], output: "Ticket: Rs 100" }],
          mustUse: [["\\bif\\b", "Use if."], ["\\belse\\b", "Use else for everyone else."]],
          hint: "Under 12 means age < 12.",
          solution: py`
age = int(input("Age: "))
if age < 12:
    print("Ticket: Rs 50")
else:
    print("Ticket: Rs 100")`,
        },
      ],
      practice: [
        mcq("What does this program show when temp is 30?", ["Have a good day. only", "It is cold. Take a jacket! and Have a good day.", "Nothing", "An error"], 0, "30 < 15 is False, so the indented line is skipped; the last line always runs.", py`
temp = 30
if temp < 15:
    print("It is cold. Take a jacket!")
print("Have a good day.")`),
        mcq("What is missing in `if x > 10`?", ["A colon at the end", "Brackets", "else", "A print"], 0, "An if line ends with a colon."),
        num("What number does this program show?", 20, "x starts at 10; 10 > 5 is True, so x is doubled to 20.", py`
x = 10
if x > 5:
    x = x * 2
print(x)`),
        tf("Both the if block and the else block can run in the same run.", false, "Exactly one of them runs."),
        mcq("Which line is the start of the else block?", ["else:", "else x < 5:", "else if:", "otherwise:"], 0, "else has no condition and ends with a colon."),
        num("What number does this program show?", 1, "7 % 2 is 1, not 0, so the else block sets r to 1.", py`
n = 7
if n % 2 == 0:
    r = 0
else:
    r = 1
print(r)`),
        mcq("In a flowchart, a decision is drawn as a…", ["Diamond", "Rectangle", "Oval", "Arrow"], 0, "The diamond has Yes and No exits."),
        mcq("What error do you get if the block under an if is not indented?", ["IndentationError", "NameError", "ValueError", "TypeError"], 0, "Python expects an indented block after the colon."),
      ],
      test: [
        mcq("What does this show when a is 3 and b is 8?", ["8", "3", "3 and 8", "Nothing"], 0, "3 > 8 is False, so the else block prints b.", py`
a = 3
b = 8
if a > b:
    print(a)
else:
    print(b)`),
        mcq("What does the `if` block do when the condition is False?", ["It is skipped", "It runs twice", "It gives an error", "It runs anyway"], 0, "The block runs only when the condition is True."),
        num("How many lines does this program show?", 2, "5 > 3 is True: two lines in the block. The else block is skipped.", py`
if 5 > 3:
    print("Yes")
    print("Five is bigger")
else:
    print("No")`),
        mcq("How many spaces is a block usually indented by in Python?", ["4", "1", "8", "0"], 0, "4 spaces for each level is the Python habit."),
        num("What number does this program show?", 100, "age is 12, so age < 12 is False: the else block sets price to 100.", py`
age = 12
if age < 12:
    price = 50
else:
    price = 100
print(price)`),
        tf("A line after the if-else that is not indented always runs.", true, "It is outside the blocks."),
        mcq("Which program shows Pass for marks of 33 or more?", ["if marks >= 33:  then an indented print(\"Pass\")", "if marks > 33  then print(\"Pass\")", "if marks = 33:  then print(\"Pass\")", "if (marks >= 33) print(\"Pass\")"], 0, "Use >=, end with a colon, and indent the block."),
        mcq("What does this show when n is 0?", ["Zero or positive", "Negative", "Both lines", "Nothing"], 0, "0 < 0 is False, so the else block runs.", py`
n = 0
if n < 0:
    print("Negative")
else:
    print("Zero or positive")`),
        mcq("Which keyword gives the path to take when the if condition is False?", ["else", "elif", "then", "not"], 0, "else's block runs when the condition is False."),
        num("What number does this program show?", 15, "s is 10, then 10 >= 10 is True, so 5 is added: 15.", py`
s = 10
if s >= 10:
    s = s + 5
print(s)`),
      ],
    },
    {
      n: 4,
      title: "elif: many choices",
      concepts: "if–elif–else ladder, order of conditions, ranges of values, grading programs",
      goal: "Choose between three or more paths with if, elif and else.",
      learn: [
        "Some questions have more than two answers. A mark might be an A, B, C or D. `elif` (short for \"else if\") adds more conditions to an if: `if` … `elif` … `elif` … `else`.",
        "Python checks the conditions **from the top down**. The **first** one that is True has its block run, and then Python jumps past the whole ladder. The `else` at the end (it is optional) runs only if none of the conditions was True. So at most one block runs.",
        "Because the first True condition wins, the **order matters**. For grades, check the highest range first: `if marks >= 90` … `elif marks >= 75` … `elif marks >= 50` …. A mark of 95 is also >= 75, but it never gets there, because the first condition already matched.",
        "If you put the conditions in the wrong order — say `marks >= 50` first — every mark from 50 up would get the same grade. Test your ladder with a value from each range and with the edge values (like exactly 75).",
        "Each `elif` has its own condition and colon, and lines up with the `if`. You can have as many `elif` parts as you need.",
      ],
      examples: [
        { caption: "A grade ladder. Try 95, 75, 74, 50 and 20.", code: py`
marks = int(input("Marks: "))
if marks >= 90:
    print("Grade A")
elif marks >= 75:
    print("Grade B")
elif marks >= 50:
    print("Grade C")
else:
    print("Grade D")`, input: ["75"] },
        { caption: "Positive, negative or zero.", code: py`
n = int(input("A number: "))
if n > 0:
    print("Positive")
elif n < 0:
    print("Negative")
else:
    print("Zero")`, input: ["-4"] },
        { caption: "Traffic light — matching words.", code: py`
light = input("Light colour: ")
if light == "red":
    print("Stop")
elif light == "yellow":
    print("Get ready")
elif light == "green":
    print("Go")
else:
    print("Unknown colour")`, input: ["yellow"] },
      ],
      points: [
        "`if … elif … elif … else` chooses one path out of many.",
        "Conditions are checked top to bottom; the first True one wins and the rest are skipped.",
        "Put the most specific (or highest) range first.",
        "The final else is optional; it runs when nothing else matched.",
      ],
      words: [
        ["elif", "\"else if\": another condition, checked only if the ones above were False"],
        ["Ladder", "a chain of if, elif and else"],
        ["Edge value", "a value at the border between two ranges, like exactly 75"],
      ],
      mistakes: [
        ["Writing `else if`.", "Python's word is `elif`."],
        ["Checking the lowest range first (`>= 50` before `>= 90`).", "Start with the highest range, or use both ends: `marks >= 50 and marks < 75`."],
        ["Using separate ifs instead of elif.", "Separate ifs are all checked, so more than one message can show."],
        ["Putting a condition on else.", "else has no condition: use elif for another condition."],
      ],
      check: [
        { q: "How many blocks of an if–elif–else ladder run?", a: "Exactly one when there is an else (at most one without it)." },
        { q: "In the grade ladder, what grade does 90 get?", a: "Grade A — 90 >= 90 is True." },
        { q: "What does elif stand for?", a: "else if" },
      ],
      exercises: [
        {
          title: "Grade calculator",
          task: "Read marks out of 100 and show the grade:\n\n- 80 or more → `Grade A`\n- 60 to 79 → `Grade B`\n- 40 to 59 → `Grade C`\n- below 40 → `Grade D`",
          starter: py`
marks = int(input("Marks: "))
`,
          tests: [{ input: ["92"], output: "Grade A" }, { input: ["80"], output: "Grade A" }, { input: ["79"], output: "Grade B" }, { input: ["60"], output: "Grade B" }, { input: ["45"], output: "Grade C" }, { input: ["40"], output: "Grade C" }, { input: ["12"], output: "Grade D" }],
          mustUse: [["\\belif\\b", "Use elif for the middle grades."]],
          hint: "Check >= 80 first, then elif >= 60, then elif >= 40, then else.",
          solution: py`
marks = int(input("Marks: "))
if marks >= 80:
    print("Grade A")
elif marks >= 60:
    print("Grade B")
elif marks >= 40:
    print("Grade C")
else:
    print("Grade D")`,
        },
        {
          title: "Weather words",
          task: "Read a temperature (whole number) and show one word:\n\n- 35 or above → `Hot`\n- 25 to 34 → `Warm`\n- 15 to 24 → `Pleasant`\n- below 15 → `Cold`",
          starter: py`
t = int(input("Temperature: "))
`,
          tests: [{ input: ["40"], output: "Hot" }, { input: ["35"], output: "Hot" }, { input: ["30"], output: "Warm" }, { input: ["25"], output: "Warm" }, { input: ["20"], output: "Pleasant" }, { input: ["15"], output: "Pleasant" }, { input: ["3"], output: "Cold" }],
          mustUse: [["\\belif\\b", "Use elif."]],
          hint: "Same shape as the grade ladder: start with t >= 35.",
          solution: py`
t = int(input("Temperature: "))
if t >= 35:
    print("Hot")
elif t >= 25:
    print("Warm")
elif t >= 15:
    print("Pleasant")
else:
    print("Cold")`,
        },
        {
          title: "Mini calculator",
          task: "Read a number, an operator sign (`+`, `-`, `*` or `/`) and another number (three lines of input, numbers as decimals with `float`). Show the answer, like `Answer: 12.0`. For any other sign show `Unknown operator`.",
          starter: py`
a = float(input("First number: "))
op = input("Operator: ")
b = float(input("Second number: "))
`,
          tests: [{ input: ["8", "+", "4"], output: "Answer: 12.0" }, { input: ["8", "-", "4"], output: "Answer: 4.0" }, { input: ["8", "*", "4"], output: "Answer: 32.0" }, { input: ["8", "/", "4"], output: "Answer: 2.0" }, { input: ["8", "%", "4"], output: "Unknown operator" }],
          mustUse: [["\\belif\\b", "Use elif for each operator."]],
          hint: "if op == \"+\": … elif op == \"-\": … and finish with else.",
          solution: py`
a = float(input("First number: "))
op = input("Operator: ")
b = float(input("Second number: "))
if op == "+":
    print("Answer:", a + b)
elif op == "-":
    print("Answer:", a - b)
elif op == "*":
    print("Answer:", a * b)
elif op == "/":
    print("Answer:", a / b)
else:
    print("Unknown operator")`,
        },
      ],
      practice: [
        mcq("What does this ladder show for marks = 80?", ["Grade B", "Grade A", "Grade C", "Grade B and Grade C"], 0, "80 >= 90 is False; 80 >= 75 is True, so Grade B, and the rest is skipped.", py`
marks = 80
if marks >= 90:
    print("Grade A")
elif marks >= 75:
    print("Grade B")
elif marks >= 50:
    print("Grade C")`),
        mcq("What is Python's word for \"else if\"?", ["elif", "elseif", "else if", "orif"], 0, "Python uses elif."),
        tf("In an if–elif–else ladder, more than one block can run.", false, "Only the first True condition's block runs."),
        mcq("What does this show for n = 0?", ["Zero", "Positive", "Negative", "Nothing"], 0, "Neither n > 0 nor n < 0 is True, so else runs.", py`
n = 0
if n > 0:
    print("Positive")
elif n < 0:
    print("Negative")
else:
    print("Zero")`),
        mcq("Why is this ladder wrong for grading?  `if m >= 40: C … elif m >= 80: A`", ["A mark of 90 gets C, because >= 40 is checked first", "elif cannot follow if", "It needs brackets", "Nothing is wrong"], 0, "The first True condition wins, so high ranges must come first."),
        num("What number does this program show?", 2, "x is 15: 15 > 20 is False, 15 > 10 is True, so y = 2.", py`
x = 15
if x > 20:
    y = 3
elif x > 10:
    y = 2
else:
    y = 1
print(y)`),
        mcq("When does the final else of a ladder run?", ["When none of the conditions is True", "Always", "When the first condition is True", "Never"], 0, "else catches everything the conditions missed."),
        mcq("What does this show for light = \"green\"?", ["Go", "Stop", "Get ready", "Unknown colour"], 0, "The third condition matches.", py`
light = "green"
if light == "red":
    print("Stop")
elif light == "yellow":
    print("Get ready")
elif light == "green":
    print("Go")
else:
    print("Unknown colour")`),
      ],
      test: [
        mcq("What does this show for t = 25?", ["Warm", "Hot", "Pleasant", "Cold"], 0, "25 >= 35 is False; 25 >= 25 is True: Warm.", py`
t = 25
if t >= 35:
    print("Hot")
elif t >= 25:
    print("Warm")
elif t >= 15:
    print("Pleasant")
else:
    print("Cold")`),
        num("What number does this program show?", 3, "n is 7: 7 < 5 is False, 7 < 10 is True, so k = 3.", py`
n = 7
if n < 5:
    k = 1
elif n < 10:
    k = 3
else:
    k = 5
print(k)`),
        mcq("How many elif parts can a ladder have?", ["As many as needed", "Only one", "Only two", "None"], 0, "You can add as many elif parts as you need."),
        num("How many lines does this program show?", 2, "These are two separate ifs, not a ladder: 50 > 10 and 50 > 20 are both True.", py`
x = 50
if x > 10:
    print("More than 10")
if x > 20:
    print("More than 20")`),
        num("How many lines does this program show?", 1, "With elif only the first True condition runs.", py`
x = 50
if x > 10:
    print("More than 10")
elif x > 20:
    print("More than 20")`),
        mcq("Which is the correct way to start the second condition?", ["elif marks >= 60:", "else marks >= 60:", "else if marks >= 60:", "elif marks >= 60"], 0, "elif, the condition, and a colon."),
        tf("The else part at the end of a ladder is optional.", true, "Without it, nothing runs if no condition is True."),
        mcq("A ladder checks `>= 90`, then `>= 75`, then `>= 50`. Which mark is a good edge value to test?", ["75", "62", "83", "30"], 0, "75 sits exactly on a border between two grades."),
        mcq("What does this show for age = 65?", ["Senior", "Adult", "Child", "Adult and Senior"], 0, "65 < 13 is False; 65 < 60 is False; so else: Senior.", py`
age = 65
if age < 13:
    print("Child")
elif age < 60:
    print("Adult")
else:
    print("Senior")`),
        mcq("Python checks the conditions of a ladder…", ["From top to bottom, stopping at the first True one", "From bottom to top", "All at the same time", "In random order"], 0, "Top down; the first True one wins."),
      ],
    },
    {
      n: 5,
      title: "Nested decisions",
      concepts: "if inside if, combining conditions with and/or instead of nesting, string checks, mini projects",
      goal: "Solve problems that need decisions inside decisions, and choose between nesting and and/or.",
      learn: [
        "A block can contain any lines — including another `if`. An if inside another if is called a **nested if**. The inner if is checked only when the outer condition is True, and its block is indented one more level (8 spaces).",
        "Nesting fits questions asked one after another. A login: first check the username; **only if it is right**, check the password, so the program can say which one is wrong.",
        "Often a nested if can be written as one condition with `and`: `if age >= 18:` and inside it `if has_id == \"yes\":` does the same as `if age >= 18 and has_id == \"yes\":`. Use `and` when you only need one message for \"both are true\"; use nesting when each step needs its own message.",
        "Deep nesting is hard to read. If you find yourself at three or four levels, look for a way to use `elif`, `and` or `or` instead.",
        "Decisions often check text. Useful tools: `len(word)` gives the number of characters; `word.lower()` gives the word in small letters, so `answer.lower() == \"yes\"` accepts Yes, YES and yes; and `\"a\" in word` is True when the letter a appears in the word.",
      ],
      examples: [
        { caption: "A nested login check: each step has its own message.", code: py`
user = input("Username: ")
pw = input("Password: ")
if user == "admin":
    if pw == "tq2026":
        print("Welcome back!")
    else:
        print("Wrong password")
else:
    print("Unknown user")`, input: ["admin", "hello"] },
        { caption: "The same idea with and — one message for both.", code: py`
age = int(input("Age: "))
card = input("Has a library card (yes/no)? ")
if age >= 10 and card.lower() == "yes":
    print("You may borrow 3 books.")
else:
    print("Please ask at the desk.")`, input: ["11", "Yes"] },
        { caption: "Text checks: len, lower and in.", code: py`
word = input("A word: ")
print("Letters:", len(word))
if "a" in word.lower():
    print("It has the letter a")
if len(word) > 6:
    print("That is a long word!")`, input: ["Banana"] },
      ],
      points: [
        "A nested if is an if inside another if's block; indent it one more level.",
        "The inner if runs only when the outer condition is True.",
        "`and` can replace nesting when you need just one message.",
        "`len( )`, `.lower( )` and `in` help with text decisions.",
      ],
      words: [
        ["Nested if", "an if statement inside the block of another if"],
        ["len( )", "gives the number of characters in a string"],
        [".lower( )", "gives a copy of a string in small letters"],
        ["in", "checks whether one string appears inside another"],
      ],
      mistakes: [
        ["Indenting the inner block only 4 spaces.", "The inner if's block needs 8 spaces: one level more."],
        ["Comparing answers with exact case: `ans == \"yes\"` misses \"Yes\".", "Compare `ans.lower() == \"yes\"`."],
        ["Nesting five levels deep.", "Use elif, and or or to flatten the decisions."],
      ],
      check: [
        { q: "When is the inner if of a nested if checked?", a: "Only when the outer condition is True." },
        { q: "What does `len(\"Python\")` give?", a: "6" },
        { q: "What is `\"p\" in \"apple\"`?", a: "True" },
      ],
      exercises: [
        {
          title: "Login",
          task: "Read a username and then a password. The right username is `riya` and the right password is `blue7`. Show:\n\n- `Welcome, riya!` if both are right\n- `Wrong password` if the username is right but the password is wrong\n- `Unknown user` if the username is wrong",
          starter: py`
user = input("Username: ")
pw = input("Password: ")
`,
          tests: [{ input: ["riya", "blue7"], output: "Welcome, riya!" }, { input: ["riya", "red"], output: "Wrong password" }, { input: ["ravi", "blue7"], output: "Unknown user" }],
          mustUse: [["^\\s+if\\b", "Use a nested if: check the password inside the username check."]],
          hint: "Outer if: user == \"riya\". Inside it: if pw == \"blue7\" … else … . Outer else: Unknown user.",
          solution: py`
user = input("Username: ")
pw = input("Password: ")
if user == "riya":
    if pw == "blue7":
        print("Welcome, riya!")
    else:
        print("Wrong password")
else:
    print("Unknown user")`,
        },
        {
          title: "Leap year",
          task: "Read a year and show `Leap year` or `Not a leap year`. A year is a leap year if it divides by 4 — except years that divide by 100, which are leap years only if they also divide by 400. (2024 and 2000 are leap years; 1900 and 2023 are not.)",
          starter: py`
year = int(input("Year: "))
`,
          tests: [{ input: ["2024"], output: "Leap year" }, { input: ["2023"], output: "Not a leap year" }, { input: ["1900"], output: "Not a leap year" }, { input: ["2000"], output: "Leap year" }, { input: ["2100"], output: "Not a leap year" }],
          mustUse: [["%", "Use % to test whether the year divides exactly."]],
          hint: "Divides by 400 → leap. Else divides by 100 → not. Else divides by 4 → leap. Else → not.",
          solution: py`
year = int(input("Year: "))
if year % 400 == 0:
    print("Leap year")
elif year % 100 == 0:
    print("Not a leap year")
elif year % 4 == 0:
    print("Leap year")
else:
    print("Not a leap year")`,
        },
        {
          title: "Quiz question",
          task: "Ask: `Which planet is known as the Red Planet?` Accept the answer `Mars` in any mix of capital and small letters. Show `Correct!` or `Not quite — it is Mars.`",
          starter: py`
answer = input("Which planet is known as the Red Planet? ")
`,
          tests: [{ input: ["Mars"], output: "Correct!" }, { input: ["MARS"], output: "Correct!" }, { input: ["mars"], output: "Correct!" }, { input: ["Venus"], output: "Not quite — it is Mars." }],
          mustUse: [["\\.lower\\s*\\(|\\.upper\\s*\\(", "Use .lower( ) (or .upper( )) so any capitals are accepted."]],
          hint: "if answer.lower() == \"mars\":",
          solution: py`
answer = input("Which planet is known as the Red Planet? ")
if answer.lower() == "mars":
    print("Correct!")
else:
    print("Not quite — it is Mars.")`,
        },
      ],
      practice: [
        mcq("What does this show for user = \"admin\" and pw = \"abc\"?", ["Wrong password", "Welcome back!", "Unknown user", "Nothing"], 0, "The user is right, so the inner if is checked: the password is wrong.", py`
if user == "admin":
    if pw == "tq2026":
        print("Welcome back!")
    else:
        print("Wrong password")
else:
    print("Unknown user")`),
        num("What number does this program show?", 6, "len counts the characters of \"Python\": 6.", py`print(len("Python"))`),
        mcq("What does `\"Hello\".lower()` give?", ["hello", "HELLO", "Hello", "5"], 0, ".lower( ) gives the string in small letters."),
        mcq("What is `\"cat\" in \"concatenate\"`?", ["True", "False", "3", "An error"], 0, "con-cat-enate contains \"cat\"."),
        mcq("Which single if does the same as this nested if?  `if a > 0:` then inside `if b > 0: print(\"Both\")`", ["if a > 0 and b > 0: print(\"Both\")", "if a > 0 or b > 0: print(\"Both\")", "if not a > 0: print(\"Both\")", "if a > b: print(\"Both\")"], 0, "Both conditions must be True, which is and."),
        tf("The inner if of a nested if is checked even when the outer condition is False.", false, "It is inside the outer block, so it is skipped."),
        num("What number does this program show?", 2, "x is 7: 7 > 5 is True; 7 > 10 is False, so the inner else sets r = 2.", py`
x = 7
r = 0
if x > 5:
    if x > 10:
        r = 1
    else:
        r = 2
print(r)`),
        mcq("How many spaces is the block of an inner if indented?", ["8", "4", "2", "0"], 0, "One level for the outer if (4), one more for the inner (8)."),
      ],
      test: [
        mcq("What does this show for age = 16 and card = \"no\"?", ["Please ask at the desk.", "You may borrow 3 books.", "Both lines", "Nothing"], 0, "card is \"no\", so the and condition is False.", py`
if age >= 10 and card == "yes":
    print("You may borrow 3 books.")
else:
    print("Please ask at the desk.")`),
        num("What number does this program show?", 3, "\"Yes\".lower( ) is \"yes\", which equals \"yes\", so s = 3.", py`
ans = "Yes"
s = 0
if ans.lower() == "yes":
    s = 3
print(s)`),
        mcq("An if inside another if is called…", ["A nested if", "An elif", "A loop", "A block comment"], 0, "That is a nested if."),
        num("What number does this program show?", 5, "len(\"India\") is 5.", py`print(len("India"))`),
        mcq("What is `\"z\" in \"puzzle\"`?", ["True", "False", "2", "An error"], 0, "puzzle has two z's, so it is True."),
        num("What number does this program show?", 30, "a = 4 and b = 9: a > 2 is True, b > 5 is True, so m = 30.", py`
a = 4
b = 9
m = 0
if a > 2:
    if b > 5:
        m = 30
    else:
        m = 20
else:
    m = 10
print(m)`),
        mcq("Is 1900 a leap year?", ["No — it divides by 100 but not by 400", "Yes — it divides by 4", "Yes — it divides by 100", "No — it does not divide by 4"], 0, "Century years must divide by 400 to be leap years."),
        mcq("When is nesting better than one condition with and?", ["When each step needs its own message", "Always", "Never", "When there is no else"], 0, "Nesting lets you say which check failed."),
        tf("`answer.lower() == \"yes\"` accepts YES, Yes and yes.", true, "All three become \"yes\" in small letters."),
        mcq("Which line correctly checks that a password has at least 8 characters?", ["if len(pw) >= 8:", "if pw >= 8:", "if len(pw) => 8:", "if length(pw) >= 8:"], 0, "len( ) counts characters; greater than or equal is >=."),
      ],
    },
  ],
};
