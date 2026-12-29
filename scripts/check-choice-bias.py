#!/usr/bin/env python3
"""Check that the right answer can't be spotted by its length.

Usage: python3 scripts/check-choice-bias.py RFBT [--list]
       python3 scripts/check-choice-bias.py NP1 --situations [--list] [--file slice.json]
(select-all-that-apply items, with a `select` list, are skipped)
On items with "math": true, LaTeX markup is dropped before counting, so only what the reader sees counts.

Reads src/data/quizzes/<code>.json (or src/data/situations/<code>.json with --situations).
Fails when, across the file:
  - the correct choice is the single longest choice in more than 30% of items (random is ~25%),
  - the correct choice is a giveaway (over 1.25x and 10+ characters longer than every other choice) in more than 5%,
  - the correct choice is the single shortest choice in more than 35% (the bias flipped).
Choice length is measured the same way for every language: Unicode-normalised (NFC), trimmed, whitespace
runs collapsed, counted in characters. Nothing depends on English words or articles, so Filipino items
("ang", "ng", "sa", long affixed words) are measured like any other and never mis-flagged for grammar.
--list prints the ids of the giveaway items and the longest-correct items to fix.
"""
import json, os, re, sys, unicodedata
from pathlib import Path

ROOT = Path(os.environ.get('CONTENT_ROOT') or Path(__file__).resolve().parent.parent)
code = sys.argv[1].lower()
sit = '--situations' in sys.argv
path = ROOT / f'src/data/{"situations" if sit else "quizzes"}/{code}.json'
if '--file' in sys.argv:  # check a slice file instead (situation format with --situations)
    path = Path(sys.argv[sys.argv.index('--file') + 1])
data = json.loads(path.read_text())
qs = [q for s in data for q in s['questions']] if sit else data

def shown(text):
    """Roughly what KaTeX displays: no delimiters, braces or wrappers; any other command is one symbol."""
    text = text.replace('$', '').replace('{,}', ',')
    text = re.sub(r'\\(?:text|mathrm|textrm|[dt]?frac|left|right)(?![A-Za-z])|\\[,;:! ]', '', text)
    text = re.sub(r'\\[A-Za-z]+', '#', text).replace('\\', '')
    return re.sub(r'[{}^_]', '', text)

def measure(text):
    return len(re.sub(r'\s+', ' ', unicodedata.normalize('NFC', text)).strip())

FIGURE_OPTIONS = ['Figure A', 'Figure B', 'Figure C', 'Figure D']
longest, giveaway, shortest = [], [], []
qs = [q for q in qs if not q.get('select') and q.get('options') != FIGURE_OPTIONS]  # SATA and Figure A-D items have no length signal
for q in qs:
    lens = [measure(shown(o) if q.get('math') else o) for o in q['options']]
    c = lens[q['answer']]
    others = [l for i, l in enumerate(lens) if i != q['answer']]
    if c > max(others):
        longest.append(q['id'])
        if c > 1.25 * max(others) and c - max(others) >= 10:
            giveaway.append(q['id'])
    if c < min(others):
        shortest.append(q['id'])

n = len(qs)
rows = [('longest', longest, 0.30), ('giveaway', giveaway, 0.05), ('shortest', shortest, 0.35)]
ok = True
for name, ids, cap in rows:
    share = len(ids) / n if n else 0
    flag = 'OK ' if share <= cap else 'BAD'
    ok &= share <= cap
    print(f'{flag} {name:9s} {len(ids):4d}/{n} = {share:.0%} (max {cap:.0%})')
if '--list' in sys.argv:
    print('giveaway:', ' '.join(giveaway))
    print('longest :', ' '.join(i for i in longest if i not in giveaway))
sys.exit(0 if ok else 1)
