"""Answer checks for Civil mock board 2, CMST second half."""
import math


def cmst_b02_039():  # platoon length behind a slow truck
    q1, u1, k2, u2, t = 1600, 80, 75, 20, 6 / 60
    wave = (k2 * u2 - q1) / (k2 - q1 / u1)
    return (u2 - wave) * t


def cmst_b02_040():  # apparent specific gravity
    dry, water = 4850, 3080
    return dry / (dry - water)


def cmst_b02_042():  # pusher-scraper production
    n, load, cycle, push, minutes = 8, 20, 9.0, 1.5, 50
    return min(n / cycle, 1 / push) * load * minutes


def cmst_b02_043():  # prismoidal pit volume
    b, l, h, z = 8, 12, 3, 1
    area = lambda d: (b + 2 * z * d) * (l + 2 * z * d)
    return h / 6 * (area(0) + 4 * area(h / 2) + area(h))


def cmst_b02_046():  # design-lane ESAL
    daily = 4000 * 0.12 * 0.50 * 0.90 * (0.15 + 1.20)
    return sum(daily * 365 * 1.04 ** year for year in range(10))


def cmst_b02_048():  # plank shrinkage
    width, final, fsp, total = 200, 14, 30, 7.5 / 100
    return width * total / fsp * (fsp - final)


def cmst_b02_049():  # TCPI to the revised ceiling
    bac, done, spent, ceiling = 20, 0.40, 10, 21
    return bac * (1 - done) / (ceiling - spent)


def cmst_b02_052():  # plaster cement bags
    net = 2 * (24 * 3 - 9)
    dry = net * 0.016 * 1.30 * 1.05
    return math.ceil(dry / (1 + 3) / 0.035)


def cmst_b02_053():  # fall clearance
    anchor, lanyard, absorber, ring, stretch, margin = 2.4, 1.8, 1.1, 1.5, 0.3, 0.6
    lowest_ring = anchor - lanyard - absorber - stretch
    return -(lowest_ring - ring - margin)


def cmst_b02_054():  # parking spaces
    return math.ceil(180 * 45 / 60 / 0.85)


def cmst_b02_057():  # paver speed
    area_per_hour = 150 / 2.35 / 0.050
    return area_per_hour / 3.5 / 50


def cmst_b02_059():  # voltage drop percent
    loop_resistance = 5.61 / 1000 * (2 * 30)
    return 24 * loop_resistance / 230 * 100


def cmst_b02_061():  # noise dose
    return sum(spent / limit for spent, limit in ((3, 8), (1, 4), (0.5, 2))) * 100


def cmst_b02_062():  # berth occupancy
    need = 240 * (9000 / 250 + 4)
    hours = 350 * 24
    berths = math.ceil(need / (0.65 * hours))
    return need / (berths * hours) * 100


def cmst_b02_064():  # cement content with fly ash
    share = 0.25
    binder = 170 / 0.45 / ((1 - share) + 0.40 * share)
    return binder * (1 - share)


def cmst_b02_065():  # peak money tied up
    costs = [2, 3, 4, 1]
    balance, worst = 0, 0
    for month, cost in enumerate(costs):
        balance -= cost
        worst = min(worst, balance)
        if month:
            balance += costs[month - 1] * 1.20 * (1 - 0.10)
    return -worst


def cmst_b02_066():  # roofing sheets
    def pieces(run, size, lap):
        n = 1
        while size + (n - 1) * (size - lap) < run - 1e-9:
            n += 1
        return n
    return 2 * pieces(9.0, 0.90, 0.10) * pieces(4.7, 2.44, 0.20)


def cmst_b02_071():  # traction-limited grade
    return (0.45 * 0.65 - 0.05) * 100
