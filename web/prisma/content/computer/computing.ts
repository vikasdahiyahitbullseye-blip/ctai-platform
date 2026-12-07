// Computing and Web · Level 1-A … 3-B (step-by-step thinking, algorithms and flowcharts, number
// systems, HTML, CSS and databases, networks and apps).
import { mcq, tf, num } from "../scratch/practice/types";
import type { CompLesson, PracticeQ } from "./types";

type Part = { lessons: CompLesson[]; test: PracticeQ[] };

export const C1A: Part = {
  lessons: [
    {
      title: "Steps in order",
      goal: "Break a task into clear steps and put them in the right order.",
      ideas: [
        { h: "Instructions", body: [
          "An **instruction** tells someone exactly what to do. A computer cannot guess; it follows instructions **exactly**, one at a time, in the order given.",
          "A list of steps in the right order is called a **sequence**. If the order is wrong, the result is wrong: you cannot pour milk into a glass before taking the glass out.",
        ] },
        { h: "Breaking a task down", body: [
          "Big tasks are easier when broken into **small steps**. *Get ready for school* becomes: wake up → brush teeth → bath → wear uniform → eat breakfast → pack bag.",
          "Good steps are **clear**, **short** and **complete** (no step missing).",
        ] },
      ],
      words: [["Instruction", "A command telling exactly what to do."], ["Sequence", "Steps arranged in the right order."], ["Step", "One small action in a task."], ["Order", "Which step comes first, next and last."]],
      activity: { h: "Robot teacher", items: ["Your partner is a robot that follows only exact instructions.", "Give step-by-step instructions to walk to the door and open it.", "Did the robot get stuck? Fix the missing or unclear step."] },
      practice: [
        mcq("Steps arranged in the correct order are called a:", ["sequence", "loop", "mistake", "folder"], 0, "Sequence."),
        mcq("A computer follows instructions:", ["exactly, in order", "in any order it likes", "only if it agrees", "by guessing"], 0, "Exactly, one by one."),
        mcq("Which step comes first when making tea?", ["Boil water", "Drink tea", "Wash the cup after drinking", "Add tea to the empty table"], 0, "Boil the water first."),
        mcq("Good instructions are:", ["clear and complete", "long and confusing", "in random order", "missing steps"], 0, "Clear, short and complete."),
        mcq("Planting a seed: what comes right after digging a hole?", ["Put the seed in", "Pick the flower", "Eat the fruit", "Sell the plant"], 0, "Seed goes in the hole."),
        num("Steps: open book, read page, close book. How many steps are there?", 3, "Three steps."),
        tf("Changing the order of steps can change the result.", true, "Order matters."),
        tf("A computer can guess a missing step.", false, "It needs every step."),
      ],
    },
    {
      title: "Patterns and repeating",
      goal: "Spot patterns and repeated steps, and use them to shorten instructions.",
      ideas: [
        { h: "Patterns", body: [
          "A **pattern** is something that repeats in a regular way: 🔴🔵🔴🔵, the days of the week, or 2, 4, 6, 8. Spotting patterns helps us predict what comes next.",
        ] },
        { h: "Repeating steps", body: [
          "Some instructions repeat: *clap, clap, clap, clap*. We can say it shorter: **repeat 4 times: clap**. In computing this is called a **loop**.",
          "Loops save time and make instructions shorter and easier to check.",
        ] },
      ],
      words: [["Pattern", "Something that repeats in a regular way."], ["Repeat", "Do the same thing again."], ["Loop", "Instructions that repeat a number of times."], ["Predict", "Say what will come next."]],
      activity: { h: "Dance code", items: ["Make a dance with a repeating pattern (jump, turn, clap).", "Write it with *repeat* to make it short.", "Swap with a partner and perform each other's dance."] },
      practice: [
        mcq("What comes next: 🔴 🔵 🔴 🔵 🔴 …", ["🔵", "🔴", "🟢", "⚫"], 0, "Red and blue take turns."),
        num("What comes next: 5, 10, 15, 20, …", 25, "Add 5 each time."),
        mcq("Instructions that repeat are called a:", ["loop", "sequence only", "bug", "file"], 0, "A loop repeats steps instead of writing them again."),
        mcq("'Step, step, step, step, step' can be written as:", ["repeat 5 times: step", "repeat 4 times: step", "step once", "stop"], 0, "Five steps."),
        mcq("Monday, Tuesday, Wednesday… is a:", ["pattern", "loop error", "virus", "password"], 0, "Days repeat in a pattern."),
        tf("Loops make instructions shorter.", true, "They avoid writing the same step many times."),
        num("'Repeat 3 times: jump 2 times'. How many jumps in total?", 6, "3 × 2 = 6."),
        mcq("Spotting a pattern helps you:", ["predict what comes next", "delete files", "type faster", "turn off the computer"], 0, "Predict."),
      ],
    },
    {
      title: "Finding and fixing mistakes",
      goal: "Find mistakes (bugs) in instructions and fix them.",
      ideas: [
        { h: "Bugs", body: [
          "A mistake in instructions is called a **bug**. Finding and fixing bugs is called **debugging**.",
          "Common bugs: a step is **missing**, steps are in the **wrong order**, a step is **wrong** (turn left instead of right), or a step is repeated too many times.",
        ] },
        { h: "How to debug", body: [
          "**Follow** the instructions one step at a time. **Find** where things go wrong. **Fix** that step. **Test** again.",
        ] },
      ],
      words: [["Bug", "A mistake in instructions or a program."], ["Debugging", "Finding and fixing bugs."], ["Test", "Try the instructions to check they work."], ["Fix", "Correct a mistake."]],
      mistakes: [["“The instructions are wrong, so I'll start again from nothing.”", "Usually only one step is wrong. Follow, find, fix that step, and test."]],
      activity: { h: "Bug hunt", items: ["Your teacher gives instructions to draw a house with two bugs hidden in them.", "Follow them on paper and circle where the drawing goes wrong.", "Rewrite the fixed instructions and test them on a partner."] },
      practice: [
        mcq("A mistake in instructions is called a:", ["bug", "loop", "pattern", "step"], 0, "A bug is any mistake in instructions or a program."),
        mcq("Finding and fixing mistakes is:", ["debugging", "downloading", "deleting", "drawing"], 0, "Debugging."),
        mcq("'Put on shoes, then put on socks' has which bug?", ["Wrong order", "Missing step", "Too many loops", "No bug"], 0, "Socks go first."),
        mcq("'Open the door. Go outside.' when the door is locked misses:", ["unlocking the door", "closing the door", "a loop", "a pattern"], 0, "A missing step."),
        mcq("After fixing a bug you should:", ["test again", "throw the instructions away", "add more bugs", "stop"], 0, "Test the fix."),
        tf("Debugging means following steps to find where things go wrong.", true, "Follow, find, fix, test."),
        tf("A bug is always a real insect.", false, "In computing, a bug is a mistake."),
        mcq("The robot should turn right but turns left. This bug is a:", ["wrong step", "missing step", "repeated step", "loop"], 0, "Wrong instruction."),
      ],
    },
  ],
  test: [
    mcq("How does a computer carry out a list of instructions?", ["exactly and in order", "randomly", "when it feels like it", "backwards"], 0, "Exactly."),
    mcq("A list of steps in the right order is a:", ["sequence", "bug", "virus", "pattern of colours"], 0, "Sequence."),
    num("What comes next: 3, 6, 9, 12, …", 15, "Add 3."),
    mcq("'Repeat 4 times: hop' means:", ["hop 4 times", "hop once", "never hop", "hop 40 times"], 0, "Four hops."),
    mcq("A mistake in a program is a:", ["bug", "byte", "browser", "button"], 0, "Bugs are found and fixed by debugging."),
    mcq("Which is the first step to brushing teeth?", ["Put paste on the brush", "Rinse your mouth after brushing", "Put the brush away", "Go to bed"], 0, "Paste first."),
    num("'Repeat 5 times: clap 2 times'. How many claps?", 10, "5 × 2."),
    tf("Breaking a big task into small steps makes it easier.", true, "Small steps are easier to follow and to check."),
    tf("Steps in a sequence can go in any order.", false, "Order matters."),
    mcq("Debugging steps are:", ["follow, find, fix, test", "save, print, close", "copy, paste, delete", "run, hide, stop"], 0, "Follow, find, fix, test."),
  ],
};

