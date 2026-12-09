# Hitbullseye CT & AI — Product Specification

Version 0.2 · November 2026 · Status: draft for review

This document specifies the complete Hitbullseye solution for the CBSE Computational Thinking and Artificial Intelligence (CT & AI) curriculum, Classes 3–8. It is the working spec for the platform being built in this repository.

---

## 1. Positioning

**What CBSE already gives schools for free** (verified against the official documents, March–April 2026):

- Curriculum framework for Classes 3–8.
- Student Handbook and Teacher Handbook per class. The Teacher Handbooks include an answer and a worked solution for every question, CT-skill tags on every question, and timed lesson plans for activities.
- Teacher training: regional workshops, district workshops, expert talks, and DD PM e-Vidya videos.
- Announced as "coming soon": an AI project list with rubrics, and short concept handouts for the AI sections.

**What Hitbullseye sells: everything CBSE gives, made usable at scale.**

| Gap in CBSE resources | Hitbullseye product |
|---|---|
| About 10–13 questions per chapter only | Large graded question bank: practice, revision, retests |
| No tests, papers, or assessment tools | Test generator (online + print), chapter/term papers, rubric and observation-journal tools |
| CT is taught inside Maths and EVS (TWAU) periods | Chapters follow the handbooks; subject links show where each chapter connects to EVS |
| Two 20-hour projects/year required, no implementation material | Session-by-session project kits built on CBSE's project list |
| PDFs only | Online practice, auto-marking, gamification, analytics |
| One-off training | In-school onboarding and ongoing support |

**Rule:** we never reproduce CBSE handbook questions. All items are original. Where useful we reference CBSE material by chapter and question number.

---

## 2. CBSE curriculum facts (source of truth)

| | Classes 3–5 (Preparatory) | Classes 6–8 (Middle) |
|---|---|---|
| Hours/year | 50 (indicative) | 100: 40 Advanced CT, 20 AI, 40 projects (2 × 20 h) |
| Delivery | Integrated into Maths and TWAU; follows the NCERT Maths chapter sequence | CT inside Maths (and other subjects); AI is a separate strand |
| Taught by | Maths and subject teachers | Subject teachers (CT); Computer teacher (AI and projects) |
| Assessment | Written tests with CT puzzles; group activities (e.g. treasure hunts); Teacher Observation Journal | Written tests, group activities, practical exams, observation journal, thematic projects, reflections, rubrics |
| AI | None | 4 chapters × 5 h per class |
| Start | Session 2026-27 (CBSE Circular 18/2026, 13 April 2026) | |

**CT skill strands** (learning outcomes, all classes): Abstract Thinking, Pattern Recognition, Decomposition, Algorithmic Thinking.

**Additional competency tags** used in the Teacher Handbooks: Generalisation, Evaluation.

**Chapter structure** (CBSE handbook chapter = our unit):

- **Class 3 (14):** What's in a Name?; Toy Joy; Double Century; Vacation with My Nani Maa; Fun with Shapes; House of Hundreds – I; Raksha Bandhan; Fair Share; House of Hundreds – II; Fun at Class Party!; Filling and Lifting; Give and Take; Time Goes On; The Surajkund Fair.
- **Class 4 (14):** Shapes Around Us; Hide and Seek; Patterns Around Us; Thousands Around Us; Sharing and Measuring; Measuring Length; The Cleanest Village; Weigh It, Pour It; Equal Groups; Elephants, Tigers, and Leopards; Fun with Symmetry; Ticking Clocks and Turning Calendar; The Transport Museum; Data Handling.
- **Class 5 (15):** We the Travellers – I; Fractions; Angles as Turns; We the Travellers – II; Far and Near; The Dairy Farm; Shapes and Patterns; Weight and Capacity; Coconut Farm; Symmetrical Designs; Grandmother's Quilt; Racing Seconds; Animal Jumps; Maps and Locations; Data Through Pictures.
- **Class 6:**
  - CT (10): Patterns in Mathematics; Lines and Angles; Number Play; Data Handling and Presentation; Prime Time; Perimeter and Area; Fractions; Playing with Constructions; Symmetry; The Other Side of Zero.
  - AI (4): Introduction to Artificial Intelligence and Everyday Examples; Basic Data Concepts; Simple Pattern Recognition and Decision Making; Ethics and Digital Responsibility.
- **Class 7:**
  - CT (8): Large Numbers Around Us; Arithmetic Expressions; A Peek Beyond the Point; Expressions using Letter-Numbers; Parallel and Intersecting Lines; Number Play; A Tale of Three Intersecting Lines; Working with Fractions.
  - AI (4): AI Domains and Applications; AI in Industries; Data Visualization and Analysis; Ethics and AI Bias Awareness.
- **Class 8:**
  - CT (7): A Square and a Cube; Power Play; A Story of Numbers; Quadrilaterals; Number Play; We Distribute Yet Things Multiply; Proportional Reasoning.
  - AI (4): AI Project Lifecycle; Artificial Intelligence and Its Applications; Data and Fairness in AI; Ethics and Responsible AI.

There are no EVS chapters: CBSE teaches Classes 3–5 CT inside Maths and The World Around Us periods using the Maths-based handbook chapters above. (EVS themes added in early versions were removed in v0.5.1.)

---

## 3. Users and roles

| Role | Primary goals |
|---|---|
| Student | Practise, attempt assigned work and tests, see progress, earn rewards |
| Teacher (Maths / subject) | Assign practice and tests, generate papers, track class and skill progress |
| Teacher (Computer) | AI chapters, projects, rubric marking |
| School admin / Principal | Setup, users, coverage and usage, school-wide reports |
| Content team (Hitbullseye) | Author, review and publish questions, worksheets and project kits |
| Parent (Phase 3) | View child's progress and assignments (consent-gated) |
| Hitbullseye super-admin | Tenants, subscriptions, global content |

