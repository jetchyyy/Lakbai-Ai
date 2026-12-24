import type { FrameFigure } from '../../types/figure';
import { dimDrop, DIRS, skeleton } from './Truss';
import { add, mul, num, pt, Sheet, SMALL, sub, type Pt } from './primitives';

export function drawFrame(s: Sheet, f: FrameFigure) {
  const u = f.unit ?? 'm';
  const sk = skeleton(s, f.joints, u);
  // Same load on members in one line gets one label.
  const groups = new Map<string, { text: string; out: Pt; points: Pt[] }>();
  for (const m of f.members) {
    const a = sk.at.get(m.from)!;
    const b = sk.at.get(m.to)!;
    s.line(a, b, { w: 3.5 });
    if (m.label !== undefined) {
      const c = sk.mid(m.from, m.to);
      const vertical = Math.abs(a.x - b.x) < Math.abs(a.y - b.y);
      const off = vertical ? pt(c.x < sk.centre.x ? 12 : -12, 0) : pt(0, 12);
      s.label(c.x + off.x, c.y + off.y, m.label, { size: SMALL, anchor: off.x > 0 ? 'start' : off.x < 0 ? 'end' : 'middle', push: off });
    }
    if (!m.w) continue;
    const d = DIRS[m.w.dir];
    const tail = (p: Pt) => sub(p, mul(d, 26));
    s.line(tail(a), tail(b), { w: 1.3 });
    const count = Math.max(2, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 20));
    for (let i = 0; i <= count; i++) {
      const p = add(a, mul(sub(b, a), i / count));
      s.arrow(tail(p), sub(p, mul(d, 3)), 1.1);
    }
    const text = m.w.label ?? `${num(m.w.value)} kN/${u}`;
    const line = d.x ? Math.round(a.x) : Math.round(a.y);
    const key = `${text}|${m.w.dir}|${line}`;
    const group = groups.get(key) ?? { text, out: mul(d, -1), points: [] };
    group.points.push(tail(sk.mid(m.from, m.to)));
    groups.set(key, group);
  }
  for (const g of groups.values()) {
    const c = mul(g.points.reduce(add, pt(0, 0)), 1 / g.points.length);
    s.label(c.x + g.out.x * 10, c.y + g.out.y * 11, g.text, { rotate: g.out.x !== 0, push: g.out });
  }
  for (const sup of f.supports) {
    const p = sk.at.get(sup.at)!;
    s.support(sup.kind, sup.kind === 'pin' || sup.kind === 'roller' ? add(p, pt(0, 2)) : p);
  }
  sk.names();
  sk.loads(f.loads);
  const minX = Math.min(...f.joints.map((j) => j.x));
  const loadedLeft = f.members.some((m) => m.w?.dir === 'right' && sk.at.get(m.from)!.x === sk.view.left && sk.at.get(m.to)!.x === sk.view.left);
  sk.dims(sk.view.bottom + dimDrop(f.loads, f.joints), sk.view.left - (loadedLeft && Number.isFinite(minX) ? 56 : 40));
}
