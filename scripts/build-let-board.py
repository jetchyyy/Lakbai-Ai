#!/usr/bin/env python3
"""Join a LET mock board's checked slices into the files the app loads.

Usage: python3 scripts/build-let-board.py 1

Reads src/data/mockBoards/let/parts/b01-lge-a.json + b01-lge-b.json (and the same for LPE), checks each slice with
scripts/validate-let-board-slice.py (default board-tier limits), then writes src/data/mockBoards/let/board-01/lge.json and
lpe.json: 150 items each, sorted by id and renumbered lge-b01-001 .. lge-b01-150.
"""
import json, os, re, subprocess, sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
ROOT = Path(os.environ.get('CONTENT_ROOT') or SCRIPTS.parent)
board = int(sys.argv[1])
tag = f'b{board:02d}'
parts = ROOT / 'src/data/mockBoards/let/parts'
papers, failed = {}, False
for code in ('LGE', 'LPE'):
    low = code.lower()
    items = []
    for s in ('a', 'b'):
        f = parts / f'{tag}-{low}-{s}.json'
        if not f.exists():
            print(f'missing {f.name}'); failed = True; continue
        r = subprocess.run([sys.executable, str(SCRIPTS / 'validate-let-board-slice.py'), code, str(f)],
                           env={**os.environ, 'CONTENT_ROOT': str(ROOT)}, capture_output=True, text=True)
        if r.returncode != 0:
            print(f'{f.name} fails its checks:\n{r.stdout}{r.stderr}'); failed = True
            continue
        items += json.loads(f.read_text())
    papers[code] = items
if failed:
    sys.exit(1)
out = ROOT / f'src/data/mockBoards/let/board-{board:02d}'
out.mkdir(parents=True, exist_ok=True)
for code, items in papers.items():
    items.sort(key=lambda q: q['id'])
    if len(items) != 150 or len({q['id'] for q in items}) != 150:
        sys.exit(f'{code}: needs 150 items with distinct ids (got {len(items)})')
    for k, q in enumerate(items, 1):
        q['id'] = f'{code.lower()}-{tag}-{k:03d}'
    (out / f'{code.lower()}.json').write_text(json.dumps(items, ensure_ascii=False, indent=1) + '\n')
    print(f'wrote {out.relative_to(ROOT)}/{code.lower()}.json: {len(items)} items')
