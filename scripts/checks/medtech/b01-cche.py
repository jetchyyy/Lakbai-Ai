"""Answer checks for Mock Board 1 CCHE (b01-cche)."""


def cche_b01_024():
    abs_val = 0.602
    return 10 ** (2.0 - abs_val)


def cche_b01_028():
    abs_val, eps, b = 0.311, 6220.0, 1.00
    return (abs_val / (eps * b)) * 1e6
