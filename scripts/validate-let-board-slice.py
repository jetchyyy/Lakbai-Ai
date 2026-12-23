#!/usr/bin/env python3
"""Check one LET mock-board slice (75 standalone items of LGE or LPE) before it is merged into a board.

Usage: python3 scripts/validate-let-board-slice.py LGE src/data/mockBoards/let/parts/b01-lge-a.json [--hard 0.30] [--hard-max 0.45]

The file name must be bNN-<code>-<a|b>.json. Checks:
  - item fields and formats (scripts/validate-cert-content.py CODE board FILE: ids lge-bNN-NNN, `lang` rules for Filipino)
  - answer-length bias (scripts/check-choice-bias.py CODE --file FILE)
  - exactly 75 items, ids inside the slice's range (a: 001-075, b: 076-150) and carrying the file's board number
  - topics only from the slice's half of docs/research/let/topics.json (a = first half, b = second half),
    and every topic of that half has 8+ items
  - hard share at least --hard (board tier: 0.30 boards 1-5, 0.45 boards 6-10, 0.60 boards 11-15) and at most
    --hard-max (default 0.45 / 0.60 / none, keeps the ramp across boards)
  - 60%+ "problem" items; each answer letter A-D is the key for 16% to 34% of items
  - no 8-word run of a stem repeats the practice bank (src/data/quizzes/<code>.json)
  - no item tests the same thing as an item of the other slice of the same board (word overlap of stem + answer above 0.30)
  - no item near-copies an item of an EARLIER board (src/data/mockBoards/let/board-NN/<code>.json) or an earlier
    slice in parts/ (overlap above 0.40, or 58%+ of the shorter item's words shared)
CONTENT_ROOT overrides the repo root (used by the tests).
"""
import json, math, os, re, subprocess, sys
from collections import Counter
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
ROOT = Path(os.environ.get('CONTENT_ROOT') or SCRIPTS.parent)
args = sys.argv[1:]
code, path = args[0].upper(), Path(args[1])
low = code.lower()
if code not in ('LGE', 'LPE'):
    sys.exit('CODE must be LGE or LPE')
m = re.fullmatch(rf'b(\d{{2}})-{low}-([ab])\.json', path.name)
if not m:
    sys.exit(f'file name must look like b01-{low}-a.json (got {path.name})')
board, half = int(m.group(1)), m.group(2)
tier = 1 if board <= 5 else 2 if board <= 10 else 3
opt = lambda name, default: float(args[args.index(name) + 1]) if name in args else default
hard_min = opt('--hard', {1: 0.30, 2: 0.45, 3: 0.60}[tier])
hard_max = opt('--hard-max', {1: 0.45, 2: 0.60, 3: 1.0}[tier])
errors = []

def need(cond, msg):
    if not cond:
        errors.append(msg)

env = {**os.environ, 'CONTENT_ROOT': str(ROOT)}
for cmd in ([sys.executable, str(SCRIPTS / 'validate-cert-content.py'), code, 'board', str(path)],
            [sys.executable, str(SCRIPTS / 'check-choice-bias.py'), code, '--file', str(path)]):
    r = subprocess.run(cmd, env=env, capture_output=True, text=True)
    print(r.stdout.strip() + r.stderr.strip())
    need(r.returncode == 0, f'{Path(cmd[1]).name} failed')

qs = json.loads(path.read_text())
n = max(len(qs), 1)
need(len(qs) == 75, f'slice needs exactly 75 items (got {len(qs)})')

# ids: board number and range
lo, hi = (1, 75) if half == 'a' else (76, 150)
for q in qs:
    mm = re.fullmatch(rf'{low}-b(\d{{2}})-(\d{{3}})', str(q.get('id')))
    if mm:
        need(int(mm.group(1)) == board, f"{q['id']}: board number must be {board:02d}")
        need(lo <= int(mm.group(2)) <= hi, f"{q['id']}: slice {half} ids run {lo:03d}-{hi:03d}")

