// "Learn it" theory for the AI chapters of Classes 6–8 (CBSE CT & AI handbooks, 2026-27), keyed "<class>-AI-<chapter>".
// Used in the help books (AI part), the chapter learning modules and the class slides.
import { T, type ChapterTheory } from "./types";

export const THEORY_AI: Record<string, ChapterTheory> = {
  // ---------------------------------------------------------------- Class 6
  "6-AI-1": T({
    intro: "Artificial Intelligence (AI) is the ability of a machine to learn from examples and then make its own predictions or decisions. You already use AI every day — in phones, maps, games and shopping apps.",
    concepts: [
      {
        title: "What makes a machine 'intelligent'?",
        text: "An ordinary machine follows **fixed instructions**: press a switch and the light comes on, every time. An **AI system** learns from **data** (many examples) and can then handle new situations it has never seen.",
        table: [
          ["Machine", "How it works", "AI?"],
          ["Calculator", "Follows fixed rules for + − × ÷", "No"],
          ["Alarm clock", "Rings at the time you set", "No"],
          ["Face unlock", "Learned your face from many photos", "Yes"],
          ["Video suggestions", "Learned what you like from what you watched", "Yes"],
        ],
        example: { q: "Which of these use AI: a microwave timer, a spam filter that gets better as you mark emails, a calculator, a phone camera that recognises faces?", steps: ["A timer and a calculator follow fixed rules and never learn.", "The spam filter learns from the emails you mark.", "The camera learned faces from many photos."], answer: "The spam filter and the face-recognising camera" },
      },
      {
        title: "AI or automation?",
        text: "**Automation** means a machine does a task by itself, but always in the same way (a traffic light changing every 60 seconds). **AI** means the machine **decides** using what it has learned (a traffic light that changes timing by counting cars on a camera).",
        points: ["Ask: does it **learn** from examples?", "Ask: can it deal with something **new**?", "If both answers are yes, it is AI."],
        remember: "All AI is automatic, but not everything automatic is AI.",
        example: { q: "Street light A switches on at 6 pm every day. Light B switches on when its sensor reads 'dark'. Light C has learned from months of data when people use the street and dims when it expects no one. Which is AI?", steps: ["A follows a fixed time: automation.", "B follows a fixed rule (if dark, then on): automation.", "C learns from data and handles new days on its own: AI."], answer: "Only light C" },
      },
      {
        title: "The three main areas (domains) of AI",
        text: "AI systems are grouped by the kind of data they work with.",
        table: [
          ["Domain", "Works with", "Examples"],
          ["Computer Vision (CV)", "Pictures and videos", "Face unlock, number-plate reader"],
          ["Natural Language Processing (NLP)", "Speech and text", "Voice assistants, translation apps"],
          ["Data Science", "Numbers and records", "Weather forecasts, shop sales predictions"],
        ],
        fig: { kind: "icons", items: [{ icon: "📷" }, { icon: "🎙️" }, { icon: "📊" }], cols: 3, alt: "A camera, a microphone and a chart: Computer Vision, NLP and Data Science" },
        example: { q: "Which domain of AI is used: reading number plates at a toll gate, translating a sign from Hindi to Tamil, predicting umbrella sales for next week?", steps: ["Number plates are pictures: Computer Vision.", "Signs and translation are language: NLP.", "Past sales are numbers and records: Data Science."], answer: "CV, NLP and Data Science" },
      },
      {
        title: "How an AI learns",
        text: "AI learns like you learn to recognise a mango: by seeing **many examples**. The more good, varied examples it sees, the better it becomes.",
        example: { q: "App A learns to spot cats from 50 photos of white cats. App B learns from 5,000 photos of cats of every colour, in many places. Which will do better on a photo of a black cat at night?", steps: ["App A has never seen a dark cat or a dark photo.", "App B has seen many varied examples, so it can handle new ones better."], answer: "App B" },
      },
    ],
    tip: "To decide whether something is AI, ask 'Did it learn from examples?' — not 'Is it a computer?'",
  }),
  "6-AI-2": T({
    intro: "Data is information we collect: numbers, words, pictures and sounds. AI learns from data, so it is important to know the kinds of data and how to organise them.",
    concepts: [
      {
        title: "Kinds of data",
        text: "**Quantitative** data is made of numbers you can count or measure (height, marks, temperature). **Qualitative** data is made of words or categories (favourite colour, type of pet).",
        table: [
          ["Data", "Kind"],
          ["Number of books read", "Quantitative"],
          ["Language spoken at home", "Qualitative"],
          ["Time to run 100 m", "Quantitative"],
          ["Colour of a car", "Qualitative"],
        ],
        example: { q: "A survey asks: age, favourite sport, number of siblings, mother tongue and height. Which answers are quantitative?", steps: ["Quantitative data can be counted or measured.", "Age, number of siblings and height are numbers.", "Sport and mother tongue are categories (qualitative)."], answer: "Age, number of siblings and height" },
      },
      {
        title: "Structured and unstructured data",
        text: "**Structured** data fits neatly into rows and columns, like an attendance sheet or a marks table. **Unstructured** data has no fixed rows and columns: photos, videos, voice notes and letters.",
        remember: "AI can learn from both, but unstructured data usually needs much more work to prepare.",
        example: { q: "Sort these into structured and unstructured data: a class marks sheet, a voice message, a bus timetable, a photo of a crowd, a chat conversation.", steps: ["Rows and columns: the marks sheet and the timetable.", "No fixed rows and columns: the voice message, the photo and the chat."], answer: "Structured: marks sheet, timetable; unstructured: the other three" },
      },
      {
        title: "Collecting and organising data",
        text: "Collect data with a **survey**, by **observing** or by **measuring**. Then organise it in a **table**, using **tally marks** to count. A table makes it easy to find totals, the largest and the smallest.",
        fig: { kind: "pictograph", title: "How we come to school", labels: ["Bus", "Walk", "Cycle"], counts: [4, 3, 2], icon: "🧒", per: 5, alt: "Pictograph: Bus 20, Walk 15, Cycle 10 students (each picture = 5)" },
        example: { q: "A pictograph (each picture = 5 students) shows Bus 20, Walk 15, Cycle 10. How many pictures are drawn, and what fraction of the students walk?", steps: ["Pictures: 20 ÷ 5 + 15 ÷ 5 + 10 ÷ 5 = 4 + 3 + 2 = 9.", "Students: 20 + 15 + 10 = 45; walkers 15 of 45 = 1/3."], answer: "9 pictures; 1/3 walk" },
      },
      {
        title: "Good data",
        text: "Data is useful only if it is **correct**, **complete** and **enough**. Wrong or missing values lead an AI to wrong answers — 'garbage in, garbage out'.",
        points: ["Check for mistakes (a height of 1,500 cm!).", "Fill in or remove missing values.", "Collect enough examples of every kind."],
        example: { q: "A table of heights reads 142 cm, 138 cm, 1450 cm, (blank), 140 cm. What is wrong, and how can it be fixed?", steps: ["1450 cm (14.5 m) is impossible: probably a typing mistake for 145 cm. Check it with the student.", "One value is missing: measure again, or leave that row out."], answer: "One wrong value and one missing value" },
      },
    ],
    tip: "Before using any data, ask three questions: Is it right? Is anything missing? Is there enough?",
  }),
  "6-AI-3": T({
    intro: "AI spots patterns in data and uses them to make decisions. Even a simple rule like 'if it is cloudy and windy, take an umbrella' is a decision made from a pattern.",
    concepts: [
      {
        title: "Finding patterns in data",
        text: "A **pattern** is something that repeats or changes in a regular way. AI looks at many examples and finds what they have in common — for example, that spam emails often contain words like 'prize' and many links.",
        fig: { kind: "bars", title: "Ice creams sold", labels: ["20°C", "25°C", "30°C", "35°C"], values: [10, 20, 30, 40], step: 10, showValues: true, alt: "Ice creams sold rise with temperature: 10, 20, 30, 40" },
        remember: "A pattern lets you predict: when it is hotter, more ice creams are sold.",
        example: { q: "A shop sold 10 ice creams at 20°C, 20 at 25°C, 30 at 30°C and 40 at 35°C. How many might it sell at 40°C?", steps: ["Each 5°C rise adds 10 ice creams.", "40°C is 5°C more than 35°C: 40 + 10."], answer: "About 50" },
      },
      {
        title: "If–then rules",
        text: "A decision rule says **if** a condition is true, **then** do something, **otherwise** do something else. With **AND**, both conditions must be true. With **OR**, one true condition is enough.",
        example: { q: "Rule: IF it is a holiday OR it is raining, THEN stay home, ELSE go to the park. What happens on a sunny school day, a rainy school day and a sunny holiday?", steps: ["With OR, one true condition is enough.", "Sunny school day: both false → park.", "Rainy school day: raining is true → home. Sunny holiday: holiday is true → home."], answer: "Park, home, home" },
      },
      {
        title: "Decision trees",
        text: "A **decision tree** asks one question at a time. Each answer leads to the next question, until you reach a decision. AI can build such trees by itself from examples.",
        points: ["Is it raining? Yes → take an umbrella.", "No → Is it very sunny? Yes → wear a cap. No → go as you are."],
        example: { q: "A decision tree asks: Is it raining? Yes → take an umbrella. No → Is it very sunny? Yes → wear a cap; No → go as you are. What does it decide on a dry cloudy day and on a hot sunny day?", steps: ["Dry cloudy day: not raining → not very sunny → go as you are.", "Hot sunny day: not raining → very sunny → wear a cap."], answer: "Go as you are; wear a cap" },
      },
      {
        title: "Learning from examples: nearest neighbour",
        text: "A simple AI labels a new thing the same as the **most similar** thing it already knows. To find 'most similar', compare the features (like length and width) and choose the smallest total difference.",
        example: { q: "Known leaves: mango (length 8, width 3), peepal (5, 5), neem (10, 2). A new leaf is 7 long and 4 wide. Using nearest neighbour, what is it?", steps: ["Total difference from mango: 1 + 1 = 2.", "From peepal: 2 + 1 = 3. From neem: 3 + 2 = 5.", "Mango is the nearest."], answer: "Mango" },
      },
    ],
    tip: "When checking a rule, test each condition separately, then combine them with AND or OR.",
  }),
  "6-AI-4": T({
    intro: "Everything we do online leaves a trace. Being a responsible digital citizen means protecting your information, respecting others and using technology — including AI — safely and fairly.",
    concepts: [
      {
        title: "Your digital footprint",
        text: "Your **digital footprint** is the trail of information you leave online: posts, photos, comments, searches and the apps you use. It can stay for a very long time and others may see it.",
        points: ["Think before you post: would you be happy for anyone to see it?", "Never share your address, phone number, school name or passwords with strangers."],
        example: { q: "Which of these add to your digital footprint, and which are risky: a photo in school uniform showing the school name, a drawing of your pet, a comment with your home address?", steps: ["All three stay online, so all add to your footprint.", "The uniform photo shows where you are every day, and the address shows where you live: both help strangers find you.", "The pet drawing shares nothing personal."], answer: "All three; the photo and the address are risky" },
      },
      {
        title: "Staying safe online",
        text: "Be careful with messages that promise prizes or ask you to click links and type personal details — this is **phishing**. Use **strong passwords** and do not share them.",
        table: [
          ["Weak password", "Strong password"],
          ["riya2014", "Mango#42Sky!"],
          ["123456", "Tiger!7River@9"],
        ],
        remember: "A strong password is long (10+ characters) and mixes capital letters, small letters, numbers and symbols.",
        example: { q: "A message says: 'You won a phone! Click here and enter your parent's card number in the next 10 minutes.' Name the warning signs and what to do.", steps: ["Warning signs: a prize you never entered for, a rush, a link, a request for card details.", "This is phishing: do not click, do not reply, tell a trusted adult and delete or report it."], answer: "Do not click; tell an adult" },
      },
      {
        title: "Respecting others' work",
        text: "Pictures, music and writing belong to the people who made them. Use them only if you are **allowed**, and always **give credit**. Copying someone's work and calling it your own is **plagiarism**.",
        example: { q: "Riya wants to use a photo from a website in her project. When is that all right?", steps: ["The owner must allow it (for example, it is marked free to use).", "She must give credit: who made it and where it came from.", "Using it without permission and credit is not fair to the maker."], answer: "Only if it is allowed and she gives credit" },
      },
      {
        title: "Using AI responsibly",
        text: "AI tools can be wrong or unfair. Check important answers with a trusted source, do not use AI to cheat or to hurt others, and tell a trusted adult if something online makes you uncomfortable.",
        fig: { kind: "icons", items: [{ icon: "🔐", mark: "tick" }, { icon: "📍", mark: "cross" }, { icon: "🤝", mark: "tick" }], cols: 3, alt: "Keep passwords secret (tick), do not share location (cross), be kind (tick)" },
        example: { q: "An AI tool says that the capital of Australia is Sydney. What should you do?", steps: ["AI tools can be wrong, so check important facts with a trusted source such as an atlas or a textbook.", "The atlas shows Canberra."], answer: "Check it: the capital is Canberra" },
      },
    ],
    tip: "Before you click, share or post, stop and ask: Is it true? Is it safe? Is it kind?",
  }),
  // ---------------------------------------------------------------- Class 7
  "7-AI-1": T({
    intro: "AI is used in three main domains, each working with a different kind of data. Knowing the domain tells you what the AI takes in, what it gives out and what data it needs to learn.",
    concepts: [
      {
        title: "Computer Vision (CV)",
        text: "CV helps machines **see**: it works with photos and videos. Input: an image. Output: what is in it.",
        points: ["Face unlock and attendance systems", "Reading number plates", "Spotting diseased crops from leaf photos", "Finding cracked products on a factory belt"],
        fig: { kind: "icons", items: [{ icon: "📷" }, { icon: "🚗" }, { icon: "🌿" }], cols: 3, alt: "Camera, car and leaf: Computer Vision examples" },
        example: { q: "A school uses cameras at the gate to mark attendance. What is the input, what is the output, and which domain is it?", steps: ["Input: photos of faces from the camera.", "Output: the name of each student, marked present.", "It works with images, so it is Computer Vision."], answer: "Faces in, names out; Computer Vision" },
      },
      {
        title: "Natural Language Processing (NLP)",
        text: "NLP helps machines **understand and produce human language**, spoken or written.",
        points: ["Voice assistants that answer questions", "Translating a notice from English to Hindi", "Spam filters reading emails", "Auto-complete while typing"],
        example: { q: "A farmer asks a question aloud in Marathi and the app answers aloud in Marathi. Which steps must the app do?", steps: ["Turn the speech into text.", "Understand the question and find the answer.", "Turn the answer text back into speech.", "All of these are language tasks."], answer: "Speech to text, understand and answer, text to speech: NLP" },
      },
      {
        title: "Data Science",
        text: "Data Science finds **patterns in numbers and records** to describe the past and predict the future.",
        points: ["Weather forecasts from years of records", "Predicting how many samosas the canteen will sell", "Recommending films from what you watched", "Spotting unusual bank payments"],
        example: { q: "A canteen sold 120 samosas on Monday, 130 on Tuesday, 140 on Wednesday and 150 on Thursday. Predict Friday, and name extra data that could make the prediction better.", steps: ["Sales rise by 10 a day, so Friday: 160.", "Other things also change sales: weather, holidays, exams or school events."], answer: "About 160; for example weather and the school calendar" },
      },
      {
        title: "Which domain is it?",
        text: "Look at the **input** the system works with.",
        table: [["If the input is…", "the domain is…"], ["photos or video", "Computer Vision"], ["speech or text", "NLP"], ["numbers, tables, records", "Data Science"]],
        example: { q: "Which domain: (a) a traffic camera that spots riders without helmets, (b) an app that predicts next month's electricity use, (c) an app that replies to customer questions in chat?", steps: ["(a) Input is video: Computer Vision.", "(b) Input is past readings: Data Science.", "(c) Input is text: NLP."], answer: "CV, Data Science, NLP" },
      },
    ],
    tip: "Many real products combine domains: a smart speaker uses NLP to understand you and Data Science to suggest songs.",
  }),
  "7-AI-2": T({
    intro: "AI is changing how many industries work — from farms and hospitals to banks, shops and transport. It helps people work faster and more accurately, but it also brings new risks to manage.",
    concepts: [
      {
        title: "AI across industries",
        text: "Each industry uses AI to solve its own problems.",
        table: [
          ["Industry", "How AI helps"],
          ["Agriculture", "Drones spot pests; apps predict the best day to sell crops"],
          ["Healthcare", "Reading scans; reminding patients about medicines"],
          ["Banking", "Spotting fraud; answering customers through chatbots"],
          ["Transport", "Finding the fastest route; predicting train delays"],
          ["Retail", "Recommending products; predicting stock to order"],
          ["Education", "Practice at the right level; reading text aloud"],
        ],
        example: { q: "Match each use of AI to its industry: a drone counting damaged plants, an app blocking a stolen card, an online bookshop suggesting your next book.", steps: ["Damaged plants: agriculture.", "Stolen card: banking (fraud detection).", "Book suggestions: retail."], answer: "Agriculture, banking, retail" },
      },
      {
        title: "Benefits",
        text: "AI can work **day and night**, handle **huge amounts of data** quickly and notice patterns people might miss. This saves time and money and can save lives — for example, finding a disease early in a scan.",
        example: { q: "An AI checks 500 X-rays overnight that doctors would take 3 days to read. Give two benefits.", steps: ["It works day and night and very fast, so results come sooner.", "It can flag early signs of disease, so patients get treatment earlier.", "Doctors can spend more time on the difficult cases."], answer: "Faster results and earlier treatment" },
      },
      {
        title: "Risks and limits",
        text: "AI can make **mistakes**, can be **unfair** if its data is one-sided, can put **private data** at risk, and may change the kinds of jobs people do. That is why important decisions still need a **human** to check them.",
        remember: "AI is a helper. A doctor, a farmer or a bank officer stays responsible for the final decision.",
        example: { q: "An AI trained only on X-rays of adults is used for children. What could go wrong, and what should the hospital do?", steps: ["It has never seen children's X-rays, so it may make mistakes.", "A doctor should check its results.", "It should be trained and tested with children's X-rays before being used for them."], answer: "Mistakes; a doctor checks and it is retrained with children's X-rays" },
      },
      {
        title: "Spotting the industry",
        text: "Ask **who** uses the AI and **what problem** it solves.",
        example: { q: "An app uses past delays and weather reports to warn that a train will be 40 minutes late. Which industry and which domain is this?", steps: ["Who uses it: train passengers, so transport.", "Input: records and numbers, so Data Science."], answer: "Transport; Data Science" },
      },
    ],
    tip: "Look for the problem first, then the industry: 'fraud' → banking, 'scan' → healthcare, 'crop' → agriculture.",
  }),
  "7-AI-3": T({
    intro: "Data becomes useful when we can see what it tells us. Charts show data at a glance, and simple measures like the mean and range sum it up in a single number.",
    concepts: [
      {
        title: "Choosing the right chart",
        text: "Pick the chart that makes the main idea clear.",
        table: [["Chart", "Best for", "Example"], ["Bar graph", "comparing groups", "books read by each class"], ["Line graph", "change over time", "temperature every hour"], ["Pie chart", "parts of one whole", "how a family spends its money"]],
        fig: { kind: "bars", title: "Books read", labels: ["6A", "6B", "6C", "6D"], values: [30, 45, 25, 40], step: 10, showValues: true, alt: "Bar graph: 6A 30, 6B 45, 6C 25, 6D 40" },
        example: { q: "Which chart would you use for (a) how a family's money is split each month, (b) a city's temperature every hour, (c) books read by four classes?", steps: ["(a) Parts of one whole: pie chart.", "(b) Change over time: line graph.", "(c) Comparing groups: bar graph."], answer: "Pie chart, line graph, bar graph" },
      },
      {
        title: "Reading a chart carefully",
        text: "Always read the **title**, the **labels** and the **scale** first. A scale may go up in 2s, 5s or 10s; a pictograph has a **key** that says what each picture stands for.",
        remember: "A chart whose scale does not start at 0 can make small differences look huge.",
        example: { q: "In a pictograph the key says each book picture stands for 4 books. Class 6A has 7½ pictures. How many books did 6A read?", steps: ["Read the key first: 1 picture = 4 books, so ½ picture = 2 books.", "7 × 4 + 2 = 30."], answer: "30 books" },
      },
      {
        title: "Mean, median, mode and range",
        text: "These numbers describe a whole set of data.",
        points: ["**Mean** (average) = total ÷ number of values.", "**Median** = the middle value when the values are in order.", "**Mode** = the value that appears most often.", "**Range** = largest − smallest; it shows how spread out the data is."],
        example: { q: "Marks in a quiz: 8, 6, 9, 6, 10, 7, 3. Find the mean, median, mode and range.", steps: ["Mean: total 49 ÷ 7 = 7.", "In order: 3, 6, 6, 7, 8, 9, 10, so the median is 7.", "Mode: 6 (twice). Range: 10 − 3 = 7."], answer: "Mean 7, median 7, mode 6, range 7" },
      },
      {
        title: "Percentages",
        text: "A percentage compares a part with the whole out of 100: **part ÷ whole × 100**. If 12 out of 40 students walk to school, 12 ÷ 40 × 100 = 30% walk.",
        example: { q: "In a class of 40, 30% walk to school and 45% come by bus. The rest come by car. How many come by car?", steps: ["Car: 100% − 30% − 45% = 25%.", "25% of 40 = 40 × 25 ÷ 100 = 10."], answer: "10 students" },
      },
    ],
    tip: "Before you answer a chart question, say out loud what one square, bar step or picture is worth.",
  }),
  "7-AI-4": T({
    intro: "An AI is only as fair as the data it learns from. If the data leaves people out or repeats old unfairness, the AI can be biased. Spotting and reducing bias is part of using AI responsibly.",
    concepts: [
      {
        title: "What is AI bias?",
        text: "**Bias** means the AI treats some people or things **unfairly** — for example, a voice assistant that understands city accents but often fails for village accents.",
        fig: { kind: "bars", title: "Voice clips used for training", labels: ["City", "Village", "Hill"], values: [900, 200, 300], step: 200, showValues: true, alt: "Training data: City 900, Village 200, Hill 300 clips" },
        example: { q: "A voice assistant was trained on 900 city clips, 200 village clips and 300 hill clips. What fraction of the clips are from villages, and whom might it fail?", steps: ["Total: 900 + 200 + 300 = 1400 clips.", "Villages: 200 of 1400 = 1/7.", "With so few examples, it is likely to misunderstand village accents."], answer: "1/7; village speakers" },
      },
      {
        title: "Where bias comes from",
        text: "Bias usually comes from the **data**, not from the computer itself.",
        points: ["**Too few examples** of some groups (few village voices).", "**Old unfair decisions** in the data (past hiring records that mostly chose men).", "**One-sided collection** (photos only from one city)."],
        example: { q: "A face-unlock app was trained only on photos taken in bright daylight in one city. Where does its bias come from, and whom might it fail?", steps: ["The data was collected in one way only: one-sided collection.", "It may fail in dim light and for people who look different from those in that city."], answer: "One-sided data; users in dim light and from other places" },
      },
      {
        title: "Checking for bias",
        text: "Test the AI **separately for each group** and compare the results. A big gap in accuracy between groups is a warning sign.",
        example: { q: "Tests of an app: city 90 of 100 right, village 60 of 100, hill 72 of 90. Which group shows a warning sign?", steps: ["Accuracy: city 90%, village 60%, hill 80%.", "Village is far below the others."], answer: "Village users" },
      },
      {
        title: "Reducing bias",
        text: "Collect **balanced** data from every group, check the AI's results for each group, ask people from different groups to test it, and let humans review important decisions.",
        remember: "Fair AI needs fair data — every group should be well represented.",
        example: { q: "Give two steps to reduce the bias of the voice assistant trained on 900 city, 200 village and 300 hill clips.", steps: ["Collect more village and hill clips until each group has about as many as the city.", "Test the accuracy for each group again, and ask village and hill speakers to try it."], answer: "Balance the data and test each group" },
      },
    ],
    tip: "When you see an AI result, ask: 'Would it work just as well for everyone?'",
  }),
  // ---------------------------------------------------------------- Class 8
  "8-AI-1": T({
    intro: "Building an AI system follows a cycle of steps, from understanding the problem to putting the AI to use. Following the cycle carefully gives AI that actually helps the people it is meant for.",
    concepts: [
      {
        title: "The AI project cycle",
        text: "An AI project moves through six stages, in order.",
        table: [
          ["Stage", "What happens"],
          ["1. Problem scoping", "Decide exactly what problem to solve, and for whom"],
          ["2. Data acquisition", "Collect the data needed (photos, records, recordings)"],
          ["3. Data exploration", "Clean the data and study it with charts"],
          ["4. Modelling", "Choose a method and train the model on the data"],
          ["5. Evaluation", "Test the model on new data and measure accuracy"],
          ["6. Deployment", "Put the model to use in an app or system"],
        ],
        example: { q: "Put these in the order of the AI project cycle: test on new photos; decide to spot leaf disease for farmers; launch the app; collect 5,000 leaf photos; train the model; remove blurry photos.", steps: ["1 Problem scoping: decide the problem.", "2 Data acquisition: collect the photos. 3 Exploration: remove blurry ones.", "4 Modelling: train. 5 Evaluation: test on new photos. 6 Deployment: launch the app."], answer: "Decide, collect, clean, train, test, launch" },
      },
      {
        title: "Problem scoping: the 4Ws",
        text: "Before collecting any data, answer four questions.",
        points: ["**Who** has the problem? (farmers)", "**What** is the problem? (crops get diseases that are spotted too late)", "**Where** does it happen? (in the fields)", "**Why** solve it? (to save crops and income)"],
        example: { q: "Students often miss the school bus because they do not know when it will arrive. Fill in the 4Ws.", steps: ["Who: students and their parents.", "What: they do not know when the bus will reach their stop.", "Where: at the bus stops along the route.", "Why: to stop missed buses and long waits."], answer: "Who, What, Where and Why as above" },
      },
      {
        title: "Training and testing",
        text: "The data is split into a **training set** (to learn from) and a **testing set** (kept aside to check the model on data it has never seen). A common split is 80% training and 20% testing.",
        example: { q: "A team has 2,500 labelled photos and splits them 80 : 20. How many are in each set, and why is the test set kept aside?", steps: ["Training: 80% of 2,500 = 2,000. Testing: 500.", "The model must be checked on photos it has never seen, or the test would be too easy."], answer: "2,000 training and 500 testing" },
      },
      {
        title: "Measuring success",
        text: "**Accuracy** = correct answers ÷ total test items × 100. If the model is not good enough, the team goes back to earlier stages — more data, better cleaning or a different model.",
        remember: "The cycle can loop: evaluation often sends a team back to collect better data.",
        example: { q: "A model gets 425 of 500 test photos right. What is its accuracy? The target is 90%: how many more must it get right?", steps: ["Accuracy: 425 ÷ 500 × 100 = 85%.", "90% of 500 = 450.", "450 − 425 = 25 more."], answer: "85%; 25 more" },
      },
    ],
    tip: "Never skip problem scoping — a perfect model that solves the wrong problem helps no one.",
  }),
  "8-AI-2": T({
    intro: "Machines learn in different ways, and those ways power the AI applications around us. Knowing how a system learned helps you understand what it can and cannot do.",
    concepts: [
      {
        title: "Three ways machines learn",
        text: "Machine learning is the part of AI where computers learn from data.",
        table: [
          ["Type", "How it learns", "Example"],
          ["Supervised", "From examples labelled with the right answer", "Photos marked 'cat' or 'dog'"],
          ["Unsupervised", "Finds groups in data with no labels", "Grouping shoppers by what they buy"],
          ["Reinforcement", "By trial and error, with rewards and penalties", "A robot learning to walk"],
        ],
        example: { q: "Which type of learning: (a) 10,000 X-rays marked 'healthy' or 'pneumonia', (b) a shop grouping customers by what they buy, with no labels, (c) a game AI that gets points for winning?", steps: ["(a) Labelled examples: supervised.", "(b) Groups found without labels: unsupervised.", "(c) Rewards for good moves: reinforcement."], answer: "Supervised, unsupervised, reinforcement" },
      },
      {
        title: "Classification and prediction",
        text: "**Classification** puts something into a group (spam or not spam). **Regression** predicts a number (tomorrow's temperature). **Clustering** finds groups no one named in advance.",
        example: { q: "Classification, regression or clustering: (a) predicting a house price, (b) deciding whether an email is spam, (c) grouping news stories into topics nobody named?", steps: ["(a) A number is predicted: regression.", "(b) A group is chosen from given groups: classification.", "(c) New groups are found: clustering."], answer: "Regression, classification, clustering" },
      },
      {
        title: "Applications all around us",
        text: "AI applications combine domains and learning types.",
        points: ["**Healthcare:** scans read by Computer Vision (supervised).", "**Shopping:** recommendations from Data Science (often unsupervised groups).", "**Games and robots:** reinforcement learning.", "**Chatbots:** NLP trained on many conversations."],
        fig: { kind: "icons", items: [{ icon: "🏥" }, { icon: "🛍️" }, { icon: "🤖" }, { icon: "💬" }], cols: 4, alt: "Hospital, shopping, robot and chat icons" },
        example: { q: "A hospital chatbot reads a patient's typed symptoms and books an X-ray, and then an AI reads the X-ray. Which domains are used?", steps: ["Understanding typed symptoms: NLP.", "Reading the X-ray image: Computer Vision."], answer: "NLP and Computer Vision" },
      },
      {
        title: "Testing an application",
        text: "Test on items the model has **never seen**. Count right and wrong answers and work out the accuracy.",
        example: { q: "A spam filter is tested on 200 new emails. It catches 90 spam emails and misses 10. It lets 92 normal emails through and wrongly marks 8 as spam. What is its accuracy?", steps: ["Right answers: 90 + 92 = 182.", "182 ÷ 200 × 100 = 91%."], answer: "91%" },
      },
    ],
    tip: "Ask two questions about any AI: 'What data did it learn from?' and 'Were the examples labelled?'",
  }),
  "8-AI-3": T({
    intro: "Data decides what an AI learns. Fair, balanced and correctly used data gives AI that works well for everyone; one-sided data gives AI that fails some people.",
    concepts: [
      {
        title: "Representative data",
        text: "Data is **representative** when it includes all the kinds of people or things the AI will meet. A handwriting reader for all of India needs samples in many scripts and from children and adults.",
        fig: { kind: "bars", title: "Handwriting samples", labels: ["Hindi", "English", "Tamil", "Bangla"], values: [600, 550, 250, 200], step: 100, showValues: true, alt: "Hindi 600, English 550, Tamil 250, Bangla 200 samples" },
        remember: "The group with the fewest examples is where the AI will most likely make mistakes.",
        example: { q: "A handwriting reader for all of India was trained on Hindi, English, Tamil and Bangla samples, all written by adults. Give two ways the data is not representative.", steps: ["Many scripts the AI will meet (such as Telugu or Gujarati) are missing.", "Children write differently from adults, but no children's samples were used."], answer: "Missing scripts and no children's handwriting" },
      },
      {
        title: "Balancing a dataset",
        text: "To balance the data, collect more examples of the smaller groups until they match the larger ones.",
        example: { q: "Samples: Hindi 600, English 550, Tamil 250, Bangla 200. How many more samples are needed in all to have 600 in every script?", steps: ["English needs 50, Tamil 350 and Bangla 400.", "50 + 350 + 400 = 800."], answer: "800 more samples" },
      },
      {
        title: "Fairness checks",
        text: "Measure accuracy **for each group**. If one group's accuracy is much lower, the AI is not fair yet: collect more data for that group, retrain and test again.",
        example: { q: "The reader gets 570 of 600 Hindi samples right but only 180 of 250 Tamil samples. Is it fair? What should be done?", steps: ["Hindi: 95%. Tamil: 72%.", "The gap is large, so it is not fair yet.", "Collect more Tamil samples, retrain and test each group again."], answer: "Not fair yet; more Tamil data, retrain, retest" },
      },
      {
        title: "Data and privacy",
        text: "Data about people must be collected with **permission**, kept **secure** and used only for the purpose people agreed to. Remove names and other details that identify people when they are not needed.",
        example: { q: "A school project collects students' names, photos, home addresses and marks to find who needs extra help. Which data is not needed, and what must be done first?", steps: ["Only the marks are needed; names can be replaced by codes.", "Photos and addresses are not needed, so they should not be collected.", "Ask students and parents for permission and keep the data secure."], answer: "Photos and addresses; get permission first" },
      },
    ],
    tip: "Look at a dataset as a chart first: unequal bars warn you about unfairness before you train anything.",
  }),
  "8-AI-4": T({
    intro: "Responsible AI means designing and using AI so that it is fair, safe and respectful of people. A few clear principles help us judge whether an AI is being used well.",
    concepts: [
      {
        title: "Principles of responsible AI",
        text: "Five principles appear again and again.",
        table: [
          ["Principle", "Meaning", "Broken when…"],
          ["Privacy", "People's data is protected", "an app shares locations without asking"],
          ["Fairness", "No group is treated worse", "a loan AI gives lower scores to some areas"],
          ["Transparency", "People can find out why the AI decided", "a bank only says 'the computer decided'"],
          ["Accountability", "A person is responsible and can be asked", "no one checks the AI's medical advice"],
          ["Safety", "The AI is tested before it is used", "a delivery robot is sent out untested"],
        ],
        example: { q: "Which principle is broken: (a) an app sells location data without asking, (b) a loan AI refuses and the bank cannot say why, (c) nobody checks a medical chatbot's advice?", steps: ["(a) People's data is not protected: privacy.", "(b) No reason can be given: transparency.", "(c) No person is responsible: accountability."], answer: "Privacy, transparency, accountability" },
      },
      {
        title: "Misinformation and deepfakes",
        text: "AI can make fake pictures, voices and videos (**deepfakes**) that look real. Before believing or sharing something surprising, **check** it on trusted sources and look at who posted it.",
        points: ["Is it on trusted news sites?", "Does the picture or voice look odd?", "Who gains if you believe it?"],
        example: { q: "A video shows a famous cricketer saying he will quit. It was posted by an unknown account, and his lips are slightly out of time with the words. What should you do?", steps: ["Warning signs: an unknown source and odd lip movement.", "Check trusted news sites before believing it.", "Do not share it until it is confirmed."], answer: "Do not share; check trusted sources" },
      },
      {
        title: "Humans in charge",
        text: "For decisions that affect people's health, money or rights, a **human** should review what the AI suggests and be able to change it. People should be able to **appeal** to a human.",
        remember: "AI suggests; responsible people decide.",
        example: { q: "An AI suggests rejecting a student's scholarship application. What should happen next?", steps: ["A person should review the application and the AI's suggestion.", "The student should be told why and be able to appeal to a person."], answer: "A human reviews it, and the student can appeal" },
      },
      {
        title: "Using AI tools responsibly as a student",
        text: "Use AI tools to learn, not to copy. Say when you used AI, check its answers, never share others' private data with it, and do not use it to make harmful or fake content.",
        fig: { kind: "icons", items: [{ icon: "✅", mark: "tick" }, { icon: "🔍", mark: "tick" }, { icon: "🎭", mark: "cross" }], cols: 3, alt: "Check answers (tick), verify sources (tick), no fakes (cross)" },
        example: { q: "Riya used an AI tool for her essay. Which are responsible: (a) handing in its essay as her own, (b) using its ideas, writing in her own words and saying she used AI, (c) checking its facts in her textbook, (d) pasting a friend's private diary into it?", steps: ["(a) is copying.", "(d) shares someone else's private data.", "(b) and (c) use the tool to learn and check it."], answer: "(b) and (c)" },
      },
    ],
    tip: "To judge an AI use, go through the five principles one by one: Privacy, Fairness, Transparency, Accountability, Safety.",
  }),
};
