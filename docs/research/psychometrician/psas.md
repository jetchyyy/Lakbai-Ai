# PSAS writer notes: Psychological Assessment (130 items, 40%)

*Written 2026-12-29.*

**Tags.** `[C]` = read on 2026-12-29 in a primary or publisher source. `[T]` = standard textbook consensus, written from the researcher's knowledge; the book was not reopened. `[?]` = unverified or disputed; see [for-review.md](for-review.md). Sources named are authors and topics, never page numbers.

**Standard sources:** Cohen & Swerdlik (*Psychological Testing and Assessment*), Kaplan & Saccuzzo (*Psychological Testing*), Anastasi & Urbina (*Psychological Testing*), *Standards for Educational and Psychological Testing* (AERA, APA, NCME, 2014).

**Never write:** real test items, inkblots, cards, scoring keys, norm tables. Use invented scores and invented tests.

---

# Topic 1: Reliability, validity, utility and norms (A1, A2, A3)

## A1. Properties (remember)

**Reliability** = consistency. Classical test theory: X = T + E; r_xx = σ²_T / σ²_X (Kaplan & Saccuzzo, reliability). `[T]`

| Method | Error source estimated | Note |
|---|---|---|
| Test-retest (coefficient of stability) | Time sampling | For stable traits; carryover and practice effects; longer interval usually lowers r |
| Alternate/parallel forms (equivalence) | Item (content) sampling; plus time if delayed | Costly to build |
| Split-half (odd-even) | Content sampling, internal consistency | Needs Spearman-Brown correction |
| KR-20 | Internal consistency, **dichotomous** items | |
| KR-21 | Same, assumes equal item difficulty | |
| Cronbach's alpha | Internal consistency, items of any scoring | Mean of all possible split-halves (under its assumptions) |
| Inter-rater | Scorer differences | Kappa, ICC |
`[T]`

**Formulas** `[T]`
- Spearman-Brown, split-half: r_SB = 2 r_hh / (1 + r_hh)
- Spearman-Brown, length changed n times: r' = n r / (1 + (n − 1) r)
- Lengthening needed for target r_d from current r_o: n = r_d(1 − r_o) / [r_o(1 − r_d)]
- KR-20 = [k/(k − 1)] × (1 − Σpq / σ²_X)
- KR-21 = [k/(k − 1)] × [1 − M(k − M) / (k σ²_X)]
- Alpha = [k/(k − 1)] × (1 − Σσ²_i / σ²_X)
- Cohen's kappa = (p_o − p_e) / (1 − p_e): two raters, nominal categories. Fleiss' kappa: more than two raters. Kendall's W: agreement of ranks.

**Factors** `[T]`: longer test, more heterogeneous examinees, homogeneous items (for internal consistency) raise r; restriction of range lowers it. **Speed tests:** split-half or alpha from one timed sitting is spuriously high; use test-retest, alternate forms or separately timed halves. Power tests are fine with internal consistency. Heterogeneous test (several traits): internal consistency underestimates reliability.

**Validity** = whether the evidence supports the intended interpretation and use. `[T]`
- Content: items sample the domain; test blueprint; expert ratings. Lawshe CVR = (n_e − N/2) / (N/2), where n_e = experts rating an item essential.
- Criterion-related: **concurrent** (criterion at about the same time) vs **predictive** (criterion later). Criterion contamination: criterion is influenced by knowledge of the test score.
- Construct: convergent, discriminant (divergent), multitrait-multimethod matrix (Campbell & Fiske), factor analysis, known-groups, age differentiation, pretest-posttest change.
- Face validity: whether it *looks* like it measures; matters for acceptance, not real validity evidence.
- Incremental validity: extra prediction beyond what is already used.
- **Disputed framing:** the 2014 *Standards* treat validity as one concept with sources of evidence (test content, response processes, internal structure, relations with other variables, consequences); textbooks still use the "three types". Name the framework if it matters. `[?]`

**Reliability and validity:** a test can be reliable but not valid; validity is capped by reliability: r_xy ≤ √(r_xx · r_yy) (often simplified to ≤ √r_xx). `[T]`

**Utility** (Cohen & Swerdlik, utility): practical value of using a test to improve decisions; depends on psychometric soundness, costs and benefits (not only money). "Utility" also means a selection gain model; name the meaning. `[?]`

