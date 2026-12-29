"""Answer checks for PHLE mock board slice b03-pceut-b (PCEUT)."""

import math


def pceut_b03_051():
    w=[30,50,20]; h=[9,10.5,15]
    return sum(a*b for a,b in zip(w,h))/sum(w)


def pceut_b03_052():
    n,blank,drug,dv=15,2.00,0.200,1.6
    return n*blank-n*drug/dv


def pceut_b03_053():
    v1,eta_ratio,d_ratio=3.6,3,1/3
    return v1*d_ratio**2/eta_ratio


def pceut_b03_058():
    v,c,e_drug,e_ba,iso=30,1.0,0.32,0.50,0.90
    need=v*iso/100-v*c/100*e_drug
    return need/e_ba


def pceut_b03_059():
    d,n0,n=1.5,1e6,1e-6
    return d*(math.log10(n0)-math.log10(n))


def pceut_b03_062():
    t,temp,ref,z=5.0,131.1,121.1,10
    return t*10**((temp-ref)/z)
