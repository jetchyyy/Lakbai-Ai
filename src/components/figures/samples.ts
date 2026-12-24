import type { Figure } from '../../types/figure';

/** At least two of every figure type, used by the tests and for checking the drawings by eye. */
export const SAMPLE_FIGURES: Figure[] = [
  {
    type: 'beam', length: 10, caption: 'Overhanging beam',
    supports: [{ at: 0, kind: 'pin', label: 'A' }, { at: 7, kind: 'roller', label: 'B' }],
    loads: [
      { kind: 'distributed', from: 0, to: 4, w1: 0, w2: 18 },
      { kind: 'point', at: 5.5, value: 25 },
      { kind: 'point', at: 10, value: 10, label: 'P = 10 kN' },
      { kind: 'moment', at: 8.5, value: 15, clockwise: true },
    ],
  },
  {
    type: 'beam', length: 6, caption: 'Propped cantilever with an internal hinge',
    supports: [{ at: 0, kind: 'fixed', label: 'A' }, { at: 4, kind: 'hinge', label: 'C' }, { at: 6, kind: 'roller', label: 'B' }],
    loads: [{ kind: 'distributed', from: 0, to: 6, w1: 8 }, { kind: 'point', at: 2, value: 40 }, { kind: 'point', at: 2.3, value: 12 }, { kind: 'moment', at: 5, value: 9, clockwise: false }],
  },
  {
    type: 'truss', caption: 'Roof truss',
    joints: [{ id: 'A', x: 0, y: 0 }, { id: 'B', x: 4, y: 0 }, { id: 'C', x: 8, y: 0 }, { id: 'D', x: 4, y: 3 }],
    members: [['A', 'B'], ['B', 'C'], ['A', 'D'], ['D', 'C'], ['B', 'D']],
    supports: [{ at: 'A', kind: 'pin' }, { at: 'C', kind: 'roller' }],
    loads: [{ at: 'D', dir: 'down', value: 30 }, { at: 'D', dir: 'right', value: 12 }],
  },
  {
    type: 'truss', caption: 'Cantilever truss',
    joints: [{ id: 'A', x: 0, y: 0 }, { id: 'B', x: 0, y: 2 }, { id: 'C', x: 3, y: 2 }, { id: 'D', x: 6, y: 2 }, { id: 'E', x: 3, y: 0 }],
    members: [['B', 'C'], ['C', 'D'], ['A', 'E'], ['E', 'D'], ['B', 'E'], ['C', 'E']],
    supports: [{ at: 'A', kind: 'pin' }, { at: 'B', kind: 'pin' }],
    loads: [{ at: 'D', dir: 'down', value: 20 }, { at: 'C', dir: 'down', value: 15 }],
  },
  {
    type: 'frame', caption: 'Portal frame with fixed bases',
    joints: [{ id: 'A', x: 0, y: 0 }, { id: 'B', x: 0, y: 4 }, { id: 'C', x: 6, y: 4 }, { id: 'D', x: 6, y: 0 }],
    members: [{ from: 'A', to: 'B', w: { value: 5, dir: 'right' } }, { from: 'B', to: 'C', label: '2I', w: { value: 15, dir: 'down' } }, { from: 'C', to: 'D', label: 'I' }],
    supports: [{ at: 'A', kind: 'fixed' }, { at: 'D', kind: 'fixed' }],
    loads: [{ at: 'C', dir: 'left', value: 8 }],
  },
  {
    type: 'frame', caption: 'Bent with a roller',
    joints: [{ id: 'A', x: 0, y: 0 }, { id: 'B', x: 0, y: 3 }, { id: 'C', x: 4, y: 3 }],
    members: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }],
    supports: [{ at: 'A', kind: 'pin' }, { at: 'C', kind: 'roller' }],
    loads: [{ at: 'B', dir: 'right', value: 18, label: 'H = 18 kN' }],
  },
  { type: 'section', unit: 'mm', shape: { kind: 'tee', bf: 900, tf: 100, bw: 300, h: 600 }, stirrups: true, d: 530, bars: [{ count: 5, dia: 28, y: 70, label: '5-28 mm' }] },
  { type: 'section', unit: 'mm', shape: { kind: 'wide-flange', bf: 200, tf: 15, tw: 9, d: 400 }, caption: 'Steel section' },
  { type: 'section', unit: 'mm', shape: { kind: 'circle', d: 500 }, stirrups: true, bars: [{ count: 2, dia: 20, y: 60 }, { count: 2, dia: 20, y: 250 }, { count: 2, dia: 20, y: 440 }] },
  { type: 'section', unit: 'mm', shape: { kind: 'box', b: 250, h: 350, t: 12 } },
  { type: 'section', unit: 'mm', shape: { kind: 'circle', d: 300, di: 260 }, caption: 'Hollow pipe' },
  { type: 'section', unit: 'mm', shape: { kind: 'rect', b: 1000, h: 150 }, d: 125, bars: [{ count: 6, dia: 12, y: 25, label: '12 mm at 180 mm' }] },
  {
    type: 'connection', unit: 'mm', plate: { width: 200, height: 240, label: '12 mm plate' }, boltDia: 22,
    bolts: [{ x: 50, y: 40 }, { x: 150, y: 40 }, { x: 50, y: 120 }, { x: 150, y: 120 }, { x: 50, y: 200 }, { x: 150, y: 200 }],
    load: { x: 100, y: 0, dir: 'down', label: 'T = 300 kN' },
  },
  {
    type: 'connection', unit: 'mm', plate: { width: 250, height: 180 },
    welds: [{ x1: 0, y1: 0, x2: 150, y2: 0, label: '6 mm fillet' }, { x1: 0, y1: 0, x2: 0, y2: 180 }, { x1: 0, y1: 180, x2: 150, y2: 180, label: '150 mm' }],
    load: { x: 250, y: 90, dir: 'right', label: 'P' },
  },
  {
    type: 'wall', caption: 'Cantilever retaining wall',
    profile: [{ x: 0, y: 0 }, { x: 3.5, y: 0 }, { x: 3.5, y: 0.5 }, { x: 2.6, y: 0.5 }, { x: 2.4, y: 5 }, { x: 2, y: 5 }, { x: 2, y: 0.5 }, { x: 0, y: 0.5 }],
    left: [{ kind: 'soil', top: 5, label: 'γ = 18 kN/m³' }, { kind: 'soil', top: 2.5, label: 'γsat = 20 kN/m³' }],
    right: [{ kind: 'soil', top: 1.2 }],
    dims: [{ from: { x: 0, y: 0 }, to: { x: 3.5, y: 0 }, label: '3.5 m' }, { from: { x: 3.5, y: 0 }, to: { x: 3.5, y: 5 }, label: '5 m' }],
  },
  {
    type: 'wall', caption: 'Dam with water on both sides',
    profile: [{ x: 0, y: 0 }, { x: 8, y: 0 }, { x: 4, y: 10 }, { x: 2, y: 10 }],
    left: [{ kind: 'water', top: 9, label: '9 m' }], right: [{ kind: 'water', top: 3, label: '3 m' }],
  },
  {
    type: 'soil', footing: { width: 2, depth: 1.5 }, waterTable: 1.5, surcharge: 'q = 50 kPa',
    layers: [{ thickness: 1.5, name: 'Fill', kind: 'fill', props: ['γ = 17 kN/m³'] }, { thickness: 3, name: 'Dense sand', kind: 'sand', props: ['φ = 34°', 'γsat = 20 kN/m³'] }, { thickness: 2, name: 'Rock', kind: 'rock' }],
  },
  {
    type: 'soil', pile: { width: 0.4, length: 12 }, waterTable: 3,
    layers: [{ thickness: 4, name: 'Soft clay', kind: 'clay', props: ['cu = 30 kPa'] }, { thickness: 6, name: 'Stiff clay', kind: 'clay', props: ['cu = 90 kPa'] }, { thickness: 4, name: 'Gravel', kind: 'gravel', props: ['φ = 38°'] }],
  },
  { type: 'hydraulic', layout: { kind: 'channel', shape: 'circle', b: 1.2, y: 0.8 } },
  { type: 'hydraulic', layout: { kind: 'channel', shape: 'triangle', b: 0, y: 0.9, z: 1 } },
  { type: 'hydraulic', layout: { kind: 'channel', shape: 'rect', b: 4, y: 1.5 } },
  {
    type: 'hydraulic', caption: 'Three reservoirs',
    layout: {
      kind: 'pipes',
      reservoirs: [{ id: 'A', x: 0, elev: 120 }, { id: 'B', x: 600, elev: 100 }, { id: 'C', x: 900, elev: 70 }],
      nodes: [{ id: 'J', x: 450, elev: 60 }],
      pipes: [{ from: 'A', to: 'J', label: '1: 600 m, 300 mm' }, { from: 'B', to: 'J', label: '2: 300 m, 200 mm' }, { from: 'J', to: 'C', label: '3: 500 m, 250 mm' }],
    },
  },
  { type: 'hydraulic', layout: { kind: 'gate', topDepth: 0, height: 2.5, angle: 90, hinge: 'bottom' } },
  { type: 'survey', layout: { kind: 'horizontal-curve', angle: 48, labels: { R: 'R = 200 m', T: 'T', L: 'L', E: 'E', M: 'M', C: 'C' } } },
  { type: 'survey', layout: { kind: 'vertical-curve', g1: 4, g2: -2.5, labels: { L: 'L = 180 m' } } },
  {
    type: 'survey',
    layout: { kind: 'traverse', north: true, points: [{ id: '1', x: 0, y: 0 }, { id: '2', x: 80, y: 30 }, { id: '3', x: 40, y: 90 }], lines: [{ from: '1', to: '2', label: 'N 69° E, 85.4 m' }, { from: '2', to: '3', label: 'N 34° W, 72.1 m' }, { from: '3', to: '1' }] },
  },
  {
    type: 'plot', xLabel: 'x (m)', yLabel: 'Shear V (kN)',
    series: [{ points: [[0, 45], [3, 9], [3, -21], [6, -57]], fill: true, label: 'V' }],
    marks: [{ x: 3, y: 9, label: '9 kN' }],
  },
  {
    type: 'plot', xLabel: 'Water content (%)', yLabel: 'Dry unit weight (kN/m³)',
    series: [{ label: 'Standard Proctor', points: [[8, 16.2], [10, 17.1], [12, 17.8], [14, 17.4], [16, 16.5]] }, { label: 'Zero air voids', dashed: true, points: [[11, 20], [13, 19.2], [16, 18.1]] }],
  },
];
