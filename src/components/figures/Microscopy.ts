import React from 'react';
import type {
  MicroscopyFigure,
  MicroscopySpecimen,
  ParasiteEggKind,
  RbcInclusion,
  RbcShape,
  UrineCastKind,
  UrineCrystalKind,
} from '../../types/figure';
import { pt, r, Sheet, W, type Pt } from './primitives';

const el = React.createElement;

/** A single capital letter in a circle below each specimen panel. */
function badge(s: Sheet, at: Pt, letter: string) {
  s.raw(
    el('g', null,
      el('circle', { cx: r(at.x), cy: r(at.y), r: 10, className: 'fill-white dark:fill-slate-900', stroke: 'currentColor', strokeWidth: 1.4 }),
      el('text', { x: r(at.x), y: r(at.y + 4.2), textAnchor: 'middle', fontSize: 12, fontWeight: 700, fill: 'currentColor' }, letter),
    ),
    at.x - 10, at.y - 10, at.x + 10, at.y + 10,
  );
}

/** Draws 1–4 microscopy specimens (RBCs, urine casts, urine crystals, parasite eggs) in lettered panels. */
export function drawMicroscopy(s: Sheet, f: MicroscopyFigure) {
  const specs = f.specimens;
  const n = specs.length;
  const gap = 6;
  const panelH = 92;
  const panelW = Math.min(112, (W - 2 - (n - 1) * gap) / n);
  const left = (W - n * panelW - (n - 1) * gap) / 2;
  const y0 = 6;
  const scale = Math.min(1, (panelW - 8) / 76);

  specs.forEach((spec, i) => {
    const x0 = left + i * (panelW + gap);
    const cx = x0 + panelW / 2;
    const cy = y0 + panelH / 2;
    const content = renderSpecimen(spec, `${s.uid}-m${i}`);
    s.raw(
      el('g', null,
        el('rect', { x: r(x0), y: y0, width: r(panelW), height: panelH, rx: 8, fill: 'none', stroke: 'currentColor', strokeWidth: 0.8, opacity: 0.35 }),
        el('g', { transform: `translate(${r(cx)},${r(cy)}) scale(${r(scale)})` }, content),
      ),
      x0, y0, x0 + panelW, y0 + panelH,
    );
    badge(s, pt(cx, y0 + panelH + 14), spec.label);
  });
}

function renderSpecimen(spec: MicroscopySpecimen, id: string): React.ReactElement {
  switch (spec.kind) {
    case 'rbc': return drawRbc(spec.shape, spec.inclusion);
    case 'urineCast': return drawUrineCast(spec.cast, id);
    case 'urineCrystal': return drawUrineCrystal(spec.crystal);
    case 'parasiteEgg': return drawParasiteEgg(spec.egg, id);
  }
}

const RBC = { fill: '#fb7185', stroke: '#be123c', pallor: '#ffe4e6', inclusion: '#3b0764' };

