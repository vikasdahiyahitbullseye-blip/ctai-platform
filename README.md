# Hitbullseye CT & AI Platform (prototype v0.2)

Practice, assessment, gamification and analytics for the CBSE Computational Thinking & AI curriculum (Classes 3–8).

- Product spec: [`docs/SPEC.md`](docs/SPEC.md)
- App: [`web/`](web) — Next.js 15 + TypeScript + Prisma + PostgreSQL

## Run locally

### 1. Install the tools (once)

- **Node.js 20 or newer** (the "LTS" version) from https://nodejs.org. Check in a terminal: `node -v`.
- **Git** from https://git-scm.com (or download the code as a ZIP from GitHub and unzip it).
- **PostgreSQL 16**, in one of two ways:
  - **Docker Desktop** (https://www.docker.com/products/docker-desktop): nothing else to install; step 2 starts the database with one command.
  - **The PostgreSQL installer** (https://www.postgresql.org/download/windows/): choose a password for the `postgres` user when asked and keep port 5432. Then open **SQL Shell (psql)** from the Start menu, press Enter at each prompt (type your password at the last one) and run these two lines to create the app's database:
    ```sql
    CREATE USER ctai WITH PASSWORD 'ctai' CREATEDB;
    CREATE DATABASE ctai OWNER ctai;
    ```

On Windows, use **PowerShell** or **Command Prompt** for the commands below.

### 2. Get the code and set it up (once)

```bash
git clone https://github.com/vikasdahiyahitbullseye-blip/ctai-platform
cd ctai-platform/web
npm install
```

Copy the settings file. On Windows:

```bash
copy .env.example .env
```

On Mac or Linux:

```bash
cp .env.example .env
```

If you use Docker, start the database (it keeps running in the background, also after a restart):

```bash
docker compose up -d
```

Create the tables and load the curriculum, all questions and a demo school (takes 1–2 minutes):

```bash
npm run db:setup
```

### 3. Start it (every time)

```bash
npm run dev
```

Open http://localhost:3000 and sign in with a demo login below. Stop it with `Ctrl + C`.

The first page you open after starting can take 10–20 seconds while it compiles; later pages are quick. For a faster, production-like run: `npm run build`, then `npm start`.

### Demo logins (password `demo123`)

| Username | Role |
|---|---|
| `student3` … `student8` | One student in each of Classes 3-A to 8-A |
| `teacher` | Teacher for Classes 3-A to 8-A |
| `rohan` | Computer teacher for AI in 6-A, 7-A, 8-A (runs the Weather Watchers project) |
| `admin` | School admin |
| `content` | Hitbullseye content team (writes and edits questions) |
| `reviewer` | Hitbullseye question reviewer (approves questions) |
| `superadmin` | Hitbullseye super-admin (all schools, approvals, staff accounts) |

`npm run seed` reloads the demo data. **It replaces everything in the database**, including any approvals you have made. It refuses to run when `NODE_ENV=production` or when the database holds schools other than the demo ones. These demo logins are for your own computer only: a server gets no demo accounts (see **Deploying to a server**).

### If something goes wrong

- `npm install` fails with `ECONNRESET`, `ETIMEDOUT` or `EPERM`: check your internet connection, close editors or terminals that have the folder open, delete the `node_modules` folder and run `npm install` again. On office networks a proxy or antivirus can block downloads.
- `Port 3000 is in use`: another copy is running. Close it, or run `npm run dev -- -p 3001` and open http://localhost:3001.
- `Can't reach database server at localhost:5432`: PostgreSQL is not running. With Docker, run `docker compose up -d`; with the installer, start the "postgresql" service (Windows: Services app).
- Errors about the database or Prisma: run `npm run db:setup` again.
- Changed `prisma/schema.prisma`? Run `npm run db:migrate -- --name <what changed>` to make a migration and commit the new folder under `prisma/migrations`.

## Deploying to a server

1. **Database:** a managed PostgreSQL. With several app servers or serverless hosting, connect `DATABASE_URL` through a connection pooler (PgBouncer or the provider's pooled URL).
2. **Settings** (see `web/.env.example`): `DATABASE_URL`, `SESSION_SECRET` (random, at least 32 characters: `openssl rand -hex 32`; the server will not start without it), `STORAGE_DRIVER=s3` and the `S3_*` settings.
3. **File storage:** a private S3-compatible bucket (Amazon S3, Cloudflare R2, Google Cloud Storage, MinIO). Add a CORS rule allowing `PUT` and `GET` from the site's address: concept videos (up to 200 MB) and edited slide decks (up to 100 MB) go straight from the browser to the bucket, and downloads use links that expire after 5 minutes, after the app has checked who is asking.
4. **On every deploy**, before starting the new version:
   ```bash
   npm run db:deploy        # apply new migrations (prisma migrate deploy; use the direct, unpooled database URL)
   npm run content:sync     # add new and changed curriculum, questions, kits and library papers
   ```
   `content:sync` never touches schools, people or their work. It keeps every question's approval, keeps questions that were edited in the studio or rejected by a reviewer, and retires (never deletes) questions that were removed from the content files. `npm run content:sync -- --dry-run` shows what it would change. Add new questions at the end of a chapter's list in the content files: codes are numbered in order.
5. **First deploy only**, after the two commands above, create the first super-admin (they choose a new password at the first sign-in):
   ```bash
   SUPERADMIN_USERNAME=<name> SUPERADMIN_PASSWORD=<at least 12 characters> npm run bootstrap:superadmin
   ```
6. **Never run `npm run seed` or `npm run db:setup` on a server**: they wipe the database.

Security in the app: sign-in is limited to 10 wrong passwords per username and 30 per IP address in 15 minutes (`src/lib/rateLimit.ts`, kept in the database so it holds across servers; a reverse proxy should set `X-Forwarded-For`); uploads are limited per user per hour; passwords need at least 8 characters and temporary passwords are a word and four digits; every response carries HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy` and `X-Frame-Options: SAMEORIGIN` (the Scratch Lab shows its editor in a same-site iframe).

## Year plan and content library

**Teaching time (CBSE CT & AI Curriculum 2026-27, §3.4 and §10.2), in 40-minute periods:**

| Classes | CBSE hours a year | In the period plan | Outside the timetable |
|---|---|---|---|
| 3–5 | 50 (inside Maths and EVS/TWAU) | 50 h = **75 periods** | — |
| 6–8 | 100 = 40 CT + 20 AI + 40 projects | 60 h = **90 periods** (60 CT, 30 AI) | 40 h: two 20-hour projects |

- **Chapter-wise periods:** CBSE sets 5 hours for each AI chapter (7–8 periods) but no hours for individual CT chapters. CT chapters therefore share the CT time equally. 5 periods are kept for getting started, 2 revision periods and 2 term exams. The content team can change any chapter's periods in **Content studio → Teaching plan**, which rebuilds that class's plan and library. Uploaded videos and teachers' ticked periods are kept.
- **Period-by-period plan** (`src/lib/plan.ts`, stored as `Lesson` rows): every period has a type (Introduce, Explore, Practise, Hands-on activity, Chapter check, Revision, Term exam), a month and week, a learning objective, a 40-minute lesson flow (warm-up, main part, wrap-up), the resources to use and the homework to set. Term 1 runs April–September and Term 2 October–February; June is the summer break.
- **Period names:** periods are named by chapter, not numbered through the year: *Chapter 1-1* is the first period of Chapter 1, *Chapter 1-2* the second (AI chapters: *AI Chapter 1-1*, *EVS Chapter 1-1*). The other periods are *Getting started*, *Term 1 revision* and *Term 1 exam*.
- **Teachers** open **Year plan**: pick a class section, tick periods as taught, see whether they are on track for the week, open each lesson plan, and print the whole plan.

**Content library per class** (built by `src/lib/library.ts` from the question bank and `prisma/content/library/modules*.ts`):

| Asset | Target per class | Built | How |
|---|---|---|---|
| Chapter learning modules | 12–15 | 11–21 (one per chapter) | Goals, hook, key ideas, key words, a common mistake, a worked example, Try-it questions (with pictures), an activity and an at-home task. Written for all 98 chapters. |
| Practice questions | 600 | 612–1,008 | Written + generated questions, including picture questions. |
| Chapter tests | 12–15 | 11–21 (one per chapter) | 10–12 questions, 25–30 min. |
| Worksheets | 40 | 40 | Practice, Picture puzzles, Challenge, Warm-up and Mixed, spread over chapters by teaching time. |
| Assignments | 24 | 24 | 6 questions + a task (at-home task, reflection journal or "teach it back"). |
| Monthly assessments | 8 | 8 | April, May, July, August, October, November, December, January; each covers the chapters taught that month. |
| Term examination papers | 2 | 2 | Sections A and B; 25–30 questions. |
| Full-length practice papers | 4 | 4 | Two before each term exam, with no questions repeated from the term paper. |
| Projects / activity kits | 12 | 12–22 | A one-period activity kit for every chapter, plus the multi-week projects. |
| Concept videos | 20 | 20 scripts | A storyboard with scenes, timings, on-screen text and narration for each video. Uploading is off until the super-admin allows a role in **HQ → Settings** (content team, reviewers, school admins, teachers or super-admins). People in an allowed role get a **Concept videos** page to add a YouTube link, a video link or an MP4/WebM file (up to 200 MB, `VIDEO_MAX_MB`). Nobody else sees the upload page or the scripts, and teachers and students see a video only once it has a recording. |

**Class slides:** every chapter (98 decks) has a PowerPoint deck (.pptx, which also opens in Google Slides and Keynote). Teachers download it from the Library, the chapter page or the chapter's Introduce period in the Year plan. A deck follows the chapter's periods: title, lesson map, Introduce (goals, think-about-it, key ideas, key words, worked example, Try it), Explore, Hands-on activity (steps and rubric), Practise (picture questions included), Check (I can… checklist, chapter test, at-home task). Every question is followed by an answer slide, and the speaker notes carry the 40-minute lesson plan. Decks are built on demand from the module, the plan and the question bank (`src/lib/slides.ts`), so edits to content show up in the next download. **Editing a deck:** the super-admin opens **HQ → Class slides**, downloads a chapter's deck, edits it in PowerPoint (or Google Slides, saved as .pptx) and uploads it. Teachers then download the edited deck everywhere the slides are linked. **Go back to the generated deck** removes the edited version. An edited deck does not pick up later content changes, and `npm run seed` removes edited decks. Pictures are exported as images with colour emoji (`src/lib/figureImage.ts`, emoji images from Noto Color Emoji, Apache 2.0) so they look the same on every computer.

**CBSE handbook questions (Classes 3–8):** 1,024 questions from the CBSE CT & AI Student Handbooks (2026-27), with CBSE's answers and solutions from the Teacher Handbooks:
- **CT chapters:** every answered question, including activity questions and the Thinking Spot (769 questions). Figures are cropped from the books and stored in `web/public/cbse`.
- **AI chapters (Classes 6–8):** each chapter's Exercise (255 items): multiple choice, fill in the blanks, true or false, classify/identify tables (as multiple choice), and short answers (marked by the teacher, with CBSE's model answer).

**Solutions in the CBSE Teacher Handbook style.** Every solution on the platform and in the help books is written the way the CBSE Teacher Handbooks write them: the working in short steps (a sentence, then "- " steps, then a "So, …" line), the pictures the working needs, and a closing line that names the answer ("Hence, option c is the correct answer.", or the statement is true/false, or the number). The closing line is added when the question is seeded, after the options are shuffled (`prisma/content/solution.ts`), and printed test versions relabel it when they shuffle the options (`src/lib/paper.ts`).
- **Pictures in solutions:** `Question.solutionFigures` holds the pictures; "[fig:1]" in the solution text places the first one (`src/components/SolutionView.tsx`). Generated questions draw theirs (bead strips, calendars, clocks, number lines, maps, robot turns and more — about 1,600 questions). The 196 CBSE handbook questions whose Teacher Handbook solution has a worked picture show it, cropped from the handbook (221 pictures in `web/public/cbse/sol`, extracted by `docs/cbse/sol_extract.py` and imported by `docs/cbse/sol_import.py`).
- **Help-book questions:** all 1,583 have a new worked solution (`prisma/content/helpbook/solutions/c<class>.json`, keyed "<chapter>-<label>"), and 883 of them have solution pictures (905 in all). 364 questions use pictures drawn with the platform's figure kinds (number lines with jumps, clocks, calendars, balances, money, bar charts, Venn diagrams, ✓/✗ tables for logic puzzles, nets, binary cards, abacus, maps with routes and so on). The other 519, every question that relies on a book picture, show that picture with the working marked on it: every one has rings, boxes, ticks and crosses or paths on the picture, plus short labels (extra marks for 279 of them are in `docs/helpbooks/solution_marks/extra.json`), saved as `public/hb/sol/<picture>-sol.webp`. All of them are listed in `solutions/figs-c<class>.json` with the line they follow. They show on the platform and in the books' answer keys. `src/lib/__tests__/helpbookSolutions.test.ts` checks that every question has a solution that names the right option and that every picture is placed; `npm run bank:check` checks every solution picture.

They are stored with `source = CBSE` and a `sourceRef` such as "CBSE CT & AI Student Handbook, Class 6 (2026-27) · CT Chapter 5 · Question 3". They show up in four places:
- **Students:** each chapter page has a "CBSE book questions (N)" button. One round covers all N of the chapter's book questions in book order, starting with the ones not yet answered correctly. Normal practice rounds have 15 questions and cover every kind of question in the chapter (each format, picture questions, CBSE book questions) and every skill before following the adaptive difficulty.
- **Teachers:** each chapter page has a CBSE exercises card (print the questions, or an answer key with CBSE's solutions). The question bank and the review queue can be filtered to CBSE questions.
- **Test generator:** choose "Our bank + CBSE handbook", "Our question bank only" or "CBSE handbook exercises only".
- **Unchanged:** the library, class slides and demo tests keep using our own bank.

All CBSE questions start as "not yet reviewed" so a reviewer can check the automated transcription. The data is in `web/prisma/content/cbse/` (`ct.json` for CT; `ai6.ts`, `ai7.ts`, `ai8.ts` for AI). The CBSE handbooks themselves are not in the repository.

**Learn it theory (Classes 3–8):** every CT chapter of Classes 3–8 (68 chapters, 270 concepts) has a short theory section that explains the ideas its questions practise, with pictures, worked examples, "Remember" notes and a thinking tip. The content is in `web/prisma/content/theory/` and appears in three places:

- the chapter's learning module (teachers and students, under "Learn it · before the questions");
- the chapter's class slides (one slide per idea, one per worked example, and the thinking tip, in the Introduce section);
- the help books: new PDF editions with 1–2 "Learn it" pages before every chapter. See `docs/helpbooks/README.md` to rebuild them.

Teachers open **Library** to browse by class, print any paper (sets A/B/C, answer key, Word), or press **Use with my class**. That makes the teacher's own copy, which they can edit, and assigns it (tests online; worksheets and assignments as homework). Students find each chapter's module and recorded videos under **Learn** on the chapter page.

Classes 7 and 8 get a little more generated practice per chapter (43 and 48) so every class reaches 600+.

## Approving questions

Every question has an approval state: **Awaiting approval**, **Approved** or **Rejected**.

- Hand-written questions start **Approved**. Generated questions (including all picture questions) start **Awaiting approval**. They can still be used in practice, tests and homework while they wait, and teachers see a "Not yet reviewed" label on them in the question bank.
- Sign in as `reviewer` (or `superadmin`) and open **Approve questions** (`/review`). Filter by class, chapter, type, and generated or written. Each question is shown in full: the pictures, options, answer and worked solution.
- All questions on the page start ticked. Untick any you are unsure of, then press **Approve ticked questions**. The next 20 appear. You can also approve one at a time.
- **Reject** needs a short reason (e.g. "picture unclear"). A rejected question is removed from use, and the reason shows to the content team. **Restore** puts it back in use and back in the queue; **Undo approval** sends an approved question back to the queue.
- If the content team edits a question, it goes back to **Awaiting approval**, because changed content needs a fresh check.
- The super-admin can create more reviewer logins under **HQ → Staff accounts**, see how many questions each person approved, and deactivate logins. Every approval and rejection is recorded in the audit log.

## Checks

```bash
cd web
npm test                                   # unit tests: scoring, mastery, gamification, test generator, content integrity
npm run build
npm run start &                            # then, with Playwright available:
node e2e/smoke.mjs http://localhost:3000   # core student + teacher flows (run on freshly seeded data)
node e2e/v2.mjs http://localhost:3000      # admin, content review, homework marking, projects, avatars (fresh data)
npm run bank:check                         # question bank: audit, independent re-solve, coverage (after seeding)
```

`npm run bank:check` runs four checks on the seeded database:
- `scripts/audit-bank.ts` — every question: valid answer key, 4 distinct options, solution agrees with the key, numeric and true/false keys, figures valid (and image files present), no duplicates or leftover template text.
- `scripts/verify-v3.ts` — re-solves every balanced-bank question **independently**, from its picture data and question text, with separate code, and compares the result with the stored key.
- `scripts/verify-kinds.ts` — the same for the CBSE-kind questions (`k-…`): each is re-solved from its text and picture data (brute force where possible), and a question whose text allows two answers is reported.
- `scripts/bank-coverage.ts` — for every chapter, the number of questions per difficulty, skill, type and with/without picture; fails if any choice has fewer than 10 (a skill only where at least a fifth of the chapter's CBSE questions practise it; pictures only where its CBSE questions use them).

## What's in v0.2

See `docs/SPEC.md` §14 for v0.2: school admin tools, content studio, super-admin, projects, homework with teacher marking, cross-subject connections, and the new student design (adventure map, avatars, missions, class challenges).

## What was in v0.1

**Student:** home with level/XP/streak/badges, Puzzle of the Day, adaptive practice by chapter or skill with hints and worked solutions, timed tests with autosave and question palette, results review, skipping (see below), skill progress, badges, leaderboards (section, class, school, group of schools and friend groups), logic games.

**Solved questions** (`/student/solved`, linked from the "N answered — see solutions" line of each chapter on Practice, the "You've answered N questions here" line of each island, the "questions answered" box on the home page; not in the side menu): every practice and CBSE question the student has answered, with their last answer, number of tries and whether it was right; filters by chapter, practice/CBSE questions and right/wrong; "View solution" opens the worked solution (and the 3-D explanation where there is one), and "Try again" starts a round with that question (or with up to 15 of the wrong ones).

**Skipping questions:**
- *Practice and CBSE book rounds:* **Skip** moves to the next question. A skipped question uses its place in the round, earns no XP, and is not counted as right or wrong in accuracy, mastery or the adaptive difficulty. Skipped questions wait in a **⏭ Skipped** tray above the question ("Go back to 1", "Go back to 2"…) and can be answered any time before the round ends; at the end of the round the student is offered the skipped ones again before finishing. **End round and see results** stops a round early. Results mark skipped questions "⏭ Skipped" and the score card counts them. Puzzle of the Day stays one try only.
- *Tests:* the button reads **Skip for now →** on an unanswered question; **✕ Clear my answer** removes an answer. Before submitting, the dialog lists the unanswered question numbers (click one to go back). Unanswered questions score 0 and show as "Not answered"; teachers see them in the item analysis "Skipped" column.
- *Homework:* questions can be left blank or cleared; handing in says how many are still blank.
- Submitting a test or homework (or the timer running out) first sends every answer still being saved, so quick last answers are not lost.

**Leaderboards** (`src/lib/leaderboard.ts`, `/student/leaderboard`, and a card on the student home page):
- Boards: *My section*, *Class N* (all sections of the class in the school), *Whole school*, *All our schools* (the same class across a group of schools, when the school is in one), and the student's *friend groups*. Each shows *This week* or *All time* XP; ties share a rank; the student's own row is always shown.
- A teacher can turn class leaderboards off for a section (class dashboard → Gamification). Students of that section are then left off every public board but can still use friend groups. Leaderboards are on by default for all classes.
- **Friend groups:** a student creates a group (name + badge) and shares its 6-character join code; classmates from the **same school** join with the code. Up to 40 members per group and 6 groups per student. Names are checked (2–30 characters, no links, numbers or rude words). The creator can remove members or delete the group; leaving passes ownership on. Teachers see every group their students are in on the class dashboard and can remove one.

**Logic games** (`src/lib/games/`, `/student/games`), 10 games: Sudoku (4×4, 6×6, 9×9), Tower of Hanoi (3–6 discs), Lights Out (3×3–5×5), Sliding tiles (3×3, 4×4), Code breaker (3–5 digits), **Robot Coder** (program a robot through a maze with Forward / Left / Right blocks; repeat blocks from level 3), **Picture Logic** (nonograms 5×5–10×10), **Water Jugs** (measure an exact amount with two jugs), **Make the Number** (reach a target with + − × ÷ and the given cards) and **Magic Square** (3×3 and 4×4). Each game has 7 levels: a student's class sets the Normal level (Class 3 = level 1 … Class 8 = level 6) and Easy/Challenge move one level down or up. Every puzzle is made from a random seed; the server rebuilds it from the seed and checks the solution before giving XP (8 + 2 × level, +5 for a tidy solution such as the fewest moves or blocks, or using every card). The first 5 solved games a day earn XP, and the same puzzle never earns twice. Plays are stored in `GamePlay` (with `tidy`).

**Groups of schools (chains):** HQ creates a *group of schools* and its **group admin** login (HQ → Groups of schools), and puts schools in the group (Group column of the schools table). The group admin (`/group`) sees every school side by side (students, teachers, students active in the last 7 days, tests set, average score, school admins), class-wise activity per school, and the top students across the group. **Manage →** opens any of the group's schools in the normal school-admin pages (classes, teachers, students, bulk import, activity log), scoped to that school (`requireSchoolAdmin` in `src/lib/auth.ts`); "← All schools" goes back. The group admin can also create principal (school admin) logins for each school. Group admins cannot open HQ, teacher or student pages. Demo: `groupadmin` manages *Demo Public School* and *Demo Public School, Noida* (`admin2`, `teacher2`, students `n3a01`…, `n6a01`…).

**Editing people and schools:**
- *School admin* (Students / Teachers pages → **Edit**, or click a name): students' name, username, class, roll number, admission number, date of birth, parent/guardian name and phone, email and phone; staff's name, username, role (teacher ↔ school admin), designation, email and phone. Password reset and deactivate are on the same page. An admin cannot change their own role or demote the school's only admin. Usernames must be unique; changing one keeps the password.
- *Bulk edit in Excel* (Admin → **Bulk edit**): download the students of one class or the whole school as an .xlsx file (Student ID, Username, Name, Class, Section, Roll no, Admission no, Date of birth, Parent/guardian name and phone, Email, Phone, Status), edit it in Excel and upload it (.xlsx or .csv). Rows are matched by Student ID (or username). A preview lists every change (old → new) and every problem (unknown class, taken or duplicate username, bad phone or date, unknown ID); nothing is saved until **Save changes**, and nothing at all is saved while any row has an error. Columns removed from the file are not changed; an empty cell clears an optional detail. Dates may be typed as 2015-08-14, 14/08/2015 or as Excel dates. Status *inactive* deactivates a student. One activity-log entry records the update.
- *Bulk edit of teachers and admins in Excel* (Admin → Bulk edit → **Teachers & staff** tab, or the Teachers page): the same download → edit → upload → preview → save flow, matched by Staff ID, for name, username, role (teacher/admin), designation, email, phone, status and **Teaches** (class-section and subject, e.g. `6-A CT; 7-A AI`, replacing the person's class assignments; AI only for Classes 6–8). An admin cannot change their own role or deactivate themselves, and the school must keep at least one active admin.
- *Bulk import* of new students now also reads Excel (.xlsx) files; an Excel template is offered.
- *Bulk import of new teachers and admins from Excel* (Admin → Bulk import → **Teachers & staff** tab, or "Import new staff from Excel" on the Teachers page): download the template (Name, Role, Designation, Email, Phone, Teaches), fill one row per person and upload it (.xlsx or .csv, or paste rows; up to 300 at a time). Only Name is required; Role is `teacher` (default) or `admin`; Teaches is e.g. `6-A CT; 6-A AI` (AI only for Classes 6–8; classes must exist). The preview flags every problem — missing name, unknown role, bad email or phone, unknown class, a name or email repeated in the file, an email already used by existing staff — and warns when someone with the same name already exists. Accounts are created only when every row is clean, all at once, each with a username (e.g. `kiran.bedi`) and a temporary password shown once with printable login slips; everyone must choose their own password at first sign-in. Activity log: `STAFF_IMPORTED`. A bulk-edit file (with Staff ID) is refused here.
- *Group admin*: the same, for any school they open from `/group`.
- *HQ super-admin*: edit a school (name, city, code, session) from the Schools table, HQ staff logins (name, username, contact, reviewer ↔ content role, group admin's group) from Staff accounts, and rename groups of schools.
- *Teachers and admins*: their own email and phone on the account page.
- Every change is written to the school's activity log (which fields changed, not the values).

**Badges** (31, `src/lib/gamification.ts`, awarded in `evaluateBadges`): practice (First Steps, Sharp Eye, Perfect Score, Comeback, Century — 100 correct, Brain Marathon — 500 answered, Sharp Shooter — 90%+ in a set of 10+, CBSE Scholar — a CBSE book round), puzzles (Puzzle Streak 5, Puzzle Master 20), homework (Homework Hero 3, Homework Champion 10), streaks (On a Roll 7 days, Unstoppable 30 days), skills (Pattern Pro, Decomposer, Algorithm Ace, Big Picture, AI Explorer, Data Detective, Ethics Guardian), logic games (Game On, Game Master 25, Game Explorer — every game, Challenger — a Challenge-level win, Tidy Thinker — 5 tidy solutions), adventure (Star Collector — 3 stars on 5 islands), friends and leaderboard (Squad Up — join or create a group, Weekly Champion — top of the section's weekly board with 150+ XP), projects (Team Player, Showcase Star).

**Projects:** 24 project kits, four per class (`prisma/content/projects.ts`, `projects2.ts`). Classes 3–5: short enrichment projects (e.g. Shape Detectives, Fair Share Party, Seed Diary, Treasure Map Coders, Class Market Day, Rangoli Symmetry Studio, How We Come to School, Plan a Class Trip, Secret Code Club, Bird Count Champions). Classes 6–8: 20-session interdisciplinary projects following the AI project cycle (e.g. Smart Bin Sorters, Safe School Gate, Plant Doctor, Energy Audit Squad, Heritage Guide Chatbot, Rain & Reservoir Tracker, Screen Time & Sleep Study, School for Everyone, Farm Advisor AI). Each kit has a driving question, subject links, milestones with student tasks and teacher guidance, and a 4-level rubric.

**Projects students start themselves:** on *Projects*, a teacher sets each section to *All projects open all the time* or *I open each project* (the default) and opens individual projects (also from a project's page). Students see open projects for their class under *Open projects*, start their own team or join a classmate's (up to 5), and hand in steps as usual; each section gets one self-serve run per project (`ProjectRun.selfServe`), shown to the teacher as *Started by students* and reviewed like any other run. Closing a project stops new teams; teams already working carry on.

**Teacher:** class dashboards (KPIs, student × skill mastery heatmap, chapter accuracy, students needing support), test generator (chapters, skills, types, difficulty mix, avoids recently used questions), swap/remove questions, assign online, printable Sets A/B/C with answer keys (PDF via print), Word export, item analysis, question bank browser, observation journal, leaderboard toggle.

**Admin:** school overview (sections, teachers, weekly activity), now with full management (see v0.2).

**Content:** curriculum chapters for all six classes (CBSE 2026-27 handbooks); 4,736 questions — at least 40 per chapter for every chapter of Classes 3–8 (782 written individually, 3,955 generated from question families, including 784 colourful picture questions: 8 in every chapter); 5 project kits; teaching resources; subject connections. Content for the other classes is to be authored (see SPEC §5 targets).

## Code map

| Path | What |
|---|---|
| `web/prisma/schema.prisma` | Data model |
| `web/prisma/content/` | Original question content (Class 3, Class 6) |
| `web/prisma/seed.ts` | Curriculum + demo school + simulated activity |
| `web/src/lib/generator.ts` | Blueprint-driven paper assembly |
| `web/src/lib/mastery.ts` | Skill mastery model |
| `web/src/lib/gamification.ts` | XP, levels, streaks, badges |
| `web/src/lib/attempts.ts` | Answering, grading, adaptive practice |
| `web/src/lib/paper.ts` | Paper versions + answer keys (print / DOCX) |
| `web/src/app/student/*` | Student screens |
| `web/src/app/teacher/*` | Teacher screens |

Uploaded files go through `web/src/lib/storage.ts`: `web/storage/uploads` on your own computer (set `STORAGE_DIR` to change), an S3-compatible bucket on a server (`STORAGE_DRIVER=s3`).

## Question bank status

**Chapters:** exactly the chapters of the CBSE CT & AI handbooks, 80 in all: Classes 3–5 have CT chapters only (14, 14, 15), and Classes 6–8 have CT (10, 8, 7) and 4 AI chapters each. CBSE teaches Classes 3–5 CT inside the Maths and The World Around Us (EVS) periods, but there are **no separate EVS chapters**; the EVS themes that earlier versions added were removed (a unit test now checks the chapter list against the handbooks).

**Library sets:** every worksheet and every assignment has **12 questions** (all classes; `QUESTIONS_PER_SET` in `src/lib/library.ts`). Picture worksheets use as many picture questions as the chapter has and top up with others. Teachers' own homework defaults to 12 questions.

**Pictures in questions** were all checked (help books: 633, CBSE handbooks: 418). Help-book crops are fitted to the whole drawing; option rows that had been saved as pictures are now real text options (95 questions, and about 80 questions whose 4th option was cut short, e.g. "Rs." for "Rs. 9", are corrected); text-only "pictures" became question text; tables are complete pictures; 8 figures that are clipped in the books themselves were redrawn with the hidden labels. CBSE crops that cut a drawing or an option row were re-fitted. See `docs/helpbooks/README.md` and `docs/cbse/README.md`.

**Current bank (v0.7, balanced): about 9,960 live questions — at least 120 practice questions in every one of the 80 chapters (was about 43).** In every chapter:

| Filter | What every chapter has |
|---|---|
| Difficulty | Easy, Medium and Hard **equal** (at least 40 each) |
| Skill | CT chapters: Abstraction, Pattern Recognition, Decomposition and Algorithmic Thinking about equal (each at least 30); AI chapters: AI Concepts, Data Literacy, Ethics & Safety (each at least 48) |
| Type | Multiple choice with 4 options (about 65%, as in the CBSE handbooks), True/False (16+), Fill in the blank (16+), Numeric (14+); AI chapters also 10+ short answers, as in the CBSE AI exercises |
| Pictures | 46–73% of questions have a picture (CBSE handbooks: about 50%) |
| Length | the median question is as long as the CBSE handbook questions of that class (Class 3: 155 vs 147 characters; Class 8: 201 vs 217) |

`npm run bank:check` prints the full table for every chapter. The teacher **Question bank** shows the count for every filter choice, offers only the skills taught in that class (or chapter) and the question types that exist, has a *Pictures* filter (with / text only), and shows only live questions.

**Balanced questions** (`prisma/content/gen/v3/`, 48 engines, family `v3-…`): each engine builds a problem in a chapter's setting (`themes.ts`: the Surajkund Fair, the dairy farm, the AI project team, …) with a computed answer, plausible wrong answers and usually a picture — growing dot and matchstick patterns, bead strings, calendars, number grids, clocks, pictographs, bar graphs, Venn diagrams, money, rulers, jugs, balances, abacus, fractions, area models, L-shaped tile areas, grid maps, robot turns, number lines, sorting passes, decision rules, nearest-neighbour labels, accuracy by group, training-data bias, and more. The same problem can be asked as multiple choice, true/false, fill-in or numeric. `index.ts` tops every chapter up until the targets above are met, spreading engines so no engine gives more than about 12% of a chapter. Answers are computed, and `scripts/verify-v3.ts` re-solves them independently.

**Add-on labs (per school).** The **Scratch Lab** (formerly *Coding Lab*), the **Python Lab** and **Kaushal Bodh** are given only to schools that have taken them. The super-admin switches each one on or off on *HQ → Schools → Edit → Add-on labs* (audit-logged); the HQ school list has a *Labs* column showing what each school has. A new school starts with all three off. When a lab is off, it is left out of the student and teacher menus, its pages show "not switched on for your school", and its server actions and file routes refuse requests; students' work is kept and comes back when the lab is switched on again. Data: `School.scratchLab`, `School.pythonLab` and `SchoolKaushal`; code: `src/lib/labs.ts`, `src/app/actions/labs.ts`, and a `layout.tsx` in each lab's student and teacher folders. The web addresses stay `/student/coding` and `/teacher/coding` for the Scratch Lab. If a school has Kaushal Bodh but not the Scratch Lab, the Class 6 Scratch project asks students to use the school's own Scratch editor and tick the step themselves. In the demo data, Demo Public School has all three labs and its Noida branch has none.

**Scratch Lab (v1.1).** Block-based programming in the browser for Classes 3–8, using the open-source Scratch 3 editor (scratch-gui 4.1.7 by the Scratch Foundation, BSD-3-Clause — the last BSD release; later releases are AGPL-3.0). `scripts/fetch-scratch-editor.mjs` downloads it into `public/scratch-editor/` after `npm install` and before `npm run build` (about 85 MB, not committed); our loader (`index.html`, `bridge.js`) starts it and talks to the page through `postMessage` (same origin only). Programs run in the student's own browser, so the server only stores the project files (`.sb3`, up to 10 MB, overwritten on each save).
- **Students** (*Scratch Lab* in the menu): the teacher's exercises for their class (starting from a copy of the starter program, if there is one) and their own programs; Save (and autosave every minute while there are changes), Full screen, and *Save and hand in*. Handed-in work is view-only until the teacher marks it or returns it; marks and feedback show on the exercise.
- **Teachers** (*Scratch Lab*): set an exercise for one of their classes (title, instructions, marks, due date, an optional starter: an uploaded `.sb3` or one of their own programs), see every student's status, open a student's program to run it (view only), give marks and feedback or return it for changes, and keep their own programs.
- **Course** (*Coding lessons* in the Scratch Lab): 80 chapters of theory for Classes 3–8 (12, 12, 14, 14, 14, 14), following the school's Scratch curriculum. Each chapter has a goal, *Learn it*, example scripts drawn as Scratch 3 blocks (scratchblocks 3.6.4, MIT), *Remember*, *Words to know*, the guided activity and task, *Try it* steps, and a quick check with hidden answers. Students get *Try it in the Scratch Lab* (a new program named after the chapter); students see only their own class's lessons (other classes' lesson, practice and test pages send them back to their own); teachers can browse any class and *Set this chapter's task as an exercise* (prefilled, editable). Content: `prisma/content/scratch/c3.ts`–`c8.ts`; `src/lib/__tests__/scratchCourse.test.ts` checks the counts and that every example parses into real Scratch 3 blocks.
- **Practice questions**: 8 per chapter (640 in all, `prisma/content/scratch/practice/p3.ts`–`p8.ts`): multiple choice, true/false and type-a-number, many asking students to read a script drawn as blocks. Students answer on the chapter page and press *Check my answers*; the server marks them and only then sends the right answers and explanations. Best score, last score and tries are saved (`CodingPracticeResult`), shown on the lesson list, and earn 10 XP for each correct answer beyond the student's previous best. Teachers see each student's results on the chapter page for their sections of that class and can try the questions themselves (not saved). Options of 4-choice questions are shown in a fixed shuffled order.
- **Chapter tests**: 10 more questions per chapter (800 in all, none repeated from practice; `prisma/content/scratch/tests/t3.ts`–`t8.ts`), 15 minutes. *Start the test* opens a timed attempt (`CodingTestAttempt`); answers are saved to the server as the student works, so a reload or closed tab loses nothing, and the test is handed in automatically when the time runs out (with a minute's grace for slow connections; after that only answers saved in time count). After handing in, students see their marks, their answer, the right answer and the explanation for every question. The **first** attempt is the score teachers see and earns XP (2 per mark); retakes are allowed for practice. Teachers see first score, best score and attempts per student on the chapter page, and can print a question paper with an answer key on a separate page.
- **When students can take a test**: on *Coding lessons → Class N*, a teacher sets each section to *All tests open all the time* (the default) or *I open each test*, then opens and closes chapter tests one at a time (also from the chapter page). A student who has started a test can finish it after it is closed.
- Data: `CodingExercise`, `CodingProject` (files are `StoredFile`s). Access rules: `src/lib/coding.ts` (owner; staff of the owner's school; students of the exercise's class for starters); routes: `/api/coding/projects/[id]/file` (GET/PUT), `/api/coding/exercises/[id]/starter`. Demo: one exercise per class (Class 3 "Make the cat dance" with a hand-in to mark, Class 4 "Fix the square walk" with a buggy starter), from `prisma/content/coding/`.
- Trademarks: the Scratch name, logo and cat belong to MIT and may not be used to promote derived products, so the feature is called *Scratch Lab* and only credits the Scratch editor. The editor's sprite and sound libraries load from Scratch's servers (internet needed for those).

**Python Lab.** Real Python for Classes 6–8, run in the student's browser: nothing to install and no code runs on the server. `scripts/fetch-pyodide.mjs` downloads Pyodide 0.27.7 (CPython compiled to WebAssembly, MPL-2.0) into `web/public/pyodide/` after `npm install` and before `npm run build` (about 14 MB, not committed). Programs run in a Web Worker (`web/public/python/worker.js`), so a program that never ends cannot freeze the page: **■ Stop** or the time limit (10 s for Run, 5 s per test when checking) ends the worker and a new one starts.
- **Levels:** Class 6 → Level 1 *Hello, Python!* (Meet Python and IDLE, more with print(), variables, data types, input), Class 7 → Level 2 *Making decisions* (operators and f-strings, comparisons and logic, if/else, elif, nested decisions), Class 8 → Level 3 *Loops, lists and functions* (for, while, loop patterns with break/continue and nested loops, lists, functions). Topics follow the usual Grade 6–8 computer-book order; all text, programs and questions are our own.
- **Each chapter** (15 in all): *Learn it*, 3 runnable examples (*Run it, change it*), *Remember*, *Words to know*, *Common mistakes*, a quick check, **3 exercises**, 8 practice questions and a 10-question, 15-minute chapter test (45 exercises, 270 questions).
- **Running a program:** a code editor with line numbers (Tab = 4 spaces, Enter keeps the indent and adds 4 after a `:`, Ctrl + Enter runs), an **Input** box (one line for each `input()`, typed before Run; prompts and typed lines are echoed like a console), and errors explained in plain words (NameError, TypeError, IndentationError…) with the line marked.
- **Exercises:** *Check my program* runs the program once for each test with that test's input and compares the output with the expected output (spaces at line ends and blank lines don't count; prompts of `input()` are not part of the output). Some exercises also check the code itself, e.g. that it uses a for loop (comments and strings are ignored). The program and the number of tests passed are saved (`PythonExerciseResult`); the first full pass earns 30 XP and shows a model answer. Because programs run in the browser, the server re-checks only the code checks, not the outputs — treat exercise results as practice evidence, and the chapter test as the marked score.
- **Practice and tests** work like the Scratch Lab's (`PythonPracticeResult`, `PythonTestAttempt`; first attempt counts; XP as for Scratch Lab tests). Teachers open tests per section (unlock kind `PYTHON_TEST`; the *All tests open all the time* switch is shared with the Scratch Lab).
- **Students:** *Python Lab* in the menu (Classes 6–8 only; also linked from the Scratch Lab page); their own level only. **Playground** (`/student/python/playground`): any program, kept in that browser.
- **Teachers:** *Python Lab* in the menu: all three levels, model answers under every exercise, a progress table (exercises solved per chapter) and, per chapter, each student's exercises (click to read their program), practice best and first test score; the test questions with answers; a playground for demonstrations.
- Content: `web/prisma/content/python/c6.ts`–`c8.ts` (types in `types.ts`). `npx tsx scripts/check-python-lab.ts` runs everything with real Python (`python3` or `python`): every model answer must pass its tests and code checks, starters must not already pass, every example must run, and every type-a-number answer must match what the code prints; `src/lib/__tests__/python.test.ts` runs it when Python is installed, and checks the course structure and the output checker.

**Computer modules (v1.2).** Seven modules, each in six parts, Level 1-A to 3-B: Computer fundamentals, Operating systems, Office applications, Internet, Digital citizenship, Computing and Web (algorithms, number systems, HTML/CSS, databases, networks), and Emerging technology (smart devices and robots, sensors, artificial intelligence and machine learning, the Internet of Things, AR/VR, 3D printing, drones, cloud and big data, blockchain, and responsible use of generative AI). Lessons teach Windows 11 and Microsoft Office. The topics follow the usual Class 3–8 computer syllabus; all text and questions are our own.
- **Super-admin** (*Schools → Edit → Computer modules*): tick the modules a school may use, then choose which part each class (3–8) studies, one part per module per class (for example Class 3 → 1-A, Class 4 → 1-B). *Use the standard plan and save* sets Class 3 → 1-A … Class 8 → 3-B for every ticked module. Changes are recorded in the audit log.
- **School admins** see the plan on their home page, read-only. **Teachers** get *Computer* in the menu when the school has any module: lessons to teach from, practice questions (checked but not saved), and each student's lesson scores and first unit-test score.
- **Students** get *Computer* in the menu (it replaces *Me* in the phone bar; the header avatar still opens *Me*). They see only their own class's parts. Each lesson has the idea with diagrams, *Do it on the computer* steps, key words, mix-ups, an activity, 15 practice questions (best score kept, XP for new correct answers) and a 10-question practice test shown one question at a time. Each part ends with a timed 10-question unit test; the first attempt is the score teachers see.
- **Class slides:** every unit has a PowerPoint deck (about 45–50 slides): the lessons' ideas with their diagrams and tables, *Do it on the computer* steps, key words, mix-ups, the activity, four quick-check questions per lesson (each followed by an answer slide; answers and explanations are also in the speaker notes), and a wrap-up with the unit test. Teachers download it from the unit page (**📊 Class slides**). The super-admin can download, edit and upload a unit's deck under **HQ → Class slides → 🖥️ Computer modules**, just like chapter decks. Built on demand by `src/lib/computerSlides.ts` (route `/api/computer-slides/[unit]`).
- **Practice test per lesson:** a separate set of 10 new questions, shown one at a time. The student answers, presses *Check* and sees at once whether it is right, with the answer and the explanation; at the end there is the score and a review of every question. Untimed and retakeable; the best and last score are kept (`ComputerQuizResult`, XP for new best marks) and shown on the student's unit page and in the teacher's results table. Teachers can try it from the lesson page. Answers are checked on the server only. Routes: `/student/computer/[unit]/[n]/quiz`, `/teacher/computer/[unit]/[n]/quiz`.
- **Printable worksheets:** on the teacher's unit page, **🖨️ Worksheet** prints the unit's practice questions lesson by lesson (with a screen picture from each lesson and a key-words table), and **Answer key** prints the same sheet with answers and explanations. A single lesson can be printed (`?lesson=n`). Options are in the same order as online, so the answer is not always (a).
- **Practicals (computer work inside the platform):** 126 practicals, one per lesson in all 42 parts. No real software is needed. Each one opens a simulated app on the page next to a task list, and tasks tick themselves as the student does them. Ticked tasks are saved (`ComputerPracticalResult`), and the teacher's results table shows how many practicals each student has finished. Teachers can try any practical from the unit page; nothing is saved for teachers. Simulated apps:
  - **Windows:** mouse skills, keyboard typing, a Windows-style desktop (Start menu, taskbar, windows that snap, minimise and maximise, settings) and File Explorer (folders, rename, copy/move, Recycle Bin, sort and search, file extensions, sharing).
  - **Office:** Paint, a Word-style writer (formatting, tables, layout, mail merge), a PowerPoint-style slide maker (themes, transitions, animations, slide show) and a spreadsheet with a real formula engine (SUM/AVERAGE/MAX/MIN/COUNT/IF, relative and absolute references, sort, filter, charts).
  - **Internet:** a browser with made-up sites, search operators, tabs, favourites and history, and SchoolMail (compose, Cc/Bcc, reply, forward, attachments, spam).
  - **Computing:** a robot to program with loops, an HTML/CSS editor with a live preview, a database (datasheet, design view, forms, queries, reports) and binary cards.
  - **Activities:** sort into boxes, put steps in order, spot the warning signs (phishing email, pop-up, stranger chat, cyberbullying, an untrustworthy AI chatbot, an unsafe smart-camera setup, generative-AI misuse) and a strong-password maker. The password is never stored; only the checks are recorded.
  - **Screenshots in the lessons:** each lesson page has a **📸 See it on screen** section with real screenshots of its practical, taken by running the practicals in a browser. Practicals in a simulated app have two pictures, the app when it opens and the finished work. Activity practicals have one picture of the activity in progress, which does not give the answers away. Every picture has a caption. The files are `web/public/practicals/<unit>/<id>-start.webp` and `-done.webp`. The list of pictures and their sizes is `src/lib/practicals/shots.ts`; it is regenerated whenever the pictures are taken again. The component is `src/components/PracticalShots.tsx`. The same screenshots are in the **printable worksheets**: after each lesson's questions there is a practical box with the pictures, their captions and the practical's tasks as a tick list; it is left out of the answer key. They are also in the **class slides**: after the *Do it on the computer* slides, each screenshot has its own slide with its caption, followed by a *Practical: your tasks* slide; the slides use JPEG copies so they open in any PowerPoint. Captions are shared in `src/lib/practicals/shotText.ts`.
  - **Code:** the content is in `src/lib/practicals/content/` (one file per module), the app models in `src/lib/practicals/apps/` and the screens in `src/components/practicals/apps/`. Routes: `/student/computer/[unit]/practical/[id]` and `/teacher/computer/[unit]/practical/[id]`. Tests: `practicals.test.ts`, `sheetEngine.test.ts` and `htmlTags.test.ts`.
- **Second edition** (`prisma/content/computer/plus.ts`): per unit, 15 harder practice questions and the 10-question practice test for each lesson, extra explanation sections (placed with `at`), and a harder unit test, merged over the first edition in `index.ts`. All seven modules have it; Emerging technology is written directly in this shape (15 practice questions and a 10-question quiz in each lesson), so it has no `plus.ts` entry.
- Content: `prisma/content/computer/`. `catalogue.ts` has the outline of all 42 parts; the lessons are in `fundamentals-1.ts`, `fundamentals-2.ts`, `os.ts`, `office.ts`, `internet.ts`, `citizenship.ts`, `computing.ts` and `emerging-1.ts` to `emerging-3.ts`. All 42 parts are written: 126 lessons, 1,890 practice questions, 1,260 practice-test (quiz) questions and 42 harder unit tests. In lesson text, `` `code` `` shows formulas and HTML tags as typed. Diagrams: `src/components/ComputerPics.tsx`; drawn screen pictures: `src/components/ComputerScreens.tsx` with one file per module (`screensOs.tsx`, `screensOffice.tsx`, `screensNet.tsx`, `screensCitizen.tsx`, `screensComputing.tsx`). Data: `SchoolComputerModule`, `ComputerClassPlan`, `ComputerPracticeResult`, `ComputerTestAttempt`. Tests: `src/lib/__tests__/computerModules.test.ts`. The demo school has all seven modules on the standard plan. A new module must be granted to each school by HQ (super-admin → school page) before its teachers and students see it.

**Kaushal Bodh (vocational projects, Classes 6–8).** 18 projects, six per class in NCERT's three kinds of work (*Work with Life Forms*, *Work with Machines and Materials*, *Work in Human Services*), following the activity plan of NCERT's *Kaushal Bodh* books. All explanations, steps, logbook prompts and questions are our own words; the NCERT book is linked (free on NCERT's textbook site), never copied or hosted. **No teacher marking:** every logbook entry is checked automatically and the progress report works itself out.
- **Super-admin** (*Schools → Edit → Add-on labs*): switch it on or off for a school (audit-logged). Switching off hides the section and keeps the logbooks. The demo school has it on.
- **Students** (Classes 6–8 only) get *Kaushal Bodh* in the menu. They choose one project for each kind of work (and may switch; earlier logbooks are kept). Each project page has what it is about, goals, materials, safety, what to know first, words to know and ideas to go further, then the **logbook**: one step per activity, plus *What did I learn from others?*, a time log and *Think and answer*. Entries can be written answers, choices, numbers, tables, checklists, photos (up to 4 per entry, taken with the phone camera) and in-platform tools. *Save and check* marks each entry at once, with green ticks or a note saying what to fix. Written answers need enough of the student's own words and may not copy the question or another answer; tables need complete, different rows; choice and number entries with a right answer are marked. The first time a step passes, the student earns 15 XP. Each project ends with a 10-question quiz, marked on the server; the best score counts.
- **Progress:** logbook steps count 80% and the quiz 20%. A project is complete when every step passes and the quiz is passed (6/10); that earns 100 XP and the badges *Skilled Hands* (first project) and *All-Rounder* (all three kinds of work). There are five skill areas (tools and materials, planning, safety, the world of work, reflection) and bands: Advanced 90%+, Proficient 70%+, Developing 40%+, Beginning.
- **In-platform tools:** **AI Trainer** (Class 7 *AI Assistant*: name classes, draw at least 5 examples each, then test the model; it is a nearest-neighbour model on a 16×16 grid). **Circuit Simulator** (Class 8 *Home Automation*: battery, switches, a bulb and a fan in parallel, then sensor rules for light, motion and temperature that must pass four test situations). **Ad Maker** (Class 8 *Creating Advertisements*: a live poster that checks it is complete, short and honest). **Scratch Lab** (Class 6 *Animation and Games*: the server checks that the student has a saved Scratch program; in a school without the Scratch Lab the student ticks the step after showing the teacher).
- **Teachers and school admins** get *Kaushal Bodh* in the menu. They see the **class progress report** (per student: project in each kind of work, steps, quiz, overall % and band, last active), class averages for the skill areas, and each student's **logbook** read-only, with photos and the check result for every entry. Each project has a page to read before class: project plan, activities, the logbook entries with their answers, and the quiz answer key. From there, **⬇ Class slides** downloads a .pptx deck and **🖨 Printable logbook** prints a paper logbook for work away from the computer.
- **Kaushal Mela:** a school gallery of completed projects, using each student's first logbook photo as the cover. Only students and staff of the same school can see the photos (route `/api/kaushal/cover/[user]/[project]`).
- **Code:** content in `web/prisma/content/kaushal/` (`g6.ts`, `g7.ts`, `g8.ts`; types in `types.ts`). Automatic checks and progress: `src/lib/kaushalCheck.ts`. Server code: `src/lib/kaushal.ts`, `src/app/actions/kaushal.ts`. Screens: `src/components/kaushal/` (`StepForm.tsx`, `tools.tsx`, `Info.tsx`, `Mela.tsx`). Slides: `src/lib/kaushalSlides.ts` (route `/api/kaushal/slides/[key]`). Data: `SchoolKaushal`, `KaushalChoice`, `KaushalEntry`, `KaushalQuizResult`. Tests: `src/lib/__tests__/kaushal.test.ts`.

**Only CBSE kinds of question (v1.0).** Every generated question in the bank is now a kind of question that the CBSE handbook asks **in that chapter** (`prisma/content/gen/v3/cbseKinds.ts` lists, for each engine and family, the chapters whose CBSE questions are of its kind; `npx tsx` check: all 8,106 generated questions fit). Generated questions of other kinds were removed, and 93 new engines (`prisma/content/gen/v3/kinds/`, family `k-…`) copy the chapter-wise CBSE kinds with new numbers: number series in the forms each chapter uses, forming numbers from digit cards, counting numbers that follow rules, missing digits, odd one out, "same theme" rules, which statements are sufficient, what MUST be true, give and take, family puzzles, queues, points games, weighing and balances, the fake ball, pouring, cuts and posts, the snail, directions and walks, paths and the most carrots on a grid, tables and pictographs, days of the week, clock angles, HCF/LCM, primes, squares and cubes, powers, bases, decimals, fractions, integers, ratios, angles, triangles, quadrilateral properties, solids, cube stacks, nets, dice, mirror letters, mirror images of grid pictures, lines and turns of symmetry, folding and punching, and the AI chapters' "identify the term / type / domain / field", fill-in and true/false questions. The bank grew from 10,207 to 10,713 live questions, and no chapter has fewer than before (`prisma/content/gen/v3/prevCounts.json`). Every key is re-solved independently (`scripts/verify-kinds.ts`), and `src/lib/__tests__/kinds.test.ts` runs every engine in every chapter it serves.

**3-D explanations for generated questions (v1.0).** 752 generated spatial questions (solids, cube stacks, nets, dice, mirror letters and grids, lines and turns of symmetry, folding and punching, painted cubes, folding a sheet, turns, arrows, walks, edges, corner dots) carry a small recipe (`Question.visual`); `prisma/content/visuals/recipes.ts` builds the step-by-step 3-D explanation from it when the solution is shown. Teachers browse them under **3-D explanations → Generated questions** (filter by kind).

**3-D step-by-step explanations (v0.9).** 146 visual-thinking questions (93 help-book, 53 CBSE; Classes 3–8: cube stacks and views, solids, dice, nets, painted cubes, paper folding and punching, symmetry and mirrors, water images, turns, clocks and rotations) have a "See it in 3-D" button with the solution: Step 1, Next, Step 2… with the scene animating between steps, drag to turn the model, and full-screen Present for teachers. Teachers can browse them all under **3-D explanations**. Built with three.js, loaded only when opened. Scenes: `prisma/content/visuals/` (pilot, folding, symmetry, turning, solids), engine: `src/components/visual3d/`, rules: `docs/SPEC.md` §6a.

**Practice at the student's level (v0.8).** Every chapter has a level for each student (Easy, Medium or Hard) and a mastery check: at least 12 answers from 2+ rounds, a weighted score of 80% and 4 Hard questions right. Practice rounds start at that level instead of always at Easy. When a chapter is mastered, the home page, map, Practice page, chapter page and result page suggest the next chapter; mastered chapters can still be practised. Teachers see each student's level and mastery per chapter on the class dashboard (a student × chapter grid with each student's suggested chapter) and on the student page. Rules: `docs/SPEC.md` §9a, code: `src/lib/chapterMastery.ts`, tests: `src/lib/__tests__/chapterMastery.test.ts`.

**Help books, CBSE edition.** A second set of Classes 3–8 help books in which each chapter has the CBSE handbook's CT questions with their Teacher Handbook solutions, then an equal number of help-book questions on the same ideas: 322 / 324 / 340 / 222 / 170 / 160 questions for Classes 3–8, twice the CBSE booklet each time. The structure is the same as the new edition (cover, How to use, Learn it theory before each chapter, the questions, worked solutions at the end of each chapter, and the AI part for Classes 6–8); "More practice" is left out and the chapter questions are set in the books' style. `docs/helpbooks/cbse_edition_select.py` pairs every CBSE question with the closest help-book question in its chapter (wording, skill, picture), so every kind of CBSE question has a help-book partner; the choice is in `prisma/content/helpbook/cbse-edition.json`. Pages: `web/scripts/cbse-edition-pages.ts`; books: `merge_helpbook.py … --cbse <dir>`. See `docs/helpbooks/README.md`.

**Help books, new edition (student edition).** Every Classes 3–8 help book has the "Learn it" theory pages, the chapter's own questions with worked solutions, and then **all the CBSE Handbook questions** of the chapter (CBSE CT & AI Student Handbook 2026-27, including the Thinking Spot) with their worked solutions from the CBSE Teacher Handbook — 161 / 162 / 170 / 206 / 184 / 141 CBSE questions for Classes 3–8. Classes 6–8 books also have a **Part 2: Artificial Intelligence** with Learn it theory and each AI chapter's CBSE Exercise with worked answers (short-answer questions have lines to write on). The earlier "More practice" sets are gone from the books: their questions were not the kinds the CBSE handbooks ask, and in the platform bank only those that match a kind of CBSE question in some chapter of the class were kept (moved to that chapter; see `prisma/content/gen/v3/cbseKinds.ts`). Teacher notes and question counts are removed. See `docs/helpbooks/README.md`.

**Accuracy check (v0.7).** The whole live bank was audited. Fixed: two generator bugs found by the independent re-solve (a nearest-neighbour rule that measured weight in different units from the question, and a percentage that was rounded before checking it was a whole number), impossible values in AI decision-rule questions (negative "books borrowed"), a help-book question with garbled options ("₹ Lost 5" → "Lost ₹5"), help-book solutions that showed raw lists, and help-book solutions that did not state the final answer (all now end with it). Bar-graph titles are no longer cut off on narrow charts. CBSE handbook questions are kept as printed.

Earlier bank (v0.4) for reference: 3,728 live questions, 42–63 per CT chapter and 40 per AI chapter:

| Class | Help book | Help-book Thinking Spot puzzles | New CBSE-level CT | AI scenarios | CBSE handbook | Live total |
|---|---|---|---|---|---|---|
| 3 | 293 | 28 | 168 | — | 161 | 650 |
| 4 | 300 | 28 | 168 | — | 162 | 658 |
| 5 | 312 | 30 | 180 | — | 170 | 692 |
| 6 | 206 | 20 | 120 | 97 | 206 | 649 |
| 7 | 180 | 16 | 96 | 85 | 184 | 561 |
| 8 | 153 | 14 | 84 | 126 | 141 | 518 |

- **Help-book questions** (`prisma/content/helpbook/hb.json`, family `HELPBOOK`, codes `HB-<class>-CT-<chapter>-<label>`): all 1,580 exercise, Thinking Spot and activity questions from the *Think, Play & Solve* help books, Classes 3–8, with the books' answer keys and solutions. 722 book pictures are stored as WebP files in `public/hb/`. They start **Approved**. Thinking Spot items feed Puzzle of the Day. The extraction scripts are in `docs/helpbooks/` (see its README).
- **New CBSE-level CT questions** (`prisma/content/gen/cbse_level.ts`, `cbse_level2.ts`, `cbse_level3.ts`, 50 families): longer, multi-step questions written to match the difficulty and length of the CBSE handbook exercises (ordering and seating clues, coding/decoding, clocks and calendars, number machines, working backwards, counting figures, painted cubes, bases and Roman numerals, ratio and money plans, and more). Different numbers and settings from the book questions, same topics. `CBSE_PLAN` in `prisma/content/gen/index.ts` maps them to chapters and tops each CT chapter up to at least 40 with the help-book and CBSE questions. They start **Awaiting approval**.
- **AI scenarios** (`prisma/content/gen/scenario.ts`): scenario questions of 40–60 words (training data and bias, accuracy and confusion counts, train/test splits, rule-based vs learning systems, ethics, online safety, the AI project cycle; water, plants, animals, food chains, maps, rainfall, waste, energy, travel, family and queues). Auto-marked, answers computed. They start **Awaiting approval**.
- **CBSE handbook questions:** see the section above. They are not changed.
- **The earlier bank (4,861 easier questions) is retired.** Retired questions are kept in the database (so past attempts and results still show) but are not used in practice, tests, homework, the library, slides or Puzzle of the Day. Library tests, worksheets, papers, modules and class slides are rebuilt from the new bank by `npm run seed`.

The rest of this section describes the picture families. They are now retired with the earlier bank, but the code and drawing kinds are still used by the studio and by CBSE pictures:

- **Picture questions** (`prisma/content/gen/pictures.ts`, `pictures2.ts`): every chapter has 8 picture questions on top of its 40 (`PICTURE_PLAN` picks the picture families that suit each chapter). There are 52 picture families (counting each sorting topic separately):
  - *Shapes and space:* mirror images, water images, quarter/half turns, completing a symmetric picture, spot-the-flipped-one, cube towers, angle types, parallel/perpendicular lines, area and perimeter on a grid, area models (distributive law).
  - *Grids and maps:* robot moves, shortest path round rocks, grid references and compass directions.
  - *Numbers:* abacus place value, number lines (whole numbers, integers, decimals), animal jumps on a number line, number grids (primes, multiples), fraction pictures (name, pick, compare, equivalent), sharing, arrays, square numbers, binary dot cards.
  - *Patterns:* turning arrows, growing dots, two-change sequences, bead patterns, bead ratios, matchstick patterns (with the rule 3n + 1).
  - *Measuring and money:* rulers (including not starting at 0), balance scales, measuring jugs, coins and notes, calendars, clocks (including a clock in a mirror).
  - *Data and EVS:* bar graphs and pictographs with topic themes (rainfall, water, electricity, waste, farm), counting coloured shapes, sorting pictures (fruit/vegetables, animals, plants, transport, wet/dry waste) and odd one out.
  - *AI:* an AI's right/wrong answers (accuracy), and unbalanced training photos (which animal will it get wrong; how many photos to add for fairness).

  Sample screenshots: [docs/screenshots/picture-questions-samples.png](docs/screenshots/picture-questions-samples.png) and [docs/screenshots/picture-questions-more-samples.png](docs/screenshots/picture-questions-more-samples.png).

  Pictures are stored as small JSON drawing specs (`src/lib/figures.ts`) and drawn as sharp SVG (`src/components/Figure.tsx`) with a bright palette on a white panel, so they look the same in light/dark mode and in print. Colours that look alike (red/pink, orange/yellow, green/teal) are never used together in one question, and only widely supported emoji are used. Answer options can themselves be pictures. Pictures show in practice, tests, homework, results, the question bank, worksheets and printed papers; the Word (.docx) export marks picture questions and points to the printable version.
- Generated items are stored with `source = GENERATED` and their family id. They are usable straight away, labelled "Generated", and wait in the approval queue (see **Approving questions**).
- Multiple-choice options are reordered when loaded so the correct answer's position is balanced.
- Tests (`src/lib/__tests__/`) check every chapter reaches 40 and every answer key is valid. They also check for duplicates, broken text, the difficulty mix and answer balance, recompute answers for several families, and confirm the bank is the same every time it is generated.

**Before release:** subject experts should work through the approval queue (`/review`) for the generated questions.
