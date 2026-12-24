"""Answer checks for MPEC mock board 3. Values come from the stems; rules from pec-rules.md."""


def mpec_b03_001():
    return (100 - 60) / 1.25


def mpec_b03_006():
    return (90 - 24 - 20) / 1.25


def mpec_b03_009():
    return 60 * 0.80 * 0.82


def mpec_b03_011():
    return 40 * 50 / 0.20


def mpec_b03_018():
    return 14 // 2


def mpec_b03_020():
    return 30 // 6 + 1


def mpec_b03_022():
    return -(-12 // 3) - 1


def mpec_b03_033():
    return (18 + 25) / (30 + 50)


def mpec_b03_046():
    load = 3000 + (4050 - 3000) / 0.35
    return load / 24
