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
  {
    type: 'cycle', caption: 'Ideal Rankine cycle', axes: 'Ts', dome: true,
    states: [{ id: '1', x: 8.4, y: 9 }, { id: '2', xOf: '1', y: 2 }, { id: '3', y: 2, on: 'liquid' }, { id: '4', x: 1.35, y: 2.7 }, { id: '5', y: 6, on: 'liquid' }, { id: '6', y: 6, on: 'vapor' }],
    paths: [{ from: '1', to: '2', label: 'Turbine' }, { from: '2', to: '3', label: 'Condenser' }, { from: '3', to: '4' }, { from: '4', to: '5', bulge: 'down' }, { from: '5', to: '6', label: 'Boiler' }, { from: '6', to: '1', bulge: 'down' }],
  },
  {
    type: 'cycle', caption: 'Vapor compression cycle', axes: 'Ph', dome: true,
    states: [{ id: '1', y: 2.6, on: 'vapor' }, { id: '2', x: 9.4, y: 6.4 }, { id: '3', y: 6.4, on: 'liquid' }, { id: '4', xOf: '3', y: 2.6 }],
    paths: [{ from: '1', to: '2', bulge: 'down', label: 'Compression' }, { from: '2', to: '3', label: 'Condensing, 1.0 MPa' }, { from: '3', to: '4' }, { from: '4', to: '1', label: 'Evaporating, 0.2 MPa' }],
  },
  {
    type: 'cycle', caption: 'Otto cycle', axes: 'Pv',
    states: [{ id: '1', x: 8.5, y: 1.2 }, { id: '2', x: 2, y: 4.6 }, { id: '3', x: 2, y: 9.2 }, { id: '4', x: 8.5, y: 2.8 }],
    paths: [{ from: '1', to: '2', bulge: 'down' }, { from: '2', to: '3', label: 'Q in' }, { from: '3', to: '4', bulge: 'down' }, { from: '4', to: '1', label: 'Q out' }],
  },
  {
    type: 'cycle', caption: 'Mixing, cooling and dehumidifying', axes: 'psychro',
    states: [{ id: 'O', x: 9, y: 6.6, label: 'outside' }, { id: 'R', x: 6.2, y: 3 }, { id: 'M', x: 7.32, y: 4.44 }, { id: 'S', x: 4.2, on: 'saturation', label: 'coil' }],
    paths: [{ from: 'O', to: 'R', dashed: true }, { from: 'M', to: 'S' }, { from: 'S', to: 'R', label: 'room line' }],
  },
  {
    type: 'plant', caption: 'Simple steam plant',
    parts: [{ id: 'B', kind: 'boiler', at: [0, 1] }, { id: 'T', kind: 'turbine', at: [2, 2] }, { id: 'G', kind: 'generator', at: [3, 2] }, { id: 'C', kind: 'condenser', at: [2, 1] }, { id: 'P', kind: 'pump', at: [1, 0] }],
    pipes: [{ from: 'B', to: 'T', route: 'vh', state: '1: 4 MPa, 400°C' }, { from: 'T', to: 'G', shaft: true }, { from: 'T', to: 'C', state: '2' }, { from: 'C', to: 'P', route: 'vh', state: '3' }, { from: 'P', to: 'B', state: '4' }],
  },
  {
    type: 'plant', caption: 'Gas turbine with regenerator',
    parts: [{ id: 'a', kind: 'in', at: [0, 0], label: 'Air' }, { id: 'C', kind: 'compressor', at: [1, 0] }, { id: 'X', kind: 'heat-exchanger', at: [1, 1], label: 'Regenerator' }, { id: 'K', kind: 'combustor', at: [2, 1] }, { id: 'T', kind: 'turbine', at: [3, 0] }, { id: 'f', kind: 'in', at: [2, 1.8], label: 'Fuel' }, { id: 'e', kind: 'out', at: [0, 1], label: 'Exhaust' }],
    pipes: [{ from: 'a', to: 'C', state: '1' }, { from: 'C', to: 'X', state: '2' }, { from: 'X', to: 'K', state: '3' }, { from: 'K', to: 'T', state: '4' }, { from: 'f', to: 'K' }, { from: 'C', to: 'T', shaft: true }, { from: 'X', to: 'e' }],
  },
  {
    type: 'plant', caption: 'Refrigeration system',
    parts: [{ id: 'C', kind: 'compressor', at: [2, 0.5] }, { id: 'K', kind: 'condenser', at: [1, 1] }, { id: 'V', kind: 'expansion-valve', at: [0, 0.5] }, { id: 'E', kind: 'evaporator', at: [1, 0] }, { id: 'M', kind: 'motor', at: [3, 0.5] }],
    pipes: [{ from: 'E', to: 'C', state: '1' }, { from: 'C', to: 'K', route: 'vh', state: '2' }, { from: 'K', to: 'V', state: '3' }, { from: 'V', to: 'E', route: 'vh', state: '4' }, { from: 'C', to: 'M', shaft: true }],
  },
  { type: 'machine', caption: 'Open belt drive', layout: { kind: 'belt', d1: 200, d2: 500, labels: { d1: '200 mm, 1750 rpm', d2: '500 mm', c: 'C = 1.5 m', t1: 'Slack side', t2: 'Tight side' } } },
  { type: 'machine', caption: 'Crossed belt drive', layout: { kind: 'belt', d1: 300, d2: 300, crossed: true, labels: { d1: 'A', d2: 'B', c: '2 m' } } },
  { type: 'machine', caption: 'Compound gear train', layout: { kind: 'gears', gears: [{ size: 20, label: 'A: 20T' }, { size: 50, label: 'B: 50T' }, { size: 25, label: 'C: 25T', onShaft: true }, { size: 60, label: 'D: 60T' }] } },
  { type: 'machine', caption: 'Internal gear set', layout: { kind: 'gears', internal: true, gears: [{ size: 18, label: 'Pinion, 18T' }, { size: 72, label: 'Ring gear, 72T' }] } },
  {
    type: 'machine', caption: 'Shaft with a pulley and a gear', unit: 'mm',
    layout: { kind: 'shaft', length: 900, bearings: [{ at: 0, label: 'A' }, { at: 700, label: 'B' }], wheels: [{ at: 300, size: 400, label: 'Pulley' }, { at: 900, size: 200, label: 'Gear' }], loads: [{ at: 300, dir: 'down', label: '4 kN' }, { at: 900, dir: 'down', label: '2.5 kN' }], dims: [0, 300, 700, 900] },
  },
  {
    type: 'machine', caption: 'Stepped shaft in torsion',
    layout: { kind: 'shaft', length: 1.2, bearings: [{ at: 0.1 }, { at: 1.1 }], steps: [{ from: 0, to: 0.5, dia: 60, label: '60 mm' }, { from: 0.5, to: 1.2, dia: 40, label: '40 mm' }], torques: [{ at: 0.25, label: 'T' }, { at: 0.95, label: 'T', reverse: true }], dims: [0, 0.5, 1.2] },
  },
  { type: 'machine', caption: 'Compression spring', layout: { kind: 'spring', coils: 6, labels: { load: '500 N', D: 'D = 50 mm', d: 'd = 6 mm', free: '120 mm' } } },
  { type: 'machine', caption: 'Tension spring', layout: { kind: 'spring', coils: 8, tension: true, labels: { load: 'F', D: '40 mm' } } },
  { type: 'machine', caption: 'Block brake', layout: { kind: 'block-brake', pivot: 300, force: 600, labels: { r: '150 mm', a: '300 mm', b: '600 mm', F: 'F = 400 N', c: 'μ = 0.3' } } },
  { type: 'machine', caption: 'Band brake', layout: { kind: 'band-brake', wrap: 240, labels: { r: '200 mm', wrap: '240° contact', t1: 'T1', t2: 'T2' } } },
  { type: 'machine', caption: 'Journal bearing', layout: { kind: 'journal', labels: { load: '10 kN', d: '80 mm', clearance: 'Clearance 0.08 mm' } } },
  { type: 'machine', caption: 'Thick cylinder', layout: { kind: 'cylinder', di: 100, do: 160, labels: { p: '20 MPa', di: '100 mm', do: '160 mm' } } },
  { type: 'machine', caption: 'Thin cylinder', layout: { kind: 'cylinder', di: 1200, do: 1224, labels: { p: '1.5 MPa', di: '1.2 m', t: 't = ?' } } },
  { type: 'machine', caption: 'Square key', layout: { kind: 'key', labels: { d: '50 mm', b: '12 mm', h: '12 mm', T: 'T' } } },
  {
    type: 'mechanism', caption: 'Slider-crank',
    layout: { kind: 'linkage', joints: [{ id: 'O', x: 0, y: 0, kind: 'ground' }, { id: 'A', x: 0.75, y: 1.3 }, { id: 'B', x: 5.6, y: 0, kind: 'slider' }], links: [{ from: 'O', to: 'A', label: '150 mm' }, { from: 'A', to: 'B', label: '500 mm' }], turn: { at: 'O', clockwise: false, label: '300 rpm' }, angles: [{ at: 'O', to: 'A', label: '60°' }], arrows: [{ at: 'B', dir: 'right', label: 'v = ?' }] },
  },
  {
    type: 'mechanism', caption: 'Four-bar linkage',
    layout: { kind: 'linkage', joints: [{ id: 'A', x: 0, y: 0, kind: 'ground' }, { id: 'B', x: 0.6, y: 1.5 }, { id: 'C', x: 4, y: 2.6 }, { id: 'D', x: 4.4, y: 0, kind: 'ground' }], links: [{ from: 'A', to: 'B', label: '40' }, { from: 'B', to: 'C', label: '90' }, { from: 'C', to: 'D', label: '70' }], turn: { at: 'A', clockwise: true } },
  },
  { type: 'mechanism', caption: 'Cam with roller follower', layout: { kind: 'cam', base: 40, lift: 20, follower: 'roller', offset: 10, labels: { base: 'Base circle 40 mm', lift: 'Lift 20 mm', offset: '10 mm' } } },
  { type: 'mechanism', caption: 'Cam with flat follower', layout: { kind: 'cam', base: 30, lift: 12, follower: 'flat', clockwise: true, labels: { base: '30 mm', lift: '12 mm' } } },
  { type: 'mechanism', caption: 'Planetary gears', layout: { kind: 'planetary', sun: 30, planet: 20, ring: 70, labels: { sun: 'Sun, 30T', planet: 'Planet, 20T', ring: 'Ring, 70T', arm: 'Arm' } } },
];
