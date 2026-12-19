import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { requestLeave, useDailyGoal } from '../../lib/dailyGoal';
import { Link } from 'react-router-dom';
import { Sun, Moon, Flame, LogOut, Gift, Bell, Menu } from 'lucide-react';
import { AnimatedIcon } from '../common/AnimatedIcon';
import { AppMark, AppWordmark } from '../common/AppMark';
import { useSession, initialsOf } from '../../lib/auth';
import { useTrack } from '../../lib/tracks';
import { useTheme } from '../../hooks/useTheme';
import { DURATION, EASE, EASE_EXPO, SPRING } from '../../lib/motion';
import { proDaysLeft } from '../../lib/referral';
import { RewardsChip } from '../rewards/RewardsChip';
import { UsageMenu } from './UsageMenu';
import { useWhatsNew } from '../../lib/whatsNew';

interface NavbarProps {
  streak?: number;
  /** Opens the full menu drawer (phones). */
  onMenu?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ streak = 0, onMenu }) => {
  const { theme, toggleTheme } = useTheme();
  const { session, signOut } = useSession();
  const track = useTrack();
  const goal = useDailyGoal();
  const isPro = proDaysLeft(session?.proUntil) > 0;
  const whatsNew = useWhatsNew();

  return (
    <header className="sticky top-0 z-40 flex shrink-0 items-center justify-between gap-2 w-full h-[calc(3.5rem+env(safe-area-inset-top))] md:h-[calc(4rem+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:px-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-200">
      {/* Mobile Toggle & Logo */}
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="md:hidden shrink-0"><AppMark size={32} /></span>
        <span className="font-display font-semibold text-slate-700 dark:text-slate-200 hidden md:inline">
          <AppWordmark /> <span className="font-medium text-slate-400">by ODC</span>
        </span>
        <span className="font-display font-semibold text-slate-700 dark:text-slate-200 md:hidden whitespace-nowrap max-[374px]:hidden">
          <AppWordmark />
        </span>
      </div>

      {/* Action Bars (Streak + Theme Toggle + User Info) */}
      <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
        <RewardsChip />

        {streak > 0 && (
          <div
            data-celebrate-target="streak"
            className="group flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full whitespace-nowrap bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 font-bold text-xs select-none"
          >
            <AnimatedIcon
              icon={Flame}
              preset="flame"
              idle
              trigger={streak}
              iconClassName="w-4 h-4 fill-current text-amber-500"
            />
            <span>{streak}<span className="hidden sm:inline"> {streak === 1 ? 'Day' : 'Days'}</span></span>
          </div>
        )}

        {/* Refer & earn shortcut for Free users */}
        {session && !isPro && (
          <Link
            to="/refer"
            className="group hidden md:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full whitespace-nowrap bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 font-bold text-xs hover:bg-blue-100 dark:hover:bg-blue-950/50 transition-colors"
            aria-label="Get Pro free by inviting friends"
          >
            <AnimatedIcon icon={Gift} preset="wiggle" idle iconClassName="w-4 h-4" />
            <span className="hidden sm:inline">Get Pro free</span>
          </Link>
        )}

        {/* Notifications (What's new), with a dot when there's an unseen entry */}
        <Link
          to="/notifications"
          className="relative inline-flex p-2 md:p-2.5 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200"
          aria-label={whatsNew.unseen ? 'Notifications (unread)' : 'Notifications'}
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          {whatsNew.unseen && (
            <span aria-hidden className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
          )}
        </Link>

        {/* Phones: the full menu (theme, Get Pro free and the rest live there) */}
        <button
          type="button"
          onClick={onMenu}
          className="md:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Theme Toggle */}
        <motion.button
          type="button"
          onClick={toggleTheme}
          whileTap={{ scale: 0.9 }}
          transition={SPRING.snappy}
          className="hidden md:block p-2.5 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200"
          aria-label="Toggle theme mode"
        >
          <span className="relative block w-5 h-5">
            <AnimatePresence initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  transition={{ duration: DURATION.base, ease: EASE }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Sun className="w-5 h-5 text-amber-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  transition={{ duration: DURATION.base, ease: EASE }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Moon className="w-5 h-5 text-slate-600" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </motion.button>

        {/* Quick User Avatar */}
        {/* Phones: the avatar is the Profile tab in the bottom bar */}
        <div className="hidden md:flex items-center gap-2 pl-2 border-l border-slate-100 dark:border-slate-800">
          <UsageMenu
            isPro={isPro}
            displayName={session?.name || `${track.short} Candidate`}
            onSignOut={() => requestLeave(signOut, goal.questionsDone)}
          >
          <div className="relative isolate flex items-center justify-center">
            {isPro && (
              <motion.span
                aria-hidden
                initial={{ rotate: 0, opacity: 0 }}
                animate={{ rotate: 360, opacity: [0, 0.85, 0.85, 0] }}
                transition={{ duration: 0.9, delay: 0.2, ease: EASE_EXPO, times: [0, 0.2, 0.75, 1] }}
                className="pointer-events-none absolute -inset-[2.5px] rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, #FF6F07 70deg, #FDE68A 135deg, #FF6F07 200deg, transparent 260deg, transparent 360deg)',
                }}
              />
            )}
            <div className="relative z-10 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-slate-900 text-xs font-bold font-display">
              {session ? initialsOf(session) : 'PH'}
            </div>
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
              {session?.name || `${track.short} Candidate`}
            </p>
            {isPro ? (
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Pro</p>
            ) : (
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Batch 2026</p>
            )}
          </div>
          </UsageMenu>
          <button
            onClick={() => requestLeave(signOut, goal.questionsDone)}
            className="hidden md:inline-flex p-2 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            aria-label="Log out"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
