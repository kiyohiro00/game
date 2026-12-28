# 輪郭を直角にそろえ、2024年の航空写真の陰影に合う屋根の形（寄棟・切妻・片流れ・陸屋根）と色を1棟ずつ選ぶ
import math, itertools
import numpy as np
from shapely.geometry import Polygon, box
from shapely import affinity
SAZ, SEL, AMB = math.radians(87), math.radians(29), .12   # 写真の太陽（x=東, z=南。推定値）と空の明るさ
SUN = np.array([math.cos(SEL) * math.cos(SAZ), math.sin(SEL), math.cos(SEL) * math.sin(SAZ)])
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def area(r): x, y = r[:, 0], r[:, 1]; return .5 * float((x * np.roll(y, -1) - np.roll(x, -1) * y).sum())
def axis(r):
    d = np.roll(r, -1, 0) - r; L = np.hypot(*d.T); t = np.arctan2(d[:, 1], d[:, 0]) * 4
    return math.atan2((L * np.sin(t)).sum(), (L * np.cos(t)).sum()) / 4
rot = lambda r, c, s: np.c_[r[:, 0] * c + r[:, 1] * s, -r[:, 0] * s + r[:, 1] * c]
unrot = lambda q, c, s: np.c_[q[:, 0] * c - q[:, 1] * s, q[:, 0] * s + q[:, 1] * c]

def ortho_ring(r, tol=.38):
    """主な向きに回してから縦横の辺だけにする。形が変わりすぎるときは None"""
    an = axis(r); c, s = math.cos(an), math.sin(an); q = rot(r, c, s); P0 = Polygon(q).buffer(0)
    if P0.is_empty or P0.geom_type != 'Polygon': return an, None
    n = len(q); E = []
    for i in range(n):
        a, b = q[i], q[(i + 1) % n]; d = b - a; L = math.hypot(*d)
        if L < 1e-6: continue
        t = abs(math.atan2(d[1], d[0])); t = min(t, math.pi - t); k = 'H' if t < math.radians(22) else 'V' if t > math.radians(68) else 'D'
        E.append([k, (a[1] + b[1]) / 2 if k == 'H' else (a[0] + b[0]) / 2, L, a, b])
    if sum(e[2] for e in E if e[0] == 'D') > .22 * sum(e[2] for e in E): return an, None
    E = [e for e in E if e[0] != 'D']
    if len(E) < 4: return an, None
    # 近い座標をまとめる
    for k in 'HV':
        idx = sorted([e for e in E if e[0] == k], key=lambda e: e[1]); grp = []
        for e in idx:
            if grp and e[1] - grp[-1][-1][1] < tol * .55 and e[1] - grp[-1][0][1] < tol: grp[-1].append(e)
            else: grp.append([e])
        for g in grp:
            m = sum(e[1] * e[2] for e in g) / sum(e[2] for e in g)
            for e in g: e[1] = m
    # 同じ向きが続くとき: 同じ座標なら1本に、違えば短い継ぎ目を入れる
    for _ in range(20):
        ch = False; F = []; m = len(E); i = 0
        while i < m:
            e = E[i]; f = E[(i + 1) % m]
            if m > 4 and e[0] == f[0] and abs(e[1] - f[1]) < 1e-6 and i + 1 < m: F.append([e[0], e[1], e[2] + f[2], e[3], f[4]]); i += 2; ch = True; continue
            F.append(e); i += 1
        if len(F) > 4 and F[0][0] == F[-1][0] and abs(F[0][1] - F[-1][1]) < 1e-6: F[0][2] += F[-1][2]; F.pop(); ch = True
        # ごく短い段は消す
        for i in range(len(F)):
            e = F[i]; p, x = F[i - 1], F[(i + 1) % len(F)]
            if len(F) > 4 and e[2] < tol and p[0] == x[0] != e[0]:
                m2 = (p[1] * p[2] + x[1] * x[2]) / (p[2] + x[2]); p[1] = x[1] = m2; F.pop(i); ch = True; break
        E = F
        if not ch: break
    G = []
    for i, e in enumerate(E):
        G.append(e); f = E[(i + 1) % len(E)]
        if e[0] == f[0]: G.append(['V' if e[0] == 'H' else 'H', (e[4][0] + f[3][0]) / 2 if e[0] == 'H' else (e[4][1] + f[3][1]) / 2, abs(e[1] - f[1]), e[4], f[3]])
    if len(G) < 4: return an, None
    o = []
    for i, e in enumerate(G):
        p = G[i - 1]
        if p[0] == e[0]: return an, None
        o.append((e[1], p[1]) if e[0] == 'V' else (p[1], e[1]))
    o = np.array(o); keep = [i for i in range(len(o)) if np.hypot(*(o[i] - o[i - 1])) > .02]; o = o[keep]
    if len(o) < 4: return an, None
    P = Polygon(o)
    if not P.is_valid or P.area < 1: return an, None
    iou = P.intersection(P0).area / P.union(P0).area
    return an, (o if iou > .90 or (P0.area < 25 and iou > .82) else None)

