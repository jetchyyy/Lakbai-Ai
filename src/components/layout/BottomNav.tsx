import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Home, Gamepad2, BookOpen, ClipboardList, type LucideIcon } from 'lucide-react';
import { SPRING } from '../../lib/motion';
import { cn } from '../../lib/utils';
import { AnimatedIcon } from '../common/AnimatedIcon';
import { initialsOf, useSession } from '../../lib/auth';
import { mockNav } from '../../lib/mockNav';
import { useTrack } from '../../lib/tracks';

const LEFT = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/subjects', label: 'Subjects', icon: BookOpen, end: false },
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

/** Phone tab bar: Home · Subjects · Play (center) · Boards (or Mock) · Profile. The full menu is in the top bar. */
export const BottomNav: React.FC = () => {
  const { session } = useSession();
  const mock = mockNav(useTrack().id);
  const item = (t: { to: string; label: string; icon: LucideIcon; end: boolean }) => (
    <NavLink
      key={t.to}
      to={t.to}
      end={t.end}
      className={({ isActive }) => cn(tab, 'group', isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400')}
    >
      {({ isActive }) => <BottomTabContent isActive={isActive} icon={t.icon} label={t.label} />}
    </NavLink>
  );

  return (
    <nav
      aria-label="Main"
      className="md:hidden sticky bottom-0 z-40 shrink-0 flex bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
    >
      {LEFT.map(item)}

      {/* Play, raised in the center */}
      <NavLink
        to="/play"
        className={({ isActive }) => cn(tab, isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200')}
      >
        {({ isActive }) => (
          <motion.span whileTap={{ scale: 0.9 }} transition={SPRING.snappy} className="flex flex-col items-center justify-center gap-1 w-full h-full">
            <span
              className={cn(
                'flex items-center justify-center w-12 h-12 -mt-5 rounded-full shadow-lg ring-4 ring-white dark:ring-slate-900 transition-colors',
                isActive ? 'bg-blue-500 text-slate-900' : 'bg-[#152839] text-white dark:bg-blue-500 dark:text-slate-900',
              )}
            >
              <Gamepad2 className="w-6 h-6" aria-hidden />
            </span>
            Play
          </motion.span>
        )}
      </NavLink>

      {item({ to: mock.to, label: mock.short, icon: ClipboardList, end: false })}

      {/* Profile (avatar) */}
      <NavLink
        to="/profile"
        className={({ isActive }) => cn(tab, isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400')}
      >
        {({ isActive }) => (
          <motion.span whileTap={{ scale: 0.9 }} transition={SPRING.snappy} className="flex flex-col items-center justify-center gap-1 w-full h-full">
            <span
              className={cn(
                'flex items-center justify-center w-7 h-7 rounded-full bg-blue-500 text-slate-900 text-[10px] font-bold font-display',
                isActive && 'ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-2 ring-offset-white dark:ring-offset-slate-900',
              )}
            >
              {session ? initialsOf(session) : 'PH'}
            </span>
            Profile
          </motion.span>
        )}
      </NavLink>
    </nav>
  );
};

export default BottomNav;
