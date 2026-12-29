import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { isLicenseOpen, licenseCopy, visibleLicenses, type License } from '../../../data/licenses';
import type { Features } from '../../../shared/sync-keys';
import { APP_NAME } from '../../../lib/brand';
import { cn } from '../../../lib/utils';
import { MeanderField } from '../../common/Greek';
import { Reveal } from '../motion';
import { stagger } from '../tokens';

/**
 * Tiles are thirds of a row; pairs of halves at the start (and end) fill the rows exactly
 * for any number of licenses, so adding one never leaves a hole.
 */
function wideTile(index: number, count: number): boolean {
  if (count % 3 === 0) return false;
  if (count % 3 === 2) return index < 2;
  return index < 2 || index >= count - 2;
}

/** The same three colours as the feature cards. */
const TONES = {
  navy: { tile: 'bg-navy text-warm-white dark:ring-1 dark:ring-white/10', body: 'text-mist', check: 'text-blue-400', chip: 'bg-white/10', action: 'bg-blue-500 text-slate-900' },
  orange: { tile: 'bg-blue-500 text-slate-900', body: 'text-slate-900', check: 'text-slate-900', chip: 'bg-slate-900/10', action: 'bg-navy text-warm-white' },
  light: {
    tile: 'bg-white text-slate-900 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-50 dark:ring-slate-800',
    body: 'text-slate-600 dark:text-slate-300',
    check: 'text-blue-600 dark:text-blue-400',
    chip: 'bg-slate-100 dark:bg-slate-800',
    action: 'bg-navy text-warm-white dark:bg-blue-500 dark:text-slate-900',
  },
  emerald: {
    tile: 'bg-emerald-700 text-warm-white dark:bg-emerald-800 dark:ring-1 dark:ring-white/10',
    body: 'text-emerald-50/90',
    check: 'text-emerald-200',
    chip: 'bg-white/15',
    action: 'bg-white text-emerald-900',
  },
} as const;
/** Ordered so tiles next to or above each other differ. */
const ORDER: (keyof typeof TONES)[] = ['navy', 'orange', 'light', 'navy', 'orange', 'navy', 'orange', 'light'];

const Tile: React.FC<{ license: License; open: boolean; wide: boolean; tone: keyof typeof TONES }> = ({ license, open, wide, tone }) => {
  const t = TONES[tone];
  return (
    <Link
      to={license.path}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[32px] p-6 transition-transform duration-300 ease-out hover:-translate-y-1 active:translate-y-0 md:p-7 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950',
        t.tile,
      )}
    >
      {tone === 'navy' && <MeanderField className="text-white/[0.045]" />}
      <span className="relative flex items-start justify-between gap-3">
        <span className={cn('font-display font-bold leading-none tracking-tight', wide ? 'text-5xl md:text-6xl' : 'text-4xl')}>{license.brand}</span>
        <span aria-hidden className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full', t.action)}>
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </span>
      <span className="relative mt-3 block text-base font-semibold">{license.exam}</span>
      <span className={cn('relative mt-1 block text-sm', t.body)}>{license.audience}</span>

      <span className="relative mt-6 block flex-1 space-y-2">
        {licenseCopy(license, open).facts.map((fact) => (
          <span key={fact} className={cn('flex items-start gap-2.5 text-sm leading-snug', t.body)}>
            <Check className={cn('mt-0.5 h-4 w-4 shrink-0', t.check)} strokeWidth={2.5} aria-hidden />
            {fact}
          </span>
        ))}
      </span>

      <span className="relative mt-6 flex items-center justify-between gap-3 text-sm font-semibold">
        <span>{open ? 'See what’s inside' : 'Join the waitlist'}</span>
        <span className={cn('rounded-full px-3 py-1', t.chip)}>{open ? license.short : 'Coming soon'}</span>
      </span>
    </Link>
  );
};

/** Every license as a colour tile that opens its own page. */
export const LicenseGrid: React.FC<{ features: Features }> = ({ features }) => {
  const licenses = visibleLicenses(features);
  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {licenses.map((license, i) => {
          const wide = wideTile(i, licenses.length);
          return (
            <Reveal key={license.id} as="li" delay={stagger(i % 3, 0.08)} from={{ y: 28 }} className={wide ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Tile license={license} open={isLicenseOpen(license, features)} wide={wide} tone={license.id === 'civil-service' ? 'emerald' : ORDER[i % ORDER.length]} />
            </Reveal>
          );
        })}
      </ul>
      <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
        <span className="font-semibold text-slate-900 dark:text-slate-50">More licenses are on the way.</span> One {APP_NAME} account and one Pro plan
        cover them all.
      </p>
    </>
  );
};