export const C1B: Part = {
  lessons: [
    {
      title: "Algorithms",
      goal: "Write an algorithm with input, process and output.",
      ideas: [
        { h: "What an algorithm is", body: [
          "An **algorithm** is a step-by-step method to solve a problem or do a task. It must have a **start** and an **end**, clear steps, and give the right result.",
          "Every algorithm takes **input** (what goes in), does a **process** (what is done) and gives **output** (the result). Example, adding two numbers: input two numbers → add them → show the sum.",
        ] },
        { h: "Writing one", body: [
          "Write steps numbered in plain words:",
          "1. Start. 2. Read number A. 3. Read number B. 4. Sum = A + B. 5. Print Sum. 6. Stop.",
          "The same problem can have **more than one** algorithm; the better one is shorter, clearer, or faster.",
        ] },
      ],
      words: [["Algorithm", "Step-by-step method to solve a problem."], ["Input", "Data given to an algorithm."], ["Process", "What is done with the input."], ["Output", "The result produced."]],
      activity: { h: "Recipe algorithm", items: ["Write an algorithm to make a sandwich with Start and Stop.", "Mark the input, process and output.", "Swap with a partner and check if any step is missing."] },
      practice: [
        mcq("A step-by-step method to solve a problem is an:", ["algorithm", "attachment", "address", "animation"], 0, "Algorithm."),
        mcq("In 'add two numbers', the two numbers are the:", ["input", "output", "process", "stop"], 0, "Input."),
        mcq("In 'add two numbers', showing the sum is the:", ["output", "input", "start", "loop"], 0, "Output."),
        mcq("Every algorithm must have a:", ["start and an end", "picture", "password", "chart"], 0, "Start and end."),
        num("An algorithm reads A = 7 and B = 5 and prints A + B. What does it print?", 12, "7 + 5 = 12."),
        num("An algorithm reads L = 6 and W = 4 and prints L × W. What does it print?", 24, "Area of a rectangle: 24."),
        tf("A problem can have more than one correct algorithm.", true, "There are many ways."),
        tf("An algorithm can have steps in any order.", false, "The order matters."),
      ],
    },
    {
      title: "Flowcharts",
      goal: "Draw a flowchart using the standard symbols.",
      ideas: [
        { h: "Flowchart symbols", body: [
          "A **flowchart** is a picture of an algorithm. Each kind of step has its own shape, joined by **arrows** (flow lines) that show the order.",
        ], pic: "flowchart", table: [["Shape", "Name", "Used for"], ["Oval", "Terminal", "Start and Stop"], ["Parallelogram", "Input/Output", "Read or print data"], ["Rectangle", "Process", "A calculation or action"], ["Diamond", "Decision", "A yes/no question"], ["Arrow", "Flow line", "Shows the order"], ["Small circle", "Connector", "Joins parts of a long flowchart"]] },
        { h: "Rules", body: [
          "A flowchart has exactly one **Start**. Arrows usually go top to bottom or left to right. A decision diamond has **two** exits: **Yes** and **No**.",
        ] },
      ],
      words: [["Flowchart", "A diagram of an algorithm using shapes and arrows."], ["Terminal", "Oval shape for Start and Stop."], ["Process box", "Rectangle for an action or calculation."], ["Decision box", "Diamond for a yes/no question."], ["Flow line", "An arrow showing the order of steps."]],
      activity: { h: "Draw it", items: ["Draw a flowchart for finding the area of a rectangle (input length and width, multiply, print).", "Use the correct shape for each step.", "Check your partner's flowchart has one Start and one Stop."] },
      practice: [
        mcq("Which shape is used for Start and Stop?", ["Oval", "Diamond", "Rectangle", "Parallelogram"], 0, "Oval (terminal)."),
        mcq("Which shape is used for a yes/no question?", ["Diamond", "Oval", "Rectangle", "Circle"], 0, "Diamond (decision)."),
        mcq("Which shape is used for reading input or printing output?", ["Parallelogram", "Diamond", "Oval", "Arrow"], 0, "Parallelogram."),
        mcq("Which shape is used for a calculation like Sum = A + B?", ["Rectangle", "Diamond", "Oval", "Parallelogram"], 0, "Rectangle (process)."),
        mcq("The arrows in a flowchart show:", ["the order of steps", "the input", "the colour", "the answer"], 0, "Flow lines show order."),
        num("How many exits does a decision diamond have?", 2, "Yes and No."),
        tf("A flowchart is a picture of an algorithm.", true, "Its shapes and arrows show the algorithm's steps and order."),
        mcq("A small circle used to join parts of a long flowchart is a:", ["connector", "terminal", "decision", "process"], 0, "Connector."),
      ],
    },
    {
      title: "Decisions and loops in flowcharts",
      goal: "Trace flowcharts that make decisions and repeat steps.",
      ideas: [
        { h: "Decisions", body: [
          "A **decision** chooses a path. *Is marks ≥ 40?* → **Yes**: print *Pass*; **No**: print *Fail*. This is called **branching** or **selection**.",
        ] },
        { h: "Loops", body: [
          "A flowchart can **loop back** to an earlier step to repeat it until a condition is met. Example: print 1 to 5: set N = 1 → print N → N = N + 1 → *Is N > 5?* No → go back to print; Yes → Stop.",
          "**Tracing** means following a flowchart step by step with values, writing them in a table to see what happens.",
        ] },
      ],
      words: [["Selection", "Choosing a path with a decision."], ["Condition", "A question with a yes or no answer, like N > 5."], ["Loop", "Going back to repeat steps."], ["Trace", "Follow a flowchart step by step with values."]],
      mistakes: [["“The loop goes on forever.”", "Check that the value changes each time (N = N + 1) so the condition can become true."]],
      activity: { h: "Trace table", items: ["Trace the *print 1 to 5* flowchart with a table: N, printed, N > 5?", "Change it to print even numbers 2 to 10.", "Draw a flowchart that checks if a number is odd or even."] },
      practice: [
        mcq("Marks = 55. A flowchart checks 'Is marks ≥ 40?'. Which path is taken?", ["Yes: Pass", "No: Fail", "Both", "Neither"], 0, "55 ≥ 40."),
        mcq("Choosing a path with a decision is called:", ["selection", "sequence", "input", "output"], 0, "Selection or branching."),
        mcq("Going back to repeat steps is a:", ["loop", "terminal", "connector only", "parallelogram"], 0, "An arrow going back to an earlier step makes a loop."),
        num("N starts at 1. Each loop prints N and adds 1. The loop stops when N > 5. How many numbers are printed?", 5, "1, 2, 3, 4, 5."),
        num("N starts at 2 and each loop adds 2. It stops when N > 10. What is the last number printed?", 10, "2, 4, 6, 8, 10."),
        mcq("If N never changes inside a loop, the loop may:", ["go on forever", "stop at once", "print nothing", "delete N"], 0, "An endless loop."),
        tf("Following a flowchart step by step with values is called tracing.", true, "Tracing."),
        tf("A condition must have a yes or no answer.", true, "A decision diamond needs a Yes exit and a No exit."),
      ],
    },
  ],
  test: [
    mcq("An algorithm is:", ["a step-by-step method to solve a problem", "a type of computer", "a virus", "a web page"], 0, "Step-by-step method."),
    mcq("The result an algorithm gives is the:", ["output", "input", "start", "condition"], 0, "Output."),
    mcq("A diamond in a flowchart is a:", ["decision", "process", "terminal", "input"], 0, "Decision."),
    mcq("A rectangle in a flowchart is a:", ["process", "decision", "terminal", "connector"], 0, "Process."),
    mcq("A parallelogram in a flowchart is for:", ["input or output", "start", "a decision", "stopping"], 0, "Input/output."),
    num("An algorithm reads 9 and 3 and prints their product. What does it print?", 27, "9 × 3 = 27."),
    num("A loop starts at N = 1, prints N, adds 1, and stops when N > 4. What is the sum of the printed numbers?", 10, "1+2+3+4 = 10."),
    mcq("Age = 12. 'Is age ≥ 18?' Which path is taken?", ["No", "Yes", "Both", "Stop without checking"], 0, "12 is less than 18."),
    tf("Every flowchart begins with an oval Start.", true, "Terminal."),
    tf("A decision box can have only one exit.", false, "Yes and No."),
  ],
};

