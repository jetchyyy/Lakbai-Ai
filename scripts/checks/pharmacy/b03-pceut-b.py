"""Answer checks for PHLE mock board slice b03-pceut-b (PCEUT)."""

import math


def pceut_b03_051():
    w=[30,50,20]; h=[9,10.5,15]
    return sum(a*b for a,b in zip(w,h))/sum(w)


def pceut_b03_052():
    n,blank,drug,dv=15,2.00,0.200,1.6
    return n*blank-n*drug/dv


def pceut_b03_053():
    v1,v2,eta_ratio=3.6,0.075,3
    return math.sqrt(v2/v1*eta_ratio)


def pceut_b03_058():
    v,c,e_drug,e_ba,iso=30,1.0,0.32,0.50,0.90
    need=v*iso/100-v*c/100*e_drug
    return need/e_ba


def pceut_b03_059():
    d,n0,n=1.5,1e6,1e-6
    return d*(math.log10(n0)-math.log10(n))


def pceut_b03_062():
    holds,ref,z=[(2.0,131.1),(8.0,121.1),(10.0,111.1)],121.1,10
    return sum(t*10**((temp-ref)/z) for t,temp in holds)


def pceut_b03_063():
    c,dt_drug,dt_nacl,target,v=2.0,0.14,0.576,0.52,60
    return (target-c*dt_drug)/dt_nacl/100*v


def pceut_b03_068():
    at,dt,ar,dr=28,100,35,100
    return (at/dt)/(ar/dr)*100


def pceut_b03_069():
    pka,ph=8.4,7.4
    return 100/(1+10**(pka-ph))


def pceut_b03_072():
    dl,r0,t=50,15,12
    return dl+r0*t


def pceut_b03_073():
    iv,s,f=140,0.85,0.70
    return iv/(s*f)


def pceut_b03_078():
    v,fill,rho=100,0.55,0.60
    return v*fill*rho


def pceut_b03_079():
    gain,days,limit=42,14,2.0
    return gain/days-limit


def pceut_b03_082():
    vol=12*10*3
    q=4500
    ach=q/vol
    target=30 if ach<30 else 90
    return target*vol-q


def pceut_b03_083():
    usl,lsl,mean,sd=315,285,303,4.0
    return min(usl-mean,mean-lsl)/(3*sd)


def pceut_b03_088():
    qty,price,vat,disc=14,44.80,0.12,0.20
    return qty*price/(1+vat)*(1-disc)
