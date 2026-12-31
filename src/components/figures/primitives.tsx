import React from 'react';

/** Drawing surface is W units wide; 14 units of text stay about 11 px on a 360 px phone. */
export const W = 340;
export const FONT = 15;
export const SMALL = 14;

export interface Pt { x: number; y: number }
interface Box { x0: number; y0: number; x1: number; y1: number }

export interface LineStyle { w?: number; dash?: string; className?: string; /** Keep labels off this line (default true). */ avoid?: boolean }
export interface LabelOpts {
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  /** Direction tried first when the wanted spot is taken. */
  push?: Pt;
  maxWidth?: number;
  rotate?: boolean;
  bold?: boolean;
  /** No background box (text inside a filled shape that should stay visible). */
  bare?: boolean;
  /** Never move it (text that names the shape around it). */
  pin?: boolean;
}
interface LabelReq extends LabelOpts { x: number; y: number; lines: string[] }

export const pt = (x: number, y: number): Pt => ({ x, y });
export const add = (a: Pt, b: Pt): Pt => pt(a.x + b.x, a.y + b.y);
export const sub = (a: Pt, b: Pt): Pt => pt(a.x - b.x, a.y - b.y);
export const mul = (a: Pt, k: number): Pt => pt(a.x * k, a.y * k);
export const len = (a: Pt) => Math.hypot(a.x, a.y);
export const unit = (a: Pt): Pt => (len(a) ? mul(a, 1 / len(a)) : pt(0, 0));
export const mid = (a: Pt, b: Pt): Pt => pt((a.x + b.x) / 2, (a.y + b.y) / 2);
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** A number as a person would write it. */
export const num = (v: number) => String(Number(v.toFixed(3)));
export const r = (v: number) => Math.round(v * 10) / 10;
const xy = (p: Pt) => `${r(p.x)},${r(p.y)}`;

