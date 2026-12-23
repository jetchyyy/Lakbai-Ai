# Custom Quizzes + Self-Built Study Plans

Date: 2026-12-23. Status: plan, not built.

## Goal

1. **Custom quiz**: the user picks how many questions and which topics (from one or more subjects), then takes it like a normal Quiz (score screen, mistakes, history, Ask Ody).
2. **My study plan**: the user picks a start date, an exam date, and the topics to cover. The app divides the topics across the days so everything is covered before the exam, with the final days kept for review. The user can move topics to other days.

Example: start Dec 24, 2026, exam Jan 17, 2027. That gives 24 study days before the exam. With 84 CPA topics, that's 3–4 topics a day for 21 days, then 3 review/mock days.

## Decisions (confirmed 2026-12-23)

| Question | Decision |
|---|---|
| Custom quiz access | Free + Pro. Free users still use up the daily free question limit (same as Quiz/Practice). |
| Self-built plan access | Free + Pro. The Ody AI plan stays Pro. |
| Daily split | The app splits topics evenly across the days, then the user can move topics between days. |
| Sync | The plan syncs to the account (new synced key). |

## What exists to build on

- `src/pages/Quiz.tsx`: builds a 10-question quiz from `?subject=&topic=&type=`. Only one subject and one topic, and the count is fixed at 10.
- `src/data/questionBank.ts` `getPool(...)`: subject/type/topic filter. `src/lib/topics.ts` `topicsFor(subject)`: syllabus topics come from `subjects.json` (5–14 per subject).
- `src/shared/odyChat.ts` `StudyPlan / StudyDay / StudyTask`: the plan shape. `src/lib/studyPlanStore.ts`: localStorage, done ticks, `useStudyPlan`.
- `src/pages/StudyPlan.tsx` + `components/studyPlan/StudyPlanCard.tsx`: shows the Ody plan (Pro).
- `src/shared/sync-keys.ts` `SYNCED_KEYS`: the Worker only accepts keys listed here.

## Part A: Custom quiz

### UX
New route `/quiz/custom` (builder). It's linked from Subjects, Home's quick actions and the study plan tasks.

1. **Subjects**: chips for the track's subjects (multi-select). Default: all.
2. **Topics**: grouped by subject, with checkboxes, and "All" / "None" per subject. Each topic shows how many questions it has, and topics with 0 are disabled.
3. **Number of questions**: 5 / 10 / 20 / 30 / 50 / 100, plus a custom number. The maximum is the number of questions available in the chosen topics, and the selector shows "N available".
4. **Options**: question type (existing `QuestionTypeFilter`) and an optional timer (existing timer presets).
5. **Start**: goes to `/quiz?custom=<encoded>` (or stores the config in sessionStorage under a short id) and runs the existing Quiz screen.

Free users see the existing `FreeQuestionsHint` ("N free questions left today"). The quiz runs until the limit is hit, then shows the usual upgrade modal. Nothing new is gated.

### Logic (`src/lib/customQuiz.ts`, pure + tested)
- `CustomQuizConfig { subjects: SubjectCode[]; topics: {subject, topic}[]; count: number; type: QuestionTypeFilter; timer?: number }`
- `encodeConfig/decodeConfig`: URL-safe, with validation (unknown subjects or topics are dropped, and the count is clamped to 1..100).
- `buildCustomQuiz(config, rng)`: pools the questions from each picked topic and **spreads them evenly across topics** (round-robin), so 20 questions over 4 topics gives about 5 each instead of whatever one shuffle happens to give. It includes SATA (the Quiz screen renders checkboxes), shuffles the choices, and returns at most `count`.
- Quiz history entry: `subjectId: 'custom'` with a label such as "Custom · FAR, TAX · 20 Qs", so Analytics and History don't break.

### Quiz.tsx changes
- If `custom` is in the URL, use `buildCustomQuiz` instead of the single-subject 10-question path.
- "Retry" rebuilds from the same config.

## Part B: My study plan

### Data
Extend the existing plan instead of making a second type:

```ts
interface StudyPlan {
  version: 1 | 2;
  source?: 'ody' | 'self';          // missing = 'ody' (old plans)
  startDate?: string;               // YYYY-MM-DD, v2
  examDate?: string;                // YYYY-MM-DD, v2 (exact date, not just month)
  ...existing fields
}
StudyTask gains kind 'topic': { kind: 'topic', subject, topic, count }  // study + practice one topic
```

- **One active plan at a time.** Making a self plan replaces an Ody plan (after a confirm), and the other way round.
- New synced key `cpa-study-plan` (plan + done ticks in one value) is added to `SYNCED_KEYS`. On first load, migrate the current device-only `lakbai-study-plan` into it. The value stays small: about 60 days × 3 tasks is only a few KB.
- Done ticks are keyed by a task id instead of the index, so moving a topic doesn't move its tick.

