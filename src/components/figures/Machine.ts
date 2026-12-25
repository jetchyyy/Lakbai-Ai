import type { MachineFigure } from '../../types/figure';
import { add, clamp, mid, mul, pt, Sheet, SMALL, sub, textWidth, unit, W, wrap, type Pt } from './primitives';

const rad = (deg: number) => (deg * Math.PI) / 180;
/** Point on a circle; angles counterclockwise from the right, as seen on screen. */
export const polar = (c: Pt, r: number, deg: number) => pt(c.x + r * Math.cos(rad(deg)), c.y - r * Math.sin(rad(deg)));
export const arc = (c: Pt, r: number, from: number, to: number) => Array.from({ length: 41 }, (_, i) => polar(c, r, from + ((to - from) * i) / 40));

/** Turning arrow inside or around a wheel. */
export function turn(s: Sheet, c: Pt, r: number, clockwise: boolean) {
  const pts = clockwise ? arc(c, r, 150, 40) : arc(c, r, 30, 140);
  s.poly(pts, { w: 1.5, closed: false, avoid: false });
  s.head(pts[40], sub(pts[40], pts[37]), 8);
}

const tone = 'text-blue-700 dark:text-blue-300';

export function drawMachine(s: Sheet, f: MachineFigure) {
  const l = f.layout;
  switch (l.kind) {
    case 'belt': return belt(s, l);
    case 'gears': return gears(s, l);
    case 'shaft': return shaft(s, l);
    case 'spring': return spring(s, l);
    case 'block-brake': return blockBrake(s, l);
    case 'band-brake': return bandBrake(s, l);
    case 'journal': return journal(s, l);
    case 'cylinder': return cylinder(s, l);
    case 'key': return key(s, l);
  }
}

type Layout<K extends MachineFigure['layout']['kind']> = Extract<MachineFigure['layout'], { kind: K }>;

function wheel(s: Sheet, c: Pt, r: number) {
  s.circle(c, r, { w: 2 });
  s.circle(c, 3, { fill: 'currentColor' });
}

function belt(s: Sheet, l: Layout<'belt'>) {
  const big = Math.max(l.d1, l.d2);
  const r1 = clamp((l.d1 / big) * 52, 16, 52);
  const r2 = clamp((l.d2 / big) * 52, 16, 52);
  const a = pt(20 + r1, 0);
  const b = pt(W - 20 - r2, 0);
  const c = b.x - a.x;
  // angle of the common tangents
  const t = Math.asin((l.crossed ? r1 + r2 : r1 - r2) / c) * (180 / Math.PI);
  const top: [Pt, Pt] = [polar(a, r1, 90 - t), polar(b, r2, l.crossed ? -90 - t : 90 - t)];
  const bottom: [Pt, Pt] = [polar(a, r1, -90 + t), polar(b, r2, l.crossed ? 90 + t : -90 + t)];
  for (const [p, q] of [top, bottom]) s.line(p, q, { w: 2.4, className: tone });
  s.poly(arc(a, r1, 90 - t, 270 + t), { w: 2.4, closed: false, className: tone });
  s.poly(l.crossed ? arc(b, r2, -90 - t, 90 + t) : arc(b, r2, -90 + t, 90 - t), { w: 2.4, closed: false, className: tone });
  wheel(s, a, r1);
  wheel(s, b, r2);
  const cw = l.clockwise ?? true;
  turn(s, a, r1 * 0.62, cw);
  turn(s, b, r2 * 0.62, l.crossed ? !cw : cw);
  const { labels: t2 = {} } = l;
  const base = Math.max(r1, r2);
  s.label(a.x, a.y + r1 + 13, t2.d1, { size: SMALL, push: pt(0, 1), maxWidth: 110 });
  s.label(b.x, b.y + r2 + 13, t2.d2, { size: SMALL, push: pt(0, 1), maxWidth: 110 });
  const m1 = mid(...top);
  const m2 = mid(...bottom);
  const shift = l.crossed ? -c * 0.22 : 0;
  s.label(m1.x + shift, m1.y - 12, t2.t1, { size: SMALL, push: pt(0, -1) });
  s.label(m2.x + shift, m2.y + 12, t2.t2, { size: SMALL, push: pt(0, 1) });
  if (t2.c) s.dim(a, b, t2.c, pt(0, base + 36));
}

