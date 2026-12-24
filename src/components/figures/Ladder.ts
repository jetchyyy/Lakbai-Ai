import type { LadderFigure, LadderPart } from '../../types/figure';
import { pt, Sheet, SMALL, textWidth, W } from './primitives';

const ROW = 46;
const PART = 46;

interface Size { w: number; h: number }
const isParallel = (p: LadderPart): p is { parallel: LadderPart[][] } => 'parallel' in p;

function measure(p: LadderPart): Size {
  if (!isParallel(p)) return { w: Math.max(PART, Math.min(74, textWidth(p.label, SMALL) + 8)), h: 1 };
  const paths = p.parallel.map(series);
  return { w: Math.max(...paths.map((x) => x.w)) + 16, h: paths.reduce((n, x) => n + x.h, 0) };
}
const series = (parts: LadderPart[]): Size => ({ w: parts.reduce((n, p) => n + measure(p).w, 0), h: Math.max(...parts.map((p) => measure(p).h)) });

export function drawLadder(s: Sheet, f: LadderFigure) {
  const left = 24;
  const right = W - 24;
  const span = right - left;
  let row = 0;
  const wire = (x0: number, x1: number, y: number) => { if (x1 - x0 > 0.5) s.line(pt(x0, y), pt(x1, y), { w: 1.6 }); };

  const drawPart = (p: LadderPart, x: number, y: number, k: number) => {
    const w = measure(p).w * k;
    if (isParallel(p)) {
      const x0 = x + 5;
      const x1 = x + w - 5;
      wire(x, x0, y);
      wire(x1, x + w, y);
      let at = y;
      let last = y;
      for (const path of p.parallel) {
        const size = series(path);
        drawSeries(path, x0, x1, at, k);
        last = at;
        at += size.h * ROW;
      }
      for (const v of [x0, x1]) {
        s.line(pt(v, y), pt(v, last), { w: 1.6 });
        s.circle(pt(v, y), 2.6, { fill: 'currentColor' });
      }
      return;
    }
    const c = x + w / 2;
    const contact = () => {
      wire(x, c - 5, y);
      wire(c + 5, x + w, y);
      for (const dx of [-5, 5]) s.line(pt(c + dx, y - 9), pt(c + dx, y + 9), { w: 2 });
      s.solid(c - 7, y - 9, c + 7, y + 9);
    };
    const button = (closed: boolean) => {
      wire(x, c - 11, y);
      wire(c + 11, x + w, y);
      for (const dx of [-11, 11]) s.circle(pt(c + dx, y), 2.4);
      const bar = closed ? y + 4 : y - 8;
      s.line(pt(c - 13, bar), pt(c + 13, bar), { w: 1.8 });
      s.line(pt(c, bar), pt(c, y - 14), { w: 1.6 });
      s.solid(c - 13, y - 14, c + 13, y + 5);
    };
    const round = (text: string) => {
      wire(x, c - 12, y);
      wire(c + 12, x + w, y);
      s.circle(pt(c, y), 12, { w: 1.7 });
      s.solid(c - 12, y - 12, c + 12, y + 12);
      if (text) s.label(c, y, text, { size: SMALL, bare: true, pin: true });
    };
    let labelY = y + 19;
    switch (p.kind) {
      case 'no': contact(); break;
      case 'nc': contact(); s.line(pt(c - 9, y + 9), pt(c + 9, y - 9), { w: 1.6 }); break;
      case 'timer-no': contact(); s.label(c, y - 17, 'T', { size: SMALL - 2 }); break;
      case 'timer-nc': contact(); s.line(pt(c - 9, y + 9), pt(c + 9, y - 9), { w: 1.6 }); s.label(c, y - 17, 'T', { size: SMALL - 2 }); break;
      case 'pb-no': button(false); break;
      case 'pb-nc': button(true); break;
      case 'overload':
        wire(x, c - 12, y);
        wire(c + 12, x + w, y);
        s.poly([pt(c - 12, y), pt(c - 12, y - 7), pt(c, y - 7), pt(c, y + 7), pt(c + 12, y + 7), pt(c + 12, y)], { w: 1.7, closed: false });
        s.solid(c - 12, y - 7, c + 12, y + 7);
        break;
      case 'coil': round(''); break;
      case 'lamp': round(''); for (const d of [1, -1]) s.line(pt(c - 8, y - 8 * d), pt(c + 8, y + 8 * d), { w: 1.3, avoid: false }); break;
    }
    if (p.kind === 'coil' && textWidth(p.label, SMALL) < 20) { s.label(c, y, p.label, { size: SMALL, bare: true, pin: true, bold: true }); return; }
    if (p.kind === 'pb-nc') labelY = y + 18;
    s.label(c, labelY, p.label, { size: SMALL, push: pt(0, 1), maxWidth: 72 });
  };

  /** Parts in series, spread over x0..x1. */
  const drawSeries = (parts: LadderPart[], x0: number, x1: number, y: number, k: number) => {
    const total = series(parts).w * k;
    let x = x0;
    const gap = Math.max(0, x1 - x0 - total) / parts.length;
    for (const p of parts) {
      wire(x, x + gap / 2, y);
      drawPart(p, x + gap / 2, y, k);
      const end = x + gap + measure(p).w * k;
      wire(end - gap / 2, end, y);
      x = end;
    }
  };

  const tops: number[] = [];
  for (const rung of f.rungs) {
    const size = series(rung);
    const y = row * ROW;
    tops.push(y);
    drawSeries(rung, left, right, y, Math.min(1, span / size.w));
    row += size.h;
  }
  const bottom = tops[tops.length - 1] + 18;
  const [a, b] = f.rails ?? ['L1', 'L2'];
  for (const [x, text] of [[left, a], [right, b]] as const) {
    s.line(pt(x, -24), pt(x, bottom), { w: 2.4 });
    s.label(x, -34, text, { size: SMALL, bold: true, push: pt(0, -1) });
  }
}

/** Widest rung in drawing units, for the validator. */
export const ladderWidth = (f: LadderFigure) => Math.max(...f.rungs.map((r) => series(r).w));
