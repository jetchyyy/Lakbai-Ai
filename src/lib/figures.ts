import type { BloodBankCell, BloodBankGridFigure, ForensicFigure, MicroscopyFigure, ParasiteEggKind, RbcInclusion, RbcShape, RidgeDetail, ChartFigure, RoadArm, RoadFigure, SignalFigure, CircuitFigure, CycleFigure, Figure, GridPoint, LadderPart, MachineFigure, MechanismFigure, PatternCell, PatternShape, PlantPart, UrineCastKind, UrineCrystalKind } from '../types/figure.ts';


/** Arms that exist in each layout. */
export const ROAD_ARMS: Record<RoadFigure['layout'], RoadArm[]> = {
  cross: ['N', 'E', 'S', 'W'],
  tee: ['E', 'S', 'W'],
  straight: ['N', 'S'],
  roundabout: ['N', 'E', 'S', 'W'],
};

export const ROAD_KINDS: string[] = ['car', 'motorcycle', 'jeepney', 'bus', 'truck', 'bicycle', 'ambulance', 'fire-truck', 'police'];

const n = (v: number) => String(Number(Number(v).toFixed(3)));
const list = (items: (string | undefined)[]) => items.filter(Boolean).join('; ');

/** Terminals of a multi-terminal part, in grid units. */
export function partTerminals(p: NonNullable<CircuitFigure['parts']>[number]): GridPoint[] {
  const [x, y] = p.at;
  if (p.kind === 'opamp') return [[x - 1, y + 1], [x - 1, y - 1], [x + 1, y]];
  if (p.kind === 'transformer') return [[x - 1, y + 1], [x - 1, y - 1], [x + 1, y + 1], [x + 1, y - 1]];
  return [[x - 1, y], [x, y + 1], [x, y - 1]];
}

/** Is `p` strictly between `a` and `b` on a horizontal or vertical run? */
export function onRun(p: GridPoint, a: GridPoint, b: GridPoint): boolean {
  const between = (v: number, x: number, y: number) => v > Math.min(x, y) && v < Math.max(x, y);
  return (a[1] === b[1] && p[1] === a[1] && between(p[0], a[0], b[0])) || (a[0] === b[0] && p[0] === a[0] && between(p[1], a[1], b[1]));
}

/** Saturation dome of a cycle sketch, in its 0..10 units. */
export const DOME = { top: 8.6, foot: 0.8 };
/** Half width of the dome at height y: 4 at the foot, 0 at the top. */
export const domeHalf = (y: number) => 4 * Math.sqrt(Math.max(0, 1 - ((y - DOME.foot) / (DOME.top - DOME.foot)) ** 1.6));
/** Saturation curve of the psychrometric sketch, x 0 to SATURATION_END. */
export const saturation = (x: number) => 0.7 + 0.42 * (Math.exp(x * 0.41) - 1);
export const SATURATION_END = 7.6;

/** Place of a cycle state in 0..10 units, or null when its data is incomplete. */
export function statePoint(st: CycleFigure['states'][number], all: CycleFigure['states'] = []): GridPoint | null {
  const ok = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 10;
  if (st.on === 'saturation') return ok(st.x) && st.x <= SATURATION_END ? [st.x, saturation(st.x)] : null;
  if (!ok(st.y)) return null;
  if (st.xOf !== undefined) {
    const other = all.find((o) => o.id === st.xOf && o.xOf === undefined);
    const at = other && statePoint(other);
    return at ? [at[0], st.y] : null;
  }
  if (st.on) return st.y >= DOME.foot && st.y <= DOME.top ? [5 + (st.on === 'liquid' ? -1 : 1) * domeHalf(st.y), st.y] : null;
  return ok(st.x) ? [st.x, st.y] : null;
}

export const PLANT_NAMES: Record<PlantPart, string> = {
  boiler: 'Boiler', turbine: 'Turbine', condenser: 'Condenser', pump: 'Pump', compressor: 'Compressor', combustor: 'Combustor',
  'expansion-valve': 'Expansion valve', evaporator: 'Evaporator', 'heat-exchanger': 'Heat exchanger', heater: 'Heater', 'cooling-tower': 'Cooling tower',
  tank: 'Tank', valve: 'Valve', generator: 'G', motor: 'M', engine: 'Engine', fan: 'Fan', box: 'Unit', in: '', out: '', junction: '',
};

/** A description of the figure, built only from its data (used as the drawing's aria-label). */
export function figureAlt(figure: Figure): string {
  try {
    const text = describe(figure);
    return figure.caption ? `${figure.caption}. ${text}` : text;
  } catch {
    return 'Engineering figure';
  }
}

