import React, { useId, useState } from 'react';
import { cn } from '../../../lib/utils';
import { MEDTECH_FACTS, MEDTECH_PASSING, medtechResult, parseScore, type MedtechResult } from './medtechFacts';

const { average: passing, floor, mltFloor, weightBar } = MEDTECH_PASSING;

const HEADINGS = { pass: 'Passed', caution: 'Passed with caution', fail: 'Not passed' } as const;
const TONES = {
  pass: 'bg-emerald-400 text-slate-900',
  caution: 'bg-amber-400 text-slate-900',
  fail: 'bg-red-200 text-red-900',
} as const;

function explain({ average, outcome, belowFloor, below75Weight, mltEligible }: MedtechResult): string {
  if (outcome === 'pass') {
    return `The weighted average is ${passing}% or higher and no subject is below ${floor}%.`;
  }
  if (outcome === 'caution') {
    return `The weighted average is ${passing}% or higher and no subject is below ${floor}%, but ${below75Weight}% of the exam weight is below ${passing}%. RA 5527 Sec. 19 bars candidates who failed in ${weightBar}% or more by relative weight without defining "failed" there — check PRC's official rating.`;
  }
  const reasons = [
    average < passing && `the average is below ${passing}%`,
    belowFloor.length > 0 && `${belowFloor.join(' and ')} ${belowFloor.length > 1 ? 'are' : 'is'} below ${floor}%`,
  ].filter(Boolean);
  const mlt = mltEligible
    ? ` With a general rating of at least ${mltFloor}%, you may qualify for Medical Laboratory Technician registration without examination (RA 5527 Sec. 21).`
    : '';
  return `This is not a pass because ${reasons.join(' and ')}.${mlt}`;
}

/** "Will I pass?": six scores in, weighted average and pass / caution / fail out. Nothing is saved. */
export const PassCalculator: React.FC = () => {
  const id = useId();
  const [values, setValues] = useState<string[]>(() => MEDTECH_FACTS.map(() => ''));
  const scores = values.map(parseScore);
  const missing = scores.filter((s) => s === null).length;
  const result = missing === 0 ? medtechResult(scores as number[]) : null;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 text-left dark:border-slate-800 dark:bg-slate-900 sm:p-7">
      <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">Will I pass?</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Enter a score from 0 to 100 for each subject.</p>

      <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
        {MEDTECH_FACTS.map((p, i) => {
          const invalid = values[i].trim() !== '' && scores[i] === null;
          return (
            <div key={p.code} className="flex items-center justify-between gap-3 py-2">
              <label htmlFor={`${id}-${p.code}`} className="min-w-0 text-sm font-medium leading-snug text-slate-900 dark:text-slate-100">
                {p.name} <span className="whitespace-nowrap font-normal text-slate-500 dark:text-slate-400">{p.weight}%</span>
              </label>
              <input
                id={`${id}-${p.code}`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                maxLength={6}
                value={values[i]}
                onChange={(e) => setValues((prev) => prev.map((v, j) => (j === i ? e.target.value : v)))}
                aria-invalid={invalid || undefined}
                className={cn(
                  'h-11 w-20 shrink-0 rounded-xl border bg-white px-3 text-right text-base font-semibold tabular-nums text-slate-900 dark:bg-slate-950 dark:text-slate-50',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500',
                  invalid ? 'border-red-500' : 'border-slate-300 dark:border-slate-700',
                )}
              />
            </div>
          );
        })}
      </div>

      <div role="status" className="mt-4 min-h-[9.5rem] rounded-2xl bg-navy p-5 text-warm-white dark:ring-1 dark:ring-white/15">
        {result ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-4xl font-bold tabular-nums">{(Math.floor(result.average * 100) / 100).toFixed(2)}%</p>
              <p className={cn('rounded-full px-3 py-1 text-sm font-bold', TONES[result.outcome])}>{HEADINGS[result.outcome]}</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-mist">{explain(result)}</p>
          </>
        ) : (
          <>
            <p className="font-display text-lg font-bold">
              {missing === 6 ? 'Your result shows here' : `${missing} ${missing === 1 ? 'score' : 'scores'} to go`}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              To pass: a {passing}% weighted average with no subject below {floor}%.
            </p>
          </>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        An estimate based on RA 5527 Sections 19 and 21. Only PRC&apos;s report of rating is official. Your scores stay on this page.
      </p>
    </div>
  );
};
