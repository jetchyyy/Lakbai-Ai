"""Answer checks for MTLE mock board b01-hema (Hematology)."""


def hema_b01_017():
    mcv, rbc = 72.0, 4.50
    return (mcv * rbc) / 10


def hema_b01_021():
    cells, dil, area, depth = 54, 1, 18, 0.1
    return (cells * dil) / (area * depth)


def hema_b01_039():
    pt, npp, mix = 68.0, 28.0, 32.0
    return (pt - mix) / (pt - npp) * 100


def hema_b01_040():
    sens, spec = 0.84, 0.92
    return sens / (1 - spec)


def hema_b01_043():
    fe, uibc = 40, 360
    tibc = fe + uibc
    return 0.70 * tibc


def hema_b01_060():
    a_test, a_blank, a_water = 0.420, 0.020, 0.820
    return (a_test - a_blank) / (a_water - a_blank) * 100


def hema_b01_064():
    inr, mnpt, isi = 3.375, 12.0, 1.50
    return mnpt * (inr ** (1 / isi))


def hema_b01_081():
    pct_fetal, maternal_vol = 0.90, 5000
    return (pct_fetal / 100) * maternal_vol


def hema_b01_099():
    sens, spec = 0.90, 0.80
    return (1 - sens) / spec
