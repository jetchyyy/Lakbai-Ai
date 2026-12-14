import React, { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

/** Each half of the inner display is laid out at the regular iPhone size and scaled to fit. */
const PANE_W = 393;
const PANE_H = 852;

const FINISHES = {
  /** Night Sky: dark titanium. */
  night: {
    frame: 'linear-gradient(135deg,#5b6472 0%,#2a313b 22%,#161b22 45%,#3b4451 62%,#1d232b 80%,#4a5361 100%)',
    hinge: 'linear-gradient(90deg,#0d1014,#3b4451 45%,#59626f 50%,#3b4451 55%,#0d1014)',
  },
  /** Star White: light titanium. */
  star: {
    frame: 'linear-gradient(135deg,#ffffff 0%,#dcdfe3 22%,#b9bdc3 45%,#eceef0 62%,#c4c8cd 80%,#f4f5f7 100%)',
    hinge: 'linear-gradient(90deg,#8d9197,#e4e6e9 45%,#ffffff 50%,#e4e6e9 55%,#8d9197)',
  },
} as const;
export type DuoFinish = keyof typeof FINISHES;

const Pane: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / PANE_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: PANE_W, height: PANE_H, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
};

/**
 * A realistic foldable iPhone (iPhone Duo) drawn in CSS, opened like a book and folded back
 * slightly so the hinge reads: titanium frame, thin bezel, a soft crease down the middle,
 * a front camera on the right half, and glass glare. `left` and `right` are each laid out at
 * 393 x 852 points (the same stills the regular IPhone uses) and scaled to fit. No logos.
 */
