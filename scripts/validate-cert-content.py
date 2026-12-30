#!/usr/bin/env python3
"""Check one certification's content files against the app's content rules.

Usage: python3 scripts/validate-cert-content.py CTT [quizzes|study|situations|all] [slice.json]
       (quizzes slice.json: engineering only, per-item rules for one writer's part)
       (situations: NLE papers and NCLEX-RN subjects, src/data/situations/<code>.json; not part of "all")

Topics come from docs/research/certs/topics.json ({"CTT": ["topic", ...], ...}),
docs/research/nle/topics.json for the NLE papers (NP1-NP5), or
docs/research/nclex/topics.json for the NCLEX-RN subjects (RN1-RN4).

NCLEX-RN items may be select-all-that-apply (SATA): they carry an extra `select` list (sorted,
unique indexes of every correct option, 2+), have 5-6 distinct options, and `answer` equals
`select[0]`. Everything else is a 4-option multiple-choice item with the usual rules.
NCLEX-RN case studies have exactly 6 items (NLE situations have 5), and a subject needs 10+.
LET subjects (LGE LPE LENG LFIL LMAT LSCI LSOC LVAL LPED LCAR LAFA LHE LIA LICT LTVT) read docs/research/let/topics.json and use
4-option items like the NLE ones. They add an optional `lang` field on quiz items: "fil" marks an item
written in Filipino. LFIL items must all carry it; it is only allowed in LFIL and LGE; LGE items whose topic
is a Filipino topic must carry it. LGE Filipino topics are those containing the word "Filipino" or listed
under the optional "LGE_FIL" key of topics.json.
Engineering subjects (scripts/engineering.py) read docs/research/<field>/topics.json. Their items may add `math` (boolean) and,
on questions only, `figure` (object with a known `type`). Text with LaTeX or $...$ needs math true, and "$"
is never money. Full files need the counts, figure share and problem share in scripts/engineering.py.
Recompute the answers separately with scripts/check-eng-answers.py.
Mirrors src/data/content.test.ts and questionBank.test.ts so writers can check
their files before the subject goes live in subjects.json.
"""
import json, os, re, sys
from pathlib import Path

from blueprint import EXTRA, has_blueprint
from engineering import FIGURES, SUBJECTS

ROOT = Path(os.environ.get('CONTENT_ROOT') or Path(__file__).resolve().parent.parent)
code = sys.argv[1].upper()
part = sys.argv[2] if len(sys.argv) > 2 else 'all'
low = code.lower()
# NLE papers (NP1-NP5) and NCLEX-RN subjects (RN1-RN4) keep their syllabus in their own topics.json.
rn = re.fullmatch(r'RN[1-4]', code) is not None
let = re.fullmatch(r'L(GE|PE|ENG|FIL|MAT|SCI|SOC|VAL|PED|CAR|AFA|HE|IA|ICT|TVT)', code) is not None
eng = SUBJECTS.get(code)
slice_file = sys.argv[3] if eng and part == 'quizzes' and len(sys.argv) > 3 else None
cse = bool(eng and eng['field'] == 'civil-service')
dl = bool(eng and eng['field'] == 'drivers-license')
if eng:
    topics_file = f'docs/research/{eng["field"]}/topics.json'
elif let:
    topics_file = 'docs/research/let/topics.json'
elif rn:
    topics_file = 'docs/research/nclex/topics.json'
elif re.fullmatch(r'NP[1-5]', code):
    topics_file = 'docs/research/nle/topics.json'
else:
    topics_file = 'docs/research/certs/topics.json'
topics_all = json.loads((ROOT / topics_file).read_text())
topics = topics_all[code]
# LGE topics written in Filipino: the word "Filipino" in the topic, or the optional "LGE_FIL" list.
fil_topics = {t for t in topics if re.search(r'\bfilipino\b', t, re.I)} | set(topics_all.get('LGE_FIL', [])) if code == 'LGE' else set()
FIL_MARKERS = {'ang', 'ng', 'sa', 'mga', 'ay', 'na', 'at', 'ni', 'si', 'ang', 'kung', 'alin', 'ito'}
errors = []

def load(kind):
    return json.loads((ROOT / f'src/data/{kind}/{low}.json').read_text())

def need(cond, msg):
    if not cond:
        errors.append(msg)

BASE_KEYS = {'id', 'question', 'options', 'answer', 'explanation', 'difficulty', 'topic', 'reference', 'category'}

BLOOM = ('remembering', 'understanding', 'applying', 'analyzing', 'evaluating', 'creating')
HIGHER = set(BLOOM[2:])