**Norms** `[T]`: performance data of a standardization (normative) sample. Types: percentile, age, grade, national, local, subgroup, anchor. **Norm-referenced** compares with others; **criterion-referenced** compares with a mastery standard. **Standardization** = administering to a representative sample under fixed procedures to set norms. Sampling: stratified (proportional representation of subgroups), stratified-random, purposive, incidental/convenience.

**Usual confusions:** reliability vs validity; concurrent vs predictive; percentile vs percentage correct; standardization vs standard scores; content vs face validity.

## A2. Value of the properties (understand)

- Reliability tells how much of the score difference is true difference, and so how precise a score is (SEM). `[T]`
- Validity tells what may be inferred; norms give a score meaning; utility tells whether testing is worth it; fairness protects groups. `[T]`
- Higher reliability is required when decisions about one person are made than for group research. `[T]`

## A3. Accept or reject an instrument (apply)

- Commonly cited rules (**name the author in the item**): Nunnally: about .70 early research, .80 for basic research, at least .90 (ideally .95) for important individual decisions. `[?]`. Alpha well above .90 may signal redundant items (Streiner). `[?]`
- Never write "alpha = .70 is acceptable" as universal. Items should give a clear gap (e.g. .42 vs .91 for an individual high-stakes decision).
- Reject when: no validity evidence for this purpose or population; norms do not fit (age, language, culture, outdated: Flynn effect inflates scores on old norms); examiner not qualified; reading level mismatched; obsolete (Code VII-D, see laws.md).
- **Fairness and bias:** bias is systematic error that differs by group (e.g. different regression slope = differential validity; different intercept = over- or under-prediction). A mean difference alone does not prove bias. `[T]`

---

# Topic 2: Interpreting and applying psychometric properties (A4, A5, A6)

## A4. Interpret and use results

**Standard error of measurement:** SEM = SD × √(1 − r_xx). `[T]`

**Confidence interval** (usual textbook form, around the obtained score): X ± z × SEM; 68% z = 1.00; 95% z = 1.96; 99% z = 2.58. Some texts centre it on the estimated true score T′ = M + r_xx(X − M). Items must say "around the obtained score". `[T]`

**Standard error of the difference** (two scores on the same scale): SED = √(SEM₁² + SEM₂²) = SD × √(2 − r₁ − r₂). A difference is reliable at .05 if it exceeds 1.96 × SED. SED is larger than either SEM. `[T]`

**Standard error of estimate:** SE_est = SD_y × √(1 − r²_xy) (error in predicting a criterion). Do not confuse with SEM. `[T]`

**Score conversions** `[T]`

| Scale | Mean | SD | From z |
|---|---|---|---|
| z | 0 | 1 | z = (X − M)/SD |
| T | 50 | 10 | 50 + 10z |
| Wechsler deviation IQ and index | 100 | 15 | 100 + 15z |
| Stanford-Binet 5 composite | 100 | 15 | (older Binet editions used SD 16) |
| Wechsler subtest scaled score | 10 | 3 | 10 + 3z |
| Sten | 5.5 | 2 | 5.5 + 2z |
| Stanine | 5 | about 2 | 5 + 2z, rounded, 1 to 9 |
| CEEB (old SAT) | 500 | 100 | 500 + 100z |
| NCE | 50 | 21.06 | 50 + 21.06z |

- Stanine percentages from 1 to 9: 4, 7, 12, 17, 20, 17, 12, 7, 4. Sten 5 and 6 are the middle.
- Normal curve: ±1 SD about 68%, ±2 about 95%, ±3 about 99.7%. Percentiles: z −2 ≈ 2nd, −1 ≈ 16th, 0 = 50th, +1 ≈ 84th, +2 ≈ 98th.
- Percentile ranks are ordinal: equal percentile gaps are not equal raw gaps (they bunch at the middle).
- Linear transformations keep the shape; normalized standard scores change it.
- Ratio IQ = MA/CA × 100 (historical, Stern/Terman); replaced by deviation IQ.

**Usual confusions:** T 70 = z +2 (not 70th percentile); IQ 115 = +1 SD ≈ 84th percentile; SEM vs SD vs SED vs SE_est.

## A5. Principles applied in interpretation (analyze)

