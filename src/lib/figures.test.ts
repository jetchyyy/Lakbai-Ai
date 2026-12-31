import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FigureView } from '../components/figures/FigureView';
import { fraction } from '../components/figures/Block';
import { smooth } from '../components/figures/Plot';
import { SAMPLE_FIGURES } from '../components/figures/samples';
import type { Figure } from '../types/figure';
import { figureAlt, validateFigure } from './figures';

const files = import.meta.glob<{ figure?: Figure }[]>(['../../scripts/civil-pilot/*.json', '../../scripts/{civil,electrical,mechanical,pharmacy,civil-service,criminology}-bank/*/quizzes.json', '../../src/data/mockBoards/{civil,ree,rme,mech,phle,cse,crim}/parts/*.json'], { eager: true, import: 'default' });
const pilot: Figure[] = Object.values(files).flatMap((items) => items.flatMap((q) => (q.figure ? [q.figure] : [])));

const render = (figure: Figure) => renderToStaticMarkup(createElement(FigureView, { figure }));

function expectDrawn(figure: Figure) {
  expect(validateFigure(figure), JSON.stringify(figure)).toEqual([]);
  const html = render(figure);
  const tag = figure.type === 'picture' ? '<img' : (figure.type === 'chart' && figure.kind === 'table') || figure.type === 'bloodBankGrid' ? '<table' : '<svg';
  expect(html).toContain(tag);
  expect(html).not.toMatch(/NaN|undefined|Infinity/);
  expect(figureAlt(figure)).not.toMatch(/NaN|undefined/);
}

