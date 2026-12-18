import { describe, expect, it } from 'vitest';
import { entriesFor, hasUnseen } from './whatsNew';
import { WHATS_NEW, type WhatsNewEntry } from '../data/whatsNew';

const e = (id: string, date: string, extra: Partial<WhatsNewEntry> = {}): WhatsNewEntry => ({
  id,
  date,
  kind: 'new',
  title: id,
  body: id,
  ...extra,
});

describe('entriesFor', () => {
  const list = [
    e('all', '2026-12-01'),
    e('nurse', '2026-12-03', { tracks: ['nle', 'nclex'] }),
    e('ody', '2026-12-02', { feature: 'odyChat' }),
  ];

  it('filters by license and feature, newest first', () => {
    expect(entriesFor('cpa', { nursing: false }, list).map((x) => x.id)).toEqual(['all']);
    expect(entriesFor('nle', { nursing: true, odyChat: true }, list).map((x) => x.id)).toEqual(['nurse', 'ody', 'all']);
  });
});

describe('hasUnseen', () => {
  const list = [e('a', '2026-12-01'), e('b', '2026-12-02')];
  it('is true until every entry is seen', () => {
    expect(hasUnseen(list, '')).toBe(true);
    expect(hasUnseen(list, 'a')).toBe(true);
    expect(hasUnseen(list, 'a,b')).toBe(false);
  });
});

describe('WHATS_NEW', () => {
  it('has unique ids and valid dates', () => {
    const ids = WHATS_NEW.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const x of WHATS_NEW) {
      expect(x.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(x.id).not.toContain(',');
    }
  });

  it('never points at buying (Google Play store mode)', () => {
    for (const x of WHATS_NEW) expect(x.link ?? '').not.toMatch(/^\/plans/);
  });
});
