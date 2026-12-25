"""Steam, water and moist air for the mechanical answer checks. Standard library only.

    from props import steam, saturated, air, pump_work, IDEAL_AIR
    steam(P=4000, T=400)      -> State with P kPa, T C, v m3/kg, h and u kJ/kg, s kJ/kg-K, x (None outside the dome)
    steam(P=10, s=6.7690)     -> any two of P, T, h, s, x, with P or T among them
    saturated(P=100)          -> (liquid State, vapor State); also saturated(T=100)
    air(T=30, rh=0.6)         -> moist air: any one of rh, wb, dp, w with the dry bulb T; P defaults to 101.325 kPa

Water and steam follow the IAPWS-IF97 equations (regions 1, 2 and 4): 0 to 350 C and superheated steam to 800 C,
to 16.5 MPa. Near the critical point (region 3) it raises. Moist air uses the ideal-gas relations with
W = 0.622 pv/(P - pv) and h = 1.006 T + W (2501 + 1.86 T), and the adiabatic-saturation wet bulb.
Tested against the IAPWS verification values in scripts/tests/test_props.py.
"""
from math import log, sqrt
from typing import NamedTuple, Optional

R = 0.461526  # kJ/kg-K
P_MAX = 16529.2  # kPa, saturation at 623.15 K

# (I, J, n)
_G1 = [
    (0, -2, 0.14632971213167), (0, -1, -0.84548187169114), (0, 0, -3.756360367204), (0, 1, 3.3855169168385), (0, 2,
    -0.95791963387872), (0, 3, 0.15772038513228), (0, 4, -0.016616417199501), (0, 5, 0.00081214629983568), (1, -9,
    0.00028319080123804), (1, -7, -0.00060706301565874), (1, -1, -0.018990068218419), (1, 0, -0.032529748770505), (1,
    1, -0.021841717175414), (1, 3, -5.283835796993e-05), (2, -3, -0.00047184321073267), (2, 0, -0.00030001780793026),
    (2, 1, 4.7661393906987e-05), (2, 3, -4.4141845330846e-06), (2, 17, -7.2694996297594e-16), (3, -4,
    -3.1679644845054e-05), (3, 0, -2.8270797985312e-06), (3, 6, -8.5205128120103e-10), (4, -5, -2.2425281908e-06), (4,
    -2, -6.5171222895601e-07), (4, 10, -1.4341729937924e-13), (5, -8, -4.0516996860117e-07), (8, -11,
    -1.2734301741641e-09), (8, -6, -1.7424871230634e-10), (21, -29, -6.8762131295531e-19), (23, -31,
    1.4478307828521e-20), (29, -38, 2.6335781662795e-23), (30, -39, -1.1947622640071e-23), (31, -40,
    1.8228094581404e-24), (32, -41, -9.3537087292458e-26)
]
# (J, n)
_G2_IDEAL = [
    (0, -9.6927686500217), (1, 10.086655968018), (-5, -0.005608791128302), (-4, 0.071452738081455), (-3,
    -0.40710498223928), (-2, 1.4240819171444), (-1, -4.383951131945), (2, -0.28408632460772), (3, 0.021268463753307)
]
_G2 = [
    (1, 0, -0.0017731742473213), (1, 1, -0.017834862292358), (1, 2, -0.045996013696365), (1, 3, -0.057581259083432),
    (1, 6, -0.05032527872793), (2, 1, -3.3032641670203e-05), (2, 2, -0.00018948987516315), (2, 4,
    -0.0039392777243355), (2, 7, -0.043797295650573), (2, 36, -2.6674547914087e-05), (3, 0, 2.0481737692309e-08), (3,
    1, 4.3870667284435e-07), (3, 3, -3.227767723857e-05), (3, 6, -0.0015033924542148), (3, 35, -0.040668253562649),
    (4, 1, -7.8847309559367e-10), (4, 2, 1.2790717852285e-08), (4, 3, 4.8225372718507e-07), (5, 7,
    2.2922076337661e-06), (6, 3, -1.6714766451061e-11), (6, 16, -0.0021171472321355), (6, 35, -23.895741934104), (7,
    0, -5.905956432427e-18), (7, 11, -1.2621808899101e-06), (7, 25, -0.038946842435739), (8, 8, 1.1256211360459e-11),
    (8, 36, -8.2311340897998), (9, 13, 1.9809712802088e-08), (10, 4, 1.0406965210174e-19), (10, 10,
    -1.0234747095929e-13), (10, 14, -1.0018179379511e-09), (16, 29, -8.0882908646985e-11), (16, 50, 0.10693031879409),
    (18, 57, -0.33662250574171), (20, 20, 8.9185845355421e-25), (20, 35, 3.0629316876232e-13), (20, 48,
    -4.2002467698208e-06), (21, 21, -5.9056029685639e-26), (22, 53, 3.7826947613457e-06), (23, 39,
    -1.2768608934681e-15), (24, 26, 7.3087610595061e-29), (24, 40, 5.5414715350778e-17), (24, 58, -9.436970724121e-07)
]
_N4 = [0.11670521452767e4, -0.72421316703206e6, -0.17073846940092e2, 0.12020824702470e5, -0.32325550322333e7,
       0.14915108613530e2, -0.48232657361591e4, 0.40511340542057e6, -0.23855557567849, 0.65017534844798e3]