### Splitting (`src/shared/studyPlan.ts` → `buildSelfPlan`, pure + tested)
Inputs: `startDate`, `examDate`, chosen topics, options `{ restDays: weekday[] (default none), reviewDays: 0–7 (default 3, auto-shrinks for short plans), questionsPerTopic: 10 }`.

1. Study days = every date from `startDate` to the day before `examDate`, minus rest days.
2. The last `reviewDays` become review days: a mixed `mistakes` task + a `mock` task. The day before the exam is a light review.
3. The remaining days get the topics in order: **subject by subject, in syllabus order**, with an option to interleave subjects. The split is even: `ceil(topics / days)` per day, with the larger days placed first, so 40 topics over 38 days gives 2 topics on the first 2 days and 1 on each day after.
4. If there are more days than topics, the extra days become spaced review of earlier topics (flashcards for the topics finished 3 and 7 days before).
5. Each day also gets a short `flashcards` task for that day's topics.

### Validation, shown in the builder
- The exam date must be after the start date. The start date can't be before today (Manila). **Note: Dec 10, 2026 has already passed, so the builder defaults the start date to today.**
- 0 study days left after review days → shows an error.
- More than 6 topics a day → shows a warning ("That's 7 topics a day. Pick fewer topics, or start earlier") but still lets the user save.
- The builder shows a live summary: "24 days · 84 topics · about 4 topics a day · finishes Jan 14, review Jan 14–16".

### UX
- `/study-plan` with no plan shows two cards: **"Build my own plan"** (free) and **"Ask Ody for a plan"** (Pro, as today).
- `/study-plan/new` is a builder with 3 steps on one page:
  1. Dates: start (default today) and exam (a date picker; the track's next official exam date can be offered as a quick pick if we have it).
  2. Topics: same picker component as the custom quiz (shared `TopicPicker`). Default: all topics in the track.
  3. Preview: a day-by-day list, with a live summary on top, then Save.
- Plan view (existing page, extended):
  - Header: "Exam Jan 17 · 25 days left" countdown and overall % done.
  - **Today** card at the top. On the Home dashboard, `StudyPlanCard` shows today's topics.
  - Each topic task offers "Practice (10)", "Custom quiz", which opens `/quiz/custom` with that topic preselected, and "Flashcards". It gets ticked off automatically when a quiz or practice on that topic is finished, and can also be ticked by hand.
  - **Move topics**: each topic has a "Move to…" button (date menu) on mobile, and can be dragged on desktop.
  - **Behind schedule**: if past days have unticked topics, a banner offers "Spread missed topics over the remaining days", which re-runs the split for unfinished topics from today forward.
  - Edit dates / topics → rebuilds the plan, keeping ticks for topics already done.

## Slices (for Antigravity agents, ≤10, medium)

| # | Slice | Files | Depends on |
|---|---|---|---|
| 1 | `customQuiz.ts` config encode/decode + `buildCustomQuiz` + tests | `src/lib/customQuiz.ts(.test)` | none |
| 2 | Shared `TopicPicker` component (subjects → topics, counts, all/none) | `src/components/topics/TopicPicker.tsx` | none |
| 3 | `/quiz/custom` builder page + route + entry links (Subjects, Home) | `src/pages/CustomQuiz.tsx`, `App.tsx` | 1, 2 |
| 4 | Quiz.tsx runs custom configs; history label; retry | `src/pages/Quiz.tsx` | 1 |
| 5 | Plan v2 types, `topic` task, task ids, validation, migration, synced key | `shared/odyChat.ts`, `lib/studyPlanStore.ts`, `shared/sync-keys.ts` | none |
| 6 | `buildSelfPlan` splitter + reschedule-missed + tests | `src/shared/studyPlan.ts(.test)` | 5 |
| 7 | `/study-plan/new` builder page | `src/pages/StudyPlanBuilder.tsx`, `App.tsx` | 2, 5, 6 |
| 8 | Plan view: countdown, Today, move-to-day, behind banner, auto-tick from quiz/practice results, Home card | `StudyPlan.tsx`, `StudyPlanCard.tsx`, activity hook | 5, 6 |
| 9 | What's New entry + empty-state copy (English only) | `src/data/whatsNew.ts` | 3, 7 |

Order: 1, 2 and 5 in parallel → 3, 4 and 6 → 7 and 8 → 9. Each slice is committed and pushed to main on its own.

## Testing
- Unit: config round-trip and clamping, even spread across topics, split math (the Dec 24 → Jan 17 case, more days than topics, more topics than days, rest days, a 1-day plan), Manila date edges, migration of an old v1 plan, task-id ticks surviving a move.
- Manual: a free user hits the limit mid custom quiz, and a plan syncs across two devices.

## Out of scope (later)
- Ody adjusting a self-built plan ("make my plan easier").
- Push reminders for today's topics (the push infra exists, so this could be a follow-up).
- Choosing topics by weakness (Ody's plan already covers that).
