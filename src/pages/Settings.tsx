import React, { useRef, useState } from 'react';
import { allowUnload } from '../lib/dailyGoal';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Sun, Moon, Trash2, ShieldAlert, CheckCircle2, Download, Lock, UserX, Smartphone, Clapperboard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { APP_NAME } from '../lib/brand';
import { DPO_EMAIL, friendlyAuthError, useSession } from '../lib/auth';
import { SPRING, type MotionLevel } from '../lib/motion';
import { pushState } from '../lib/sync';
import { cn } from '../lib/utils';
import { PageWrapper } from '../components/layout/PageWrapper';
import { IosInstallModal } from '../components/layout/InstallAppPrompt';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { NotificationSettings } from '../components/settings/NotificationSettings';
import { TrackSetting } from '../components/settings/TrackSetting';
import { LetMajorSetting } from '../components/settings/LetMajorSetting';
import { CseLevelSetting } from '../components/settings/CseLevelSetting';
import { DlLevelSetting } from '../components/settings/DlLevelSetting';
import { useTheme } from '../hooks/useTheme';
import { useMotionLevel } from '../hooks/useMotionLevel';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { IS_STORE_APP } from '../lib/storeApp';

const MOTION_OPTIONS: readonly { value: MotionLevel; label: string; help: string }[] = [
  { value: 'full', label: 'Full', help: 'Icons, mascot and celebrations move.' },
  { value: 'subtle', label: 'Subtle', help: 'Quick feedback only, no looping motion.' },
  { value: 'off', label: 'Off', help: 'No animations.' },
];