class State(NamedTuple):
    P: float
    T: float
    v: float
    h: float
    s: float
    x: Optional[float] = None

    @property
    def u(self):
        return self.h - self.P * self.v


def sat_p(T):
    """Saturation pressure in kPa at T in C."""
    t = T + 273.15
    if not 273.14 <= t <= 623.16:
        raise ValueError('saturation needs 0 to 350 C')
    n = _N4
    v = t + n[8] / (t - n[9])
    a, b, c = v * v + n[0] * v + n[1], n[2] * v * v + n[3] * v + n[4], n[5] * v * v + n[6] * v + n[7]
    return 1000 * (2 * c / (-b + sqrt(b * b - 4 * a * c))) ** 4


def sat_t(P):
    """Saturation temperature in C at P in kPa."""
    if not 0.6 <= P <= P_MAX:
        raise ValueError('saturation needs 0.62 to 16529 kPa')
    n = _N4
    b = (P / 1000) ** 0.25
    e, f, g = b * b + n[2] * b + n[5], n[0] * b * b + n[3] * b + n[6], n[1] * b * b + n[4] * b + n[7]
    d = 2 * g / (-f - sqrt(f * f - 4 * e * g))
    return (n[9] + d - sqrt((n[9] + d) ** 2 - 4 * (n[8] + n[9] * d))) / 2 - 273.15


def _liquid(P, T):
    t, p = T + 273.15, P / 1000
    pi, tau = p / 16.53, 1386 / t
    a, b = 7.1 - pi, tau - 1.222
    g = sum(n * a ** i * b ** j for i, j, n in _G1)
    gp = -sum(n * i * a ** (i - 1) * b ** j for i, j, n in _G1 if i)
    gt = sum(n * a ** i * j * b ** (j - 1) for i, j, n in _G1 if j)
    return State(P, T, pi * gp * R * t / P, tau * gt * R * t, R * (tau * gt - g))


def _vapor(P, T):
    t, p = T + 273.15, P / 1000
    tau = 540 / t
    b = tau - 0.5
    g = log(p) + sum(n * tau ** j for j, n in _G2_IDEAL) + sum(n * p ** i * b ** j for i, j, n in _G2)
    gp = 1 / p + sum(n * i * p ** (i - 1) * b ** j for i, j, n in _G2)
    gt = sum(n * j * tau ** (j - 1) for j, n in _G2_IDEAL) + sum(n * p ** i * j * b ** (j - 1) for i, j, n in _G2 if j)
    return State(P, T, p * gp * R * t / P, tau * gt * R * t, R * (tau * gt - g))


def saturated(P=None, T=None):
    """(saturated liquid, saturated vapor) at P in kPa or T in C."""
    if (P is None) == (T is None):
        raise ValueError('give P or T')
    P, T = (P, sat_t(P)) if T is None else (sat_p(T), T)
    return _liquid(P, T)._replace(x=0.0), _vapor(P, T)._replace(x=1.0)


def _mix(f, g, x):
    return State(f.P, f.T, *[a + x * (b - a) for a, b in zip(f[2:5], g[2:5])], x)


def _edge(T):
    """Pressure in kPa where region 2 ends, 350 to 590 C."""
    t = T + 273.15
    return 1000 * (0.34805185628969e3 - 0.11671859879975e1 * t + 0.10192970039326e-2 * t * t)