- **Base rate:** proportion of the population with the attribute or succeeding without the test. **Selection ratio:** hired ÷ applicants. `[T]`
- **Decision outcomes:** hit, miss, false positive (predicted success, failed), false negative (rejected who would succeed). Sensitivity = TP/(TP+FN); specificity = TN/(TN+FP); PPV = TP/(TP+FP); NPV = TN/(TN+FN). PPV falls when the base rate is very low. `[T]`
- **Cut scores:** relative (norm-referenced) vs fixed (criterion-referenced); methods: Angoff (expert judgment of minimally competent examinee), known groups, bookmark and IRT-based. Raising a selection cut lowers false positives and raises false negatives. `[T]`
- **Combining scores:** compensatory model (high on one offsets low on another, e.g. regression) vs multiple cut-off/multiple hurdle (each must be passed, hurdles sequential). `[T]`
- **Regression to the mean:** extreme scorers tend to score closer to the mean on retest. `[T]`
- Profile interpretation needs reliable differences (SED), not eyeballing. Consider culture, language, test-taking attitude, health and setting. `[T]`

## A6. Evaluate use in test development (evaluate)

**Stages** (Cohen & Swerdlik): test conceptualization → construction → tryout → item analysis → revision. `[T]`

**Scaling and formats** `[T]`: Likert (summated agreement), Thurstone (equal-appearing intervals by judges), Guttman (cumulative), method of paired comparisons, semantic differential (Osgood), comparative and categorical scaling; selected-response (multiple choice, matching, true/false) vs constructed-response. Scoring: cumulative, class/category, **ipsative** (compares within the person; do not compare persons on ipsative scores).

**Item analysis** `[T]`
- Difficulty p = proportion correct; **higher p = easier**. Optimal mean p for selected-response ≈ (1 + chance)/2: four options .625, true/false .75.
- Discrimination D = p_upper − p_lower, often using top and bottom 27% (Kelley). D ranges −1 to +1; negative D = flawed or miskeyed. Ebel's guide (name Ebel): ≥.40 very good; .30 to .39 reasonably good; .20 to .29 marginal; below .20 poor. `[?]`
- Item-total correlation (point-biserial); item reliability index = item SD × item-total r; item validity index = item SD × item-criterion r.
- Distractor analysis: a good distractor draws more low scorers than high scorers; one nobody picks is non-functioning.
- IRT: item characteristic curve; a = discrimination (slope), b = difficulty (location), c = pseudo-guessing. 1PL/Rasch: b only; 2PL: a, b; 3PL: a, b, c. Differential item functioning: equal ability, different success by group. Computerized adaptive testing picks items by ability estimate.

**Revision checks** `[T]`: **cross-validation** (re-test validity on a new sample; expect validity shrinkage), **co-validation/co-norming** (two tests on one sample), anchor protocols and scoring drift in revision.

---

# Topic 3: Research methods and statistics (B1 to B5)

## B1. Recognize
- **Scales** (Stevens): nominal (label), ordinal (rank), interval (equal units, no true zero), ratio (true zero). `[T]`
- Mean, median, mode; range, interquartile range, variance, SD (sample uses n − 1). Positive skew: tail to the right, usually mean > median > mode (negative reverses). Kurtosis: leptokurtic (peaked), mesokurtic, platykurtic (flat). `[T]`

## B2. Explain: correlation
| Coefficient | Use |
|---|---|
| Pearson r | two continuous (interval/ratio), linear |
| Spearman rho | two ranked/ordinal |
| Point-biserial | continuous with a **true** dichotomy (pass/fail on an item scored 0/1 is treated this way) |
| Biserial | continuous with an **artificial** dichotomy of an underlying continuum |
| Phi | two true dichotomies |
| Tetrachoric | two artificial dichotomies |
`[T]`
- r² = coefficient of determination (shared variance); correlation is not causation; restricted range lowers r; curvilinear relations are underestimated. `[T]`

## B3. Apply: regression, validity, correction
- Regression: Y′ = a + bX; b = r(SD_y / SD_x); a = M_y − bM_x. `[T]`
- Correction for attenuation: r_c = r_xy / √(r_xx · r_yy). `[T]`
- **Validity coefficient:** correlation between test and criterion; no universal minimum, must be significant and useful. `[T]`
- **Utility tables** `[T]`
  - **Taylor-Russell:** from validity, selection ratio and base rate, estimates the proportion of selected who will succeed. More gain with higher validity, lower selection ratio, base rate near .50.
  - **Naylor-Shine:** expected gain in **mean criterion score** of those selected.
  - **Brogden-Cronbach-Gleser:** monetary gain; roughly (number selected × tenure × validity × SD of job performance in money × mean standard score of those selected) minus testing cost.
  - **Expectancy table:** probability of success by score band.
