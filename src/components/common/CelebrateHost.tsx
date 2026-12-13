import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CELEBRATE_EVENT, type CelebrateDetail } from '../../lib/celebrate';
import { EASE } from '../../lib/motion';
import { useMotionLevel } from '../../hooks/useMotionLevel';

const MAX_EFFECTS = 10;
const CONFETTI_COLORS = ['#F97316', '#FB923C', '#FBBF24', '#3B82F6', '#F8FAFC', '#1E293B'] as const;
const CONFETTI_COUNT = 120;
const CONFETTI_DURATION_MS = 1800;

interface CoinDot {
  id: number;
  xs: number[];
  ys: number[];
  duration: number;
  delay: number;
}

type ActiveEffect =
  | {
      id: number;
      kind: 'coins';
      x: number;
      y: number;
      labelX: number;
      labelY: number;
      amount?: number;
      dots: CoinDot[];
    }
  | {
      id: number;
      kind: 'streak';
      x: number;
      y: number;
      label: string;
    }
  | {
      id: number;
      kind: 'correct';
      x: number;
      y: number;
    }
  | {
      id: number;
      kind: 'wrong';
      x: number;
      y: number;
    };

interface ConfettiBurst {
  id: number;
  x: number;
  y: number;
}

function findVisibleTarget(name: 'coins' | 'streak'): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const nodes = document.querySelectorAll<HTMLElement>(`[data-celebrate-target="${name}"]`);
  for (const el of nodes) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return el;
  }
  return null;
}

function centerOf(el: HTMLElement): { x: number; y: number } {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function popTarget(el: HTMLElement | null): void {
  if (!el || typeof el.animate !== 'function') return;
  try {
    el.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.18)' },
        { transform: 'scale(0.96)' },
        { transform: 'scale(1)' },
      ],
      { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  } catch {
    // ignore environments without Web Animations API support
  }
}

function sampleQuadBezier(
  dx: number,
  dy: number,
  cx: number,
  cy: number,
  steps = 8,
): { xs: number[]; ys: number[] } {
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const omt = 1 - t;
    xs.push(2 * omt * t * cx + t * t * dx);
    ys.push(2 * omt * t * cy + t * t * dy);
  }
  return { xs, ys };
}

function buildCoinDots(
  ox: number,
  oy: number,
  target: { x: number; y: number } | null,
  amount?: number,
): CoinDot[] {
  const count = clamp(amount ? Math.ceil(amount / 5) + 4 : 6, 5, 8);
  const dots: CoinDot[] = [];
  for (let i = 0; i < count; i++) {
    const spread = (i - (count - 1) / 2) / Math.max(1, (count - 1) / 2);
    if (target) {
      const dx = target.x - ox + (Math.random() - 0.5) * 6;
      const dy = target.y - oy + (Math.random() - 0.5) * 6;
      const dist = Math.hypot(dx, dy) || 1;
      const px = -dy / dist;
      const py = dx / dist;
      const side = i % 2 === 0 ? 1 : -1;
      const bulge = clamp(dist * 0.28, 36, 110) * (0.55 + Math.abs(spread) * 0.65);
      const cx = dx * 0.5 + px * bulge * side;
      const cy = dy * 0.5 + py * bulge * side - 24;
      const { xs, ys } = sampleQuadBezier(dx, dy, cx, cy);
      dots.push({
        id: i,
        xs,
        ys,
        duration: 0.62 + (i % 3) * 0.05,
        delay: i * 0.04,
      });
    } else {
      const dx = spread * 34 + (Math.random() - 0.5) * 14;
      const dy = -(58 + (i % 3) * 18);
      const cx = dx * 0.35;
      const cy = dy * 0.72;
      const { xs, ys } = sampleQuadBezier(dx, dy, cx, cy);
      dots.push({
        id: i,
        xs,
        ys,
        duration: 0.68 + (i % 3) * 0.05,
        delay: i * 0.035,
      });
    }
  }
  return dots;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  circle: boolean;
  rot: number;
  rotSpeed: number;
  tilt: number;
  tiltSpeed: number;
  driftPhase: number;
  driftAmp: number;
  gravity: number;
}

