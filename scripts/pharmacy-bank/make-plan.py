#!/usr/bin/env python3
"""Writes plan.json: which topics, how many questions and which ids each writer's part holds.

Run once from the `practice` counts in docs/research/pharmacy/topics.json. Parts never split a topic."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TOPICS = json.loads((ROOT / 'docs/research/pharmacy/topics.json').read_text())
STUDY = {
    'PCHEM': (60, 30, 30),
    'PCOG': (60, 30, 30),
    'PPRAC': (60, 30, 30),
    'PCOL': (60, 30, 30),
    'PCEUT': (60, 30, 30),
    'PQAQC': (60, 30, 30),
}
MINIMUM = (3, 2, 2)
PARTS = 2


def split(topics, parts):
    """Topics in order, cut into parts of nearly equal size (smallest largest part)."""
    names = list(topics)

    def best(i, k):
        if k == 1:
            return sum(topics[t] for t in names[i:]), [names[i:]]
        options = []
        for j in range(i + 1, len(names) - k + 2):
            size, rest = best(j, k - 1)
            options.append((max(sum(topics[t] for t in names[i:j]), size), [names[i:j], *rest]))
        return min(options, key=lambda o: o[0])

    return best(0, parts)[1]


def share(total, weights, least):
    """Whole numbers adding to `total`, near the weights, none under `least`."""
    out = [max(least, int(total * w / sum(weights))) for w in weights]
    while sum(out) != total:
        step = 1 if sum(out) < total else -1
        gap = [step * (total * w / sum(weights) - n) if n + step >= least else -1e9 for w, n in zip(weights, out)]
        out[gap.index(max(gap))] += step
    return out


plan = {}
for code, study in STUDY.items():
    parts = split(TOPICS['practice'][code], PARTS)
    counts = [[TOPICS['practice'][code][t] for t in p] for p in parts]
    ids = {'quizzes': [sum(c) for c in counts]}
    for kind, total, least in zip(('flashcards', 'glossary', 'lightning'), study, MINIMUM):
        spare = total - sum(len(p) * least for p in parts)
        ids[kind] = [len(p) * least + n for p, n in zip(parts, share(spare, [sum(c) for c in counts], 0))]
    start = dict.fromkeys(ids, 1)
    for k, p in enumerate(parts):
        ranges = {}
        for kind in ids:
            ranges[kind] = [start[kind], start[kind] + ids[kind][k] - 1]
            start[kind] += ids[kind][k]
        plan[f'{code.lower()}-{"ab"[k]}'] = {'topics': dict(zip(p, counts[k])), 'ids': ranges}

(Path(__file__).parent / 'plan.json').write_text(json.dumps(plan, indent=1, ensure_ascii=False) + '\n')
for stem, part in plan.items():
    print(stem, sum(part['topics'].values()), {k: v[1] - v[0] + 1 for k, v in part['ids'].items()})