- Example idea for Taylor-Russell items: a low-validity test still helps when the selection ratio is very small. Do not reproduce table values.

## B4. Analyze
- Tests: independent vs paired t (two means), one-way/factorial ANOVA (three or more), chi-square (frequencies), Mann-Whitney U (two independent ordinal), Wilcoxon signed-rank (two related), Kruskal-Wallis (3+ independent), Friedman (3+ related). `[T]`
- Type I error = reject a true null (α); Type II = retain a false null (β); power = 1 − β rises with sample size, effect size and α. Effect size: Cohen's d benchmarks .2/.5/.8 (Cohen; rough only). `[T]`
- Factor analysis: exploratory vs confirmatory; loadings; eigenvalue > 1 (Kaiser) and scree plot; orthogonal (varimax) vs oblique (oblimin, promax) rotation. `[T]`

## B5. Appraise the design and statistic
- Designs: experimental, quasi-experimental, correlational, descriptive/survey; cross-sectional vs longitudinal; reliability and validity studies each need the right design (test-retest needs two sittings; predictive validity needs a time gap). `[T]`
- Match statistic to scale and question: ranks → rho; nominal counts → chi-square or phi; agreement between raters → kappa/ICC, not percent agreement alone. `[T]`

---

# Topic 4: Uses, benefits and limitations of tests (C1 to C5)

## C1, C2. Purposes and benefits
- **Psychological testing** = obtaining a sample of behavior and scoring it; **assessment** = gathering and integrating data (tests, interview, observation, records, case history) to answer a referral question (Cohen & Swerdlik). `[T]`
- Purposes: screening, diagnosis, selection and placement, classification, counseling and guidance, progress monitoring, program evaluation, research, self-understanding. `[T]`
- Tools: tests, interview (structured, semi-structured, unstructured), portfolio, case history, behavioral observation, role play, computer tools. `[T]`
- Benefits: standardized, comparable, efficient, adds information beyond impression. `[T]`

## C3. Tools for populations and settings (apply)
Settings: educational, clinical, counseling, geriatric, business and military, government and forensic. `[T]` Pick by age, language, literacy, disability, culture, purpose and qualification of user. Illiterate or non-English speakers: nonverbal or translated and validated measures; a translation alone does not carry over norms (test adaptation, ITC guidelines). `[T]`

## C4, C5. Strengths, limits, appropriateness

| Format | Strength | Limit |
|---|---|---|
| Individual | observation, rapport, flexibility | time, needs trained examiner |
| Group | efficient, large numbers | little observation, depends on reading |
| Speed test | measures rate | unsuitable if slow motor ability matters |
| Power test | measures level | needs hard items |
| Objective self-report | reliable, easy scoring | faking, response sets, insight needed |
| Projective | hard to fake, rich material | weaker reliability and validity support, examiner skill; **psychologists only** |
| Interview | depth | unstructured form has low reliability and validity |
| Computer-based | precise timing and scoring | access, security, equivalence with paper must be shown |
`[T]`

**Response styles** `[T]`: social desirability, acquiescence, faking good, faking bad (malingering), random and extreme responding. Countered by validity scales, forced choice, balanced keying. **Rating errors:** leniency, severity, central tendency, halo.

---

# Topic 5: Selecting assessment methods and tools (D1 to D6)

- **D1/D2** Choose from the referral question; define construct; check psychometrics, norms, fit, cost, time, qualification. State why the tool answers the question. `[T]`
- **D3** Match areas: cognitive → intelligence test; school skills → achievement; future learning or job skill → aptitude; typical behavior → personality inventory; daily living (for intellectual disability) → adaptive behavior scale plus intelligence test (DSM-5 requires both domains); careers → interest inventory; cognitive impairment → neuropsychological screen/battery. `[T]`
- **Achievement** (learning done) vs **aptitude** (potential to learn) vs **intelligence** (general ability). **Maximal performance** (ability) vs **typical performance** (personality). `[T]`
- **D4** Individual clinical question → individual test and interview; mass screening → group test. `[T]`
- **D5** Evaluate whether results answer the question; add collateral data; never decide from a single score. `[T]`
- **D6** Recommendation items: give a referral, constraints (age, language, supervision), and options where only one is defensible. A psychometrician cannot pick projectives to administer. `[C]` (Code VII-I)

