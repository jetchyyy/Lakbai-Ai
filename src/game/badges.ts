import { SUBJECT_CODES } from '../types';
import { isNursingTrack, isTeachingTrack, type TrackId } from '../shared/sync-keys';
import { trackOf } from '../lib/tracks';
import type { GameEvent } from './missions';
import { trackBadges, trackXp, type GameProgress } from './progress';
import { RANKS } from './xp';

export interface Badge {
  id: string;
  name: string;
  description: string;
  /** lucide-react icon name */
  icon: string;
}

export const BADGES: Badge[] = [
  { id: 'first_run', name: 'First Run', description: 'Finish your first Quick Run', icon: 'Zap' },
  { id: 'flawless_run', name: 'Flawless', description: 'Get every answer right in a run of 5 or more', icon: 'BadgeCheck' },
  { id: 'streak_7', name: 'One-Week Streak', description: 'Study 7 days in a row', icon: 'Flame' },
  { id: 'streak_30', name: 'One-Month Streak', description: 'Study 30 days in a row', icon: 'Flame' },
  { id: 'first_crossword', name: 'Wordsmith', description: 'Finish your first crossword', icon: 'PenLine' },
  { id: 'crossword_no_hints', name: 'No Hints Needed', description: 'Finish a crossword without hints', icon: 'Brain' },
  { id: 'snl_win', name: 'Top of the Board', description: 'Win a game of Snakes & Ladders', icon: 'Dices' },
  { id: 'lightning_20', name: 'Lightning Fast', description: 'Score 20 or more in Lightning', icon: 'Timer' },
  ...SUBJECT_CODES.map((s) => ({
    id: `subject_80_${s}`,
    name: `${s} 80%`,
    description: `Reach 80% accuracy over 20+ ${s} answers`,
    icon: 'Target',
  })),
  ...RANKS.slice(1).map((r) => ({ id: `rank_${r.id}`, name: r.name, description: `Reach the ${r.name} rank`, icon: 'Award' })),
];

/** Ids of badges whose conditions are met but which are not yet earned on this track. */
export function evaluateBadges(
  p: GameProgress,
  ctx: { streak: number; track?: TrackId; event?: GameEvent },
): string[] {
  const earned: string[] = [];
  const c = p.counters;
  const ev = ctx.event;
  const isolateCounters = Boolean(ctx.track && (isNursingTrack(ctx.track) || isTeachingTrack(ctx.track)));

  if (isolateCounters ? ev?.type === 'run_complete' : c.runs >= 1) earned.push('first_run');
  if (isolateCounters ? ev?.type === 'run_complete' && ev.total >= 5 && ev.correct === ev.total : c.flawlessRuns >= 1) {
    earned.push('flawless_run');
  }
  if (ctx.streak >= 7) earned.push('streak_7');
  if (ctx.streak >= 30) earned.push('streak_30');
  if (isolateCounters ? ev?.type === 'crossword_complete' : c.crosswords >= 1) earned.push('first_crossword');
  if (isolateCounters ? ev?.type === 'crossword_complete' && ev.hints === 0 : c.crosswordsNoHint >= 1) {
    earned.push('crossword_no_hints');
  }
  if (isolateCounters ? ev?.type === 'snl_win' : c.snlWins >= 1) earned.push('snl_win');

  const subjects = ctx.track ? trackOf(ctx.track).subjects : SUBJECT_CODES;
  if (
    Object.entries(p.best).some(([k, v]) => {
      if (!k.startsWith('lightning:') || v < 20) return false;
      if (!ctx.track) return true;
      const subj = k.slice('lightning:'.length);
      return (subjects as string[]).includes(subj) || (ev?.type === 'lightning_complete' && subj === 'ALL');
    })
  ) {
    earned.push('lightning_20');
  }
  for (const s of subjects) {
    const st = p.subjectStats[s];
    if (st && st.answered >= 20 && st.correct / st.answered >= 0.8) earned.push(`subject_80_${s}`);
  }
  const xp = ctx.track ? trackXp(p, ctx.track) : p.xp;
  for (const r of RANKS.slice(1)) if (xp >= r.minXp) earned.push(`rank_${r.id}`);
  const owned = new Set(ctx.track ? trackBadges(p, ctx.track) : p.badges);
  return earned.filter((id) => !owned.has(id));
}
