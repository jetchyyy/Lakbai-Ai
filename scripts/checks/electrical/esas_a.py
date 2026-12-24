"""Answer checks for esas-a."""
from math import *


def esas_001():
    return 63.55*(250*8*3600)/(2*96485)/1000


def esas_002():
    grams = 10500e3 * 0.040 * 12e-6
    charge = grams / 107.87 * 96485
    return charge / (6.0 * 0.90) / 60


def esas_003():
    return (0.80 - -0.25) - 0.50*0.60


def esas_004():
    total = (24 - 12.4) / 8.0
    return total - 0.20


def esas_005():
    wh_from_battery = 1200*5.0/0.90
    return wh_from_battery/(48*0.60)


def esas_006():
    return 100*390/(950*1.95)


def esas_007():
    return (0.57*9.2)/(0.68*9.8)


def esas_008():
    voc = 49.5 + 49.5*0.0028*15
    return floor(600/voc)*voc


def esas_012():
    input_kw = 500/0.36
    kg_per_s = input_kw/45000
    return kg_per_s*3600/0.85


def esas_013():
    kmol = 250/16
    return kmol*44


def esas_014():
    rated = 1.44*1000/0.80
    return rated/35 - rated/180


def esas_017():
    return 900*9.81/1000 + 900*1.5/1000


def esas_018():
    net_force = (1600-1200)*9.81
    return net_force*1.6/0.75/1000


def esas_019():
    c, s = cos(pi/6), sin(pi/6)
    return 0.40*120*9.81/(c + 0.40*s)


def esas_020():
    a = 9.81*(sin(radians(25)) - 0.20*cos(radians(25)))
    return sqrt(2*a*4.0)


def esas_021():
    t = sqrt(2*18/9.81) - 1.0
    return (18 - 9.81*t*t/2)/t


def esas_022():
    vy = 24*sin(radians(50))
    return 20 - vy**2/(2*9.81)


def esas_023():
    heading = asin(1.5/3.9)
    return 90/(3.9*cos(heading))


def esas_024():
    v = 2.0*6.0/(2.0+0.50)
    before = 0.5*2.0*36
    after = 0.5*2.5*v*v
    return 100*(before-after)/before


def esas_025():
    m1, m2, u, e = 3.0, 1.0, 4.0, 0.60
    v1 = (m1*u - m2*e*u)/(m1+m2)
    return v1 + e*u


def esas_026():
    w = 2*pi*1500/60
    v = w*0.180
    return 0.25*v*v/0.180/1000


def esas_027():
    v = 54000/3600
    return degrees(atan2(v*v/75, 9.81))


def esas_028():
    alpha = (1200*pi/30)/8.0
    return 2.4*alpha


def esas_029():
    I = 200*0.40**2/2
    w1, w2 = 2*pi*100, 2*pi*50
    return (I*w1*w1/2 - I*w2*w2/2)/1000


def esas_030():
    belt_speed = pi*0.150*1750
    return belt_speed/(pi*0.350)


def esas_031():
    T = 1/5.0
    k_all = 4*pi*pi*12/T**2
    return k_all/4/1000


def esas_033():
    speed = sqrt(2.4e3/0.60)
    return 40/speed


def esas_034():
    mu = 8.0/9.81
    wavelength = 2*150
    return sqrt(12000/mu)/wavelength


def esas_035():
    waves_passed = 800/343
    return waves_passed*(343+25)


def esas_036():
    I1 = 1e-12*10**(62/10)
    I2 = 1e-12*10**(66/10)
    return 10*log10((I1+I2)/1e-12)


def esas_037():
    ratio = (2.0/16)**2
    return 85 + 10*log10(ratio)


def esas_038():
    return degrees(asin(1.46/1.48))


def esas_039():
    return 50*400/(400-50)


def esas_040():
    final = 6.0*(1 + 17e-6*(90-20))
    return (final-6.0)*1000


def esas_041():
    resistance = 0.150/1.4 + 0.050/0.040
    return 12*(40 - 24)/resistance


def esas_042():
    T = 0.002*9.81/cos(radians(18))
    return T*sin(radians(18))/5e4*1e6


