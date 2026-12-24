import type { SoilFigure } from '../../types/figure';
import { clamp, FONT, num, pt, Sheet, SMALL, W, wrap } from './primitives';

const LINE = 18;

export function drawSoil(s: Sheet, f: SoilFigure) {
  const u = f.unit ?? 'm';
  const structure = !!(f.footing || f.pile);
  const left = 34;
  const right = W - 8;
  const textLeft = structure || f.points?.length ? 168 : 64;
  const textMax = right - textLeft - 8;

  // Each layer is tall enough for its text, and otherwise in proportion to its thickness.
  const total = f.layers.reduce((a, l) => a + l.thickness, 0);
  const deepest = Math.max(total, f.pile?.length ?? 0, f.footing?.depth ?? 0, f.waterTable ?? 0, ...(f.points ?? []).map((p) => p.depth));
  let above = 0;
  const layers = f.layers.map((l, i) => {
    const thickness = l.thickness + (i === f.layers.length - 1 ? (deepest - total) * 1.15 : 0);
    const text = [l.name, ...(l.props ?? [])];
    const lines = text.flatMap((t) => wrap(t, SMALL, textMax));
    // A water table inside the layer leaves only the larger part for the text.
    const share = f.waterTable === undefined ? 0 : (f.waterTable - above) / thickness;
    const part = share > 0 && share <= 1 ? Math.max(share, 1 - share) : 1;
    above += thickness;
    const least = Math.min(360, (lines.length * LINE + (part < 1 || share === 1 ? 30 : 16)) / part);
    return { ...l, thickness, text, height: clamp((thickness / deepest) * 200, least, Math.max(170, least)) };
  });
  const depths = [0];
  const ys = [0];
  for (const l of layers) {
    depths.push(depths[depths.length - 1] + l.thickness);
    ys.push(ys[ys.length - 1] + l.height);
  }
  const Y = (d: number) => {
    let i = 0;
    while (i < layers.length - 1 && d > depths[i + 1]) i++;
    return ys[i] + ((d - depths[i]) / layers[i].thickness) * layers[i].height;
  };
  const bottom = ys[ys.length - 1];

  layers.forEach((l, i) => {
    s.area([pt(left, ys[i]), pt(right, ys[i]), pt(right, ys[i + 1]), pt(left, ys[i + 1])], l.kind ?? 'fill');
    if (i) s.line(pt(left, ys[i]), pt(right, ys[i]), { w: 1.3 });
  });
  s.ground(pt(left, 0), pt(right, 0), pt(0, 1), 2);

  // Depth chain on the left, from the given thicknesses.
  let y = 0;
  f.layers.forEach((l, i) => {
    const next = i === f.layers.length - 1 ? Y(total) : ys[i + 1];
    s.line(pt(10, next), pt(left, next), { w: 0.8, className: 'opacity-60', avoid: false });
    s.dim(pt(16, y), pt(16, next), `${num(l.thickness)} ${u}`);
    y = next;
  });
  s.line(pt(10, 0), pt(left, 0), { w: 0.8, className: 'opacity-60', avoid: false });

  const column = 'text-slate-300 dark:text-slate-600';
  const concrete = (x0: number, y0: number, x1: number, y1: number) => {
    const p = [pt(x0, y0), pt(x1, y0), pt(x1, y1), pt(x0, y1)];
    s.poly(p, { w: 0, fill: 'currentColor', className: column, avoid: false });
    s.poly(p, { w: 1.8 });
    s.solid(x0, y0, x1, y1);
  };
  const cx = 88;
  if (f.footing) {
    const yf = Math.max(Y(f.footing.depth), 20);
    const half = 34;
    concrete(cx - 7, -18, cx + 7, yf - 14);
    concrete(cx - half, yf - 14, cx + half, yf);
    s.dim(pt(cx - half, yf), pt(cx + half, yf), f.footing.widthLabel ?? `B = ${num(f.footing.width)} ${u}`, pt(0, 14));
    s.dim(pt(cx - half - 10, 0), pt(cx - half - 10, yf), `Df = ${num(f.footing.depth)} ${u}`);
    s.label(cx, -30, f.footing.label, { size: SMALL, push: pt(1, 0) });
  }
  if (f.pile) {
    const end = Y(f.pile.length);
    concrete(cx - 8, -14, cx + 8, end);
    s.dim(pt(cx - 22, 0), pt(cx - 22, end), `L = ${num(f.pile.length)} ${u}`);
    // a label names the pile's own size and shape
    if (f.pile.label === undefined) s.label(cx + 14, Math.min(24, end / 2), `⌀ ${num(f.pile.width)} ${u}`, { anchor: 'start', size: SMALL, push: pt(0, 1), maxWidth: textLeft - cx - 16 });
    s.label(cx, -26, f.pile.label, { size: SMALL, push: pt(1, 0) });
  }

  if (f.surcharge !== undefined) {
    for (let x = left + 12; x < right; x += 26) if (!structure || x > textLeft) s.arrow(pt(x, -22), pt(x, -2), 1.1);
    s.line(pt(structure ? textLeft : left + 12, -22), pt(right - 12, -22), { w: 1.2 });
    s.label((textLeft + right) / 2, -34, f.surcharge, { push: pt(0, -1) });
  }

  if (f.waterTable !== undefined) {
    const yw = Y(f.waterTable);
    s.line(pt(left, yw), pt(right, yw), { w: 1.6, dash: '7 4', className: 'text-sky-700 dark:text-sky-300' });
    s.waterMark(pt(right - 18, yw));
    s.label(right - 30, yw - 9, `W.T. at ${num(f.waterTable)} ${u}`, { anchor: 'end', size: SMALL, push: pt(-1, 0) });
  }

  for (const p of f.points ?? []) {
    const yp = Y(p.depth);
    const x = structure ? cx : left + 24;
    s.circle(pt(x, yp), 3.5, { fill: 'currentColor' });
    s.label(x + 9, yp, p.label, { anchor: 'start', size: FONT, bold: true, push: pt(0, 1) });
  }

  layers.forEach((l, i) => {
    const text = l.text.flatMap((t) => wrap(t, SMALL, textMax));
    // Use the larger part of the layer when the water table runs through it.
    let [from, to] = [ys[i], ys[i + 1]];
    const block = text.length * LINE;
    if (f.waterTable !== undefined) {
      const yw = Y(f.waterTable);
      const mid = (from + to) / 2;
      if (yw > from && yw <= to + 1 && yw - 20 < mid + block / 2) {
        if (yw - 20 - from >= to - yw) to = yw - 18;
        else from = yw + 4;
      }
    }
    const mid = (from + to) / 2 - ((text.length - 1) * LINE) / 2;
    text.forEach((line, n) => s.label(textLeft, mid + n * LINE, line, { anchor: 'start', size: SMALL, bold: n === 0, push: pt(0, 1), maxWidth: textMax + 8 }));
  });
  s.line(pt(left, bottom), pt(right, bottom), { w: 0.8, className: 'opacity-40', avoid: false });
}
