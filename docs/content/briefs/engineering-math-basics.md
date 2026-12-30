# Brief: engineering math, basic to hard (EMAT parts d, e, f)

Students of the Electrical Math paper told us the bank starts too hard. They want basic questions, key terms and many
solved problems. These parts add 300 original items to the practice bank, which already has 280.

Read `electrical.md` first (and what it tells you to read). Everything there applies, with these differences.

## Original work only
- Students asked for a well-known commercial problem book by name. We have no license for any reviewer or textbook.
- Write every item from scratch: your own situation, numbers, wording, wrong options and solution.
- Never open, search for, recall or reword problems from a published reviewer, textbook, review center handout or
  leaked exam, and never do it with changed numbers. If an item feels like one you remember, drop it and write another.
- Topics, formulas and methods are free to use. No book, author or review center is named anywhere.
- No adapting of Civil or Mechanical items here: `adapted.json` stays as it is.

## Level (replaces the difficulty rule in `electrical.md`)
Per topic, about 45% easy, 40% medium, 15% hard. Order each topic from easy to hard.
- Easy: one idea, one or two steps, clean numbers. A first-time reviewer can learn the method from the solution.
- Medium: two or three ideas joined, or the method must be chosen.
- Hard: board level, solvable in 3 minutes with a non-programmable calculator.
- About 80% `problem`, 20% `theory`: what a term means, which formula or test applies, when a method fails, what a
  result tells you. A theory item applies the term; it doesn't only ask for its definition.
- Spread each topic over its whole syllabus (`docs/research/electrical/emat.md`); at most 4 items on the same method.
  Algebra includes laws of exponents, logs, factoring, word problems (age, work, mixture, motion, clock, digit),
  progressions, variation and the binomial theorem. Trigonometry includes identities, triangles, elevation, bearings
  and spherical basics. Analytic geometry includes lines, conics, polar form, and simple areas and volumes.
- Settings: mostly plain math or everyday Philippine life, some electrical.

## Solutions
Same line format (Given, Formula, Substitution, Answer, wrong options). In Substitution show each step a beginner needs;
don't skip algebra. Keep it short enough to read on a phone.

## Study files
Flashcards, glossary and true/false cover the basic terms and formulas of the topic. Read the existing EMAT ones in
`src/data/{flashcards,glossary,lightning}/emat.json` first; no repeated card and no repeated glossary answer.

## Repeats
Before each topic, read the questions already in `src/data/quizzes/emat.json` and in the mock boards
`src/data/mockBoards/ree/board-*/emat.json` on that topic. Same idea with new numbers is a repeat.

## Independent check
Follow `electrical-check.md`. Also check that easy items are truly basic, that solutions skip no step, and replace
any item that reads like a familiar published problem.
