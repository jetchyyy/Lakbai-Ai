import React from 'react';
import { BarChart3, BookOpen, ClipboardList, Gamepad2, Home, Layers, ListChecks, TriangleAlert } from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { StatusBar } from '../PhoneHome';
import { ProblemScreen } from '../engineering/Screens';
import { CSE_PASSING, CSE_SAMPLE_RESULT } from './civilServiceFacts';

/** Static mock screens for the /civil-service landing page. Sample data only. */

const card = 'rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900';

const NAV = [
  { icon: Home, label: 'Home', active: true },
  { icon: BookOpen, label: 'Subtests' },
  { icon: ListChecks, label: 'Practice' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Gamepad2, label: 'Play' },
  { icon: ClipboardList, label: 'Mock exams' },
  { icon: TriangleAlert, label: 'Mistakes' },
  { icon: BarChart3, label: 'Analytics' },
];

const SUBTESTS = [
  { code: 'VERB', name: 'Verbal (English & Filipino)', level: 'Both levels', accuracy: 81 },
  { code: 'NUMA', name: 'Numerical (no calculator)', level: 'Both levels', accuracy: 74 },
  { code: 'ANLY', name: 'Analytical reasoning', level: 'Professional', accuracy: 77 },
  { code: 'CLER', name: 'Clerical operations', level: 'Subprofessional', accuracy: 84 },
  { code: 'GINF', name: 'General Information', level: 'Both levels', accuracy: 79 },
];

const REVIEW_NEXT = [
  { code: 'NUMA', topic: 'Rate & percent word problems (hand method)' },
  { code: 'ANLY', topic: 'Data interpretation & assumptions' },
  { code: 'VERB', topic: 'Filipino sentence structure & reading' },
];

/** Visual breakdown of the no-calculator hand method for the Numerical sample card. */
const HandMethodFigure: React.FC = () => (
  <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3 dark:border-emerald-500/20 dark:bg-emerald-950/30">
    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
      <span>Hand method</span>
      <span>No calculator</span>
    </div>
    <div className="mt-2 grid grid-cols-3 gap-1.5 text-center font-mono text-[11px]">
      <div className="rounded-lg bg-white px-2 py-1.5 font-semibold text-slate-800 dark:bg-slate-900 dark:text-slate-100">
        40 min
        <span className="block text-[10px] text-emerald-700 dark:text-emerald-400">24 forms</span>
      </div>
      <div className="rounded-lg bg-white px-2 py-1.5 font-semibold text-slate-800 dark:bg-slate-900 dark:text-slate-100">
        40 min
        <span className="block text-[10px] text-emerald-700 dark:text-emerald-400">+24</span>
      </div>
      <div className="rounded-lg bg-white px-2 py-1.5 font-semibold text-slate-800 dark:bg-slate-900 dark:text-slate-100">
        40 min
        <span className="block text-[10px] text-emerald-700 dark:text-emerald-400">+24 = 72</span>
      </div>
    </div>
  </div>
);

