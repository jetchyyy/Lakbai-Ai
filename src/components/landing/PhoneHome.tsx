import React from 'react';
import { BookOpen, ClipboardList, Flame, Gamepad2, Home, UserRound } from 'lucide-react';
import { AppMark } from '../common/AppMark';
import { CoinIcon } from '../play/CoinIcon';
import { HomeStill } from './HomeStill';

/**
 * A still of the Lakbai AI home screen for the landing-page iPhone.
 * Laid out at 393 x 852 points; IPhone scales it. Sample data only.
 */
export const StatusBar: React.FC = () => (
  <div className="flex h-[54px] items-center justify-between px-8 pt-1 text-[15px] font-semibold text-slate-900 dark:text-slate-50">
    <span className="w-14 text-center">9:41</span>
    <span className="flex items-center gap-1.5">
      <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden>
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden>
        <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.4A10.4 10.4 0 0 0 8 .2 10.4 10.4 0 0 0 .7 3.2L2 4.6a8.4 8.4 0 0 1 6-2.4Zm0 3.6c1.4 0 2.6.5 3.5 1.4l1.4-1.4A7 7 0 0 0 8 3.8a7 7 0 0 0-4.9 2L4.5 7.2A5 5 0 0 1 8 5.8Zm0 3.4c-.6 0-1.1.2-1.5.6L8 11.4l1.5-1.6c-.4-.4-.9-.6-1.5-.6Z" />
      </svg>
      <span className="relative flex h-[13px] w-[25px] items-center rounded-[4px] border border-current/40 p-[1.5px]">
        <span className="h-full w-[78%] rounded-[2px] bg-current" />
        <span className="absolute -right-[3px] top-1/2 h-[4px] w-[1.5px] -translate-y-1/2 rounded-r bg-current/50" />
      </span>
    </span>
  </div>
);

const TABS = [
  { icon: Home, label: 'Home', active: true },
  { icon: BookOpen, label: 'Subjects' },
  { icon: Gamepad2, label: 'Play' },
  { icon: ClipboardList, label: 'Mock' },
  { icon: UserRound, label: 'Profile' },
];

const SAMPLE = {
  short: 'CPALE',
  review: '6 past mistakes · 4 cards · 2 new',
  streak: 12,
  subject: { code: 'FAR', name: 'Financial Accounting and Reporting' },
  mock: 'Mock exam',
};

export const PhoneHome: React.FC = () => (
  <div className="relative h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />

    {/* App header */}
    <div className="flex items-center justify-between px-5 pb-3 pt-1">
      <span className="flex items-center gap-2.5">
        <AppMark size={34} />
        <span className="font-display text-[17px] font-bold text-slate-900 dark:text-slate-50">Lakbai AI</span>
      </span>
      <span className="flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[13px] font-bold text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
          <Flame className="h-3.5 w-3.5" /> 12
        </span>
        <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[13px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <CoinIcon className="h-4 w-4" /> 86
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-[12px] font-bold text-slate-900">AM</span>
      </span>
    </div>

    <div className="px-5 pt-3">
      <HomeStill sample={SAMPLE} />
    </div>

    {/* Tab bar */}
    <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-slate-100 bg-white/95 px-2 pb-7 pt-2 dark:border-slate-800 dark:bg-slate-900/95">
      {TABS.map(({ icon: Icon, label, active }) => (
        <span key={label} className={active ? 'flex flex-col items-center gap-0.5 text-blue-600 dark:text-blue-400' : 'flex flex-col items-center gap-0.5 text-slate-500 dark:text-slate-400'}>
          <span className={active ? 'rounded-full bg-blue-50 px-4 py-1 dark:bg-blue-500/15' : 'px-4 py-1'}>
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-[10.5px] font-semibold">{label}</span>
        </span>
      ))}
    </div>
  </div>
);

export default PhoneHome;
