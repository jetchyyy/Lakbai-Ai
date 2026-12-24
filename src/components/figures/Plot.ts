import type { PlotFigure } from '../../types/figure';
import { num, pt, Sheet, SMALL, textWidth, W } from './primitives';

/** Round tick values covering `lo`..`hi`. */
function ticks(lo: number, hi: number): number[] {
  const span = hi - lo || Math.abs(hi) || 1;
  const raw = span / 5;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((v) => v >= raw)!;
  const first = Math.floor(lo / step + 1e-9);
  const last = Math.max(Math.ceil(hi / step - 1e-9), first + 1);
  return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * step);
}

const short = (v: number) => (Math.abs(v) >= 1e5 || (v !== 0 && Math.abs(v) < 0.001) ? v.toExponential(1) : num(v));

const STYLES = [
  { className: '', dash: undefined },
  { className: 'text-blue-600 dark:text-blue-400', dash: undefined },
  { className: 'text-emerald-600 dark:text-emerald-400', dash: '2 4' },
  { className: 'text-amber-600 dark:text-amber-400', dash: '9 3 2 3' },
];

/**
 * Sampled curves (7+ points that keep bending) drawn smoothly; straight-line diagrams are left alone.
 * Each piece stays between its two points, so the curve never overshoots a peak.
 */
export function smooth(points: [number, number][]): [number, number][] {
  const slope = (i: number) => (points[i + 1][1] - points[i][1]) / (points[i + 1][0] - points[i][0]);
  const n = points.length;
  if (n < 7 || points.some((p, i) => i > 0 && p[0] <= points[i - 1][0])) return points;
  const size = Math.max(...points.slice(1).map((_, i) => Math.abs(slope(i)))) || 1;
  if (points.slice(2).some((_, i) => Math.abs(slope(i + 1) - slope(i)) < size * 1e-3)) return points;
  // Slope at each point: zero at a peak, else the mean of its two sides (monotone cubic).
  const m = points.map((_, i) => {
    if (i === 0) return slope(0);
    if (i === n - 1) return slope(n - 2);
    const [a, b] = [slope(i - 1), slope(i)];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  const out: [number, number][] = [points[0]];
  for (let i = 0; i < n - 1; i++) {
    const [[x0, y0], [x1, y1]] = [points[i], points[i + 1]];
    const h = x1 - x0;
    for (let k = 1; k <= 8; k++) {
      const t = k / 8;
      const [t2, t3] = [t * t, t * t * t];
      out.push([x0 + h * t, (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * h * m[i + 1]]);
    }
  }
  return out;
}

export function drawPlot(s: Sheet, f: PlotFigure) {
  const all = [...f.series.flatMap((x) => x.points), ...(f.marks ?? []).map((m): [number, number] => [m.x, m.y])];
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const tx = ticks(Math.min(...xs), Math.max(...xs));
  const ty = ticks(Math.min(0, ...ys), Math.max(0, ...ys));
  const left = 30 + Math.max(...ty.map((v) => textWidth(short(v), SMALL)));
  const right = W - 16;
  const height = 200;
  const X = (v: number) => left + ((v - tx[0]) / (tx[tx.length - 1] - tx[0])) * (right - left);
  const Y = (v: number) => height - ((v - ty[0]) / (ty[ty.length - 1] - ty[0])) * height;

  const grid = { w: 0.6, className: 'opacity-20', avoid: false };
  for (const v of tx) s.line(pt(X(v), 0), pt(X(v), height), grid);
  for (const v of ty) s.line(pt(left, Y(v)), pt(right, Y(v)), grid);
  const zeroX = X(Math.min(Math.max(0, tx[0]), tx[tx.length - 1]));
  const zeroY = Y(0);
  f.series.forEach((series, i) => {
    if (!series.fill) return;
    const pts = smooth(series.points).map(([x, y]) => pt(X(x), Y(y)));
    s.poly([pt(pts[0].x, zeroY), ...pts, pt(pts[pts.length - 1].x, zeroY)], { w: 0, fill: 'currentColor', className: `opacity-15 ${STYLES[i % 4].className}`, avoid: false });
  });
  s.arrow(pt(left, zeroY), pt(right + 8, zeroY), 1.3);
  s.arrow(pt(zeroX, height), pt(zeroX, -10), 1.3);
  for (const [i, v] of tx.entries()) {
    s.line(pt(X(v), height), pt(X(v), height + 4), { w: 1, avoid: false });
    // Skip every other number when they would collide.
    const crowded = (right - left) / (tx.length - 1) < Math.max(...tx.map((t) => textWidth(short(t), SMALL))) + 6;
    if (!crowded || i % 2 === 0) s.label(X(v), height + 13, short(v), { size: SMALL, push: pt(0, 1) });
  }
  for (const v of ty) {
    s.line(pt(left - 4, Y(v)), pt(left, Y(v)), { w: 1, avoid: false });
    s.label(left - 7, Y(v), short(v), { size: SMALL, anchor: 'end', push: pt(-1, 0) });
  }
  f.series.forEach((series, i) => {
    const style = STYLES[i % 4];
    s.poly(smooth(series.points).map(([x, y]) => pt(X(x), Y(y))), { w: 2.4, closed: false, className: style.className, dash: series.dashed ? '7 5' : style.dash });
  });
  for (const m of f.marks ?? []) {
    const p = pt(X(m.x), Y(m.y));
    s.circle(p, 4, { fill: 'currentColor' });
    const dir = pt(p.x > W * 0.7 ? -1 : 1, -1);
    s.label(p.x + dir.x * 8, p.y - 13, m.label, { anchor: dir.x > 0 ? 'start' : 'end', size: SMALL, push: dir });
  }
  s.label((left + right) / 2, height + 32, f.xLabel, { size: SMALL, push: pt(0, 1) });
  s.label(10, height / 2, f.yLabel, { size: SMALL, rotate: true, push: pt(0, -1) });

  let y = height + 52;
  let x = left;
  f.series.forEach((series, i) => {
    if (series.label === undefined) return;
    const width = textWidth(series.label, SMALL) + 34;
    if (x > left && x + width > W - 4) {
      x = left;
      y += 20;
    }
    s.line(pt(x, y), pt(x + 20, y), { w: 2.4, className: STYLES[i % 4].className, dash: series.dashed ? '6 4' : STYLES[i % 4].dash, avoid: false });
    s.label(x + 24, y, series.label, { anchor: 'start', size: SMALL, push: pt(0, 1) });
    x += width + 12;
  });
}
