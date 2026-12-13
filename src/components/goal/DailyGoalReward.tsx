import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Target, X } from 'lucide-react';
import { CoinIcon } from '../play/CoinIcon';
import { DAILY_GOAL_COINS } from '../../game/coins';
import { dateKey } from '../../game/random';
import { grantRewardCoins } from '../../game/store';
import { celebrate } from '../../lib/celebrate';
import { useDailyGoal } from '../../lib/dailyGoal';

/** Pays a few coins the first time each daily goal is reached today, with a small toast. */
export const DailyGoalReward: React.FC = () => {
  const goal = useDailyGoal();
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const today = dateKey();
    const won: string[] = [];
    if (goal.questionsDone && grantRewardCoins(`goal-q:${today}`, DAILY_GOAL_COINS) > 0) won.push(`${goal.questionGoal} questions`);
    if (goal.timeDone && grantRewardCoins(`goal-t:${today}`, DAILY_GOAL_COINS) > 0) won.push(`${goal.minuteGoal} minutes`);
    if (!won.length) return;
    const coinsWon = DAILY_GOAL_COINS * won.length;
    celebrate('coins', { amount: coinsWon });
    setToast(`Daily goal reached: ${won.join(' and ')}! +${coinsWon} coins`);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 6000);
  }, [goal.questionsDone, goal.timeDone, goal.questionGoal, goal.minuteGoal]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          className="fixed z-[60] left-4 right-4 top-[calc(4rem+env(safe-area-inset-top))] md:left-auto md:right-6 md:w-96 rounded-2xl bg-slate-900 text-white shadow-xl p-4 flex items-center gap-3"
        >
          <span className="relative shrink-0">
            <Target className="w-7 h-7 text-emerald-400" />
            <CoinIcon className="absolute -right-2 -bottom-1 w-4 h-4" />
          </span>
          <p className="flex-1 text-sm font-semibold">{toast}</p>
          <button type="button" onClick={() => setToast(null)} aria-label="Close" className="p-1 rounded-lg hover:bg-white/10">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DailyGoalReward;
