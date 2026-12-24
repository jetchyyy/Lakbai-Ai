import type { SectionFigure } from '../../types/figure';
import { clamp, num, pt, Sheet, SMALL, W, type Pt } from './primitives';

export function drawSection(s: Sheet, f: SectionFigure) {
  const u = f.unit ?? 'mm';
  const sh = f.shape;
  const n = (v: number) => `${num(v)} ${u}`;
  const width = sh.kind === 'circle' ? sh.d : sh.kind === 'tee' || sh.kind === 'wide-flange' ? sh.bf : sh.b;
  const depth = sh.kind === 'circle' || sh.kind === 'wide-flange' ? sh.d : sh.h;
  const scale = Math.min(170 / width, 190 / depth);
  const w = Math.max(width * scale, 50);
  const h = Math.max(depth * scale, 50);
  const sx = w / width;
  const sy = h / depth;
  const x0 = f.bars?.some((b) => b.label !== undefined) ? 72 : (W - w) / 2;
  const cx = x0 + w / 2;
  const x1 = x0 + w;
  const y0 = 0;
  const y1 = h;
  const box = (l: number, t: number, r: number, b: number): Pt[] => [pt(l, t), pt(r, t), pt(r, b), pt(l, b)];
  const tint = { fill: 'currentColor', w: 0, className: 'opacity-[0.07]', avoid: false };
  const concrete = f.material ? f.material === 'concrete' : sh.kind === 'rect' || sh.kind === 'tee' || (sh.kind === 'circle' && !!f.bars?.length);
  const hole = 'text-white dark:text-slate-900';
  /** Width of the web (or of the whole section) used to lay out bars. */
  let web = w;

  /** A note with an arrow to a thin part. */
  const leader = (to: Pt, text: string) => {
    s.line(to, pt(x1 + 16, to.y), { w: 0.9 });
    s.head(to, pt(-1, 0), 6);
    s.label(x1 + 19, to.y, text, { size: SMALL, anchor: 'start', push: pt(0, 1) });
  };

  const outline = (points: Pt[]) => {
    s.poly(points, tint);
    if (concrete) s.area(points, 'concrete');
    else s.poly(points, { ...tint, className: 'opacity-[0.18]' });
    s.poly(points, { w: 2 });
  };

  if (sh.kind === 'rect') {
    outline(box(x0, y0, x1, y1));
    s.dim(pt(x0, y1), pt(x1, y1), n(sh.b), pt(0, 22));
    s.dim(pt(x0, y0), pt(x0, y1), n(sh.h), pt(-24, 0));
  } else if (sh.kind === 'tee') {
    const tf = clamp(sh.tf * sy, 8, h - 10);
    web = clamp(sh.bw * sx, 14, w);
    outline([pt(x0, y0), pt(x1, y0), pt(x1, tf), pt(cx + web / 2, tf), pt(cx + web / 2, y1), pt(cx - web / 2, y1), pt(cx - web / 2, tf), pt(x0, tf)]);
    s.dim(pt(x0, y0), pt(x1, y0), n(sh.bf), pt(0, -20));
    s.dim(pt(cx - web / 2, y1), pt(cx + web / 2, y1), n(sh.bw), pt(0, 22));
    s.dim(pt(x0, y0), pt(x0, y1), n(sh.h), pt(-24, 0));
    s.dim(pt(x1, y0), pt(x1, tf), n(sh.tf), pt(16, 0));
  } else if (sh.kind === 'wide-flange') {
    const tf = clamp(sh.tf * sy, 6, h / 3);
    const tw = clamp(sh.tw * sx, 5, w / 2);
    outline([
      pt(x0, y0), pt(x1, y0), pt(x1, tf), pt(cx + tw / 2, tf), pt(cx + tw / 2, y1 - tf), pt(x1, y1 - tf),
      pt(x1, y1), pt(x0, y1), pt(x0, y1 - tf), pt(cx - tw / 2, y1 - tf), pt(cx - tw / 2, tf), pt(x0, tf),
    ]);
    s.dim(pt(x0, y0), pt(x1, y0), n(sh.bf), pt(0, -20));
    s.dim(pt(x0, y0), pt(x0, y1), n(sh.d), pt(-24, 0));
    leader(pt(x1 - 8, tf / 2), `tf = ${n(sh.tf)}`);
    leader(pt(cx + tw / 2, h / 2), `tw = ${n(sh.tw)}`);
  } else if (sh.kind === 'box') {
    const t = clamp(sh.t * sx, 6, Math.min(w, h) / 3);
    outline(box(x0, y0, x1, y1));
    s.poly(box(x0 + t, t, x1 - t, y1 - t), { w: 2, fill: 'currentColor', className: hole });
    s.poly(box(x0 + t, t, x1 - t, y1 - t), { w: 2 });
    s.dim(pt(x0, y1), pt(x1, y1), n(sh.b), pt(0, 22));
    s.dim(pt(x0, y0), pt(x0, y1), n(sh.h), pt(-24, 0));
    leader(pt(x1 - t / 2, h / 2), `t = ${n(sh.t)}`);
  } else {
    const radius = w / 2;
    const c = pt(cx, radius);
    s.circle(c, radius, { fill: 'currentColor', w: 0, className: concrete ? 'opacity-[0.07]' : 'opacity-[0.18]' });
    s.circle(c, radius, { w: 2 });
    s.solid(x0, y0, x1, y1);
    s.dim(pt(x0, c.y), pt(x1, c.y), `⌀ ${n(sh.d)}`, pt(0, radius + 22));
    if (sh.di !== undefined) {
      const inner = clamp(sh.di * sx * 0.5, 4, radius - 5);
      s.circle(c, inner, { w: 0, fill: 'currentColor', className: hole });
      s.circle(c, inner, { w: 2 });
      s.dim(pt(cx - inner, c.y), pt(cx + inner, c.y), `⌀ ${n(sh.di)}`);
    }
  }

  const bars = f.bars ?? [];
  const cover = bars.length ? clamp(Math.min(...bars.map((b) => Math.min(b.y, depth - b.y))) * sy * 0.55, 6, web / 4) : 9;
  if (f.stirrups) {
    if (sh.kind === 'circle') s.circle(pt(cx, w / 2), w / 2 - cover, { w: 1.4 });
    else s.poly(box(cx - web / 2 + cover, y0 + cover, cx + web / 2 - cover, y1 - cover), { w: 1.4 });
  }
  for (const row of bars) {
    const y = y1 - row.y * sy;
    const radius = clamp((row.dia * sx) / 2, 3, 9);
    let span = web;
    if (sh.kind === 'circle') span = 2 * Math.sqrt(Math.max(0, (w / 2) ** 2 - (w / 2 - row.y * sy) ** 2));
    if (sh.kind === 'tee' && y < sh.tf * sy) span = w;
    const inset = clamp(cover + radius + 2, radius, span / 2);
    const from = cx - span / 2 + inset;
    const to = cx + span / 2 - inset;
    const count = Math.min(Math.round(row.count), 24);
    for (let i = 0; i < count; i++) {
      s.circle(pt(count === 1 ? cx : from + ((to - from) * i) / (count - 1), y), radius, { fill: 'currentColor' });
    }
    if (row.label !== undefined) {
      const end = x1 + (f.d !== undefined ? 62 : 22);
      s.line(pt((count === 1 ? cx : to) + radius, y), pt(end, y), { w: 0.9 });
      s.label(end + 3, y, row.label, { anchor: 'start', size: SMALL, push: pt(0, 1), maxWidth: Math.max(60, W - end - 6) });
    }
  }
  if (f.d !== undefined) {
    const y = f.d * sy;
    s.line(pt(cx, y), pt(x1 + 30, y), { w: 0.8, dash: '4 3', avoid: false });
    s.line(pt(x1 + 4, y0), pt(x1 + 30, y0), { w: 0.8, className: 'opacity-60', avoid: false });
    s.dim(pt(x1 + 24, y0), pt(x1 + 24, y), `d = ${n(f.d)}`);
  }
}
