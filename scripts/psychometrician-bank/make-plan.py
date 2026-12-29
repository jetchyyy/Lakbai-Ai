#!/usr/bin/env python3
"""Writes plan.json from the `practice` counts in docs/research/psychometrician/topics.json: one part per writer."""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))
from blueprint import share

PRACTICE = json.loads((ROOT / 'docs/research/psychometrician/topics.json').read_text())['practice']
STUDY = {'DEVP': (60, 35, 35), 'ABNP': (60, 35, 35), 'IOPS': (60, 35, 35), 'PSAS': (120, 55, 55)}
PSAS = list(PRACTICE['PSAS'])
PARTS = [('devp-a', 'DEVP', list(PRACTICE['DEVP'])), ('abnp-a', 'ABNP', list(PRACTICE['ABNP'])), ('iops-a', 'IOPS', list(PRACTICE['IOPS'])),
         ('psas-a', 'PSAS', PSAS[:3]), ('psas-b', 'PSAS', PSAS[3:])]
plan = {}
start = {}
for stem, code, topics in PARTS:
    counts = {t: PRACTICE[code][t] for t in topics}
    whole = sum(PRACTICE[code].values())
    sizes = [sum(counts.values())] + [share(n, [sum(counts.values()), whole - sum(counts.values())])[0] if len(topics) < len(PRACTICE[code]) else n for n in STUDY[code]]
    ids = {}
    for kind, n in zip(('quizzes', 'flashcards', 'glossary', 'lightning'), sizes):
        first = start.get((code, kind), 1)
        ids[kind] = [first, first + n - 1]
        start[code, kind] = first + n
    plan[stem] = {'topics': counts, 'ids': ids}
(Path(__file__).parent / 'plan.json').write_text(json.dumps(plan, indent=1, ensure_ascii=False) + '\n')
for stem, part in plan.items():
    print(stem, sum(part['topics'].values()), part['ids'])
