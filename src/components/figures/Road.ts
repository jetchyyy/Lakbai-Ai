import React from 'react';
import type { RoadArm, RoadFigure } from '../../types/figure';
import { ROAD_ARMS } from '../../lib/figures';
import { add, mul, pt, Sheet, W, type Pt } from './primitives';

/**
 * A road seen from above, north at the top, traffic keeps right.
 * Every vehicle is drawn in its own frame (nose up) and then turned to its heading, so one
 * set of shapes serves all four arms and the roundabout ring.
 */

const el = React.createElement;
type Vehicle = NonNullable<RoadFigure['vehicles']>[number];
type Kind = Vehicle['kind'];

const CX = W / 2;
const CY = 178;
const ARM_V = 172;
/** Vehicles are drawn this much larger than their base shapes so they read on a phone. */
const VS = 1.3;
const INK = '#0f172a';
const WHITE = '#f8fafc';
const YELLOW = '#facc15';

/** Direction of travel for traffic that comes from each arm (screen coordinates, y down). */
const HEAD: Record<RoadArm, Pt> = { S: pt(0, -1), N: pt(0, 1), W: pt(1, 0), E: pt(-1, 0) };
/** Math angle (degrees, counterclockwise on screen) of each arm. */
const ANGLE: Record<RoadArm, number> = { E: 0, N: 90, W: 180, S: 270 };
const right = (h: Pt): Pt => pt(-h.y, h.x);
const rad = (d: number) => (d * Math.PI) / 180;
const r2 = (v: number) => Math.round(v * 100) / 100;
const xy = (p: Pt) => `${r2(p.x)} ${r2(p.y)}`;
/** Point of the ring at angle `deg` and radius `r`. */
const ringPt = (O: Pt, r: number, deg: number): Pt => pt(O.x + r * Math.cos(rad(deg)), O.y - r * Math.sin(rad(deg)));

/** Width and length in drawing units. */
const SIZE: Record<Kind, { w: number; l: number }> = {
  car: { w: 16, l: 30 },
  motorcycle: { w: 7, l: 22 },
  jeepney: { w: 18, l: 40 },
  bus: { w: 20, l: 56 },
  truck: { w: 19, l: 50 },
  bicycle: { w: 5, l: 20 },
  ambulance: { w: 18, l: 38 },
  'fire-truck': { w: 19, l: 52 },
  police: { w: 16, l: 30 },
};

const COLOR: Record<Kind, string> = {
  car: '#2563eb',
  motorcycle: '#ea580c',
  jeepney: '#7c3aed',
  bus: '#16a34a',
  truck: '#b45309',
  bicycle: '#0891b2',
  ambulance: '#f1f5f9',
  'fire-truck': '#dc2626',
  police: '#1e3a8a',
};

const dark = (extra: Record<string, unknown> = {}) => ({ fill: INK, opacity: 0.78, ...extra });