const ConfettiCanvas: React.FC<{ burst: ConfettiBurst; onDone: (id: number) => void }> = ({
  burst,
  onDone,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onDoneRef.current(burst.id);
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles: ConfettiParticle[] = Array.from({ length: CONFETTI_COUNT }, (_, i) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
      const speed = 260 + Math.random() * 620;
      return {
        x: burst.x + (Math.random() - 0.5) * 24,
        y: burst.y + (Math.random() - 0.5) * 16,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 120 - Math.random() * 140,
        w: 5 + Math.random() * 5.5,
        h: 4 + Math.random() * 4.5,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        circle: i % 5 === 0,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 14,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: (Math.random() - 0.5) * 16,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 24 + Math.random() * 48,
        gravity: 940 + Math.random() * 320,
      };
    });

    let rafId = 0;
    let cancelled = false;
    const start = performance.now();
    let last = start;

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - start;
      if (elapsed >= CONFETTI_DURATION_MS) {
        ctx.clearRect(0, 0, width, height);
        onDoneRef.current(burst.id);
        return;
      }

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const progress = elapsed / CONFETTI_DURATION_MS;
      const alpha = progress < 0.65 ? 1 : Math.max(0, 1 - (progress - 0.65) / 0.35);
      const drag = Math.pow(0.982, dt * 60);
      const sec = elapsed / 1000;

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = alpha;

      for (const p of particles) {
        p.vx *= drag;
        p.vy = p.vy * drag + p.gravity * dt;
        p.x += (p.vx + Math.sin(sec * 4.5 + p.driftPhase) * p.driftAmp) * dt;
        p.y += p.vy * dt;
        p.rot += p.rotSpeed * dt;
        p.tilt += p.tiltSpeed * dt;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.circle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const flutter = Math.max(0.2, Math.abs(Math.cos(p.tilt)));
          ctx.fillRect(-p.w / 2, (-p.h * flutter) / 2, p.w, p.h * flutter);
        }
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [burst.id, burst.x, burst.y]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none"
    />
  );
};