function gears(s: Sheet, l: Layout<'gears'>) {
  // meshing gears add their radii; gears on one shaft share a centre
  const place = (k: number) => {
    const out: { c: number; r: number }[] = [];
    for (const [i, g] of l.gears.entries()) {
      const r = g.size * k;
      const before = out[i - 1];
      out.push({ c: !before ? r : g.onShaft ? before.c : before.c + before.r + (l.internal && i === l.gears.length - 1 ? -r : r), r });
    }
    return out;
  };
  const extent = (list: { c: number; r: number }[]) => [Math.min(...list.map((g) => g.c - g.r)), Math.max(...list.map((g) => g.c + g.r))];
  const [x0, x1] = extent(place(1));
  const k = Math.min((W - 20) / (x1 - x0), 74 / Math.max(...l.gears.map((g) => g.size)));
  const list = place(k);
  const [left, right] = extent(list);
  const dx = (W - (right - left)) / 2 - left;
  const low = Math.max(...list.map((g) => g.r));
  list.forEach(({ c, r }, i) => {
    const centre = pt(c + dx, 0);
    // pitch circle, with short teeth outside (inside for a ring gear)
    const ring = l.internal && i === list.length - 1;
    s.circle(centre, r, { w: 1.6 });
    const n = Math.max(12, Math.min(40, Math.round(r * 0.9)));
    const depth = Math.min(4, r * 0.16);
    for (let j = 0; j < n; j++) {
      const a = (360 * j) / n;
      s.line(polar(centre, r - (ring ? 0 : depth), a), polar(centre, r + (ring ? depth : 0), a), { w: 1, avoid: false, className: 'opacity-60' });
    }
    s.circle(centre, 3, { fill: 'currentColor' });
    const g = l.gears[i];
    const above = i % 2 === 1 && !ring;
    if (l.internal && i === list.length - 2) return s.label(centre.x - r - 7, 0, g.label, { size: SMALL, anchor: 'end', push: pt(-1, 0), maxWidth: 90 });
    const stacked = g.onShaft || l.gears[i + 1]?.onShaft;
    const y = ring ? low + 14 : stacked ? (g.onShaft ? -Math.max(r, list[i - 1].r) - 14 : Math.max(r, list[i + 1].r) + 14) : r > 34 && textWidth(g.label, SMALL) < r * 1.5 ? r * 0.42 : (above ? -1 : 1) * (r + 13);
    const maxWidth = Math.max(80, r * 1.5);
    const extra = Math.abs(y) > r ? (wrap(g.label, SMALL, maxWidth).length - 1) * 8 * Math.sign(y) : 0;
    s.label(centre.x, y + extra, g.label, { size: SMALL, push: pt(0, Math.sign(y)), maxWidth });
  });
}

