import { beforeEach, describe, expect, it, vi } from 'vitest';
import { applyRemoteState, pushState, snapshotState } from './sync';

const store = new Map<string, string>();
const sent = vi.fn();
beforeEach(() => {
  store.clear();
  sent.mockClear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) });
  vi.stubGlobal('fetch', async (_: string, init: { body: string }) => (sent(JSON.parse(init.body)), { ok: true, json: async () => ({}) }));
});
const sentKeys = () => sent.mock.calls.flatMap(([b]) => b.upserts.map((u: { key: string }) => u.key));

describe('opening early, then hearing from the account', () => {
  it('changes nothing when the account has the same data in another key order', async () => {
    store.set('cpa-srs', '{"b":{"due":"x","box":1},"a":1}');
    const base = snapshotState();
    expect(applyRemoteState([{ key: 'cpa-srs', data: { a: 1, b: { box: 1, due: 'x' } } }], base)).toBe(false);
    await pushState();
    expect(sent).not.toHaveBeenCalled();
  });

  it('takes newer progress from another device', () => {
    store.set('cpa-user-stats', '{"streak":1}');
    const base = snapshotState();
    expect(applyRemoteState([{ key: 'cpa-user-stats', data: { streak: 5 } }], base)).toBe(true);
    expect(store.get('cpa-user-stats')).toBe('{"streak":5}');
  });

  it('keeps and uploads a change made here while waiting', async () => {
    store.set('cpa-user-stats', '{"streak":1}');
    const base = snapshotState();
    store.set('cpa-user-stats', '{"streak":2}');
    expect(applyRemoteState([{ key: 'cpa-user-stats', data: { streak: 1 } }], base)).toBe(false);
    expect(store.get('cpa-user-stats')).toBe('{"streak":2}');
    await pushState();
    expect(sentKeys()).toEqual(['cpa-user-stats']);
  });

  it('lets the account win when both changed, so another device is never overwritten', async () => {
    store.set('cpa-user-stats', '{"streak":1}');
    const base = snapshotState();
    store.set('cpa-user-stats', '{"streak":2}');
    expect(applyRemoteState([{ key: 'cpa-user-stats', data: { streak: 9 } }], base)).toBe(true);
    expect(store.get('cpa-user-stats')).toBe('{"streak":9}');
    await pushState();
    expect(sent).not.toHaveBeenCalled();
  });
});
