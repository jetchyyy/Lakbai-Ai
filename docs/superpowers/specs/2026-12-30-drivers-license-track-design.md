# Driver's License (`dl`) track: design and plan

Date: 2026-12-30. Status: built and deployed 2026-12-30, migration run by the owner. Flag `drivers_license_enabled` off. Facts: `docs/research/drivers-license/facts.md`. Coverage of the LTO sample questions: `coverage-*.md` in the same folder. To go live: run `supabase/migrations/20270101000000_drivers_license_track.sql`, deploy, test, then turn the flag on.

Covers the LTO theoretical (written) exam for the Non-Professional and Professional driver's licenses. It does not teach the practical driving test and does not replace the required driving courses.

## 1. Why, and why not

For:
- It reaches people no other track does: anyone 17 and up, no degree needed.
- No exam season. People take it every working day, so it brings visitors all year.
- The real exam draws random questions from a bank, which our mixed mock exam already does. No fixed mock boards to write.

Against:
- **People need it for days or weeks, not months.** A 6-month Season Pass makes no sense here, and few will renew.
- **Strong free competition.** Many sites give practice tests without a login. Paid ones seen on 2026-12-30 were ₱149 and ₱299, one time.
- We found no official count of takers or passing rate, so we cannot size it the way we did Civil Service.

**Owner's decision: this track is here to drive traffic.** Pro sales are a bonus. That puts the public page and free practice first (section 3).

## 2. The exam

The owner took this exam and remembers 60 items and 80% to pass, which matches the best public sources. We build on that. `lto.gov.ph` refuses automated reads (HTTP 403), so no LTO page or PDF was read directly.

| | Non-Professional | Professional | How sure |
|---|---|---|---|
| Items | 60, drawn at random | 60, drawn at random | Settled: the owner's own exam, a driving-course slide deck on RA 10930, and sites that cite its rules (IRR sec. 11.1.3) |
| To pass | 48 (80%) | 48 (80%) | Same sources |
| Extra | - | Code CE (articulated vehicles): 10 more items, 8 to pass | Same sources |
| Minimum age | 17 | 18 for motorcycles and light vehicles; 21-22 for heavy | The slide deck |
| Time limit | Not published | Not published | One site says the Citizen's Charter allots 1 h 40 min for the whole step |
| Language | English or Filipino | English or Filipino | Reviewer sites only |
| Retake after failing | Next working day | Next working day | Two sites citing the Citizen's Charter; older sites say one month (a 2005 circular). Page says to confirm with the LTO |
| Items per topic | Not published | Not published | Any split is our estimate |

**The common mistake:** many sites still say 40 items for Non-Pro and 60 for Pro, with 75% to pass. That traces to a 2008 circular (AHS-2008-949), older than RA 10930. We use 60 and 80%, and the page can explain why other sites differ. People search for exactly this.

Exams can be for one vehicle code or a combination (A motorcycle, B car, C truck, D bus, and so on). Not in version 1 as a setting; motorcycle and heavy vehicle are topics people can pick.

## 3. How it fits in the app

**One track `dl` with a level: `nonpro` (default) or `pro`.** This copies Civil Service, which already has two levels sharing most subjects.

| Code | Subject | Non-Pro | Pro | Topics |
|---|---|---|---|---|
| `DSGN` | Signs, Signals and Markings | 18 | 14 | Regulatory, warning, informative signs; traffic lights and hand signals; pavement markings |
| `DRUL` | Road Rules | 18 | 14 | Right of way, speed, overtaking, turning and lanes, parking, expressways |
| `DLAW` | Licenses, Laws and Penalties | 10 | 10 | License types and codes, registration, violations and demerit points, special laws |
| `DSAF` | Safe Driving | 14 | 10 | Defensive driving, motorcycles, night and rain, emergencies, first response, vehicle checks |
| `DPRO` | Professional Driving | - | 12 | For-hire duties, passengers, cargo, trucks and buses, air brakes, fatigue |
| | **Total** | **60** | **60** | Split is our estimate; the page must say so |

- Database column `dl_level`, with column grants (LET forgot these at first and saving failed). Changing level is free at any time.
- Names: "Driver's License", short "LTO Exam". Page `/drivers-license`, flag `drivers_license_enabled`, early access `drivers-license`, waitlist `dl`, new header group "Driving".
- Mock exam: 60 items, 80%, 60 minutes, always labeled as our own time limit. No Mock Boards page in version 1.
- The page says we are not affiliated with the LTO. No LTO logo.

### Traffic: what brings people in

