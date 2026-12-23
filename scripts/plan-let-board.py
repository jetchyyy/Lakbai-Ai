#!/usr/bin/env python3
"""Print the 4 writer tasks (LGE-a, LGE-b, LPE-a, LPE-b) for one LET mock board and save each one.

Usage: python3 scripts/plan-let-board.py 2

Writes docs/research/let/mock-boards/tasks/bNN-<code>-<half>.md and prints them. Each slice is 75 items:
half a = first half of the paper's topics in docs/research/let/topics.json, half b = the second half.
"""
import json, math, os, sys
from pathlib import Path

ROOT = Path(os.environ.get('CONTENT_ROOT') or Path(__file__).resolve().parent.parent)
board = int(sys.argv[1])
tier = 1 if board <= 5 else 2 if board <= 10 else 3
HARD = {1: (0.30, 0.45), 2: (0.45, 0.60), 3: (0.60, 1.0)}[tier]
topics_all = json.loads((ROOT / 'docs/research/let/topics.json').read_text())
tag = f'b{board:02d}'
NAMES = {'LGE': 'General Education', 'LPE': 'Professional Education'}
out = ROOT / 'docs/research/let/mock-boards/tasks'
out.mkdir(parents=True, exist_ok=True)

for code in ('LGE', 'LPE'):
    low = code.lower()
    topics = topics_all[code]
    cut = math.ceil(len(topics) / 2)
    for half, mine in (('a', topics[:cut]), ('b', topics[cut:])):
        first, last = (1, 75) if half == 'a' else (76, 150)
        file = f'src/data/mockBoards/let/parts/{tag}-{low}-{half}.json'
        check = f'python3 scripts/validate-let-board-slice.py {code} {file} --hard {HARD[0]:.2f} --hard-max {HARD[1]:.2f}'
        fil = ''
        if code == 'LGE':
            fil_topics = [t for t in mine if 'filipino' in t.lower()] + [t for t in topics_all.get('LGE_FIL', []) if t in mine]
            if fil_topics:
                fil = ('\nFilipino topics (' + '; '.join(fil_topics) + '): write these items in Filipino and give each `"lang": "fil"`. '
                       'All other items are English and omit `lang`.\n')
        lines = '\n'.join(f'  - {t}' for t in mine)
        hmin, hmax = round(HARD[0] * 75), (None if HARD[1] >= 1 else round(HARD[1] * 75))
        text = f"""You are writing LET mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board {board}, paper {code} ({NAMES[code]}), slice {half}: 75 NEW standalone board-style items.
Output file: {file}  (a JSON array of 75 items, ids {code.lower()}-{tag}-{first:03d} to {code.lower()}-{tag}-{last:03d})
Difficulty tier {tier} of 3: between {HARD[0]:.0%} and {HARD[1]:.0%} of items "hard" ({hmin}{'+' if hmax is None else f'-{hmax}'} of 75). Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Read first:
  - docs/content/briefs/let.md (content rules, item format, fields, sources and tone)
  - docs/research/let/{low}.md and docs/research/let/{low}-factcheck.md (the facts you may use)
  - docs/research/let/mock-boards/used-facts.md (facts already keyed on other boards; do not key them again)

Topics for this slice (copy each topic string exactly; each needs 8+ items, 75 in all, no topic from the other half):
{lines}
{fil}
Rules:
  - Items are board-style: not copies or light rewrites of the practice bank (src/data/quizzes/{low}.json). Write fresh cases and angles; the checker rejects any 8-word run of a stem that appears in the bank.
  - Same fields as the practice bank: id, question, options (4 distinct), answer (0-3), explanation, difficulty, topic, reference, category (and `lang` only where above).
  - 60%+ "problem" items (cases, computations, application); each answer letter A-D is the key for 16-34% of items; the right option must not be recognisable by length.
  - Do not repeat anything on the earlier boards (src/data/mockBoards/let/board-*/{low}.json and parts/) or in the other slice of this board; the checker rejects near-copies.
  - Spread difficulty: no more than the tier maximum of hard items, and no pile of easy ones.

When done, `{check}` must print OK. Fix what it reports and rerun until clean.
Then append the facts your keyed answers test to docs/research/let/mock-boards/used-facts.md (one short line each, prefixed "Board {board}:") under the {NAMES[code]} ({code}) heading.
Commit only your slice file and used-facts.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
"""
        f = out / f'{tag}-{low}-{half}.md'
        f.write_text(text)
        print(f'===== {f.relative_to(ROOT)} =====\n{text}')
