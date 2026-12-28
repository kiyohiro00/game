"""キャブ(ボンゴトラック)の曲面定義"""
from geo import *
from matplotlib.path import Path
def _grid(poly, x0, x1, z0, z1, h=.006):
    """断面の輪郭 → 2D距離場(スプライン補間)"""
    xs = np.arange(x0, x1, h); zs = np.arange(z0, z1, h); X, Z = np.meshgrid(xs, zs, indexing='ij'); q = np.stack([X.ravel(), Z.ravel()], -1)
    d = shapely.distance(LineString(np.vstack([poly, poly[:1]])), shapely.points(q)); d[Path(poly).contains_points(q)] *= -1
    f = RectBivariateSpline(xs, zs, d.reshape(X.shape), kx=3, ky=3)
    return lambda x, z: f.ev(np.clip(x, x0, x1 - h), np.clip(z, z0, z1 - h))
def sp2(P, n=600):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1) ** .5)]; c = CubicSpline(d, P); return c(np.linspace(0, d[-1], n))
# 中央断面(x,z): 鼻先〜ボンネット / フロントガラス〜屋根
NOSE = sp2([(-.545, .55), (-.55, .66), (-.545, .76), (-.532, .85), (-.508, .92), (-.468, .985), (-.408, 1.042), (-.325, 1.088), (-.225, 1.122), (-.11, 1.148), (.03, 1.166), (.2, 1.175)])
nose_poly = np.vstack([[(1.3, .2), (-.53, .2), (-.54, .4)], NOSE, [(1.3, 1.19)]])
WIND = sp2([(-.30, .93), (-.17, 1.078), (-.075, 1.183), (.03, 1.297), (.14, 1.412), (.26, 1.532), (.37, 1.638), (.452, 1.712)])
ROOF = sp2([(.452, 1.712), (.505, 1.757), (.58, 1.800), (.70, 1.838), (.90, 1.866), (1.25, 1.876)])
wind_poly = np.vstack([[(1.3, .2), (-.2, .2)], WIND, ROOF[1:], [(1.6, 1.88), (1.6, .2)]])
BUMP = sp2([(-.555, .205), (-.606, .232), (-.638, .285), (-.637, .335), (-.620, .42), (-.603, .55), (-.594, .64), (-.580, .705), (-.569, .755), (-.552, .81), (-.50, .87)])
bump_poly = np.vstack([[(1.3, .2)], BUMP, [(-.3, .89), (1.3, .90)]])
sN = _grid(nose_poly, -.9, 1.0, .1, 1.5); sW = _grid(wind_poly, -.7, 1.7, .2, 2.1); sB = _grid(bump_poly, -.9, .8, .1, 1.0)
W0 = pc([.15, .22, .30, .42, .535, .57, .70, .90, 1.02, 1.10, 1.15, 1.20, 1.25, 1.50, 1.70, 1.79, 1.90], [.812, .818, .826, .829, .8315, .8375, .8385, .8385, .8375, .833, .824, .807, .797, .756, .718, .698, .66])
W0s = CubicSpline(np.linspace(.15, 1.9, 60), np.convolve(np.pad(W0(np.linspace(.15, 1.9, 60)), 1, mode='edge'), [.2, .6, .2], 'valid'))
def Wside(x, z): 
    t = np.maximum(.36 - x, 0); return W0s(np.clip(z, .15, 1.9)) - .115 * t * t
pa = pc([.2, .7, .92, 1.1, 1.2, 1.7], [.085, .10, .20, .20, .20, .19]); pb = pc([.2, .7, .92, 1.1, 1.2, 1.7], [.20, .20, .16, .06, 0, 0])
Rz = pc([.2, .6, .8, .95, 1.1, 1.2, 1.4, 1.7, 1.85], [.15, .17, .20, .21, .19, .12, .10, .08, .07])
def plan(y, z): y2 = y * y; return pa(z) * y2 + pb(z) * y2 * y2
def f_side(P): return (np.abs(P[:, 1]) - Wside(P[:, 0], P[:, 2])) * .985
def f_nose(P): x = P[:, 0] - plan(P[:, 1], np.minimum(P[:, 2], 1.16)); return rmax(sN(x, P[:, 2]), f_side(P), Rz(P[:, 2]))
def f_wind(P): 
    y2 = P[:, 1] ** 2; x = P[:, 0] - plan(P[:, 1], np.maximum(P[:, 2], 1.0)); return rmax(sW(x, P[:, 2] + .035 * y2 * sstep(.4, .7, P[:, 0])), f_side(P), Rz(np.maximum(P[:, 2], 1.15)))
def f_cab(P): return np.maximum(rmin(f_nose(P), f_wind(P), .012), P[:, 0] - 1.6)
def trap(P):
    """バンパー中央の台形のくぼみ"""
    y = np.abs(P[:, 1]); z = P[:, 2]; edge = .60 - (z - .30) * .30
    return sstep(edge + .030, edge - .024, y) * sstep(.292, .350, z) * (1 - sstep(.56, .70, z))
def f_bmp(P):
    x = P[:, 0] - plan(P[:, 1], P[:, 2]) - .021 * trap(P); return rmax(sB(x, P[:, 2]), f_side(P) - .003, Rz(P[:, 2]))
CAB = Surf(f_cab); BMP = Surf(f_bmp); NOSE_S = Surf(f_nose); WIND_S = Surf(f_wind)
