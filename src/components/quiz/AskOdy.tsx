import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Send, Bot } from 'lucide-react';
import { api, ApiError } from '../../lib/api';
import { useSession } from '../../lib/auth';
import { useIsPro } from '../../lib/plan';
import { AI_MESSAGE_MAX, AI_MODE_LABELS, type AiExplainResponse, type AiMode, type AiStatus } from '../../shared/aiTutor';
import { Ody } from '../common/Ody';
import { RichText } from '../common/RichText';
import { IS_STORE_APP } from '../../lib/storeApp';

interface Turn {
  mode: AiMode;
  prompt: string;
  answer: string;
}

const PRESETS: AiMode[] = ['why', 'simpler', 'steps', 'tip'];

/**
 * "Ask Ody" under a checked question. Pro (and admins) only; free users see a locked teaser.
 * Answers are plain text from the Worker, rendered as text (never HTML).
 */
export const AskOdy: React.FC<{ questionId: string; pick: number | null; math?: boolean }> = ({ questionId, pick, math }) => {
  const { session } = useSession();
  const isPro = useIsPro();
  const enabled = Boolean(session?.features.aiTutor);
  const allowed = isPro || session?.role === 'admin';

  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rateLimited, setRateLimited] = useState(false);
  const [draft, setDraft] = useState('');
  const [quota, setQuota] = useState<{ used: number; limit: number; credits: number } | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  // New question: start a fresh conversation.
  useEffect(() => {
    setTurns([]);
    setError(null);
    setRateLimited(false);
    setDraft('');
  }, [questionId]);

  useEffect(() => {
    if (!enabled || !allowed || quota) return;
    api<AiStatus>('/api/ai/status')
      .then((s) => setQuota({ used: s.used, limit: s.limit, credits: s.credits }))
      .catch(() => undefined);
  }, [enabled, allowed, quota]);

  useEffect(() => {
    if (turns.length) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [turns.length]);

  if (!enabled) return null;

  if (!allowed) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <Ody expression="thinking" size={64} decorative className="shrink-0" />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900 dark:text-slate-50">
              <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden /> Ask Ody why
              <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <Lock className="h-3 w-3" aria-hidden /> Pro
              </span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Still unsure? Your AI study partner explains it another way, shows the steps or gives you a memory tip.
            </p>
            {!IS_STORE_APP && (
            <Link to="/plans" className="mt-3 inline-flex h-9 items-center rounded-xl bg-blue-500 px-4 text-xs font-bold text-slate-900 hover:bg-blue-400">
              Unlock with Pro
            </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const left = quota ? Math.max(0, quota.limit - quota.used) : null;
  const outOfAnswers = quota !== null && left === 0 && quota.credits === 0;

  const ask = async (mode: AiMode, message?: string) => {
    if (busy || outOfAnswers) return;
    setBusy(true);
    setError(null);
    setRateLimited(false);
    try {
      const res = await api<AiExplainResponse>('/api/ai/explain', { body: { questionId, pick, mode, message } });
      setTurns((t) => [...t, { mode, prompt: mode === 'ask' ? (message ?? '') : AI_MODE_LABELS[mode], answer: res.answer }]);
      setQuota({ used: res.used, limit: res.limit, credits: res.credits });
      if (mode === 'ask') setDraft('');
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Ody couldn’t answer just now. Try again in a moment.');
      if (e instanceof ApiError && e.status === 429) {
        setRateLimited(true);
        if (/reset at midnight/i.test(e.message)) {
          setQuota((q) => (q ? { ...q, used: q.limit, credits: 0 } : { used: 30, limit: 30, credits: 0 }));
        }
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-blue-500/25 bg-white p-5 shadow-sm dark:border-blue-500/20 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-slate-50">
          <Ody expression="happy" size={64} decorative className="shrink-0" />
          Ask Ody
        </p>
        {left !== null && (
          <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
            {left} of {quota!.limit} left today
            {quota!.credits > 0 ? ` · +${quota!.credits.toLocaleString('en-PH')} extra` : ''}
          </span>
        )}
      </div>

      {turns.length > 0 && (
        <div className="mt-4 space-y-4" aria-live="polite">
          {turns.map((t, i) => (
            <div key={i} className="space-y-2">
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-blue-50 px-3.5 py-2 text-sm font-medium text-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
                {t.prompt}
              </p>
              <p className="whitespace-pre-line rounded-2xl rounded-bl-md bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                {/* Ody is given plain text, but may still write a formula on a math item */}
                <RichText text={t.answer} math={math} />
              </p>
            </div>
          ))}
          <div ref={endRef} />
        </div>
      )}

      {busy && <p className="mt-4 animate-pulse text-sm font-medium text-slate-400">Ody is thinking…</p>}
      {error && (
        <div role="alert" className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-red-600 dark:text-red-400">
          <span>{error}</span>
          {!IS_STORE_APP && rateLimited && !outOfAnswers && (
            <Link to="/plans#ody-topup" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
              Buy more Ody messages
            </Link>
          )}
        </div>
      )}

      {outOfAnswers ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-500 dark:text-slate-400">
          <span>You’ve used today’s Ask Ody answers. They reset at midnight.</span>
          {!IS_STORE_APP && (
          <Link to="/plans#ody-topup" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
            Buy more Ody messages
          </Link>
          )}
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map((m) => (
              <button
                key={m}
                type="button"
                disabled={busy}
                onClick={() => ask(m)}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-300"
              >
                {AI_MODE_LABELS[m]}
              </button>
            ))}
          </div>
          <form
            className="mt-3 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const text = draft.trim();
              if (text.length >= 2) ask('ask', text);
            }}
          >
            <label htmlFor={`ask-ody-${questionId}`} className="sr-only">
              Ask Ody about this question
            </label>
            <input
              id={`ask-ody-${questionId}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, AI_MESSAGE_MAX))}
              maxLength={AI_MESSAGE_MAX}
              disabled={busy}
              placeholder="Ask about this question…"
              autoComplete="off"
              className="min-h-[44px] w-full flex-1 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
            <button
              type="submit"
              disabled={busy || draft.trim().length < 2}
              aria-label="Send"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500 text-slate-900 hover:bg-blue-400 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </>
      )}
      <p className="mt-3 text-[11px] leading-snug text-slate-400">
        Ody uses AI and only answers questions about this item. It can make mistakes, so check it against the explanation above.
      </p>
    </div>
  );
};

export default AskOdy;