function describe(f: Figure): string {
  const u = f.unit ?? (f.type === 'section' || f.type === 'connection' ? 'mm' : 'm');
  switch (f.type) {
    case 'beam':
      return list([
        `Beam ${n(f.length)} ${u} long`,
        ...f.supports.map((s) => `${s.kind === 'hinge' ? 'internal hinge' : `${s.kind} support`}${s.label ? ` ${s.label}` : ''} at ${n(s.at)} ${u}`),
        ...f.loads.map((l) =>
          l.kind === 'distributed'
            ? `distributed load ${l.label ?? (l.w2 === undefined || l.w2 === l.w1 ? `${n(l.w1)} kN/${u}` : `${n(l.w1)} to ${n(l.w2)} kN/${u}`)} from ${n(l.from)} to ${n(l.to)} ${u}`
            : l.kind === 'point'
              ? `${l.up ? 'upward' : 'downward'} point load ${l.label ?? (l.value === undefined ? '' : `${n(l.value)} kN`)} at ${n(l.at)} ${u}`
              : `${l.clockwise ? 'clockwise' : 'counterclockwise'} moment ${l.label ?? (l.value === undefined ? '' : `${n(l.value)} kN·${u}`)} at ${n(l.at)} ${u}`,
        ),
      ]);
    case 'truss':
    case 'frame':
      return list([
        `${f.type === 'truss' ? 'Truss' : 'Frame'} with joints ${f.joints.map((j) => `${j.id} (${n(j.x)}, ${n(j.y)})`).join(', ')} in ${u}`,
        `members ${f.members.map((m) => (Array.isArray(m) ? m.join('-') : `${m.from}-${m.to}${m.label ? ` ${m.label}` : ''}`)).join(', ')}`,
        ...f.supports.map((s) => `${s.kind === 'hinge' ? 'internal hinge' : `${s.kind} support`} at ${s.at}`),
        ...(f.type === 'frame' ? f.members.map((m) => m.w && `distributed load ${m.w.label ?? `${n(m.w.value)} kN/${u}`} acting ${m.w.dir} on ${m.from}-${m.to}`) : []),
        ...f.loads.map((l) => `load ${l.label ?? (l.value === undefined ? '' : `${n(l.value)} kN`)} acting ${l.dir} at ${l.at}`),
      ]);
    case 'section': {
      const s = f.shape;
      const shape =
        s.kind === 'rect' ? `Rectangular section ${n(s.b)} by ${n(s.h)} ${u}`
        : s.kind === 'tee' ? `Tee section, flange ${n(s.bf)} by ${n(s.tf)}, web ${n(s.bw)}, overall depth ${n(s.h)} ${u}`
        : s.kind === 'wide-flange' ? `Wide-flange section, flange ${n(s.bf)} by ${n(s.tf)}, web ${n(s.tw)}, depth ${n(s.d)} ${u}`
        : s.kind === 'circle' ? `Circular section, diameter ${n(s.d)} ${u}${s.di === undefined ? '' : `, inner diameter ${n(s.di)} ${u}`}`
        : `Box section ${n(s.b)} by ${n(s.h)} ${u}, wall ${n(s.t)} ${u}`;
      return list([
        shape,
        ...(f.bars ?? []).map((b) => `${n(b.count)} bars of ${n(b.dia)} ${u} diameter, ${n(b.y)} ${u} above the bottom face`),
        f.stirrups ? 'with stirrups' : undefined,
        f.d === undefined ? undefined : `effective depth ${n(f.d)} ${u}`,
      ]);
    }
    case 'connection':
      return list([
        `Connection plate ${n(f.plate.width)} by ${n(f.plate.height)} ${u}`,
        f.plate.label,
        f.bolts?.length ? `${f.bolts.length} bolts${f.boltDia === undefined ? '' : ` of ${n(f.boltDia)} ${u}`} at ${f.bolts.map((b) => `(${n(b.x)}, ${n(b.y)})`).join(', ')}` : undefined,
        ...(f.welds ?? []).map((w) => `weld ${w.label ?? ''} from (${n(w.x1)}, ${n(w.y1)}) to (${n(w.x2)}, ${n(w.y2)})`),
        f.load && `load ${f.load.label} acting ${f.load.dir} at (${n(f.load.x)}, ${n(f.load.y)})`,
      ]);
    case 'wall':
      return list([
        'Wall or dam section',
        ...(f.left ?? []).map((l) => `${l.kind} on the left up to ${n(l.top)} ${u}${l.label ? `, ${l.label}` : ''}`),
        ...(f.right ?? []).map((l) => `${l.kind} on the right up to ${n(l.top)} ${u}${l.label ? `, ${l.label}` : ''}`),
        ...(f.dims ?? []).map((d) => `dimension ${d.label}`),
      ]);
    case 'soil':
      return list([
        'Soil profile from the ground surface down',
        ...f.layers.map((l) => `${n(l.thickness)} ${u} of ${l.name}${l.props?.length ? ` (${l.props.join(', ')})` : ''}`),
        f.waterTable === undefined ? undefined : `water table at ${n(f.waterTable)} ${u}`,
        f.footing && `footing ${f.footing.widthLabel ? `(${f.footing.widthLabel})` : `${n(f.footing.width)} ${u} wide`} at ${n(f.footing.depth)} ${u} depth`,
        f.pile && `pile ${n(f.pile.width)} ${u} wide, ${n(f.pile.length)} ${u} long`,
        f.surcharge,
        ...(f.points ?? []).map((p) => `${p.label} at depth ${n(p.depth)} ${u}`),
      ]);
    case 'hydraulic': {
      const l = f.layout;
      if (l.kind === 'channel') {
        return `${l.shape} channel section, ${l.shape === 'circle' ? 'diameter' : 'bottom width'} ${l.labels?.b ?? `${n(l.b)} ${u}`}, water depth ${l.labels?.y ?? `${n(l.y)} ${u}`}${l.z === undefined ? '' : `, side slope ${l.labels?.z ?? `${n(l.z)}H : 1V`}`}`;
      }
      if (l.kind === 'gate') {
        return `Inclined gate ${l.label ?? `${n(l.height)} ${u} long`} at ${n(l.angle)} degrees to the horizontal, top edge ${n(l.topDepth)} ${u} below the water surface${l.hinge ? `, hinged at the ${l.hinge}` : ''}`;
      }
      return list([
        'Pipe system',
        ...l.reservoirs.map((r) => r.label ?? `reservoir ${r.id} at elevation ${n(r.elev)} ${u}`),
        ...l.nodes.map((p) => p.label ?? `junction ${p.id} at elevation ${n(p.elev)} ${u}`),
        ...l.pipes.map((p) => `pipe ${p.from} to ${p.to}${p.label ? ` ${p.label}` : ''}`),
      ]);
    }
    case 'survey': {
      const l = f.layout;
      if (l.kind === 'traverse') {
        return list([`Traverse with stations ${l.points.map((p) => p.id).join(', ')}`, ...l.lines.map((x) => `line ${x.from}-${x.to}${x.label ? ` ${x.label}` : ''}`)]);
      }
      if (l.kind === 'horizontal-curve') return list([`Horizontal curve with intersection angle ${n(l.angle)} degrees`, ...Object.values(l.labels ?? {})]);
      return list([`Vertical curve joining a ${n(l.g1)}% grade to a ${n(l.g2)}% grade`, l.labels?.L]);
    }
    case 'circuit': {
      const at = (p: GridPoint) => `(${n(p[0])}, ${n(p[1])})`;
      return list([
        `Circuit drawn on a grid, y up`,
        ...f.elements.map((e) => `${KIND_NAMES[e.kind] ?? e.kind.replace('-', ' ')}${e.label ? ` ${e.label}` : ''} from ${at(e.from)} to ${at(e.to)}${e.current ? `, arrow ${e.current} in that direction` : ''}`),
        ...(f.parts ?? []).map((p) => `${KIND_NAMES[p.kind]}${p.label ? ` ${p.label}` : ''} at ${at(p.at)} with ${PART_PINS[p.kind](p.flip === true).map((name, i) => `${name} ${at(partTerminals(p)[i])}`).join(', ')}`),
        ...(f.terminals ?? []).map((t) => `terminal ${t.label ?? ''} at ${at(t.at)}`),
        ...(f.grounds ?? []).map((g) => `ground at ${at(g)}`),
        ...(f.notes ?? []).map((t) => `${t.text} at ${at(t.at)}`),
      ]);
    }
    case 'oneline':
      return list([
        `Single-line diagram with buses ${f.buses.map((b) => b.label ?? b.id).join(', ')}`,
        ...f.branches.map((b) => `${b.kind} ${b.label ?? ''} between ${name(f, b.from)} and ${name(f, b.to)}${b.breakers ? ' with breakers at both ends' : ''}`),
        ...(f.devices ?? []).map((d) => `${d.kind === 'grid' ? 'grid connection' : d.kind} ${d.label ?? ''} at ${name(f, d.bus)}`),
        f.fault && `${f.fault.label ?? 'fault'} at ${name(f, f.fault.bus)}`,
      ]);
    case 'phasor':
      return list([
        'Phasor diagram, angles counterclockwise from the reference',
        ...f.phasors.map((p) => `${p.label} at ${n(p.angle)} degrees, drawn ${n(p.mag)} units long${p.from ? `, starting at the tip of ${p.from}` : ''}`),
        ...(f.arcs ?? []).map((a) => `angle ${a.label} from ${n(a.from)} to ${n(a.to)} degrees`),
      ]);
    case 'ladder':
      return list([`Ladder diagram between ${(f.rails ?? ['L1', 'L2']).join(' and ')}`, ...f.rungs.map((r, i) => `rung ${i + 1}: ${rungText(r)}`)]);
    case 'logic':
      return list([
        `Logic circuit with inputs ${f.inputs.join(', ')}`,
        ...f.gates.map((g) => `${g.id} is ${g.in.join(` ${g.kind.toUpperCase()} `)}${g.kind === 'not' ? ' inverted' : ''}`),
        ...f.outputs.map((o) => `output ${o.label} from ${o.from}`),
      ]);
    case 'block': {
      const of = (id: string) => f.nodes.find((x) => x.id === id)?.label ?? id;
      return list(['Block diagram', ...f.links.map((l) => `${of(l.from)} to ${of(l.to)}${l.sign ? ` (${l.sign === '-' ? 'minus' : 'plus'})` : ''}${l.label ? `, ${l.label}` : ''}`)]);
    }
    case 'cycle':
      return list([
        `${CYCLE_NAMES[f.axes]} sketch${f.dome ? ' with the saturation dome' : ''}`,
        ...f.states.map((s) => `state ${s.id}${s.label ? ` (${s.label})` : ''}${s.on ? ` on the ${s.on === 'saturation' ? 'saturation curve' : `saturated ${s.on} line`}` : ''} at ${pointText(statePoint(s, f.states))}`),
        ...f.paths.map((p) => `${p.from} to ${p.to}${p.label ? `, ${p.label}` : ''}`),
      ]);
    case 'plant': {
      const of = (id: string) => {
        const p = f.parts.find((x) => x.id === id);
        return p ? p.label ?? (p.kind === 'generator' || p.kind === 'motor' ? p.kind : PLANT_NAMES[p.kind] || p.id) : id;
      };
      return list(['Plant flow diagram', ...f.pipes.map((p) => `${of(p.from)} to ${of(p.to)}${p.shaft ? ' by shaft' : ''}${p.state ? `, ${p.state}` : ''}`)]);
    }
    case 'machine':
      return machineText(f.layout);
    case 'mechanism':
      return mechanismText(f.layout);
    case 'picture':
      return f.alt;
    case 'plot':
      return list([
        `Graph of ${f.yLabel} against ${f.xLabel}`,
        ...f.series.map((s) => s.label ?? `curve from (${n(s.points[0][0])}, ${n(s.points[0][1])}) to (${n(s.points[s.points.length - 1][0])}, ${n(s.points[s.points.length - 1][1])})`),
        ...(f.marks ?? []).map((m) => `marked point ${m.label}`),
      ]);
    case 'prescription':
      return list([
        f.kind === 'yellow-rx' ? 'PDEA yellow prescription' : f.kind === 'label' ? 'Pharmacy dispensing label' : 'Prescription',
        f.header,
        f.date ? `Date: ${f.date}` : undefined,
        f.patient ? `Patient: ${f.patient}` : undefined,
        ...f.rxLines,
        f.prescriber ? `Prescriber: ${f.prescriber}` : undefined,
        f.licenseNo ? `License No.: ${f.licenseNo}` : undefined,
        f.ptrNo ? `PTR No.: ${f.ptrNo}` : undefined,
        f.s2No ? `S2 No.: ${f.s2No}` : undefined,
        f.footer,
      ]);
    case 'chart':
      return chartText(f);
    case 'pattern':
      return patternText(f);
    case 'road':
      return roadText(f);
    case 'signal':
      return signalText(f);
    case 'forensic':
      return forensicText(f);
    case 'bloodBankGrid':
      return bloodBankGridText(f);
    case 'microscopy':
      return microscopyText(f);
  }
}

const ARM_WORD = { N: 'north', S: 'south', E: 'east', W: 'west' } as const;
const LAYOUT_WORD = { cross: 'Four-way intersection', tee: 'T-junction', straight: 'Straight road', roundabout: 'Roundabout with four roads' } as const;
const CENTER_WORD = {
  'broken-white': 'a broken white center line', 'solid-white': 'a solid white center line', 'broken-yellow': 'a broken yellow center line',
  'solid-yellow': 'a solid yellow center line', 'double-yellow': 'a double solid yellow center line',
  'solid-broken-yellow': 'a yellow center line, solid on the northbound side and broken on the other',
} as const;

