import React from 'react';
import type { ForensicFigure, RidgeDetail } from '../../types/figure';
import { pt, r, Sheet, W, type Pt } from './primitives';
import { POLES, PRINT, printRidges } from './ridges';

const el = React.createElement;
const path = (points: Pt[]) => `M${points.map((p) => `${r(p.x)} ${r(p.y)}`).join('L')}`;
const RED = 'text-red-600 dark:text-red-400';

/** Draws fingerprints, ridge details, ammunition, a rifled barrel, a fired bullet or a polygraph chart. Shows givens only. */
export function drawForensic(s: Sheet, f: ForensicFigure) {
  const shown = f.shown;
  switch (shown.kind) {
    case 'fingerprint': return fingerprint(s, shown);
    case 'ridges': return ridgeDetails(s, shown.details);
    case 'cartridge': return cartridge(s, shown);
    case 'barrel': return barrel(s, shown);
    case 'bullet': return bullet(s, shown);
    case 'polygraph': return polygraph(s, shown);
  }
}
type Shown<K> = Extract<ForensicFigure['shown'], { kind: K }>;

/** A letter in a circle, on top of the drawing. */
function badge(s: Sheet, at: Pt, letter: string) {
  s.raw(
    el('g', null,
      el('circle', { cx: r(at.x), cy: r(at.y), r: 10, className: 'fill-white dark:fill-slate-900', stroke: 'currentColor', strokeWidth: 1.4 }),
      el('text', { x: r(at.x), y: r(at.y + 4.2), textAnchor: 'middle', fontSize: 12, fontWeight: 700, fill: 'currentColor' }, letter),
    ),
    at.x - 10, at.y - 10, at.x + 10, at.y + 10,
  );
}

/** A letter outside the part, joined to it by a line that ends in a dot. */
function callout(s: Sheet, part: Pt, at: Pt, letter: string) {
  s.line(part, at, { w: 1.2, className: RED });
  s.circle(part, 2.6, { w: 0, fill: 'currentColor', className: RED });
  badge(s, at, letter);
}

function fingerprint(s: Sheet, { pattern, opens, marks }: Shown<'fingerprint'>) {
  // Patterns are stored opening to the left; mirror the drawing (not the letters) for the other side.
  const flip = opens === 'right' ? -1 : 1;
  const c = pt(W / 2, PRINT.ry + 6);
  const at = (p: Pt) => pt(c.x + p.x * flip, c.y + p.y);
  s.raw(
    el('g', { fill: 'none', stroke: 'currentColor', strokeWidth: 3.9, strokeLinecap: 'round', strokeLinejoin: 'round' }, ...printRidges(pattern).map((line, i) => el('path', { key: i, d: path(line.map(at)) }))),
    c.x - PRINT.rx, c.y - PRINT.ry, c.x + PRINT.rx, c.y + PRINT.ry,
  );
  const { cores, deltas } = POLES[pattern];
  for (const m of marks ?? []) {
    const p = at((m.at === 'core' ? cores : deltas)[m.n === 2 ? 1 : 0]);
    s.circle(p, 11, { w: 2.2, className: RED });
    const side = p.x < c.x ? -1 : 1;
    const edge = pt(c.x + side * (PRINT.rx + 34), p.y + (m.at === 'core' ? -14 : 14));
    s.line(pt(p.x + side * 11, p.y), edge, { w: 1.4, className: RED });
    badge(s, edge, m.label);
  }
}

