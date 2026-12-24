import type { ConnectionFigure } from '../../types/figure';
import { DIRS } from './Truss';
import { add, fit, mid, mul, num, pt, Sheet, SMALL, sub, unit, W } from './primitives';

export function drawConnection(s: Sheet, f: ConnectionFigure) {
  const u = f.unit ?? 'mm';
  const { width, height } = f.plate;
  const bolts = f.bolts ?? [];
  const welds = f.welds ?? [];
  const view = fit(
    [pt(0, 0), pt(width, height), ...welds.flatMap((w) => [pt(w.x1, w.y1), pt(w.x2, w.y2)]), ...(f.load ? [pt(f.load.x, f.load.y)] : [])],
    W - 110, 190, { minW: 90, minH: 70 },
  );
  const corner = view.map(pt(0, 0));
  const far = view.map(pt(width, height));
  const plate = [corner, pt(far.x, corner.y), far, pt(corner.x, far.y)];
  s.poly(plate, { w: 0, fill: 'currentColor', className: 'opacity-[0.07]', avoid: false });
  s.poly(plate, { w: 2 });

  const radius = Math.max(4, Math.min(11, ((f.boltDia ?? width / 18) * view.sx) / 2));
  for (const b of bolts) {
    const p = view.map(b);
    s.circle(p, radius, { w: 1.8 });
    s.line(pt(p.x - radius - 4, p.y), pt(p.x + radius + 4, p.y), { w: 0.7 });
    s.line(pt(p.x, p.y - radius - 4), pt(p.x, p.y + radius + 4), { w: 0.7 });
    s.solid(p.x - radius, p.y - radius, p.x + radius, p.y + radius);
  }

  const centre = mid(corner, far);
  for (const w of welds) {
    const a = view.map(pt(w.x1, w.y1));
    const b = view.map(pt(w.x2, w.y2));
    s.line(a, b, { w: 4 });
    const along = unit(sub(b, a));
    let normal = pt(-along.y, along.x);
    const c = mid(a, b);
    if ((c.x - centre.x) * normal.x + (c.y - centre.y) * normal.y > 0) normal = mul(normal, -1);
    for (let d = 3; d < Math.hypot(b.x - a.x, b.y - a.y); d += 6) {
      const p = add(a, mul(along, d));
      s.line(p, add(p, add(mul(normal, 7), mul(along, 3))), { w: 1, avoid: false });
    }
    if (w.label !== undefined) s.label(c.x + normal.x * 18, c.y + normal.y * 18, w.label, { size: SMALL, push: normal });
  }

  if (f.load) {
    const p = view.map(f.load);
    const d = DIRS[f.load.dir];
    s.circle(p, 3, { fill: 'currentColor' });
    const from = sub(p, mul(d, 46));
    s.arrow(from, p, 2.4);
    s.label(from.x - d.x * 8, from.y - d.y * 11, f.load.label, { anchor: d.x > 0 ? 'end' : d.x < 0 ? 'start' : 'middle', push: mul(d, -1) });
  }

  // Bolt spacing is what the calculation needs; the plate size is shown when there are no bolts.
  const bottom = Math.max(corner.y, f.load ? view.map(f.load).y : corner.y);
  const chain = (values: number[]) => [...new Set(values)].sort((a, b) => a - b);
  const xs = bolts.length ? chain([...bolts.map((b) => b.x), ...(f.load && (f.load.dir === 'up' || f.load.dir === 'down') ? [f.load.x] : [])]) : [0, width];
  const ys = bolts.length ? chain([...bolts.map((b) => b.y), ...(f.load && (f.load.dir === 'left' || f.load.dir === 'right') ? [f.load.y] : [])]) : [0, height];
  const dimY = bottom + 24;
  for (let i = 1; i < xs.length && xs.length <= 7; i++) {
    const [a, b] = [view.map(pt(xs[i - 1], 0)).x, view.map(pt(xs[i], 0)).x];
    for (const x of [a, b]) s.line(pt(x, corner.y + 3), pt(x, dimY + 5), { w: 0.6, className: 'opacity-50', avoid: false });
    s.dim(pt(a, dimY), pt(b, dimY), `${num(xs[i] - xs[i - 1])} ${u}`);
  }
  const dimX = view.left - 24;
  for (let i = 1; i < ys.length && ys.length <= 7; i++) {
    const [a, b] = [view.map(pt(0, ys[i - 1])).y, view.map(pt(0, ys[i])).y];
    for (const y of [a, b]) s.line(pt(dimX - 5, y), pt(corner.x - 3, y), { w: 0.6, className: 'opacity-50', avoid: false });
    s.dim(pt(dimX, a), pt(dimX, b), `${num(ys[i] - ys[i - 1])} ${u}`);
  }

  const notes = [f.plate.label, f.boltDia !== undefined && bolts.length ? `Bolts: ⌀ ${num(f.boltDia)} ${u}` : undefined].filter(Boolean);
  s.label(W / 2, dimY + 24, notes.join(' · ') || undefined, { size: SMALL, push: pt(0, 1) });
}
