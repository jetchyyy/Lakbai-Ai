"""Answer checks for practice bank part hema-a (Hematology)."""


def hema_014():
    tp, fn, fp, tn = 76, 19, 14, 91
    return tp / (tp + fn) * 100


def hema_015():
    tp, fn, fp, tn = 42, 8, 15, 135
    return tn / (tn + fp) * 100


def hema_016():
    tp, fp, fn, tn = 64, 16, 11, 109
    return tp / (tp + fp) * 100


def hema_017():
    tp, fp, fn, tn = 52, 18, 6, 114
    return tn / (tn + fn) * 100


def hema_018():
    tp, fp, fn, tn = 81, 9, 15, 95
    return (tp + tn) / (tp + fp + fn + tn) * 100


def hema_035():
    cells, dil, area, depth = 128, 20, 4, 0.1
    return (cells * dil) / (area * depth)


def hema_036():
    cells, dil, area, depth = 420, 200, 0.2, 0.1
    return (cells * dil) / (area * depth) / 1e6


def hema_037():
    cells, dil, area, depth = 245, 100, 1, 0.1
    return (cells * dil) / (area * depth) / 1e3


def hema_040():
    retics_a, rbcs_b, ratio = 18, 90, 9
    return retics_a / (rbcs_b * ratio) * 100


def hema_041():
    wbc, nrbc = 18.0, 20
    return wbc * 100 / (100 + nrbc)


def hema_042():
    retic, hct, norm_hct = 6.0, 25, 45
    return retic * (hct / norm_hct)


def hema_043():
    retic, hct, norm_hct, mat = 6.0, 25, 45, 2.0
    crc = retic * (hct / norm_hct)
    return crc / mat


def hema_044():
    rbc_10_12, retic_pct = 3.50, 3.2
    return rbc_10_12 * 1000 * (retic_pct / 100)


def hema_061():
    hct, rbc = 40.5, 4.50
    return (hct * 10) / rbc


def hema_062():
    hb, rbc = 9.6, 4.00
    return (hb * 10) / rbc


def hema_063():
    hb, hct = 12.0, 36.0
    return (hb * 100) / hct


def hema_121():
    iron, tibc = 45, 450
    return (iron / tibc) * 100


def hema_156():
    plt_oif, factor = 14, 20
    return plt_oif * factor


def hema_162():
    wbc, segs, bands = 6.5, 52, 8
    return wbc * (segs + bands) / 100


def hema_163():
    wbc, lymphs = 12.0, 65
    return wbc * lymphs / 100


def hema_164():
    mcv, rbc = 64.0, 5.60
    return mcv / rbc


def hema_209():
    pt, mnpt, isi = 24.0, 12.0, 1.25
    return (pt / mnpt) ** isi


def hema_218():
    pt, mnpt, isi = 44.0, 11.0, 0.80
    return (pt / mnpt) ** isi


def hema_225():
    pt_aptt, norm_aptt, mix_aptt = 70.0, 30.0, 51.0
    return (mix_aptt - norm_aptt) / pt_aptt * 100


def hema_226():
    hct, v_blood = 64, 4.5
    return 1.85e-3 * (100 - hct) * v_blood








