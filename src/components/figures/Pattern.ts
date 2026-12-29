import type { PatternCell, PatternFigure, PatternPosition, PatternShape } from '../../types/figure';
import { pt, Pt, Sheet, W } from './primitives';

const POS_OFFSET: Record<PatternPosition, [number, number]> = {
  'top-left': [-0.27, -0.27],
  'top': [0, -0.27],
  'top-right': [0.27, -0.27],
  'left': [-0.27, 0],
  'center': [0, 0],
  'right': [0.27, 0],
  'bottom-left': [-0.27, 0.27],
  'bottom': [0, 0.27],
  'bottom-right': [0.27, 0.27],
};

const SIZE_FACTOR: Record<'s' | 'm' | 'l', number> = {
  s: 0.13,
  m: 0.24,
  l: 0.37,
};

function rotatePt(p: Pt, c: Pt, deg: number): Pt {
  if (!deg) return p;
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const dx = p.x - c.x;
  const dy = p.y - c.y;
  return pt(c.x + dx * cos - dy * sin, c.y + dx * sin + dy * cos);
}

function regularPoly(c: Pt, r: number, sides: number, rotDeg: number, startAngle = -90): Pt[] {
  return Array.from({ length: sides }, (_, i) => {
    const a = ((startAngle + rotDeg + (360 * i) / sides) * Math.PI) / 180;
    return pt(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r);
  });
}

function drawPolyWithFill(s: Sheet, pts: Pt[], halfPts: Pt[] | null, fill: PatternShape['fill']) {
  const style = fill ?? 'none';
  if (style === 'solid') {
    s.poly(pts, { w: 1.4, fill: 'currentColor', avoid: false });
  } else if (style === 'striped') {
    s.poly(pts, { w: 1.4, fill: s.patternFill('striped'), avoid: false });
  } else if (style === 'half' && halfPts) {
    s.poly(halfPts, { w: 0, fill: 'currentColor', avoid: false });
    s.poly(pts, { w: 1.5, fill: 'none', avoid: false });
  } else {
    s.poly(pts, { w: 1.5, fill: 'none', avoid: false });
  }
}

function drawSingleShape(s: Sheet, shape: PatternShape, c: Pt, r: number) {
  const rot = shape.rotation ?? 0;
  const fill = shape.fill ?? 'none';
  const rotAll = (pts: Pt[]) => pts.map((p) => rotatePt(p, c, rot));

  switch (shape.kind) {
    case 'circle': {
      if (fill === 'solid') {
        s.circle(c, r, { w: 1.4, fill: 'currentColor' });
      } else if (fill === 'striped') {
        const poly = regularPoly(c, r, 24, 0, 0);
        s.poly(poly, { w: 0, fill: s.patternFill('striped'), avoid: false });
        s.circle(c, r, { w: 1.5 });
      } else if (fill === 'half') {
        const semi = Array.from({ length: 13 }, (_, i) => {
          const a = ((90 + rot + (180 * i) / 12) * Math.PI) / 180;
          return pt(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r);
        });
        s.poly(semi, { w: 0, fill: 'currentColor', avoid: false });
        s.circle(c, r, { w: 1.5 });
      } else {
        s.circle(c, r, { w: 1.5 });
      }
      break;
    }
    case 'dot':
      s.circle(c, Math.max(2.2, r * 0.45), {
        w: fill === 'none' ? 1.4 : 0,
        fill: fill === 'none' ? 'none' : fill === 'striped' ? s.patternFill('striped') : 'currentColor',
      });
      break;
    case 'square': {
      const pts = rotAll([pt(c.x - r, c.y - r), pt(c.x + r, c.y - r), pt(c.x + r, c.y + r), pt(c.x - r, c.y + r)]);
      const half = rotAll([pt(c.x - r, c.y - r), pt(c.x, c.y - r), pt(c.x, c.y + r), pt(c.x - r, c.y + r)]);
      drawPolyWithFill(s, pts, half, fill);
      break;
    }
    case 'triangle': {
      const pts = regularPoly(c, r * 1.1, 3, rot, -90);
      const half = [pts[0], pts[2], pt((pts[1].x + pts[2].x) / 2, (pts[1].y + pts[2].y) / 2)];
      drawPolyWithFill(s, pts, half, fill);
      break;
    }
    case 'diamond': {
      const rx = r * 0.72;
      const pts = rotAll([pt(c.x, c.y - r), pt(c.x + rx, c.y), pt(c.x, c.y + r), pt(c.x - rx, c.y)]);
      const half = rotAll([pt(c.x, c.y - r), pt(c.x, c.y + r), pt(c.x - rx, c.y)]);
      drawPolyWithFill(s, pts, half, fill);
      break;
    }
    case 'pentagon': {
      const pts = regularPoly(c, r * 1.05, 5, rot, -90);
      const half = [pts[0], pts[3], pts[4]];
      drawPolyWithFill(s, pts, half, fill);
      break;
    }
    case 'hexagon': {
      const pts = regularPoly(c, r * 1.05, 6, rot, -90);
      const half = [pts[0], pts[3], pts[4], pts[5]];
      drawPolyWithFill(s, pts, half, fill);
      break;
    }
    case 'star': {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const rad = i % 2 === 0 ? r * 1.1 : r * 0.45;
        const a = ((-90 + rot + i * 36) * Math.PI) / 180;
        return pt(c.x + Math.cos(a) * rad, c.y + Math.sin(a) * rad);
      });
      const half = [pts[0], pts[5], pts[6], pts[7], pts[8], pts[9]];
      drawPolyWithFill(s, pts, half, fill);
      break;
    }
    case 'arrow': {
      const tip = rotatePt(pt(c.x, c.y - r), c, rot);
      const tail = rotatePt(pt(c.x, c.y + r), c, rot);
      s.line(tail, tip, { w: 2, avoid: false });
      s.head(tip, pt(tip.x - tail.x, tip.y - tail.y), Math.max(5, r * 0.65));
      break;
    }
    case 'line': {
      const a = rotatePt(pt(c.x - r, c.y), c, rot);
      const b = rotatePt(pt(c.x + r, c.y), c, rot);
      s.line(a, b, { w: 2.2, avoid: false });
      break;
    }
    case 'cross': {
      const a = rotatePt(pt(c.x - r, c.y), c, rot);
      const b = rotatePt(pt(c.x + r, c.y), c, rot);
      const d = rotatePt(pt(c.x, c.y - r), c, rot);
      const e = rotatePt(pt(c.x, c.y + r), c, rot);
      s.line(a, b, { w: 2.2, avoid: false });
      s.line(d, e, { w: 2.2, avoid: false });
      break;
    }
    case 'half-circle': {
      const pts = Array.from({ length: 13 }, (_, i) => {
        const a = ((180 + rot + (180 * i) / 12) * Math.PI) / 180;
        return pt(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r);
      });
      const half = [c, ...pts.slice(0, 7)];
      drawPolyWithFill(s, pts, half, fill);
      break;
    }
  }
}

