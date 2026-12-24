"""Answer checks for MPEC mock board 1. Values come from the stems; rules from pec-rules.md."""


def mpec_b01_005():
    need = 1.25 * 34
    return min(a for a in (35, 40, 45, 55) if a >= need)


def mpec_b01_012():
    loads = {4: 5, 5: 24, 3: 40/60, 2: 5/60}
    return sum(a for a, h in loads.items() if h >= 3)


def mpec_b01_024():
    load = 180 * 24
    return 3000 + 0.35 * (load - 3000)


def mpec_b01_026():
    need = 9 + 1.25 * 28
    return min(r for r in (40, 45, 50, 60) if r >= need)


def mpec_b01_028():
    return 230 / 1.15


def mpec_b01_031():
    return 27 / 0.60


def mpec_b01_044():
    return 900 / 2
