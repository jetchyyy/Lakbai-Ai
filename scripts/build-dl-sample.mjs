#!/usr/bin/env node
/**
 * Builds the two small static files the public Driver's License page (/drivers-license) loads,
 * so visitors never download the whole question bank:
 *
 *   src/data/public/dl-sample.json  20 mixed questions + 15 sign items, taken from the bank
 *   src/data/public/dl-signs.json   the road sign guide (code, meaning, picture), from docs/research
 *
 * Bank files: scripts/drivers-license-bank/<code>-<letter>/quizzes.json (Question[]).
 * Until those exist, the sample comes from scripts/dl-sample-placeholder.json (hand-made, marked
 * "placeholder": true in the output). Run again after the bank lands: node scripts/build-dl-sample.mjs
 *
 * Picks are spread evenly through each subject's items (sorted by id), so the output is stable.
 * Non-Professional only: DPRO items are left out.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
const write = (p, data) => writeFileSync(join(root, p), JSON.stringify(data) + '\n');

/** 20 questions, split like the Non-Professional exam (18/18/10/14 of 60). */
const QUOTA = { DSGN: 6, DRUL: 6, DLAW: 3, DSAF: 5 };
const SIGN_ITEMS = 15;

const subjectOf = (q) => q.id.split('-')[0].toUpperCase();
const isSign = (q) => q.figure?.type === 'picture' && q.figure.src?.startsWith('/signs/');
const byId = (a, b) => a.id.localeCompare(b.id, 'en', { numeric: true });

/** n items spread evenly through the list, easy and medium first. */
function spread(list, n) {
  const pool = [...list].sort(byId);
  const easy = pool.filter((q) => q.difficulty !== 'hard');
  const from = easy.length >= n ? easy : pool;
  if (from.length <= n) return from;
  return Array.from({ length: n }, (_, i) => from[Math.floor(((i + 0.5) * from.length) / n)]);
}

const bankDirs = existsSync(join(root, 'scripts/drivers-license-bank'))
  ? readdirSync(join(root, 'scripts/drivers-license-bank')).filter((d) => existsSync(join(root, 'scripts/drivers-license-bank', d, 'quizzes.json')))
  : [];

let questions;
let signs;
let placeholder = false;
if (bankDirs.length === 0) {
  placeholder = true;
  const p = read('scripts/dl-sample-placeholder.json');
  questions = p.questions;
  signs = p.signs;
} else {
  const bank = bankDirs.flatMap((d) => read(`scripts/drivers-license-bank/${d}/quizzes.json`)).filter((q) => !q.select && subjectOf(q) !== 'DPRO');
  const withFil = (q) => Boolean(q.fil);
  const pick = (list, n) => {
    const good = list.filter(withFil);
    return spread(good.length >= n ? good : list, n);
  };
  signs = pick(bank.filter((q) => subjectOf(q) === 'DSGN' && isSign(q)), SIGN_ITEMS);
  const taken = new Set(signs.map((q) => q.id));
  questions = Object.entries(QUOTA).flatMap(([code, n]) =>
    pick(bank.filter((q) => subjectOf(q) === code && !isSign(q) && !taken.has(q.id)), n),
  );
  if (questions.length < 20 || signs.length < SIGN_ITEMS) console.warn(`Short: ${questions.length} questions, ${signs.length} sign items`);
}

// Mixed order for the quiz: round-robin across subjects rather than all signs first.
const queues = new Map();
for (const q of questions) queues.set(subjectOf(q), [...(queues.get(subjectOf(q)) ?? []), q]);
const mixed = [];
while ([...queues.values()].some((l) => l.length)) for (const l of queues.values()) if (l.length) mixed.push(l.shift());

write('src/data/public/dl-sample.json', { placeholder, questions: mixed, signs });

// Sign guide: public domain drawings plus our own, without the "plate type" duplicates.
const all = [...read('docs/research/drivers-license/signs.json'), ...read('docs/research/drivers-license/signs-own.json')]
  .filter((s) => !/plate type/i.test(s.meaning));
const groups = [];
for (const s of all) {
  let g = groups.find((x) => x.name === s.group);
  if (!g) groups.push((g = { name: s.group, signs: [] }));
  g.signs.push({ code: s.code.replace(/_/g, ' '), meaning: s.meaning, src: s.src, alt: s.alt });
}
write('src/data/public/dl-signs.json', { groups });
console.log(`dl-sample.json: ${mixed.length} questions + ${signs.length} sign items${placeholder ? ' (PLACEHOLDER)' : ''}; dl-signs.json: ${all.length} signs in ${groups.length} groups`);
