import { describe, expect, it } from 'vitest';
import { ALL_TRACKS, contentReady, trackForProfile, trackOf, tracksFor, trackOfSubject } from './tracks';
import { hasMockBoards } from './mockNav';
import { LET_MAJORS, isCriminologyTrack, isDrivingTrack, isEngineeringTrack, isGovernmentTrack, isHealthcareTrack, isMedtechTrack, isNonAccountingTrack, isPharmacyTrack } from '../shared/sync-keys';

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

describe('phle (Pharmacist Licensure Exam) track', () => {
  const quizFiles = Object.keys(import.meta.glob('../data/quizzes/*.json'));
  const shipped = ['pchem', 'pcog', 'pprac', 'pcol', 'pceut', 'pqaqc'].every((c) => quizFiles.includes(`../data/quizzes/${c}.json`));

  it('has the six modules, scientific calculator, weights and pass rule', () => {
    const t = ALL_TRACKS.phle;
    expect(t.name).toBe('Pharmacist Licensure Exam');
    expect(t.short).toBe('PhLE');
    expect(t.issuer).toBe('PRC Board of Pharmacy');
    expect(t.calculator).toBe('scientific');
    expect(t.subjects).toEqual(['PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT', 'PQAQC']);
    expect(t.mock).toMatchObject({
      papers: { PCHEM: 100, PCOG: 100, PPRAC: 100, PCOL: 100, PCEUT: 100, PQAQC: 100 },
      paperMinutes: { PCHEM: 120, PCOG: 90, PPRAC: 120, PCOL: 90, PCEUT: 120, PQAQC: 120 },
      weights: { PCHEM: 20, PCOG: 15, PPRAC: 17.5, PCOL: 15, PCEUT: 17.5, PQAQC: 15 },
      passing: 75,
      minPaper: 50,
    });
    expect(isPharmacyTrack('phle')).toBe(true);
    expect(isHealthcareTrack('phle')).toBe(true);
    expect(isNonAccountingTrack('phle')).toBe(true);
    for (const code of t.subjects) expect(trackOfSubject(code).id).toBe('phle');
  });

  it('is gated without the pharmacy flag', () => {
    expect(tracksFor(null).some((t) => t.id === 'phle')).toBe(false);
    expect(tracksFor({ nursing: true, nclex: true, let: true, civil: true }).some((t) => t.id === 'phle')).toBe(false);
  });

  it('counts as ready only when all six quiz files exist', () => {
    const codes = ALL_TRACKS.phle.subjects;
    const live = new Set<string>(codes);
    const all = new Set(codes.map((c) => `../data/quizzes/${c.toLowerCase()}.json`));
    expect(contentReady(codes, live, all)).toBe(true);
    expect(contentReady(codes, live, new Set([...all].slice(1)))).toBe(false);
    expect(contentReady(codes, new Set(), all)).toBe(false);
  });

  it('shows with the flag only once its content has shipped', () => {
    expect(tracksFor({ nursing: false, pharmacy: true }).some((t) => t.id === 'phle')).toBe(shipped);
    expect(trackOf('phle').id).toBe(shipped ? 'phle' : 'cpa');
  });
});

