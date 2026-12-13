import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Home, Gamepad2, BookOpen, Award, Menu, type LucideIcon } from 'lucide-react';
import { SPRING } from '../../lib/motion';
import { cn } from '../../lib/utils';
import { AnimatedIcon } from '../common/AnimatedIcon';

const TABS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/play', label: 'Play', icon: Gamepad2, end: false },
  { to: '/subjects', label: 'Subjects', icon: BookOpen, end: false },
  { to: '/flashcards', label: 'Cards', icon: Award, end: false },
];

const tab = 'flex-1 flex flex-col items-center justify-center gap-1 min-h-14 text-[11px] font-semibold select-none';

interface BottomTabContentProps {
  isActive: boolean;
  icon: LucideIcon;
  label: string;
}

const BottomTabContent: React.FC<BottomTabContentProps> = ({ isActive, icon, label }) => {
  const prevActive = useRef(isActive);
  const [activePlays, setActivePlays] = useState(0);

  useEffect(() => {
    if (isActive && !prevActive.current) {
      setActivePlays((n) => n + 1);
    }
    prevActive.current = isActive;
  }, [isActive]);

  return (
    <motion.span
      whileTap={{ scale: 0.9 }}
      transition={SPRING.snappy}
      className="flex flex-col items-center justify-center gap-1 w-full h-full"
    >
      <span className="relative isolate flex items-center justify-center w-12 h-7 rounded-full">
        {isActive && (
          <motion.span
            layoutId="bottom-nav-active-pill"
            transition={SPRING.snappy}
            aria-hidden
            className="absolute inset-0 rounded-full bg-blue-50 dark:bg-slate-800 pointer-events-none"
          />
        )}
        <AnimatedIcon
          icon={icon}
          preset="pop"
          trigger={activePlays}
          iconClassName="w-5 h-5"
          className="relative z-10"
        />
      </span>
      {label}
    </motion.span>
  );
};

/** Phone tab bar (iOS / Android style). "More" opens the full menu drawer. */
export const BottomNav: React.FC<{ onMore: () => void; moreOpen: boolean }> = ({ onMore, moreOpen }) => (
  <nav
    aria-label="Main"
    className="md:hidden sticky bottom-0 z-40 shrink-0 flex bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
  >
    {TABS.map(({ to, label, icon, end }) => (
      <NavLink
        key={to}
        to={to}
        end={end}
        className={({ isActive }) =>
          cn(tab, 'group', isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400')
        }
      >
        {({ isActive }) => <BottomTabContent isActive={isActive} icon={icon} label={label} />}
      </NavLink>
    ))}
    <motion.button
      type="button"
      onClick={onMore}
      aria-expanded={moreOpen}
      whileTap={{ scale: 0.9 }}
      transition={SPRING.snappy}
      className={cn(tab, moreOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400')}
    >
      <span className="flex items-center justify-center w-12 h-7 rounded-full">
        <Menu className="w-5 h-5" />
      </span>
      More
    </motion.button>
  </nav>
);

export default BottomNav;
