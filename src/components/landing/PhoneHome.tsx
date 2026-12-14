import React from 'react';
import { BookOpen, Flame, Gamepad2, Home, Layers, ListChecks, Menu, Timer, TriangleAlert, TrendingUp, Award } from 'lucide-react';
import { AppMark } from '../common/AppMark';
import { Ody } from '../common/Ody';
import { CoinIcon } from '../play/CoinIcon';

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

const ACTIONS = [
  { icon: ListChecks, label: 'Quiz' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Gamepad2, label: 'Games' },
  { icon: Timer, label: 'Mock exam' },
  { icon: TriangleAlert, label: 'Mistakes' },
];

const TABS = [
  { icon: Home, label: 'Home', active: true },
  { icon: Gamepad2, label: 'Play' },
  { icon: BookOpen, label: 'Subjects' },
  { icon: Award, label: 'Cards' },
  { icon: Menu, label: 'More' },
];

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

    {/* Greeting */}
    <div className="px-5 pt-2">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Sunday, December 13</p>
      <p className="mt-1 font-display text-[25px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Good evening, <span className="font-bold">Ana</span>!
      </p>
    </div>

    {/* Ody tip */}
    <div className="relative mt-4 flex items-end gap-2 bg-blue-50 px-4 pt-3 dark:bg-blue-500/10">
      <Ody expression="thinking" size={96} decorative className="shrink-0 -mb-1" />
      <div className="mb-4 flex-1 rounded-2xl bg-white px-3.5 py-3 shadow-sm dark:bg-slate-900">
        <p className="text-[12px] font-bold text-blue-600 dark:text-blue-400">Ody</p>
        <p className="mt-0.5 text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">
          You're 2 days from a 14-day streak. Today's Daily Challenge takes about 5 minutes.
        </p>
      </div>
    </div>

    {/* Daily challenge */}
    <div className="mx-5 mt-4 rounded-2xl bg-navy p-4 text-warm-white">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-400">Daily challenge · CPALE</p>
      <div className="mt-1.5 flex items-center justify-between">
        <div>
          <p className="font-display text-[18px] font-bold">10 questions</p>
          <p className="text-[12px] text-mist">FAR, AUD and Tax · about 5 min</p>
        </div>
        <span className="rounded-xl bg-blue-500 px-4 py-2 text-[13px] font-bold text-slate-900">Start</span>
      </div>
    </div>

    {/* Quick actions */}
    <div className="mt-5 px-5">
      <p className="font-display text-[15px] font-bold text-slate-900 dark:text-slate-50">Quick actions</p>
      <div className="mt-3 flex justify-between">
        {ACTIONS.map(({ icon: Icon, label }) => (
          <span key={label} className="flex w-[62px] flex-col items-center gap-1.5">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-slate-100 bg-white text-blue-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-blue-400">
              <Icon className="h-[22px] w-[22px]" />
            </span>
            <span className="text-[10.5px] font-medium text-slate-600 dark:text-slate-300">{label}</span>
          </span>
        ))}
      </div>
    </div>

    {/* Progress cards */}
    <div className="mt-5 grid grid-cols-2 gap-3 px-5">
      <div className="rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Accuracy</p>
        <div className="mt-2 flex items-center gap-3">
          <svg width="58" height="58" viewBox="0 0 36 36" aria-hidden>
            <circle cx="18" cy="18" r="15" fill="none" strokeWidth="5" className="stroke-slate-100 dark:stroke-slate-800" />
            <circle cx="18" cy="18" r="15" fill="none" strokeWidth="5" strokeLinecap="round" stroke="#FF6F07" strokeDasharray="68 94.2" transform="rotate(-90 18 18)" />
            <text x="18" y="21" textAnchor="middle" fontSize="9" fontWeight="700" className="fill-slate-900 dark:fill-slate-50">72%</text>
          </svg>
          <div className="space-y-1 text-[10.5px] text-slate-500 dark:text-slate-400">
            <p><b className="text-slate-800 dark:text-slate-100">FAR</b> 78%</p>
            <p><b className="text-slate-800 dark:text-slate-100">AUD</b> 70%</p>
            <p><b className="text-slate-800 dark:text-slate-100">TAX</b> 64%</p>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">This week</p>
        <p className="mt-2 flex items-center gap-1.5 font-display text-[20px] font-bold text-slate-900 dark:text-slate-50">
          <TrendingUp className="h-4 w-4 text-emerald-500" /> 148
        </p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">questions answered</p>
        <div className="mt-2.5 flex h-[26px] items-end gap-1">
          {[40, 65, 30, 80, 55, 95, 70].map((h, i) => (
            <span key={i} className={i === 5 ? 'flex-1 rounded-sm bg-blue-500' : 'flex-1 rounded-sm bg-slate-200 dark:bg-slate-700'} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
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
