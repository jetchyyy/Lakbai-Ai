import { dateKey } from '../game/random';
import type { DailyActivity, QuizSession, SubjectCode } from '../types';

const DAY = 86_400_000;
const parse = (key: string) => new Date(`${key}T00:00:00`);

/** Monday of the week that `d` falls in, as YYYY-MM-DD. */
export function weekStart(d: Date): string {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return dateKey(x);
}

export interface WeekTotal {
  /** Monday, YYYY-MM-DD */
  start: string;
  questions: number;
  minutes: number;
  activeDays: number;
}

/** The last `weeks` weeks (Monday to Sunday), oldest first; the last one is this week. */
export function weeklyTotals(activity: DailyActivity[], today = new Date(), weeks = 12): WeekTotal[] {
  const thisWeek = parse(weekStart(today));
  const out: WeekTotal[] = Array.from({ length: weeks }, (_, i) => {
    const d = new Date(thisWeek.getTime());
    d.setDate(d.getDate() - 7 * (weeks - 1 - i));
    return { start: dateKey(d), questions: 0, minutes: 0, activeDays: 0 };
  });
  const index = new Map(out.map((w, i) => [w.start, i]));
  for (const a of Array.isArray(activity) ? activity : []) {
    if (!a?.date) continue;
    const i = index.get(weekStart(parse(a.date)));
    if (i === undefined) continue;
    const q = Number(a.questionsSolved) || 0;
    const m = Number(a.minutes) || 0;
    out[i].questions += q;
    out[i].minutes += m;
    if (q > 0 || m > 0) out[i].activeDays += 1;
  }
  return out;
}

/** Every day of `today`'s month and whether the user studied that day. */
export function monthDays(activity: DailyActivity[], today = new Date()): { date: string; day: number; active: boolean; future: boolean }[] {
  const active = new Set(
    (Array.isArray(activity) ? activity : [])
      .filter((a) => (Number(a?.questionsSolved) || 0) > 0 || (Number(a?.minutes) || 0) > 0)
      .map((a) => a.date),
  );
  const y = today.getFullYear();
  const m = today.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  const todayKey = dateKey(today);
  return Array.from({ length: days }, (_, i) => {
    const key = dateKey(new Date(y, m, i + 1));
    return { date: key, day: i + 1, active: active.has(key), future: key > todayKey };
  });
}

export interface ActivityItem {
  id: string;
  subject: SubjectCode | null;
  label?: string;
  isMock: boolean;
  correct: number;
  total: number;
  seconds: number;
  timestamp: number;
}

/** Finished quizzes and mock exams for this license, newest first. */
export function activityItems(history: QuizSession[], subjects: readonly SubjectCode[], limit = 50): ActivityItem[] {
  const allowed = new Set<string>(subjects);
  const items: ActivityItem[] = [];
  for (const s of Array.isArray(history) ? history : []) {
    if (!s || !Array.isArray(s.questions) || s.questions.length === 0) continue;
    // Mock exams are saved as MOCK_EXAM; read the subject from the question ids instead.
    const codes = new Set(s.questions.map((q) => subjectFromId(q?.id)));
    const named = String(s.subjectId).toUpperCase();
    const code: SubjectCode | null = allowed.has(named) ? (named as SubjectCode) : codes.size === 1 ? [...codes][0] : null;
    if (![...codes].some((c) => c && allowed.has(c)) && !(code && allowed.has(code))) continue;
    const label = s.label ?? (named === 'CUSTOM' ? 'Custom quiz' : undefined);
    items.push({
      id: s.id,
      subject: code,
      ...(label ? { label } : {}),
      isMock: Boolean(s.isMock),
      correct: Number(s.score) || 0,
      total: s.questions.length,
      seconds: Number(s.timeSpent) || 0,
      timestamp: Number(s.timestamp) || 0,
    });
  }
  return items.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
}

/** Question ids start with the subject code, e.g. "far-012" (same rule as subjectOf in the question bank). */
function subjectFromId(id: unknown): SubjectCode | null {
  return typeof id === 'string' && id.includes('-') ? (id.split('-')[0].toUpperCase() as SubjectCode) : null;
}

/** "Today", "Yesterday", or a short date. */
export function relativeDay(ts: number, now = Date.now()): string {
  const days = Math.round((parse(dateKey(new Date(now))).getTime() - parse(dateKey(new Date(ts))).getTime()) / DAY);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return new Date(ts).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: days > 300 ? 'numeric' : undefined });
}
