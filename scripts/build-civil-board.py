#!/usr/bin/env python3
"""Join a Civil mock board's checked slices into the files the app loads.

Usage: python3 scripts/build-civil-board.py 1

For each of CSTR, CMST and CHGE, reads src/data/mockBoards/civil/parts/b01-<code>.json, or the halves
b01-<code>-a.json + b01-<code>-b.json, checks each with scripts/validate-civil-board-slice.py, then writes
src/data/mockBoards/civil/board-01/<code>.json sorted by id. Ids are kept as written (answer checks are keyed
by them). Nothing is written unless all three papers pass.
"""
import json, os, subprocess, sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
ROOT = Path(os.environ.get('CONTENT_ROOT') or SCRIPTS.parent)
board = int(sys.argv[1])
tag = f'b{board:02d}'
parts = ROOT / 'src/data/mockBoards/civil/parts'
papers, failed = {}, False
for code, size in (('CSTR', 75), ('CMST', 75), ('CHGE', 50)):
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
        r = subprocess.run([sys.executable, str(SCRIPTS / 'validate-civil-board-slice.py'), code, str(f)],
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
out = ROOT / f'src/data/mockBoards/civil/board-{board:02d}'
out.mkdir(parents=True, exist_ok=True)
for low, (items, _) in papers.items():
    items.sort(key=lambda q: q['id'])
    (out / f'{low}.json').write_text(json.dumps(items, ensure_ascii=False, indent=1) + '\n')
    print(f'wrote {out.relative_to(ROOT)}/{low}.json: {len(items)} items')