describe('figures', () => {
  it('has two samples of every type', () => {
    const counts = new Map<string, number>();
    for (const f of SAMPLE_FIGURES) counts.set(f.type, (counts.get(f.type) ?? 0) + 1);
    expect(counts.size).toBe(28);
    expect(Math.min(...counts.values())).toBeGreaterThanOrEqual(2);
  });

  it('draws every sample', () => SAMPLE_FIGURES.forEach(expectDrawn));

  it('draws every pilot and bank figure', () => {
    expect(pilot.length).toBeGreaterThan(0);
    pilot.forEach(expectDrawn);
  }, 30_000); // thousands of drawings: slow on a busy machine

  it('draws tiny and huge sizes, and missing optional fields', () => {
    const extremes: Figure[] = [
      { type: 'beam', length: 1e6, supports: [{ at: 0, kind: 'fixed' }], loads: [{ kind: 'point', at: 1 }] },
      { type: 'section', shape: { kind: 'rect', b: 1, h: 100000 } },
      { type: 'section', shape: { kind: 'wide-flange', bf: 100000, tf: 0.001, tw: 0.001, d: 1 } },
      { type: 'soil', layers: [{ thickness: 0.001, name: 'Clay' }, { thickness: 5000, name: 'Sand' }] },
      { type: 'wall', profile: [{ x: 0, y: 0 }, { x: 0.01, y: 0 }, { x: 0.01, y: 500 }] },
      { type: 'hydraulic', layout: { kind: 'gate', topDepth: 5000, height: 0.01, angle: 1 } },
      { type: 'truss', joints: [{ id: 'a', x: 0, y: 0 }, { id: 'b', x: 1, y: 0 }], members: [['a', 'b']], supports: [{ at: 'a', kind: 'pin' }], loads: [] },
      { type: 'plot', xLabel: 'x', yLabel: 'y', series: [{ points: [[2, 0], [2, 0]] }] },
      { type: 'prescription', kind: 'rx', rxLines: ['Paracetamol 500 mg Tablet #10'] },
      { type: 'prescription', kind: 'yellow-rx', rxLines: ['Diazepam 5 mg Tablet #14', 'Sig: 1 tab HS PRN'], s2No: 'S2-2026-0001' },
      { type: 'prescription', kind: 'label', rxLines: ['Calamine Lotion 60 mL', 'Sig: Apply TID PRN itching'], footer: 'Shake well before use' },
      { type: 'chart', kind: 'table', headers: ['Item', 'Count'], rows: [['A', 1]] },
      { type: 'chart', kind: 'bar', categories: ['X'], series: [{ name: 'S1', values: [0] }] },
      { type: 'chart', kind: 'pie', slices: [{ label: 'All', percent: 100 }] },
      { type: 'pattern', sequence: [[{ kind: 'circle' }], '?'], choices: [[{ kind: 'square' }], [{ kind: 'triangle' }], [{ kind: 'diamond' }], [{ kind: 'star' }]] },
    ];
    extremes.forEach(expectDrawn);
  });

  it('smooths sampled curves through their points but leaves straight diagrams alone', () => {
    const parabola = Array.from({ length: 9 }, (_, i): [number, number] => [i, 16 - (i - 4) ** 2]);
    const curve = smooth(parabola);
    expect(curve.length).toBe(65);
    for (const p of parabola) expect(curve).toContainEqual(p);
    expect(Math.max(...curve.map((p) => p[1]))).toBe(16);
    const steps = Array.from({ length: 8 }, (_, i): [number, number] => [i, i < 4 ? i : 4]);
    expect(smooth(steps)).toBe(steps);
  });

  it('rejects bad data and renders nothing for it', () => {
    const bad = [
      { type: 'truss', joints: [{ id: 'a', x: 0, y: 0 }], members: [['a', 'z']], supports: [{ at: 'a', kind: 'pin' }], loads: [] },
      { type: 'beam', length: 4, supports: [{ at: 5, kind: 'pin' }], loads: [{ kind: 'point', at: 1 }] },
      { type: 'beam', length: 4, supports: [{ at: 0, kind: 'pin' }], loads: [{ kind: 'point', at: -1 }] },
      { type: 'beam', length: 0, supports: [], loads: [] },
      { type: 'section', shape: { kind: 'rect', b: 300, h: 500 }, bars: [{ count: 3, dia: 25, y: 600 }] },
      { type: 'section', shape: { kind: 'rect', b: -300, h: 500 } },
      { type: 'soil', layers: [] },
      { type: 'plot', xLabel: 'x', yLabel: 'y', series: [] },
      { type: 'hydraulic', layout: { kind: 'gate', topDepth: 1, height: 0, angle: 60 } },
      { type: 'picture', src: 'https://example.com/a.png', alt: 'A machine on a site' },
      { type: 'nothing' },
      { type: 'circuit', elements: [{ kind: 'resistor', from: [0, 0], to: [2, 1] }] },
      { type: 'circuit', elements: [{ kind: 'battery', from: [0, 0], to: [0, 2] }, { kind: 'resistor', from: [0, 2], to: [2, 2] }] },
      { type: 'circuit', elements: [{ kind: 'battery', from: [0, 0], to: [0, 2] }, { kind: 'resistor', from: [0, 0], to: [0, 2] }] },
      { type: 'oneline', buses: [{ id: '1', x: 0, y: 0 }], branches: [{ from: '1', to: '2', kind: 'line' }] },
      { type: 'phasor', phasors: [{ mag: 1, angle: 0, label: 'V', from: 'I' }] },
      { type: 'ladder', rungs: [[]] },
      { type: 'logic', inputs: ['A'], gates: [{ id: 'X', kind: 'and', column: 0, row: 0, in: ['A', 'Q'] }], outputs: [{ from: 'X', label: 'F' }] },
      { type: 'block', nodes: [{ id: 'G', kind: 'block', at: [0, 0] }], links: [{ from: 'G', to: 'H' }] },
      { type: 'cycle', axes: 'Ts', states: [{ id: '1', y: 3, on: 'vapor' }], paths: [] },
      { type: 'cycle', axes: 'Pv', states: [{ id: '1', x: 2, y: 3 }], paths: [{ from: '1', to: '2' }] },
      { type: 'plant', parts: [{ id: 'B', kind: 'boiler', at: [0, 0] }, { id: 'T', kind: 'turbine', at: [2, 0] }, { id: 'P', kind: 'pump', at: [1, 0] }], pipes: [{ from: 'B', to: 'T' }, { from: 'T', to: 'P' }] },
      { type: 'machine', layout: { kind: 'cylinder', di: 100, do: 90 } },
      { type: 'machine', layout: { kind: 'shaft', length: 2, bearings: [{ at: 3 }] } },
      { type: 'mechanism', layout: { kind: 'planetary', sun: 30, planet: 20, ring: 60 } },
      { type: 'mechanism', layout: { kind: 'linkage', joints: [{ id: 'A', x: 0, y: 0 }], links: [{ from: 'A', to: 'B' }] } },
      { type: 'prescription', kind: 'rx', rxLines: [] },
      { type: 'prescription', kind: 'rx', rxLines: ['   '] },
      { type: 'prescription', kind: 'invalid', rxLines: ['Drug A'] },
      { type: 'chart', kind: 'table', headers: ['A', 'B'], rows: [['only-one']] },
      { type: 'chart', kind: 'bar', categories: ['X'], series: [] },
      { type: 'chart', kind: 'pie', slices: [{ label: 'Half', percent: 50 }] },
      { type: 'pattern', sequence: [[{ kind: 'circle' }], [{ kind: 'square' }]], choices: [[{ kind: 'circle' }], [{ kind: 'square' }], [{ kind: 'triangle' }], [{ kind: 'diamond' }]] },
      { type: 'pattern', sequence: [[{ kind: 'circle' }], '?'], choices: [[{ kind: 'square', rotation: 0 }], [{ kind: 'square', rotation: 90 }], [{ kind: 'triangle' }], [{ kind: 'diamond' }]] },
      { type: 'pattern', sequence: [[{ kind: 'circle' }], '?'], choices: [[{ kind: 'arrow', fill: 'none' }], [{ kind: 'arrow', fill: 'striped' }], [{ kind: 'triangle' }], [{ kind: 'diamond' }]] },
      { type: 'pattern', sequence: [[{ kind: 'dot', count: 7, position: 'top-left' }], '?'], choices: [[{ kind: 'circle' }], [{ kind: 'square' }], [{ kind: 'triangle' }], [{ kind: 'diamond' }]] },
      { type: 'frame' },
      { type: 'bloodBankGrid', headers: [], rows: [{ label: '1', cells: [] }] },
      { type: 'bloodBankGrid', headers: ['IS', 'AHG'], rows: [{ label: '1', cells: ['0'] }] },
      { type: 'bloodBankGrid', headers: ['IS', 'AHG'], rows: [{ label: '1', cells: ['0', 'bad'] }] },
      { type: 'bloodBankGrid', headers: ['IS', 'AHG'], groups: [{ label: 'G', span: 1 }], rows: [{ label: '1', cells: ['0', '0'] }] },
      { type: 'microscopy', specimens: [] },
      { type: 'microscopy', specimens: [{ kind: 'rbc', shape: 'discocyte', label: 'A' }, { kind: 'rbc', shape: 'target', label: 'A' }] },
      { type: 'microscopy', specimens: [{ kind: 'rbc', shape: 'unknown', label: 'A' }] },
      { type: 'microscopy', specimens: [{ kind: 'urineCast', cast: 'hyaline', label: 'AB' }] },
    ] as unknown as Figure[];
    for (const figure of bad) {
      expect(validateFigure(figure).length, JSON.stringify(figure)).toBeGreaterThan(0);
      expect(render(figure)).toBe('');
    }
  });

  it('draws transfer functions as fractions', () => {
    expect(fraction('20/(s + 4)')).toEqual(['20', 's + 4']);
    expect(fraction('K/(s(s + 4))')).toEqual(['K', 's(s + 4)']);
    expect(fraction('K/(s + 1)(s + 2)')).toEqual(['K', '(s + 1)(s + 2)']);
    expect(fraction('(s + 1)/(s + 2)')).toEqual(['s + 1', 's + 2']);
    for (const plain of ['1/s', 'G(s)', '1/(s + 1) + 2']) expect(fraction(plain)).toBeNull();
  });

  it('never names the answer in the text for a forensic drawing', () => {
    const answers = /\b(arch|loop|whorl|core|delta|bifurcation|ending|island|enclosure|spur|bridge|primer|powder|case|rim|lands?|grooves?|caliber|twist|pneumograph|galvan\w*|cardio\w*)\b/i;
    for (const f of SAMPLE_FIGURES) if (f.type === 'forensic') expect(figureAlt(f).replace('with a groove in front of it', '')).not.toMatch(answers);
  });

  it('rejects forensic marks that a pattern does not have', () => {
    expect(validateFigure({ type: 'forensic', shown: { kind: 'fingerprint', pattern: 'plain-arch', marks: [{ at: 'delta', label: 'A' }] } })).not.toEqual([]);
    expect(validateFigure({ type: 'forensic', shown: { kind: 'fingerprint', pattern: 'loop', marks: [{ at: 'delta', n: 2, label: 'A' }] } })).not.toEqual([]);
    expect(validateFigure({ type: 'forensic', shown: { kind: 'fingerprint', pattern: 'plain-whorl', opens: 'left' } })).not.toEqual([]);
  });

  it('never names the answer in the text for a microscopy drawing', () => {
    const answers = /\b(discocyte|spherocyte|target|codocyte|sickle|drepanocyte|schistocyte|elliptocyte|teardrop|dacrocyte|burr|echinocyte|acanthocyte|stomatocyte|howell[- ]jolly|basophilic|stippling|pappenheimer|hyaline|rbc|wbc|granular|waxy|fatty|calcium|oxalate|uric|triple|phosphate|struvite|cystine|tyrosine|leucine|cholesterol|ammonium|biurate|ascaris|trichuris|enterobius|hookworm|schistosoma|japonicum|mansoni|haematobium|taenia|diphyllobothrium|hymenolepis|nana|cast|crystal|egg)\b/i;
    for (const f of SAMPLE_FIGURES) if (f.type === 'microscopy') expect(figureAlt(f)).not.toMatch(answers);
  });
});
