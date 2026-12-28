"""キャンピングシェル(FRP)の曲面定義"""
from geo import *
from cabsurf import _grid
YS = .932; ZB = .795
zc = pc([.05, .25, .40, .66, 1.0, 1.4, 1.8, 2.2, 2.6, 3.0, 4.0], [2.18, 2.268, 2.340, 2.448, 2.562, 2.654, 2.690, 2.684, 2.664, 2.658, 2.658])
cr = pc([.2, 1.0, 1.8, 2.4, 3.0, 4.0], [.24, .19, .165, .15, .135, .125]); hb = pc([.3, .8, 1.5, 2.2, 2.8, 4.0], [.0, .022, .034, .022, .012, .012])
rr = pc([.3, .7, 1.2, 2.0, 4.0], [.055, .09, .15, .185, .19]); lean = pc([1.80, 1.95, 2.05, 2.12, 2.22, 2.32, 2.5], [0, .003, .012, .030, .078, .165, .40])
def z_under(x, a):
    """バンク下面: 外周から運転席の屋根に向かって下がる"""
    u = np.minimum((x - .150 - .25 * a * a) / .30, (ysd(1.9) - a) / .175); return 1.872 - (1.872 - (1.752 + .040 * sstep(.50, .85, x))) * sstep(.0, 1.0, np.clip(u, 0, 1) * .5 + .0) * 2
def z_roof(x, y): a = np.abs(y); return zc(x) - cr(x) * a * a - hb(x) * sstep(.60, .84, a)
def ysd(z): return YS - .018 * sstep(1.9, 2.6, z)
def xrear(y): return 3.958 - .012 * (y / .9) ** 2
def f_shell(P):
    x, y, z = P.T; a = np.abs(y); side = a - ysd(z) - .016 * sstep(1.55, 2.30, z) * sstep(1.25, 1.90, x); rear = x - xrear(y); front = (.150 + .25 * a * a + lean(z) - x) * .93; roof = (z - z_roof(x, a)) * .90
    diag = (.012 + .89 * (a - .3) + lean(z) - x) / 1.34; front = rmax(front, diag, .22)
    rf = rr(x); up = rmax(rmax(rmax(rmax(side, front, .20), roof, rf), rear, .085), z_under(x, a) - z, .028)
    low = rmax(rmax(rmax(rmax(side, 1.205 - x, .095), roof, rf), rear, .085), .735 - z, .01)
    return np.where(x > 2.0, low, rmin(up, low, .05 * sstep(2.0, 1.3, x)))   # 前のつなぎ目だけ丸める(後ろまで丸めると高さ1.9mに段差が出る)
SH = Surf(f_shell)
RP = np.array([(-.735, 2.33), (.768, 2.345), (.772, 2.31), (.765, 1.60), (.745, 1.36), (.675, 1.20), (.665, .84), (-.64, .855), (-.645, 1.20), (-.74, 1.41), (-.735, 2.30)])
RP = rpoly(RP, [.03, .03, .03, .1, .1, .1, .06, .06, .1, .1, .03], .02)
_rd = _grid(RP, -1.0, 1.0, .6, 2.8, .008); GR = rpoly([(-.69, 2.450), (.72, 2.465), (.72, 2.530), (-.69, 2.515)], .03, .02); _gd = _grid(GR, -1.0, 1.0, 2.2, 2.8, .008)
def f_rear(P): return f_shell(P) + .013 * sstep(.012, -.016, _rd(P[:, 1], P[:, 2])) + .010 * sstep(.005, -.012, _gd(P[:, 1], P[:, 2]))
REAR = Surf(f_rear)
AC, AR = V(2.660, .275), .357       # 後輪アーチの中心(x,z)と半径
def Wsk(x, z):
    w = .926 + .008 * sstep(.76, .52, z) - .012 * sstep(.485, .455, z) - .13 * np.maximum(.47 - z, 0); r = np.hypot((x - AC[0]) / 1.0, z - AC[1]) - AR
    return w + (.020 * sstep(.092, .066, r) + .004 * sstep(.05, .0, r)) * sstep(.30, .42, z + .12 * sstep(.05, .0, np.abs(r)))
def f_sk(P): return (np.abs(P[:, 1]) - Wsk(P[:, 0], P[:, 2])) * .97
SK = Surf(f_sk)
def f_fair(P): return rmax(rmax(np.abs(P[:, 1]) - (.930 - .10 * np.maximum(.45 - P[:, 2], 0)), 1.204 + .05 * np.maximum(.40 - P[:, 2], 0) - P[:, 0], .10), rmax(rmax(.335 - P[:, 2], P[:, 2] - .788, .012), P[:, 0] - 1.415, .004), .020)
def f_rb(P):
    x, y, z = P.T; a = np.abs(y); tuck = .10 * np.maximum(.47 - z, 0) + .012 * sstep(.485, .455, z) * sstep(3.98, 3.90, x); rec = .055 * sstep(.026, -.026, _pr(y, z))
    return rmax(3.800 - x, rmax(rmax(a - (.938 - tuck), x - (3.984 - .016 * (a / .9) ** 2 - tuck * 1.3 - rec), .10), rmax(.395 + .02 * sstep(3.98, 3.82, x) - z, z - .742, .008), .014), .004)
PR = rpoly([(-.375, .30), (-.345, .50), (-.27, .605), (.25, .605), (.325, .50), (.355, .30)], [.01, .06, .06, .06, .06, .01], .02); _pr = _grid(PR, -1.0, 1.0, .2, .9, .008)
FAIR = Surf(f_fair); RB = Surf(f_rb)
