# Civil Service Exam (`cse`) track: design and plan

Date: 2026-12-29. Status: approved 2026-12-29 ("build it"), being built.

## 1. Why

- It is the largest exam Lakbai AI could cover: 307,000+ takers in March 2026 and 240,934 in August 2026. LET had about 219,000 in all of 2025.
- About 15% pass (August 2026: 14.41%), so most takers come back.
- Any Filipino citizen of age can take it, not only graduates of one course.
- The next exam is **14 March 2027** (75 days away), then **8 August 2027**.

Who it is not for: board passers (CPA, nurses, teachers, engineers) already get professional eligibility under RA 1080. Do not cross-sell it to users of those tracks as something they need.

## 2. What the exam covers

`csc.gov.ph` was in maintenance on 2026-12-29 (HTTP 403), so Announcement No. 06 s. 2026 could not be read. Everything below comes from reviewer sites that cite it. **Step 1 of the work is to confirm it against the PDF.**

| Subtest | Professional | Subprofessional | Topics | Language |
|---|---|---|---|---|
| Verbal | yes | yes | Word meaning, sentence completion, error recognition, sentence structure, paragraph organization, reading comprehension | English and Filipino |
| Numerical | yes | yes | Basic operations, number sequence, word problems | English |
| Analytical | yes | no | Word analogy, symbolic logic and abstract reasoning, assumptions and conclusions, data interpretation | English |
| Clerical | no | yes | Filing, spelling | English |
| General Information | yes | yes | Constitution, RA 6713, peace and human rights, environment | English |

| | Professional | Subprofessional | How sure |
|---|---|---|---|
| Items | 170 | 165 | Several sites agree |
| Scored items | 150 | 145 | One site only; the other 20 are said to be unscored personal questions |
| Time | 3 h 10 min, one sitting | 2 h 40 min, one sitting | Several sites agree |
| To pass | General rating of 80 | Same | Several sites agree; no minimum per subtest |
| Calculator | Not allowed | Not allowed | Several sites agree |
| Items per subtest | **Not published** | **Not published** | Any split is an estimate |
| Choices per item | Not stated (samples show 4 or 5) | Same | Open |

Our papers use this estimated split, and the page must call it an estimate:

| | Verbal | Numerical | Analytical | Clerical | General Info | Total |
|---|---|---|---|---|---|---|
| Professional | 45 | 30 | 45 | – | 30 | 150 |
| Subprofessional | 45 | 30 | – | 40 | 30 | 145 |

CSC reports a "general rating"; how raw scores become that rating is not known to us. We show a plain percent and call 80% our readiness target.

## 3. How it fits in the app

**One track `cse` with a level setting, like LET with its majors.** Two separate tracks would not work: the app assumes a subject belongs to exactly one track (`trackOfSubject` in `src/lib/tracks.ts`), and the two levels share three of their four subtests.

- `profiles.cse_level`: `prof` (default) or `sub`. It narrows the subjects through `trackForProfile`.
- Changing level is free at any time. Progress on shared subtests carries over. The 30-day rule still applies to moving in from another license.
- Subject codes: `VERB`, `NUMA`, `ANLY`, `CLER`, `GINF`.
- Names always say "Civil Service", never "Civil": that is already Civil Engineering (`civil`, `/civil`, `civil_enabled`).
- Flag `civil_service_enabled`, early access value `civil-service`, waitlist slug `cse`, page `/civil-service`, new header group "Government".
- Copy: passing gives an **eligibility**, not a license. The page says Lakbai AI is not affiliated with the CSC and does not use its logo.

### New code

| Piece | Why the current code is not enough |
|---|---|
| One mixed paper with a set count per subtest | Mock exams are one paper per subject, or a random draw with no fixed split |
| Mock boards with a whole-exam paper (`CSPRO` or `CSSUB`) and a score per subtest | Board papers are keyed to one subject. `boardQuestions.ts` finds the track from the paper code, so the two new codes need their own case |
| No calculator | `Track.calculator` only knows `basic` and `scientific`; add `none` |
| `chart` figure: table, bar, line, pie | Needed for data interpretation; only `plot` exists |
| `pattern` figure: shape sequences, choices A–D drawn inside the picture | Needed for abstract reasoning. The choices stay plain text ("Figure A"), so question cards do not change |
| Games skip items with drawings or long passages | `quickGameItems` filters engineering tracks only |

Everything else follows the PhLE steps: sync keys, study plan, Worker feature flag and early access, ranks, Ody, feedback, sign-up, admin users filter, waitlist, landing page, and one repeatable migration based on `20261227000000_pharmacy_track.sql`. The migration must include column grants for `cse_level`; LET missed these at first and saving failed.

