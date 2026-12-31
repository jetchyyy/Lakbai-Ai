import { pt, type Pt } from './primitives';

export type PrintPattern = 'plain-arch' | 'tented-arch' | 'loop' | 'plain-whorl' | 'central-pocket' | 'double-loop';

/** Half-width and half-height of the print, which is centered on (0, 0). y points down. */
export const PRINT = { rx: 104, ry: 128 };
const GAP = 8.2; // distance between ridges
const STEP = 2;
const TWIST = -1.25;

/** Where a pattern's cores and deltas sit. A loop here opens to the left, so its delta is on the right. */
export const POLES: Record<PrintPattern, { cores: Pt[]; deltas: Pt[] }> = {
  'plain-arch': { cores: [], deltas: [] },
  'tented-arch': { cores: [pt(0, -18)], deltas: [pt(0, 44)] },
  loop: { cores: [pt(-4, -22)], deltas: [pt(58, 52)] },
  'plain-whorl': { cores: [pt(0, -26), pt(0, 6)], deltas: [pt(-66, 58), pt(66, 58)] },
  'central-pocket': { cores: [pt(2, -26), pt(-4, -8)], deltas: [pt(-22, 34), pt(66, 62)] },
  'double-loop': { cores: [pt(-17, -30), pt(17, 10)], deltas: [pt(-74, 62), pt(74, 58)] },
};

/**
 * Ridge direction at a point (Sherlock and Monro's zero-pole model): each core turns the ridges half a
 * turn one way, each delta half a turn the other way. Plain arches have neither, only a rise in the middle.
 */
function direction(pattern: PrintPattern, p: Pt): Pt {
  if (pattern === 'plain-arch') {
    const rise = 34 * Math.exp(-(((p.y - 6) / 95) ** 2));
    const slope = ((2 * p.x * rise) / 46 ** 2) * Math.exp(-((p.x / 46) ** 2));
    return pt(Math.cos(Math.atan(slope)), Math.sin(Math.atan(slope)));
  }
  const { cores, deltas } = POLES[pattern];
  const sum = (list: Pt[]) => list.reduce((s, c) => s + Math.atan2(p.y - c.y, p.x - c.x), 0);
  let a = (sum(cores) - sum(deltas)) / 2;
  // Two separate loops: turn the flow between the cores so the ridges pass between them in an S.
  if (pattern === 'double-loop') a += TWIST * Math.exp(-((p.x ** 2 + (p.y + 10) ** 2) / 44 ** 2));
  return pt(Math.cos(a), Math.sin(a));
}

const inside = (p: Pt) => (p.x / PRINT.rx) ** 2 + (p.y / PRINT.ry) ** 2 < 1;

const cache = new Map<PrintPattern, Pt[][]>();

/** Evenly spaced ridges of a print (Jobard and Lefer's method). The same pattern always gives the same ridges. */
export function printRidges(pattern: PrintPattern): Pt[][] {
  const known = cache.get(pattern);
  if (known) return known;
  const grid = new Map<string, Pt[]>();
  const cell = (p: Pt) => [Math.floor(p.x / GAP), Math.floor(p.y / GAP)];
  /** No point of `map` lies within `gap` of p (points added after `upTo` are ignored). */
  const free = (p: Pt, gap: number, map: Map<string, (Pt & { n?: number })[]> = grid, upTo = Infinity) => {
    const [i, j] = cell(p);
    for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (const q of map.get(`${a},${b}`) ?? []) if ((q.n ?? 0) < upTo && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < gap * gap) return false;
    return true;
  };
  const keep = (line: Pt[]) => {
    for (const p of line) {
      const key = cell(p).join(',');
      grid.set(key, [...(grid.get(key) ?? []), p]);
    }
  };
  const trace = (start: Pt): Pt[] => {
    const half = (sign: 1 | -1) => {
      const out: Pt[] = [];
      const own = new Map<string, (Pt & { n?: number })[]>();
      let p = start;
      let last = direction(pattern, p);
      last = pt(last.x * sign, last.y * sign);
      for (let k = 0; k < 500; k++) {
        let d = direction(pattern, pt(p.x + last.x, p.y + last.y));
        if (d.x * last.x + d.y * last.y < 0) d = pt(-d.x, -d.y);
        p = pt(p.x + d.x * STEP, p.y + d.y * STEP);
        last = d;
        if (!inside(p) || !free(p, GAP * 0.62)) break;
        // A ridge that comes back to its start is a closed ring.
        if (k > 8 && Math.hypot(p.x - start.x, p.y - start.y) < STEP * 1.2) return { out: [...out, start], closed: true };
        // Stop a spiral from running into its own earlier turns.
        if (!free(p, GAP * 0.62, own, out.length - 12)) break;
        const key = cell(p).join(',');
        own.set(key, [...(own.get(key) ?? []), { ...p, n: out.length }]);
        out.push(p);
      }
      return { out, closed: false };
    };
    const ahead = half(1);
    if (ahead.closed) return [start, ...ahead.out];
    return [...half(-1).out.reverse(), start, ...ahead.out];
  };
  const lines: Pt[][] = [];
  const add = (start: Pt, gap = GAP * 0.98) => {
    if (!inside(start) || !free(start, gap)) return;
    const line = trace(start);
    if (line.length * STEP < 14) return;
    lines.push(line);
    keep(line);
  };
  const { cores } = POLES[pattern];
  // Start beside the core so the innermost ridge wraps it, then grow outward.
  add(cores.length ? pt(cores[0].x, cores[0].y - GAP * 0.55) : pt(0, 0));
  for (let i = 0; i < lines.length; i++) {
    for (let k = 0; k < lines[i].length; k += 3) {
      const d = direction(pattern, lines[i][k]);
      for (const side of [1, -1]) add(pt(lines[i][k].x - d.y * GAP * side, lines[i][k].y + d.x * GAP * side));
    }
  }
  for (let y = -PRINT.ry; y < PRINT.ry; y += GAP / 2) for (let x = -PRINT.rx; x < PRINT.rx; x += GAP / 2) add(pt(x, y), GAP * 0.82);
  cache.set(pattern, lines);
  return lines;
}
