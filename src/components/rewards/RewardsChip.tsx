import React from 'react';
import { Gift } from 'lucide-react';
import { formatCountdown } from '../../game/daily';
import { checkinWaiting, openRewards, useResetCountdown, useRewards } from '../../lib/rewards';
import { cn } from '../../lib/utils';
import { AnimatedIcon } from '../common/AnimatedIcon';

const TEN_MINUTES_MS = 10 * 60 * 1000;

const REWARDS_CHIP_STYLES = `
@media (prefers-reduced-motion: no-preference) {
  .rewards-soon-pulse {
    animation: rewards-soon-pulse 1.4s ease-in-out infinite;
  }
  .rewards-glow-ring {
    animation: rewards-glow-ring 2s ease-out infinite;
  }
}
@keyframes rewards-soon-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}
@keyframes rewards-glow-ring {
  0% { transform: scale(1); opacity: 0.65; }
  70%, 100% { transform: scale(1.14, 1.38); opacity: 0; }
}
`;

/** Small top-bar chip for the daily check-in: "Claim" with a dot when ready, else time until the next one. */
export const RewardsChip: React.FC = () => {
  const { status } = useRewards();
  const ms = useResetCountdown();
  if (!status) return null;
  const waiting = checkinWaiting(status);
  const soon = !waiting && ms > 0 && ms < TEN_MINUTES_MS;

  return (
    <>
      <style>{REWARDS_CHIP_STYLES}</style>
      <button
        type="button"
        onClick={openRewards}
        className={cn(
          'group relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full whitespace-nowrap bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 font-bold text-xs hover:bg-violet-100 dark:hover:bg-violet-950/50 transition-colors tabular-nums',
          soon && 'rewards-soon-pulse anim-idle',
        )}
        aria-label={waiting ? 'Daily check-in ready to claim' : `Next daily check-in in ${formatCountdown(ms)}`}
        title={waiting ? 'Daily check-in ready' : 'Next daily check-in'}
      >
        {waiting && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-violet-400/70 dark:ring-violet-400/60 opacity-0 rewards-glow-ring anim-idle"
          />
        )}
        <AnimatedIcon icon={Gift} preset="wiggle" idle={waiting} iconClassName="w-4 h-4" />
        <span className={waiting ? 'hidden sm:inline' : ''}>{waiting ? 'Claim' : formatCountdown(ms)}</span>
        {waiting && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />}
      </button>
    </>
  );
};

export default RewardsChip;
