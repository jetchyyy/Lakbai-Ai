import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IPhone } from '../IPhone';
import { MacBook } from '../MacBook';
import { IPhoneDuo } from '../IPhoneDuo';
import { NurseQuiz } from '../nursing/NursingScreens';
import { PhoneHome } from '../PhoneHome';
import { EASE_EXPO } from '../tokens';
import { DesktopHome, LicensePicker } from './DeviceScreens';

/** Logical stage size; the whole set scales down to fit narrower screens. */
const STAGE_W = 1000;
const STAGE_H = 720;

/**
 * Hero device set for the general landing: a laptop showing the dashboard, flanked by
 * an iPhone (home screen) and an open iPhone Duo foldable (license picker and a Nursing question).
 */
export const DeviceStage: React.FC = () => {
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
    reduce ? undefined : { animate: { y: [0, -10, 0] }, transition: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' as const } };

  return (
    <div ref={boxRef} className="relative mx-auto w-full max-w-[1000px]" style={{ height: STAGE_H * scale }}>
      {/* Soft brand glow and floor shadow */}
      <div aria-hidden className="absolute left-1/2 top-[40%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/10" />
      <div
        role="img"
        aria-label="Lakbai AI on a laptop, an iPhone and an open iPhone Duo: the study dashboard, the home screen, the license picker and a Nursing question"
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})` }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 120, top: 0 }}
        >
          <MacBook width={760}>
            <DesktopHome />
          </MacBook>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 70, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -4 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 18, top: 330 }}
        >
          <motion.div {...float(0)}>
            <IPhone width={190}>
              <PhoneHome />
            </IPhone>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: EASE_EXPO }}
          className="absolute"
          style={{ left: 610, top: 305 }}
        >
          <motion.div {...float(1.5)}>
            <IPhoneDuo width={380} finish="star" left={<LicensePicker />} right={<NurseQuiz />} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
