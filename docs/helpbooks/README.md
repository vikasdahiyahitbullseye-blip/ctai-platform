# Help books: new edition (Classes 3–8)

The new edition is a **student edition**: notes for teachers, the "Twice as many questions…" line and every
"N questions" count (contents list and chapter openers) are covered over. Classes 6–8 books end with **Part 2:
Artificial Intelligence** — for each of the 4 AI chapters a Learn it section (`web/prisma/content/theory/ai.ts`),
the chapter's CBSE Exercise and its worked answers; the AI chapters are added to the contents list and the cover.

For each CT chapter, the new edition has:
1. **Learn it** theory pages before the chapter;
2. the chapter's original questions and Thinking Spot;
3. **CBSE Handbook questions**: every question of the chapter in the CBSE CT & AI Student Handbook (2026-27),
   including the Thinking Spot, with the same stems, pictures and activity introductions as on the platform;
4. the chapter's **answer key with worked solutions in the CBSE Teacher Handbook style** (Answer, Solution in
   steps, "Hence, option … is the correct answer." and the CT competency) — it replaces the book's old one-line
   key — then the worked solutions of the CBSE Handbook questions from the CBSE Teacher Handbook, with their pictures.

The earlier "More practice" sets (20 generated questions per chapter, `web/prisma/content/gen/v3/book.ts`) are no
longer printed: they were not the kinds of question the CBSE handbooks ask. In the platform bank only the ones that
match a kind of CBSE question are kept, in a chapter of the class whose CBSE questions are of that kind
(`web/prisma/content/gen/v3/cbseKinds.ts`). Eight answer-key lines in the Class 4 and Class 6 books that printed raw lists
like "[1, 3, 4, 6, 7]" are reprinted as "1, 3, 4, 6 and 7" (`CORRECTIONS` in `merge_helpbook.py`).

To build the new edition: seed the database (`npm run db:setup`), render the theory pages (step 1 below) and the
CBSE Handbook question pages:

```bash
cd web
NODE_PATH=$(npm root -g) npx tsx scripts/practice-pages.ts ../out/practice
```

then merge with the practice folder as the last argument:

```bash
python3 docs/helpbooks/merge_helpbook.py 3 CT_Class3_HelpBook_Complete.pdf out/theory out/CT_Class3_HelpBook_New_Edition.pdf Inter-Regular.ttf Inter-Bold.ttf out/practice
```

## Help books with "Learn it" theory (Classes 3–8)

The Classes 3–8 help books get a 1–2 page "Learn it" theory section before every chapter. The theory text is in
`web/prisma/content/theory/` (the same content the platform shows in modules and class slides). The original help-book PDFs are not stored in this repository.

## Rebuild the books

