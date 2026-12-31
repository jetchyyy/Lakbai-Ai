#!/usr/bin/env python3
"""Fixed question slots for tracks whose board publishes an item count per competency (docs/research/<field>/blueprint.json).

  python3 scripts/blueprint.py psas-a          # slots of one practice bank part (scripts/<field>-bank/plan.json)
  python3 scripts/blueprint.py b01-psas-a      # slots of one mock board slice

Each line: id, competency code, Bloom level, difficulty, topic, competency. Items in part files carry `competency` and
`bloom`; the build scripts drop both, so the app never sees them.
"""
import json, random, re, sys
from pathlib import Path

from engineering import SUBJECTS

RESEARCH = Path(__file__).resolve().parent.parent / 'docs/research'
EXTRA = ('competency', 'bloom')
# PRC Board of Psychology Resolution No. 02, s. 2023; used for criminology too (its table gives Bloom levels only).
DIFFICULTY = {'remembering': 'easy', 'understanding': 'easy', 'applying': 'medium', 'analyzing': 'hard', 'evaluating': 'hard', 'creating': 'hard'}


def has_blueprint(code):
    return (RESEARCH / SUBJECTS[code]['field'] / 'blueprint.json').is_file()


def rows(code):
    return json.loads((RESEARCH / SUBJECTS[code]['field'] / 'blueprint.json').read_text())[code]


def share(total, weights, least=0):
    """Whole numbers adding to `total`, near the weights, none under `least`."""
    out = [max(least, int(total * w / sum(weights))) for w in weights]
    while sum(out) != total:
        step = 1 if sum(out) < total else -1
        gap = [step * (total * w / sum(weights) - n) if n + step >= least else -1e9 for w, n in zip(weights, out)]
        out[gap.index(max(gap))] += step
    return out


def slot(row, bloom):
    return dict(competency=row['code'], bloom=bloom, difficulty=DIFFICULTY[bloom], topic=row['topic'], about=row['competency'])


def bank_slots(code, topics, first):
    """{id: slot} for practice items: each topic's count spread over its competencies like the official paper, 2 or more each."""
    out = []
    for topic, n in topics.items():
        mine = [r for r in rows(code) if r['topic'] == topic]
        for row, k in zip(mine, share(n, [sum(r['items'].values()) for r in mine], 2)):
            for bloom, m in zip(row['items'], share(k, list(row['items'].values()), 1)):
                out += [slot(row, bloom)] * m
    return {f'{code.lower()}-{first + k:03d}': s for k, s in enumerate(out)}


def board_slots(code, board, part=None):
    """{id: slot} for a mock board slice: exactly the official counts, mixed in order. Part a holds the first `split` topics."""
    topics = list(dict.fromkeys(r['topic'] for r in rows(code)))
    cut = SUBJECTS[code].get('split', len(topics))
    out = {}
    for name, group in (('a', topics[:cut]), ('b', topics[cut:])):
        slots = [slot(r, b) for r in rows(code) if r['topic'] in group for b, n in r['items'].items() for _ in range(n)]
        random.Random(f'{code}-{board}-{name}').shuffle(slots)
        first = len(out) + 1
        if part in (None, name):
            out.update({f'{code.lower()}-b{board:02d}-{first + k:03d}': s for k, s in enumerate(slots)})
        else:
            out.update({f'skip-{k}': None for k in range(len(slots))})
    return {i: s for i, s in out.items() if s}


def slot_errors(items, slots):
    """Items that are not the slot planned for their id."""
    errors = [f'{i}: missing' for i in slots if i not in {q.get('id') for q in items}]
    for q in items:
        want = slots.get(q.get('id'))
        if not want:
            errors.append(f'{q.get("id")}: no such slot in this part')
            continue
        errors += [f'{q["id"]}: {k} must be "{want[k]}" (got "{q.get(k)}")' for k in ('competency', 'bloom', 'difficulty', 'topic') if q.get(k) != want[k]]
    return errors


def slots_for(stem):
    m = re.fullmatch(r'b(\d\d)-([a-z]+)(?:-([ab]))?', stem)
    if m:
        return board_slots(m[2].upper(), int(m[1]), m[3])
    code = stem.split('-')[0].upper()
    plan = json.loads((Path(__file__).resolve().parent / f'{SUBJECTS[code]["field"]}-bank/plan.json').read_text())[stem]
    return bank_slots(code, plan['topics'], plan['ids']['quizzes'][0])


if __name__ == '__main__':
    for i, s in slots_for(sys.argv[1]).items():
        print(i, *s.values(), sep=' | ')
