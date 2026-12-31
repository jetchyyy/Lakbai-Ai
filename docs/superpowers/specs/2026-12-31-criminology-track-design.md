# Criminology (`crim`) track: design and plan

Date: 2026-12-31. Status: approved 2026-12-31, being built. Exam facts, sources and blueprint: `docs/research/criminology/overview.md`.

## 1. Why

- 75,388 sittings in 2026 (45,936 in February, 29,452 in August).
- About 37% did not pass: 28,116 results. Many of these people can sit again within six months.
- Two exams a year. The next are 12-14 February and **2-4 August 2027**.
- PRC's blueprint gives an item count for every competency.

Limits to know before saying yes:
- **February is too close.** Use it to fill the waitlist, not to sell.
- **Law content goes out of date and is easy to get wrong.** This track needs a law check more than any since CPALE.
- **Price is untested.** We have not checked what criminology students pay for apps. The waitlist will show interest, not willingness to pay.
- Do not sell the Civil Service track to these users: board passers already get eligibility under RA 1080 (see the Civil Service spec).

## 2. The exam

| Day | Morning, 3.5 h | Afternoon, 2.5 h |
|---|---|---|
| 1 | `CLAJ` Criminal Law and Jurisprudence, 20% | `LEAD` Law Enforcement Administration, 15% |
| 2 | `CDIN` Crime Detection and Investigation, 20% | `FSCI` Forensic Science, 15% |
| 3 | `CRIM` Criminology, 20% | `CORA` Correctional Administration, 10% |

100 items each, 600 in all. Pass: 75% weighted average, no subject below 60%. No calculator.

## 3. Step one: the waitlist page

Can go live on its own, before anything else is approved. **No migration needed**: the waitlist table takes any license.

- Page `/criminology`, waitlist `crim`, new menu group "Public Safety". Sittings offered: August 2027 first, then February 2028.
- What is on it: the six subjects with weights and items, the 3-day schedule, the passing and deferred-subject rules, 2027 dates, and the form.
- A **"Will I pass?" calculator**: enter six scores, see the weighted average and whether the result is a pass, deferred or fail. It is useful to February takers and worth sharing. If three or more subjects are below 60%, it says "fail"; the page notes that the IRR leaves that wording open.
- Follow the current Psychometrician page. Type and brand colors only; no photos. English only.
- Say "not affiliated with PRC, the Board of Criminology or the PNP". No seals, badges or uniforms.
- Say only what is true today: the reviewer is coming. No question counts yet.

## 4. How it fits in the app

- Track `crim`, shown as "Criminology" and "CLE". Flag `criminology_enabled`, early access `criminology`.
- `calculator: 'none'` and `splitsQuestionTypes: false`, both already supported.
- Paper sizes, times, weights and the 60% floor are already supported. Only the numbers are new.
- **Mock boards:** 3 boards of 600 over three days. Board 1 free, 2-3 Pro, each opens after the last. The shared PhLE/PmLE board code already holds a list of days; add a third and rename "two-day" where it shows. Boards follow the official level mix, so later ones are not harder.
- The results page explains the deferred rule: one retake within two years, at least 80%.
- **Pictures:** reuse the road signs from Driver's License. Add one new `forensic` figure set, drawn by us: fingerprint patterns (loops, whorls, arches, with core and delta), cartridge and rifling diagrams, and polygraph tracings.
- Everything else follows the PmLE steps: sync keys, study plan, Worker flag, ranks, feedback, sign-up, admin filters and one repeatable migration.

Unchanged: price, Free limits, coins, reminders, 30-day license switch.

## 5. Content

| | CLAJ | LEAD | CDIN | FSCI | CRIM | CORA | Total |
|---|---|---|---|---|---|---|---|
| Practice questions | 250 | 180 | 250 | 200 | 200 | 120 | 1,200 |
| 3 mock boards | 300 | 300 | 300 | 300 | 300 | 300 | 1,800 |
| Flashcards | 65 | 45 | 65 | 55 | 40 | 30 | 300 |
| Glossary | 35 | 20 | 30 | 30 | 25 | 20 | 160 |
| True or false | 35 | 20 | 30 | 30 | 25 | 20 | 160 |

3,000 questions, the same as Pharmacy. Practice follows the exam weights, with extra for `CLAJ` and `CDIN`, where the law is.

Rules:
- Boards match the blueprint's item count for every competency. A script checks this.
- About half the items are short cases, because the blueprint is about half "applying".
- **Every law item cites its law and section**, taken from official text and recorded in `laws.md` with the date checked. If the blueprint names an old rule, teach the current one and say what changed.
- Existing Driver's License items on traffic law may be reused in practice after a check. Boards are all new.
- Original items only. No recalled or leaked board questions.
- Cases on sexual crimes, children, suicide and drugs stay short and clinical. No drug-making, bomb-making or evidence-hiding detail.
- No real victims, suspects or ongoing cases. Supreme Court cases are cited by doctrine.

### Checks

- A second agent answers every item without seeing the key.
- A separate pass checks every law item against `laws.md`.
- Every fingerprint and polygraph drawing is looked at, not only its code.
- **A registered criminologist or lawyer reads all `CLAJ` law items and the flagged list before the flag opens.**

## 6. Order of work

| Step | What | Target |
|---|---|---|
| 1 | Waitlist page, then deploy | First week of January, before the February exam |
| 2 | Research: PRC's own copy of the 2024 table, `laws.md`, one guide per subject | Mid January |
| 3 | App side, migration, forensic drawings, tests | End of January |
| 4 | 40 sample questions for the owner to read | End of January |
| 5 | Practice bank and board 1 | 12 March |
| 6 | License holder's review and testers | 12-22 March |
| 7 | Open practice and board 1 | **23 March**, PRC's target date for February results |
| 8 | Boards 2 and 3 | 30 April |

