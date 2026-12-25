import type { MechanismFigure } from '../../types/figure';
import { arc, polar, turn } from './Machine';
import { add, clamp, fit, mid, mul, pt, Sheet, SMALL, sub, unit, W, type Pt } from './primitives';

type Layout<K extends MechanismFigure['layout']['kind']> = Extract<MechanismFigure['layout'], { kind: K }>;
const DIRS = { left: pt(-1, 0), right: pt(1, 0), up: pt(0, -1), down: pt(0, 1) };
const tone = 'text-blue-700 dark:text-blue-300';

export function drawMechanism(s: Sheet, f: MechanismFigure) {
  const l = f.layout;
  if (l.kind === 'linkage') linkage(s, l);
  else if (l.kind === 'cam') cam(s, l);
  else planetary(s, l);
}

function linkage(s: Sheet, l: Layout<'linkage'>) {
  const view = fit(l.joints.map((j) => pt(j.x, j.y)), W - (l.arrows?.length ? 150 : 84), 190, { minH: 0 });
  const at = new Map(l.joints.map((j) => [j.id, view.map(pt(j.x, j.y))]));
  const centre = mul([...at.values()].reduce(add, pt(0, 0)), 1 / at.size);
  for (const j of l.joints) {
    const p = at.get(j.id)!;
    if (j.kind === 'ground') {
      s.support('pin', p);
      if (l.turn?.at === j.id) s.solid(p.x - 14, p.y - 20, p.x + 14, p.y);
    }
    if (j.kind === 'slider') {
      const a = (-(j.angle ?? 0) * Math.PI) / 180;
      const u = pt(Math.cos(a), Math.sin(a));
      const n = pt(-u.y, u.x);
      const corner = (i: number, k: number) => add(p, add(mul(u, i * 16), mul(n, k * 10)));
      s.poly([corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], { w: 1.8 });
      const down = n.y >= 0 ? n : mul(n, -1);
      s.ground(add(add(p, mul(u, -36)), mul(down, 11)), add(add(p, mul(u, 36)), mul(down, 11)), down);
      s.solid(p.x - 14, p.y - 10, p.x + 14, p.y + 10);
    }
  }
  for (const k of l.links) {
    const a = at.get(k.from)!;
    const b = at.get(k.to)!;
    s.line(a, b, { w: 3.6, className: tone });
    const u = unit(sub(b, a));
    let n = pt(u.y, -u.x);
    const m = mid(a, b);
    if (n.x * (m.x - centre.x) + n.y * (m.y - centre.y) < 0) n = mul(n, -1);
    s.label(m.x + n.x * 14, m.y + n.y * 14, k.label, { size: SMALL, push: n, anchor: Math.abs(n.x) < 0.45 ? 'middle' : n.x > 0 ? 'start' : 'end' });
  }
  for (const g of l.angles ?? []) {
    const a = at.get(g.at)!;
    const d = sub(at.get(g.to)!, a);
    const deg = (Math.atan2(-d.y, d.x) * 180) / Math.PI;
    s.line(a, add(a, pt(46, 0)), { w: 0.9, dash: '4 3', avoid: false });
    s.poly(arc(a, 28, 0, deg), { w: 1.3, closed: false, avoid: false });
    const t = polar(a, 44, deg / 2);
    s.label(t.x, t.y, g.label, { size: SMALL, push: unit(sub(t, a)), anchor: 'start' });
  }
  for (const j of l.joints) {
    const p = at.get(j.id)!;
    if (j.kind !== 'point') {
      s.circle(p, 4.2, { fill: 'currentColor', className: 'text-white dark:text-slate-900' });
      s.circle(p, 4.2, { w: 1.7 });
    } else s.circle(p, 2.8, { fill: 'currentColor' });
    let out = unit(sub(p, centre));
    if (j.kind === 'ground' || j.kind === 'slider' || (!out.x && !out.y)) out = pt(p.x < centre.x ? -0.75 : 0.75, -0.65);
    s.label(p.x + out.x * 16, p.y + out.y * 16, j.id, { size: SMALL, bold: true, push: out });
  }
  if (l.turn) {
    const p = at.get(l.turn.at)!;
    turn(s, p, 19, l.turn.clockwise);
    s.label(p.x, p.y + 33, l.turn.label, { size: SMALL, push: pt(0, 1) });
  }
  for (const a of l.arrows ?? []) {
    const p = at.get(a.at)!;
    const d = DIRS[a.dir];
    const from = add(p, mul(d, 18));
    s.arrow(from, add(from, mul(d, 26)));
    const t = add(from, mul(d, 38));
    s.label(t.x, t.y, a.label, { size: SMALL, push: Math.abs(d.x) ? pt(0, -1) : d });
  }
}