export const textWidth = (text: string, size: number) =>
  [...text].reduce((s, c) => s + (/[ .,:;'|!ijlI1()]/.test(c) ? 0.33 : /[mwMW]/.test(c) ? 0.85 : /[A-Z]/.test(c) ? 0.68 : 0.57), 0) * size;

export function wrap(text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  // a number stays with its unit and "D = ?" stays whole
  const glued = String(text).trim().replace(/ = /g, '\u00a0=\u00a0').replace(/(\d) (?=[a-zA-ZΩµ°%][\w/²³·]{0,5}(?=[\s,)]|$))/g, '$1\u00a0');
  for (const word of glued.split(/[ \n\t]+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return line ? [...lines, line] : lines;
}

const overlap = (a: Box, b: Box) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));

function crosses(a: Pt, b: Pt, box: Box): boolean {
  let t0 = 0;
  let t1 = 1;
  const d = sub(b, a);
  for (const [p, q] of [[-d.x, a.x - box.x0], [d.x, box.x1 - a.x], [-d.y, a.y - box.y0], [d.y, box.y1 - a.y]]) {
    if (p === 0) {
      if (q < 0) return false;
      continue;
    }
    const t = q / p;
    if (p < 0) t0 = Math.max(t0, t);
    else t1 = Math.min(t1, t);
    if (t0 > t1) return false;
  }
  return true;
}

export type Pattern = 'sand' | 'clay' | 'gravel' | 'rock' | 'fill' | 'concrete' | 'water' | 'striped' | 'dots' | 'cross';

/**
 * Collects shapes and labels. Shapes draw in call order; labels are placed last (moving aside
 * from each other and from lines) and drawn on top with a background, so no line crosses text.
 */
export class Sheet {
  private shapes: React.ReactNode[] = [];
  private requests: LabelReq[] = [];
  private segments: [Pt, Pt][] = [];
  private solids: Box[] = [];
  private patterns = new Set<Pattern>();
  private top = Infinity;
  private bottom = -Infinity;
  readonly uid: string;

  constructor(uid: string) {
    this.uid = uid.replace(/[^a-zA-Z0-9_-]/g, '');
  }

  private see(...pts: Pt[]) {
    for (const p of pts) {
      this.top = Math.min(this.top, p.y);
      this.bottom = Math.max(this.bottom, p.y);
    }
  }

  private push(node: React.ReactElement) {
    this.shapes.push(React.cloneElement(node, { key: this.shapes.length }));
  }

  /** Keep labels off this area. */
  solid(x0: number, y0: number, x1: number, y1: number) {
    this.solids.push({ x0: Math.min(x0, x1), y0: Math.min(y0, y1), x1: Math.max(x0, x1), y1: Math.max(y0, y1) });
    this.see(pt(x0, y0), pt(x1, y1));
  }

  /** A ready-made SVG element (own colours, rotation) and the box it covers, so the sheet height includes it. */
  raw(node: React.ReactElement, x0: number, y0: number, x1: number, y1: number) {
    this.see(pt(x0, y0), pt(x1, y1));
    this.push(node);
  }

  line(a: Pt, b: Pt, { w = 1.5, dash, className, avoid = true }: LineStyle = {}) {
    this.see(a, b);
    if (avoid) this.segments.push([a, b]);
    this.push(<line x1={r(a.x)} y1={r(a.y)} x2={r(b.x)} y2={r(b.y)} stroke="currentColor" strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" className={className} />);
  }

  poly(points: Pt[], { w = 1.5, dash, className, avoid = true, closed = true, fill = 'none' }: LineStyle & { closed?: boolean; fill?: string } = {}) {
    if (!points.length) return;
    this.see(...points);
    if (avoid && w > 0) points.forEach((p, i) => { if (i || closed) this.segments.push([points[(i || points.length) - 1], p]); });
    const d = `M${points.map(xy).join('L')}${closed ? 'Z' : ''}`;
    this.push(<path d={d} fill={fill} stroke={w ? 'currentColor' : 'none'} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" strokeLinecap="round" className={className} />);
  }

  /** Filled area with a material pattern. */
  area(points: Pt[], pattern: Pattern) {
    this.patterns.add(pattern);
    const tone = pattern === 'water' ? 'text-sky-600 dark:text-sky-400' : undefined;
    if (pattern === 'water') this.poly(points, { w: 0, fill: 'currentColor', className: 'text-sky-500 opacity-15' });
    this.poly(points, { w: 0, fill: `url(#${this.uid}-${pattern})`, className: tone });
  }

  /** Registers a pattern and returns its SVG fill url(#...) reference. */
  patternFill(pattern: Pattern): string {
    this.patterns.add(pattern);
    return `url(#${this.uid}-${pattern})`;
  }

  circle(c: Pt, radius: number, { w = 1.5, dash, className, fill = 'none' }: LineStyle & { fill?: string } = {}) {
    this.see(pt(c.x, c.y - radius), pt(c.x, c.y + radius));
    this.push(<circle cx={r(c.x)} cy={r(c.y)} r={r(radius)} fill={fill} stroke={w ? 'currentColor' : 'none'} strokeWidth={w} strokeDasharray={dash} className={className} />);
  }

  head(tip: Pt, dir: Pt, size = 8) {
    const u = unit(dir);
    const base = sub(tip, mul(u, size));
    const side = mul(pt(-u.y, u.x), size * 0.4);
    this.poly([tip, add(base, side), sub(base, side)], { w: 0.5, fill: 'currentColor', avoid: false });
  }

  arrow(from: Pt, to: Pt, w = 1.8) {
    this.line(from, to, { w });
    this.head(to, sub(to, from), w > 1.4 ? 9 : 7);
  }

  /** Curved arrow for an applied moment, as seen on screen. */
  moment(c: Pt, radius: number, clockwise: boolean) {
    const at = (deg: number) => add(c, mul(pt(Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)), radius));
    const angles = Array.from({ length: 19 }, (_, i) => (clockwise ? 140 + i * 14.5 : 40 - i * 14.5));
    const points = angles.map(at);
    this.poly(points, { w: 1.8, closed: false });
    this.head(points[18], sub(points[18], points[17]), 9);
    this.circle(c, 2, { fill: 'currentColor' });
  }

  /** Dimension line between `a` and `b`, moved sideways by `off`. */
  dim(a: Pt, b: Pt, text: string, off: Pt = pt(0, 0)) {
    const p = add(a, off);
    const q = add(b, off);
    const thin = { w: 0.8, className: 'opacity-60' };
    if (len(off) > 4) {
      const o = unit(off);
      this.line(add(a, mul(o, 3)), add(p, mul(o, 4)), { ...thin, avoid: false });
      this.line(add(b, mul(o, 3)), add(q, mul(o, 4)), { ...thin, avoid: false });
    }
    this.line(p, q, { w: 0.9 });
    const u = unit(sub(q, p));
    const length = len(sub(q, p));
    if (length >= 16) {
      this.head(p, mul(u, -1), 6);
      this.head(q, u, 6);
    } else {
      for (const end of [p, q]) this.line(add(end, pt(-3, 3)), add(end, pt(3, -3)), { w: 1, avoid: false });
    }
    if (!text) return;
    const vertical = Math.abs(u.y) > 0.92;
    const out = len(off) ? unit(off) : pt(-u.y, u.x);
    const size = textWidth(text, SMALL);
    const fits = length > size + 14;
    let at = mid(p, q);
    // Too short to hold the text: move it just outside the line.
    if (!fits && !vertical) at = add(at, mul(out, 11));
    if (!fits && vertical) at = add(at, mul(out, size / 2 > length ? 12 : 0));
    this.label(at.x, at.y, text, { size: SMALL, rotate: vertical, push: out });
  }

  label(x: number, y: number, text: string | undefined, opts: LabelOpts = {}) {
    if (text === undefined || text === null || String(text).trim() === '') return;
    const size = opts.size ?? FONT;
    this.requests.push({ ...opts, x, y, size, lines: wrap(String(text), size, opts.maxWidth ?? W - 12) });
  }

  /** Textbook supports. `at` is the point being held; `side` is where a fixed wall lies. */
  support(kind: 'pin' | 'roller' | 'fixed' | 'hinge', at: Pt, side: 'left' | 'right' | 'down' = 'down') {
    if (kind === 'hinge') {
      this.circle(at, 4.5, { fill: 'currentColor', className: 'text-white dark:text-slate-900' });
      this.circle(at, 4.5);
      return;
    }
    if (kind === 'fixed') {
      const along = side === 'down' ? pt(1, 0) : pt(0, 1);
      const out = side === 'down' ? pt(0, 1) : pt(side === 'left' ? -1 : 1, 0);
      this.ground(sub(at, mul(along, 15)), add(at, mul(along, 15)), out, 2.2);
      return;
    }
    const h = kind === 'pin' ? 14 : 10;
    this.poly([at, pt(at.x - 9, at.y + h), pt(at.x + 9, at.y + h)], { w: 1.6 });
    if (kind === 'roller') for (const dx of [-5, 5]) this.circle(pt(at.x + dx, at.y + h + 3.2), 3, { w: 1.3 });
    const base = at.y + (kind === 'pin' ? h : h + 6.8);
    this.ground(pt(at.x - 14, base), pt(at.x + 14, base), pt(0, 1));
    this.solid(at.x - 14, at.y + 4, at.x + 14, base + 6);
  }

  /** Ground or wall face from `a` to `b` with hatching on the `out` side. */
  ground(a: Pt, b: Pt, out: Pt, w = 1.4) {
    this.line(a, b, { w });
    const u = unit(sub(b, a));
    const slant = mul(unit(sub(unit(out), u)), 7);
    for (let s = 4; s <= len(sub(b, a)); s += 6) {
      const p = add(a, mul(u, s));
      this.line(p, add(p, slant), { w: 0.9, avoid: false });
    }
  }

  /** Inverted triangle marking a water surface at `at`. */
  waterMark(at: Pt) {
    const tone = 'text-sky-700 dark:text-sky-300';
    this.poly([at, pt(at.x - 6, at.y - 9), pt(at.x + 6, at.y - 9)], { w: 1.3, className: tone });
    this.line(pt(at.x - 6, at.y + 3.5), pt(at.x + 6, at.y + 3.5), { w: 1.1, className: tone, avoid: false });
    this.line(pt(at.x - 3, at.y + 6.5), pt(at.x + 3, at.y + 6.5), { w: 1.1, className: tone, avoid: false });
    this.solid(at.x - 7, at.y - 10, at.x + 7, at.y + 7);
  }

  private place(): { nodes: React.ReactNode[] } {
    const placed: Box[] = [];
    const nodes = this.requests.map((q, i) => {
      const size = q.size ?? FONT;
      const lh = size * 1.15;
      let w = Math.max(...q.lines.map((l) => textWidth(l, size))) + 4;
      let h = q.lines.length * lh + 1;
      if (q.rotate) [w, h] = [h, w];
      const cx = q.x + (q.anchor === 'start' ? w / 2 : q.anchor === 'end' ? -w / 2 : 0);
      const first = q.push ? unit(q.push) : pt(0, -1);
      const dirs = [first, pt(-first.y, first.x), pt(first.y, -first.x), mul(first, -1), unit(add(first, pt(-first.y, first.x))), unit(add(first, pt(first.y, -first.x)))];
      let best: { cost: number; box: Box } | undefined;
      for (let step = 0; step <= (q.pin ? 0 : 48) && !(best && best.cost < 1); step += 4) {
        for (let k = 0; k < (step ? dirs.length : 1); k++) {
          const x = clamp(cx + dirs[k].x * step - w / 2, 1, Math.max(1, W - w - 1));
          const y = q.y + dirs[k].y * step - h / 2;
          const box = { x0: x, y0: y, x1: x + w, y1: y + h };
          const cost =
            placed.reduce((s, b) => s + (overlap(box, b) > 1 ? 1000 + overlap(box, b) : 0), 0) +
            this.solids.reduce((s, b) => s + (overlap(box, b) > 1 ? 120 : 0), 0) +
            this.segments.reduce((s, [a, b]) => s + (crosses(a, b, box) ? 25 : 0), 0) +
            step * 1.5 + k * 0.1;
          if (!best || cost < best.cost) best = { cost, box };
        }
      }
      const { box } = best!;
      placed.push(box);
      this.see(pt(box.x0, box.y0), pt(box.x1, box.y1));
      const mx = (box.x0 + box.x1) / 2;
      const my = (box.y0 + box.y1) / 2;
      // Left and right aligned text keeps its edge even when the width estimate is off.
      const align = q.rotate ? 'middle' : (q.anchor ?? 'middle');
      const tx = align === 'start' ? box.x0 + 2 : align === 'end' ? box.x1 - 2 : mx;
      return (
        <g key={`t${i}`} transform={q.rotate ? `rotate(-90 ${r(mx)} ${r(my)})` : undefined}>
          {!q.bare && (
            <rect x={r(mx - (q.rotate ? h : w) / 2)} y={r(my - (q.rotate ? w : h) / 2)} width={r(q.rotate ? h : w)} height={r(q.rotate ? w : h)} rx={2} className="fill-white dark:fill-slate-900" />
          )}
          <text textAnchor={align} fontSize={size} fontWeight={q.bold ? 700 : 400} fill="currentColor">
            {q.lines.map((l, n) => (
              <tspan key={n} x={r(tx)} y={r(my + (n - (q.lines.length - 1) / 2) * lh + size * 0.35)}>{l}</tspan>
            ))}
          </text>
        </g>
      );
    });
    return { nodes };
  }

  /** The finished drawing. The height follows what was drawn. */
  svg(alt: string): React.ReactElement {
    const { nodes } = this.place();
    const top = Number.isFinite(this.top) ? this.top - 6 : 0;
    const height = Number.isFinite(this.bottom) ? this.bottom + 6 - top : W / 2;
    return (
      <svg viewBox={`0 ${r(top)} ${W} ${r(height)}`} width="100%" role="img" aria-label={alt} className="block h-auto w-full">
        {this.patterns.size > 0 && <defs>{[...this.patterns].map((p) => pattern(p, `${this.uid}-${p}`))}</defs>}
        {this.shapes}
        {nodes}
      </svg>
    );
  }
}

function pattern(kind: Pattern, id: string) {
  const s = { stroke: 'currentColor', strokeWidth: 0.9, fill: 'none', opacity: 0.45 };
  const dot = (x: number, y: number, radius = 0.9) => <circle cx={x} cy={y} r={radius} fill="currentColor" opacity={0.5} />;
  const tiles: Record<Pattern, { size: number; body: React.ReactNode }> = {
    sand: { size: 12, body: <>{dot(2, 3)}{dot(8, 8)}{dot(10, 2, 0.6)}{dot(4, 10, 0.6)}</> },
    clay: { size: 14, body: <path d="M1 4h7M8 11h5M1 11h1" {...s} /> },
    gravel: { size: 16, body: <><ellipse cx={5} cy={5} rx={3.2} ry={2.4} {...s} /><ellipse cx={12} cy={12} rx={2.6} ry={2} {...s} />{dot(13, 4)}</> },
    rock: { size: 14, body: <path d="M0 14L14 0M0 0l14 14" {...s} /> },
    fill: { size: 10, body: <path d="M0 10L10 0" {...s} /> },
    concrete: { size: 18, body: <><path d="M3 6l3-3 2 4zM11 14l4-2-1 4z" {...s} />{dot(13, 4)}{dot(5, 13)}</> },
    water: { size: 26, body: <path d="M3 8h8M15 20h8" {...s} /> },
    striped: { size: 6, body: <path d="M0 6L6 0" stroke="currentColor" strokeWidth={1.3} opacity={0.7} /> },
    dots: { size: 7, body: <circle cx={3.5} cy={3.5} r={1.3} fill="currentColor" opacity={0.7} /> },
    cross: { size: 7, body: <path d="M0 7L7 0M0 0l7 7" stroke="currentColor" strokeWidth={1} opacity={0.65} /> },
  };
  const { size, body } = tiles[kind];
  return <pattern key={id} id={id} width={size} height={size} patternUnits="userSpaceOnUse">{body}</pattern>;
}

/**
 * Maps model coordinates (y up) into a box `width` wide and at most `maxHeight` tall, centred on the
 * sheet. Very long or very tall shapes are stretched so the short side stays readable.
 */
export function fit(points: Pt[], width: number, maxHeight: number, { minW = 40, minH = 40, independent = false } = {}) {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  const dx = Math.max(...xs) - x0;
  const dy = Math.max(...ys) - y0;
  let sx = dx ? width / dx : Infinity;
  let sy = dy ? maxHeight / dy : Infinity;
  if (!independent) sx = sy = Math.min(sx, sy);
  if (!Number.isFinite(sx)) sx = 1;
  if (!Number.isFinite(sy)) sy = 1;
  if (dx) sx = Math.max(sx, minW / dx);
  if (dy) sy = Math.max(sy, minH / dy);
  const left = (W - dx * sx) / 2;
  const map = (p: Pt): Pt => pt(left + (p.x - x0) * sx, -(p.y - y0) * sy);
  return { map, sx, sy, left, right: left + dx * sx, top: -dy * sy, bottom: 0 };
}