1. **Free practice without an account, at `/drivers-license`.** 20 questions with explanations, a sign quiz, and an English/Filipino switch. Competing pages already give this without a login, so a sign-up wall would lose the visit. After the score, invite them to save progress, take the full 60-item mock and practice weak topics in a free account.
2. **Pages Google can read.** Today every public page is sent with the same title and no text of its own until the app loads (checked on `/cpa` and `/civil-service`). Give `/drivers-license` and its Filipino version ready-made HTML with their own title, description, questions and answers. Do it so every license page benefits.
3. **A few useful pages:** road signs and their meanings, Non-Pro and Pro differences, passing score and retakes, and the reviewer in Filipino.
4. **A "Preparing for another exam?" link** to the other licenses, starting with Civil Service, which also needs no particular degree.
5. **Measure it:** visits, finished free quizzes, sign-ups, and moves to another license. Judge the track by those, not by sales.

Public practice runs in the browser from a static file, so it adds almost no Worker requests on the Free plan.

### What must change beyond the usual track steps

| Piece | Why |
|---|---|
| **License switch rule** | Switching tracks is limited to once every 30 days. A nurse who opens Driver's License for a week would be locked out of NLE. Entering `dl`, and going back to the license they came from, should be free. Going from `dl` to a third license still counts, or it becomes a loophole. Needs one column to remember the previous license. |
| **Sign drawings** | New figure type `sign`: shows a ready-made drawing by its sign code. Wikimedia Commons has about 270 files for Philippine signs: 219 public domain, about 50 CC BY-SA (expressway, route and direction signs). Use the public domain ones; draw our own where only CC BY-SA exists. Around 90 signs needed. Also used on flashcards. |
| **Road drawings** | New figure type `road`: an intersection seen from above with vehicles, arrows, lane lines and lights, for right of way and markings. |
| **Filipino and English** | Today an item has one language. Add an optional Filipino version of the question, choices and explanation, and an English/Filipino switch for this track. Same item, same id, so progress is shared. |
| **Exam date** | Sign-up offers fixed sittings. Here people pick their own date, or "not booked yet", and the study plan must accept 3 to 30 days. |
| **Quick games** | Games skip items with drawings in Civil Service. For signs the drawing is the point, so allow `sign` and skip `road`. |
| **Wording** | "Board exam" text and ranks need a driving version. |

Everything else follows the Civil Service and Psychometrician steps: sync keys, Worker feature flag, Ody, feedback, sign-up, admin filters, waitlist, landing page, and one repeatable migration based on `20261231000000_psychometrician_track.sql`.

**Ody:** answers road rules and laws from our checked content, says to confirm fees and requirements with the LTO, and does not help anyone get a license through a fixer or cheat.

## 4. Content

| | DSGN | DRUL | DLAW | DSAF | DPRO | Total |
|---|---|---|---|---|---|---|
| Practice questions | 180 | 160 | 100 | 130 | 120 | 690 |
| Flashcards | 90 | 30 | 30 | 25 | 25 | 200 |
| True or false | 25 | 25 | 20 | 25 | 20 | 115 |

A Non-Pro user draws from 570 items and a Pro user from all 690. All in English and Filipino.

Rules for writers:
- **Original items only.** Never copy other reviewers or "leaked" LTO questions. If the LTO publishes sample questions, use them only to learn scope and style.
- Signs follow the DPWH Road Signs and Pavement Markings Manual (May 2012 edition, made the official reference by DO 41 s. 2012). Check for a newer edition first.
- Every law or penalty item cites its section and the date checked. Main sources: RA 4136, RA 10930 and its rules, RA 8750 (seat belts), RA 10054 (helmets), RA 10586 (drunk and drugged driving), RA 10666 (children on motorcycles), RA 10913 (distracted driving), RA 11229 (child seats).
- The LTO manual is "all rights reserved", and copying needs written permission. Learn the scope and facts from it; write our own words and never reuse its text or pictures.
- Fines and fees change often. Keep them few, and in one list so one edit finds every affected item.
- Where national law and a city rule differ, ask about the national law and say so.
- Safety items need one clearly right answer. "What would you do" items with two defensible answers are cut.

### Checks

- A second agent answers every item without seeing the key.
- A script checks that every law item has a source and date, and that each drawing matches the sign named in the answer.
- A person compares all sign drawings with the DPWH manual, side by side. A wrong sign teaches a wrong habit on the road.
- A native Filipino speaker reads the Filipino version.
- A driving instructor reads the flagged items and all of `DPRO`. Useful, not a legal requirement.

## 5. Order of work

1. **Research** from the public sources below. Write `docs/research/drivers-license/`: overview, laws, sign list, one guide per subject.
2. **Public page** with free practice, as soon as the pilot items are checked. This replaces the usual waitlist page.
3. **App side.** Track, level, migration, switch rule, own exam date, tests.
4. **Drawings.** `sign` from public domain files, then `road`, with a page showing all of them for the owner to check.
5. **Language switch.**
6. **Pilot of 40 items** in both languages, including 15 signs, for the owner to read.
7. **Full bank**, signs and rules first, Professional last. Then Filipino.
8. **Checks and testers**, including a full mock at both levels, then open the flag when the owner says so.