function drawRbc(shape: RbcShape, inclusion?: RbcInclusion): React.ReactElement {
  const shapes: React.ReactNode[] = [];
  const base = { fill: RBC.fill, stroke: RBC.stroke, strokeWidth: 1.6, strokeLinejoin: 'round' as const };

  switch (shape) {
    case 'discocyte':
      shapes.push(el('circle', { key: 'b', cx: 0, cy: 0, r: 24, ...base }));
      shapes.push(el('circle', { key: 'p', cx: 0, cy: 0, r: 9, fill: RBC.pallor, opacity: 0.9 }));
      break;
    case 'spherocyte':
      shapes.push(el('circle', { key: 'b', cx: 0, cy: 0, r: 19, fill: '#f43f5e', stroke: '#9f1239', strokeWidth: 1.8 }));
      break;
    case 'target':
      shapes.push(el('circle', { key: 'b', cx: 0, cy: 0, r: 24, ...base }));
      shapes.push(el('circle', { key: 'p', cx: 0, cy: 0, r: 13.5, fill: RBC.pallor }));
      shapes.push(el('circle', { key: 'c', cx: 0, cy: 0, r: 6.5, fill: RBC.fill, stroke: RBC.stroke, strokeWidth: 1 }));
      break;
    case 'sickle':
      shapes.push(el('path', {
        key: 'b',
        d: 'M-24 14 C-16 -18 16 -18 24 14 C12 2 -12 2 -24 14 Z',
        fill: '#f43f5e',
        stroke: '#9f1239',
        strokeWidth: 1.6,
        strokeLinejoin: 'round',
      }));
      break;
    case 'schistocyte':
      shapes.push(el('path', {
        key: 'b',
        d: 'M-18 12 L-6 -18 L18 4 L4 16 L-18 12 Z',
        fill: '#f43f5e',
        stroke: '#9f1239',
        strokeWidth: 1.6,
        strokeLinejoin: 'round',
      }));
      shapes.push(el('path', {
        key: 'f2',
        d: 'M12 -14 L24 -4 L16 6 Z',
        fill: '#f43f5e',
        stroke: '#9f1239',
        strokeWidth: 1.3,
        strokeLinejoin: 'round',
      }));
      break;
    case 'elliptocyte':
      shapes.push(el('ellipse', { key: 'b', cx: 0, cy: 0, rx: 28, ry: 13, ...base }));
      shapes.push(el('ellipse', { key: 'p', cx: 0, cy: 0, rx: 14, ry: 4.5, fill: RBC.pallor, opacity: 0.9 }));
      break;
    case 'teardrop':
      shapes.push(el('path', {
        key: 'b',
        d: 'M-28 0 C-14 -4 -8 -18 6 -18 C18 -18 26 -10 26 0 C26 10 18 18 6 18 C-8 18 -14 4 -28 0 Z',
        ...base,
      }));
      shapes.push(el('circle', { key: 'p', cx: 8, cy: 0, r: 7, fill: RBC.pallor, opacity: 0.9 }));
      break;
    case 'burr': {
      // Uniform, short, blunt, evenly spaced projections around the circumference
      const n = 14;
      let d = '';
      for (let i = 0; i < n; i++) {
        const a1 = (i / n) * Math.PI * 2;
        const aMid = ((i + 0.5) / n) * Math.PI * 2;
        const a2 = ((i + 1) / n) * Math.PI * 2;
        const rIn = 21;
        const rOut = 26.5;
        const p1 = `${r(rIn * Math.cos(a1))} ${r(rIn * Math.sin(a1))}`;
        const pm = `${r(rOut * Math.cos(aMid))} ${r(rOut * Math.sin(aMid))}`;
        const p2 = `${r(rIn * Math.cos(a2))} ${r(rIn * Math.sin(a2))}`;
        d += (i === 0 ? `M${p1}` : '') + `Q${pm} ${p2}`;
      }
      shapes.push(el('path', { key: 'b', d: `${d}Z`, ...base }));
      shapes.push(el('circle', { key: 'p', cx: 0, cy: 0, r: 8, fill: RBC.pallor, opacity: 0.9 }));
      break;
    }
    case 'acanthocyte': {
      // Irregular, unevenly spaced, varying-length club/thorn spicules, no central pallor
      const spicules: [number, number][] = [
        [0.15, 31], [0.85, 25], [1.65, 32], [2.25, 24],
        [3.15, 30], [3.95, 26], [4.65, 32], [5.45, 24],
      ];
      const baseR = 17.5;
      let d = '';
      for (let i = 0; i < spicules.length; i++) {
        const [a, tipR] = spicules[i];
        const aPrev = a - 0.16;
        const aNext = a + 0.16;
        const p1 = `${r(baseR * Math.cos(aPrev))} ${r(baseR * Math.sin(aPrev))}`;
        const pTip = `${r(tipR * Math.cos(a))} ${r(tipR * Math.sin(a))}`;
        const p2 = `${r(baseR * Math.cos(aNext))} ${r(baseR * Math.sin(aNext))}`;
        d += (i === 0 ? `M${p1}` : ` A${baseR} ${baseR} 0 0 1 ${p1}`) + ` Q${r((baseR + 4) * Math.cos(a - 0.04))} ${r((baseR + 4) * Math.sin(a - 0.04))} ${pTip} Q${r((baseR + 4) * Math.cos(a + 0.04))} ${r((baseR + 4) * Math.sin(a + 0.04))} ${p2}`;
      }
      shapes.push(el('path', { key: 'b', d: `${d} A${baseR} ${baseR} 0 0 1 ${r(baseR * Math.cos(spicules[0][0] - 0.16))} ${r(baseR * Math.sin(spicules[0][0] - 0.16))} Z`, fill: '#f43f5e', stroke: '#9f1239', strokeWidth: 1.6, strokeLinejoin: 'round' }));
      break;
    }
    case 'stomatocyte':
      shapes.push(el('circle', { key: 'b', cx: 0, cy: 0, r: 24, ...base }));
      shapes.push(el('path', {
        key: 'p',
        d: 'M-12 0 Q0 -4.5 12 0 Q0 4.5 -12 0 Z',
        fill: RBC.pallor,
        stroke: RBC.stroke,
        strokeWidth: 0.8,
      }));
      break;
  }

  if (inclusion === 'howell-jolly') {
    shapes.push(el('circle', { key: 'inc', cx: 11, cy: -8, r: 3.4, fill: RBC.inclusion, stroke: '#ffffff', strokeWidth: 0.5 }));
  } else if (inclusion === 'basophilic-stippling') {
    const dots: [number, number][] = [
      [-13, -8], [-5, -14], [4, -15], [13, -10],
      [-16, 2], [-10, 9], [0, 14], [10, 12],
      [16, 3], [-2, -4], [7, -2], [-6, 3], [3, 6],
    ];
    dots.forEach(([x, y], idx) => {
      shapes.push(el('circle', { key: `bs${idx}`, cx: x, cy: y, r: 1.45, fill: RBC.inclusion }));
    });
  } else if (inclusion === 'pappenheimer') {
    const cluster: [number, number][] = [[11, -11], [15, -7], [10, -6]];
    cluster.forEach(([x, y], idx) => {
      shapes.push(el('circle', { key: `pp${idx}`, cx: x, cy: y, r: 1.7, fill: RBC.inclusion }));
    });
  }

  return el('g', null, ...shapes);
}

