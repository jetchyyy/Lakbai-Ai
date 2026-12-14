import React from 'react';
import { cn } from '../../lib/utils';
import { IPhone } from './IPhone';
import { PhoneHome } from './PhoneHome';
import { AnalyticsScreen, FlashcardScreen, GamesScreen, LeaderboardScreen, QuizScreen, StreakScreen } from './PhoneScreens';

type Tone = 'navy' | 'orange' | 'light';

export interface Shot {
  title: string;
  body: string;
  screen: React.ReactNode;
  tone: Tone;
  /** Phone bleeds off the bottom (text on top) or off the top (text below). */
  phone: 'bottom' | 'top';
  tilt: number;
  callout?: string;
}

const SHOTS: Shot[] = [
  { title: 'Board-style questions', body: 'Every answer explained, with the standard or law behind it.', screen: <QuizScreen />, tone: 'navy', phone: 'bottom', tilt: -3, callout: '✓ Correct · explained' },
  { title: 'Six study games', body: 'Quick Run, Match, Crossword and more, for all six subjects.', screen: <GamesScreen />, tone: 'orange', phone: 'top', tilt: 3 },
  { title: 'Flashcards that stick', body: 'Swipe through terms, rates and codal provisions.', screen: <FlashcardScreen />, tone: 'light', phone: 'bottom', tilt: 2 },
  { title: 'Rewards for staying consistent', body: 'Keep your streak, earn coins and spin daily.', screen: <StreakScreen />, tone: 'navy', phone: 'top', tilt: -3, callout: '🔥 12-day streak' },
  { title: 'Find your weak spots', body: 'Accuracy by subject and topic, so you know what to review next.', screen: <AnalyticsScreen />, tone: 'orange', phone: 'bottom', tilt: -2 },
  { title: 'Climb the leaderboard', body: 'Earn XP and rank up against other reviewees every week.', screen: <LeaderboardScreen />, tone: 'light', phone: 'top', tilt: 3 },
  { title: 'Your review, every day', body: 'A daily challenge and tips from Ody, right on your home screen.', screen: <PhoneHome />, tone: 'navy', phone: 'bottom', tilt: -2 },
];

const TONE: Record<Tone, { card: string; title: string; body: string; callout: string }> = {
  navy: { card: 'bg-navy dark:ring-1 dark:ring-white/10', title: 'text-warm-white', body: 'text-mist', callout: 'bg-blue-500 text-slate-900' },
  orange: { card: 'bg-blue-500', title: 'text-slate-900', body: 'text-slate-900/75', callout: 'bg-navy text-warm-white' },
  light: {
    card: 'bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800',
    title: 'text-slate-900 dark:text-slate-50',
    body: 'text-slate-500 dark:text-slate-400',
    callout: 'bg-navy text-warm-white dark:bg-blue-500 dark:text-slate-900',
  },
};

const ShotCard: React.FC<{ shot: Shot }> = ({ shot }) => {
  const t = TONE[shot.tone];
  const copy = (
    <div className="px-6 text-center">
      <p className={cn('font-display text-[26px] font-bold leading-[1.1] tracking-tight', t.title)}>{shot.title}</p>
      <p className={cn('mt-2 text-[14px] leading-snug', t.body)}>{shot.body}</p>
    </div>
  );
  const phone = (
    <div className={cn('relative flex justify-center', shot.phone === 'bottom' ? 'mt-6' : 'mb-6')}>
      <div style={{ transform: `rotate(${shot.tilt}deg)` }}>
        <IPhone width={236}>{shot.screen}</IPhone>
      </div>
      {shot.callout && (
        <span
          className={cn(
            'absolute rounded-full px-3.5 py-2 text-[13px] font-bold shadow-lg',
            shot.phone === 'bottom' ? 'right-2 top-[210px]' : 'left-3 bottom-16',
            t.callout,
          )}
        >
          {shot.callout}
        </span>
      )}
    </div>
  );
  return (
    <figure className={cn('relative h-[560px] w-[290px] shrink-0 overflow-hidden rounded-[32px]', t.card, shot.phone === 'bottom' ? 'pt-9' : 'pb-9')}>
      {shot.phone === 'bottom' ? (
        <>
          {copy}
          {phone}
        </>
      ) : (
        <div className="flex h-full flex-col justify-end">
          {phone}
          {copy}
        </div>
      )}
      <figcaption className="sr-only">{`${shot.title}. ${shot.body}`}</figcaption>
    </figure>
  );
};

/**
 * App-store style screenshot cards: the app's main screens on iPhones, sliding past
 * in a seamless loop (two copies, the track moves by one). Pauses on hover / touch.
 */
export const ShowcaseMarquee: React.FC<{ shots?: Shot[]; label?: string }> = ({ shots = SHOTS, label = 'Inside the Lakbai AI app' }) => (
  <div className="marquee" aria-label={label}>
    <div className="overflow-hidden py-2">
      <div className="marquee-track flex w-max" style={{ animationDuration: '70s' }}>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 gap-5 pr-5">
            {shots.map((s) => (
              <ShotCard key={s.title} shot={s} />
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ShowcaseMarquee;
