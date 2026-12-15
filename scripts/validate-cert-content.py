#!/usr/bin/env python3
"""Check one certification's content files against the app's content rules.

Usage: python3 scripts/validate-cert-content.py CTT [quizzes|study|situations|all]
       (situations: NLE papers only, src/data/situations/<code>.json; not part of "all")

Topics come from docs/research/certs/topics.json ({"CTT": ["topic", ...], ...}),
or docs/research/nle/topics.json for the NLE papers (NP1-NP5).
Mirrors src/data/content.test.ts and questionBank.test.ts so writers can check
their files before the subject goes live in subjects.json.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
code = sys.argv[1].upper()
part = sys.argv[2] if len(sys.argv) > 2 else 'all'
low = code.lower()
# NLE papers (NP1-NP5) keep their syllabus in docs/research/nle/topics.json.
topics_file = 'docs/research/nle/topics.json' if re.fullmatch(r'NP[1-5]', code) else 'docs/research/certs/topics.json'
topics = json.loads((ROOT / topics_file).read_text())[code]
errors = []

def load(kind):
    return json.loads((ROOT / f'src/data/{kind}/{low}.json').read_text())

def need(cond, msg):
    if not cond:
        errors.append(msg)

if part in ('quizzes', 'all'):
    qs = load('quizzes')
    ids = [q.get('id') for q in qs]
    need(len(set(ids)) == len(ids), 'quizzes: duplicate ids')
    keys = {'id', 'question', 'options', 'answer', 'explanation', 'difficulty', 'topic', 'reference', 'category'}
    for q in qs:
        i = q.get('id')
        need(set(q) == keys, f'{i}: fields must be exactly {sorted(keys)} (got {sorted(q)})')
        need(re.fullmatch(rf'{low}-\d{{3}}', str(i)) is not None, f'{i}: id must look like {low}-001')
        need(isinstance(q.get('options'), list) and len(q['options']) == 4 and len(set(q['options'])) == 4, f'{i}: needs 4 distinct options')
        need(q.get('answer') in (0, 1, 2, 3), f'{i}: answer must be 0-3')
        need(q.get('difficulty') in ('easy', 'medium', 'hard'), f'{i}: bad difficulty')
        need(q.get('category') in ('theory', 'problem'), f'{i}: bad category')
        need(q.get('topic') in topics, f'{i}: topic not in syllabus: {q.get("topic")}')
        need(len(q.get('explanation', '')) > 40, f'{i}: explanation too short')
        need(len(q.get('reference', '')) > 0, f'{i}: missing reference')
    for t in topics:
        n = sum(q.get('topic') == t for q in qs)
        need(n >= 15, f'quizzes: topic has {n} questions (need 15+): {t}')
    if qs:
        answers = [q['answer'] for q in qs if q.get('answer') in (0, 1, 2, 3)]
        share = max(answers.count(k) for k in range(4)) / len(answers)
        need(share <= 0.4, f'quizzes: answer key is lopsided ({share:.0%} on one letter)')
        probs = sum(q.get('category') == 'problem' for q in qs) / len(qs)
        need(probs >= 0.3, f'quizzes: only {probs:.0%} problem questions (need 30%+)')
    print(f'quizzes: {len(qs)} questions')

if part in ('study', 'all'):
    fc, gl, lt = load('flashcards'), load('glossary'), load('lightning')
    for name, items in (('flashcards', fc), ('glossary', gl), ('lightning', lt)):
        ids = [x.get('id') for x in items]
        need(len(set(ids)) == len(ids), f'{name}: duplicate ids')
        for x in items:
            need(x.get('subjectCode') == code, f'{x.get("id")}: subjectCode must be {code}')
            need(x.get('topic') in topics, f'{x.get("id")}: topic not in syllabus: {x.get("topic")}')
    for f in fc:
        need(re.fullmatch(rf'fc-{low}-\d{{3}}', str(f.get('id'))) is not None, f'{f.get("id")}: id must look like fc-{low}-001')
        need(len(f.get('question', '')) > 5 and len(f.get('answer', '')) > 2, f'{f.get("id")}: question/answer too short')
    answers = [g.get('answer') for g in gl]
    need(len(set(answers)) == len(answers), 'glossary: answers must be unique')
    for g in gl:
        i = g.get('id')
        need(re.fullmatch(rf'gl-{low}-\d{{3}}', str(i)) is not None, f'{i}: id must look like gl-{low}-001')
        a = g.get('answer', '')
        need(re.fullmatch(r'[A-Z]{3,10}', a) is not None, f'{i}: answer must be ONE word of 3-10 capital letters A-Z')
        need(len(g.get('clue', '')) <= 80, f'{i}: clue over 80 chars')
        need(len(g.get('meaning', '')) <= 90, f'{i}: meaning over 90 chars')
        need(a not in g.get('clue', '').upper(), f'{i}: clue gives away the answer')
        need(re.search(rf'\b{re.escape(a)}\b', g.get('meaning', ''), re.I) is None, f'{i}: meaning contains the answer')
        need(len(g.get('reference', '')) > 0, f'{i}: missing reference')
    for l in lt:
        i = l.get('id')
        need(re.fullmatch(rf'lt-{low}-\d{{3}}', str(i)) is not None, f'{i}: id must look like lt-{low}-001')
        need(isinstance(l.get('isTrue'), bool), f'{i}: isTrue must be a boolean')
        need(len(l.get('statement', '')) > 10 and len(l.get('correction', '')) > 10, f'{i}: statement/correction too short')
        need(len(l.get('reference', '')) > 0, f'{i}: missing reference')
    need(len(gl) >= 25, f'glossary: {len(gl)} entries (need 25+)')
    need(len(lt) >= 25, f'lightning: {len(lt)} statements (need 25+)')
    if lt:
        share = sum(bool(l.get('isTrue')) for l in lt) / len(lt)
        need(0.35 <= share <= 0.65, f'lightning: {share:.0%} true (need 35-65%)')
    for t in topics:
        need(sum(f.get('topic') == t for f in fc) >= 12, f'flashcards: need 12+ for topic: {t}')
        need(sum(g.get('topic') == t for g in gl) >= 12, f'glossary: need 12+ for topic: {t}')
        need(sum(l.get('topic') == t for l in lt) >= 6, f'lightning: need 6+ for topic: {t}')
    print(f'study: {len(fc)} flashcards, {len(gl)} glossary, {len(lt)} lightning')

if part == 'situations':
    # Board-style cases: 25+ situations, each a case text + exactly 5 items (a 100-item paper is 20 of them).
    sits = json.loads((ROOT / f'src/data/situations/{low}.json').read_text())
    keys = {'id', 'question', 'options', 'answer', 'explanation', 'difficulty', 'topic', 'reference', 'category'}
    sids = [x.get('id') for x in sits]
    need(len(set(sids)) == len(sids), 'situations: duplicate ids')
    need(len(sits) >= 25, f'situations: {len(sits)} (need 25+)')
    qs = []
    for x in sits:
        sid = x.get('id')
        need(set(x) == {'id', 'topic', 'text', 'questions'}, f'{sid}: fields must be exactly id, topic, text, questions')
        need(re.fullmatch(rf'{low}-s\d{{2}}', str(sid)) is not None, f'{sid}: id must look like {low}-s01')
        need(x.get('topic') in topics, f'{sid}: topic not in syllabus: {x.get("topic")}')
        need(len(x.get('text', '')) >= 120, f'{sid}: situation text too short (120+ chars)')
        items = x.get('questions', [])
        need(len(items) == 5, f'{sid}: needs exactly 5 questions (got {len(items)})')
        for k, q in enumerate(items, 1):
            i = q.get('id')
            qs.append(q)
            need(set(q) == keys, f'{i}: fields must be exactly {sorted(keys)}')
            need(i == f'{sid}-{k}', f'{i}: id must be {sid}-{k}')
            need(isinstance(q.get('options'), list) and len(q['options']) == 4 and len(set(q['options'])) == 4, f'{i}: needs 4 distinct options')
            need(q.get('answer') in (0, 1, 2, 3), f'{i}: answer must be 0-3')
            need(q.get('difficulty') in ('easy', 'medium', 'hard'), f'{i}: bad difficulty')
            need(q.get('category') in ('theory', 'problem'), f'{i}: bad category')
            need(q.get('topic') in topics, f'{i}: topic not in syllabus')
            need(len(q.get('explanation', '')) > 40, f'{i}: explanation too short')
            need(len(q.get('reference', '')) > 0, f'{i}: missing reference')
    used = {x.get('topic') for x in sits}
    need(len(used) >= min(8, len(topics)), f'situations: cover 8+ syllabus topics (got {len(used)})')
    if qs:
        answers = [q['answer'] for q in qs if q.get('answer') in (0, 1, 2, 3)]
        share = max(answers.count(k) for k in range(4)) / len(answers)
        need(share <= 0.35, f'situations: answer key is lopsided ({share:.0%} on one letter)')
    print(f'situations: {len(sits)} situations, {len(qs)} items')

if errors:
    print(f'{len(errors)} problem(s):')
    for e in errors[:60]:
        print(' -', e)
    sys.exit(1)
print('OK')