describe('cse (Civil Service Exam) track', () => {
  const quizFiles = Object.keys(import.meta.glob('../data/quizzes/*.json'));
  const shipped = ['verb', 'numa', 'anly', 'cler', 'ginf'].every((c) => quizFiles.includes(`../data/quizzes/${c}.json`));

  it('has the five subtests, no calculator and government grouping', () => {
    const t = ALL_TRACKS.cse;
    expect(t.name).toBe('Civil Service Exam');
    expect(t.short).toBe('CSE');
    expect(t.issuer).toBe('Civil Service Commission');
    expect(t.calculator).toBe('none');
    expect(t.subjects).toEqual(['VERB', 'NUMA', 'ANLY', 'CLER', 'GINF']);
    expect(isGovernmentTrack('cse')).toBe(true);
    expect(isNonAccountingTrack('cse')).toBe(true);
    for (const code of t.subjects) expect(trackOfSubject(code).id).toBe('cse');
  });

  it('narrows the subtests and mock numbers by level, Professional by default', () => {
    for (const level of [undefined, null, 'prof'] as const) {
      const prof = trackForProfile(ALL_TRACKS.cse, null, level);
      expect(prof.subjects).toEqual(['VERB', 'NUMA', 'ANLY', 'GINF']);
      expect(prof.mock).toMatchObject({ items: 150, minutes: 190, passing: 80, sections: { VERB: 45, NUMA: 30, ANLY: 45, GINF: 30 } });
    }
    const sub = trackForProfile(ALL_TRACKS.cse, null, 'sub');
    expect(sub.subjects).toEqual(['VERB', 'NUMA', 'CLER', 'GINF']);
    expect(sub.mock).toMatchObject({ items: 145, minutes: 160, passing: 80, sections: { VERB: 45, NUMA: 30, CLER: 40, GINF: 30 } });
    expect(ALL_TRACKS.cse.subjects).toHaveLength(5);
  });

  it('is gated, and shows with the flag only once its content has shipped', () => {
    expect(tracksFor(null).some((t) => t.id === 'cse')).toBe(false);
    expect(tracksFor({ nursing: true, civil: true }).some((t) => t.id === 'cse')).toBe(false);
    expect(tracksFor({ nursing: false, civilService: true }).some((t) => t.id === 'cse')).toBe(shipped);
    expect(trackOf('cse').id).toBe(shipped ? 'cse' : 'cpa');
  });
});

describe('pmle (Psychometricians Licensure Exam) track', () => {
  const quizFiles = Object.keys(import.meta.glob('../data/quizzes/*.json'));
  const shipped = ['devp', 'abnp', 'iops', 'psas'].every((c) => quizFiles.includes(`../data/quizzes/${c}.json`));

  it('has the four subjects, scientific calculator, weights and pass rule', () => {
    const t = ALL_TRACKS.pmle;
    expect([t.name, t.short, t.issuer, t.calculator, t.splitsQuestionTypes]).toEqual(['Psychometricians Licensure Exam', 'PmLE', 'PRC Board of Psychology', 'scientific', false]);
    expect(t.subjects).toEqual(['DEVP', 'ABNP', 'IOPS', 'PSAS']);
    expect(t.mock).toMatchObject({
      papers: { DEVP: 100, ABNP: 100, IOPS: 100, PSAS: 130 },
      paperMinutes: { DEVP: 180, ABNP: 180, IOPS: 180, PSAS: 180 },
      weights: { DEVP: 20, ABNP: 20, IOPS: 20, PSAS: 40 },
      passing: 75,
      minPaper: 60,
    });
    expect(isHealthcareTrack('pmle')).toBe(true);
    expect(isNonAccountingTrack('pmle')).toBe(true);
    for (const code of t.subjects) expect(trackOfSubject(code).id).toBe('pmle');
  });

  it('is gated, and shows with the flag only once its content has shipped', () => {
    expect(tracksFor(null).some((t) => t.id === 'pmle')).toBe(false);
    expect(tracksFor({ nursing: true, pharmacy: true }).some((t) => t.id === 'pmle')).toBe(false);
    expect(tracksFor({ nursing: false, psychometrician: true }).some((t) => t.id === 'pmle')).toBe(shipped);
    expect(trackOf('pmle').id).toBe(shipped ? 'pmle' : 'cpa');
  });
});

describe('psychometrician migration', () => {
  const sql = Object.values(import.meta.glob<string>('../../supabase/migrations/20261231000000_psychometrician_track.sql', { query: '?raw', import: 'default', eager: true }))[0];

  it('adds pmle and keeps the earlier licenses and flags', () => {
    for (const t of ['nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle']) expect(sql).toContain(`'${t}'`);
    for (const f of ['nursing', 'nclex', 'let', 'civil', 'electrical', 'mechanical', 'pharmacy', 'civil-service', 'psychometrician']) expect(sql).toContain(`'${f}'`);
    expect(sql).toContain("('psychometrician_enabled', false) on conflict");
    for (const f of ['pharmacy', 'civil_service', 'psychometrician']) expect(sql).toContain(`can_use_${f}(old.early_access, old.role)`);
  });
});