def check_choices(q, i, extra=frozenset()):
    """Options and answer key: 4-option MCQ, or (NCLEX-RN only) SATA with `select`.
    `extra`: optional fields allowed here (NLE situation items carry `bloom`)."""
    opts = q.get('options')
    q = {k: v for k, v in q.items() if k not in extra}
    if let or cse:
        q = {k: v for k, v in q.items() if k != 'lang'}
    if dl:
        q = {k: v for k, v in q.items() if k != 'fil'}
    if eng:
        # Parts of a track with a blueprint also carry competency and bloom (scripts/blueprint.py); build-eng-bank.py drops them.
        q = {k: v for k, v in q.items() if k not in ('math', 'figure', *(EXTRA if slice_file and has_blueprint(code) else ()))}
    if 'select' in q:
        need(rn, f'{i}: select-all-that-apply items are for NCLEX-RN subjects only')
        need(set(q) == BASE_KEYS | {'select'}, f'{i}: SATA fields must be exactly {sorted(BASE_KEYS | {"select"})}')
        need(isinstance(opts, list) and len(opts) in (5, 6) and len(set(opts)) == len(opts), f'{i}: SATA needs 5-6 distinct options')
        sel = q.get('select')
        ok = isinstance(sel, list) and len(sel) >= 2 and all(isinstance(k, int) and not isinstance(k, bool) for k in sel)
        need(ok, f'{i}: select must be a list of 2+ option indexes')
        if ok:
            need(sel == sorted(set(sel)), f'{i}: select must be sorted and unique')
            need(all(0 <= k < len(opts or []) for k in sel), f'{i}: select index out of range')
            need(len(sel) < len(opts or []), f'{i}: select cannot be every option')
            need(q.get('answer') == sel[0], f'{i}: answer must equal select[0]')
    else:
        need(set(q) == BASE_KEYS, f'{i}: fields must be exactly {sorted(BASE_KEYS)} (got {sorted(q)})')
        need(isinstance(opts, list) and len(opts) == 4 and len(set(opts)) == 4, f'{i}: needs 4 distinct options')
        need(q.get('answer') in (0, 1, 2, 3), f'{i}: answer must be 0-3')

def check_lang(q, i):
    """LET and Civil Service `lang` rules: only "fil" is valid; Filipino topics require it and no other item may have it."""
    lang = q.get('lang')
    need('lang' not in q or lang == 'fil', f'{i}: lang must be "fil" when present (English items omit it)')
    if lang == 'fil':
        if cse:
            need(code == 'VERB' and str(q.get('topic', '')).startswith('Filipino:'),
                 f'{i}: lang "fil" is only allowed in VERB Filipino topics')
        else:
            need(code in ('LFIL', 'LGE'), f'{i}: lang "fil" is only allowed in LFIL and LGE')
        text = ' '.join([q.get('question', ''), q.get('explanation', '')] + [o for o in q.get('options', []) if isinstance(o, str)])
        hits = sum(w in FIL_MARKERS for w in re.findall(r"[\w']+", text.lower()))
        need(hits >= 2, f'{i}: lang is "fil" but the text does not look like Filipino')
    elif code == 'LFIL':
        need(False, f'{i}: LFIL items must have "lang": "fil"')
    elif code == 'LGE' and q.get('topic') in fil_topics:
        need(False, f'{i}: LGE Filipino-topic items must have "lang": "fil"')
    elif cse and code == 'VERB' and str(q.get('topic', '')).startswith('Filipino:'):
        need(False, f'{i}: VERB Filipino-topic items must have "lang": "fil"')

def check_fil(x, i, fields):
    """Driver's license items carry a Filipino version in `fil`: same fields, same option order."""
    f = x.get('fil')
    if not isinstance(f, dict) or set(f) != set(fields):
        need(False, f'{i}: fil must have exactly {sorted(fields)}')
        return
    for name in fields:
        need(type(f[name]) is type(x.get(name)) and bool(f[name]), f'{i}: fil.{name} is empty or the wrong kind')
    if 'options' in fields and isinstance(f['options'], list):
        need(len(f['options']) == 4 and len(set(f['options'])) == 4, f'{i}: fil.options needs 4 distinct options')
    text = ' '.join(str(v) for v in f.values())
    need(sum(w in FIL_MARKERS for w in re.findall(r"[\w']+", text.lower())) >= 2, f'{i}: fil does not look like Filipino')

