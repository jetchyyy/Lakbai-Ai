import React from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { formatCountdown } from '../../game/daily';
import { WHEEL_SLOTS } from './LuckyWheel';
import { useSession } from '../../lib/auth';
import { useDraggableOffset } from '../../hooks/useDraggableOffset';
import { hideSpinWidget, openSpin, useResetCountdown, useRewards, useSpinWidgetHidden } from '../../lib/rewards';

/** Pages where the floating wheel shows; never over a quiz, exam, live room or game. */
export const SPIN_WIDGET_PAGES = ['/', '/play', '/subjects', '/analytics', '/mistakes', '/leaderboard'];

const MINI_WHEEL = `conic-gradient(${WHEEL_SLOTS.map((s, i) => `${s.color} ${i * 45}deg ${(i + 1) * 45}deg`).join(', ')})`;

/**
 * Floating mini wheel: "SPIN!" when a free spin is ready, otherwise the countdown to the next one.
 * The ✕ hides it until the next daily reset; saved spins stay reachable from the check-in popup.
 */
export const SpinWidget: React.FC = () => {
  const { status, open } = useRewards();
  const { session } = useSession();
  const { pathname } = useLocation();
  const ms = useResetCountdown();
  const hidden = useSpinWidgetHidden(session?.userId, status?.today);
  const { offset, dragHandlers } = useDraggableOffset('lakbai-spin-widget-pos');
  if (!status || open || hidden || !SPIN_WIDGET_PAGES.includes(pathname)) return null;
  const ready = status.spinsLeft > 0;
  const saved = status.spinsLeft > 1;

  return (
    <div
      {...dragHandlers}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className="fixed z-30 left-3 bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] md:left-[17.5rem] md:bottom-6 touch-none select-none cursor-grab active:cursor-grabbing print:hidden"
    >
    <button
      type="button"
      onClick={openSpin}
      aria-label={ready ? `Lucky spin ready${saved ? `, ${status.spinsLeft} spins saved` : ''}` : `Next lucky spin in ${formatCountdown(ms)}`}
      className="flex flex-col items-center group"
    >
      <span className="relative block w-14 h-14 rounded-full p-[3px] bg-gradient-to-b from-yellow-200 to-amber-600 shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform">
        <span
          className={`block w-full h-full rounded-full border-2 border-amber-100 ${ready ? 'animate-[spin_6s_linear_infinite]' : ''}`}
          style={{ background: MINI_WHEEL }}
        />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-300 border-2 border-amber-700" />
        <span className="absolute left-1/2 -top-1 -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[8px] border-l-transparent border-r-transparent border-t-red-600" />
      </span>
      <span
        className={`relative z-10 -mt-2 px-2 py-0.5 rounded-full text-[11px] font-black tabular-nums shadow ${
          ready ? 'bg-red-600 text-white animate-bounce' : 'bg-slate-900 text-yellow-200 border border-amber-400/50'
        }`}
      >
        {ready ? (saved ? `SPIN ×${status.spinsLeft}` : 'SPIN!') : formatCountdown(ms)}
      </span>
    </button>
    {session?.userId && (
      <button
        type="button"
        onClick={() => hideSpinWidget(session.userId, status.today)}
        aria-label="Hide the lucky spin until the next free spin"
        title="Hide until your next free spin"
        className="absolute -top-2 -right-2 grid place-items-center w-6 h-6 rounded-full bg-slate-900 text-slate-200 border border-white/20 shadow hover:bg-slate-700 hover:rotate-90 transition-transform"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    )}
    </div>
  );
};

export default SpinWidget;
