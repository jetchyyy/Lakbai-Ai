#!/usr/bin/env python3
"""Check one engineering mock-board slice (a paper, or half of one) before it is merged into a board.

Usage: python3 scripts/validate-eng-board-slice.py CSTR src/data/mockBoards/civil/parts/b01-cstr-a.json [--hard 0.30]

The file name must be bNN-<code>.json (whole paper, sizes in scripts/engineering.py) or bNN-<code>-<a|b>.json
(half: a is the first half of the ids, b the rest). Checks:
  - item fields and formats (formulas need math true); ids <code>-bNN-NNN inside the slice's range; optional `math` (boolean) and `figure`
  - topics from docs/research/<field>/topics.json
  - answer-length bias (scripts/check-choice-bias.py CODE --file FILE)
  - hard share within 5 points of 30% / 40% / 50% for boards 1 / 2 / 3 (--hard sets another target)
  - each answer letter A-D is the key for 16% to 34% of items
  - no item near-copies another item of this slice, the practice bank (src/data/quizzes/<code>.json), the other
    half of this board, or an EARLIER board (word and number overlap of stem, figure values and keyed option)
  - tracks with a blueprint: each id holds its planned competency, Bloom level and difficulty (scripts/blueprint.py),
    which replaces the hard share
  - every problem item's key matches its recomputed answer (scripts/check-eng-answers.py), with the checks
    in scripts/checks/<field>/<slice file stem>.py, e.g. b01-cstr-a.py
CONTENT_ROOT overrides the repo root (used by the tests).
"""
import json, os, re, subprocess, sys
from collections import Counter
from pathlib import Path

from blueprint import EXTRA, board_slots, has_blueprint, slot_errors
from engineering import FIGURES as ALL_FIGURES, SUBJECTS

SCRIPTS = Path(__file__).resolve().parent
ROOT = Path(os.environ.get('CONTENT_ROOT') or SCRIPTS.parent)
FIELDS = {'id', 'question', 'options', 'answer', 'explanation', 'difficulty', 'topic', 'reference', 'category'}
OPTIONAL = {'math', 'figure'}
FIGURES = ALL_FIGURES - {'picture'}
# Overlap above which two items count as the same. Computation items share much more engineering wording.
LIMIT_PROBLEM, LIMIT_OTHER = 0.70, 0.45
STOP = set('the a an of to and is in for which what on be that at by or as this from are does how when will '
           'its their has have following shown most nearly value'.split())

args = sys.argv[1:]
code, path = args[0].upper(), Path(args[1])
low = code.lower()
if code not in SUBJECTS:
    sys.exit(f'CODE must be one of {", ".join(SUBJECTS)}')
field, track = SUBJECTS[code]['field'], SUBJECTS[code]['track']
cse = field == 'civil-service'
if cse:
    OPTIONAL = OPTIONAL | {'lang'}
m = re.fullmatch(rf'b(\d{{2}})-{low}(?:-([ab]))?\.json', path.name)
if not m:
    sys.exit(f'file name must look like b01-{low}.json or b01-{low}-a.json (got {path.name})')
board, part = int(m.group(1)), m.group(2)
if board not in (1, 2, 3):
    sys.exit('board must be 01, 02 or 03')
size = SUBJECTS[code]['size']
planned = board_slots(code, board, part) if has_blueprint(code) else None
if planned:
    OPTIONAL = OPTIONAL | set(EXTRA)
half = (size + 1) // 2 if not planned else len(board_slots(code, board, 'a'))
lo, hi = {None: (1, size), 'a': (1, half), 'b': (half + 1, size)}[part]
target = float(args[args.index('--hard') + 1]) if '--hard' in args else {1: 0.30, 2: 0.40, 3: 0.50}[board]
errors = []

def need(cond, msg):
    if not cond:
        errors.append(msg)

qs = json.loads(path.read_text())
n = max(len(qs), 1)
need(len(qs) == hi - lo + 1, f'slice needs exactly {hi - lo + 1} items (got {len(qs)})')
topics = json.loads((ROOT / f'docs/research/{field}/topics.json').read_text())[code]