def esas_043():
    f = 3.00e8/254e-9
    return 6.63e-34*f/1.60e-19


def esas_044():
    lam = log(2)/5.27
    return 100*exp(-lam*12.0)


def esas_045():
    W = 400*9.81
    return W*(12/2)/9.0/1000


def esas_046():
    elevation = atan2(9, 5)
    return 6.0/cos(elevation)


def esas_047():
    a = (90-20)/35
    t = sqrt(2*6.0/a)
    return a*t


def esas_048():
    a = (8-5)*9.81/13
    return 8*(9.81 - a)


def esas_049():
    return (14 + 6)/2*3


def esas_050():
    W = 120*(0.50 + 0.30)/2
    return sqrt(2*W/1.5)


def esas_051():
    r = 2.66e7
    v = sqrt(3.986e14/r)
    return 2*pi*r/v/3600


def esas_052():
    heat = 40*4.186*(70-22)
    return heat/(0.90*2.0)/60


def esas_053():
    a, b = 150*0.385, 200*4.186
    return 20 + a*(95-20)/(a+b)


def esas_054():
    moment = 15*9.81*2*cos(radians(65)) + 70*9.81*3*cos(radians(65))
    return moment/(4*sin(radians(65)))


def esas_058():
    decel = 6.0/0.15
    return 60*(decel + 9.81)/1000


def esas_059():
    V = sqrt(2*9.81*0.12)
    return (2.0+0.015)*V/0.015


def esas_060():
    v1 = sqrt(2*9.81*2.0)
    v2 = sqrt(2*9.81*1.28)
    return v2/v1


def esas_061():
    n0 = 1800/60
    decel = n0/45
    return n0*45 - 0.5*decel*45**2


def esas_062():
    k = 0.5
    return sqrt(2*9.81*1.2/(1+k))


def esas_064():
    output = 150*9.81*(8.0/20)
    return 100*output/900


def esas_065():
    area_ratio = 2.82e-8/1.72e-8
    return 100*area_ratio*2700/8900


def esas_066():
    area = pi*0.010**2/4
    return 8000*12/(area*200e9)*1000


def esas_067():
    peak = 11*2**0.5
    allowed = 16/2.5
    return peak/allowed


def esas_068():
    used_per_hour = 0.60/20000 + 0.40/(20000/2**2)
    return 1/used_per_hour


def esas_069():
    per_cycle = 150*0.012
    return per_cycle/(1/60)


def esas_075():
    kg = 2.4*23500
    return kg/1000


def esas_076():
    kwh = 400*(72-36)/1000*12*300
    return kwh*0.70/1000


def esas_081():
    sg = 0.88
    return sg*9.81*3.2


def esas_082():
    return 9810*65/1000


def esas_083():
    water = 9.81*40*28/1000
    shaft = water/0.72
    return shaft/0.90


def esas_084():
    centroid = 2.0 + 1.2/2
    force = 1000*9.81*centroid*0.80*1.2
    pressure_center = centroid + 1.2**2/(12*centroid)
    return force*(pressure_center - 2.0)/1000


def esas_085():
    v2 = 1.8*(100/50)**2
    return 500*(v2*v2 - 1.8*1.8)/1000


def esas_086():
    nu = 0.012/870
    return 1.2*0.025/nu


def esas_087():
    hf = 0.022*(300/0.15)*(2.5**2)/(2*9.81)
    return 9.81*44.2*hf/1000


def esas_088():
    buoy = 1000*9.81*0.0018
    return buoy - 0.45*9.81


def esas_089():
    p = 300/(pi*0.004**2)
    return p*pi*0.020**2/1000


def esas_090():
    A = pi*(0.020/2)**2
    return 1000*0.62*A*sqrt(2*9.81*2.5)


def esas_091():
    pressure = 1000*9.81*0.018
    return sqrt(2*pressure/1.20)


def esas_092():
    shaft = 3.5*420/0.65
    return shaft/0.85/1000


def esas_095():
    head_per_v2 = (1+8)/(2*9.81)
    return sqrt(6.0/head_per_v2)


def esas_096():
    A = pi*0.020**2/4
    return 0.90/1000/A
