"""Answer checks for Civil mock board 1, CSTR second half."""
from math import exp, hypot, pi, sqrt


def _solve(f, lo, hi):  # bisection; f must rise through zero
    for _ in range(80):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if f(mid) < 0 else (lo, mid)
    return lo


def cstr_b01_039():
    b,d,fc,fy=300,440,28,415
    As=4*pi*20**2/4
    a=As*fy/(0.85*fc*b)
    phiMn=0.9*As*fy*(d-a/2)/1e6
    return sqrt(8*phiMn/(1.2*14+1.6*12))


def cstr_b01_040():
    e,ys=150,[-80,0,80]
    Sy=sum(y*y for y in ys)
    unit=hypot(1/3, e*80/Sy)
    return 60/unit


def cstr_b01_041():
    Ag=pi*500**2/4
    bar=pi*25**2/4
    return max(6, next(n for n in range(1,60) if 0.85*0.75*(0.85*28*(Ag-n*bar)+415*n*bar)>=4150e3 and n*bar>=0.01*Ag))


def cstr_b01_042():
    b,h,L,P=300,650,11,900e3
    A=b*h
    S=b*h*h/6
    M=(A/1e6*23.6)*L**2/8*1e6
    return (P/A+M/S)*S/P


def cstr_b01_043():
    n,h=20,250
    ft=min(10,140/n)
    I=(2*75+n*10)*h**3/12
    return ft*I/(h/2)/1e6


def cstr_b01_044():
    wu,Ln,bw,d,fc=72,7,300,460,28
    half=0.5*0.75*0.17*sqrt(fc)*bw*d/1000
    return Ln/2-half/wu


def cstr_b01_046():
    fc,fy,bf,hf,bw,d=28,415,500,60,300,540
    T=6*pi*28**2/4*fy
    Cf=0.85*fc*(bf-bw)*hf
    a=(T-Cf)/(0.85*fc*bw)
    return 0.9*((T-Cf)*(d-a/2)+Cf*(d-hf/2))/1e6


def cstr_b01_047():
    Pu,w,dh=520e3,160,24
    return max(Pu/(0.90*248*w), Pu/(0.75*400*(w-2*dh)))


def cstr_b01_049():
    qu,B,t,fc=220,2.4,0.3,21
    vc=0.75*0.17*sqrt(fc)*1000
    return 1000*qu*(B-t)/2/(vc+qu)


def cstr_b01_050():
    Pe1=pi**2*200e3*120e6/4200**2/1000
    Cm=0.6-0.4*(-110/140)
    return max(1,Cm/(1-2400/Pe1))*140


def cstr_b01_051():
    fc,fy,b,h,d=28,415,600,600,540
    T=3*pi*16**2/4*fy
    a=sqrt(2*T/(0.85*fc*b/h))
    return 0.90*T*(d-2*a/3)/1e6


def cstr_b01_052():
    g,dh=75,24
    return _solve(lambda s: 2*s*s/(4*g)-dh, 0, 500)


def cstr_b01_053():
    A=300*600
    I=300*600**3/12
    P,e,M=1100e3,180,110e6
    fc=P/A+P*e*e/I-M*e/I
    return 2.0*(200/29)*fc+300e-6*200000


def cstr_b01_054():
    return _solve(lambda B: 180-800/B**2-6*150/B**3, 1, 6)


def cstr_b01_055():
    ld=415*1.3*1.0/(1.7*1.0*sqrt(21))*25
    return 1.3*ld


def cstr_b01_056():
    Mp=345*1.5e6/1e6
    Mr=0.7*345*1.34e6/1e6
    return 0.9*min(Mp,1.14*(Mp-(Mp-Mr)*(4.5-2.1)/(6.3-2.1)))


def cstr_b01_057():
    P1,P2,x1,x2,L,q=1200,900,0.25,5.25,6,150
    R=P1+P2
    s=2*R/q/L
    xbar=(P1*x1+P2*x2)/R
    b=s*(3*xbar/L-1)
    return s-b


def cstr_b01_058():
    per=0.60*480*0.707*8/1000
    Rl,Rt=per*400,per*150
    return 0.75*max(Rl+Rt,0.85*Rl+1.5*Rt)


def cstr_b01_059():
    fc,b,Mu,beta=28,300,320e6,0.85
    k=beta*0.003/(0.003+0.005)
    return sqrt(Mu/(0.9*0.85*fc*b*k*(1-k/2)))


def cstr_b01_060():
    n=195/28
    drop=n*300e3/(300*400)
    return sum(drop*(4-i) for i in range(1,5))/4


def cstr_b01_061():
    d,bf,B,N,Pu,Fy=310,305,420,450,2200e3,248
    l=max((N-0.95*d)/2,(B-0.8*bf)/2,sqrt(d*bf)/4)
    return l*sqrt(2*Pu/(0.9*Fy*B*N))


def cstr_b01_062():
    xs=[-1.2,-1.2,0,0,1.2,1.2]
    return (560-2700/len(xs))*sum(x*x for x in xs)/max(xs)


def cstr_b01_063():
    mass=350+175+780+1050
    return 350/(mass/2300)


def cstr_b01_065():
    Ab=pi*20**2/4
    frv=240e3/(4*Ab)
    Fn=min(620,1.3*620-620/(0.75*372)*frv)
    return 4*0.75*Fn*Ab/1000


def cstr_b01_066():
    Ag=400*500
    Ast=8*pi*25**2/4
    Po=(0.85*28*(Ag-Ast)+415*Ast)/1000
    return 0.65/(1/2900+1/2400-1/Po)


def cstr_b01_067():
    Fv,b,d,dn=1.2,140,300,225
    return 2/3*Fv*b*dn*(dn/d)**2/1000


def cstr_b01_068():
    L,f=24,0.3
    return 100*(1-exp(-(0.25*8*f/L+0.0016*L)))


def cstr_b01_069():
    b,d,n,M=280,430,9,70e6
    As=3*pi*20**2/4
    A,B,C=b/2,n*As,-n*As*d
    kd=(-B+sqrt(B*B-4*A*C))/(2*A)
    return M/(As*(d-kd/3))


def cstr_b01_070():
    Vu,Tu,b,h,d,fc,fyt,phi=210e3,28e6,350,600,535,28,275,0.75
    Ao=0.85*(b-92)*(h-92)
    At=Tu/(phi*2*Ao*fyt)
    Av=(Vu/phi-0.17*sqrt(fc)*b*d)/(fyt*d)
    return 2*(pi*12**2/4)/(Av+2*At)


def cstr_b01_072():
    M1,M2,h,k=60,120,400,1.0
    return min(34+12*(-M1/M2),40)*0.3*h/k/1000


def cstr_b01_074():
    b,h,L,Pe,e=300,500,9,1000e3,150
    A=b*h
    S=b*h*h/6
    At=600*100
    y=(A*250+At*550)/(A+At)
    I=b*h**3/12+A*(y-250)**2+600*100**3/12+At*(550-y)**2
    M1=23.6*(0.3*0.5+0.6*0.1)*L*L/8*1e6
    M2=18*L*L/8*1e6
    return Pe/A+Pe*e/S-M1/S-M2*y/I


def cstr_b01_075():
    c,d,B,fc=400,450,2600,21
    bo=4*(c+d)
    vc=min(0.33,0.17*3,0.083*(2+40*d/bo))*sqrt(fc)
    phiV=0.75*vc*bo*d/1000
    return phiV/(1-(c+d)**2/B**2)
