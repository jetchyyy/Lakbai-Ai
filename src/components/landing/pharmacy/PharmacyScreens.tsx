import React from 'react';
import { BarChart3, BookOpen, ClipboardList, Gamepad2, Home, Layers, ListChecks, TriangleAlert } from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { StatusBar } from '../PhoneHome';
import { ProblemScreen } from '../engineering/Screens';
import { PHARMACY_FACTS, PHARMACY_PASSING, PHARMACY_SAMPLE } from './pharmacyFacts';

/** Static mock screens for the /pharmacy device stage. Sample data only. */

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

const ACCURACY = [78, 72, 81, 69, 75, 74];

const REVIEW_NEXT = [
  { code: 'PPRAC', topic: 'Alligation & IV drip rates' },
  { code: 'PCOL', topic: 'Half-life & clearance' },
  { code: 'PQAQC', topic: 'Beer-Lambert & HPLC' },
];

/** Clean inline SVG plasma concentration-time curve for the solved PhLE sample card. */
const PkDecayCurve: React.FC = () => (
  <svg
    viewBox="0 0 280 112"
    className="w-full h-auto rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800"
    aria-label="First-order plasma concentration decay curve showing half-life at 10 hours"
  >
    {/* Axes */}
    <line x1="34" y1="14" x2="34" y2="90" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
    <line x1="34" y1="90" x2="262" y2="90" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
    {/* Half-life guide lines */}
    <line x1="34" y1="54" x2="112" y2="54" stroke="#0d9488" strokeDasharray="3 3" strokeWidth="1.2" />
    <line x1="112" y1="54" x2="112" y2="90" stroke="#0d9488" strokeDasharray="3 3" strokeWidth="1.2" />
    {/* Exponential decay curve */}
    <path
      d="M 34 20 Q 80 44, 112 54 T 254 84"
      fill="none"
      stroke="#3b82f6"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Key points */}
    <circle cx="34" cy="20" r="3.5" fill="#3b82f6" />
    <circle cx="112" cy="54" r="4" fill="#0d9488" />
    {/* Labels */}
    <text x="10" y="24" fontSize="9" fill="currentColor" opacity="0.7" fontFamily="monospace">C0</text>
    <text x="6" y="57" fontSize="9" fill="#0d9488" fontWeight="700" fontFamily="monospace">½C0</text>
    <text x="96" y="103" fontSize="9" fill="#0d9488" fontWeight="700" fontFamily="monospace">t½ = 10 h</text>
    <text x="234" y="103" fontSize="9" fill="currentColor" opacity="0.6" fontFamily="monospace">Time</text>
  </svg>
);

export const PharmacyDesktop: React.FC = () => (
  <div className="flex h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <aside className="flex w-[256px] shrink-0 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-50 px-6 py-6 dark:border-slate-800/50">
        <AppMark size={38} />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-white">
            Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
          </p>
          <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">Pharmacist (PhLE)</p>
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
        Six modules, two days
      </p>

      <div className="mt-5 grid grid-cols-3 gap-4">
        {PHARMACY_FACTS.map((p, i) => (
          <div key={p.code} className={`${card} p-5`}>
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[18px] font-bold text-slate-900 dark:text-slate-50">{p.code}</span>
              <span className="text-[13px] font-bold text-[#b8470a] dark:text-[#ff8a3d]">{p.weight}%</span>
            </div>
            <p className="mt-1.5 h-[38px] text-[13px] leading-snug text-slate-600 dark:text-slate-300">{p.name}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${ACCURACY[i]}%` }} />
            </div>
            <p className="mt-1.5 text-[12px] font-semibold text-slate-500 dark:text-slate-400">{ACCURACY[i]}% accuracy</p>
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
              <span className="rounded-xl bg-blue-500 px-5 py-2 text-[13px] font-bold text-slate-900">Practice</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  </div>
);

export const PharmacyResult: React.FC = () => (
  <div className="flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="space-y-3 px-5 py-4">
      <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sample mock board result</p>
      <div className="rounded-3xl bg-navy p-5 text-warm-white">
        <p className="text-[13px] text-mist">General weighted average</p>
        <p className="font-display text-[48px] font-bold leading-none tabular-nums">{PHARMACY_SAMPLE.average.toFixed(1)}%</p>
        <p className="mt-3 inline-block rounded-full bg-teal-500 px-3 py-1 text-[12px] font-bold text-slate-900">
          Pass: {PHARMACY_PASSING.passing}% GWA · ≥ {PHARMACY_PASSING.minPaper}% each
        </p>
      </div>
      <div className="space-y-2">
        {PHARMACY_SAMPLE.papers.map((p) => (
          <div key={p.code} className={`${card} px-4 py-2.5`}>
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[14px] font-bold">{p.code}</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {p.weight}% · {p.points.toFixed(1)} pts
              </span>
              <span className="font-display text-[17px] font-bold tabular-nums">{p.score.toFixed(0)}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${p.score}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const PharmacyProblem: React.FC = () => (
  <ProblemScreen
    code="PCOL"
    question="A drug (Vd = 40 L) has a clearance of 2.77 L/h. What is its elimination half-life (t1/2)?"
    figure={<PkDecayCurve />}
    options={['5 h', '10 h', '14.4 h', '20 h']}
    answer={1}
    steps={[
      ['Formula', 'ke = Cl / Vd'],
      ['Rate', '2.77 / 40 = 0.0693 /h'],
      ['Half-life', '0.693 / 0.0693'],
      ['Answer', '10 h'],
    ]}
  />
);
