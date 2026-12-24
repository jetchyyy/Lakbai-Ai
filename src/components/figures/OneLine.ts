import type { OneLineFigure } from '../../types/figure';
import { add, fit, mid, mul, pt, Sheet, SMALL, sub, unit, W, type Pt } from './primitives';

const SIDES = { left: pt(-1, 0), right: pt(1, 0), up: pt(0, -1), down: pt(0, 1) };

/** Buses are vertical bars when the system runs left to right, horizontal when it runs top to bottom. */
export function drawOneLine(s: Sheet, f: OneLineFigure) {
  const devices = f.devices ?? [];
  const xs = f.buses.map((b) => b.x);
  const ys = f.buses.map((b) => b.y);
  const has = (side: string) => devices.some((d) => d.side === side);
  const room = (has('left') ? 58 : 14) + (has('right') ? 58 : 14);
  const view = fit(f.buses.map((b) => pt(b.x, b.y)), W - room - 16, 170, { minW: 70, minH: ys.every((y) => y === ys[0]) ? 0 : 80 });
  const shift = ((has('left') ? 1 : 0) - (has('right') ? 1 : 0)) * 22;
  const at = new Map(f.buses.map((b) => { const p = view.map(pt(b.x, b.y)); return [b.id, pt(p.x + shift, p.y)] as const; }));
  const sideways = Math.max(...xs) - Math.min(...xs) >= Math.max(...ys) - Math.min(...ys);
  const along = sideways ? pt(0, 1) : pt(1, 0);

  const pairs = new Map<string, number>();
  const count = (a: string, b: string) => f.branches.filter((x) => (x.from === a && x.to === b) || (x.from === b && x.to === a)).length;
  const reach = new Map<string, number>(f.buses.map((b) => [b.id, 24]));
  for (const b of f.branches) {
    const k = [b.from, b.to].sort().join('|');
    const i = pairs.get(k) ?? 0;
    pairs.set(k, i + 1);
    const total = count(b.from, b.to);
    const off = (i - (total - 1) / 2) * 44;
    if (total > 1) for (const id of [b.from, b.to]) reach.set(id, Math.max(reach.get(id)!, (total - 1) * 22 + 12));
    let p = add(at.get(b.from)!, mul(along, off));
    let q = add(at.get(b.to)!, mul(along, off));
    // a bus that sits further along the bar direction is reached from the bar's end, straight across
    const d = sub(q, p);
    const u = unit(d);
    const c = mid(p, q);
    const normal = pt(u.y, -u.x);
    if (b.kind === 'transformer') {
      const gap = 8;
      s.line(p, add(c, mul(u, -gap - 10)), { w: 1.6 });
      s.line(add(c, mul(u, gap + 10)), q, { w: 1.6 });
      for (const k2 of [-1, 1]) {
        const centre = add(c, mul(u, k2 * 7));
        s.circle(centre, 11, { w: 1.6 });
        s.solid(centre.x - 11, centre.y - 11, centre.x + 11, centre.y + 11);
      }
    } else s.line(p, q, { w: 1.6 });
    if (b.breakers) {
      for (const end of [add(p, mul(u, 13)), sub(q, mul(u, 13))]) {
        s.poly([add(end, pt(-4.5, -4.5)), add(end, pt(4.5, -4.5)), add(end, pt(4.5, 4.5)), add(end, pt(-4.5, 4.5))], { w: 1.4, fill: 'currentColor' });
      }
    }
    const up = normal.y > 0 ? mul(normal, -1) : normal;
    const flat = Math.abs(u.y) < 0.5;
    const t = add(c, mul(flat ? up : pt(1, 0), b.kind === 'transformer' ? 22 : 13));
    s.label(t.x, t.y, b.label, { size: SMALL, anchor: flat ? 'middle' : 'start', push: flat ? up : pt(1, 0), maxWidth: 104 });
    p = q = c;
  }

  for (const b of f.buses) {
    const p = at.get(b.id)!;
    const r = reach.get(b.id)!;
    s.line(sub(p, mul(along, r)), add(p, mul(along, r)), { w: 4.5 });
    const end = sub(p, mul(along, r + 11));
    s.label(sideways ? end.x : p.x - r - 6, sideways ? end.y : p.y, b.label ?? b.id, { size: SMALL, bold: true, anchor: sideways ? 'middle' : 'end', push: sideways ? pt(0, -1) : pt(-1, 0) });
  }

  const used = new Map<string, number>();
  for (const d of devices) {
    const base = at.get(d.bus)!;
    const dir = SIDES[d.side];
    const same = devices.filter((x) => x.bus === d.bus && x.side === d.side).length;
    const k = `${d.bus}|${d.side}`;
    const i = used.get(k) ?? 0;
    used.set(k, i + 1);
    const slide = pt(Math.abs(dir.y), Math.abs(dir.x));
    // on the bar's end the device hangs from the end; on its face it leaves at right angles
    const onEnd = Math.abs(dir.x * along.x + dir.y * along.y) > 0.5;
    const start = add(base, onEnd ? mul(dir, reach.get(d.bus)!) : mul(slide, (i - (same - 1) / 2) * 34));
    const stem = add(start, mul(dir, 18));
    let far: Pt = stem;
    s.line(start, stem, { w: 1.6 });
    if (d.kind === 'load') {
      const tip = add(stem, mul(dir, 12));
      s.arrow(stem, tip, 1.8);
      far = tip;
    } else if (d.kind === 'capacitor') {
      const w = mul(slide, 9);
      s.line(sub(stem, w), add(stem, w), { w: 2.2 });
      const second = add(stem, mul(dir, 6));
      s.line(sub(second, w), add(second, w), { w: 2.2 });
      const g = add(second, mul(dir, 9));
      s.line(second, g, { w: 1.6 });
      s.line(sub(g, mul(slide, 7)), add(g, mul(slide, 7)), { w: 1.6 });
      far = g;
    } else {
      const c = add(stem, mul(dir, 13));
      if (d.kind === 'grid') {
        s.poly([pt(c.x - 12, c.y - 12), pt(c.x + 12, c.y - 12), pt(c.x + 12, c.y + 12), pt(c.x - 12, c.y + 12)], { w: 1.6 });
        for (const k2 of [-12, 0, 12]) { s.line(pt(c.x - 12, c.y + k2), pt(c.x + 12, c.y + k2), { w: 0.8, avoid: false }); s.line(pt(c.x + k2, c.y - 12), pt(c.x + k2, c.y + 12), { w: 0.8, avoid: false }); }
      } else {
        s.circle(c, 13, { w: 1.7 });
        s.label(c.x, c.y, d.kind === 'motor' ? 'M' : 'G', { size: SMALL, bold: true, bare: true, pin: true });
      }
      s.solid(c.x - 13, c.y - 13, c.x + 13, c.y + 13);
      far = add(c, mul(dir, 13));
    }
    // beside a sideways device there is little room, so its label goes under it
    const side = Math.abs(dir.x) > 0.5;
    const t = side ? pt((stem.x + far.x) / 2, base.y + (start.y - base.y) + 25) : add(far, mul(dir, 11));
    s.label(t.x, t.y, d.label, { size: SMALL, push: side ? pt(0, 1) : dir, maxWidth: 92 });
  }

  if (f.fault) {
    // strike the free half of the bar: above when equipment (and its label) sits to the right
    const k = devices.some((d) => d.bus === f.fault!.bus && d.side === 'right') ? -1 : 1;
    const p = add(at.get(f.fault.bus)!, mul(along, k * reach.get(f.fault.bus)! * 0.55));
    const tone = 'text-red-600 dark:text-red-400';
    s.poly([pt(p.x + 24, p.y + 26 * k), pt(p.x + 11, p.y + 15 * k), pt(p.x + 17, p.y + 13 * k), pt(p.x + 4, p.y + 2 * k)], { w: 2, closed: false, className: tone });
    s.poly([pt(p.x + 2, p.y), pt(p.x + 10, p.y + 2 * k), pt(p.x + 4, p.y + 8 * k)], { w: 1, fill: 'currentColor', className: tone });
    s.label(p.x + 28, p.y + 28 * k, f.fault.label ?? 'Fault', { size: SMALL, anchor: 'start', push: pt(0, k) });
  }
}
