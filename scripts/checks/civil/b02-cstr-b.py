"""Answer checks for Civil mock board 2, CSTR second half."""
from math import atan, ceil, cos, exp, pi, sin, sqrt


def _solve(f, lo, hi):  # bisection on a sign change
    rising = f(hi) > f(lo)
    for _ in range(100):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if (f(mid) < 0) == rising else (lo, mid)
    return lo


def cstr_b02_039():
    As = 5*pi*25**2/4
    a = As*415/(0.85*28*300)
    return 0.9*As*415*(480-a/2)/1e6


def cstr_b02_040():
    ds = 1/(1-9000/(0.75*48000))
    return 60 + ds*110


def cstr_b02_041():
    M = 18*12**2/8
    return M/900*1000 - 180


def cstr_b02_042():
    Ab = pi*20**2/4
    tension = (60-24)*10*400
    block = min(0.6*400*2*(80-1.5*24)*10 + tension, 0.6*248*2*80*10 + tension)
    return min(0.9*248*1700, 0.75*400*(170-48)*10, 0.75*372*Ab*4, 0.75*block)/1000


def cstr_b02_043():
    return _solve(lambda lb: 345*9*(2.5*32+lb) - 520e3, 0, 500)


def cstr_b02_044():
    spacing, shift = 6.0, 2.0/2 - 0.2
    return 800*spacing/(spacing-shift)


def cstr_b02_045():
    ats = 32e6/0.75/(2*0.85*270*470*275)
    return ats*2*(270+470)*275/415


def cstr_b02_046():
    return _solve(lambda x: 2.7-(2.2*x+3.4*(1-x)), 0, 1)*100


def cstr_b02_047():
    T = 4*pi*28**2/4*415
    def C(a):  # outer block minus the hollow core
        return 0.85*28*(400*a - 240*max(0, a-80))
    a = _solve(lambda a: C(a)-T, 1, 500)
    M = 0.85*28*400*a*(530-a/2) - 0.85*28*240*(a-80)*(530-80-(a-80)/2)
    return 0.9*M/1e6


def cstr_b02_048():
    ys = [-100, -100, 0, 0, 100, 100]
    return 150*120*100/sum(y*y for y in ys)


def cstr_b02_049():
    sag = 200 + (0+160)/2
    return 8*1400*(sag/1000)/10**2


def cstr_b02_050():
    top, bot = 4*pi*16**2, 4*pi*10**2
    q = 0.85*28
    forces = [(q*350*600, 300), (top*(415-q), 70), (bot*(415-q), 530)]
    return sum(f*y for f, y in forces)/sum(f for f, _ in forces)


def cstr_b02_051():
    rx2, ry2 = 67.3e6/4740, 2.29e6/4740
    return _solve(lambda s: ry2 + (15.6+s/2)**2 - rx2, 0, 1000)


def cstr_b02_052():
    Mu = (48*2.5*1.25 + 40*2.5)*1e6
    Rn = 0.012*415*(1-0.012*415/(1.7*28))
    return _solve(lambda d: 0.9*Rn*(d/2)*d*d - Mu, 100, 1500)


def cstr_b02_053():
    As = 8*pi*25**2/4
    Ac = 160000-As
    strain = 1600e3/(Ac + 9*As)  # stress in concrete
    return 9*strain


def cstr_b02_054():
    hole = 24
    straight = 240 - 2*hole
    zig = 240 - 3*hole + 40**2/(4*60) + 40**2/(4*100)
    return min(straight, zig)*10


def cstr_b02_055():
    need = lambda db: max(0.7*0.24*415*db/sqrt(28), 8*db, 150)
    return max(db for db in (16, 20, 25, 28) if need(db) <= 340)


def cstr_b02_056():
    A, S = 300*600, 300*600**2/6
    def bottom(P):
        M = (12*8**2/8 + P*8/4)*1e6
        return -1100e3/A - 1100e3*170/S + M/S
    return _solve(lambda P: bottom(P)-0.62*sqrt(40), 0, 1000)


def cstr_b02_057():
    Mu = 260*2.4*((3.0-0.5)/2)**2/2*1e6
    def m(As):
        a = As*415/(0.85*21*2400)
        return 0.9*As*415*(430-a/2)
    return max(_solve(lambda As: m(As)-Mu, 100, 20000), 0.0018*2400*500)


def cstr_b02_058():
    t = atan(1/3)
    Mn, Mt = 2.4*cos(t)*4**2/8*1e6, 2.4*sin(t)*4**2/8*1e6
    return Mn*100/(100*200**3/12) + Mt*50/(200*100**3/12)


def cstr_b02_060():
    A1 = 450**2
    bearing = min(0.65*0.85*41*A1, 0.65*0.85*21*A1*2)
    return max((5000e3-bearing)/(0.65*415), 0.005*A1)


def cstr_b02_061():
    Pu = 1.2*45 + 1.6*70
    return min(d for d in (16, 20, 25, 28, 32, 36, 40) if 0.75*0.75*400*pi*d*d/4/1000 >= Pu)


def cstr_b02_062():
    top = lambda e: -1500e3/(300*600) + 1500e3*e/(300*600**2/6)
    return _solve(lambda e: top(e)-0.5*sqrt(32), 0, 400)


def cstr_b02_063():
    def cap(L):
        slender = 0.8*L*1000/50
        return 0.9*0.877*pi**2*200000/slender**2*7600/1000
    return _solve(lambda L: 700-cap(L), 6, 15)


def cstr_b02_064():
    c = 520*3/7
    a = 0.85*c
    area = 600*75 + 300*(a-75)
    return 0.85*28*area/415


def cstr_b02_065():
    L = 2*(800*0.5+1600*4.5)/2400
    w = 2400/L
    M = lambda x: w*x*x/2 - 800*(x-0.5)
    x = _solve(lambda x: w*x-800, 0.5, 4.5)
    return abs(M(x))


def cstr_b02_066():
    return ceil(620/(0.30*1.13*1.0*176*2))


def cstr_b02_067():
    Vc = 0.17*(1+900000/(14*350*500))*sqrt(28)*350*440
    Vs = 300000/0.75 - Vc
    return 2*pi*10**2/4*275*440/Vs


def cstr_b02_069():
    return (180 + 90*0.6)/1400*1000


def cstr_b02_070():
    far = 1800*exp(-0.2)
    return (1800+far)/2*1000*30000/(1400*195000)


def cstr_b02_071():
    half = (200*20+12*300)/2
    y = half/200
    pieces = [(200*y, y/2), (200*(20-y), (20-y)/2), (12*300, 20-y+150)]
    return sum(a*d for a, d in pieces)


def cstr_b02_072():
    As = 6*pi*32**2/4
    c = _solve(lambda c: 0.85*21*0.85*c*250 - As*600*(400-c)/c, 1, 399)
    return As*600*(400-c)/c*(400-0.85*c/2)/1e6
