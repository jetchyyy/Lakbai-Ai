import React, { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

/** Logical screen size the content is designed at (a 16:10 laptop display). */
export const LAPTOP_SCREEN_W = 1440;
export const LAPTOP_SCREEN_H = 900;

const FINISHES = {
  silver: {
    lid: 'linear-gradient(180deg,#e9ebee 0%,#c9cdd2 40%,#b7bbc1 100%)',
    deck: 'linear-gradient(180deg,#c9ccd1 0%,#e3e5e8 18%,#d9dce0 60%,#cfd2d6 100%)',
    hinge: 'linear-gradient(180deg,#2a2d32,#8d9197)',
    well: 'linear-gradient(180deg,#b9bcc1,#c6c9cd)',
    pad: 'linear-gradient(180deg,#d4d7db,#dfe1e4)',
    edge: 'linear-gradient(180deg,#e7e9ec,#a9adb3)',
    lip: 'linear-gradient(180deg,#9a9ea4,#c9ccd0)',
  },
  midnight: {
    lid: 'linear-gradient(180deg,#3a4350 0%,#262d37 45%,#1b2028 100%)',
    deck: 'linear-gradient(180deg,#232932 0%,#323a46 18%,#2c333e 60%,#252b34 100%)',
    hinge: 'linear-gradient(180deg,#0b0d10,#1b2028)',
    well: 'linear-gradient(180deg,#1b2028,#20262e)',
    pad: 'linear-gradient(180deg,#2a313b,#303844)',
    edge: 'linear-gradient(180deg,#3a4350,#1b2028)',
    lip: 'linear-gradient(180deg,#14181e,#2a313b)',
  },
} as const;
export type LaptopFinish = keyof typeof FINISHES;

/** Base tilt in degrees: 90 would be flat on the table seen edge-on, lower shows more keyboard. */
const TILT = 70;

/** Relative key widths per row (function row, numbers, QWERTY, ASDF, ZXCV, bottom row). */
const KEY_ROWS: number[][] = [
  Array(14).fill(1),
  [...Array(13).fill(1), 1.5],
  [1.5, ...Array(13).fill(1)],
  [1.8, ...Array(11).fill(1), 1.8],
  [2.3, ...Array(10).fill(1), 2.3],
  [1, 1, 1, 1.25, 5.6, 1.25, 1, 1, 1, 1],
];

/**
 * A realistic thin-and-light laptop drawn in CSS, seen from the front and a little above:
 * aluminium lid, slim black bezel with a camera, glass glare, and a base tilted in 3D with
 * keyboard, trackpad and a front thumb lip. No logos.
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
  // Base depth (front to back) and how tall it looks once tilted.
  const depth = width * 0.62;
  const edge = Math.max(4, width * 0.018);
  const baseH = depth * 0.36 + edge;

  return (
    <div className={cn('relative', className)} style={{ width, height: lidH + baseH }}>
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

      {/* Base: tilted toward the viewer in 3D so the keyboard and trackpad show */}
      <div
        aria-hidden
        className="absolute left-0"
        style={{ top: lidH - 1, width, height: baseH, perspective: width * 3.6, perspectiveOrigin: '50% -10%' }}
      >
        <div
          className="absolute left-0 top-0"
          style={{ width, height: depth, transformOrigin: '50% 0', transform: `rotateX(${TILT}deg)`, transformStyle: 'preserve-3d' }}
        >
          {/* Deck surface */}
          <div className="absolute inset-0" style={{ background: f.deck, borderRadius: `${rim}px ${rim}px ${width * 0.03}px ${width * 0.03}px` }}>
            {/* Hinge */}
            <div className="absolute inset-x-[3%] top-0" style={{ height: depth * 0.035, background: f.hinge, borderRadius: '0 0 6px 6px' }} />
            {/* Keyboard well */}
            <div
              className="absolute left-1/2 -translate-x-1/2 flex flex-col"
              style={{ top: depth * 0.075, width: width * 0.84, height: depth * 0.44, gap: depth * 0.009, padding: depth * 0.012, borderRadius: width * 0.008, background: f.well }}
            >
              {KEY_ROWS.map((row, r) => (
                <div key={r} className="flex" style={{ flex: r === 0 ? 0.6 : 1, gap: depth * 0.009 }}>
                  {row.map((w, k) => (
                    <span
                      key={k}
                      style={{
                        flex: w,
                        borderRadius: width * 0.0035,
                        background: 'linear-gradient(180deg,#24272c,#121418)',
                        boxShadow: '0 1px 0 rgba(255,255,255,.08) inset, 0 1px 1px rgba(0,0,0,.35)',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
            {/* Trackpad */}
            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{ top: depth * 0.56, width: width * 0.42, height: depth * 0.36, borderRadius: width * 0.012, background: f.pad, boxShadow: '0 0 0 1px rgba(0,0,0,.08) inset, 0 1px 0 rgba(255,255,255,.5)' }}
            />
          </div>
          {/* Front edge, folded down to face the viewer */}
          <div
            className="absolute left-0"
            style={{
              top: depth,
              width,
              height: edge,
              transformOrigin: '50% 0',
              transform: 'rotateX(-90deg)',
              background: f.edge,
              borderRadius: `0 0 ${edge}px ${edge}px`,
            }}
          >
            <span className="absolute left-1/2 top-0 -translate-x-1/2" style={{ width: width * 0.14, height: edge * 0.55, background: f.lip, borderRadius: `0 0 ${edge}px ${edge}px` }} />
          </div>
        </div>
      </div>
      {/* Floor shadow */}
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-slate-900/25 blur-2xl dark:bg-black/50"
        style={{ top: lidH + baseH * 0.82, width: width * 1.15, height: baseH * 0.28, zIndex: -1 }}
      />
    </div>
  );
};

export default MacBook;