ids = [q.get('id') for q in qs]
need(len(set(ids)) == len(ids), 'duplicate ids')
for q in qs:
    i = q.get('id')
    need(not (FIELDS - set(q)), f'{i}: missing field(s): {", ".join(sorted(FIELDS - set(q)))}')
    need(not (set(q) - FIELDS - OPTIONAL), f'{i}: unknown field(s): {", ".join(sorted(set(q) - FIELDS - OPTIONAL))}')
    mm = re.fullmatch(rf'{low}-b(\d{{2}})-(\d{{3}})', str(i))
    need(mm is not None, f'{i}: id must look like {low}-b{board:02d}-{lo:03d}')
    if mm:
        need(int(mm.group(1)) == board, f'{i}: board number must be {board:02d}')
        need(lo <= int(mm.group(2)) <= hi, f'{i}: this slice\'s ids run {lo:03d}-{hi:03d}')
    opts = q.get('options')
    need(isinstance(opts, list) and len(opts) == 4 and len(set(opts)) == 4, f'{i}: needs 4 distinct options')
    need(q.get('answer') in (0, 1, 2, 3), f'{i}: answer must be 0-3')
    need(q.get('difficulty') in ('easy', 'medium', 'hard'), f'{i}: bad difficulty')
    need(q.get('category') in ('theory', 'problem'), f'{i}: bad category')
    need(q.get('topic') in topics, f'{i}: topic not in syllabus: {q.get("topic")}')
    need(len(q.get('explanation', '')) > 40, f'{i}: explanation too short')
    need(len(q.get('reference', '')) > 0, f'{i}: missing reference')
    need(isinstance(q.get('math', False), bool), f'{i}: math must be true or false')
    text = ' '.join([str(q.get('question')), str(q.get('explanation')), *map(str, opts or [])])
    if cse:
        lang = q.get('lang')
        need('lang' not in q or lang == 'fil', f'{i}: lang must be "fil" when present')
        is_fil_topic = code == 'VERB' and str(q.get('topic', '')).startswith('Filipino:')
        if lang == 'fil':
            need(is_fil_topic, f'{i}: lang "fil" is only allowed in VERB Filipino topics')
        elif is_fil_topic:
            need(False, f'{i}: VERB Filipino-topic items must have "lang": "fil"')
        need(q.get('math') or not re.search(r'\\[A-Za-z%]', text), f'{i}: has a formula, so math must be true')
    else:
        need(q.get('math') or not re.search(r'[$\\]', text), f'{i}: has a formula, so math must be true')
    need(not re.search(r'\b[Oo]ptions? [A-D]\b|\([A-D]\) (?:is|uses|omits)|\b(?:[Ff]irst|[Ss]econd|[Tt]hird|[Ff]ourth|[Ll]ast) (?:options?|choices?|statements?)\b', text), f'{i}: names an option by letter or position (options are shuffled); give its value')
    need(not re.search(r'\\text\{[^{}]*\^', text), f'{i}: ^ inside \\text{{}} (write \\text{{ m}}^2)')
    if not cse or q.get('math'):
        need(text.count('$') % 2 == 0, f'{i}: unbalanced $')
    need(not re.search(r'[\t\f\b\r]', text), f'{i}: control character (bad JSON escaping of a LaTeX command)')
    if 'figure' in q:
        f = q['figure']
        need(isinstance(f, dict) and f.get('type') in FIGURES, f'{i}: figure type must be one of {", ".join(sorted(FIGURES))}')
if planned:
    errors += slot_errors(qs, planned)
if errors:  # the checks below assume well-formed items
    print('\n'.join([f'{len(errors)} problem(s):'] + [f' - {e}' for e in errors[:60]]))
    sys.exit(1)

r = subprocess.run([sys.executable, str(SCRIPTS / 'check-choice-bias.py'), code, '--file', str(path)],
                   env={**os.environ, 'CONTENT_ROOT': str(ROOT)}, capture_output=True, text=True)