Unchanged: Free plan limits, Pro, coins, Today's Review, reminders, board 1 free and boards 2–3 Pro.

## 4. Content

| | VERB | NUMA | ANLY | CLER | GINF | Total |
|---|---|---|---|---|---|---|
| Practice questions | 350 | 250 | 350 | 200 | 250 | 1,400 |
| 3 mock boards | 135 | 90 | 135 | 120 | 90 | 570 |
| Flashcards | 80 | 40 | 30 | 40 | 80 | 270 |
| Glossary | 40 | 20 | 20 | 20 | 40 | 140 |
| True or false | 30 | 30 | 30 | 30 | 40 | 160 |

- Both levels use the same shared-subtest items in a board. One person sits one level, so 570 items make 3 Professional and 3 Subprofessional boards.
- About a third of `VERB` is in Filipino (`lang: 'fil'`).
- All items are new. No recalled or leaked CSC items, and none copied from other reviewers.
- Four choices per item unless the official paper shows otherwise.
- Numerical explanations teach the mental or paper method, since there is no calculator.

### Checks

- Numerical and data interpretation: every answer recomputed by a script in `scripts/checks/civil-service/`.
- Number sequences and patterns: the checker must also look for a second valid rule. This is the main risk here.
- Logic: valid forms checked by script. Filing and spelling: checked against one written filing rule sheet.
- General Information: each item cites an article or section of the Constitution, RA 6713 or the environmental law, from an official source.
- Every part gets a blind check by a second reader. A Filipino speaker reads the Filipino items.
- A licensed reviewer is not needed. This removes the step that still holds back several other tracks.

## 5. Order of work

1. **Confirm facts.** Read Announcement No. 06 once the CSC site is back, or from a copy the owner sends. Write `docs/research/civil-service/overview.md`, one guide per subtest, and the filing rules.
2. **Waitlist page.** `/civil-service` with the waitlist. Filing for March opened on 2 November, so people are looking now. This can go live on its own.
3. **App side.** Track, level, migration, mixed paper, calculator off, `chart` and `pattern`, tests.
4. **Pilot of 40 items** covering every topic, for the owner to read before the full bank is written.
5. **Practice bank.** Shared subtests and Analytical first, Clerical last (about 91% of August 2026 takers were Professional).
6. **Mock boards 1 to 3**, then sit every board at both levels in the app.
7. **Testers, then open the flag** when the owner says so.

At most 10 agents per job, below Opus, medium effort. Commits go to main per step; pushing, the migration and each deploy need the owner's word.

**Target:** practice bank and board 1 open by 31 January, six weeks before the exam. Boards 2 and 3 follow in February. If time runs short, open with Professional only.

## 6. Risks

| Risk | What we do |
|---|---|
| Official format differs from the reviewer sites | Step 1 comes before any content; counts live in one config |
| Strong free and cheap competition (one app sells lifetime Premium for ₱99; another claims 5,400+ items) | Compete on explanations, full mock boards, Today's Review and Ody, not on item count |
| A large free crowd on the Cloudflare Free plan (100,000 requests a day) | Check usage before opening; open in batches from the waitlist |
| "Civil" and "Civil Service" get mixed up | Full name everywhere, different tile color and group |

## 7. Owner's decisions (2026-12-29)

- Both levels at launch.
- Aim for the March 2027 exam, with August as the full launch.
- Same Pro price as the other tracks.
- At most 10 agents for the whole job: researcher, builders, writers, fact-checkers. Antigravity (Gemini Hydrogen, medium) first; Claude below Opus may help. Opus only orchestrates.

## Sources

Read or found by search on 2026-12-29:

- Coverage and format: https://csepass.ph/exam-coverage, https://cseexamreview.com/guide/civil-service-exam-coverage-2026, https://www.talkdrill.com/blog/exams/philippines-civil-service-exam/, https://topnotcher.ph/csc-civil-service-exam-reviewer/
- Results: https://www.thesummitexpress.com/2026/09/cse-ppt-results-august-2026-civil-service-exam-list-of-passers.html, https://www.thesummitexpress.com/2026/03/cse-ppt-results-march-2026-civil-service-exam-professional-subprofessional-list-of-passers.html
- Official, not reachable yet: https://csc.gov.ph/phocadownload/userupload/erpo/announcements/2026/ExamAnn_2026_06_Conduct%20of%2014%20March%202027%20CSE-PPT%20orig%20signed.pdf
