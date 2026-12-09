import type { ScratchTheory } from "./types";

// Class 7 · Advanced Scratch Projects
export const T7: Record<number, ScratchTheory> = {
  1: {
    ideas: [
      { h: "Algorithms that work on data", body: [
        "An **algorithm** is a set of steps that solves a problem. Two famous jobs are **searching** (is a value in the data, and where?) and **sorting** (putting data in order).",
        "**Linear search** checks items one by one from item 1 until it finds the value or reaches the end. It is simple and works on any list, sorted or not.",
      ] },
      { h: "Finding the largest", body: [
        "To find the largest value, keep a variable **biggest**. Start it as item 1, then look at every item; whenever an item is bigger, it becomes the new biggest. The same pattern finds the smallest.",
      ], blocks: "when flag clicked\nset [biggest v] to (item (1) of [marks v])\nset [i v] to (2)\nrepeat until <(i) > (length of [marks v])>\nif <(item (i) of [marks v]) > (biggest)> then\nset [biggest v] to (item (i) of [marks v])\nend\nchange [i v] by (1)\nend\nsay (join [Top mark: ] (biggest)) for (2) seconds", caption: "A counter i walks through the list." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make a list **marks** and click the **+** at the bottom of the list on the stage to type 6 numbers." },
      { text: "Make variables **i** (the position) and **biggest**." },
      { text: "Build the find-the-largest script above. Before running, find the answer yourself, then check." },
      { text: "Build a linear search that counts the steps it takes.", blocks: "when [s v] key pressed\nask [Search for which mark?] and wait\nset [i v] to (1)\nrepeat until <<(i) > (length of [marks v])> or <(item (i) of [marks v]) = (answer)>>\nchange [i v] by (1)\nend\nif <(i) > (length of [marks v])> then\nsay [Not found.] for (2) seconds\nelse\nsay (join [Found at item ] (i)) for (2) seconds\nend" },
      { text: "Try searching for the first item, the last item and a missing one. Which takes the most steps?" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "repeat until <(i) > (length of [marks v])>", use: "Walks through every item." },
      { block: "(item (i) of [marks v])", use: "The item at position i." },
      { block: "change [i v] by (1)", use: "Moves to the next item." },
    ],
    mistakes: [
      ["The loop never ends.", "**change [i v] by (1)** is missing or outside the loop."],
      ["The search says found at item 7 for a missing value.", "Check for i > length after the loop before saying it was found."],
    ],
  },
  2: {
    ideas: [
      { h: "Variables that work together", body: [
        "Bigger programs use variables in different roles: a **counter** (counts things), a **total** (adds values up), a **flag** (yes/no, like *game over*), a **best** (the highest so far) and **derived** values worked out from others (average = total / count).",
        "Name variables by their role so scripts are easy to read.",
      ] },
      { h: "Working out an average", body: [
        "To average many values, add each one to **total** and add 1 to **count**. At the end, average = total / count. **round** turns long decimals into whole numbers.",
      ], blocks: "when flag clicked\nset [total v] to (0)\nset [count v] to (0)\nrepeat (5)\nask [Enter a score:] and wait\nchange [total v] by (answer)\nchange [count v] by (1)\nend\nset [average v] to ((total) / (count))\nsay (join [Average: ] (round (average))) for (2) seconds", caption: "Total, count and average working together." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make **total**, **count** and **average**, all **For all sprites**." },
      { text: "Build the average script above and test it with scores you can average in your head." },
      { text: "Make a **best** variable and keep the highest score too.", blocks: "when flag clicked\nset [best v] to (0)\nrepeat (5)\nask [Enter a score:] and wait\nif <(answer) > (best)> then\nset [best v] to (answer)\nend\nend\nsay (join [Best: ] (best)) for (2) seconds" },
      { text: "Make a flag variable **game over** that is 0 while playing and 1 at the end." },
      { text: "Show the variables on the stage while testing; right-click a monitor to change it to **large readout**." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "change [total v] by (answer)", use: "Adds to a total." },
      { block: "((total) / (count))", use: "Works out an average." },
      { block: "(round (average))", use: "Rounds to a whole number." },
      { block: "set [game over v] to (1)", use: "A flag: yes or no." },
    ],
    mistakes: [
      ["The average is too big the second time.", "Reset total and count to 0 at the start."],
      ["The average shows as NaN or Infinity.", "count is 0, so you divided by zero. Check that count changes."],
    ],
  },
  3: {
    ideas: [
      { h: "Lists as data tables", body: [
        "Lists can hold real data, such as daily temperatures or survey answers. With a loop you can **total**, **count** and **filter** the data: for example, count how many days were above 30°.",
        "Filtering means copying only the items that match a rule into a new list.",
      ] },
      { h: "Summarising data", body: [
        "A summary turns many values into a few useful ones: total, average, highest, lowest, how many match. These are the same patterns as before, but inside a loop over the list.",
      ], blocks: "when flag clicked\ndelete all of [hot days v]\nset [i v] to (1)\nrepeat (length of [temps v])\nif <(item (i) of [temps v]) > (30)> then\nadd (item (i) of [temps v]) to [hot days v]\nend\nchange [i v] by (1)\nend\nsay (join (length of [hot days v]) [ hot days]) for (2) seconds", caption: "Filter: copy the hot days into another list." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make lists **temps** and **hot days**." },
      { text: "Type 7 temperatures into **temps** using the **+** under the list on the stage (or **import** a .txt file by right-clicking the list)." },
      { text: "Build the filter script above. Check the **hot days** list against your own count." },
      { text: "Add up the list and work out the average.", blocks: "when [a v] key pressed\nset [total v] to (0)\nset [i v] to (1)\nrepeat (length of [temps v])\nchange [total v] by (item (i) of [temps v])\nchange [i v] by (1)\nend\nsay (join [Average: ] ((total) / (length of [temps v]))) for (2) seconds" },
      { text: "Collect survey answers into a list with **ask** and count how many said “yes”." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "repeat (length of [temps v])", use: "Loops once per item." },
      { block: "add (answer) to [hot days v]", use: "Builds a filtered list." },
      { block: "change [total v] by (item (i) of [temps v])", use: "Adds up the data." },
    ],
    mistakes: [
      ["Only the first item is ever checked.", "**change [i v] by (1)** must be inside the loop."],
      ["The filtered list keeps old items.", "Start with **delete all of** the filtered list."],
    ],
  },
  4: {
    ideas: [
      { h: "Clones with identities", body: [
        "Each clone can have its own **local** variables, such as **id** or **type**. Set them just before creating the clone; the clone gets a copy of their values at that moment.",
        "This lets one sprite make different kinds of objects: red enemies and blue enemies, slow ones and fast ones.",
      ] },
      { h: "Controlling clones with messages", body: [
        "A broadcast reaches **every** clone. Each clone can check its own variables to decide whether to react, so you can say “all type-2 clones, jump!”.",
      ], blocks: "when flag clicked\nhide\nset [id v] to (0)\nrepeat (6)\nchange [id v] by (1)\ncreate clone of (myself v)\nend\n\nwhen I start as a clone\ngo to x: (((id) * (70)) - (245)) y: (0)\nshow\nsay (id)", caption: "Six clones, each with its own id (id is For this sprite only)." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make **id** and **type** with **For this sprite only**." },
      { text: "Build the parent script above and run it: clones line up, each saying its own id." },
      { text: "Give each clone a type: odd ids are type 1, even ids are type 2. Change costume by type.", blocks: "when I start as a clone\nif <((id) mod (2)) = (0)> then\nset [type v] to (2)\nswitch costume to (costume2 v)\nelse\nset [type v] to (1)\nend" },
      { text: "Make only one type react to a message.", blocks: "when I receive [jump v]\nif <(type) = (2)> then\nchange y by (50)\nwait (0.5) seconds\nchange y by (-50)\nend" },
      { text: "Add **when [j v] key pressed → broadcast [jump v]** and test." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "set [id v] to (0)", use: "A local variable each clone keeps." },
      { block: "((id) mod (2))", use: "Odd or even." },
      { block: "when I receive [jump v]", use: "Every clone hears it." },
      { block: "delete this clone", use: "Removes one clone." },
    ],
    mistakes: [
      ["Every clone has the same id.", "id must be **For this sprite only**, and changed **before** each create clone."],
      ["The parent also reacts to messages.", "Give the parent id 0 and check id > 0, or keep the parent hidden and off to the side."],
    ],
  },
  5: {
    ideas: [
      { h: "Custom blocks with several inputs", body: [
        "A custom block can take several inputs: numbers, text, or a **boolean** (a true/false input). **draw polygon (sides) (size)** can draw any shape.",
        "Inputs make one block useful in many places, like a function in other languages.",
      ] },
      { h: "Run without screen refresh", body: [
        "When making the block, tick **Run without screen refresh**. Scratch then draws the whole shape in one go, very fast, instead of showing each step.",
      ], blocks: "define draw polygon (sides) (size)\npen down\nrepeat (sides)\nmove (size) steps\nturn right ((360) / (sides)) degrees\nend\npen up\n\nwhen flag clicked\nerase all\ndraw polygon (3) (100)\ndraw polygon (6) (60)", caption: "One block draws a triangle and a hexagon." },
    ],
    steps: [
      { text: "Open the Scratch Lab and add the **Pen** extension." },
      { text: "**My Blocks → Make a Block**. Type **draw polygon**, click **Add an input number or text** and name it **sides**, add another named **size**. Click **OK**." },
      { text: "Under the **define** hat, build the pen loop above, dragging **sides** and **size** from the define block." },
      { text: "Use the block with different inputs. Then edit it (right-click the define block → **Edit**) and tick **Run without screen refresh**." },
      { text: "Make another block with **Add an input boolean** named **big?** and use it in an if.", blocks: "define shape (sides) (size) <big?>\nif <big?> then\nset pen size to (5)\nelse\nset pen size to (1)\nend\npen down\nrepeat (sides)\nmove (size) steps\nturn right ((360) / (sides)) degrees\nend\npen up" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "define draw polygon (sides) (size)", use: "A block with two inputs." },
      { block: "turn right ((360) / (sides)) degrees", use: "The exterior angle of a polygon." },
      { block: "set pen size to (5)", use: "Pen thickness." },
    ],
    mistakes: [
      ["Changing the input does nothing.", "You typed a number inside the definition instead of dragging the input reporter."],
      ["The custom block is slow.", "Edit it and tick **Run without screen refresh**."],
    ],
  },
  6: {
    ideas: [
      { h: "Maths in Operators", body: [
        "Operators include **+ − × ÷**, **mod** (the remainder after division), **round**, and a menu block with **abs**, **sqrt**, **floor**, **ceiling** and more. Use them to make calculators and maths quizzes.",
        "**mod** is useful: (n) mod (2) = 0 means n is even; (n) mod (3) = 0 means n is in the 3 times table.",
      ] },
      { h: "Order of operations", body: [
        "Scratch works out the **innermost** block first, so the way you nest blocks is your brackets. ((2) + (3)) * (4) is 20, but (2) + ((3) * (4)) is 14.",
      ], blocks: "when flag clicked\nask [Enter a number:] and wait\nif <((answer) mod (2)) = (0)> then\nsay (join (answer) [ is even.]) for (2) seconds\nelse\nsay (join (answer) [ is odd.]) for (2) seconds\nend", caption: "mod tests for even and odd." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the even/odd checker above and try several numbers." },
      { text: "Make a square-root calculator with the **[abs v] of ( )** block; click the menu and choose **sqrt**.", blocks: "when [r v] key pressed\nask [Square root of?] and wait\nsay (join [Answer: ] (round ([sqrt v] of (answer)))) for (2) seconds" },
      { text: "Make a random maths quiz with two numbers and check the answer.", blocks: "when flag clicked\nset [a v] to (pick random (2) to (12))\nset [b v] to (pick random (2) to (12))\nask (join (join (a) [ × ]) (b)) and wait\nif <(answer) = ((a) * (b))> then\nsay [Correct!] for (2) seconds\nelse\nsay (join [It is ] ((a) * (b))) for (2) seconds\nend" },
      { text: "Test the order of operations: build both nestings above and compare." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "((answer) mod (2))", use: "The remainder after division." },
      { block: "([sqrt v] of (16))", use: "Square root and other functions." },
      { block: "(round (3.6))", use: "Nearest whole number." },
      { block: "((a) * (b))", use: "Multiplication." },
    ],
    mistakes: [
      ["The calculation gives the wrong answer.", "Check the nesting: the innermost block is worked out first."],
      ["The answer has many decimal places.", "Wrap it in **round**, or use floor/ceiling."],
    ],
  },
  7: {
    ideas: [
      { h: "Working with text", body: [
        "Text is called a **string**. Scratch has string blocks: **join** sticks strings together, **length of** counts the letters, **letter (1) of** picks out one letter, and **contains** checks for a smaller piece.",
        "Spaces count as letters too: the length of “hi you” is 6.",
      ] },
      { h: "Looping through letters", body: [
        "A loop with a counter can visit each letter in turn. This lets you reverse a word, count vowels or check a password.",
      ], blocks: "when flag clicked\nask [Type a word:] and wait\nset [reversed v] to []\nset [i v] to (length of (answer))\nrepeat (length of (answer))\nset [reversed v] to (join (reversed) (letter (i) of (answer)))\nchange [i v] by (-1)\nend\nsay (reversed) for (2) seconds", caption: "Reverse a word, last letter first." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make variables **i** and **reversed**." },
      { text: "Build the reverse script above. Try “scratch”. Then check whether a word is a palindrome (same reversed, like “level”)." },
      { text: "Count the vowels in a word.", blocks: "when [v v] key pressed\nask [Type a word:] and wait\nset [vowels v] to (0)\nset [i v] to (1)\nrepeat (length of (answer))\nif <[aeiou] contains (letter (i) of (answer))?> then\nchange [vowels v] by (1)\nend\nchange [i v] by (1)\nend\nsay (join [Vowels: ] (vowels)) for (2) seconds" },
      { text: "Check a password is at least 8 letters long.", blocks: "when [p v] key pressed\nask [Choose a password:] and wait\nif <(length of (answer)) < (8)> then\nsay [Too short!] for (2) seconds\nelse\nsay [Good length.] for (2) seconds\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "(join [hello ] [world])", use: "Sticks strings together." },
      { block: "(length of [apple])", use: "How many letters." },
      { block: "(letter (1) of [apple])", use: "One letter." },
      { block: "<[apple] contains [a]?>", use: "Is a piece in the string?" },
    ],
    mistakes: [
      ["The reversed word keeps growing each run.", "Set **reversed** to empty at the start."],
      ["Words run together: “HelloSam”.", "Put a space at the end of the first string in the join."],
    ],
  },
  8: {
    ideas: [
      { h: "Timers and counters", body: [
        "Scratch has a built-in **timer** in Sensing that counts seconds since it was last reset. Use it to measure reaction times or to end a game after a time limit.",
        "A **countdown** can also be made with your own variable: set it to 30, then **wait 1 second** and **change by -1** in a loop.",
      ] },
      { h: "Rounding the time", body: [
        "The timer shows decimals, like 2.347. To show tenths, use **round ((timer) * (10)) / (10)**.",
      ], blocks: "when flag clicked\nhide\nwait (pick random (2) to (5)) seconds\nshow\nreset timer\nwait until <mouse down?>\nsay (join [Reaction: ] ((round ((timer) * (100))) / (100))) for (3) seconds", caption: "A reaction-time tester." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the reaction tester above. Click the sprite as soon as it appears." },
      { text: "Tick the **timer** checkbox in Sensing to see it count on the stage." },
      { text: "Make a 30-second countdown that ends the game.", blocks: "when flag clicked\nset [time left v] to (30)\nrepeat until <(time left) = (0)>\nwait (1) seconds\nchange [time left v] by (-1)\nend\nsay [Time is up!] for (2) seconds\nstop [all v]" },
      { text: "Keep the best reaction time in a variable **best**, updating it only when a new time is lower." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "reset timer", use: "Sets the timer back to 0." },
      { block: "(timer)", use: "Seconds since reset." },
      { block: "change [time left v] by (-1)", use: "A countdown step." },
      { block: "wait until <mouse down?>", use: "Waits for a click." },
    ],
    mistakes: [
      ["The time is huge.", "You did not **reset timer** just before measuring."],
      ["The countdown goes below zero.", "Stop at 0 with **repeat until (time left) = 0**."],
    ],
  },
  9: {
    ideas: [
      { h: "Detecting collisions", body: [
        "A **collision** is when two things touch. Scratch can check **touching (sprite)?**, **touching color?** and **color is touching color?** (one colour on your sprite touching another).",
        "**distance to** gives how far away another sprite is, so you can react before things touch, like an enemy noticing you nearby.",
      ] },
      { h: "Responding to a collision", body: [
        "On a collision, a game might **bounce** the sprite back, take a **life**, play a **sound**, or move a coin to a new place. Add a short wait or move the object so one touch counts once.",
      ], blocks: "when flag clicked\nforever\nif <touching (Coin v)?> then\nchange [score v] by (1)\nstart sound (Coin v)\nbroadcast [move coin v]\nend\nif <(distance to (Enemy v)) < (100)> then\nsay [Danger!]\nelse\nsay []\nend\nend", caption: "Two kinds of collision check." },
    ],
    steps: [
      { text: "Open the Scratch Lab with a Player, a Coin and an Enemy sprite." },
      { text: "Build the script above in the Player. In the Coin, add **when I receive [move coin v] → go to random position**." },
      { text: "For walls, paint them in one colour and step back when touching.", blocks: "when flag clicked\nforever\nif <key (right arrow v) pressed?> then\nchange x by (4)\nif <touching color [#000000]?> then\nchange x by (-4)\nend\nend\nend" },
      { text: "Use **color is touching color?** to check only the player's feet touching the ground." },
      { text: "Test touching at different angles and speeds. **💾 Save**." },
    ],
    palette: [
      { block: "<touching (Coin v)?>", use: "Touching a sprite." },
      { block: "<touching color [#000000]?>", use: "Touching a colour." },
      { block: "<color [#ff0000] is touching [#000000]?>", use: "Part of you touching a colour." },
      { block: "(distance to (Enemy v))", use: "How far away a sprite is." },
    ],
    mistakes: [
      ["One touch gives many points.", "Move the coin away (or wait) right after scoring."],
      ["Fast sprites pass through walls.", "Move in smaller steps, or check after every step."],
    ],
  },
  10: {
    ideas: [
      { h: "Designing a better game", body: [
        "Good games are balanced: not too easy, not too hard. **Difficulty** can grow with levels (faster enemies, less time). **Scoring rules** reward skill, and **feedback** (sounds, effects, messages) tells the player what happened.",
        "A **game loop** repeats: read input, move things, check collisions, update score, draw.",
      ] },
      { h: "Power-ups and feedback", body: [
        "A power-up gives a short advantage, such as double speed for 5 seconds. Use a variable for the effect and a timer to end it.",
      ], blocks: "when I receive [power up v]\nset [speed v] to (10)\nset [color v] effect to (50)\nwait (5) seconds\nset [speed v] to (5)\nclear graphic effects", caption: "Double speed for 5 seconds, with a colour change as feedback." },
    ],
    steps: [
      { text: "Open the Scratch Lab with a game from earlier. Write down its game loop in five steps." },
      { text: "Make a **speed** variable and use **move (speed) steps** for the player." },
      { text: "Add a power-up sprite. When touched, it broadcasts **power up**, and the player runs the script above." },
      { text: "Make enemies faster each level.", blocks: "when I receive [next level v]\nset [enemy speed v] to ((enemy speed) + (1))" },
      { text: "Ask a friend to play and note what feels too hard or too easy. Change one number at a time." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "move (speed) steps", use: "Speed you can change." },
      { block: "set [color v] effect to (50)", use: "Visual feedback." },
      { block: "start sound (Pop v)", use: "Sound feedback." },
      { block: "clear graphic effects", use: "Ends the effect." },
    ],
    mistakes: [
      ["The power-up never ends.", "Set the variable back after the wait."],
      ["The game is impossible at level 3.", "Grow difficulty in small steps and test each level."],
    ],
  },
  11: {
    ideas: [
      { h: "A simulation is a model", body: [
        "A **simulation** imitates something real, like a ball falling or a population growing. It uses **rules** and **variables** that change step by step.",
        "Gravity can be modelled with a **speed** variable: each step, speed gets a little more negative (pulled down), and the y position changes by the speed.",
      ] },
      { h: "Changing the inputs", body: [
        "Change the inputs (gravity, bounce) and watch what happens. That is how scientists use simulations to test ideas.",
      ], blocks: "when flag clicked\ngo to x: (0) y: (150)\nset [speed y v] to (0)\nforever\nchange [speed y v] by (-1)\nchange y by (speed y)\nif <(y position) < (-150)> then\nset y to (-150)\nset [speed y v] to ((speed y) * (-0.8))\nend\nend", caption: "A bouncing ball with gravity; each bounce is lower." },
    ],
    steps: [
      { text: "Open the Scratch Lab with a **Ball** sprite. Make **speed y**." },
      { text: "Build the gravity script above and run it." },
      { text: "Change **-0.8** to **-0.5** and **-1**. What changes? Write it down." },
      { text: "Build a simple population model with a list of each year's numbers.", blocks: "when [g v] key pressed\ndelete all of [population v]\nset [rabbits v] to (10)\nrepeat (8)\nadd (rabbits) to [population v]\nset [rabbits v] to (round ((rabbits) * (1.5)))\nend" },
      { text: "Make a slider for gravity: right-click a variable monitor → **slider**." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "change [speed y v] by (-1)", use: "Gravity pulls down each step." },
      { block: "change y by (speed y)", use: "Moves by the current speed." },
      { block: "set [speed y v] to ((speed y) * (-0.8))", use: "Bounce with energy lost." },
    ],
    mistakes: [
      ["The ball falls through the floor.", "Set y back to the floor before reversing the speed."],
      ["The ball bounces forever at the same height.", "Multiply by a number between 0 and 1 (like 0.8) to lose energy."],
    ],
  },
  12: {
    ideas: [
      { h: "Apps that respond to the user", body: [
        "An interactive application could be a quiz, a calculator or a survey. It uses **input** (ask, clicks, keys), **processing** (calculations, decisions) and **output** (say, show, sound).",
        "Buttons are sprites that react to **when this sprite clicked**. A good app shows clear instructions and gives feedback for every action.",
      ] },
      { h: "Menus with buttons", body: [
        "Each button broadcasts a message for its job. The stage or another sprite responds to that message.",
      ], blocks: "when this sprite clicked\nchange [size v] effect by (10)\nwait (0.1) seconds\nclear graphic effects\nbroadcast [start quiz v]", caption: "A button with a little click feedback." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Plan the app: input, processing, output." },
      { text: "Make a **Button** sprite; paint text on it in the **Costumes** tab. Duplicate it for each menu option." },
      { text: "Give each button the script above with a different message." },
      { text: "Build the job for one message, such as a quiz from lists.", blocks: "when I receive [start quiz v]\nset [score v] to (0)\nset [i v] to (1)\nrepeat (length of [questions v])\nask (item (i) of [questions v]) and wait\nif <(answer) = (item (i) of [answers v])> then\nchange [score v] by (1)\nend\nchange [i v] by (1)\nend\nsay (join [Score: ] (score)) for (3) seconds" },
      { text: "Hide the buttons while the quiz runs and show them again after." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "when this sprite clicked", use: "A button press." },
      { block: "ask [What is your name?] and wait", use: "Text input." },
      { block: "broadcast [start quiz v]", use: "Starts a job." },
      { block: "(item (i) of [questions v])", use: "Questions from a list." },
    ],
    mistakes: [
      ["Buttons can be clicked during the quiz.", "Hide them while it runs."],
      ["Users do not know what to do.", "Add an instruction on the first screen."],
    ],
  },
  13: {
    ideas: [
      { h: "Systematic testing", body: [
        "Test with a **test plan**: list inputs, the expected result, and what actually happened. Include **normal** data (typical values), **boundary** data (edge values like 0 or exactly the pass mark) and **invalid** data (letters where a number is expected).",
        "Most bugs hide at the boundaries.",
      ] },
      { h: "Tracing", body: [
        "Tracing means following the program step by step and writing down each variable's value. Show the variables on the stage, and use **wait** or **say** blocks to slow things down so you can watch.",
      ], blocks: "when flag clicked\nask [Enter your mark (0-100):] and wait\nif <<(answer) < (0)> or <(answer) > (100)>> then\nsay [That is not a valid mark.] for (2) seconds\nelse\nif <(answer) > (39)> then\nsay [Pass] for (2) seconds\nelse\nsay [Fail] for (2) seconds\nend\nend", caption: "Test with 50 (normal), 40 and 39 (boundary), and 150 (invalid)." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the mark checker above." },
      { text: "Write a test plan with at least six tests: normal, boundary (39, 40, 0, 100) and invalid (-5, 150, “abc”)." },
      { text: "Run each test and record the result. Mark any that fail." },
      { text: "Try “abc”. Scratch treats it as 0 in maths, so it says Fail. Fix the bug by checking it is a number.", blocks: "when flag clicked\nask [Enter your mark:] and wait\nif <((answer) * (1)) = (answer)> then\nsay [That is a number.] for (2) seconds\nelse\nsay [Please type a number.] for (2) seconds\nend" },
      { text: "Retest everything after a fix (the fix may break something else)." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "<<(answer) < (0)> or <(answer) > (100)>>", use: "Catches invalid values." },
      { block: "say (mark) for (1) seconds", use: "Traces a value." },
      { block: "show variable [mark v]", use: "Watches a variable." },
    ],
    mistakes: [
      ["Only typical values were tested.", "Test the boundaries and invalid data too."],
      ["A fix broke another feature.", "Run the whole test plan again after every fix."],
    ],
  },
  14: {
    ideas: [
      { h: "Developing a project", body: [
        "Project development follows a cycle: **plan** (requirements, design), **build** (in small pieces), **test** (with a test plan), **improve** (feedback, fixes) and **present**.",
        "Each cycle produces a better **version**. Save versions as you go, so you can go back if something breaks.",
      ] },
      { h: "Quality code", body: [
        "Use clear names for sprites, variables and messages; comments to explain tricky parts; custom blocks for repeated jobs; and lists for data instead of many variables.",
      ], blocks: "define setup level (n)\nset [level v] to (n)\nset [enemy speed v] to ((n) + (2))\nset [time left v] to ((40) - ((n) * (5)))\nbroadcast [level ready v]\n\nwhen flag clicked\nsetup level (1)", caption: "One custom block sets up any level." },
    ],
    steps: [
      { text: "Write the plan: purpose, users, requirements, storyboard, and a list of variables, lists and messages." },
      { text: "Open the Scratch Lab. Build version 1 (the core) and **💾 Save**." },
      { text: "Test it with a test plan; fix failures; save version 2." },
      { text: "Get feedback from two classmates and add the best suggestion as version 3." },
      { text: "Tidy the code: names, comments (right-click → **Add Comment**), custom blocks, and **Clean up Blocks**." },
      { text: "Present it: what it does, how it works, what you tested, and what you would add next. **📤 Save and hand in** if your teacher set it." },
    ],
    palette: [
      { block: "define setup level (n)", use: "A reusable setup block." },
      { block: "broadcast [level ready v]", use: "Links the parts." },
      { block: "add (score) to [high scores v]", use: "Stores data." },
    ],
    mistakes: [
      ["Everything was built at once and nothing works.", "Build and test one part at a time."],
      ["The final version broke a feature that used to work.", "Re-run the full test plan before you present."],
    ],
  },
};
