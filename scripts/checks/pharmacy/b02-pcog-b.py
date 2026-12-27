"""Answer checks for PhLE mock board b02-pcog-b (slots pcog-b02-051 to pcog-b02-100)."""


def pcog_b02_058():
    pk2, pkr = 8.95, 10.53
    return (pk2 + pkr) / 2.0


def pcog_b02_059():
    # Uncompetitive Lineweaver-Burk: y-intercept = (1 + [I]/Ki') / Vmax
    y_int_ctrl = 0.020
    y_int_inh1 = 0.040
    conc_inh1 = 4.0
    alpha_prime = y_int_inh1 / y_int_ctrl
    return conc_inh1 / (alpha_prime - 1.0)


def pcog_b02_062():
    kcat = 1200.0
    km_mM = 0.30
    km_M = km_mM * 1e-3
    return kcat / km_M


def pcog_b02_072():
    e_nad, e_o2, f_const, n_elec = -0.32, 0.82, 96.485, 2.0
    delta_e = e_o2 - e_nad
    return -n_elec * f_const * delta_e


def pcog_b02_074():
    gross_atp = 4.0
    pfk1_cost = 1.0
    return gross_atp - pfk1_cost


def pcog_b02_081():
    # Oleic acid (C18:1): 9 acetyl-CoA, 8 cycles, 8 NADH, 7 FADH2 (1 fewer due to cis-delta-9), -2 ATP activation
    acetyl_coa = 9.0
    nadh = 8.0
    fadh2 = 7.0
    return nadh * 2.5 + fadh2 * 1.5 + acetyl_coa * 10.0 - 2.0


def pcog_b02_084():
    protein_g = 80.0
    n_frac = 0.16
    uun = 11.2
    non_urea = 4.0
    n_in = protein_g * n_frac
    n_out = uun + non_urea
    return n_in - n_out


def pcog_b02_092():
    ct_ctrl_hk, ct_ctrl_tgt = 20.0, 26.0
    ct_trt_hk, ct_trt_tgt = 21.0, 24.0
    dct_ctrl = ct_ctrl_tgt - ct_ctrl_hk
    dct_trt = ct_trt_tgt - ct_trt_hk
    ddct = dct_trt - dct_ctrl
    return 2.0 ** (-ddct)


def pcog_b02_098():
    na, bun, glucose = 138.0, 28.0, 360.0
    return 2.0 * na + glucose / 18.0 + bun / 2.8



