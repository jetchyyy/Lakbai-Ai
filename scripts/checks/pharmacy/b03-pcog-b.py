"""Answer checks for PhLE mock board b03-pcog-b (slots pcog-b03-051 to pcog-b03-100)."""

import math


def pcog_b03_059():
    pk1, pk2, ph = 4.2, 6.8, 5.5
    f_active = 1.0 / (1.0 + 10.0 ** (pk1 - ph) + 10.0 ** (ph - pk2))
    return 100.0 * f_active


def pcog_b03_061():
    ph, pi_bsa = 7.0, 4.7
    nacl = 0.080 * (ph - pi_bsa)
    gradient = 0.005
    return nacl / gradient


def pcog_b03_062():
    vmax, km, s, ki, inh = 150.0, 5.0, 5.0, 3.0, 6.0
    alpha_prime = 1.0 + inh / ki
    vmax_app = vmax / alpha_prime
    return vmax_app * s / (km + s)


def pcog_b03_072():
    dg0 = 30.5
    rt = 2.58
    atp, adp, pi = 3.0e-3, 0.50e-3, 5.0e-3
    q = atp / (adp * pi)
    return dg0 + rt * math.log(q)


def pcog_b03_074():
    s05, n, s = 10.0, 2.0, 20.0
    return 100.0 * (s ** n) / (s05 ** n + s ** n)


def pcog_b03_083():
    # C18:0 vs C17:0 (propionyl-CoA -> succinyl-CoA costs 1 ATP, succinyl-CoA -> OAA yields 5 ATP)
    c18 = 8 * (2.5 + 1.5) + 9 * 10.0 - 2.0
    c17 = 7 * (2.5 + 1.5) + 7 * 10.0 - 2.0 - 1.0 + (1.0 + 1.5 + 2.5)
    return c18 - c17


def pcog_b03_092():
    nt = 300
    codons = nt // 3
    aa = codons - 1
    peptide_bonds = aa - 1
    return 2.0 * peptide_bonds


def pcog_b03_099():
    tc, hdl = 260.0, 38.0
    return tc - hdl


def pcog_b03_100():
    total_protein, gamma_pct = 9.2, 0.350
    return total_protein * gamma_pct



