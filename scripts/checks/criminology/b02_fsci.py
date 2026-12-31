"""Hand-worked Henry keys and drawing readings of Mock Board 2 FSCI, redone in code. Run: python3 scripts/checks/criminology/b02_fsci.py"""
import json
from pathlib import Path

ITEMS = {q['id']: q for q in json.loads((Path(__file__).resolve().parents[3] / 'src/data/mockBoards/crim/parts/b02-fsci.json').read_text())}
# fingers 1-10: right thumb to right little, then left thumb to left little
VALUE = {1: 16, 2: 16, 3: 8, 4: 8, 5: 4, 6: 4, 7: 2, 8: 2, 9: 1, 10: 1}


def key(n):
    q = ITEMS[f'fsci-b02-{n:03d}']
    return q['options'][q['answer']]


def shown(n):
    return ITEMS[f'fsci-b02-{n:03d}']['figure']['shown']


def loop_type(hand, opens):
    """Card view: right hand has the thumb on the left of the picture, left hand has it on the right."""
    thumb = 'left' if hand == 'right' else 'right'
    return 'R' if opens == thumb else 'U'


def primary(whorls):
    num = 1 + sum(VALUE[f] for f in whorls if f % 2 == 0)
    den = 1 + sum(VALUE[f] for f in whorls if f % 2 == 1)
    return num, den


# 001: double loop, right ring finger (not an index, so a small letter)
assert shown(1)['pattern'] == 'double-loop' and key(1) == {'plain-whorl': 'w', 'central-pocket': 'c', 'double-loop': 'd'}[shown(1)['pattern']]
# 013: tented arch carries no primary value
assert shown(13)['pattern'] == 'tented-arch' and key(13) == 'Zero'
# 061: whorls on fingers 1 and 10 only
assert shown(61)['pattern'] == 'plain-whorl' and key(61) == '%d over %d' % primary([1, 10])
# 062: left index loop opening left, right index plain arch; secondary is right over left
assert shown(62) == {'kind': 'fingerprint', 'pattern': 'loop', 'opens': 'left'} and key(62) == f"A over {loop_type('left', 'left')}"
# drawings read by letter
marks = {m['label']: m['part'] for m in shown(3)['marks']}
assert marks[key(3)] == 'bullet'
assert shown(4)['rim'] == 'rimless'
assert {m['label']: m['part'] for m in shown(21)['marks']}[key(21)] == 'powder'
assert {m['label']: m['part'] for m in shown(27)['marks']}[key(27)] == 'base'
assert {d['label']: d['detail'] for d in shown(80)['details']}[key(80)] == 'spur'
forked = [d['label'] for d in shown(91)['details'] if d['detail'] in ('bifurcation', 'enclosure')]
assert key(91) == ' and '.join(forked)
reacting = lambda n: [q['label'] for q in shown(n)['questions'] if q.get('reacts')]
assert reacting(41) == ['R3', 'C4'] and reacting(42) == ['SR1'] and reacting(66) == ['S4']
print('b02_fsci: 12 keys OK')
