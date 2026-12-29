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
