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
