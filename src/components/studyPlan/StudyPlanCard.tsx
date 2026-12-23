import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CalendarDays,
  CheckCircle2,
  Lock,
  SlidersHorizontal,
} from 'lucide-react';
import { useSession } from '../../lib/auth';
import { useIsPro } from '../../lib/plan';
import { dayFor, useStudyPlan } from '../../lib/studyPlanStore';
import { odyActionHref, odyActionLabel, studyTaskAction, type StudyTask } from '../../shared/odyChat';
import { Card } from '../common/Card';

function formatTaskText(task: StudyTask): string {
  const base = odyActionLabel(studyTaskAction(task));
  if (typeof task.count === 'number' && task.count > 0) {
    const unit = task.kind === 'flashcards' ? 'cards' : 'questions';
    return `${base} · ${task.count} ${unit}`;
  }
  return base;
}

function diffDaysUtc(fromYmd: string, toYmd: string): number {
  const [fy, fm, fd] = fromYmd.split('-').map(Number);
  const [ty, tm, td] = toYmd.split('-').map(Number);
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000);
}

export const StudyPlanCard: React.FC = () => {
  const { session } = useSession();
  const isPro = useIsPro();
  const { plan, progress, today, isDone, toggleDone } = useStudyPlan();

  if (!session?.features.odyChat) return null;

  const showProBadge = !isPro && session.role !== 'admin';

  if (!plan) {
    return (
      <Card className="mb-8 p-5">
        <div className="flex flex-col gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                <CalendarDays className="h-4 w-4" aria-hidden />
              </span>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                Create a study plan
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Build your own day-by-day schedule for free, or let Ody build one around your weakest topics.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/study-plan/new"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-teal-500 px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-teal-400"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden />
              Build my own
            </Link>
            <Link
              to="/ody?ask=plan"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-blue-500 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-400"
            >
              <Bot className="h-3.5 w-3.5" aria-hidden />
              Ask Ody
              {showProBadge && (
                <span className="ml-0.5 inline-flex items-center gap-0.5 rounded-full bg-slate-900/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-900">
                  <Lock className="h-2.5 w-2.5" aria-hidden /> Pro
                </span>
              )}
            </Link>
          </div>
        </div>
      </Card>
    );
  }

  const lastDate = plan.days.length > 0 ? plan.days[plan.days.length - 1].date : null;
  const isFinished = lastDate !== null && today > lastDate;
  const isSelfPlan = plan.source === 'self';

  if (isFinished) {
    return (
      <Card className="mb-8 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-green-950/40 dark:text-green-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden />
              </span>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                {isSelfPlan
                  ? 'Your study plan finished'
                  : 'Your plan finished. Ask Ody for a new one'}
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {progress.done} of {progress.total} done ·{' '}
              <Link
                to="/study-plan"
                className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                See full plan
              </Link>
            </p>
          </div>
          <Link
            to={isSelfPlan ? '/study-plan/new' : '/ody?ask=plan'}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-500 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-400"
          >
            {isSelfPlan ? 'Build a new plan' : 'Ask Ody for a new one'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </Card>
    );
  }

  const todayEntry = dayFor(plan, today);
  const todayTasks = todayEntry?.tasks ?? [];

  if (isSelfPlan) {
    const daysLeft = plan.examDate ? diffDaysUtc(today, plan.examDate) : null;
    const topicNames = todayTasks
      .filter((t) => t.kind === 'topic')
      .map((t) => (t.subject && t.topic ? `${t.subject}: ${t.topic}` : (t.topic ?? t.subject ?? 'Topic')));
    const visibleTopics = topicNames.slice(0, 3);
    const extraCount = topicNames.length - visibleTopics.length;

    return (
      <Card className="mb-8 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
                <CalendarDays className="h-4 w-4" aria-hidden />
              </span>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                Today&apos;s plan
              </h2>
              {daysLeft !== null && daysLeft >= 0 && (
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">
                  {daysLeft === 0
                    ? 'Exam today!'
                    : daysLeft === 1
                      ? 'Exam in 1 day'
                      : `Exam in ${daysLeft} days`}
                </span>
              )}
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {progress.done} of {progress.total} done
              </span>
            </div>
          </div>
          <Link
            to="/study-plan"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            See full plan
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>

        {visibleTopics.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {visibleTopics.map((name, i) => (
              <Link
                key={i}
                to="/study-plan"
                className="inline-flex max-w-full items-center truncate rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                {name}
              </Link>
            ))}
            {extraCount > 0 && (
              <Link
                to="/study-plan"
                className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              >
                +{extraCount} more
              </Link>
            )}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            {todayTasks.length > 0
              ? 'Review day — open your plan to see today’s tasks.'
              : 'No topics scheduled for today.'}
          </p>
        )}
      </Card>
    );
  }

  return (
    <Card className="mb-8 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
              <CalendarDays className="h-4 w-4" aria-hidden />
            </span>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
              Today&apos;s plan
            </h2>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {progress.done} of {progress.total} done
            </span>
          </div>
          {plan.focus && (
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{plan.focus}</p>
          )}
        </div>
        <Link
          to="/study-plan"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          See full plan
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>

      {todayTasks.length > 0 ? (
        <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {todayTasks.map((task, idx) => {
            const done = isDone(today, idx);
            const label = formatTaskText(task);
            const href = odyActionHref(studyTaskAction(task));
            return (
              <li key={idx} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleDone(today, idx)}
                    aria-label={`Mark "${label}" as ${done ? 'not done' : 'done'}`}
                    className="h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800"
                  />
                  <span
                    className={
                      done
                        ? 'truncate text-sm text-slate-400 line-through dark:text-slate-500'
                        : 'truncate text-sm font-medium text-slate-800 dark:text-slate-100'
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
                  Start
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          No tasks scheduled for today. Check your upcoming days in the full plan.
        </p>
      )}
    </Card>
  );
};

export default StudyPlanCard;
