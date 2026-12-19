import { dateKey } from '../game/random';
import type { DailyActivity } from '../types';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export interface WrappedStats {
  year: number;
  /** Questions answered this year. */
  questions: number;
  /** Questions per month, January first. */
  months: number[];
  bestMonth: string | null;
  bestDay: string | null;
  activeDays: number;
  /** Longest run of study days in a row this year. */
  longestStreak: number;
  /** Studied on each of the last 7 days, oldest first. */
  lastWeek: boolean[];
  /** Share of answered questions per subject, biggest first (top 5). */
  subjects: { code: string; name: string; share: number }[];
  /** One column per week of the year (Sunday first), values 0-4 for how much was studied. */
  heatmap: number[][];
}

const studied = (a: DailyActivity | undefined) => Boolean(a && ((Number(a.questionsSolved) || 0) > 0 || (Number(a.minutes) || 0) > 0));

export function wrappedStats(
  activity: DailyActivity[],
  subjectAnswers: { code: string; name: string; answered: number }[],
  today = new Date(),
): WrappedStats {
  const year = today.getFullYear();
  const byDate = new Map<string, DailyActivity>();
  for (const a of Array.isArray(activity) ? activity : []) if (a?.date) byDate.set(a.date, a);

  const months = Array<number>(12).fill(0);
  const weekdays = Array<number>(7).fill(0);
  let questions = 0;
  let activeDays = 0;
  let run = 0;
  let longestStreak = 0;
  const qs = (a?: DailyActivity) => Number(a?.questionsSolved) || 0;

  const todayKey = dateKey(today);
  const days: { key: string; date: Date }[] = [];
  for (let d = new Date(year, 0, 1); d.getFullYear() === year; d.setDate(d.getDate() + 1)) {
    days.push({ key: dateKey(d), date: new Date(d) });
  }
  for (const { key, date } of days) {
    if (key > todayKey) break;
    const a = byDate.get(key);
    if (studied(a)) {
      activeDays += 1;
      run += 1;
      longestStreak = Math.max(longestStreak, run);
    } else {
      run = 0;
    }
    months[date.getMonth()] += qs(a);
    weekdays[date.getDay()] += qs(a);
    questions += qs(a);
  }

  const argmax = (xs: number[]) => (Math.max(...xs) > 0 ? xs.indexOf(Math.max(...xs)) : -1);
  const m = argmax(months);
  const w = argmax(weekdays);

  const lastWeek = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (6 - i));
    return studied(byDate.get(dateKey(d)));
  });

  const total = subjectAnswers.reduce((n, s) => n + Math.max(0, s.answered), 0);
  const subjects = total
    ? subjectAnswers
        .filter((s) => s.answered > 0)
        .map((s) => ({ code: s.code, name: s.name, share: s.answered / total }))
        .sort((a, b) => b.share - a.share)
        .slice(0, 5)
    : [];

  // Levels from the busiest day this year, so light and heavy reviewers both get a readable grid.
  const peak = Math.max(1, ...days.map(({ key }) => qs(byDate.get(key))));
  const lead = days[0].date.getDay();
  const cells = [...Array<number | null>(lead).fill(null), ...days.map(({ key }) => {
    if (key > todayKey) return null;
    const a = byDate.get(key);
    if (!studied(a)) return 0;
    const r = qs(a) / peak;
    return r > 0.75 ? 4 : r > 0.5 ? 3 : r > 0.25 ? 2 : 1;
  })];
  const heatmap: number[][] = [];
  for (let i = 0; i < cells.length; i += 7) heatmap.push(cells.slice(i, i + 7).map((v) => (v === null ? -1 : v)));

  return {
    year,
    questions,
    months,
    bestMonth: m >= 0 ? MONTHS[m] : null,
    bestDay: w >= 0 ? WEEKDAYS[w] : null,
    activeDays,
    longestStreak,
    lastWeek,
    subjects,
    heatmap,
  };
}