# topics: this slice's half only, 8+ each
topics = json.loads((ROOT / 'docs/research/let/topics.json').read_text())[code]
cut = math.ceil(len(topics) / 2)
mine_topics = topics[:cut] if half == 'a' else topics[cut:]
for q in qs:
    need(q.get('topic') in mine_topics, f"{q.get('id')}: topic belongs to the other half or is unknown: {q.get('topic')}")
for t in mine_topics:
    c = sum(q.get('topic') == t for q in qs)
    need(c >= 8, f'topic has {c} items (need 8+): {t}')

# difficulty, category, answer letters
hard = sum(q.get('difficulty') == 'hard' for q in qs) / n
need(hard >= hard_min - 1e-9, f'only {hard:.0%} hard items (need {hard_min:.0%}+)')
need(hard <= hard_max + 1e-9, f'{hard:.0%} hard items (at most {hard_max:.0%} for this board; relabel or simplify some)')
probs = sum(q.get('category') == 'problem' for q in qs) / n
need(probs >= 0.60, f'only {probs:.0%} problem items (need 60%+)')
letters = Counter(q.get('answer') for q in qs)
for i, L in enumerate('ABCD'):
    need(0.16 * n - 1e-9 <= letters[i] <= 0.34 * n + 1e-9, f'{letters[i]} answers are option {L} (keep each letter between {0.16 * n:.0f} and {0.34 * n:.0f}); move some answers')

# overlap checks
def grams(t, k=8):
    w = re.findall(r"[\w']+", t.lower())
    return {' '.join(w[i:i + k]) for i in range(len(w) - k + 1)}

bank = set()
bank_file = ROOT / f'src/data/quizzes/{low}.json'
if bank_file.exists():
    for x in json.loads(bank_file.read_text()):
        bank |= grams(x['question'])
for q in qs:
    need(not (grams(q['question']) & bank), f"{q['id']}: stem repeats the practice bank")

STOP = set('the a of to and is in for which what should teacher with her his on be that at most by an or as first this from are '
           'does how when who will under about after before into its their has have best following ang ng sa mga ay na at ni si kung alin ito'.split())
def words(t):
    return {x for x in re.findall(r"[\w]+", t.lower()) if x not in STOP and len(x) > 2}
def sig(q):
    return words(q['question'] + ' ' + q['options'][q['answer']])

ECHO_SCOPE, ECHO_MAX, SAME_BOARD = 0.40, 0.58, 0.30
mb = ROOT / 'src/data/mockBoards/let'
others = []  # (file, items, limit)
for f in sorted((mb / 'parts').glob(f'b*-{low}-*.json')):
    fm = re.fullmatch(rf'b(\d{{2}})-{low}-([ab])\.json', f.name)
    if not fm or f.resolve() == path.resolve():
        continue
    ob = int(fm.group(1))
    if ob == board:
        others.append((f, SAME_BOARD))
    elif ob < board:
        others.append((f, ECHO_SCOPE))
for f in sorted(mb.glob(f'board-*/{low}.json')):
    if int(f.parent.name.split('-')[1]) < board:
        others.append((f, ECHO_SCOPE))
seen = set()
for f, limit in others:
    items = [(o['id'], sig(o)) for o in json.loads(f.read_text())]
    for q in qs:
        mine = sig(q)
        for oid, w in items:
            if q['id'] in seen:
                break  # one report per item is enough
            j = len(mine & w) / max(1, len(mine | w))
            if j > limit:
                seen.add(q['id'])
                need(False, f"{q['id']}: tests the same thing as {oid} in {f.name} (overlap {j:.2f}, max {limit:.2f})")
            elif limit == ECHO_SCOPE and min(len(mine), len(w)) >= 6:
                c = len(mine & w) / min(len(mine), len(w))
                if c >= ECHO_MAX:
                    seen.add(q['id'])
                    need(False, f"{q['id']}: echoes {oid} in {f.name} (shared words {c:.2f}, max {ECHO_MAX:.2f}); ask a different fact or angle")

print(f'board slice: {len(qs)} items, {hard:.0%} hard, {probs:.0%} problem, keys {[letters[i] for i in range(4)]}')
if errors:
    print(f'{len(errors)} problem(s):')
    for e in errors[:60]:
        print(' -', e)
    sys.exit(1)
print('OK')
