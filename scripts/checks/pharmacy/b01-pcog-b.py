"""Answer checks for PhLE mock board b01-pcog-b (slots pcog-b01-051 to pcog-b01-100)."""


def pcog_b01_058():
    pk1, pk2 = 2.34, 9.69
    return (pk1 + pk2) / 2.0


def pcog_b01_059():
    km_app, vmax_app, s = 2.0, 40.0, 6.0
    return vmax_app * s / (km_app + s)


def pcog_b01_062():
    km, vmax, s, ki, inh = 4.0, 100.0, 12.0, 2.0, 4.0
    v_uninh = vmax * s / (km + s)
    alpha = 1.0 + inh / ki
    v_inh = vmax * s / (alpha * km + s)
    return v_uninh - v_inh


def pcog_b01_071():
    # Modern P/O: NADH = 2.5, FADH2 = 1.5; G3P shuttle converts 2 cytosolic NADH -> 2 FADH2
    glycolysis = 2.0 + 2.0 * 1.5
    pdh = 2.0 * 2.5
    tca = 6.0 * 2.5 + 2.0 * 1.5 + 2.0
    return glycolysis + pdh + tca


def pcog_b01_074():
    o2_0, o2_2, o2_4 = 240.0, 220.0, 120.0
    t0, t2, t4 = 0.0, 2.0, 4.0
    state4_rate = (o2_0 - o2_2) / (t2 - t0)
    state3_rate = (o2_2 - o2_4) / (t4 - t2)
    return state3_rate / state4_rate


def pcog_b01_082():
    carbons = 14
    acetyl_coa = carbons // 2
    cycles = acetyl_coa - 1
    return cycles * (2.5 + 1.5) + acetyl_coa * 10.0 - 2.0


def pcog_b01_092():
    bp = 1500
    total_bases = 2 * bp
    pct_a = 0.32
    pct_c = (1.0 - 2.0 * pct_a) / 2.0
    at_pairs = pct_a * total_bases
    gc_pairs = pct_c * total_bases
    return 2.0 * at_pairs + 3.0 * gc_pairs


def pcog_b01_098():
    na, cl, hco3 = 140.0, 102.0, 12.0
    return na - (cl + hco3)



