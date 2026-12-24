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
    need_amps = 6.0 + 1.25 * 28
    return min(s for s in (30, 35, 40, 45, 50) if s >= need_amps)


def esas_229():
    load = 24 * 210
    return min(load, 3000) + 0.35 * max(load - 3000, 0)


def esas_230():
    wall, reach = 11, 1.8
    return ceil(wall / (2 * reach))


def esas_231():
    return 55 * 0.80


def esas_239():
    currents = sorted((40, 28, 16), reverse=True)
    return sum(currents) + 0.25 * currents[0]


def esas_240():
    return 52 * 135 / 100