export const C2A: Part = {
  lessons: [
    {
      title: "Number systems and place value",
      goal: "Understand bases, place value and why computers use binary.",
      ideas: [
        { h: "Number systems", body: [
          "A **number system** is a way of writing numbers using a set of digits. The **base** (radix) is how many digits it uses.",
          "**Decimal** (base 10): digits 0–9, used by people. **Binary** (base 2): digits 0 and 1, used by computers. **Octal** (base 8): digits 0–7. **Hexadecimal** (base 16): 0–9 and A–F (A = 10 … F = 15).",
        ] },
        { h: "Place value", body: [
          "Each place is worth the base times the place to its right. In decimal: ones, tens, hundreds (1, 10, 100). In binary: **1, 2, 4, 8, 16, 32, 64, 128** (powers of 2).",
          "Computers use binary because their circuits have two states: **on (1)** and **off (0)**. One binary digit is a **bit**; 8 bits make a **byte**.",
          "We write the base as a small number: 101₂ (binary), 101₁₀ (decimal).",
        ], pic: "binary" },
      ],
      words: [["Base", "How many digits a number system uses."], ["Decimal", "Base 10 (digits 0–9)."], ["Binary", "Base 2 (digits 0 and 1)."], ["Octal", "Base 8 (digits 0–7)."], ["Hexadecimal", "Base 16 (0–9 and A–F)."], ["Place value", "What a digit is worth in its position."]],
      activity: { h: "Binary cards", items: ["Make 5 cards showing 16, 8, 4, 2, 1 dots.", "Turn cards face up (1) or down (0) to make the numbers 5, 10 and 21.", "Write each as a binary number."] },
      practice: [
        num("What is the base of the binary system?", 2, "Two digits: 0 and 1."),
        num("What is the base of the hexadecimal system?", 16, "Sixteen digits."),
        mcq("Which digits does octal use?", ["0 to 7", "0 to 9", "0 and 1", "0 to F"], 0, "Base 8."),
        mcq("In hexadecimal, the letter B stands for:", ["11", "10", "12", "2"], 0, "A=10, B=11."),
        num("In binary place values 1, 2, 4, 8, 16, …, what comes after 16?", 32, "Double each time."),
        mcq("Computers use binary because their circuits have:", ["two states, on and off", "ten fingers", "eight wheels", "sixteen colours"], 0, "On/off."),
        num("How many bits make a byte?", 8, "8 bits."),
        tf("The decimal system uses the digits 0 to 9.", true, "Base 10."),
      ],
    },
    {
      title: "Binary and decimal conversion",
      goal: "Convert numbers between binary and decimal.",
      ideas: [
        { h: "Binary to decimal", body: [
          "Write the place values under the digits and **add** the values where there is a 1.",
          "1011₂ → 8 + 0 + 2 + 1 = **11₁₀**. 11001₂ → 16 + 8 + 0 + 0 + 1 = **25₁₀**.",
        ] },
        { h: "Decimal to binary", body: [
          "**Divide by 2** again and again, writing the **remainder** (0 or 1) each time, until the number is 0. Then read the remainders from **bottom to top**.",
          "13 ÷ 2 = 6 r **1**; 6 ÷ 2 = 3 r **0**; 3 ÷ 2 = 1 r **1**; 1 ÷ 2 = 0 r **1** → read upward: **1101₂**.",
        ], table: [["Divide", "Quotient", "Remainder"], ["13 ÷ 2", "6", "1"], ["6 ÷ 2", "3", "0"], ["3 ÷ 2", "1", "1"], ["1 ÷ 2", "0", "1"]] },
      ],
      words: [["Convert", "Change a number from one base to another."], ["Remainder", "What is left over after dividing."], ["Repeated division", "Dividing by the base again and again."], ["Bit", "A binary digit, 0 or 1."]],
      mistakes: [["“I read the remainders from top to bottom: 1011 for 13.”", "Read them from the bottom up: 1101."]],
      activity: { h: "Secret codes", items: ["Write your age and your roll number in binary.", "Swap with a partner and convert theirs back to decimal.", "Check each other's answers."] },
      practice: [
        num("Convert 101₂ to decimal.", 5, "4 + 0 + 1 = 5."),
        num("Convert 1010₂ to decimal.", 10, "8 + 2 = 10."),
        num("Convert 1111₂ to decimal.", 15, "8 + 4 + 2 + 1 = 15."),
        num("Convert 100000₂ to decimal.", 32, "Only the 32 place is 1."),
        mcq("Which is 6 in binary?", ["110", "101", "111", "1100"], 0, "4 + 2 = 6."),
        mcq("Which is 9 in binary?", ["1001", "1010", "1100", "111"], 0, "8 + 1 = 9."),
        mcq("When converting decimal to binary, we divide repeatedly by:", ["2", "10", "8", "16"], 0, "Divide by 2."),
        tf("Remainders are read from the bottom to the top.", true, "Bottom up."),
      ],
    },
    {
      title: "Binary addition, octal and hexadecimal",
      goal: "Add binary numbers and convert binary to octal and hexadecimal.",
      ideas: [
        { h: "Binary addition rules", body: [
          "0 + 0 = 0; 0 + 1 = 1; 1 + 0 = 1; **1 + 1 = 10** (write 0, carry 1); **1 + 1 + 1 = 11** (write 1, carry 1).",
          "Example: 101 + 011: 1 + 1 = 10 (0 carry 1); 0 + 1 + 1 = 10 (0 carry 1); 1 + 0 + 1 = 10 → **1000₂** (5 + 3 = 8 ✓).",
        ] },
        { h: "Octal and hexadecimal", body: [
          "**Binary → octal**: group bits in **threes** from the right and write each group's value: 101 110₂ → 5 6 → **56₈**.",
          "**Binary → hex**: group bits in **fours** from the right: 1010 1111₂ → A F → **AF₁₆**.",
          "**Octal/hex → decimal**: multiply by place values (8s or 16s): 25₈ = 2×8 + 5 = 21; 1F₁₆ = 1×16 + 15 = 31. Hex is used for **colour codes** (#FF0000 is red) and memory addresses.",
        ] },
      ],
      words: [["Carry", "The extra 1 moved to the next column."], ["Grouping", "Splitting bits into groups of 3 (octal) or 4 (hex)."], ["Hex colour code", "A colour written in hexadecimal, like #00FF00."]],
      activity: { h: "Colour lab", items: ["Add 110₂ + 011₂ and check by converting to decimal.", "Convert 11111111₂ to hex (FF).", "Try hex colours like #FF0000, #00FF00 and #0000FF in an HTML colour picker."] },
      practice: [
        mcq("1 + 1 in binary is:", ["10", "2", "11", "1"], 0, "Write 0, carry 1."),
        mcq("101₂ + 010₂ =", ["111₂", "110₂", "1000₂", "101₂"], 0, "5 + 2 = 7 = 111."),
        mcq("To convert binary to octal, group the bits in:", ["threes", "fours", "twos", "eights"], 0, "Groups of 3."),
        mcq("To convert binary to hexadecimal, group the bits in:", ["fours", "threes", "twos", "fives"], 0, "Groups of 4."),
        num("Convert 17₈ to decimal.", 15, "1×8 + 7 = 15."),
        num("Convert 2A₁₆ to decimal.", 42, "2×16 + 10 = 42."),
        mcq("Which is 1111₂ in hexadecimal?", ["F", "E", "15", "A"], 0, "15 = F."),
        tf("Hex colour codes like #FF0000 are used in web pages.", true, "#FF0000 is red."),
      ],
    },
  ],
  test: [
    num("What is the base of the octal system?", 8, "Base 8."),
    mcq("Which number system do computers use?", ["Binary", "Decimal", "Roman", "Tally"], 0, "Binary."),
    num("Convert 1101₂ to decimal.", 13, "8 + 4 + 1."),
    num("Convert 10010₂ to decimal.", 18, "16 + 2."),
    mcq("Which is 12 in binary?", ["1100", "1010", "1110", "1001"], 0, "8 + 4."),
    mcq("110₂ + 011₂ =", ["1001₂", "1000₂", "111₂", "1011₂"], 0, "6 + 3 = 9 = 1001."),
    num("Convert 1F₁₆ to decimal.", 31, "16 + 15."),
    mcq("101 011₂ in octal is:", ["53", "35", "43", "65"], 0, "101 = 5, 011 = 3."),
    tf("In hexadecimal, F stands for 15.", true, "F = 15."),
    tf("8 bytes make one bit.", false, "8 bits make a byte."),
  ],
};

