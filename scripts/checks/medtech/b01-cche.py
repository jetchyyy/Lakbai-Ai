"""Answer checks for Mock Board 1 CCHE (b01-cche)."""


def cche_b01_024():
    abs_val = 0.602
    return 10 ** (2.0 - abs_val)


def cche_b01_028():
    abs_val, eps, b = 0.311, 6220.0, 1.00
    return (abs_val / (eps * b)) * 1e6


def cche_b01_046():
    ca_mg_dl, aw = 9.6, 40.08
    return (ca_mg_dl * 10.0) / aw


def cche_b01_049():
    x, mean, sd = 162.0, 152.0, 4.0
    return (x - mean) / sd


def cche_b01_050():
    tc, hdl, tg = 6.20, 1.10, 2.64
    return tc - hdl - (tg / 2.2)
