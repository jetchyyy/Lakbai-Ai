# Driver's License (`dl`) track: design and plan

Date: 2026-12-30. Status: **draft, waiting for the owner's decisions in section 8.** Nothing is built.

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

So treat it mainly as a way to get people into Lakbai AI, with Pro sales as a bonus.

## 2. The exam

`lto.gov.ph` refuses automated reads (HTTP 403), so no official text was read. **Step 1 is to confirm this table from the PDFs in Sources, opened by the owner in a browser.**

| | Non-Professional | Professional | How sure |
|---|---|---|---|
| Items | 60, drawn at random | 60, drawn at random | Good: a driving-course slide deck on RA 10930 and two sites that cite its rules (IRR sec. 11.1.3) |
| To pass | 48 (80%) | 48 (80%) | Same sources |
| Extra | - | Code CE (articulated vehicles): 10 more items, 8 to pass | Same sources |
| Minimum age | 17 | 18 for motorcycles and light vehicles; 21-22 for heavy | The slide deck |
| Time limit | Not published | Not published | One site says the Citizen's Charter allots 1 h 40 min for the whole step |
| Language | English or Filipino | English or Filipino | Reviewer sites only |
| Retake after failing | **Unclear** | **Unclear** | Sites say next working day, one month, or up to two years |
| Items per topic | Not published | Not published | Any split is our estimate |

**The common mistake:** many sites still say 40 items for Non-Pro and 60 for Pro, with 75% to pass. That traces to a 2008 circular (AHS-2008-949), older than RA 10930. We go with 60 and 80% unless the PDFs say otherwise; it is also the safer target, since anyone ready for 80% is ready for 75%.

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

### What must change beyond the usual track steps

| Piece | Why |
|---|---|
| **License switch rule** | Switching tracks is limited to once every 30 days. A nurse who opens Driver's License for a week would be locked out of NLE. Entering `dl`, and going back to the license they came from, should be free. Going from `dl` to a third license still counts, or it becomes a loophole. Needs one column to remember the previous license. |
| **Sign drawings** | New figure type `sign`: a shape plus a symbol, drawn in code like our other figures. Around 90 signs. Also used on flashcards. |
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

1. **Confirm facts.** Owner downloads the four LTO PDFs. Write `docs/research/drivers-license/`: overview, laws, sign list, one guide per subject.
2. **Waitlist page.** Can go live on its own.
3. **App side.** Track, level, migration, switch rule, own exam date, tests.
4. **Drawings.** `sign`, then `road`, with a page showing all of them for the owner to check.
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
| Format is not what we think | Step 1 comes before any content; all numbers live in one config file |
| Wrong or outdated law | Source and date on every law item; one list of fines and fees; recheck twice a year |
| Wrong sign drawing | Side by side check against the DPWH manual |
| Too few people pay | Small bank, no mock boards, reuse Civil Service code; look at numbers before phase 2 |
| Many free users on the Cloudflare Free plan (100,000 requests a day) | Check usage first; open in batches from the waitlist |
| Users aged 17 | Check that the sign-up terms, privacy page and payments cover minors before opening |

## 8. Decisions for the owner

| | Recommended | Other option |
|---|---|---|
| Price | Same Pro as other tracks; show Pro Monthly and hide the Season Pass here | A cheap one-time pass just for this track. Pro is one date for the whole account today, so a cheap pass would open every license unless we also build per-track Pro |
| Language | English and Filipino at launch | English first, Filipino later. Less work, but weaker for jeepney, taxi and delivery drivers |
| Level | Both at launch | Non-Pro first; saves only `DPRO` |
| Switch rule | Free to enter and return | Keep the 30-day limit; few board takers would try it |
| Renewal exam | After launch | At launch |
| Reviewer | A driving instructor reads flagged items | Agents and owner only |

## Sources

Read or found by search on 2026-12-30.

Official, to be opened by the owner (blocked for us):
- Rules of RA 10930: https://lto.gov.ph/wp-content/uploads/2023/09/IRR-RA10930-1.pdf
- Citizen's Charter 2025: https://lto.gov.ph/wp-content/uploads/2025/09/LTO-CC-2025-External.pdf
- Licensing rules AVT-2015-030: https://lto.gov.ph/wp-content/uploads/2023/10/AVT_2015_030.pdf
- The LTO Filipino Driver's Manual; reported free on lto.gov.ph, direct link not found
- DPWH DO 41 s. 2012: https://dpwh.gov.ph/DPWH/sites/default/files/issuances/DO_041_S2012.pdf

60 items, 80%:
- https://www.slideshare.net/slideshow/tdc15s012-ra-10930-v92021pptx/259673612 (driving-course slides)
- https://open-exam-prep.com/practice/ph-lto-non-professional
- https://ltotrack.ph/lto-exam-reviewer/

40 or 60 items, 75%:
- https://www.learndigitalph.com/blog/lto-exam-guide-philippines (sells a ₱149 reviewer)
- https://myltotracker.ph/lto-exam-reviewer/ (sells a ₱299 reviewer)
- https://www.expressway.ph/lto/drivers-license-exam
