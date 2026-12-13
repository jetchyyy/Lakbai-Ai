import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Motion presets (keyframes live in styles/index.css under "Animated icons"):
 * - flame:  flicker with a warm glow (streaks)
 * - bounce: hop with a squash (trophies, wins)
 * - wiggle: shake side to side (gifts, notifications)
 * - pop:    quick grow and settle (generic)
 * - tilt:   lean and lift (nav icons)
 * - spin:   full turn (settings, sun)
 * - pulse:  heartbeat (alerts, timers)
 * - draw:   the strokes draw in (charts, trends)
 * - nudge:  slide right and back (arrows)
 */
export type IconPreset = 'flame' | 'bounce' | 'wiggle' | 'pop' | 'tilt' | 'spin' | 'pulse' | 'draw' | 'nudge';

interface AnimatedIconProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  icon: LucideIcon;
  preset: IconPreset;
  /** Classes for the svg itself (size, colour, fill). */
  iconClassName?: string;
  /** Plays when the icon, or an ancestor with the `group` class, is hovered. Default true. */
  hover?: boolean;
  /** Loops quietly forever. Use on 2-3 hero elements per screen at most. */
  idle?: boolean;
  /** Plays once when first mounted. */
  playOnMount?: boolean;
  /** Plays once when first scrolled into view. */
  playInView?: boolean;
  /** Plays once every time this value changes (e.g. a counter going up). */
  trigger?: unknown;
  strokeWidth?: number;
}

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  icon: Icon,
  preset,
  iconClassName,
  hover = true,
  idle = false,
  playOnMount = false,
  playInView = false,
  trigger,
  strokeWidth,
  className,
  ...rest
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  // Bumping `plays` remounts the svg with the play class, restarting the keyframes.
  const [plays, setPlays] = useState(playOnMount ? 1 : 0);
  const firstTrigger = useRef(true);

  useEffect(() => {
    if (playInView && inView) setPlays((n) => n + 1);
  }, [playInView, inView]);

  useEffect(() => {
    if (firstTrigger.current) {
      firstTrigger.current = false;
      return;
    }
    setPlays((n) => n + 1);
  }, [trigger]);

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(
        'ai inline-flex shrink-0',
        `ai-${preset}`,
        hover && 'ai-hover',
        idle && 'ai-idle anim-idle',
        className,
      )}
      {...rest}
    >
      <Icon key={plays} strokeWidth={strokeWidth} className={cn(plays > 0 && 'ai-play', iconClassName)} />
    </span>
  );
};

export default AnimatedIcon;