Agents, 8 for the whole job, medium effort, Opus only orchestrates:

| Work | Count |
|---|---|
| Research and guides | 1 |
| App side, drawings and page | 2 |
| Writers | 3 |
| Checkers, on work another agent wrote | 2 |

Pushing, the migration and each deploy need the owner's word.

## 6. After launch

- **License renewal (CDE exam):** 25 items, 20 to pass, taken online in the LTO portal. Every renewing driver takes it, so it may be a larger audience than new drivers. It could reuse this bank as a 25-item mock. We practice with our own items and never post its answer key.
- Vehicle code setting (A, B, C, D, CE) with the 10 extra CE items.
- Conductor's license exam (reported as 25 items).

## 7. Risks

| Risk | What we do |
|---|---|
| LTO changes the format | All numbers live in one config file |
| Wrong or outdated law | Source and date on every law item; one list of fines and fees; recheck twice a year |
| Wrong sign drawing | Side by side check against the DPWH manual |
| Traffic does not come: these searches are crowded | Public page first, before the full bank; look at visits and sign-ups before phase 2 |
| Many free users on the Cloudflare Free plan (100,000 requests a day) | Check usage first; open in batches from the waitlist |
| Users aged 17 | Check that the sign-up terms, privacy page and payments cover minors before opening |

## 8. Decisions

Owner, 2026-12-30:
- 60 items, 80% to pass.
- Same price as the other tracks.
- The goal is traffic.
- Use public sources.

Planned unless the owner says otherwise:
- English and Filipino at launch. People search in both.
- Both levels at launch.
- Free to switch in, and back to the license they came from.
- Hide the 6-month Season Pass on this track.
- Renewal (CDE) exam after launch.
- A driving instructor reads the flagged items if one is available.

## Sources

Read or found by search on 2026-12-30.

Official or public, opened by us:
- Laws, full text on lawphil.net: [RA 4136](https://lawphil.net/statutes/repacts/ra1964/ra_4136_1964.html), [RA 10930](https://lawphil.net/statutes/repacts/ra2017/ra_10930_2017.html), [RA 8750](https://lawphil.net/statutes/repacts/ra1999/ra_8750_1999.html), [RA 10054](https://lawphil.net/statutes/repacts/ra2010/ra_10054_2010.html), [RA 10586](https://lawphil.net/statutes/repacts/ra2013/ra_10586_2013.html), [RA 10666](https://lawphil.net/statutes/repacts/ra2015/ra_10666_2015.html), [RA 10913](https://lawphil.net/statutes/repacts/ra2016/ra_10913_2016.html), [RA 11229](https://lawphil.net/statutes/repacts/ra2019/ra_11229_2019.html). Check each for later amendments.
- Sign manual order, DPWH DO 41 s. 2012: https://dpwh.gov.ph/DPWH/sites/default/files/issuances/DO_041_S2012.pdf (the order; not confirmed that it holds the full manual)
- Sign list and drawings: https://en.wikipedia.org/wiki/Road_signs_in_the_Philippines
- Text of the LTO Filipino Driver's Manual Vol. 1, 2nd edition 2021, on an unofficial copy: https://pdfcoffee.com/free-lto-filipino-drivers-manual-vol-1-2nd-edition-2-pdf-free.html
- Retake rule and other Charter details: https://papelesph.com/lto-exam-reviewer/ (independent site)

Official but blocked for our tools; a normal browser may open them:
- Filipino Driver's Manual Vol. 1: https://lto.gov.ph/wp-content/uploads/2023/10/FDM-Vol.-1-2nd-Edition.pdf
- Course page with Vol. 2 and topic PDFs: https://lto.gov.ph/comprehensive-drivers-education-program/
- Rules of RA 10930: https://lto.gov.ph/wp-content/uploads/2023/09/IRR-RA10930-1.pdf
- Citizen's Charter 2025: https://lto.gov.ph/wp-content/uploads/2025/09/LTO-CC-2025-External.pdf

60 items, 80%:
- https://www.slideshare.net/slideshow/tdc15s012-ra-10930-v92021pptx/259673612 (driving-course slides)
- https://open-exam-prep.com/practice/ph-lto-non-professional
- https://ltotrack.ph/lto-exam-reviewer/

40 or 60 items, 75%:
- https://www.learndigitalph.com/blog/lto-exam-guide-philippines (sells a ₱149 reviewer)
- https://myltotracker.ph/lto-exam-reviewer/ (sells a ₱299 reviewer)
- https://www.expressway.ph/lto/drivers-license-exam
