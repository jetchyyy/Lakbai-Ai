"""Answer checks for b01-eeps-a."""
from math import sqrt, pi, log, log10, exp, sin, cos, tan, asin, acos, atan, atan2, radians, degrees, floor, ceil
import cmath

from netlist import par, polar, solve


def eeps_b01_001():
    # speed where the rotor frequency of machine 1 equals what machine 2 needs: f2 = 60 - N*6/120 = N*4/120
    return 60/((6+4)/120)


def eeps_b01_002():
    return 1/complex(0.1,0.5) + 1/0.8j + 0.15j + 0.25j


def eeps_b01_003():
    d=asin(1.0*0.5)
    S_r = polar(1,0)*((polar(1,degrees(d))-1)/0.5j).conjugate()
    return 0.6 - S_r.imag


def eeps_b01_004():
    v,i=solve([('V','a',0,20),('R','a','x',4),('R','x',0,10),('G',0,'x',0.2,'a','x')])
    return v['x']


def eeps_b01_005():
    out = 400e3*0.86*0.89
    return 400e3*2.50/out


def eeps_b01_006():
    ie_per_volt = 1/(25e-3/1.3e-3 + 270)
    return ie_per_volt*3300


def eeps_b01_007():
    def side(r): return 8*0.60*(4e-7*pi*50/(2*pi*r))
    return (side(0.020)-side(0.070))*1e6


def eeps_b01_008():
    const = 250*5.0 - 4.0**2*0.25
    inp = 250*40
    return (inp - const - (40-1.0)**2*0.25)/inp*100


def eeps_b01_009():
    def rk(v,dt,vs,r,T):
        n=20000; h=T/n
        for _ in range(n):
            k1=(vs-v)/(r*100e-6); k2=(vs-v-h*k1/2)/(r*100e-6); v+=h*k2
        return v
    return rk(rk(0,0,12,10e3,1.0),0,0,30e3,2.0)


def eeps_b01_010():
    x=4
    # place the load current at angle -phi and solve |4 + 7e^(-j phi)| = 10
    lo,hi=0.0,pi
    for _ in range(100):
        m=(lo+hi)/2
        if abs(4+7*cmath.exp(-1j*m))>10: lo=m
        else: hi=m
    return cos(lo)


def eeps_b01_011():
    k=1/(4*pi*8.854e-12)
    V=12e-9/(0.06/k+0.02/k)
    return V/0.02/1000


def eeps_b01_014():
    i,t,h=0.0,0.0,1e-9*100
    while i<0.040:
        i+=h*(100-20*i)/0.5; t+=h
    return t*1e6


def eeps_b01_015():
    E=lambda n: 0.5*2.5*(n*pi/30)**2
    return (E(1530)-E(1470))/1.2


def eeps_b01_016():
    a = 2*1.5+0.5
    b = 2*1.0+0.5
    return a-b


def eeps_b01_017():
    v,i=solve([('V','g',0,1+0j),('R','g','f',0.20j),('R','f','l',0.10j),('V','l',0,0+0j),('V','m',0,1+0j),('R','m','f',0.25j)]) if False else solve([('V','g',0,1+0j),('R','g','l',0.30j),('V','l',0,0+0j),('V','m',0,1+0j),('R','m','l',0.25j)])
    return abs(i[2]+0) if False else abs(i[1]+i[4])


def eeps_b01_019():
    w=1/sqrt(20e-3*0.5e-6)
    v,i=solve([('I',0,'a',4e-3+0j),('R','a',0,5000),('R','a',0,1j*w*20e-3),('R','a',0,-1j/(w*0.5e-6))])
    return abs(i[3])*1000


def eeps_b01_020():
    target = 1500/3**2
    return target*5**2/(3/5)


def eeps_b01_021():
    kn = 500/5
    return (kn*3.80 - 400)/400*100


def eeps_b01_022():
    cost=lambda a: 200*a+0.5*a*a+300*(600-a)+0.25*(600-a)**2
    return cost(300)-min(cost(k/30) for k in range(0,18001))


def eeps_b01_023():
    a=polar(1,120)
    Ib=5.0; Ic=-5.0
    return abs((a*Ib+a*a*Ic)/3)


def eeps_b01_024():
    s = polar(100, degrees(acos(0.8))) + 50
    return abs(s)


def eeps_b01_025():
    w=2*pi*60
    z2=-1j/(w*100e-12); z3=300.0; z4=1/(1/318.0+1j*w*0.5e-6)
    zx=z2*z3/z4   # balance: zx/z2 = z3/z4
    return zx.real/abs(zx.imag)


def eeps_b01_027():
    # solve Xp+Xs=.08, Xp+Xt=.10, Xs+Xt=.14
    total=(0.08+0.10+0.14)/2
    return total-0.08


