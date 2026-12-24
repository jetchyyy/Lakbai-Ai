import type { LogicFigure } from '../../types/figure';
import { arc } from './Circuit';
import { pt, Sheet, SMALL, W, type Pt } from './primitives';

type Gate = LogicFigure['gates'][number];

export function drawLogic(s: Sheet, f: LogicFigure) {
  const columns = Math.max(...f.gates.map((g) => g.column)) + 1;
  const left = 34;
  const right = W - 40;
  const pitch = (right - left - 10) / columns;
  const gw = Math.min(42, pitch * 0.58);
  const rows = Math.max(f.inputs.length - 1, ...f.gates.map((g) => g.row));
  const rowH = 46;
  const gh = 30;
  const out = new Map<string, Pt>();
  f.inputs.forEach((name, i) => {
    const p = pt(left, (f.inputs.length === 1 ? rows / 2 : (i * rows) / (f.inputs.length - 1)) * rowH);
    out.set(name, p);
    s.label(p.x - 8, p.y, name, { size: SMALL, bold: true, anchor: 'end', push: pt(-1, 0) });
  });
  // how far each signal runs along its own line, and where it turns off to a gate
  const runs = new Map<string, { reach: number; turn: boolean }[]>();
  const run = (name: string, reach: number, turn: boolean) => runs.set(name, [...(runs.get(name) ?? []), { reach, turn }]);
  // wires turning in front of the same column each get their own vertical lane
  const lanes = new Map<number, number>();
  for (const g of f.gates) {
    const x = left + 10 + g.column * pitch + (pitch - gw) * 0.62;
    const y = g.row * rowH;
    const bubble = g.kind === 'not' || g.kind === 'nand' || g.kind === 'nor' || g.kind === 'xnor';
    body(s, g.kind, x, y, gw, gh);
    if (bubble) s.circle(pt(x + gw + 3.5, y), 3.5, { w: 1.6 });
    s.solid(x, y - gh / 2, x + gw, y + gh / 2);
    out.set(g.id, pt(x + gw + (bubble ? 7 : 0), y));
    g.in.forEach((name, i) => {
      const from = out.get(name)!;
      const n = g.in.length;
      const ty = n === 1 ? y : y - gh / 2 + 6 + ((gh - 12) * i) / (n - 1);
      const curved = g.kind === 'or' || g.kind === 'nor' || g.kind === 'xor' || g.kind === 'xnor';
      const tx = x + (curved ? 5 : 0);
      if (Math.abs(from.y - ty) < 0.5) {
        s.line(from, pt(tx, ty), { w: 1.5 });
        run(name, tx, false);
      } else {
        const lane = lanes.get(g.column) ?? 0;
        lanes.set(g.column, lane + 1);
        const bend = Math.max(from.x + 6, x - 8 - (lane % 5) * 6);
        s.line(from, pt(bend, from.y), { w: 1.5 });
        s.line(pt(bend, from.y), pt(bend, ty), { w: 1.5 });
        s.line(pt(bend, ty), pt(tx, ty), { w: 1.5 });
        run(name, bend, true);
      }
    });
  }
  for (const o of f.outputs) {
    const p = out.get(o.from)!;
    s.line(p, pt(right + 8, p.y), { w: 1.5 });
    run(o.from, right + 8, false);
    s.label(right + 14, p.y, o.label, { size: SMALL, bold: true, anchor: 'start', push: pt(0, -1) });
  }
  // a signal used more than once is one node: mark every point where a branch leaves its line
  for (const [name, list] of runs) {
    const end = Math.max(...list.map((r) => r.reach));
    const atEnd = list.filter((r) => r.reach > end - 0.5).length;
    for (const r of list) {
      if (r.turn && (r.reach < end - 0.5 || atEnd > 1)) s.circle(pt(r.reach, out.get(name)!.y), 2.6, { fill: 'currentColor' });
    }
  }
}

function body(s: Sheet, kind: Gate['kind'], x: number, y: number, w: number, h: number) {
  const t = y - h / 2;
  const b = y + h / 2;
  if (kind === 'not') {
    s.poly([pt(x, t + 3), pt(x, b - 3), pt(x + w, y)], { w: 1.7 });
    return;
  }
  if (kind === 'and' || kind === 'nand') {
    const r = h / 2;
    s.poly([pt(x, b), pt(x, t), ...arc(pt(x + w - r, y), r, 90, -90)], { w: 1.7 });
    return;
  }
  const curve = (from: Pt, ctrl: Pt, to: Pt) => Array.from({ length: 11 }, (_, i) => {
    const k = i / 10;
    return pt((1 - k) ** 2 * from.x + 2 * k * (1 - k) * ctrl.x + k * k * to.x, (1 - k) ** 2 * from.y + 2 * k * (1 - k) * ctrl.y + k * k * to.y);
  });
  const tip = pt(x + w, y);
  const back = curve(pt(x, b), pt(x + 11, y), pt(x, t));
  s.poly([...curve(pt(x, t), pt(x + w * 0.65, t), tip), ...curve(tip, pt(x + w * 0.65, b), pt(x, b)), ...back], { w: 1.7 });
  if (kind === 'xor' || kind === 'xnor') s.poly(back.map((p) => pt(p.x - 5, p.y)), { w: 1.7, closed: false });
}
