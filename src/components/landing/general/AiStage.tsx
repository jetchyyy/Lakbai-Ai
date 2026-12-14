import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IPhone } from '../IPhone';
import { MacBook } from '../MacBook';
import { EASE_EXPO } from '../tokens';
import { AskOdyPhone, OdyChatDesktop, StudyPlanPhone } from './OdyScreens';

/** Logical stage size; the set scales down to fit narrower screens. */
const STAGE_W = 1000;
const STAGE_H = 640;

/**
 * The AI features on devices: Chat with Ody on a laptop, Ask Ody on an iPhone (left) and the
 * study plan on an iPhone (right). Sits on the navy AI band of the general landing.
 */
export const AiStage: React.FC = () => {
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

  const rise = (delay: number, rotate = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 60, rotate },
    whileInView: { opacity: 1, y: 0, rotate },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 1, delay, ease: EASE_EXPO },
  });
  const float = (delay: number) =>
    reduce ? undefined : { animate: { y: [0, -10, 0] }, transition: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' as const } };

  return (
    <div ref={boxRef} className="relative mx-auto w-full max-w-[1000px]" style={{ height: STAGE_H * scale }}>
      <div aria-hidden className="absolute left-1/2 top-[45%] h-[70%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />
      <div
        role="img"
        aria-label="Lakbai AI's AI features on a laptop and two iPhones: Chat with Ody suggesting what to practice and making a study plan, Ask Ody explaining a FAR question step by step, and the day-by-day study plan"
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})` }}
      >
        <motion.div className="absolute" style={{ left: 150, top: 10 }} {...rise(0)}>
          <MacBook width={700}>
            <OdyChatDesktop />
          </MacBook>
        </motion.div>

        <motion.div className="absolute" style={{ left: 0, top: 190 }} {...rise(0.15, -4)}>
          <motion.div {...float(0)}>
            <IPhone width={205}>
              <AskOdyPhone />
            </IPhone>
          </motion.div>
        </motion.div>

        <motion.div className="absolute" style={{ left: 795, top: 215 }} {...rise(0.3, 4)}>
          <motion.div {...float(1.5)}>
            <IPhone width={205}>
              <StudyPlanPhone />
            </IPhone>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AiStage;