/** One panel per detail: parallel ridges with a single feature in the middle, circled and lettered. */
function ridgeDetails(s: Sheet, details: { detail: RidgeDetail; label: string }[]) {
  const gap = 6;
  const perRow = details.length;
  const w = Math.min(82, (W - 2 - (perRow - 1) * gap) / perRow);
  const left = (W - perRow * w - (perRow - 1) * gap) / 2;
  details.forEach(({ detail, label }, i) => {
    const x0 = left + i * (w + gap);
    const y0 = 6;
    const cx = x0 + w / 2;
    const cy = y0 + 46;
    const g = 11;
    const x1 = x0 + 6;
    const x2 = x0 + w - 6;
    const d: string[] = [];
    // A wide feature pushes the ridges beside it outward, as skin does.
    const wide = detail === 'enclosure' || detail === 'bifurcation' || detail === 'spur' || detail === 'bridge';
    for (const k of [-3, -2, 2, 3]) d.push(`M${x1} ${cy + k * g}H${x2}`);
    const near = (k: number) => {
      const y = cy + k * g;
      if (!wide) return `M${x1} ${y}H${x2}`;
      const out = k * 4;
      return detail === 'enclosure' ? `M${x1} ${y}Q${cx} ${y + out * 1.6} ${x2} ${y}` : `M${x1} ${y}C${cx - 8} ${y} ${cx} ${y + out} ${x2} ${y + out}`;
    };
    d.push(near(-1), near(1));
    if (detail === 'ending') d.push(`M${x1} ${cy}H${cx}`);
    if (detail === 'short-ridge') d.push(`M${cx - 10} ${cy}H${cx + 10}`);
    if (detail === 'bifurcation') d.push(`M${x1} ${cy}H${cx - 8}`, `M${cx - 8} ${cy}C${cx} ${cy} ${cx + 4} ${cy - 5} ${x2} ${cy - 5.5}`, `M${cx - 8} ${cy}C${cx} ${cy} ${cx + 4} ${cy + 5} ${x2} ${cy + 5.5}`);
    if (detail === 'enclosure') d.push(`M${x1} ${cy}H${cx - 15}C${cx - 7} ${cy - 11} ${cx + 7} ${cy - 11} ${cx + 15} ${cy}H${x2}`, `M${cx - 15} ${cy}C${cx - 7} ${cy + 11} ${cx + 7} ${cy + 11} ${cx + 15} ${cy}`);
    if (detail === 'spur') d.push(`M${x1} ${cy - 2}H${x2}`, `M${cx - 9} ${cy - 2}Q${cx - 2} ${cy + 6} ${cx + 9} ${cy + 6.5}`);
    if (detail === 'bridge') d.push(`M${x1} ${cy - 5.5}H${x2}`, `M${x1} ${cy + 6}H${x2}`, `M${cx - 7} ${cy - 5.5}L${cx + 7} ${cy + 6}`);
    s.raw(
      el('g', null,
        el('rect', { x: x0, y: y0, width: w, height: 92, rx: 8, fill: 'none', stroke: 'currentColor', strokeWidth: 0.8, opacity: 0.35 }),
        el('g', { fill: 'none', stroke: 'currentColor', strokeWidth: 4.6, strokeLinecap: 'round' }, ...d.map((p, k) => el('path', { key: k, d: p }))),
        detail === 'dot' ? el('circle', { cx, cy, r: 3.2, fill: 'currentColor' }) : null,
        el('circle', { cx, cy, r: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, className: RED }),
      ),
      x0, y0, x0 + w, y0 + 92,
    );
    badge(s, pt(cx, y0 + 105), label);
  });
}

const METAL = { brass: '#d6a840', copper: '#b8693c', steel: '#94a3b8', powder: '#475569', primer: '#cbd5e1', ink: '#0f172a' };

/** A centerfire cartridge cut open along its length, bullet to the right. */
function cartridge(s: Sheet, { rim, marks }: Shown<'cartridge'>) {
  const y = 84; // axis
  const h = 30; // half-height of the case
  const x0 = 62;
  const mouth = 214;
  const rimH = rim === 'rimmed' ? h + 8 : h;
  const wall = 5;
  const ink = { stroke: METAL.ink, strokeWidth: 1.3, strokeLinejoin: 'round' as const };
  // Case: rim, extractor groove (rimless only), body with a hollow inside.
  const groove = rim === 'rimless' ? `L${x0 + 9} ${y - h}L${x0 + 12} ${y - h + 7}H${x0 + 19}L${x0 + 23} ${y - h}` : `H${x0 + 8}V${y - h}`;
  const grooveBack = rim === 'rimless' ? `L${x0 + 23} ${y + h}L${x0 + 19} ${y + h - 7}H${x0 + 12}L${x0 + 9} ${y + h}` : `H${x0 + 8}V${y + rimH}`;
  const shell = `M${x0} ${y - rimH}${groove}H${mouth}V${y + h}${grooveBack}H${x0}Z`;
  const hollow = `M${x0 + 30} ${y - h + wall}H${mouth}V${y + h - wall}H${x0 + 30}Z`;
  const grains: React.ReactNode[] = [];
  for (let i = 0; i < 11; i++) for (let j = 0; j < 7; j++) grains.push(el('circle', { key: `${i}-${j}`, cx: x0 + 36 + i * 7.4 + (j % 2) * 3.4, cy: y - 21 + j * 7, r: 2.1, fill: METAL.powder }));
  s.raw(
    el('g', null,
      el('path', { d: `M${mouth - 34} ${y - h + wall}H${mouth + 8}C${mouth + 44} ${y - h + wall} ${mouth + 74} ${y - 12} ${mouth + 78} ${y}C${mouth + 74} ${y + 12} ${mouth + 44} ${y + h - wall} ${mouth + 8} ${y + h - wall}H${mouth - 34}Z`, fill: METAL.copper, ...ink }),
      el('path', { d: `${shell}${hollow}`, fill: METAL.brass, fillRule: 'evenodd', ...ink }),
      el('path', { d: `M${mouth - 34} ${y - h + wall}V${y + h - wall}`, ...ink }),
      ...grains,
      // Primer in its pocket, with the flash hole leading to the powder.
      el('rect', { key: 'hole', x: x0 + 14, y: y - 2.5, width: 17, height: 5, fill: '#f8fafc', stroke: METAL.ink, strokeWidth: 0.8 }),
      el('rect', { key: 'primer', x: x0 - 1, y: y - 10, width: 16, height: 20, rx: 2, fill: METAL.primer, ...ink }),
    ),
    x0, y - 40, mouth + 80, y + 40,
  );
  const spots: Record<(typeof marks)[number]['part'], [Pt, Pt]> = {
    bullet: [pt(mouth + 36, y - 6), pt(mouth + 52, 18)],
    case: [pt(x0 + 78, y - h + 2.5), pt(x0 + 78, 18)],
    powder: [pt(x0 + 78, y + 9), pt(x0 + 78, 152)],
    primer: [pt(x0 + 6, y), pt(20, y)],
    rim: [pt(x0 + 4, y + rimH - 4), pt(x0 + 4, 152)],
  };
  for (const m of marks) callout(s, ...spots[m.part], m.label);
}