/** Global overlay that renders celebration effects dispatched via `celebrate(...)`. */
export const CelebrateHost: React.FC = () => {
  const [level] = useMotionLevel();
  const prefersReduced = useReducedMotion();
  const disabled = Boolean(prefersReduced) || level === 'off';

  const [effects, setEffects] = useState<ActiveEffect[]>([]);
  const [confetti, setConfetti] = useState<ConfettiBurst | null>(null);
  const nextIdRef = useRef(1);
  const timersRef = useRef<Set<number>>(new Set());
  const coinPopTimerRef = useRef<number | null>(null);
  const levelRef = useRef(level);
  levelRef.current = level;

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current.clear();
    if (coinPopTimerRef.current !== null) {
      window.clearTimeout(coinPopTimerRef.current);
      coinPopTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (level !== 'full') setConfetti(null);
  }, [level]);

  useEffect(() => {
    if (disabled) {
      clearTimers();
      setEffects([]);
      setConfetti(null);
      return;
    }

    const schedule = (fn: () => void, ms: number) => {
      const t = window.setTimeout(() => {
        timersRef.current.delete(t);
        fn();
      }, ms);
      timersRef.current.add(t);
    };

    const pushEffect = (effect: ActiveEffect, lifetimeMs: number) => {
      setEffects((prev) => {
        const trimmed = prev.length >= MAX_EFFECTS ? prev.slice(-(MAX_EFFECTS - 1)) : prev;
        return [...trimmed, effect];
      });
      schedule(() => {
        setEffects((prev) => prev.filter((item) => item.id !== effect.id));
      }, lifetimeMs);
    };

    const onCelebrate = (event: Event) => {
      const detail = (event as CustomEvent<CelebrateDetail>).detail;
      if (!detail) return;

      const curLevel = levelRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const ox = typeof detail.x === 'number' && Number.isFinite(detail.x) ? detail.x : vw / 2;
      const oy = typeof detail.y === 'number' && Number.isFinite(detail.y) ? detail.y : vh / 2;
      const id = nextIdRef.current++;

      if (detail.kind === 'confetti') {
        if (curLevel === 'subtle') return;
        const cx = typeof detail.x === 'number' && Number.isFinite(detail.x) ? detail.x : vw / 2;
        const cy = typeof detail.y === 'number' && Number.isFinite(detail.y) ? detail.y : vh * 0.35;
        setConfetti({ id, x: cx, y: cy });
        return;
      }

      if (detail.kind === 'coins') {
        const amount = detail.amount && detail.amount > 0 ? Math.floor(detail.amount) : undefined;
        const subtle = curLevel === 'subtle';
        if (subtle && !amount) return;

        const targetEl = subtle ? null : findVisibleTarget('coins');
        const targetPos = targetEl ? centerOf(targetEl) : null;
        const dots = subtle ? [] : buildCoinDots(ox, oy, targetPos, amount);

        pushEffect(
          {
            id,
            kind: 'coins',
            x: ox,
            y: oy,
            labelX: clamp(ox, 40, vw - 40),
            labelY: clamp(oy, 52, vh - 28),
            amount,
            dots,
          },
          subtle ? 900 : 1150,
        );

        if (targetEl) {
          if (coinPopTimerRef.current !== null) window.clearTimeout(coinPopTimerRef.current);
          coinPopTimerRef.current = window.setTimeout(() => {
            coinPopTimerRef.current = null;
            popTarget(findVisibleTarget('coins') ?? targetEl);
          }, 640);
        }
        return;
      }

      if (detail.kind === 'streak') {
        const targetEl = findVisibleTarget('streak');
        const origin = targetEl ? centerOf(targetEl) : { x: ox, y: oy };
        const n = detail.amount && detail.amount > 0 ? Math.floor(detail.amount) : 1;
        if (targetEl && curLevel === 'full') popTarget(targetEl);

        pushEffect(
          {
            id,
            kind: 'streak',
            x: clamp(origin.x, 48, vw - 48),
            y: clamp(origin.y < 64 ? origin.y + 18 : origin.y, 44, vh - 28),
            label: `+${n} 🔥`,
          },
          1000,
        );
        return;
      }

      if (detail.kind === 'correct') {
        pushEffect({ id, kind: 'correct', x: ox, y: oy }, 560);
        return;
      }

      if (detail.kind === 'wrong') {
        pushEffect({ id, kind: 'wrong', x: ox, y: oy }, 440);
      }
    };

    window.addEventListener(CELEBRATE_EVENT, onCelebrate);
    return () => {
      window.removeEventListener(CELEBRATE_EVENT, onCelebrate);
      clearTimers();
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-none overflow-hidden"
    >
      {confetti && (
        <ConfettiCanvas
          key={confetti.id}
          burst={confetti}
          onDone={(doneId) => setConfetti((cur) => (cur?.id === doneId ? null : cur))}
        />
      )}

      {effects.map((effect) => {
        if (effect.kind === 'coins') {
          return (
            <React.Fragment key={effect.id}>
              {effect.dots.map((dot) => (
                <motion.span
                  key={dot.id}
                  style={{
                    left: effect.x,
                    top: effect.y,
                    background: 'radial-gradient(circle at 35% 30%, #FFF4B8, #FBBF24 55%, #D97706)',
                  }}
                  className="fixed -ml-1.5 -mt-1.5 w-3 h-3 rounded-full border border-amber-700/50 shadow-sm will-change-transform"
                  initial={{ x: dot.xs[0], y: dot.ys[0], scale: 0.45, opacity: 0 }}
                  animate={{
                    x: dot.xs,
                    y: dot.ys,
                    scale: [0.45, 1.05, 1, 1, 1, 1, 0.95, 0.8, 0.4],
                    opacity: [0, 1, 1, 1, 1, 1, 1, 0.85, 0],
                  }}
                  transition={{ duration: dot.duration, delay: dot.delay, ease: EASE }}
                />
              ))}
              {effect.amount !== undefined && (
                <div
                  style={{ left: effect.labelX, top: effect.labelY }}
                  className="fixed -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.span
                    className="block font-display font-extrabold text-sm tracking-tight text-amber-500 dark:text-amber-300 drop-shadow-[0_1px_2px_rgba(15,23,42,0.45)] will-change-transform"
                    initial={{ y: 0, scale: 0.75, opacity: 0 }}
                    animate={{ y: -44, scale: [0.75, 1.12, 1, 0.96], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 0.85, times: [0, 0.2, 0.72, 1], ease: EASE }}
                  >
                    +{effect.amount}
                  </motion.span>
                </div>
              )}
            </React.Fragment>
          );
        }

        if (effect.kind === 'streak') {
          return (
            <div
              key={effect.id}
              style={{ left: effect.x, top: effect.y }}
              className="fixed -translate-x-1/2 -translate-y-1/2"
            >
              <motion.span
                className="block font-display font-extrabold text-base whitespace-nowrap text-orange-500 dark:text-amber-300 drop-shadow-[0_1px_2px_rgba(15,23,42,0.45)] will-change-transform"
                initial={{ y: 4, scale: 0.75, opacity: 0 }}
                animate={{ y: -38, scale: [0.75, 1.12, 1, 0.96], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.92, times: [0, 0.2, 0.72, 1], ease: EASE }}
              >
                {effect.label}
              </motion.span>
            </div>
          );
        }

        if (effect.kind === 'correct') {
          return (
            <div
              key={effect.id}
              style={{ left: effect.x, top: effect.y }}
              className="fixed -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              <motion.span
                className="w-14 h-14 rounded-full border-2 border-emerald-500 will-change-transform"
                initial={{ scale: 0.35, opacity: 0.95 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.48, ease: EASE }}
              />
              <motion.span
                className="absolute w-7 h-7 rounded-full bg-emerald-500 text-white shadow-sm flex items-center justify-center will-change-transform"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: [0.4, 1.12, 1, 0.9], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.5, times: [0, 0.28, 0.72, 1], ease: EASE }}
              >
                <Check className="w-4 h-4" strokeWidth={3} />
              </motion.span>
            </div>
          );
        }

        return (
          <div
            key={effect.id}
            style={{ left: effect.x, top: effect.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <motion.span
              className="w-12 h-12 rounded-full border-2 border-red-500/80 will-change-transform"
              initial={{ scale: 0.55, opacity: 0.75 }}
              animate={{ scale: 1.35, opacity: 0 }}
              transition={{ duration: 0.38, ease: EASE }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default CelebrateHost;
