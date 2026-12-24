import type { PhasorFigure } from '../../types/figure';
import { arc } from './Circuit';
import { add, fit, mid, mul, pt, Sheet, SMALL, sub, unit, W, type Pt } from './primitives';

const dir = (deg: number): Pt => pt(Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180));

export function drawPhasor(s: Sheet, f: PhasorFigure) {
  const tips = new Map<string, Pt>();
  const runs = f.phasors.map((p) => {
    const from = p.from === undefined ? pt(0, 0) : tips.get(p.from)!;
    const to = add(from, mul(dir(p.angle), p.mag));
    tips.set(p.label, to);
    return { ...p, a: from, b: to };
  });
  const big = Math.max(...f.phasors.map((p) => p.mag));
  const view = fit([pt(0, 0), pt(big * 0.35, 0), ...runs.map((r) => r.b)], W - 110, 200, { minW: 90, minH: 30 });
  const o = view.map(pt(0, 0));
  const right = Math.max(...runs.map((r) => view.map(r.b).x), o.x + 60) + 22;
  s.line(pt(Math.min(o.x, ...runs.map((r) => view.map(r.b).x)) - 10, o.y), pt(Math.min(right, W - 8), o.y), { w: 0.8, dash: '4 4', className: 'opacity-60', avoid: false });
  const spread = [30, 44, 58];
  (f.arcs ?? []).forEach((x, i) => {
    const radius = spread[i % spread.length];
    const points = arc(o, radius, x.from, x.to, 20);
    s.poly(points, { w: 1.2, closed: false });
    s.head(points[20], sub(points[20], points[19]), 6);
    const m = mul(dir((x.from + x.to) / 2), radius + 14);
    s.label(o.x + m.x, o.y - m.y, x.label, { size: SMALL, push: pt(m.x, -m.y) });
  });
  for (const r of runs) {
    const a = view.map(r.a);
    const b = view.map(r.b);
    if (r.dashed) {
      s.line(a, b, { w: 1.6, dash: '5 4' });
      s.head(b, sub(b, a), 8);
    } else s.arrow(a, b, 2.2);
    const u = unit(sub(b, a));
    const chained = r.from !== undefined;
    const t = chained ? add(mid(a, b), mul(pt(-u.y, u.x), 12)) : add(b, mul(u, 12));
    s.label(t.x, t.y, r.label, { size: SMALL, bold: true, push: chained ? pt(-u.y, u.x) : u, anchor: !chained && Math.abs(u.x) > 0.5 ? (u.x > 0 ? 'start' : 'end') : 'middle' });
  }
  s.circle(o, 2.4, { fill: 'currentColor' });
}
