# Civil Engineering Track Implementation Plan

> **For agentic workers:** do ONLY your task. Work in your own worktree, touch only the files listed for it, commit with Conventional Commits. Do not push. Do not start subagents.

**Goal:** Civil Engineering (CELE) as a hidden, flagged track with formulas, figures, a scientific calculator, a landing page, 1,000 practice questions and 3 mock boards.
**Architecture:** Follows the LET track file by file. Shared contracts are already committed: `src/types/figure.ts`, `Question.math`, `Question.figure`, `Track.calculator`, stub `src/components/figures/FigureView.tsx`.
**Tech stack:** React 19, TypeScript, Vite, Tailwind, Vitest, Cloudflare Worker, Supabase, KaTeX (installed), Python 3 stdlib for scripts.
**Spec:** `docs/superpowers/specs/2026-12-23-civil-track-design.md` (read it first).

## Global constraints

- Track id `civil`; subjects `CSTR`, `CMST`, `CHGE`; `Features.civil`; flag `civil_enabled`; early access `civil`; waitlist license `civil`; route `/civil`; boards key `cpa-civil-mock-boards`.
- Mock: items 75/75/50, minutes 360/300/240, weights 35/35/30, passing 70, minPaper 50.
- Other tracks must look and behave exactly as today. `$` is a formula only when the item has `math: true`.
- Copy in English, plain words, "license exam" not "board exam" in marketing. No Sparkles or Star icons. Works at 360 px width and in dark mode.
- Never invent exam facts. Never copy code text or review-center problems.
- Before committing: `npx tsc -b`, `npm test`, `npm run lint` all pass.

## Review focus

1. A CPA question with "$5,000 and $6,000" must stay plain text (F3).
2. Bad LaTeX must show its source text, never crash the page (F3).
3. A figure with missing optional fields or a tiny/huge dimension must still draw inside its box (F4).
4. Switching license with the calculator open must switch its mode and clear it (F5).
5. A wrong answer key, or two options that both match the computed value, must fail validation (F7).

## Job 1: foundation

### F1 Research
Files: `docs/research/civil/{overview.md,topics.json,cstr.md,cmst.md,chge.md}`.
Produces `topics.json` = `{ "CSTR": [topic strings], "CMST": [...], "CHGE": [...], "weights": { "CSTR": { topic: items in the TOS } ... } }`, 8-15 topics per subject.

### F2 Track, gate, onboarding, migration
Files: as commit `b6a8402` plus `Signup.tsx`, `EditProfileDialog.tsx`, `TrackSetting.tsx`; migration `supabase/migrations/20261224000000_civil_track.sql`; subjects.json entries whose topics are filled from F1 at merge.
Produces `ALL_TRACKS.civil` (`calculator: 'scientific'`), `isEngineeringTrack(id)` in `src/shared/sync-keys.ts`. Tests: gated without the flag, hidden until all 3 quiz files exist, resolves with both.

### F3 Formulas
Files: `src/components/common/RichText.tsx` + test, and every component that shows question, option, explanation, flashcard, glossary or true/false text.
Produces `<RichText text math className? />` (inline `$...$`, display `$$...$$`, KaTeX imported dynamically) and `plainMath(text)` (readable plain text for aria labels, share text, Ody). Shows `<FigureView>` under the question text wherever `question.figure` exists.

### F4 Figures
Files: `src/components/figures/*`. Produces `<FigureView figure className? />`, `figureAlt(figure): string`, and `validateFigure(figure): string[]` in `src/lib/figures.ts`. All 10 types.

### F5 Scientific calculator
Files: `src/lib/sciCalculator.ts` + test, `src/components/calculator/*`.
Produces `evaluate(expr, { deg, ans })`; the panel shows by `useTrack().calculator`.

### F6 Landing page
Files: `src/pages/landing/CivilLanding.tsx`, `src/components/landing/civil/*`, `src/data/licenses.ts`, `src/shared/waitlist.ts`, waitlist form/validation, `src/pages/admin/Waitlist.tsx`, route in `src/App.tsx`.

### F7 Writer brief, validator, answer checker
Files: `docs/content/briefs/civil.md`, `scripts/validate-cert-content.py`, `scripts/check-civil-answers.py`, `scripts/tests/test_civil_answers.py`, `scripts/checks/civil/README.md`.
Each `problem` item `cstr-001` has `def cstr_001(): return <number>` in `scripts/checks/civil/<file stem>.py`, computed from the givens. The keyed option's number must be within 1% of it; no other option may be.

### F8 Mock boards (after F2)
Files: `src/lib/civilBoards.ts` + test, `src/data/mockBoards/civil/index.ts`, `src/pages/MockBoards.tsx`, `MockExam.tsx`, `Home.tsx`, `Sidebar.tsx`, `src/shared/sync-keys.ts` (key), slice validator and build script.
3 boards, weighted result, board 1 free.

## Job 2: pilot
30 items, 10 per subject, about 10 with figures, at `scripts/civil-pilot/<code>.json`. Reviewed in the app by the owner before Job 3.

## Job 3: practice bank (at most 10 writers), then fact-check
## Job 4: mock boards 1-3, one at a time
## Job 5: testers, fixes, flag on
