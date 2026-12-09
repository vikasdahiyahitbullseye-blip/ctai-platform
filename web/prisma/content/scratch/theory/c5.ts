import type { ScratchTheory } from "./types";

// Class 5 · Logic and Game Development
export const T5: Record<number, ScratchTheory> = {
  1: {
    ideas: [
      { h: "Input, process, output", body: [
        "Every program takes **input** (what goes in), does some **processing** (the work) and gives **output** (what comes out). A calculator takes numbers (input), adds them (process) and shows the result (output).",
        "In Scratch, inputs are **key presses**, **mouse clicks** and **typed answers**. Processing is done by **Operators**, **Control** and **Variables** blocks. Outputs are **speech bubbles**, **movement**, **sounds** and **numbers on the stage**.",
      ] },
      { h: "Spotting them in a script", body: [
        "Read a script and label each block: which block **takes** something in, which **works** it out, and which **shows** the result?",
      ], blocks: "when flag clicked\nask [Give me a number] and wait\nsay (join [Double is ] ((answer) * (2))) for (2) seconds", caption: "Input: ask. Process: × 2. Output: say." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build **when green flag clicked** and **ask [Give me a number] and wait** (Sensing). This is the **input**." },
      { text: "From **Operators**, drag **( ) * ( )** and put **answer** in the first box and **2** in the second. This is the **process**." },
      { text: "Put the multiplication inside **join [Double is ] ( )**, and the join inside **say for 2 seconds**. This is the **output**." },
      { text: "Run it with different numbers. Then change the process to **add 10**.", blocks: "when flag clicked\nask [Give me a number] and wait\nsay (join [Plus ten is ] ((answer) + (10))) for (2) seconds" },
      { text: "Write the input, process and output of your program in a table, then **💾 Save**." },
    ],
    palette: [
      { block: "ask [Give me a number] and wait", use: "Input: what the user types." },
      { block: "(answer)", use: "The input value." },
      { block: "((answer) * (2))", use: "Process: a calculation." },
      { block: "say [Hello!] for (2) seconds", use: "Output: shows the result." },
    ],
    mistakes: [
      ["The result is wrong when letters are typed.", "Scratch treats words as 0 in maths. Ask the user to type a number."],
      ["The say block shows the sum but no label.", "Use **join** to put words before the number."],
    ],
  },
  2: {
    ideas: [
      { h: "A good algorithm", body: [
        "An **algorithm** is a list of steps that solves a problem. A good algorithm is **precise** (nothing to guess), **in the right order**, and it **ends**.",
        "“Move a bit” is not precise; “move 20 steps” is. “Walk to the door” before “stand up” is in the wrong order.",
      ] },
      { h: "From words to blocks", body: [
        "Write the algorithm in plain words first, one step per line. Then turn each line into one or more blocks. When the program does something odd, compare it with your algorithm line by line.",
      ], blocks: "when flag clicked\ngo to x: (0) y: (0)\npoint in direction (90)\nrepeat (5)\nmove (20) steps\nend\nsay [Done!] for (2) seconds", caption: "Start in the middle, face right, walk 5 times, say done." },
    ],
    steps: [
      { text: "On paper, write the algorithm: 1. Start in the middle. 2. Face right. 3. Walk 20 steps, 5 times. 4. Say “Done!”." },
      { text: "Open the Scratch Lab. Turn line 1 into **go to x: (0) y: (0)** and line 2 into **point in direction (90)**." },
      { text: "Turn line 3 into **repeat (5)** with **move (20) steps** inside. Turn line 4 into **say [Done!] for (2) seconds**." },
      { text: "Run it. Then swap two lines on paper and in blocks (for example, say before walk). Does it still make sense?" },
      { text: "Write and build an algorithm for a catch-the-ball game's start.", blocks: "when flag clicked\nset [score v] to (0)\ngo to x: (0) y: (-150)\nsay [Catch the ball!] for (2) seconds" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "go to x: (0) y: (0)", use: "A precise starting place." },
      { block: "point in direction (90)", use: "A precise starting direction." },
      { block: "repeat (5)\nend", use: "Says exactly how many times." },
    ],
    mistakes: [
      ["The program does something different each time.", "Your algorithm is missing a starting step. Set the position and direction first."],
      ["You cannot tell which block matches which step.", "Right-click the coding area, choose **Add Comment**, and write the step number on the blocks."],
    ],
  },
  3: {
    ideas: [
      { h: "Flowchart shapes", body: [
        "A **flowchart** draws an algorithm. An **oval** is Start or End. A **rectangle** is a process step (do something). A **parallelogram** is input or output (ask, show). A **diamond** is a decision with a yes/no question.",
        "Arrows show which step comes next. A diamond has **two** arrows out: one for **Yes** and one for **No**.",
      ] },
      { h: "Flowcharts and Scratch blocks", body: [
        "Each flowchart shape has a matching block: the oval Start is **when green flag clicked**; a parallelogram is **ask** or **say**; a rectangle is a Motion or Variables block; a diamond is **if < > then else**.",
      ], blocks: "when flag clicked\nask [What is 2 + 2?] and wait\nif <(answer) = [4]> then\nsay [Yes!] for (2) seconds\nelse\nsay [Try again] for (2) seconds\nend", caption: "Start → ask (input) → decision → say (output) → end." },
    ],
    steps: [
      { text: "Draw the flowchart on paper: Start → *Ask “What is 2 + 2?”* → diamond *Answer = 4?* → Yes: *Say “Yes!”* / No: *Say “Try again”* → End." },
      { text: "Open the Scratch Lab. Turn **Start** into **when green flag clicked** and the first parallelogram into **ask and wait**." },
      { text: "Turn the diamond into **if < > then else** (Control) with **(answer) = (4)** (Operators) in its hole." },
      { text: "Put the Yes output in the top part and the No output in the bottom part (after **else**)." },
      { text: "Check: does every arrow in your flowchart have a block? Add a loop arrow by repeating until correct.", blocks: "when flag clicked\nrepeat until <(answer) = [4]>\nask [What is 2 + 2?] and wait\nend\nsay [Yes!] for (2) seconds" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "when flag clicked", use: "Oval: Start." },
      { block: "ask [What is 2 + 2?] and wait", use: "Parallelogram: input." },
      { block: "if <> then\nelse\nend", use: "Diamond: a decision with Yes and No paths." },
      { block: "say [Yes!] for (2) seconds", use: "Parallelogram: output." },
    ],
    mistakes: [
      ["The No path does nothing.", "Put the No blocks after **else** inside the same if block."],
      ["The flowchart and the program do not match.", "Go through the flowchart with your finger and point to the block for each shape."],
    ],
  },
  4: {
    ideas: [
      { h: "A variable is a labelled box", body: [
        "A **variable** is a named place in the computer's memory that stores a value, like a box with a label. A game keeps the **score** in a variable called *score*.",
        "The value can **change** while the program runs. That is why it is called a variable (it can vary).",
      ] },
      { h: "Variables in Scratch", body: [
        "Make a variable with the **Make a Variable** button in the **Variables** category. Its reporter **(score)** gives its value. **set [score] to (0)** puts a value in the box.",
        "The tick box next to a variable shows it on the stage as a **monitor**, so the player can see it.",
      ], blocks: "when flag clicked\nset [score v] to (0)\nshow variable [score v]\nsay (join [My score is ] (score)) for (2) seconds", caption: "Make the score 0, show it and say it." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Click the dark orange **Variables** circle, then **Make a Variable**." },
      { text: "Type the name **score**, keep **For all sprites**, and click **OK**. New blocks appear, and a **score** monitor shows on the stage." },
      { text: "Build **when green flag clicked** and **set [score v] to (0)**." },
      { text: "Add **say (join [My score is ] (score)) for (2) seconds**. Drag the round **(score)** reporter into the join." },
      { text: "Make a second variable, **player name**, and store the user's name in it.", blocks: "when flag clicked\nask [What is your name?] and wait\nset [player name v] to (answer)\nsay (join [Good luck, ] (player name)) for (2) seconds" },
      { text: "Right-click the monitor on the stage and try **large readout**. **💾 Save**." },
    ],
    palette: [
      { block: "set [score v] to (0)", use: "Puts a value in the variable." },
      { block: "(score)", use: "Gives the value stored in the variable." },
      { block: "show variable [score v]", use: "Shows the monitor on the stage." },
      { block: "hide variable [score v]", use: "Hides the monitor." },
    ],
    mistakes: [
      ["The score keeps the old number from the last game.", "Start the green-flag script with **set [score v] to (0)**."],
      ["The sprite says the word “score”.", "Use the round **(score)** reporter, not the word typed in a box."],
    ],
  },
  5: {
    ideas: [
      { h: "Set or change?", body: [
        "**set [score] to (0)** **replaces** the value: whatever was in the box is thrown away. **change [score] by (1)** **adds** to the value already there: 4 becomes 5.",
        "Use **set** at the start (to reset) and **change** during the game (to add points or take away lives).",
      ] },
      { h: "Showing and hiding", body: [
        "**show variable** and **hide variable** turn the monitor on and off, for example to hide the score on the title screen and show it when the game starts.",
        "**change [lives] by (-1)** takes one away.",
      ], blocks: "when flag clicked\nset [score v] to (0)\n\nwhen this sprite clicked\nchange [score v] by (1)\ngo to (random position v)", caption: "Click the sprite to score; it jumps to a new place." },
    ],
    steps: [
      { text: "Open the Scratch Lab and make a variable **score** (Variables → Make a Variable)." },
      { text: "Build the reset script: **when green flag clicked**, **set [score v] to (0)**." },
      { text: "Build the scoring script: **when this sprite clicked**, **change [score v] by (1)**, **go to (random position v)**." },
      { text: "Click the sprite a few times, then the green flag. Watch the score go back to 0." },
      { text: "Add **lives**: start at 3 and lose one when the player clicks the stage by mistake. (Click the **Stage** panel to build this script there.)", blocks: "when stage clicked\nchange [lives v] by (-1)" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "set [score v] to (0)", use: "Resets the value." },
      { block: "change [score v] by (1)", use: "Adds to the value (use -1 to take away)." },
      { block: "go to (random position v)", use: "Jumps to a random place." },
      { block: "when stage clicked", use: "Runs when the stage (not a sprite) is clicked." },
    ],
    mistakes: [
      ["The score is always 1.", "You used **set to 1** instead of **change by 1** in the click script."],
      ["The score goes up by 2 each click.", "Two scripts change it. Look for a copy of the click script."],
    ],
  },
  6: {
    ideas: [
      { h: "Arithmetic operators", body: [
        "The green **Operators** blocks do maths: **+** (add), **−** (subtract), **×** (written **\\*** in Scratch), and **÷** (written **/**). They are round **reporters**: they give back a number that you put into another block.",
        "Operators can go inside each other. **((a) + (b)) * (2)** first adds a and b, then doubles the result: the inner block is worked out first, like brackets in maths.",
      ] },
      { h: "Storing results", body: [
        "To keep a result, put it in a variable: **set [total] to ((a) + (b))**. Then you can use **total** later without working it out again.",
      ], blocks: "when flag clicked\nask [First number?] and wait\nset [a v] to (answer)\nask [Second number?] and wait\nset [b v] to (answer)\nsay (join [Sum: ] ((a) + (b))) for (2) seconds", caption: "A two-number calculator." },
    ],
    steps: [
      { text: "Open the Scratch Lab and make two variables, **a** and **b**." },
      { text: "Ask for the first number and **set [a v] to (answer)**. Ask for the second number and **set [b v] to (answer)**. (Save each answer before asking again.)" },
      { text: "From **Operators**, drag **( ) + ( )** and put **(a)** and **(b)** in it. Say it with a join." },
      { text: "Add the other three operations.", blocks: "when flag clicked\nask [First number?] and wait\nset [a v] to (answer)\nask [Second number?] and wait\nset [b v] to (answer)\nsay (join [Difference: ] ((a) - (b))) for (2) seconds\nsay (join [Product: ] ((a) * (b))) for (2) seconds\nsay (join [Quotient: ] ((a) / (b))) for (2) seconds" },
      { text: "Test with 12 and 4, then with 7 and 2 (division can give a decimal: 3.5). **💾 Save**." },
    ],
    palette: [
      { block: "((a) + (b))", use: "Adds." },
      { block: "((a) - (b))", use: "Subtracts." },
      { block: "((a) * (b))", use: "Multiplies." },
      { block: "((a) / (b))", use: "Divides." },
    ],
    mistakes: [
      ["The second answer replaced the first number.", "Store each answer in its own variable straight after each ask."],
      ["“1” and “2” give “12”.", "You used **join** instead of **+**. Join sticks text together; + adds numbers."],
    ],
  },
  7: {
    ideas: [
      { h: "Comparing values", body: [
        "**Comparison operators** answer true/false questions: **(score) > (9)** (greater than), **(score) < (10)** (less than) and **(score) = (10)** (equal to). They are hexagon blocks, so they fit into **if**, **wait until** and **repeat until**.",
        "To check “10 or more”, use **(score) > (9)**, because Scratch has no ≥ block.",
      ] },
      { h: "Waiting for a target", body: [
        "**wait until < >** pauses a script until the condition becomes true. It is a simple way to react when the score reaches a target.",
      ], blocks: "when flag clicked\nwait until <(score) > (9)>\nsay [You reached 10 points! You win!] for (2) seconds", caption: "Waits until the score is 10 or more." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make a **score** variable and a click-to-score script (from the last chapter)." },
      { text: "Build a second green-flag script: **wait until < >** (Control) with **( ) > (50)** (Operators) inside." },
      { text: "Put **(score)** in the left box and **9** in the right. Under it, add the win message." },
      { text: "Test it by clicking the sprite 10 times." },
      { text: "Give different messages for different score bands.", blocks: "when this sprite clicked\nif <(score) < (5)> then\nsay [Keep going!] for (1) seconds\nend\nif <(score) = (5)> then\nsay [Halfway there!] for (1) seconds\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "<(score) > (9)>", use: "True if the left side is bigger." },
      { block: "<(score) < (10)>", use: "True if the left side is smaller." },
      { block: "<(score) = (10)>", use: "True if both are equal." },
      { block: "wait until <>", use: "Waits until a condition is true." },
    ],
    mistakes: [
      ["The win message comes at 11 points instead of 10.", "**(score) > (10)** needs 11. Use **> 9** or **= 10**."],
      ["The message never appears.", "The score is checked only once. Use **wait until** or a check inside **forever**."],
    ],
  },
  8: {
    ideas: [
      { h: "AND, OR, NOT", body: [
        "**Logical operators** join conditions. **< > and < >** is true only when **both** sides are true. **< > or < >** is true when **at least one** side is true. **not < >** turns true into false and false into true.",
        "Example: you win if the score is more than 9 **and** the time is under 30 seconds.",
      ] },
      { h: "Truth tables", body: [
        "A truth table lists every combination. For **and**: true and true → true; true and false → false; false and true → false; false and false → false. For **or**, only false or false is false.",
      ], blocks: "when flag clicked\nreset timer\nforever\nif <<(score) > (9)> and <(timer) < (30)>> then\nsay [Winner!] for (2) seconds\nstop [all v]\nend\nend", caption: "Both conditions must be true to win." },
    ],
    steps: [
      { text: "Open the Scratch Lab with a score game from the earlier chapters." },
      { text: "From **Operators**, drag **< > and < >** into an **if** hole." },
      { text: "Put **(score) > (9)** in the left hole and **(timer) < (30)** in the right hole. **timer** is in Sensing; add **reset timer** at the start." },
      { text: "Inside the if, add the win message and **stop [all v]**. Put it all in a **forever** loop." },
      { text: "Try **or** and **not**.", blocks: "when flag clicked\nforever\nif <<touching (edge v)?> or <(lives) < (1)>> then\nsay [Game over] for (2) seconds\nstop [all v]\nend\nif <not <touching (Ground v)?>> then\nchange y by (-3)\nend\nend" },
      { text: "Write a small truth table for your win rule and test each row. **💾 Save**." },
    ],
    palette: [
      { block: "<<> and <>>", use: "True only if both are true." },
      { block: "<<> or <>>", use: "True if at least one is true." },
      { block: "<not <>>", use: "The opposite." },
      { block: "(timer)", use: "Seconds since the timer was reset." },
      { block: "reset timer", use: "Starts timing from 0." },
    ],
    mistakes: [
      ["The winner message appears too easily.", "You used **or** where you meant **and**."],
      ["The timer is already big when the game starts.", "Add **reset timer** at the start of the green-flag script."],
    ],
  },
  9: {
    ideas: [
      { h: "Two-way decisions", body: [
        "**if < > then … else …** chooses one of **two** paths. If the condition is true, the top part runs; otherwise the **else** part runs. Exactly one of them runs, never both and never neither.",
        "Use it when there are two possible results: correct or wrong, win or lose, day or night.",
      ] },
      { h: "Branching with a score", body: [
        "Each branch can do several things: change the score, say a message and play a sound.",
      ], blocks: "when flag clicked\nset [score v] to (0)\nask [What is 6 × 7?] and wait\nif <(answer) = [42]> then\nchange [score v] by (1)\nsay [Correct!] for (2) seconds\nelse\nsay [Not quite. It is 42.] for (2) seconds\nend", caption: "One question, two possible results." },
    ],
    steps: [
      { text: "Open the Scratch Lab and make a **score** variable." },
      { text: "Ask **What is 6 × 7?** and drag **if < > then else** (Control) under it." },
      { text: "Put **(answer) = [42]** in the hole. In the top part add **change [score v] by (1)** and **Correct!**; in the else part add the correct answer." },
      { text: "Test both paths. Then add a second question below the first if-else block." },
      { text: "Use if-else in a forever loop to show day or night.", blocks: "when flag clicked\nforever\nif <(mouse y) > (0)> then\nswitch backdrop to [Blue Sky v]\nelse\nswitch backdrop to [Stars v]\nend\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "if <> then\nelse\nend", use: "Runs one of two paths." },
      { block: "<(answer) = [42]>", use: "The condition that decides." },
    ],
    mistakes: [
      ["Both messages are said.", "One say is below the whole if-else block, so it always runs. Move it into a branch."],
      ["The wrong branch runs.", "The two branches are swapped. True goes in the top part, false after **else**."],
    ],
  },
  10: {
    ideas: [
      { h: "Decisions inside decisions", body: [
        "A **nested condition** is an if inside another if. It gives **three or more** paths. For grades: if marks > 89 → A; else, if marks > 69 → B; else → C.",
        "Check the **biggest** band first. Once a band matches, the others are skipped.",
      ] },
      { h: "Reading nested blocks", body: [
        "Follow the shape: the inner if-else sits inside the else of the outer one. Indenting your plan on paper the same way helps.",
      ], blocks: "when flag clicked\nask [Your marks out of 100?] and wait\nif <(answer) > (89)> then\nsay [Grade A] for (2) seconds\nelse\nif <(answer) > (69)> then\nsay [Grade B] for (2) seconds\nelse\nsay [Grade C] for (2) seconds\nend\nend", caption: "Three grades with one if-else inside another." },
    ],
    steps: [
      { text: "Write the rule as a table: 90–100 → A, 70–89 → B, 0–69 → C." },
      { text: "Open the Scratch Lab. Ask for the marks and add **if < > then else** with **(answer) > (89)**." },
      { text: "Put **Grade A** in the top part. Drag a **second if-else** into the **else** part of the first." },
      { text: "In the inner one, test **(answer) > (69)**; put Grade B on top and Grade C after else." },
      { text: "Test the edge values: 90, 89, 70, 69. Then add a fourth band.", blocks: "when flag clicked\nask [Your marks out of 100?] and wait\nif <(answer) > (89)> then\nsay [Grade A] for (2) seconds\nelse\nif <(answer) > (69)> then\nsay [Grade B] for (2) seconds\nelse\nif <(answer) > (49)> then\nsay [Grade C] for (2) seconds\nelse\nsay [Grade D] for (2) seconds\nend\nend\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "if <> then\nelse\nend", use: "Put another if-else inside the else to add paths." },
      { block: "<(answer) > (89)>", use: "The test for each band." },
    ],
    mistakes: [
      ["Everyone gets Grade B, even with 95.", "The smaller band is tested first. Test from the biggest band down."],
      ["89 gives Grade A.", "**> 89** means 90 or more. Check the edge numbers."],
    ],
  },
  11: {
    ideas: [
      { h: "Loops that keep checking", body: [
        "Put an **if** inside a loop to check something again and again while the sprite moves. Each time round the loop, the sprite moves a little and checks the condition.",
        "**repeat until < >** keeps going **until** a condition becomes true, then stops and goes on below. It is useful for “walk until you reach the edge”.",
      ] },
      { h: "Obstacles", body: [
        "To avoid an obstacle, check **touching (Rock)?** inside the loop and jump over it, turn away or lose a life.",
      ], blocks: "when flag clicked\ngo to x: (-200) y: (0)\nrepeat until <touching (edge v)?>\nmove (5) steps\nif <touching (Rock v)?> then\nchange y by (40)\nend\nend\nsay [I made it!] for (2) seconds", caption: "Walk to the edge, hopping over the rock." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Add a **Rocks** sprite in the middle of the stage and name it **Rock**." },
      { text: "For the cat, build **go to x: (-200) y: (0)** and **repeat until < >** with **touching (edge v)?** inside." },
      { text: "Inside the loop, add **move (5) steps** and an **if touching (Rock v)?** with **change y by (40)**." },
      { text: "After the loop, add **I made it!**. Run it and move the rock to test." },
      { text: "Make it a game: the player jumps with the space key, and touching the rock ends the game.", blocks: "when flag clicked\nforever\nif <key (space v) pressed?> then\nchange y by (60)\nwait (0.4) seconds\nchange y by (-60)\nend\nif <touching (Rock v)?> then\nsay [Ouch! Game over.] for (2) seconds\nstop [all v]\nend\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "repeat until <>\nend", use: "Repeats until the condition is true." },
      { block: "forever\nend", use: "Keeps checking for the whole game." },
      { block: "if <> then\nend", use: "Checks inside the loop." },
      { block: "<touching (Rock v)?>", use: "Notices the obstacle." },
    ],
    mistakes: [
      ["The sprite never stops.", "The condition never becomes true. Check that the sprite can really reach the edge."],
      ["The touch is missed.", "The if is outside the loop. Put it inside so it is checked every step."],
    ],
  },
  12: {
    ideas: [
      { h: "Clones are copies", body: [
        "A **clone** is a copy of a sprite made while the program runs. Clones let you have many raindrops, stars or enemies without adding many sprites.",
        "Three Control blocks work together: **create clone of (myself)** makes a copy; **when I start as a clone** tells each new copy what to do; **delete this clone** removes it when it is finished.",
      ] },
      { h: "The parent and the clones", body: [
        "The original sprite is often **hidden** and only makes clones. Each clone starts with the parent's position, costume and size, then runs its own **when I start as a clone** script. Scratch allows up to 300 clones at a time, so delete clones you no longer need.",
      ], blocks: "when flag clicked\nhide\nforever\ncreate clone of (myself v)\nwait (0.5) seconds\nend\n\nwhen I start as a clone\ngo to x: (pick random (-220) to (220)) y: (170)\nshow\nrepeat until <(y position) < (-170)>\nchange y by (-5)\nend\ndelete this clone", caption: "A new falling drop every half second." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Add a small sprite such as **Ball** or draw a raindrop with **Paint**." },
      { text: "Build the parent script: **when green flag clicked**, **hide**, then **forever** with **create clone of (myself v)** and **wait (0.5) seconds** inside." },
      { text: "Build the clone script: **when I start as a clone**, go to a random x at the top (**pick random** is in Operators), **show**." },
      { text: "Add **repeat until <(y position) < (-170)>** with **change y by (-5)** inside, then **delete this clone** after the loop." },
      { text: "Run it. Then let the player catch drops with a basket sprite.", blocks: "when I start as a clone\nshow\nforever\nchange y by (-4)\nif <touching (Bowl v)?> then\nchange [score v] by (1)\ndelete this clone\nend\nif <(y position) < (-170)> then\ndelete this clone\nend\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "create clone of (myself v)", use: "Makes a copy of the sprite." },
      { block: "when I start as a clone", use: "What each new copy does." },
      { block: "delete this clone", use: "Removes the copy." },
      { block: "(pick random (1) to (10))", use: "A random number, for random places." },
    ],
    mistakes: [
      ["No clones appear.", "The parent is hidden and clones start hidden too. Add **show** to the clone script."],
      ["The program slows down after a while.", "Clones are never deleted. Add **delete this clone** when each one is finished."],
    ],
  },
  13: {
    ideas: [
      { h: "Design before you build", body: [
        "Every game has an **objective** (what the player tries to do), **rules** (what is allowed and what happens), **controls** (keys or mouse), a **score** or progress, **feedback** (sounds, messages) and an **end** (win or lose).",
        "Writing these down first saves time: you know which sprites, variables and scripts you need before you start.",
      ] },
      { h: "From design to Scratch parts", body: [
        "Each part of the design becomes something in Scratch: characters → **sprites**; score and lives → **variables**; controls → **key events** or **sensing**; rules → **if** blocks; win/lose → **stop** or a **broadcast**; levels → **backdrops**.",
      ], blocks: "when flag clicked\nset [score v] to (0)\nset [lives v] to (3)\nswitch backdrop to [Start v]\nsay [Catch the apples! Use the arrow keys.] for (3) seconds", caption: "The start of a game: rules, score and lives." },
    ],
    steps: [
      { text: "Fill in a design sheet: game name, objective, rules, controls, score, win condition, lose condition." },
      { text: "Sketch the screen: where the player, the objects and the score are." },
      { text: "Open the Scratch Lab. Add the sprites and backdrops from your sketch, and make the variables (**score**, **lives**)." },
      { text: "Right-click the coding area and use **Add Comment** to write each rule next to where its script will go." },
      { text: "Build the start script with the instructions, as above. Then build one rule at a time and test it.", blocks: "when flag clicked\nwait until <(lives) < (1)>\nsay [Game over!] for (2) seconds\nstop [all v]" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "set [score v] to (0)", use: "Score from the design." },
      { block: "switch backdrop to [Start v]", use: "A start screen." },
      { block: "wait until <>", use: "Waits for the win or lose condition." },
      { block: "stop [all v]", use: "Ends the game." },
    ],
    mistakes: [
      ["The game has no clear end.", "Write a win and a lose condition in the design and build both."],
      ["Players do not know the controls.", "Show instructions on the start screen."],
    ],
  },
  14: {
    ideas: [
      { h: "Putting it all together", body: [
        "A complete game combines **events** (start, keys), **movement**, **loops** (keep the game going), **conditions** (touches, rules), **variables** (score, lives) and **clones** (many objects).",
        "Build in small pieces: make one part work, test it, then add the next. A game that works with two features is better than a broken one with ten.",
      ] },
      { h: "Win and lose", body: [
        "The game should end clearly. **wait until** the score reaches the target **or** the lives run out, then show the right message.",
      ], blocks: "when flag clicked\nset [score v] to (0)\nset [lives v] to (3)\nwait until <<(score) = (10)> or <(lives) = (0)>>\nif <(score) = (10)> then\nsay [You win!] for (2) seconds\nelse\nsay [Game over] for (2) seconds\nend\nstop [all v]", caption: "One script that decides how the game ends." },
    ],
    steps: [
      { text: "Open the design sheet from the last chapter. Open the Scratch Lab." },
      { text: "Build the player controls and test them." },
      { text: "Add the objects (with clones if there are many), the scoring and the lives. Test after each one." },
      { text: "Add the end script above, and sounds for scoring and losing a life.", blocks: "when I start as a clone\nforever\nchange y by (-4)\nif <touching (Player v)?> then\nchange [score v] by (1)\nstart sound [Pop v]\ndelete this clone\nend\nend" },
      { text: "Ask a friend to play without help. Write down what confused them and fix it." },
      { text: "Add instructions on the start screen, **💾 Save**, and use **📤 Save and hand in** if your teacher set it as homework." },
    ],
    palette: [
      { block: "when flag clicked", use: "Starts and resets the game." },
      { block: "create clone of (myself v)", use: "Many objects." },
      { block: "change [score v] by (1)", use: "Scoring." },
      { block: "<<> or <>>", use: "Ends on a win or a loss." },
      { block: "stop [all v]", use: "Stops the game." },
    ],
    mistakes: [
      ["Something worked before and now it does not.", "Right-click the coding area and choose **Undo** (or press Ctrl+Z) to take back your last change, then test again."],
      ["The game does not reset when restarted.", "Set every variable, position, costume and backdrop at the start."],
    ],
  },
};
