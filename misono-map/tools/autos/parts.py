# 車輪・ミラー・取っ手・ワイパーなど、本体に足す部品の形
import numpy as np
from grid import Mesh, clean, join, nrm


def fl(P, F):
    """面ごとに頂点を分けて、平らな陰影にする"""
    P = np.asarray(P, float); F = np.asarray(F, int); Q = P[F].reshape(-1, 3); n = nrm(np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])); return Q, np.repeat(n, 3, 0), np.arange(len(Q)).reshape(-1, 3)


def boxm(M, c, s, ch, uv=(0, 0), rot=None, faces='xXyYzZ', bev=0):
    """箱。chは色見本の名前。bev=角の丸み"""
    c, h = np.array(c, float), np.array(s, float) / 2
    if bev:   # 角を丸めた箱
        g = [-1, 1]; V, N = [], []
        A = []
        for ax in range(3):
            for sg in (-1, 1):
                a, b = (ax + 1) % 3, (ax + 2) % 3; q = []
                for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1)): p = np.zeros(3); p[ax] = sg * h[ax]; p[a] = i * (h[a] - bev); p[b] = j * (h[b] - bev); n = np.zeros(3); n[ax] = sg; n[a] = i * .45; n[b] = j * .45; q.append(len(V)); V.append(p); N.append(n)
                A.append((ax, sg, q))
        V, N = np.array(V), nrm(np.array(N)); F = []
        for ax, sg, q in A: F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]] if sg > 0 else [[q[2], q[1], q[0]], [q[3], q[2], q[0]]]
        D = {(ax, sg): q for ax, sg, q in A}
        from itertools import product
        def near(ax, sg, tgt): q = D[(ax, sg)]; return min(q, key=lambda k: np.abs(V[k] - tgt).sum())
        for ax in range(3):   # 稜
            a, b = (ax + 1) % 3, (ax + 2) % 3
            for i, j in product(g, g):
                e = []
                for t in g: p = np.zeros(3); p[ax] = t * h[ax]; p[a] = i * h[a]; p[b] = j * h[b]; e.append((near(a, i, p), near(b, j, p)))
                f = [[e[0][0], e[0][1], e[1][1]], [e[0][0], e[1][1], e[1][0]]]; nn = N[e[0][0]] + N[e[0][1]]; x = np.cross(V[f[0][1]] - V[f[0][0]], V[f[0][2]] - V[f[0][0]]); F += f if x @ nn > 0 else [t[::-1] for t in f]
        for s_ in product(g, g, g):
            p = np.array(s_) * h; t = [near(k, s_[k], p) for k in range(3)]; x = np.cross(V[t[1]] - V[t[0]], V[t[2]] - V[t[0]]); F.append(t if x @ np.array(s_) > 0 else t[::-1])
        P, F = V, np.array(F)
    else:
        P = np.array([[x, y, z] for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]) * h; FS = dict(x=[0, 1, 3, 2], X=[4, 6, 7, 5], y=[0, 4, 5, 1], Y=[2, 3, 7, 6], z=[0, 2, 6, 4], Z=[1, 5, 7, 3]); F = np.array([t for k in faces for t in ([FS[k][0], FS[k][1], FS[k][2]], [FS[k][0], FS[k][2], FS[k][3]])]); P, N, F = fl(P, F)
    if rot is not None: P, N = P @ np.asarray(rot).T, N @ np.asarray(rot).T
    M.add(P + c, N, ch, uv, F); return M


def rotz(a): c, s = np.cos(a), np.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
def roty(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])


def tube(M, P, r, ch, n=4, up=(0, 1, 0), flat=1.0):
    """点をたどる棒。r=太さ(点ごとでも可)"""
    P = np.asarray(P, float); T = nrm(np.gradient(P, axis=0)); r = np.broadcast_to(r, len(P)); u = np.asarray(up, float); S = nrm(np.cross(T, u)); V = np.cross(S, T); a = np.linspace(0, 2 * np.pi, n + 1); c, s = np.cos(a), np.sin(a)
    N = S[:, None] * c[None, :, None] + V[:, None] * s[None, :, None]; Q = P[:, None] + (S[:, None] * c[None, :, None] + V[:, None] * s[None, :, None] * flat) * r[:, None, None]; M.grid(Q, N, ch, (0, 0)); return M


