import type { SurveyFigure } from '../../types/figure';
import { add, clamp, fit, mid, mul, num, pt, Sheet, SMALL, sub, unit, W, type Pt } from './primitives';

type Layout = SurveyFigure['layout'];

function traverse(s: Sheet, l: Extract<Layout, { kind: 'traverse' }>) {
  const view = fit(l.points, W - 110, 210, { minW: 110, minH: 90 });
  const at = new Map<string, Pt>(l.points.map((p) => [p.id, view.map(p)]));
  const all = [...at.values()];
  const centre = mul(all.reduce(add, pt(0, 0)), 1 / all.length);
  for (const line of l.lines) {
    const [a, b] = [at.get(line.from)!, at.get(line.to)!];
    s.line(a, b, { w: 2 });
    const m = mid(a, b);
    let n = unit(pt(a.y - b.y, b.x - a.x));
    if ((m.x - centre.x) * n.x + (m.y - centre.y) * n.y < 0) n = mul(n, -1);
    s.label(m.x + n.x * 12, m.y + n.y * 14, line.label, { size: SMALL, anchor: n.x > 0.5 ? 'start' : n.x < -0.5 ? 'end' : 'middle', push: n, maxWidth: 130 });
  }
  for (const [id, p] of at) {
    s.circle(p, 3.5, { fill: 'currentColor' });
    const out = unit(sub(p, centre));
    s.label(p.x + out.x * 13, p.y + out.y * 13, id, { bold: true, push: out });
  }
  if (l.north) {
    const x = W - 18;
    const y = view.top - 16;
    s.arrow(pt(x, y + 16), pt(x, y - 16), 1.4);
    s.label(x, y - 26, 'N', { bold: true, size: SMALL });
  }
}

function horizontal(s: Sheet, l: Extract<Layout, { kind: 'horizontal-curve' }>) {
  const t = l.labels ?? {};
  // Not to scale: very flat or very sharp angles are drawn at a readable one.
  const half = (clamp(l.angle, 45, 110) * Math.PI) / 360;
  const O = pt(0, 0);
  const PC = pt(-Math.sin(half), Math.cos(half));
  const PT = pt(Math.sin(half), Math.cos(half));
  const PI = pt(0, 1 / Math.cos(half));
  const view = fit([O, PC, PT, PI, pt(0, 1)], W - 90, 210, { minW: 180, minH: 150 });
  const P = view.map;
  const [o, a, b, i] = [P(O), P(PC), P(PT), P(PI)];
  const arc = Array.from({ length: 41 }, (_, k) => {
    const th = -half + (2 * half * k) / 40;
    return P(pt(Math.sin(th), Math.cos(th)));
  });
  s.line(a, i, { w: 1.5 });
  s.line(i, b, { w: 1.5 });
  const beyond = add(i, mul(unit(sub(i, a)), 46));
  s.line(i, beyond, { w: 1, dash: '5 4' });
  s.poly(arc, { w: 3, closed: false });
  s.line(o, a, { w: 0.9, dash: '5 4' });
  s.line(o, b, { w: 0.9, dash: '5 4' });
  const curveMid = arc[20];
  const chordMid = mid(a, b);
  if (t.C !== undefined || t.M !== undefined) s.line(a, b, { w: 1.1 });
  if (t.E !== undefined || t.M !== undefined) s.line(i, t.M !== undefined ? chordMid : curveMid, { w: 0.9 });

  // Intersection angle between the back tangent produced and the forward tangent.
  const a0 = Math.atan2(beyond.y - i.y, beyond.x - i.x);
  const a1 = Math.atan2(b.y - i.y, b.x - i.x);
  s.poly(Array.from({ length: 11 }, (_, k) => add(i, mul(pt(Math.cos(a0 + ((a1 - a0) * k) / 10), Math.sin(a0 + ((a1 - a0) * k) / 10)), 24))), { w: 1, closed: false });
  const am = (a0 + a1) / 2;
  s.label(i.x + Math.cos(am) * 30, i.y + Math.sin(am) * 30, t.I ?? `I = ${num(l.angle)}°`, { size: SMALL, anchor: 'start', push: pt(1, 0) });

  const names: [Pt, string, Pt][] = [[a, 'PC', pt(-1, 0)], [b, 'PT', pt(1, 0)], [i, 'PI', pt(0, -1)]];
  for (const [p, name, dir] of names) {
    s.circle(p, 3.5, { fill: 'currentColor' });
    s.label(p.x + dir.x * 16, p.y + dir.y * 14, name, { bold: true, size: SMALL, push: dir });
  }
  const tm = mid(a, i);
  s.label(tm.x - 10, tm.y - 10, t.T, { size: SMALL, anchor: 'end', push: pt(-1, -1) });
  s.label(arc[12].x, arc[12].y + 14, t.L, { size: SMALL, push: pt(0, 1) });
  const rm = mid(o, a);
  s.label(rm.x - 6, rm.y, t.R, { size: SMALL, anchor: 'end', push: pt(-1, 0) });
  s.label(mid(chordMid, b).x, chordMid.y + 11, t.C, { size: SMALL, push: pt(0, 1) });
  s.label(mid(i, curveMid).x - 6, mid(i, curveMid).y, t.E, { size: SMALL, anchor: 'end', push: pt(-1, 0) });
  s.label(mid(curveMid, chordMid).x + 6, mid(curveMid, chordMid).y, t.M, { size: SMALL, anchor: 'start', push: pt(1, 0) });
}

