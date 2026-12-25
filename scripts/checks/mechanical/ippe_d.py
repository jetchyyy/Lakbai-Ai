"""Answer checks for mechanical-bank/ippe-d (refrigeration and air conditioning)."""
from math import log, sqrt, pi
from props import sat_p, sat_t, air

TR = 3.516  # kW

def ippe_253():
    return (392.7-256.4)/(426.5-392.7)
def ippe_254():
    return 50*TR/(1437.4-341.6)
def ippe_255():
    effect, work = 401.5-256.4, 423.7-401.5
    return 70*work/effect
def ippe_256():
    mass = 35/(401.2-249.7)
    return mass*0.0653*3600/0.80
def ippe_257():
    work = (426.5-392.7)/0.75
    return (392.7-256.4)/work
def ippe_258():
    work = 100*TR/(1450.3-390.5)*(1697.8-1450.3)
    return 100*TR + work
def ippe_259():
    before, after = 392.7-256.4, 392.7-(256.4-1.5*8)
    return (after/before-1)*100
def ippe_260():
    liquid_out = 256.4 - 0.85*((-10+15)-(-10))
    return 392.7-liquid_out
def ippe_261():
    cop = (1437.4-341.6)/(1703.7-1437.4)
    carnot = (273.15-20)/(30-(-20))
    return cop/carnot*100
def ippe_262():
    return 4.715/4.2*20
def ippe_263():
    return (36000/3.2)/3412
def ippe_264():
    p1, p2 = 190.0, 1166.5
    return p1*sqrt(p2/p1)
def ippe_265():
    return 100*(341.6-223.2)/(1467.0-223.2)
def ippe_266():
    return 100*(256.4-173.6)/(386.6-173.6)
def ippe_267():
    a, m = 0.75, 2000
    heat = m*(3.35*a+0.84)*(25+2) + m*335*a + m*(1.26*a+0.84)*(15-2)
    return heat/(20*3600)
def ippe_268():
    resistance = sum([1/8, 0.10/0.035, 0.20/1.0, 1/20])
    return 150/resistance*(32+18)/1000
def ippe_269():
    flow = 240*6/(24*3600)
    return flow*1.2*(92-8)

def ippe_270():
    q = 4.187*(28-0) + 335 + 2.1*(0-(-8))
    return 1.15*(10*1000)*q/(24*3600)/TR
def ippe_271():
    per_hour = 2000/24
    return per_hour*(1.0*(80-32)+144)/12000
def ippe_272():
    q = 100.0
    w1 = q/3.0
    w2 = (q+w1)/3.5
    return q/(w1+w2)
def ippe_273():
    warm = (401.5-256.4)/0.0584
    cold = (392.7-256.4)/0.0996
    return (warm-cold)/warm*100
def ippe_274():
    cop = (406.9-243.1)/(427.5-406.9)
    return TR/cop
def ippe_275():
    return 112/sum([160, 2])
def ippe_276():
    Tg, T0, TL = 120+273.15, 32+273.15, 5+273.15
    heat = 1.0
    work = heat*(Tg-T0)/Tg
    return work*TL/(T0-TL)/heat
def ippe_277():
    T1, T3, r = 270.0, 310.0, 3.5
    T2, T4 = T1*r**(0.4/1.4), T3/r**(0.4/1.4)
    return (T1-T4)/((T2-T1)-(T3-T4))
def ippe_278():
    return 0.50*(426.5-256.4)/(4.187*5)
def ippe_279():
    ratio = (1166.5/190.0)**(1/1.1)
    return (1 - 0.05*(ratio-1))*100

def ippe_288():
    pv = 3.568*50/100
    return 622*pv/(101.325-pv)
def ippe_289():
    pv = 4.247*40/100
    return 14 + (15-14)*(pv-1.599)/(1.706-1.599)
def ippe_290():
    dry, vapor = 1.005*32, 2501+1.86*32
    return dry + 0.0180*vapor
def ippe_291():
    v = 0.287*(35+273.15)/(101.325-3.0)
    return 5.0/v
def ippe_292():
    mo, mr = 2.0/0.897, 6.0/0.854
    return 24 + mo*(34-24)/(mo+mr)
def ippe_293():
    return 4.0*3600*(0.0150-0.0085)
def ippe_294():
    enter = 3.0*80.0
    leave = 3.0*36.0 + 3.0*(0.0185-0.0090)*50.4
    return (enter-leave)/TR
def ippe_295():
    contact = 1-0.15
    return 30 - contact*(30-10)
def ippe_296():
    air_left = 1.0
    for bank in range(6//2):
        air_left *= 0.30
    return air_left
def ippe_297():
    P, ps = 101.325, 2.986
    pv = ps/2
    return 100*pv*(P-ps)/(ps*(P-pv))
def ippe_298():
    depression = 34-24
    return 24 + (1-0.85)*depression
def ippe_299():
    return 3600*2.5*1.022*(38-26)/2430
def ippe_300():
    def h(t, w):
        return 1.006*t + w*(2501+1.86*t)
    target = h(20, 0.005) + 0.006*2676
    dry_air_only = h(0, 0.011)
    per_degree = h(1, 0.011) - dry_air_only
    return (target-dry_air_only)/per_degree

def ippe_301():
    def h(t, w):
        return 1.006*t + w*(2501+1.86*t)
    target = h(25, 0.012)
    dry_air_only = h(0, 0.006)
    per_degree = h(1, 0.006) - dry_air_only
    return (target-dry_air_only)/per_degree

def ippe_302():
    lb_per_h = 8000*60*0.075
    return lb_per_h*(32.0-22.5)/12000
def ippe_305():
    pv = 101.325*0.0100/(0.622+0.0100)
    return pv/2.645*100
