import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Sparkles } from 'lucide-react';
import { Ody } from '../common/Ody';
import { IS_STORE_APP } from '../../lib/storeApp';

/** Locked teaser shown to free users (or on 402) for Chat with Ody. */
export const OdyChatTeaser: React.FC = () => {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-4">
        <Ody expression="thinking" size={64} decorative className="shrink-0" />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-50">
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden />
            Chat with Ody
            <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <Lock className="h-3 w-3" aria-hidden /> Pro
            </span>
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Your AI study coach reviews your progress, recommends what to practice next, and builds your study plan.
          </p>
          {!IS_STORE_APP && (
          <Link
            to="/plans"
            className="mt-4 inline-flex h-10 items-center rounded-xl bg-blue-500 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-400"
          >
            Unlock with Pro
          </Link>
          )}
        </div>
      </div>
    </div>
  );
};
