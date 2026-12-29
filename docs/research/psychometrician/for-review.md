# Open questions for a licensed psychometrician or psychologist

*Written 2026-12-29. Writers: do not build an item on anything here until it is settled, unless the item names the source or author.*

## Where a reviewer's time matters most (2026-12-30)
Every question was solved without the key by a second AI agent; none was checked by a license holder or against an opened textbook or DSM. In order:
1. `psas` ethics items (topic "Ethics and standards of practice"): do the keys match current practice and the 2017 code?
2. `abnp` disorder items: durations, symptom counts and age limits against the DSM.
3. Items 1, 2, 15, 26 and 32 below: code of ethics version, who may give ability tests, DSM edition, the "4 business elements", choices per item.
4. `psas` test table facts: editions, ages, item counts.
5. `devp`: Havighurst wording and ages.
Practice questions are in `src/data/quizzes/{devp,abnp,iops,psas}.json`, mock boards in `src/data/mockBoards/pmle/`.

## How the notes were sourced (read first)
- `laws.md`: RA 10029, its IRR, the 2017 code, RA 11036 and RA 10173 were opened and read. The IRR 10029 and the code are scans read by OCR; check quoted wording against the PDFs before quoting it. The RA 11036 IRR came from legaldex.com, not an official site.
- `psas.md`, `abnp.md`, `devp.md`, `iops.md`: `[T]` facts are textbook consensus written from the researcher's knowledge. **No textbook or DSM manual was opened.** A reviewer should spot-check, especially numbers (durations, criteria counts, test ages, item counts, edition years).

## Law and ethics
1. **PSY-CODE-00:** PAP published a revised code (2022). Does the Board expect it in the exam? No PRC adoption was found; pap.ph PDF links returned 404. Also check for any PRC resolution after 2019 (the PRC psychology page lists none past 2019).
2. **PSY-LIMIT-01:** May a psychometrician administer intelligence or aptitude tests under supervision? The Act names objective and structured personality tests and excludes projective and "higher level" tests.
3. **PSY-CODE-VI-C:** wording on withholding records for unpaid fees was lost in the scan.
4. **PSY-CODE-VI-D / records:** the code gives no retention period.
5. **PSY-CODE-X-E and VII-B:** how far "implied consent" for routine organizational testing goes, given RA 10173 Sec. 13 requires specific consent or another listed ground for sensitive data.
6. **PSY-RA10173-S4, S16, S20:** research exemption, right to object (IRR) and the 72-hour breach deadline (NPC rules) were not checked.
7. RA 11036 penalty clause cites "Section 18" for the consent exceptions in the lawphil text; the exceptions are in Sec. 13 (IRR Sec. 45 cites Sec. 13). Treat it as a drafting error; do not test the number.
8. Psychometrician as "mental health professional" or "worker" under RA 11036: not named in either definition.

## Assessment (PSAS)
9. **A3:** reliability cut-offs differ (Nunnally, Ebel, Streiner). Items must name the author or use a clear gap.
10. **A1:** "three types of validity" vs the 2014 *Standards* unitary view.
11. **A1/A2:** meanings of utility.
12. **A4:** confidence interval around obtained score vs estimated true score.
13. **C3 / edition table:** Raven's 2 age range, Bayley-4 and Bender-Gestalt II ages, Philippine test names and authors, publisher user level for particular tests. Which Wechsler edition the exam expects (WAIS-IV or WAIS-5).
14. **D3:** whether items may ask a psychometrician to choose intelligence tests (see item 2).

## Abnormal (ABNP)
15. **DSM-5 vs DSM-5-TR:** Annex B says DSM-5. Confirm whether the Board now keys to TR; the TR wording changes other than PGD, unspecified mood disorder and autism criterion A were not checked against APA's list.
16. **B1.5:** DID etiology (trauma vs sociocognitive model).
17. **C1.6:** gene findings such as serotonin-transporter by stress (Caspi 2003) have disputed replication.
18. **D1.3:** equivalence of psychotherapies ("dodo bird").
19. **E1.1:** Rosenhan study criticisms.

## Developmental (DEVP)
20. **C1.2:** Erikson age bands differ. **C1.1:** Freud stage ages.
21. **C1.7:** Mahler subphase ages and whether object constancy is a separate subphase; "Ainsworth" vs "Main & Solomon" for disorganized attachment.
22. **E2:** Havighurst age bands and exact task lists (check against Havighurst or Santrock).
23. **F2:** milestone ages differ (WHO, Denver II, CDC 2022).
24. **E1.2:** age of viability; **E1.4:** age children grasp death.
25. **F2.3:** legal status of active euthanasia in the Philippines was not researched.

## I-O (IOPS)
26. **B2.6:** which "4 business elements" the Board means. Proposed: Nadler-Tushman (work, people, formal organization, informal organization). Alternative four-part model: Leavitt's diamond.
27. **A1:** school labels for McGregor, Barnard, Simon, Maslow differ by book; Hawthorne method criticisms.
28. **D4.2:** name of Tuckman's fifth stage (adjourning or mourning).
29. **C3.4:** best selection predictor (Schmidt & Hunter 1998 vs Sackett et al. 2022).
30. **C3.1:** training/education/development definitions are Nadler's; other books differ.

## Exam facts
31. No newer table of specifications than PRBP Resolution No. 02 s. 2023 was found (searched 2026-12-29); recheck when the 2027 program is posted.
32. The number of choices per item is not in any official document read. Confirm before fixing the app at four options.
