"""Answer checks for practice bank part pcog-b (Biochemistry)."""
from math import log, log10


def pcog_101():
    vmax, km, s = 120.0, 4.0, 12.0
    return vmax * s / (km + s)


def pcog_104():
    km, inh, ki = 2.5, 6.0, 2.0
    return km * (1.0 + inh / ki)


def pcog_107():
    pk1, pkr = 2.19, 4.25
    return (pk1 + pkr) / 2.0


def pcog_111():
    x_int = -0.20
    return -1.0 / x_int


def pcog_116():
    pkr, ph = 6.00, 7.40
    ratio = 10.0 ** (ph - pkr)
    return 100.0 * ratio / (1.0 + ratio)


def pcog_119():
    mass_g = 0.25e-3
    mw = 50000.0
    vmax_mol = 15.0e-6
    e_total = mass_g / mw
    return vmax_mol / e_total


def pcog_126():
    # Modern P/O: NADH = 2.5, FADH2 = 1.5; G3P shuttle converts 2 cytosolic NADH -> 2 FADH2
    glycolysis = 2 + 2 * 1.5
    pdh = 2 * 2.5
    tca = 6 * 2.5 + 2 * 1.5 + 2
    return glycolysis + pdh + tca


def pcog_131():
    r_gas = 8.314
    temp = 298.0
    keq = 0.50
    return -r_gas * temp * log(keq) / 1000.0


def pcog_137():
    dg0 = -14.2
    rt = 2.58
    q_ratio = 0.010
    return dg0 + rt * log(q_ratio)


def pcog_143():
    return 5 * 3 + 1 * 2


def pcog_151():
    carbons = 14
    cycles = carbons // 2 - 1
    acetyl_coa = carbons // 2
    return cycles * (2.5 + 1.5) + acetyl_coa * 10.0 - 2.0


def pcog_158():
    return 2.5 * 7 * 2


def pcog_164():
    n_in = 0.16 * 75.0
    n_out = 10.5 + 4.0
    return n_in - n_out


def pcog_170():
    g = 22.0
    return (100.0 - 2.0 * g) / 2.0


def pcog_180():
    return 38 * 3 + 3


def pcog_187():
    tc, hdl, tg = 240.0, 45.0, 175.0
    return tc - hdl - tg / 5.0


def pcog_192():
    na, glu, bun = 142.0, 270.0, 28.0
    return 2.0 * na + glu / 18.0 + bun / 2.8


def pcog_198():
    iron, tibc = 42.0, 350.0
    return (iron / tibc) * 100.0
