"""Answer checks for Civil mock board 3, CSTR second half."""
from math import atan, pi, sin, sqrt, tan


def _solve(f, lo, hi):  # bisection on a sign change
    rising = f(hi) > f(lo)
    for _ in range(100):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if (f(mid) < 0) == rising else (lo, mid)
    return lo


def cstr_b03_039():
    b = 80 + 2*(3*70)*tan(pi/6)
    return 0.9*248*b*10/1000


def cstr_b03_040():
    w, L, et = 60, 8, 0.024
    neg, pos = w*L**2/12, w*L**2/24
    return pos + min(1000*et, 20)/100*neg


def cstr_b03_041():
    return _solve(lambda ey: 6*0.15/2.4 + 6*ey/3.0 - 1, 0, 1)


def cstr_b03_042():
    p, x = 5, 5
    la = sqrt(6/1000*195000/p)
    return 1400 - p*x - 2*p*max(0, la-x)


def cstr_b03_043():
    Mp = 0.9*345*1.2e6/1e6
    a, b = 3, 5
    # virtual work, unit deflection under the load
    return Mp*(1/a + (1/a+1/b) + 1/b)


def cstr_b03_044():
    ld = 415*25/(1.7*sqrt(21))
    return (ld-150)*240/1.3/1000


def cstr_b03_045():
    section = 500/2 + 600
    def share(x):
        return min(1, max(0, (x-section+200)/400))
    return 500*(3*share(1950)+2*share(750))


def cstr_b03_046():
    def Mn(As):
        T = As*415
        a = (T - 0.85*21*500*70)/(0.85*21*300)
        return 0.85*21*500*70*(500-35) + 0.85*21*300*a*(500-a/2)
    return _solve(lambda As: 0.9*Mn(As) - 580e6, 2000, 4500)


def cstr_b03_047():
    y = 0.9*248*300*12
    first = 0.75*400*(300-2*24)*12
    second = 0.75*400*(300-4*24)*12*6/4
    return min(y, first, second)/1000


def cstr_b03_049():
    Mu = 150*((1.6-0.2)/2)**2/2*1e6
    he = sqrt(Mu*6/(0.6*0.42*sqrt(21)*1000))
    return he+50


def cstr_b03_050():
    slender = 1200/8
    assert slender > 1.37*sqrt(5*200000/248)
    Cv = 1.51*5*200000/(slender**2*248)
    return 0.9*0.6*248*1240*8*Cv/1000


def cstr_b03_051():
    rho = 990/(300*500)
    fps = min(1100+70+35/(100*rho), 1100+420)
    a = 990*fps/(0.85*35*300)
    return 0.9*990*fps*(500-a/2)/1e6


def cstr_b03_052():
    As = 2*pi*25**2/4
    Mn = 0.9*As*415*(500-As*415/(0.85*28*300)/2)/1e6
    x = _solve(lambda x: 40*x*(8-x)/2 - Mn, 0, 4)
    return x - max(500, 12*25)/1000


def cstr_b03_053():
    arm = 2.6/2 - (0.15+0.25)/2
    return 220*2.6*arm**2/2


def cstr_b03_054():
    be = min(2*20+16, (300-121)/2)
    tens = 0.75*400*2*20*be
    shear = 0.75*0.6*400*2*20*(80+120/2)
    bearing = 0.75*1.8*248*120*20
    gross = 0.9*248*300*20
    return min(tens, shear, bearing, gross)/1000

def cstr_b03_055():
    As, Fy, C = 9480, 345, 2000e3
    a = C/(0.85*28*2000)
    Cs = (As*Fy-C)/2
    y = Cs/(190*Fy)
    return 0.9*(C*(100-a/2) + As*Fy*450/2 - 2*Cs*y/2)/1e6


def cstr_b03_056():
    root = sqrt(21)*300*450
    Vs = min(2*pi*25**2/4*275*sin(pi/4), 0.25*root)
    return 0.75*(0.17*root+Vs)/1000