def rects(q, kmax=4):
    """直角の輪郭を、重なりを許した長方形の組にする。返り値 [(u0,u1,v0,v1)]"""
    P = Polygon(q).buffer(.03, join_style=2); A = Polygon(q).area; us = np.unique(np.round(q[:, 0], 2)); vs = np.unique(np.round(q[:, 1], 2))
    if len(us) > 16 or len(vs) > 16: return [], []
    um, vm = (us[1:] + us[:-1]) / 2, (vs[1:] + vs[:-1]) / 2; from shapely import contains_xy
    g = contains_xy(P, um[None, :].repeat(len(vm), 0), vm[:, None].repeat(len(um), 1)); du, dv = np.diff(us), np.diff(vs)
    SA = np.zeros((len(vs), len(us))); SA[1:, 1:] = np.cumsum(np.cumsum(g * dv[:, None] * du[None, :], 0), 1); un = g.copy(); out = []; tot = (g * dv[:, None] * du[None, :]).sum()
    C = []
    for i0 in range(len(us) - 1):
        for i1 in range(i0 + 1, len(us)):
            for j0 in range(len(vs) - 1):
                for j1 in range(j0 + 1, len(vs)):
                    a = (us[i1] - us[i0]) * (vs[j1] - vs[j0]); s = SA[j1, i1] - SA[j0, i1] - SA[j1, i0] + SA[j0, i0]
                    if s > a - .02 and min(us[i1] - us[i0], vs[j1] - vs[j0]) > .5: C.append((a, i0, i1, j0, j1))
    while C and len(out) < kmax:
        best = None; bs = 0
        for a, i0, i1, j0, j1 in C:
            nw = (un[j0:j1, i0:i1] * dv[j0:j1, None] * du[None, i0:i1]).sum(); sc = nw + (.06 * a if out else 0) if nw > (.0 if not out else max(2.2, .055 * tot)) and (not out or min(us[i1] - us[i0], vs[j1] - vs[j0]) > 1.7) else 0
            if sc > bs: bs = sc; best = (i0, i1, j0, j1, nw)
        if not best: break
        i0, i1, j0, j1, nw = best; un[j0:j1, i0:i1] = False; out.append((us[i0], us[i1], vs[j0], vs[j1], nw))
    bump = []  # 屋根のかからない小さな出っぱり（ベランダ・玄関・出窓）
    while len(bump) < 4:
        best = None; bs = .7
        for i0 in range(len(us) - 1):
            for i1 in range(i0 + 1, len(us)):
                for j0 in range(len(vs) - 1):
                    for j1 in range(j0 + 1, len(vs)):
                        if un[j0:j1, i0:i1].all():
                            a = (us[i1] - us[i0]) * (vs[j1] - vs[j0])
                            if a > bs and min(us[i1] - us[i0], vs[j1] - vs[j0]) > .35: bs = a; best = (i0, i1, j0, j1)
        if not best: break
        i0, i1, j0, j1 = best; un[j0:j1, i0:i1] = False; bump.append((us[i0], us[i1], vs[j0], vs[j1]))
    return out, bump

# 屋根の部品: 0 陸 / 1 寄棟 / 2 切妻(棟がu方向) / 3 切妻(棟がv方向) / 4..7 片流れ（低い側が +u,+v,-u,-v）
def height(t, R, U, V):
    u0, u1, v0, v1 = R; I = (U >= u0 - .01) & (U <= u1 + .01) & (V >= v0 - .01) & (V <= v1 + .01)
    du, dv = np.minimum(U - u0, u1 - U), np.minimum(V - v0, v1 - V)
    if t == 0: h = np.zeros_like(U); asp = np.zeros(U.shape, int)
    elif t == 1: h = np.minimum(du, dv); asp = np.where(du < dv, np.where(U - u0 < u1 - U, 3, 1), np.where(V - v0 < v1 - V, 4, 2))
    elif t == 2: h = dv; asp = np.where(V - v0 < v1 - V, 4, 2)
    elif t == 3: h = du; asp = np.where(U - u0 < u1 - U, 3, 1)
    elif t == 4: h = (u1 - U) * .5; asp = np.full(U.shape, 1)
    elif t == 5: h = (v1 - V) * .5; asp = np.full(U.shape, 2)
    elif t == 6: h = (U - u0) * .5; asp = np.full(U.shape, 3)
    else: h = (V - v0) * .5; asp = np.full(U.shape, 4)
    return np.where(I, h, -9), asp
def shade(an, pitch):
    s = [AMB + SUN[1]]
    for k in range(4):
        a = an + k * math.pi / 2; n = np.array([math.sin(pitch) * math.cos(a), math.cos(pitch), math.sin(pitch) * math.sin(a)]); s.append(AMB + max(.0, float(n @ SUN)))
    return np.array(s)
def compose(parts, U, V):
    H = np.full(U.shape, -9.); A = np.zeros(U.shape, int)
    for t, R in parts: h, a = height(t, R, U, V); k = h > H; H[k] = h[k]; A[k] = a[k]
    return H, A
