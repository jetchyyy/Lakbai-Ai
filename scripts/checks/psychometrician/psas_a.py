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


def psas_036():
    return math.sqrt(0.64 * 0.81)


def psas_037():
    essential, panel = 9, 12
    return (essential - panel / 2) / (panel / 2)


def psas_038():
    k, sum_pq, var = 25, 4.5, 18
    return k / (k - 1) * (1 - sum_pq / var)


def psas_039():
    k, mean, var = 30, 21, 30
    return k / (k - 1) * (1 - mean * (k - mean) / (k * var))


def psas_041():
    k, item_var, total_var = 10, 8, 32
    return k / (k - 1) * (1 - item_var / total_var)


def psas_042():
    half = 0.60
    return 2 * half / (1 + half)


def psas_043():
    r, n = 0.90, 30 / 60
    return n * r / (1 + (n - 1) * r)


def psas_044():
    return min(10 * math.sqrt(1 - 0.84), 15 * math.sqrt(1 - 0.96))


def psas_045():
    cvr, panel = 0.50, 16
    return panel / 2 + cvr * panel / 2


def psas_046():
    now, goal = 0.60, 0.80
    return goal * (1 - now) / (now * (1 - goal))


def psas_055():
    true_var, error_var = 36, 9
    return true_var / (true_var + error_var)


def psas_056():
    sd, sem = 12, 3.6
    return 1 - (sem / sd) ** 2


def psas_057():
    sd, sem = 15, 3
    return 1 - (sem / sd) ** 2


def psas_060():
    items, now, goal = 80, 0.95, 0.90
    return math.ceil(items * goal * (1 - now) / (now * (1 - goal)))


def psas_062():
    r, n = 0.50, 3
    return n * r / (1 + (n - 1) * r)


def psas_066():
    return 50 + 10 * (39 - 30) / 6


def psas_067():
    return 80 + 10 * (38 - 50) / 10


def psas_068():
    return 50 + 95 / 2


def psas_069():
    return 500 * (1 - 0.68) / 2


def psas_071():
    return 2 * 2.58 * 15 * math.sqrt(1 - 0.96)


def psas_072():
    return 10 * math.sqrt(2 - 0.91 - 0.84)


def psas_073():
    return 1.96 * math.sqrt(3 ** 2 + 4 ** 2)


def psas_074():
    return 8 * math.sqrt(1 - 0.75)


def psas_075():
    return 0.50 * math.sqrt(1 - 0.60 ** 2)


def psas_076():
    return round(5 + 2 * 0.90)


def psas_077():
    return 5.5 + 2 * (65 - 50) / 10


def psas_078():
    return 50 + 21.06 * 1


def psas_079():
    return 100 + 15 * (630 - 500) / 100


def psas_080():
    return 24 + 6 * (130 - 100) / 15


def psas_081():
    below, tied, total = 42, 6, 60
    return 100 * (below + tied / 2) / total


def psas_082():
    return 100 + 0.80 * (130 - 100)


def psas_083():
    return 10 / 8 * 100


def psas_084():
    return (68 - 50) / ((65 - 50) / 10)


def psas_088():
    return 42 + 1 * 7


def psas_089():
    return 50 + 10 * (0.30 * 1.00 + 0.70 * -0.50)


def psas_092():
    z = (66 - 50) / 8
    share_above = {2: 0.025}[z]
    return 2000 * share_above * 0.60


def psas_093():
    return 50 + 10 * ((66 - 60) / 4 + (45 - 50) / 10) / 2


def psas_094():
    return 2 * 1.96 * 10 * (math.sqrt(1 - 0.75) - math.sqrt(1 - 0.91))


def psas_095():
    return 57 - (-0.50) * 6


def psas_096():
    r1, r2, r12 = 0.90, 0.80, 0.60
    return ((r1 + r2) / 2 - r12) / (1 - r12)


def psas_097():
    return 10 + 3 * (31 - 23) / 4


def psas_098():
    return 45 / (45 + 5)


def psas_099():
    return 200 * (1 - 0.85)


def psas_102():
    return 100 * (36 + 39) / (36 + 9 + 16 + 39)


def psas_103():
    return 100 * 42 / 60 - 50


def psas_105():
    scores = [(50, 45, 33), (72, 38, 41), (48, 55, 44), (66, 52, 27), (58, 40, 30)]
    return sum(r >= 50 and lang >= 40 and n >= 30 for r, lang, n in scores)


def psas_106():
    return 100 + 0.70 * (60 - 100)


def psas_108():
    n, base, sens, spec = 1000, 0.10, 0.80, 0.90
    true_neg = n * (1 - base) * spec
    false_neg = n * base * (1 - sens)
    return 100 * true_neg / (true_neg + false_neg)


def psas_109():
    def ppv(base):
        hit, false = base * 0.80, (1 - base) * 0.20
        return 100 * hit / (hit + false)
    return ppv(0.50) - ppv(0.10)


def psas_112():
    return 12 / math.sqrt(3 ** 2 + 3 ** 2)


def psas_114():
    errors = {40: (30, 4), 50: (14, 10), 60: (5, 25), 70: (2, 45)}
    return min(errors, key=lambda c: 5 * errors[c][0] + errors[c][1])


def psas_116():
    return 30 / 0.75 / 0.20


def psas_158():
    times = sorted([12, 15, 15, 18, 20, 40])
    return (times[2] + times[3]) / 2


def psas_159():
    x = [4, 6, 8, 10, 12]
    mean = sum(x) / len(x)
    return sum((v - mean) ** 2 for v in x) / (len(x) - 1)


def psas_160():
    return 6.5 / 10


def psas_161():
    return 100 * (1 - 0.70 ** 2)


def psas_162():
    return 0.42 / math.sqrt(0.70 * 0.90)


def psas_163():
    b = 0.50 * 8 / 4
    return 70 - b * 20


def psas_164():
    return 0.80 * 6 / 12


def psas_166():
    return 1.5 * 4 / 10


def psas_167():
    return 0.40 * 2.00


def psas_168():
    n, d2 = 5, 4
    return 1 - 6 * d2 / (n * (n ** 2 - 1))


def psas_169():
    return 45 / 60


def psas_170():
    return 21 / 25 - 9 / 25


def psas_171():
    return math.sqrt(0.5 * 0.5) * 0.40


def psas_172():
    return (1 + 1 / 5) / 2


def psas_173():
    return (54 - 48) / 12


def psas_174():
    return 60 * 50 / 200


def psas_175():
    observed, expected = [40, 20], 60 / 2
    return sum((o - expected) ** 2 / expected for o in observed)


def psas_176():
    return 18 + 22 - 2


def psas_177():
    return 40 - 12 / (4 - 1)


def psas_180():
    hires, years, validity, sdy, z, cost = 10, 2, 0.40, 100000, 1.0, 100000
    return hires * years * validity * sdy * z - cost


def psas_181():
    return 30 / 60


def psas_183():
    return (40 * 70 + 10 * 85) / 50


def psas_184():
    return (0.90 - 0.50) / (1 - 0.50)


def psas_185():
    return 15 / math.sqrt(225)


def psas_191():
    return (120 / 2) / (540 / 27)


def psas_193():
    return 1 - (1 - 0.05) ** 3


def psas_194():
    return sum(e > 1 for e in [4.1, 2.3, 1.2, 0.9, 0.6])


def psas_195():
    return 0.60 ** 2 + 0.50 ** 2
