"""Answer checks for ESAS part C (laws, ethics, safety and standards)."""
from math import ceil


def esas_186():
    ratings, weights = (64, 71, 79), (0.25, 0.30, 0.45)
    return sum(r * w for r, w in zip(ratings, weights))


def esas_209():
    grid_cap, grid_held, nat_cap, nat_held = 2400, 520, 8000, 1900
    return min(0.30 * grid_cap - grid_held, 0.25 * nat_cap - nat_held)


def esas_219():
    return 100_000 * 18


def esas_225():
    return 230 / (1200 + 300 + 800) * 1000


def esas_228():
    need_amps = 75_000 / (3 ** 0.5 * 400) * 1.15
    table = {30: 115, 38: 130, 50: 150, 100: 230}
    return min(size for size, amps in table.items() if amps >= need_amps)


def esas_229():
    amps = 87_400 / 230
    return 200 + 0.70 * (amps - 200)


def esas_230():
    wall, reach = 11, 1.8
    return ceil(wall / (2 * reach))


def esas_231():
    return int(150 * 100 * 20 / 100 // 70)


def esas_239():
    return 20 * 230 * 80 / 100


def esas_240():
    return 8 * max(103, 53)