/** Shape of one vehicle, nose up, centred on (0, 0). */
function body(kind: Kind): React.ReactElement {
  const { w, l } = SIZE[kind];
  const hw = w / 2;
  const hl = l / 2;
  const fill = COLOR[kind];
  const out = { stroke: INK, strokeWidth: 1.1, strokeLinejoin: 'round' as const, paintOrder: 'stroke' };
  const lamp = (x: number, y: number, c = '#fde68a') => el('rect', { key: `l${x}${y}`, x: x - 1.6, y, width: 3.2, height: 1.6, fill: c });
  const mirrors = [-1, 1].map((s) => el('rect', { key: `m${s}`, x: s * (hw + 1.4) - 1.1, y: -hl * 0.3, width: 2.2, height: 3, rx: 0.8, fill: INK }));
  switch (kind) {
    case 'car':
    case 'police': {
      const police = kind === 'police';
      return el('g', null,
        ...mirrors,
        el('rect', { x: -hw, y: -hl, width: w, height: l, rx: 5, fill, ...out }),
        police && el('rect', { x: -hw + 0.6, y: -hl * 0.02, width: w - 1.2, height: l * 0.16, fill: WHITE, opacity: 0.9 }),
        el('path', { d: `M${-hw * 0.74} ${-hl * 0.08}L${hw * 0.74} ${-hl * 0.08}L${hw * 0.6} ${-hl * 0.5}L${-hw * 0.6} ${-hl * 0.5}Z`, ...dark() }),
        el('path', { d: `M${-hw * 0.7} ${hl * 0.5}L${hw * 0.7} ${hl * 0.5}L${hw * 0.76} ${hl * 0.74}L${-hw * 0.76} ${hl * 0.74}Z`, ...dark() }),
        police && el('rect', { x: -hw * 0.7, y: hl * 0.16, width: hw * 0.7, height: 3, fill: '#ef4444' }),
        police && el('rect', { x: 0, y: hl * 0.16, width: hw * 0.7, height: 3, fill: '#38bdf8' }),
        lamp(-hw * 0.6, -hl + 1), lamp(hw * 0.6, -hl + 1),
      );
    }
    case 'jeepney':
      return el('g', null,
        ...mirrors,
        el('path', { d: `M${-hw * 0.78} ${-hl}L${hw * 0.78} ${-hl}L${hw * 0.78} ${-hl * 0.42}L${hw} ${-hl * 0.42}L${hw} ${hl}L${-hw} ${hl}L${-hw} ${-hl * 0.42}L${-hw * 0.78} ${-hl * 0.42}Z`, fill, ...out }),
        el('rect', { x: -hw * 0.6, y: -hl * 0.4, width: w * 0.6, height: l * 0.1, ...dark() }),
        el('rect', { x: -hw * 0.18, y: -hl * 0.22, width: w * 0.18, height: l * 0.58, fill: '#fde047', opacity: 0.9 }),
        el('rect', { x: -hw * 0.7, y: -hl * 0.22, width: 2, height: l * 0.58, fill: WHITE, opacity: 0.55 }),
        el('rect', { x: hw * 0.7 - 2, y: -hl * 0.22, width: 2, height: l * 0.58, fill: WHITE, opacity: 0.55 }),
        lamp(-hw * 0.5, -hl + 1), lamp(hw * 0.5, -hl + 1),
      );
    case 'bus': {
      const windows = Array.from({ length: 7 }, (_, i) => {
        const y = -hl * 0.62 + i * (l * 0.1);
        return [el('rect', { key: `a${i}`, x: -hw + 2, y, width: 4, height: l * 0.065, rx: 1, ...dark() }), el('rect', { key: `b${i}`, x: hw - 6, y, width: 4, height: l * 0.065, rx: 1, ...dark() })];
      });
      return el('g', null,
        ...mirrors,
        el('rect', { x: -hw, y: -hl, width: w, height: l, rx: 4, fill, ...out }),
        el('rect', { x: -hw * 0.78, y: -hl + 2.5, width: w * 0.78, height: l * 0.08, rx: 1.5, ...dark() }),
        ...windows.flat(),
        el('rect', { x: -2.5, y: -hl * 0.3, width: 5, height: 9, rx: 1, fill: WHITE, opacity: 0.45 }),
        lamp(-hw * 0.6, -hl + 0.8), lamp(hw * 0.6, -hl + 0.8),
      );
    }
    case 'truck': {
      const cab = l * 0.3;
      return el('g', null,
        ...mirrors,
        el('rect', { x: -hw * 0.95, y: -hl, width: w * 0.95, height: cab, rx: 3.5, fill: '#475569', ...out }),
        el('rect', { x: -hw * 0.95 + 2, y: -hl + 3, width: w * 0.95 - 4, height: cab * 0.4, rx: 1, ...dark() }),
        el('rect', { x: -hw, y: -hl + cab + 2, width: w, height: l - cab - 2, rx: 2, fill, ...out }),
        ...[0.3, 0.52, 0.74].map((f) => el('line', { key: f, x1: -hw + 2, x2: hw - 2, y1: -hl + cab + 2 + (l - cab) * f, y2: -hl + cab + 2 + (l - cab) * f, stroke: INK, strokeWidth: 0.9, opacity: 0.45 })),
        lamp(-hw * 0.55, -hl + 0.8), lamp(hw * 0.35, -hl + 0.8),
      );
    }
    case 'ambulance':
      return el('g', null,
        ...mirrors,
        el('rect', { x: -hw, y: -hl, width: w, height: l, rx: 4.5, fill, ...out }),
        el('path', { d: `M${-hw * 0.74} ${-hl * 0.52}L${hw * 0.74} ${-hl * 0.52}L${hw * 0.62} ${-hl * 0.8}L${-hw * 0.62} ${-hl * 0.8}Z`, ...dark() }),
        el('rect', { x: -4.2, y: -1.2, width: 8.4, height: 2.6, fill: '#dc2626' }),
        el('rect', { x: -1.3, y: -4.2, width: 2.6, height: 8.4, fill: '#dc2626' }),
        el('rect', { x: -hw + 1, y: -hl * 0.42, width: w - 2, height: 2.6, fill: '#ef4444' }),
        el('rect', { x: -hw + 1, y: hl * 0.5, width: w - 2, height: 2.4, fill: '#ef4444', opacity: 0.8 }),
        lamp(-hw * 0.6, -hl + 1), lamp(hw * 0.6, -hl + 1),
      );
    case 'fire-truck': {
      const cab = l * 0.26;
      const rungs = Array.from({ length: 8 }, (_, i) => el('line', { key: i, x1: -3.2, x2: 3.2, y1: -hl + cab + 6 + i * 4.2, y2: -hl + cab + 6 + i * 4.2, stroke: WHITE, strokeWidth: 0.9 }));
      return el('g', null,
        ...mirrors,
        el('rect', { x: -hw, y: -hl, width: w, height: l, rx: 4, fill, ...out }),
        el('path', { d: `M${-hw * 0.74} ${-hl + 2.5}L${hw * 0.74} ${-hl + 2.5}L${hw * 0.74} ${-hl + cab * 0.62}L${-hw * 0.74} ${-hl + cab * 0.62}Z`, ...dark() }),
        el('line', { x1: -3.2, x2: -3.2, y1: -hl + cab + 3, y2: hl - 3, stroke: WHITE, strokeWidth: 1.2 }),
        el('line', { x1: 3.2, x2: 3.2, y1: -hl + cab + 3, y2: hl - 3, stroke: WHITE, strokeWidth: 1.2 }),
        ...rungs,
        el('rect', { x: -hw + 1, y: -hl + cab - 1, width: w - 2, height: 2, fill: '#fde047' }),
        lamp(-hw * 0.6, -hl + 0.8), lamp(hw * 0.6, -hl + 0.8),
      );
    }
    case 'motorcycle':
      return el('g', null,
        el('rect', { x: -2, y: -hl, width: 4, height: 7, rx: 1.8, fill: INK }),
        el('rect', { x: -2, y: hl - 7, width: 4, height: 7, rx: 1.8, fill: INK }),
        el('rect', { x: -hw, y: -hl * 0.42, width: w, height: l * 0.8, rx: 3, fill, ...out }),
        el('line', { x1: -8.5, x2: 8.5, y1: -hl * 0.48, y2: -hl * 0.48, stroke: INK, strokeWidth: 1.8, strokeLinecap: 'round' }),
        el('ellipse', { cx: 0, cy: hl * 0.05, rx: 5.6, ry: 3, fill: '#334155', stroke: INK, strokeWidth: 0.9 }),
        el('circle', { cx: 0, cy: hl * 0.02, r: 3.3, fill: '#fbbf24', stroke: INK, strokeWidth: 0.9 }),
      );
    case 'bicycle':
      return el('g', null,
        el('ellipse', { cx: 0, cy: -hl * 0.55, rx: 1.7, ry: 6, fill: '#1f2937' }),
        el('ellipse', { cx: 0, cy: hl * 0.55, rx: 1.7, ry: 6, fill: '#1f2937' }),
        el('line', { x1: 0, x2: 0, y1: -hl * 0.55, y2: hl * 0.55, stroke: fill, strokeWidth: 2, strokeLinecap: 'round' }),
        el('line', { x1: -7, x2: 7, y1: -hl * 0.4, y2: -hl * 0.4, stroke: INK, strokeWidth: 1.6, strokeLinecap: 'round' }),
        el('ellipse', { cx: 0, cy: 0, rx: 5.2, ry: 2.8, fill: '#334155', stroke: INK, strokeWidth: 0.9 }),
        el('circle', { cx: 0, cy: -0.5, r: 3, fill: '#fbbf24', stroke: INK, strokeWidth: 0.9 }),
      );
  }
}

