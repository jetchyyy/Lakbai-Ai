import React, { useId } from 'react';
import type { WheelSliceId } from '../../shared/rewards';

/**
 * The eight equal slots painted on the wheel. Results (and their odds) come from the server;
 * the wheel just animates to a slot showing the prize won.
 */
export const WHEEL_SLOTS: readonly { id: WheelSliceId; color: string; dark: string }[] = [
  { id: 'c100', color: '#FDE047', dark: '#CA8A04' },
  { id: 'c1', color: '#F43F5E', dark: '#9F1239' },
  { id: 'c20', color: '#22C55E', dark: '#15803D' },
  { id: 'c5', color: '#3B82F6', dark: '#1D4ED8' },
  { id: 'again', color: '#A855F7', dark: '#6B21A8' },
  { id: 'c10', color: '#F97316', dark: '#C2410C' },
  { id: 'c50', color: '#06B6D4', dark: '#0E7490' },
  { id: 'c1', color: '#EC4899', dark: '#9D174D' },
];

const SLOT_DEG = 360 / WHEEL_SLOTS.length;

/**
 * The wheel rotation that lands a slot showing `slice` under the top pointer, at least 6 full
 * turns past `from`. Picks one of the matching slots and a spot inside it (never on the edge).
 */
export function rotationFor(slice: WheelSliceId, from: number, rng: () => number = Math.random): number {
  const slots = WHEEL_SLOTS.map((s, i) => (s.id === slice ? i : -1)).filter((i) => i >= 0);
  const slot = slots[Math.floor(rng() * slots.length) % slots.length];
  const target = slot * SLOT_DEG + SLOT_DEG * (0.2 + 0.6 * rng());
  const base = from + 360 * 6;
  const want = (((-target - base) % 360) + 360) % 360;
  return base + want;
}

const R = 100;
const BULBS = 16;

const label = (id: WheelSliceId) => (id === 'again' ? 'AGAIN' : id === 'c100' ? '100' : id.slice(1));

/** Arc path for slot i, from the centre. */
function slotPath(i: number, r: number) {
  const a0 = ((i * SLOT_DEG - 90) * Math.PI) / 180;
  const a1 = (((i + 1) * SLOT_DEG - 90) * Math.PI) / 180;
  return `M${R},${R} L${R + r * Math.cos(a0)},${R + r * Math.sin(a0)} A${r},${r} 0 0 1 ${R + r * Math.cos(a1)},${R + r * Math.sin(a1)} Z`;
}

interface Props {
  rotation: number;
  spinning: boolean;
  /** Spin button in the hub; disabled when there's no spin left. */
  onSpin?: () => void;
  canSpin?: boolean;
  size?: number;
}

