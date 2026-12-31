"""Hand-worked keys of the computation items in Mock Board 1 CRIM and CORA, redone in code.

Run: python3 scripts/checks/criminology/b01_day3.py
"""
import json
from pathlib import Path

PARTS = Path(__file__).resolve().parents[3] / 'src/data/mockBoards/crim/parts'
ITEMS = {q['id']: q for code in ('crim', 'cora') for q in json.loads((PARTS / f'b01-{code}.json').read_text())}


def key(i):
    q = ITEMS[i]
    return q['options'][q['answer']]


def gcta(month):
    """RA 10592, Art. 97: days earned for the given month of imprisonment (1-based)."""
    year = (month - 1) // 12 + 1
    return 20 if year <= 2 else 23 if year <= 5 else 25 if year <= 10 else 30


# weighted mean of a five-point item
counts = {5: 10, 4: 20, 3: 10, 2: 5, 1: 5}
assert key('crim-b01-010') == f'{sum(k * n for k, n in counts.items()) / sum(counts.values()):.2f}'
# systematic sampling interval
assert key('crim-b01-063') == f'Every {600 // 50}th record'
# rate per 100,000
assert key('crim-b01-090') == f'{120 * 100_000 // 40_000} per 100,000'
# probation for a fine with 30 days subsidiary imprisonment: not less than, nor more than twice
assert key('cora-b01-006') == f'From {30} to {2 * 30} days'
# three years of good conduct
assert key('cora-b01-029').startswith(f'{sum(gcta(m) for m in range(1, 37))} days')
# Art. 158: one fifth of the remaining 48 months, not over six months
assert min(48 / 5, 6) == 6 and key('cora-b01-041').startswith('Six months')
# custodial ratio 1:7
assert key('cora-b01-047') == str(2100 // 7)
# new parole after one fourth of four unexpired years
assert 4 / 4 == 1 and key('cora-b01-060') == 'After one year'
# fourth year of imprisonment plus mentoring
assert key('cora-b01-085').startswith(f'{gcta(40) + 15} days')
# month 24 against month 30
assert key('cora-b01-096') == f'Mon earns {gcta(24)} days and Tony earns {gcta(30)} days'
# reclusion perpetua: six years credited in full against thirty
assert key('cora-b01-100') == 'All six years are credited and deducted from 30 years'
print('OK')