const rotateTo = (h: Pt) => (Math.atan2(h.x, -h.y) * 180) / Math.PI;

/** Arrow along a path of points, with a pale halo so it reads on dark and light road. */
function arrow(s: Sheet, pts: Pt[], color: string) {
  if (pts.length < 2) return;
  const d = `M${pts.map(xy).join('L')}`;
  const tip = pts[pts.length - 1];
  let prev = pts[pts.length - 2];
  for (let i = pts.length - 2; i >= 0 && Math.hypot(tip.x - prev.x, tip.y - prev.y) < 2; i--) prev = pts[i];
  const dir = pt(tip.x - prev.x, tip.y - prev.y);
  const m = Math.hypot(dir.x, dir.y) || 1;
  const u = pt(dir.x / m, dir.y / m);
  const n = pt(-u.y, u.x);
  const head = `${xy(add(tip, mul(u, 5)))},${xy(add(add(tip, mul(u, -6)), mul(n, 6)))},${xy(add(add(tip, mul(u, -6)), mul(n, -6)))}`.replace(/,/g, 'L');
  const headD = `M${head}Z`;
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  s.raw(
    el('g', null,
      el('path', { d, fill: 'none', stroke: WHITE, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      el('path', { d: headD, fill: WHITE, stroke: WHITE, strokeWidth: 3, strokeLinejoin: 'round' }),
      el('path', { d, fill: 'none', stroke: color, strokeWidth: 2.8, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      el('path', { d: headD, fill: color, stroke: color, strokeWidth: 0.8, strokeLinejoin: 'round' }),
    ),
    Math.min(...xs) - 8, Math.min(...ys) - 8, Math.max(...xs) + 8, Math.max(...ys) + 8,
  );
}

const sample = (f: (t: number) => Pt, n = 16) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const bez2 = (a: Pt, c: Pt, b: Pt) => (t: number) => pt((1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t * t * b.y);
const bez3 = (a: Pt, c1: Pt, c2: Pt, b: Pt) => (t: number) => {
  const k = 1 - t;
  return pt(k ** 3 * a.x + 3 * k * k * t * c1.x + 3 * k * t * t * c2.x + t ** 3 * b.x, k ** 3 * a.y + 3 * k * k * t * c1.y + 3 * k * t * t * c2.y + t ** 3 * b.y);
};

/** Octagonal STOP sign, faces the viewer. */
function stopSign(s: Sheet, c: Pt) {
  const r = 14;
  const pts = Array.from({ length: 8 }, (_, i) => `${xy(pt(c.x + r * Math.cos(rad(22.5 + i * 45)), c.y + r * Math.sin(rad(22.5 + i * 45))))}`);
  s.raw(
    el('g', null,
      el('path', { d: `M${pts.join('L')}Z`, fill: '#dc2626', stroke: WHITE, strokeWidth: 1.6, strokeLinejoin: 'round' }),
      el('text', { x: c.x, y: c.y + 3.1, textAnchor: 'middle', fontSize: 9, fontWeight: 800, fill: WHITE }, 'STOP'),
    ),
    c.x - r, c.y - r, c.x + r, c.y + r,
  );
}

/** Inverted triangle GIVE WAY sign. */
function giveWaySign(s: Sheet, c: Pt) {
  const r = 15;
  const tri = `M${xy(pt(c.x - r, c.y - r * 0.8))}L${xy(pt(c.x + r, c.y - r * 0.8))}L${xy(pt(c.x, c.y + r * 0.95))}Z`;
  const k = 0.5;
  const inner = `M${xy(pt(c.x - r * k * 1.25, c.y - r * 0.8 * k * 1.15))}L${xy(pt(c.x + r * k * 1.25, c.y - r * 0.8 * k * 1.15))}L${xy(pt(c.x, c.y + r * 0.95 * k * 0.9))}Z`;
  s.raw(
    el('g', null,
      el('path', { d: tri, fill: '#dc2626', stroke: '#dc2626', strokeWidth: 1.5, strokeLinejoin: 'round' }),
      el('path', { d: inner, fill: WHITE }),
    ),
    c.x - r, c.y - r, c.x + r, c.y + r,
  );
}

/** Traffic light with one lamp on, faces the viewer. */
export function lightHead(color: 'red' | 'yellow' | 'green', c: Pt, scale = 1) {
  const on = { red: '#ef4444', yellow: '#fbbf24', green: '#22c55e' };
  const lamps = (['red', 'yellow', 'green'] as const).map((k, i) =>
    el('circle', { key: k, cx: c.x, cy: c.y + (i - 1) * 12 * scale, r: 4.6 * scale, fill: k === color ? on[k] : '#374151', stroke: k === color ? WHITE : '#4b5563', strokeWidth: k === color ? 1 : 0.6 }),
  );
  return el('g', null,
    el('rect', { x: c.x - 8 * scale, y: c.y - 20 * scale, width: 16 * scale, height: 40 * scale, rx: 4 * scale, fill: '#111827', stroke: WHITE, strokeWidth: 0.9 }),
    ...lamps,
  );
}

export function drawRoad(s: Sheet, f: RoadFigure) {
  const lanes = f.lanes ?? 1;
  const lw = lanes === 2 ? 31 : 38;
  const hw = lanes * lw;
  const round = f.layout === 'roundabout';
  const ri = 32;
  const ro = ri + 40 + (lanes - 1) * 8;
  const edge = round ? ro : f.layout === 'straight' ? 0 : hw;
  const arms = ROAD_ARMS[f.layout];
  const O = pt(CX, CY);
  const armLen = (a: RoadArm) => (a === 'N' || a === 'S' ? ARM_V : W / 2);
  const along = (a: RoadArm, d: number, side = 0): Pt => add(add(O, mul(HEAD[a], -d)), mul(right(HEAD[a]), side));

  // Ground and asphalt.
  const road = 'fill-slate-500 dark:fill-slate-600';
  const rects: React.ReactElement[] = [];
  const rect = (a: RoadArm) => {
    const p0 = along(a, -1, -hw);
    const p1 = along(a, armLen(a), hw);
    const x = Math.min(p0.x, p1.x);
    const y = Math.min(p0.y, p1.y);
    rects.push(el('rect', { key: a, x, y, width: Math.abs(p1.x - p0.x), height: Math.abs(p1.y - p0.y), className: road }));
  };
  arms.forEach(rect);
  if (f.layout === 'cross' || f.layout === 'tee') rects.push(el('rect', { key: 'box', x: CX - hw, y: CY - hw, width: 2 * hw, height: 2 * hw, className: road }));
  const top = arms.includes('N') ? CY - ARM_V : CY - hw - 22;
  s.raw(el('g', null, ...rects, round && el('circle', { cx: CX, cy: CY, r: ro, className: road })), 0, top, W, CY + ARM_V);

  // Edge lines along each arm.
  for (const a of arms) for (const sd of [-hw + 0.8, hw - 0.8]) s.line(along(a, edge, sd), along(a, armLen(a), sd), { w: 1.3, className: 'text-white opacity-80', avoid: false });
  if (f.layout === 'tee') {
    // The far side of a tee has a continuous edge.
    s.line(pt(0, CY - hw + 0.8), pt(W, CY - hw + 0.8), { w: 1.3, className: 'text-white opacity-80', avoid: false });
  }

  // Center lines.
  const center = f.center ?? 'broken-white';
  const colorOf = center.includes('yellow') ? 'text-yellow-400' : 'text-white';
  const dash = '11 9';
  const throughArms = arms;
  for (const a of throughArms) {
    const a0 = along(a, edge, 0);
    const a1 = along(a, armLen(a), 0);
    const off = (v: number): Pt => {
      // Positive offsets lie on the "northbound / eastbound" side of the road.
      const dirNE = a === 'N' || a === 'S' ? pt(1, 0) : pt(0, 1);
      return mul(dirNE, v);
    };
    const seg = (v: number, d?: string) => s.line(add(a0, off(v)), add(a1, off(v)), { w: 2, dash: d, className: colorOf, avoid: false });
    if (center === 'broken-white' || center === 'broken-yellow') seg(0, dash);
    else if (center === 'solid-white' || center === 'solid-yellow') seg(0);
    else if (center === 'double-yellow') {
      seg(-2.2);
      seg(2.2);
    } else {
      seg(2.2);
      seg(-2.2, '9 8');
    }
  }

  // Lane lines when each direction has two lanes.
  if (lanes === 2) {
    for (const a of arms) for (const sd of [-lw, lw]) s.line(along(a, edge, sd), along(a, armLen(a), sd), { w: 1.4, dash: '9 9', className: 'text-white opacity-90', avoid: false });
  }

  // Roundabout island, ring direction arrows.
  if (round) {
    const rm = (ri + ro) / 2;
    s.raw(
      el('g', null,
        el('circle', { cx: CX, cy: CY, r: ri, className: 'fill-emerald-700 dark:fill-emerald-900', stroke: WHITE, strokeWidth: 1.6 }),
        el('circle', { cx: CX, cy: CY, r: ro - 1, fill: 'none', stroke: WHITE, strokeWidth: 1, opacity: 0.55, strokeDasharray: '2 5' }),
        ...[45, 135, 225, 315].map((deg) => {
          const c = ringPt(O, rm, deg);
          const t = pt(-Math.sin(rad(deg)), -Math.cos(rad(deg)));
          const n = pt(-t.y, t.x);
          const tip = add(c, mul(t, 7));
          const a = add(add(c, mul(t, -5)), mul(n, 6));
          const b = add(add(c, mul(t, -5)), mul(n, -6));
          return el('path', { key: deg, d: `M${xy(tip)}L${xy(a)}L${xy(c)}L${xy(b)}Z`, fill: WHITE, opacity: 0.85 });
        }),
      ),
      CX - ro, CY - ro, CX + ro, CY + ro,
    );
  }

  // Crosswalks, stop lines and give-way lines.
  const cw = new Set(f.crosswalks ?? []);
  const stopDist = (a: RoadArm) => edge + (cw.has(a) ? 22 : 7);
  for (const a of cw) {
    const stripes: Pt[][] = [];
    for (let v = -hw + 3; v + 4 <= hw - 2; v += 8) {
      stripes.push([along(a, edge + 3, v), along(a, edge + 3, v + 4.5), along(a, edge + 17, v + 4.5), along(a, edge + 17, v)]);
    }
    for (const q of stripes) s.poly(q, { w: 0, fill: 'currentColor', className: 'text-white opacity-95', avoid: false });
  }
  for (const c of f.controls ?? []) {
    const d = stopDist(c.arm);
    if (c.kind === 'give-way') s.line(along(c.arm, d, 1), along(c.arm, d, hw - 1), { w: 3, dash: '6 4', className: 'text-white', avoid: false });
    else s.line(along(c.arm, d, 1), along(c.arm, d, hw - 1), { w: 4, className: 'text-white', avoid: false });
  }

  // Yellow box with an X.
  if (f.yellowBox) {
    s.raw(
      el('g', { fill: 'none', stroke: YELLOW, strokeWidth: 2, strokeLinecap: 'round' },
        el('rect', { x: CX - hw + 3, y: CY - hw + 3, width: 2 * hw - 6, height: 2 * hw - 6 }),
        el('line', { x1: CX - hw + 3, y1: CY - hw + 3, x2: CX + hw - 3, y2: CY + hw - 3 }),
        el('line', { x1: CX + hw - 3, y1: CY - hw + 3, x2: CX - hw + 3, y2: CY + hw - 3 }),
      ),
      CX - hw, CY - hw, CX + hw, CY + hw,
    );
  }

  // Signs and lights on the right-hand side of the arm they control.
  for (const c of f.controls ?? []) {
    const d = stopDist(c.arm) + 14;
    if (c.kind === 'stop') stopSign(s, along(c.arm, d, hw + 19));
    else if (c.kind === 'give-way') giveWaySign(s, along(c.arm, d, hw + 19));
    else {
      const p = along(c.arm, d, hw + 18);
      s.raw(lightHead(c.kind, p, 1.3), p.x - 12, p.y - 27, p.x + 12, p.y + 27);
    }
  }

  // Pedestrian on a crosswalk.
  if (f.pedestrian) {
    const p = along(f.pedestrian, edge + 10, hw * 0.28);
    const h = HEAD[f.pedestrian];
    s.raw(
      el('g', { transform: `translate(${xy(p)}) rotate(${r2(rotateTo(h))}) scale(1.4)` },
        el('ellipse', { cx: 0, cy: 0, rx: 3.6, ry: 7, fill: '#f97316', stroke: INK, strokeWidth: 1 }),
        el('circle', { cx: 0, cy: 0, r: 3.4, fill: '#fcd9b6', stroke: INK, strokeWidth: 0.9 }),
      ),
      p.x - 8, p.y - 8, p.x + 8, p.y + 8,
    );
  }

  // Vehicles, in the order given: a vehicle listed later waits behind an earlier one in the same lane.
  const queue = new Map<string, number>();
  const bodies: (() => void)[] = [];
  const straight = f.layout === 'straight';
  // `inside`: in the junction, or farther ahead on a straight road.
  const insideFront = straight ? -84 : hw * 0.45;
  const laneOf = (v: Vehicle) => `${v.from}${Math.min(v.lane ?? 1, lanes)}${v.move === 'parked' ? 'p' : ''}`;
  // Where the last vehicle ahead ends in each lane, so the ones behind it never overlap it.
  const insideRear = new Map<string, number>();
  for (const v of f.vehicles ?? []) {
    if (v.at === 'inside' && !round) insideRear.set(laneOf(v), (insideRear.get(laneOf(v)) ?? insideFront) + SIZE[v.kind].l * VS + 6);
  }
  const rm = (ri + ro) / 2;
  for (const v of f.vehicles ?? []) {
    const base = SIZE[v.kind];
    const w = base.w * VS;
    const l = base.l * VS;
    const lane = Math.min(v.lane ?? 1, lanes);
    const p = (lane - 0.5) * lw;
    const inside = v.at === 'inside';
    const parked = v.move === 'parked';
    let h = HEAD[v.from];
    let c: Pt;
    let front: Pt;
    if (inside && round) {
      const deg = ANGLE[v.from] + 28;
      c = ringPt(O, rm, deg);
      h = pt(-Math.sin(rad(deg)), -Math.cos(rad(deg)));
      front = add(c, mul(h, l / 2));
    } else {
      const key = `${laneOf(v)}${inside ? 'i' : 'a'}`;
      // A motorcycle's or bicycle's letter sits behind it.
      const gap = v.kind === 'motorcycle' || v.kind === 'bicycle' ? 22 : 6;
      // Parked on a crosswalk: `parked` and `inside` on an arm that has one.
      const onCrosswalk = parked && inside && cw.has(v.from);
      const first = onCrosswalk ? edge + 10 - l / 2 : inside ? insideFront : Math.max(stopDist(v.from) + 6 + (parked ? 28 : 0), insideRear.get(laneOf(v)) ?? -Infinity);
      const frontDist = queue.get(key) ?? first;
      const dist = frontDist + l / 2;
      queue.set(key, frontDist + l + gap);
      // Parked at the edge of the road, or in lane 1 beside a parked vehicle (double parking).
      const side = parked && !(lanes === 2 && v.lane === 1) ? hw - w / 2 + 1 : p;
      c = along(v.from, dist, side);
      front = add(c, mul(h, l / 2));
    }

    // Arrow for the planned move.
    const color = COLOR[v.kind] === '#f1f5f9' ? '#dc2626' : COLOR[v.kind];
    if (v.move && !parked) {
      const arm = v.from;
      const hv = HEAD[arm];
      const rt = right(hv);
      const fwd = (d: number, side: number) => add(add(O, mul(hv, d)), mul(rt, side));
      let path: Pt[] = [];
      if (round) {
        const turn = { right: 90, straight: 180, left: 270, 'u-turn': 360, overtake: 0, parked: 0 }[v.move];
        if (turn) {
          const start = ANGLE[arm] + (inside ? 28 : 8);
          const end = ANGLE[arm] + turn - 8;
          const arc: Pt[] = [];
          for (let a = start; a <= end; a += 6) arc.push(ringPt(O, rm, a));
          arc.push(ringPt(O, rm, end));
          const outDir = ringPt(O, ro + 20, ANGLE[arm] + turn - 7);
          path = [front, ...(inside ? [] : [ringPt(O, rm, ANGLE[arm] + 8)]), ...arc, outDir];
        }
      } else if (v.move === 'straight') {
        path = [front, straight ? add(front, mul(hv, 46)) : fwd(hw + 16, p)];
      } else if (v.move === 'right') {
        path = sample(bez2(front, add(add(O, mul(rt, p)), mul(hv, -p)), add(add(O, mul(rt, hw + 14)), mul(hv, -p))), 14);
      } else if (v.move === 'left') {
        path = sample(bez2(front, add(add(O, mul(rt, p)), mul(hv, p)), add(add(O, mul(rt, -(hw + 14))), mul(hv, p))), 14);
      } else if (v.move === 'u-turn') {
        const out = add(add(O, mul(rt, -p)), mul(hv, -(Math.hypot(front.x - O.x, front.y - O.y) - 4)));
        const reach = (Math.hypot(front.x - O.x, front.y - O.y) + 6) * (4 / 3);
        path = sample(bez3(front, add(front, mul(hv, reach)), add(out, mul(hv, reach)), out), 20);
      } else if (v.move === 'overtake') {
        const end = add(add(front, mul(hv, 74)), mul(rt, -(p + lw * 0.5)));
        path = sample(bez3(front, add(front, mul(hv, 38)), add(end, mul(hv, -38)), end), 16);
      }
      arrow(s, path, color);
    }

    const small = v.kind === 'motorcycle' || v.kind === 'bicycle';
    const badge = small ? add(c, mul(h, -(l / 2 + 10))) : c;
    const ext = Math.max(w, l) / 2 + 12;
    // Drawn after every arrow, so an arrow never covers a vehicle's letter.
    const at = c;
    bodies.push(() => s.raw(
      el('g', null,
        el('g', { transform: `translate(${xy(at)}) rotate(${r2(rotateTo(h))}) scale(${VS})` }, body(v.kind)),
        el('circle', { cx: r2(badge.x), cy: r2(badge.y), r: 8.5, fill: WHITE, stroke: INK, strokeWidth: 1.2 }),
        el('text', { x: r2(badge.x), y: r2(badge.y + 4.6), textAnchor: 'middle', fontSize: 13, fontWeight: 800, fill: INK }, v.label),
      ),
      at.x - ext, at.y - ext, at.x + ext, at.y + ext,
    ));
  }
  bodies.forEach((draw) => draw());
}