def lathe(M, prof, n, ch, uvf, c, wheel, norm=None):
    """(半径, z) の断面を車軸まわりに回す"""
    p = np.asarray(prof, float); d = np.gradient(p, axis=0); nr = nrm(np.stack([d[:, 1], -d[:, 0]], -1)) if norm is None else nrm(np.asarray(norm, float)); a = np.linspace(0, 2 * np.pi, n + 1); co, si = np.cos(a)[:, None], np.sin(a)[:, None]
    P = np.stack([p[:, 0] * co, p[:, 0] * si, np.broadcast_to(p[:, 1], (n + 1, len(p)))], -1); N = np.stack([nr[:, 0] * co, nr[:, 0] * si, np.broadcast_to(nr[:, 1], (n + 1, len(p)))], -1); k = M.c; M.grid(P + c, N, ch, uvf(P)); M.w[-1][:] = wheel; return M


# 車輪の種類: r=リム半径, w=幅, sp=(本数, 内側の幅, 外側の幅, 2本組の開き), off=奥行き
STY = dict(
  alloyA=dict(r=.200, w=.185, n=5, w0=.017, w1=.015, twin=.050, dish=.020, col='alu'),
  alloyB=dict(r=.205, w=.190, n=10, w0=.013, w1=.017, twin=0, dish=.026, col='alu'),
  alloyC=dict(r=.236, w=.225, n=5, w0=.030, w1=.040, twin=0, dish=.022, col='alu'),
  alloyK=dict(r=.187, w=.155, n=8, w0=.014, w1=.018, twin=0, dish=.016, col='alu'),
  alloyB2=dict(r=.205, w=.190, n=6, w0=.022, w1=.030, twin=0, dish=.022, col='alu'),
  alloyC2=dict(r=.240, w=.230, n=5, w0=.021, w1=.020, twin=.056, dish=.024, col='alu'),
  cover2=dict(r=.192, w=.175, n=0, dish=.012, col='satin'), cover=dict(r=.182, w=.155, n=0, dish=.012, col='satin'), steelK=dict(r=.160, w=.145, n=0, dish=.045, col='steelw'), steelV=dict(r=.195, w=.195, n=0, dish=.055, col='satin'),
  truck=dict(r=.225, w=.205, n=0, dish=.085, col='steelw'), bus=dict(r=.290, w=.270, n=0, dish=.115, col='satin'))