describe('dl (Driver\'s License) track', () => {
  const quizFiles = Object.keys(import.meta.glob('../data/quizzes/*.json'));
  const shipped = ['dsgn', 'drul', 'dlaw', 'dsaf', 'dpro'].every((c) => quizFiles.includes(`../data/quizzes/${c}.json`));

  it('has the name, issuer, five subjects and no calculator', () => {
    const t = ALL_TRACKS.dl;
    expect([t.name, t.short, t.issuer, t.calculator, t.splitsQuestionTypes]).toEqual(["Driver's License", 'LTO Exam', 'Land Transportation Office', 'none', false]);
    expect(t.subjects).toEqual(['DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO']);
    expect(isDrivingTrack('dl')).toBe(true);
    expect(isNonAccountingTrack('dl')).toBe(true);
    expect(isHealthcareTrack('dl')).toBe(false);
    for (const code of t.subjects) expect(trackOfSubject(code).id).toBe('dl');
  });

  it('narrows the subjects and mock to the level: 60 items, 80%, 60 minutes for both', () => {
    const nonpro = trackForProfile(ALL_TRACKS.dl, null, null, 'nonpro');
    expect(nonpro.subjects).toEqual(['DSGN', 'DRUL', 'DLAW', 'DSAF']);
    expect(nonpro.mock).toMatchObject({ items: 60, minutes: 60, passing: 80, sections: { DSGN: 18, DRUL: 18, DLAW: 10, DSAF: 14 } });
    const pro = trackForProfile(ALL_TRACKS.dl, null, null, 'pro');
    expect(pro.subjects).toEqual(['DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO']);
    expect(pro.mock).toMatchObject({ items: 60, minutes: 60, passing: 80, sections: { DSGN: 14, DRUL: 14, DLAW: 10, DSAF: 10, DPRO: 12 } });
    // Non-Professional is the default, and the level of other tracks is ignored.
    expect(trackForProfile(ALL_TRACKS.dl).subjects).toEqual(nonpro.subjects);
    expect(trackForProfile(ALL_TRACKS.cpa, null, null, 'pro')).toBe(ALL_TRACKS.cpa);
  });

  it('has no mock boards: the mixed mock exam is its mock', () => {
    expect(hasMockBoards('dl')).toBe(false);
  });

  it('is gated, and shows with the flag only once its content has shipped', () => {
    expect(tracksFor(null).some((t) => t.id === 'dl')).toBe(false);
    expect(tracksFor({ nursing: true, psychometrician: true }).some((t) => t.id === 'dl')).toBe(false);
    expect(tracksFor({ nursing: false, driversLicense: true }).some((t) => t.id === 'dl')).toBe(shipped);
    expect(trackOf('dl').id).toBe(shipped ? 'dl' : 'cpa');
  });
});