export const C2B: Part = {
  lessons: [
    {
      title: "Your first web page",
      goal: "Write a basic HTML document and open it in a browser.",
      ideas: [
        { h: "What HTML is", body: [
          "**HTML** (HyperText Markup Language) is the language used to make web pages. It uses **tags** inside angle brackets. Most tags come in pairs: an **opening** tag `<p>` and a **closing** tag `</p>` (with a slash). Some are **empty** tags with no closing tag, like `<br>`.",
          "HTML is not case sensitive, but we write tags in lowercase. You can write it in **Notepad** and save the file with the extension **.html**, then double-click to open it in a browser.",
        ] },
        { h: "Structure of a page", body: [
          "`<!DOCTYPE html>` tells the browser this is HTML5. `<html>` contains everything. `<head>` holds information about the page, including `<title>` (shown on the browser tab). `<body>` holds everything you see on the page.",
        ], pic: "htmlPage" },
      ],
      steps: [
        { h: "Make my.html", items: ["Open **Notepad**.", "Type `<!DOCTYPE html>`, then `<html>`, `<head><title>My Page</title></head>`, `<body>Hello, world!</body>` and `</html>`.", "**File → Save as**, choose **All files**, and name it **my.html**.", "Double-click **my.html**: it opens in Edge. Check the tab title."] },
      ],
      words: [["HTML", "HyperText Markup Language, used to make web pages."], ["Tag", "A command in angle brackets, like <p>."], ["Container tag", "A tag with opening and closing parts."], ["Empty tag", "A tag with no closing tag, like <br>."], ["Element", "An opening tag, its content and closing tag together."]],
      activity: { h: "About me page", items: ["Make a page with your name as the title.", "Write two sentences about yourself in the body.", "Change the title, save, and press F5 in the browser to see the change."] },
      practice: [
        mcq("HTML stands for:", ["HyperText Markup Language", "High Text Making Language", "Home Tool Markup Language", "Hyper Transfer Mail Language"], 0, "HyperText Markup Language."),
        mcq("Which is a closing tag?", ["</p>", "<p>", "<br>", "<<p>>"], 0, "Closing tags have a slash."),
        mcq("Text shown on the browser tab goes inside:", ["<title>", "<body>", "<p>", "<br>"], 0, "The title tag in the head."),
        mcq("Everything you see on the page goes inside:", ["<body>", "<head>", "<title>", "<!DOCTYPE>"], 0, "The body."),
        mcq("An HTML file is saved with the extension:", [".html", ".docx", ".exe", ".png"], 0, ".html or .htm."),
        mcq("Which tag has no closing tag?", ["<br>", "<p>", "<body>", "<title>"], 0, "<br> is empty."),
        tf("HTML can be written in Notepad.", true, "Any text editor works."),
        tf("The <head> section shows the main content of the page.", false, "The body shows the content."),
      ],
    },
    {
      title: "Headings, paragraphs and formatting",
      goal: "Use headings, paragraphs, line breaks and text formatting tags.",
      ideas: [
        { h: "Headings and paragraphs", body: [
          "**Headings**: `<h1>` (biggest) to `<h6>` (smallest). `<p>` makes a paragraph. `<br>` breaks a line. `<hr>` draws a horizontal line.",
          "Browsers ignore extra spaces and Enter keys in your code; use tags to lay out text.",
        ] },
        { h: "Formatting tags", body: [
          "`<b>` or `<strong>` bold; `<i>` or `<em>` italic; `<u>` underline; `<sub>` subscript (H₂O); `<sup>` superscript (x²); `<mark>` highlight.",
          "**Attributes** add extra information inside an opening tag: `<p style=\"color:blue\">`. Comments `<!-- note -->` are not shown on the page.",
        ] },
      ],
      words: [["Heading tag", "h1 to h6, for titles and subtitles."], ["Paragraph tag", "<p>, for a block of text."], ["Attribute", "Extra information inside an opening tag."], ["Comment", "A note in code that the browser does not show."]],
      activity: { h: "Science page", items: ["Make a page about water with an h1 title and two h2 sections.", "Write H₂O using <sub> and E = mc² using <sup>.", "Add an <hr> between sections and a comment with your name."] },
      practice: [
        mcq("Which heading tag makes the largest heading?", ["<h1>", "<h6>", "<h3>", "<head>"], 0, "h1 is largest."),
        num("How many heading levels does HTML have?", 6, "h1 to h6."),
        mcq("Which tag breaks a line?", ["<br>", "<hr>", "<p>", "<b>"], 0, "<br> starts a new line; it has no closing tag."),
        mcq("Which tag draws a horizontal line?", ["<hr>", "<br>", "<h1>", "<u>"], 0, "<hr> means horizontal rule."),
        mcq("To write the 2 in H₂O lower, use:", ["<sub>", "<sup>", "<b>", "<mark>"], 0, "Subscript."),
        mcq("Extra information inside an opening tag is an:", ["attribute", "element", "comment", "extension"], 0, "Attribute."),
        tf("A comment in HTML is not shown on the page.", true, "<!-- … --> is hidden."),
        tf("Pressing Enter many times in the code makes blank lines on the page.", false, "Browsers ignore extra spaces and Enters."),
      ],
    },
    {
      title: "Lists, tables, links and images",
      goal: "Add lists, tables, links and pictures to a web page.",
      ideas: [
        { h: "Lists and tables", body: [
          "**Ordered list** (numbered): `<ol>` with `<li>` items. **Unordered list** (bullets): `<ul>` with `<li>`.",
          "**Table**: `<table>` contains rows `<tr>`; a row contains header cells `<th>` or data cells `<td>`. Add `border=\"1\"` to the table tag to show lines.",
        ] },
        { h: "Links and images", body: [
          "A **link** uses the anchor tag: `<a href=\"https://www.ncert.nic.in\">NCERT</a>`. **href** is the address; the text between the tags is what you click.",
          "An **image** uses `<img src=\"tiger.jpg\" alt=\"A tiger\" width=\"300\">`. **src** is the picture file, **alt** is text shown if the picture cannot load (and read aloud by screen readers). `<img>` is an empty tag.",
        ] },
      ],
      words: [["<ol>", "Ordered (numbered) list."], ["<ul>", "Unordered (bulleted) list."], ["<li>", "A list item."], ["<a href>", "Makes a hyperlink."], ["<img src>", "Shows a picture."], ["alt", "Text that describes an image."]],
      activity: { h: "My city page", items: ["Make a bulleted list of 4 places to visit in your city.", "Add a table of 3 rows: Place, Distance, Best time.", "Add a picture with alt text and a link to your state tourism website."] },
      practice: [
        mcq("Which tag makes a numbered list?", ["<ol>", "<ul>", "<li>", "<nl>"], 0, "Ordered list."),
        mcq("Each item in a list uses:", ["<li>", "<td>", "<tr>", "<a>"], 0, "List item."),
        mcq("Which tag makes a table row?", ["<tr>", "<td>", "<th>", "<table>"], 0, "Table row."),
        mcq("Which attribute gives a link's address?", ["href", "src", "alt", "width"], 0, "href (hypertext reference) holds the URL the link opens."),
        mcq("Which attribute gives the picture file in <img>?", ["src", "href", "alt", "link"], 0, "src (source) names the image file."),
        mcq("Text shown if a picture cannot load comes from:", ["alt", "src", "href", "border"], 0, "alt text."),
        num("A table has 3 <tr> rows, each with 4 <td> cells. How many cells in total?", 12, "3 × 4."),
        tf("<img> is an empty tag.", true, "No closing tag."),
      ],
    },
  ],
  test: [
    mcq("A web page is written in:", ["HTML", "Excel", "Paint", "binary only"], 0, "HTML gives a web page its structure."),
    mcq("Which part of an HTML page holds the visible content?", ["<body>", "<head>", "<title>", "<!-- -->"], 0, "Everything inside <body> is shown in the browser."),
    mcq("Which tag makes the smallest heading?", ["<h6>", "<h1>", "<p>", "<hr>"], 0, "Headings go from <h1> (largest) to <h6> (smallest)."),
    mcq("Which tag makes text bold?", ["<b>", "<i>", "<u>", "<br>"], 0, "<b> or <strong>."),
    mcq("x² is written with:", ["<sup>", "<sub>", "<hr>", "<em>"], 0, "Superscript."),
    mcq("A bulleted list uses:", ["<ul>", "<ol>", "<tr>", "<a>"], 0, "Unordered list."),
    mcq("Which tag makes a hyperlink?", ["<a>", "<img>", "<link-text>", "<li>"], 0, "Anchor tag."),
    mcq("A header cell in a table uses:", ["<th>", "<td>", "<tr>", "<h1>"], 0, "Table header."),
    tf("Most HTML tags come in pairs: opening and closing.", true, "Container tags."),
    tf("The alt attribute gives the address of a link.", false, "href gives a link's address; alt describes an image."),
  ],
};

