import type { ChartFigure } from '../../types/figure';
import { num, pt, Pt, Sheet, SMALL, textWidth, W, type Pattern } from './primitives';

const SERIES_COLORS = [
  'text-slate-800 dark:text-slate-100',
  'text-blue-600 dark:text-blue-400',
  'text-emerald-600 dark:text-emerald-400',
  'text-amber-600 dark:text-amber-400',
];

const PIE_COLORS = [
  'text-slate-800 dark:text-slate-200',
  'text-blue-600 dark:text-blue-400',
  'text-emerald-600 dark:text-emerald-400',
  'text-amber-600 dark:text-amber-400',
  'text-rose-600 dark:text-rose-400',
  'text-violet-600 dark:text-violet-400',
];

const PATTERNS: (Pattern | null)[] = [null, 'striped', 'dots', 'cross'];
const LINE_DASHES = [undefined, '6 4', '2 3', '9 3 2 3'];

function ticks(lo: number, hi: number): number[] {
  const span = hi - lo || Math.abs(hi) || 1;
  const raw = span / 5;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((v) => v >= raw)!;
  const first = Math.floor(lo / step + 1e-9);
  const last = Math.max(Math.ceil(hi / step - 1e-9), first + 1);
  return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * step);
}

const short = (v: number) => (Math.abs(v) >= 1e5 || (v !== 0 && Math.abs(v) < 0.001) ? v.toExponential(1) : num(v));

function drawMarker(s: Sheet, c: Pt, idx: number, className: string) {
  const r = 3.5;
  switch (idx % 4) {
    case 0:
      s.circle(c, r, { w: 1.4, fill: 'currentColor', className });
      break;
    case 1:
      s.poly([pt(c.x - r, c.y - r), pt(c.x + r, c.y - r), pt(c.x + r, c.y + r), pt(c.x - r, c.y + r)], {
        w: 1.4, fill: 'currentColor', className, avoid: false,
      });
      break;
    case 2:
      s.poly([pt(c.x, c.y - r * 1.2), pt(c.x + r * 1.1, c.y + r * 0.9), pt(c.x - r * 1.1, c.y + r * 0.9)], {
        w: 1.4, fill: 'currentColor', className, avoid: false,
      });
      break;
    case 3:
      s.poly([pt(c.x, c.y - r * 1.2), pt(c.x + r * 1.2, c.y), pt(c.x, c.y + r * 1.2), pt(c.x - r * 1.2, c.y)], {
        w: 1.4, fill: 'currentColor', className, avoid: false,
      });
      break;
  }
}

function drawBarOrLine(s: Sheet, f: Extract<ChartFigure, { kind: 'bar' | 'line' }>) {
  let yStart = 10;
  if (f.title?.trim()) {
    s.label(W / 2, yStart + 6, f.title.trim(), { size: 13.5, bold: true, bare: true, pin: true });
    yStart += 24;
  }

  const allVals = f.series.flatMap((sr) => sr.values);
  const ty = ticks(Math.min(0, ...allVals), Math.max(0, ...allVals));
  const tickW = Math.max(...ty.map((v) => textWidth(short(v), 12)));
  const axisTitle = f.axisLabel?.trim()
    ? f.unit && !f.axisLabel.includes(f.unit) ? `${f.axisLabel.trim()} (${f.unit})` : f.axisLabel.trim()
    : f.unit ? `(${f.unit})` : '';
  const left = (axisTitle ? 26 : 12) + tickW;
  const right = W - 12;
  const top = yStart + 10;
  const bottom = top + 160;
  const Y = (v: number) => bottom - ((v - ty[0]) / (ty[ty.length - 1] - ty[0])) * (bottom - top);
  const zeroY = Y(Math.min(Math.max(0, ty[0]), ty[ty.length - 1]));

  // Grid lines & y-ticks
  for (const v of ty) {
    const y = Y(v);
    s.line(pt(left, y), pt(right, y), { w: 0.6, className: 'opacity-20', avoid: false });
    s.label(left - 5, y, short(v), { size: 11.5, anchor: 'end', bare: true, pin: true });
  }
  s.line(pt(left, top), pt(left, bottom), { w: 1.2, avoid: false });
  s.line(pt(left, zeroY), pt(right, zeroY), { w: 1.2, avoid: false });
  if (axisTitle) {
    s.label(10, (top + bottom) / 2, axisTitle, { size: 11.5, rotate: true, bare: true, pin: true });
  }

  const nCat = f.categories.length;
  const nSer = f.series.length;
  const slotW = (right - left) / nCat;

  if (f.kind === 'bar') {
    const groupW = slotW * 0.72;
    const barW = Math.min(28, groupW / nSer);
    const totalGroupW = barW * nSer;
    f.categories.forEach((cat, ci) => {
      const cx = left + (ci + 0.5) * slotW;
      f.series.forEach((sr, si) => {
        const val = sr.values[ci];
        const x0 = cx - totalGroupW / 2 + si * barW;
        const x1 = x0 + barW - 1.5;
        const yVal = Y(val);
        const yTop = Math.min(yVal, zeroY);
        const yBot = Math.max(yVal, zeroY);
        const box = [pt(x0, yTop), pt(x1, yTop), pt(x1, yBot), pt(x0, yBot)];
        const color = SERIES_COLORS[si % 4];
        const pat = PATTERNS[si % 4];
        if (pat) {
          s.poly(box, { w: 0, fill: 'currentColor', className: `${color} opacity-20`, avoid: false });
          s.poly(box, { w: 1.1, fill: s.patternFill(pat), className: color, avoid: false });
        } else {
          s.poly(box, { w: 1.1, fill: 'currentColor', className: `${color} opacity-85`, avoid: false });
        }
        if (f.showValues) {
          const vy = val >= 0 ? yTop - 8 : yBot + 10;
          s.label((x0 + x1) / 2, vy, short(val), { size: 10.5, bare: true, pin: true });
        }
      });
      s.label(cx, bottom + 14, cat, { size: 11.5, maxWidth: slotW - 2, bare: true, pin: true });
    });
  } else {
    // Line chart
    f.categories.forEach((cat, ci) => {
      const cx = left + (ci + 0.5) * slotW;
      s.line(pt(cx, bottom), pt(cx, bottom + 3), { w: 1, avoid: false });
      s.label(cx, bottom + 14, cat, { size: 11.5, maxWidth: slotW - 2, bare: true, pin: true });
    });
    f.series.forEach((sr, si) => {
      const color = SERIES_COLORS[si % 4];
      const pts = sr.values.map((val, ci) => pt(left + (ci + 0.5) * slotW, Y(val)));
      s.poly(pts, { w: 2.2, closed: false, dash: LINE_DASHES[si % 4], className: color, avoid: false });
      pts.forEach((p, ci) => {
        drawMarker(s, p, si, color);
        if (f.showValues) {
          // Under the marker when another line passes just above it.
          const crowded = f.series.some((o, oi) => oi !== si && p.y - Y(o.values[ci]) >= 0 && p.y - Y(o.values[ci]) < 24 && (p.y > Y(o.values[ci]) || oi < si));
          s.label(p.x, p.y + (crowded ? 13 : -10), short(sr.values[ci]), { size: 10.5, bare: true, pin: true });
        }
      });
    });
  }

  // Legend
  let ly = bottom + 36;
  let lx = left;
  f.series.forEach((sr, si) => {
    const color = SERIES_COLORS[si % 4];
    const itemW = textWidth(sr.name, 12) + 32;
    if (lx > left && lx + itemW > W - 8) {
      lx = left;
      ly += 18;
    }
    if (f.kind === 'bar') {
      const sw = [pt(lx, ly - 5), pt(lx + 14, ly - 5), pt(lx + 14, ly + 5), pt(lx, ly + 5)];
      const pat = PATTERNS[si % 4];
      if (pat) {
        s.poly(sw, { w: 0, fill: 'currentColor', className: `${color} opacity-20`, avoid: false });
        s.poly(sw, { w: 1, fill: s.patternFill(pat), className: color, avoid: false });
      } else {
        s.poly(sw, { w: 1, fill: 'currentColor', className: `${color} opacity-85`, avoid: false });
      }
    } else {
      s.line(pt(lx, ly), pt(lx + 18, ly), { w: 2, dash: LINE_DASHES[si % 4], className: color, avoid: false });
      drawMarker(s, pt(lx + 9, ly), si, color);
    }
    s.label(lx + 22, ly, sr.name, { size: 12, anchor: 'start', bare: true, pin: true });
    lx += itemW + 10;
  });
}