def wheel(sty, R, c, lod=0, dual=False):
    """車輪1つ（右側。外側が+z）。c=車軸の中心と車輪の幅の中央"""
    S = STY[sty]; r, w = S['r'], S['w']; hz = w / 2; M = Mesh(); cx, cy, cz = c; C = np.array(c, float); wh = (cx, cy, cz); uvw = lambda P: np.stack([P[..., 0], P[..., 1]], -1) / R; n = [22, 12, 8][lod]; cw, cb = 'W:' + sty, 'B:' + sty; s = R - r
    if lod == 2:
        lathe(M, [(0, hz), (R * .985, hz)], n, cw, uvw, C, wh, [(0, 1), (0, 1)]); return clean(M.done())
    side = [(r, hz - .010), (r + s * .10, hz - .001), (r + s * .5, hz + .003), (r + s * .80, hz - .004), (R - .003, hz - .020)] if lod == 0 else [(r, hz - .004), (r + s * .6, hz), (R, hz - .02)]
    lathe(M, side, n, cw, uvw, C, wh, [(-.3, .95), (-.12, 1), (.05, 1), (.35, .93), (.8, .6)] if lod == 0 else [(0, 1), (.05, 1), (.8, .6)])
    tr = lambda P: np.stack([np.zeros(P.shape[:2]), P[..., 2] / w], -1); zb = -hz - (S['w'] + .03 if dual else 0)
    lathe(M, [(R - .003, hz - .020), (R, hz - .034), (R, zb + .034), (R - .02, zb)] if lod == 0 else [(R, hz - .02), (R, zb)], n, 'TR', tr, C, wh, [(.8, .6), (1, .1), (1, -.1), (.6, -.8)] if lod == 0 else [(.9, .4), (.9, -.4)])
    if lod == 1: lathe(M, [(0, hz - S['dish'] * .7), (r, hz - .004)], n, cw, uvw, C, wh, [(0, 1), (-.1, 1)]); return clean(M.done())
    dz = S['dish']; sw = lambda P: np.zeros(P.shape[:2] + (2,))
    lathe(M, [(r, hz - .010), (r - .006, hz - .003), (r - .014, hz - .010)], n, cw, uvw, C, wh, [(.3, .95), (-.2, 1), (-.8, .5)])   # リムの縁
    if S['n']:
        zd = hz - .085; lathe(M, [(r - .014, hz - .010), (r - .022, zd)], n, '#rimin', sw, C, wh, [(-1, .15), (-1, .1)]); lathe(M, [(.02, zd), (r - .021, zd)], n, cb, uvw, C, wh, [(0, 1), (0, 1)])
        k = S['n']; tw = S['twin']; ss = [(o, i) for i in range(k) for o in ((-1, 1) if tw else (0,))]
        for o, i in ss:
            a = 2 * np.pi * i / k + np.pi / 2; rr = np.array([.040, .095, .150, r - .012]); hwid = np.interp(rr, [.04, r], [S['w0'], S['w1']]); off = o * np.interp(rr, [.04, r], [S['w0'] * .75, tw]) if tw else np.zeros(4); z = hz - dz + (dz - .010) * ((rr - .04) / (r - .05)) ** 1.6; ca, sa = np.cos(a), np.sin(a)
            def pt(q, zz): return np.stack([rr * ca - q * sa, rr * sa + q * ca, zz], -1)
            L, Q = pt(off - hwid, z), pt(off + hwid, z); L2, Q2 = pt(off - hwid * .9, z - .030), pt(off + hwid * .9, z - .030); t = np.array([-sa, ca, 0]); fw = np.array([0, 0, 1.])
            for A, B, nn, ch, uv in ((L, Q, [fw - .35 * t, fw + .35 * t], cw, 1), (L2, L, [-t, -t + .3 * fw], '#' + S['col'] + 'd', 0), (Q, Q2, [t + .3 * fw, t], '#' + S['col'] + 'd', 0)):
                G = np.stack([A, B], 1); N = np.broadcast_to(nrm(np.array(nn))[None], G.shape); M.grid(G + C, N, ch, uvw(G) if uv else (0, 0)); M.w[-1][:] = wh
        lathe(M, [(0, hz - dz + .004), (.028, hz - dz + .004), (.034, hz - dz - .002), (.056, hz - dz - .003), (.060, hz - dz - .03)], 10, cw, uvw, C, wh, [(0, 1), (.2, 1), (.3, .9), (.2, 1), (1, 0)])
    else:
        P = dict(cover=[(r - .014, hz - .010), (r - .030, hz + .002), (.09, hz + .006), (.03, hz - .002), (0, hz - .002)], steelK=[(r - .014, hz - .010), (r - .022, hz - .040), (r - .045, hz - .055), (.10, hz - .035), (.062, hz - .030), (.055, hz - .008), (0, hz - .004)], steelV=[(r - .014, hz - .010), (r - .024, hz - .045), (r - .05, hz - .062), (.115, hz - .045), (.075, hz - .042), (.064, hz - .006), (0, hz)],
                 truck=[(r - .014, hz - .010), (r - .022, hz - .070), (r - .045, hz - .115), (.125, hz - .105), (.085, hz - .100), (.075, hz - .020), (.045, hz - .008), (0, hz - .008)], cover2=[(r - .014, hz - .010), (r - .030, hz + .002), (.10, hz + .010), (.034, hz + .004), (0, hz + .004)], bus=[(r - .014, hz - .010), (r - .024, hz - .10), (r - .05, hz - .16), (.165, hz - .145), (.115, hz - .14), (.10, hz - .03), (.07, hz - .012), (0, hz - .012)])[sty]
        lathe(M, P, 18, cw, uvw, C, wh, [tuple(q) for q in (lambda p: np.stack([-np.gradient(p[:, 1]), np.gradient(p[:, 0])], -1) * np.sign(-1))(np.array(P))])
    return clean(M.done())


