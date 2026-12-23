import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IPhone } from '../IPhone';
import { MacBook } from '../MacBook';
import { EASE_EXPO } from '../tokens';
import { LetDesktopHome, LetFilipinoCard, LetPhoneQuestion } from './LetScreens';

/** Logical stage size; the whole set scales down to fit narrower screens. */
const STAGE_W = 1000;
const STAGE_H = 720;

/**
 * Hero device set for /let: a laptop showing the LET dashboard in the center,
 * flanked by a Filipino GenEd card on the left and an iPhone showing a ProfEd question on the right.
 */
export const LetDeviceStage: React.FC = () => {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const float = (delay: number) =>
    reduce
      ? undefined
      : {
          animate: { y: [0, -10, 0] },
          transition: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' as const },
        };

  return (
    <div ref={boxRef} className="relative mx-auto w-full max-w-[1000px]" style={{ height: STAGE_H * scale }}>
      {/* Soft brand glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[40%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/10"
      />
      <div
        role="img"
        aria-label="Lakbai AI LET reviewer on a laptop, a Filipino General Education sample card, and an iPhone showing a Professional Education question"
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})` }}
      >
        {/* Center: MacBook with LET dashboard */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 120, top: 0 }}
        >
          <MacBook width={760}>
            <LetDesktopHome />
          </MacBook>
        </motion.div>

        {/* Left: Filipino General Education item card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 70, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 16, top: 360 }}
        >
          <motion.div {...float(0)}>
            <LetFilipinoCard />
          </motion.div>
        </motion.div>

        {/* Right: iPhone with Professional Education item */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 70, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: 1.1, delay: 0.5, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 775, top: 295 }}
        >
          <motion.div {...float(1.5)}>
            <IPhone width={205}>
              <LetPhoneQuestion />
            </IPhone>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
