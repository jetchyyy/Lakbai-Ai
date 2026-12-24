import type { BlockFigure } from '../../types/figure';
import { add, fit, pt, Sheet, SMALL, sub, textWidth, unit, W, wrap, type Pt } from './primitives';

/** Removes balanced brackets, innermost first: what is left of `(s + 1)(s + 2)` is nothing. */
const unbracketed = (t: string): string => {
  const next = t.replace(/\([^()]*\)/g, '');
  return next === t ? t : unbracketed(next);
};
const bare = (t: string) => (t.startsWith('(') && unbracketed(t.slice(1, -1)).search(/[()]/) < 0 ? t.slice(1, -1) : t);

/** `20/(s + 4)` is drawn as a fraction. The bottom must be nothing but bracketed factors. */
export function fraction(label: string): [string, string] | null {
  const cut = label.indexOf('/(');
  if (cut < 1 || unbracketed(label.slice(cut + 1)) !== '') return null;
  return [bare(label.slice(0, cut).trim()), bare(label.slice(cut + 1))];
}

export function drawBlock(s: Sheet, f: BlockFigure) {
  const view = fit(f.nodes.map((n) => pt(n.at[0], n.at[1])), W - 76, 190, { minW: 120, minH: 0, independent: true });
  const xs = [...new Set(f.nodes.map((n) => n.at[0]))].sort((a, b) => a - b);
  const pitch = xs.length > 1 ? Math.min(...xs.slice(1).map((x, i) => x - xs[i])) * view.sx : 90;
  const ys = [...new Set(f.nodes.map((n) => n.at[1]))];
  const rowH = 58;
  const levels = [...ys].sort((a, b) => b - a);
  const at = new Map(f.nodes.map((n) => [n.id, pt(view.map(pt(n.at[0], 0)).x, levels.indexOf(n.at[1]) * rowH)]));
  const nodes = new Map(f.nodes.map((n) => [n.id, n]));
  const half = new Map<string, Pt>();
  for (const n of f.nodes) {
    const p = at.get(n.id)!;
    if (n.kind === 'block') {
      const max = Math.max(44, Math.min(96, pitch * 1.25));
      const parts = fraction(n.label ?? '');
      const lines = parts ?? wrap(n.label ?? n.id, SMALL, max - 10);
      const w = Math.max(38, Math.min(max, Math.max(...lines.map((l) => textWidth(l, SMALL))) + 12)) / 2;
      const h = parts ? 21 : Math.max(15, lines.length * 8.5 + 5);
      half.set(n.id, pt(w, h));
      s.poly([pt(p.x - w, p.y - h), pt(p.x + w, p.y - h), pt(p.x + w, p.y + h), pt(p.x - w, p.y + h)], { w: 1.8 });
      s.solid(p.x - w, p.y - h, p.x + w, p.y + h);
      if (parts) {
        const bar = Math.min(w - 4, Math.max(...parts.map((l) => textWidth(l, SMALL))) / 2 + 2);
        s.line(pt(p.x - bar, p.y), pt(p.x + bar, p.y), { w: 1, avoid: false });
        parts.forEach((l, i) => s.label(p.x, p.y + (i ? 9.5 : -9.5), l, { size: SMALL, bare: true, pin: true }));
      } else s.label(p.x, p.y, n.label ?? n.id, { size: SMALL, bare: true, pin: true, maxWidth: max - 10 });
    } else if (n.kind === 'sum') {
      half.set(n.id, pt(10, 10));
      s.circle(p, 10, { w: 1.8 });
      s.solid(p.x - 10, p.y - 10, p.x + 10, p.y + 10);
      for (const k of [1, -1]) s.line(pt(p.x - 6, p.y - 6 * k), pt(p.x + 6, p.y + 6 * k), { w: 0.9, avoid: false });
      s.label(p.x, p.y - 20, n.label, { size: SMALL, push: pt(0, -1) });
    } else if (n.kind === 'pickoff') {
      half.set(n.id, pt(0, 0));
      s.circle(p, 2.8, { fill: 'currentColor' });
      s.label(p.x, p.y - 13, n.label, { size: SMALL, push: pt(0, -1) });
    } else {
      half.set(n.id, pt(0, 0));
      const side = n.kind === 'input' ? -1 : 1;
      s.label(p.x + side * 5, p.y - 13, n.label ?? n.id, { size: SMALL, bold: true, push: pt(0, -1), anchor: n.kind === 'input' ? 'start' : 'end' });
    }
  }
  const edge = (id: string, toward: Pt): Pt => {
    const p = at.get(id)!;
    const h = half.get(id)!;
    const d = sub(toward, p);
    return Math.abs(d.x) * h.y >= Math.abs(d.y) * h.x && Math.abs(d.x) > Math.abs(d.y) * 0.001 && h.x
      ? pt(p.x + Math.sign(d.x) * h.x, p.y)
      : h.y ? pt(p.x, p.y + Math.sign(d.y) * h.y) : p;
  };
  for (const l of f.links) {
    const a = at.get(l.from)!;
    const b = at.get(l.to)!;
    const straight = Math.abs(a.x - b.x) < 1 || Math.abs(a.y - b.y) < 1;
    const bend = straight ? undefined : l.route === 'vh' ? pt(a.x, b.y) : pt(b.x, a.y);
    const start = edge(l.from, bend ?? b);
    const end = edge(l.to, bend ?? a);
    const joints = bend ? [start, bend, end] : [start, end];
    for (let i = 1; i < joints.length - 1; i++) s.line(joints[i - 1], joints[i], { w: 1.6 });
    const last = joints[joints.length - 2];
    if (nodes.get(l.to)!.kind === 'pickoff') s.line(last, end, { w: 1.6 });
    else s.arrow(last, end, 1.6);
    if (l.sign) {
      const u = unit(sub(end, last));
      const t = add(end, pt(-u.x * 7 + Math.abs(u.y) * 9, -u.y * 7 + Math.abs(u.x) * 10));
      s.label(t.x, t.y, l.sign === '-' ? '−' : '+', { size: SMALL, bold: true, push: pt(Math.abs(u.y), Math.abs(u.x)) });
    }
    const from = joints[0];
    const mx = pt((from.x + joints[1].x) / 2, (from.y + joints[1].y) / 2);
    s.label(mx.x, mx.y - 11, l.label, { size: SMALL, push: pt(0, -1) });
  }
}
