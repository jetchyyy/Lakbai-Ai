import type { HydraulicFigure } from '../../types/figure';
import { add, clamp, fit, mid, mul, num, pt, Sheet, SMALL, sub, unit, W, type Pt } from './primitives';

type Layout = HydraulicFigure['layout'];
const water = 'text-sky-700 dark:text-sky-300';

function channel(s: Sheet, l: Extract<Layout, { kind: 'channel' }>, u: string) {
  const b = l.labels?.b ?? `${num(l.b)} ${u}`;
  const yText = l.labels?.y ?? `${num(l.y)} ${u}`;
  if (l.shape === 'circle') {
    const radius = 90;
    const c = pt(W / 2, 0);
    const level = radius - clamp(l.y / l.b, 0.04, 1) * 2 * radius;
    const t = Math.asin(clamp(level / radius, -1, 1));
    const wet = Array.from({ length: 41 }, (_, i) => {
      const a = t + ((Math.PI - 2 * t) * i) / 40;
      return add(c, pt(radius * Math.cos(a), radius * Math.sin(a)));
    });
    s.area(wet, 'water');
    s.circle(c, radius, { w: 2.5 });
    s.line(wet[40], wet[0], { w: 1.5, className: water });
    s.waterMark(pt(c.x + radius * Math.cos(t) * 0.5, level));
    s.dim(pt(c.x, level), pt(c.x, radius), yText);
    s.dim(pt(c.x - radius, 0), pt(c.x + radius, 0), `⌀ ${b}`, pt(0, radius + 24));
    return;
  }
  const z = l.shape === 'rect' ? 0 : (l.z ?? (l.shape === 'triangle' && l.b > 0 ? l.b / 2 / l.y : 1));
  const bottom = l.shape === 'triangle' ? 0 : l.b;
  const bank = l.y * 1.28;
  const top = bottom / 2 + z * bank;
  const view = fit([pt(-top, 0), pt(top, bank)], 230, 150, { minW: 110, minH: 80 });
  const P = (x: number, y: number) => view.map(pt(x, y));
  const wet = [P(-bottom / 2 - z * l.y, l.y), P(-bottom / 2, 0), P(bottom / 2, 0), P(bottom / 2 + z * l.y, l.y)];
  s.area(wet, 'water');
  const faces = [P(-top, bank), P(-bottom / 2, 0), P(bottom / 2, 0), P(top, bank)];
  s.poly(faces, { w: 2.5, closed: false });
  const centre = P(0, bank / 2);
  for (let i = 1; i < faces.length; i++) {
    const [a, c] = [faces[i - 1], faces[i]];
    if (Math.hypot(c.x - a.x, c.y - a.y) < 8) continue;
    const e = unit(sub(c, a));
    let n = pt(-e.y, e.x);
    if ((mid(a, c).x - centre.x) * n.x + (mid(a, c).y - centre.y) * n.y < 0) n = mul(n, -1);
    s.ground(a, c, n, 0.5);
  }
  s.line(wet[0], wet[3], { w: 1.5, className: water });
  const span = wet[3].x - wet[0].x;
  s.waterMark(pt(wet[0].x + span * 0.72, wet[0].y));
  s.dim(pt(wet[0].x + span * 0.38, wet[0].y), pt(wet[0].x + span * 0.38, P(0, 0).y), yText);
  if (bottom > 0) s.dim(faces[1], faces[2], b, pt(0, 26));
  else if (l.b > 0) s.dim(pt(wet[0].x, P(0, bank).y), pt(wet[3].x, P(0, bank).y), b, pt(0, -14));
  if (z > 0) {
    // Slope triangle beside the right bank.
    const p = P(bottom / 2 + z * bank * 0.45, bank * 0.45);
    const q = P(bottom / 2 + z * bank * 0.82, bank * 0.82);
    const corner = pt(q.x, p.y);
    const shift = (v: Pt) => add(v, pt(16, 4));
    s.poly([shift(p), shift(corner), shift(q)], { w: 1 });
    s.label(shift(corner).x + 6, shift(corner).y + 6, l.labels?.z ?? `${num(z)}H : 1V`, { size: SMALL, push: pt(0, 1) });
  }
}

