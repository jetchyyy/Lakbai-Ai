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
    R, t1, t2 = 80, 60, 40
    ans = R * 2 ** ((t1 - t2) / 10)
    return ans

def mtec_114():
    interval, h, d = 2000, 16, 25
    ans = interval / (h * d)
    return ans

def mtec_117():
    n,t,men=24,45,2
    ans=n*t/60*men
    return ans

def mtec_118():
    h,a,b,rate=6000,11.0,11.8,10.50
    ans=(b-a)*h*rate
    return ans

def mtec_124():
    R, r = 0.84, 5.3
    ans = R / (2 * r / 1000)
    return ans

def mtec_125():
    rng, fs, p = 250, 50, 46
    ans = p * rng / fs
    return ans

def mtec_126():
    a,b,I=200,5,3.4
    ans=I*a/b
    return ans

def mtec_129():
    I, pct, n, step = 200.0, 1, 3, 0.1
    ans = I * pct / 100 + n * step
    return ans

def mtec_131():
    I,V=2.0,36
    ans=V/I
    return ans

def mtec_132():
    V, R = 500, 2e6
    ans = V / R * 1000
    return ans

def mtec_135():
    A, V, n, p = 5, 300, 150, 87
    ans = p * A * V / n
    return ans

def mtec_136():
    reading,N=6.5,10
    ans=reading/N
    return ans

def mtec_151():
    n, w, V, use, hours = 12, 18, 24, 0.6, 1
    ans = n * w * hours / (V * use)
    return ans

def mtec_152():
    n,cap,hrs=50,20,8
    ans=ceil(n/cap)*hrs
    return ans

def mtec_153():
    f, s = 8.0, 480
    ans = s / f
    return ans

def mtec_154():
    days,hrs=90,250000
    ans=days*1e6/hrs
    return ans

def mtec_161():
    n,t,m=18,12,30
    ans=(n*t+m)/60
    return ans

def mtec_165():
    points, workers = 3, 4
    ans = points * workers
    return ans

def mtec_179():
    x, y, lim = 1.2, 1.6, 3
    ans = lim - sqrt(x * x + y * y)
    return ans

def mtec_180():
    V, Rl, Rg = 230, 0.30, 0.20 + 0.50
    ans = V * Rg / (Rl + Rg)
    return ans

def mtec_181():
    L, over = 6.0, 1.0
    ans = (L - over) / 4
    return ans

def mtec_182():
    s,b,f=5,3,2
    ans=(s+b)/(s+b+f)*100
    return ans

def mtec_183():
    V,a,b,br=230,2500,1500,15
    ans=(a+b)/V-br
    return ans

def mtec_193():
    off, ang = 150, 30
    ans = off / sin(ang * pi / 180)
    return ans

def mtec_194():
    h, d, a = 8, 6, 0.75
    ans = sqrt(h * h + d * d) + 2 * a
    return ans

def mtec_195():
    lm,w,old=1200,12,75
    ans=lm/w
    return ans

def mtec_198():
    kg, g, L = 16.8, 42, 16
    ans = floor(kg * 1000 / g / (2 * L))
    return ans

def mtec_199():
    V,n=69,5
    ans=V/sqrt(3)/n
    return ans

def mtec_200():
    n,s,w,x=14,40,3,0.03
    ans=n*s*w*(1+x)
    return ans