function shaft(s: Sheet, l: Layout<'shaft'>) {
  const left = 26;
  const X = (v: number) => left + (v / l.length) * (W - 2 * left);
  const steps = l.steps ?? [{ from: 0, to: l.length, dia: 1 }];
  const big = Math.max(...steps.map((x) => x.dia));
  const half = (dia: number) => (l.steps ? clamp((dia / big) * 15, 5, 15) : 6);
  const halfAt = (v: number) => half(Math.max(...steps.filter((x) => v >= x.from && v <= x.to).map((x) => x.dia), big / 3));
  for (const st of steps) {
    const h = half(st.dia);
    s.poly([pt(X(st.from), -h), pt(X(st.to), -h), pt(X(st.to), h), pt(X(st.from), h)], { w: 1.8 });
    s.solid(X(st.from), -h, X(st.to), h);
    if (st.label) s.label((X(st.from) + X(st.to)) / 2, -h - 12, st.label, { size: SMALL });
  }
  s.line(pt(X(0) - 10, 0), pt(X(l.length) + 10, 0), { w: 0.8, dash: '9 3 2 3', avoid: false, className: 'opacity-60' });
  const sizes = (l.wheels ?? []).map((w) => w.size);
  const most = Math.max(1, ...sizes);
  let deep = 16;
  for (const w of l.wheels ?? []) {
    const h = clamp((w.size / most) * 46, 20, 46);
    const x = X(w.at);
    s.poly([pt(x - 6, -h), pt(x + 6, -h), pt(x + 6, h), pt(x - 6, h)], { w: 1.8, fill: 'currentColor', className: 'text-slate-300 dark:text-slate-600' });
    s.poly([pt(x - 6, -h), pt(x + 6, -h), pt(x + 6, h), pt(x - 6, h)], { w: 1.6 });
    s.solid(x - 6, -h, x + 6, h);
    s.label(x, h + 12, w.label, { size: SMALL, push: pt(0, 1), maxWidth: 90 });
    deep = Math.max(deep, h + (w.label ? 22 : 0));
  }
  for (const b of l.bearings) {
    const h = halfAt(b.at);
    const x = X(b.at);
    for (const k of [-1, 1]) {
      const y = k * (h + 6);
      s.poly([pt(x - 9, y - 6), pt(x + 9, y - 6), pt(x + 9, y + 6), pt(x - 9, y + 6)], { w: 1.6 });
      s.line(pt(x - 9, y - 6), pt(x + 9, y + 6), { w: 1, avoid: false });
      s.line(pt(x - 9, y + 6), pt(x + 9, y - 6), { w: 1, avoid: false });
      s.solid(x - 9, y - 6, x + 9, y + 6);
    }
    s.label(x, h + 24, b.label, { size: SMALL, bold: true, push: pt(0, 1) });
    deep = Math.max(deep, h + (b.label ? 34 : 14));
  }
  for (const p of l.loads ?? []) {
    const w = (l.wheels ?? []).find((v) => v.at === p.at);
    const h = w ? clamp((w.size / most) * 46, 20, 46) : halfAt(p.at);
    const x = X(p.at);
    const k = p.dir === 'down' ? -1 : 1;
    s.arrow(pt(x, k * (h + 32)), pt(x, k * (h + 2)));
    s.label(x, k * (h + 42), p.label, { size: SMALL, push: pt(0, k), maxWidth: 100 });
    if (k > 0) deep = Math.max(deep, h + 52);
  }
  for (const t of l.torques ?? []) {
    const x = X(t.at);
    const pts = Array.from({ length: 21 }, (_, i) => -65 + 130 * (i / 20)).map((a) => pt(x + 8 * Math.cos(rad(a)) - 4, 23 * Math.sin(rad(a))));
    if (t.reverse) pts.reverse();
    s.poly(pts, { w: 1.8, closed: false, className: tone });
    s.head(pts[20], sub(pts[20], pts[18]), 9);
    s.label(x, -36, t.label, { size: SMALL, maxWidth: 100 });
    deep = Math.max(deep, 26);
  }
  const marks = [...new Set(l.dims ?? [])].sort((a, b) => a - b);
  for (let i = 1; i < marks.length; i++) s.dim(pt(X(marks[i - 1]), deep), pt(X(marks[i]), deep), String(Number((marks[i] - marks[i - 1]).toFixed(3))), pt(0, 14));
}

function spring(s: Sheet, l: Layout<'spring'>) {
  const cx = W / 2 - 10;
  const w = 36;
  const n = clamp(Math.round(l.coils), 3, 10);
  const gap = 17;
  const h = n * gap;
  const y0 = 0;
  const load = l.labels ?? {};
  if (!l.tension) for (const y of [y0 - 5, y0 + h + 5]) s.poly([pt(cx - 48, y - 4), pt(cx + 48, y - 4), pt(cx + 48, y + 4), pt(cx - 48, y + 4)], { w: 1.6 });
  for (let i = 0; i < n; i++) {
    const y = y0 + i * gap;
    s.line(pt(cx - w, y + gap * 0.75), pt(cx + w, y + gap * 0.25), { w: 6.5 });
    if (i) s.line(pt(cx + w, y - gap * 0.75), pt(cx - w, y - gap * 0.25), { w: 1, dash: '3 3', avoid: false });
  }
  if (l.tension) {
    s.line(pt(cx, y0 - 14), pt(cx, y0 + 4), { w: 4 });
    s.line(pt(cx, y0 + h - 4), pt(cx, y0 + h + 14), { w: 4 });
  }
  const end = l.tension ? 14 : 9;
  if (l.tension) {
    s.arrow(pt(cx, y0 - end), pt(cx, y0 - end - 28));
    s.arrow(pt(cx, y0 + h + end), pt(cx, y0 + h + end + 28));
  } else {
    s.arrow(pt(cx, y0 - end - 30), pt(cx, y0 - end));
    s.arrow(pt(cx, y0 + h + end + 30), pt(cx, y0 + h + end));
  }
  s.label(cx + 10, y0 - end - 20, load.load, { size: SMALL, anchor: 'start', push: pt(1, 0) });
  if (load.D) s.dim(pt(cx - w, y0 + h + end), pt(cx + w, y0 + h + end), load.D, pt(0, 40));
  if (load.free) s.dim(pt(cx - 48, y0 + h), pt(cx - 48, y0), load.free, pt(-22, 0));
  if (load.d) {
    const q = pt(cx + w, y0 + gap * 1.25);
    s.line(add(q, pt(5, 0)), add(q, pt(26, 0)), { w: 1 });
    s.label(q.x + 30, q.y, load.d, { size: SMALL, anchor: 'start', push: pt(1, 0), maxWidth: 90 });
  }
}

