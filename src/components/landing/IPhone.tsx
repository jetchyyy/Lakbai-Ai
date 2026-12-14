import React, { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

/** Logical screen size the content is designed at (iPhone 15 Pro points). */
const SCREEN_W = 393;
const SCREEN_H = 852;

/** Frame and button colours per finish. */
const FINISHES = {
  titanium: {
    frame: 'linear-gradient(135deg,#d9dce0 0%,#8a8e94 18%,#5d6168 35%,#a7abb0 52%,#6b6f75 70%,#c9ccd0 86%,#7c8086 100%)',
    button: (dir: string) => `linear-gradient(${dir},#55595f,#b9bdc2 45%,#7d8187)`,
  },
  orange: {
    frame: 'linear-gradient(135deg,#ffc69a 0%,#f07a2a 18%,#b9480d 36%,#f59a52 52%,#c75614 70%,#ffb27a 86%,#d0601c 100%)',
    button: (dir: string) => `linear-gradient(${dir},#a8460f,#ffb27a 45%,#d0601c)`,
  },
  silver: {
    frame: 'linear-gradient(135deg,#f4f5f7 0%,#c4c8cd 18%,#9ea3a9 35%,#e3e5e8 52%,#a9adb3 70%,#eef0f2 86%,#b5b9be 100%)',
    button: (dir: string) => `linear-gradient(${dir},#8f9399,#eef0f2 45%,#b5b9be)`,
  },
} as const;
export type PhoneFinish = keyof typeof FINISHES;

/**
 * A realistic iPhone Pro drawn in CSS: metal frame (titanium, orange or silver), black bezel,
 * Dynamic Island, side buttons and a soft glass glare. `children` is laid out at 393 x 852
 * points and scaled to fit, so the screen stays crisp at any size.
 */
export const IPhone: React.FC<{ width: number; finish?: PhoneFinish; className?: string; children: React.ReactNode }> = ({
  width,
  finish = 'titanium',
  className,
  children,
}) => {
  const f = FINISHES[finish];
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / SCREEN_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const height = width * 2.04;
  const radius = width * 0.165;
  const bezel = width * 0.034;
  const rim = Math.max(2.5, width * 0.011);

  // Side buttons: [side, top %, height %]
  const buttons: ['l' | 'r', number, number][] = [
    ['l', 17.5, 4.2], // action button
    ['l', 25.5, 7.6], // volume up
    ['l', 35, 7.6], // volume down
    ['r', 28, 11.5], // side button
  ];

  return (
    <div className={cn('relative', className)} style={{ width, height }}>
      {buttons.map(([side, top, h], i) => (
        <span
          key={i}
          aria-hidden
          className="absolute rounded-sm"
          style={{
            top: `${top}%`,
            height: `${h}%`,
            width: rim * 1.4,
            [side === 'l' ? 'left' : 'right']: -rim * 1.1,
            background: f.button(side === 'l' ? '90deg' : '270deg'),
          }}
        />
      ))}

      {/* Titanium frame */}
      <div
        className="absolute inset-0 shadow-[0_50px_80px_-30px_rgba(12,26,38,0.55),0_24px_40px_-20px_rgba(12,26,38,0.45)]"
        style={{
          borderRadius: radius,
          padding: rim,
          background: f.frame,
        }}
      >
        {/* Inner edge highlight */}
        <div
          className="h-full w-full"
          style={{
            borderRadius: radius - rim,
            padding: 1,
            background: 'linear-gradient(160deg,rgba(255,255,255,.55),rgba(255,255,255,0) 30%,rgba(0,0,0,.4) 70%,rgba(255,255,255,.25))',
          }}
        >
          {/* Bezel */}
          <div className="h-full w-full bg-black" style={{ borderRadius: radius - rim - 1, padding: bezel }}>
            {/* Screen */}
            <div
              ref={screenRef}
              className="relative h-full w-full overflow-hidden bg-slate-50 dark:bg-slate-950"
              style={{ borderRadius: radius - rim - 1 - bezel * 0.9 }}
            >
              <div
                className="absolute left-0 top-0 origin-top-left"
                style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})` }}
              >
                {children}
              </div>

              {/* Dynamic Island */}
              <div
                aria-hidden
                className="absolute left-1/2 -translate-x-1/2 bg-black"
                style={{ top: '1.4%', width: '31%', height: '4%', borderRadius: 999 }}
              >
                <span
                  className="absolute top-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    right: '9%',
                    width: '13%',
                    aspectRatio: '1',
                    background: 'radial-gradient(circle at 35% 35%,#2b3a55,#0a0f1a 60%)',
                  }}
                />
              </div>

              {/* Glass glare */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ background: 'linear-gradient(115deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.05) 28%,rgba(255,255,255,0) 42%)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPhone;
