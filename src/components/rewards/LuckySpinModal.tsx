import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CoinIcon } from '../play/CoinIcon';
import { formatCountdown } from '../../game/daily';
import { celebrate, originOf } from '../../lib/celebrate';
import { SPIN_STACK_MAX, type WheelSliceId } from '../../shared/rewards';
import { closeRewards, spinWheel, useResetCountdown, useRewards } from '../../lib/rewards';
import { LuckyWheel, rotationFor } from './LuckyWheel';

const SPIN_MS = 5100;

interface Win {
  slice: WheelSliceId;
  coins: number;
}

/** Coins flying out from the prize. */
const CoinBurst: React.FC<{ count: number }> = ({ count }) => (
  <>
    {Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      const d = 90 + (i % 3) * 25;
      return (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/2 -ml-3 -mt-3"
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d, opacity: 0, scale: 1.1, rotate: 360 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <CoinIcon className="w-6 h-6" />
        </motion.span>
      );
    })}
  </>
);

/** The lucky spin: one free spin a day, game style. */
export const LuckySpinModal: React.FC = () => {
  const { status, open } = useRewards();
  const ms = useResetCountdown();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [win, setWin] = useState<Win | null>(null);
  const [error, setError] = useState<string | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const isOpen = open === 'spin';

  useEffect(() => {
    if (isOpen) {
      setWin(null);
      setError(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !spinning && closeRewards();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, spinning]);

  if (!status) return null;
  const canSpin = status.spinsLeft > 0;

  const spin = async () => {
    if (spinning) return;
    setSpinning(true);
    setWin(null);
    setError(null);
    try {
      const r = await spinWheel();
      if (!r.spun || !r.slice) {
        setSpinning(false);
        return;
      }
      const slice = r.slice;
      setRotation((from) => rotationFor(slice, from));
      window.setTimeout(() => {
        setSpinning(false);
        setWin({ slice, coins: r.coins });
        if (r.coins > 0) celebrate('coins', { amount: r.coins, ...originOf(wheelRef.current) });
      }, SPIN_MS);
    } catch {
      setSpinning(false);
      setError('Could not spin right now. Check your connection and try again.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => !spinning && closeRewards()}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="spin-title"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative w-full max-w-sm overflow-hidden rounded-[2rem] border-2 border-amber-300/60 bg-[radial-gradient(ellipse_at_top,#4C1D95,#1E1B4B_55%,#020617)] text-white shadow-[0_0_60px_rgba(168,85,247,0.35)] px-5 pt-6 pb-6"
          >
            {/* soft light rays */}
            <div className="pointer-events-none absolute inset-0 opacity-25 bg-[repeating-conic-gradient(from_0deg_at_50%_55%,rgba(253,224,71,0.35)_0deg_8deg,transparent_8deg_22deg)]" />

            <button
              type="button"
              onClick={closeRewards}
              disabled={spinning}
              aria-label="Close"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40"
            >
              <X className="w-5 h-5" />
            </button>

            <h2
              id="spin-title"
              className="relative text-center font-display font-black text-3xl tracking-wide bg-gradient-to-b from-yellow-200 via-amber-300 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_2px_0_rgba(120,53,15,0.8)]"
            >
              LUCKY SPIN
            </h2>
            <p className="relative text-center text-sm text-violet-200 mt-1">Win up to 100 coins every day</p>
            <p className="relative text-center text-[11px] text-violet-300/80 mt-0.5">Unused spins are saved for later, up to {SPIN_STACK_MAX}</p>

            <div ref={wheelRef} className="relative mt-6">
              <LuckyWheel rotation={rotation} spinning={spinning} onSpin={spin} canSpin={canSpin} size={280} />

              <AnimatePresence>
                {win && (
                  <motion.div
                    key={`${win.slice}-${rotation}`}
                    className="absolute inset-0 z-20 grid place-items-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setWin(null)}
                  >
                    {win.coins > 0 && <CoinBurst count={win.slice === 'c100' ? 16 : 10} />}
                    <motion.div
                      initial={{ scale: 0.3, rotate: -8 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 14 }}
                      className="rounded-3xl border-2 border-amber-300 bg-gradient-to-b from-violet-700 to-indigo-900 px-6 py-4 text-center shadow-2xl"
                    >
                      {win.slice === 'again' ? (
                        <>
                          <p className="font-display font-black text-2xl text-fuchsia-200">SPIN AGAIN!</p>
                          <p className="text-sm text-violet-100 mt-1">You get another free spin</p>
                        </>
                      ) : (
                        <>
                          {win.slice === 'c100' && <p className="font-display font-black text-xl text-yellow-300 tracking-widest">JACKPOT!</p>}
                          <p className="flex items-center justify-center gap-2 font-display font-black text-4xl text-yellow-200">
                            <CoinIcon className="w-9 h-9" />+{win.coins}
                          </p>
                          <p className="text-sm text-violet-100 mt-1">{win.coins === 1 ? 'coin' : 'coins'} added</p>
                        </>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative mt-6 text-center" aria-live="polite">
              {error ? (
                <p className="text-sm text-rose-300">{error}</p>
              ) : canSpin ? (
                <>
                <button
                  type="button"
                  onClick={spin}
                  disabled={spinning}
                  className="w-full rounded-2xl bg-gradient-to-b from-yellow-300 to-amber-500 py-3.5 font-display font-black text-lg text-red-800 shadow-[0_5px_0_#92400E] active:translate-y-[3px] active:shadow-[0_2px_0_#92400E] disabled:opacity-70"
                >
                  {spinning ? 'Good luck…' : status.spinsLeft > 1 ? `SPIN (${status.spinsLeft} left)` : 'FREE SPIN'}
                </button>
                {!spinning && (
                  <button
                    type="button"
                    onClick={closeRewards}
                    className="mt-3 text-sm font-semibold text-violet-200 underline-offset-4 hover:underline"
                  >
                    Save {status.spinsLeft > 1 ? 'them' : 'it'} for later
                  </button>
                )}
                </>
              ) : (
                <div className="rounded-2xl bg-black/30 border border-white/10 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-violet-300">Next free spin in</p>
                  <p className="font-display font-black text-3xl tabular-nums text-yellow-200">{formatCountdown(ms)}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LuckySpinModal;