export const C3A: Part = {
  lessons: [
    {
      title: "Styling with CSS",
      goal: "Use CSS to set colours, fonts, borders and spacing on a web page.",
      ideas: [
        { h: "What CSS is", body: [
          "**CSS** (Cascading Style Sheets) controls how a web page **looks**; HTML gives the **structure**. A CSS **rule** has a **selector** and **declarations**: `h1 { color: navy; font-size: 32px; }`. Each declaration is a **property** and a **value**, ending with a semicolon.",
        ] },
        { h: "Three ways to add CSS", body: [
          "**Inline**: inside a tag, `<p style=\"color:red\">`. **Internal**: in a `<style>` tag in the head. **External**: in a separate **.css** file linked with `<link rel=\"stylesheet\" href=\"style.css\">`; one file can style a whole website.",
        ] },
        { h: "Useful properties", body: [
          "`color` (text colour), `background-color`, `font-family`, `font-size`, `text-align` (left, center, right), `border` (e.g. `2px solid black`), `padding` (space inside the border), `margin` (space outside), `width` and `height`.",
          "Colours can be names (`red`), hex codes (`#FF0000`) or `rgb(255, 0, 0)`. A **class** selector starts with a dot: `.note { … }` styles every tag with `class=\"note\"`.",
        ] },
      ],
      words: [["CSS", "Cascading Style Sheets: controls how web pages look."], ["Selector", "Picks which elements a rule styles."], ["Property", "What to change, like color."], ["Value", "The setting, like blue."], ["External style sheet", "A separate .css file linked to pages."]],
      activity: { h: "Restyle a page", items: ["Take your My City page and add a style tag.", "Make h1 centred and dark blue, the body font Arial, and give the table a 1px solid border.", "Make a .highlight class with a yellow background and use it on one paragraph."] },
      practice: [
        mcq("CSS stands for:", ["Cascading Style Sheets", "Computer Style System", "Creative Site Styles", "Colour Sheet Settings"], 0, "Cascading Style Sheets."),
        mcq("In the rule h1 { color: navy; }, the selector is:", ["h1", "color", "navy", ";"], 0, "h1 picks the elements."),
        mcq("In the rule h1 { color: navy; }, the property is:", ["color", "h1", "navy", "{"], 0, "color."),
        mcq("Which property centres text?", ["text-align", "font-size", "border", "margin"], 0, "text-align: center."),
        mcq("Space inside an element's border is:", ["padding", "margin", "width", "colour"], 0, "Padding is inside."),
        mcq("A separate .css file linked to many pages is:", ["an external style sheet", "inline CSS", "a comment", "a table"], 0, "External."),
        mcq("A class selector starts with:", [". (a dot)", "# (a hash)", "@", "&"], 0, ".note styles class=\"note\"."),
        tf("HTML gives structure; CSS gives style.", true, "HTML says what is on the page; CSS says how it looks."),
      ],
    },
    {
      title: "Databases and DBMS",
      goal: "Explain databases, tables, fields, records and keys.",
      ideas: [
        { h: "Data and databases", body: [
          "**Data** is raw facts (85, Riya, 7B). **Information** is data organised to be useful (*Riya of 7B scored 85*). A **database** is an organised collection of related data, such as a school's student records or a library's book list.",
          "A **DBMS** (Database Management System) is software to create, store, search and update databases: **Microsoft Access**, **MySQL**, **LibreOffice Base**, **Oracle**.",
        ] },
        { h: "Tables, fields and records", body: [
          "Data is kept in **tables**. A **field** is a **column** (one kind of information, like Name). A **record** is a **row** (all the information about one item, like one student). Each field has a **data type**: Short Text, Number, Date/Time, Currency, Yes/No, AutoNumber.",
          "A **primary key** is a field whose value is **unique** for every record, like Admission No., so no two records are mixed up.",
        ], table: [["AdmNo (key)", "Name", "Class", "Marks"], ["1021", "Riya", "7B", "85"], ["1022", "Arjun", "7A", "78"], ["1023", "Sana", "7B", "92"]] },
      ],
      words: [["Database", "An organised collection of related data."], ["DBMS", "Software to manage databases."], ["Field", "A column: one kind of information."], ["Record", "A row: all details of one item."], ["Primary key", "A field with a unique value for each record."], ["Data type", "The kind of data a field holds."]],
      activity: { h: "Library database on paper", items: ["Design a Books table: choose 5 fields and their data types.", "Choose the primary key and explain why.", "Fill in 4 records."] },
      practice: [
        mcq("An organised collection of related data is a:", ["database", "browser", "flowchart", "router"], 0, "Database."),
        mcq("Microsoft Access is a:", ["DBMS", "web browser", "operating system", "search engine"], 0, "Database management system."),
        mcq("In a table, a column is called a:", ["field", "record", "key", "query"], 0, "Field."),
        mcq("All the details of one student in a row form a:", ["record", "field", "data type", "form"], 0, "Record."),
        mcq("Which field is best as a primary key?", ["Admission number", "Name", "Class", "Favourite colour"], 0, "Unique for every student."),
        mcq("Which data type suits a date of birth?", ["Date/Time", "Currency", "Yes/No", "Short Text only"], 0, "Date/Time."),
        num("In the table shown in the lesson, how many records are there?", 3, "Three rows of data."),
        tf("Data organised so it is useful is called information.", true, "Raw facts are data; organised, meaningful data is information."),
      ],
    },
    {
      title: "Queries, forms and reports",
      goal: "Describe the objects in Microsoft Access and how to sort and query data.",
      ideas: [
        { h: "Access objects", body: [
          "**Tables** store the data. **Queries** ask questions to find specific data (*students of 7B with marks above 80*). **Forms** are screens for entering and viewing data one record at a time. **Reports** present data neatly for printing.",
          "Views: **Datasheet view** (rows and columns to enter data) and **Design view** (to set fields, data types and the primary key).",
        ] },
        { h: "Sorting and querying", body: [
          "**Sort** records in **ascending** (A→Z, 0→9) or **descending** order. **Filter** shows only matching records.",
          "In a query, **criteria** set the conditions: in Marks, `>80`; in Class, `\"7B\"`. Running the query shows only the matching records. Databases use a language called **SQL** for queries: `SELECT Name FROM Students WHERE Marks > 80;`",
        ] },
      ],
      steps: [
        { h: "Create a table in Access", items: ["Open **Access → Blank database**, name it **School**.", "Click **View → Design View**, save the table as **Students**.", "Add fields AdmNo (Number, primary key), Name (Short Text), Class (Short Text), Marks (Number).", "Switch to **Datasheet View** and type 5 records. Then **Create → Query Design** with criteria `>80` under Marks and click **Run**."] },
      ],
      words: [["Query", "A question that finds specific data."], ["Form", "A screen for entering or viewing records."], ["Report", "A neat printable summary of data."], ["Criteria", "Conditions in a query, like >80."], ["Design view", "Where fields and data types are set."], ["SQL", "Structured Query Language for databases."]],
      activity: { h: "Ask the data", items: ["Using the Students table, write criteria to find students of 7A.", "Write criteria to find marks below 50.", "Plan a report that lists students class-wise."] },
      practice: [
        mcq("Which Access object finds specific data?", ["Query", "Form", "Report", "Table"], 0, "Query."),
        mcq("Which Access object is for entering one record at a time?", ["Form", "Report", "Query", "Field"], 0, "A form shows one record on a neat screen for entry."),
        mcq("Which Access object presents data neatly for printing?", ["Report", "Form", "Query", "Datasheet"], 0, "Report."),
        mcq("Fields, data types and the primary key are set in:", ["Design view", "Datasheet view", "Print preview", "Slide show"], 0, "Design view."),
        mcq("Criteria to find marks greater than 80:", [">80", "<80", "=80", "80>"], 0, "> means greater than, so >80 finds marks above 80."),
        mcq("Sorting names Z→A is:", ["descending", "ascending", "filtering", "querying"], 0, "Descending."),
        tf("SQL is a language used to query databases.", true, "Structured Query Language."),
        tf("A form stores the data permanently instead of a table.", false, "Tables store data; forms show it."),
      ],
    },
  ],
  test: [
    mcq("CSS is used to:", ["style how a web page looks", "store data", "send email", "draw flowcharts"], 0, "Style."),
    mcq("Which CSS property changes text colour?", ["color", "background", "padding", "href"], 0, "color."),
    mcq("Space outside an element's border is:", ["margin", "padding", "width", "font-size"], 0, "Margin."),
    mcq("CSS written inside a tag with style=\"…\" is:", ["inline", "external", "internal", "SQL"], 0, "Inline."),
    mcq("A row in a database table is a:", ["record", "field", "query", "report"], 0, "Record."),
    mcq("A field with a unique value for every record is the:", ["primary key", "criteria", "form", "data type"], 0, "Primary key."),
    mcq("Which data type suits a price in rupees?", ["Currency", "Yes/No", "Date/Time", "AutoNumber"], 0, "Currency."),
    mcq("To show only students of Class 8A, use a:", ["query with criteria", "report only", "form only", "CSS rule"], 0, "Query."),
    tf("A DBMS is software for managing databases.", true, "Access and MySQL are examples of DBMS software."),
    tf("Raw facts such as 85 and Riya are called information.", false, "They are data; organised data is information."),
  ],
};