The 23 March date matters most. That is when February takers find out they need to retake, and August filing opens on 19 April.

Agents: at most 10 for the whole job, medium effort, below Opus: 1 for research, 1 for the app and page, 5 writers, 3 blind checkers. Opus only orchestrates. Pushing, the migration and each deploy need the owner's word.

**Civil Service comes first.** Its exam is 14 March and its content is done. Steps 2 onward should not delay opening it.

## 7. Risks

| Risk | What we do |
|---|---|
| A wrong or outdated law answer | `laws.md` with dates, a separate law pass, a license holder's read |
| No reviewer found by March | Open later. Do not open the law subject unread |
| The Board changes the table before August | Check in January, in April and when the August program comes out; counts live in one file |
| A safety filter stops an agent on crime cases, as in Pharmacy | Keep cases clinical; a person finishes that part, no repeated retries |
| Forensic drawings look wrong to a trained eye | Simple labeled diagrams, checked by the license holder |

## 8. Owner's decisions (2026-12-31)

- Build it, at the size in section 5.
- Deploy the waitlist page as soon as it is ready.
- No license holder's review for now; handle it like the other licenses. **One writer and one fact-checker**, with Opus orchestrating. This replaces the agent split in section 6.
- The flag stays off until the owner opens it. Pushing and the migration still need the owner's word.

## 9. Progress

| Part | Written | Checked |
|---|---|---|
| Waitlist page | live 2026-12-31 | yes |
| App side, migration `20270102000000` | 2026-12-31 | tested on a local Postgres; not run on the live database |
| Forensic drawings | 2026-12-31 | by eye, light and dark |
| `CLAJ` practice, 250 + study files | 2026-12-31 | blind check: 249 of 250 agreed, 25 items changed |
| `CDIN` practice, 250 + study files | 2026-12-31 | blind check: 250 of 250 agreed, 27 items changed; 18 of 97 law lines reopened by the checker, 7 more by the orchestrator |
| `FSCI` practice, 200 + study files, 25 drawings used | 2026-12-31 | blind check: 198 of 200 agreed (key right on both misses), 6 items changed; 27 of 28 law lines reopened, 1 downgraded |
| `CRIM` practice, 200 + study files | 2026-12-31 | blind check: 200 of 200 agreed, 14 items changed; 41 law lines reopened; ethics items compared with the 2024 Code by the orchestrator. To do with the `CORA` job: re-source or replace `crim-141` to `crim-160` and the study cards that cite the 2021 PNP manual (its pages are marked Restricted) |
| `LEAD` practice, 180 + study files | 2026-12-31 | blind check: 180 of 180 agreed, 21 items changed; 44 law lines reopened |
| `CORA` practice, 120 + study files; `crim-141` to `160` re-sourced | 2026-12-31 | blind check: 139 of 140 agreed (key right on the miss), 8 items changed; 79 law lines reopened |
| All six banks built into `src/data` | 2026-12-31 | used in the app as a signed-in student (mock data), desktop and phone, no errors |
| Board 1, Day 1 (`CLAJ`, `LEAD`), 200 | 2026-12-31 | blind check: 198 of 200 agreed, 18 items changed (2 rewritten because they repeated practice ideas) |
| Board 1, Day 2 (`CDIN`, `FSCI`), 200, 16 drawings | 2026-12-31 | blind check: 199 of 200 agreed (key right on the miss), 17 items changed, 4 of them rewritten as repeats; `cdin-b01-006` rewritten again by the orchestrator |
| Board 1, Day 3 (`CRIM`, `CORA`), 200 | 2026-12-31 | blind check: 196 of 200 agreed (key right on all four), 14 items changed, 5 of them rewritten as repeats; `cora-b01-098` rewritten again by the orchestrator |
| **Board 1 built and sat in the app** | 2026-12-31 | full paper clicked through; pass, deferred and fail results right; free for every student |
| Board 2, Day 1 (`CLAJ`, `LEAD`), 200 | 2026-12-31 | blind check: 199 of 200 agreed (key right on the miss), 36 items changed, 6 of them rewritten; `claj-b02-064` reworked by the orchestrator; not in the app until the board is complete |
| Board 2, Day 2 (`CDIN`, `FSCI`), 200, 14 drawings | 2026-12-31 | blind check: 200 of 200 agreed, 15 items changed; `fsci-b02-005` rewritten and `fsci-b02-066` restored by the orchestrator |
| Board 2, Day 3 (`CRIM`, `CORA`), 200 | 2026-12-31 | 2026-12-31: blind picks agreed on 199 of 200, key right on the miss; 15 changed, 2 of those rewritten again by the orchestrator |
| Board 3, Day 1 (`CLAJ`, `LEAD`), 200 | 2026-12-31 | 2026-12-31: blind picks agreed on 200 of 200; the orchestrator changed 4 before and 5 after the check |
| Board 3, Day 2 (`CDIN`, `FSCI`), 200 | 2026-12-31 | 2026-12-31: blind picks agreed on 198 of 200, keys right on both; the orchestrator changed 6 before the check |
| Board 3, Day 3 (`CRIM`, `CORA`), 200 | 2026-12-31 | 2026-12-31: blind picks agreed on 199 of 200, key right on the miss; 1 reference fixed; the orchestrator changed 3 before the check |
