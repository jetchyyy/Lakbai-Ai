import React, { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Plus, Send } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Ody } from '../components/common/Ody';
import { OdyChatTeaser } from '../components/ody/OdyChatTeaser';
import { OdyMessageList } from '../components/ody/OdyMessageList';
import { api, ApiError } from '../lib/api';
import { useSession } from '../lib/auth';
import { useIsPro } from '../lib/plan';
import { useProfile } from '../lib/profile';
import { useTrack } from '../lib/tracks';
import {
  appendTurns,
  getCurrentConversation,
  saveStudyPlan,
  startNewConversation,
  type OdyConversation,
} from '../lib/odyChatStore';
import { buildOdySnapshot } from '../lib/odySnapshot';
import type { AiStatus } from '../shared/aiTutor';
import {
  ODY_MAX_TURNS,
  ODY_MAX_USER_MESSAGES,
  ODY_MESSAGE_MAX,
  ODY_TURN_TEXT_MAX,
  type OdyChatBody,
  type OdyChatResponse,
  type OdyQuizContext,
  type OdyTurn,
} from '../shared/odyChat';
import { IS_STORE_APP } from '../lib/storeApp';

export const OdyChat: React.FC = () => {
  const { session } = useSession();
  const isPro = useIsPro();
  const track = useTrack();
  const { profile } = useProfile();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const routeQuiz = (location.state as { quiz?: OdyQuizContext } | null)?.quiz ?? null;

  const enabled = Boolean(session?.features.odyChat);
  const allowed = isPro || session?.role === 'admin';

  const [proRequired, setProRequired] = useState(false);
  const [conversation, setConversation] = useState<OdyConversation>(() => getCurrentConversation());
  const [quizContext, setQuizContext] = useState<OdyQuizContext | null>(routeQuiz);
  const [draft, setDraft] = useState(() => (searchParams.get('ask') === 'plan' ? 'Plan my week' : ''));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rateLimited, setRateLimited] = useState(false);
  const [quota, setQuota] = useState<{ used: number; limit: number; credits: number } | null>(null);

  useEffect(() => {
    if (routeQuiz) {
      setQuizContext(routeQuiz);
    }
  }, [routeQuiz]);

  useEffect(() => {
    if (searchParams.get('ask') === 'plan') {
      setDraft((prev) => (prev ? prev : 'Plan my week'));
    }
  }, [searchParams]);

  useEffect(() => {
    if (!enabled || !allowed || proRequired || quota) return;
    api<AiStatus>('/api/ai/status')
      .then((s) => setQuota({ used: s.used, limit: s.limit, credits: s.credits }))
      .catch(() => undefined);
  }, [enabled, allowed, proRequired, quota]);

  if (!enabled) {
    return (
      <PageWrapper>
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Chat with Ody isn't available yet.
          </p>
        </div>
      </PageWrapper>
    );
  }

  if (!allowed || proRequired) {
    return (
      <PageWrapper>
        <OdyChatTeaser />
      </PageWrapper>
    );
  }

  const left = quota ? Math.max(0, quota.limit - quota.used) : null;
  const outOfAnswers = quota !== null && left === 0 && quota.credits === 0;
  const userMessageCount = conversation.turns.filter((t) => t.role === 'user').length;
  const isFull = userMessageCount >= ODY_MAX_USER_MESSAGES;

  const handleNewChat = () => {
    if (busy) return;
    const fresh = startNewConversation();
    setConversation(fresh);
    setQuizContext(null);
    setError(null);
    setRateLimited(false);
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim().slice(0, ODY_MESSAGE_MAX);
    if (!trimmed || busy || outOfAnswers || isFull) return;

    setBusy(true);
    setError(null);
    setRateLimited(false);

    const recentTurns: OdyTurn[] = conversation.turns.slice(-ODY_MAX_TURNS).map((t) => ({
      role: t.role,
      text: t.text.slice(0, ODY_TURN_TEXT_MAX),
      ...(t.actions ? { actions: t.actions } : {}),
      ...(t.sig ? { sig: t.sig } : {}),
    }));

    const snapshot = buildOdySnapshot({
      track: track.id,
      subjects: track.subjects,
      examMonth: profile?.targetExam?.slice(0, 7), // a Driver's License date (2027-05-14) counts as its month
    });

    const body: OdyChatBody = {
      conversationId: conversation.id,
      turns: recentTurns,
      message: trimmed,
      snapshot,
      ...(quizContext ? { quiz: quizContext } : {}),
    };

    try {
      const res = await api<OdyChatResponse>('/api/ody/chat', { body });
      const userTurn: OdyTurn = { role: 'user', text: trimmed };
      const odyTurn: OdyTurn = {
        role: 'ody',
        text: res.reply,
        actions: res.actions,
        sig: res.sig,
      };
      const updated = appendTurns(conversation.id, [userTurn, odyTurn]);
      setConversation(updated);
      setQuota({ used: res.used, limit: res.limit, credits: res.credits });
      if (res.plan) saveStudyPlan(res.plan);
      setDraft('');
    } catch (e) {
      if (e instanceof ApiError && e.status === 402) {
        setProRequired(true);
        return;
      }
      if (e instanceof ApiError && e.status === 429) {
        setRateLimited(true);
        if (/reset at midnight/i.test(e.message)) {
          setQuota((q) => (q ? { ...q, used: q.limit, credits: 0 } : { used: 30, limit: 30, credits: 0 }));
          setError("You've used today's Ody messages. They reset at midnight.");
          return;
        }
      }
      setError(e instanceof ApiError ? e.message : "Ody couldn't answer just now. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageWrapper>
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col rounded-2xl border border-blue-500/25 bg-white p-4 shadow-sm sm:p-6 dark:border-blue-500/20 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <Ody expression="happy" size={64} decorative className="shrink-0" />
            <div>
              <h1 className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-slate-50">
                Chat with Ody
              </h1>
              {left !== null && (
                <p className="text-[11px] font-semibold tabular-nums text-slate-400">
                  {left} of {quota!.limit} left today
                  {quota!.credits > 0 ? ` · +${quota!.credits.toLocaleString('en-PH')} extra` : ''}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNewChat}
            disabled={busy}
            aria-label="New chat"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-300"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden />
            <span>New chat</span>
          </button>
        </div>

        {/* Messages */}
        <OdyMessageList
          turns={conversation.turns}
          busy={busy}
          quizContext={quizContext}
          onQuickAsk={sendMessage}
          disabled={outOfAnswers || isFull}
        />

        {/* Error */}
        {error && (
          <div role="alert" className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-red-600 dark:text-red-400">
            <span>{error}</span>
            {!IS_STORE_APP && rateLimited && !outOfAnswers && (
              <Link to="/plans#ody-topup" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
                Buy more Ody messages
              </Link>
            )}
          </div>
        )}

        {/* Composer or status banner */}
        {isFull ? (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              This chat is full. Start a new chat
            </p>
            <button
              type="button"
              onClick={handleNewChat}
              className="inline-flex h-9 items-center rounded-xl bg-blue-500 px-3.5 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-400"
            >
              Start a new chat
            </button>
          </div>
        ) : outOfAnswers ? (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-500 dark:text-slate-400">
            <span>You've used today's Ody messages. They reset at midnight.</span>
            {!IS_STORE_APP && (
            <Link to="/plans#ody-topup" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
              Buy more Ody messages
            </Link>
            )}
          </div>
        ) : (
          <form
            className="mt-2 space-y-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(draft);
            }}
          >
            <div className="flex items-end gap-2">
              <label htmlFor="ody-chat-input" className="sr-only">
                Message Ody
              </label>
              <textarea
                id="ody-chat-input"
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value.slice(0, ODY_MESSAGE_MAX))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendMessage(draft);
                  }
                }}
                maxLength={ODY_MESSAGE_MAX}
                disabled={busy}
                placeholder="Ask Ody what to practice next…"
                className="min-h-[44px] w-full flex-1 resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              />
              <button
                type="submit"
                disabled={busy || draft.trim().length === 0}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500 text-slate-900 transition-colors hover:bg-blue-400 disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="flex justify-end">
              <span className="text-[11px] font-medium tabular-nums text-slate-400">
                {draft.length}/{ODY_MESSAGE_MAX}
              </span>
            </div>
          </form>
        )}

        {/* Footer note */}
        <p className="mt-3 text-[11px] leading-snug text-slate-400">
          Ody uses AI and only helps with your studying. It can make mistakes. Your chats stay on this device.
        </p>
      </div>
    </PageWrapper>
  );
};

export default OdyChat;
