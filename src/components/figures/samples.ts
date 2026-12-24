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
  {
    type: 'circuit', caption: 'Two-source DC network',
    elements: [
      { kind: 'voltage-source', from: [0, 0], to: [0, 3], label: '24 V' }, { kind: 'resistor', from: [0, 3], to: [3, 3], label: '4 Ω', current: 'I1' },
      { kind: 'resistor', from: [3, 3], to: [3, 0], label: '6 Ω' }, { kind: 'resistor', from: [3, 3], to: [6, 3], label: '3 Ω' },
      { kind: 'current-source', from: [6, 0], to: [6, 3], label: '2 A' }, { kind: 'wire', from: [0, 0], to: [3, 0] }, { kind: 'wire', from: [3, 0], to: [6, 0] },
    ],
    grounds: [[3, 0]],
  },
  {
    type: 'circuit', caption: 'Thevenin circuit with a dependent source',
    elements: [
      { kind: 'ac-source', from: [0, 0], to: [0, 3], label: '120∠0° V' }, { kind: 'impedance', from: [0, 3], to: [3, 3], label: '5 + j8 Ω', current: 'Ix' },
      { kind: 'dependent-current', from: [3, 0], to: [3, 3], label: '2Ix' }, { kind: 'capacitor', from: [3, 3], to: [6, 3], label: '−j4 Ω' },
      { kind: 'wire', from: [0, 0], to: [6, 0] },
    ],
    terminals: [{ at: [6, 3], label: 'a' }, { at: [6, 0], label: 'b' }],
  },
  {
    type: 'circuit', caption: 'Inverting amplifier',
    elements: [
      { kind: 'resistor', from: [0, 3], to: [2, 3], label: '10 kΩ' }, { kind: 'wire', from: [2, 3], to: [3, 3] }, { kind: 'wire', from: [2, 3], to: [2, 5] },
      { kind: 'resistor', from: [2, 5], to: [5, 5], label: '47 kΩ' }, { kind: 'wire', from: [5, 5], to: [5, 2] }, { kind: 'wire', from: [5, 2], to: [6, 2] }, { kind: 'wire', from: [3, 1], to: [3, 0] },
    ],
    parts: [{ kind: 'opamp', at: [4, 2] }], grounds: [[3, 0]], terminals: [{ at: [0, 3], label: 'vi' }, { at: [6, 2], label: 'vo' }],
  },
  {
    type: 'circuit', caption: 'Every two-terminal part',
    elements: [
      { kind: 'battery', from: [0, 0], to: [0, 2], label: '12 V' }, { kind: 'fuse', from: [0, 2], to: [2, 2], label: 'F1' }, { kind: 'switch', from: [2, 2], to: [4, 2], label: 'S' },
      { kind: 'ammeter', from: [4, 2], to: [6, 2] }, { kind: 'lamp', from: [6, 2], to: [6, 0], label: '60 W' }, { kind: 'diode', from: [6, 0], to: [4, 0], label: 'D1' },
      { kind: 'inductor', from: [4, 0], to: [2, 0], label: '5 mH' }, { kind: 'breaker', from: [2, 0], to: [0, 0], label: 'CB' }, { kind: 'voltmeter', from: [4, 2], to: [4, 0] }, { kind: 'zener', from: [2, 0], to: [2, 2], label: '5.1 V' },
    ],
  },
  {
    type: 'circuit', caption: 'Common-emitter stage',
    elements: [
      { kind: 'resistor', from: [5, 5], to: [5, 3], label: '2.2 kΩ' }, { kind: 'resistor', from: [2, 5], to: [2, 2], label: '220 kΩ' }, { kind: 'wire', from: [2, 5], to: [5, 5] }, { kind: 'wire', from: [2, 2], to: [4, 2] },
      { kind: 'wire', from: [5, 1], to: [5, 0] }, { kind: 'capacitor', from: [0, 2], to: [2, 2], label: '1 µF' },
    ],
    parts: [{ kind: 'npn', at: [5, 2], label: 'β = 100' }], grounds: [[5, 0]], terminals: [{ at: [0, 2], label: 'in' }], notes: [{ at: [3.5, 5], text: '+12 V' }],
  },
  {
    type: 'circuit', caption: 'Loaded transformer with a full-wave load',
    elements: [
      { kind: 'ac-source', from: [0, 0], to: [0, 2], label: '230 V' }, { kind: 'wire', from: [0, 2], to: [2, 2] }, { kind: 'wire', from: [0, 0], to: [2, 0] },
      { kind: 'scr', from: [4, 2], to: [6, 2], label: 'T1' }, { kind: 'motor', from: [6, 2], to: [6, 0], label: 'DC motor' }, { kind: 'wire', from: [4, 0], to: [6, 0] },
    ],
    parts: [{ kind: 'transformer', at: [3, 1], label: '2:1' }],
  },
  {
    type: 'oneline', caption: 'Three-bus system',
    buses: [{ id: '1', x: 0, y: 0, label: 'Bus 1' }, { id: '2', x: 4, y: 0, label: 'Bus 2' }, { id: '3', x: 8, y: 0, label: 'Bus 3' }],
    branches: [{ from: '1', to: '2', kind: 'transformer', label: '50 MVA, 10%' }, { from: '2', to: '3', kind: 'line', label: 'j0.15 pu', breakers: true }, { from: '2', to: '3', kind: 'line', label: 'j0.15 pu', breakers: true }],
    devices: [{ bus: '1', kind: 'generator', side: 'left', label: '50 MVA, 13.8 kV' }, { bus: '3', kind: 'load', side: 'right', label: '30 MW' }],
    fault: { bus: '3' },
  },
  {
    type: 'oneline', caption: 'Radial distribution feeder',
    buses: [{ id: 'S', x: 0, y: 4, label: '69 kV' }, { id: 'M', x: 0, y: 2, label: '13.8 kV' }, { id: 'L', x: 0, y: 0, label: '480 V' }],
    branches: [{ from: 'S', to: 'M', kind: 'transformer', label: '10 MVA, 7%' }, { from: 'M', to: 'L', kind: 'transformer', label: '1.5 MVA, 5.75%', breakers: true }],
    devices: [{ bus: 'S', kind: 'grid', side: 'up', label: '500 MVA short circuit' }, { bus: 'L', kind: 'motor', side: 'down', label: '400 hp' }, { bus: 'L', kind: 'capacitor', side: 'down', label: '200 kVAR' }],
  },
  {
    type: 'phasor', caption: 'Lagging load',
    phasors: [{ mag: 10, angle: 0, label: 'V' }, { mag: 7, angle: -36.9, label: 'I' }], arcs: [{ from: 0, to: -36.9, label: 'θ' }],
  },
  {
    type: 'phasor', caption: 'Generator voltage drop',
    phasors: [{ mag: 10, angle: 0, label: 'V' }, { mag: 5, angle: -30, label: 'I' }, { mag: 1.5, angle: -30, label: 'IR', from: 'V' }, { mag: 5, angle: 60, label: 'jIX', from: 'IR' }, { mag: 14.18, angle: 14.7, label: 'E' }],
    arcs: [{ from: 0, to: 14.7, label: 'δ' }, { from: 0, to: -30, label: 'θ' }],
  },
  {
    type: 'ladder', caption: 'Start-stop station with seal-in',
    rungs: [[{ kind: 'pb-nc', label: 'Stop' }, { parallel: [[{ kind: 'pb-no', label: 'Start' }], [{ kind: 'no', label: 'M' }]] }, { kind: 'overload', label: 'OL' }, { kind: 'coil', label: 'M' }], [{ kind: 'no', label: 'M' }, { kind: 'lamp', label: 'Run' }]],
  },
  {
    type: 'ladder', caption: 'Forward-reverse control', rails: ['230 V', 'N'],
    rungs: [
      [{ kind: 'pb-nc', label: 'Stop' }, { parallel: [[{ kind: 'pb-no', label: 'Fwd' }], [{ kind: 'no', label: 'F' }]] }, { kind: 'nc', label: 'R' }, { kind: 'coil', label: 'F' }],
      [{ parallel: [[{ kind: 'pb-no', label: 'Rev' }], [{ kind: 'no', label: 'R' }]] }, { kind: 'nc', label: 'F' }, { kind: 'timer-no', label: 'TR1' }, { kind: 'coil', label: 'R' }],
    ],
  },
  {
    type: 'logic', caption: 'Three-input circuit', inputs: ['A', 'B', 'C'],
    gates: [{ id: 'X', kind: 'nand', column: 0, row: 0.5, in: ['A', 'B'] }, { id: 'Y', kind: 'not', column: 0, row: 2, in: ['C'] }, { id: 'Z', kind: 'or', column: 1, row: 1.25, in: ['X', 'Y'] }],
    outputs: [{ from: 'Z', label: 'F' }],
  },
  {
    type: 'logic', caption: 'Half adder', inputs: ['A', 'B'],
    gates: [{ id: 'S1', kind: 'xor', column: 0, row: 0, in: ['A', 'B'] }, { id: 'C1', kind: 'and', column: 0, row: 1.4, in: ['A', 'B'] }],
    outputs: [{ from: 'S1', label: 'S' }, { from: 'C1', label: 'C' }],
  },
  {
    type: 'block', caption: 'Feedback loop',
    nodes: [
      { id: 'R', kind: 'input', at: [0, 1], label: 'R(s)' }, { id: 'e', kind: 'sum', at: [1.2, 1] }, { id: 'G', kind: 'block', at: [2.8, 1], label: '10/(s + 2)' },
      { id: 'p', kind: 'pickoff', at: [4.2, 1] }, { id: 'C', kind: 'output', at: [5.4, 1], label: 'C(s)' }, { id: 'H', kind: 'block', at: [2.8, 0], label: '0.5' },
    ],
    links: [{ from: 'R', to: 'e', sign: '+' }, { from: 'e', to: 'G' }, { from: 'G', to: 'p' }, { from: 'p', to: 'C' }, { from: 'p', to: 'H', route: 'vh' }, { from: 'H', to: 'e', sign: '-' }],
  },
  {
    type: 'block', caption: 'Two blocks in parallel',
    nodes: [
      { id: 'R', kind: 'input', at: [0, 1], label: 'R' }, { id: 'p', kind: 'pickoff', at: [1, 1] }, { id: 'G1', kind: 'block', at: [2.6, 2], label: 'G1' }, { id: 'G2', kind: 'block', at: [2.6, 0], label: 'G2' },
      { id: 's', kind: 'sum', at: [4.2, 1] }, { id: 'C', kind: 'output', at: [5.4, 1], label: 'C' },
    ],
    links: [{ from: 'R', to: 'p' }, { from: 'p', to: 'G1', route: 'vh' }, { from: 'p', to: 'G2', route: 'vh' }, { from: 'G1', to: 's', sign: '+' }, { from: 'G2', to: 's', sign: '-' }, { from: 's', to: 'C' }],
  },
];