/** What is drawn, never what it means. Vehicles are listed in the order given (the first is nearest the junction). */
function roadText(f: RoadFigure): string {
  const lanes = f.lanes ?? 1;
  const moves = { straight: 'going straight', left: 'turning left', right: 'turning right', 'u-turn': 'making a U-turn', overtake: 'moving into the opposite lane to pass', parked: 'parked at the road edge' } as const;
  return list([
    `Top view, north at the top, traffic keeps right: ${LAYOUT_WORD[f.layout].toLowerCase()} with ${lanes === 2 ? 'two lanes' : 'one lane'} each way and ${CENTER_WORD[f.center ?? 'broken-white']}`,
    ...(f.vehicles ?? []).map((v) => `vehicle ${v.label} is a ${v.kind.replace('-', ' ')} coming from the ${ARM_WORD[v.from]}${v.at === 'inside' ? ', already inside the junction' : ''}${v.move ? `, ${moves[v.move]}` : ''}${lanes === 2 && v.lane ? `, in lane ${v.lane}` : ''}`),
    ...(f.controls ?? []).map((c) => `${c.kind === 'stop' ? 'stop sign' : c.kind === 'give-way' ? 'give way sign' : `${c.kind} traffic light`} on the right-hand side of the ${ARM_WORD[c.arm]} road`),
    f.crosswalks?.length ? `crosswalk on the ${f.crosswalks.map((a) => ARM_WORD[a]).join(' and ')} road${f.crosswalks.length > 1 ? 's' : ''}` : undefined,
    f.pedestrian ? `a person on the ${ARM_WORD[f.pedestrian]} crosswalk` : undefined,
    f.yellowBox ? 'a yellow box with a cross painted in the junction' : undefined,
  ]);
}

function signalText(f: SignalFigure): string {
  const s = f.shown;
  if (s.kind === 'light') return `Vertical traffic light with the ${s.color} lamp lit${s.arrow ? ` as a ${s.arrow === 'up' ? 'straight-ahead' : s.arrow} arrow` : ''}${s.flashing ? ', flashing' : ''}`;
  if (s.kind === 'lane') return s.mark === 'red-x' ? 'Overhead lane signal showing a red cross' : 'Overhead lane signal showing a green arrow pointing down';
  return `Rear view of a car with the driver's left arm ${s.pose === 'left' ? 'stretched straight out of the window' : s.pose === 'right' ? 'out of the window, forearm bent upward' : 'out of the window, forearm pointing down'}`;
}

/** Describes what is seen without naming the pattern, detail or part being asked about. */
const PRINT_TEXT = {
  'plain-arch': 'ridges enter on one side, rise gently in the middle and leave on the other side',
  'tented-arch': 'ridges cross from side to side, with a sharp upright rise in the middle above one point where ridges part',
  loop: 'ridges enter on one side, turn back around one center and leave on the same side, with one point where ridges part',
  'plain-whorl': 'ridges circle fully around one center, between two points where ridges part at about the same level',
  'central-pocket': 'a small circling center inside ridges that turn back, with two points where ridges part, one much closer to the center',
  'double-loop': 'two separate groups of ridges curl around each other in an S shape, with two points where ridges part',
} as const;
const RIDGE_TEXT: Record<RidgeDetail, string> = {
  ending: 'a ridge that stops',
  bifurcation: 'one ridge that becomes two',
  dot: 'a tiny round mark between ridges',
  'short-ridge': 'a very short separate line between ridges',
  enclosure: 'a ridge that splits and joins again around a small space',
  spur: 'a small branch leaving a ridge',
  bridge: 'a short line joining two ridges',
};
const CARTRIDGE_SPOT = { bullet: 'the pointed front piece', case: 'the outer shell', powder: 'the grains inside', primer: 'the small cup at the center of the back end', rim: 'the edge at the back end' } as const;
const BARREL_SPOT = { land: 'a raised part of the bore', groove: 'a cut-back part of the bore', 'land-diameter': 'the distance across the bore between opposite raised parts', 'groove-diameter': 'the distance across the bore between opposite cut-back parts' } as const;
const BULLET_SPOT = { 'land-mark': 'one of the wide dark slanted marks', 'groove-mark': 'the area between two dark marks', base: 'the flat bottom end', nose: 'the rounded top end' } as const;
const TRACE_TEXT = { breathing: 'slow, even up-and-down waves', skin: 'one smooth line', cardio: 'small quick beats' } as const;

function forensicText(f: ForensicFigure): string {
  const s = f.shown;
  const marked = (label: string, what: string) => `${label} marks ${what}`;
  switch (s.kind) {
    case 'fingerprint':
      return list([`Fingerprint: ${PRINT_TEXT[s.pattern]}${s.pattern === 'loop' ? ` (${s.opens ?? 'left'} side of the picture)` : ''}`, ...(s.marks ?? []).map((m) => marked(m.label, m.at === 'core' ? 'the center of the turning ridges' : 'a point where ridges part'))]);
    case 'ridges':
      return list(['Close-up of friction ridges', ...s.details.map((d) => `panel ${d.label} circles ${RIDGE_TEXT[d.detail]}`)]);
    case 'cartridge':
      return list([`Cartridge cut open along its length, its back edge ${s.rim === 'rimmed' ? 'wider than the shell' : 'level with the shell, with a groove in front of it'}`, ...s.marks.map((m) => marked(m.label, CARTRIDGE_SPOT[m.part]))]);
    case 'barrel':
      return list([`Barrel seen from the muzzle with ${s.lands} raised and ${s.lands} cut-back parts`, ...s.marks.map((m) => marked(m.label, BARREL_SPOT[m.part]))]);
    case 'bullet':
      return list([`Fired bullet standing on its base, with marks that lean to the ${s.twist} going up`, ...(s.marks ?? []).map((m) => marked(m.label, BULLET_SPOT[m.part]))]);
    case 'polygraph':
      return list(['Chart with tracings over time', ...s.channels.map((c) => `tracing ${c.label}: ${TRACE_TEXT[c.trace]}`), ...s.questions.map((q) => `after question ${q.label}: ${q.reacts ? 'all tracings change clearly' : 'no clear change'}`)]);
  }
}

const BLOOD_BANK_CELLS = new Set<BloodBankCell>(['0', 'w+', '1+', '2+', '3+', '4+', 'mf', 'H', 'NT', '+']);

function bloodBankGridText(f: BloodBankGridFigure): string {
  return list([
    f.title ?? 'Blood bank reaction grid',
    `Columns: ${f.headers.join(', ')}`,
    ...f.rows.map((row) => `${row.label}: ${row.cells.join(', ')}`),
  ]);
}

/** Visual-only descriptions for microscopy specimens; never name the specimen. */
const RBC_SHAPE_TEXT: Record<RbcShape, string> = {
  discocyte: 'round pink cell with a pale center',
  spherocyte: 'small round uniformly dark pink cell with no pale center',
  target: 'round pink cell with a dark central dot inside a pale ring',
  sickle: 'elongated crescent-shaped pink cell with pointed ends',
  schistocyte: 'irregular angular pink cell fragments with sharp points',
  elliptocyte: 'elongated oval pink cell with a central pale area',
  teardrop: 'pear-shaped pink cell with one rounded end and one tapered point',
  burr: 'round pink cell with many short, even, blunt projections around the rim',
  acanthocyte: 'round pink cell with uneven, irregular thorn-like projections and no pale center',
  stomatocyte: 'round pink cell with a narrow slit-like pale center',
};

const RBC_INCLUSION_TEXT: Record<RbcInclusion, string> = {
  'howell-jolly': 'containing a single round dark purple dot off-center',
  'basophilic-stippling': 'containing many fine dark blue-purple dots scattered throughout',
  pappenheimer: 'containing a small cluster of dark blue-purple granules near the edge',
};

const CAST_TEXT: Record<UrineCastKind, string> = {
  hyaline: 'clear, colorless, smooth-sided cylinder with rounded ends',
  rbc: 'cylindrical matrix packed with small smooth red-pink round cells',
  wbc: 'cylindrical matrix packed with larger nucleated cells',
  granular: 'cylindrical matrix filled with fine and coarse dark granules',
  waxy: 'broad rigid cylinder with squared-off ends and margin cracks',
  fatty: 'cylindrical matrix containing bright, refractile round droplets',
};

const CRYSTAL_TEXT: Record<UrineCrystalKind, string> = {
  'calcium-oxalate-dihydrate': 'colorless square shapes crossed by diagonal lines like envelopes',
  'uric-acid': 'amber-brown diamond plates and a radiating rosette',
  'triple-phosphate': 'colorless elongated prism with beveled ends',
  cystine: 'colorless flat six-sided plates',
  tyrosine: 'fine brown-amber needles arranged in a tight sheaf',
  leucine: 'yellow-brown spheres with concentric rings and radial lines',
  cholesterol: 'colorless flat rectangular plates with notched corners',
  'ammonium-biurate': 'yellow-brown spheres covered with irregular thorn-like projections',
};

const EGG_TEXT: Record<ParasiteEggKind, string> = {
  'ascaris-fertilized': 'broadly oval golden-brown structure with a bumpy outer coat and single central mass',
  trichuris: 'barrel-shaped golden-brown structure with a clear plug at each pole',
  enterobius: 'asymmetrical D-shaped colorless structure with one flat side containing a folded larva',
  hookworm: 'oval colorless thin-shelled structure with a clear space around four clustered cells',
  'schistosoma-japonicum': 'broadly oval pale yellow structure with a tiny side knob',
  'schistosoma-mansoni': 'elongated oval pale yellow structure with a large side spine near one end',
  'schistosoma-haematobium': 'elongated oval pale yellow structure with a prominent end spine at one pole',
  taenia: 'round dark brown thick-shelled structure with radial lines and six small hooklets inside',
  diphyllobothrium: 'broadly oval yellow-brown structure with a cap line at one end and a tiny knob at the other',
  'hymenolepis-nana': 'oval colorless outer shell around an inner shell with two polar knobs, thread-like filaments, and six hooklets',
};

