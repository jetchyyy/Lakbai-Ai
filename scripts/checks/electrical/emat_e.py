"""Answer checks for EMAT part E (analytic geometry, probability and statistics, data analysis)."""
from itertools import combinations, permutations, product
from math import atan2, comb, degrees, dist, erf, exp, factorial, perm, pi, radians, cos, sin, sqrt


def _line_cross(a1, b1, c1, a2, b2, c2):
    det = a1 * b2 - a2 * b1
    return (c1 * b2 - c2 * b1) / det, (a1 * c2 - a2 * c1) / det


def _shoelace(p):
    return abs(sum(p[i - 1][0] * p[i][1] - p[i][0] * p[i - 1][1] for i in range(len(p)))) / 2


def emat_381():
    return dist((2, 3), (10, 9))


def emat_382():
    return (7 + -1) / 2


def emat_383():
    return (8 - 2) / (9 - 1)


def emat_384():
    a, b, c = 5, -4, 30
    return (c - b * 0) / a


def emat_385():
    m, x, y = 3, 2, 11
    return y - m * x


def emat_388():
    return sqrt(49)


def emat_389():
    return dist((-1, 2), (7, 8)) / 2


def emat_390():
    return 20 / 4


def emat_391():
    p = -18 / 4
    return abs(4 * p)


def emat_392():
    return 2 * sqrt(64)


def emat_393():
    return pi * (14 / 2) * (8 / 2)


def emat_395():
    return 8 * cos(radians(60))


def emat_396():
    p = [(0, 0), (6, 0), (6, 8)]
    return sum(dist(p[i - 1], p[i]) for i in range(3))


def emat_397():
    return pi * (2.0 / 2) ** 2 * 1.5


def emat_398():
    return pi * 3.0**2 * 2.0 / 3


def emat_399():
    return 4 * pi * (30 / 2) ** 2


def emat_401():
    return (3 * 2 + 2 * 17) / 5


def emat_402():
    return _line_cross(2, 3, 13, 5, -1, 7)[0]


def emat_403():
    # perpendicular to 3x + 2y = 8 has the form 2x - 3y = k
    k = 2 * 6 - 3 * -1
    return k / -3


def emat_404():
    # center is equidistant from all three points
    x, y = 8 / 2, 6 / 2
    return dist((x, y), (0, 0))


def emat_405():
    return abs(4 * 5 + 3 * 2 - 1) / sqrt(4**2 + 3**2)


def emat_406():
    return -(20 / 2) / 2


def emat_407():
    p = 4 - 1
    return (8 - 2) ** 2 / (4 * p) + 1


def emat_408():
    return 5 - 5 * (4 / (20 / 2)) ** 2


def emat_409():
    a = 20 / 2
    return 2 * sqrt(a**2 - (0.6 * a) ** 2)


def emat_410():
    a2, b2 = 225 / 9, 225 / 25
    return 2 * b2 / sqrt(a2)


def emat_411():
    return 2 * sqrt(144 / 16)


def emat_412():
    return sqrt(10**2 - 6**2)


def emat_415():
    return degrees(atan2(12, -5))


def emat_416():
    big, small, h = 4.0, 2.0, 3.0
    # full cone minus the cut tip
    tall = h * big / (big - small)
    return pi * (big**2 * tall - small**2 * (tall - h)) / 3


def emat_417():
    centre = (2 / 2, -4 / 2, 6 / 2)
    return sqrt(sum(v * v for v in centre) + 11)


def emat_419():
    h = (1 + 7) / 2
    return dist((h, 2 * h - 2), (1, 2))


def emat_420():
    return 4 * sqrt(1 - (6 / 2) ** 2 / (10 / 2) ** 2)


def emat_421():
    a, b = 8, 6
    return (a + b - sqrt(a * a + b * b)) / 2


def emat_422():
    return _shoelace([(1, 1), (7, 2), (6, 8), (2, 6)])


def emat_425():
    t = (10 - (2 * 2 + 1)) / (2**2 + 1**2)
    return 2 + 2 * t


def emat_426():
    return len(list(product(range(4), range(3), range(2))))


def emat_427():
    return len(list(permutations(range(5))))


def emat_428():
    return len(list(permutations(range(8), 2)))


def emat_429():
    return len(list(combinations(range(7), 2)))


def emat_430():
    return sum(f > 4 for f in range(1, 7)) / 6


def emat_431():
    deck = [(s, r) for s in range(4) for r in range(13)]
    return sum(s == 0 or r == 12 for s, r in deck) / len(deck)


