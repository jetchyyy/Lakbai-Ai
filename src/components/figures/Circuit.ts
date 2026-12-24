import { onRun, partTerminals } from '../../lib/figures';
import type { CircuitFigure, GridPoint } from '../../types/figure';
import { add, fit, mid, mul, pt, Sheet, SMALL, sub, textWidth, unit, W, type Pt } from './primitives';
import { spread, type Span } from './spread';

export const arc = (c: Pt, radius: number, from: number, to: number, steps = 14): Pt[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return pt(c.x + radius * Math.cos(a), c.y - radius * Math.sin(a));
  });

const key = (p: GridPoint) => p.join(',');

/** Draws one two-terminal part between screen points `a` and `b`. */
export function drawElement(s: Sheet, kind: CircuitFigure['elements'][number]['kind'], a: Pt, b: Pt) {
  const u = unit(sub(b, a));
  const n = pt(u.y, -u.x); // left-hand side of the direction of travel, on screen
  const c = mid(a, b);
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const at = (along: number, side = 0) => add(c, add(mul(u, along), mul(n, side)));
  const leads = (half: number) => {
    s.line(a, at(-half), { w: 1.6 });
    s.line(at(half), b, { w: 1.6 });
  };
  const guard = (half: number, side: number) => {
    const p = at(-half, -side);
    const q = at(half, side);
    s.solid(p.x, p.y, q.x, q.y);
  };
  const ring = (text: string, radius = 13) => {
    leads(radius);
    s.circle(c, radius, { w: 1.6 });
    guard(radius, radius);
    if (text) s.label(c.x, c.y, text, { size: SMALL, bare: true, pin: true, bold: true });
  };
  const h = Math.min(17, length / 2 - 3);
  switch (kind) {
    case 'wire':
      s.line(a, b, { w: 1.6 });
      return;
    case 'resistor': {
      leads(h);
      const step = (2 * h) / 12;
      s.poly([at(-h), ...[1, 3, 5, 7, 9, 11].map((k, i) => at(-h + k * step, i % 2 ? -6 : 6)), at(h)], { w: 1.6, closed: false });
      guard(h, 7);
      return;
    }
    case 'inductor': {
      leads(h);
      const radius = h / 4;
      const base = (Math.atan2(-u.y, u.x) * 180) / Math.PI;
      for (let i = 0; i < 4; i++) s.poly(arc(at(-h + radius * (2 * i + 1)), radius * 1.05, base + 180, base), { w: 1.6, closed: false });
      guard(h, 7);
      return;
    }
    case 'capacitor':
      leads(3.5);
      for (const k of [-3.5, 3.5]) s.line(at(k, -10), at(k, 10), { w: 2.2 });
      guard(4, 10);
      return;
    case 'impedance':
      leads(h);
      s.poly([at(-h, -7), at(h, -7), at(h, 7), at(-h, 7)], { w: 1.6 });
      guard(h, 7);
      return;
    case 'battery':
      leads(7);
      for (const [k, w] of [[-7, 5], [-2.3, 10], [2.3, 5], [7, 10]]) s.line(at(k, -w), at(k, w), { w: w > 6 ? 1.6 : 2.6 });
      s.label(at(14, 11).x, at(14, 11).y, '+', { size: SMALL });
      guard(7, 10);
      return;
    case 'voltage-source':
    case 'dependent-voltage':
      if (kind === 'voltage-source') ring('');
      else {
        leads(15);
        s.poly([at(-15), at(0, 12), at(15), at(0, -12)], { w: 1.6 });
        guard(15, 12);
      }
      s.line(at(3), at(9), { w: 1.4, avoid: false });
      s.line(at(6, -3), at(6, 3), { w: 1.4, avoid: false });
      // the minus stays level, whichever way the source lies
      s.line(pt(at(-6).x - 3, at(-6).y), pt(at(-6).x + 3, at(-6).y), { w: 1.4, avoid: false });
      return;
    case 'current-source':
    case 'dependent-current':
      if (kind === 'current-source') ring('');
      else {
        leads(15);
        s.poly([at(-15), at(0, 12), at(15), at(0, -12)], { w: 1.6 });
        guard(15, 12);
      }
      s.line(at(-8), at(4), { w: 1.6, avoid: false });
      s.head(at(9), u, 7);
      return;
    case 'ac-source':
      ring('');
      s.poly(Array.from({ length: 17 }, (_, i) => pt(c.x - 8 + i, c.y - 5 * Math.sin((i / 16) * 2 * Math.PI))), { w: 1.5, closed: false, avoid: false });
      return;
    case 'ammeter': ring('A'); return;
    case 'voltmeter': ring('V'); return;
    case 'wattmeter': ring('W'); return;
    case 'motor': ring('M', 14); return;
    case 'generator': ring('G', 14); return;
    case 'lamp':
      ring('');
      for (const k of [1, -1]) s.line(at(-9, -9 * k), at(9, 9 * k), { w: 1.3, avoid: false });
      return;
    case 'diode': case 'zener': case 'led': case 'scr': {
      leads(7);
      s.poly([at(-7, -8), at(-7, 8), at(7)], { w: 1.5, fill: 'currentColor' });
      s.line(at(7, -9), at(7, 9), { w: 2.2 });
      if (kind === 'zener') { s.line(at(7, 9), at(2, 12), { w: 1.8 }); s.line(at(7, -9), at(12, -12), { w: 1.8 }); }
      if (kind === 'led') for (const k of [-3, 4]) { s.line(at(k, 11), at(k + 5, 19), { w: 1.2 }); s.head(at(k + 7, 22), add(mul(u, 5), mul(n, 8)), 5); }
      if (kind === 'scr') { s.line(at(7, -3), at(14, -13), { w: 1.5 }); s.label(at(17, -19).x, at(17, -19).y, 'G', { size: SMALL }); }
      guard(8, 9);
      return;
    }
    case 'switch':
      leads(12);
      s.circle(at(-12), 2.4, { fill: 'currentColor' });
      s.circle(at(12), 2.4, { fill: 'currentColor' });
      s.line(at(-12), at(9, 11), { w: 1.8 });
      guard(12, 9);
      return;
    case 'fuse':
      s.line(a, b, { w: 1.6 });
      s.poly([at(-14, -6), at(14, -6), at(14, 6), at(-14, 6)], { w: 1.6 });
      guard(14, 6);
      return;
    case 'breaker': {
      leads(11);
      for (const k of [-11, 11]) s.circle(at(k), 2, { fill: 'currentColor' });
      s.poly(Array.from({ length: 15 }, (_, i) => at(-11 + (22 * i) / 14, (n.y > 0.5 || n.x < -0.5 ? -1 : 1) * (3 + 8 * Math.sin((i / 14) * Math.PI)))), { w: 1.8, closed: false });
      guard(11, 10);
      return;
    }
  }
}

