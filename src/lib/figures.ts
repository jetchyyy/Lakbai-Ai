import type { CircuitFigure, Figure, GridPoint, LadderPart } from '../types/figure.ts';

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
    case 'picture':
      return f.alt;
    case 'plot':
      return list([
        `Graph of ${f.yLabel} against ${f.xLabel}`,
        ...f.series.map((s) => s.label ?? `curve from (${n(s.points[0][0])}, ${n(s.points[0][1])}) to (${n(s.points[s.points.length - 1][0])}, ${n(s.points[s.points.length - 1][1])})`),
        ...(f.marks ?? []).map((m) => `marked point ${m.label}`),
      ]);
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
    case 'picture':
      need(/^\/(civil|electrical)\/[a-z0-9-]+\.(webp|svg)$/.test(f.src), 'picture path is wrong');
      need(typeof f.alt === 'string' && f.alt.length > 10, 'picture needs an alt text');
      break;
    default:
      errors.push('unknown figure type');
  }
  return errors;
}