def check_math(x, i, fields, figure_ok):
    """Engineering formula and figure rules for one item of any kind."""
    math = x.get('math', False)
    need(isinstance(math, bool), f'{i}: math must be true or false')
    if 'figure' in x:
        f = x['figure']
        need(figure_ok, f'{i}: this kind of content takes no figure')
        if isinstance(f, dict) and f.get('type') == 'picture':
            src = str(f.get('src', ''))
            need(re.fullmatch(r'/(civil|electrical|mechanical|signs)/[a-z0-9-]+\.(webp|svg|png)', src), f'{i}: picture src must be /civil/<name>.webp or /electrical|mechanical/<name>.svg')
            need((ROOT / f'public{src}').is_file(), f'{i}: picture file public{src} is missing')
            need(len(str(f.get('alt', ''))) > 10, f'{i}: picture needs an alt text')
            need(x.get('category', 'theory') == 'theory', f'{i}: picture items are theory items')
        need(isinstance(f, dict) and f.get('type') in FIGURES, f'{i}: figure type must be one of {", ".join(sorted(FIGURES))}')
    for name in fields:
        value = x.get(name, '')
        for text in (value if isinstance(value, list) else [value]):
            text = str(text)
            if re.search(r'[\t\f\b\r]', text):
                need(False, f'{i}: {name} has a control character (bad JSON escaping: write \\\\times, \\\\frac, \\\\text)')
                continue
            if not cse and '\\$' in text:
                need(False, f'{i}: {name} has $ used as money (write ₱ or PHP)')
                continue
            if re.search(r'\\text\{[^{}]*\^', text):
                need(False, f'{i}: {name} has ^ inside \\text{{}} (write \\text{{ m}}^2, not \\text{{ m^2}})')
            parts = re.split(r'\${1,2}', text)  # odd parts are formulas
            formulas, plain = parts[1::2], parts[0::2]
            latex = re.search(r'\\[A-Za-z%]', text)
            if math is not True:
                if cse:
                    need(not latex, f'{i}: {name} has LaTeX, so it needs "math": true')
                else:
                    need(not latex and '$' not in text, f'{i}: {name} has LaTeX or $, so it needs "math": true (money is ₱, not $)')
                continue
            if len(parts) % 2 == 0:
                need(False, f'{i}: {name} has an unbalanced $')
                continue
            need(all(f and f == f.strip() for f in formulas) and not any(p[:1].isdigit() for p in plain[1:]),
                 f'{i}: {name} has $ used as money, or a space just inside $...$')
            need(not any(re.search(r'\\[A-Za-z%]', p) for p in plain), f'{i}: {name} has LaTeX outside $...$')

def key_shares(items):
    """Share of MCQ items on the most common answer letter (SATA items have no single key)."""
    answers = [q['answer'] for q in items if 'select' not in q and q.get('answer') in (0, 1, 2, 3)]
    return max(answers.count(k) for k in range(4)) / len(answers) if answers else 0

def check_quiz_item(q, id_pattern, id_example):
    """Per-item rules for a practice-bank item; mock-board slices reuse them with their own id pattern."""
    i = q.get('id')
    check_choices(q, i)
    need(re.fullmatch(id_pattern, str(i)) is not None, f'{i}: id must look like {id_example}')
    need(q.get('difficulty') in ('easy', 'medium', 'hard'), f'{i}: bad difficulty')
    need(q.get('category') in ('theory', 'problem'), f'{i}: bad category')
    need(q.get('topic') in topics, f'{i}: topic not in syllabus: {q.get("topic")}')
    need(len(q.get('explanation', '')) > 40, f'{i}: explanation too short')
    need(len(q.get('reference', '')) > 0, f'{i}: missing reference')
    if let or cse:
        check_lang(q, i)
    if eng:
        check_math(q, i, ('question', 'options', 'explanation'), True)
    if dl:
        check_fil(q, i, ('question', 'options', 'explanation'))

# NCLEX-RN and LET subjects have more topics for fewer items, so their per-topic floors are lower.
# LET majors carry 60 flashcards / 30 glossary / 30 true-false over 8-16 topics, so their study floors are lower still. Engineering uses the LET floors.
min_q, min_fc, min_gl, min_lt = (8, 3, 2, 2) if let or eng else (8, 5, 3, 3) if rn else (15, 12, 12, 6)

