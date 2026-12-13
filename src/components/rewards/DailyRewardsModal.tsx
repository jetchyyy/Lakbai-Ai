import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Crown, Gift, X } from 'lucide-react';
import { Button } from '../common/Button';
import { CoinIcon } from '../play/CoinIcon';
import { useSession } from '../../lib/auth';
import { formatCountdown } from '../../game/daily';
import { CHECKIN_DAYS, checkinReward, msUntilManilaMidnight, WHEEL } from '../../shared/rewards';
import { claimCheckin, closeRewards, spinWheel, useRewards } from '../../lib/rewards';
import { LuckyWheel, rotationFor } from './LuckyWheel';

const SPIN_MS = 4300;

/** The daily rewards popup: 30-day check-in calendar, then the lucky spin. */
export const DailyRewardsModal: React.FC = () => {
  const { status, open } = useRewards();
  const { setProUntil } = useSession();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [showOdds, setShowOdds] = useState(false);
  // remember "you missed a day" from before the claim, since the claim clears it
  const [missed, setMissed] = useState(false);

  useEffect(() => {
    if (open) {
      setMissed(!!status?.missed);
      setMessage(null);
      setError(null);
    }
    // only when it opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !spinning && closeRewards();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, spinning]);

  if (!status) return null;

  const claim = async () => {
    setBusy(true);
    setError(null);
    try {
      const r = await claimCheckin();
      if (r.proDays > 0) {
        setProUntil(r.proUntil);
        setMessage(`Day ${r.day}! You won ${r.proDays} days of CEEPA Pro.`);
      } else if (r.claimed) {
        setMessage(`Day ${r.day} claimed: +${r.coins} coins`);
      }
    } catch {
      setError('Could not claim right now. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  const spin = async () => {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const r = await spinWheel();
      if (!r.spun || !r.slice) {
        setBusy(false);
        return;
      }
      const slice = r.slice;
      setSpinning(true);
      setRotation((from) => rotationFor(slice, from));
      window.setTimeout(() => {
        setSpinning(false);
        setBusy(false);
        if (slice === 'again') setMessage('Spin Again! You get another free spin.');
        else if (slice === 'c100') setMessage('JACKPOT! +100 coins');
        else setMessage(`+${r.coins} ${r.coins === 1 ? 'coin' : 'coins'}`);
      }, SPIN_MS);
    } catch {
      setError('Could not spin right now. Check your connection and try again.');
      setBusy(false);
    }
  };

  const done = (d: number) => d < status.day || (d === status.day && status.claimedToday);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]"
            onClick={() => !spinning && closeRewards()}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rewards-title"
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 md:p-7 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] sm:pb-7"
          >
            <button
              type="button"
              onClick={closeRewards}
              disabled={spinning}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-400">
              <Gift className="w-4 h-4" /> Daily rewards
            </span>
            <h2 id="rewards-title" className="font-display font-extrabold text-2xl text-slate-900 dark:text-slate-50 mt-1">
              Day {status.day} of {CHECKIN_DAYS}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Open CEEPA every day. On Day 30 you get <b className="text-slate-700 dark:text-slate-200">30 days of Pro</b> free. Miss a day and you start over at Day 1.
            </p>
            {missed && (
              <p className="mt-3 text-sm rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 px-3 py-2">
                You missed a day, so you&rsquo;re back to Day 1. Keep the streak going this time!
              </p>
            )}

            {/* 30-day calendar */}
            <ol className="mt-4 grid grid-cols-6 gap-1.5">
              {Array.from({ length: CHECKIN_DAYS }, (_, i) => i + 1).map((d) => {
                const r = checkinReward(d);
                const isToday = d === status.day;
                const big = r.proDays > 0 || r.coins > 5;
                return (
                  <li
                    key={d}
                    className={[
                      'relative flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-bold border',
                      done(d)
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300'
                        : isToday
                          ? 'bg-violet-50 dark:bg-violet-950/40 border-violet-400 text-violet-700 dark:text-violet-300 ring-2 ring-violet-400/40'
                          : r.proDays > 0
                            ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300'
                            : big
                              ? 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300'
                              : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400',
                    ].join(' ')}
                    aria-label={`Day ${d}: ${r.proDays ? `${r.proDays} days of Pro` : `${r.coins} coins`}${done(d) ? ', claimed' : ''}`}
                  >
                    <span className="opacity-70">D{d}</span>
                    {done(d) ? (
                      <Check className="w-4 h-4 my-0.5" />
                    ) : r.proDays > 0 ? (
                      <Crown className="w-4 h-4 my-0.5 text-amber-500" />
                    ) : (
                      <CoinIcon className="w-4 h-4 my-0.5" />
                    )}
                    <span>{r.proDays > 0 ? 'PRO' : r.coins}</span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4">
              {status.claimedToday ? (
                <p className="text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  Today&rsquo;s check-in is done. Next one in {formatCountdown(msUntilManilaMidnight())}.
                </p>
              ) : (
                <Button variant="accent" size="lg" fullWidth onClick={claim} disabled={busy}>
                  {checkinReward(status.day).proDays > 0 ? 'Claim 30 days of Pro' : `Claim Day ${status.day}: +${checkinReward(status.day).coins} coins`}
                </Button>
              )}
            </div>

            {/* Lucky spin */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">Lucky spin</h3>
                <button type="button" onClick={() => setShowOdds((v) => !v)} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                  {showOdds ? 'Hide odds' : 'Odds'}
                </button>
              </div>
              {showOdds && (
                <table className="mt-2 w-full text-xs text-slate-600 dark:text-slate-300">
                  <tbody>
                    {WHEEL.map((w) => (
                      <tr key={w.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0">
                        <td className="py-1">{w.id === 'again' ? 'Spin Again' : `${w.coins} ${w.coins === 1 ? 'coin' : 'coins'}${w.id === 'c100' ? ' (jackpot)' : ''}`}</td>
                        <td className="py-1 text-right tabular-nums">{(w.weight / 10).toLocaleString(undefined, { maximumFractionDigits: 1 })}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <div className="mt-4">
                <LuckyWheel rotation={rotation} spinning={spinning} />
              </div>
              <div aria-live="polite" className="min-h-[1.5rem] mt-3 text-center text-sm font-bold text-slate-800 dark:text-slate-100">
                {message}
                {error && <span className="text-rose-600 dark:text-rose-400 font-medium">{error}</span>}
              </div>
              <div className="mt-2">
                {status.spinsLeft > 0 || spinning ? (
                  <Button variant="primary" size="lg" fullWidth onClick={spin} disabled={busy || spinning}>
                    {spinning ? 'Spinning…' : 'Spin the wheel'}
                  </Button>
                ) : (
                  <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                    Next free spin in {formatCountdown(msUntilManilaMidnight())}.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DailyRewardsModal;
