import React from 'react';
import type { SignalFigure } from '../../types/figure';
import { pt, Sheet, W } from './primitives';

const el = React.createElement;
const INK = '#0f172a';
const WHITE = '#f8fafc';
const HOUSING = '#111827';
const LAMP = { red: '#ef4444', yellow: '#fbbf24', green: '#22c55e' };

/** Draws a traffic light, a lane signal or a driver's hand signal (seen from behind the car). */
export function drawSignal(s: Sheet, f: SignalFigure) {
  const shown = f.shown;
  if (shown.kind === 'light') return light(s, shown);
  if (shown.kind === 'lane') return lane(s, shown.mark);
  return hand(s, shown.pose);
}

function light(s: Sheet, shown: Extract<SignalFigure['shown'], { kind: 'light' }>) {
  const cx = W / 2;
  const top = 10;
  const lampGap = 56;
  const r = 22;
  const colors = ['red', 'yellow', 'green'] as const;
  const lit = colors.indexOf(shown.color);
  const y = (i: number) => top + 36 + i * lampGap;
  const litColor = LAMP[shown.color];
  const children: React.ReactNode[] = [
    // Pole and housing.
    el('rect', { key: 'pole', x: cx - 4, y: top + 160, width: 8, height: 60, fill: '#64748b' }),
    el('rect', { key: 'box', x: cx - 38, y: top, width: 76, height: 3 * lampGap + 16, rx: 12, fill: HOUSING, stroke: WHITE, strokeWidth: 1.4 }),
  ];
  colors.forEach((k, i) => {
    const on = i === lit;
    children.push(el('circle', { key: `bg${k}`, cx, cy: y(i), r, fill: on && !shown.arrow ? litColor : '#1f2937', stroke: on ? litColor : '#4b5563', strokeWidth: on ? 2 : 1 }));
  });
  if (shown.arrow && lit >= 0) children.push(arrowGlyph(cx, y(lit), shown.arrow, litColor));
  if (shown.flashing) {
    // Rays around the lit lamp mean "flashing".
    for (let k = 0; k < 12; k++) {
      const a = (k * 30 * Math.PI) / 180;
      const c = Math.cos(a);
      const sn = Math.sin(a);
      children.push(el('line', { key: `ray${k}`, x1: cx + c * (r + 6), y1: y(lit) + sn * (r + 6), x2: cx + c * (r + 15), y2: y(lit) + sn * (r + 15), stroke: litColor, strokeWidth: 3, strokeLinecap: 'round' }));
    }
  }
  s.raw(el('g', null, ...children), cx - 70, top - 2, cx + 70, top + 230);
}

/** A lit arrow, drawn in the lamp's own colour on the dark lamp. */
function arrowGlyph(cx: number, cy: number, dir: 'left' | 'right' | 'up', color: string) {
  const turn = dir === 'up' ? 0 : dir === 'right' ? 90 : -90;
  return el('g', { key: 'arrow', transform: `translate(${cx} ${cy}) rotate(${turn})` },
    el('path', { d: 'M0 -15L12 -2H5V14H-5V-2H-12Z', fill: color, stroke: color, strokeWidth: 1, strokeLinejoin: 'round' }),
  );
}

function lane(s: Sheet, mark: 'red-x' | 'green-arrow') {
  const cx = W / 2;
  const sz = 124;
  const x0 = cx - sz / 2;
  const y0 = 46;
  const red = mark === 'red-x';
  const glyph = red
    ? el('g', { stroke: LAMP.red, strokeWidth: 15, strokeLinecap: 'round' },
        el('line', { x1: cx - 32, y1: y0 + sz / 2 - 32, x2: cx + 32, y2: y0 + sz / 2 + 32 }),
        el('line', { x1: cx + 32, y1: y0 + sz / 2 - 32, x2: cx - 32, y2: y0 + sz / 2 + 32 }),
      )
    : el('path', { d: `M${cx} ${y0 + sz - 18}L${cx + 36} ${y0 + sz / 2 - 2}H${cx + 14}V${y0 + 18}H${cx - 14}V${y0 + sz / 2 - 2}H${cx - 36}Z`, fill: LAMP.green, strokeLinejoin: 'round', stroke: LAMP.green, strokeWidth: 2 });
  s.raw(
    el('g', null,
      // Gantry over the lane.
      el('rect', { x: 0, y: 12, width: W, height: 10, fill: '#64748b' }),
      el('rect', { x: cx - 5, y: 22, width: 10, height: 24, fill: '#64748b' }),
      el('rect', { x: x0, y: y0, width: sz, height: sz, rx: 10, fill: HOUSING, stroke: WHITE, strokeWidth: 1.4 }),
      glyph,
    ),
    0, 10, W, y0 + sz + 14,
  );
}