def fit(R, an, U, V, I, W):
    """R: 長方形の組, I: 明るさ(線形), W: 使う画素。 最もよく合う部品の組と誤差を返す"""
    if not R: return None
    main = R[0][:4]; w, d = main[1] - main[0], main[3] - main[2]; wings = [r[:4] for r in R[1:]]; L = np.log(np.maximum(I[W], .002)); Uw, Vw = U[W], V[W]; res = []
    HA = [[height(t, main, Uw, Vw) for t in range(8)]] + [[height(t, r, Uw, Vw) for t in (1, 2, 3, 0)] for r in wings[:3]]
    for t0 in range(8):
        opts = []
        for r in wings[:3]:
            ww, dd = r[1] - r[0], r[3] - r[2]; opts.append([1, 2 if ww > dd else 3, 3 if ww > dd else 2, 0] if t0 else [0])
        for ws in itertools.product(*opts):
            H, A = HA[0][t0]; H = H.copy(); A = A.copy()
            for k, t in enumerate(ws):
                h, a = HA[k + 1][{1: 0, 2: 1, 3: 2, 0: 3}[t]]; h = np.where((t == 0) & (h > -5), .02, h); m = h > H; H[m] = h[m]; A[m] = a[m]
            for pit in ((.46, .28) if t0 and t0 < 4 else (.2,) if t0 else (0.,)):
                P = np.log(shade(an, pit))[A]; r = L - P; md = np.median(r); e = np.minimum(np.abs(r - md), .7).mean()
                # 形のありそうさ
                pr = 0
                if t0 == 1: pr = .004
                elif t0 in (2, 3): pr = .0 if (t0 == 2) == (w >= d) else .012
                elif t0 in (4, 6): pr = .035
                elif t0 >= 5: pr = .022
                else: pr = .022
                pr += .006 * sum(t == 0 for t in ws) + (.004 if pit < .3 else 0) + .003 * sum(t in (2, 3) and t0 == 1 for t in ws)
                res.append((e + pr, e, t0, ws, pit, md))
    res.sort(key=lambda x: x[0]); return res

def solar(parts, an, pit, U, V, C, W):
    """日の当たる面にある太陽光パネル。パネルの枠の格子（細かい明暗）があり、地の屋根と色が違う長方形を探す"""
    from scipy.ndimage import gaussian_filter as G
    H = np.full(U.shape, -9.); A = np.zeros(U.shape, int); K = np.zeros(U.shape, int); sh = shade(an, pit)
    for k, (t, R) in enumerate(parts): h, a = height(t, R, U, V); m = h > H; H[m] = h[m]; A[m] = a[m]; K[m] = k
    L = np.log(np.maximum(C, .004)); l = L.mean(-1); du = U[0, 1] - U[0, 0]; out = []; ny, nx = U.shape
    hp = np.sqrt(G((l - G(l, 1.1)) ** 2, 1.6)); feat = np.stack([l, (L[..., 2] - L[..., 0]) * 1.5, hp * 5], -1)
    for k in range(len(parts)):
        for a in range(5):
            M = W & (A == a) & (K == k); n = M.sum()
            if n * du * du < 12 or sh[a] < .62 * sh.max(): continue
            f = np.where(M[..., None], feat, 0); I = lambda z: np.pad(np.cumsum(np.cumsum(z, 0), 1), ((1, 0), (1, 0)))
            Sm = I(M.astype(float)); S = [I(f[..., c]) for c in range(3)]; Q = I((f ** 2).sum(-1)); T = [q[-1, -1] for q in S]; vt = Q[-1, -1] / n - sum((t / n) ** 2 for t in T)
            js, is_ = np.where(M.any(1))[0], np.where(M.any(0))[0]; st = max(1, round(.5 / du)); JJ = range(js[0], js[-1] + 2, st); II = np.arange(is_[0], is_[-1] + 2, st); wm = max(1, round(1.4 / du)); best = (0,)
            i0, i1 = II[:, None], II[None, :]
            for j0 in JJ:
                for j1 in JJ:
                    if j1 - j0 < wm: continue
                    R = lambda S: S[j1, i1] - S[j0, i1] - S[j1, i0] + S[j0, i0]; m = R(Sm); ok = (i1 - i0 >= wm) & (m > .93 * (i1 - i0) * (j1 - j0)) & (m * du * du > 5.) & (m < .9 * n)
                    if not ok.any(): continue
                    mm = np.maximum(m, 1); r = np.maximum(n - m, 1); d = [R(s) / mm - (t - R(s)) / r for s, t in zip(S, T)]
                    vb = m * r / n / n * sum(x * x for x in d); sc = np.where(ok & (d[2] > .12), vb / max(vt, .01), 0); q = np.unravel_index(sc.argmax(), sc.shape)
                    if sc[q] > best[0]: best = (sc[q], II[q[0]], II[q[1]], j0, j1, d[0][q], d[1][q], d[2][q], R(S[0])[q] / m[q], R(S[2])[q] / m[q])
            if best[0] > .34 and best[7] > .16 and best[9] > .5: out.append((k, a, (U[0, best[1]] - du / 2, U[0, min(best[2], nx) - 1] + du / 2, V[best[3], 0] - du / 2, V[min(best[4], ny) - 1, 0] + du / 2)) + best[5:] + (best[0],))
    return out
