import React from 'react';
import { ChevronDown, type LucideIcon } from 'lucide-react';
import { Reveal } from '../motion';
import { stagger } from '../tokens';
import type { PaperFact, SampleResult } from './papers';

const ACCENT = 'text-[#b8470a] dark:text-[#ff8a3d]';

/** Weight bar drawn to scale, then one card per paper. */
export const PaperCards: React.FC<{ facts: PaperFact[] }> = ({ facts }) => (
  <>
    {/* Weight bar, drawn to scale */}
    <div aria-hidden className="mb-4 flex gap-1">
      {facts.map((p) => (
        <div key={p.code} style={{ flexGrow: p.weight, flexBasis: 0 }}>
          <div className="h-2 rounded-full bg-[#ff8a3d]" />
          <p className="mt-1.5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
            {p.code} {p.weight}%
          </p>
        </div>
      ))}
    </div>

    <div className={`grid gap-4 ${facts.length === 2 ? 'md:grid-cols-2' : facts.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
      {facts.map((p, i) => (
        <Reveal key={p.code} as="article" delay={stagger(i, 0.08)} from={{ y: 36, scale: 0.96 }}>
          <div className="h-full flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6">
            <p className={`font-mono text-sm font-bold ${ACCENT}`}>
              {p.code} · {p.when}
            </p>
            <h3 className="mt-2 flex-1 font-display font-bold text-lg leading-snug text-slate-900 dark:text-slate-50">
              {p.name}
            </h3>
            <dl className="mt-5 grid grid-cols-3 border-t border-slate-100 dark:border-slate-800 pt-4">
              {[
                ['Items', p.items],
                ['Hours', p.hours],
                ['Weight', `${p.weight}%`],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
                  <dd className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-slate-50">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      ))}
    </div>
  </>
);

export interface LandingFeature { icon: LucideIcon; title: string; blurb: string; soon?: boolean }

/** `open` hides the Soon tags: once a track is open, everything listed is live. */
export const FeatureGrid: React.FC<{ features: LandingFeature[]; open?: boolean }> = ({ features, open }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {features.map((feature, i) => {
      const Icon = feature.icon;
      return (
        <Reveal key={feature.title} delay={stagger(i)} from={{ y: 32, scale: 0.96 }}>
          <div className="h-full flex items-start gap-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center">
              <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-semibold text-slate-900 dark:text-slate-50">
                {feature.title}
                {feature.soon && !open && (
                  <span className="ml-2 inline-block rounded-full bg-amber-50 px-2 py-0.5 align-middle text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                    Soon
                  </span>
                )}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{feature.blurb}</p>
            </div>
          </div>
        </Reveal>
      );
    })}
  </div>
);

/** The weighted average worked out from sample scores. */
export const ScoreExample: React.FC<{ sample: SampleResult }> = ({ sample }) => (
  <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 p-4 sm:p-6">
    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Example scores, not a prediction</p>
    <table className="mt-2 w-full text-sm tabular-nums text-slate-700 dark:text-slate-200">
      <thead>
        <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
          <th className="py-2 font-semibold">Paper</th>
          <th className="py-2 font-semibold">Score</th>
          <th className="py-2 font-semibold">Weight</th>
          <th className="py-2 text-right font-semibold">Points</th>
        </tr>
      </thead>
      <tbody>
        {sample.papers.map((p) => (
          <tr key={p.code} className="border-t border-slate-200 dark:border-slate-800">
            <td className="py-2 font-mono font-bold">{p.code}</td>
            <td className="py-2">{p.score.toFixed(0)}%</td>
            <td className="py-2">{p.weight}%</td>
            <td className="py-2 text-right">{p.points.toFixed(1)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-slate-50">
          <td colSpan={3} className="py-2">
            Weighted average
          </td>
          <td className="py-2 text-right">{sample.average.toFixed(1)}%</td>
        </tr>
      </tfoot>
    </table>
  </div>
);

export const PromiseList: React.FC<{ promises: readonly { icon: LucideIcon; text: string }[] }> = ({ promises }) => (
  <ul className="space-y-3">
    {promises.map(({ icon: Icon, text }) => (
      <li key={text} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
        <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        </span>
        <span className="pt-1 leading-snug">{text}</span>
      </li>
    ))}
  </ul>
);

export const FaqList: React.FC<{ items: { q: string; a: React.ReactNode }[] }> = ({ items }) => (
  <div className="max-w-3xl space-y-3">
    {items.map((item, i) => (
      <Reveal key={item.q} delay={0.04 * (i + 1)}>
        <details className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 open:border-blue-200 dark:open:border-blue-900 transition-colors">
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <ChevronDown
              className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {item.a}
          </p>
        </details>
      </Reveal>
    ))}
  </div>
);
