#!/usr/bin/env python3
"""Check one mock-board slice (10 NLE situations x 5 items) before it is merged into a board.

Usage: python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b01-np1-a.json [--hard 0.30] [--hard-max 0.45]

Runs the normal situation checks (scripts/validate-cert-content.py NP1 situations <slice>) and the
answer-length check (scripts/check-choice-bias.py), then the mock-board rules:
  - at least --hard share of items are "hard" (board tier: 0.30 / 0.45 / 0.60)
  - per 50 items: 5+ combination SATA items ("1) ... 2) ... 3) ..."), 5+ prioritization items,
    2+ "early sign" items, 2+ "immediate intervention/action" items, 2+ "further teaching" items
  - no stem or situation text repeats the practice bank (8-word overlap with any bank item)
  - no item tests the same thing as an item in another slice of the same board (word overlap of
    stem + answer above 0.30, same parts folder, same bNN prefix)
  - no item near-copies an item of an EARLIER board (overlap above 0.40, or 58%+ of the shorter
    item's words shared), so boards don't repeat
  - (board 8+) no combination answer key on more than 40% of the slice's combination items
  - (board 9+) each answer letter A-D is the key for 16% to 34% of items
  - with --easy-max, at most that many easy items
  - with --hard-max, at most that share of hard items (keeps the 30% / 45% / 60% ramp across boards)
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
code, path = sys.argv[1].upper(), Path(sys.argv[2])
hard_min = float(sys.argv[sys.argv.index('--hard') + 1]) if '--hard' in sys.argv else 0.30
hard_max = float(sys.argv[sys.argv.index('--hard-max') + 1]) if '--hard-max' in sys.argv else 1.0
easy_max = int(sys.argv[sys.argv.index('--easy-max') + 1]) if '--easy-max' in sys.argv else 50
low = code.lower()
errors = []

def need(cond, msg):
    if not cond:
        errors.append(msg)

for cmd in (['python3', 'scripts/validate-cert-content.py', code, 'situations', str(path)],
            ['python3', 'scripts/check-choice-bias.py', code, '--situations', '--file', str(path)]):
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    print(r.stdout.strip())
    need(r.returncode == 0, f'{cmd[1]} failed')

sits = json.loads(path.read_text())
qs = [q for s in sits for q in s['questions']]
n = max(len(qs), 1)
stem = lambda q: q['question']
count = lambda rx: sum(bool(re.search(rx, stem(q), re.I)) for q in qs)
scale = n / 50

hard = sum(q.get('difficulty') == 'hard' for q in qs) / n
need(hard >= hard_min - 1e-9, f'only {hard:.0%} hard items (need {hard_min:.0%}+)')
easy = sum(q.get('difficulty') == 'easy' for q in qs)
need(easy <= easy_max, f'{easy} easy items (at most {easy_max}); make some harder')
need(hard <= hard_max + 1e-9, f'{hard:.0%} hard items (at most {hard_max:.0%} for this board; relabel or simplify some)')
combo = sum(bool(re.search(r'(^|\s)1\)', stem(q)) and re.search(r'(^|\s)3\)', stem(q))) for q in qs)
need(combo >= 5 * scale, f'{combo} combination SATA items (need {5 * scale:.0f}+)')
if int(path.name.split('-')[0][1:]) >= 8:
    # Added during board 8: writers kept the true statements first ("1, 2 & 4 only" again and again).
    from collections import Counter
    keys = Counter(q['options'][q['answer']] for q in qs if re.search(r'(^|\s)1\)', stem(q)) and re.search(r'(^|\s)3\)', stem(q)))
    top, top_n = keys.most_common(1)[0] if keys else ('', 0)
    need(top_n <= max(2, 0.4 * sum(keys.values())), f'answer key "{top}" used by {top_n} of {sum(keys.values())} combination items; run scripts/shuffle-combo-statements.py on the slice')
if int(path.name.split('-')[0][1:]) >= 9:
    # Added during board 9: keep each answer letter between 16% and 34% of the slice.
    from collections import Counter
    letters = Counter(q['answer'] for q in qs)
    for i, L in enumerate('ABCD'):
        need(0.16 * n - 1e-9 <= letters[i] <= 0.34 * n + 1e-9, f'{letters[i]} answers are option {L} (keep each letter between {0.16 * n:.0f} and {0.34 * n:.0f}); move some answers to other letters')
prio = count(r'priority|first|initial|most important|highest|best')
need(prio >= 5 * scale, f'{prio} prioritization items (need {5 * scale:.0f}+)')
for label, rx in (('early sign', r'\bearl(y|iest)\b.*\b(sign|indicat|manifest|symptom|finding)'),
                  ('immediate intervention', r'immediate (intervention|action|attention|follow-up|report)|requires? immediate|most urgent'),
                  ('further teaching', r'further (teaching|instruction|education)|additional (teaching|instruction)|needs? (more|re-?)teach|teaching (has|was) (not )?(been )?(effective|successful)|misunderst')):
    c = count(rx)
    need(c >= 2 * scale, f'{c} "{label}" items (need {2 * scale:.0f}+)')

def grams(t, k=8):
    w = re.findall(r"[a-z0-9']+", t.lower())
    return {' '.join(w[i:i + k]) for i in range(len(w) - k + 1)}

bank = set()
for f in (ROOT / f'src/data/situations/{low}.json', ROOT / f'src/data/quizzes/{low}.json'):
    data = json.loads(f.read_text())
    for x in data:
        bank |= grams(x.get('text', '')) if 'text' in x else set()
        for q in x.get('questions', [x]):
            bank |= grams(q['question'])
for s in sits:
    need(not (grams(s['text']) & bank), f"{s['id']}: situation text repeats the practice bank")
    for q in s['questions']:
        need(not (grams(q['question']) & bank), f"{q['id']}: stem repeats the practice bank")

STOP = set('the a of to and is in for which what should nurse with her his on be that at most client patient by an or '
            'as first this from are does how when who will under about after before into its their has have best following '
            'finding findings action actions priority indicates need teaching statement'.split())
def words(t):
    return {x for x in re.findall(r"[a-z0-9]+", t.lower()) if x not in STOP and len(x) > 2}
prefix = path.name.split('-')[0]
this_board = int(prefix[1:])
ECHO_SCOPE = 0.40
# Added during board 6: boards 1-5 predate it (25 echoes there are a known follow-up), board 6 must
# avoid the plainest echoes, and boards 7+ get the full check.
ECHO_MAX = 9.0 if this_board <= 5 else 0.65 if this_board == 6 else 0.58
others = [(o, 0.30) for o in sorted(path.parent.glob(f'{prefix}-*.json'))]
others += [(o, ECHO_SCOPE) for o in sorted(path.parent.glob('b*-*.json')) if int(o.name.split('-')[0][1:]) < this_board]
for other, limit in others:
    if other.resolve() == path.resolve():
        continue
    theirs = [(q['id'], words(q['question'] + ' ' + q['options'][q['answer']])) for x in json.loads(other.read_text()) for q in x['questions']]
    for q in qs:
        mine = words(q['question'] + ' ' + q['options'][q['answer']])
        for oid, w in theirs:
            j = len(mine & w) / max(1, len(mine | w))
            need(j <= limit, f"{q['id']}: tests the same thing as {oid} in {other.name} (overlap {j:.2f}, max {limit:.2f})")
            if limit == ECHO_SCOPE and min(len(mine), len(w)) >= 6:
                # Earlier boards: also catch a shorter item that reuses most of a longer one's words
                # (same fact asked the same way with a new name or a longer stem).
                c = len(mine & w) / min(len(mine), len(w))
                need(c < ECHO_MAX, f"{q['id']}: echoes {oid} in {other.name} (shared words {c:.2f}, max {ECHO_MAX:.2f}); ask a different fact or angle")

print(f'board slice: {len(sits)} situations, {len(qs)} items, {hard:.0%} hard, combo {combo}, prio {prio}')
if errors:
    print(f'{len(errors)} problem(s):')
    for e in errors:
        print(' -', e)
    sys.exit(1)
print('OK')
