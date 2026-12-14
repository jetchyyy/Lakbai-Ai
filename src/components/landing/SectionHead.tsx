import React from 'react';
import { Reveal } from './motion';
import { GreekKey } from '../common/Greek';
import { cn } from '../../lib/utils';

/** Section title: the small label slides in, then the heading rises. */
export const SectionHead: React.FC<{ eyebrow: string; title: React.ReactNode; tight?: boolean }> = ({ eyebrow, title, tight }) => (
  <div className={cn(tight ? 'mb-6' : 'mb-8 max-w-2xl')}>
    <Reveal from={{ x: -16 }} duration={0.6}>
      <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-600 dark:text-blue-400 mb-2">{eyebrow}</p>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 dark:text-slate-50 tracking-tight">{title}</h2>
    </Reveal>
    <GreekKey units={10} height={12} delay={0.2} className="mt-4 !w-[120px] text-blue-500" />
  </div>
);
