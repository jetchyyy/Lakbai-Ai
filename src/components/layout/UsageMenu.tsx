import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Crown, LogOut, Sparkles, Zap } from 'lucide-react';
import { api } from '../../lib/api';
import { initialsOf, useSession } from '../../lib/auth';
import { FREE_LIMITS, useFreeLimits } from '../../lib/plan';
import { proDaysLeft } from '../../lib/referral';
import { DURATION, EASE } from '../../lib/motion';
import type { AiStatus } from '../../shared/aiTutor';
import { formatBillingDate } from '../plans/billingUi';
import { IS_STORE_APP } from '../../lib/storeApp';

/**
 * Turn on when Ody message top-ups can be bought (a top-up plan and its checkout). Until then
 * the button shows with a "Soon" tag so the spot is ready.
 */
export const AI_TOPUP_AVAILABLE = true;
export const AI_TOPUP_HREF = '/plans#ody-topup';

/** Milliseconds until the next midnight in the Philippines (Ody quotas reset then). */
export function msUntilManilaMidnight(now = Date.now()): number {
  const MANILA = 8 * 3_600_000; // UTC+8, no daylight saving
  const day = 86_400_000;
  const local = now + MANILA;
  return day - (local % day);
}

export function formatResetIn(ms: number): string {
  const mins = Math.max(1, Math.round(ms / 60_000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

/** Midnight on this device, for the free daily question limit (counted by local date). */
function msUntilLocalMidnight(now = new Date()): number {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime() - now.getTime();
}

const Meter: React.FC<{ label: string; used: number; limit: number; note?: string }> = ({ label, used, limit, note }) => {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const full = used >= limit;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[13px]">
        <span className="font-semibold text-slate-700 dark:text-slate-200">{label}</span>
        <span className="tabular-nums text-slate-500 dark:text-slate-400">
          {Math.min(used, limit)} / {limit}
        </span>
      </div>
      <div
        className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={Math.min(used, limit)}
      >
        <div className={`h-full rounded-full transition-all ${full ? 'bg-red-500' : pct >= 80 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${pct}%` }} />
      </div>
      {note && <p className="mt-1 text-[11px] text-slate-400">{note}</p>}
    </div>
  );
};

const Unlimited: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center justify-between text-[13px]">
    <span className="font-semibold text-slate-700 dark:text-slate-200">{label}</span>
    <span className="font-semibold text-blue-600 dark:text-blue-400">Unlimited</span>
  </div>
);

const Section: React.FC<{ title: string; icon?: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="space-y-3 border-t border-slate-100 px-4 py-4 dark:border-slate-800">
    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
      {icon}
      {title}
    </p>
    {children}
  </div>
);

/**
 * The avatar in the top bar and its usage panel (like Claude's usage view): plan, Ody AI
 * messages left today with the reset time, free-plan practice limits, upgrade / top-up, sign out.
 */