if part in ('quizzes', 'all'):
    # Engineering only: a third argument checks one writer's part (per-item rules, no file-wide counts).
    qs = json.loads(Path(slice_file).read_text()) if slice_file else load('quizzes')
    ids = [q.get('id') for q in qs]
    need(len(set(ids)) == len(ids), 'quizzes: duplicate ids')
    for q in qs:
        check_quiz_item(q, rf'{low}-\d{{3}}', f'{low}-001')
    for t in [] if slice_file else topics:
        n = sum(q.get('topic') == t for q in qs)
        need(n >= min_q, f'quizzes: topic has {n} questions (need {min_q}+): {t}')
    if eng and not slice_file:
        n = max(len(qs), 1)
        need(len(qs) >= eng['least'][0], f'quizzes: {len(qs)} questions (need {eng["least"][0]}+)')
        for k, letter in enumerate('ABCD'):
            share = sum(q.get('answer') == k for q in qs) / n
            need(0.16 <= share <= 0.34, f'quizzes: option {letter} is the key for {share:.0%} (keep each letter 16-34%)')
        floor = eng['problems']
        probs = sum(q.get('category') == 'problem' for q in qs) / n
        need(probs >= floor, f'quizzes: only {probs:.0%} problem questions (need {floor:.0%}+)')
        figs = sum('figure' in q for q in qs) / n
        need(figs >= eng['figures'], f'quizzes: only {figs:.0%} of items have figures (need {eng["figures"]:.0%}+)')
    if qs and not eng:
        share = key_shares(qs)
        need(share <= 0.4, f'quizzes: answer key is lopsided ({share:.0%} on one letter)')
        probs = sum(q.get('category') == 'problem' for q in qs) / len(qs)
        need(probs >= 0.3, f'quizzes: only {probs:.0%} problem questions (need 30%+)')
    if rn:
        nsata = sum('select' in q for q in qs)
        need(nsata >= 0.15 * len(qs), f'quizzes: only {nsata} SATA items of {len(qs)} (need about 25%, at least 15%)')
        print(f'quizzes: {len(qs)} questions ({nsata} select-all-that-apply)')
    else:
        print(f'quizzes: {len(qs)} questions')

if part in ('study', 'all'):
    fc, gl, lt = load('flashcards'), load('glossary'), load('lightning')
    for name, items in (('flashcards', fc), ('glossary', gl), ('lightning', lt)):
        ids = [x.get('id') for x in items]
        need(len(set(ids)) == len(ids), f'{name}: duplicate ids')
        for x in items:
            need(x.get('subjectCode') == code, f'{x.get("id")}: subjectCode must be {code}')
            need(x.get('topic') in topics, f'{x.get("id")}: topic not in syllabus: {x.get("topic")}')
    if eng:
        for items, fields in ((fc, ('question', 'answer')), (gl, ('clue', 'meaning')), (lt, ('statement', 'correction'))):
            for x in items:
                check_math(x, x.get('id'), fields, dl and items is fc)
                if dl and items is not gl:
                    check_fil(x, x.get('id'), fields)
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
    _, fc_total, gl_total, lt_total = eng['least'] if eng else (0, 0, 25, 25)
    need(len(fc) >= fc_total, f'flashcards: {len(fc)} cards (need {fc_total}+)')
    need(len(gl) >= gl_total, f'glossary: {len(gl)} entries (need {gl_total}+)')
    need(len(lt) >= lt_total, f'lightning: {len(lt)} statements (need {lt_total}+)')
    if lt:
        share = sum(bool(l.get('isTrue')) for l in lt) / len(lt)
        need(0.35 <= share <= 0.65, f'lightning: {share:.0%} true (need 35-65%)')
    for t in topics:
        need(sum(f.get('topic') == t for f in fc) >= min_fc, f'flashcards: need {min_fc}+ for topic: {t}')
        need(sum(g.get('topic') == t for g in gl) >= min_gl, f'glossary: need {min_gl}+ for topic: {t}')
        need(sum(l.get('topic') == t for l in lt) >= min_lt, f'lightning: need {min_lt}+ for topic: {t}')
    print(f'study: {len(fc)} flashcards, {len(gl)} glossary, {len(lt)} lightning')