function drawPie(s: Sheet, f: Extract<ChartFigure, { kind: 'pie' }>) {
  let yStart = 10;
  if (f.title?.trim()) {
    s.label(W / 2, yStart + 6, f.title.trim(), { size: 13.5, bold: true, bare: true, pin: true });
    yStart += 24;
  }

  const radius = 70;
  const cx = W / 2;
  const cy = yStart + radius + 8;
  const total = f.slices.reduce((acc, sl) => acc + sl.percent, 0) || 100;
  let angle = -Math.PI / 2;

  f.slices.forEach((sl, i) => {
    const sweep = (sl.percent / total) * Math.PI * 2;
    const steps = Math.max(8, Math.ceil((sweep / (Math.PI * 2)) * 48));
    const pts: Pt[] = [pt(cx, cy)];
    for (let k = 0; k <= steps; k++) {
      const a = angle + (sweep * k) / steps;
      pts.push(pt(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius));
    }
    const color = PIE_COLORS[i % PIE_COLORS.length];
    const pat = PATTERNS[i % PATTERNS.length];
    if (pat) {
      s.poly(pts, { w: 0, fill: 'currentColor', className: `${color} opacity-20`, avoid: false });
      s.poly(pts, { w: 1.3, fill: s.patternFill(pat), className: color, avoid: false });
    } else {
      s.poly(pts, { w: 1.3, fill: 'currentColor', className: `${color} opacity-80`, avoid: false });
    }
    angle += sweep;
  });

  // Legend below pie
  let ly = cy + radius + 22;
  let lx = 18;
  f.slices.forEach((sl, i) => {
    const text = `${sl.label} (${num(sl.percent)}%)`;
    const itemW = textWidth(text, 12) + 26;
    if (lx > 18 && lx + itemW > W - 12) {
      lx = 18;
      ly += 19;
    }
    const color = PIE_COLORS[i % PIE_COLORS.length];
    const pat = PATTERNS[i % PATTERNS.length];
    const sw = [pt(lx, ly - 5), pt(lx + 12, ly - 5), pt(lx + 12, ly + 5), pt(lx, ly + 5)];
    if (pat) {
      s.poly(sw, { w: 0, fill: 'currentColor', className: `${color} opacity-20`, avoid: false });
      s.poly(sw, { w: 1, fill: s.patternFill(pat), className: color, avoid: false });
    } else {
      s.poly(sw, { w: 1, fill: 'currentColor', className: `${color} opacity-80`, avoid: false });
    }
    s.label(lx + 17, ly, text, { size: 12, anchor: 'start', bare: true, pin: true });
    lx += itemW + 10;
  });
}

export function drawChart(s: Sheet, f: ChartFigure) {
  if (f.kind === 'table') return; // Rendered as real <table> in FigureView
  if (f.kind === 'pie') return drawPie(s, f);
  drawBarOrLine(s, f);
}
