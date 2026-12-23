"""Tests for scripts/validate-let-board-slice.py and scripts/build-let-board.py.

Run: python3 -m unittest discover -s scripts/tests -v
Each test builds a throwaway content root and points the scripts at it with CONTENT_ROOT.
"""
import copy, json, os, subprocess, sys, tempfile, unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent.parent
TOPICS = {'LGE': [f'GE topic {i}' for i in range(14)], 'LPE': [f'PE topic {i}' for i in range(15)]}
WORDS = ('amber basalt cedar dune ember fjord glacier harbor island jungle kelp lagoon meadow nectar orchid prairie quartz '
         'reef savanna tundra umber valley willow xenon yarrow zephyr alpine bamboo canyon delta estuary forest grotto '
         'heath inlet juniper kestrel lichen mangrove nimbus oasis plateau quarry ridge summit thicket upland vortex '
         'wetland yucca zenith atoll bayou cliff dale eddy fen glade hollow isthmus knoll ledge marsh notch outcrop '
         'pinnacle ravine shoal terrace').split()


def item(code, board, n, topic, key, hard, problem=True, **extra):
    w = [WORDS[(n * 3 + k) % len(WORDS)] + str(n) for k in range(4)]
    q = {
        'id': f'{code}-b{board:02d}-{n:03d}',
        'question': f'Which of the {w[0]} {w[1]} {w[2]} {w[3]} is the case {n}?',
        'options': [f'{w[k]} {w[(k + 1) % 4]} {w[(k + 2) % 4]} {k}{n}' for k in range(4)],
        'answer': key,
        'explanation': f'Response {key} is correct for case {n} because the other options misapply the principle shown here.',
        'difficulty': 'hard' if hard else 'medium', 'topic': topic, 'reference': 'Test Reference 2020',
        'category': 'problem' if problem else 'theory',
    }
    q.update(extra)
    return q


def slice_items(code='lge', board=1, half='a', hard_n=27, problem_n=60, topics=None, key=lambda i: i % 4, start=None):
    L = TOPICS[code.upper()]
    cut = (len(L) + 1) // 2
    mine = topics or (L[:cut] if half == 'a' else L[cut:])
    first = start if start is not None else (1 if half == 'a' else 76)
    out = []
    for i in range(75):
        t = mine[i % len(mine)]
        out.append(item(code, board, first + i, t, key(i), i < hard_n, i < problem_n))
    return out


class Root:
    def __init__(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.r = Path(self.tmp.name)
        (self.r / 'docs/research/let').mkdir(parents=True)
        (self.r / 'src/data/quizzes').mkdir(parents=True)
        (self.r / 'src/data/mockBoards/let/parts').mkdir(parents=True)
        (self.r / 'docs/research/let/topics.json').write_text(json.dumps(TOPICS))
        for c in ('lge', 'lpe'):
            self.write(f'src/data/quizzes/{c}.json', [{**item(c, 1, 1, TOPICS[c.upper()][0], 0, False), 'id': f'{c}-001',
                       'question': 'Zzz bank stem has its own unique wording that no board item shares anywhere at all today'}])
        self.env = {**os.environ, 'CONTENT_ROOT': self.tmp.name}

    def write(self, rel, data):
        p = self.r / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(data, ensure_ascii=False))
        return str(p)

    def part(self, code, board, half, items):
        return self.write(f'src/data/mockBoards/let/parts/b{board:02d}-{code}-{half}.json', items)

    def run(self, script, *args):
        p = subprocess.run([sys.executable, str(SCRIPTS / script), *args], env=self.env, capture_output=True, text=True)
        return p.returncode, p.stdout + p.stderr

    def validate(self, code, path, *extra):
        return self.run('validate-let-board-slice.py', code.upper(), path, *extra)