Multi-tenant: each school is a tenant. Users belong to one school. A teacher is mapped to class-sections and subjects.

---

## 4. Modules

1. **Curriculum and content.** Class → Part (CT / AI) → Chapter → Learning outcomes; skill tags.
2. **Question bank.** Original items with full metadata (§5), review workflow, versioning.
3. **Practice.** Self-paced, chapter- or skill-wise, 15 questions per round. A round first covers every kind of question the chapter has (format, picture questions, CBSE book questions) and every skill, then follows adaptive difficulty; instant feedback with worked solutions. CBSE book-question rounds cover all of a chapter's CBSE questions in book order.
4. **Assignments and homework.** Teacher-assigned question sets with due dates; online or printable.
5. **Tests and test generator.** Blueprint-driven paper assembly; online delivery or print (PDF and DOCX) with answer key (§7).
6. **Projects.** Kits mapped to CBSE's project list: sessions, worksheets, datasets, submissions, rubric marking.
7. **Observation journal and rubrics.** Teacher records observations against CT skills; rubric library.
8. **Gamification.** XP, levels, badges, streaks, Puzzle of the Day, class challenges, leaderboards (§8).
9. **Analytics and dashboards.** Student, teacher/class, school; skill mastery; item analysis (§9).
10. **Administration.** School setup, bulk user import, class mapping, academic session.
11. **Content authoring (CMS).** Author → reviewer → publish; bulk import (CSV/JSON).

---

## 5. Question schema

| Field | Notes |
|---|---|
| `id` / `code` | Stable code, e.g. `C6-CT-03-PR-0012` (class, part, chapter, skill, serial) |
| `classLevel` | 3–8 |
| `chapterId` | Maps to CBSE handbook chapter |
| `skills[]` | ≥ 1 of: ABSTRACT, PATTERN, DECOMPOSITION, ALGORITHMIC, GENERALISATION, EVALUATION, AI_CONCEPT, DATA, ETHICS |
| `learningOutcome` | Free text or LO id from the framework |
| `type` | MCQ, MULTI (multi-select), TRUE_FALSE, FILL_BLANK, NUMERIC, ORDER (sequence), MATCH, SHORT (teacher-marked), plus future: GRID, DRAG_DROP, IMAGE_HOTSPOT |
| `difficulty` | 1 Easy, 2 Medium, 3 Hard (calibrated later from pilot data) |
| `stem`, `media` | Markdown text; images/diagrams |
| `options`, `answer` | JSON per type; accepted variants for FILL_BLANK / NUMERIC |
| `solution` | Required. Step-wise reasoning in the CBSE Teacher Handbook style (steps, pictures where needed via `solutionFigures` and "[fig:n]", closing "Hence, option … is the correct answer."), not just the key |
| `hint` | Optional; used in practice mode only |
| `marks`, `timeSec` | Default marks and expected time |
| `language` | `en` (Hindi variant planned) |
| `status` | DRAFT → IN_REVIEW → PUBLISHED → RETIRED |
| `author`, `reviewer`, `version` | Audit trail |
| `stats` | Attempts, p-value (proportion correct), mean time, distractor counts (computed) |

**Quality bar:** original, unambiguous, single defensible answer, age-appropriate language, Indian context, no colour-only cues, worked solution present, reviewed by a second person.

**Year-1 content targets (per class):**
- about 40 practice items per CT chapter
- 50 per AI chapter
- 1 chapter test per chapter
- 2 term papers
- 4 practice papers
- 20 Puzzles of the Day per month
- Classes 6–8: 4–6 project kits

That is roughly 560–700 items per class (about 3,800 total).

---

## 6. Student experience

- **Home:** greeting, level/XP bar, streak, Puzzle of the Day, "Due soon" assignments, "Continue practice", latest badges.
- **Practice:** choose chapter or skill → 10-question set; difficulty adapts (two right → harder, two wrong → easier); hint button; immediate feedback with solution; XP awarded.
- **Assigned work and tests:** list with status (due, in progress, submitted, marked); test player with timer, question palette, flag for review, autosave, submit confirmation; results page (score, per-question review with solutions, unless the teacher hides them until the due date).
- **Progress:** skill radar (4 CT strands plus AI strands), chapter completion, history.
- **Rewards:** badges earned / locked, level, class leaderboard (if enabled).
- **Classes 3–5 mode:** larger type, fewer words, one question per screen, no leaderboard by default; each student sees their own week (XP, questions answered, accuracy), read-aloud planned.

### 6a. Step-by-step 3-D explanations

Visual-thinking questions (cube stacks and views, solids, dice, nets, paper folding and punching, mirrors, turns) can have a 3-D explanation: a short series of steps, each with a 3-D scene and a sentence. "Next step" animates the scene to the next one (cubes move apart, nets fold, paper unfolds, cards flip in a mirror or turn); students can drag to turn the model, zoom, replay a step, and teachers can use full-screen **Present** on the classroom screen. The button "See it in 3-D" appears with the solution after a practice answer, on the result page, in the question bank, in test and library views, and on the teacher page **3-D explanations** (all of them, by class). three.js is loaded only when a 3-D explanation is opened.

Scenes are data (`src/lib/visual3d.ts`): steps list objects (cubes, dice, hinged paper panels, solids, cards, mirrors, labels, lines, arrows) and a camera view; objects with the same id are tweened between steps. They are written per question in `prisma/content/visuals/` (keyed by question code) with helpers such as `cubeNet` (folds any cube net from its layout). They cover 146 questions (93 help-book, 53 CBSE) across Classes 3–8, grouped by file: `pilot.ts`, `folding.ts`, `symmetry.ts`, `turning.ts`, `solids.ts`. Every scene starts from the book picture and ends with "**Answer: option x.**". Questions whose drawings hide cubes or depend on fine line details (for example the tower-subtraction and patterned-net questions) are left as 2-D solutions; `src/lib/__tests__/visual3d.test.ts` checks that every scene belongs to a real question and is well formed.

