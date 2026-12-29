"""Question slots follow the PRC table (docs/research/psychometrician/blueprint.json)."""
import sys, unittest
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from blueprint import board_slots, rows, slot_errors, slots_for
from engineering import track_papers

# Annex B totals: remembering, understanding, applying, analyzing, evaluating, creating.
OFFICIAL = {'DEVP': (15, 15, 40, 20, 10, 0), 'ABNP': (15, 15, 40, 15, 15, 0), 'IOPS': (9, 21, 40, 22, 8, 0), 'PSAS': (19, 20, 52, 19, 19, 1)}
LEVELS = ('remembering', 'understanding', 'applying', 'analyzing', 'evaluating', 'creating')


class Blueprint(unittest.TestCase):
    def test_boards_match_annex_b(self):
        self.assertEqual(track_papers('pmle'), list(OFFICIAL))
        for code, want in OFFICIAL.items():
            slots = board_slots(code, 1).values()
            bloom = Counter(s['bloom'] for s in slots)
            self.assertEqual(tuple(bloom[b] for b in LEVELS), want)
            self.assertEqual(Counter(s['competency'] for s in slots), Counter({r['code']: sum(r['items'].values()) for r in rows(code)}))

    def test_halves_join_into_the_paper(self):
        a, b = board_slots('PSAS', 2, 'a'), board_slots('PSAS', 2, 'b')
        self.assertEqual({**a, **b}, board_slots('PSAS', 2))
        self.assertEqual((len(a), len(b), min(b)), (59, 71, 'psas-b02-060'))

    def test_practice_covers_every_competency_twice(self):
        for stem in ('devp-a', 'abnp-a', 'iops-a'):
            count = Counter(s['competency'] for s in slots_for(stem).values())
            self.assertEqual(set(count), {r['code'] for r in rows(stem[:4].upper())})
            self.assertGreaterEqual(min(count.values()), 2)

    def test_wrong_slot_is_reported(self):
        slots = board_slots('DEVP', 1)
        items = [{'id': i, **s} for i, s in slots.items()]
        self.assertEqual(slot_errors(items, slots), [])
        items[0]['bloom'] = 'creating'
        self.assertEqual(len(slot_errors(items[:-1], slots)), 2)


if __name__ == '__main__':
    unittest.main()
