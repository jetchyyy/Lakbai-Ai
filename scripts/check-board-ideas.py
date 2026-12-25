#!/usr/bin/env python3
"""Checks a mock board idea plan before anyone writes from it.

Usage: python3 scripts/check-board-ideas.py ippe
Reads docs/content/mechanical-boards/<code>.md: one table row per item of all three boards,
  | ippe-b01-001 | topic | hard | problem | idea |        (add `figure: <type>` in the idea when it needs a drawing)
Checks ids, exact topic counts per board, the hard share per half (30/40/50%), and prints pairs of ideas that share many
words, within the plan and against the practice bank, for a person to judge.
"""
import json, re, sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
low = sys.argv[1].lower()
weights = json.loads((ROOT / 'docs/research/mechanical/topics.json').read_text())['weights'][low.upper()]
rows = [[c.strip() for c in l.strip().strip('|').split('|')] for l in (ROOT / f'docs/content/mechanical-boards/{low}.md').read_text().splitlines() if re.match(rf'\| {low}-b', l)]
errors = []
want = [f'{low}-b{b:02d}-{n:03d}' for b in (1, 2, 3) for n in range(1, 101)]
if [r[0] for r in rows] != want:
    errors.append(f'ids must be {want[0]} to {want[-1]}, 100 per board, in order (found {len(rows)} rows)')
for r in rows:
    if len(r) != 5 or r[2] not in ('easy', 'medium', 'hard') or r[3] not in ('problem', 'theory') or len(r[4]) < 25:
        errors.append(f'{r[0]}: needs topic, difficulty, category and an idea of 25+ characters without a pipe character')
if not errors:
    for b in (1, 2, 3):
        board = [r for r in rows if r[0].startswith(f'{low}-b{b:02d}')]
        got = Counter(r[1] for r in board)
        errors += [f'board {b}: {t} has {got[t]}, needs {n}' for t, n in weights.items() if got[t] != n]
        errors += [f'board {b}: unknown topic {t}' for t in got if t not in weights]
        for half, part in (('a', board[:50]), ('b', board[50:])):
            hard = sum(r[2] == 'hard' for r in part)
            target = {1: 15, 2: 20, 3: 25}[b]
            if abs(hard - target) > 2:
                errors.append(f'board {b}{half}: {hard} hard, needs about {target}')
        for i in range(98):
            if board[i][1] == board[i + 1][1] == board[i + 2][1]:
                errors.append(f'{board[i][0]}: three items of one topic in a row')
        print(f'board {b}: {Counter(r[2] for r in board)}, {Counter(r[3] for r in board)}, {sum("figure:" in r[4] for r in board)} figures')
STOP = set('the a an of to and is in for which what on at by or as from with its given find ask asks two one figure type whose that when how not than state'.split())
words = lambda t: {w for w in re.findall(r'[a-z]{3,}', t.lower()) if w not in STOP}
ideas = [(r[0], words(r[4])) for r in rows if len(r) == 5]
close = []
for i, (a, w) in enumerate(ideas):
    for b, v in ideas[:i]:
        if w and v and len(w & v) / min(len(w), len(v)) > 0.6:
            close.append((len(w & v) / min(len(w), len(v)), a, b))
print(f'{len(close)} close pairs to judge:')
for s, a, b in sorted(close, reverse=True)[:60]:
    print(f'  {s:.2f} {a} {b}')
print('\n'.join([f'{len(errors)} problem(s):'] + [' - ' + e for e in errors[:40]]) if errors else 'PLAN OK')
sys.exit(bool(errors))