function drum(s: Sheet, c: Pt, r: number, clockwise: boolean, label?: string) {
  wheel(s, c, r);
  turn(s, c, r * 0.72, clockwise);
  if (label) {
    const p = polar(c, r, -40);
    s.line(c, p, { w: 1.2 });
    s.head(p, sub(p, c), 7);
    s.label((c.x + p.x) / 2 - 6, (c.y + p.y) / 2 + 12, label, { size: SMALL, push: pt(-1, 1) });
  }
}

function blockBrake(s: Sheet, l: Layout<'block-brake'>) {
  // distances along the lever: the shoe is at 0, the pivot to its left, the force to its right
  const total = l.pivot + l.force;
  const k = (W - 70) / total;
  const x0 = 28 + l.pivot * k;
  const r = 44;
  const y = -r - 20;
  const t = l.labels ?? {};
  drum(s, pt(x0, 0), r, l.clockwise ?? true, t.r);
  s.poly([pt(x0 - 20, y + 4), pt(x0 + 20, y + 4), ...arc(pt(x0, 0), r + 1, 62, 118)], { w: 1.6, fill: 'currentColor', className: 'text-slate-400 dark:text-slate-500' });
  const a = pt(x0 - l.pivot * k, y);
  const b = pt(x0 + l.force * k, y);
  s.line(a, b, { w: 5 });
  s.support('pin', add(a, pt(0, 2)));
  s.circle(a, 3.5, { fill: 'currentColor' });
  s.arrow(pt(b.x, y - 34), pt(b.x, y - 3));
  s.label(b.x - 8, y - 26, t.F ?? 'F', { size: SMALL, anchor: 'end', push: pt(-1, 0) });
  if (t.a) s.dim(pt(a.x, y), pt(x0, y), t.a, pt(0, -48));
  if (t.b) s.dim(pt(x0, y), pt(b.x, y), t.b, pt(0, -48));
  s.label(x0 + 30, y + 18, t.c, { size: SMALL, anchor: 'start', push: pt(1, 1), maxWidth: 110 });
}

function bandBrake(s: Sheet, l: Layout<'band-brake'>) {
  const c = pt(W / 2, 0);
  const r = 56;
  const t = l.labels ?? {};
  drum(s, c, r - 3, l.clockwise ?? true, t.r);
  const start = 90 + l.wrap / 2;
  const end = 90 - l.wrap / 2;
  s.poly(arc(c, r + 2, start, end), { w: 4, closed: false, className: tone });
  for (const [a, k, text] of [[start, 1, t.t1], [end, -1, t.t2]] as const) {
    const p = polar(c, r + 2, a);
    const dir = mul(pt(Math.sin(rad(a)), Math.cos(rad(a))), -k);
    const q = add(p, mul(dir, 48));
    s.line(p, q, { w: 3, className: tone });
    s.head(add(q, mul(dir, 7)), dir, 10);
    const o = add(q, mul(unit(sub(p, c)), 16));
    s.label(o.x, o.y, text, { size: SMALL, push: unit(sub(p, c)) });
  }
  s.label(c.x, -r - 16, t.wrap, { size: SMALL });
}