function pipes(s: Sheet, l: Extract<Layout, { kind: 'pipes' }>, u: string) {
  const all = [...l.reservoirs, ...l.nodes].map((p) => pt(p.x, p.elev));
  const view = fit(all, W - 100, 160, { minW: 150, minH: 60, independent: true });
  const at = new Map<string, Pt>();
  for (const p of l.reservoirs) at.set(p.id, add(view.map(pt(p.x, p.elev)), pt(0, 20)));
  for (const p of l.nodes) at.set(p.id, view.map(pt(p.x, p.elev)));
  const hub = mul([...at.values()].reduce(add, pt(0, 0)), 1 / at.size);
  for (const pipe of l.pipes) {
    const [a, b] = [at.get(pipe.from)!, at.get(pipe.to)!];
    s.line(a, b, { w: 6, className: 'text-slate-500 dark:text-slate-400' });
    const m = mid(a, b);
    let n = unit(pt(a.y - b.y, b.x - a.x));
    // Away from the middle of the layout, so neighbouring pipe labels don't meet.
    if ((m.x - hub.x) * n.x + (m.y - hub.y) * n.y < 0) n = mul(n, -1);
    s.label(m.x + n.x * 8, m.y + n.y * 13, pipe.label, { size: SMALL, anchor: n.x > 0.35 ? 'start' : n.x < -0.35 ? 'end' : 'middle', push: n, maxWidth: 130 });
  }
  for (const res of l.reservoirs) {
    const top = view.map(pt(res.x, res.elev));
    const [x0, x1, y1] = [top.x - 26, top.x + 26, top.y + 28];
    s.area([pt(x0, top.y), pt(x1, top.y), pt(x1, y1), pt(x0, y1)], 'water');
    s.poly([pt(x0, top.y - 8), pt(x0, y1), pt(x1, y1), pt(x1, top.y - 8)], { w: 2.2, closed: false });
    s.line(pt(x0, top.y), pt(x1, top.y), { w: 1.5, className: water });
    s.waterMark(pt(top.x, top.y));
    s.solid(x0, top.y - 8, x1, y1);
    s.label(top.x, top.y - 20, res.label ?? `${res.id}, El. ${num(res.elev)} ${u}`, { size: SMALL, push: pt(0, -1), maxWidth: 130 });
  }
  for (const node of l.nodes) {
    const p = at.get(node.id)!;
    s.circle(p, 4.5, { fill: 'currentColor' });
    s.label(p.x, p.y + 16, node.label ?? `${node.id}, El. ${num(node.elev)} ${u}`, { size: SMALL, push: pt(0, 1), maxWidth: 130 });
  }
}

function gate(s: Sheet, l: Extract<Layout, { kind: 'gate' }>, u: string) {
  const a = (l.angle * Math.PI) / 180;
  // Metres, y up, water surface at 0. The gate leans toward the water on the left.
  const rise = l.height * Math.sin(a);
  const run = l.height * Math.cos(a);
  const topDepth = clamp(l.topDepth, 0, rise * 4);
  const gTop = pt(0, -topDepth);
  const gBot = pt(-run, -topDepth - rise);
  const slope = rise > 1e-9 ? run / rise : 0;
  const atSurface = pt(topDepth * slope, 0);
  const deep = topDepth + rise;
  const edge = Math.min(gBot.x, atSurface.x, 0) - Math.max(deep * 0.55, l.height * 0.4);
  const view = fit([pt(edge, gBot.y), atSurface, gBot, pt(Math.max(0, atSurface.x), 0)], 200, 190, { minW: 120, minH: 90 });
  const P = view.map;
  const [top, bot, surf, leftTop, leftBot] = [P(gTop), P(gBot), P(atSurface), P(pt(edge, 0)), P(pt(edge, gBot.y))];
  s.area([leftTop, surf, top, bot, leftBot], 'water');
  s.line(leftTop, surf, { w: 1.5, className: water });
  s.waterMark(pt(leftTop.x + 22, leftTop.y));
  let n = unit(pt(top.y - bot.y, bot.x - top.x)); // toward the dry side
  if (n.x < 0) n = mul(n, -1);
  if (topDepth > 0) s.ground(surf, top, n, 2);
  s.ground(leftBot, bot, pt(0, 1), 2);
  s.line(top, bot, { w: 6 });
  s.support('hinge', l.hinge === 'bottom' ? bot : top);
  s.label((l.hinge === 'bottom' ? bot : top).x + 14, (l.hinge === 'bottom' ? bot : top).y - 3, l.hinge ? 'Hinge' : undefined, { anchor: 'start', size: SMALL, push: pt(1, 0) });

  s.dim(bot, top, '', mul(n, 26));
  const along = add(mid(bot, top), mul(n, 34));
  s.label(along.x, along.y - 6, l.label ?? `${num(l.height)} ${u}`, { size: SMALL, anchor: 'start', push: pt(1, 0), maxWidth: 110 });
  if (l.topDepth > 0) {
    const x = Math.max(surf.x, top.x) + 62;
    s.line(surf, pt(x + 5, surf.y), { w: 0.8, dash: '4 3', avoid: false });
    s.line(top, pt(x + 5, top.y), { w: 0.8, dash: '4 3', avoid: false });
    s.dim(pt(x, surf.y), pt(x, top.y), `${num(l.topDepth)} ${u}`);
  }
  s.line(bot, pt(bot.x + 56, bot.y), { w: 0.9, dash: '4 3' });
  const arc = Array.from({ length: 13 }, (_, i) => {
    const t = (a * i) / 12;
    return add(bot, pt(24 * Math.cos(t), -24 * Math.sin(t)));
  });
  s.poly(arc, { w: 1.1, closed: false });
  s.label(bot.x + 40 * Math.cos(a / 2), bot.y - 36 * Math.sin(a / 2), `${num(l.angle)}°`, { size: SMALL, push: pt(1, 0) });
}

export function drawHydraulic(s: Sheet, f: HydraulicFigure) {
  const u = f.unit ?? 'm';
  if (f.layout.kind === 'channel') channel(s, f.layout, u);
  else if (f.layout.kind === 'pipes') pipes(s, f.layout, u);
  else gate(s, f.layout, u);
}
