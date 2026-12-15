# Brief: distractor polish (make every wrong choice tempting)

__TARGET__ is filled in by the task that points here: the file and, for big files, the id range you own.

WHY: Answer lengths are already balanced (scripts/check-choice-bias.py passes everywhere). But testers
preparing for the real board exam (CPALE for accounting, NLE for nursing) say our items are still easy,
because many wrong choices are obviously wrong. On the real exam every choice looks right to a
half-prepared reviewee, and only real mastery separates the key. Make our items like that.

READ FIRST: docs/content/choice-writing.md (rules 1-7 still apply).

GO THROUGH EVERY ITEM IN YOUR TARGET, one by one. For each of the three WRONG choices ask: "would a
reviewee who studied but is shaky on this point seriously consider it?" If not, rewrite it. Typical
weak distractors to replace:
  - absurd or extreme actions ("punish the child", "restrain her immediately", "requires immediate
    cataract surgery", "cancel discharge because treatment completely failed");
  - choices from the wrong context (antepartum complications offered after delivery; a tax rule for
    a different tax; a PSA for a different engagement);
  - silly reasoning ("labor rates depend on accounts receivable"), insults, joke options;
  - "always/never/any/only" overstatements that a test-wise guesser eliminates without knowing the topic.
Replace each with a STRONG distractor: a real misconception or near-miss on the same point, e.g.
  - nursing: a correct nursing action that is not the FIRST/PRIORITY one here; the right intervention
    for a similar but different condition; the right value with the wrong unit/time frame;
    a therapeutic-sounding response that blocks communication (false reassurance, "why" questions).
  - accounting/law/tax/audit: the rule from the neighbouring standard or article; the old rule before
    the latest amendment (TRAIN/CREATE/EOPT, RCC vs old Corporation Code, PFRS 16 vs PAS 17); the right
    treatment with one wrong condition; the common computation slip (gross vs net, wrong base, missed step).
Also fix SHAPE TELLS: the key must have the same grammatical form as the others (if three are full
sentences starting "It must...", the key is too; if the key is a fragment, make all four fragments).
And WORD-MATCH TELLS: the key must not be the only choice echoing the stem's words.

HARD RULES
  - Do not change the `answer` index, id, question stem, topic, reference, difficulty or category.
  - Keep exactly one best answer: a strong distractor is tempting but clearly wrong to an expert.
    If you can't make it wrong for sure, pick a different misconception.
  - You may lightly reword the KEY only to fix a shape tell; never change its meaning.
  - Update the `explanation` so it explains why each NEW distractor is wrong (brief), and remove
    sentences about choices that no longer exist.
  - Keep lengths balanced. Numeric computational choices: keep them unless one is impossible
    (then replace with a realistic slip result and explain the slip).
  - Facts: Philippine standards and laws as of 2026 (PFRS/PSA, NIRC as amended, RCC, Civil Code,
    RA 9173, DOH guidelines). Nursing research notes: docs/research/nle/<paper>.md and -factcheck.md.

CHECKS before committing:
  1. Quiz files: python3 scripts/check-choice-bias.py <code>   (situation files: add --situations)
     -> all OK. NLE/cert files also: python3 scripts/validate-cert-content.py <CODE> quizzes
     (or `situations` for situation files) -> OK.
  2. node -e "JSON.parse(require('fs').readFileSync('<file>','utf8'))" parses; 4 distinct options each.
  3. npx vitest run src/data src/lib/mockExam.test.ts passes (if node_modules is missing in your
     checkout, symlink the main repo's node_modules temporarily and remove the link afterwards).
Commit only your target file: "content(<code>): stronger distractors[ <id range>]" (Conventional Commits).
Final reply: commit SHA, how many items you changed, and 3 before/after examples.

## Lean mode (when the task says "lean")
Save usage: skim each item once; only rewrite choices that are clearly weak (absurd, wrong context,
overstatement, shape tell). Leave computation items and already-plausible choices alone. Edit the
explanation by adding or replacing one short sentence about the new choices; do not rewrite it.
Run the checks once at the end, not after every item. Keep your final reply under 10 lines.