/** A rifled barrel seen from the muzzle: lands stand up into the bore, grooves are cut back. */
function barrel(s: Sheet, { lands, marks }: Shown<'barrel'>) {
  const c = pt(W / 2, 112);
  const land = 58;
  const cut = 74;
  const step = (2 * Math.PI) / lands;
  const at = (radius: number, a: number) => pt(c.x + radius * Math.cos(a), c.y + radius * Math.sin(a));
  // The first land is centered at the top; each land and the groove after it take half a step.
  let d = '';
  for (let k = 0; k < lands; k++) {
    const a = -Math.PI / 2 - step / 4 + k * step;
    const [p, q, u, v] = [at(land, a), at(land, a + step / 2), at(cut, a + step / 2), at(cut, a + step)];
    d += `${k ? 'L' : 'M'}${r(p.x)} ${r(p.y)}A${land} ${land} 0 0 1 ${r(q.x)} ${r(q.y)}L${r(u.x)} ${r(u.y)}A${cut} ${cut} 0 0 1 ${r(v.x)} ${r(v.y)}`;
  }
  s.raw(
    el('g', null,
      el('circle', { cx: c.x, cy: c.y, r: 100, fill: METAL.steel, stroke: METAL.ink, strokeWidth: 1.4 }),
      el('path', { d: `${d}Z`, className: 'fill-white dark:fill-slate-900', stroke: METAL.ink, strokeWidth: 1.6, strokeLinejoin: 'round' }),
    ),
    c.x - 100, c.y - 100, c.x + 100, c.y + 100,
  );
  const across = (radius: number, a: number, letter: string) => {
    const [p, q] = [at(radius, a), at(radius, a + Math.PI)];
    s.line(p, q, { w: 1.6, className: RED });
    for (const [tip, from] of [[p, q], [q, p]]) {
      const u = pt((tip.x - from.x) / (2 * radius), (tip.y - from.y) / (2 * radius));
      s.poly([tip, pt(tip.x - u.x * 9 - u.y * 4, tip.y - u.y * 9 + u.x * 4), pt(tip.x - u.x * 9 + u.y * 4, tip.y - u.y * 9 - u.x * 4)], { w: 0.5, fill: 'currentColor', className: RED });
    }
    badge(s, at(radius * 0.5, a), letter);
  };
  const top = -Math.PI / 2;
  for (const m of marks) {
    if (m.part === 'land') callout(s, at(land + 7, top + step), pt(c.x + 138, 34), m.label);
    if (m.part === 'groove') callout(s, at(cut - 6, top - step / 2), pt(c.x - 138, 34), m.label);
    if (m.part === 'land-diameter') across(land, top, m.label);
    if (m.part === 'groove-diameter') across(cut, top + step / 2, m.label);
  }
}

