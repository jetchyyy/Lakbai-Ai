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


def numa_135():
    return 1600 * (1 - 0.25)


def numa_136():
    return 12000 * 0.05 * 3


def numa_137():
    return 45000 * 0.08


def numa_138():
    return 500 * (1 + 0.30)


def numa_139():
    return 200 - 6 * 18


def numa_140():
    return 120 * 1.5 * 4


def numa_141():
    return (3600 / (20000 * 3)) * 100


def numa_142():
    return 4500 / (15000 * 0.06)


def numa_143():
    return 1200 / (0.04 * 2)


def numa_144():
    return 16000 + 0.05 * (130000 - 50000)


def numa_145():
    return 8000 * 0.85 * 0.90


def numa_146():
    cost = 50 * 60
    return ((4200 - cost) / cost) * 100


def numa_147():
    return 3400 / (1 - 0.15)


def numa_148():
    return 25000 * (1 + 0.08 * (9 / 12))


def numa_149():
    return 11200 / 1.12


def numa_150():
    return ((1500 - 1200) / 1500) * 100


def numa_151():
    return (18000 / 450000) * 100


def numa_152():
    return ((3200 - 2560) / 3200) * 100


def numa_153():
    return (2400 * 1.10) / 4


def numa_154():
    return 40000 * (1 - 0.10)


def numa_155():
    return 10000 * (1.20 ** 2)


def numa_156():
    return 400 / (45 - 25)


def numa_157():
    return (1350 - 150) / 12


def numa_158():
    return 250 * 56 + 350


def numa_159():
    return (4000 + 12 * 1900) - 24000


def numa_160():
    return 30 * 30 - 3 * 260


def numa_161():
    return 40 * 100 + (48 - 40) * 150


def numa_162():
    sale = 2000 * 1.40 * 0.75
    return ((sale - 2000) / 2000) * 100


def numa_163():
    return (2900 - 0.04 * 50000) / (0.07 - 0.04)


def numa_164():
    return 50 * (200 * 0.25) - 30 * (200 * 0.10)


def numa_165():
    comm_needed = 22000 - 12000
    tier1_comm = 100000 * 0.04
    return 100000 + (comm_needed - tier1_comm) / 0.06


def numa_166():
    cost = 1380 / 1.15
    return cost * 1.25


def numa_167():
    return 8 * 2


def numa_168():
    after_first = 5000 * (1 - 0.20)
    return ((after_first - 3400) / after_first) * 100


def numa_169():
    cost = 45 * 200
    target_rev = cost * 1.20
    return target_rev / (45 - 5)


def numa_170():
    gross_fee = 27000 / (1 - 0.10)
    return gross_fee + 1500


def numa_171():
    store_a = 10000 * (1 - 0.25)
    store_b = 10000 * (1 - 0.15) * (1 - 0.10)
    return store_b - store_a


def numa_172():
    y1_interest = 40000 * 0.09
    remaining = 40000 - (13600 - y1_interest)
    return remaining * 0.09


def numa_173():
    rem_profit = 62000 - 12000
    ana_share = 20000 / (20000 + 30000 + 50000)
    return 12000 + rem_profit * ana_share


def numa_174():
    return 60 * 3.5


def numa_175():
    return 270 / 3


def numa_176():
    return (1080 / 6) / 60


def numa_177():
    return 120 / 15


def numa_178():
    return 60 * 0.25


def numa_179():
    return 24 * 15


def numa_180():
    return 1 / (1 / 10 + 1 / 15)


def numa_181():
    return 420 / (55 + 65)


def numa_182():
    return 180 / (18 + 22)


def numa_183():
    return 72 * (40 / 60)


def numa_184():
    return 1 / (1 / 6 - 1 / 12)


def numa_185():
    salt = 20 * 0.30 + 30 * 0.10
    return (salt / (20 + 30)) * 100


def numa_186():
    return 1 / (1 / 4 - 1 / 12)


def numa_187():
    down = 45 / 3
    up = 45 / 5
    return (down + up) / 2


def numa_188():
    down = 60 / 3
    up = 60 / 6
    return (down - up) / 2


def numa_189():
    return (6 / 8 + 4 / 4) * 60


def numa_190():
    head_start = 60 * 1
    return head_start / (80 - 60)


def numa_191():
    water = 30 * (1 - 0.20)
    final_vol = water / (1 - 0.40)
    return final_vol - 30


def numa_192():
    return 1 / (1 / 6 + 1 / 12 + 1 / 12)


def numa_193():
    total_dist = 24 * 2
    total_time = 24 / 12 + 24 / 24
    return total_dist / total_time


def numa_194():
    # 300(30 - x) + 450x = 350*30
    return (350 * 30 - 300 * 30) / (450 - 300)


def numa_195():
    return (150 / 6) * 3.6


def numa_196():
    rem = 1 - 1 / 4
    combined = 1 / 4 + 1 / 12
    return rem / combined


def numa_197():
    total_dist = 150 + 180
    total_time = 150 / 50 + 180 / 60
    return total_dist / total_time


def numa_198():
    salt = 50 * 0.12
    final_vol = salt / 0.20
    return 50 - final_vol


def numa_199():
    return (360 / 15) * (60 + 20)


def numa_200():
    done_2h = 2 * (1 / 8 + 1 / 12 - 1 / 24)
    rem = 1 - done_2h
    return rem / (1 / 8 + 1 / 12)


def numa_201():
    rem_dist = 320 - 50 * 1
    return 1 + rem_dist / (50 + 40)


def numa_202():
    water = 20 * 0.90 + 20 * 0.70
    final_vol = water / (1 - 0.50)
    return final_vol - (20 + 20)


def numa_203():
    speed = (200 + 400) / 30
    return (200 + 160) / speed


def numa_204():
    pair_sum = 1 / 12 + 1 / 15 + 1 / 20
    return 1 / (pair_sum / 2)


def numa_205():
    # 36/(v-3) + 36/(v+3) = 5 -> 5v^2 - 72v - 45 = 0
    return next(v for v in range(4, 100) if abs(36 / (v - 3) + 36 / (v + 3) - 5) < 1e-9)


def numa_206():
    total_time = 20 / 20 + 0.5 + 20 / 8
    return 40 / total_time


def numa_207():
    rem = 8 * 15 - 8 * 5 - 5 * 2
    return 5 + 2 + rem / 10


def numa_208():
    return 60 * (0.40 - 0.25) / (1 - 0.25)


def numa_209():
    combined = 360 / 4
    return (combined + 10) / 2


def numa_210():
    return next(q for q in range(1, 50) if abs(1 / q + 1 / (q + 6) - 1 / 4) < 1e-9)


def numa_211():
    drive_time = 3 - 0.5
    return drive_time / (1 / 40 + 1 / 60)
