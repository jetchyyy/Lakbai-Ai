"""Numbers in Mock Board 2 CRIM and CORA, worked again in code. Run: python3 scripts/checks/criminology/b02_day3.py"""
import json
from math import ceil
from pathlib import Path

PARTS = Path(__file__).resolve().parents[3] / 'src/data/mockBoards/crim/parts'
ITEMS = {q['id']: q for f in ('b02-crim', 'b02-cora') for q in json.loads((PARTS / f'{f}.json').read_text())}


def key(i):
    q = ITEMS[i]
    return q['options'][q['answer']]


# Child below 15 working 1 p.m. to 7 p.m.: 6 hours, over the 4-hour day, before the 8 p.m. ban (RA 9231)
assert 19 - 13 == 6 and 6 > 4 and 19 < 20 and '4 hours' in key('crim-b02-018')
# Escorts for 18 medium security PDL at 1:6
assert ceil(18 / 6) == 3 and key('cora-b02-099') == '3 escorts' and ceil(18 / 10) == 2
# 45 km is beyond the 30 km radius, so only a same-day daylight round trip
assert 45 > 30 and 'daylight' in key('cora-b02-019')
# Second light violation takes the less serious penalty: 6 months (light 3, serious 12)
assert 'six months' in key('cora-b02-085') and 'twelve months' in key('cora-b02-081')
# Sentence comparison: two stations, same mean, larger standard deviation is more spread out
assert 14 > 3 and key('crim-b02-019').startswith('Station B')
# RA 9262 ten days; infant one year; BuCor entry age 21 to 40
assert key('crim-b02-087') == 'Up to 10 days' and key('cora-b02-050') == 'Not more than one year'
assert not 21 <= 42 <= 40 and '40' in key('cora-b02-014')
print('OK')