/** A fired bullet standing on its base, with slanted land marks and fine scratches between them. */
function bullet(s: Sheet, { twist, marks }: Shown<'bullet'>) {
  const x = W / 2;
  const [top, shoulder, base] = [8, 86, 206];
  const half = 46;
  const lean = twist === 'right' ? 22 : -22;
  const id = `${s.uid}-slug`;
  const body = `M${x - half} ${base}V${shoulder}C${x - half} ${shoulder - 44} ${x - 20} ${top} ${x} ${top}C${x + 20} ${top} ${x + half} ${shoulder - 44} ${x + half} ${shoulder}V${base}Z`;
  const band = (mid: number, w: number) => `M${mid - w / 2 - lean / 2} ${base}L${mid - w / 2 + lean / 2} ${shoulder}H${mid + w / 2 + lean / 2}L${mid + w / 2 - lean / 2} ${base}Z`;
  const scratches: React.ReactNode[] = [];
  for (let k = -9; k <= 9; k++) if (Math.abs(k) % 6 !== 0) scratches.push(el('line', { key: k, x1: x + k * 6.4 - lean / 2, y1: base, x2: x + k * 6.4 + lean / 2, y2: shoulder, stroke: METAL.ink, strokeWidth: 0.6, opacity: 0.45 }));
  s.raw(
    el('g', null,
      el('clipPath', { id }, el('path', { d: body })),
      el('path', { d: body, fill: METAL.copper }),
      el('g', { clipPath: `url(#${id})` }, ...[-38, 0, 38].map((dx) => el('path', { key: dx, d: band(x + dx, 14), fill: '#7c3f1d', stroke: METAL.ink, strokeWidth: 0.9 })), ...scratches),
      el('path', { d: body, fill: 'none', stroke: METAL.ink, strokeWidth: 1.6, strokeLinejoin: 'round' }),
    ),
    x - half, top, x + half, base,
  );
  for (const m of marks ?? []) {
    if (m.part === 'land-mark') callout(s, pt(x, (shoulder + base) / 2), pt(x + 104, 120), m.label);
    if (m.part === 'groove-mark') callout(s, pt(x - 19, (shoulder + base) / 2 + 20), pt(x - 104, 160), m.label);
    if (m.part === 'base') callout(s, pt(x + 30, base - 3), pt(x + 104, base - 8), m.label);
    if (m.part === 'nose') callout(s, pt(x + 8, 24), pt(x + 104, 30), m.label);
  }
}

/** Paper chart: one trace per channel, with a question mark line at each stimulus. */
function polygraph(s: Sheet, { channels, questions }: Shown<'polygraph'>) {
  const x0 = 34;
  const x1 = W - 6;
  const rowH = 62;
  const top = 26;
  const bottom = top + channels.length * rowH;
  const span = (x1 - x0) / questions.length;
  const start = (q: number) => x0 + span * q + span * 0.18;
  for (let x = x0; x <= x1; x += 14) s.line(pt(x, top), pt(x, bottom), { w: 0.4, className: 'opacity-20', avoid: false });
  questions.forEach((q, i) => {
    const x = start(i);
    s.line(pt(x, top - 4), pt(x, bottom), { w: 1.3, dash: '4 3', className: RED });
    s.label(x, top - 13, q.label, { size: 11, bold: true, pin: true });
  });
  /** 0 when calm, up to 1 while the person reacts, fading over most of the question's span. */
  const reaction = (x: number) => Math.max(0, ...questions.map((q, i) => {
    const t = (x - start(i)) / (span * 0.75);
    return q.reacts && t > 0 && t < 1 ? Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 2 : 0;
  }));
  channels.forEach((ch, row) => {
    const mid = top + rowH * (row + 0.5);
    const points: Pt[] = [];
    for (let x = x0; x <= x1; x += 1) {
      const k = reaction(x);
      let y = mid;
      // Breathing gets shallower; skin conductance climbs and returns; blood pressure's baseline rises with the pulse riding on it.
      if (ch.trace === 'breathing') y = mid - Math.sin((x - x0) / 4.6) * (15 - 10 * k);
      if (ch.trace === 'skin') y = mid + 14 - 34 * k + Math.sin((x - x0) / 11) * 1.4;
      if (ch.trace === 'cardio') {
        const beat = ((x - x0) % 8) / 8;
        y = mid + 8 - 15 * k - (beat < 0.3 ? (beat / 0.3) * 13 : beat < 0.55 ? 13 - ((beat - 0.3) / 0.25) * 8 : beat < 0.7 ? 5 + ((beat - 0.55) / 0.15) * 2.5 : 7.5 * (1 - (beat - 0.7) / 0.3));
      }
      points.push(pt(x, y));
    }
    s.poly(points, { w: 1.5, closed: false, avoid: false });
    if (row) s.line(pt(x0, top + rowH * row), pt(x1, top + rowH * row), { w: 0.5, className: 'opacity-30', avoid: false });
    badge(s, pt(14, mid), ch.label);
  });
}