/** Rear view of a car; the driver's left arm is out of the window on the left of the picture. */
function hand(s: Sheet, pose: 'left' | 'right' | 'stop') {
  const skin = '#e8b48c';
  const skinEdge = '#7c4a2a';
  const carX = 168;
  const carW = 164;
  const sill = { x: carX + 30, y: 112 };
  // Straight out = left turn; forearm up = right turn; forearm down = slow or stop.
  const elbow = pt(116, sill.y);
  const wrist = pose === 'left' ? pt(36, sill.y) : pose === 'right' ? pt(116, sill.y - 70) : pt(116, sill.y + 70);
  const arm = (w: number, c: string) =>
    el('path', { d: `M${sill.x} ${sill.y}L${elbow.x} ${elbow.y}L${wrist.x} ${wrist.y}`, fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round', strokeLinejoin: 'round' });
  const wheel = (x: number) => el('rect', { key: x, x, y: 174, width: 26, height: 34, rx: 6, fill: '#1f2937', stroke: '#94a3b8', strokeWidth: 1.4 });
  s.raw(
    el('g', null,
      el('line', { x1: 0, y1: 208, x2: W, y2: 208, stroke: '#94a3b8', strokeWidth: 1.5, opacity: 0.6 }),
      wheel(carX + 12), wheel(carX + carW - 38),
      // Body and cabin seen from behind.
      el('rect', { x: carX, y: 128, width: carW, height: 60, rx: 14, fill: '#2563eb', stroke: INK, strokeWidth: 1.4 }),
      el('path', { d: `M${carX + 20} 128L${carX + 32} 78Q${carX + 34} 72 ${carX + 42} 72H${carX + carW - 42}Q${carX + carW - 34} 72 ${carX + carW - 32} 78L${carX + carW - 20} 128Z`, fill: '#2563eb', stroke: INK, strokeWidth: 1.4, strokeLinejoin: 'round' }),
      // Rear window with the driver's head and shoulders (driver sits on the left).
      el('path', { d: `M${carX + 32} 122L${carX + 40} 84H${carX + carW - 40}L${carX + carW - 32} 122Z`, fill: INK, opacity: 0.85 }),
      el('circle', { cx: carX + 58, cy: 100, r: 10, fill: '#cbd5e1' }),
      el('path', { d: `M${carX + 40} 122Q${carX + 40} 112 ${carX + 58} 112Q${carX + 76} 112 ${carX + 76} 122Z`, fill: '#cbd5e1' }),
      // Lamps and plate.
      el('rect', { x: carX + 8, y: 140, width: 28, height: 13, rx: 3, fill: '#dc2626' }),
      el('rect', { x: carX + carW - 36, y: 140, width: 28, height: 13, rx: 3, fill: '#dc2626' }),
      el('rect', { x: carX + carW / 2 - 20, y: 154, width: 40, height: 17, rx: 2, fill: WHITE, stroke: INK, strokeWidth: 1 }),
      // The driver's left arm out of the window: sleeve, then bare arm and hand.
      arm(17, skinEdge),
      arm(12, skin),
      el('path', { d: `M${sill.x + 6} ${sill.y}L${sill.x - 22} ${sill.y}`, stroke: '#f59e0b', strokeWidth: 17, strokeLinecap: 'butt' }),
      el('circle', { cx: wrist.x, cy: wrist.y, r: 10, fill: skin, stroke: skinEdge, strokeWidth: 2.4 }),
    ),
    0, 50, W, 214,
  );
}
