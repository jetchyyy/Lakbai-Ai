# LICT fact-check (2026-12-23)

Scope: all 200 quiz items, 60 flashcards, 30 glossary terms and 30 true/false items in `src/data/*/lict.json`. Technical facts recomputed (number conversions, subnetting, binary arithmetic, board-style math, CSS box model, break-even, grading weights). Sources are secondary where noted; PRC/DepEd scans could not be text-extracted.

## Changed items

| id | problem | fix | source |
|---|---|---|---|
| lict-127 | Stem and key are right (72 hours) but the explanation credited the 72-hour figure to RA 10173 Sec. 20(f). The Act only says "promptly"; 72 hours comes from the IRR and NPC Circular 16-03. | Rewrote explanation and reference; key unchanged. | https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html ; https://privacy.gov.ph/?p=553 (Circular 16-03; IRR Rule IX Sec. 38) |
| lict-158 | DO 40, s. 2012 (Child Protection Policy) was cited as the source of the parental-consent rule for posting student videos. The consent duty comes from RA 10173; DO 40 is supporting policy only. | Stem, explanation and reference now rest on RA 10173 and cite DO 40 as the child-protection context. Key unchanged. | https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html |
| lict-183 | Wrong CMO number: BTLEd is CMO No. 78, s. 2017. CMO No. 79, s. 2017 is BTVTEd. (docs/research/let/lict.md and ltvt.md repeat the wrong number for BTLEd.) | Stem, explanation and reference now cite CMO 78. | https://legaldex.com/laws/policies-standards-and-guidelines-for-the-bachelor-of-technology-and-livelihood-education-btled (CMO 78-17); https://legaldex.com/laws/policies-standards-and-guidelines-for-the-bachelor-of-technical-vocational-teacher (CMO 79-17) |
| lict-018 | Attributed the NC-level to PQF-level mapping to RA 10968, but the Act does not enumerate levels; the 8-level framework is from EO 83, s. 2012, which RA 10968 institutionalized. | Explanation and reference corrected. Key unchanged. | https://lawphil.net/statutes/repacts/ra2018/ra_10968_2018.html |
| lict-013 | "Tool shadow boards" are Seiton (set in order), which made two 5S answers defensible. | Replaced with uniform color-coded labels and a shared routine, which is Seiketsu. | DepEd/TESDA 5S module |
| lict-069 | Garbled stem ("lacks an unreachable or properly defined base case"). | "lacks a reachable, properly defined base case". | n/a |
| lict-176 | Stem asked for a "single basic procedure" (also fits a Task Sheet) and the explanation contradicted ltvt-005. TESDA TM I: Task Sheet = one basic task; Operation Sheet = operating a specific tool or equipment. | Stem now asks for operating one tool (digital multimeter); explanation rewritten. Key unchanged. | https://trainers-methodology-hub.blogspot.com/2018/10/competency-based-learning-materials.html (secondary, TM I) |
| lict-180 | Scenario (accurate, no chart, smooth) also fit Dave's Precision level. | Stem now describes automatic, effortless performance while coaching a peer, which is Naturalization. | Dave (1970) |
| lt-lict-020 | Explanation placed the "one degree higher" penalty in Sec. 4(c)(4); it is Sec. 6. | Explanation corrected. Statement and key unchanged. | RA 10175 Secs. 4(c)(4), 6 |

## Flagged items verified OK

| id | result |
|---|---|
| lict-186 | DO 30, s. 2017 is the Work Immersion guidelines; 80 to 320 hours range confirmed (secondary sources agree; official DepEd page https://deped.gov.ph/?p=402 titles it "Guidelines for Work Immersion"). MOA plus Work Immersion Plan is the best answer. No change. |
| lict-193 | DO 16, s. 2017 is the Research Management Guidelines (https://www.deped.gov.ph/?p=1433). "Innovation, Intervention and Strategy" is a section of the DepEd action research template (secondary sources); the official scan is image-only and was not machine-readable. No change. |

## Reviewed, no change needed

All other quiz items had one defensible key. Items recomputed with matching keys: lict-006, 007, 015, 020, 021, 022, 031, 036, 045, 062, 070, 073, 082, 101, 159, 165, 187. Choice-bias checks pass (longest 22%, giveaway 0%, shortest 30%).

## Unverified

- DO 40, s. 2012 and DO 16, s. 2017 official PDFs are scanned images; wording could not be quoted.
- lict-187 weights (20/60/20) rely on DO 8, s. 2015 as widely reported; the original was not re-read.
