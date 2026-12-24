import { describe, expect, it } from 'vitest';
import { ALL_TRACKS, contentReady, trackForProfile, trackOf, tracksFor, trackOfSubject } from './tracks';
import { LET_MAJORS, isEngineeringTrack } from '../shared/sync-keys';

describe('trackForProfile', () => {
  it('returns only LGE and LPE for Elementary LET (null letMajor)', () => {
    const t = trackForProfile(ALL_TRACKS.let, null);
    expect(t.subjects).toEqual(['LGE', 'LPE']);
    expect(t).not.toBe(ALL_TRACKS.let);
  });

  it('appends the chosen Secondary major to LGE and LPE', () => {
    const t = trackForProfile(ALL_TRACKS.let, 'LMAT');
    expect(t.subjects).toEqual(['LGE', 'LPE', 'LMAT']);
  });

  it('ignores non-LET or invalid major codes and falls back to core LET subjects', () => {
    expect(trackForProfile(ALL_TRACKS.let, 'FAR').subjects).toEqual(['LGE', 'LPE']);
    expect(trackForProfile(ALL_TRACKS.let, 'LGE').subjects).toEqual(['LGE', 'LPE']);
  });

  it('leaves non-LET tracks untouched', () => {
    expect(trackForProfile(ALL_TRACKS.cpa, 'LMAT')).toBe(ALL_TRACKS.cpa);
    expect(trackForProfile(ALL_TRACKS.nle, null)).toBe(ALL_TRACKS.nle);
  });

  it('keeps all 15 subjects on ALL_TRACKS.let and in trackOfSubject', () => {
    trackForProfile(ALL_TRACKS.let, 'LENG');
    expect(ALL_TRACKS.let.subjects).toHaveLength(15);
    for (const major of LET_MAJORS) {
      expect(trackOfSubject(major).id).toBe('let');
    }
    expect(trackOfSubject('LGE').id).toBe('let');
    expect(trackOfSubject('LPE').id).toBe('let');
  });

  it('resolves LET now that all 15 subjects have quiz files (still gated by the let flag in tracksFor)', () => {
    expect(trackOf('let').id).toBe('let');
    expect(tracksFor({ nursing: false }).some((t) => t.id === 'let')).toBe(false);
    expect(tracksFor({ nursing: false, let: true }).some((t) => t.id === 'let')).toBe(true);
  });
});

describe('civil (Civil Engineering) track', () => {
  const quizFiles = Object.keys(import.meta.glob('../data/quizzes/*.json'));
  const shipped = ['cstr', 'cmst', 'chge'].every((c) => quizFiles.includes(`../data/quizzes/${c}.json`));

  it('has the three papers, the scientific calculator and the mock numbers', () => {
    const t = ALL_TRACKS.civil;
    expect(t.subjects).toEqual(['CSTR', 'CMST', 'CHGE']);
    expect(t.calculator).toBe('scientific');
    expect(t.mock).toMatchObject({
      papers: { CSTR: 75, CMST: 75, CHGE: 50 },
      paperMinutes: { CSTR: 360, CMST: 300, CHGE: 240 },
      weights: { CSTR: 35, CMST: 35, CHGE: 30 },
      passing: 70,
      minPaper: 50,
    });
    expect(isEngineeringTrack('civil')).toBe(true);
    expect(isEngineeringTrack('cpa')).toBe(false);
    for (const code of t.subjects) expect(trackOfSubject(code).id).toBe('civil');
  });

  it('is gated without the civil flag', () => {
    expect(tracksFor(null).some((t) => t.id === 'civil')).toBe(false);
    expect(tracksFor({ nursing: true, nclex: true, let: true }).some((t) => t.id === 'civil')).toBe(false);
  });

  it('counts as ready only when all three quiz files exist', () => {
    const codes = ALL_TRACKS.civil.subjects;
    const live = new Set<string>(codes);
    const all = new Set(codes.map((c) => `../data/quizzes/${c.toLowerCase()}.json`));
    expect(contentReady(codes, live, all)).toBe(true);
    expect(contentReady(codes, live, new Set([...all].slice(1)))).toBe(false);
    expect(contentReady(codes, new Set(), all)).toBe(false);
  });

  it('shows with the flag only once its content has shipped', () => {
    expect(tracksFor({ nursing: false, civil: true }).some((t) => t.id === 'civil')).toBe(shipped);
    expect(trackOf('civil').id).toBe(shipped ? 'civil' : 'cpa');
  });
});
