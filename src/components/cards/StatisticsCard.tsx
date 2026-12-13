import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { iconByName } from '../../lib/icons';
import { EASE_EXPO, riseIn } from '../../lib/motion';
import { useMotionLevel } from '../../hooks/useMotionLevel';
import { AnimatedIcon, type IconPreset } from '../common/AnimatedIcon';
import { Card } from '../common/Card';
import { cn } from '../../lib/utils';

const DEFAULT_PRESET: Record<string, IconPreset> = {
  Flame: 'flame',
  Trophy: 'bounce',
  TrendingUp: 'draw',
  AlertCircle: 'pulse',
};

function parseLeadingNumber(value: string | number): { num: number; decimals: number; suffix: string } | null {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return null;
    const decimals = Number.isInteger(value) ? 0 : (String(value).split('.')[1]?.length ?? 0);
    return { num: value, decimals, suffix: '' };
  }
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const num = Number(match[1]);
  if (!Number.isFinite(num)) return null;
  const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
  return { num, decimals, suffix: match[2] };
}

const AnimatedStatValue: React.FC<{ value: string | number }> = ({ value }) => {
  const parsed = parseLeadingNumber(value);
  const hasNumber = parsed !== null;
  const target = parsed?.num ?? 0;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const osReduce = useReducedMotion();
  const [motionLevel] = useMotionLevel();
  const reduced = Boolean(osReduce) || motionLevel === 'off';

  const prevRef = useRef(reduced ? target : 0);
  const [display, setDisplay] = useState(reduced ? target : 0);

  useEffect(() => {
    if (!hasNumber) return;
    if (reduced) {
      prevRef.current = target;
      setDisplay(target);
      return;
    }
    if (!inView) return;
    const from = prevRef.current;
    if (from === target) {
      setDisplay(target);
      return;
    }
    const controls = animate(from, target, {
      duration: 0.9,
      ease: EASE_EXPO,
      onUpdate: (v) => {
        prevRef.current = v;
        setDisplay(v);
      },
      onComplete: () => {
        prevRef.current = target;
        setDisplay(target);
      },
    });
    return () => controls.stop();
  }, [hasNumber, inView, reduced, target]);

  if (!parsed || reduced) {
    return <span ref={ref}>{value}</span>;
  }

  const formatted = parsed.decimals > 0 ? display.toFixed(parsed.decimals) : String(Math.round(display));
  return (
    <span ref={ref}>
      {formatted}
      {parsed.suffix}
    </span>
  );
};

interface StatisticsCardProps {
  title: string;
  value: string | number;
  iconName: string;
  iconColorClass?: string;
  bgColorClass?: string;
  /** Stagger index for the entrance animation. */
  index?: number;
  /** Override the default icon motion preset inferred from iconName. */
  preset?: IconPreset;
  /** Keep the icon gently animating while idle (use sparingly, e.g. active streak). */
  idle?: boolean;
  className?: string;
}

export const StatisticsCard: React.FC<StatisticsCardProps> = ({
  title,
  value,
  iconName,
  iconColorClass = "text-blue-600",
  bgColorClass = "bg-blue-50 dark:bg-blue-950/20",
  index = 0,
  preset,
  idle = false,
  className,
}) => {
  const IconComponent = iconByName(iconName);
  const resolvedPreset: IconPreset = preset ?? DEFAULT_PRESET[iconName] ?? 'pop';

  return (
    <motion.div {...riseIn(index)} className="h-full">
      <Card
        className={cn(
          "relative group h-full p-5 flex items-center gap-4 hover:-translate-y-1 hover:border-slate-200 dark:hover:border-slate-700 motion-reduce:hover:translate-y-0",
          className,
        )}
      >
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-20 dark:group-hover:opacity-25 shadow-[0_12px_28px_-6px_currentColor]",
            iconColorClass,
          )}
        />
        <div className={cn("p-3 rounded-xl shrink-0", bgColorClass, iconColorClass)}>
          <AnimatedIcon
            icon={IconComponent}
            preset={resolvedPreset}
            playInView={!idle}
            hover
            idle={idle}
            iconClassName="w-6 h-6"
          />
        </div>
        <div className="min-w-0">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</h4>
          <p className="text-xl font-extrabold text-slate-800 dark:text-slate-100 font-display leading-tight mt-0.5 tabular-nums">
            <AnimatedStatValue value={value} />
          </p>
        </div>
      </Card>
    </motion.div>
  );
};
export default StatisticsCard;
