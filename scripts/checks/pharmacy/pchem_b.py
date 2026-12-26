"""Answer checks for practice bank part pchem-b (PCHEM: organic/medicinal chemistry and qualitative analysis)."""
import math


def pchem_093():
    alpha = 3.60
    length_dm = 2.0
    conc_g_per_ml = 4.0 / 100.0
    return alpha / (length_dm * conc_g_per_ml)


def pchem_096():
    alpha_obs = 49.5
    alpha_pure = 66.0
    ee_pct = (alpha_obs / alpha_pure) * 100.0
    return (100.0 - ee_pct) / 2.0


def pchem_099():
    pka = 4.4
    ph = 2.4
    fi = 1.0 / (1.0 + 10.0 ** (pka - ph))
    return (1.0 - fi) * 100.0


def pchem_103():
    total_mg = 50.0
    oct_mg = 40.0
    aq_mg = total_mg - oct_mg
    vol_oct = 50.0
    vol_aq = 50.0
    p = (oct_mg / vol_oct) / (aq_mg / vol_aq)
    return math.log10(p)


def pchem_107():
    dose_mg = 20.0
    bioavail = 0.60
    mw_prodrug = 492.5
    mw_active = 348.4
    return dose_mg * bioavail * (mw_active / mw_prodrug)


def pchem_111():
    pka = 9.0
    ph = 7.4
    fi = 1.0 / (1.0 + 10.0 ** (ph - pka))
    return fi * 100.0


def pchem_114():
    pka = 7.9
    ph = 6.5
    fu = 1.0 / (1.0 + 10.0 ** (pka - ph))
    return fu * 100.0


def pchem_117():
    dose_tartrate = 100.0
    mw_succinate = 652.8
    mw_tartrate = 684.8
    return dose_tartrate * (mw_succinate / mw_tartrate)


def pchem_121():
    pka = 7.4
    ph1, ph2 = 5.4, 8.4
    ratio1 = 10.0 ** (ph1 - pka)
    ratio2 = 10.0 ** (ph2 - pka)
    return ratio2 / ratio1


def pchem_125():
    vol_ml = 50.0
    base_mg = (1.0 / 10000.0) * vol_ml * 1000.0
    mw_bitartrate = 333.3
    mw_base = 183.2
    return base_mg * (mw_bitartrate / mw_base)


def pchem_129():
    pka = 4.8
    n_acid = 25.0 * 0.100
    n_base = 20.0 * 0.100
    return pka + math.log10(n_base / (n_acid - n_base))


def pchem_132():
    dose_mg = 500.0
    frac = 0.40
    mw_proc_hcl = 271.8
    mw_napa = 277.4
    return dose_mg * frac * (mw_napa / mw_proc_hcl)


def pchem_135():
    mmol = 0.150
    mw_propranolol_hcl = 295.8
    return mmol * mw_propranolol_hcl


def pchem_139():
    pka = 5.7
    ph = 7.7
    fi = 1.0 / (1.0 + 10.0 ** (pka - ph))
    return fi * 100.0


def pchem_143():
    mass_mg = 1490.0
    mw = 372.5
    return mass_mg / mw


def pchem_148():
    mw_pt = 195.08
    mw_cisplatin = 300.05
    return (mw_pt / mw_cisplatin) * 100.0


def pchem_152():
    dose_mg = 300.0
    frac = 0.75
    mw_inh = 137.14
    mw_ac_inh = 179.18
    return dose_mg * frac * (mw_ac_inh / mw_inh)


def pchem_156():
    k = 0.042
    return -math.log(0.90) / k


def pchem_159():
    dose_mg = 1000.0
    frac = 0.54
    mw_val = 360.8
    mw_acy = 225.2
    return dose_mg * frac * (mw_acy / mw_val)


def pchem_163():
    mw_t4_na = 798.85
    aw_i = 126.90
    return (4.0 * aw_i / mw_t4_na) * 100.0


def pchem_167():
    absorbance = 0.621
    a_1pct = 207.0
    path_cm = 1.0
    dil_factor = 20.0
    c_pct_wv = absorbance / (a_1pct * path_cm)
    c_ug_per_ml = c_pct_wv * 10000.0
    return c_ug_per_ml * dil_factor


def pchem_171():
    vol_ml = 28.40
    molarity = 0.0500
    mw_asc = 176.12
    return vol_ml * molarity * mw_asc


def pchem_174():
    vol_ml = 50.0
    iodine_mg_per_ml = 300.0
    mw_iohexol = 821.14
    aw_i = 126.90
    total_i_g = (vol_ml * iodine_mg_per_ml) / 1000.0
    i_fraction = (3.0 * aw_i) / mw_iohexol
    return total_i_g / i_fraction


def pchem_177():
    pka = 3.0
    ph = 6.0
    fi = 1.0 / (1.0 + 10.0 ** (pka - ph))
    return (1.0 - fi) * 100.0


def pchem_180():
    base_mg = 100.0
    mw_succ = 484.5
    mw_base = 362.5
    return base_mg * (mw_succ / mw_base)


def pchem_183():
    vol_std_ml = 2.00
    conc_ug_per_ml = 10.0
    sample_g = 2.00
    return (vol_std_ml * conc_ug_per_ml) / sample_g


def pchem_186():
    w_empty = 24.5120
    w_before = 26.5120
    w_after = 26.4320
    sample_g = w_before - w_empty
    loss_g = w_before - w_after
    return (loss_g / sample_g) * 100.0


def pchem_189():
    w_crucible = 18.2400
    sample_g = 1.5000
    w_final = 18.2445
    residue_g = w_final - w_crucible
    return (residue_g / sample_g) * 100.0


def pchem_192():
    spot_a_cm = 7.8
    solvent_cm = 12.0
    return spot_a_cm / solvent_cm


def pchem_195():
    absorbance = 0.320
    slope = 0.080
    vol_ml = 25.0
    sample_g = 0.500
    conc_ug_per_ml = absorbance / slope
    total_fe_ug = conc_ug_per_ml * vol_ml
    return total_fe_ug / sample_g


def pchem_198():
    vol_hcl_ml = 0.50
    normality = 0.020
    ew_cl = 35.45
    sample_g = 1.00
    cl_mg = vol_hcl_ml * normality * ew_cl
    cl_ug = cl_mg * 1000.0
    return cl_ug / sample_g


def pchem_200():
    vol_ag_ml = 25.00
    m_ag = 0.1000
    vol_kscn_ml = 5.00
    m_kscn = 0.1000
    sample_g = 0.1500
    mw_nacl = 58.44
    mmol_cl = vol_ag_ml * m_ag - vol_kscn_ml * m_kscn
    mass_nacl_g = (mmol_cl * mw_nacl) / 1000.0
    return (mass_nacl_g / sample_g) * 100.0
