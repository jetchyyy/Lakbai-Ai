import React from 'react';
import { hasFilipino, useContentVersion } from '../../data/content';
import { setContentLang, useContentLang } from '../../lib/contentLang';

/** English | Filipino switch for study content. Shown only when loaded items have a Filipino version. */
export const LangToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  useContentVersion();
  return hasFilipino() ? <LangSwitch className={className} /> : null;
};

/** The switch itself, always shown (for places that know their items have a Filipino version). */
export const LangSwitch: React.FC<{ className?: string }> = ({ className = '' }) => {
  const lang = useContentLang();
  return (
    <div role="group" aria-label="Language of the questions" className={`inline-flex shrink-0 rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900 ${className}`}>
      {([['en', 'EN', 'English'], ['fil', 'FIL', 'Filipino']] as const).map(([code, short, name]) => (
        <button
          key={code}
          type="button"
          onClick={() => setContentLang(code)}
          aria-pressed={lang === code}
          aria-label={name}
          className={`min-h-[32px] min-w-[44px] rounded-lg px-2.5 transition-colors ${lang === code ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'}`}
        >
          {short}
        </button>
      ))}
    </div>
  );
};
