import React from 'react';
import { Gift } from 'lucide-react';
import { formatCountdown } from '../../game/daily';
import { checkinWaiting, openRewards, useResetCountdown, useRewards } from '../../lib/rewards';

/** Small top-bar chip for the daily check-in: "Claim" with a dot when ready, else time until the next one. */
export const RewardsChip: React.FC = () => {
  const { status } = useRewards();
  const ms = useResetCountdown();
  if (!status) return null;
  const waiting = checkinWaiting(status);

  return (
    <button
      type="button"
      onClick={openRewards}
      className="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full whitespace-nowrap bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 font-bold text-xs hover:bg-violet-100 dark:hover:bg-violet-950/50 transition-colors tabular-nums"
      aria-label={waiting ? 'Daily check-in ready to claim' : `Next daily check-in in ${formatCountdown(ms)}`}
      title={waiting ? 'Daily check-in ready' : 'Next daily check-in'}
    >
      <Gift className="w-4 h-4" />
      <span className={waiting ? 'hidden sm:inline' : ''}>{waiting ? 'Claim' : formatCountdown(ms)}</span>
      {waiting && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />}
    </button>
  );
};

export default RewardsChip;
