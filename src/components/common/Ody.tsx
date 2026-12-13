import React, { useCallback, useEffect } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { EASE, SPRING } from '../../lib/motion';
import { useMotionLevel } from '../../hooks/useMotionLevel';
import happy from '../../assets/ody/ody-core-happy.svg';
import celebrate from '../../assets/ody/ody-core-celebrate.svg';
import thinking from '../../assets/ody/ody-core-thinking.svg';
import concerned from '../../assets/ody/ody-core-concerned.svg';

/**
 * Ody, the Odyssey mascot (core kit). Follows the Ody Mascot Guidelines:
 * - approved expressions only: happy (welcome), celebrate (wins/launches),
 *   thinking (tips, FAQs), concerned (problems the user can fix)
 * - supplied artwork only: never tilted, recoloured, cropped or shadowed
 * - at least 64px tall, one Ody per view
 * - not used on score, analytics or results screens
 * - on navy surfaces, place it on a warm-white panel (use `panel`)
 */
const ART = { happy, celebrate, thinking, concerned } as const;

const ALT: Record<OdyExpression, string> = {
  happy: 'Ody, the Odyssey mascot, smiling',
  celebrate: 'Ody, the Odyssey mascot, celebrating',
  thinking: 'Ody, the Odyssey mascot, thinking',
  concerned: 'Ody, the Odyssey mascot, looking concerned',
};

export type OdyExpression = keyof typeof ART;

interface OdyProps {
  expression?: OdyExpression;
  /** Rendered height in px (minimum 64). */
  size?: number;
  /** Wrap in a warm-white panel; required when shown on a navy surface. */
  panel?: boolean;
  decorative?: boolean;
  /** Spring rise-in on mount, gentle idle bob, and hop on tap (no rotation, per mascot rules). */
  animated?: boolean;
  /** Play one celebratory hop shortly after mount (applies when `animated` is true). */
  hopOnMount?: boolean;
  className?: string;
}

const AnimatedOdy: React.FC<{
  panelClasses: string;
  className?: string;
  hopOnMount: boolean;
  children: React.ReactNode;
}> = ({ panelClasses, className, hopOnMount, children }) => {
  const [motionLevel] = useMotionLevel();
  const osReduce = useReducedMotion();
  const reduced = Boolean(osReduce) || motionLevel === 'off';
  const allowIdle = !reduced && motionLevel === 'full';
  const hopControls = useAnimationControls();

  const triggerHop = useCallback(() => {
    if (reduced) return;
    void hopControls.start({
      y: [0, -9, 0],
      scale: [1, 1.03, 1],
      transition: { duration: 0.42, ease: EASE },
    });
  }, [hopControls, reduced]);

  useEffect(() => {
    if (!hopOnMount || reduced) return;
    const id = window.setTimeout(triggerHop, 480);
    return () => window.clearTimeout(id);
  }, [hopOnMount, reduced, triggerHop]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={SPRING.bouncy}
      onClick={triggerHop}
      className={cn('inline-flex cursor-pointer select-none', className)}
    >
      <motion.div animate={hopControls} className="inline-flex">
        <motion.div
          className={cn('inline-flex items-center justify-center anim-idle', panelClasses)}
          animate={allowIdle ? { y: [0, -4, 0] } : { y: 0 }}
          transition={allowIdle ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const Ody: React.FC<OdyProps> = ({
  expression = 'happy',
  size = 120,
  panel = false,
  decorative = false,
  animated = false,
  hopOnMount = false,
  className,
}) => {
  const h = Math.max(64, size);
  const compact = h <= 72;
  const img = (
    <img
      src={ART[expression]}
      alt={decorative ? '' : ALT[expression]}
      aria-hidden={decorative || undefined}
      width={h}
      height={h}
      style={{ height: h, width: 'auto' }}
      className="select-none pointer-events-none"
      draggable={false}
    />
  );

  // Without `panel`, Ody sits directly on light surfaces; in dark mode it still
  // gets the warm-white panel so its navy outline never disappears on navy.
  const panelClasses = cn(
    compact ? 'rounded-2xl' : 'rounded-3xl',
    panel
      ? compact ? 'bg-warm-white p-2' : 'bg-warm-white p-3'
      : compact ? 'dark:bg-warm-white dark:p-2' : 'dark:bg-warm-white dark:p-3',
  );

  if (animated) {
    return (
      <AnimatedOdy panelClasses={panelClasses} className={className} hopOnMount={hopOnMount}>
        {img}
      </AnimatedOdy>
    );
  }

  return (
    <div className={cn('inline-flex items-center justify-center', panelClasses, className)}>
      {img}
    </div>
  );
};

export default Ody;
