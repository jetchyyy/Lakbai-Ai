"""Record of the hand work behind the computed fsci-a items (all of them are `theory`). Run directly: it asserts.

Henry-FBI: FBI, The Science of Fingerprints, ch. 4. Fingers 1-5 are the right thumb to little finger, 6-10 the left.
Exposure: stops relative to the starting setting; positive means more light.
"""
import json
from math import log2
from pathlib import Path

VALUE = {1: 16, 2: 16, 3: 8, 4: 8, 5: 4, 6: 4, 7: 2, 8: 2, 9: 1, 10: 1}


def primary(whorls):
    """(numerator, denominator): even fingers over odd fingers, 1 added to each."""
    return (1 + sum(VALUE[f] for f in whorls if f % 2 == 0), 1 + sum(VALUE[f] for f in whorls if f % 2 == 1))


def loop_type(hand, opens):
    """A plain inked impression as seen on the card: the thumb side is left on a right hand, right on a left hand."""
    thumb_side = {'right': 'left', 'left': 'right'}[hand]
    return 'radial' if opens == thumb_side else 'ulnar'


def stops(f0, t0, iso0, f1, t1, iso1):
    """Change in exposure, to the nearest third of a stop (marked f-numbers are rounded)."""
    return round((2 * log2(f0 / f1) + log2(t1 / t0) + log2(iso1 / iso0)) * 3) / 3


def henry():
    assert VALUE[4] == 8                                   # fsci-002
    assert primary([]) == (1, 1)                           # fsci-005
    assert primary([1, 6]) == (5, 17)
    assert primary(range(1, 11)) == (32, 32)
    assert primary([5, 10]) == (2, 5)
    order = [(n, d) for d in range(1, 33) for n in range(1, 33)]
    assert order[0] == (1, 1) and order[1] == (2, 1)       # fsci-012
    assert loop_type('right', 'right') == 'ulnar'          # fsci-015
    assert loop_type('left', 'left') == 'ulnar' and loop_type('left', 'right') == 'radial'
    assert primary([4]) == (9, 1)                          # fsci-016: 8 to the numerator


def exposure():
    assert stops(8, 1 / 125, 200, 4, 1 / 500, 200) == 0        # fsci-053
    assert stops(5.6, 1 / 60, 100, 11, 1 / 15, 100) == 0       # fsci-054
    assert stops(8, 1 / 30, 100, 8, 1 / 125, 400) == 0         # fsci-055
    assert stops(8, 1 / 60, 400, 4, 1 / 250, 400) == 0         # fsci-068
    assert (1 / 2) ** 2 == 0.25                                # fsci-045
    assert 2 * 150 == 300                                      # fsci-063


def drawings():
    """Loops drawn in the part agree with the hand named in the stem."""
    items = {q['id']: q for q in json.loads((Path(__file__).parents[2] / 'criminology-bank/fsci-a/quizzes.json').read_text())}
    q = items['fsci-015']
    assert 'right index finger' in q['question'] and q['figure']['shown']['opens'] == 'right'
    assert q['options'][q['answer']].startswith('Ulnar loop, shown as U')


if __name__ == '__main__':
    henry()
    exposure()
    drawings()
    print('fsci-a hand work OK')
