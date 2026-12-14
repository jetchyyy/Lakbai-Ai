import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Lock, Sparkles, Trash2 } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useSession } from '../lib/auth';
import { useIsPro } from '../lib/plan';
import { useStudyPlan } from '../lib/studyPlanStore';
import { odyActionHref, odyActionLabel, studyTaskAction, type StudyTask } from '../shared/odyChat';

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

function formatTaskText(task: StudyTask): string {
  const base = odyActionLabel(studyTaskAction(task));
  if (typeof task.count === 'number' && task.count > 0) {
    const unit = task.kind === 'flashcards' ? 'cards' : 'questions';
    return `${base} · ${task.count} ${unit}`;
  }
  return base;
}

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
        <div className="mx-auto w-full max-w-2xl py-6">
          <Card className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                <Sparkles className="h-4 w-4" aria-hidden />
              </span>
              <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                Get a study plan from Ody
              </h1>
              {showProBadge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <Lock className="h-3 w-3" aria-hidden /> Pro
                </span>
              )}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Ody builds a day-by-day plan around your weakest topics.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/ody?ask=plan"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 text-sm font-bold text-slate-900 transition-colors hover:bg-blue-400"
              >
                Ask Ody for a plan
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Back to home
              </Link>
            </div>
          </Card>
        </div>
      </PageWrapper>
    );
  }

  const pct = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <PageWrapper>
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
                Your study plan
              </h1>
              {plan.examMonth && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <CalendarDays className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden />
                  Exam: {formatExamMonth(plan.examMonth)}
                </span>
              )}
            </div>
            {plan.focus && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {plan.focus}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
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

        {/* Day-by-day sections */}
        <div className="space-y-4">
          {plan.days.map((day) => {
            const isToday = day.date === today;
            const isPast = day.date < today;
            return (
              <section
                key={day.date}
                aria-label={formatDayHeading(day.date)}
                className={isPast ? 'opacity-65 transition-opacity' : undefined}
              >
                <Card
                  borderType={isToday ? 'accent' : 'slate'}
                  className="p-5"
                >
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
                      {day.tasks.map((task, idx) => {
                        const done = isDone(day.date, idx);
                        const label = formatTaskText(task);
                        const href = odyActionHref(studyTaskAction(task));
                        return (
                          <li
                            key={idx}
                            className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                          >
                            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                              <input
                                type="checkbox"
                                checked={done}
                                onChange={() => toggleDone(day.date, idx)}
                                aria-label={`Mark "${label}" on ${day.date} as ${done ? 'not done' : 'done'}`}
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
                      })}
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