function microscopyText(f: MicroscopyFigure): string {
  return list([
    'Microscopy schematic',
    ...f.specimens.map((sp) => {
      if (sp.kind === 'rbc') {
        const inc = sp.inclusion ? `, ${RBC_INCLUSION_TEXT[sp.inclusion]}` : '';
        return `panel ${sp.label}: ${RBC_SHAPE_TEXT[sp.shape]}${inc}`;
      }
      if (sp.kind === 'urineCast') return `panel ${sp.label}: ${CAST_TEXT[sp.cast]}`;
      if (sp.kind === 'urineCrystal') return `panel ${sp.label}: ${CRYSTAL_TEXT[sp.crystal]}`;
      return `panel ${sp.label}: ${EGG_TEXT[sp.egg]}`;
    }),
  ]);
}

function chartText(f: ChartFigure): string {
  if (f.kind === 'table') {
    return list([
      f.title ?? 'Data table',
      `Columns: ${f.headers.join(', ')}`,
      ...f.rows.map((r, i) => `row ${i + 1}: ${r.map((v, j) => `${f.headers[j] ?? j}: ${v}`).join(', ')}`),
    ]);
  }
  if (f.kind === 'pie') {
    return list([
      f.title ?? 'Pie chart',
      ...f.slices.map((s) => `${s.label} ${n(s.percent)}%`),
    ]);
  }
  const unitNote = f.unit ? ` (${f.unit})` : '';
  return list([
    f.title ?? `${f.kind === 'bar' ? 'Bar' : 'Line'} chart`,
    f.axisLabel ? `Vertical axis: ${f.axisLabel}${unitNote}` : f.unit ? `Unit: ${f.unit}` : undefined,
    ...f.series.map((sr) => `${sr.name}: ${sr.values.map((v, i) => `${f.categories[i]} ${n(v)}`).join(', ')}`),
  ]);
}

function describeShape(s: PatternShape): string {
  const parts: string[] = [];
  if (s.count && s.count > 1) parts.push(String(s.count));
  if (s.size && s.size !== 'm') parts.push(s.size === 's' ? 'small' : 'large');
  if (s.fill && s.fill !== 'none') parts.push(s.fill);
  parts.push(s.kind);
  if (s.rotation) parts.push(`rotated ${n(s.rotation)}°`);
  if (s.position && s.position !== 'center') parts.push(`at ${s.position}`);
  return parts.join(' ');
}

function describeCell(cell: PatternCell): string {
  if (cell === '?') return 'unknown';
  if (cell.length === 0) return 'empty';
  return cell.map(describeShape).join(', ');
}

function patternText(f: Extract<Figure, { type: 'pattern' }>): string {
  const body = f.sequence
    ? [`Pattern sequence`, ...f.sequence.map((c, i) => `cell ${i + 1}: ${describeCell(c)}`)]
    : f.grid
      ? [
          `${f.grid.length}x${f.grid.length} pattern grid`,
          ...f.grid.flatMap((row, r) => row.map((c, col) => `row ${r + 1} col ${col + 1}: ${describeCell(c)}`)),
        ]
      : ['Pattern'];
  const letters = ['A', 'B', 'C', 'D'];
  return list([
    ...body,
    ...f.choices.map((c, i) => `Figure ${letters[i]}: ${describeCell(c)}`),
  ]);
}

const CYCLE_NAMES = { Ts: 'Temperature-entropy', Pv: 'Pressure-volume', Ph: 'Pressure-enthalpy', hs: 'Enthalpy-entropy', psychro: 'Psychrometric chart' };
const pointText = (p: GridPoint | null) => (p ? `(${n(p[0])}, ${n(p[1])})` : 'an unknown place');
const values = (labels?: Partial<Record<string, string>>) => Object.values(labels ?? {}).filter(Boolean).join(', ');
const way = (clockwise: boolean) => (clockwise ? 'clockwise' : 'counterclockwise');

function machineText(l: MachineFigure['layout']): string {
  switch (l.kind) {
    case 'belt':
      return list([`${l.crossed ? 'Crossed' : 'Open'} belt drive between two pulleys, the left one turning ${way(l.clockwise ?? true)}`, values(l.labels)]);
    case 'gears':
      return list(['Gear train from left to right', ...l.gears.map((g, i) => `${g.label}${i === 0 ? '' : g.onShaft ? ', on the same shaft as the gear before it' : l.internal && i === l.gears.length - 1 ? ', a ring gear meshing on the inside' : ', in mesh with the gear before it'}`)]);
    case 'shaft':
      return list([
        `Shaft ${n(l.length)} long`,
        ...(l.steps ?? []).map((x) => `${x.label ?? `diameter ${n(x.dia)}`} from ${n(x.from)} to ${n(x.to)}`),
        ...l.bearings.map((b) => `bearing ${b.label ?? ''} at ${n(b.at)}`),
        ...(l.wheels ?? []).map((w) => `wheel ${w.label ?? ''} at ${n(w.at)}`),
        ...(l.loads ?? []).map((p) => `load ${p.label} ${p.dir} at ${n(p.at)}`),
        ...(l.torques ?? []).map((t) => `torque ${t.label} at ${n(t.at)}`),
      ]);
    case 'spring':
      return list([`Helical ${l.tension ? 'tension' : 'compression'} spring`, values(l.labels)]);
    case 'block-brake':
      return list([`Block brake on a drum turning ${way(l.clockwise ?? true)}; lever pivot ${n(l.pivot)} left of the shoe and force ${n(l.force)} to its right`, values(l.labels)]);
    case 'band-brake':
      return list([`Band brake wrapped ${n(l.wrap)} degrees around a drum turning ${way(l.clockwise ?? true)}`, values(l.labels)]);
    case 'journal':
      return list(['Journal bearing cut across the shaft', values(l.labels)]);
    case 'cylinder':
      return list(['Cylinder under internal pressure, seen along its axis', values(l.labels)]);
    case 'key':
      return list(['Key between a shaft and a hub', values(l.labels)]);
  }
}

function mechanismText(l: MechanismFigure['layout']): string {
  switch (l.kind) {
    case 'linkage':
      return list([
        'Linkage',
        ...l.joints.map((j) => `${{ ground: 'fixed pivot', slider: 'slider', point: 'point', pin: 'pin' }[j.kind ?? 'pin']} ${j.id} at (${n(j.x)}, ${n(j.y)})`),
        ...l.links.map((k) => `link ${k.from}${k.to}${k.label ? ` ${k.label}` : ''}`),
        l.turn && `${l.turn.at} turns ${way(l.turn.clockwise)}${l.turn.label ? ` at ${l.turn.label}` : ''}`,
        ...(l.angles ?? []).map((a) => `angle ${a.label} at ${a.at}`),
        ...(l.arrows ?? []).map((a) => `${a.label} ${a.dir} at ${a.at}`),
      ]);
    case 'cam':
      return list([`Plate cam with a ${l.follower === 'flat' ? 'flat-faced' : l.follower} follower${l.offset ? ', offset from the cam centre' : ''}, turning ${way(l.clockwise ?? false)}`, values(l.labels)]);
    case 'planetary':
      return list([`Planetary gear set with ${l.planets ?? 3} planet${(l.planets ?? 3) === 1 ? '' : 's'}`, values(l.labels)]);
  }
}

const KIND_NAMES: Partial<Record<string, string>> = {
  wire: 'wire', 'voltage-source': 'DC voltage source (+ at the second point)', battery: 'battery (+ at the second point)', 'ac-source': 'AC source',
  'dependent-voltage': 'dependent voltage source (+ at the second point)', opamp: 'op amp', npn: 'NPN transistor', transformer: 'transformer', pnp: 'PNP transistor',
  diode: 'diode (cathode at the second point)', zener: 'zener diode (cathode at the second point)', led: 'LED (cathode at the second point)', scr: 'SCR (cathode at the second point)',
};
const PART_PINS: Record<NonNullable<CircuitFigure['parts']>[number]['kind'], (flip: boolean) => string[]> = {
  opamp: (flip) => (flip ? ['plus input', 'minus input', 'output'] : ['minus input', 'plus input', 'output']),
  npn: () => ['base', 'collector', 'emitter'],
  pnp: () => ['base', 'collector', 'emitter'],
  transformer: () => ['primary', 'primary', 'secondary', 'secondary'],
};
const name = (f: Extract<Figure, { type: 'oneline' }>, id: string) => f.buses.find((b) => b.id === id)?.label ?? id;
const PART_NAMES: Record<string, string> = {
  no: 'normally open contact', nc: 'normally closed contact', 'pb-no': 'normally open push button', 'pb-nc': 'normally closed push button',
  overload: 'overload contact', coil: 'coil', lamp: 'lamp', 'timer-no': 'timed normally open contact', 'timer-nc': 'timed normally closed contact',
};
const rungText = (parts: LadderPart[]): string =>
  parts.map((p) => ('parallel' in p ? `(${p.parallel.map(rungText).join(') in parallel with (')})` : `${PART_NAMES[p.kind]} ${p.label}`)).join(', then ');

/** Problems that would make the drawing wrong or impossible. Empty when the figure is fine. */
export function validateFigure(figure: Figure): string[] {
  try {
    return check(figure);
  } catch {
    return ['figure data is malformed'];
  }
}

const CIRCUIT_KINDS = new Set([
  'wire', 'resistor', 'inductor', 'capacitor', 'impedance', 'battery', 'voltage-source', 'ac-source', 'current-source', 'dependent-voltage', 'dependent-current',
  'diode', 'zener', 'led', 'scr', 'switch', 'fuse', 'breaker', 'lamp', 'ammeter', 'voltmeter', 'wattmeter', 'motor', 'generator',
]);

