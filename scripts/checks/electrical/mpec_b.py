"""Answer checks for MPEC part B. Values come from the stems; rules from pec-rules.md."""
from math import ceil, sqrt


def mpec_112():
    return 9 * 2


def mpec_119():
    return 1.25 * 36


def mpec_120():
    return 2.00 * 40


def mpec_122():
    return max(0.50 * 100, 1.00 * 40)


def mpec_123():
    return 0.05 * 80


def mpec_130():
    return 14 * 2


def mpec_139():
    return 3 * 1_000_000 / 600_000


def mpec_157():
    return 0.5 * (80 / 40) ** 2


def mpec_162():
    return 1.0 * 13.8


def mpec_188():
    return 100_000 * 6


def mpec_200():
    return 60 + 60