describe('drivers license migration', () => {
  const sql = Object.values(import.meta.glob<string>('../../supabase/migrations/20270101000000_drivers_license_track.sql', { query: '?raw', import: 'default', eager: true }))[0];

  it('adds dl and keeps the earlier licenses and flags', () => {
    for (const t of ['nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl']) expect(sql).toContain(`'${t}'`);
    for (const f of ['nursing', 'nclex', 'let', 'civil', 'electrical', 'mechanical', 'pharmacy', 'civil-service', 'psychometrician', 'drivers-license']) expect(sql).toContain(`'${f}'`);
    expect(sql).toContain("('drivers_license_enabled', false) on conflict");
    for (const f of ['pharmacy', 'civil_service', 'psychometrician', 'drivers_license']) expect(sql).toContain(`can_use_${f}(old.early_access, old.role)`);
    for (const code of ['DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO']) expect(sql).toContain(`'${code}'`);
  });

  it('grants the new level column but never track_before_dl', () => {
    expect(sql).toContain('grant insert (dl_level) on table public.profiles to authenticated');
    expect(sql).toContain('grant update (dl_level) on table public.profiles to authenticated');
    expect(sql).not.toMatch(/grant [^;]*track_before_dl/);
  });

  it('accepts a date as the exam date, in the table and in the sign-up trigger', () => {
    expect(sql.split('\\d{4}-\\d{2}-\\d{2}').length - 1).toBeGreaterThanOrEqual(2);
  });

  it('frees the Driver\'s License moves without touching track_changed_at', () => {
    expect(sql).toContain("free_move := new.track = 'dl' or (old.track = 'dl' and old.track_before_dl is not null and new.track = old.track_before_dl)");
    expect(sql).toMatch(/if not free_move\s+and old\.track_changed_at is not null/); // the 30-day check skips free moves
    expect(sql).toContain('if not free_move then');
    expect(sql).toContain('new.track_before_dl := old.track;');
    expect(sql).toContain('new.track_before_dl := old.track_before_dl;'); // users can't set it
    expect(sql).toContain('interval \'30 days\'');
  });
});

describe('crim (Criminologist Licensure Exam) track', () => {
  const quizFiles = Object.keys(import.meta.glob('../data/quizzes/*.json'));
  const shipped = ['claj', 'lead', 'cdin', 'fsci', 'crim', 'cora'].every((c) => quizFiles.includes(`../data/quizzes/${c}.json`));

  it('has the six subjects, no calculator, weights and pass rule', () => {
    const t = ALL_TRACKS.crim;
    expect([t.name, t.short, t.issuer, t.calculator, t.splitsQuestionTypes]).toEqual(['Criminologist Licensure Exam', 'CLE', 'PRC Board of Criminology', 'none', false]);
    expect(t.mock).toMatchObject({
      papers: { CLAJ: 100, LEAD: 100, CDIN: 100, FSCI: 100, CRIM: 100, CORA: 100 },
      paperMinutes: { CLAJ: 210, LEAD: 150, CDIN: 210, FSCI: 150, CRIM: 210, CORA: 150 },
      weights: { CLAJ: 20, LEAD: 15, CDIN: 20, FSCI: 15, CRIM: 20, CORA: 10 },
      passing: 75,
      minPaper: 60,
    });
    expect(isCriminologyTrack('crim')).toBe(true);
    expect(isNonAccountingTrack('crim')).toBe(true);
    expect(isHealthcareTrack('crim')).toBe(false);
    expect(hasMockBoards('crim')).toBe(true);
    for (const code of t.subjects) expect(trackOfSubject(code).id).toBe('crim');
  });

  it('is gated, and shows with the flag only once its content has shipped', () => {
    expect(tracksFor(null).some((t) => t.id === 'crim')).toBe(false);
    expect(tracksFor({ nursing: true, psychometrician: true }).some((t) => t.id === 'crim')).toBe(false);
    expect(tracksFor({ nursing: false, criminology: true }).some((t) => t.id === 'crim')).toBe(shipped);
    expect(trackOf('crim').id).toBe(shipped ? 'crim' : 'cpa');
  });
});

