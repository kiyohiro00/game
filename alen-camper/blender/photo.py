"""参考写真のカメラ(calib.json)を使い、写真上の点を曲面に投影する"""
import json, os, numpy as np
CAM = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'calib.json')))['cams']
CR = dict(c2a=('L', 70, 180, 2.6), c2b=('L', 560, 10, 2.1), c4a=('R', 180, 40, 2.4), c4b=('R', 780, 40, 2.4), c3=('B', 430, 40, 2.4), c1a=('F', 370, 180, 2.7), c1b=('F', 520, 10, 2.3), w2=('F', 380, 400, 4.4))
def basis(c):
    y, p, ro = c[3:6]; F = np.array([np.cos(p) * np.cos(y), np.cos(p) * np.sin(y), np.sin(p)])
    R = np.cross(F, [0, 0, 1]); R /= np.linalg.norm(R); U = np.cross(R, F)
    return F, R * np.cos(ro) + U * np.sin(ro), -R * np.sin(ro) + U * np.cos(ro)
def rays(crop, uv):
    ph, ox, oy, s = CR[crop]; c = np.array(CAM[ph]); F, R, U = basis(c); uv = np.atleast_2d(np.asarray(uv, float))
    A = (ox + uv[:, 0] / s - 640) / c[6]; B = -(oy + uv[:, 1] / s - 360) / c[6]; a, b = A, B
    for _ in range(12): q = 1 + c[7] * (a * a + b * b); a, b = A / q, B / q
    return np.broadcast_to(c[:3], (len(uv), 3)), F + a[:, None] * R + b[:, None] * U
def onplane(crop, uv, ax, val):
    O, D = rays(crop, uv); return O + D * ((val - O[:, ax]) / D[:, ax])[:, None]
def onsurf(crop, uv, surf):
    O, D = rays(crop, uv); P = surf.cast(O, D, T=9.0, n=500); bad = np.isnan(P).any(1)
    if bad.any():   # 輪郭のすぐ外側の点は、光線に最も近い面上の点を使う
        D = D / np.linalg.norm(D, axis=1, keepdims=True); ts = np.linspace(1, 9, 800)
        for i in np.where(bad)[0]:
            Q = O[i] + D[i] * ts[:, None]; f = surf.f(Q); j = np.argmin(f)
            if f[j] > .06: print('  ! 面から遠い点', crop, np.atleast_2d(uv)[i], round(float(f[j]), 3))
            P[i] = surf.snap(Q[j:j + 1])[0]
    return P