def eeps_b01_028():
    def v(t): return sum(230*sqrt(2)*sin(t-k*2*pi/3)+12*sqrt(2)*sin(3*(t-k*2*pi/3)) for k in range(3))
    n=3600
    return sqrt(sum(v(2*pi*i/n)**2 for i in range(n))/n)


def eeps_b01_029():
    v,i=solve([('V','a',0,240+0j),('V','b',0,230+0j),('R','a','x',0.05+0.5j),('R','x','b',0.05+0.5j)])
    return abs(i[2])


def eeps_b01_030():
    flux_start = 0.40*30e-4*cos(0)
    flux_end = 0.40*30e-4*cos(pi)
    return 200*(flux_start-flux_end)/(15+5)*1000


def eeps_b01_031():
    c=[1,2,3,8,2]
    x=[0.4+0.9j,-0.7+0.3j,0.2-1.1j,-1.3-0.2j]
    for _ in range(500):
        for i in range(4):
            p=sum(a*x[i]**(4-k) for k,a in enumerate(c)); q=1
            for j in range(4):
                if j!=i: q*=x[i]-x[j]
            x[i]-=p/q
    return sum(1 for r in x if r.real>1e-9)


def eeps_b01_032():
    # mesh equations
    a11,a12,a21,a22 = 10+20j, -30j, -30j, 80+80j
    det=a11*a22-a12*a21
    return abs((-a21*100)/det)


def eeps_b01_033():
    rcr = 5*2.5*20/(12*8)
    cu = 0.56 + (3-rcr)/(3-2)*0.18
    return ceil(750*12*8/(5000*cu*0.75))


def eeps_b01_034():
    ifl = 15e6/(sqrt(3)*69e3)
    return 1.30*ifl/(200/5)


def eeps_b01_035():
    parts=[]
    node=lambda i: 0 if i==0 else 'n%d'%i
    for i in range(8):
        for b in (1,2,4):
            if not i&b: parts.append(('R',node(i),node(i|b),6))
    parts.append(('I',0,node(1),1))
    v,_=solve(parts)
    return v[node(1)]


def eeps_b01_036():
    n=100000; s=0
    for k in range(n):
        t=2*pi*k/n
        ph=[400*sqrt(2/3)*sin(t-j*2*pi/3) for j in range(3)]
        s+=max(ph)-min(ph)
    return s/n


def eeps_b01_037():
    pin=0.010**2/50e3
    pout=4.0**2/8
    return 10*log10(pout/pin)


def eeps_b01_038():
    q = 300*tan(acos(0.70)) - 300*tan(acos(0.90))
    return q*900/18000


def eeps_b01_039():
    Y = 2.0/230
    G = 120/230**2
    return 1/sqrt(Y*Y-G*G)


def eeps_b01_040():
    day = 80*5.0*0.20*0.78
    return day*30


def eeps_b01_041():
    Xs = 13.8**2/400
    Xc = 13.8**2/20
    return sqrt(Xc/Xs)


def eeps_b01_042():
    w,T,L,h=10,15000,300,8
    y=lambda x,x0: w*(x-x0)**2/(2*T)
    lo,hi=0.0,300.0
    for _ in range(100):
        m=(lo+hi)/2
        if y(L,m)-y(0,m)>h: lo=m
        else: hi=m
    return lo


def eeps_b01_043():
    # Biot-Savart around the four sides, numerically
    a,I=0.20,10; h=a/2; n=20000; s=0
    for k in range(n):
        x=-h+(k+0.5)*a/n
        s+=h*(a/n)/(x*x+h*h)**1.5
    return 4*4e-7*pi*I/(4*pi)*s*1e6


def eeps_b01_044():
    E=1.50
    while E*1.0/0.9 >= 1.0: E-=1e-5
    return (1.50-E)/1.50*100


def eeps_b01_045():
    i,t,h=100/25,0.0,1e-6
    while i<8.0:
        i+=h*(100-10*i)/0.5; t+=h
    return t*1000


def eeps_b01_046():
    k = 480/(60*1.0)
    return k*50*1.10


def eeps_b01_047():
    return 52*115/100


def eeps_b01_048():
    P,Pm=0.9,1.8
    d0=asin(P/Pm); dmax=pi-d0
    def area(dc):
        n=2000
        A1=sum(P-0.4*Pm*sin(d0+(k+0.5)*(dc-d0)/n) for k in range(n))*(dc-d0)/n
        A2=sum(Pm*sin(dc+(k+0.5)*(dmax-dc)/n)-P for k in range(n))*(dmax-dc)/n
        return A2-A1
    lo,hi=d0,dmax
    for _ in range(60):
        m=(lo+hi)/2
        if area(m)>0: lo=m
        else: hi=m
    return degrees(lo)


def eeps_b01_049():
    side=1000*0.8**2/4
    total=1000+2*side
    return (total-side)/total*100


def eeps_b01_050():
    T=30.0; h=30/100000
    for _ in range(100000): T+=h*(100-T)/20
    return T
