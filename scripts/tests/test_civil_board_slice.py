"""Tests for scripts/validate-civil-board-slice.py and scripts/build-civil-board.py.

Run: python3 -m unittest discover -s scripts/tests -v
Each test builds a throwaway content root and points the scripts at it with CONTENT_ROOT.
"""
import json, os, subprocess, sys, tempfile, unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent.parent
CODES = ('cstr', 'cmst', 'chge')
SIZES = {'cstr': 75, 'cmst': 75, 'chge': 50}
TOPICS = {c.upper(): [f'{c} topic {i}' for i in range(10)] for c in CODES}


def word(x):
    """A distinct letters-only word per number."""
    return 'q' + ''.join('abcdefghij'[int(d)] for d in str(x))


def item(code, board, n, key=0, hard=False, **extra):
    w = [word(f'{CODES.index(code)}{board}{n:03d}{k}') for k in range(4)]
    q = {
        'id': f'{code}-b{board:02d}-{n:03d}',
        'question': f'For {w[0]} {w[1]} {w[2]} {w[3]}, what is the value?',
        'options': [f'{(k + 1) * 1000 + n} kN' for k in range(4)],
        'answer': key,
        'explanation': f'Option {key} follows from the givens of case {n}; the others drop a factor or a unit.',
        'difficulty': 'hard' if hard else 'medium', 'topic': TOPICS[code.upper()][n % 10],
        'reference': 'Test Reference 2015', 'category': 'problem',
    }
    q.update(extra)
    return q


def paper(code='cstr', board=1, part=None, hard=None, key=lambda i: i % 4):
    n = SIZES[code]
    half = (n + 1) // 2
    lo, hi = {None: (1, n), 'a': (1, half), 'b': (half + 1, n)}[part]
    count = hi - lo + 1
    hard_n = round(count * {1: .3, 2: .4, 3: .5}[board]) if hard is None else hard
    return [item(code, board, lo + i, key(i), i < hard_n) for i in range(count)]


class Root:
    def __init__(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.r = Path(self.tmp.name)
        self.write('docs/research/civil/topics.json', TOPICS)
        self.env = {**os.environ, 'CONTENT_ROOT': self.tmp.name}

    def write(self, rel, data):
        p = self.r / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(data, ensure_ascii=False))
        return str(p)

    def checks(self, stem, items):
        """A check module that recomputes each item's keyed value."""
        p = self.r / f'scripts/checks/civil/{stem}.py'
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(''.join(f"def {q['id'].replace('-', '_')}():\n    return {q['options'][q['answer']].split()[0]} * 1\n"
                             for q in items))

    def part(self, code, board, items, part=None):
        tail = f'-{part}' if part else ''
        self.checks(f'b{board:02d}-{code}{tail}', items)
        return self.write(f'src/data/mockBoards/civil/parts/b{board:02d}-{code}{tail}.json', items)

    def run(self, script, *args):
        p = subprocess.run([sys.executable, str(SCRIPTS / script), *args], env=self.env, capture_output=True, text=True)
        return p.returncode, p.stdout + p.stderr