def emat_432():
    return 1 - 0.35


def emat_433():
    return 0.5 * 0.5


def emat_434():
    pairs = list(permutations('GGGGGGBBBB', 2))
    return pairs.count(('G', 'G')) / len(pairs)


def emat_435():
    x = [72, 85, 90, 68, 80]
    return sum(x) / len(x)


def emat_436():
    x = [3, 5, 2, 5, 8, 5, 4]
    return max(set(x), key=x.count)


def emat_437():
    x = sorted([14, 9, 21, 12, 17, 30])
    return (x[2] + x[3]) / 2


def emat_441():
    return 25 / (40 - 25)


def emat_442():
    return len(set(permutations('MANANA')))


def emat_443():
    return sum(1 for _ in product(permutations('ABCDEF', 2), range(10), range(10)))


def emat_444():
    people = ['G'] * 6 + ['B'] * 5
    return sum([people[i] for i in t].count('G') == 2 for t in combinations(range(11), 4))


def emat_445():
    return 1 - (1 - 0.7) ** 3


def emat_446():
    rolls = list(product(range(6), repeat=3))
    return sum(len(set(r)) == 3 for r in rolls) / len(rolls)


def emat_447():
    return 0.6 * 0.3 + 0.4 * 0.7


def emat_448():
    return 0.15 / 0.60


def emat_449():
    return 30 + 25 - (50 - 8)


def emat_450():
    return 5 * 85 - sum([80, 78, 90, 86])


def emat_451():
    x = [3, 7, 8, 10, 12]
    m = sum(x) / 5
    return sum(abs(v - m) for v in x) / 5


def emat_452():
    return (5 * 40 - 28) / 4


def emat_453():
    pairs = list(combinations(range(1, 11), 2))
    return sum((a + b) % 2 == 0 for a, b in pairs) / len(pairs)


def emat_456():
    # build the seven regions from the inside out
    abc = 5
    ab, ac, bc = 20 - abc, 15 - abc, 10 - abc
    a, b, c = 50 - ab - ac - abc, 40 - ab - bc - abc, 35 - ac - bc - abc
    return 100 - (a + b + c + ab + ac + bc + abc)


def emat_457():
    draws = list(combinations('RRRRRBBB', 3))
    return sum(d.count('R') >= 2 for d in draws) / len(draws)


def emat_458():
    # enumerate pass/fail of six units
    return sum(0.1 ** sum(t) * 0.9 ** (6 - sum(t)) for t in product((0, 1), repeat=6) if sum(t) == 3 and t[-1])


def emat_459():
    # seat person 0 in chair 0 to remove rotations
    n = 0
    for rest in permutations(range(1, 8)):
        seats = (0,) + rest
        where = {p: i for i, p in enumerate(seats)}
        n += all((where[2 * c] - where[2 * c + 1]) % 8 in (1, 7) for c in range(4))
    return n


def emat_461():
    x = [4.1, 4.5, 3.9, 4.8, 4.2, 4.4]
    return max(x) - min(x)


def emat_462():
    return (86 - 74) / 8


def emat_463():
    return 56 / 160


def emat_464():
    return sum(x * p for x, p in ((500, 0.04), (0, 0.96)))


def emat_465():
    f = [4, 9, 12, 5]
    return sum(f[:3]) / sum(f)


def emat_466():
    return 40 + 2.5 * 6


def emat_470():
    return (60 * 70 + 40 * 90) / 100


def emat_471():
    q1, q3 = 20, 32
    return q3 + 1.5 * (q3 - q1)


def emat_472():
    return 0.98 * 600 + 0.02 * (600 - 20000)


def emat_473():
    return 20 - (3 * 4 + 5)


def emat_474():
    k = 1 / sum(range(1, 5))
    return sum(x * x * k for x in range(1, 5))


def emat_475():
    return 2 * len(list(product('LH', repeat=3)))


def emat_477():
    z = (8.7 - 9.0) / 0.20
    return 0.5 * (1 - erf(z / sqrt(2)))


def emat_478():
    t = {(0, 0): 0.2, (0, 1): 0.3, (1, 0): 0.4, (1, 1): 0.1}
    given = {y: p for (x, y), p in t.items() if x == 0}
    return sum(y * p for y, p in given.items()) / sum(given.values())


def emat_479():
    return (52 - 50) / sqrt(6**2 / 36 + 8**2 / 64)