function cam(s: Sheet, l: Layout<'cam'>) {
  const c = pt(W / 2, 0);
  const k = 78 / (l.base + l.lift);
  const r = l.base * k;
  const lift = Math.max(l.lift * k, 8);
  const off = clamp((l.offset ?? 0) * k, -r * 0.6, r * 0.6);
  // cycloidal nose centred 100 degrees before the follower
  const peak = (l.clockwise ?? false) ? 190 : -10;
  const radius = (deg: number) => {
    const d = Math.abs(((deg - peak + 900) % 360) - 180);
    return r + (d < 80 ? (lift * (1 + Math.cos((d / 80) * Math.PI))) / 2 : 0);
  };
  s.poly(Array.from({ length: 120 }, (_, i) => polar(c, radius(i * 3), i * 3)), { w: 2.2 });
  s.circle(c, r, { w: 1, dash: '4 3' });
  s.circle(c, 3, { fill: 'currentColor' });
  turn(s, c, Math.min(20, r * 0.5), l.clockwise ?? false);
  const x = c.x + off;
  const touch = -Math.sqrt(Math.max(0, r * r - off * off));
  const foot = l.follower === 'roller' ? touch - 9 : touch;
  if (l.follower === 'roller') s.circle(pt(x, touch - 9), 9, { w: 1.8 });
  if (l.follower === 'flat') s.line(pt(x - 26, -r), pt(x + 26, -r), { w: 4 });
  const tip = l.follower === 'flat' ? -r : foot;
  const top = tip - 74;
  if (l.follower === 'knife') s.poly([pt(x, tip), pt(x - 5, tip - 11), pt(x + 5, tip - 11)], { w: 1.6, fill: 'currentColor' });
  s.line(pt(x, l.follower === 'roller' ? tip - 9 : tip), pt(x, top), { w: 4 });
  for (const side of [-1, 1]) s.ground(pt(x + side * 6, top + 34), pt(x + side * 6, top + 12), pt(side, 0));
  const t = l.labels ?? {};
  s.label(c.x, r + 14, t.base, { size: SMALL, push: pt(0, 1) });
  const p = polar(c, r + lift, peak);
  s.label(p.x + (peak < 90 ? 8 : -8), p.y, t.lift, { size: SMALL, anchor: peak < 90 ? 'start' : 'end', push: pt(peak < 90 ? 1 : -1, 0), maxWidth: 82 });
  if (off && t.offset) s.dim(pt(Math.min(c.x, x), 0), pt(Math.max(c.x, x), 0), t.offset, pt(0, r * 0.55));
}

function planetary(s: Sheet, l: Layout<'planetary'>) {
  const c = pt(W / 2 - 30, 0);
  const k = 176 / l.ring;
  const [sun, planet, ring] = [(l.sun * k) / 2, (l.planet * k) / 2, 88];
  const t = l.labels ?? {};
  const n = clamp(l.planets ?? 3, 1, 4);
  s.circle(c, ring, { w: 1.6 });
  s.circle(c, ring + 9, { w: 1.6 });
  for (let i = 0; i < 48; i++) s.line(polar(c, ring, i * 7.5), polar(c, ring + 3.5, i * 7.5), { w: 0.9, avoid: false, className: 'opacity-60' });
  s.circle(c, sun, { w: 1.8 });
  const spots: Pt[] = Array.from({ length: n }, (_, i) => polar(c, sun + planet, 90 + (360 / n) * i));
  for (const p of spots) {
    s.line(c, p, { w: 5, className: 'text-slate-300 dark:text-slate-600', avoid: false });
    s.circle(p, planet, { w: 1.8 });
    s.circle(p, 2.6, { fill: 'currentColor' });
  }
  s.circle(c, 3, { fill: 'currentColor' });
  const x = c.x + ring + 24;
  const leader = (from: Pt, y: number, text?: string) => {
    if (!text) return;
    s.line(from, pt(x - 4, y), { w: 0.9, avoid: false });
    s.label(x, y, text, { size: SMALL, anchor: 'start', pin: true, maxWidth: W - x - 4 });
  };
  const first = spots[0];
  leader(polar(c, ring + 9, 50), -76, t.ring);
  leader(polar(first, planet * 0.7, 0), -36, t.planet);
  leader(polar(c, sun * 0.8, 10), 4, t.sun);
  leader(mid(c, spots[n - 1]), 46, t.arm);
}
