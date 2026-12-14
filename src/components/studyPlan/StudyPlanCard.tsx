import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, CheckCircle2, Lock, Sparkles } from 'lucide-react';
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

export const StudyPlanCard: React.FC = () => {
  const { session } = useSession();
  const isPro = useIsPro();
  const { plan, progress, today, isDone, toggleDone } = useStudyPlan();

  if (!session?.features.odyChat) return null;

  const showProBadge = !isPro && session.role !== 'admin';

  if (!plan) {
    return (
      <Card className="mb-8 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                <Sparkles className="h-4 w-4" aria-hidden />
              </span>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                Get a study plan from Ody
              </h2>
              {showProBadge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <Lock className="h-3 w-3" aria-hidden /> Pro
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Ody builds a day-by-day plan around your weakest topics.
            </p>
          </div>
          <Link
            to="/ody?ask=plan"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-500 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-400"
          >
            Ask Ody
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </Card>
    );
  }

  const lastDate = plan.days.length > 0 ? plan.days[plan.days.length - 1].date : null;
  const isFinished = lastDate !== null && today > lastDate;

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
                Your plan finished. Ask Ody for a new one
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
            to="/ody?ask=plan"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-500 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-400"
          >
            Ask Ody for a new one
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </Card>
    );
  }

  const todayEntry = dayFor(plan, today);
  const todayTasks = todayEntry?.tasks ?? [];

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
