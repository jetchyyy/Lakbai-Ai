"""Answer checks for Civil Service ANLY-B (Data Interpretation) items."""


def anly_123():
    rpt = 90000 + 130000 + 100000 + 160000
    biz = 200000 + 210000 + 200000 + 260000
    fees = 60000 + 60000 + 50000 + 80000
    total = rpt + biz + fees
    return (rpt / total) * 100


def anly_124():
    print_q1, print_q4 = 50, 70
    digital_q1, digital_q4 = 20, 45
    print_pct = ((print_q4 - print_q1) / print_q1) * 100
    digital_pct = ((digital_q4 - digital_q1) / digital_q1) * 100
    return digital_pct - print_pct


def anly_145():
    return 420 + 310 + 380 + 240


def anly_146():
    return (0.35 - 0.10) * 40000


def anly_147():
    return ((100 - 40) / 40) * 100


def anly_148():
    return (400 + 450 + 500 + 550) / 4


def anly_151():
    return 0.30 * 2400


def anly_152():
    return (120 + 130 + 125 + 140 + 145) / 5


def anly_153():
    return (2400 / 16000) * 100


def anly_154():
    return 18 / (0.40 - 0.25)


def anly_155():
    online_pct = ((75 - 25) / 25) * 100
    walkin_pct = ((80 - 50) / 50) * 100
    return online_pct - walkin_pct


def anly_157():
    return 40 * 800 + 10 * 2500 + 30 * 500


def anly_158():
    total = 400 + 600 + 200
    hired = 120 + 180 + 60
    waitlisted = 80 + 120 + 40
    return ((total - hired - waitlisted) / total) * 100


def anly_159():
    return 25 + 0.10 * 50


def anly_160():
    return (40 + 80) - (30 + 45)


def anly_161():
    return ((250 - 150) / 250) * 100


def anly_163():
    return (20 + 25 + 30) + (10 + 10 + 10)


def anly_164():
    return (0.35 - 0.25) * 5000000


def anly_185():
    return (60 + 80 + 50) + (15 + 20 + 15)


def anly_186():
    return 0.25 * 800


def anly_187():
    return (260 + 250 + 230 + 220) / 4


def anly_188():
    total = 40 + 50 + 50 + 60
    return (60 / total) * 100


def anly_189():
    return ((500000 - 400000) / 400000) * 100


def anly_192():
    return 0.30 * 80 + 0.30 * 90 + 0.40 * 77.5


def anly_193():
    y23 = 30 + 50
    y25 = 40 + 60
    return ((y25 - y23) / y23) * 100


def anly_194():
    nets = [60 - 40, 55 - 45, 70 - 45, 80 - 50]
    return max(nets) - min(nets)


def anly_195():
    return (0.30 + 0.25) * 180


def anly_196():
    return (40 * 2 + 40 * 5 + 20 * 7) / (40 + 40 + 20)


def anly_197():
    return ((1000 - 800) / 800) * 100


def anly_199():
    return 25 + 40 + 35 + 45 + 20


def anly_200():
    return 0.35 * 8000000


def anly_201():
    filings = (60 + 70 + 80 + 70) / 4
    resolutions = (50 + 55 + 60 + 55) / 4
    return filings - resolutions


def anly_202():
    total = 300 + 400 + 300
    non_voters = 0.20 * 400
    return ((total - non_voters) / total) * 100


def anly_203():
    return ((180 - 120) / 120) * 100


def anly_204():
    return 120000 * (30 / 20)


def anly_223():
    return 4500 + 5200 + 4800 + 5500


def anly_224():
    return 0.30 * 200000


def anly_225():
    y23 = 120 + 80
    y25 = 180 + 120
    return ((y25 - y23) / y23) * 100


def anly_227():
    return ((1600 + 800) / (10000 + 6000)) * 100


def anly_228():
    return 450000 * (30 / 15)


def anly_229():
    return (35 + 45 + 55 + 45) / 4


def anly_230():
    bike_pct = ((50 - 20) / 20) * 100
    bus_pct = ((100 - 80) / 80) * 100
    return bike_pct - bus_pct


def anly_231():
    return (25 * 20000 + 15 * 30000 + 10 * 35000) / (25 + 15 + 10)


def anly_232():
    return 0.20 * 25


def anly_234():
    return ((150 - 60) / 150) * 100


def anly_235():
    return 1.20 * 400000 + 1.10 * 200000


def anly_236():
    return 0.30 * 360


def anly_238():
    return 300 * 250 + 200 * 150 + 250 * 200


def anly_239():
    return (150 + 200 + 250 + 300) / 4


def anly_240():
    return 180000 / 0.30
