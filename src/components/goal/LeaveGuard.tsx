import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { Button } from '../common/Button';
import { CoinIcon } from '../play/CoinIcon';
import { DAILY_GOAL_COINS } from '../../game/coins';
import { isStandaloneMode } from '../../lib/pwaInstall';
import { isUnloadAllowed, resolveLeave, useDailyGoal, useLeavePrompt, type DailyGoal } from '../../lib/dailyGoal';

const LeaveModal: React.FC<{ goal: DailyGoal; leaveLabel: string; note?: string; onStay: () => void; onLeave: () => void }> = ({ goal, leaveLabel, note, onStay, onLeave }) => {
  const left = Math.max(0, goal.questionGoal - goal.questions);
  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]" onClick={onStay} />
      <motion.div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="leave-title"
        initial={{ y: 32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 32, opacity: 0 }}
        className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] sm:pb-6 text-center"
      >
        <Target className="w-10 h-10 mx-auto text-blue-600 dark:text-blue-400" />
        <h2 id="leave-title" className="font-display font-extrabold text-xl text-slate-900 dark:text-slate-50 mt-3">
          Leave before your daily goal?
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
          You&rsquo;ve answered <b>{goal.questions}</b> of {goal.questionGoal} questions today. Just <b>{left} more</b> to reach your goal and earn{' '}
          <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400 align-middle">
            <CoinIcon className="w-4 h-4" />+{DAILY_GOAL_COINS}
          </span>
          .
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Button variant="accent" size="lg" fullWidth onClick={onStay}>
            Keep studying
          </Button>
          <Button variant="ghost" size="lg" fullWidth onClick={onLeave}>
            {leaveLabel}
          </Button>
        </div>
        {note && <p className="text-xs text-slate-400 mt-3">{note}</p>}
      </motion.div>
    </div>
  );
};

/**
 * Asks before leaving while today's question goal isn't met:
 * - log out buttons (via requestLeave)
 * - the phone's back button on Home in the installed app (which would close CEEPA)
 * - closing or reloading the tab (the browser's own "Leave site?" dialog; its text can't be changed)
 */
export const LeaveGuard: React.FC = () => {
  const goal = useDailyGoal();
  const pendingLeave = useLeavePrompt();
  const location = useLocation();
  const navigate = useNavigate();
  const [backPrompt, setBackPrompt] = useState(false);
  const [backDisarmed, setBackDisarmed] = useState(false);
  // in memory, so a reload starts fresh instead of prompting right away
  const armed = useRef(false);
  const standalone = isStandaloneMode();
  const guardOn = !goal.questionsDone;

  // closing the tab / reloading
  useEffect(() => {
    if (!guardOn) return;
    const onUnload = (e: BeforeUnloadEvent) => {
      if (isUnloadAllowed()) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onUnload);
    return () => window.removeEventListener('beforeunload', onUnload);
  }, [guardOn]);

  // installed app: keep one extra history entry on Home, so back shows the prompt instead of closing the app
  const atFirstEntry = location.pathname === '/' && location.key === 'default';
  useEffect(() => {
    if (!standalone || !guardOn || backDisarmed || !atFirstEntry) return;
    if (armed.current) {
      // we were on the guard entry and the user pressed back
      armed.current = false;
      setBackPrompt(true);
    } else {
      armed.current = true;
      navigate('/', { state: { exitGuard: true } });
    }
  }, [standalone, guardOn, backDisarmed, atFirstEntry, navigate]);

  const stayFromBack = () => {
    setBackPrompt(false);
    armed.current = true;
    navigate('/', { state: { exitGuard: true } });
  };
  const leaveFromBack = () => {
    setBackPrompt(false);
    setBackDisarmed(true); // the next back press closes the app
  };

  return (
    <AnimatePresence>
      {pendingLeave && (
        <LeaveModal key="logout" goal={goal} leaveLabel="Log out anyway" onStay={() => resolveLeave(false)} onLeave={() => resolveLeave(true)} />
      )}
      {backPrompt && !pendingLeave && (
        <LeaveModal key="back" goal={goal} leaveLabel="Leave anyway" note="Then press back once more to close CEEPA." onStay={stayFromBack} onLeave={leaveFromBack} />
      )}
    </AnimatePresence>
  );
};

export default LeaveGuard;
