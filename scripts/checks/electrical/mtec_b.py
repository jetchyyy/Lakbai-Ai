"""Answer checks for MTEC part B."""
from math import acos, atan, ceil, cos, floor, pi, sin, sqrt, tan

from netlist import par, solve


def mtec_102():
    r1,r10=150,390
    ans=r10/r1
    return ans

def mtec_103():
    V=400
    ans=1+V/1000
    return ans

def mtec_105():
    a,b,c=396,404,388
    m=(a+b+c)/3
    ans=max(abs(a-m),abs(b-m),abs(c-m))/m*100
    return ans

def mtec_111():
    R,short=4.0,0.05
    ans=R*(1-short)
    return ans

def mtec_112():
    a,b,c=13,14,18
    m=(a+b+c)/3
    ans=(c-m)/m*100
    return ans

def mtec_114():
    n,d,D=1740,150,450
    ans=n*d/D
    return ans

def mtec_117():
    n,t,men=24,45,2
    ans=n*t/60*men
    return ans

def mtec_118():
    h,a,b,rate=6000,11.0,11.8,10.50
    ans=(b-a)*h*rate
    return ans
