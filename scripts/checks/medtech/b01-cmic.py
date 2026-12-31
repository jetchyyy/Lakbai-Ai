"""Answer checks for mock board 1 CMIC (Clinical Microscopy)."""


def cmic_b01_019():
    count, dil, vol_ul, ejac_ml = 48, 20, 0.02, 3.2
    conc_per_ml = (count * dil / vol_ul) * 1000
    return conc_per_ml * ejac_ml


def cmic_b01_036():
    v, u_osm, p_osm = 2.5, 140, 280
    c_osm = (u_osm * v) / p_osm
    return v - c_osm


def cmic_b01_046():
    csf_igg, ser_igg, csf_alb, ser_alb = 12, 1000, 20, 4000
    return (csf_igg / ser_igg) / (csf_alb / ser_alb)
