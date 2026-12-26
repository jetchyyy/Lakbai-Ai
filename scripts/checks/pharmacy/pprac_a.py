"""Answer checks for practice bank part pprac-a (Practice of Pharmacy)."""


def pprac_005():
    return 1 * (24 / 8) * 7


def pprac_006():
    conc = 250 / 5
    dose_ml = 375 / conc
    return dose_ml * (24 / 6) * 7


def pprac_007():
    total_drops = 1 * 2 * 2 * 30
    return total_drops / 20


def pprac_008():
    total_mg = 40 * 3 + 30 * 3 + 20 * 3 + 10 * 3 + 5 * 2
    return total_mg / 10


def pprac_009():
    return 15 * 3 * 10


def pprac_013():
    total_units = 2 * 3 * 100
    return total_units / 24


def pprac_014():
    max_daily_puffs = 2 * 2 + 2 * 2
    return 120 / max_daily_puffs


def pprac_016():
    return 28 * 18.50 * (1 - 0.20)


def pprac_018():
    total_mg = 15 * (24 / 4) * 3
    return total_mg / 10


def pprac_019():
    dose_mg = 1.5 * 60
    return (dose_mg / 30) * 2 * 14


def pprac_021():
    conc = 250 / 5
    dose_ml = 500 / conc
    return dose_ml * 2 * 10


def pprac_022():
    used_drops = 4 * 2 * 7
    used_ml = used_drops / 20
    return 5 - used_ml


def pprac_024():
    total_cream_g = 2 * 3 * 14
    return total_cream_g * 0.01 * 1000


def pprac_025():
    return 60 - (60 * 0.03 + 60 * 0.05)


def pprac_026():
    tabs = (24 * 15) / 60
    tab_mass_g = (tabs * 200) / 1000
    total_mass_g = (24 * 300) / 1000
    return total_mass_g - tab_mass_g


def pprac_027():
    lwq = (6 * 100) / 5
    total_mix = lwq + 840
    return (15 / lwq) * total_mix


def pprac_031():
    zno_g = 14 * 0.300
    displaced = zno_g / 4.0
    return 14 * 2.0 - displaced


def pprac_034():
    return (2.5 * 120) / 10


def pprac_035():
    parts_h = 2.5 - 1.0
    parts_l = 5.0 - 2.5
    return 240 * (parts_h / (parts_h + parts_l))


def pprac_036():
    return 48 / 0.40


def pprac_039():
    return 750 / (150 + 15)


def pprac_040():
    return (40 / 2) + (60 / 4)


def pprac_041():
    return 45 * 1.25


def pprac_042():
    drug_g = 30 * 0.01
    nacl_eq = drug_g * 0.23
    total_nacl = 30 * 0.009
    return (total_nacl - nacl_eq) * 1000


def pprac_043():
    drug_g = 30 * 0.01
    return drug_g * 0.23 * 111.1


def pprac_046():
    return 450 - 120


def pprac_048():
    return 250 / (1 - 0.15)


def pprac_055():
    daily_mg = 18 * 45
    dose_mg = daily_mg / 2
    return dose_mg / (250 / 5)


def pprac_056():
    rx_daily = 2 * 500 * 4
    otc_daily = 2 * 325 * 3
    return (rx_daily + otc_daily) - 4000


def pprac_057():
    return 110 * 2 * 2


def pprac_060():
    return (3 * 30 / 108) * 100


def pprac_061():
    return ((140 - 72) * 52.4 / (72 * 1.8)) * 0.85


def pprac_063():
    return (8 / 150) * 300


def pprac_064():
    return (6 / (6 + 12)) * 450


def pprac_067():
    from math import sqrt
    bsa = sqrt((120 * 25) / 3600)
    return 60 * bsa


def pprac_073():
    return (1000 * 15) / (8 * 60)


def pprac_074():
    hourly_mg = (5 * 70 * 60) / 1000
    conc = 400 / 250
    return hourly_mg / conc


def pprac_075():
    from math import sqrt
    return sqrt((2 * 3600 * 250) / 20)


def pprac_076():
    return (15 * 4) + 30


def pprac_077():
    return (12_000_000 * 0.75) / (800 * 0.15)


def pprac_079():
    return (12 * 2) + (8 * 1)


def pprac_081():
    dextrose = (50_000 / 180) * 1
    nacl = (4_500 / 58.5) * 2
    return dextrose + nacl


def pprac_082():
    return (15 / 25_000) * 1000


def pprac_085():
    avg_inv = (1_800_000 + 2_200_000) / 2
    return 16_000_000 / avg_inv


def pprac_087():
    conc = 25_000 / 250
    return 1200 / conc