function drawUrineCast(cast: UrineCastKind, id: string): React.ReactElement {
  // Horizontal cylinder with rounded ends (or blunt cracked ends for waxy)
  const w = 64;
  const h = 28;
  const x0 = -w / 2;
  const y0 = -h / 2;

  if (cast === 'waxy') {
    return el('g', null,
      el('path', {
        d: `M${x0} ${y0} H${x0 + 18} L${x0 + 20} ${y0 + 5} L${x0 + 22} ${y0} H${w / 2} V${h / 2} H${x0 + 44} L${x0 + 41} ${h / 2 - 6} L${x0 + 38} ${h / 2} H${x0} Z`,
        fill: '#cbd5e1',
        fillOpacity: 0.75,
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinejoin: 'miter',
      }),
      el('line', { x1: x0 + 12, y1: y0 + 2, x2: x0 + 14, y2: y0 + 9, stroke: 'currentColor', strokeWidth: 1.2 }),
      el('line', { x1: w / 2 - 14, y1: h / 2 - 2, x2: w / 2 - 11, y2: h / 2 - 9, stroke: 'currentColor', strokeWidth: 1.2 }),
    );
  }

  const body = `M${x0 + 12} ${y0} H${w / 2 - 12} A12 ${h / 2} 0 0 1 ${w / 2 - 12} ${h / 2} H${x0 + 12} A12 ${h / 2} 0 0 1 ${x0 + 12} ${y0} Z`;
  const children: React.ReactNode[] = [];

  if (cast === 'hyaline') {
    children.push(el('path', { key: 'm', d: body, fill: '#94a3b8', fillOpacity: 0.16, stroke: 'currentColor', strokeWidth: 1.2, strokeDasharray: '4 2' }));
    children.push(el('line', { key: 's1', x1: -16, y1: -6, x2: 14, y2: -6, stroke: 'currentColor', strokeWidth: 0.7, opacity: 0.35 }));
    children.push(el('line', { key: 's2', x1: -10, y1: 5, x2: 18, y2: 5, stroke: 'currentColor', strokeWidth: 0.7, opacity: 0.35 }));
    return el('g', null, ...children);
  }

  children.push(el('clipPath', { key: 'cp', id }, el('path', { d: body })));
  children.push(el('path', { key: 'bg', d: body, fill: cast === 'rbc' ? '#fecdd3' : '#cbd5e1', fillOpacity: 0.35, stroke: 'currentColor', strokeWidth: 1.5 }));

  const inside: React.ReactNode[] = [];
  if (cast === 'rbc') {
    const pts: [number, number][] = [[-20, -4], [-12, 5], [-4, -5], [4, 4], [12, -4], [20, 4], [-15, -7], [8, 7], [-2, 5]];
    pts.forEach(([x, y], i) => {
      inside.push(el('circle', { key: i, cx: x, cy: y, r: 4.5, fill: '#f43f5e', stroke: '#9f1239', strokeWidth: 0.9 }));
    });
  } else if (cast === 'wbc') {
    const pts: [number, number][] = [[-19, -2], [-6, 4], [7, -3], [19, 3], [-12, -7], [13, 6]];
    pts.forEach(([x, y], i) => {
      inside.push(
        el('g', { key: i },
          el('circle', { cx: x, cy: y, r: 5.5, fill: '#e2e8f0', stroke: '#475569', strokeWidth: 0.9 }),
          el('circle', { cx: x - 1.2, cy: y - 0.8, r: 1.6, fill: '#4c1d95' }),
          el('circle', { cx: x + 1.4, cy: y + 0.6, r: 1.5, fill: '#4c1d95' }),
        ),
      );
    });
  } else if (cast === 'granular') {
    for (let gx = -24; gx <= 24; gx += 6) {
      for (let gy = -9; gy <= 9; gy += 6) {
        const jx = ((gx * 7 + gy * 3) % 3) - 1;
        const jy = ((gx * 5 + gy * 11) % 3) - 1;
        inside.push(el('circle', { key: `${gx}-${gy}`, cx: gx + jx, cy: gy + jy, r: 1.4, fill: 'currentColor', opacity: 0.72 }));
      }
    }
  } else if (cast === 'fatty') {
    const drops: [number, number, number][] = [[-18, -3, 5], [-8, 5, 4], [2, -4, 6], [14, 3, 4.5], [22, -4, 3.2], [-2, 6, 3]];
    drops.forEach(([x, y, rad], i) => {
      inside.push(el('circle', { key: i, cx: x, cy: y, r: rad, fill: '#fef08a', stroke: '#a16207', strokeWidth: 1.4 }));
      inside.push(el('circle', { key: `h${i}`, cx: x - rad * 0.3, cy: y - rad * 0.3, r: rad * 0.28, fill: '#ffffff', opacity: 0.8 }));
    });
  }

  children.push(el('g', { key: 'in', clipPath: `url(#${id})` }, ...inside));
  children.push(el('path', { key: 'rim', d: body, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }));
  return el('g', null, ...children);
}