const RINGED = /source|meter|lamp|motor|generator|dependent/;

/** New px for the grid columns when a label of an inner leg would run into the next leg. */
function spreadColumns(f: CircuitFigure, all: number[], even: (p: GridPoint) => Pt, margin: number[]) {
  if (f.parts?.length) return null; // their inner geometry follows the even grid
  const x = [...new Set(all)].sort((a, b) => a - b);
  if (x.length < 3) return null;
  const legs = f.elements.filter((e) => e.from[0] === e.to[0] && e.kind !== 'wire');
  const spans: Span[] = [];
  for (const e of legs) {
    if (!e.label || e.from[0] === x[0]) continue;
    const y = (e.from[1] + e.to[1]) / 2;
    const next = legs
      .filter((o) => o.from[0] > e.from[0] && Math.abs(even([0, (o.from[1] + o.to[1]) / 2]).y - even([0, y]).y) < 24)
      .sort((a, b) => a.from[0] - b.from[0])[0];
    if (next) spans.push({
      from: x.indexOf(e.from[0]),
      to: x.indexOf(next.from[0]),
      min: (RINGED.test(e.kind) ? 19 : 13) + Math.min(84, textWidth(e.label, SMALL)) + 10 + (RINGED.test(next.kind) ? 14 : 12),
    });
  }
  for (const e of f.elements) {
    if (e.from[1] !== e.to[1] || e.kind === 'wire' || e.from[0] === e.to[0]) continue;
    const ends = [x.indexOf(e.from[0]), x.indexOf(e.to[0])].sort((a, b) => a - b);
    spans.push({ from: ends[0], to: ends[1], min: Math.min(even([x[ends[1]], 0]).x - even([x[ends[0]], 0]).x, Math.max(44, textWidth(e.label ?? '', SMALL) + 6)) });
  }
  const now = x.map((v) => even([v, 0]).x);
  const px = spread(now, spans, W - margin[0] - margin[1]);
  if (!px) return null;
  const width = px[px.length - 1];
  const centred = now[0] - (width - (now[now.length - 1] - now[0])) / 2;
  const left = Math.max(margin[0], Math.min(centred, W - margin[1] - width));
  return { x, px: px.map((v) => v + left) };
}