## Edition table (describe; never reproduce content)

| Test | Measures | Ages | Changes and notes | Tag |
|---|---|---|---|---|
| WAIS-IV (2008) | adult intelligence | 16:0–90:11 | indexes VCI, PRI, WMI, PSI + FSIQ | `[T]` |
| WAIS-5 (2024) | adult intelligence | 16:0–90:11 | five primary indexes: Verbal Comprehension, Visual Spatial, Fluid Reasoning, Working Memory, Processing Speed (PRI split); FSIQ from 7 subtests | `[C]` |
| WISC-V (2014) | child intelligence | 6:0–16:11 | five primary indexes (WISC-IV had four) | `[C]` |
| WPPSI-IV (2012) | preschool intelligence | 2:6–7:7 | | `[T]` |
| Stanford-Binet 5 (2003, Roid) | intelligence | 2 to 85+ | five factors (Fluid Reasoning, Knowledge, Quantitative, Visual-Spatial, Working Memory), each verbal and nonverbal; routing subtests (adaptive); SD 15. SB-IV (1986) used SD 16; first Binet-Simon 1905; Terman's 1916 revision used ratio IQ | `[T]` |
| Raven's Progressive Matrices (CPM, SPM, APM; Raven's 2, 2018) | nonverbal/eductive reasoning (g) | CPM young children; APM higher ability; Raven's 2 about 4 to 90 | CPM for children, older adults, impaired | `[T]`, Raven's 2 ages `[?]` |
| Culture Fair Intelligence Test (Cattell) | fluid intelligence | child to adult | reduces language load; no test is culture-free | `[T]` |
| Otis-Lennon; Army Alpha and Beta (WWI) | group ability | | Alpha verbal, Beta nonverbal | `[T]` |
| MMPI (1943, Hathaway & McKinley) | psychopathology | adults | built by empirical criterion keying | `[T]` |
| MMPI-2 (1989) | | 18+ | 567 items, new norms; MMPI-A (1992) 14–18; MMPI-2-RF (2008) 338 items; MMPI-A-RF (2016) | `[T]` |
| MMPI-3 (2020) | | 18+ | 335 items, new norms | `[C]` |
| 16PF, 5th ed. (1993; Cattell) | normal-range personality, factor-analytic | 16+ | 16 primary and 5 global factors | `[C]` age, else `[T]` |
| NEO-PI-R (1992) / NEO-PI-3 (2005) (Costa & McCrae) | Big Five, 6 facets each | adults; NEO-PI-3 from 12 | NEO-FFI short form (60 items) | `[T]` |
| EPQ-R (Eysenck) | P, E, N and a Lie scale | adults | | `[T]` |
| MBTI | Jungian preferences (types) | teens up | weak for selection decisions | `[T]` |
| MCMI-IV (2015, Millon) | personality disorders and syndromes | 18+ | for clinical populations only; uses base rate scores | `[T]` |
| PAI (Morey, 1991) | psychopathology | 18+ | non-overlapping scales | `[T]` |
| EPPS (Edwards) | Murray's needs | adults | forced choice, ipsative | `[T]` |
| BDI-II (1996) | depression severity (self-report) | 13+ | 21 items; screening, not diagnosis | `[T]` |
| Rorschach (1921) | projective, inkblots (10 cards) | child to adult | Exner Comprehensive System; R-PAS (2011) is the newer system | `[T]` |
| TAT (Morgan & Murray; 1943 manual) | projective, needs and press | adults | CAT (Bellak) for children | `[T]` |
| Rotter Incomplete Sentences Blank (1950) | adjustment, semi-structured | high school to adult | | `[T]` |
| HTP (Buck), Draw-A-Person (Machover) | projective drawings | child to adult | | `[T]` |
| Bender Visual-Motor Gestalt (1938); Bender-Gestalt II (2003) | visual-motor integration | II: 4 to 85+ | II added cards and recall phase | `[T]`, ages `[?]` |
| Strong Interest Inventory; Self-Directed Search (Holland); Kuder | vocational interest | teens up | Holland RIASEC | `[T]` |
| DAT, GATB | multiple aptitude | adolescents, adults | | `[T]` |
| WRAT-5, WIAT-4 | achievement | wide range | | `[T]` |
| Vineland-3, ABAS-3 | adaptive behavior | wide range | | `[T]` |
| Bayley-4 (2019) | infant/toddler development | about 16 days to 42 months | | `[T]`, ages `[?]` |
| MMSE, MoCA; Halstead-Reitan, Luria-Nebraska; WMS-IV | cognitive screening, neuropsychological batteries, memory | adults | screens do not diagnose | `[T]` |

