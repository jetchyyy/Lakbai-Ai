import React from 'react';
import { ArrowRight, BookOpen, ChevronRight, ClipboardList, Flame, Zap } from 'lucide-react';
import { MeanderField } from '../common/Greek';

export interface HomeSample {
  short: string;
  /** What today's review holds. */
  review: string;
  streak: number;
  subject: { code: string; name: string };
  mock: string;
}

/** The body of the app's Home (pages/Home.tsx) as a still for the landing phones. Sample data only. */
export const HomeStill: React.FC<{ sample: HomeSample }> = ({ sample: s }) => (
  <div>
    <div className="relative overflow-hidden rounded-3xl bg-navy p-6 text-warm-white">
      <MeanderField className="text-white/[0.045]" />
      <div className="relative">
        <p className="text-[14px] font-semibold text-orange-300">Today&rsquo;s review</p>
        <p className="mt-1 font-display text-[29px] font-bold leading-tight tracking-tight">12 items, about 6 min</p>
        <p className="mt-2 text-[14px] text-mist">{s.review}</p>
        <span className="mt-5 flex h-[52px] items-center justify-center gap-2 rounded-xl bg-blue-500 text-[16px] font-semibold text-slate-900">
          Start review <ArrowRight className="h-5 w-5" />
        </span>
      </div>
    </div>

    <div className="mt-6 flex items-center gap-5 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <p className="flex shrink-0 items-center gap-2 text-[14px] font-semibold text-slate-800 dark:text-slate-100">
        <Flame className="h-5 w-5 fill-amber-500 text-amber-500" /> {s.streak}-day streak
      </p>
      <div className="flex-1">
        <p className="mb-1.5 text-right text-[12px] text-slate-600 dark:text-slate-300">
          <b>14 of 20</b> questions
        </p>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full w-[70%] rounded-full bg-teal-500" />
        </div>
      </div>
    </div>

    <p className="mb-3 mt-6 font-display text-[18px] font-bold text-slate-900 dark:text-slate-50">Keep going</p>
    <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
      {[
        { icon: BookOpen, title: `Study ${s.subject.code}`, note: s.subject.name },
        { icon: Zap, title: 'Daily Challenge', note: '10 questions, the same set for everyone' },
        { icon: ClipboardList, title: s.mock, note: `Test yourself under ${s.short} exam conditions` },
      ].map(({ icon: Icon, title, note }) => (
        <div key={title} className="flex items-center gap-4 px-4 py-3.5">
          <Icon className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold text-slate-900 dark:text-slate-50">{title}</p>
            <p className="truncate text-[12px] text-slate-500 dark:text-slate-400">{note}</p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
        </div>
      ))}
    </div>
  </div>
);