def _single(P, T):
    """Liquid or vapor away from the dome."""
    if T <= 350:
        return _liquid(P, T) if P > sat_p(T) else _vapor(P, T)
    if T <= 590 and P > _edge(T) or P > 100000 or T > 800:
        raise ValueError('outside the range of props.py (near the critical point)')
    return _vapor(P, T)


def _solve(f, lo, hi):
    a = f(lo)
    if a * f(hi) > 0:
        raise ValueError('no state with these values in range')
    for _ in range(200):
        m = (lo + hi) / 2
        if a * f(m) > 0:
            lo = m
        else:
            hi = m
    return (lo + hi) / 2


def steam(P=None, T=None, h=None, s=None, x=None):
    """State from two properties, P (kPa) or T (C) among them. h in kJ/kg, s in kJ/kg-K, x from 0 to 1."""
    if sum(v is not None for v in (P, T, h, s, x)) != 2 or (P is None and T is None):
        raise ValueError('give exactly two properties, P or T among them')
    if P is not None and T is not None:
        return _single(P, T)
    if x is not None:
        if not 0 <= x <= 1:
            raise ValueError('quality must be 0 to 1')
        return _mix(*saturated(P=P, T=T), x)
    k, want = (3, h) if h is not None else (4, s)
    if P is None and T > 350:
        top = min(_edge(T), 100000) if T <= 590 else 100000
        return _vapor(_solve(lambda q: _vapor(q, T)[k] - want, 0.01, top), T)
    f, g = saturated(P=P, T=T)
    if f[k] <= want <= g[k]:
        return _mix(f, g, (want - f[k]) / (g[k] - f[k]))
    if P is not None:
        lo, hi = (0.01, f.T - 1e-6) if want < f[k] else (g.T + 1e-6, 800)
        if want > g[k] and P > P_MAX:
            raise ValueError('outside the range of props.py')
        return _single(P, _solve(lambda t: (_liquid if want < f[k] else _vapor)(P, t)[k] - want, lo, hi))
    if want < f[k]:
        raise ValueError('compressed liquid: give P')
    return _vapor(_solve(lambda p: _vapor(p, T)[k] - want, 0.01, g.P - 1e-9), T)


def pump_work(P1, P2, v=None):
    """Ideal pump work in kJ/kg between two pressures in kPa; v defaults to saturated liquid at P1."""
    return (saturated(P=P1)[0].v if v is None else v) * (P2 - P1)


IDEAL_AIR = dict(cp=1.005, cv=0.718, R=0.287, k=1.4)


class Air(NamedTuple):
    T: float      # dry bulb, C
    w: float      # kg water per kg dry air
    rh: float     # 0 to 1
    h: float      # kJ per kg dry air
    v: float      # m3 per kg dry air
    wb: float     # wet bulb, C
    dp: float     # dew point, C


def _w(pv, P):
    return 0.622 * pv / (P - pv)


def _w_from_wb(T, wb, P):
    ws = _w(sat_p(wb), P)
    return ((2501 - 2.326 * wb) * ws - 1.006 * (T - wb)) / (2501 + 1.86 * T - 4.186 * wb)


def air(T, rh=None, wb=None, dp=None, w=None, P=101.325):
    """Moist air at dry bulb T (0 to about 90 C) from one more property."""
    if sum(v is not None for v in (rh, wb, dp, w)) != 1:
        raise ValueError('give one of rh, wb, dp, w')
    if rh is not None:
        w = _w(rh * sat_p(T), P)
    elif dp is not None:
        w = _w(sat_p(dp), P)
    elif wb is not None:
        if wb > T:
            raise ValueError('wet bulb above dry bulb')
        w = _w_from_wb(T, wb, P)
    if w <= 0:
        raise ValueError('no water vapor left at this state')
    pv = w * P / (0.622 + w)
    ratio = pv / sat_p(T)
    if ratio > 1 + 1e-9:
        raise ValueError('more water than saturated air can hold')
    wet = wb if wb is not None else _solve(lambda t: _w_from_wb(T, t, P) - w, 0.0, T) if _w_from_wb(T, 0.0, P) < w and ratio < 1 else T if ratio >= 1 - 1e-9 else float('nan')
    dew = dp if dp is not None else sat_t(pv) if pv >= 0.6113 else float('nan')
    return Air(T, w, ratio, 1.006 * T + w * (2501 + 1.86 * T), 0.287042 * (T + 273.15) * (1 + 1.6078 * w) / P, wet, dew)
