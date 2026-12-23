import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
} from 'lucide-react';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageWrapper } from '../components/layout/PageWrapper';
import {
  allTopics,
  TopicPicker,
  type TopicSelection,
} from '../components/topics/TopicPicker';
import { isTaskDone, loadStudyPlan, saveStudyPlan, todayManila } from '../lib/studyPlanStore';
import { useTrack } from '../lib/tracks';
import { cn } from '../lib/utils';
import type { StudyDay } from '../shared/odyChat';
import {
  buildSelfPlan,
  summarizeSelfPlan,
  type SelfPlanInput,
} from '../shared/studyPlan';

const WEEKDAYS = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
] as const;

const QUESTIONS_PER_TOPIC_OPTIONS = [5, 10, 15, 20] as const;
const PREVIEW_INITIAL_DAYS = 7;
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;

const dayListFormatter = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'UTC',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

const shortDateFormatter = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'UTC',
  month: 'short',
  day: 'numeric',
});

const dayOnlyFormatter = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'UTC',
  day: 'numeric',
});

function parseYmdUtc(ymd: string): Date | null {
  if (!YMD_RE.test(ymd)) return null;
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

function addDaysUtc(ymd: string, offset: number): string {
  const dt = parseYmdUtc(ymd);
  if (!dt) return ymd;
  dt.setUTCDate(dt.getUTCDate() + offset);
  return dt.toISOString().slice(0, 10);
}

function diffDaysUtc(fromYmd: string, toYmd: string): number | null {
  const from = parseYmdUtc(fromYmd);
  const to = parseYmdUtc(toYmd);
  if (!from || !to) return null;
  return Math.round((to.getTime() - from.getTime()) / 86_400_000);
}

function formatPreviewDay(ymd: string): string {
  const dt = parseYmdUtc(ymd);
  return dt ? dayListFormatter.format(dt) : ymd;
}

function formatShortDate(ymd: string): string {
  const dt = parseYmdUtc(ymd);
  return dt ? shortDateFormatter.format(dt) : ymd;
}

function formatReviewRange(startYmd: string, endYmd: string): string {
  const start = parseYmdUtc(startYmd);
  const end = parseYmdUtc(endYmd);
  if (!start || !end) return formatShortDate(startYmd);
  if (startYmd === endYmd) return shortDateFormatter.format(start);
  if (
    start.getUTCFullYear() === end.getUTCFullYear() &&
    start.getUTCMonth() === end.getUTCMonth()
  ) {
    return `${shortDateFormatter.format(start)}–${dayOnlyFormatter.format(end)}`;
  }
  return `${shortDateFormatter.format(start)}–${shortDateFormatter.format(end)}`;
}

function isReviewDay(day: StudyDay): boolean {
  return (
    day.tasks.length > 0 &&
    day.tasks.every((t) => t.kind === 'mistakes' || t.kind === 'mock')
  );
}

export const StudyPlanBuilder: React.FC = () => {
  const navigate = useNavigate();
  const track = useTrack();
  const today = useMemo(() => todayManila(), []);

  // "Edit plan" opens this page: start from the saved self plan's exam date and its unfinished topics.
  const existing = useMemo(() => {
    const plan = loadStudyPlan();
    if (!plan || plan.source !== 'self' || plan.track !== track.id || !plan.examDate || plan.examDate <= today) return null;
    const seen = new Set<string>();
    const topics: TopicSelection[] = [];
    plan.days.forEach((day) =>
      day.tasks.forEach((t, i) => {
        if (t.kind !== 'topic' || !t.subject || !t.topic || t.id?.startsWith('r-')) return;
        const key = `${t.subject}|${t.topic}`;
        if (seen.has(key) || isTaskDone(plan, day.date, i)) return;
        seen.add(key);
        topics.push({ subject: t.subject, topic: t.topic });
      }),
    );
    return { examDate: plan.examDate, topics };
  }, [today, track.id]);

  const [startDate, setStartDate] = useState<string>(today);
  const [examDate, setExamDate] = useState<string>(() => existing?.examDate ?? addDaysUtc(today, 30));
  const [selectedTopics, setSelectedTopics] = useState<TopicSelection[]>(() =>
    existing && existing.topics.length > 0 ? existing.topics : allTopics(track.subjects),
  );
  const [restDays, setRestDays] = useState<number[]>([]);
  const [reviewDays, setReviewDays] = useState<number>(3);
  const [questionsPerTopic, setQuestionsPerTopic] = useState<number>(10);
  const [interleave, setInterleave] = useState<boolean>(false);
  const [showAllDays, setShowAllDays] = useState<boolean>(false);
  const [confirmReplace, setConfirmReplace] = useState<boolean>(false);

  const minExamDate = useMemo(
    () => (parseYmdUtc(startDate) ? addDaysUtc(startDate, 1) : addDaysUtc(today, 1)),
    [startDate, today],
  );

  const daysUntilExam = useMemo(() => {
    const diff = diffDaysUtc(startDate, examDate);
    return diff !== null && diff > 0 ? diff : null;
  }, [startDate, examDate]);

  const planInput: SelfPlanInput = useMemo(
    () => ({
      track: track.id,
      startDate,
      examDate,
      topics: selectedTopics,
      restDays,
      reviewDays,
      questionsPerTopic,
      interleave,
    }),
    [
      track.id,
      startDate,
      examDate,
      selectedTopics,
      restDays,
      reviewDays,
      questionsPerTopic,
      interleave,
    ],
  );

  const summary = useMemo(
    () => summarizeSelfPlan(planInput, today),
    [planInput, today],
  );

  const previewPlan = useMemo(
    () => buildSelfPlan(planInput, today),
    [planInput, today],
  );

  const canSave = !summary.error && previewPlan !== null;

  const summaryLine = useMemo(() => {
    if (summary.error) return null;
    const parts: string[] = [
      `${summary.studyDays} study ${summary.studyDays === 1 ? 'day' : 'days'}`,
      `${summary.topics} ${summary.topics === 1 ? 'topic' : 'topics'}`,
    ];

    if (summary.topicDays > 0) {
      if (summary.minPerDay === summary.maxPerDay) {
        parts.push(
          `${summary.maxPerDay} ${summary.maxPerDay === 1 ? 'topic' : 'topics'} a day`,
        );
      } else {
        const approx = Math.max(
          1,
          Math.round(summary.topics / summary.topicDays),
        );
        parts.push(`about ${approx} ${approx === 1 ? 'topic' : 'topics'} a day`);
      }
    }

    if (summary.finishDate) {
      parts.push(`topics done by ${formatShortDate(summary.finishDate)}`);
    }

    if (summary.reviewDays > 0 && summary.reviewStart && previewPlan) {
      const reviewList = previewPlan.days.filter(isReviewDay);
      const lastReview =
        reviewList[reviewList.length - 1]?.date ?? summary.reviewStart;
      parts.push(`review ${formatReviewRange(summary.reviewStart, lastReview)}`);
    }

    return parts.join(' · ');
  }, [summary, previewPlan]);

  const toggleRestDay = (day: number) => {
    setConfirmReplace(false);
    setRestDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  const commitPlan = () => {
    const plan = buildSelfPlan(planInput, today);
    if (!plan) return;
    saveStudyPlan(plan);
    navigate('/study-plan');
  };

  const handleSaveClick = () => {
    if (!canSave) return;
    if (loadStudyPlan() !== null) {
      setConfirmReplace(true);
      return;
    }
    commitPlan();
  };

  const visibleDays = previewPlan
    ? showAllDays
      ? previewPlan.days
      : previewPlan.days.slice(0, PREVIEW_INITIAL_DAYS)
    : [];

  return (
    <PageWrapper>
      <Breadcrumb
        items={[
          { label: 'Study plan', to: '/study-plan' },
          { label: 'Build my own plan' },
        ]}
      />

      <div className="mx-auto w-full max-w-3xl space-y-6 pb-28 md:pb-8">
        <header className="space-y-1.5">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            Build my own study plan
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 md:text-sm">
            Pick your exam date and topics. We&apos;ll split them evenly across your
            study days with review time before the exam.
          </p>
        </header>

        {/* Section 1: Your dates */}
        <section aria-label="Your dates" className="space-y-2.5">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            Your dates
          </h2>
          <Card className="p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="plan-start-date"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Start date
                </label>
                <input
                  id="plan-start-date"
                  type="date"
                  min={today}
                  value={startDate}
                  onChange={(e) => {
                    setConfirmReplace(false);
                    setStartDate(e.target.value);
                  }}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="plan-exam-date"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Exam date
                </label>
                <input
                  id="plan-exam-date"
                  type="date"
                  min={minExamDate}
                  value={examDate}
                  onChange={(e) => {
                    setConfirmReplace(false);
                    setExamDate(e.target.value);
                  }}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            {daysUntilExam !== null && (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {daysUntilExam} {daysUntilExam === 1 ? 'day' : 'days'} until your exam
              </p>
            )}
          </Card>
        </section>

        {/* Section 2: Topics */}
        <section aria-label="Topics" className="space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            Topics
          </h2>
          <TopicPicker
            subjects={track.subjects}
            selected={selectedTopics}
            onChange={(next) => {
              setConfirmReplace(false);
              setSelectedTopics(next);
            }}
          />

          <Card className="p-4 sm:p-5 space-y-5">
            {/* Rest days */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Rest days
              </span>
              <div className="flex flex-wrap gap-1.5">
                {WEEKDAYS.map((day) => {
                  const active = restDays.includes(day.value);
                  return (
                    <button
                      key={day.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleRestDay(day.value)}
                      className={cn(
                        'min-h-[40px] min-w-[46px] rounded-xl border px-3 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                        active
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800',
                      )}
                    >
                      {day.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-4 dark:border-slate-800 sm:grid-cols-2">
              {/* Review days before exam */}
              <div className="space-y-2">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Review days before the exam
                </span>
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease review days"
                    disabled={reviewDays <= 0}
                    onClick={() => {
                      setConfirmReplace(false);
                      setReviewDays((d) => Math.max(0, d - 1));
                    }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Minus className="h-4 w-4" aria-hidden />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-[2.5rem] text-center text-sm font-bold tabular-nums text-slate-900 dark:text-slate-50"
                  >
                    {reviewDays}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase review days"
                    disabled={reviewDays >= 7}
                    onClick={() => {
                      setConfirmReplace(false);
                      setReviewDays((d) => Math.min(7, d + 1));
                    }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>

              {/* Questions per topic */}
              <div className="space-y-2">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Questions per topic
                </span>
                <div
                  role="radiogroup"
                  aria-label="Questions per topic"
                  className="flex flex-wrap gap-1.5"
                >
                  {QUESTIONS_PER_TOPIC_OPTIONS.map((opt) => {
                    const active = questionsPerTopic === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setConfirmReplace(false);
                          setQuestionsPerTopic(opt);
                        }}
                        className={cn(
                          'min-h-[40px] min-w-[44px] rounded-xl border px-3 text-xs font-bold tabular-nums transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                          active
                            ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-slate-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800',
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mix subjects each day */}
            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 select-none">
                <input
                  type="checkbox"
                  checked={interleave}
                  onChange={(e) => {
                    setConfirmReplace(false);
                    setInterleave(e.target.checked);
                  }}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-slate-900',
                    interleave
                      ? 'border-slate-900 bg-slate-900 dark:border-blue-500 dark:bg-blue-500'
                      : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900',
                  )}
                >
                  {interleave && (
                    <Check
                      className="h-3.5 w-3.5 text-white dark:text-slate-900"
                      strokeWidth={3}
                    />
                  )}
                </span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  Mix subjects each day
                </span>
              </label>
            </div>
          </Card>
        </section>

        {/* Section 3: Preview */}
        <section aria-label="Preview" className="space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            Preview
          </h2>

          <Card className="p-4 sm:p-5 space-y-4">
            {summary.error ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{summary.error}</span>
              </div>
            ) : (
              <>
                {summaryLine && (
                  <p className="text-sm font-semibold leading-relaxed text-slate-800 dark:text-slate-100 tabular-nums">
                    {summaryLine}
                  </p>
                )}

                {summary.warning && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs sm:text-sm font-medium text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300"
                  >
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden
                    />
                    <span>{summary.warning}</span>
                  </div>
                )}

                {previewPlan && previewPlan.days.length > 0 && (
                  <div className="space-y-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                      {visibleDays.map((day) => {
                        const review = isReviewDay(day);
                        const topicTasks = day.tasks.filter(
                          (t) => t.kind === 'topic',
                        );
                        const hasDaily = day.tasks.some(
                          (t) => t.kind === 'daily',
                        );

                        return (
                          <li
                            key={day.date}
                            className="flex flex-col gap-1.5 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
                          >
                            <span className="w-28 shrink-0 text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                              {formatPreviewDay(day.date)}
                            </span>
                            <div className="min-w-0 flex-1">
                              {review ? (
                                <span className="inline-flex items-center rounded-lg bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                                  Review + mock
                                </span>
                              ) : topicTasks.length > 0 ? (
                                <ul className="space-y-1">
                                  {topicTasks.map((task, idx) => (
                                    <li
                                      key={task.id ?? `${day.date}-${idx}`}
                                      className="flex items-baseline gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                                    >
                                      {task.subject && (
                                        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                          {task.subject}
                                        </span>
                                      )}
                                      <span className="break-words">
                                        {task.topic ?? 'Practice'}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              ) : hasDaily ? (
                                <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                  Daily challenge
                                </span>
                              ) : null}
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    {previewPlan.days.length > PREVIEW_INITIAL_DAYS && (
                      <button
                        type="button"
                        onClick={() => setShowAllDays((v) => !v)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400 dark:hover:bg-blue-950/40"
                      >
                        {showAllDays ? (
                          <>
                            Show fewer days
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
                          </>
                        ) : (
                          <>
                            Show all {previewPlan.days.length} days
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </Card>
        </section>

        {/* Desktop inline save footer */}
        <div className="hidden md:flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {confirmReplace ? (
            <>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                This replaces your current plan. Continue?
              </span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => setConfirmReplace(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  disabled={!canSave}
                  onClick={commitPlan}
                >
                  Confirm
                </Button>
              </div>
            </>
          ) : (
            <>
              <span className="text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                {summary.error
                  ? 'Fix the highlighted issue to save'
                  : `${summary.studyDays} study ${summary.studyDays === 1 ? 'day' : 'days'} · ${summary.topics} ${summary.topics === 1 ? 'topic' : 'topics'}`}
              </span>
              <Button
                type="button"
                variant="primary"
                size="md"
                disabled={!canSave}
                onClick={handleSaveClick}
              >
                Save plan
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Sticky bottom bar on mobile */}
      <div className="md:hidden sticky bottom-0 z-30 -mx-4 mt-auto border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        {confirmReplace ? (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
              This replaces your current plan. Continue?
            </p>
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setConfirmReplace(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={!canSave}
                onClick={commitPlan}
              >
                Confirm
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <span className="min-w-0 truncate text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
              {summary.error
                ? 'Fix issue to save'
                : `${summary.studyDays}d · ${summary.topics} topics`}
            </span>
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={!canSave}
              onClick={handleSaveClick}
              className="shrink-0"
            >
              Save plan
            </Button>
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export default StudyPlanBuilder;
