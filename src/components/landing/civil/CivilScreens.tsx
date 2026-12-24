import React, { useId } from 'react';
import { BarChart3, BookOpen, Check, ClipboardList, Gamepad2, Home, Layers, ListChecks, TriangleAlert } from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { ALL_TRACKS } from '../../../lib/tracks';
import { StatusBar } from '../PhoneHome';

/**
 * Static mock screens for the /civil landing page device stage.
 * CivilDesktopHome is laid out at 1440 x 900 (MacBook scales it);
 * the two phone screens are laid out at 393 x 852 (IPhone scales them).
 * Sample data only.
 */

const MOCK = ALL_TRACKS.civil.mock;

export const CIVIL_PAPER_FACTS = [
  { code: 'CSTR', name: 'Structural Analysis and Design', when: 'Day 1' },
  { code: 'CMST', name: 'Mathematics, Surveying, Transportation and Construction', when: 'Day 2 morning' },
  { code: 'CHGE', name: 'Hydraulics and Geotechnical Engineering', when: 'Day 2 afternoon' },
].map((p) => ({
  ...p,
  items: MOCK.papers![p.code as 'CSTR']!,
  hours: MOCK.paperMinutes![p.code as 'CSTR']! / 60,
  weight: MOCK.weights![p.code as 'CSTR']!,
}));

/** Sample scores (correct answers), shared with the worked example on the page. */
const SAMPLE_CORRECT = [54, 60, 34];
export const SAMPLE_RESULT = CIVIL_PAPER_FACTS.map((p, i) => {
  const correct = SAMPLE_CORRECT[i];
  const score = (correct / p.items) * 100;
  return { ...p, correct, score, points: (score * p.weight) / 100 };
});
export const SAMPLE_AVERAGE = SAMPLE_RESULT.reduce((sum, p) => sum + p.points, 0);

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

const PROGRESS = [64, 71, 58];
const REVIEW = [
  { code: 'CSTR', topic: 'Shear and moment in beams' },
  { code: 'CMST', topic: 'Traverse adjustment' },
  { code: 'CHGE', topic: 'Bernoulli equation' },
];

export const CivilDesktopHome: React.FC = () => (
  <div className="flex h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <aside className="flex w-[256px] shrink-0 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-50 px-6 py-6 dark:border-slate-800/50">
        <AppMark size={38} />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-white">
            Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
          </p>
          <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">Civil Engineering</p>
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
        Your three papers
      </p>

      <div className="mt-6 grid grid-cols-3 gap-5">
        {CIVIL_PAPER_FACTS.map((p, i) => (
          <div key={p.code} className={`${card} p-6`}>
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[20px] font-bold text-slate-900 dark:text-slate-50">{p.code}</span>
              <span className="text-[14px] font-bold text-[#b8470a] dark:text-[#ff8a3d]">{p.weight}%</span>
            </div>
            <p className="mt-2 h-[44px] text-[14px] leading-snug text-slate-600 dark:text-slate-300">{p.name}</p>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${PROGRESS[i]}%` }} />
            </div>
            <p className="mt-2 text-[12px] font-semibold text-slate-500 dark:text-slate-400">{PROGRESS[i]}% accuracy</p>
          </div>
        ))}
      </div>

      <div className={`${card} mt-6 p-6`}>
        <p className="font-display text-[17px] font-bold text-slate-900 dark:text-slate-50">Review next</p>
        <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
          {REVIEW.map((r) => (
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

const ARROWS = [40, 68, 96, 124, 152, 180, 208, 236, 264];

/** Simply supported beam, 6 m span, 20 kN/m uniform load. Pin left, roller right. */
const BeamFigure: React.FC = () => {
  const head = useId();
  return (
    <svg
      viewBox="0 0 304 138"
      className="w-full text-slate-800 dark:text-slate-100"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      role="img"
      aria-label="Simply supported beam, 6 metre span, carrying 20 kilonewtons per metre over its whole length"
    >
      <defs>
        <marker id={head} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="#e8620c" stroke="none" />
        </marker>
      </defs>
      <text x="152" y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e8620c" stroke="none">
        w = 20 kN/m
      </text>
      <path d="M40 22H264" stroke="#e8620c" />
      {ARROWS.map((x) => (
        <path key={x} d={`M${x} 22V55`} stroke="#e8620c" markerEnd={`url(#${head})`} />
      ))}
      <rect x="40" y="56" width="224" height="11" rx="1.5" className="fill-slate-200 dark:fill-slate-700" />
      {/* pin and roller supports */}
      <path d="M40 67 30 84H50Z M26 85H54" />
      <circle cx="264" cy="75" r="8" />
      <path d="M250 85H278" />
      <path d="M28 85 22 91M36 85 30 91M44 85 38 91M52 85 46 91M254 85 248 91M262 85 256 91M270 85 264 91M278 85 272 91" strokeWidth={1} />
      {/* span dimension */}
      <path d="M40 101V117M264 101V117M40 109H264M36 113 44 105M260 113 268 105" strokeWidth={1} />
      <text x="152" y="128" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor" stroke="none">
        L = 6 m
      </text>
      <g fontSize="12" fontWeight="700" fill="currentColor" stroke="none">
        <text x="14" y="66">A</text>
        <text x="280" y="66">B</text>
      </g>
    </svg>
  );
};