## 7. Teacher experience

- **Home:** classes taught, pending marking, recent test results, alerts (students needing support).
- **Question bank:** filter by class, chapter, skill, type, difficulty; preview with solution; add to paper.
- **Test generator:**
  1. *Setup:* title, class, section(s), mode (online / print / both), duration, instructions.
  2. *Blueprint:* chapters, skills, difficulty mix (e.g. 40/40/20), question types, number of questions or total marks; option for sections A/B/C.
  3. *Auto-assemble:* picks items satisfying the blueprint, avoiding recently used items for that section; teacher can swap or lock individual items and reshuffle.
  4. *Versions:* A/B/C sets with shuffled questions and options.
  5. *Output:*
     - assign online (window, attempts, show-answers policy)
     - print view → PDF (school name/logo, session, instructions, answer space)
     - DOCX download
     - separate answer key with solutions
  6. Save as template.
- **Assignments:** same builder, lighter (no timer); due date.
- **Marking:** queue for SHORT answers and projects; rubric scoring; feedback comments.
- **Dashboards (§9):** class overview, skill heatmap, student drill-down, item analysis, assignment completion.
- **Observation journal:** quick-add observation (student, skill, rating 1–4, note); appears in the student profile.
- **Gamification controls:** enable/disable leaderboard per section; launch class challenges.

## 8. Gamification rules

Principle: reward **effort and growth**, not only rank. Child-safe: no public exposure outside the class, and no purchasable items.

| Element | Rule (v1) |
|---|---|
| XP | Practice: +10 per correct, +2 per attempt (effort); first-time completion of a set +20. Test: +marks × 2. Puzzle of the Day: +25 if solved. Hints reduce correct XP to +5. |
| Levels | Level n requires `100 × n × (n+1) / 2` cumulative XP (100, 300, 600 …). Named ranks: Explorer, Thinker, Solver, Strategist, Innovator, … |
| Streak | Consecutive days with ≥1 completed activity; weekends do not break a streak (school-calendar friendly). |
| Badges | First Steps (first practice), Sharp Eye (10 PR correct), Pattern Pro / Decomposer / Algorithm Ace / Big Picture (skill mastery Proficient), Puzzle Streak 5, Perfect Score, Comeback (improvement ≥ 20 pts on a retest), Helping Hand (teacher-awarded). |
| Puzzle of the Day | One per class-level per day from a curated pool; same puzzle for everyone; solution unlocks after attempt. |
| Leaderboard | Section-level, weekly XP, opt-in by teacher; shows top 10 plus own rank. Off for Classes 3–5 by default (students see only their own XP). No houses or team points. |
| Class challenge | Teacher sets a target (e.g. 500 correct answers this week); class progress bar. |

## 9. Analytics

**Mastery model (v1, transparent):** for each student × skill, take the last 20 scored responses tagged with that skill. Weight each by difficulty (1/1.5/2) and recency (newest = 1.0, decaying 5% per older item). Mastery = weighted accuracy.

| Level | Rule |
|---|---|
| Not enough evidence | < 5 responses, or a single session only |
| Beginning | < 40% |
| Developing | 40–64% |
| Proficient | 65–84% |
| Advanced | ≥ 85% |

Always show the evidence count, not just a level. Observation-journal ratings are displayed alongside but not blended into the score in v1.

**Student dashboard:** XP, level, streak, skill mastery, chapter completion, recent results, trend.

**Teacher / class dashboard:**
- KPI tiles: average score, completion rate, active students this week, items attempted.
- Skill × student heatmap.
- Chapter coverage and performance.
- "Needs support" list (2+ skills at Beginning, or no activity for 7 days).
- Test result distribution.
- Item analysis per test: % correct, distractor choice counts, average time, flag items with p < 0.25 or p > 0.95.

**School dashboard:** usage by class and section, coverage vs pacing, skill mastery by grade, teacher activity.

### 9a. Chapter mastery, practice level and the suggested next chapter

`src/lib/chapterMastery.ts`, from the student's graded answers in a chapter (the last 20, weighted as above: Hard counts double, newer counts more):

| | Rule |
|---|---|
| Level (where a practice round starts) | Easy until 5 answers or below 60%; Medium from 60%; Hard from 75% |
| Mastered (3 stars) | at least 12 answers from 2+ rounds, score ≥ 80%, and 4+ Hard questions right among the last 20 (≥ 70% of the Hard ones) |
| Stars | 1 = 3+ answers; 2 = 6+ answers and ≥ 60%; 3 = mastered |

