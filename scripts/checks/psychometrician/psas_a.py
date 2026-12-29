import math


def psas_040():
    items, current, target = 20, 0.70, 0.90
    factor = target * (1 - current) / (current * (1 - target))
    return math.ceil(items * factor)


def psas_070():
    score, sd, reliability, z = 112, 15, 0.91, 1.96
    return score - z * sd * math.sqrt(1 - reliability)


def psas_085():
    mean, sd, raw = 40, 8, 30
    return 100 + 15 * (raw - mean) / sd


def psas_101():
    sensitivity, specificity, n, base_rate = 0.90, 0.90, 1000, 0.02
    true_pos = n * base_rate * sensitivity
    false_pos = n * (1 - base_rate) * (1 - specificity)
    return 100 * true_pos / (true_pos + false_pos)


def psas_165():
    mx, sx, r, my, sy, x = 50, 10, 0.60, 80, 5, 65
    return my + r * sy / sx * (x - mx)


def psas_200():
    n, both_pass, both_fail, only_first, only_second = 100, 75, 10, 10, 5
    observed = (both_pass + both_fail) / n
    first = (both_pass + only_first) / n
    second = (both_pass + only_second) / n
    chance = first * second + (1 - first) * (1 - second)
    return (observed - chance) / (1 - chance)
