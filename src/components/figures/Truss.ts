import type { Joint, JointLoad, TrussFigure } from '../../types/figure';
import { add, fit, mid, mul, num, pt, Sheet, SMALL, sub, unit, W, type Pt } from './primitives';

export const DIRS = { up: pt(0, -1), down: pt(0, 1), left: pt(-1, 0), right: pt(1, 0) };

/** Placement shared by trusses and frames: joint positions, joint loads, names and dimensions. */
export function skeleton(s: Sheet, joints: Joint[], u: string) {
  const view = fit(joints, W - 128, 180, { minW: 120, minH: 70 });
  const at = new Map<string, Pt>(joints.map((j) => [j.id, view.map(j)]));
  const all = [...at.values()];
  const centre = pt((view.left + view.right) / 2, (view.top + view.bottom) / 2);

  return {
    at,
    view,
    centre,
    names() {
      for (const [id, p] of at) {
        const out = unit(sub(p, centre));
        const dir = pt(out.x >= -0.05 ? 1 : -1, out.y > 0.3 ? 0.4 : -1);
        s.label(p.x + dir.x * 13, p.y + dir.y * 11, id, { bold: true, size: SMALL, push: dir });
      }
    },
    loads(loads: JointLoad[]) {
      for (const load of loads) {
        const p = at.get(load.at)!;
        const d = DIRS[load.dir];
        const reach = (q: Pt) => q.x * d.x + q.y * d.y;
        const here = reach(p);
        // Pull the arrow out of the joint when pushing into it would cross the structure.
        const pull = here >= Math.max(...all.map(reach)) - 1 && here > Math.min(...all.map(reach)) + 1;
        const from = pull ? add(p, mul(d, 6)) : sub(p, mul(d, 46));
        const to = pull ? add(p, mul(d, 46)) : sub(p, mul(d, 6));
        s.arrow(from, to, 2.2);
        const end = pull ? to : from;
        const out = pull ? d : mul(d, -1);
        const text = load.label ?? (load.value === undefined ? undefined : `${num(load.value)} kN`);
        // Vertical loads are named past the arrow's end, horizontal ones above the shaft.
        if (d.x) s.label((from.x + to.x) / 2 - d.x * 3, from.y - 11, text, { push: pt(0, -1) });
        else s.label(end.x, end.y + out.y * 10, text, { push: out });
      }
    },
    /** Chains of horizontal and vertical joint spacings, outside everything else. */
    dims(belowY: number, sideX = view.left - 40) {
      const values = (k: 'x' | 'y') => [...new Set(joints.map((j) => j[k]))].sort((a, b) => a - b);
      for (const k of ['x', 'y'] as const) {
        let v = values(k);
        if (v.length > 7) v = [v[0], v[v.length - 1]];
        for (let i = 1; i < v.length; i++) {
          const text = `${num(v[i] - v[i - 1])} ${u}`;
          if (k === 'x') {
            const [a, b] = [view.map(pt(v[i - 1], 0)).x, view.map(pt(v[i], 0)).x];
            for (const x of [a, b]) s.line(pt(x, belowY - 8), pt(x, belowY + 5), { w: 0.8, className: 'opacity-60', avoid: false });
            s.dim(pt(a, belowY), pt(b, belowY), text);
          } else {
            const y = (val: number) => view.map({ x: joints[0].x, y: val }).y;
            const x = sideX;
            for (const val of [v[i - 1], v[i]]) s.line(pt(x - 5, y(val)), pt(x + 8, y(val)), { w: 0.8, className: 'opacity-60', avoid: false });
            s.dim(pt(x, y(v[i - 1])), pt(x, y(v[i])), text);
          }
        }
      }
    },
    mid: (a: string, b: string) => mid(at.get(a)!, at.get(b)!),
  };
}

/** How far below the lowest joint the dimension chain has to sit. */
export function dimDrop(loads: JointLoad[], joints: Joint[]) {
  const lowest = Math.min(...joints.map((j) => j.y));
  const hanging = loads.some((l) => l.dir === 'down' && joints.find((j) => j.id === l.at)?.y === lowest);
  return hanging ? 92 : 52;
}

export function drawTruss(s: Sheet, f: TrussFigure) {
  const sk = skeleton(s, f.joints, f.unit ?? 'm');
  for (const [a, b] of f.members) s.line(sk.at.get(a)!, sk.at.get(b)!, { w: 2.4 });
  for (const sup of f.supports) s.support(sup.kind, add(sk.at.get(sup.at)!, pt(0, 3)));
  for (const p of sk.at.values()) s.circle(p, 3, { fill: 'currentColor' });
  sk.names();
  sk.loads(f.loads);
  sk.dims(sk.view.bottom + dimDrop(f.loads, f.joints));
}
