// Python Lab, Level 1 (Class 6): Hello, Python! — print, variables, data types and input.
import { mcq, tf, num, py, type PyLevel } from "./types";

export const C6: PyLevel = {
  cls: 6,
  level: 1,
  title: "Hello, Python!",
  intro: "Write your first real programs: make Python show text and do sums, keep values in variables, learn the kinds of data, and let the user type in answers.",
  chapters: [
    {
      n: 1,
      title: "Meet Python",
      concepts: "Program, Python, interpreter, IDLE (Shell and script mode), print(), strings",
      goal: "Write and run a program that shows text and the answers to sums with print().",
      learn: [
        "A **program** is a list of instructions for a computer, written in a language the computer can follow. **Python** is one such language. It was created by Guido van Rossum and first released in 1991 — it is named after a comedy show, not the snake. Python reads almost like English, so it is a favourite first language, and it is also used to build websites, games, apps and science tools.",
        "Python is an **interpreted** language. A program called the **interpreter** reads your code one line at a time, from top to bottom, and carries out each line. If a line has a mistake, Python stops there and shows an **error message** that names the line.",
        "When you install Python on a computer, you get **IDLE**, a simple place to write Python. IDLE has two modes. In the **Shell** (interactive mode) you type one line after the `>>>` prompt and see the result at once — good for trying things out. In **script mode** (File → New File) you write a whole program, save it as a `.py` file and run it with Run → Run Module (or F5). In this lab, the dark box with line numbers works like script mode: write the program, then press **▶ Run**.",
        "Your first instruction is `print()`. It shows whatever is inside its brackets. Text must be inside quote marks: `print(\"Hello\")`. Text in quote marks is called a **string**. Numbers and sums need no quote marks: `print(7 + 5)` shows `12`, but `print(\"7 + 5\")` shows `7 + 5` exactly as written.",
        "Each `print()` starts on a new line of the output. Python is **case-sensitive**: `print` works, but `Print` or `PRINT` gives an error, because Python sees them as different names.",
      ],
      examples: [
        { caption: "Your first program: two lines of text.", code: py`
print("Hello, world!")
print("I am learning Python.")` },
        { caption: "Text or sum? Quote marks make the difference.", code: py`
print(7 + 5)
print("7 + 5")
print(10 * 3)
print(100 - 1)` },
        { caption: "A picture made with print — each line is one print().", code: py`
print("  *  ")
print(" *** ")
print("*****")
print("  |  ")` },
      ],
      points: [
        "A program is a list of instructions; Python carries them out from top to bottom.",
        "`print()` shows what is inside its brackets; each print starts a new line.",
        "Text goes inside quote marks and is called a string. Numbers and sums need no quote marks.",
        "Python is case-sensitive: write `print` in small letters.",
      ],
      words: [
        ["Program", "a list of instructions for a computer"],
        ["Interpreter", "the program that reads Python code line by line and carries it out"],
        ["IDLE", "the simple editor that comes with Python, with a Shell and a script mode"],
        ["Shell", "IDLE's interactive mode: type one line after >>> and see the result at once"],
        ["String", "text inside quote marks, like \"Hello\""],
        ["Output", "what a program shows on the screen"],
      ],
      mistakes: [
        ["Writing `Print(\"Hi\")` with a capital P.", "Python names are case-sensitive: write `print` in small letters."],
        ["Forgetting a quote mark: `print(\"Hi)`.", "Start and end the text with the same quote mark: `\"Hi\"`."],
        ["Forgetting the closing bracket: `print(\"Hi\"`.", "Every `(` needs its `)`."],
        ["Putting quote marks around a sum you want worked out.", "`print(\"2 + 3\")` shows the text; `print(2 + 3)` shows 5."],
      ],
      check: [
        { q: "What does `print(6 * 4)` show?", a: "`24` — there are no quote marks, so Python works out the sum." },
        { q: "What does `print(\"6 * 4\")` show?", a: "`6 * 4` — it is a string, so it is shown exactly as written." },
        { q: "Which IDLE mode runs one line at a time after `>>>`?", a: "The Shell (interactive mode)." },
      ],
      exercises: [
        {
          title: "Say hello",
          task: "Write a program that shows exactly these two lines:\n\n`Hello, Python!`\n\n`I can write programs.`",
          starter: py`
# Write your two print lines below
`,
          tests: [{ output: "Hello, Python!\nI can write programs." }],
          mustUse: [["\\bprint\\s*\\(", "Use print( ) to show each line."]],
          hint: "Use two print( ) lines. Copy the text exactly, with the comma, the full stop and the capital letters.",
          solution: py`
print("Hello, Python!")
print("I can write programs.")`,
        },
        {
          title: "Let Python do the sums",
          task: "Show the answer to `125 + 375` on the first line and the answer to `12 × 12` on the second line. Let Python work them out: do not type the answers yourself. (In Python, × is written `*`.)",
          starter: py`
# First line: 125 + 375
# Second line: 12 times 12
`,
          tests: [{ output: "500\n144" }],
          mustUse: [["125\\s*\\+\\s*375", "Write the sum 125 + 375 inside print( ), so Python works it out."], ["12\\s*\\*\\s*12", "Write 12 * 12 inside print( )."]],
          hint: "No quote marks around the sums: print(125 + 375).",
          solution: py`
print(125 + 375)
print(12 * 12)`,
        },
        {
          title: "Draw a tree",
          task: "Use four print( ) lines to draw this tree. The spaces at the start of each line matter.\n\n```\n  *\n ***\n*****\n  #\n```",
          starter: py`
print("  *")
`,
          tests: [{ output: "  *\n ***\n*****\n  #" }],
          hint: "Line 2 starts with one space, line 3 with none, and line 4 with two spaces, like line 1.",
          solution: py`
print("  *")
print(" ***")
print("*****")
print("  #")`,
        },
      ],
      practice: [
        mcq("Who created the Python language?", ["Guido van Rossum", "Bill Gates", "Charles Babbage", "Tim Berners-Lee"], 0, "Guido van Rossum created Python; it was first released in 1991."),
        mcq("What does the interpreter do?", ["Reads the code line by line and carries it out", "Draws pictures on the screen", "Connects the computer to the internet", "Saves the file"], 0, "The interpreter runs Python code one line at a time, top to bottom."),
        mcq("What is shown by this program?", ["9", "4 + 5", "\"4 + 5\"", "45"], 1, "The sum is inside quote marks, so it is a string and is shown exactly as written.", py`print("4 + 5")`),
        num("What number does this program show?", 9, "No quote marks, so Python works out 4 + 5 = 9.", py`print(4 + 5)`),
        tf("`Print(\"Hi\")` works the same as `print(\"Hi\")`.", false, "Python is case-sensitive: Print with a capital P is not a name Python knows, so it is an error."),
        mcq("In IDLE, which mode lets you write a whole program and save it as a .py file?", ["Script mode (File → New File)", "The Shell", "The >>> prompt", "The output window"], 0, "Script mode is for whole programs; the Shell runs one line at a time."),
        num("How many lines of output does this program show?", 3, "Each print( ) starts a new line: three prints, three lines.", py`
print("Red")
print("Green")
print("Blue")`),
        mcq("Text inside quote marks is called a…", ["String", "Number", "Variable", "Bracket"], 0, "Text in quote marks is a string."),
      ],
      test: [
        mcq("Python was first released in…", ["1991", "1971", "2001", "2011"], 0, "Python's first release was in 1991."),
        mcq("Python is named after…", ["A comedy show", "A snake", "A city", "Its inventor's pet"], 0, "Guido van Rossum named it after a comedy show he liked."),
        mcq("What does IDLE's Shell show at the start of each line?", [">>>", "###", "$$$", "==="], 0, "The Shell's prompt is >>>."),
        mcq("Which key runs a program in IDLE's script mode?", ["F5", "F1", "Esc", "Tab"], 0, "Run → Run Module, or F5."),
        num("What number does this program show?", 56, "7 × 8 = 56. The * sign means multiply.", py`print(7 * 8)`),
        mcq("Which line has a mistake?", ["print(\"Good morning)", "print(\"Good morning\")", "print(20 + 22)", "print(\"20 + 22\")"], 0, "The string is not closed: the second quote mark is missing."),
        tf("Each print( ) shows its output on a new line.", true, "After printing, Python moves to the next line."),
        mcq("What does this program show?", ["Hello on one line, Python on the next", "HelloPython", "Hello Python on one line", "An error"], 0, "Two prints, so two lines.", py`
print("Hello")
print("Python")`),
        num("What number does this program show?", 75, "100 − 25 = 75.", py`print(100 - 25)`),
        mcq("Python stops and shows an error message when…", ["A line has a mistake", "The program is too short", "A line has a number", "The output has two lines"], 0, "The interpreter stops at the line with the mistake and names it."),
      ],
    },
    {
      n: 2,
      title: "More with print()",
      concepts: "Single and double quotes, commas in print, sep and end, empty lines, comments, \\n and \\t",
      goal: "Show several values on one line, control spacing with sep and end, and explain code with comments.",
      learn: [
        "Strings can use double quotes `\"...\"` or single quotes `'...'` — both work. Use the other kind when the text has a quote mark inside: `print(\"It's fun\")` or `print('She said \"Yes\"')`.",
        "Put **commas** between items to show several things on one line: `print(\"Age:\", 11)` shows `Age: 11`. Python puts one space between the items, and you can mix strings and numbers.",
        "`print()` has two helpers. `sep` sets what goes *between* the items: `print(9, 12, 2026, sep=\"/\")` shows `9/12/2026`. `end` sets what comes *after* the line — normally a new line. `print(\"Hi\", end=\" \")` ends with a space, so the next print continues on the same line.",
        "`print()` with nothing inside shows an empty line — useful for spacing out your output.",
        "A line that starts with `#` is a **comment**. Python skips it; comments are notes for people who read the code. A comment can also go at the end of a line: `print(5)  # shows five`.",
        "Some characters are typed with a backslash. Inside a string, `\\n` starts a **new line** and `\\t` jumps to the next **tab** stop. `print(\"Line 1\\nLine 2\")` shows two lines.",
      ],
      examples: [
        { caption: "Commas and sep.", code: py`
print("Name:", "Asha")
print("Marks:", 45, "out of", 50)
print(9, 12, 2026, sep="/")
print("a", "b", "c", sep="")` },
        { caption: "end keeps the next print on the same line.", code: py`
print("Loading", end="")
print("...", end="")
print(" done!")` },
        { caption: "Comments, \\n and \\t.", code: py`
# This program prints a short poem
print("Roses are red,\nthe sky is blue.")
print()   # an empty line
print("Name\tMarks")
print("Ravi\t48")` },
      ],
      points: [
        "Single or double quotes both make a string; use the other kind if the text has a quote inside.",
        "Commas in print( ) show several items on one line, with a space between them.",
        "`sep=` changes what goes between items; `end=` changes what comes after the line.",
        "`#` starts a comment, which Python skips.",
        "`\\n` is a new line and `\\t` is a tab inside a string.",
      ],
      words: [
        ["sep", "the text print( ) puts between items (a space unless you change it)"],
        ["end", "the text print( ) puts after the line (a new line unless you change it)"],
        ["Comment", "a note in the code after #, which Python skips"],
        ["Escape character", "a backslash code inside a string, like \\n (new line) or \\t (tab)"],
      ],
      mistakes: [
        ["Using the same quote inside and outside: `print('It's fun')`.", "Use the other kind outside: `print(\"It's fun\")`."],
        ["Forgetting the comma between items: `print(\"Age:\" 11)`.", "Separate items with commas: `print(\"Age:\", 11)`."],
        ["Writing `sep=-` without quotes.", "sep and end take strings: `sep=\"-\"`."],
        ["Using / instead of \\ for a new line.", "A new line is `\\n` with a backslash."],
      ],
      check: [
        { q: "What does `print(1, 2, 3, sep=\"+\")` show?", a: "`1+2+3`" },
        { q: "What does `print(\"A\", end=\"\")` followed by `print(\"B\")` show?", a: "`AB` on one line, because end is empty." },
        { q: "What happens to a line that starts with `#`?", a: "It is a comment, so Python skips it." },
      ],
      exercises: [
        {
          title: "Today's date",
          task: "Use **one** print( ) with the three numbers `9`, `12` and `2026` and `sep` to show:\n\n`9-12-2026`",
          starter: py`
print(9, 12, 2026)
`,
          tests: [{ output: "9-12-2026" }],
          mustUse: [["sep\\s*=", "Use sep= inside print( ) to put a dash between the numbers."]],
          hint: "Add sep=\"-\" after the last number, inside the brackets.",
          solution: py`
print(9, 12, 2026, sep="-")`,
        },
        {
          title: "Ready, steady, go",
          task: "Keep the three print( ) lines, but use `end` so that the output is one line:\n\n`Ready Steady Go!`",
          starter: py`
print("Ready")
print("Steady")
print("Go!")`,
          tests: [{ output: "Ready Steady Go!" }],
          mustUse: [["end\\s*=", "Use end= so the next print continues on the same line."], ["(?:print[\\s\\S]*){3}", "Keep three print( ) lines."]],
          hint: "The first two prints need end=\" \" (a space).",
          solution: py`
print("Ready", end=" ")
print("Steady", end=" ")
print("Go!")`,
        },
        {
          title: "Report card",
          task: "Show these three lines. Use commas between the items in each print( ) — the numbers are numbers, not text.\n\n`Science: 48 / 50`\n\n`Maths: 45 / 50`\n\n`English: 47 / 50`",
          starter: py`
print("Science:", 48, "/", 50)
`,
          tests: [{ output: "Science: 48 / 50\nMaths: 45 / 50\nEnglish: 47 / 50" }],
          mustUse: [["print\\s*\\([^)]*,\\s*4[57]\\s*,", "Use commas, with the marks as numbers: print(\"Maths:\", 45, \"/\", 50)."]],
          hint: "Copy the first line twice and change the subject and the marks.",
          solution: py`
print("Science:", 48, "/", 50)
print("Maths:", 45, "/", 50)
print("English:", 47, "/", 50)`,
        },
      ],
      practice: [
        mcq("What does this program show?", ["Age: 11", "Age:11", "\"Age:\" 11", "Age: , 11"], 0, "Commas put one space between the items.", py`print("Age:", 11)`),
        mcq("What does this program show?", ["5/6/7", "5 6 7", "5/ 6/ 7", "567"], 0, "sep=\"/\" puts / between the items, with no spaces.", py`print(5, 6, 7, sep="/")`),
        mcq("What does this program show?", ["SunMoon on one line", "Sun and Moon on two lines", "Sun Moon on one line", "An error"], 0, "end=\"\" means nothing comes after Sun, so Moon follows straight on.", py`
print("Sun", end="")
print("Moon")`),
        tf("Python runs the lines that start with #.", false, "A line starting with # is a comment, so Python skips it."),
        mcq("Which line shows It's raining without an error?", ["print(\"It's raining\")", "print('It's raining')", "print(It's raining)", "print(\"It's raining')"], 0, "Double quotes outside allow the single quote inside."),
        num("How many lines of output does this program show?", 3, "\\n starts a new line, so the string is shown on 3 lines.", py`print("one\ntwo\nthree")`),
        mcq("What does `print()` with nothing inside show?", ["An empty line", "An error", "The word print", "Nothing at all, not even a line"], 0, "It prints an empty line."),
        num("What number does this program show?", 20, "The comment is skipped; Python shows 4 × 5 = 20.", py`print(4 * 5)  # 4 times 5`),
      ],
      test: [
        mcq("What does this program show?", ["1-2-3", "1 2 3", "1 - 2 - 3", "-1-2-3-"], 0, "sep=\"-\" puts a dash between items, with no spaces.", py`print(1, 2, 3, sep="-")`),
        mcq("Which is the right way to write a comment?", ["# This adds two numbers", "// This adds two numbers", "<!-- This adds two numbers -->", "' This adds two numbers"], 0, "In Python, comments start with #."),
        mcq("What does \\t do inside a string?", ["Jumps to the next tab stop", "Starts a new line", "Makes the text bold", "Ends the program"], 0, "\\t is a tab; \\n is a new line."),
        mcq("What does this program show?", ["Hi! Bye on one line", "Hi! and Bye on two lines", "Hi!Bye", "An error"], 0, "end=\" \" puts a space after Hi! and stays on the line.", py`
print("Hi!", end=" ")
print("Bye")`),
        tf("Strings may use either single quotes or double quotes.", true, "Both kinds work, as long as the start and end match."),
        num("How many lines of output does this program show?", 3, "print( ) on its own shows an empty line: Top, an empty line, Bottom.", py`
print("Top")
print()
print("Bottom")`),
        mcq("What is wrong with `print(\"Total:\" 50)`?", ["The comma between the items is missing", "50 needs quote marks", "print needs a capital P", "Nothing"], 0, "Items in print( ) are separated by commas."),
        mcq("What does this program show?", ["ab", "a b", "a,b", "a-b"], 0, "sep=\"\" means nothing goes between the items.", py`print("a", "b", sep="")`),
        num("What number does the last line show?", 12, "The first line is a comment. 3 × 4 = 12.", py`
# print(100)
print(3 * 4)`),
        mcq("Which line shows the words on two lines?", ["print(\"Good\\nNight\")", "print(\"Good/nNight\")", "print(\"Good\\tNight\")", "print(\"Good\", \"Night\")"], 0, "\\n (with a backslash) starts a new line."),
      ],
    },
    {
      n: 3,
      title: "Variables",
      concepts: "Variables, assignment with =, naming rules, updating a variable, using variables in sums",
      goal: "Store values in well-named variables, change them, and use them in calculations.",
      learn: [
        "A **variable** is a name that stores a value, like a labelled box. `score = 10` puts 10 in a box called `score`. From then on, writing `score` means \"the value in the box\": `print(score)` shows `10`.",
        "The `=` sign is called **assignment**. It does not mean \"equals\" as in maths; it means **\"store the value on the right in the name on the left\"**. So `x = 5` is fine, but `5 = x` is an error.",
        "A variable can be changed at any time. The new value replaces the old one. `score = score + 5` takes the old score, adds 5 and stores the result back — this is called **updating** a variable. Python also has a short form: `score += 5`.",
        "**Naming rules**: a name may use letters, digits and the underscore `_`; it must not start with a digit; it cannot have spaces; and it cannot be a Python **keyword** such as `if`, `for`, `while` or `True`. Names are case-sensitive: `Age` and `age` are different variables. Good names say what they store: `total_marks` is better than `tm`.",
        "Variables make programs easy to change. If you store a rectangle's length and width in variables and work out `area = length * width`, you only change one line to work out a different rectangle.",
        "You can give several variables values in one line: `a, b = 3, 4`. This also gives a neat way to swap two values: `a, b = b, a`.",
      ],
      examples: [
        { caption: "Store values and use them.", code: py`
name = "Riya"
age = 11
print(name, "is", age, "years old")` },
        { caption: "Updating a variable.", code: py`
score = 0
score = score + 10
score = score + 5
score += 20
print("Score:", score)` },
        { caption: "Variables in a calculation: change length and width and run again.", code: py`
length = 8
width = 5
area = length * width
perimeter = 2 * (length + width)
print("Area =", area)
print("Perimeter =", perimeter)` },
      ],
      points: [
        "A variable is a name that stores a value; `=` stores the value on the right in the name on the left.",
        "A new value replaces the old one; `x = x + 1` (or `x += 1`) updates a variable.",
        "Names: letters, digits and _, not starting with a digit, no spaces, not a keyword; case matters.",
        "Choose names that say what the variable stores.",
      ],
      words: [
        ["Variable", "a name that stores a value"],
        ["Assignment", "storing a value in a variable with ="],
        ["Value", "the data stored, such as 10 or \"Riya\""],
        ["Keyword", "a word with a special meaning in Python (if, for, while, True…), which cannot be a variable name"],
        ["Update", "changing a variable using its old value, like score = score + 5"],
      ],
      mistakes: [
        ["Writing `10 = score`.", "The name goes on the left: `score = 10`."],
        ["Using a name before giving it a value.", "Assign it first: Python only knows names that have been given a value (otherwise: NameError)."],
        ["Putting a variable in quote marks: `print(\"score\")`.", "Without quotes, `print(score)` shows the value; with quotes it shows the word."],
        ["Names with spaces or starting with a digit: `total marks`, `2nd`.", "Use `total_marks`, `second`."],
      ],
      check: [
        { q: "After `x = 4` and `x = x * 3`, what is x?", a: "12" },
        { q: "Is `my score` a valid variable name?", a: "No — names cannot have spaces. Use `my_score`." },
        { q: "What does `print(\"age\")` show when `age = 11`?", a: "The word `age`, because it is in quote marks." },
      ],
      exercises: [
        {
          title: "Rectangle",
          task: "Store `12` in a variable `length` and `7` in a variable `width`. Work out the area and the perimeter using the variables, then show:\n\n`Area: 84`\n\n`Perimeter: 38`",
          starter: py`
length = 12
width = 7
`,
          tests: [{ output: "Area: 84\nPerimeter: 38" }],
          mustUse: [["\\blength\\s*\\*\\s*width|\\bwidth\\s*\\*\\s*length", "Work out the area as length * width."], ["\\blength\\s*\\+\\s*width|\\bwidth\\s*\\+\\s*length", "Work out the perimeter from length + width."]],
          hint: "Perimeter = 2 * (length + width).",
          solution: py`
length = 12
width = 7
area = length * width
perimeter = 2 * (length + width)
print("Area:", area)
print("Perimeter:", perimeter)`,
        },
        {
          title: "Swap the boxes",
          task: "Add code where shown so that the last line shows `9 5`. Do not change the first two lines or the last line.",
          starter: py`
a = 5
b = 9
# swap a and b here

print(a, b)`,
          tests: [{ output: "9 5" }],
          mustUse: [["^a\\s*=\\s*5\\s*$", "Keep the line a = 5."], ["^b\\s*=\\s*9\\s*$", "Keep the line b = 9."], ["print\\s*\\(\\s*a\\s*,\\s*b\\s*\\)", "Keep the last line print(a, b)."], ["[ab]\\s*,\\s*[ab]\\s*=|\\btemp\\b|\\bt\\s*=|=\\s*[ab]\\s*$", "Swap using the variables (for example a, b = b, a), not by typing the numbers."]],
          hint: "a, b = b, a swaps two variables in one line. Or use a third variable: temp = a, then a = b, then b = temp.",
          solution: py`
a = 5
b = 9
a, b = b, a
print(a, b)`,
        },
        {
          title: "Pocket money",
          task: "Start with `money = 500`. Update the variable twice: take away 120 for books, then 75 for snacks. Then show:\n\n`Left: 305`",
          starter: py`
money = 500
# books cost 120

# snacks cost 75

print("Left:", money)`,
          tests: [{ output: "Left: 305" }],
          mustUse: [["money\\s*(?:-=|=\\s*money\\s*-)\\s*120", "Take away 120 by updating money: money = money - 120."], ["money\\s*(?:-=|=\\s*money\\s*-)\\s*75", "Take away 75 by updating money."]],
          hint: "money = money - 120 stores the new amount back in money.",
          solution: py`
money = 500
money = money - 120
money = money - 75
print("Left:", money)`,
        },
      ],
      practice: [
        num("What number does this program show?", 15, "x starts at 10 and 5 is added: 15.", py`
x = 10
x = x + 5
print(x)`),
        mcq("Which is a valid variable name?", ["total_marks", "total marks", "2marks", "for"], 0, "No spaces, not starting with a digit, and not a keyword."),
        mcq("What does `=` mean in `age = 12`?", ["Store 12 in age", "age is equal to 12 in maths", "Compare age with 12", "Print age"], 0, "= is assignment: it stores the value on the right."),
        num("What number does this program show?", 7, "The second line replaces 3 with 7.", py`
n = 3
n = 7
print(n)`),
        mcq("What does this program show?", ["score", "40", "\"score\"", "An error"], 0, "score is inside quote marks, so the word is shown.", py`
score = 40
print("score")`),
        tf("`Marks` and `marks` are the same variable.", false, "Names are case-sensitive, so they are two different variables."),
        num("What number does this program show?", 24, "area = 6 × 4 = 24.", py`
length = 6
width = 4
area = length * width
print(area)`),
        mcq("After `a, b = 1, 2` and `a, b = b, a`, what are a and b?", ["a is 2, b is 1", "a is 1, b is 2", "both are 2", "both are 1"], 0, "a, b = b, a swaps the two values."),
      ],
      test: [
        mcq("A variable is…", ["A name that stores a value", "A kind of error", "A comment", "A print instruction"], 0, "A variable is a named store for a value."),
        num("What number does this program show?", 50, "price × qty = 25 × 2 = 50.", py`
price = 25
qty = 2
total = price * qty
print(total)`),
        mcq("Which line is an error?", ["7 = days", "days = 7", "days = days + 1", "week_days = 5"], 0, "The variable name must be on the left of =."),
        num("What number does this program show?", 18, "6, then +2 = 8, then +10 = 18.", py`
points = 6
points += 2
points = points + 10
print(points)`),
        mcq("Which is NOT a valid variable name?", ["my-score", "my_score", "score2", "Score"], 0, "A dash is not allowed in names; use an underscore."),
        tf("A variable can be given a new value after it has been created.", true, "The new value replaces the old one."),
        mcq("What error do you get if you print a variable that was never given a value?", ["NameError", "TypeError", "ZeroDivisionError", "No error"], 0, "Python does not know the name, so it is a NameError."),
        num("What number does this program show?", 4, "x is 9, then x − 5 = 4 is stored back in x.", py`
x = 9
x = x - 5
print(x)`),
        mcq("Which name is the best choice for the number of students in a class?", ["students_in_class", "s", "x1", "abc"], 0, "Good names say what they store."),
        num("What does the program show for y?", 10, "y = x + 3 = 7 + 3 = 10 (x is set to 1 after y is worked out, which does not change y).", py`
x = 7
y = x + 3
x = 1
print(y)`),
      ],
    },
    {
      n: 4,
      title: "Data types",
      concepts: "int, float, str, bool, type(), converting with int(), float() and str(), joining and repeating strings",
      goal: "Name the type of a value, change values from one type to another, and join strings.",
      learn: [
        "Every value in Python has a **data type** that says what kind of value it is. The four you need first are: **int** — whole numbers like `7`, `-3` or `2026`; **float** — numbers with a decimal point like `3.5` or `7.0`; **str** — strings (text) like `\"Hello\"` or `\"42\"`; and **bool** — `True` or `False`.",
        "`type()` tells you the type of a value: `print(type(42))` shows `<class 'int'>`. Note that `\"42\"` in quote marks is a **str**, not a number.",
        "The `/` sign always gives a float: `print(10 / 2)` shows `5.0`. `+`, `-` and `*` with two ints give an int.",
        "You can **convert** a value to another type: `int(\"25\")` gives the number 25, `float(\"2.5\")` gives 2.5, and `str(45)` gives the string `\"45\"`. `int(9.99)` gives 9 — it cuts off the decimal part (it does not round). `int(\"ten\")` is a ValueError, because \"ten\" is not written in digits.",
        "`+` between two strings **joins** them: `\"Good\" + \"morning\"` gives `\"Goodmorning\"` (add a space yourself if you need one). `*` with a string and a whole number **repeats** it: `\"ha\" * 3` gives `\"hahaha\"`.",
        "You cannot `+` a string and a number: `\"Age: \" + 11` is a **TypeError**. Convert the number first — `\"Age: \" + str(11)` — or use a comma in print instead: `print(\"Age:\", 11)`.",
      ],
      examples: [
        { caption: "What type is it?", code: py`
print(type(42))
print(type(3.5))
print(type("42"))
print(type(True))
print(10 / 2)` },
        { caption: "Joining and repeating strings.", code: py`
greeting = "Good"
print(greeting + " morning")
print("ha" * 3)
print("-" * 15)
print("Age: " + str(11))` },
        { caption: "Converting between types.", code: py`
print(int("25") + 5)
print(float("2.5") * 2)
print(int(9.99))
print(str(7) + str(7))` },
      ],
      points: [
        "int: whole numbers; float: numbers with a decimal point; str: text; bool: True or False.",
        "`type(value)` shows the type. Anything in quote marks is a str, even \"42\".",
        "`int()`, `float()` and `str()` convert values; `int(9.99)` cuts off the decimal part.",
        "`+` joins strings and `*` repeats them, but a string and a number cannot be added.",
        "`/` always gives a float.",
      ],
      words: [
        ["Data type", "the kind of a value: int, float, str or bool"],
        ["int", "a whole number"],
        ["float", "a number with a decimal point"],
        ["str", "a string: text in quote marks"],
        ["bool", "a Boolean value: True or False"],
        ["Convert", "change a value from one type to another, like int(\"5\")"],
      ],
      mistakes: [
        ["`\"Score: \" + 10` gives a TypeError.", "Use `str(10)`, or a comma: `print(\"Score:\", 10)`."],
        ["Expecting `int(7.9)` to give 8.", "int( ) cuts off the decimal part, so it gives 7 (round( ) rounds)."],
        ["Writing `true` instead of `True`.", "The Boolean values start with a capital letter: True and False."],
        ["Thinking `\"5\" * 2` is 10.", "\"5\" is a string, so it is repeated: \"55\"."],
      ],
      check: [
        { q: "What is the type of `\"3.14\"`?", a: "str — it is in quote marks." },
        { q: "What does `print(\"ab\" * 2)` show?", a: "`abab`" },
        { q: "What does `int(\"8\") + 2` give?", a: "10" },
      ],
      exercises: [
        {
          title: "Fix the join",
          task: "This program stops with a TypeError. Fix the second line (keep using `+`) so that it shows:\n\n`I am 12 years old`",
          starter: py`
age = 12
print("I am " + age + " years old")`,
          tests: [{ output: "I am 12 years old" }],
          mustUse: [["str\\s*\\(\\s*age\\s*\\)", "Turn age into a string with str(age)."]],
          hint: "A number must be turned into a string before it can be joined with +.",
          solution: py`
age = 12
print("I am " + str(age) + " years old")`,
        },
        {
          title: "Type detective",
          task: "Use `type()` to show the type of `7`, then `7.0`, then `\"7\"`, then `False` — one on each line. The output should be:\n\n```\n<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>\n```",
          starter: py`
print(type(7))
`,
          tests: [{ output: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>" }],
          mustUse: [["(?:type\\s*\\([\\s\\S]*){4}", "Use type( ) four times."]],
          hint: "print(type(7.0)), and so on. The string \"7\" needs its quote marks.",
          solution: py`
print(type(7))
print(type(7.0))
print(type("7"))
print(type(False))`,
        },
        {
          title: "Scoreboard banner",
          task: "Use string repetition (`*`) to show a line of 20 dashes, then the word `SCOREBOARD`, then 20 dashes again:\n\n```\n--------------------\nSCOREBOARD\n--------------------\n```",
          starter: py`
# 20 dashes, the word, 20 dashes
`,
          tests: [{ output: "--------------------\nSCOREBOARD\n--------------------" }],
          mustUse: [["\\*\\s*20|20\\s*\\*", "Repeat the dash with * 20 instead of typing 20 dashes."]],
          hint: "print(\"-\" * 20)",
          solution: py`
print("-" * 20)
print("SCOREBOARD")
print("-" * 20)`,
        },
      ],
      practice: [
        mcq("What is the type of `3.0`?", ["float", "int", "str", "bool"], 0, "It has a decimal point, so it is a float."),
        mcq("What does `print(type(\"25\"))` show?", ["<class 'str'>", "<class 'int'>", "<class 'float'>", "25"], 0, "\"25\" is in quote marks, so it is a string."),
        mcq("What does this program show?", ["5.0", "5", "5.5", "An error"], 0, "/ always gives a float.", py`print(10 / 2)`),
        num("What number does this program show?", 9, "int( ) cuts off the decimal part of 9.8.", py`print(int(9.8))`),
        mcq("What does this program show?", ["catcat", "cat cat", "cat2", "An error"], 0, "A string times 2 is repeated twice.", py`print("cat" * 2)`),
        mcq("Which line gives a TypeError?", ["print(\"Marks: \" + 90)", "print(\"Marks: \" + str(90))", "print(\"Marks:\", 90)", "print(\"Marks: \" + \"90\")"], 0, "A string and an int cannot be joined with +."),
        num("What number does this program show?", 30, "int(\"25\") is the number 25; 25 + 5 = 30.", py`print(int("25") + 5)`),
        tf("`True` and `False` are values of type bool.", true, "bool has exactly two values, True and False."),
      ],
      test: [
        mcq("Which of these is an int?", ["-12", "12.5", "\"12\"", "True"], 0, "A whole number without a decimal point or quote marks is an int."),
        mcq("What does this program show?", ["99", "18", "9 9", "An error"], 0, "Both are strings, so + joins them: \"9\" + \"9\" = \"99\".", py`print("9" + "9")`),
        num("What number does this program show?", 18, "Both are ints: 9 + 9 = 18.", py`print(9 + 9)`),
        mcq("What does `str(50)` give?", ["The string \"50\"", "The number 50", "50.0", "An error"], 0, "str( ) turns a value into a string."),
        mcq("What does this program show?", ["<class 'bool'>", "<class 'str'>", "True", "<class 'int'>"], 0, "False is a bool value.", py`print(type(False))`),
        mcq("What does `int(\"seven\")` give?", ["A ValueError", "7", "\"7\"", "0"], 0, "int( ) needs digits; \"seven\" cannot be converted."),
        num("What number does this program show?", 5, "float(\"2.5\") is 2.5, and 2.5 × 2 = 5.0, so 5.0 is shown.", py`print(float("2.5") * 2)`),
        mcq("What does this program show?", ["*****", "* * * * *", "5*", "An error"], 0, "\"*\" * 5 repeats the star 5 times with no spaces.", py`print("*" * 5)`),
        tf("`\"Good\" + \"bye\"` gives `Good bye` with a space.", false, "+ joins strings exactly as they are: Goodbye."),
        mcq("Which line shows `Total: 40` without an error?", ["print(\"Total: \" + str(40))", "print(\"Total: \" + 40)", "print(Total: 40)", "print(\"Total: \" * 40)"], 0, "Convert the number with str( ) before joining."),
      ],
    },
    {
      n: 5,
      title: "Taking input",
      concepts: "input(), prompts, input gives a string, int(input()) and float(input()), simple calculators",
      goal: "Write programs that ask the user for values and work with them.",
      learn: [
        "So far our programs always do the same thing. `input()` lets the **user** type something while the program runs. `name = input(\"What is your name? \")` shows the question (the **prompt**), waits for the user to type and press Enter, and stores what was typed in `name`.",
        "In IDLE you type the answer in the Shell window. In this lab, programs run all at once, so you type the answers **before** pressing Run: in the **Input** box, write one line for each `input()` in your program, in order.",
        "`input()` always gives back a **string** — even if the user types digits. So `a = input()` with 12 typed in gives `\"12\"`, and adding two inputs joins them: `\"12\" + \"30\"` is `\"1230\"`!",
        "To get a number, convert the input: `age = int(input(\"Age: \"))` gives a whole number, and `price = float(input(\"Price: \"))` gives a decimal number. Now sums work as expected.",
        "A typical input program has three steps: **input** (ask for the values), **process** (work out the answer), and **output** (show it). For example: ask for length and width, work out the area, print the area.",
      ],
      examples: [
        { caption: "Ask a question and use the answer. (The Input box already has a name — change it and run again.)", code: py`
name = input("What is your name? ")
print("Hello,", name)`, input: ["Kabir"] },
        { caption: "Without int(), the inputs are joined, not added!", code: py`
a = input("First number: ")
b = input("Second number: ")
print(a + b)`, input: ["12", "30"] },
        { caption: "With int(), they are added. Input → process → output.", code: py`
a = int(input("First number: "))
b = int(input("Second number: "))
total = a + b
print("Sum =", total)`, input: ["12", "30"] },
      ],
      points: [
        "`input(\"prompt\")` shows the prompt, waits for the user and gives back what they typed.",
        "input( ) always gives a string; use `int(input())` or `float(input())` for numbers.",
        "In this lab, type one line in the Input box for each input( ), before you press Run.",
        "Plan programs as input → process → output.",
      ],
      words: [
        ["input( )", "reads a line typed by the user and gives it back as a string"],
        ["Prompt", "the message input( ) shows to tell the user what to type"],
        ["User", "the person who runs the program and types the input"],
        ["Input → process → output", "the three steps of most programs: get values, work them out, show the result"],
      ],
      mistakes: [
        ["Adding two inputs without converting: `input() + input()`.", "Use `int(input())` for each number first."],
        ["Forgetting the second bracket: `int(input(\"Age: \")`.", "There are two openings, so close two: `int(input(\"Age: \"))`."],
        ["EOFError when running in the lab.", "Type one line in the Input box for every input( ) in the program."],
        ["Typing words where the program needs a number (ValueError).", "int( ) needs digits, like 12 — not twelve."],
      ],
      check: [
        { q: "What type does `input()` give back?", a: "A string (str)." },
        { q: "If the user types 4 and 5, what does `print(input() + input())` show?", a: "`45` — the two strings are joined." },
        { q: "How do you read a whole number from the user?", a: "`n = int(input())`" },
      ],
      exercises: [
        {
          title: "Welcome!",
          task: "Ask for the user's name, then show `Welcome, <name>!` — for example, if the name is Asha:\n\n`Welcome, Asha!`\n\n(There is no space before the `!`.)",
          starter: py`
name = input("Your name: ")
`,
          tests: [{ input: ["Asha"], output: "Welcome, Asha!" }, { input: ["Rohan Das"], output: "Welcome, Rohan Das!" }],
          mustUse: [["input\\s*\\(", "Read the name with input( )."]],
          hint: "Use + to join: \"Welcome, \" + name + \"!\" — or a comma with sep=\"\".",
          solution: py`
name = input("Your name: ")
print("Welcome, " + name + "!")`,
        },
        {
          title: "Double it",
          task: "Read a whole number and show its double, like this (for 7):\n\n`Double: 14`",
          starter: py`
n = input("Number: ")
print("Double:", n * 2)`,
          tests: [{ input: ["7"], output: "Double: 14" }, { input: ["125"], output: "Double: 250" }, { input: ["0"], output: "Double: 0" }],
          mustUse: [["int\\s*\\(", "Convert the input to a number with int( )."]],
          hint: "Run the starter with 7 in the Input box: it shows 77! Change the first line to n = int(input(\"Number: \")).",
          solution: py`
n = int(input("Number: "))
print("Double:", n * 2)`,
        },
        {
          title: "Area calculator",
          task: "Read the length and then the width of a rectangle (whole numbers) and show the area, like this (for 8 and 5):\n\n`Area = 40`",
          starter: py`
# read length, then width

`,
          tests: [{ input: ["8", "5"], output: "Area = 40" }, { input: ["12", "3"], output: "Area = 36" }, { input: ["1", "1"], output: "Area = 1" }],
          mustUse: [["(?:input\\s*\\([\\s\\S]*){2}", "Read two values with input( )."]],
          hint: "length = int(input(\"Length: \")), the same for width, then print(\"Area =\", length * width).",
          solution: py`
length = int(input("Length: "))
width = int(input("Width: "))
print("Area =", length * width)`,
        },
      ],
      practice: [
        mcq("What does `input()` give back?", ["A string", "An int", "A float", "A bool"], 0, "input( ) always gives text, even if digits are typed."),
        mcq("The user types 3 and 4. What does this show?", ["34", "7", "3 4", "An error"], 0, "Both inputs are strings, so + joins them.", py`
a = input()
b = input()
print(a + b)`, ),
        num("The user types 3 and 4. What number does this show?", 7, "int( ) turns each input into a number, so 3 + 4 = 7.", py`
a = int(input())
b = int(input())
print(a + b)`),
        mcq("What is the prompt in `input(\"Enter your age: \")`?", ["Enter your age: ", "input", "age", "The number typed"], 0, "The prompt is the message shown to the user."),
        mcq("Which line correctly reads a decimal number?", ["price = float(input(\"Price: \"))", "price = input(float(\"Price: \"))", "price = float input(\"Price: \")", "price = float(input(\"Price: \")"], 0, "float( ) goes around input( ), and both brackets are closed."),
        tf("In this lab, you type the input in the Input box before you press Run.", true, "One line in the Input box for each input( ), in order."),
        num("The user types 6. What number does this show?", 36, "n is 6, and 6 × 6 = 36.", py`
n = int(input())
print(n * n)`),
        mcq("What are the three steps most programs follow?", ["Input, process, output", "Print, run, stop", "Save, open, close", "Type, click, draw"], 0, "Get values, work them out, show the result."),
      ],
      test: [
        mcq("Which error do you get if the user types `ten` into `int(input())`?", ["ValueError", "NameError", "SyntaxError", "No error"], 0, "int( ) needs digits; \"ten\" cannot be converted."),
        num("The user types 9. What number does this show?", 19, "9 + 10 = 19.", py`
x = int(input("Number: "))
print(x + 10)`),
        mcq("The user types 5. What does this show?", ["55", "10", "5 5", "An error"], 0, "n is the string \"5\"; a string times 2 is repeated.", py`
n = input()
print(n * 2)`),
        mcq("What is wrong with `age = int(input(\"Age: \")`?", ["A closing bracket is missing", "int must come after input", "The prompt must not have a space", "Nothing"], 0, "Two brackets are opened, so two must be closed."),
        tf("input( ) can show a message to tell the user what to type.", true, "That message is the prompt."),
        num("The user types 4 and 2.5. What number does this show?", 10, "4 × 2.5 = 10.0.", py`
a = int(input())
b = float(input())
print(a * b)`),
        mcq("Which program asks for a name and greets the user?", ["name = input(\"Name? \")  then  print(\"Hi\", name)", "print(input)  then  name = \"Hi\"", "input = name  then  print(\"Hi\")", "print(\"Hi\", name)  then  name = input()"], 0, "First read the name, then use it."),
        mcq("A program runs `input()` twice, but only one line is in the Input box. What happens?", ["An EOFError: there is no more input", "Python uses 0", "Python repeats the first line", "Nothing"], 0, "The second input( ) has nothing to read."),
        num("The user types 20 and 6. What number does this show?", 14, "20 − 6 = 14.", py`
big = int(input())
small = int(input())
print(big - small)`),
        mcq("In \"input → process → output\", which step is `area = length * width`?", ["Process", "Input", "Output", "None"], 0, "Working out the answer is the process step."),
      ],
    },
  ],
};
