import React, { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

/** Logical screen size the content is designed at (a 16:10 laptop display). */
export const LAPTOP_SCREEN_W = 1440;
export const LAPTOP_SCREEN_H = 900;

const FINISHES = {
  silver: {
    lid: 'linear-gradient(180deg,#e9ebee 0%,#c9cdd2 40%,#b7bbc1 100%)',
    deck: 'linear-gradient(180deg,#f2f3f5 0%,#d6d9dd 35%,#aeb2b8 75%,#8d9197 100%)',
    lip: 'linear-gradient(180deg,#b9bdc2,#e4e6e9)',
  },
  midnight: {
    lid: 'linear-gradient(180deg,#3a4350 0%,#262d37 45%,#1b2028 100%)',
    deck: 'linear-gradient(180deg,#4a5361 0%,#2f3642 35%,#1f242c 75%,#14181e 100%)',
    lip: 'linear-gradient(180deg,#1b2028,#3a4350)',
  },
} as const;
export type LaptopFinish = keyof typeof FINISHES;

/**
 * A realistic thin-and-light laptop drawn in CSS: aluminium lid edge, slim black bezel with a
 * camera, glass glare, hinge and a tapered base with a front thumb lip. No logos.
 * `children` is laid out at 1440 x 900 and scaled to fit the screen.
 */
export const MacBook: React.FC<{ width: number; finish?: LaptopFinish; className?: string; children: React.ReactNode }> = ({
  width,
  finish = 'silver',
  className,
  children,
}) => {
  const f = FINISHES[finish];
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / LAPTOP_SCREEN_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const rim = Math.max(2, width * 0.0055);
  const bezel = width * 0.016;
  const topBezel = width * 0.022;
  const radius = width * 0.028;
  const screenW = width - 2 * (rim + bezel);
  const lidH = screenW / 1.6 + topBezel + bezel + 2 * rim;
  const deckW = width * 1.17;
  const deckH = Math.max(6, width * 0.028);

  return (
    <div className={cn('relative', className)} style={{ width, height: lidH + deckH }}>
      {/* Lid: aluminium edge around a black glass panel */}
      <div
        className="absolute inset-x-0 top-0"
        style={{ height: lidH, padding: rim, borderRadius: `${radius}px ${radius}px ${rim * 2}px ${rim * 2}px`, background: f.lid }}
      >
        <div
          className="relative h-full w-full bg-[#050608]"
          style={{
            borderRadius: `${radius - rim}px ${radius - rim}px ${rim}px ${rim}px`,
            padding: `${topBezel}px ${bezel}px ${bezel}px`,
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.06)',
          }}
        >
          {/* Camera */}
          <span
            aria-hidden
            className="absolute left-1/2 -translate-x-1/2 rounded-full"
            style={{
              top: topBezel * 0.36,
              width: topBezel * 0.3,
              height: topBezel * 0.3,
              background: 'radial-gradient(circle at 35% 35%,#2b3a55,#07090d 65%)',
              boxShadow: '0 0 0 1px rgba(255,255,255,.05)',
            }}
          />
          {/* Screen */}
          <div ref={screenRef} className="relative h-full w-full overflow-hidden rounded-[3px] bg-slate-50 dark:bg-slate-950">
            <div
              className="absolute left-0 top-0 origin-top-left"
              style={{ width: LAPTOP_SCREEN_W, height: LAPTOP_SCREEN_H, transform: `scale(${scale})` }}
            >
              {children}
            </div>
            {/* Glass glare */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(118deg,rgba(255,255,255,.13) 0%,rgba(255,255,255,.04) 30%,rgba(255,255,255,0) 46%)' }}
            />
          </div>
        </div>
      </div>

      {/* Hinge shadow */}
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: lidH - 1, width: width * 0.94, height: deckH * 0.35, background: 'linear-gradient(180deg,#0b0d10,#3a3f46)', borderRadius: '0 0 4px 4px' }}
      />

      {/* Base */}
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: lidH,
          width: deckW,
          height: deckH,
          background: f.deck,
          borderRadius: `2px 2px ${deckH * 1.6}px ${deckH * 1.6}px / 2px 2px ${deckH}px ${deckH}px`,
          boxShadow: '0 1px 0 rgba(255,255,255,.6) inset, 0 30px 50px -20px rgba(12,26,38,.55), 0 14px 24px -14px rgba(12,26,38,.5)',
        }}
      >
        {/* Front thumb lip */}
        <span
          className="absolute left-1/2 top-0 -translate-x-1/2"
          style={{ width: deckW * 0.16, height: deckH * 0.42, background: f.lip, borderRadius: `0 0 ${deckH}px ${deckH}px` }}
        />
      </div>
    </div>
  );
};

export default MacBook;
