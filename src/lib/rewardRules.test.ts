import { describe, expect, it } from 'vitest';
import { checkinReward, manilaDate, msUntilManilaMidnight, WHEEL } from '../shared/rewards';
import sql from '../../supabase/migrations/20261213000000_daily_rewards.sql?raw';

describe('checkinReward', () => {
  it('pays 5 coins on normal days and more on milestones', () => {
    expect(checkinReward(1)).toEqual({ coins: 5, proDays: 0 });
    expect(checkinReward(7)).toEqual({ coins: 25, proDays: 0 });
    expect(checkinReward(14)).toEqual({ coins: 50, proDays: 0 });
    expect(checkinReward(21)).toEqual({ coins: 75, proDays: 0 });
    expect(checkinReward(29)).toEqual({ coins: 5, proDays: 0 });
  });
  it('gives 30 days of Pro on Day 30', () => {
    expect(checkinReward(30)).toEqual({ coins: 0, proDays: 30 });
  });
});

describe('WHEEL', () => {
  it('weights add up to 1000 with a 1-in-200 jackpot', () => {
    expect(WHEEL.reduce((s, w) => s + w.weight, 0)).toBe(1000);
    expect(WHEEL.find((w) => w.id === 'c100')?.weight).toBe(5);
  });
  it('matches the cumulative thresholds in the SQL migration', () => {
    let total = 0;
    for (const w of WHEEL.slice(0, -1)) {
      total += w.weight;
      expect(sql).toContain(`when roll < ${total} then '${w.id}'`);
    }
    expect(sql).toContain(`else '${WHEEL[WHEEL.length - 1].id}'`);
  });
});

describe('Manila day', () => {
  it('resets at 16:00 UTC', () => {
    expect(msUntilManilaMidnight(Date.UTC(2026, 11, 13, 15, 59, 59))).toBe(1000);
    expect(msUntilManilaMidnight(Date.UTC(2026, 11, 13, 16, 0, 0))).toBe(86_400_000);
  });
  it('dates by Philippine time', () => {
    expect(manilaDate(Date.UTC(2026, 11, 13, 15, 59))).toBe('2026-12-13');
    expect(manilaDate(Date.UTC(2026, 11, 13, 16, 1))).toBe('2026-12-14');
  });
});

describe('wheel landing', () => {
  it('stops with the won slice under the top pointer', async () => {
    const { rotationFor, SLICE_ANGLES } = await import('../components/rewards/LuckyWheel');
    let from = 0;
    for (const s of SLICE_ANGLES) {
      for (const r of [0, 0.5, 0.999]) {
        const rot = rotationFor(s.id, from, () => r);
        expect(rot - from).toBeGreaterThanOrEqual(360 * 5);
        const under = (((-rot) % 360) + 360) % 360; // wheel angle now at the pointer
        expect(under).toBeGreaterThan(s.start);
        expect(under).toBeLessThan(s.end);
        from = rot;
      }
    }
  });
});
