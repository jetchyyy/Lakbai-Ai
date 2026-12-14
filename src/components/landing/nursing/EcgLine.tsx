import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../../lib/utils';
import { EASE_EXPO } from '../tokens';

/**
 * Heartbeat / ECG waveform motif drawn in code. Uses currentColor so the
 * brand accent is controlled via Tailwind text-* classes (e.g. text-blue-500).
 */
export const EcgLine: React.FC<{ className?: string }> = ({ className }) => {
  const reduce = useReducedMotion();

  // Two clean P-QRS-T cardiac cycles across a 420x72 canvas.
  const d =
    'M 0 40 L 42 40 Q 50 40 55 34 Q 60 28 66 34 Q 71 40 78 40 ' +
    'L 90 40 L 97 48 L 108 10 L 118 62 L 126 40 ' +
    'L 140 40 Q 150 40 158 31 Q 167 24 176 31 Q 184 40 196 40 ' +
    'L 238 40 Q 246 40 251 34 Q 256 28 262 34 Q 267 40 274 40 ' +
    'L 286 40 L 293 48 L 304 10 L 314 62 L 322 40 ' +
    'L 336 40 Q 346 40 354 31 Q 363 24 372 31 Q 380 40 392 40 L 420 40';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 72"
      fill="none"
      className={cn('block w-full h-auto overflow-visible', className)}
    >
      {/* Subtle baseline grid hint */}
      <line
        x1="0"
        y1="40"
        x2="420"
        y2="40"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      {/* Main ECG trace */}
      <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? undefined : { pathLength: 0, opacity: 0.4 }}
        animate={reduce ? undefined : { pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.25, ease: EASE_EXPO }}
      />
      {/* End pulse dot */}
      <motion.circle
        cx="416"
        cy="40"
        r="3.5"
        fill="currentColor"
        initial={reduce ? undefined : { scale: 0, opacity: 0 }}
        animate={reduce ? undefined : { scale: [1, 1.35, 1], opacity: 1 }}
        transition={{
          opacity: { duration: 0.2, delay: 1.55 },
          scale: { duration: 2, delay: 1.55, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
    </svg>
  );
};
