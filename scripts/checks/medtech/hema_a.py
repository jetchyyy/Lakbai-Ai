"""Answer checks for practice bank part hema-a (Hematology)."""


def hema_014():
    tp, fn, fp, tn = 76, 19, 14, 91
    return tp / (tp + fn) * 100


def hema_015():
    tp, fn, fp, tn = 42, 8, 15, 135
    return tn / (tn + fp) * 100


def hema_016():
    tp, fp, fn, tn = 64, 16, 11, 109
    return tp / (tp + fp) * 100


def hema_017():
    tp, fp, fn, tn = 52, 18, 6, 114
    return tn / (tn + fn) * 100


def hema_018():
    tp, fp, fn, tn = 81, 9, 15, 95
    return (tp + tn) / (tp + fp + fn + tn) * 100


def hema_035():
    cells, dil, area, depth = 128, 20, 4, 0.1
    return (cells * dil) / (area * depth)


def hema_036():
    cells, dil, area, depth = 420, 200, 0.2, 0.1
    return (cells * dil) / (area * depth) / 1e6


def hema_037():
    cells, dil, area, depth = 245, 100, 1, 0.1
    return (cells * dil) / (area * depth) / 1e3


def hema_040():
    retics_a, rbcs_b, ratio = 18, 90, 9
    return retics_a / (rbcs_b * ratio) * 100