function vertical(s: Sheet, l: Extract<Layout, { kind: 'vertical-curve' }>) {
  const t = l.labels ?? {};
  // Elevations with the PC at zero and the curve length taken as 1.
  const yPI = l.g1 / 2;
  const yPT = yPI + l.g2 / 2;
  const range = Math.max(0, yPI, yPT) - Math.min(0, yPI, yPT) || 1;
  const scale = 100 / range;
  const P = (x: number, y: number) => pt(46 + x * (W - 92), -y * scale);
  const [pc, pi, ptt] = [P(0, 0), P(0.5, yPI), P(1, yPT)];
  s.line(pc, pi, { w: 1.2, dash: '6 4' });
  s.line(pi, ptt, { w: 1.2, dash: '6 4' });
  const curve = Array.from({ length: 41 }, (_, k) => {
    const u = k / 40;
    return pt((1 - u) ** 2 * pc.x + 2 * u * (1 - u) * pi.x + u * u * ptt.x, (1 - u) ** 2 * pc.y + 2 * u * (1 - u) * pi.y + u * u * ptt.y);
  });
  s.poly(curve, { w: 3, closed: false });
  const above = pi.y <= (pc.y + ptt.y) / 2 ? -1 : 1;
  const names: [Pt, string, Pt][] = [[pc, t.PC ?? 'PC', pt(-1, 0)], [pi, t.PI ?? 'PI', pt(0, above)], [ptt, t.PT ?? 'PT', pt(1, 0)]];
  for (const [p, name, dir] of names) {
    s.circle(p, 3.5, { fill: 'currentColor' });
    s.label(p.x + dir.x * 18, p.y + dir.y * 15, name, { bold: true, size: SMALL, push: dir });
  }
  const grade = (a: Pt, b: Pt, text: string) => {
    const m = mid(a, b);
    let n = unit(pt(a.y - b.y, b.x - a.x));
    if (n.y * above < 0) n = mul(n, -1);
    s.label(m.x + n.x * 8, m.y + n.y * 13, text, { size: SMALL, anchor: n.x > 0.25 ? 'start' : n.x < -0.25 ? 'end' : 'middle', push: n });
  };
  grade(pc, pi, t.g1 ?? `g1 = ${num(l.g1)}%`);
  grade(pi, ptt, t.g2 ?? `g2 = ${num(l.g2)}%`);
  const base = Math.max(pc.y, pi.y, ptt.y) + 36;
  s.line(pt(pc.x, pc.y + 6), pt(pc.x, base + 5), { w: 0.8, className: 'opacity-60', avoid: false });
  s.line(pt(ptt.x, ptt.y + 6), pt(ptt.x, base + 5), { w: 0.8, className: 'opacity-60', avoid: false });
  s.dim(pt(pc.x, base), pt(ptt.x, base), t.L ?? 'L');
}

export function drawSurvey(s: Sheet, f: SurveyFigure) {
  if (f.layout.kind === 'traverse') traverse(s, f.layout);
  else if (f.layout.kind === 'horizontal-curve') horizontal(s, f.layout);
  else vertical(s, f.layout);
}