print(r.stdout.strip() + r.stderr.strip())
need(r.returncode == 0, 'check-choice-bias.py failed')
if planned:
    r = subprocess.run([sys.executable, str(SCRIPTS / 'check-straw-options.py'), str(path)], capture_output=True, text=True)
    print(r.stdout.strip() + r.stderr.strip())
    need(r.returncode == 0, 'check-straw-options.py failed (run it with --list)')
r = subprocess.run([sys.executable, str(SCRIPTS / 'check-eng-answers.py'), code, '--items', str(path),
                    '--checks', str(ROOT / f'scripts/checks/{field}/{path.stem}.py')],
                   capture_output=True, text=True)
print(r.stdout.strip() + r.stderr.strip())
need(r.returncode == 0, 'check-eng-answers.py failed')

hard = sum(q['difficulty'] == 'hard' for q in qs) / n
need(planned or abs(hard - target) <= 0.05 + 1e-9, f'{hard:.0%} hard items (board {board} needs {target:.0%}, within 5 points)')
letters = Counter(q['answer'] for q in qs)
for i, L in enumerate('ABCD'):
    need(0.16 * n - 1e-9 <= letters[i] <= 0.34 * n + 1e-9,
         f'{letters[i]} answers are option {L} (keep each letter between {0.16 * n:.0f} and {0.34 * n:.0f}); move some answers')

def values(x):
    """The numbers and labels in a figure (not its field names, which every figure of a type shares)."""
    if isinstance(x, dict):
        return ' '.join(values(v) for k, v in x.items() if k not in ('type', 'kind'))
    if isinstance(x, list):
        return ' '.join(values(v) for v in x)
    return str(x)

def sig(q):
    text = f"{q['question']} {q['options'][q['answer']]} {values(q.get('figure', {}))}".lower()
    return {w for w in re.findall(r'\d+(?:\.\d+)?|[^\W\d_]+', text) if w not in STOP and (len(w) > 1 or w.isdigit())}

boards = ROOT / f'src/data/mockBoards/{track}'
others = [ROOT / f'src/data/quizzes/{low}.json']
if planned:  # boards are written before the bank parts are merged
    others += sorted((ROOT / f'scripts/{field}-bank').glob(f'{low}-*/quizzes.json'))
for f in sorted((boards / 'parts').glob(f'b*-{low}*.json')):
    fm = re.fullmatch(rf'b(\d{{2}})-{low}(?:-([ab]))?\.json', f.name)
    if not fm:
        continue
    ob, op = int(fm.group(1)), fm.group(2)
    # Same board: only the other half (a whole file and its halves hold the same items).
    if ob < board or (ob == board and part and op and op != part):
        others.append(f)
others += [f for f in sorted(boards.glob(f'board-*/{low}.json')) if int(f.parent.name.split('-')[1]) < board]

FIGURE_OPTIONS = ['Figure A', 'Figure B', 'Figure C', 'Figure D']
def is_pattern(q):
    return q.get('options') == FIGURE_OPTIONS or (isinstance(q.get('figure'), dict) and q['figure'].get('type') == 'pattern')

mine = [(q, sig(q)) for q in qs]
pool = [(o, sig(o), f.name) for f in others if f.exists() for o in json.loads(f.read_text())]
for k, (q, s) in enumerate(mine):
    if is_pattern(q):
        continue
    for o, w, name in pool + [(o, w, path.name) for o, w in mine[:k]]:
        if is_pattern(o):
            continue
        limit = LIMIT_PROBLEM if q['category'] == o.get('category') == 'problem' else LIMIT_OTHER
        j = len(s & w) / max(1, len(s | w))
        if j > limit:
            need(False, f"{q['id']}: tests the same thing as {o['id']} in {name} (overlap {j:.2f}, max {limit:.2f})")
            break  # one report per item is enough

print(f'board slice: {len(qs)} items, {hard:.0%} hard, keys {[letters[i] for i in range(4)]}')
if errors:
    print(f'{len(errors)} problem(s):')
    for e in errors[:60]:
        print(' -', e)
    sys.exit(1)
print('OK')