function drawShape(s: Sheet, shape: PatternShape, x0: number, y0: number, cellSize: number) {
  // Small marks sit further out, so a corner dot never lands on the corner of a shape in the middle.
  const out = shape.size !== 's' ? 1 : shape.kind !== 'dot' ? 1.15 : shape.count === 2 ? 1.2 : 1.3;
  const [ox, oy] = POS_OFFSET[shape.position ?? 'center'].map((v) => v * out);
  const cx = x0 + cellSize * (0.5 + ox);
  const cy = y0 + cellSize * (0.5 + oy);
  const baseR = cellSize * SIZE_FACTOR[shape.size ?? 'm'];
  const count = shape.count ?? 1;

  if (count <= 1) {
    drawSingleShape(s, shape, pt(cx, cy), baseR);
    return;
  }

  const cols = count <= 2 ? count : count <= 4 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  const subR = baseR * (count <= 2 ? 0.62 : 0.48);
  const step = subR * (shape.kind === 'dot' && count > 2 ? 1.85 : 2.3);
  // A big group near an edge moves inward until it is inside the frame.
  const edge = shape.kind === 'dot' ? Math.max(2.2, subR * 0.45) : subR * 1.1;
  const inside = (c: number, start: number, n: number) => {
    const half = ((n - 1) / 2) * step + edge + 2.5;
    return half * 2 > cellSize ? c : Math.min(Math.max(c, start + half), start + cellSize - half);
  };
  const gx = inside(cx, x0, cols);
  const gy = inside(cy, y0, rows);
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const sx = gx + (col - (cols - 1) / 2) * step;
    const sy = gy + (row - (rows - 1) / 2) * step;
    drawSingleShape(s, shape, pt(sx, sy), subR);
  }
}

function drawCell(s: Sheet, cell: PatternCell, x: number, y: number, size: number) {
  const box = [pt(x, y), pt(x + size, y), pt(x + size, y + size), pt(x, y + size)];
  if (cell === '?') {
    s.poly(box, { w: 1.4, dash: '4 3', className: 'text-slate-400 dark:text-slate-500', avoid: false });
    s.label(x + size / 2, y + size / 2, '?', { size: 20, bold: true, bare: true, pin: true });
    return;
  }
  s.poly(box, { w: 1.3, className: 'text-slate-700 dark:text-slate-200', avoid: false });
  for (const shape of cell) drawShape(s, shape, x, y, size);
}

export function drawPattern(s: Sheet, f: PatternFigure) {
  let y = 10;

  if (f.sequence) {
    const n = f.sequence.length;
    const perRow = Math.min(n, 5);
    const gap = 8;
    const cellSize = Math.min(58, (W - 24 - gap * (perRow - 1)) / perRow);
    for (let start = 0; start < n; start += perRow) {
      const slice = f.sequence.slice(start, start + perRow);
      const totalW = slice.length * cellSize + (slice.length - 1) * gap;
      const xStart = (W - totalW) / 2;
      slice.forEach((cell, i) => {
        drawCell(s, cell, xStart + i * (cellSize + gap), y, cellSize);
      });
      y += cellSize + gap;
    }
    y += 10;
  } else if (f.grid) {
    const rows = f.grid.length;
    const cols = f.grid[0].length;
    const gap = 6;
    const cellSize = rows === 2 ? 64 : 52;
    const totalW = cols * cellSize + (cols - 1) * gap;
    const xStart = (W - totalW) / 2;
    f.grid.forEach((row, r) => {
      row.forEach((cell, c) => {
        drawCell(s, cell, xStart + c * (cellSize + gap), y + r * (cellSize + gap), cellSize);
      });
    });
    y += rows * cellSize + (rows - 1) * gap + 18;
  }

  // Choices: 4 cells labelled Figure A..D
  const gap = 10;
  const choiceSize = Math.min(68, (W - 24 - gap * 3) / 4);
  const totalW = 4 * choiceSize + 3 * gap;
  const xStart = (W - totalW) / 2;
  const labels = ['Figure A', 'Figure B', 'Figure C', 'Figure D'];
  f.choices.forEach((cell, i) => {
    const x = xStart + i * (choiceSize + gap);
    drawCell(s, cell, x, y, choiceSize);
    s.label(x + choiceSize / 2, y + choiceSize + 13, labels[i], { size: 11.5, bare: true, pin: true });
  });
}
