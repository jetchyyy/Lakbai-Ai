import { useEffect, useState, useSyncExternalStore } from 'react';
import { ACTIVITY_KEY, todayActivity } from './activity';
import { DEFAULT_DAILY_QUESTIONS, useProfile } from './profile';
import { STUDY_TIME_GOAL_MINUTES } from '../game/coins';

export interface DailyGoal {
  questions: number;
  questionGoal: number;
  minutes: number;
  minuteGoal: number;
  questionsDone: boolean;
  timeDone: boolean;
}

/** Today's progress against the daily goals. */
export function goalStatus(today: { minutes: number; questionsSolved: number }, questionGoal: number): DailyGoal {
  const goal = Math.max(1, questionGoal || DEFAULT_DAILY_QUESTIONS);
  return {
    questions: today.questionsSolved,
    questionGoal: goal,
    minutes: today.minutes,
    minuteGoal: STUDY_TIME_GOAL_MINUTES,
    questionsDone: today.questionsSolved >= goal,
    timeDone: today.minutes >= STUDY_TIME_GOAL_MINUTES,
  };
}

/** Live daily-goal progress; updates whenever a study session is recorded. */
export function useDailyGoal(): DailyGoal {
  const { profile } = useProfile();
  const [today, setToday] = useState(() => todayActivity());
  useEffect(() => {
    const on = (e: Event) => {
      if ((e as CustomEvent<{ key?: string }>).detail?.key === ACTIVITY_KEY) setToday(todayActivity());
    };
    window.addEventListener('local-storage-sync', on);
    // also catch a new day while the app stays open
    const t = window.setInterval(() => setToday(todayActivity()), 60_000);
    return () => {
      window.removeEventListener('local-storage-sync', on);
      window.clearInterval(t);
    };
  }, []);
  return goalStatus(today, profile?.dailyQuestions ?? DEFAULT_DAILY_QUESTIONS);
}

// ---------------------------------------------------------------------------
// "Leave before your daily goal?" confirmation, shared by log out and the back button.
// ---------------------------------------------------------------------------

let pendingLeave: (() => void) | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export function useLeavePrompt(): (() => void) | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => pendingLeave,
    () => pendingLeave,
  );
}

/** Asks first when today's question goal isn't met; otherwise leaves right away. */
export function requestLeave(leave: () => void, goalMet: boolean): void {
  if (goalMet) {
    leave();
    return;
  }
  pendingLeave = leave;
  notify();
}

export function resolveLeave(confirmed: boolean): void {
  const leave = pendingLeave;
  pendingLeave = null;
  notify();
  if (confirmed) leave?.();
}

let unloadAllowed = false;
/** Call right before the app itself navigates away (checkout, reload) so the browser doesn't ask "Leave site?". */
export function allowUnload(): void {
  unloadAllowed = true;
}
export const isUnloadAllowed = () => unloadAllowed;