Inside a round, two right in a row moves one step harder and two wrong one step easier (skips don't count); the round still covers every kind of question in the chapter, so a few easier ones appear even at Hard. Skill practice starts at the level of the student's answers for that skill.

**Suggested chapter:** the first chapter in book order that is not mastered, so islands are done in order and a student is never sent ahead while earlier islands are untouched (answers in a later chapter, e.g. from a test, do not move it). CT and AI keep their own order: the suggestion stays in the world where most of the last 15 answers are (CT for a new student) and moves to the other world once every island in this one is mastered. A new student starts at Chapter 1. The suggestion shows on the home page, the map, the Practice page, the chapter page and the result page after a round; mastered chapters stay open for practice. Teachers see the same data: the class dashboard has a student × chapter grid (E/M/H level or 🏆, hover for score, answers and Hard right; a "Mastered" count per chapter; each student's suggested chapter), and the student page lists every chapter with level, score and what is still needed. Mastery follows recent work, so a chapter can drop back if later answers are weaker.

## 10. Non-functional requirements

- **Privacy (India DPDP Act 2023 and Rules):**
  - verifiable parental consent for under-18 accounts (collected via school)
  - collect the minimum data (name, class, roll number; no phone/email needed for students)
  - no behavioural advertising or tracking
  - data stays within the school tenant
  - deletion and export on request
  - audit log of admin actions
- **Security:** hashed passwords (bcrypt), HTTP-only session cookies, role-based access checks on every server action, tenant isolation on every query.
- **Performance:** works on low-end Android and shared smart-class PCs; pages < 200 KB JS where possible; test autosave tolerant of network drops.
- **Accessibility:** WCAG 2.1 AA target; no colour-only meaning; keyboard navigable.
- **Localisation:** all UI strings externalised; Hindi in Phase 2.
- **Print:** A4 print stylesheet; DOCX export.

## 11. Architecture

| Layer | Choice | Reason |
|---|---|---|
| App | Next.js (App Router) + TypeScript | One codebase for UI and server; server actions; easy deploy |
| DB | PostgreSQL in production; SQLite for local dev/prototype | Prisma ORM keeps the schema portable |
| ORM | Prisma | Typed queries, migrations |
| Auth | Own session auth (bcrypt + signed cookie), roles | No third-party data sharing for children's accounts |
| UI | Tailwind CSS | Fast, consistent |
| Charts | Recharts | Simple, accessible |
| Documents | HTML print view → PDF via browser; `docx` library for Word | No heavy server dependencies |
| Hosting | Docker container + managed Postgres (India region, e.g. AWS Mumbai) | Data residency |
| Media | S3-compatible storage (Phase 2) | |

**Core entities:**
- School, AcademicSession
- User (role), ClassSection, Enrollment, TeacherAssignment
- Chapter, Question
- Assessment (kind: PRACTICE / ASSIGNMENT / TEST / PUZZLE), AssessmentItem, AssessmentAssignment (to sections)
- Attempt, Response
- XpEvent, Badge, UserBadge
- Observation
- Project, ProjectSubmission, Rubric

## 12. Roadmap

| Phase | Scope | Target |
|---|---|---|
| **0 — Prototype (this build)** | Auth and roles; curriculum for all classes; sample original questions (Class 3 and Class 6); student practice, tests, results, XP/levels/badges/streak, Puzzle of the Day, leaderboard; teacher question bank, test generator (online + print + DOCX + answer key), class dashboard, skill heatmap, item analysis; observation journal | Now |
| 1 — MVP pilot | Content for all 6 classes (Year-1 targets); admin bulk import; assignments; short-answer marking; rubric engine; Postgres + deployment; 5–10 pilot schools | Feb–Mar 2027 |
| 2 — Launch 2027-28 | Project kits module; school dashboard; Hindi; PWA/offline; parent view; content CMS with review workflow | Apr 2027 |
| 3 — Growth | Adaptive recommendations; inter-school CT challenge/Olympiad; class challenges; more item types (grid, drag-drop); LMS/ERP integration, SSO | 2027-28 |

## 13. Open questions

1. Pricing model: per student per year vs school licence.
2. Bundling print books with platform access.
3. Content team size and authoring timeline for about 3,800 items.
4. Hosting provider and budget.
5. Brand name for the product.
6. Whether to run a Hitbullseye CT & AI Olympiad as lead generation.

---

## 14. v0.2 additions (built)

### 14.1 Who manages what

| Role | Area | Manages |
|---|---|---|
| Hitbullseye super-admin | `/hq` | Schools (create, suspend), each school's first admin login, platform usage; approves content |
| Hitbullseye content team | `/studio` | Questions (editor with live preview, CSV import, draft → review → published → retired, second-person approval), resources (lesson plans, worksheets, templates, files, links), project kits (milestones, teacher guides, rubrics), subject connections |
| School admin | `/admin` | Class sections; teacher ↔ section mapping (CT / AI / Projects); teachers and admins; students (add, edit, move, deactivate); Excel/CSV bulk import with row-by-row validation; password resets; printable login slips; activity log |
| Teacher | `/teacher` | Tests, homework, marking, projects, observation journal, class challenges, leaderboard |

New staff get a temporary password and must change it at first sign-in. Students don't need an email.

### 14.2 Projects (Classes 6–8: 2 × 20 h; Classes 3–5: optional)

- **Kit:** driving question, subjects, skills, 4–6 milestones (Define → Collect → Explore → Create → Present → Reflect), with a student task, teacher guide and deliverable for each, plus a 4-level rubric.
- **Flow:**
  1. The teacher launches a kit for a section; teams are made automatically and can be edited.
  2. Teams submit each milestone (text, link, photo or file).
  3. The teacher approves the submission (+30 XP each) or sends it back with feedback.
  4. The teacher scores the rubric; every student writes an individual reflection.
  5. The best work goes into the class showcase.
- **Seeded kits:**
  - Class 3: My Morning Robot
  - Class 5: Water Detectives
  - Class 6: Weather Watchers
  - Class 7: Nutri-Quest
  - Class 8: Game On!
- Themes follow CBSE's webinar examples and will be re-mapped when CBSE publishes its official list.

### 14.3 Homework

- An assignment combines auto-marked questions with up to 3 activities (written answer and/or photo upload).
- Short-answer questions are teacher-marked.
- The marking queue shows the student's work, the model answer, marks and feedback. The score updates and the student sees the feedback.

### 14.4 Cross-subject connections

- Every CT chapter is linked to its NCERT Maths chapter (the CBSE companion-book model).
- Chapters also carry authored links to EVS, Science, Social Science, English, Art, PE, Computer Studies and daily life, each with a one-line "how" and an activity idea.
- **Teachers:** curriculum map (chapters × skills × subjects), a chapter planner, and printable worksheets with answer keys.
- **Students:** "Where else will you use this?" on each chapter page.

### 14.5 Gamification v2 and student design

- **Design:** a separate playful theme ("Think Quest"), with rounded type, chunky buttons, a mascot ("Bitto"), confetti on correct answers, and mobile bottom navigation. Reduced-motion is respected.
- **Adventure map:** chapters are islands in worlds (Thinking Islands = CT, AI Galaxy). Each island earns 0–3 stars:

  | Stars | Rule |
  |---|---|
  | 1 | ≥ 3 answers |
  | 2 | ≥ 6 answers and ≥ 60% correct |
  | 3 | ≥ 8 answers and ≥ 85% correct |

- **Avatar:** choose an animal buddy and background; accessories unlock at levels 2–10. Unlocks are earned, never bought.
- **Weekly missions:** practice sets, puzzles, correct answers, active days; rewards are claimed once a week.
- **Individual performance only:** no houses or team points. Students see their own week (XP vs last week, questions answered, accuracy); admins see the top students by XP this term.
- **Class challenges:** set by the teacher; a shared progress bar and a reward XP claim.
- **New badges:** Team Player, Showcase Star, Homework Hero.

## 15. Question bank at scale (v0.3)

- **Target reached:** at least 40 practice items per chapter, for all 98 chapters (3,952 items).
- **How the bank is made:**
  - Individually written items set the standard and cover each chapter's core ideas.
  - **Question families** add depth: each family is one reviewed question design with varied numbers and settings, and its answer and solution are computed.
  - **Situation banks** (hand-written real-life cases with known categories) power the AI families.
- **Governance:**
  - Generated items carry `source = GENERATED` and a `family` id.
  - Approval: `Question.approval` = UNREVIEWED | APPROVED | REJECTED, with `approvedById` and `approvedAt`. Written items are seeded APPROVED, generated ones UNREVIEWED (still usable). The REVIEWER role (and SUPERADMIN) approves in `/review`, in bulk or one by one; rejecting retires the question with a reason. Editing a question resets it to UNREVIEWED. HQ → Staff accounts creates reviewer and content logins.
  - Picture questions: `Question.figure` (JSON drawing spec) and `Question.optionFigures` (specs parallel to options) are rendered as SVG by the app; specs never contain markup. Kinds: pixel grid (with mirror / water / symmetry line), grid map, shapes, sequence, arrow, dots, bar chart, pictograph, clock (optionally mirrored), cube towers, fraction (circle/bar/grid), abacus, number line (marks and jumps), ruler, balance, jug, money, emoji icons (with ✓/✗ marks), angle, lines, calendar, number grid, matchsticks, area model, binary cards, beads. Every chapter carries 8 picture questions.
  - Reviewers can approve or retire a whole family by reviewing a sample.
  - Families can be edited centrally, and the bank re-generated.
- **Next:** let the content team author families in the studio (template + parameters + solution) without code.

## 16. Year plan and content library (v0.3)

- Time: Classes 3–5 get 50 h = 75 periods of 40 min. Classes 6–8 get 60 h = 90 periods in class (40 h CT + 20 h AI; 40 h projects outside the timetable). Chapter periods are stored on `Chapter.periods`, with defaults from `src/lib/plan.ts`; content staff can edit them (Studio → Teaching plan).
- Plan: `Lesson` (one row per period: kind, month, week, term, objective, flow, refs, homework) and `LessonLog` (a section's taught periods).
- Library: `Assessment.libType` ∈ CHAPTER_TEST | WORKSHEET | ASSIGNMENT | MONTHLY | TERM | MOCK (kind LIBRARY, schoolId null, unique `code`); teachers' copies keep `sourceId`. `Resource.kind` MODULE (markdown + `meta` question ids) and VIDEO (script in `body`, scenes in `meta`; recording via `url` or `fileId`). Activity kits are `ProjectKit` rows with kind ACTIVITY.
- Targets per class: modules and chapter tests (one per chapter), 600+ practice questions, 40 worksheets, 24 assignments, 8 monthly assessments, 2 term papers, 4 full-length practice papers, 12+ projects/activity kits, 20 concept videos.

- Class slides: `src/lib/slides.ts` builds a .pptx per chapter on demand (`/api/slides/[chapterId]`) from the module, the plan and the bank.

## 17. Learn it theory (Classes 3–8)

- Content: `prisma/content/theory/` (`THEORY`, keyed `<class>-CT-<chapter>`). Each chapter has an intro, 3–5 concepts (text, points, optional figure/table, worked example, remember note) and a thinking tip. Figures use the platform's `Fig` specs, including `lettergrid` and `venn`.
- Shown in the learning module (`TheoryView`, CT chapters of Classes 3–8; the AI chapters have none), in the class slides (Introduce section), and in the help-book PDF editions (`scripts/theory-pages.ts` + `docs/helpbooks/merge_helpbook.py`).

## 18. Concept-video uploads and period names

- `Setting` (key/value) holds platform settings. `videoUploadRoles` lists the roles allowed to upload concept videos; it is empty by default, so uploading is off and the upload page does not exist for anyone. The super-admin changes it in HQ → Settings.
- Allowed roles get `/videos` (all classes): add a YouTube or video link, upload an MP4/WebM file (`POST /api/videos/[id]`, up to `VIDEO_MAX_MB`, default 200), or remove a recording. Video links/files cannot be set from Content studio unless the role is allowed.
- Videos without a recording are hidden everywhere else (library, chapter pages, year plan, print plan, learn pages); teachers and students see only recorded videos, without scripts.
- Year-plan periods are labelled by chapter (`periodLabels` in `src/lib/plan.ts`): "Chapter 1-1", "Chapter 1-2", …; "AI Chapter n-k"; "Getting started", "Term n revision", "Term n exam". `Lesson.number` stays as the internal order.
- Edited class slides: the super-admin uploads a .pptx per chapter in HQ → Class slides (`POST /api/slides/[chapterId]`, op upload/revert, max 100 MB, zip signature checked). It is stored as an internal `Resource` (kind SLIDES, status INTERNAL, code `DECK-<class>-<part>-<chapter>`), hidden from resource lists. `GET /api/slides/[chapterId]` serves the edited deck when there is one, else builds the deck; `?generated=1` always builds it.

## 19. CBSE handbook questions

- `Question.source = "CBSE"` with `sourceRef` (book, class, chapter, question). Codes: `CBSE-<class>-CT-<chapter>-<n>` and `CBSE-<class>-AI-<chapter>-<n>`.
- CT: extracted from the CBSE Teacher Handbooks (question, options, CBSE answer and solution); figures cropped from the pages as WebP in `public/cbse` and shown with the `image` figure kind. AI (Classes 6–8): end-of-chapter Exercises transcribed with CBSE's solutions; tables become multiple-choice rows; short answers are teacher-marked with CBSE's model answer.
- Students: chapter page "CBSE book questions" practice (book order, not-yet-correct first). Teachers: chapter card (print, answer key), question-bank and review filters, and a "Questions from" choice in the test generator. Library, slides and demo tests exclude CBSE questions.
- All CBSE questions start UNREVIEWED for a reviewer to check the transcription.

## 19. Question bank v0.4: CBSE handbook level

- Feedback: the earlier bank was easier and shorter than the CBSE handbook exercises. All 4,861 earlier questions now have `status = RETIRED` (kept for history; filtered out of practice, tests, homework, the library, slides and Puzzle of the Day by `status = PUBLISHED`).
- Live bank (4,448): help-book questions (1,580, `family = HELPBOOK`, `sourceRef` = book, chapter, question), CBSE handbook questions (`source = CBSE`), new CBSE-level CT families (`cbse_level*.ts`, 50 families) and AI/EVS scenario families (`scenario.ts`, 21 families).
- Help-book pictures use the `image` figure kind (`{kind:"image", src:"hb/…webp", w, h, alt}`); a picture-only MCQ shows the options inside the picture, and slides show it large with "Choose (a), (b), (c) or (d) from the picture."
- Seeding: `generateCbseLevel(have, 40, 12)` tops each CT chapter up to 40 (at least 12 new items), `generateScenario(have, 40, 20)` each AI chapter. Logic-puzzle families are solved by brute force and kept only when the answer is unique.
- Difficulty: help-book items get 3 for Thinking Spot or 45+ words, 1 for 12 words or fewer without a picture, else 2.
- Known gaps: one help-book question (Class 8 Ch 3 Q9, symbol notation) was skipped; some maths lines are shown as images; Class 3 help-book stems are short (about 20 words) by design of the book.

## 20. Skips, leaderboards, friend groups, logic games, groups of schools (v0.5)

- **Skipping:** practice skips are `Response` rows with `answer = null` and `correct = null` (excluded from accuracy, mastery and adaptivity). A skipped practice question can be answered later in the same round (`skippedQuestion` action; `saveAnswer` replaces a skipped row). Tests/homework: unanswered = no answer; "Clear my answer"; submit sends all pending saves first.
- **Leaderboards:** scopes `section | class | school | chain | group:<id>`, periods `week | all` (`src/lib/leaderboard.ts`). Public scopes include only sections with `ClassSection.leaderboard = true` (now the default for every class).
- **Friend groups:** `StudentGroup` (name, emoji, unique 6-char `code`, `schoolId`, `ownerId`) and `StudentGroupMember`. Same-school only; limits 40 members, 6 groups per student; name filter; owner can remove/delete; staff can delete (`STUDENT_GROUP_DELETED` in the audit log).
- **Logic games:** `GamePlay` (`game`, `level` 0–6, `seed`, `moves`, `timeSec`, `xp`; unique per user+game+seed). Generators and checkers in `src/lib/games` are shared by browser and server; `submitGame` verifies before awarding XP; 5 XP games a day.
- **Groups of schools:** `SchoolGroup`; `School.groupId`; role `GROUPADMIN` with `User.schoolGroupId` (accounts live in the HQ school and are listed under Staff accounts). `/group` overview; the acting school is held in the `ctai_acting_school` cookie and `requireSchoolAdmin()` scopes every school-admin page and action to it. Opening a school is written to that school's activity log.

## 21. Chapter check (v0.5.1)

- Chapters were re-checked against the contents pages of the CBSE CT & AI Student Handbooks (Classes 3–8) and match them exactly, in order: CT 14/14/15/10/8/7 and AI 4/4/4 (Classes 6–8). Two AI titles were corrected to the book wording ("Introduction to Artificial Intelligence and Everyday Examples"; "Data Visualization and Analysis").
- The 18 EVS themes for Classes 3–5 (not in the handbooks) were removed with their questions, modules, picture plans, subject-link entries and year-plan periods. The Classes 3–5 year plans keep 75 periods, now shared by the CT chapters. "EVS" remains only as a *subject* that chapters connect to.
- The help-book questions use the same chapter numbers as the handbooks.
- `content.test.ts` fails if the chapter list stops matching the handbooks.

## 22. Set sizes and picture quality (v0.5.2)

- Library worksheets and assignments: 12 questions each (`QUESTIONS_PER_SET`); picture worksheets prefer picture questions and top up.
- Help-book extraction fixes: skill-tag filter no longer drops right-side words (4th options, stem words); answer badges detected by colour; two-line and fraction options; headings excluded; crops fitted (grow while ink touches an edge, include light borders); text-only crops become stem text; book-clipped figures repaired (`hb_fix_clipped.py`). Result: 1,583 help-book questions (3 more), 633 pictures (was 722), 120 picture-option questions, no answer keys changed.
- CBSE crops re-fitted where a drawing or option row was cut (`cbse_refit.py`, `cbse_extend.py`).

## 23. Editing people and schools (v0.5.3)

- `User` gains optional `admissionNo`, `dateOfBirth`, `guardianName`, `guardianPhone` (students), `designation` (staff), `email`, `phone`.
- `/admin/people/[id]` (school admin or group admin): edit a student or staff member (`updatePerson`); `/hq/schools/[id]` (`updateSchool`), `/hq/staff/[id]` (`updateHqStaff`), group rename (`renameSchoolGroup`); `/account` contact details for non-students (`updateMyContact`). Validation with zod; activity log entries `STUDENT_UPDATED`, `STAFF_UPDATED`, `SCHOOL_UPDATED`, `SCHOOL_GROUP_RENAMED`.
- Edit forms submit by hand (not via the form action) so typed values are kept after a validation error.

## 24. Bulk edit of students in Excel (v0.5.4)

- `src/lib/spreadsheet.ts` reads .xlsx (first sheet, via exceljs) or .csv into rows keyed by normalised headings, and writes .xlsx (bold frozen header, text-formatted cells, notes on headings).
- `src/lib/bulkEdit.ts`: export columns (`STUDENT_COLUMNS`, with heading aliases), `checkBulkEdit` (match by Student ID or username; per-row changes and errors using the shared `personFields` rules; class moves; status), `applyBulkEdit`. Dates: ISO, day-first (14/08/2015, 14-08-2015, 14.08.2015) or Excel serials.
- `/api/admin/students-export?section=` downloads; `/admin/bulk-edit` uploads (`previewBulkEdit`, then `applyBulk`, which re-checks and is all-or-nothing). Activity log: `STUDENTS_BULK_UPDATED` with the changed fields.
- Bulk import of new students accepts .xlsx; `/api/admin/students-template?format=xlsx`.
- Staff bulk edit (v0.5.5): `STAFF_COLUMNS`, `exportStaffRows`, `checkStaffBulkEdit` (own role/status protected; at least one active admin after the update; Teaches parsed as `<class>-<section> <CT|AI>` items and replaces `TeacherAssignment` rows), `applyStaffBulkEdit`; `/api/admin/staff-export`; `/admin/bulk-edit?kind=staff`. Activity log: `STAFF_BULK_UPDATED`. A file of the wrong kind is refused with a clear message.
- Staff bulk import (v0.5.7): `/admin/import?kind=staff`; `src/lib/staffImport.ts` (`STAFF_IMPORT_COLUMNS`, `checkStaffImport`, `createStaff`), actions in `src/app/actions/staffImport.ts`, template at `/api/admin/staff-template[?format=xlsx]`. Teaches parsing is shared with bulk edit (`parseTeaches` in `bulkEdit.ts`). Duplicate names are matched ignoring titles (Ms., Dr.) and spacing: an error within the file, a warning against existing staff. Existing emails are an error. Usernames come from `staffUsername(name, taken)` (unique within the batch); all users and their `TeacherAssignment` rows are created in one transaction with `mustChangePassword`. Activity log: `STAFF_IMPORTED`.

## 25. More games, badges and projects (v0.6)

- Games: `src/lib/games/more.ts` adds ROBOT, NONOGRAM, JUGS, TARGET, MAGIC (generators, BFS-computed par for Robot Coder and Water Jugs, safe expression evaluator for Make the Number); boards in `src/components/games/MoreBoards.tsx`; `GamePlay.tidy`. Tests: `games2.test.ts` solves every level with several seeds.
- Badges: 17 new (31 in all); `evaluateBadges` now also runs after every solved game and when joining or creating a friend group.
- Projects: `projects2.ts` adds 19 kits (4 per class); `content.test.ts` checks four per class, unique codes, valid skills and 20 sessions for Classes 6–8.

## 26. Balanced question bank (v0.7)
- Targets per chapter (all 80): Easy = Medium = Hard (≥ 40 each); each chapter skill ≥ total/4 (CT: ABSTRACT, PATTERN, DECOMPOSITION, ALGORITHMIC) or ≥ total/3 (AI: AI_CONCEPT, DATA, ETHICS); TRUE_FALSE ≥ 16, FILL_BLANK ≥ 16, NUMERIC ≥ 14, rest 4-option MCQ; pictures ≥ 45% (CT) / 40% (AI); AI chapters ≥ 10 SHORT. Constants in `prisma/content/gen/v3/index.ts`.
- Engines (`prisma/content/gen/v3/*.ts`) return a `Problem` (story, question, sentence with a blank, computed answer, wrong answers, optional figure); `render()` turns it into MCQ / TRUE_FALSE / FILL_BLANK / NUMERIC. A true/false or fill-in version is refused when a fact appears only in the question line. True/false statements are about half true.
- The seed counts the live bank per chapter (after the help-book, CBSE, CBSE-level and scenario questions) and calls `generateBalanced`. New questions are GENERATED, PUBLISHED and awaiting approval.
- Checks: `npm run bank:check` = `scripts/audit-bank.ts` (structure and consistency), `scripts/verify-v3.ts` (independent re-solve from figure data and text), `scripts/bank-coverage.ts` (≥ 10 per filter choice per chapter). Unit tests: `src/lib/__tests__/bankV3.test.ts`.
- Teacher question bank: live questions only; counts beside each filter choice; skills limited to the class/chapter; types limited to those present; Pictures filter.

## 27. Only the CBSE kinds of question (v1.0)
- Rule: a generated question is kept only in a chapter whose CBSE handbook questions are of the same kind (`prisma/content/gen/v3/cbseKinds.ts`: engine/family → class → chapters). The v3 engines, CBSE-level families (`c-…`), scenario families (`s-…`) and the CBSE-kind engines (`kinds/*.ts`, `k-…`, each with its own `at` list) all follow it; `generateBalanced` uses only `fittingEngines(theme)`.
- Size: no chapter may have fewer live questions than before the rule (`prevCounts.json`); the generator keeps each level at ≥ 40, then fills each chapter to its earlier size, then tops up each question type, pictures and each skill the chapter's kinds practise to ≥ 12.
- Checks: `scripts/verify-kinds.ts` (independent re-solve of every `k-` question; ambiguous texts fail), `src/lib/__tests__/kinds.test.ts`, `bankV3.test.ts` (every generated question fits its chapter's kinds). Coverage requires a skill only where ≥ 20% of the chapter's CBSE questions practise it, and pictures only where its CBSE questions use them.
- 3-D explanations for generated spatial questions: `Question.visual` holds `{ kit, args }`; `visualFor(code, visual)` returns the hand-made scene for the code or builds one with `prisma/content/visuals/recipes.ts` (kits: solid, stack, net, die, letters, symCount, noSym, layers, rotSym, turns, edges, walk, painted, foldPaper, rowDots, mirrorGrid). Each built scene has 3–8 steps and states the answer by value, never by option letter (options are shuffled).

## 28. Scratch Lab (v1.1)
- Editor: the open-source Scratch 3 editor (scratch-gui 4.1.7, BSD-3-Clause), self-hosted under `/scratch-editor/` and shown in a same-origin iframe. `bridge.js` borrows the bundle's own React/ReactDOM, renders the editor with Scratch's online features off (no sharing, no account, no server create), and answers `load` / `save` messages (`ready`, `loaded`, `changed`, `saved` back). Programs run in the browser; the server stores `.sb3` files only.
- Model: `CodingExercise` (section, title, instructions, optional starter file, max marks, due date); `CodingProject` (owner, optional exercise, file, status DRAFT → SUBMITTED → MARKED, or returned to DRAFT; marks, feedback). One project per student per exercise; the starter is copied on first open.
- Rules: only the owner saves, and only a draft; staff of the owner's school can open and run it and mark exercise work; another student gets "not found". Max file 10 MB. Autosave every minute while there are changes; warning before leaving with unsaved work.
- Course (v1.2): `prisma/content/scratch` holds `ScratchClass` per class (theme, intro, chapters). A chapter has title, concepts, goal, `learn` paragraphs, optional `code` (scratchblocks text + caption), points, guided activity, task, tryIt steps, words and a quick check. Pages: `/student/coding/learn/[cls]/[n]` (Try it → new program titled `Ch n: title`) and `/teacher/coding/learn/[cls]/[n]` (set the task as an exercise for any of the teacher's sections). Blocks are drawn in the browser by `ScratchBlocks` (style scratch3), with the text shown until drawn. The test parses every example and fails on unknown ("obsolete") blocks.
- Practice (v1.3): `PracticeQ` = mcq | tf | num, with optional `code` (scratchblocks) and `why`; 8 per chapter. `publicQuestions` strips answers and shuffles 4-option MCQs deterministically; `checkCodingPractice` grades on the server, upserts `CodingPracticeResult` (userId, classLevel, chapter, total, best, last, tries) and adds XP = (new best − old best) × 10. Staff can check answers without saving. Tests: `scratchCourse.test.ts` (640 questions, valid answers, every script parses) and `codingPractice.test.ts` (number parsing, marking, no answers in the public data, answer positions spread).
- Chapter tests (v1.4): 10 questions per chapter, `TEST_MINUTES` = 15. `CodingTestAttempt` (userId, classLevel, chapter, answers JSON, startedAt, submittedAt, score, total, late). `startCodingTest` resumes an open attempt or creates one (finishing expired ones); `saveTestAnswers` autosaves until the deadline + `GRACE_MS` (60 s); `submitCodingTest` grades the submitted answers, or the saved ones if late; visiting an expired open attempt hands it in. `finishAttempt` is idempotent (updateMany where submittedAt is null) and gives XP = score × `XP.TEST_PER_MARK` only for the first handed-in attempt. Options keep a per-test shuffled order (`publicTest`), also used on the printable paper (`/teacher/coding/learn/[cls]/[n]/test`). Tests: `codingTest.test.ts`; `scratchCourse.test.ts` checks 800 questions and no overlap with practice.
- Opening tests and projects (v1.5): `ClassSection.testsAlwaysOpen` (default true) and `projectsAlwaysOpen` (default false); `SectionUnlock` (sectionId, kind CODING_TEST | PROJECT, ref = `cls.n` or kit id, openedById) records what a teacher opened. `src/lib/unlocks.ts` (`sectionAllows`, `openedRefs`); actions in `src/app/actions/unlocks.ts` (`setAlwaysOpen`, `setUnlock` for the section's teachers or the school admin; `startOpenProject`, `joinOpenTeam` for students). `startCodingTest` refuses a new attempt when the test is closed but resumes one under way. Open projects use one `ProjectRun` per section and kit with `selfServe` true (teacherId = a teacher of the section, else a school admin); student page `/student/projects/kit/[id]`. Test: `unlocks.test.ts`.
- Tests: `src/lib/__tests__/coding.test.ts` (demo starters are valid projects with linked blocks); browser walkthrough: open a starter, save, hand in, create/save/reload an own program, another student blocked, teacher marks, student sees the mark.
