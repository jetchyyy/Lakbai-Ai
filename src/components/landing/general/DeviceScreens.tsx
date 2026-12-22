import React from 'react';
import {
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  Gamepad2,
  Home,
  Layers,
  ListChecks,
  Timer,
  TriangleAlert,
  TrendingUp,
} from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { Ody } from '../../common/Ody';
import { CoinIcon } from '../../play/CoinIcon';
import { StatusBar } from '../PhoneHome';
import { visibleLicenses, isLicenseOpen } from '../../../data/licenses';
import { usePublicFeatures } from '../publicData';
import { SITE_CERTS, SITE_SUBJECTS } from '../../../data/siteStats';

/**
 * Stills for the general landing hero. Sample data only.
 * DesktopHome is laid out at 1440 x 900 (MacBook scales it); LicensePicker at 393 x 852 (IPhone).
 */

const NAV = [
  { icon: Home, label: 'Home', active: true },
  { icon: BookOpen, label: 'Subjects' },
  { icon: ListChecks, label: 'Practice' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Gamepad2, label: 'Play' },
  { icon: Timer, label: 'Mock exam' },
  { icon: TriangleAlert, label: 'Mistakes' },
  { icon: BarChart3, label: 'Analytics' },
];

const SUBJECT_SCORES = [78, 64, 70, 66, 59, 73];
const card = 'rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900';

export const DesktopHome: React.FC = () => (
  <div className="flex h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    {/* Sidebar */}
    <aside className="flex w-[256px] shrink-0 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-50 px-6 py-6 dark:border-slate-800/50">
        <AppMark size={38} />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-white">
            Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
          </p>
          <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">CEEPA · CPALE</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-5">
        {NAV.map(({ icon: Icon, label, active }) => (
          <span
            key={label}
            className={
              active
                ? 'flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-[14px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                : 'flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-medium text-slate-600 dark:text-slate-300'
            }
          >
            <Icon className="h-[18px] w-[18px]" />
            {label}
          </span>
        ))}
      </nav>
      <div className="m-4 rounded-2xl bg-navy p-4 text-warm-white">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-400">Pro</p>
        <p className="mt-1 text-[13px] leading-snug text-mist">Unlimited questions and every mock board.</p>
      </div>
    </aside>

    {/* Main */}
    <main className="flex-1 overflow-hidden">
      <div className="flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/80 px-10 dark:border-slate-800 dark:bg-slate-900/80">
        <p className="font-display text-[16px] font-semibold text-slate-700 dark:text-slate-200">Home</p>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[14px] font-bold text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
            <Flame className="h-4 w-4" /> 12
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[14px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <CoinIcon className="h-4 w-4" /> 86
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-[13px] font-bold text-slate-900">AM</span>
        </span>
      </div>

      <div className="grid grid-cols-[1fr_340px] gap-6 px-10 py-8">
        <div className="space-y-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Sunday, December 13</p>
            <p className="mt-1 font-display text-[34px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Good evening, <span className="font-bold">Ana</span>!
            </p>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-navy px-7 py-6 text-warm-white">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-400">Daily challenge · CPALE</p>
              <p className="mt-1.5 font-display text-[24px] font-bold">10 questions</p>
              <p className="text-[14px] text-mist">FAR, AUD and Tax · about 5 min</p>
            </div>
            <span className="rounded-xl bg-blue-500 px-6 py-3 text-[15px] font-bold text-slate-900">Start</span>
          </div>

          <div className={`${card} p-6`}>
            <p className="font-display text-[17px] font-bold text-slate-900 dark:text-slate-50">Subjects</p>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-4">
              {SITE_SUBJECTS.map((s, i) => (
                <div key={s.code}>
                  <div className="flex justify-between text-[13px]">
                    <span className="font-bold text-slate-800 dark:text-slate-100">{s.code}</span>
                    <span className="font-semibold text-slate-500 dark:text-slate-400">{SUBJECT_SCORES[i] ?? 70}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${SUBJECT_SCORES[i] ?? 70}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className={`${card} p-6`}>
            <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">This week</p>
            <p className="mt-2 flex items-center gap-2 font-display text-[30px] font-bold text-slate-900 dark:text-slate-50">
              <TrendingUp className="h-6 w-6 text-emerald-500" /> 148
            </p>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">questions answered</p>
            <div className="mt-4 flex h-[70px] items-end gap-2">
              {[40, 65, 30, 80, 55, 95, 70].map((h, i) => (
                <span key={i} className={i === 5 ? 'flex-1 rounded bg-blue-500' : 'flex-1 rounded bg-slate-200 dark:bg-slate-700'} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="flex items-end gap-3 overflow-hidden rounded-2xl bg-blue-50 px-5 pt-4 dark:bg-blue-500/10">
            <Ody expression="happy" size={104} decorative className="-mb-1 shrink-0" />
            <div className="mb-5 rounded-2xl bg-white px-4 py-3 shadow-sm dark:bg-slate-900">
              <p className="text-[13px] font-bold text-blue-600 dark:text-blue-400">Ody</p>
              <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-300">Two more days to a 14-day streak.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
);

/** Phone still: picking a license (the general product's entry point). */
export const LicensePicker: React.FC = () => {
  const features = usePublicFeatures();
  return (
  <div className="relative h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="px-5 pt-3">
      <span className="flex items-center gap-2.5">
        <AppMark size={34} />
        <span className="font-display text-[17px] font-bold text-slate-900 dark:text-slate-50">
          Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
        </span>
      </span>
      <p className="mt-6 font-display text-[27px] font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
        Choose your license
      </p>
      <p className="mt-1 text-[14px] text-slate-500 dark:text-slate-400">One account for every board exam.</p>

      <div className="mt-5 space-y-3">
        {visibleLicenses(features).map((l, i) => {
          const selected = i === 0;
          return (
            <div
              key={l.id}
              className={
                selected
                  ? 'flex items-center gap-3 rounded-2xl border-2 border-blue-500 bg-white p-4 dark:bg-slate-900'
                  : 'flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
              }
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-display text-[12px] font-extrabold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                {l.short}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[16px] font-bold text-slate-900 dark:text-slate-50">{l.brand}</span>
                <span className="block text-[12.5px] text-slate-500 dark:text-slate-400">{l.exam}</span>
              </span>
              {selected ? (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-slate-900">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
              ) : !isLicenseOpen(l, features) ? (
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                  Soon
                </span>
              ) : (
                <ChevronRight className="h-5 w-5 text-slate-300" />
              )}
            </div>
          );
        })}
        {SITE_CERTS.length > 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-4 dark:border-slate-700">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Also in CEEPA</p>
            <p className="mt-1 text-[14px] font-semibold text-slate-700 dark:text-slate-200">{SITE_CERTS.map((c) => c.code).join(' · ')}</p>
          </div>
        )}
      </div>
    </div>
    <div className="absolute inset-x-5 bottom-10">
      <span className="flex h-14 items-center justify-center rounded-2xl bg-blue-500 font-display text-[16px] font-bold text-slate-900">Continue</span>
    </div>
  </div>
  );
};