def cstr_b03_057():
    M2 = max(25, 1800*(15+0.03*400)/1000)
    return M2/(1-1800/(0.75*6000))


def cstr_b03_058():
    net = 300*300 - 8000
    def stress(N):
        return 1250e3/(net + 6*99*N) - N*99*1300*0.8/net
    return next(N for N in range(1, 40) if stress(N) <= 2.0)

def cstr_b03_060():
    w, Ag = 150, 1500
    need = 0.9*345*Ag
    def ok(l):
        U = 1.0 if l >= 2*w else 0.87 if l >= 1.5*w else 0.75
        return 2*920*l >= need and 0.75*450*U*Ag >= need
    return next(l for l in range(w, 1000) if ok(l))


def cstr_b03_061():
    fc = 90e3/(150*200)
    fb = (1-(fc/7.5)**2)*10*(1-fc/9.0)
    return 8*fb*(150*200**2/6)/1e6/4**2


def cstr_b03_062():
    d = 450
    bo = 2*(300+d/2) + 900 + d
    v = min(0.33, 0.17*(1+2/3), 0.083*(2+30*d/bo))
    return 0.75*v*sqrt(28)*bo*d/1000


def cstr_b03_063():
    t, fc = [31.0, 25.5, 29.0], 28
    low = fc-3.5
    return max(3*fc-t[1]-t[2], 3*fc-t[2]-low, low)


def cstr_b03_064():
    Av = 2*pi*10**2/4
    def cap(s):
        return 0.75*(0.17*sqrt(28)*300*500 + Av*275*500/s)/1000
    return min(cap(100)/(3-0.5), cap(200)/(3-1.2))


def cstr_b03_065():
    A = 300*700
    f = 1200e3/A
    tau = 1.5*(420e3-1200e3*0.08)/A
    return sqrt((f/2)**2+tau**2) - f/2


def cstr_b03_066():
    piles = [(-1, .6), (-1, -.6), (0, -.6), (1, .6), (1, -.6)]
    yb = sum(y for _, y in piles)/5
    I = sum((y-yb)**2 for _, y in piles)
    return max(2000/5 + 2000*(0-yb)*(y-yb)/I for _, y in piles)


def cstr_b03_067():
    def cap(As):
        return 0.9*As*415*(540-As*415/(0.85*28*300)/2)/1e6
    pos, neg = cap(3*pi*25**2/4), cap(2*pi*20**2/4)
    RA = 8.5*(6-8.5/2)/6  # per unit load
    return min(neg/(2.5**2/2), pos/(RA**2/2))


def cstr_b03_068():
    r = 40
    fa = 200e3/(2*pi*r)
    ft = 8e6/r/(2*pi*r)
    return sqrt(fa**2+ft**2)/(0.75*0.6*482*0.707)


def cstr_b03_069():
    r = sqrt(200000/345)
    Mp, My = 345*1.5e6, 0.7*345*1.36e6
    return 0.9*(Mp - (Mp-My)*(11.5-0.38*r)/(r-0.38*r))/1e6


def cstr_b03_070():
    Vu = 2*250/1.0*1000
    Vs = Vu/0.75
    assert Vs <= 0.66*sqrt(28)*500*440
    return 4*pi*10**2/4*415*440/Vs

def cstr_b03_071():
    need = 9.81*6*20/2 + 1.0*200  # kN per m of height
    wire = pi*5**2/4*1000/1000
    return 1000*wire/need


def cstr_b03_072():
    lam = (18-6)/9
    return (2.0/lam-1)/50*300*540


def cstr_b03_074():
    F = pi*28**2/4*415
    return 1.5*F*sin(atan(1/6))/275


def cstr_b03_075():
    need = 450e6/(0.9*248) - 1.4e6
    return need/(2*16*(400/2+16/2))
