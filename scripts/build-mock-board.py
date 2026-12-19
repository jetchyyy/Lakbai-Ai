#!/usr/bin/env python3
"""Join a board's checked slices into the file the app loads.

Usage: python3 scripts/build-mock-board.py 1 [--hard 0.30]

Reads src/data/mockBoards/parts/b01-np1-a.json, b01-np1-b.json, ... (two slices per paper, NP1–NP5),
checks each with scripts/validate-board-slice.py, then writes one file per paper, src/data/mockBoards/board-01/np1.json … np5.json
(each a list of 20 situations), so the app downloads only the paper being taken.
Ids get the board number (np1-s01 -> np1-b01-s01, np1-s01-1 -> np1-b01-s01-1) so board items
never mix with the practice bank. Mirrors boardItemId() in src/lib/mockBoards.ts.
"""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
board = int(sys.argv[1])
tier = 1 if board <= 5 else 2 if board <= 10 else 3
hard = sys.argv[sys.argv.index('--hard') + 1] if '--hard' in sys.argv else {1: '0.30', 2: '0.45', 3: '0.60'}[tier]
# Board 1 predates the cap (its writers labeled 44-56% hard).
hard_max = '1.0' if board == 1 else {1: '0.45', 2: '0.60', 3: '1.0'}[tier]
# Boards 1-2 predate the easy cap.
easy_max = '50' if board <= 2 else {1: '5', 2: '5', 3: '2'}[tier]
tag = f'b{board:02d}'
parts = ROOT / 'src/data/mockBoards/parts'

def board_id(i):
    paper, *rest = i.split('-')
    return '-'.join([paper, tag, *rest])

papers = {}
failed = False
for p in ('NP1', 'NP2', 'NP3', 'NP4', 'NP5'):
    sits = []
    for s in ('a', 'b'):
        f = parts / f'{tag}-{p.lower()}-{s}.json'
        if not f.exists():
            print(f'missing {f.name}'); failed = True; continue
        r = subprocess.run(['python3', 'scripts/validate-board-slice.py', p, str(f), '--hard', hard, '--hard-max', hard_max, '--easy-max', easy_max], cwd=ROOT, capture_output=True, text=True)
        if r.returncode != 0:
            print(f'{f.name} fails its checks:\n{r.stdout}'); failed = True
        sits += json.loads(f.read_text())
    ids = [x['id'] for x in sits]
    if len(sits) != 20 or len(set(ids)) != 20:
        print(f'{p}: needs 20 situations with distinct ids (got {len(sits)})'); failed = True
    for x in sits:
        x['id'] = board_id(x['id'])
        for q in x['questions']:
            q['id'] = board_id(q['id'])
    papers[p] = sits
if failed:
    sys.exit(1)
out = ROOT / f'src/data/mockBoards/board-{board:02d}'
out.mkdir(exist_ok=True)
for p, sits in papers.items():
    (out / f'{p.lower()}.json').write_text(json.dumps(sits, ensure_ascii=False, indent=1) + '\n')
items = sum(len(x['questions']) for s in papers.values() for x in s)
print(f'wrote {out.relative_to(ROOT)}/np1-np5.json: {items} items')
