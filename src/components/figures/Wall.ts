import type { WallFigure } from '../../types/figure';
import { add, fit, mul, pt, Sheet, SMALL, sub, unit, type Pt } from './primitives';

/** Horizontal positions where the wall outline meets elevation `y`. */
function cuts(profile: Pt[], y: number): number[] {
  return profile.flatMap((a, i) => {
    const b = profile[(i + 1) % profile.length];
    if (y < Math.min(a.y, b.y) || y > Math.max(a.y, b.y)) return [];
    return a.y === b.y ? [a.x, b.x] : [a.x + ((b.x - a.x) * (y - a.y)) / (b.y - a.y)];
  });
}

export function drawWall(s: Sheet, f: WallFigure) {
  const xs = f.profile.map((p) => p.x);
  const ys = f.profile.map((p) => p.y);
  const [minX, maxX, minY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys)];
  const tops = [...(f.left ?? []), ...(f.right ?? [])].map((l) => l.top);
  const maxY = Math.max(...ys, ...tops);
  const reach = Math.max((maxX - minX) * 0.75, (maxY - minY) * 0.5);
  const x0 = f.left?.length ? minX - reach : minX;
  const x1 = f.right?.length ? maxX + reach : maxX;
  const view = fit([pt(x0, minY), pt(x1, maxY), ...(f.dims ?? []).flatMap((d) => [d.from, d.to])], 268, 210, { minW: 150, minH: 100 });

  const side = (layers: NonNullable<WallFigure['left']>, edge: number, pick: (...v: number[]) => number) => {
    const sorted = [...layers].sort((a, b) => b.top - a.top);
    sorted.forEach((layer, i) => {
      const bottom = sorted[i + 1]?.top ?? minY;
      const top = layer.top;
      if (top <= bottom) return;
      const eps = (top - bottom) * 1e-4;
      // Follow the wall face, including its corners.
      const levels = [...new Set([bottom + eps, ...ys.filter((y) => y > bottom && y < top).flatMap((y) => [y - eps, y + eps]), top - eps])].sort((a, b) => b - a);
      const face = levels.map((y) => {
        const c = cuts(f.profile, y);
        return view.map(pt(c.length ? pick(...c) : pick === Math.min ? maxX : minX, y));
      });
      const region = [view.map(pt(edge, top)), ...face, view.map(pt(edge, bottom))];
      s.area(region, layer.kind === 'water' ? 'water' : 'sand');
      const a = view.map(pt(edge, top));
      const b = pt(face[0].x, view.map(pt(0, top)).y);
      const outer = a.x < b.x;
      if (layer.kind === 'water') {
        s.line(a, b, { w: 1.5, className: 'text-sky-700 dark:text-sky-300' });
        s.waterMark(pt(a.x + (outer ? 14 : -14), a.y));
      } else s.ground(a, b, pt(0, 1));
      const yMid = view.map(pt(0, (top + bottom) / 2)).y;
      s.label(a.x + (outer ? 4 : -4), yMid, layer.label, { anchor: outer ? 'start' : 'end', size: SMALL, push: pt(0, -1), maxWidth: Math.max(70, Math.abs(b.x - a.x) - 8) });
    });
  };
  if (f.left?.length) side(f.left, x0, Math.min);
  if (f.right?.length) side(f.right, x1, Math.max);

  const wall = f.profile.map(view.map);
  s.poly(wall, { w: 0, fill: 'currentColor', className: 'text-slate-200 dark:text-slate-700', avoid: false });
  s.area(wall, 'concrete');
  s.poly(wall, { w: 2.2 });
  const gx0 = view.map(pt(x0, minY));
  const gx1 = view.map(pt(x1, minY));
  s.ground(pt(gx0.x - (f.left?.length ? 0 : 14), gx0.y), pt(gx1.x + (f.right?.length ? 0 : 14), gx1.y), pt(0, 1));

  const centre = view.map(pt((minX + maxX) / 2, (minY + Math.max(...ys)) / 2));
  for (const d of f.dims ?? []) {
    const a = view.map(d.from);
    const b = view.map(d.to);
    const along = unit(sub(b, a));
    let normal = pt(-along.y, along.x);
    const m = mul(add(a, b), 0.5);
    if ((m.x - centre.x) * normal.x + (m.y - centre.y) * normal.y < 0) normal = mul(normal, -1);
    s.dim(a, b, d.label, mul(normal, 22));
  }
}