def well(M, info, body, wheels, hw):
    """タイヤハウスと床下。縁を内側へ折り返し、奥は黒い壁でふさぐ"""
    edge = info['edge']; P = np.array([e[0] for e in edge]); N = np.array([e[1] for e in edge]); zi = hw - .30; dk = '#under'
    for cx, cy, Ra in wheels:
        q = np.where(abs(P[:, 0] - cx) < Ra + .004)[0]; A, nA = P[q], N[q]; d = np.stack([A[:, 0] - cx, A[:, 1] - cy], -1); d = nrm(d); inn = np.concatenate([-d, np.zeros((len(d), 1))], 1)
        lip = A.copy(); lip[:, 2] -= .022; lp = lip - inn * .0; B = A.copy(); B[:, 2] -= .022; o = np.concatenate([d, np.zeros((len(d), 1))], 1); B2 = B + o * .03; E = B2.copy(); E[:, 2] = zi
        M.grid(np.stack([A, lip], 1), np.stack([nrm(nA + inn), inn], 1), '#arch', (0, 0)); M.grid(np.stack([B, B2], 1), np.broadcast_to([0, 0, -1.], (len(A), 2, 3)), dk, (0, 0)); M.grid(np.stack([B2, E], 1), np.stack([inn, inn], 1), dk, (0, 0))
        c = np.array([[cx, cy, zi]]); k = len(E); M.add(np.concatenate([c, E]), np.broadcast_to([0, 0, 1.], (k + 1, 3)), dk, (0, 0), [[0, i + 1, i + 2] for i in range(k - 1)] + [[0, i + 2, i + 1] for i in range(k - 1)][:0])
    # 床下
    b = info['bottom']; I = b.copy(); I[:, 2] = np.minimum(b[:, 2], hw - .10); I[:, 0] = np.clip(b[:, 0], b[:, 0].min() + .06, b[:, 0].max() - .06); I[:, 1] = b[:, 1] + .015; ok = np.ones(len(b), bool)
    for cx, cy, Ra in wheels: ok &= ~(abs(b[:, 0] - cx) < Ra - .004)
    seg = ok[:-1] & ok[1:]; M.grid(np.stack([b, I], 1), np.broadcast_to([0, -1., 0], (len(b), 2, 3)), dk, (0, 0), keep=seg[:, None])
    xs = sorted({x for cx, cy, Ra in wheels for x in (cx - Ra, cx + Ra)} | {b[:, 0].min() + .06, b[:, 0].max() - .06}); y = float(np.median(b[:, 1])) + .02
    for a, c in zip(xs, xs[1:]):
        m = (a + c) / 2; z = zi if any(abs(m - cx) < Ra for cx, cy, Ra in wheels) else hw - .10; M.grid(np.array([[[a, y, 0], [a, y, z]], [[c, y, 0], [c, y, z]]]), np.broadcast_to([0, -1., 0], (2, 2, 3)), dk, (0, 0))
    return M


def mirror_(M, x, y, z, s=1.0, col='#paint', big=False):
    """ドアミラー（右）。前側がふくらみ、後ろ側が鏡"""
    L, H, W = (.13, .145, .205) if not big else (.12, .24, .20); L, H, W = L * s, H * s, W * s; u = np.linspace(0, 2 * np.pi, 13); A = [0, .35, .70, .90, 1]; P, N = [], []
    for t in A:   # 後ろ縁(t=1)から前の丸みへ
        k = np.sqrt(max(0, 1 - (1 - t) ** 2.6)); c, s_ = np.cos(u), np.sin(u); e = lambda v: np.sign(v) * np.abs(v) ** .62; P.append(np.stack([np.full(13, L * (1 - t)) - L * .35, H / 2 * k * e(s_) * (1 - .12 * e(c)), W / 2 * k * e(c)], -1)); nx = (1 - t) ** 1.2 * 1.6; N.append(np.stack([np.full(13, nx), s_ * k, c * k], -1) + [1e-6, 0, 0])
    P, N = np.array(P), nrm(np.array(N)); R = roty(.10); o = np.array([x, y, z]); M.grid(P @ R.T + o, N @ R.T, col, (0, 0)); q = P[-1] * [1, .93, .93] + [.006, 0, 0]; M.grid(np.stack([P[-1], q]) @ R.T + o, np.broadcast_to(np.array([-1., 0, 0]) @ R.T, (2, 13, 3)), '#dark', (0, 0)); g = q[:-1] @ R.T + o; k = len(g); M.add(np.concatenate([g.mean(0)[None], g]), np.broadcast_to(np.array([-1., 0, 0]) @ R.T, (k + 1, 3)), '#mirror', (0, 0), [[0, i + 1, (i + 1) % k + 1] for i in range(k)])
    return M