/** Clean inline SVG bar chart for the Data Interpretation sample card. */
const QuarterlyBarChart: React.FC = () => {
  const bars = [
    { label: 'Q1', value: 120, height: 48, highlight: true },
    { label: 'Q2', value: 150, height: 60, highlight: false },
    { label: 'Q3', value: 180, height: 72, highlight: true },
    { label: 'Q4', value: 150, height: 60, highlight: false },
  ];

  return (
    <svg
      viewBox="0 0 280 118"
      className="h-auto w-full rounded-xl border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
      aria-label="Bar chart of quarterly requests: Q1 is 120, Q2 is 150, Q3 is 180, Q4 is 150"
    >
      <text x="14" y="16" fontSize="9" fontWeight="700" fill="currentColor" opacity="0.7">
        Office requests by quarter
      </text>
      <line x1="24" y1="92" x2="264" y2="92" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
      {bars.map((b, idx) => {
        const x = 44 + idx * 56;
        const y = 92 - b.height;
        return (
          <g key={b.label}>
            <rect
              x={x}
              y={y}
              width="32"
              height={b.height}
              rx="4"
              fill={b.highlight ? '#059669' : '#94a3b8'}
              fillOpacity={b.highlight ? 0.92 : 0.45}
            />
            <text
              x={x + 16}
              y={y - 4}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="monospace"
              fill={b.highlight ? '#059669' : 'currentColor'}
              opacity={b.highlight ? 1 : 0.7}
            >
              {b.value}
            </text>
            <text x={x + 16} y="106" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="currentColor" opacity="0.75">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const CivilServiceDesktop: React.FC = () => (
  <div className="flex h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <aside className="flex w-[256px] shrink-0 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-50 px-6 py-6 dark:border-slate-800/50">
        <AppMark size={38} />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-white">
            Lakbai <span className="text-emerald-700 dark:text-emerald-400">AI</span>
          </p>
          <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">Civil Service (CSE)</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-5">
        {NAV.map(({ icon: Icon, label, active }) => (
          <span
            key={label}
            className={
              active
                ? 'flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3 text-[14px] font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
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
        Professional &amp; Subprofessional
      </p>

      <div className="mt-5 grid grid-cols-5 gap-3">
        {SUBTESTS.map((s) => (
          <div key={s.code} className={`${card} p-4`}>
            <div className="flex items-baseline justify-between gap-1">
              <span className="font-mono text-[16px] font-bold text-slate-900 dark:text-slate-50">{s.code}</span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">{s.level}</span>
            </div>
            <p className="mt-1.5 h-[36px] text-[12px] leading-snug text-slate-600 dark:text-slate-300">{s.name}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500" style={{ width: `${s.accuracy}%` }} />
            </div>
            <p className="mt-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{s.accuracy}% accuracy</p>
          </div>
        ))}
      </div>

      <div className={`${card} mt-5 p-5`}>
        <p className="font-display text-[17px] font-bold text-slate-900 dark:text-slate-50">Review next</p>
        <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
          {REVIEW_NEXT.map((r) => (
            <li key={r.topic} className="flex items-center gap-4 py-3">
              <span className="w-16 font-mono text-[13px] font-bold text-slate-500 dark:text-slate-400">{r.code}</span>
              <span className="flex-1 text-[15px] font-semibold text-slate-800 dark:text-slate-100">{r.topic}</span>
              <span className="rounded-xl bg-emerald-600 px-5 py-2 text-[13px] font-bold text-white">Practice</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  </div>
);

/** Screen 3: result screen for a 150-item Professional paper with a percent for each subtest and "80 to pass". */
export const CivilServiceResult: React.FC = () => (
  <div className="flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="space-y-3 px-5 py-4">
      <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sample mock exam result</p>
      <div className="rounded-3xl bg-navy p-5 text-warm-white">
        <p className="text-[13px] text-mist">{CSE_SAMPLE_RESULT.totalItems}-item Professional paper (est.)</p>
        <p className="mt-1 font-display text-[48px] font-bold leading-none tabular-nums">
          {CSE_SAMPLE_RESULT.overallPercent.toFixed(1)}%
        </p>
        <p className="mt-1 text-[12px] text-mist">
          {CSE_SAMPLE_RESULT.totalCorrect} of {CSE_SAMPLE_RESULT.totalItems} items
        </p>
        <p className="mt-3 inline-block rounded-full bg-emerald-500 px-3 py-1 text-[12px] font-bold text-slate-950">
          {CSE_PASSING} to pass
        </p>
      </div>
      <div className="space-y-2.5">
        {CSE_SAMPLE_RESULT.subtests.map((s) => (
          <div key={s.code} className={`${card} px-4 py-3`}>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-mono text-[14px] font-bold">{s.code}</span>
                <span className="ml-2 text-[11px] text-slate-500 dark:text-slate-400">{s.name}</span>
              </div>
              <span className="font-display text-[17px] font-bold tabular-nums">{s.percent}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500" style={{ width: `${s.percent}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Screen 1: numerical word problem with the hand method (no calculator). */
export const CivilServiceNumerical: React.FC = () => (
  <ProblemScreen
    code="NUMA"
    question="A clerk processes 24 forms in 40 minutes. At the same rate, how many forms can she process in 2 hours?"
    figure={<HandMethodFigure />}
    options={['48', '60', '72', '96']}
    answer={2}
    steps={[
      ['Convert', '2 hours = 120 minutes'],
      ['Group', '120 / 40 = 3 blocks'],
      ['Multiply', '24 × 3 = 72 forms'],
      ['Answer', '72'],
    ]}
  />
);

/** Screen 2: data interpretation item with a small bar chart. */
export const CivilServiceDataInterpretation: React.FC = () => (
  <ProblemScreen
    code="ANLY"
    question="The chart shows quarterly requests at a local office. By what percent did requests rise from Q1 to Q3?"
    figure={<QuarterlyBarChart />}
    options={['25%', '33%', '50%', '60%']}
    answer={2}
    steps={[
      ['Read chart', 'Q1 = 120, Q3 = 180'],
      ['Find rise', '180 − 120 = 60'],
      ['Divide', '60 / 120 = 1/2 = 50%'],
      ['Answer', '50%'],
    ]}
  />
);