function check(f: Figure): string[] {
  const errors: string[] = [];
  const need = (ok: boolean, message: string) => {
    if (!ok) errors.push(message);
  };
  const finite = (...v: unknown[]) => v.every((x) => typeof x === 'number' && Number.isFinite(x));
  const optional = (v: unknown) => v === undefined || finite(v);
  const positive = (v: unknown) => finite(v) && (v as number) > 0;
  const some = (v: unknown, name: string): v is unknown[] => {
    const ok = Array.isArray(v) && v.length > 0;
    need(ok, `${name} is empty`);
    return ok;
  };
  const ids = (items: { id: string; x: number }[], name: string) => {
    const set = new Set(items.map((i) => i.id));
    need(set.size === items.length, `${name} ids repeat`);
    return set;
  };

  switch (f.type) {
    case 'beam': {
      need(positive(f.length), 'length must be positive');
      const on = (v: number) => finite(v) && v >= 0 && v <= f.length;
      if (some(f.supports, 'supports')) {
        for (const s of f.supports) {
          need(on(s.at), `support at ${s.at} is outside the beam`);
          need(['pin', 'roller', 'fixed', 'hinge'].includes(s.kind), 'unknown support kind');
          need(s.kind !== 'fixed' || s.at === 0 || s.at === f.length, 'a fixed support must be at an end');
        }
      }
      if (some(f.loads, 'loads')) {
        for (const l of f.loads) {
          if (l.kind === 'distributed') {
            need(on(l.from) && on(l.to), 'distributed load is outside the beam');
            need(l.from < l.to, 'distributed load has no length');
            need(finite(l.w1) && optional(l.w2), 'distributed load needs w1');
          } else {
            need(l.kind === 'point' || l.kind === 'moment', 'unknown load kind');
            need(on(l.at), `load at ${l.at} is outside the beam`);
            need(optional(l.value), 'load value is not a number');
          }
        }
      }
      for (const d of f.dims ?? []) need(on(d), `dimension mark ${d} is outside the beam`);
      break;
    }
    case 'truss':
    case 'frame': {
      if (!some(f.joints, 'joints')) break;
      for (const j of f.joints) need(finite(j.x, j.y), `joint ${j.id} has no position`);
      const known = ids(f.joints, 'joint');
      const joint = (id: string) => need(known.has(id), `unknown joint ${id}`);
      if (some(f.members, 'members')) {
        for (const m of f.members) {
          const [a, b] = Array.isArray(m) ? m : [m.from, m.to];
          joint(a);
          joint(b);
          need(a !== b, `member ${a}-${b} has no length`);
        }
      }
      if (f.type === 'frame') for (const m of f.members) need(!m.w || (finite(m.w.value) && ['down', 'left', 'right'].includes(m.w.dir)), 'member load is incomplete');
      if (some(f.supports, 'supports')) for (const s of f.supports) joint(s.at);
      for (const l of f.loads) {
        joint(l.at);
        need(['up', 'down', 'left', 'right'].includes(l.dir), 'unknown load direction');
        need(optional(l.value), 'load value is not a number');
      }
      break;
    }
    case 'section': {
      const s = f.shape;
      const sizes = Object.entries(s).filter(([k]) => k !== 'kind' && k !== 'di');
      for (const [k, v] of sizes) need(positive(v), `${k} must be positive`);
      need(['rect', 'tee', 'wide-flange', 'circle', 'box'].includes(s.kind), 'unknown shape');
      if (s.kind === 'tee') need(s.tf < s.h && s.bw <= s.bf, 'tee flange or web does not fit');
      if (s.kind === 'wide-flange') need(2 * s.tf < s.d && s.tw <= s.bf, 'flange or web does not fit');
      if (s.kind === 'circle' && s.di !== undefined) need(positive(s.di) && s.di < s.d, 'inner diameter does not fit');
      if (s.kind === 'box') need(2 * s.t < Math.min(s.b, s.h), 'box wall is too thick');
      need(f.material === undefined || ['concrete', 'plain'].includes(f.material), 'unknown section material');
      if (errors.length) break;
      const depth = s.kind === 'circle' || s.kind === 'wide-flange' ? s.d : s.h;
      if (f.bars && some(f.bars, 'bars')) {
        for (const b of f.bars) {
          need(positive(b.count) && Number.isInteger(b.count) && positive(b.dia) && finite(b.y), 'bar row is incomplete');
          need(b.y - b.dia / 2 >= 0 && b.y + b.dia / 2 <= depth, `bars at ${b.y} are outside the section`);
          const width =
            s.kind === 'circle' ? s.d
            : s.kind === 'tee' ? (b.y > s.h - s.tf ? s.bf : s.bw)
            : s.kind === 'wide-flange' ? s.bf : s.b;
          need(b.count * b.dia <= width, `${b.count} bars of ${b.dia} do not fit across the section`);
        }
      }
      if (f.d !== undefined) need(positive(f.d) && f.d <= depth, 'effective depth is outside the section');
      break;
    }
    case 'connection': {
      const { width, height } = f.plate;
      need(positive(width) && positive(height), 'plate sizes must be positive');
      const inside = (x: number, y: number) => finite(x, y) && x >= 0 && x <= width && y >= 0 && y <= height;
      if (f.bolts && some(f.bolts, 'bolts')) for (const b of f.bolts) need(inside(b.x, b.y), 'bolt is outside the plate');
      if (f.welds && some(f.welds, 'welds')) for (const w of f.welds) need(inside(w.x1, w.y1) && inside(w.x2, w.y2), 'weld is outside the plate');
      if (f.boltDia !== undefined) need(positive(f.boltDia), 'bolt diameter must be positive');
      if (f.load) need(finite(f.load.x, f.load.y) && ['up', 'down', 'left', 'right'].includes(f.load.dir), 'load is incomplete');
      break;
    }
    case 'wall': {
      if (some(f.profile, 'profile')) {
        need(f.profile.length >= 3, 'profile needs at least three points');
        for (const p of f.profile) need(finite(p.x, p.y), 'profile point has no position');
        const ys = f.profile.map((p) => p.y);
        need(new Set(ys).size > 1 && new Set(f.profile.map((p) => p.x)).size > 1, 'profile has no area');
        for (const l of [...(f.left ?? []), ...(f.right ?? [])]) need(finite(l.top) && l.top > Math.min(...ys), 'retained layer is below the base');
      }
      for (const d of f.dims ?? []) need(finite(d.from.x, d.from.y, d.to.x, d.to.y), 'dimension has no position');
      break;
    }
    case 'soil': {
      if (some(f.layers, 'layers')) for (const l of f.layers) need(positive(l.thickness), 'layer thickness must be positive');
      need(f.waterTable === undefined || (finite(f.waterTable) && f.waterTable >= 0), 'water table depth is wrong');
      if (f.footing) need(positive(f.footing.width) && positive(f.footing.depth), 'footing sizes must be positive');
      if (f.pile) need(positive(f.pile.width) && positive(f.pile.length), 'pile sizes must be positive');
      for (const p of f.points ?? []) need(finite(p.depth) && p.depth >= 0, 'point depth is wrong');
      break;
    }
    case 'hydraulic': {
      const l = f.layout;
      if (l.kind === 'channel') {
        need(positive(l.y), 'water depth must be positive');
        need(positive(l.b) || (l.shape === 'triangle' && l.b === 0 && positive(l.z)), 'width must be positive');
        need(l.z === undefined || (finite(l.z) && l.z >= 0), 'side slope is wrong');
        need(l.shape !== 'circle' || l.y <= l.b, 'water is deeper than the pipe');
        need(['rect', 'trapezoid', 'triangle', 'circle'].includes(l.shape), 'unknown channel shape');
      } else if (l.kind === 'gate') {
        need(positive(l.height), 'gate length must be positive');
        need(finite(l.topDepth) && l.topDepth >= 0, 'top depth is wrong');
        need(finite(l.angle) && l.angle > 0 && l.angle < 180, 'angle must be between 0 and 180');
      } else if (l.kind === 'pipes') {
        const known = ids([...l.reservoirs, ...l.nodes], 'reservoir and node');
        for (const p of [...l.reservoirs, ...l.nodes]) need(finite(p.x, p.elev), `${p.id} has no position`);
        if (some(l.pipes, 'pipes')) for (const p of l.pipes) need(known.has(p.from) && known.has(p.to), `unknown pipe end ${p.from}-${p.to}`);
      } else need(false, 'unknown hydraulic layout');
      break;
    }
    case 'survey': {
      const l = f.layout;
      if (l.kind === 'traverse') {
        if (!some(l.points, 'points')) break;
        const known = ids(l.points, 'station');
        for (const p of l.points) need(finite(p.x, p.y), `station ${p.id} has no position`);
        if (some(l.lines, 'lines')) for (const x of l.lines) need(known.has(x.from) && known.has(x.to), `unknown station in ${x.from}-${x.to}`);
      } else if (l.kind === 'horizontal-curve') need(finite(l.angle) && l.angle > 0 && l.angle < 180, 'angle must be between 0 and 180');
      else if (l.kind === 'vertical-curve') need(finite(l.g1, l.g2), 'grades are missing');
      else need(false, 'unknown survey layout');
      break;
    }
    case 'plot': {
      if (some(f.series, 'series')) {
        for (const s of f.series) need(Array.isArray(s.points) && s.points.length > 1 && s.points.every((p) => finite(p[0], p[1])), 'a series needs two or more points');
      }
      for (const m of f.marks ?? []) need(finite(m.x, m.y), 'mark has no position');
      break;
    }
    case 'circuit': {
      if (!some(f.elements, 'elements')) break;
      const point = (p: unknown): p is GridPoint => Array.isArray(p) && p.length === 2 && finite(p[0], p[1]);
      const parts = f.parts ?? [];
      for (const e of f.elements) {
        need(CIRCUIT_KINDS.has(e.kind), `unknown circuit part ${e.kind}`);
        if (!point(e.from) || !point(e.to)) { need(false, 'circuit part has no position'); continue; }
        const dx = Math.abs(e.from[0] - e.to[0]);
        const dy = Math.abs(e.from[1] - e.to[1]);
        need((dx === 0) !== (dy === 0), `${e.kind} ${e.label ?? ''} must be horizontal or vertical`);
        need(e.kind === 'wire' || dx + dy >= 1, `${e.kind} ${e.label ?? ''} is too short`);
      }
      for (const p of parts) need(['opamp', 'npn', 'pnp', 'transformer'].includes(p.kind) && point(p.at), 'unknown circuit part');
      if (errors.length) break;
      // every end must touch something, or the circuit has a loose wire
      const ends = [...f.elements.flatMap((e) => [e.from, e.to]), ...parts.flatMap(partTerminals), ...(f.terminals ?? []).map((t) => t.at), ...(f.grounds ?? [])];
      for (const e of [...f.elements.flatMap((x) => [x.from, x.to]), ...parts.flatMap(partTerminals), ...(f.grounds ?? []), ...(f.terminals ?? []).map((t) => t.at)]) {
        const touching = ends.filter((p) => p[0] === e[0] && p[1] === e[1]).length;
        need(touching > 1 || f.elements.some((x) => x.kind === 'wire' && onRun(e, x.from, x.to)), `loose end at (${e.join(', ')})`);
      }
      // two parts on the same stretch would be drawn on top of each other
      const runs = f.elements.map((e) => [e.from, e.to].map((p) => p.join(',')).sort().join('|'));
      need(new Set(runs).size === runs.length, 'two circuit parts share the same two points; move one with wires');
      break;
    }
    case 'oneline': {
      if (!some(f.buses, 'buses')) break;
      const known = ids(f.buses, 'bus');
      for (const b of f.buses) need(finite(b.x, b.y), `bus ${b.id} has no position`);
      for (const b of f.branches) {
        need(known.has(b.from) && known.has(b.to) && b.from !== b.to, `unknown bus in ${b.from}-${b.to}`);
        need(b.kind === 'line' || b.kind === 'transformer', 'unknown branch kind');
      }
      for (const d of f.devices ?? []) need(known.has(d.bus) && ['generator', 'motor', 'load', 'capacitor', 'grid'].includes(d.kind) && ['left', 'right', 'up', 'down'].includes(d.side), 'device is incomplete');
      if (f.fault) need(known.has(f.fault.bus), 'fault is on an unknown bus');
      break;
    }
    case 'phasor': {
      if (!some(f.phasors, 'phasors')) break;
      const seen = new Set<string>();
      for (const p of f.phasors) {
        need(positive(p.mag) && finite(p.angle), 'phasor needs a length and an angle');
        need(p.from === undefined || seen.has(p.from), `phasor ${p.label} starts at an unknown phasor`);
        need(Boolean(p.label) && !seen.has(p.label), 'phasor labels must be present and different');
        seen.add(p.label);
      }
      for (const a of f.arcs ?? []) need(finite(a.from, a.to) && a.from !== a.to, 'angle mark is wrong');
      break;
    }
    case 'ladder': {
      const kinds = Object.keys(PART_NAMES);
      const walk = (parts: LadderPart[]) => {
        need(Array.isArray(parts) && parts.length > 0, 'a rung or path is empty');
        for (const p of parts ?? []) {
          if ('parallel' in p) {
            need(p.parallel.length > 1, 'a parallel group needs two or more paths');
            p.parallel.forEach(walk);
          } else need(kinds.includes(p.kind) && typeof p.label === 'string', 'unknown ladder part');
        }
      };
      if (some(f.rungs, 'rungs')) for (const r of f.rungs) {
        walk(r as LadderPart[]);
        const across = (parts: LadderPart[]): number => parts.reduce((k, p) => k + ('parallel' in p ? Math.max(...p.parallel.map(across)) : 1), 0);
        need(across(r as LadderPart[]) <= 6, 'a rung has more than 6 parts in a row');
      }
      break;
    }
    case 'logic': {
      if (!some(f.inputs, 'inputs') || !some(f.gates, 'gates') || !some(f.outputs, 'outputs')) break;
      const known = new Set(f.inputs);
      for (const g of f.gates) {
        need(['and', 'or', 'not', 'nand', 'nor', 'xor', 'xnor'].includes(g.kind), 'unknown gate');
        need(g.kind === 'not' ? g.in.length === 1 : g.in.length >= 2, `${g.id} has the wrong number of inputs`);
        for (const i of g.in) need(known.has(i), `${g.id} uses ${i} before it exists`);
        need(finite(g.column, g.row) && g.column >= 0 && g.row >= 0, `${g.id} has no place`);
        known.add(g.id);
      }
      for (const o of f.outputs) need(known.has(o.from), `output from unknown ${o.from}`);
      break;
    }
    case 'block': {
      if (!some(f.nodes, 'nodes') || !some(f.links, 'links')) break;
      const known = new Set(f.nodes.map((x) => x.id));
      need(known.size === f.nodes.length, 'node ids repeat');
      for (const x of f.nodes) need(['block', 'sum', 'pickoff', 'input', 'output'].includes(x.kind) && finite(x.at?.[0], x.at?.[1]), `node ${x.id} is incomplete`);
      for (const l of f.links) need(known.has(l.from) && known.has(l.to) && l.from !== l.to, `unknown node in ${l.from}-${l.to}`);
      for (const x of f.nodes) {
        const enters = f.links.filter((l) => l.to === x.id).length;
        const leaves = f.links.filter((l) => l.from === x.id).length;
        need(x.kind === 'input' ? leaves > 0 : enters > 0, `${x.id} has nothing coming in`);
        need(x.kind === 'output' || leaves > 0, `${x.id} leads nowhere`);
      }
      break;
    }
    case 'cycle': {
      need(Object.keys(CYCLE_NAMES).includes(f.axes), 'unknown axes');
      need(!f.dome || ['Ts', 'Pv', 'Ph'].includes(f.axes), 'the dome belongs on Ts, Pv or Ph axes');
      if (!some(f.states, 'states')) break;
      const known = new Set(f.states.map((x) => x.id));
      need(known.size === f.states.length, 'state ids repeat');
      for (const x of f.states) {
        need(statePoint(x, f.states) !== null, `state ${x.id} has no place inside 0 to 10`);
        const at = statePoint(x, f.states);
        need(f.axes !== 'psychro' || !at || at[0] > SATURATION_END || at[1] <= saturation(at[0]) + 0.05, `state ${x.id} is above the saturation curve`);
        need(!x.on || (x.on === 'saturation' ? f.axes === 'psychro' : Boolean(f.dome)), `state ${x.id} sits on a curve that is not drawn`);
      }
      for (const p of f.paths ?? []) {
        need(known.has(p.from) && known.has(p.to) && p.from !== p.to, `unknown state in ${p.from}-${p.to}`);
        need(p.bulge === undefined || p.bulge === 'up' || p.bulge === 'down', 'bulge must be up or down');
      }
      break;
    }
    case 'plant': {
      if (!some(f.parts, 'parts') || !some(f.pipes, 'pipes')) break;
      const known = new Set(f.parts.map((x) => x.id));
      need(known.size === f.parts.length, 'part ids repeat');
      need(new Set(f.parts.map((x) => x.at?.join(','))).size === f.parts.length, 'two parts share a place');
      for (const x of f.parts) need(x.kind in PLANT_NAMES && finite(x.at?.[0], x.at?.[1]), `part ${x.id} is incomplete`);
      for (const p of f.pipes) {
        need(known.has(p.from) && known.has(p.to) && p.from !== p.to, `unknown part in ${p.from}-${p.to}`);
        for (const x of errors.length ? [] : f.parts) {
          const [a, b] = [p.from, p.to].map((id) => f.parts.find((y) => y.id === id)!.at);
          const bend: GridPoint = p.route === 'vh' ? [a[0], b[1]] : [b[0], a[1]];
          need(x.id === p.from || x.id === p.to || !(onRun(x.at, a, bend) || onRun(x.at, bend, b) || (x.at[0] === bend[0] && x.at[1] === bend[1])), `pipe ${p.from}-${p.to} runs through ${x.id}`);
        }
      }
      for (const x of f.parts) need(f.pipes.some((p) => p.from === x.id || p.to === x.id), `${x.id} is not connected`);
      need(new Set(f.parts.map((x) => x.at?.[0])).size <= 6, 'more than 6 columns do not fit on a phone');
      break;
    }
    case 'machine': {
      const l = f.layout;
      if (l.kind === 'belt') need(positive(l.d1) && positive(l.d2), 'pulley sizes must be positive');
      else if (l.kind === 'gears') {
        if (some(l.gears, 'gears')) for (const g of l.gears) need(positive(g.size) && Boolean(g.label), 'a gear needs a size and a label');
        need(l.gears.length >= 2 && l.gears.length <= 6, 'draw 2 to 6 gears');
        need(!l.gears[0]?.onShaft, 'the first gear has no gear before it');
        if (l.internal && l.gears.length > 1) need(l.gears[l.gears.length - 1].size > l.gears[l.gears.length - 2].size, 'the ring gear must be the larger one');
      } else if (l.kind === 'shaft') {
        need(positive(l.length), 'shaft length must be positive');
        const on = (v: number) => finite(v) && v >= 0 && v <= l.length;
        if (some(l.bearings, 'bearings')) for (const b of l.bearings) need(on(b.at), 'bearing is outside the shaft');
        for (const x of l.steps ?? []) need(on(x.from) && on(x.to) && x.from < x.to && positive(x.dia), 'shaft step is wrong');
        for (const x of [...(l.wheels ?? []), ...(l.loads ?? []), ...(l.torques ?? [])]) need(on(x.at), 'a wheel, load or torque is outside the shaft');
        for (const x of l.wheels ?? []) need(positive(x.size), 'wheel size must be positive');
        for (const x of l.loads ?? []) need(['up', 'down'].includes(x.dir) && Boolean(x.label), 'shaft load is incomplete');
        for (const x of l.dims ?? []) need(on(x), 'dimension mark is outside the shaft');
      } else if (l.kind === 'spring') need(positive(l.coils), 'coils must be positive');
      else if (l.kind === 'block-brake') need(positive(l.pivot) && positive(l.force), 'lever arms must be positive');
      else if (l.kind === 'band-brake') need(finite(l.wrap) && l.wrap >= 90 && l.wrap <= 300, 'wrap must be 90 to 300 degrees');
      else if (l.kind === 'cylinder') need(positive(l.di) && positive(l.do) && l.di < l.do, 'inner diameter must be smaller than the outer');
      else need(l.kind === 'journal' || l.kind === 'key', 'unknown machine layout');
      break;
    }
    case 'mechanism': {
      const l = f.layout;
      if (l.kind === 'linkage') {
        if (!some(l.joints, 'joints') || !some(l.links, 'links')) break;
        const known = ids(l.joints, 'joint');
        for (const j of l.joints) need(finite(j.x, j.y) && optional(j.angle), `joint ${j.id} has no position`);
        const joint = (id: string) => need(known.has(id), `unknown joint ${id}`);
        for (const k of l.links) { joint(k.from); joint(k.to); need(k.from !== k.to, 'a link has no length'); }
        if (l.turn) joint(l.turn.at);
        for (const a of l.angles ?? []) { joint(a.at); joint(a.to); }
        for (const a of l.arrows ?? []) { joint(a.at); need(['up', 'down', 'left', 'right'].includes(a.dir), 'unknown arrow direction'); }
      } else if (l.kind === 'cam') {
        need(positive(l.base) && positive(l.lift) && optional(l.offset), 'cam sizes must be positive');
        need(['knife', 'roller', 'flat'].includes(l.follower), 'unknown follower');
        need(Math.abs(l.offset ?? 0) < l.base, 'offset is outside the base circle');
      } else if (l.kind === 'planetary') {
        need(positive(l.sun) && positive(l.planet) && positive(l.ring), 'gear sizes must be positive');
        need(Math.abs(l.sun + 2 * l.planet - l.ring) < 1e-6 * l.ring, 'the ring must equal sun + 2 planets');
      } else need(false, 'unknown mechanism layout');
      break;
    }
    case 'picture':
      need(/^\/(civil|electrical|mechanical|signs)\/[a-z0-9-]+\.(webp|svg|png)$/.test(f.src), 'picture path is wrong');
      need(typeof f.alt === 'string' && f.alt.length > 10, 'picture needs an alt text');
      break;
    case 'prescription':
      need(['rx', 'yellow-rx', 'label'].includes(f.kind), 'unknown prescription kind');
      if (some(f.rxLines, 'rxLines')) {
        for (const line of f.rxLines) need(typeof line === 'string' && line.trim().length > 0, 'prescription line is empty');
      }
      break;
    case 'chart': {
      if (f.kind === 'table') {
        if (some(f.headers, 'headers')) {
          for (const h of f.headers) need(typeof h === 'string' && h.trim().length > 0, 'table header is empty');
        }
        if (some(f.rows, 'rows')) {
          for (const row of f.rows) {
            need(Array.isArray(row) && row.length === (f.headers?.length ?? 0), 'table row length must match headers');
            if (Array.isArray(row)) {
              for (const cell of row) need(typeof cell === 'string' || finite(cell), 'table cell must be string or finite number');
            }
          }
        }
      } else if (f.kind === 'bar' || f.kind === 'line') {
        if (some(f.categories, 'categories')) {
          for (const c of f.categories) need(typeof c === 'string' && c.trim().length > 0, 'chart category is empty');
        }
        if (some(f.series, 'series')) {
          need(f.series.length <= 4, 'chart supports at most 4 series');
          for (const sr of f.series) {
            need(typeof sr.name === 'string' && sr.name.trim().length > 0, 'chart series needs a name');
            need(Array.isArray(sr.values) && sr.values.length === (f.categories?.length ?? 0), 'series values must match categories');
            if (Array.isArray(sr.values)) {
              for (const v of sr.values) need(finite(v), 'chart value must be finite');
            }
          }
        }
      } else if (f.kind === 'pie') {
        if (some(f.slices, 'slices')) {
          let sum = 0;
          for (const sl of f.slices) {
            need(typeof sl.label === 'string' && sl.label.trim().length > 0, 'pie slice needs a label');
            need(positive(sl.percent), 'pie slice percent must be positive');
            sum += sl.percent;
          }
          need(Math.abs(sum - 100) <= 2, 'pie slices must total ~100%');
        }
      } else {
        need(false, 'unknown chart kind');
      }
      break;
    }
    case 'pattern': {
      const SHAPE_KINDS = new Set([
        'circle', 'square', 'triangle', 'diamond', 'pentagon', 'hexagon',
        'star', 'arrow', 'line', 'dot', 'cross', 'half-circle',
      ]);
      const POSITIONS = new Set([
        'top-left', 'top', 'top-right',
        'left', 'center', 'right',
        'bottom-left', 'bottom', 'bottom-right',
      ]);
      const SIZES = new Set(['s', 'm', 'l']);
      const FILLS = new Set(['none', 'solid', 'striped', 'half']);

      const checkShape = (sh: PatternShape) => {
        need(Boolean(sh) && SHAPE_KINDS.has(sh.kind), `unknown pattern shape ${sh?.kind}`);
        need(sh.position === undefined || POSITIONS.has(sh.position), `unknown pattern position ${sh.position}`);
        need(sh.size === undefined || SIZES.has(sh.size), `unknown pattern size ${sh.size}`);
        need(optional(sh.rotation), 'pattern rotation must be finite');
        need(sh.fill === undefined || FILLS.has(sh.fill), `unknown pattern fill ${sh.fill}`);
        need(sh.count === undefined || (Number.isInteger(sh.count) && sh.count >= 1 && sh.count <= 9), 'pattern count must be 1..9');
        need(!['arrow', 'line', 'cross'].includes(sh.kind) || !sh.fill || sh.fill === 'none', `no fill on ${sh.kind}: it has no inside, so its fill can't be seen`);
        need((sh.count ?? 1) <= 6 || (sh.position ?? 'center') === 'center', 'more than 6 shapes only fit in the center');
      };

      const checkCell = (cell: PatternCell, allowUnknown: boolean): number => {
        if (cell === '?') {
          need(allowUnknown, 'choices cannot be "?"');
          return 1;
        }
        need(Array.isArray(cell), 'pattern cell must be an array of shapes or "?"');
        if (Array.isArray(cell)) for (const sh of cell) checkShape(sh);
        return 0;
      };

      const hasSeq = Array.isArray(f.sequence);
      const hasGrid = Array.isArray(f.grid);
      need(hasSeq !== hasGrid, 'pattern must have either sequence or grid');
      let unknowns = 0;
      if (hasSeq) {
        need(f.sequence!.length >= 2, 'pattern sequence needs at least 2 cells');
        for (const c of f.sequence!) unknowns += checkCell(c, true);
      } else if (hasGrid) {
        const rows = f.grid!.length;
        need(rows === 2 || rows === 3, 'pattern grid must be 2x2 or 3x3');
        for (const row of f.grid!) {
          need(Array.isArray(row) && row.length === rows, 'pattern grid rows must match grid size');
          if (Array.isArray(row)) for (const c of row) unknowns += checkCell(c, true);
        }
      }
      need(unknowns === 1, 'pattern must have exactly one "?" cell');

      need(Array.isArray(f.choices) && f.choices.length === 4, 'pattern must have exactly 4 choices');
      if (Array.isArray(f.choices)) {
        const seen = new Set<string>();
        for (const ch of f.choices) {
          checkCell(ch, false);
          if (Array.isArray(ch)) {
            const key = canonicalCell(ch);
            need(!seen.has(key), 'pattern choices must be visually distinct');
            seen.add(key);
          }
        }
      }
      break;
    }
    case 'road': {
      const arms = ROAD_ARMS[f.layout];
      need(Boolean(arms), 'unknown road layout');
      if (!arms) break;
      need(f.center === undefined || ['broken-white', 'solid-white', 'broken-yellow', 'solid-yellow', 'double-yellow', 'solid-broken-yellow'].includes(f.center), 'unknown center line');
      need(f.lanes === undefined || f.lanes === 1 || f.lanes === 2, 'lanes must be 1 or 2');
      const vs = f.vehicles ?? [];
      need(vs.length <= 6, 'draw at most 6 vehicles');
      need(new Set(vs.map((v) => v.label)).size === vs.length, 'vehicle letters repeat');
      for (const v of vs) {
        need(/^[A-Z]$/.test(v.label), 'a vehicle letter is one capital letter');
        need(ROAD_KINDS.includes(v.kind), `unknown vehicle ${v.kind}`);
        need(arms.includes(v.from), `vehicle ${v.label} comes from an arm that does not exist`);
        need(v.move === undefined || ['straight', 'left', 'right', 'u-turn', 'overtake', 'parked'].includes(v.move), 'unknown move');
        need(v.lane === undefined || v.lane === 1 || (v.lane === 2 && f.lanes === 2), 'lane 2 needs a two-lane road');
        need(v.at === undefined || v.at === 'approach' || v.at === 'inside', 'unknown place');
        need(f.layout !== 'roundabout' || (v.move !== 'overtake' && v.move !== 'parked'), 'no overtaking or parking drawn on a roundabout');
        need(f.layout !== 'tee' || v.from !== 'N', 'a T-junction has no north road');
      }
      for (const c of f.controls ?? []) {
        need(arms.includes(c.arm) && ['stop', 'give-way', 'red', 'yellow', 'green'].includes(c.kind), 'a sign or light is on an arm that does not exist');
        need(f.layout !== 'straight', 'a straight road has no junction to control');
      }
      for (const a of f.crosswalks ?? []) need(arms.includes(a), 'a crosswalk is on an arm that does not exist');
      need(!f.pedestrian || (f.crosswalks ?? []).includes(f.pedestrian), 'a person needs a crosswalk');
      need(!f.yellowBox || f.layout === 'cross' || f.layout === 'tee', 'a yellow box needs a cross or T-junction');
      break;
    }
    case 'signal': {
      const s = f.shown;
      if (!s) { need(false, 'nothing is shown'); break; }
      if (s.kind === 'light') need(['red', 'yellow', 'green'].includes(s.color) && (s.arrow === undefined || ['left', 'right', 'up'].includes(s.arrow)), 'unknown light');
      else if (s.kind === 'lane') need(s.mark === 'red-x' || s.mark === 'green-arrow', 'unknown lane mark');
      else need(s.kind === 'hand' && ['left', 'right', 'stop'].includes(s.pose), 'unknown hand signal');
      break;
    }
    case 'forensic': {
      const s = f.shown;
      if (!s) { need(false, 'nothing is shown'); break; }
      const letters = (marks: { label: string }[]) => {
        need(marks.every((m) => /^[A-Z]$/.test(m.label)), 'labels must be single capital letters');
        need(new Set(marks.map((m) => m.label)).size === marks.length, 'labels must differ');
      };
      const oneEach = (keys: string[]) => need(new Set(keys).size === keys.length, 'the same part is marked twice');
      if (s.kind === 'fingerprint') {
        need(s.pattern in PRINT_TEXT, 'unknown print pattern');
        need(s.opens === undefined || ((s.opens === 'left' || s.opens === 'right') && s.pattern === 'loop'), 'opens is left or right, for loops only');
        const poles = { 'plain-arch': [0, 0], 'tented-arch': [1, 1], loop: [1, 1], 'plain-whorl': [2, 2], 'central-pocket': [2, 2], 'double-loop': [2, 2] }[s.pattern] ?? [0, 0];
        need((s.marks ?? []).every((m) => (m.at === 'core' || m.at === 'delta') && (m.n ?? 1) <= poles[m.at === 'core' ? 0 : 1]), 'this pattern has no such core or delta');
        letters(s.marks ?? []);
        oneEach((s.marks ?? []).map((m) => `${m.at}${m.n ?? 1}`));
      } else if (s.kind === 'ridges') {
        need(Array.isArray(s.details) && s.details.length >= 1 && s.details.length <= 4, 'ridges needs 1 to 4 details');
        need((s.details ?? []).every((d) => d.detail in RIDGE_TEXT), 'unknown ridge detail');
        letters(s.details ?? []);
      } else if (s.kind === 'cartridge') {
        need(s.rim === 'rimless' || s.rim === 'rimmed', 'unknown rim');
        need((s.marks ?? []).every((m) => m.part in CARTRIDGE_SPOT), 'unknown cartridge part');
        letters(s.marks ?? []);
        oneEach((s.marks ?? []).map((m) => m.part));
      } else if (s.kind === 'barrel') {
        need([4, 6, 8].includes(s.lands), 'lands must be 4, 6 or 8');
        need((s.marks ?? []).every((m) => m.part in BARREL_SPOT), 'unknown barrel part');
        letters(s.marks ?? []);
        oneEach((s.marks ?? []).map((m) => m.part));
      } else if (s.kind === 'bullet') {
        need(s.twist === 'left' || s.twist === 'right', 'unknown twist');
        need((s.marks ?? []).every((m) => m.part in BULLET_SPOT), 'unknown bullet part');
        letters(s.marks ?? []);
        oneEach((s.marks ?? []).map((m) => m.part));
      } else if (s.kind === 'polygraph') {
        need(Array.isArray(s.channels) && s.channels.length >= 1 && s.channels.length <= 3 && s.channels.every((c) => c.trace in TRACE_TEXT), 'polygraph needs 1 to 3 known channels');
        letters(s.channels ?? []);
        oneEach((s.channels ?? []).map((c) => c.trace));
        need(Array.isArray(s.questions) && s.questions.length >= 1 && s.questions.length <= 5 && s.questions.every((q) => /^.{1,4}$/.test(q.label)), 'polygraph needs 1 to 5 questions with short labels');
      } else need(false, 'unknown forensic drawing');
      break;
    }
    case 'bloodBankGrid': {
      need(Array.isArray(f.headers) && f.headers.length > 0, 'bloodBankGrid needs headers');
      if (Array.isArray(f.headers)) {
        for (const h of f.headers) need(typeof h === 'string' && h.trim().length > 0, 'bloodBankGrid header is empty');
      }
      if (f.groups !== undefined) {
        need(Array.isArray(f.groups) && f.groups.length > 0, 'bloodBankGrid groups must be non-empty');
        if (Array.isArray(f.groups)) {
          let spanSum = 0;
          for (const g of f.groups) {
            need(typeof g.label === 'string' && g.label.trim().length > 0, 'bloodBankGrid group needs a label');
            need(Number.isInteger(g.span) && g.span > 0, 'bloodBankGrid group span must be a positive integer');
            spanSum += g.span;
          }
          need(spanSum === (f.headers?.length ?? 0), 'bloodBankGrid group spans must sum to headers.length');
        }
      }
      need(Array.isArray(f.rows) && f.rows.length > 0, 'bloodBankGrid needs rows');
      if (Array.isArray(f.rows)) {
        for (const row of f.rows) {
          need(typeof row.label === 'string' && row.label.trim().length > 0, 'bloodBankGrid row needs a label');
          need(Array.isArray(row.cells) && row.cells.length === (f.headers?.length ?? 0), 'bloodBankGrid row cells must match headers');
          if (Array.isArray(row.cells)) {
            for (const c of row.cells) need(BLOOD_BANK_CELLS.has(c), `unknown bloodBankGrid cell ${c}`);
          }
        }
      }
      break;
    }
    case 'microscopy': {
      need(Array.isArray(f.specimens) && f.specimens.length >= 1 && f.specimens.length <= 4, 'microscopy needs 1 to 4 specimens');
      if (Array.isArray(f.specimens)) {
        need(f.specimens.every((sp) => /^[A-Z]$/.test(sp.label)), 'specimen labels must be single capital letters');
        need(new Set(f.specimens.map((sp) => sp.label)).size === f.specimens.length, 'specimen labels must differ');
        for (const sp of f.specimens) {
          if (sp.kind === 'rbc') {
            need(sp.shape in RBC_SHAPE_TEXT, `unknown rbc shape ${sp.shape}`);
            need(sp.inclusion === undefined || sp.inclusion in RBC_INCLUSION_TEXT, `unknown rbc inclusion ${sp.inclusion}`);
          } else if (sp.kind === 'urineCast') {
            need(sp.cast in CAST_TEXT, `unknown urine cast ${sp.cast}`);
          } else if (sp.kind === 'urineCrystal') {
            need(sp.crystal in CRYSTAL_TEXT, `unknown urine crystal ${sp.crystal}`);
          } else if (sp.kind === 'parasiteEgg') {
            need(sp.egg in EGG_TEXT, `unknown parasite egg ${sp.egg}`);
          } else {
            need(false, 'unknown microscopy specimen kind');
          }
        }
      }
      break;
    }
    default:
      errors.push('unknown figure type');
  }
  return errors;
}

