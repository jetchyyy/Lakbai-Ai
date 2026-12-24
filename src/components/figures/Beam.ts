import type { BeamFigure } from '../../types/figure';
import { clamp, FONT, num, pt, Sheet, SMALL, textWidth, W } from './primitives';

export function drawBeam(s: Sheet, f: BeamFigure) {
  const u = f.unit ?? 'm';
  const left = 34;
  const right = W - 34;
  const X = (at: number) => left + (at / f.length) * (right - left);
  s.line(pt(left, 0), pt(right, 0), { w: 5 });

  const spread = f.loads.flatMap((l) => (l.kind === 'distributed' ? [l] : []));
  const wMax = Math.max(...spread.flatMap((l) => [Math.abs(l.w1), Math.abs(l.w2 ?? l.w1)]), 1e-9);
  const height = (w: number) => (w ? Math.sign(w) * (10 + 22 * (Math.abs(w) / wMax)) : 0);
  for (const l of spread) {
    const [a, b] = [X(l.from), X(l.to)];
    const [h1, h2] = [height(l.w1), height(l.w2 ?? l.w1)];
    const edge = (h: number) => -h - Math.sign(h || h1 || h2 || 1) * 3;
    s.line(pt(a, edge(h1)), pt(b, edge(h2)), { w: 1.3 });
    const count = Math.max(1, Math.round((b - a) / 20));
    for (let i = 0; i <= count; i++) {
      const x = a + ((b - a) * i) / count;
      const y = edge(h1) + ((edge(h2) - edge(h1)) * i) / count;
      if (Math.abs(y) > 9) s.arrow(pt(x, y), pt(x, y < 0 ? -3 : 3), 1.1);
    }
    const above = h1 + h2 >= 0;
    const at = (x: number, h: number, text: string) => s.label(x, edge(h) + (above ? -11 : 11), text, { size: SMALL, push: pt(0, above ? -1 : 1) });
    const same = l.w2 === undefined || l.w2 === l.w1;
    if (l.label !== undefined) at((a + b) / 2, (h1 + h2) / 2, l.label);
    else if (same) at((a + b) / 2, h1, `${num(Math.abs(l.w1))} kN/${u}`);
    else {
      if (l.w1) at(a, h1, `${num(Math.abs(l.w1))} kN/${u}`);
      if (l.w2) at(b, h2, `${num(Math.abs(l.w2))} kN/${u}`);
    }
  }

  for (const l of f.loads) {
    if (l.kind === 'distributed') continue;
    const x = X(l.at);
    if (l.kind === 'point') {
      const dir = l.up ? 1 : -1;
      // Stand clear above any distributed load under this point.
      const under = spread.filter((d) => l.at >= d.from && l.at <= d.to).map((d) => Math.abs(height(Math.max(d.w1, d.w2 ?? d.w1))));
      const long = l.up ? 50 : Math.max(52, ...under.map((h) => h + 34));
      s.arrow(pt(x, dir * long), pt(x, dir * 4), 2.2);
      s.label(x, dir * (long + 11), l.label ?? (l.value === undefined ? undefined : `${num(l.value)} kN`), { push: pt(x > W / 2 ? 1 : -1, 0) });
    } else {
      s.moment(pt(x, 0), 17, l.clockwise);
      s.label(x, -30, l.label ?? (l.value === undefined ? undefined : `${num(l.value)} kN·${u}`), { push: pt(0, -1) });
    }
  }

  let low = 8;
  for (const sup of f.supports) {
    const x = X(sup.at);
    const side = sup.at <= 0 ? 'left' : 'right';
    if (sup.kind === 'fixed') s.support('fixed', pt(x, 0), side);
    else s.support(sup.kind, pt(x, sup.kind === 'hinge' ? 0 : 2.5));
    low = Math.max(low, sup.kind === 'hinge' ? 10 : 30);
    if (sup.label !== undefined) {
      const dx = sup.kind === 'fixed' ? (side === 'left' ? -15 : 15) : sup.kind === 'hinge' ? 0 : textWidth(sup.label, FONT) / 2 + 17;
      const flip = x + dx > W - 14 ? -1 : 1;
      const y = sup.kind === 'fixed' ? 26 : sup.kind === 'hinge' ? 16 : 13;
      s.label(clamp(x + dx * flip, 8, W - 8), y, sup.label, { bold: true, push: pt(flip, 0) });
    }
  }
  for (const l of f.loads) if (l.kind === 'point' && l.up) low = Math.max(low, 64);

  const marks = [...new Set([0, f.length, ...(f.dims ?? [
    ...f.supports.map((x) => x.at),
    ...f.loads.flatMap((l) => (l.kind === 'distributed' ? [l.from, l.to] : [l.at])),
  ])])].filter((m) => m >= 0 && m <= f.length).sort((a, b) => a - b);
  // With explicit `dims`, only those marks are dimensioned.
  const chain = f.dims ? [...new Set(f.dims)].sort((a, b) => a - b) : marks;
  const y = low + 16;
  for (let i = 1; i < chain.length; i++) {
    for (const m of [chain[i - 1], chain[i]]) s.line(pt(X(m), y - 9), pt(X(m), y + 5), { w: 0.8, className: 'opacity-60', avoid: false });
    s.dim(pt(X(chain[i - 1]), y), pt(X(chain[i]), y), `${num(chain[i] - chain[i - 1])} ${u}`);
  }
}