export const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [motionLevel, setMotionLevel] = useMotionLevel();
  const motionRadioRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeMotion = MOTION_OPTIONS.find((o) => o.value === motionLevel) ?? MOTION_OPTIONS[0];

  const onMotionKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % MOTION_OPTIONS.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + MOTION_OPTIONS.length) % MOTION_OPTIONS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = MOTION_OPTIONS.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    setMotionLevel(MOTION_OPTIONS[nextIdx].value);
    motionRadioRefs.current[nextIdx]?.focus();
  };
  const { isInstalled, platform, isSafariOnIos, canNativeInstall, promptNativeInstall } = useInstallPrompt();
  const [iosGuideOpen, setIosGuideOpen] = useState(false);
  
  // Local Settings
  const [dailyGoal, setDailyGoal] = useLocalStorage<number>('cpa-settings-daily-goal', 60); // minutes
  const [timerPreset, setTimerPreset] = useLocalStorage<number>('cpa-settings-timer-preset', 90); // seconds per question
  const [difficultySetting, setDifficultySetting] = useLocalStorage<string>('cpa-settings-difficulty', 'all');

  const [isResetDone, setIsResetDone] = useState(false);
  const { signOut } = useSession();
  const [deleteText, setDeleteText] = useState('');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const deleteAccount = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await api('/api/account/delete', { body: { confirm: deleteText } });
      await signOut();
    } catch (err) {
      setDeleteError(friendlyAuthError((err as Error).message));
      setDeleting(false);
    }
  };

  const handleResetProgress = () => {
    if (
      window.confirm(
        "WARNING: This will permanently delete your daily streak, bookmarks, quiz history, mistakes log, and study analytics. This action cannot be undone.\n\nAre you sure you want to proceed?"
      )
    ) {
      // Clear specific items
      localStorage.removeItem('cpa-bookmarks');
      localStorage.removeItem('cpa-mistakes');
      localStorage.removeItem('cpa-quiz-history');
      localStorage.removeItem('cpa-user-stats');
      localStorage.removeItem('cpa-daily-activity');
      localStorage.removeItem('cpa-game-progress');
      localStorage.removeItem('cpa-srs');
      localStorage.removeItem('cpa-review');
      localStorage.removeItem('cpa-snl-save');
      localStorage.removeItem('cpa-pet');
      localStorage.removeItem('cpa-rank-seen');
      
      setIsResetDone(true);
      // Sync the reset to the account before reloading, or the old progress would come back.
      void pushState()
        .catch(() => undefined)
        .finally(() => {
          setTimeout(() => {
            setIsResetDone(false);
            allowUnload();
            window.location.href = '/'; // Redirect to dashboard
          }, 800);
        });
    }
  };

  return (
    <PageWrapper>
      {/* Title */}
      <div className="text-left mb-8">
        <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-slate-100">
          Portal Settings
        </h2>
        <p className="text-xs text-slate-400 font-medium mt-0.5">
          Configure study goals, adjust quiz timers, customize theme attributes, and manage local storage files.
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6 text-left">
        <TrackSetting />
        <LetMajorSetting />
        <CseLevelSetting />
        <DlLevelSetting />
        
        {/* Appearance Settings */}
        <Card className="p-6">
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-5 h-5 text-amber-400" /> : <Sun className="w-5 h-5 text-slate-600" />}
            Theme Appearance
          </h3>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Dark Mode Support</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Toggle between light off-white and low-glare dark interfaces.</p>
            </div>
            <Button variant="secondary" size="sm" onClick={toggleTheme}>
              Switch to {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </Button>
          </div>
        </Card>

        {/* Animations Settings */}
        <Card className="p-6">
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            <Clapperboard className="w-5 h-5 text-orange-500" />
            Animations
          </h3>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Motion Level</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{activeMotion.help}</p>
            </div>
            <div
              role="radiogroup"
              aria-label="Animations"
              className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 shrink-0 self-start sm:self-auto"
            >
              {MOTION_OPTIONS.map((opt, idx) => {
                const active = opt.value === motionLevel;
                return (
                  <button
                    key={opt.value}
                    ref={(el) => {
                      motionRadioRefs.current[idx] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setMotionLevel(opt.value)}
                    onKeyDown={(e) => onMotionKeyDown(e, idx)}
                    className={cn(
                      'relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                      active
                        ? 'text-slate-900 dark:text-slate-50'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="settings-motion-highlight"
                        transition={SPRING.snappy}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-700"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Install App (PWA) */}
        {!IS_STORE_APP && !isInstalled && (canNativeInstall || platform === 'ios' || platform === 'android') && (
          <Card className="p-6">
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-blue-600" />
              Install App
            </h3>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Use Lakbai AI like a native app</p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {platform === 'ios'
                    ? 'Add Lakbai AI to your iPhone or iPad home screen for full-screen, offline-ready review.'
                    : canNativeInstall
                      ? 'Install Lakbai AI on your device for faster, full-screen access.'
                      : 'Open your browser menu (⋮) and tap “Install app” or “Add to Home screen”.'}
                </p>
              </div>
              {canNativeInstall ? (
                <Button variant="accent" size="sm" onClick={() => void promptNativeInstall()} className="gap-1.5 shrink-0">
                  <Download className="w-3.5 h-3.5" />
                  Install App
                </Button>
              ) : platform === 'ios' ? (
                <Button variant="accent" size="sm" onClick={() => setIosGuideOpen(true)} className="gap-1.5 shrink-0">
                  <Smartphone className="w-3.5 h-3.5" />
                  How to Install
                </Button>
              ) : null}
            </div>
            <IosInstallModal
              open={iosGuideOpen}
              isSafariOnIos={isSafariOnIos}
              onClose={() => setIosGuideOpen(false)}
            />
          </Card>
        )}

        <NotificationSettings />

        {/* Study Preferences */}
        <Card className="p-6 space-y-5">
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-2 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-blue-600" />
            Study Preferences
          </h3>

          {/* Daily Goal */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 py-3 border-b border-slate-50 dark:border-slate-850">
            <div>
              <label htmlFor="dailyGoal" className="text-xs font-bold text-slate-700 dark:text-slate-200">Daily Study Target</label>
              <p className="text-[10px] text-slate-400 mt-0.5">Set your desired study hours goal (in minutes) per day.</p>
            </div>
            <select
              id="dailyGoal"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-800 p-2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value={30}>30 Minutes</option>
              <option value={60}>60 Minutes (Recommended)</option>
              <option value={120}>120 Minutes (Intensive)</option>
              <option value={180}>180 Minutes (Board Standard)</option>
            </select>
          </div>

          {/* Timer Speed Preset */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 py-3 border-b border-slate-50 dark:border-slate-850">
            <div>
              <label htmlFor="timerPreset" className="text-xs font-bold text-slate-700 dark:text-slate-200">MCQ Timer Limit</label>
              <p className="text-[10px] text-slate-400 mt-0.5">Average time allowed per question during quizzes (in seconds).</p>
            </div>
            <select
              id="timerPreset"
              value={timerPreset}
              onChange={(e) => setTimerPreset(Number(e.target.value))}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-800 p-2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value={60}>60 Seconds (Fast)</option>
              <option value={90}>90 Seconds (Standard)</option>
              <option value={120}>120 Seconds (Relaxed)</option>
              <option value={0}>No Timer (Untimed)</option>
            </select>
          </div>

          {/* Default Difficulty */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 py-3">
            <div>
              <label htmlFor="diffSetting" className="text-xs font-bold text-slate-700 dark:text-slate-200">Question Difficulty Pool</label>
              <p className="text-[10px] text-slate-400 mt-0.5">Filter the questions generated in practice rounds.</p>
            </div>
            <select
              id="diffSetting"
              value={difficultySetting}
              onChange={(e) => setDifficultySetting(e.target.value)}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-800 p-2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy Concepts Only</option>
              <option value="medium">Medium Standards Only</option>
              <option value="hard">Hard Computations Only</option>
            </select>
          </div>
        </Card>

        {/* Privacy and account (Data Privacy Act rights) */}
        <Card className="p-6">
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-2 flex items-center gap-2">
            <Lock className="w-5 h-5 shrink-0" />
            Privacy &amp; account
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
            Get a copy of everything Lakbai AI stores about you, or delete your account. Questions? Email{' '}
            <a href={`mailto:${DPO_EMAIL}`} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">{DPO_EMAIL}</a>.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/api/account/export"
              className="inline-flex items-center h-9 px-3.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="w-4 h-4 mr-1.5" />
              Download my data
            </a>
            <Button variant="secondary" size="sm" onClick={() => setDeleteOpen((v) => !v)}>
              <UserX className="w-4 h-4 mr-1.5" />
              Delete my account
            </Button>
          </div>
          {deleteOpen && (
            <div className="mt-5 rounded-xl border-2 border-red-200 dark:border-red-900/50 p-4">
              <p className="text-sm text-slate-700 dark:text-slate-200">
                This permanently deletes your account, progress, feedback and settings. It can&rsquo;t be undone. Type{' '}
                <strong>DELETE</strong> to confirm.
              </p>
              <input
                value={deleteText}
                onChange={(e) => setDeleteText(e.target.value)}
                autoCapitalize="characters"
                className="mt-3 w-full h-11 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-base"
                aria-label="Type DELETE to confirm"
              />
              {deleteError && <p role="alert" className="text-sm text-red-600 dark:text-red-400 mt-2">{deleteError}</p>}
              <Button variant="danger" size="sm" className="mt-3" disabled={deleteText !== 'DELETE' || deleting} onClick={deleteAccount}>
                {deleting ? 'Deleting…' : 'Permanently delete my account'}
              </Button>
            </div>
          )}
          <p className="text-xs text-slate-400 mt-5 flex flex-wrap gap-x-4 gap-y-2">
            <Link to="/notifications" className="hover:text-blue-600">What’s new</Link>
            <Link to="/sources" className="hover:text-blue-600">Our sources</Link>
            <Link to="/terms" className="hover:text-blue-600">Terms &amp; Conditions</Link>
            <Link to="/privacy" className="hover:text-blue-600">Data Privacy Policy</Link>
          </p>
          <p className="text-xs text-slate-400 mt-3">
            &copy; {new Date().getFullYear()} {APP_NAME} by ODC. All rights reserved.
          </p>
        </Card>

        {/* Destructive reset progress */}
        <Card className="p-6 border-l-4 border-l-red-500 bg-red-50/5">
          <h3 className="font-display font-bold text-base text-red-600 dark:text-red-400 mb-2 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            Danger Zone
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
            Resetting your review progress is irreversible and completely wipes out all logs, saved mistakes, bookmarks, and daily streak counts.
          </p>

          {isResetDone ? (
            <div className="flex items-center gap-2 text-green-600 text-xs font-bold">
              <CheckCircle2 className="w-4.5 h-4.5" />
              <span>Progress Reset Complete! Redirecting...</span>
            </div>
          ) : (
            <Button variant="danger" size="sm" onClick={handleResetProgress}>
              <Trash2 className="w-4 h-4 mr-1.5" />
              Reset All Progress
            </Button>
          )}
        </Card>

      </div>
    </PageWrapper>
  );
};
export default Settings;