export const C3B: Part = {
  lessons: [
    {
      title: "Computer networks",
      goal: "Name the types of network by size and the advantages of networking.",
      ideas: [
        { h: "Why networks", body: [
          "A **computer network** is two or more devices connected to **share** data, files, printers and the internet. Each device on a network is a **node**.",
          "Advantages: share resources (one printer for a lab), share files, communicate, central backup. Disadvantages: viruses can spread, set-up cost, if the main device fails others are affected.",
        ] },
        { h: "Types by size", body: [
          "**PAN** (Personal Area Network): your devices near you, like a phone and earbuds over Bluetooth. **LAN** (Local Area Network): a room, school or building. **MAN** (Metropolitan Area Network): a city, like a cable TV network. **WAN** (Wide Area Network): countries and the world; the **internet** is the biggest WAN.",
          "Networks can be **wired** (Ethernet cables, fibre) or **wireless** (Wi-Fi, Bluetooth, mobile).",
        ] },
      ],
      words: [["Network", "Connected devices that share data and resources."], ["Node", "A device on a network."], ["LAN", "Local Area Network: a building or school."], ["MAN", "Metropolitan Area Network: a city."], ["WAN", "Wide Area Network: countries or the world."], ["PAN", "Personal Area Network: devices around one person."]],
      activity: { h: "Network map", items: ["Draw your school's computer lab network: computers, printer, router.", "Label it as PAN, LAN, MAN or WAN.", "List three things the network lets your lab share."] },
      practice: [
        mcq("A school's computer lab network is a:", ["LAN", "WAN", "MAN", "PAN"], 0, "Local Area Network."),
        mcq("The biggest WAN is the:", ["internet", "computer lab", "Bluetooth headset", "printer"], 0, "The internet."),
        mcq("A phone connected to wireless earbuds forms a:", ["PAN", "MAN", "WAN", "LAN"], 0, "Personal Area Network."),
        mcq("A network that covers a city is a:", ["MAN", "PAN", "LAN", "SAN"], 0, "Metropolitan."),
        mcq("Each device on a network is a:", ["node", "packet", "topology", "protocol"], 0, "Computers, printers and phones on a network are all nodes."),
        tf("Networks let many computers share one printer.", true, "Resource sharing."),
        tf("Viruses cannot spread through a network.", false, "They can spread quickly."),
        mcq("Ethernet cables make a:", ["wired network", "wireless network", "Bluetooth link", "satellite link"], 0, "Wired."),
      ],
    },
    {
      title: "Network devices, topologies and protocols",
      goal: "Identify network devices, topologies and common protocols.",
      ideas: [
        { h: "Devices", body: [
          "**NIC** (Network Interface Card): connects a computer to a network; each has a unique **MAC address**. **Hub**: sends data to all connected devices. **Switch**: sends data only to the right device (smarter than a hub). **Router**: connects different networks and finds the best path (your home Wi-Fi router). **Modem**: converts signals for phone or cable lines. **Access point**: adds Wi-Fi to a network.",
        ] },
        { h: "Topologies", body: [
          "A **topology** is the layout of a network. **Bus**: all nodes on one main cable. **Star**: all nodes connect to a central switch or hub (most common). **Ring**: nodes form a circle. **Mesh**: nodes connect to many others; very reliable. **Tree**: groups of stars joined in levels.",
        ], pic: "topology" },
        { h: "Protocols", body: [
          "A **protocol** is a set of rules for communication. **TCP/IP** (internet communication), **HTTP/HTTPS** (web pages), **FTP** (file transfer), **SMTP** (sending email), **POP3/IMAP** (receiving email). Every device on the internet has an **IP address** like 192.168.1.10.",
        ] },
      ],
      words: [["Switch", "Sends data only to the device it is meant for."], ["Router", "Connects networks and routes data."], ["Topology", "The layout of a network."], ["Star topology", "All nodes connect to a central device."], ["Protocol", "Rules for communication."], ["IP address", "A number identifying a device on a network."]],
      activity: { h: "Topology string", items: ["Use string and chairs to build bus, star and ring topologies.", "Cut one string in each and see which nodes lose connection.", "Decide which topology is best for your lab and why."] },
      practice: [
        mcq("Which device sends data only to the device it is meant for?", ["Switch", "Hub", "Speaker", "Monitor"], 0, "A switch is smarter than a hub."),
        mcq("Which device connects different networks and finds the best path?", ["Router", "Hub", "NIC", "Scanner"], 0, "Router."),
        mcq("A layout where all nodes connect to one central device is:", ["star", "bus", "ring", "mesh"], 0, "In a star, every node has its own cable to the switch."),
        mcq("In which topology are all nodes on one main cable?", ["Bus", "Star", "Mesh", "Tree"], 0, "A bus topology shares one backbone cable."),
        mcq("Which protocol is used to send email?", ["SMTP", "FTP", "HTTP", "POP3"], 0, "SMTP sends mail."),
        mcq("Which protocol transfers web pages securely?", ["HTTPS", "FTP", "SMTP", "IMAP"], 0, "HTTPS."),
        mcq("A set of rules for communication is a:", ["protocol", "topology", "node", "hub"], 0, "Protocol."),
        tf("In a star topology, if the central switch fails, the network stops.", true, "Everything depends on it."),
      ],
    },
    {
      title: "Apps and how they are made",
      goal: "Describe types of apps and the steps of app development.",
      ideas: [
        { h: "Apps", body: [
          "An **app** (application) is software for a task. **Mobile apps** run on phones (Android from the Play Store, iOS from the App Store). **Web apps** run in a browser (Gmail online). **Desktop apps** run on computers (Word).",
          "Apps are written in programming languages such as **Python**, **Java**, **Kotlin**, **Swift** and **JavaScript**, or made with block tools like **MIT App Inventor** and **Code.org App Lab**.",
        ] },
        { h: "App development steps", body: [
          "1. **Plan**: find the problem and who will use the app. 2. **Design**: sketch screens (a **wireframe**) and plan the user interface (**UI**) and user experience (**UX**). 3. **Develop**: write the code. 4. **Test**: find and fix bugs, try it with users. 5. **Publish/launch**: release it on an app store or website. 6. **Maintain**: update it with fixes and new features.",
          "Good apps are easy to use, accessible to everyone, safe with users' data and useful.",
        ] },
      ],
      words: [["App", "Software for a particular task."], ["Mobile app", "An app for phones and tablets."], ["Wireframe", "A simple sketch of an app's screens."], ["UI", "User interface: what users see and touch."], ["UX", "User experience: how it feels to use."], ["Testing", "Checking the app works and fixing bugs."]],
      activity: { h: "Design an app", items: ["Choose a school problem (lost-and-found, homework reminders).", "Draw a 3-screen wireframe with buttons and labels.", "Present it, take feedback, and improve one screen."] },
      practice: [
        mcq("An app that runs in a browser is a:", ["web app", "desktop app", "hardware", "router"], 0, "Web app."),
        mcq("Android apps are usually downloaded from the:", ["Play Store", "Recycle Bin", "Control Panel", "BIOS"], 0, "Google Play Store."),
        mcq("A simple sketch of an app's screens is a:", ["wireframe", "flowchart symbol", "database", "router"], 0, "Wireframe."),
        mcq("UI stands for:", ["User Interface", "Universal Input", "Useful Internet", "User Information"], 0, "User Interface."),
        mcq("Which step comes right after writing the code?", ["Testing", "Planning", "Publishing", "Sketching"], 0, "Test after developing."),
        mcq("A block-based tool for making mobile apps is:", ["MIT App Inventor", "Paint", "Excel", "Notepad"], 0, "App Inventor."),
        num("The lesson lists how many steps of app development?", 6, "Plan, design, develop, test, publish, maintain."),
        tf("Updating an app with fixes after release is called maintenance.", true, "Maintain."),
      ],
    },
  ],
  test: [
    mcq("A network inside one school building is a:", ["LAN", "WAN", "MAN", "PAN"], 0, "LAN = Local Area Network, for a small area."),
    mcq("A network spread across many countries is a:", ["WAN", "LAN", "PAN", "NIC"], 0, "WAN = Wide Area Network; the internet is the biggest one."),
    mcq("Which device is smarter than a hub because it sends data only where needed?", ["Switch", "Speaker", "Modem", "Projector"], 0, "Switch."),
    mcq("Which topology connects nodes in a circle?", ["Ring", "Star", "Bus", "Tree"], 0, "In a ring, data passes from node to node around the circle."),
    mcq("Which topology is very reliable because nodes connect to many others?", ["Mesh", "Bus", "Ring", "Single"], 0, "If one link breaks in a mesh, data takes another path."),
    mcq("FTP is used for:", ["transferring files", "sending email", "drawing", "printing"], 0, "File Transfer Protocol."),
    mcq("A number that identifies a device on the internet is an:", ["IP address", "email address", "URL path", "MAC colour"], 0, "IP address."),
    mcq("Sketching an app's screens happens in which step?", ["Design", "Testing", "Maintenance", "Publishing"], 0, "Design."),
    tf("iOS apps are downloaded from the App Store.", true, "Apple's App Store."),
    tf("A protocol is the physical layout of a network.", false, "That is a topology; a protocol is a set of rules."),
  ],
};
