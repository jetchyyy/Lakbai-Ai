import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { odyActionHref, odyActionLabel, type OdyQuizContext, type OdyTurn } from '../../shared/odyChat';

interface OdyMessageListProps {
  turns: readonly OdyTurn[];
  busy: boolean;
  quizContext: OdyQuizContext | null;
  onQuickAsk: (text: string) => void;
  disabled?: boolean;
}

const DEFAULT_CHIPS = [
  'How am I doing?',
  'What should I practice next?',
  'Plan my week',
] as const;

/**
 * Renders the Chat with Ody message history, empty-state quick chips, and action links.
 * All messages are rendered as plain text (never HTML).
 */
export const OdyMessageList: React.FC<OdyMessageListProps> = ({
  turns,
  busy,
  quizContext,
  onQuickAsk,
  disabled = false,
}) => {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (turns.length > 0 || busy) {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [turns.length, busy]);

  if (turns.length === 0) {
    const chips = quizContext
      ? ['What should I practice after this quiz?', ...DEFAULT_CHIPS]
      : [...DEFAULT_CHIPS];

    return (
      <div className="flex-1 space-y-4 py-4">
        <p className="w-fit max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-md bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
          Hi! I’m Ody, your study coach. Ask me how you’re doing, what to practice next, or to plan your week.
        </p>

        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={busy || disabled}
              onClick={() => onQuickAsk(chip)}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-300"
            >
              {chip}
            </button>
          ))}
        </div>

        {busy && <p className="animate-pulse text-sm font-medium text-slate-400">Ody is thinking…</p>}
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4 py-4" aria-live="polite">
      {turns.map((turn, idx) =>
        turn.role === 'user' ? (
          <div key={idx} className="flex justify-end">
            <p className="w-fit max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-blue-50 px-3.5 py-2.5 text-sm font-medium text-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
              {turn.text}
            </p>
          </div>
        ) : (
          <div key={idx} className="space-y-2">
            <p className="w-fit max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-md bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
              {turn.text}
            </p>
            {turn.actions && turn.actions.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {turn.actions.map((action, aIdx) => (
                  <Link
                    key={`${action.type}-${aIdx}`}
                    to={odyActionHref(action)}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-300"
                  >
                    <span>{odyActionLabel(action)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                ))}
              </div>
            )}
          </div>
        ),
      )}

      {busy && <p className="animate-pulse text-sm font-medium text-slate-400">Ody is thinking…</p>}
      <div ref={endRef} />
    </div>
  );
};
