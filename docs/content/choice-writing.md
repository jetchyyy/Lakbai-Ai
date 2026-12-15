# Writing answer choices that can't be guessed

Tester feedback (Dec 2026): "most of the correct answers are the long ones". Measured: in the NP1-NP5
and RFBT banks the correct choice was the single longest choice 59-74% of the time (a fair rate is
~25%). Real board exams (CPALE, NLE) make every choice look equally right. Our choices must too.

`python3 scripts/check-choice-bias.py <CODE> [--situations] [--list]` measures a file. Targets:

| check | meaning | max |
|---|---|---|
| longest | correct choice is the single longest | 30% |
| giveaway | correct choice is >1.25x and 10+ chars longer than every other | 5% |
| shortest | correct choice is the single shortest (bias flipped) | 35% |

## Rules for every item

1. **Same length band.** All four choices within roughly the same length. Do it by making the
   distractors as specific as the key (add the same kind of qualifier, number, legal reference,
   time frame or rationale), or by trimming padding from the key. Never by making the key vague.
2. **Same shape.** Same grammatical form, same level of detail, same kind of thing (four drugs, four
   time frames, four nursing actions, four amounts). If the key names a law section, the
   distractors name plausible sections too.
3. **Plausible distractors.** Each wrong choice is a real misconception a reviewee would fall for:
   a near-miss value, the right action at the wrong time/priority, the rule from a neighbouring
   topic, the correct concept with one wrong detail, a common computation slip. No joke choices, no
   obviously absurd ones, no "all/none of the above" unless the exam style calls for it.
4. **No word-matching tells.** The key must not be the only choice that repeats words from the stem,
   and must not be the only one with hedges ("usually", "may") while the others say "always/never".
5. **Still exactly one best answer.** A lengthened distractor must stay clearly wrong to an expert.
   Re-read the stem and every choice after editing. Do not change which choice is correct.
6. **Explanation stays true.** If the explanation quotes or describes a distractor you changed,
   update that sentence so it matches the new wording. Keep the explanation's reasoning intact.
7. Keep ids, `answer` index, topic, reference, difficulty and category as they are (unless rule 6).

## NLE style (nursing)

NLE items are often "which is the priority / first / best action" and combination keys
("1, 2 & 4 only", "All except 3"). Distractors are usually correct nursing actions that are not
the *first* or *best* one here, which is what makes them hard. Use that pattern.