describe('mtle (Medical Technologist Licensure Exam) track', () => {
  const quizFiles = Object.keys(import.meta.glob('../data/quizzes/*.json'));
  const shipped = ['cche', 'micp', 'cmic', 'hema', 'bbsr', 'hist'].every((c) => quizFiles.includes(`../data/quizzes/${c}.json`));

  it('has the six subjects, scientific calculator, weights and pass rule', () => {
    const t = ALL_TRACKS.mtle;
    expect([t.name, t.short, t.issuer, t.calculator, t.splitsQuestionTypes]).toEqual([
      'Medical Technologist Licensure Exam', 'MTLE', 'PRC Board of Medical Technology', 'scientific', false,
    ]);
    expect(t.mock).toMatchObject({
      items: 100,
      minutes: 120,
      papers: { CCHE: 100, MICP: 100, CMIC: 100, HEMA: 100, BBSR: 100, HIST: 100 },
      weights: { CCHE: 20, MICP: 20, CMIC: 10, HEMA: 20, BBSR: 20, HIST: 10 },
      passing: 75,
      minPaper: 50,
    });
    expect(isMedtechTrack('mtle')).toBe(true);
    expect(isNonAccountingTrack('mtle')).toBe(true);
    expect(isHealthcareTrack('mtle')).toBe(true);
    expect(hasMockBoards('mtle')).toBe(true);
    for (const code of t.subjects) expect(trackOfSubject(code).id).toBe('mtle');
  });

  it('is gated, and shows with the flag only once its content has shipped', () => {
    expect(tracksFor(null).some((t) => t.id === 'mtle')).toBe(false);
    expect(tracksFor({ nursing: true, psychometrician: true }).some((t) => t.id === 'mtle')).toBe(false);
    expect(tracksFor({ nursing: false, medtech: true }).some((t) => t.id === 'mtle')).toBe(shipped);
    expect(trackOf('mtle').id).toBe(shipped ? 'mtle' : 'cpa');
  });
});

describe('criminology migration', () => {
  const sql = Object.values(import.meta.glob<string>('../../supabase/migrations/20270102000000_criminology_track.sql', { query: '?raw', import: 'default', eager: true }))[0];

  it('adds crim and keeps the earlier licenses and flags', () => {
    for (const t of ['nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl', 'crim']) expect(sql).toContain(`'${t}'`);
    for (const f of ['nursing', 'nclex', 'let', 'civil', 'electrical', 'mechanical', 'pharmacy', 'civil-service', 'psychometrician', 'drivers-license', 'criminology']) expect(sql).toContain(`'${f}'`);
    expect(sql).toContain("('criminology_enabled', false) on conflict");
    for (const f of ['pharmacy', 'civil_service', 'psychometrician', 'drivers_license', 'criminology']) expect(sql).toContain(`can_use_${f}(old.early_access, old.role)`);
    for (const code of ['CLAJ', 'LEAD', 'CDIN', 'FSCI', 'CRIM', 'CORA']) expect(sql.split(`'${code}'`)).toHaveLength(3); // table check and sign-up trigger
  });

  it('keeps the free Driver\'s License moves', () => {
    expect(sql).toContain("free_move := new.track = 'dl' or (old.track = 'dl' and old.track_before_dl is not null and new.track = old.track_before_dl)");
    expect(sql).toContain('if not free_move then');
    expect(sql).not.toMatch(/grant [^;]*track_before_dl/);
  });
});

describe('medtech migration', () => {
  const sql = Object.values(import.meta.glob<string>('../../supabase/migrations/20270103000000_medtech_track.sql', { query: '?raw', import: 'default', eager: true }))[0];

  it('adds mtle and keeps the earlier licenses and flags', () => {
    for (const t of ['nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl', 'crim', 'mtle']) expect(sql).toContain(`'${t}'`);
    for (const f of ['nursing', 'nclex', 'let', 'civil', 'electrical', 'mechanical', 'pharmacy', 'civil-service', 'psychometrician', 'drivers-license', 'criminology', 'medtech']) expect(sql).toContain(`'${f}'`);
    expect(sql).toContain("('medtech_enabled', false) on conflict");
    for (const f of ['pharmacy', 'civil_service', 'psychometrician', 'drivers_license', 'criminology', 'medtech']) expect(sql).toContain(`can_use_${f}(old.early_access, old.role)`);
    for (const code of ['CCHE', 'MICP', 'CMIC', 'HEMA', 'BBSR', 'HIST']) expect(sql.split(`'${code}'`)).toHaveLength(3);
  });

  it('keeps the free Driver\'s License moves', () => {
    expect(sql).toContain("free_move := new.track = 'dl' or (old.track = 'dl' and old.track_before_dl is not null and new.track = old.track_before_dl)");
    expect(sql).toContain('if not free_move then');
    expect(sql).not.toMatch(/grant [^;]*track_before_dl/);
  });
});
