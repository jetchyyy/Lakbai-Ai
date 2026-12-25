import { PLANT_NAMES } from '../../lib/figures';
import type { PlantFigure, PlantPart } from '../../types/figure';
import { add, mid, mul, pt, Sheet, SMALL, sub, textWidth, unit, W, wrap, type Pt } from './primitives';

const ROUND = new Set<PlantPart>(['pump', 'fan', 'generator', 'motor']);
const VALVES = new Set<PlantPart>(['valve', 'expansion-valve']);
const OPEN = new Set<PlantPart>(['in', 'out', 'junction']);

export function drawPlant(s: Sheet, f: PlantFigure) {
  const xs = [...new Set(f.parts.map((p) => p.at[0]))].sort((a, b) => a - b);
  const ys = [...new Set(f.parts.map((p) => p.at[1]))].sort((a, b) => a - b);
  const span = xs[xs.length - 1] - xs[0];
  const edge = (x: number) => (f.parts.some((p) => p.at[0] === x && !OPEN.has(p.kind)) ? 42 : 12);
  const l = edge(xs[0]);
  const X = (x: number) => (span ? l + ((x - xs[0]) / span) * (W - l - edge(xs[xs.length - 1])) : W / 2);
  const Y = (y: number) => (ys[ys.length - 1] - y) * 74;
  const pitch = xs.length > 1 ? Math.min(...xs.slice(1).map((x, i) => X(x) - X(xs[i]))) : 90;
  const at = new Map(f.parts.map((p) => [p.id, pt(X(p.at[0]), Y(p.at[1]))]));
  const kind = new Map(f.parts.map((p) => [p.id, p.kind]));
  const half = new Map<string, Pt>();

  for (const part of f.parts) {
    const c = at.get(part.id)!;
    const name = part.label ?? PLANT_NAMES[part.kind];
    if (part.kind === 'junction') {
      half.set(part.id, pt(0, 0));
      s.circle(c, 3, { fill: 'currentColor' });
      s.label(c.x, c.y - 13, name, { size: SMALL });
      continue;
    }
    if (part.kind === 'in' || part.kind === 'out') {
      half.set(part.id, pt(0, 0));
      s.label(c.x, c.y - 13, name, { size: SMALL, anchor: c.x < W * 0.25 ? 'start' : c.x > W * 0.75 ? 'end' : 'middle', maxWidth: 110 });
      continue;
    }
    if (ROUND.has(part.kind)) {
      half.set(part.id, pt(14, 14));
      s.circle(c, 14, { w: 1.8 });
      s.solid(c.x - 14, c.y - 14, c.x + 14, c.y + 14);
      const letter = part.kind === 'generator' || part.kind === 'motor';
      if (letter) s.label(c.x, c.y, PLANT_NAMES[part.kind], { size: SMALL, bold: true, bare: true, pin: true });
      else if (part.kind === 'pump') s.poly([pt(c.x - 7, c.y - 9), pt(c.x + 12, c.y), pt(c.x - 7, c.y + 9)], { w: 1.4, avoid: false });
      else for (const a of [90, 210, 330]) s.line(c, add(c, mul(pt(Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)), 10)), { w: 4, avoid: false });
      if (!letter || part.label) s.label(c.x, c.y + 24, name, { size: SMALL, push: pt(0, 1), maxWidth: 100 });
      continue;
    }
    if (VALVES.has(part.kind)) {
      half.set(part.id, pt(12, 8));
      s.poly([pt(c.x - 12, c.y - 8), pt(c.x + 12, c.y + 8), pt(c.x + 12, c.y - 8), pt(c.x - 12, c.y + 8)], { w: 1.8 });
      s.solid(c.x - 12, c.y - 8, c.x + 12, c.y + 8);
      s.label(c.x, c.y + 19, name, { size: SMALL, push: pt(0, 1), maxWidth: 80 });
      continue;
    }
    const max = Math.max(58, Math.min(104, pitch * 0.92));
    const lines = wrap(name, SMALL, max - 8);
    const w = Math.max(24, Math.min(max, Math.max(...lines.map((t) => textWidth(t, SMALL))) + 20) / 2);
    const h = Math.max(17, lines.length * 8.5 + 6);
    half.set(part.id, pt(w, h));
    s.solid(c.x - w, c.y - h, c.x + w, c.y + h);
    // a turbine widens and a compressor narrows in the direction of flow (left to right)
    const k = part.kind === 'turbine' ? 1 : part.kind === 'compressor' ? -1 : 0;
    const [a, b] = [k === 1 ? h * 0.62 : h * (k ? 1.25 : 1), k === -1 ? h * 0.62 : h * (k ? 1.25 : 1)];
    s.poly([pt(c.x - w, c.y - a), pt(c.x + w, c.y - b), pt(c.x + w, c.y + b), pt(c.x - w, c.y + a)], { w: 1.8 });
    if (['condenser', 'evaporator', 'heat-exchanger', 'heater'].includes(part.kind)) {
      const n = 8;
      s.poly(Array.from({ length: n + 1 }, (_, i) => pt(c.x - w + (2 * w * i) / n, c.y + h + 5 + (i % 2 ? 4 : -4) * (i === 0 || i === n ? 0 : 1))), { w: 1.2, closed: false });
      half.set(part.id, pt(w, h));
    }
    s.label(c.x, c.y, name, { size: SMALL, bare: true, pin: true, maxWidth: max - 8 });
  }

  // Several pipes on one side of a part are spaced along that side.
  const faces = new Map<string, number>();
  const uses = new Map<string, number>();
  type End = { id: string; toward: Pt };
  const side = ({ id, toward }: End) => {
    const d = sub(toward, at.get(id)!);
    const h = half.get(id)!;
    return Math.abs(d.x) * Math.max(h.y, 1) >= Math.abs(d.y) * Math.max(h.x, 1) ? (d.x > 0 ? 'r' : 'l') : d.y > 0 ? 'd' : 'u';
  };
  const routes = f.pipes.map((p) => {
    const a = at.get(p.from)!;
    const b = at.get(p.to)!;
    const straight = Math.abs(a.x - b.x) < 1 || Math.abs(a.y - b.y) < 1;
    const bend = straight ? undefined : p.route === 'vh' ? pt(a.x, b.y) : pt(b.x, a.y);
    return { p, bend, ends: [{ id: p.from, toward: bend ?? b }, { id: p.to, toward: bend ?? a }] as [End, End] };
  });
  for (const r of routes) for (const e of r.ends) faces.set(`${e.id}|${side(e)}`, (faces.get(`${e.id}|${side(e)}`) ?? 0) + 1);
  const leave = (e: End): Pt => {
    const c = at.get(e.id)!;
    const h = half.get(e.id)!;
    const where = side(e);
    const key = `${e.id}|${where}`;
    const n = faces.get(key)!;
    const i = uses.get(key) ?? 0;
    uses.set(key, i + 1);
    const free = !OPEN.has(kind.get(e.id)!) && !ROUND.has(kind.get(e.id)!) && !VALVES.has(kind.get(e.id)!);
    const slide = free ? (i - (n - 1) / 2) * Math.min(16, (2 * (where === 'l' || where === 'r' ? h.y : h.x)) / n) : 0;
    if (where === 'r' || where === 'l') return pt(c.x + (where === 'r' ? h.x : -h.x), c.y + slide);
    return pt(c.x + slide, c.y + (where === 'd' ? h.y : -h.y));
  };
  for (const { p, bend, ends } of routes) {
    const start = leave(ends[0]);
    const end = leave(ends[1]);
    // keep every run horizontal or vertical when an end was moved along its face
    const joints = bend
      ? [start, p.route === 'vh' ? pt(start.x, end.y) : pt(end.x, start.y), end]
      : Math.abs(at.get(p.from)!.y - at.get(p.to)!.y) < 1
        ? Math.abs(start.y - end.y) < 0.5 ? [start, end] : [start, pt((start.x + end.x) / 2, start.y), pt((start.x + end.x) / 2, end.y), end]
        : Math.abs(start.x - end.x) < 0.5 ? [start, end] : [start, pt(start.x, (start.y + end.y) / 2), pt(end.x, (start.y + end.y) / 2), end];
    const dash = p.dashed ? '5 4' : undefined;
    if (p.shaft) {
      for (let i = 1; i < joints.length; i++) {
        const u = unit(sub(joints[i], joints[i - 1]));
        const o = mul(pt(-u.y, u.x), 2);
        s.line(add(joints[i - 1], o), add(joints[i], o), { w: 1.1 });
        s.line(sub(joints[i - 1], o), sub(joints[i], o), { w: 1.1 });
      }
    } else {
      for (let i = 1; i < joints.length; i++) s.line(joints[i - 1], joints[i], { w: 1.7, dash });
      if (kind.get(p.to) !== 'junction') s.head(end, sub(end, joints[joints.length - 2]), 9);
    }
    if (!p.state) continue;
    // on the longest run, beside a vertical pipe and above a horizontal one
    let best = 1;
    for (let i = 2; i < joints.length; i++) if (runLength(joints, i) > runLength(joints, best)) best = i;
    const m = mid(joints[best - 1], joints[best]);
    const vertical = Math.abs(joints[best].x - joints[best - 1].x) < 1;
    s.label(m.x + (vertical ? 7 : 0), m.y - (vertical ? 0 : 11), p.state, { size: SMALL, bold: p.state.length < 3, anchor: vertical ? 'start' : 'middle', push: vertical ? pt(1, 0) : pt(0, -1), maxWidth: 96 });
  }
}

const runLength = (j: Pt[], i: number) => Math.hypot(j[i].x - j[i - 1].x, j[i].y - j[i - 1].y);