**Philippine measures:** Panukat ng Ugali at Pagkatao (Enriquez & Guanzon), Panukat ng Pagkataong Pilipino (Carlota), Masaklaw na Panukat ng Loob (del Pilar). Names and authors only; do not test details. `[?]`

## User qualification levels
- Publisher system (e.g. Pearson): **Level A** no special qualification; **Level B** relevant training or credentials; **Level C** highest, advanced interpretive expertise (doctoral-level psychology or registered psychologist, wording differs by country). `[C]` Which level a given test carries changes by publisher and country; do not test it per test. `[?]`
- Philippine law overrides publisher levels: psychometricians handle objective and structured personality tests under supervision; no projectives (laws.md PSY-RA10029-S3D). `[C]`

---

# Topic 6: Administration, scoring and interpretation (E1 to E5)

- **E1/E2 Errors** `[T]`: wrong test or norms, expired form or obsolete edition, deviating from timing or instructions, prompting or coaching, poor lighting or noise, miscounted raw score, wrong conversion table or age band (chronological age computed wrong), transposed profile. Effects: invalid or biased score, wrong decision, harm, ethics violation.
- **Before testing** `[T]`: check qualification, consent, materials, rest and health, language, glasses or hearing aid; build rapport.
- **Examiner and situation effects** `[T]`: examiner expectancy (Rosenthal), rapport, practice and coaching effects, test anxiety, fatigue, motivation, reactivity to being observed, **drift** in observers or scorers.
- **E3 Challenges** `[T]`: interruption → note time and conditions, resume only if the manual allows, else reschedule or report invalidity; examinee asks what a question means → follow the manual (usually repeat standard instruction); visible distress → stop, attend to welfare; disability → reasonable accommodation, document it, consider whether it changes the construct; suspected cheating or faking → document, check validity indices, do not accuse, consult supervisor; a parent or employer asks for raw data → refuse test data, explain results through the proper channel (Code IV-E, VII-F, VII-G).
- **E4 Anomalies** `[T]`: scatter or inconsistent subtests, random-responding flags, score at odds with history → check scoring first, then validity indicators and conditions; retest with a parallel form if warranted. Floor effect (test too hard, low end not separated), ceiling effect (too easy).
- **E5 Usefulness under conditions** `[T]`: online or unproctored testing needs evidence of equivalence, identity and security; translated or group-administered versions need their own evidence.
- Report writing: referral, background, tools, observations, results with validity limits, interpretation in plain language, recommendations; signed by the supervising psychologist for psychometrician reports (laws.md PSY-IRR10029-S3D). `[C]`

---

# Topic 7: Ethics and standards of practice (F1 to F5)

Use **laws.md**: the code is PRBP Resolution No. 11, s. 2017. `[C]`

| Competency | What to test |
|---|---|
| F1 identify principles | four Principles (P1 to P4), competence, consent, confidentiality, test security |
| F2 why a violation | using obsolete tests (VII-D), releasing test data (IV-E, VII-F), projectives by a psychometrician (VII-I), report without validity caveats (VII-E), photocopying test booklets (copyright and security, VII-H) `[T]` for copyright |
| F3 handle situations | court order (limit to pertinent, IV-B); danger to self or others (disclose only what is needed, IV-E); minor's parents ask for results (consent, explain in plain language, VII-G, IV-B); company asks for scores (third-party request, III-G, III-K) |
| F4 avoid violations | clarify client and limits at intake, written consent, secure storage, supervision, staying in competence |
| F5 evaluate handling | two-step items: what was done, was it right, which rule |

- **Test security** also covers study materials: exposing real items invalidates tests. `[T]`
- **Data privacy:** test results are sensitive personal information (health/education); need a lawful ground under RA 10173 Sec. 13. `[C]`
- **Test-taker rights** (Cohen & Swerdlik): informed consent, to be informed of findings, privacy and confidentiality, least stigmatizing label. `[T]`