export function drawCircuit(s: Sheet, f: CircuitFigure) {
  const parts = f.parts ?? [];
  const all: GridPoint[] = [
    ...f.elements.flatMap((e) => [e.from, e.to]),
    ...parts.flatMap(partTerminals),
    ...(f.terminals ?? []).map((t) => t.at),
    ...(f.grounds ?? []),
  ];
  // Leave room beside the outer legs for their labels.
  const xs = all.map((p) => p[0]);
  const beside = (x: number) =>
    Math.max(
      26,
      ...f.elements.filter((e) => e.from[0] === x && e.to[0] === x && e.label).map((e) => Math.min(84, textWidth(e.label!, SMALL)) + 26),
      ...(f.terminals ?? []).filter((t) => t.at[0] === x).map((t) => textWidth(t.label ?? '', SMALL) + 18),
      ...parts.filter((p) => p.at[0] === x && p.label).map((p) => textWidth(p.label!, SMALL) + 30),
    );
  const room = [beside(Math.min(...xs)), beside(Math.max(...xs))];
  const view = fit(all.map(([x, y]) => pt(x, y)), W - room[0] - room[1], 250, { minW: 90, minH: 60 });
  const slide = Math.max(room[0] - view.left, 0) - Math.max(view.right - (W - room[1]), 0);
  const even = (p: GridPoint) => add(view.map(pt(p[0], p[1])), pt(slide, 0));
  const columns = spreadColumns(f, xs, even, room);
  const map = (p: GridPoint): Pt => {
    if (!columns) return even(p);
    const after = columns.x.findIndex((x) => x > p[0]);
    const i = after < 1 ? columns.x.length - 2 : after - 1;
    const t = (p[0] - columns.x[i]) / (columns.x[i + 1] - columns.x[i]);
    return pt(columns.px[i] + t * (columns.px[i + 1] - columns.px[i]), even(p).y);
  };
  const middle = (map([Math.min(...xs), 0]).x + map([Math.max(...xs), 0]).x) / 2;
  const leftEdge = Math.min(...all.map((p) => map(p).x));

  for (const e of f.elements) {
    const a = map(e.from);
    const b = map(e.to);
    drawElement(s, e.kind, a, b);
    const c = mid(a, b);
    const horizontal = Math.abs(a.y - b.y) < 1;
    const ringed = RINGED.test(e.kind);
    const gap = ringed ? 16 : 10;
    // the symbol already carries its letter
    if (e.label && !(e.kind === 'motor' && e.label.trim() === 'M')) {
      // outer legs carry their label outside the loop, inner legs to the right
      const left = !horizontal && c.x < middle - 1 && c.x <= leftEdge + 1;
      if (horizontal) s.label(c.x, c.y - gap - 8, e.label, { size: SMALL, push: pt(0, -1), maxWidth: 110 });
      else s.label(c.x + (left ? -gap - 3 : gap + 3), c.y, e.label, { size: SMALL, anchor: left ? 'end' : 'start', push: pt(left ? -1 : 1, 0), maxWidth: 84 });
    }
    if (e.current) {
      const u = unit(sub(b, a));
      const side = horizontal ? pt(0, 1) : pt(c.x < middle ? 1 : -1, 0);
      const from = add(add(c, mul(side, 19)), mul(u, -12));
      const to = add(from, mul(u, 24));
      s.arrow(from, to, 1.4);
      const t = add(mid(from, to), mul(side, 12));
      s.label(t.x, t.y, e.current, { size: SMALL, anchor: horizontal ? 'middle' : side.x > 0 ? 'start' : 'end', push: side });
    }
  }

  for (const p of parts) {
    const c = map(p.at);
    const t = partTerminals(p).map(map);
    if (p.kind === 'opamp') {
      const w = (t[2].x - t[0].x) * 0.5;
      const hh = Math.max(Math.abs(t[0].y - t[1].y) * 0.72, 40) / 2;
      const x0 = c.x - w * 0.7;
      const tip = pt(c.x + w * 0.7, c.y);
      s.poly([pt(x0, c.y - hh), pt(x0, c.y + hh), tip], { w: 1.7 });
      s.line(t[0], pt(t[0].x, c.y - hh * 0.5), { w: 1.6 });
      s.line(pt(t[0].x, c.y - hh * 0.5), pt(x0, c.y - hh * 0.5), { w: 1.6 });
      s.line(t[1], pt(t[1].x, c.y + hh * 0.5), { w: 1.6 });
      s.line(pt(t[1].x, c.y + hh * 0.5), pt(x0, c.y + hh * 0.5), { w: 1.6 });
      s.line(tip, t[2], { w: 1.6 });
      s.solid(x0, c.y - hh * 0.8, tip.x - 6, c.y + hh * 0.8);
      s.label(x0 + 9, c.y - hh * 0.5, p.flip ? '+' : '−', { size: SMALL, bare: true, pin: true, bold: true });
      s.label(x0 + 9, c.y + hh * 0.5, p.flip ? '−' : '+', { size: SMALL, bare: true, pin: true, bold: true });
      s.label(c.x + 2, c.y + hh + 10, p.label, { size: SMALL, push: pt(0, 1) });
    } else if (p.kind === 'transformer') {
      const top = Math.max(c.y - 26, t[0].y);
      const bottom = Math.min(c.y + 26, t[1].y);
      const radius = (bottom - top) / 8;
      for (const side of [-1, 1]) {
        const x = c.x + side * 12;
        for (let i = 0; i < 4; i++) s.poly(arc(pt(x, top + radius * (2 * i + 1)), radius, side < 0 ? 90 : 90, side < 0 ? -90 : 270), { w: 1.6, closed: false });
        const [hi, lo] = side < 0 ? [t[0], t[1]] : [t[2], t[3]];
        s.line(hi, pt(x, hi.y), { w: 1.6 });
        s.line(pt(x, hi.y), pt(x, top), { w: 1.6 });
        s.line(lo, pt(x, lo.y), { w: 1.6 });
        s.line(pt(x, lo.y), pt(x, bottom), { w: 1.6 });
      }
      for (const dx of [-2, 2]) s.line(pt(c.x + dx, top), pt(c.x + dx, bottom), { w: 1.3 });
      s.solid(c.x - 18, top, c.x + 18, bottom);
      s.label(c.x, Math.min(t[0].y, top) - 12, p.label, { size: SMALL, push: pt(0, -1), maxWidth: 110 });
    } else {
      const leadX = c.x;
      c.x -= 7; // the collector and emitter leads run straight through the grid point
      s.circle(c, 17, { w: 1.4 });
      s.line(t[0], pt(c.x - 6, c.y), { w: 1.6 });
      s.line(pt(c.x - 6, c.y - 10), pt(c.x - 6, c.y + 10), { w: 2.6 });
      const col = pt(leadX, c.y - 12);
      const emi = pt(leadX, c.y + 12);
      s.line(pt(c.x - 6, c.y - 4), col, { w: 1.5 });
      s.line(pt(c.x - 6, c.y + 4), emi, { w: 1.5 });
      s.line(col, pt(col.x, c.y - 17), { w: 1.5 });
      s.line(emi, pt(emi.x, c.y + 17), { w: 1.5 });
      s.line(pt(col.x, c.y - 17), t[1], { w: 1.5 });
      s.line(pt(emi.x, c.y + 17), t[2], { w: 1.5 });
      const d = sub(emi, pt(c.x - 6, c.y + 4));
      if (p.kind === 'npn') s.head(emi, d, 7);
      else s.head(pt(c.x - 3, c.y + 5.8), mul(d, -1), 7);
      s.solid(c.x - 17, c.y - 17, c.x + 17, c.y + 17);
      s.label(c.x + 22, c.y, p.label, { size: SMALL, anchor: 'start', push: pt(1, 0) });
    }
  }

  // A dot wherever three or more ends meet, or an end lands on the middle of a wire.
  const ends = new Map<string, { p: GridPoint; n: number }>();
  const hit = (p: GridPoint, k = 1) => ends.set(key(p), { p, n: (ends.get(key(p))?.n ?? 0) + k });
  for (const e of f.elements) { hit(e.from); hit(e.to); }
  for (const p of parts) partTerminals(p).forEach((t) => hit(t));
  for (const { p, n } of ends.values()) {
    const through = f.elements.some((e) => e.kind === 'wire' && onRun(p, e.from, e.to));
    if (n + (through ? 2 : 0) >= 3) s.circle(map(p), 3, { fill: 'currentColor' });
  }

  for (const g of f.grounds ?? []) {
    const p = map(g);
    s.line(p, pt(p.x, p.y + 8), { w: 1.6 });
    [9, 6, 3].forEach((w, i) => s.line(pt(p.x - w, p.y + 8 + i * 4), pt(p.x + w, p.y + 8 + i * 4), { w: 1.6 }));
  }
  for (const t of f.terminals ?? []) {
    const p = map(t.at);
    s.circle(p, 3.6, { fill: 'currentColor', className: 'text-white dark:text-slate-900' });
    s.circle(p, 3.6, { w: 1.6 });
    const side = p.x >= middle ? 1 : -1;
    s.label(p.x + side * 9, p.y, t.label, { size: SMALL, anchor: side > 0 ? 'start' : 'end', push: pt(side, 0), bold: true });
  }
  for (const note of f.notes ?? []) {
    const p = map(note.at);
    s.label(p.x, p.y - 13, note.text, { size: SMALL, push: pt(0, -1), maxWidth: 120 });
  }
}