/** A game-style prize wheel: gold rim with chasing lights, bright equal slots, SPIN hub. */
export const LuckyWheel: React.FC<Props> = ({ rotation, spinning, onSpin, canSpin = false, size = 300 }) => {
  const id = useId().replace(/:/g, '');
  return (
    <div className="relative mx-auto select-none" style={{ width: size, height: size }}>
      <style>{`
        @keyframes lw-blink-${id} { 0%,49% { opacity: 1 } 50%,100% { opacity: .25 } }
        @keyframes lw-tick-${id} { 0% { transform: translateX(-50%) rotate(0deg) } 50% { transform: translateX(-50%) rotate(-14deg) } 100% { transform: translateX(-50%) rotate(0deg) } }
        @keyframes lw-pulse-${id} { 0%,100% { transform: translate(-50%,-50%) scale(1) } 50% { transform: translate(-50%,-50%) scale(1.07) } }
      `}</style>

      {/* glow behind the wheel */}
      <div className="absolute inset-[-12%] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.35),transparent_65%)] pointer-events-none" />

      <svg viewBox="-14 -14 228 228" width={size} height={size} className="relative drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)]" aria-hidden>
        <defs>
          <linearGradient id={`rim-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="35%" stopColor="#F59E0B" />
            <stop offset="65%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
          <radialGradient id={`shine-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#fff" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.28" />
          </radialGradient>
          <radialGradient id={`coin-${id}`} cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#FFF4B8" />
            <stop offset="50%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#D97706" />
          </radialGradient>
        </defs>

        {/* gold rim + lights (static) */}
        <circle cx={R} cy={R} r={R + 13} fill={`url(#rim-${id})`} />
        <circle cx={R} cy={R} r={R + 3} fill="#7C2D12" />
        {Array.from({ length: BULBS }, (_, i) => {
          const a = ((i * 360) / BULBS - 90) * (Math.PI / 180);
          return (
            <circle
              key={i}
              cx={R + (R + 8) * Math.cos(a)}
              cy={R + (R + 8) * Math.sin(a)}
              r="3.4"
              fill="#FFFBEB"
              stroke="#FDE047"
              strokeWidth="1"
              style={{
                animation: `lw-blink-${id} ${spinning ? 0.25 : 1.1}s linear infinite`,
                animationDelay: i % 2 ? `${spinning ? 0.125 : 0.55}s` : '0s',
                filter: 'drop-shadow(0 0 3px #FDE047)',
              }}
            />
          );
        })}

        {/* spinning face */}
        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: `${R}px ${R}px`,
            transition: spinning ? 'transform 5s cubic-bezier(0.12, 0.7, 0.08, 1)' : 'none',
          }}
        >
          {WHEEL_SLOTS.map((s, i) => {
            const mid = i * SLOT_DEG + SLOT_DEG / 2;
            const jackpot = s.id === 'c100';
            return (
              <g key={i}>
                <path d={slotPath(i, R)} fill={s.color} stroke="#FEF3C7" strokeWidth="1.5" />
                <path d={slotPath(i, R * 0.42)} fill={s.dark} opacity="0.35" />
                <g transform={`rotate(${mid} ${R} ${R})`}>
                  {s.id === 'again' ? (
                    <>
                      <text x={R} y={R - 70} textAnchor="middle" fill="#fff" fontWeight="900" fontSize="15" stroke={s.dark} strokeWidth="0.6">↻</text>
                      <text x={R} y={R - 52} textAnchor="middle" fill="#fff" fontWeight="900" fontSize="11" letterSpacing="0.5" stroke={s.dark} strokeWidth="0.4">AGAIN</text>
                    </>
                  ) : (
                    <>
                      <circle cx={R} cy={R - 74} r={jackpot ? 9 : 7.5} fill={`url(#coin-${id})`} stroke="#92400E" strokeWidth="1" />
                      <text x={R} y={R - 73} textAnchor="middle" dominantBaseline="central" fontSize={jackpot ? 9 : 8} fill="#92400E" fontWeight="900">★</text>
                      <text
                        x={R}
                        y={R - 50}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={jackpot ? '#B91C1C' : '#fff'}
                        fontWeight="900"
                        fontSize={jackpot ? 19 : 18}
                        stroke={jackpot ? '#FEF9C3' : s.dark}
                        strokeWidth={jackpot ? 0.8 : 0.7}
                        paintOrder="stroke"
                      >
                        {label(s.id)}
                      </text>
                      {jackpot && (
                        <text x={R} y={R - 34} textAnchor="middle" dominantBaseline="central" fill="#B91C1C" fontWeight="900" fontSize="7" letterSpacing="0.6">
                          JACKPOT
                        </text>
                      )}
                    </>
                  )}
                </g>
              </g>
            );
          })}
          <circle cx={R} cy={R} r={R} fill={`url(#shine-${id})`} pointerEvents="none" />
        </g>
      </svg>

      {/* pointer */}
      <div
        className="absolute left-1/2 top-[-4px] z-10 origin-top"
        style={{ transform: 'translateX(-50%)', animation: spinning ? `lw-tick-${id} 0.14s linear infinite` : undefined }}
      >
        <svg width="34" height="44" viewBox="0 0 34 44" aria-hidden className="drop-shadow-[0_3px_4px_rgba(0,0,0,0.5)]">
          <path d="M17 42 L3 12 A14 14 0 1 1 31 12 Z" fill="#DC2626" stroke="#FDE68A" strokeWidth="2.5" />
          <circle cx="17" cy="13" r="5" fill="#FEF3C7" />
        </svg>
      </div>

      {/* hub = SPIN button */}
      <button
        type="button"
        onClick={onSpin}
        disabled={!canSpin || spinning}
        aria-label="Spin the wheel"
        className="absolute left-1/2 top-1/2 z-10 grid place-items-center rounded-full border-4 border-amber-200 bg-[radial-gradient(circle_at_35%_30%,#FEF08A,#F59E0B_55%,#B45309)] text-red-700 font-black tracking-wide shadow-[0_4px_0_#78350F,0_8px_18px_rgba(0,0,0,0.45)] active:translate-y-[2px] disabled:cursor-default disabled:saturate-50"
        style={{
          width: size * 0.26,
          height: size * 0.26,
          transform: 'translate(-50%,-50%)',
          fontSize: size * 0.055,
          animation: canSpin && !spinning ? `lw-pulse-${id} 1.2s ease-in-out infinite` : undefined,
        }}
      >
        SPIN
      </button>
    </div>
  );
};

export default LuckyWheel;
