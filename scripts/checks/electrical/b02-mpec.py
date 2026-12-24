"""Answer checks for MPEC mock board 2. Values come from the stems; rules from pec-rules.md."""


def mpec_b02_003():
    m = [34, 24, 20, 40]
    return 1.25 * max(m) + sum(m) - max(m)


def mpec_b02_011():
    return min(a for a in (35, 40, 45, 55) if 0.70 * a >= 30)


def mpec_b02_015():
    return 0.87 * 60


def mpec_b02_021():
    return -(-300 // 120)


def mpec_b02_028():
    return 0.55 * 60 - 5


def mpec_b02_030():
    return (30 + 10) / (50 + 10)


def mpec_b02_041():
    return 1.35 * 60


def mpec_b02_042():
    unbal = 150
    return min(unbal, 200) + 0.7 * max(unbal - 200, 0)


def mpec_b02_048():
    return 0.80 * (60 / 40) ** 2 / 2
