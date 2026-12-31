"""Record of the hand work behind the cora-a items that compute a sentence or allowance (all of them are `theory`). Run directly: it asserts."""
import json
from pathlib import Path

BANK = Path(__file__).resolve().parents[2] / 'criminology-bank/cora-a/quizzes.json'
ITEMS = {q['id']: q for q in json.loads(BANK.read_text())}


def _key(i):
    q = ITEMS[i]
    return q['options'][q['answer']]


# cora-078: prision mayor, no circumstances. Maximum in the medium period (8y1d-10y); minimum within prision correccional (6m1d-6y).
months = {'mayor_medium': (8 * 12, 10 * 12), 'correccional': (6, 6 * 12)}
assert months['mayor_medium'][0] < 9 * 12 <= months['mayor_medium'][1]
assert months['correccional'][0] < 4 * 12 <= months['correccional'][1]
assert not 11 * 12 <= months['mayor_medium'][1] and not 7 * 12 <= months['correccional'][1] and not 3 > months['correccional'][0]
assert _key('cora-078') == 'Minimum of four years; maximum of nine years'

# cora-087: four fifths of 300 days
assert 300 * 4 // 5 == 240 and _key('cora-087') == '240 days'
assert 300 * 3 // 5 == 180 and 300 - 240 == 60  # wrong options

# cora-088: year 1, 20 days a month for 12 months plus 15 days for each of 6 months of study
assert 20 * 12 + 15 * 6 == 330 and _key('cora-088') == '330 days'
assert (20 * 12, 20 * 12 + 15 * 12, 23 * 12 + 15 * 2) == (240, 420, 306)  # wrong options

# cora-089: five-year sentence; returned within 48 hours = 1/5, stayed = 2/5
assert (5 / 5, 5 * 2 / 5) == (1, 2) and _key('cora-089') == 'Noel one year and Ollie two years'
print('cora-a checks OK')
