import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/common/Card';
import { markSeen, readSeen, useWhatsNew } from '../lib/whatsNew';
import type { WhatsNewKind } from '../data/whatsNew';
import { cn } from '../lib/utils';

const KIND: Record<WhatsNewKind, { label: string; className: string }> = {
  new: { label: 'New', className: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300' },
  improved: { label: 'Improved', className: 'bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300' },
  fixed: { label: 'Fixed', className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300' },
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' });

const WhatsNew: React.FC = () => {
  const { entries, unseen } = useWhatsNew();
  // Entries that were unseen when the page opened keep their highlight for this visit.
  const [freshIds] = useState(() => {
    const seen = new Set(readSeen().split(','));
    return new Set(entries.filter((e) => !seen.has(e.id)).map((e) => e.id));
  });

  useEffect(() => {
    if (unseen) markSeen(entries);
  }, [entries, unseen]);

  return (
    <PageWrapper>
      <div className="max-w-2xl w-full mx-auto">
        <header className="mb-6">
          <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-blue-500" aria-hidden /> What’s new
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">New features, improvements and fixes in the app.</p>
        </header>

        {entries.length === 0 ? (
          <Card className="p-6 text-center text-sm text-slate-500">Nothing new yet. Check back after the next update.</Card>
        ) : (
          <ol className="space-y-3">
            {entries.map((e) => {
              const kind = KIND[e.kind];
              const fresh = freshIds.has(e.id);
              return (
                <li key={e.id}>
                  <Card className={cn('p-5', fresh && 'ring-2 ring-blue-400/60 dark:ring-blue-500/50')}>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={cn('px-2 py-0.5 rounded-full font-bold', kind.className)}>{kind.label}</span>
                      <time dateTime={e.date} className="text-slate-400">{formatDate(e.date)}</time>
                      {fresh && <span className="ml-auto font-bold text-blue-600 dark:text-blue-400">Unread</span>}
                    </div>
                    <h2 className="font-display font-bold text-base text-slate-900 dark:text-slate-50 mt-2">{e.title}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{e.body}</p>
                    {e.link && (
                      <Link
                        to={e.link}
                        className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {e.linkLabel || 'Try it'} <ArrowRight className="w-4 h-4" aria-hidden />
                      </Link>
                    )}
                  </Card>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </PageWrapper>
  );
};

export default WhatsNew;
