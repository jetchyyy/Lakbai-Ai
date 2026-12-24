"""Answer checks for MPEC part A. Values come from the stems; rules from pec-rules.md."""
from math import ceil, sqrt


def mpec_019():
    return 30 / 48


def mpec_020():
    return 12 * 0.75 + 20 * 0.60


def mpec_030():
    return max(115, 115, 230)


def mpec_041():
    need = 18 + 1.25 * 32
    return min(r for r in (40, 50, 60, 70) if r >= need)


def mpec_042():
    need = 40 + 1.25 * 88
    return min(r for r in (125, 135, 150, 175) if r >= need)


def mpec_043():
    return 150 * 24


def mpec_044():
    return 3000 + 0.35 * (9000 - 3000)


def mpec_046():
    connected = 90 * 180
    return 10000 + 0.5 * (connected - 10000)


def mpec_047():
    return 200 + 0.7 * (320 - 200)


def mpec_048():
    return 0.05 * 230 - 4.6


def mpec_049():
    return min(r for r in (100, 110, 125, 150, 175, 200) if r >= 137)


def mpec_067():
    return ceil(14400 / (2 * 1800))


def mpec_068():
    return 0.8 * 30


def mpec_073():
    return 40 * 0.80


def mpec_074():
    return 55 * 0.70


def mpec_075():
    conductors = 2 * 3  # neutrals carrying only unbalance are not counted
    return 45 * (0.80 if 4 <= conductors <= 6 else 0.70)


def mpec_079():
    return 360 - (90 + 90 + 45 + 45 + 30)


def mpec_081():
    return 8 * 80


def mpec_082():
    return 6 * 65


def mpec_085():
    return int(0.20 * 100 * 100 // 33)


def mpec_086():
    return 0.75 * 15000


def mpec_089():
    return 1.25 * 28


def mpec_090():
    return 1.25 * 28 + 15 + 10


def mpec_091():
    return 1.15 * 40


def mpec_095():
    return 2.50 * 24


def mpec_098():
    return 0.80 * 60
