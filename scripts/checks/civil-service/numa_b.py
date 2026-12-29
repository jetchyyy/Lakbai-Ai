"""Answer checks for numa-b (Philippine Civil Service Exam)."""


def numa_131():
    original = 2500
    after_first = original * (1 - 0.20)
    return after_first * (1 - 0.10)


def numa_132():
    t_a, t_b = 6, 4
    return 1 / (1 / t_a + 1 / t_b)


def numa_133():
    vol, c_init, c_target = 40, 0.15, 0.10
    salt = vol * c_init
    final_vol = salt / c_target
    return final_vol - vol


def numa_134():
    n_a, avg_a = 10, 70
    n_b, avg_b = 30, 90
    return (n_a * avg_a + n_b * avg_b) / (n_a + n_b)