function symmetryPeriod(kind: PatternShape['kind'], fill: PatternShape['fill']): number {
  const f = fill ?? 'none';
  if (f === 'half') return 360;
  if (f === 'striped') {
    return kind === 'circle' || kind === 'dot' || kind === 'square' || kind === 'diamond' || kind === 'hexagon' || kind === 'line' || kind === 'cross'
      ? 180
      : 360;
  }
  switch (kind) {
    case 'circle':
    case 'dot':
      return 0;
    case 'square':
    case 'cross':
      return 90;
    case 'diamond':
    case 'line':
      return 180;
    case 'triangle':
      return 120;
    case 'pentagon':
    case 'star':
      return 72;
    case 'hexagon':
      return 60;
    case 'arrow':
    case 'half-circle':
      return 360;
  }
}

function canonicalCell(shapes: PatternShape[]): string {
  return shapes
    .map((sh) => {
      const period = symmetryPeriod(sh.kind, sh.fill);
      const rawRot = sh.rotation ?? 0;
      const rot = period === 0 ? 0 : (((rawRot % period) + period) % period);
      const normRot = Math.abs(rot - period) < 1e-6 ? 0 : Number(rot.toFixed(3));
      return `${sh.kind}|${sh.position ?? 'center'}|${sh.size ?? 'm'}|${normRot}|${sh.fill ?? 'none'}|${sh.count ?? 1}`;
    })
    .sort()
    .join(';');
}