class ValidateSlice(unittest.TestCase):
    def setUp(self):
        self.root = Root()
        self.addCleanup(self.root.tmp.cleanup)

    def expect(self, code, items, ok, needle=None, board=1, half='a', *extra):
        rc, out = self.root.validate(code, self.root.part(code, board, half, items), *extra)
        if ok:
            self.assertEqual(rc, 0, out)
        else:
            self.assertNotEqual(rc, 0, out)
            if needle:
                self.assertIn(needle, out)

    def test_good_lge_slice_passes(self):
        self.expect('lge', slice_items('lge'), True)

    def test_good_lpe_second_half_passes(self):
        self.expect('lpe', slice_items('lpe', half='b'), True, half='b')

    def test_bank_copy_fails(self):
        items = slice_items('lge')
        items[5]['question'] = 'Zzz bank stem has its own unique wording that no board item shares anywhere at all today'
        self.expect('lge', items, False, 'repeats the practice bank')

    def test_wrong_topic_half_fails(self):
        items = slice_items('lge')
        items[0]['topic'] = TOPICS['LGE'][9]
        self.expect('lge', items, False, 'belongs to the other half')

    def test_lopsided_key_fails(self):
        self.expect('lge', slice_items('lge', key=lambda i: 0 if i % 5 else 1), False, 'answers are option A')

    def test_low_hard_share_fails(self):
        self.expect('lge', slice_items('lge', hard_n=10), False, 'hard items (need 30%+)')

    def test_too_much_hard_for_tier_fails(self):
        self.expect('lge', slice_items('lge', hard_n=60), False, 'at most 45%')

    def test_hard_override_flags(self):
        self.expect('lge', slice_items('lge', hard_n=40), True, None, 1, 'a', '--hard', '0.50', '--hard-max', '0.60')

    def test_few_problem_items_fails(self):
        self.expect('lge', slice_items('lge', problem_n=30), False, 'problem items')

    def test_wrong_item_count_fails(self):
        self.expect('lge', slice_items('lge')[:70], False, 'exactly 75')

    def test_missing_topic_coverage_fails(self):
        L = TOPICS['LGE']
        self.expect('lge', slice_items('lge', topics=L[:6]), False, 'need 8+')

    def test_id_outside_slice_range_fails(self):
        self.expect('lge', slice_items('lge', start=76), False, 'slice a ids run 001-075')

    def test_filipino_topic_needs_lang(self):
        TOPICS_BACKUP = TOPICS['LGE'][0]
        try:
            TOPICS['LGE'][0] = 'Wikang Filipino: Gamit'
            root = Root()
            self.addCleanup(root.tmp.cleanup)
            rc, out = root.validate('lge', root.part('lge', 1, 'a', slice_items('lge')))
        finally:
            TOPICS['LGE'][0] = TOPICS_BACKUP
        self.assertNotEqual(rc, 0, out)
        self.assertIn('Filipino-topic items must have "lang"', out)

    def test_near_duplicate_in_other_slice_fails(self):
        other = slice_items('lge', half='b')
        self.root.part('lge', 1, 'b', other)
        mine = slice_items('lge')
        mine[3].update(question=other[3]['question'], options=other[3]['options'], answer=other[3]['answer'])
        self.expect('lge', mine, False, 'tests the same thing as')

    def test_near_copy_of_earlier_board_fails(self):
        earlier = slice_items('lge', board=1)
        self.root.write('src/data/mockBoards/let/board-01/lge.json', earlier + slice_items('lge', board=1, half='b'))
        mine = slice_items('lge', board=2)
        mine[7].update(question=earlier[7]['question'], options=earlier[7]['options'], answer=earlier[7]['answer'])
        self.expect('lge', mine, False, 'tests the same thing as', board=2)

    def test_later_board_is_not_an_echo_source(self):
        self.root.write('src/data/mockBoards/let/board-03/lge.json', slice_items('lge', board=3))
        self.expect('lge', slice_items('lge', board=2), True, board=2)


class BuildBoard(unittest.TestCase):
    def test_build_merges_and_renumbers(self):
        root = Root()
        self.addCleanup(root.tmp.cleanup)
        for code in ('lge', 'lpe'):
            for half in ('a', 'b'):
                root.part(code, 1, half, slice_items(code, half=half))
        rc, out = root.run('build-let-board.py', '1')
        self.assertEqual(rc, 0, out)
        for code in ('lge', 'lpe'):
            items = json.loads((root.r / f'src/data/mockBoards/let/board-01/{code}.json').read_text())
            self.assertEqual(len(items), 150)
            self.assertEqual([q['id'] for q in items], [f'{code}-b01-{k:03d}' for k in range(1, 151)])

    def test_build_refuses_failing_slice(self):
        root = Root()
        self.addCleanup(root.tmp.cleanup)
        for code in ('lge', 'lpe'):
            for half in ('a', 'b'):
                root.part(code, 1, half, slice_items(code, half=half, hard_n=5 if (code, half) == ('lpe', 'b') else 27))
        rc, out = root.run('build-let-board.py', '1')
        self.assertNotEqual(rc, 0, out)
        self.assertIn('b01-lpe-b.json fails its checks', out)
        self.assertFalse((root.r / 'src/data/mockBoards/let/board-01').exists())


if __name__ == '__main__':
    unittest.main()