function drawUrineCrystal(crystal: UrineCrystalKind): React.ReactElement {
  switch (crystal) {
    case 'calcium-oxalate-dihydrate': {
      // Classic octahedral "envelope" squares with X diagonals
      const env = (cx: number, cy: number, s: number, key: string) =>
        el('g', { key, transform: `translate(${cx},${cy})` },
          el('rect', { x: -s, y: -s, width: 2 * s, height: 2 * s, fill: '#e2e8f0', fillOpacity: 0.35, stroke: 'currentColor', strokeWidth: 1.5 }),
          el('line', { x1: -s, y1: -s, x2: s, y2: s, stroke: 'currentColor', strokeWidth: 1.3 }),
          el('line', { x1: s, y1: -s, x2: -s, y2: s, stroke: 'currentColor', strokeWidth: 1.3 }),
        );
      return el('g', null, env(-12, -4, 14, 'a'), env(15, 10, 11, 'b'));
    }
    case 'uric-acid': {
      // Amber-yellow diamond/rhombic plate + rosette
      const amber = { fill: '#f59e0b', fillOpacity: 0.72, stroke: '#92400e', strokeWidth: 1.5, strokeLinejoin: 'round' as const };
      return el('g', null,
        el('polygon', { points: '-14,-22 4,-4 -14,14 -32,-4', ...amber }),
        el('polygon', { points: '-14,-13 -4,-4 -14,5 -24,-4', fill: 'none', stroke: '#78350f', strokeWidth: 0.8 }),
        el('g', { transform: 'translate(16,8)' },
          ...[0, 45, 90, 135, 180, 225, 270, 315].map((deg) =>
            el('polygon', { key: deg, points: '0,0 5,-16 0,-21 -5,-16', transform: `rotate(${deg})`, ...amber }),
          ),
        ),
      );
    }
    case 'triple-phosphate':
      // Colorless "coffin-lid" prism with beveled ends
      return el('g', { transform: 'rotate(-12)' },
        el('polygon', { points: '-28,0 -16,-15 16,-15 28,0 16,15 -16,15', fill: '#e2e8f0', fillOpacity: 0.35, stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' }),
        el('line', { x1: -16, y1: -15, x2: -10, y2: 0, stroke: 'currentColor', strokeWidth: 1.1 }),
        el('line', { x1: -16, y1: 15, x2: -10, y2: 0, stroke: 'currentColor', strokeWidth: 1.1 }),
        el('line', { x1: 16, y1: -15, x2: 10, y2: 0, stroke: 'currentColor', strokeWidth: 1.1 }),
        el('line', { x1: 16, y1: 15, x2: 10, y2: 0, stroke: 'currentColor', strokeWidth: 1.1 }),
        el('line', { x1: -10, y1: 0, x2: 10, y2: 0, stroke: 'currentColor', strokeWidth: 1.1 }),
      );
    case 'cystine': {
      // Colorless flat hexagonal plates, often layered
      const hex = (cx: number, cy: number, rad: number, key: string) => {
        const pts = Array.from({ length: 6 }, (_, i) => {
          const a = (i * Math.PI) / 3;
          return `${r(cx + rad * Math.cos(a))},${r(cy + rad * Math.sin(a))}`;
        }).join(' ');
        return el('polygon', { key, points: pts, fill: '#e2e8f0', fillOpacity: 0.35, stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'round' });
      };
      return el('g', null, hex(-8, -4, 18, 'a'), hex(12, 8, 15, 'b'));
    }
    case 'tyrosine': {
      // Fine silky needles in sheaves / rosettes
      const lines: React.ReactNode[] = [];
      for (let i = -8; i <= 8; i++) {
        const yEnd = i * 3.1;
        lines.push(el('line', { key: i, x1: -26, y1: yEnd, x2: 26, y2: -yEnd, stroke: '#d97706', strokeWidth: 1.15, opacity: 0.9 }));
      }
      return el('g', { transform: 'rotate(-15)' }, ...lines);
    }
    case 'leucine': {
      // Yellow-brown oily spheres with concentric rings and radial striations
      const sphere = (cx: number, cy: number, rad: number, key: string) =>
        el('g', { key, transform: `translate(${cx},${cy})` },
          el('circle', { cx: 0, cy: 0, r: rad, fill: '#f59e0b', fillOpacity: 0.72, stroke: '#78350f', strokeWidth: 1.5 }),
          el('circle', { cx: 0, cy: 0, r: rad * 0.65, fill: 'none', stroke: '#78350f', strokeWidth: 0.9 }),
          el('circle', { cx: 0, cy: 0, r: rad * 0.32, fill: 'none', stroke: '#78350f', strokeWidth: 0.8 }),
          ...[0, 45, 90, 135, 180, 225, 270, 315].map((deg) =>
            el('line', { key: deg, x1: 0, y1: 0, x2: r(rad * Math.cos((deg * Math.PI) / 180)), y2: r(rad * Math.sin((deg * Math.PI) / 180)), stroke: '#78350f', strokeWidth: 0.7, opacity: 0.7 }),
          ),
        );
      return el('g', null, sphere(-10, -4, 17, 'a'), sphere(14, 10, 13, 'b'));
    }
    case 'cholesterol':
      // Flat rectangular plates with notched ("stair-step") corners
      return el('g', null,
        el('polygon', {
          points: '-26,-18 14,-18 14,-10 22,-10 22,16 -26,16',
          fill: '#e2e8f0', fillOpacity: 0.35, stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'miter',
        }),
        el('polygon', {
          points: '-12,-6 24,-6 24,22 -6,22 -6,16 -12,16',
          fill: '#e2e8f0', fillOpacity: 0.45, stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'miter',
        }),
      );
    case 'ammonium-biurate': {
      // Yellow-brown "thorny apple" spheres with irregular spicules
      const thorns: React.ReactNode[] = [];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const len = 24 + (i % 3) * 4;
        thorns.push(el('path', {
          key: i,
          d: `M${r(15 * Math.cos(a - 0.14))} ${r(15 * Math.sin(a - 0.14))} L${r(len * Math.cos(a))} ${r(len * Math.sin(a))} L${r(15 * Math.cos(a + 0.14))} ${r(15 * Math.sin(a + 0.14))}`,
          fill: '#d97706', stroke: '#78350f', strokeWidth: 1.1, strokeLinejoin: 'round',
        }));
      }
      return el('g', null,
        ...thorns,
        el('circle', { cx: 0, cy: 0, r: 16, fill: '#b45309', stroke: '#78350f', strokeWidth: 1.5 }),
        el('circle', { cx: 0, cy: 0, r: 10, fill: 'none', stroke: '#fde68a', strokeWidth: 0.8, opacity: 0.5 }),
      );
    }
  }
}

function drawParasiteEgg(egg: ParasiteEggKind, id: string): React.ReactElement {
  switch (egg) {
    case 'ascaris-fertilized': {
      // Broadly oval with bumpy golden-brown mammillated coat + unsegmented ovum
      const bumps = 18;
      let d = '';
      for (let i = 0; i < bumps; i++) {
        const a1 = (i / bumps) * Math.PI * 2;
        const am = ((i + 0.5) / bumps) * Math.PI * 2;
        const a2 = ((i + 1) / bumps) * Math.PI * 2;
        const p1 = `${r(26 * Math.cos(a1))} ${r(20 * Math.sin(a1))}`;
        const pm = `${r(31 * Math.cos(am))} ${r(24 * Math.sin(am))}`;
        const p2 = `${r(26 * Math.cos(a2))} ${r(20 * Math.sin(a2))}`;
        d += (i === 0 ? `M${p1}` : '') + `Q${pm} ${p2}`;
      }
      return el('g', null,
        el('path', { d: `${d}Z`, fill: '#d97706', stroke: '#78350f', strokeWidth: 1.5 }),
        el('ellipse', { cx: 0, cy: 0, rx: 21, ry: 15, fill: '#fef3c7', stroke: '#92400e', strokeWidth: 1.6 }),
        el('circle', { cx: 0, cy: 0, r: 10, fill: '#b45309', fillOpacity: 0.75 }),
      );
    }
    case 'trichuris':
      // Barrel-shaped golden-brown egg with prominent clear mucoid polar plugs
      return el('g', null,
        el('path', {
          d: 'M-24 -8 C-14 -16 14 -16 24 -8 L24 8 C14 16 -14 16 -24 8 Z',
          fill: '#d97706', stroke: '#78350f', strokeWidth: 1.8,
        }),
        el('ellipse', { cx: -26, cy: 0, rx: 4.5, ry: 7.5, fill: '#f8fafc', stroke: '#78350f', strokeWidth: 1.3 }),
        el('ellipse', { cx: 26, cy: 0, rx: 4.5, ry: 7.5, fill: '#f8fafc', stroke: '#78350f', strokeWidth: 1.3 }),
        el('ellipse', { cx: 0, cy: 0, rx: 18, ry: 10, fill: '#b45309', fillOpacity: 0.55 }),
      );
    case 'enterobius':
      // Asymmetrical D-shaped (one side flat, one convex) with folded larva
      return el('g', null,
        el('path', {
          d: 'M-28 8 C-28 -16 28 -16 28 8 C28 13 -28 13 -28 8 Z',
          fill: '#f1f5f9', fillOpacity: 0.6, stroke: 'currentColor', strokeWidth: 1.7,
        }),
        el('path', {
          d: 'M-20 5 C-14 -6 10 -6 18 3 C12 7 -8 7 -14 2',
          fill: 'none', stroke: '#64748b', strokeWidth: 4, strokeLinecap: 'round',
        }),
      );
    case 'hookworm':
      // Thin smooth colorless shell, clear space, 4-cell morula
      return el('g', null,
        el('ellipse', { cx: 0, cy: 0, rx: 28, ry: 18, fill: '#f8fafc', fillOpacity: 0.25, stroke: 'currentColor', strokeWidth: 1.4 }),
        el('circle', { cx: -6, cy: -3, r: 6.5, fill: '#94a3b8', stroke: '#475569', strokeWidth: 1 }),
        el('circle', { cx: 6, cy: -3, r: 6.5, fill: '#94a3b8', stroke: '#475569', strokeWidth: 1 }),
        el('circle', { cx: -4, cy: 6, r: 6.2, fill: '#94a3b8', stroke: '#475569', strokeWidth: 1 }),
        el('circle', { cx: 6, cy: 5, r: 6.2, fill: '#94a3b8', stroke: '#475569', strokeWidth: 1 }),
      );
    case 'schistosoma-japonicum':
      // Broadly oval/nearly round with tiny lateral knob
      return el('g', null,
        el('ellipse', { cx: 0, cy: 0, rx: 23, ry: 19, fill: '#fef3c7', fillOpacity: 0.6, stroke: '#92400e', strokeWidth: 1.5 }),
        el('path', { d: 'M17 -13 Q23 -15 21 -9', fill: '#d97706', stroke: '#92400e', strokeWidth: 1.3 }),
        el('ellipse', { cx: -1, cy: 0, rx: 16, ry: 12, fill: '#d97706', fillOpacity: 0.45, stroke: '#92400e', strokeWidth: 0.9, strokeDasharray: '2 2' }),
      );
    case 'schistosoma-mansoni':
      // Elongated oval with prominent lateral spine
      return el('g', null,
        el('path', {
          d: 'M-30 0 C-30 -14 18 -14 26 0 C18 14 -30 14 -30 0 Z',
          fill: '#fef3c7', fillOpacity: 0.6, stroke: '#92400e', strokeWidth: 1.5,
        }),
        // Prominent lateral spine near one end
        el('path', { d: 'M10 10 L19 22 L17 7', fill: '#d97706', stroke: '#78350f', strokeWidth: 1.4, strokeLinejoin: 'round' }),
        el('ellipse', { cx: -4, cy: 0, rx: 18, ry: 8, fill: '#d97706', fillOpacity: 0.45 }),
      );
    case 'schistosoma-haematobium':
      // Elongated oval with prominent terminal spine
      return el('g', null,
        el('ellipse', { cx: -3, cy: 0, rx: 24, ry: 12, fill: '#fef3c7', fillOpacity: 0.6, stroke: '#92400e', strokeWidth: 1.5 }),
        el('polygon', { points: '20,-4 33,0 20,4', fill: '#d97706', stroke: '#78350f', strokeWidth: 1.3, strokeLinejoin: 'round' }),
        el('ellipse', { cx: -3, cy: 0, rx: 17, ry: 7.5, fill: '#d97706', fillOpacity: 0.45 }),
      );
    case 'taenia': {
      // Spherical with thick dark brown radially striated embryophore + 6 hooklets
      const striations: React.ReactNode[] = [];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        striations.push(el('line', {
          key: i,
          x1: r(15 * Math.cos(a)), y1: r(15 * Math.sin(a)),
          x2: r(23 * Math.cos(a)), y2: r(23 * Math.sin(a)),
          stroke: '#451a03', strokeWidth: 1.1,
        }));
      }
      const hooks: [number, number, number][] = [[-5, -5, -20], [-2, -6, 15], [4, -4, 30], [5, 2, 60], [-4, 4, -50], [0, 6, 80]];
      return el('g', null,
        el('circle', { cx: 0, cy: 0, r: 23, fill: '#b45309', stroke: '#451a03', strokeWidth: 1.6 }),
        ...striations,
        el('circle', { cx: 0, cy: 0, r: 15, fill: '#fef3c7', stroke: '#78350f', strokeWidth: 1.3 }),
        ...hooks.map(([hx, hy, rot], i) =>
          el('line', { key: `hk${i}`, x1: hx - 2.5, y1: hy, x2: hx + 2.5, y2: hy, transform: `rotate(${rot} ${hx} ${hy})`, stroke: '#451a03', strokeWidth: 1.4, strokeLinecap: 'round' }),
        ),
      );
    }
    case 'diphyllobothrium':
      // Broadly oval, operculum at one end, small knob at opposite end
      return el('g', null,
        el('clipPath', { id }, el('ellipse', { cx: 0, cy: 0, rx: 26, ry: 17 })),
        el('ellipse', { cx: 0, cy: 0, rx: 26, ry: 17, fill: '#fde68a', fillOpacity: 0.7, stroke: '#92400e', strokeWidth: 1.6 }),
        // Operculum line near left pole
        el('path', { d: 'M-17 -13 Q-14 0 -17 13', fill: 'none', stroke: '#78350f', strokeWidth: 1.6 }),
        // Abopercular knob at right pole
        el('circle', { cx: 27, cy: 0, r: 2.3, fill: '#92400e' }),
        el('g', { clipPath: `url(#${id})` },
          el('circle', { cx: -3, cy: -4, r: 4, fill: '#d97706', opacity: 0.55 }),
          el('circle', { cx: 6, cy: 3, r: 4.5, fill: '#d97706', opacity: 0.55 }),
          el('circle', { cx: 2, cy: -5, r: 3.5, fill: '#d97706', opacity: 0.55 }),
          el('circle', { cx: -5, cy: 5, r: 3.8, fill: '#d97706', opacity: 0.55 }),
        ),
      );
    case 'hymenolepis-nana':
      // Round/oval, thin outer shell, inner embryophore with polar thickenings + polar filaments + 6 hooklets
      return el('g', null,
        el('ellipse', { cx: 0, cy: 0, rx: 25, ry: 21, fill: '#f8fafc', fillOpacity: 0.25, stroke: 'currentColor', strokeWidth: 1.4 }),
        el('ellipse', { cx: 0, cy: 0, rx: 14, ry: 11, fill: '#fef3c7', fillOpacity: 0.7, stroke: '#64748b', strokeWidth: 1.3 }),
        // Polar thickenings (knobs)
        el('circle', { cx: -14, cy: 0, r: 2.5, fill: '#475569' }),
        el('circle', { cx: 14, cy: 0, r: 2.5, fill: '#475569' }),
        // Polar filaments into space between shells
        el('path', { d: 'M-14 0 Q-20 -9 -8 -14 M-14 0 Q-20 9 -8 14 M14 0 Q20 -9 8 -14 M14 0 Q20 9 8 14', fill: 'none', stroke: '#64748b', strokeWidth: 0.9 }),
        // 6 hooklets inside oncosphere
        el('line', { x1: -5, y1: -3, x2: -1, y2: -1, stroke: '#334155', strokeWidth: 1.3 }),
        el('line', { x1: 1, y1: -3, x2: 5, y2: -1, stroke: '#334155', strokeWidth: 1.3 }),
        el('line', { x1: -4, y1: 3, x2: 0, y2: 1, stroke: '#334155', strokeWidth: 1.3 }),
        el('line', { x1: 2, y1: 3, x2: 6, y2: 1, stroke: '#334155', strokeWidth: 1.3 }),
      );
  }
}
