"""Hand-worked Henry and arithmetic keys of Mock Board 1 FSCI, redone in code. Run: python3 scripts/checks/criminology/b01_fsci.py"""
import json
from pathlib import Path

ITEMS = {q['id']: q for q in json.loads((Path(__file__).resolve().parents[3] / 'src/data/mockBoards/crim/parts/b01-fsci.json').read_text())}
# fingers 1-10: right thumb to right little, then left thumb to left little
VALUE = {1: 16, 2: 16, 3: 8, 4: 8, 5: 4, 6: 4, 7: 2, 8: 2, 9: 1, 10: 1}


def key(n):
    q = ITEMS[f'fsci-b01-{n:03d}']
    return q['options'][q['answer']]


def loop_type(hand, opens):
    """Card view: right hand has the thumb on the left, left hand has it on the right."""
    thumb = 'left' if hand == 'right' else 'right'
    return 'radial' if opens == thumb else 'ulnar'


# 046: 2^5 numerators x 2^5 denominators
assert key(46) == f'{(1 + sum(VALUE[f] for f in (2, 4, 6, 8, 10))) * (1 + sum(VALUE[f] for f in (1, 3, 5, 7, 9))):,}'
# 049: left thumb whorl
assert key(49) == f'{VALUE[6]} to the {"numerator" if 6 % 2 == 0 else "denominator"}'
# 050: left index, ridges leave on the right
assert ITEMS['fsci-b01-050']['figure']['shown']['opens'] == 'right'
assert key(50).lower().startswith(loop_type('left', 'right')) and 'thumb' in key(50)
# 093: guide number / distance
assert key(93) == f'f/{32 // 4}'
# 098: right index over left index
assert key(98) == 'U over W'
# 042: one stop wider than f/8
STOPS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22]
assert key(42) == f'f/{STOPS[STOPS.index(8) - 1]}'
print('b01_fsci: 6 keys OK')