class ValidateSlice(unittest.TestCase):
    def setUp(self):
        self.root = Root()
        self.addCleanup(self.root.tmp.cleanup)

    def check(self, items, needle=None, code='cstr', board=1, part=None):
        rc, out = self.root.run('validate-civil-board-slice.py', code.upper(), self.root.part(code, board, items, part))
        if needle is None:
            self.assertEqual(rc, 0, out)
        else:
            self.assertNotEqual(rc, 0, out)
            self.assertIn(needle, out)

    def test_whole_papers_and_halves_pass(self):
        for code in CODES:
            self.check(paper(code), code=code)
        self.check(paper('cmst', 2, 'b'), code='cmst', board=2, part='b')

    def test_math_and_figure_allowed(self):
        items = paper()
        items[0].update(math=True, figure={'type': 'beam', 'length': 6, 'supports': [], 'loads': []})
        self.check(items)

    def test_answers_are_recomputed(self):
        items = paper()
        path = self.root.part('cstr', 1, items)
        items[4]['answer'] = (items[4]['answer'] + 1) % 4  # key no longer matches the check file
        self.root.write('src/data/mockBoards/civil/parts/b01-cstr.json', items)
        rc, out = self.root.run('validate-civil-board-slice.py', 'CSTR', path)
        self.assertNotEqual(rc, 0, out)
        self.assertIn('keyed option', out)

    def test_bad_figure_and_unknown_field_fail(self):
        items = paper()
        items[0]['figure'] = {'type': 'spaceship'}
        self.check(items, 'figure type')
        items = paper()
        items[0]['svg'] = '<svg/>'
        self.check(items, 'unknown field')

    def test_hard_share_by_board(self):
        for board, target in ((1, .3), (2, .4), (3, .5)):
            self.check(paper(board=board), board=board)
            self.check(paper(board=board, hard=round(75 * (target - .08))), 'hard items', board=board)
            self.check(paper(board=board, hard=round(75 * (target + .08))), 'hard items', board=board)

    def test_lopsided_key_fails(self):
        self.check(paper(key=lambda i: 0 if i % 2 else i % 4), 'answers are option A')

    def test_count_ids_and_topic(self):
        self.check(paper()[:70], 'exactly 75')
        items = paper(part='a')
        items[0]['id'] = 'cstr-b01-070'
        self.check(items, 'ids run 001-038', part='a')
        items = paper()
        items[0]['id'] = 'cstr-b02-001'
        self.check(items, 'board number must be 01')
        items = paper()
        items[0]['topic'] = 'Astrology'
        self.check(items, 'topic not in')

    def test_practice_bank_copy_fails(self):
        items = paper()
        self.root.write('src/data/quizzes/cstr.json', [{**items[4], 'id': 'cstr-001'}])
        self.check(items, 'tests the same thing as cstr-001')

    def test_earlier_board_copy_fails_and_later_board_is_ignored(self):
        earlier = paper(board=1)
        self.root.write('src/data/mockBoards/civil/board-01/cstr.json', earlier)
        mine = paper(board=2)
        for k in ('question', 'options', 'answer'):
            mine[7][k] = earlier[7][k]
        self.check(mine, 'tests the same thing as cstr-b01-008', board=2)
        self.root.write('src/data/mockBoards/civil/board-03/cstr.json', paper(board=3))
        self.check(paper(board=2), board=2)

    def test_other_half_copy_fails(self):
        other = paper(part='b')
        self.root.part('cstr', 1, other, 'b')
        mine = paper(part='a')
        for k in ('question', 'options', 'answer'):
            mine[2][k] = other[2][k]
        self.check(mine, 'tests the same thing as', part='a')

    def test_same_stem_with_different_figure_passes(self):
        items = paper()
        for i, q in enumerate(items[:2]):
            q['question'] = 'Find the reaction at support A of the beam shown.'
            q['figure'] = {'type': 'beam', 'length': 6 + i * 5, 'supports': [],
                           'loads': [{'kind': 'point', 'at': 2 + i, 'value': 40 + i * 37}]}
        self.check(items)


class BuildBoard(unittest.TestCase):
    def setUp(self):
        self.root = Root()
        self.addCleanup(self.root.tmp.cleanup)

    def test_builds_from_halves_and_whole_files(self):
        for part in ('a', 'b'):
            self.root.part('cstr', 1, paper('cstr', part=part), part)
        self.root.part('cmst', 1, paper('cmst'))
        self.root.part('chge', 1, paper('chge'))
        rc, out = self.root.run('build-civil-board.py', '1')
        self.assertEqual(rc, 0, out)
        for code in CODES:
            items = json.loads((self.root.r / f'src/data/mockBoards/civil/board-01/{code}.json').read_text())
            self.assertEqual([q['id'] for q in items], [f'{code}-b01-{k:03d}' for k in range(1, SIZES[code] + 1)])

    def test_writes_nothing_when_a_paper_is_missing_or_failing(self):
        self.root.part('cstr', 1, paper('cstr'))
        self.root.part('cmst', 1, paper('cmst', hard=0))
        rc, out = self.root.run('build-civil-board.py', '1')
        self.assertNotEqual(rc, 0, out)
        self.assertIn('b01-cmst.json fails its checks', out)
        self.assertIn('missing b01-chge', out)
        self.assertFalse((self.root.r / 'src/data/mockBoards/civil/board-01').exists())


if __name__ == '__main__':
    unittest.main()
