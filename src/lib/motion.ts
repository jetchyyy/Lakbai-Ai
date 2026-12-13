/**
 * Shared motion language for the app (landing keeps its own copy in landing/tokens).
 *
 * Rules: animate transform and opacity only; one entrance, one hover/press
 * response and at most one idle loop per element; idle loops only on a few
 * hero elements per screen and always marked with the `anim-idle` class so the
 * motion setting and hidden tabs can switch them off.
 */
import type { Transition } from 'framer-motion';

/** Quint-out: entrances and small UI moves. Expo-out: long reveals. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING = {
  /** Buttons, toggles, small UI. */
  snappy: { type: 'spring', stiffness: 500, damping: 30 } satisfies Transition,
  /** Icons, mascots, rewards: a little overshoot. */
  bouncy: { type: 'spring', stiffness: 380, damping: 14 } satisfies Transition,
  /** Cards and panels. */
  gentle: { type: 'spring', stiffness: 180, damping: 24 } satisfies Transition,
} as const;

export const DURATION = { fast: 0.15, base: 0.25, slow: 0.5 } as const;

/** Delay for the i-th item in a list; capped so late items don't lag. */
export const stagger = (i: number, step = 0.06) => Math.min(i, 6) * step;

/** Entrance used by cards and list items. */
export const riseIn = (i = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: DURATION.slow, delay: stagger(i), ease: EASE },
});

/** User setting: full (default), subtle (no idle loops), off (no motion). */
export type MotionLevel = 'full' | 'subtle' | 'off';
export const MOTION_LEVEL_KEY = 'cpa-motion-level';