1. Render the theory pages (one PDF per chapter, in the books' fonts and colours):

   ```bash
   cd web
   NODE_PATH=$(npm root -g) npx tsx scripts/theory-pages.ts ../out/theory
   ```

   You can pass class numbers to render only some classes, for example `... ../out/theory 3`.
   It needs Playwright with Chromium, `pdfinfo`/`pdftotext` (poppler-utils), and internet access for the Google Fonts.

2. Merge the pages into each book (needs `pip install pypdf reportlab` and the Inter font files):

   ```bash
   python3 docs/helpbooks/merge_helpbook.py 3 CT_Class3_HelpBook_Complete.pdf out/theory out/CT_Class3_HelpBook_with_Theory.pdf Inter-Regular.ttf Inter-Bold.ttf
   ```

   The script finds each chapter's first page, inserts that chapter's theory pages before it, renumbers every page in the book's footer style, and adds a "New in this edition" badge to the cover.
   Use the same command for classes 4 to 8 with their books.

## Import the help-book questions into the platform

The help-book questions in `web/prisma/content/helpbook/hb.json` and their pictures in `web/public/hb/` are extracted
from the original help-book PDFs (not stored here). Needs `poppler-utils` and `pip install pillow`.

1. Extract each book (questions, options, answer keys, solutions and picture crops) into `out/`:

   ```bash
   mkdir -p out/img
   python3 -I hb_extract.py HB3.pdf 3 out
   ```

   Repeat for Classes 4–8 (`HB4.pdf` … `HB8.pdf`). What the extractor does:
   - Questions start at a numbered badge (`1`, `A1`, `P`). The skill tag at the top right is removed only when its words spell a skill.
   - Answer badges are recognised as white letters on a coloured circle, so a, b, c, d labels inside a drawing are not taken for options.
   - Option text includes two-line options; a number written over a number becomes a fraction (`4/5`); section headings ("The Thinking Spot") are not option text. Options made only of numbers (small grids) are shown as pictures.
   - Picture crops have the question text and number painted out with the surrounding background colour. Each crop is then *fitted*: it grows while the drawing touches an edge, and light borders and table shading next to the drawing are included.
   - A crop that turns out to be only words (a sum, a sequence, bullet clues) is not kept as a picture: its text is added to the question.
   - Table header and label rows (wide gaps between words) after the end of the question's sentence belong to the picture, not to the question text.

2. Repair the eight figures that are clipped in the books themselves (a drawing runs under the answer cards or the question text; the hidden labels are taken from the PDF text):

   ```bash
   python3 -I hb_fix_clipped.py . out
   ```

3. Check: `python3 -I edgecheck.py edges.json out/img/*.png` lists pictures whose drawing touches an edge (frame lines along an edge are ignored). `python3 sheets.py /path/to/font.ttf 3 0` writes a contact sheet of 16 crops.

4. Convert to the platform format (run from the folder that holds `out/`):

   ```bash
   python3 hb_convert.py /path/to/ctai-platform/web
   ```

   This writes `hb.json` and the WebP pictures (delete the old `web/public/hb/*.webp` first). Then run `npm run db:setup` in `web/`.


## CBSE edition

Each CT chapter: Learn it theory, a chapter page, the CBSE handbook questions (prisma/content/cbse), the same number of
help-book questions on the same ideas, then worked solutions for both. "More practice" is left out; the AI part (Classes 6–8)
is the same as in the new edition.

```bash
python3 docs/helpbooks/cbse_edition_select.py            # pairs each CBSE question with its closest help-book question
python3 docs/helpbooks/chapter_heads.py <uploads> web/prisma/content/helpbook/chapter-heads.json   # chapter titles and lines
cd web && NODE_PATH=$(npm root -g) npx tsx scripts/cbse-edition-pages.ts <cbseDir>
python3 docs/helpbooks/merge_helpbook.py <class> <original.pdf> <theoryDir> <out.pdf> <Inter-Regular.ttf> <Inter-Bold.ttf> <practiceDir> --cbse <cbseDir>
```
The practice folder is still needed for the AI part. The cover, the "For teachers" note and the chapter list get the new counts.

## Challenge questions (New Edition)

Teachers asked for practice questions a step harder than the CBSE Handbook. In the New Edition, each chapter's old
practice exercises are replaced by:

1. Practice Questions (called Challenge questions in the code): one harder question for each CBSE question, of the same type, plus one or two questions of
   another type on the same topic and a "Thinking Spot" puzzle at the end (`web/prisma/content/helpbook/harder/cX.ts`).
2. The CBSE Handbook questions, exactly as printed.
3. Worked solutions for the Challenge questions, written like the CBSE Teacher Handbook solutions.
4. The CBSE Teacher Handbook solutions.

The theory pages stay the same. All six classes (3 to 8) are done (`HARDER` in `harder/index.ts`).

Write each new question with the correct option first (`answer: 0`), then spread the answer letters evenly inside every chapter:

```bash
python3 docs/helpbooks/rebalance_answers.py web/prisma/content/helpbook/harder/c8.ts
```

Questions with picture options, or whose solution names an option letter, keep their letter. Options such as "Cannot be determined" stay last.

```bash
cd web
NODE_PATH=$(npm root -g) npx tsx scripts/theory-pages.ts ../out/theory 3
NODE_PATH=$(npm root -g) npx tsx scripts/practice-pages.ts ../out/practice 3
NODE_PATH=$(npm root -g) npx tsx scripts/harder-pages.ts ../out/harder 3
cd ..
python3 docs/helpbooks/merge_helpbook.py 3 CT_Class3_HelpBook_Complete.pdf out/theory out/CT_AI_Class3_HelpBook_New_Edition.pdf Inter-Regular.ttf Inter-Bold.ttf out/practice --harder out/harder
```

### Final books: with solutions and with answer key only

Each class has two final books with the same Hitbullseye cover (puzzle-tile design) and a new "How to use this
book" page with the contents and question counts. These front pages replace all the original front pages.

Each chapter runs: Learn it → CBSE Handbook questions (with the chapter opener) → Practice Questions (Thinking Spot
last) → worked solutions of the Practice Questions (with Solutions only). Pages have narrow top and bottom margins
(`PAGE_MARGIN` in `web/scripts/lib/bookHtml.ts`). A question or solution file is printed at up to 88% (CBSE pages 92%, solutions 96%)
when that saves a page, and long solutions may continue on the next page; pictures are never split or shrunk on their own.

- **with Solutions**: the CBSE Handbook questions have an answer-key table under the last question instead of worked
  solutions (`HB_CBSE_KEY=1` when rendering the practice folder; no separate answers file is written). The worked
  solutions of the Practice Questions use smaller text. The cover and "How to use" page call the new questions
  "Extra Practice Questions".
- **with Answer Key** (for printing): no worked solutions. The question pages say the answers are at the end, and a
  short answer key for every chapter (Practice Questions and CBSE Handbook questions) closes the book.

The logo is `docs/helpbooks/assets/hitbullseye-logo.png`.

```bash
cd web
NODE_PATH=$(npm root -g) npx tsx scripts/front-pages.ts ../out/front 3        # cover + How to use (both editions)
HB_CBSE_KEY=1 NODE_PATH=$(npm root -g) npx tsx scripts/practice-pages.ts ../out/practice 3   # CBSE questions + their answer key
NODE_PATH=$(npm root -g) npx tsx scripts/answer-key-pages.ts ../out/key 3     # the answer key
HB_KEYS_ONLY=1 NODE_PATH=$(npm root -g) npx tsx scripts/practice-pages.ts ../out/practice-key 3
cd ..
python3 docs/helpbooks/merge_helpbook.py 3 CT_Class3_HelpBook_Complete.pdf out/theory out/CT_AI_Class3_HelpBook_with_Solutions.pdf Inter-Regular.ttf Inter-Bold.ttf out/practice --harder out/harder --front out/front/c3-cover.pdf,out/front/c3-howto-solutions.pdf
python3 docs/helpbooks/merge_helpbook.py 3 CT_Class3_HelpBook_Complete.pdf out/theory out/CT_AI_Class3_HelpBook_with_Answer_Key.pdf Inter-Regular.ttf Inter-Bold.ttf out/practice-key --harder out/harder --front out/front/c3-cover.pdf,out/front/c3-howto-key.pdf --answer-key out/key/c3-answer-key.pdf
```
