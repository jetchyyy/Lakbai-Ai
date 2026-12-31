"""Record of the hand work behind the crim-a items that compute a statistic (all of them are `theory`). Run directly: it asserts."""
import json
from pathlib import Path
from statistics import mean, median

BANK = Path(__file__).resolve().parents[2] / 'criminology-bank/crim-a/quizzes.json'
ITEMS = {q['id']: q for q in json.loads(BANK.read_text())}


def _key(i):
    q = ITEMS[i]
    return q['options'][q['answer']]


times = [4, 6, 6, 9, 25]
assert (mean(times), median(times)) == (10, 6)
assert _key('crim-175') == f'Mean {mean(times):g} and median {median(times):g}'
assert sum(times) / 4 == 12.5  # the wrong option that divides by four

assert _key('crim-198') == f'{100 * 20 // 80} percent'
assert round(100 * 20 / 60) == 33 and 80 / 20 == 4  # the two wrong computations

assert 0.03 < 0.05 < 0.60  # crim-197 rejects the null; crim-199 does not reach significance
print('crim-a checks OK')
