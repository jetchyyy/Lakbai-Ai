import { DOME, SATURATION_END, domeHalf, saturation, statePoint } from '../../lib/figures';
import type { CycleFigure } from '../../types/figure';
import { add, mid, mul, pt, Sheet, SMALL, sub, unit, W, type Pt } from './primitives';

const NAMES: Record<CycleFigure['axes'], [string, string]> = {
  Ts: ['Entropy, s', 'Temperature, T'],
  Pv: ['Specific volume, v', 'Pressure, P'],
  Ph: ['Enthalpy, h', 'Pressure, P'],
  hs: ['Entropy, s', 'Enthalpy, h'],
  psychro: ['Dry-bulb temperature', 'Humidity ratio'],
};

export function drawCycle(s: Sheet, f: CycleFigure) {
  const left = 34;
  const width = W - left - 14;
  const height = 210;
  const map = (p: Pt) => pt(left + (p.x / 10) * width, height - (p.y / 10) * height);
  const [x, y] = NAMES[f.axes];
  s.arrow(pt(left, height), pt(left + width + 8, height), 1.3);
  if (f.axes === 'psychro') {
    // the humidity scale of a psychrometric chart is on the right
    s.arrow(pt(left + width, height), pt(left + width, -6), 1.3);
    s.label(W - 8, height / 2, y, { size: SMALL, rotate: true, push: pt(1, 0) });
    const pts = Array.from({ length: 30 }, (_, i) => (i / 29) * SATURATION_END).map((v) => map(pt(v, saturation(v))));
    s.poly(pts, { w: 1.6, closed: false, className: 'text-sky-700 dark:text-sky-300' });
  } else {
    s.arrow(pt(left, height), pt(left, -8), 1.3);
    s.label(13, height / 2, y, { size: SMALL, rotate: true, push: pt(-1, 0) });
  }
  s.label(left + width / 2, height + 16, x, { size: SMALL, push: pt(0, 1) });
  if (f.dome) {
    const ys = Array.from({ length: 41 }, (_, i) => DOME.foot + (DOME.top - DOME.foot) * Math.sin(((i / 40) * Math.PI) / 2));
    const side = (k: number) => ys.map((v) => map(pt(5 + k * domeHalf(v), v)));
    s.poly([...side(-1), ...side(1).reverse()], { w: 1.4, closed: false, className: 'text-sky-700 dark:text-sky-300' });
  }

  const at = new Map(f.states.map((st) => [st.id, map(pt(...statePoint(st, f.states)!))]));
  const centre = mul([...at.values()].reduce(add, pt(0, 0)), 1 / at.size);
  for (const p of f.paths) {
    const a = at.get(p.from)!;
    const b = at.get(p.to)!;
    const m = mid(a, b);
    const dash = p.dashed ? '6 4' : undefined;
    let tip = m;
    let dir = sub(b, a);
    if (p.bulge) {
      const size = Math.min(34, Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) * 0.3);
      const wanted = m.y + (p.bulge === 'up' ? -1 : 1) * size * 2;
      // on a sloping process the curve bends but never turns back
      const c = pt(m.x, Math.abs(b.y - a.y) > 24 ? Math.min(Math.max(a.y, b.y), Math.max(Math.min(a.y, b.y), wanted)) : wanted);
      const curve = Array.from({ length: 21 }, (_, i) => {
        const t = i / 20;
        return add(add(mul(a, (1 - t) ** 2), mul(c, 2 * t * (1 - t))), mul(b, t * t));
      });
      s.poly(curve, { w: 2.2, closed: false, dash });
      tip = curve[10];
      dir = sub(curve[11], curve[9]);
    } else s.line(a, b, { w: 2.2, dash });
    s.head(add(tip, mul(unit(dir), 5)), dir, 10);
    const out = unit(sub(tip, centre));
    const n = unit(pt(-dir.y, dir.x));
    const away = n.x * out.x + n.y * out.y >= 0 ? n : mul(n, -1);
    const t = add(tip, mul(away, 14));
    s.label(t.x, t.y, p.label, { size: SMALL, push: away, anchor: Math.abs(away.x) < 0.4 ? 'middle' : away.x > 0 ? 'start' : 'end' });
  }
  for (const st of f.states) {
    const p = at.get(st.id)!;
    s.circle(p, 3.6, { fill: 'currentColor' });
    const out = at.size > 1 ? unit(sub(p, centre)) : pt(0, -1);
    if (st.label) {
      // a value label is set level with the diagram, inside the axes: above the upper states, below the lower ones
      const up = p.y <= centre.y;
      const side = p.x < W * 0.42 ? 'start' : p.x > W * 0.6 ? 'end' : 'middle';
      const shift = side === 'start' ? -4 : side === 'end' ? 12 : 0;
      s.label(p.x + shift, p.y + (up ? -14 : 14), `${st.id}: ${st.label}`, { size: SMALL, anchor: side, push: pt(0, up ? -1 : 1) });
      continue;
    }
    const t = add(p, mul(len2(out), 13));
    s.label(t.x, t.y, st.id, { size: SMALL, bold: true, push: out });
  }
}

const len2 = (v: Pt) => (v.x || v.y ? v : pt(0, -1));