export const UsageMenu: React.FC<{ isPro: boolean; displayName: string; onSignOut: () => void; children?: React.ReactNode }> = ({
  isPro,
  displayName,
  onSignOut,
  children,
}) => {
  const { session } = useSession();
  const limits = useFreeLimits();
  const [open, setOpen] = useState(false);
  const [ai, setAi] = useState<AiStatus | null>(null);
  const [aiError, setAiError] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const boxRef = useRef<HTMLDivElement>(null);

  const aiOn = Boolean(session?.features.aiTutor || session?.features.odyChat);
  const aiAllowed = isPro || session?.role === 'admin';
  const daysLeft = proDaysLeft(session?.proUntil);

  // Fresh numbers each time it opens; the countdown ticks while open.
  useEffect(() => {
    if (!open) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 30_000);
    if (aiOn && aiAllowed) {
      setAiError(false);
      api<AiStatus>('/api/ai/status')
        .then(setAi)
        .catch(() => setAiError(true));
    }
    return () => clearInterval(t);
  }, [open, aiOn, aiAllowed]);

  // Close on outside click and Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const proUntilLabel = session?.proUntil
    ? new Date(session.proUntil).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
    : null;

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Your plan and usage"
        className="flex items-center gap-2 rounded-xl p-1 -m-1 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-slate-800"
      >
        {children}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Your plan and usage"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: DURATION.fast, ease: EASE }}
            className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(320px,calc(100vw-24px))] origin-top-right overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40"
          >
            {/* Who and which plan */}
            <div className="flex items-center gap-3 px-4 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500 font-display text-sm font-bold text-slate-900">
                {session ? initialsOf(session) : 'PH'}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">{displayName}</p>
                {session?.email && <p className="truncate text-xs text-slate-500 dark:text-slate-400">{session.email}</p>}
              </div>
              {isPro ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                  <Crown className="h-3 w-3" /> Pro
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Free
                </span>
              )}
            </div>
            {isPro && proUntilLabel && (
              <p className="-mt-2 px-4 pb-3 text-xs text-slate-500 dark:text-slate-400">
                Pro until {proUntilLabel} · {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
              </p>
            )}

            {/* Ody AI */}
            {aiOn && (
              <Section title="Ody AI" icon={<Sparkles className="h-3 w-3" />}>
                {aiAllowed ? (
                  ai ? (
                    <div className="space-y-2">
                      <Meter
                        label="Ody messages today"
                        used={ai.used}
                        limit={ai.limit}
                        note={`Ask Ody and chat share this. Resets in ${formatResetIn(msUntilManilaMidnight(now))}.`}
                      />
                      {ai.credits > 0 && (
                        <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums space-y-0.5">
                          <p>
                            Extra messages: {ai.credits.toLocaleString('en-PH')}
                            {formatBillingDate(ai.creditsExpireAt)
                              ? ` · until ${formatBillingDate(ai.creditsExpireAt)}`
                              : ''}
                          </p>
                          {ai.used >= ai.limit && (
                            <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400">
                              Now using your extra messages
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-[13px] text-slate-400">{aiError ? 'Couldn’t load your usage. Try again later.' : 'Loading…'}</p>
                  )
                ) : (
                  <p className="text-[13px] text-slate-600 dark:text-slate-300">
                    Ask Ody, chat and study plans are included with Pro.
                  </p>
                )}
                {aiAllowed && !IS_STORE_APP &&
                  (AI_TOPUP_AVAILABLE ? (
                    <Link
                      to={AI_TOPUP_HREF}
                      onClick={() => setOpen(false)}
                      className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-blue-500/40 text-sm font-semibold text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-950/30"
                    >
                      <Zap className="h-4 w-4" /> Buy more Ody messages
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex h-10 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-400 dark:border-slate-700"
                    >
                      <Zap className="h-4 w-4" /> Buy more Ody messages
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800">Soon</span>
                    </button>
                  ))}
              </Section>
            )}

            {/* Practice limits */}
            <Section title="Practice">
              {isPro ? (
                <>
                  <Unlimited label="Questions" />
                  <Unlimited label="Mock exams" />
                </>
              ) : (
                <>
                  <Meter
                    label="Questions today"
                    used={limits.answeredToday}
                    limit={FREE_LIMITS.dailyQuestions}
                    note={`Resets in ${formatResetIn(msUntilLocalMidnight(new Date(now)))}.`}
                  />
                  <Meter label="Mock exams" used={limits.mocksTaken} limit={FREE_LIMITS.mockExams} note="Free plan includes one mock exam." />
                </>
              )}
            </Section>

            {/* Actions */}
            <div className="space-y-2 border-t border-slate-100 px-4 py-4 dark:border-slate-800">
              {!IS_STORE_APP && !isPro && (
                <Link
                  to="/plans"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-500 text-sm font-semibold text-slate-900 hover:bg-blue-400"
                >
                  <Crown className="h-4 w-4" /> Upgrade to Pro
                </Link>
              )}
              {!IS_STORE_APP && isPro && (
                <Link
                  to="/plans"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-full items-center justify-center rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Manage plan
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSignOut();
                }}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UsageMenu;