/** iPhone screen: the beam problem with its drawing and worked solution. */
export const CivilPhoneProblem: React.FC = () => (
  <div className="flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="border-b border-slate-100 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-900">
      <span className="text-[12px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">CSTR · Practice</span>
    </div>
    <div className="space-y-3 px-4 py-4">
      <div className={`${card} p-4`}>
        <p className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-50">
          What is the maximum bending moment in this simply supported beam?
        </p>
        <div className="mt-3">
          <BeamFigure />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[14px]">
          {['60 kN·m', '90 kN·m', '120 kN·m', '180 kN·m'].map((c, i) => (
            <span
              key={c}
              className={
                i === 1
                  ? 'flex items-center justify-between rounded-xl border-2 border-teal-500 bg-teal-50 px-3 py-2 font-bold text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
                  : 'rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
              }
            >
              <span>
                {'ABCD'[i]}. {c}
              </span>
              {i === 1 && <Check className="h-4 w-4" strokeWidth={3} />}
            </span>
          ))}
        </div>
      </div>
      <div className={`${card} border-l-4 !border-l-teal-500 p-4`}>
        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">Worked solution</p>
        <dl className="mt-2 grid grid-cols-[72px_1fr] gap-y-1.5 text-[13.5px] leading-snug">
          <dt className="text-slate-500 dark:text-slate-400">Given</dt>
          <dd>w = 20 kN/m, L = 6 m</dd>
          <dt className="text-slate-500 dark:text-slate-400">Reactions</dt>
          <dd>R = wL/2 = 60 kN each</dd>
          <dt className="text-slate-500 dark:text-slate-400">Formula</dt>
          <dd>M = wL²/8, at midspan</dd>
          <dt className="text-slate-500 dark:text-slate-400">Substitute</dt>
          <dd>M = 20 × 6² / 8</dd>
          <dt className="text-slate-500 dark:text-slate-400">Answer</dt>
          <dd className="font-bold text-slate-900 dark:text-slate-50">M = 90 kN·m</dd>
        </dl>
      </div>
    </div>
  </div>
);

/** iPhone screen: a sample mock board result with the 35/35/30 weighting. */
export const CivilPhoneResult: React.FC = () => (
  <div className="flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="space-y-4 px-5 py-4">
      <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sample mock board result</p>
      <div className="rounded-3xl bg-navy p-6 text-warm-white">
        <p className="text-[13px] text-mist">Weighted average</p>
        <p className="font-display text-[54px] font-bold leading-none tabular-nums">{SAMPLE_AVERAGE.toFixed(1)}%</p>
        <p className="mt-3 inline-block rounded-full bg-teal-500 px-3 py-1 text-[13px] font-bold text-slate-900">
          Passing mark: {MOCK.passing}%
        </p>
      </div>
      {SAMPLE_RESULT.map((p) => (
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