function journal(s: Sheet, l: Layout<'journal'>) {
  const c = pt(W / 2, 0);
  const t = l.labels ?? {};
  s.circle(c, 74, { w: 1.8 });
  s.circle(c, 54, { w: 1.8 });
  s.poly([...arc(c, 74, 0, 360), ...arc(c, 54, 360, 0)], { w: 0, fill: 'currentColor', className: 'opacity-15' });
  const cw = l.clockwise ?? true;
  // On its oil film the journal shifts the way its loaded (bottom) surface moves: left when clockwise.
  const j = pt(c.x + (cw ? -5 : 5), 7);
  s.circle(j, 45, { w: 2 });
  s.circle(j, 2.5, { fill: 'currentColor' });
  s.circle(c, 2, { w: 1 });
  turn(s, j, 28, cw);
  s.arrow(pt(c.x, -114), pt(c.x, -78));
  s.label(c.x + 9, -104, t.load ?? 'W', { size: SMALL, anchor: 'start', push: pt(1, 0) });
  if (t.d) s.dim(polar(j, 45, 180), polar(j, 45, 0), t.d, pt(0, 24));
  if (t.clearance) {
    const p = polar(c, 50, 135);
    const q = polar(c, 96, 150);
    s.line(p, q, { w: 1 });
    s.label(q.x, q.y - 10, t.clearance, { size: SMALL, anchor: 'end', push: pt(0, -1), maxWidth: 96 });
  }
}

function cylinder(s: Sheet, l: Layout<'cylinder'>) {
  const R = 78;
  const r = clamp((l.di / l.do) * R, 14, R - 5);
  const c = pt(W / 2 - 20, 0);
  const t = l.labels ?? {};
  s.poly([...arc(c, R, 0, 360), ...arc(c, r, 360, 0)], { w: 0, fill: 'currentColor', className: 'opacity-20' });
  s.circle(c, R, { w: 2 });
  s.circle(c, r, { w: 2 });
  if (r > 30) for (const a of [45, 135, 225, 315]) s.arrow(polar(c, r * 0.6, a), polar(c, r - 1, a), 1.3);
  s.label(c.x, c.y - (t.di ? 15 : 0), t.p ?? 'p', { size: SMALL, bare: r < 30 });
  if (t.di) s.dim(polar(c, r, 180), polar(c, r, 0), t.di);
  if (t.do) s.dim(pt(c.x - R, 0), pt(c.x + R, 0), t.do, pt(0, R + 18));
  if (t.t) {
    const p = polar(c, (R + r) / 2, 28);
    const q = pt(c.x + R + 18, p.y - 12);
    s.line(p, q, { w: 1 });
    s.label(q.x + 4, q.y, t.t, { size: SMALL, anchor: 'start', push: pt(1, 0), maxWidth: 74 });
  }
}

function key(s: Sheet, l: Layout<'key'>) {
  const c = pt(W / 2, 0);
  const r = 50;
  const t = l.labels ?? {};
  s.circle(c, 82, { w: 1.8 });
  s.circle(c, r, { w: 2 });
  const [b, h] = [13, 13];
  const box = [pt(c.x - b, -r - h), pt(c.x + b, -r - h), pt(c.x + b, -r + h), pt(c.x - b, -r + h)];
  s.poly(box, { w: 0, fill: 'currentColor', className: 'text-slate-300 dark:text-slate-600' });
  s.poly(box, { w: 1.8 });
  s.solid(c.x - b, -r - h, c.x + b, -r + h);
  s.circle(c, 2.5, { fill: 'currentColor' });
  if (t.b) s.dim(pt(c.x - b, -r - h), pt(c.x + b, -r - h), t.b, pt(0, -34));
  if (t.h) s.dim(pt(c.x + b, -r + h), pt(c.x + b, -r - h), t.h, pt(82, 0));
  if (t.d) s.dim(pt(c.x - r, 0), pt(c.x + r, 0), t.d, pt(0, 0));
  if (t.T) {
    turn(s, pt(c.x, 14), 26, true);
    s.label(c.x, 28, t.T, { size: SMALL, push: pt(0, 1) });
  }
  s.label(c.x - 66, -8, 'Hub', { size: SMALL, pin: true, bare: true });
}

