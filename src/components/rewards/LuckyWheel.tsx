import React from 'react';
import { WHEEL, type WheelSliceId } from '../../shared/rewards';

const COLORS: Record<WheelSliceId, string> = {
  c1: '#3B82F6',
  c5: '#1D4ED8',
  c10: '#0EA5E9',
  c20: '#2563EB',
  again: '#7C3AED',
  c50: '#0F766E',
  c100: '#F59E0B',
};

/** Each slice's start and end angle, clockwise from the top. Angle ∝ chance, so the wheel never looks easier than it is. */
export const SLICE_ANGLES = (() => {
  let at = 0;
  return WHEEL.map((w) => {
    const span = (w.weight / 1000) * 360;
    const out = { id: w.id, start: at, end: at + span };
    at += span;
    return out;
  });
})();

/**
 * The wheel rotation that lands `slice` under the top pointer, at least 5 full turns past `from`.
 * Lands somewhere inside the slice (not always dead centre) so it feels natural.
 */
export function rotationFor(slice: WheelSliceId, from: number, rng: () => number = Math.random): number {
  const a = SLICE_ANGLES.find((s) => s.id === slice)!;
  const target = a.start + (a.end - a.start) * (0.2 + 0.6 * rng());
  const base = from + 360 * 5;
  const want = (((-target - base) % 360) + 360) % 360;
  return base + want;
}

const R = 100;
const point = (deg: number, r: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [R + r * Math.cos(rad), R + r * Math.sin(rad)] as const;
};

export const LuckyWheel: React.FC<{ rotation: number; spinning: boolean; size?: number }> = ({ rotation, spinning, size = 240 }) => (
  <div className="relative mx-auto" style={{ width: size, height: size }}>
    {/* pointer */}
    <div className="absolute left-1/2 -top-1 -translate-x-1/2 z-10 w-0 h-0 border-l-[11px] border-r-[11px] border-t-[18px] border-l-transparent border-r-transparent border-t-rose-500 drop-shadow" />
    <svg
      viewBox="-8 -8 216 216"
      width={size}
      height={size}
      role="img"
      aria-label="Lucky spin wheel"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: spinning ? 'transform 4.2s cubic-bezier(0.17, 0.67, 0.12, 1)' : 'none',
      }}
    >
      <circle cx={R} cy={R} r={R + 6} fill="#0F172A" />
      {SLICE_ANGLES.map((s) => {
        const w = WHEEL.find((x) => x.id === s.id)!;
        const [x1, y1] = point(s.start, R);
        const [x2, y2] = point(s.end, R);
        const large = s.end - s.start > 180 ? 1 : 0;
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = point(mid, R * 0.66);
        const wide = s.end - s.start >= 12;
        return (
          <g key={s.id}>
            <path d={`M${R},${R} L${x1},${y1} A${R},${R} 0 ${large} 1 ${x2},${y2} Z`} fill={COLORS[s.id]} stroke="#0F172A" strokeWidth="0.8" />
            {wide && (
              <text
                x={lx}
                y={ly}
                transform={`rotate(${mid - 90} ${lx} ${ly})`}
                textAnchor="middle"
                dominantBaseline="central"
                fill="white"
                fontWeight="800"
                fontSize={s.id === 'again' ? 10 : 15}
              >
                {s.id === 'again' ? 'AGAIN' : w.label}
              </text>
            )}
          </g>
        );
      })}
      {/* jackpot marker: the slice is a sliver, so flag it at the rim */}
      {(() => {
        const s = SLICE_ANGLES.find((x) => x.id === 'c100')!;
        const mid = (s.start + s.end) / 2;
        const [x, y] = point(mid, R - 9);
        return (
          <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="12" transform={`rotate(${mid} ${x} ${y})`}>
            ★
          </text>
        );
      })()}
      <circle cx={R} cy={R} r="16" fill="#0F172A" stroke="#F59E0B" strokeWidth="3" />
    </svg>
  </div>
);

export default LuckyWheel;
