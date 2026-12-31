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


def cche_b01_069():
    meas_osm, na, glu, bun = 328.0, 138.0, 108.0, 14.0
    calc_osm = 2.0 * na + glu / 18.0 + bun / 2.8
    return meas_osm - calc_osm


def cche_b01_071():
    bun, mw_urea, mw_2n = 28.0, 60.06, 2.0 * 14.01
    return bun * (mw_urea / mw_2n)


def cche_b01_081():
    na, k, cl, hco3 = 140.0, 4.6, 102.0, 16.0
    return (na + k) - (cl + hco3)


def cche_b01_085():
    ck_mb, total_ck = 42.0, 350.0
    return (ck_mb / total_ck) * 100.0


def cche_b01_095():
    bias, cv = 1.8, 2.2
    return abs(bias) + 2.0 * cv
