#!/usr/bin/env python3
"""Join an engineering mock board's checked slices into the files the app loads.

Usage: python3 scripts/build-eng-board.py 1          # Civil
       python3 scripts/build-eng-board.py 1 ree      # or rme, mech

For each paper of the track, reads src/data/mockBoards/<track>/parts/b01-<code>.json, or the halves
b01-<code>-a.json + b01-<code>-b.json, checks each with scripts/validate-eng-board-slice.py, then writes
src/data/mockBoards/<track>/board-01/<code>.json sorted by id. Ids are kept as written (answer checks are keyed
by them). Nothing is written unless every paper passes. Electrical and mechanical papers must also hold
exactly the planned number of items per topic (`weights` in docs/research/<field>/topics.json).
"""
import json, os, subprocess, sys
from collections import Counter
from pathlib import Path

from blueprint import EXTRA
from engineering import SUBJECTS, track_papers
from references import public_reference

SCRIPTS = Path(__file__).resolve().parent
ROOT = Path(os.environ.get('CONTENT_ROOT') or SCRIPTS.parent)
board = int(sys.argv[1])
track = sys.argv[2] if len(sys.argv) > 2 else 'civil'
if not track_papers(track):
    sys.exit('track must be civil, ree, rme, mech, phle, cse, pmle, crim or mtle')
tag = f'b{board:02d}'
parts = ROOT / f'src/data/mockBoards/{track}/parts'
papers, failed = {}, False
for code in track_papers(track):
    size = SUBJECTS[code]['size']
    low = code.lower()
    whole = parts / f'{tag}-{low}.json'
    halves = [parts / f'{tag}-{low}-{s}.json' for s in ('a', 'b')]
    if whole.exists() and any(f.exists() for f in halves):
        print(f'{tag}-{low}: has both a whole file and halves; keep one'); failed = True
        continue
    if whole.exists():
        files = [whole]
    elif all(f.exists() for f in halves):
        files = halves
    else:
        print(f'missing {tag}-{low}.json (or both -a and -b halves)'); failed = True
        continue
    items = []
    for f in files:
        r = subprocess.run([sys.executable, str(SCRIPTS / 'validate-eng-board-slice.py'), code, str(f)],
                           env={**os.environ, 'CONTENT_ROOT': str(ROOT)}, capture_output=True, text=True)
        if r.returncode != 0:
            print(f'{f.name} fails its checks:\n{r.stdout}{r.stderr}'); failed = True
            continue
        items += json.loads(f.read_text())
    papers[low] = (items, size)
if failed:
    sys.exit(1)
for low, (items, size) in papers.items():
    if len(items) != size or len({q['id'] for q in items}) != size:
        sys.exit(f'{low}: needs {size} items with distinct ids (got {len(items)})')
    field = SUBJECTS[low.upper()]['field']
    if field != 'civil':
        topics_data = json.loads((ROOT / f'docs/research/{field}/topics.json').read_text())
        official = topics_data.get('weights', {}).get(low.upper())
        if official:
            got = Counter(q['topic'] for q in items)
            off = [f'{t}: {got[t]} (needs {n})' for t, n in official.items() if got[t] != n]
            if off:
                sys.exit(f'{low}: topic counts differ from the plan: ' + '; '.join(off))
out = ROOT / f'src/data/mockBoards/{track}/board-{board:02d}'
out.mkdir(parents=True, exist_ok=True)
for low, (items, _) in papers.items():
    items.sort(key=lambda q: q['id'])
    for q in items:
        for k in EXTRA:
            q.pop(k, None)
        q['reference'] = public_reference(q.get('reference', ''))
    (out / f'{low}.json').write_text(json.dumps(items, ensure_ascii=False, indent=1) + '\n')
    print(f'wrote {out.relative_to(ROOT)}/{low}.json: {len(items)} items')
