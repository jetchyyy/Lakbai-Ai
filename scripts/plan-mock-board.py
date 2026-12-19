#!/usr/bin/env python3
"""Print the 10 writer tasks (2 slices x 5 papers) for one mock board, as JSON {"NP1-a": "...", ...}.

Usage: python3 scripts/plan-mock-board.py 2 > tasks.json

Each slice gets fixed topic counts (Annex A weights, 20 situations per paper) and its own
sub-topics from docs/research/nle/mock-board-subtopics.json, rotated per board so slices a and b
never share a focus and consecutive boards move on to other sub-topics.
"""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
board = int(sys.argv[1])
TOPICS = json.loads((ROOT / 'docs/research/nle/topics.json').read_text())
SUBS = json.loads((ROOT / 'docs/research/nle/mock-board-subtopics.json').read_text())
tier = 1 if board <= 5 else 2 if board <= 10 else 3
HARD = {1: (0.30, 0.45), 2: (0.45, 0.60), 3: (0.60, 1.0)}[tier]
EASY = {1: 5, 2: 5, 3: 2}[tier]

# Situations per topic (in topics.json order) for slice a and slice b: 10 each, 20 per paper.
PLAN = {
    'NP1': ([2, 1, 2, 2, 1, 0, 0, 0, 0, 2], [0, 1, 2, 2, 0, 1, 1, 1, 1, 1]),
    'NP2': ([1, 1, 1, 1, 0, 1, 1, 1, 1, 2], [1, 1, 1, 0, 1, 0, 1, 2, 0, 3]),
    'NP3': ([1, 1, 1, 2, 1, 1, 0, 1, 0, 2], [1, 1, 1, 2, 1, 0, 1, 0, 1, 2]),
    'NP4': ([1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 1, 1, 1, 1, 1, 3]),
    'NP5': ([1, 1, 1, 2, 1, 0, 1, 1, 1, 1], [1, 1, 1, 1, 0, 1, 1, 2, 0, 2]),
}

tasks = {}
for paper, (a, b) in PLAN.items():
    for slice_, counts in (('a', a), ('b', b)):
        lines = []
        for ti, (topic, n) in enumerate(zip(TOPICS[paper], counts)):
            if not n:
                continue
            pool = SUBS[paper][topic]
            per_board = 2 * (a[ti] + b[ti])  # two focus sub-topics per situation
            start = (board - 1) * per_board + (0 if slice_ == 'a' else 2 * a[ti])
            for k in range(n):
                focus = [pool[(start + 2 * k) % len(pool)], pool[(start + 2 * k + 1) % len(pool)]]
                lines.append(f'  - 1 situation on "{topic}", focused on: {focus[0]}; {focus[1]}')
        first, last = (1, 10) if slice_ == 'a' else (11, 20)
        low = paper.lower()
        file = f'src/data/mockBoards/parts/b{board:02d}-{low}-{slice_}.json'
        check = f'python3 scripts/validate-board-slice.py {paper} {file} --hard {HARD[0]:.2f} --hard-max {HARD[1]:.2f} --easy-max {EASY}'
        tasks[f'{paper}-{slice_}'] = f"""You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board {board}, paper {paper}, slice {slice_}: 10 situations x 5 items = 50 items.
Output file: {file}  (situation ids {low}-s{first:02d} to {low}-s{last:02d})
Difficulty tier {tier} of 3: between {HARD[0]:.0%} and {HARD[1]:.0%} of items "hard" ({round(HARD[0] * 50)}{'' if HARD[1] >= 1 else f'-{round(HARD[1] * 50)}'} of 50), at most {EASY} easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for {paper}.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
{chr(10).join(lines)}

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-..., b02-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

When done, `{check}` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b{board:02d}-{low}-{slice_}-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash."""
print(json.dumps(tasks, indent=1, ensure_ascii=False))