export const IPhoneDuo: React.FC<{
  /** Width of the open device in px. */
  width: number;
  finish?: DuoFinish;
  /** How far each half folds back, in degrees (0 = flat). */
  fold?: number;
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
}> = ({ width, finish = 'night', fold = 9, left, right, className }) => {
  const f = FINISHES[finish];
  const half = width / 2;
  const height = half * (PANE_H / PANE_W) * 0.98;
  const rim = Math.max(2.5, width * 0.006);
  const bezel = width * 0.012;
  const radius = width * 0.05;

  const halfStyle = (side: 'l' | 'r'): React.CSSProperties => ({
    width: half,
    height,
    padding: rim,
    background: f.frame,
    borderRadius: side === 'l' ? `${radius}px ${rim}px ${rim}px ${radius}px` : `${rim}px ${radius}px ${radius}px ${rim}px`,
    transformOrigin: side === 'l' ? 'right center' : 'left center',
    transform: `rotateY(${side === 'l' ? fold : -fold}deg)`,
  });
  const glassStyle = (side: 'l' | 'r'): React.CSSProperties => ({
    borderRadius: side === 'l' ? `${radius - rim}px 0 0 ${radius - rim}px` : `0 ${radius - rim}px ${radius - rim}px 0`,
    padding: side === 'l' ? `${bezel}px 0 ${bezel}px ${bezel}px` : `${bezel}px ${bezel}px ${bezel}px 0`,
  });
  const screenRadius = (side: 'l' | 'r') =>
    side === 'l' ? `${radius - rim - bezel * 0.8}px 0 0 ${radius - rim - bezel * 0.8}px` : `0 ${radius - rim - bezel * 0.8}px ${radius - rim - bezel * 0.8}px 0`;

  return (
    <div className={cn('relative', className)} style={{ width, height, perspective: width * 2.4 }}>
      {/* Hinge spine peeking out at the top and bottom */}
      <span aria-hidden className="absolute left-1/2 -translate-x-1/2 rounded-full" style={{ top: -rim * 0.6, width: width * 0.028, height: height + rim * 1.2, background: f.hinge }} />

      <div className="relative flex h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
        {(['l', 'r'] as const).map((side) => (
          <div
            key={side}
            className="relative shadow-[0_50px_80px_-30px_rgba(12,26,38,0.55),0_24px_40px_-20px_rgba(12,26,38,0.45)]"
            style={halfStyle(side)}
          >
            <div className="h-full w-full bg-black" style={glassStyle(side)}>
              <div className="relative h-full w-full overflow-hidden" style={{ borderRadius: screenRadius(side) }}>
                <Pane>{side === 'l' ? left : right}</Pane>
                {/* Front camera, top centre of the right half (clear of the status bar icons) */}
                {side === 'r' && (
                  <span
                    aria-hidden
                    className="absolute rounded-full"
                    style={{ top: height * 0.018, left: '50%', transform: 'translateX(-50%)', width: half * 0.04, height: half * 0.04, background: 'radial-gradient(circle at 35% 35%,#2b3a55,#05070b 65%)' }}
                  />
                )}
                {/* Crease: a soft shadow along the fold */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0"
                  style={
                    side === 'l'
                      ? { right: 0, width: half * 0.09, background: 'linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.10) 70%,rgba(0,0,0,.22))' }
                      : { left: 0, width: half * 0.09, background: 'linear-gradient(270deg,rgba(0,0,0,0),rgba(0,0,0,.06) 70%,rgba(0,0,0,.16))' }
                  }
                />
                {/* Glass glare, brighter on the half turned toward the light */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      side === 'l'
                        ? 'linear-gradient(115deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.04) 32%,rgba(255,255,255,0) 48%)'
                        : 'linear-gradient(115deg,rgba(255,255,255,.06) 0%,rgba(255,255,255,0) 40%)',
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};



/** The wide (held sideways) inner display, laid out at this size and scaled to fit. */
export const DUO_WIDE_W = 1000;
export const DUO_WIDE_H = 790;

/**
 * The iPhone Duo held sideways with the inner display open as one wide screen, folded gently
 * toward the viewer (both outer edges come forward, the crease sits back), like Apple's product
 * shots. `screen` is laid out at 1000 x 790 and drawn across both halves; keep a gap around the
 * middle (x 470 to 530) so no text sits on the crease. No logos.
 */
export const IPhoneDuoWide: React.FC<{ width: number; finish?: DuoFinish; fold?: number; screen: React.ReactNode; className?: string }> = ({
  width,
  finish = 'star',
  fold = 12,
  screen,
  className,
}) => {
  const f = FINISHES[finish];
  const half = width / 2;
  const height = width * (DUO_WIDE_H / DUO_WIDE_W);
  const rim = Math.max(3, width * 0.007);
  const bezel = width * 0.014;
  const radius = width * 0.045;
  const screenW = width - 2 * (rim + bezel);
  const scale = screenW / DUO_WIDE_W;

  return (
    <div className={cn('relative', className)} style={{ width, height, perspective: width * 2 }}>
      <div className="relative flex h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
        {(['l', 'r'] as const).map((side) => {
          const l = side === 'l';
          return (
            <div
              key={side}
              className="relative shadow-[0_60px_90px_-35px_rgba(12,26,38,0.55),0_26px_44px_-22px_rgba(12,26,38,0.45)]"
              style={{
                width: half,
                height,
                padding: l ? `${rim}px 0 ${rim}px ${rim}px` : `${rim}px ${rim}px ${rim}px 0`,
                background: f.frame,
                borderRadius: l ? `${radius}px 0 0 ${radius}px` : `0 ${radius}px ${radius}px 0`,
                transformOrigin: l ? 'right center' : 'left center',
                // Outer edges toward the viewer, crease back.
                transform: `rotateY(${l ? fold : -fold}deg)`,
              }}
            >
              <div
                className="h-full w-full bg-black"
                style={{
                  borderRadius: l ? `${radius - rim}px 0 0 ${radius - rim}px` : `0 ${radius - rim}px ${radius - rim}px 0`,
                  padding: l ? `${bezel}px 0 ${bezel}px ${bezel}px` : `${bezel}px ${bezel}px ${bezel}px 0`,
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden bg-slate-50 dark:bg-slate-950"
                  style={{ borderRadius: l ? `${radius - rim - bezel}px 0 0 ${radius - rim - bezel}px` : `0 ${radius - rim - bezel}px ${radius - rim - bezel}px 0` }}
                >
                  {/* The same wide screen on both halves, shifted so each shows its side. */}
                  <div
                    className="absolute top-0 origin-top-left"
                    style={{ left: l ? 0 : -screenW / 2, width: DUO_WIDE_W, height: DUO_WIDE_H, transform: `scale(${scale})` }}
                  >
                    {screen}
                  </div>
                  {/* Crease shading */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0"
                    style={
                      l
                        ? { right: 0, width: half * 0.12, background: 'linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.08) 70%,rgba(0,0,0,.2))' }
                        : { left: 0, width: half * 0.12, background: 'linear-gradient(270deg,rgba(0,0,0,0),rgba(0,0,0,.05) 70%,rgba(0,0,0,.14))' }
                    }
                  />
                  {/* Glass glare */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: l
                        ? 'linear-gradient(120deg,rgba(255,255,255,.14) 0%,rgba(255,255,255,.04) 30%,rgba(255,255,255,0) 46%)'
                        : 'linear-gradient(240deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 38%)',
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Hinge cover along the fold */}
      <span aria-hidden className="absolute left-1/2 -translate-x-1/2 rounded-full" style={{ top: rim * 0.4, bottom: rim * 0.4, width: width * 0.012, background: f.hinge, opacity: 0.85 }} />
    </div>
  );
};

export default IPhoneDuo;
