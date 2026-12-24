import { describe, expect, it } from 'vitest';
import { spread } from '../components/figures/spread';

describe('spread', () => {
  it('leaves columns alone when every label fits', () => {
    expect(spread([10, 60, 110], [{ from: 0, to: 1, min: 50 }], 200)).toBeNull();
  });

  it('takes the room for a tight gap from a wide one', () => {
    const px = spread([0, 100, 140], [{ from: 1, to: 2, min: 70 }], 140)!;
    expect(px[0]).toBe(0);
    expect(px[2]).toBeCloseTo(140, 1);
    expect(px[2] - px[1]).toBeGreaterThanOrEqual(69.9);
  });

  it('never grows past the room it has', () => {
    const px = spread([0, 40, 80], [{ from: 0, to: 1, min: 90 }, { from: 1, to: 2, min: 90 }], 150)!;
    expect(px[2]).toBeCloseTo(150, 1);
    expect(px[1]).toBeCloseTo(75, 1);
  });
});
