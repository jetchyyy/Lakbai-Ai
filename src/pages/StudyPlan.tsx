import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarDays,
  Lock,
  Pencil,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useSession } from '../lib/auth';
import { encodeConfig } from '../lib/customQuiz';
import { useIsPro } from '../lib/plan';
import {
  dayFor,
  loadDoneKeys,
  moveTaskToDay,
  saveStudyPlan,
  taskKey,
  useStudyPlan,
} from '../lib/studyPlanStore';
import { odyActionHref, odyActionLabel, studyTaskAction, type StudyTask } from '../shared/odyChat';
import { rescheduleMissed } from '../shared/studyPlan';

const EXAM_MONTH_RE = /^(\d{4})-(\d{2})$/;

function formatExamMonth(examMonth: string): string {
  const match = EXAM_MONTH_RE.exec(examMonth);
  if (!match) return examMonth;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return examMonth;
  const dt = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function formatShortDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function formatDayHeading(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function diffDaysUtc(fromYmd: string, toYmd: string): number {
  const [fy, fm, fd] = fromYmd.split('-').map(Number);
  const [ty, tm, td] = toYmd.split('-').map(Number);
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000);
}

function formatTaskText(task: StudyTask): string {
  const base = odyActionLabel(studyTaskAction(task));
  if (typeof task.count === 'number' && task.count > 0) {
    const unit = task.kind === 'flashcards' ? 'cards' : 'questions';
    return `${base} · ${task.count} ${unit}`;
  }
  return base;
}

function topicPracticeHref(task: StudyTask): string {
  if (!task.subject) return '/practice';
  const params = new URLSearchParams({ subject: task.subject.toLowerCase() });
  if (task.topic) params.set('topic', task.topic);
  return `/practice?${params.toString()}`;
}

function topicQuizHref(task: StudyTask): string {
  if (!task.subject) return '/quiz/custom';
  const count = typeof task.count === 'number' && task.count > 0 ? task.count : 10;
  const encoded = encodeConfig({
    subjects: [task.subject],
    topics: task.topic ? [{ subject: task.subject, topic: task.topic }] : [],
    count,
    type: 'all',
  });
  return `/quiz?custom=${encoded}`;
}

interface TaskRowProps {
  date: string;
  task: StudyTask;
  done: boolean;
  onToggle: () => void;
  moveDates?: string[];
  onMove?: (targetDate: string) => void;
}

const TaskRow: React.FC<TaskRowProps> = ({
  date,
  task,
  done,
  onToggle,
  moveDates,
  onMove,
}) => {
  if (task.kind === 'topic' && task.subject) {
    const count = typeof task.count === 'number' && task.count > 0 ? task.count : 10;
    const topicTitle = task.topic ?? task.subject;
    const flashcardsHref = odyActionHref({ type: 'flashcards', subject: task.subject });

    return (
      <li className="flex flex-col gap-2.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={done}
            onChange={onToggle}
            aria-label={`Mark "${task.subject} ${topicTitle}" on ${date} as ${done ? 'not done' : 'done'}`}
            className="h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800"
          />
          <span className="inline-flex shrink-0 items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {task.subject}
          </span>
          <span
            className={
              done
                ? 'truncate text-sm text-slate-400 line-through dark:text-slate-500'
                : 'truncate text-sm font-medium text-slate-800 dark:text-slate-100'
            }
          >
            {topicTitle}
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-1.5 pl-7 sm:shrink-0 sm:pl-0">
          <Link
            to={topicPracticeHref(task)}
            className="inline-flex items-center rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/60"
          >
            Practice {count}
          </Link>
          <Link
            to={topicQuizHref(task)}
            className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Quiz
          </Link>
          <Link
            to={flashcardsHref}
            className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Flashcards
          </Link>
          {onMove && moveDates && moveDates.length > 0 && (
            <select
              aria-label={`Move ${topicTitle} to another day`}
              value=""
              onChange={(e) => {
                if (e.target.value) onMove(e.target.value);
              }}
              className="h-7 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              <option value="" disabled>
                Move to…
              </option>
              {moveDates.map((d) => (
                <option key={d} value={d}>
                  {formatShortDate(d)}
                </option>
              ))}
            </select>
          )}
        </div>
      </li>
    );
  }

  const label = formatTaskText(task);
  const href = odyActionHref(studyTaskAction(task));
  return (
    <li className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={done}
          onChange={onToggle}
          aria-label={`Mark "${label}" on ${date} as ${done ? 'not done' : 'done'}`}
          className="h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800"
        />
        <span
          className={
            done
              ? 'text-sm text-slate-400 line-through dark:text-slate-500'
              : 'text-sm font-medium text-slate-800 dark:text-slate-100'
          }
        >
          {label}
        </span>
      </label>
      <Link
        to={href}
        aria-label={`Open ${label}`}
        className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/40"
      >
        Open
        <ArrowRight className="h-3 w-3" aria-hidden />
      </Link>
    </li>
  );
};

export const StudyPlan: React.FC = () => {
  const { session } = useSession();
  const isPro = useIsPro();
  const { plan, progress, today, isDone, toggleDone, clear } = useStudyPlan();
  const [confirmClear, setConfirmClear] = useState(false);

  if (!session?.features.odyChat) {
    return (
      <PageWrapper>
        <div className="mx-auto w-full max-w-2xl py-8">
          <Card className="p-6 text-center">
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              Study plan not available
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Study plans are not available for your account right now.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-xl bg-slate-100 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Back to home
            </Link>
          </Card>
        </div>
      </PageWrapper>
    );
  }

  const showProBadge = !isPro && session.role !== 'admin';

  if (!plan) {
    return (
      <PageWrapper>
        <div className="mx-auto w-full max-w-3xl space-y-6 py-6">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              Study plan
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Choose how you want to organize your exam prep.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card className="flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
                    <SlidersHorizontal className="h-4 w-4" aria-hidden />
                  </span>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    Build my own plan
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Pick your exam date and topics. We&apos;ll divide them across the days.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/study-plan/new"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 text-sm font-bold text-slate-950 transition-colors hover:bg-teal-400 sm:w-auto"
                >
                  Build my own plan
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Card>

            <Card className="flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                    <Bot className="h-4 w-4" aria-hidden />
                  </span>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    Ask Ody for a plan
                  </h2>
                  {showProBadge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      <Lock className="h-3 w-3" aria-hidden /> Pro
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Ody builds a day-by-day plan around your weakest topics.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/ody?ask=plan"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 text-sm font-bold text-slate-900 transition-colors hover:bg-blue-400 sm:w-auto"
                >
                  Ask Ody for a plan
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Card>
          </div>

          <div>
            <Link
              to="/"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to home
            </Link>
          </div>
        </div>
      </PageWrapper>
    );
  }

  const isSelfPlan = plan.source === 'self';
  const daysLeft = isSelfPlan && plan.examDate ? diffDaysUtc(today, plan.examDate) : null;
  const examPassed = daysLeft !== null && daysLeft < 0;

  const pct = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;
  const todayEntry = dayFor(plan, today);
  const remainingDates = plan.days.map((d) => d.date).filter((d) => d >= today);
  const doneKeys = loadDoneKeys();

  let missedCount = 0;
  for (const day of plan.days) {
    if (day.date >= today) continue;
    for (let i = 0; i < day.tasks.length; i += 1) {
      const t = day.tasks[i];
      const isReview = t.id?.startsWith('r-') ?? false;
      if (t.kind === 'topic' && !isReview && !doneKeys.has(taskKey(plan, day.date, i))) {
        missedCount += 1;
      }
    }
  }

  const handleMoveTask = (fromDate: string, taskIndex: number, targetDate: string) => {
    const updated = moveTaskToDay(plan, fromDate, taskIndex, targetDate);
    saveStudyPlan(updated);
  };

  const handleRescheduleMissed = () => {
    const updated = rescheduleMissed(plan, doneKeys, today, taskKey);
    saveStudyPlan(updated);
  };

  return (
    <PageWrapper>
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
                Your study plan
              </h1>
              {isSelfPlan && plan.examDate && daysLeft !== null && !examPassed ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <CalendarDays className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden />
                  Exam {formatShortDate(plan.examDate)} ·{' '}
                  {daysLeft === 0
                    ? 'Exam day!'
                    : daysLeft === 1
                      ? '1 day left'
                      : `${daysLeft} days left`}
                </span>
              ) : (
                !isSelfPlan &&
                plan.examMonth && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <CalendarDays className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden />
                    Exam: {formatExamMonth(plan.examMonth)}
                  </span>
                )
              )}
            </div>
            {examPassed && (
              <p className="mt-2 text-sm font-medium text-amber-700 dark:text-amber-400">
                Your exam date has passed.{' '}
                <Link to="/study-plan/new" className="font-semibold underline hover:no-underline">
                  Build a new plan
                </Link>
              </p>
            )}
            {plan.focus && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {plan.focus}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {isSelfPlan && (
              <Link
                to="/study-plan/new"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-teal-500 px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-teal-400"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden />
                Edit plan
              </Link>
            )}

            <Link
              to="/ody?ask=plan"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-blue-500 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-400"
            >
              Ask Ody for a new plan
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>

            {confirmClear ? (
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    clear();
                    setConfirmClear(false);
                  }}
                >
                  Confirm clear
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setConfirmClear(false)}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setConfirmClear(true)}
                aria-label="Clear plan"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                Clear plan
              </Button>
            )}
          </div>
        </div>

        {/* Behind-schedule banner */}
        {missedCount > 0 && remainingDates.length > 0 && (
          <Card className="border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden
                />
                <p className="text-sm font-medium text-amber-900 dark:text-amber-200">
                  You have {missedCount} unfinished {missedCount === 1 ? 'topic' : 'topics'} from
                  earlier days.
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleRescheduleMissed}
                className="shrink-0"
              >
                Spread them over the remaining days
              </Button>
            </div>
          </Card>
        )}

        {/* Overall progress */}
        <Card className="p-5">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              Overall progress
            </span>
            <span className="font-semibold tabular-nums text-slate-600 dark:text-slate-300">
              {progress.done} of {progress.total} done ({pct}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Study plan progress"
            aria-valuenow={progress.done}
            aria-valuemin={0}
            aria-valuemax={progress.total}
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-blue-500 transition-[width] duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </Card>

        {/* Today card */}
        {todayEntry && (
          <section aria-label="Today">
            <Card borderType="accent" className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                  Today · {formatShortDate(today)}
                </h2>
                <span className="rounded-full bg-blue-500 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-900">
                  Today
                </span>
              </div>

              {todayEntry.tasks.length > 0 ? (
                <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                  {todayEntry.tasks.map((task, idx) => (
                    <TaskRow
                      key={task.id ?? `today-${idx}`}
                      date={today}
                      task={task}
                      done={isDone(today, idx)}
                      onToggle={() => toggleDone(today, idx)}
                    />
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Rest day — no tasks scheduled for today.
                </p>
              )}
            </Card>
          </section>
        )}

        {/* Day-by-day sections */}
        <div className="space-y-4">
          {plan.days.map((day) => {
            const isToday = day.date === today;
            const isPast = day.date < today;
            const moveOptions = remainingDates.filter((d) => d !== day.date);
            return (
              <section
                key={day.date}
                aria-label={formatDayHeading(day.date)}
                className={isPast ? 'opacity-65 transition-opacity' : undefined}
              >
                <Card borderType={isToday ? 'accent' : 'slate'} className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                      {formatDayHeading(day.date)}
                    </h2>
                    {isToday && (
                      <span className="rounded-full bg-blue-500 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-900">
                        Today
                      </span>
                    )}
                  </div>

                  {day.tasks.length > 0 ? (
                    <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                      {day.tasks.map((task, idx) => (
                        <TaskRow
                          key={task.id ?? `${day.date}-${idx}`}
                          date={day.date}
                          task={task}
                          done={isDone(day.date, idx)}
                          onToggle={() => toggleDone(day.date, idx)}
                          moveDates={moveOptions}
                          onMove={(targetDate) => handleMoveTask(day.date, idx, targetDate)}
                        />
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Rest day — no tasks scheduled.
                    </p>
                  )}
                </Card>
              </section>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
};

export default StudyPlan;