if part == 'situations':
    # NLE board situations: 25+, each a case text + exactly 5 items (a 100-item paper is 20 of them).
    # NCLEX-RN case studies (Next Gen): 10+, each a case text + exactly 6 items, MCQ or SATA.
    # Optional 3rd argument: a slice file (e.g. src/data/situations/parts/np1-a.json); pool-wide checks are skipped.
    part_file = sys.argv[3] if len(sys.argv) > 3 else None
    sits = json.loads((Path(part_file) if part_file else ROOT / f'src/data/situations/{low}.json').read_text())
    nle = not rn
    per_case = 6 if rn else 5
    min_cases = 10 if rn else 25
    sids = [x.get('id') for x in sits]
    need(len(set(sids)) == len(sids), 'situations: duplicate ids')
    if not part_file:
        need(len(sits) >= min_cases, f'situations: {len(sits)} (need {min_cases}+)')
    qs = []
    for x in sits:
        sid = x.get('id')
        need(set(x) == {'id', 'topic', 'text', 'questions'}, f'{sid}: fields must be exactly id, topic, text, questions')
        need(re.fullmatch(rf'{low}-s\d{{2}}', str(sid)) is not None, f'{sid}: id must look like {low}-s01')
        need(x.get('topic') in topics, f'{sid}: topic not in syllabus: {x.get("topic")}')
        need(len(x.get('text', '')) >= (150 if nle else 120), f'{sid}: situation text too short ({150 if nle else 120}+ chars)')
        items = x.get('questions', [])
        need(len(items) == per_case, f'{sid}: needs exactly {per_case} questions (got {len(items)})')
        for k, q in enumerate(items, 1):
            i = q.get('id')
            qs.append(q)
            check_choices(q, i, frozenset({'bloom'}) if nle else frozenset())
            if nle:
                need(q.get('bloom') in BLOOM, f'{i}: bloom must be one of {", ".join(BLOOM)}')
            need(i == f'{sid}-{k}', f'{i}: id must be {sid}-{k}')
            need(q.get('difficulty') in ('easy', 'medium', 'hard'), f'{i}: bad difficulty')
            need(q.get('category') in ('theory', 'problem'), f'{i}: bad category')
            need(q.get('topic') in topics, f'{i}: topic not in syllabus')
            need(len(q.get('explanation', '')) > 40, f'{i}: explanation too short')
            need(len(q.get('reference', '')) > 0, f'{i}: missing reference')
    used = {x.get('topic') for x in sits}
    if not part_file:
        need(len(used) >= min(8, len(topics)), f'situations: cover 8+ syllabus topics (got {len(used)})')
    if nle and sits:
        # PRC Table of Specifications: mostly application-level items, each situation a mix of
        # recall, SATA-style combination items, prioritization and application (tester feedback, Dec 2026).
        combo = lambda q: re.search(r'(^|\s)1\)', q.get('question', '')) and re.search(r'(^|\s)3\)', q.get('question', ''))
        prio = lambda q: re.search(r'priority|first|initial|most important|immediate|highest|best', q.get('question', ''), re.I)
        for x in sits:
            items = x.get('questions', [])
            hi = sum(q.get('bloom') in HIGHER for q in items)
            need(hi >= 3, f'{x.get("id")}: needs 3+ items at applying level or higher (got {hi})')
            need(sum(q.get('bloom') == 'remembering' for q in items) <= 1, f'{x.get("id")}: at most 1 remembering item')
        n = max(len(qs), 1)
        rem = sum(q.get('bloom') == 'remembering' for q in qs) / n
        hi = sum(q.get('bloom') in HIGHER for q in qs) / n
        need(rem <= 0.15, f'situations: {rem:.0%} remembering items (max 15%)')
        need(hi >= 0.65, f'situations: {hi:.0%} items at applying or higher (need 65%+)')
        with_combo = sum(any(combo(q) for q in x.get('questions', [])) for x in sits) / len(sits)
        need(with_combo >= 0.7, f'situations: {with_combo:.0%} have a SATA-style combination item "1) ... 3) ..." (need 70%+)')
        with_prio = sum(any(prio(q) for q in x.get('questions', [])) for x in sits) / len(sits)
        need(with_prio >= 0.6, f'situations: {with_prio:.0%} have a prioritization item (need 60%+)')
        if not part_file:
            bp = json.loads((ROOT / 'src/data/nursing/nleBlueprint.json').read_text())[code]
            for t, w in bp.items():
                have = sum(x.get('topic') == t for x in sits)
                want = -(-w // 5) + 1
                need(have >= want, f'situations: {have} for "{t}" (Table of Specifications weight {w}: need {want}+)')
    if qs:
        share = key_shares(qs)
        need(share <= 0.35, f'situations: answer key is lopsided ({share:.0%} on one letter)')
    print(f'situations: {len(sits)} situations, {len(qs)} items')

if part == 'board':
    # LET mock-board slice: a plain array of practice-bank-style items with ids like lge-b01-001.
    # Third argument: the slice file. Slice-wide rules (topic half, floors, hard share...) live in validate-let-board-slice.py.
    qs = json.loads(Path(sys.argv[3]).read_text())
    ids = [q.get('id') for q in qs]
    need(len(set(ids)) == len(ids), 'board slice: duplicate ids')
    for q in qs:
        check_quiz_item(q, rf'{low}-b\d{{2}}-\d{{3}}', f'{low}-b01-001')
    print(f'board slice: {len(qs)} items')

if errors:
    print(f'{len(errors)} problem(s):')
    for e in errors[:60]:
        print(' -', e)
    sys.exit(1)
print('OK')
