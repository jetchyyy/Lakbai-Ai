#!/usr/bin/env python3
"""Renumber the statements of combination SATA items so answer keys don't follow a pattern.

Usage: python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b08-np1-a.json [...]

Writers tend to put the true statements first ("1, 2 & 4 only" over and over, statement 1 almost
always true), which lets a test-taker guess. This reorders each item's numbered statements with a
seed taken from the item id (so reruns give the same result), then rewrites the options and any
"statement N" references in the explanation with the new numbers. The facts, the options' meaning
and the answer index do not change.
"""
import hashlib, json, random, re, sys
from collections import Counter
from pathlib import Path

STMT = re.compile(r'(?:(?<=\s)|^)(\d)\)\s')
OPT = re.compile(r'^(\d(?:, \d)*)(,?)(?: (&|and) (\d))?( only)?$')
LIST = re.compile(r'\((\d(?:(?:,\s*|\s*(?:,\s*)?(?:&|and|or)\s+)\d)+)\)')
REF = re.compile(r'\b([Ss]tatements?|[Ii]tems?|[Nn]umbers?)(\s+)(\d(?:(?:,\s*|\s*(?:,\s*)?(?:&|and|or)\s+)\d)*)')


def fmt(nums, joiner, only, comma=''):
    nums = sorted(nums)
    head = ', '.join(map(str, nums[:-1]))
    body = f'{head}{comma if len(nums) > 2 else ""} {joiner} {nums[-1]}' if len(nums) > 1 else str(nums[0])
    return body + (' only' if only else '')


def shuffle(q, salt=''):
    text = q['question']
    marks = list(STMT.finditer(text))
    nums = [int(m.group(1)) for m in marks]
    if len(nums) < 3 or nums != list(range(1, len(nums) + 1)):
        return False
    tail_at = text.find('Select all', marks[-1].end())
    tail_at = len(text) if tail_at < 0 else tail_at
    head = text[:marks[0].start()]
    bodies = [text[m.end():(marks[i + 1].start() if i + 1 < len(marks) else tail_at)].strip()
              for i, m in enumerate(marks)]
    parsed = [OPT.match(o) for o in q['options']]
    if not all(parsed):
        return False
    n = len(bodies)
    rng = random.Random(int(hashlib.sha1((q['id'] + salt).encode()).hexdigest(), 16))
    for _ in range(50):
        order = list(range(n))
        rng.shuffle(order)            # new position i holds old statement order[i]
        if order != sorted(order):
            break
    new_of = {old + 1: new + 1 for new, old in enumerate(order)}
    # Keep the stem's punctuation style: every statement ends with a period, or only the last one.
    each = sum(b.endswith('.') for b in bodies) > len(bodies) // 2
    last_dot = bodies[-1].endswith('.')
    bodies = [b.rstrip('.') for b in bodies]
    out = [bodies[old] + ('.' if each or (last_dot and i == n - 1) else '') for i, old in enumerate(order)]
    stem = head + ' '.join(f'{i + 1}) {b}' for i, b in enumerate(out)) + \
        (' ' + text[tail_at:] if tail_at < len(text) else '')
    opts = []
    for m in parsed:
        old = [int(x) for x in m.group(1).split(', ')] + ([int(m.group(4))] if m.group(4) else [])
        opts.append(fmt([new_of[x] for x in old], m.group(3) or '&', bool(m.group(5)), m.group(2)))
    if len(set(opts)) != len(opts):
        return False
    q['question'] = re.sub(r'\s{2,}', ' ', stem)
    q['options'] = opts
    swap = lambda d: str(new_of.get(int(d.group()), d.group()))
    q['explanation'] = re.sub(r'\((\d)\)', lambda m: '(' + swap(re.match(r'\d', m.group(1))) + ')', q['explanation'])
    # Grouped references such as "(1, 2, and 4)" or "(2 & 3)": renumber, then list in order.
    def group(m):
        nums = sorted(new_of.get(int(d), int(d)) for d in re.findall(r'\d', m.group(1)))
        tokens = re.split(r'\d', m.group(1))
        return '(' + ''.join(t + str(n) for t, n in zip(tokens, nums)) + tokens[-1] + ')'
    q['explanation'] = LIST.sub(group, q['explanation'])
    q['explanation'] = REF.sub(lambda m: m.group(1) + m.group(2) + re.sub(r'\d', lambda d: str(new_of.get(int(d.group()), d.group())), m.group(3)), q['explanation'])
    return True


for f in sys.argv[1:]:
    p = Path(f)
    raw = p.read_text()
    indent = 2 if raw.startswith('[\n  {') else 1
    data = json.loads(raw)
    done = sum(shuffle(q) for s in data for q in s['questions'])
    # If one key still covers over 40% of the slice's combination items, reshuffle some of those.
    combo = lambda q: OPT.match(q['options'][q['answer']]) and len(STMT.findall(q['question'])) >= 3
    for salt in range(1, 30):
        keys = Counter(q['options'][q['answer']] for s in data for q in s['questions'] if combo(q))
        top, count = keys.most_common(1)[0] if keys else ('', 0)
        if count <= max(2, 0.4 * sum(keys.values())):
            break
        for q in [q for s in data for q in s['questions'] if combo(q) and q['options'][q['answer']] == top][::2]:
            shuffle(q, f'#{salt}')
    p.write_text(json.dumps(data, indent=indent, ensure_ascii=False) + '\n')
    print(f'{p.name}: renumbered {done} combination items')
