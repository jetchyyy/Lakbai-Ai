import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IPhone } from '../IPhone';
import { MacBook } from '../MacBook';
import { EASE_EXPO } from '../tokens';
import { CivilDesktopHome, CivilPhoneProblem, CivilPhoneResult } from './CivilScreens';

/** Logical stage size; the whole set scales down to fit narrower screens. */
const STAGE_W = 1000;
const STAGE_H = 720;

/**
 * Hero device set for /civil: a laptop with the Civil dashboard in the center,
 * a phone with a mock board result on the left and one with a solved beam problem on the right.
 */
export const CivilDeviceStage: React.FC = () => {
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
        aria-label="Lakbai AI Civil Engineering reviewer: the three papers on a laptop, a sample mock board result on one phone and a solved beam problem on another"
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})` }}
      >
        {/* Center: MacBook with the Civil dashboard */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 120, top: 0 }}
        >
          <MacBook width={760}>
            <CivilDesktopHome />
          </MacBook>
        </motion.div>

        {/* Left: iPhone with a sample mock board result */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 70, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 16, top: 295 }}
        >
          <motion.div {...float(0)}>
            <IPhone width={205} finish="silver">
              <CivilPhoneResult />
            </IPhone>
          </motion.div>
        </motion.div>

        {/* Right: iPhone with the beam problem */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 70, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: 1.1, delay: 0.5, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 755, top: 250 }}
        >
          <motion.div {...float(1.5)}>
            <IPhone width={225}>
              <CivilPhoneProblem />
            </IPhone>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
