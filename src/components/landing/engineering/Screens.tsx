import React from 'react';
import { BarChart3, BookOpen, Check, ClipboardList, Gamepad2, Home, Layers, ListChecks, TriangleAlert } from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { StatusBar } from '../PhoneHome';
import type { PaperFact, SampleResult } from './papers';

/** Static mock screens for the engineering landing pages. Sample data only. */

const card = 'rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900';

const NAV = [
  { icon: Home, label: 'Home', active: true },
  { icon: BookOpen, label: 'Subjects' },
  { icon: ListChecks, label: 'Practice' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Gamepad2, label: 'Play' },
  { icon: ClipboardList, label: 'Mock boards' },
  { icon: TriangleAlert, label: 'Mistakes' },
  { icon: BarChart3, label: 'Analytics' },
];

/** Laptop screen: the papers of one license, laid out at 1440 x 900. */
export const DashboardScreen: React.FC<{ license: string; facts: PaperFact[]; accuracy: number[]; review: { code: string; topic: string }[] }> = ({ license, facts, accuracy, review }) => (
  <div className="flex h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <aside className="flex w-[256px] shrink-0 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-50 px-6 py-6 dark:border-slate-800/50">
        <AppMark size={38} />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-white">
            Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
          </p>
          <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">{license}</p>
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
    </aside>

    <main className="flex-1 overflow-hidden px-10 py-8">
      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Sample dashboard</p>
      <p className="mt-1 font-display text-[34px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Your {['two', 'three', 'four'][facts.length - 2]} papers
      </p>

      <div className="mt-6 grid auto-cols-fr grid-flow-col gap-5">
        {facts.map((p, i) => (
          <div key={p.code} className={`${card} p-6`}>
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[20px] font-bold text-slate-900 dark:text-slate-50">{p.code}</span>
              <span className="text-[14px] font-bold text-[#b8470a] dark:text-[#ff8a3d]">{p.weight}%</span>
            </div>
            <p className="mt-2 h-[44px] text-[14px] leading-snug text-slate-600 dark:text-slate-300">{p.name}</p>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${accuracy[i]}%` }} />
            </div>
            <p className="mt-2 text-[12px] font-semibold text-slate-500 dark:text-slate-400">{accuracy[i]}% accuracy</p>
          </div>
        ))}
      </div>

      <div className={`${card} mt-6 p-6`}>
        <p className="font-display text-[17px] font-bold text-slate-900 dark:text-slate-50">Review next</p>
        <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
          {review.map((r) => (
            <li key={r.topic} className="flex items-center gap-4 py-4">
              <span className="w-14 font-mono text-[13px] font-bold text-slate-500 dark:text-slate-400">{r.code}</span>
              <span className="flex-1 text-[15px] font-semibold text-slate-800 dark:text-slate-100">{r.topic}</span>
              <span className="rounded-xl bg-blue-500 px-5 py-2 text-[13px] font-bold text-slate-900">Practice</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  </div>
);

/** Phone screen: one solved problem with its drawing, laid out at 393 x 852. */
export const ProblemScreen: React.FC<{ code: string; question: string; figure: React.ReactNode; options: string[]; answer: number; steps: [string, string][] }> = ({ code, question, figure, options, answer, steps }) => (
  <div className="flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="border-b border-slate-100 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-900">
      <span className="text-[12px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">{code} · Practice</span>
    </div>
    <div className="space-y-3 px-4 py-4">
      <div className={`${card} p-4`}>
        <p className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-50">
          {question}
        </p>
        <div className="mt-3">
          {figure}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[14px]">
          {options.map((c, i) => (
            <span
              key={c}
              className={
                i === answer
                  ? 'flex items-center justify-between rounded-xl border-2 border-teal-500 bg-teal-50 px-3 py-2 font-bold text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
                  : 'rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
              }
            >
              <span>
                {'ABCD'[i]}. {c}
              </span>
              {i === answer && <Check className="h-4 w-4" strokeWidth={3} />}
            </span>
          ))}
        </div>
      </div>
      <div className={`${card} border-l-4 !border-l-teal-500 p-4`}>
        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">Worked solution</p>
        <dl className="mt-2 grid grid-cols-[72px_1fr] gap-y-1.5 text-[13.5px] leading-snug">
          {steps.map(([name, text], i) => (
            <React.Fragment key={name}>
              <dt className="text-slate-500 dark:text-slate-400">{name}</dt>
              <dd className={i === steps.length - 1 ? 'font-bold text-slate-900 dark:text-slate-50' : undefined}>{text}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>
    </div>
  </div>
);

/** Phone screen: a sample weighted mock board result, laid out at 393 x 852. */
export const ResultScreen: React.FC<{ sample: SampleResult; passing: number }> = ({ sample, passing }) => (
  <div className="flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="space-y-4 px-5 py-4">
      <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sample mock board result</p>
      <div className="rounded-3xl bg-navy p-6 text-warm-white">
        <p className="text-[13px] text-mist">Weighted average</p>
        <p className="font-display text-[54px] font-bold leading-none tabular-nums">{sample.average.toFixed(1)}%</p>
        <p className="mt-3 inline-block rounded-full bg-teal-500 px-3 py-1 text-[13px] font-bold text-slate-900">
          Passing mark: {passing}%
        </p>
      </div>
      {sample.papers.map((p) => (
        <div key={p.code} className={`${card} p-4`}>
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[16px] font-bold">{p.code}</span>
            <span className="font-display text-[22px] font-bold tabular-nums">{p.score.toFixed(0)}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full rounded-full bg-blue-500" style={{ width: `${p.score}%` }} />
          </div>
          <p className="mt-2 text-[12.5px] text-slate-500 dark:text-slate-400">
            {p.correct} of {p.items} correct · weight {p.weight}% · {p.points.toFixed(1)} points
          </p>
        </div>
      ))}
    </div>
  </div>
);
