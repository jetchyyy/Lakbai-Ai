"""Answer checks for mock board slice b03-pchem-b (Pharmaceutical Chemistry)."""


def pchem_b03_051():
    rho, sigma, k0 = 1.20, 0.78, 0.15
    return k0 * (10 ** (rho * sigma))


def pchem_b03_058():
    pct_wv, mw_salt, bases_per_mol = 0.5, 694.8, 2
    g_per_l = pct_wv * 10.0
    return bases_per_mol * (g_per_l / mw_salt)


def pchem_b03_063():
    dose_mcg_kg_min, weight_kg, mw = 50.0, 70.0, 331.8
    return (dose_mcg_kg_min * weight_kg) / mw


def pchem_b03_071():
    dose_per_m2, bsa, mw_cisplatin, aw_pt = 100.0, 1.70, 300.05, 195.08
    return dose_per_m2 * bsa * (aw_pt / mw_cisplatin)


def pchem_b03_075():
    dose_tdf_mg, mw_tdf, mw_tenofovir = 300.0, 635.5, 287.2
    return dose_tdf_mg * (mw_tenofovir / mw_tdf)


def pchem_b03_082():
    iu_per_week, weeks, iu_per_mcg, mw = 50000.0, 8, 40.0, 384.6
    return (iu_per_week * weeks / iu_per_mcg) / mw


def pchem_b03_086():
    dose_glip, mw_glip = 10.0, 445.5
    dose_glim, mw_glim = 4.0, 490.6
    return (dose_glip / mw_glip) / (dose_glim / mw_glim)


def pchem_b03_092():
    m_sample, m_agcl, mw_agcl, mw_kcl = 0.4000, 0.7166, 143.32, 74.55
    m_kcl = (m_agcl / mw_agcl) * mw_kcl
    return (m_kcl / m_sample) * 100.0


def pchem_b03_097():
    e_ref, e_half = 414.0, 133.0
    return (e_ref - e_half) / 59.16


