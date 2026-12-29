import React, { useEffect, useId, useRef, useState } from 'react';
import { hasMockBoards } from '../../lib/mockNav';
import { motion } from 'framer-motion';
import { requestLeave, useDailyGoal } from '../../lib/dailyGoal';
import { NavLink } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Award,
  BookMarked,
  AlertCircle,
  BarChart2,
  FileText,
  Settings,
  Bell,
  UserRound,
  Sun,
  Moon,
  Flame,
  Scale,
  Gamepad2,
  LogOut,
  MessageSquareHeart,
  ShieldCheck,
  Gift,
  Crown,
  Trophy,
  ClipboardList,
  Timer,
  type LucideIcon,
} from 'lucide-react';
import { useSession } from '../../lib/auth';
import { APP_NAME, taglineFor } from '../../lib/brand';
import { useTrack } from '../../lib/tracks';
import { DURATION, EASE, SPRING, stagger } from '../../lib/motion';
import { cn } from '../../lib/utils';
import { AnimatedIcon, type IconPreset } from '../common/AnimatedIcon';
import { BrandMark } from '../common/BrandMark';
import { AppMark, AppWordmark } from '../common/AppMark';
import { GreekKey } from '../common/Greek';
import { IS_STORE_APP } from '../../lib/storeApp';
import { useWhatsNew } from '../../lib/whatsNew';
import { useTheme } from '../../hooks/useTheme';

interface SidebarProps {
  className?: string;
  onClose?: () => void;
  streak?: number;
}

interface SidebarNavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  preset: IconPreset;
  end?: boolean;
  /** Shows an unread dot. */
  dot?: boolean;
}

interface SidebarNavContentProps {
  isActive: boolean;
  icon: LucideIcon;
  preset: IconPreset;
  label: string;
  pillLayoutId: string;
}

const SidebarNavContent: React.FC<SidebarNavContentProps> = ({
  isActive,
  icon,
  preset,
  label,
  pillLayoutId,
}) => {
  const prevActive = useRef(isActive);
  const [activePlays, setActivePlays] = useState(0);

  useEffect(() => {
    if (isActive && !prevActive.current) {
      setActivePlays((n) => n + 1);
    }
    prevActive.current = isActive;
  }, [isActive]);

  return (
    <>
      {isActive && (
        <motion.div
          layoutId={pillLayoutId}
          transition={SPRING.gentle}
          aria-hidden
          className="absolute inset-0 rounded-xl bg-blue-50 dark:bg-slate-800 shadow-[inset_3px_0_0_var(--color-voyage)] pointer-events-none"
        />
      )}
      <AnimatedIcon
        icon={icon}
        preset={preset}
        trigger={activePlays}
        iconClassName="w-5 h-5"
        className="relative z-10"
      />
      <span className="relative z-10">{label}</span>
    </>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ className, onClose, streak = 0 }) => {
  const { signOut, session } = useSession();
  const track = useTrack();
  const goal = useDailyGoal();
  const pillLayoutId = `sidebar-active-pill-${useId()}`;
  const isStaff = session?.role === 'admin' || session?.role === 'viewer';
  const whatsNew = useWhatsNew();
  const { theme, toggleTheme } = useTheme();
  const navItems: SidebarNavItem[] = [
    { to: '/', label: 'Home', icon: Home, preset: 'pop', end: true },
    { to: '/play', label: 'Play', icon: Gamepad2, preset: 'tilt' },
    ...(hasMockBoards(track.id) ? [{ to: '/mock-boards', label: 'Mock boards', icon: ClipboardList, preset: 'pop' as const }] : []),
    { to: '/mock-exam', label: 'Mock exam', icon: Timer, preset: 'pop' },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy, preset: 'bounce' },
    { to: '/profile', label: 'Profile', icon: UserRound, preset: 'pop' },
    { to: '/subjects', label: 'Subjects', icon: BookOpen, preset: 'tilt' },
    { to: '/flashcards', label: 'Flashcards', icon: Award, preset: 'pop' },
    { to: '/mistakes', label: 'Mistakes', icon: AlertCircle, preset: 'pulse' },
    { to: '/analytics', label: 'Analytics', icon: BarChart2, preset: 'draw' },
    { to: '/resources', label: 'Resources', icon: FileText, preset: 'tilt' },
    ...(track.id === 'cpa' ? [{ to: '/about-cpa', label: 'About CPALE', icon: Scale, preset: 'wiggle' as const }] : []),
    { to: '/notifications', label: 'Notifications', icon: Bell, preset: 'wiggle', dot: whatsNew.unseen },
    { to: '/sources', label: 'Our sources', icon: BookMarked, preset: 'tilt' },
    ...(IS_STORE_APP ? [] : [{ to: '/plans', label: 'Plans', icon: Crown, preset: 'bounce' as const }]),
    { to: '/refer', label: 'Refer & earn Pro', icon: Gift, preset: 'wiggle' },
    { to: '/feedback', label: 'Send feedback', icon: MessageSquareHeart, preset: 'pop' },
    { to: '/settings', label: 'Settings', icon: Settings, preset: 'spin' },
    ...(isStaff ? [{ to: '/admin', label: 'Admin', icon: ShieldCheck, preset: 'pop' as const }] : []),
  ];

  return (
    <aside
      className={cn(
        "flex flex-col w-64 h-full bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200 transition-colors duration-200",
        className
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-50 dark:border-slate-800/50">
        <AppMark size={36} className="shrink-0" />
        <div>
          <h1 className="font-display font-bold text-base leading-tight tracking-tight text-slate-900 dark:text-white">
            <AppWordmark />
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{taglineFor(track)}</p>
        </div>
      </div>

      <GreekKey trigger="mount" height={10} className="text-blue-500/80" />

      {/* Streak Badge Widget */}
      {streak > 0 && (
        <div className="group mx-4 mt-5 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AnimatedIcon
              icon={Flame}
              preset="flame"
              idle
              trigger={streak}
              iconClassName="w-5 h-5 text-amber-500 fill-amber-500"
            />
            <span className="text-sm font-semibold text-amber-800 dark:text-amber-300">Daily Streak</span>
          </div>
          <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-800 px-2.5 py-0.5 rounded-full shadow-sm">
            {streak} Days
          </span>
        </div>
      )}

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item, index) => (
          <motion.div
            key={item.to}
            className="relative"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: DURATION.base, delay: stagger(index, 0.035), ease: EASE }}
          >
            <NavLink
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "relative isolate flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 group",
                  isActive
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-200"
                )
              }
            >
              {({ isActive }) => (
                <SidebarNavContent
                  isActive={isActive}
                  icon={item.icon}
                  preset={item.preset}
                  label={item.label}
                  pillLayoutId={pillLayoutId}
                />
              )}
            </NavLink>
            {item.dot && (
              <span aria-label="Unread" role="img" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-500" />
            )}
          </motion.div>
        ))}
        <button
          type="button"
          onClick={toggleTheme}
          className="md:hidden w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
        <button
          type="button"
          onClick={() => requestLeave(signOut, goal.questionsDone)}
          className="md:hidden w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
        >
          <LogOut className="w-5 h-5" />
          <span>Log out</span>
        </button>
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800/50 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.12em] font-semibold text-slate-500 dark:text-slate-400">Built by</span>
        <BrandMark variant="stacked" height={56} />
        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-1">
          {APP_NAME} v1.0.0
        </p>
      </div>
    </aside>
  );
};
export default Sidebar;
