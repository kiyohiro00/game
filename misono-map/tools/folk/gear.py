# 持ち物：体の表面を光線で測り、鞄・肩ひも・帽子・マフラー・眼鏡・マスクを体に沿わせて作る（服と同じ頂点の並びで返す）
import numpy as np, cv2
from scipy.spatial import cKDTree, ConvexHull
from rig import KI
from sheet import Z, lin, srgb, sm, blur
BACK, SIDE, HAND, CAP, SCARF, GLASS, MASK, UNDER = 1, 2, 3, 4, 5, 6, 7, 8   # UNDER: 帽子をかぶると隠れる毛
S0 = 1024   # 絵は左上の 1024 四方に描く（u,v は 0..0.5）
TILE = dict(front=(0, 0, 300, 420), side=(310, 0, 390, 420), rand=(400, 0, 640, 300), leather=(650, 0, 950, 230), web=(960, 0, 1016, 420), cap=(400, 310, 640, 430), knit=(650, 240, 940, 640), tote=(0, 430, 300, 730), mask=(310, 440, 500, 560), dark=(510, 440, 560, 490), steel=(570, 440, 620, 490), brim=(310, 570, 640, 660), side2=(960, 430, 1016, 640))

def sheet():  # 灰色の布(線形.25)に縫い目・ふた・ファスナーを描いた絵。a=染める所
    rs = np.random.RandomState(3); g = np.full((S0, S0), .25, np.float32); a = np.ones((S0, S0), np.float32); h = np.zeros((S0, S0), np.float32); y, x = np.mgrid[0:S0, 0:S0].astype(np.float32)
    n = blur(rs.rand(S0, S0).astype(np.float32), 1) - .5; n2 = blur(rs.rand(S0, S0).astype(np.float32), 9) - .5
    g *= 1 + n * .5 + n2 * 1.6; h += (np.sin(x * 2.1) * np.sin(y * 2.1)) * .12
    def box(t, r=None): x0, y0, x1, y1 = TILE[t]; return x0, y0, x1, y1
    def line(p, w=2, d=.55, dep=-1.):
        m = np.zeros((S0, S0), np.uint8); cv2.polylines(m, [np.int32(np.array(p) * 16)], False, 255, w, cv2.LINE_AA, 4); m = m.astype(np.float32) / 255; g[:] = g * (1 - m * d); h[:] = h + m * dep; return m
    def stitch(p, o=0):
        p = np.array(p, float)
        for q, r in zip(p[:-1], p[1:]):
            L = np.hypot(*(r - q)); k = int(L // 7)
            for i in range(k): u = q + (r - q) * i / k; v = q + (r - q) * (i + .55) / k; line([u, v], 1, -.35, .5)
    def rrect(x0, y0, x1, y1, r): t = np.linspace(0, np.pi / 2, 6); c = [(x1 - r, y1 - r, 0), (x0 + r, y1 - r, 1), (x0 + r, y0 + r, 2), (x1 - r, y0 + r, 3)]; o = [[cx + r * np.cos(q + k * np.pi / 2), cy + r * np.sin(q + k * np.pi / 2)] for cx, cy, k in c for q in t]; return o + o[:1]
    def shade(t, k=.35):  # ふちを少し暗く、丸みを出す
        x0, y0, x1, y1 = TILE[t]; s = slice(y0, y1), slice(x0, x1); u = np.linspace(-1, 1, x1 - x0)[None]; v = np.linspace(-1, 1, y1 - y0)[:, None]; g[s] *= 1 - k * np.maximum(np.abs(u), np.abs(v)) ** 5
    x0, y0, x1, y1 = TILE['front']; shade('front'); [line(rrect(x0 + 24, y0 + 200, x1 - 24, y1 - 26, 30), 3), line(rrect(x0 + 24, y0 + 96, x1 - 24, y0 + 178, 22), 2)]; line([[x0 + 40, y0 + 222], [x1 - 40, y0 + 222]], 7, .75, -1.5); line([[x0 + 40, y0 + 112], [x1 - 40, y0 + 112]], 6, .75, -1.5); stitch(rrect(x0 + 30, y0 + 206, x1 - 30, y1 - 32, 26)); line([[x0 + 12, y0 + 34], [x1 - 12, y0 + 34]], 6, .7, -1.5)
    x0, y0, x1, y1 = TILE['side']; line([[x0 + 40, y0], [x0 + 40, y1]], 7, .7, -1.5); line([[x0 + 10, y0], [x0 + 10, y1]], 2); line([[x1 - 10, y0], [x1 - 10, y1]], 2)
    # ランドセル：大きなふた、縁の縫い目、下の金具
    x0, y0, x1, y1 = TILE['rand']; s = slice(y0, y1), slice(x0, x1); g[s] = .25 * (1 + n2[s] * .5); h[s] = n[s] * .5; shade('rand', .3); r = rrect(x0 + 12, y0 - 40, x1 - 12, y1 - 34, 34); line(r, 4, .45, -1.2); stitch(rrect(x0 + 22, y0 - 40, x1 - 22, y1 - 44, 28)); cv2.rectangle(a, (x0 + 104, y1 - 46), (x1 - 104, y1 - 20), 0., -1); cv2.rectangle(g, (x0 + 104, y1 - 46), (x1 - 104, y1 - 20), .55, -1)
    x0, y0, x1, y1 = TILE['leather']; s = slice(y0, y1), slice(x0, x1); g[s] = .25 * (1 + n2[s] * 1.2 + n[s] * .3); h[s] = blur(n, 1.5)[s] * 3; shade('leather', .4); line([[x0 + 8, y0 + 100], [x0 + 60, y0 + 124], [x1 - 60, y0 + 124], [x1 - 8, y0 + 100]], 4, .6, -1.4); stitch(rrect(x0 + 8, y0 + 8, x1 - 8, y1 - 8, 10)); cv2.rectangle(a, (x0 + 137, y0 + 112), (x0 + 163, y0 + 140), 0., -1); cv2.rectangle(g, (x0 + 137, y0 + 112), (x0 + 163, y0 + 140), .5, -1)
    x0, y0, x1, y1 = TILE['web']; s = slice(y0, y1), slice(x0, x1); h[s] = np.sin(y[s] * 1.05) * .5; g[s] = .22 * (1 + n[s] * .3 + .12 * np.sin(y[s] * 1.05)); [line([[q, y0], [q, y1]], 2, .5) for q in (x0 + 5, x1 - 5)]
    x0, y0, x1, y1 = TILE['cap']; [line([[x0 + 40 * i, y0], [x0 + 40 * i, y1]], 2, .5) for i in range(7)]; [stitch([[x0 + 40 * i + d, y0], [x0 + 40 * i + d, y1]]) for i in range(7) for d in (-5, 5) if x0 + 40 * i + d > x0 and x0 + 40 * i + d < x1]; line([[x0, y1 - 16], [x1, y1 - 16]], 2, .4)
    x0, y0, x1, y1 = TILE['knit']; s = slice(y0, y1), slice(x0, x1); w = np.abs(np.sin((x[s] - x0) * np.pi / 7)) ; k = np.sin((y[s] - y0) * 2 * np.pi / 7 + w * 2); g[s] = .25 * (.78 + .3 * w + .12 * k); h[s] = w * 1.6 + k * .5; q = np.isin(((y[s] - y0) // 11).astype(int) % 9, (4, 5, 7)); e = (x[s] - x0) / (x1 - x0); g[s] *= 1 - .55 * np.maximum(sm(.05, 0, e), sm(.95, 1, e)); a[s] = np.where(q, 0, 1); g[s] = np.where(q, g[s] * 2.9, g[s])
    x0, y0, x1, y1 = TILE['tote']; s = slice(y0, y1), slice(x0, x1); g[s] = .25 * (1 + n[s] * .5 + n2[s] * 1.1); shade('tote', .25); line([[x0, y0 + 26], [x1, y0 + 26]], 2, .4); stitch([[x0, y0 + 30], [x1, y0 + 30]]); [line([[x0 + q, y0], [x0 + q, y0 + 60]], 14, .14, .8) for q in (90, 210)]
    x0, y0, x1, y1 = TILE['mask']; s = slice(y0, y1), slice(x0, x1); a[s] = 0; v = (y[s] - y0) / (y1 - y0); g[s] = .80 * (1 + n[s] * .06); 
    for q in (.36, .5, .64): m = np.exp(-((v - q) / .022) ** 2); g[s] *= 1 - m * .16; h[s] -= m * .9
    for t, c in (('dark', .012), ('steel', .4)): x0, y0, x1, y1 = TILE[t]; a[y0:y1, x0:x1] = 0; g[y0:y1, x0:x1] = c; h[y0:y1, x0:x1] = 0
    x0, y0, x1, y1 = TILE['brim']; [stitch([[x0, q], [x1, q]]) for q in range(y0 + 12, y1 - 6, 12)]
    gx, gy = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3) / 8, cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3) / 8; nr = np.dstack([-gx * .9, gy * .9, np.ones_like(h)]); nr /= np.linalg.norm(nr, axis=2, keepdims=True); I = np.full((Z, Z, 3), .5, np.float32); A = np.zeros((Z, Z), np.float32); NR = np.full((Z, Z, 3), [.5, .5, 1], np.float32)
    I[:S0, :S0] = srgb(np.clip(g, 0, 1))[..., None]; A[:S0, :S0] = a; NR[:S0, :S0] = nr * .5 + .5; return dict(img=I, a=A, nr=NR, k=.5)

def uvt(t, s, u): x0, y0, x1, y1 = TILE[t]; s, u = np.clip(s, 0, 1), np.clip(u, 0, 1); return np.stack([x0 + 3 + s * (x1 - x0 - 6), y0 + 3 + u * (y1 - y0 - 6)], -1) / Z

def hit(A, o, d):  # 三角形の束 A と光線の交点までの距離
    e1, e2 = A[:, 1] - A[:, 0], A[:, 2] - A[:, 0]; h = np.cross(d, e2); a = (e1 * h).sum(1); a = np.where(np.abs(a) < 1e-12, 1e-12, a); q = o - A[:, 0]; u = (q * h).sum(1) / a; c = np.cross(q, e1); v = (c @ d) / a; t = (e2 * c).sum(1) / a; return t[(u >= -1e-4) & (v >= -1e-4) & (u + v <= 1.0001) & (t > 0)]

class Gear:
    def __init__(s, p, J, sex, sheet_id):
        s.J, s.sh, s.out = J, sheet_id, []; dom = p['W'].argmax(1); arm = np.isin(dom, [KI[x + y] for x in 'LR' for y in (' UpperArm', ' Forearm', ' Hand')]); s.k = p['P'][:, 1].max() / 1.7
        s.body = p; T = p['T']; torso = ~arm[T].any(1) & (p['slot'][T] != 2).all(1); s.A = p['P'][T[torso]]; s.tv = np.unique(T[torso]); s.tree = cKDTree(p['P'][s.tv])
        hd = (p['slot'] == 2) & (p['kind'] == 0); s.head = p['P'][hd]; s.huv = p['uv'][hd]
    def ray(s, o, d, tris=None, far=True):  # いちばん外側（far）の当たり
        o, d = np.broadcast_arrays(np.atleast_2d(o).astype(float), np.atleast_2d(d).astype(float)); R = np.full(len(o), np.nan)
        for i in range(len(o)):
            t = hit(s.A if tris is None else tris, o[i], d[i])
            if len(t): R[i] = t.max() if far else t.min()
        return R
    def add(s, acc, P, T, uv, w=None, rgh=.6, slot=3, N=None, flip=False):
        P, T = np.asarray(P, float), np.asarray(T); T = T[:, ::-1] if flip else T; n = len(P)
        if N is None:
            fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); q = np.unique(np.round(P, 5), axis=0, return_inverse=True)[1].reshape(-1); N = np.zeros((q.max() + 1, 3))
            for i in range(3): np.add.at(N, q[T[:, i]], fn)
            N = N[q]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
        W = np.zeros((n, 23))
        if w is None:  # 近くの服と同じ動き
            d, i = s.tree.query(P, k=6); r = 1 / (d + .004); W[:] = (s.body['W'][s.tv[i]] * r[..., None]).sum(1) / r.sum(1)[:, None]; W[:, [KI[x + y] for x in 'LR' for y in (' UpperArm', ' Forearm', ' Hand')]] *= .25; W /= W.sum(1, keepdims=True)
        else:
            for b, x in w.items(): W[:, KI[b]] = x
        s.out.append(dict(P=P, N=N, uv=np.asarray(uv, float), W=W, T=T.astype(int), slot=np.full(n, slot), kind=np.zeros(n, int), acc=np.full(n, acc), rgh=np.full(n, rgh), sh=np.full(n, s.sh)))
    def bag(s, acc, c, ax, size, tiles, w, p=6., n=4, rgh=.6, taper=0., bulge=0.):
        """角の丸い箱。ax=(外向き, 横, 上) の軸、size=(厚み, 幅, 高さ)"""
        g = np.linspace(-1, 1, n + 1); g = np.sign(g) * np.abs(g) ** .7; Pn = []; Tn = []; U = []; ax = np.array(ax, float); m = 0
        for f, (a, b, c0, sg) in enumerate([(0, 1, 2, 1), (0, 1, 2, -1), (1, 0, 2, 1), (1, 0, 2, -1), (2, 1, 0, 1), (2, 1, 0, -1)]):
            q, r = np.meshgrid(g, g, indexing='ij'); X = np.zeros((n + 1, n + 1, 3)); X[..., a] = sg; X[..., b] = q; X[..., c0] = r; L = (np.abs(X) ** p).sum(-1) ** (1 / p); X /= L[..., None]; X = X.reshape(-1, 3)
            if a == 2: u, v = (q + 1) / 2, (r + 1) / 2
            else: u, v = (q + 1) / 2, (1 - r) / 2
            U.append(uvt(tiles[0 if f == 0 else 2 if a == 0 else 3 if f == 4 and len(tiles) > 3 else 1], u.ravel(), v.ravel() if a != 2 else v.ravel() * .15))
            X[:, 1] *= 1 - taper * (X[:, 2] + 1) / 2; X[:, 0] *= 1 + bulge * (1 - X[:, 2] ** 2) * (X[:, 0] > 0); Pn.append(X * np.array(size) / 2); i = np.arange((n + 1) ** 2).reshape(n + 1, n + 1); A, B, C, D = i[:-1, :-1].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(), i[:-1, 1:].ravel(); t = np.r_[np.c_[A, B, C], np.c_[A, C, D]]; Tn.append(t + m); m += (n + 1) ** 2
        Q = np.concatenate(Pn); T = np.concatenate(Tn); fn = np.cross(Q[T[:, 1]] - Q[T[:, 0]], Q[T[:, 2]] - Q[T[:, 0]]); bad = (fn * Q[T].mean(1)).sum(1) < 0; T[bad] = T[bad][:, ::-1]; P = np.array(c) + Q @ ax
        if np.linalg.det(ax) < 0: T = T[:, ::-1]
        s.add(acc, P, T, np.concatenate(U), w, rgh)
    def strip(s, acc, C, Nn, wd, tile='web', th=.006, w=None, rgh=.7, closed=False, rep=6.):  # 帯：中心線 C と外向き Nn
        C, Nn = np.asarray(C, float), np.asarray(Nn, float); n = len(C); t = (np.roll(C, -1, 0) - np.roll(C, 1, 0)) if closed else np.gradient(C, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; b = np.cross(t, Nn); b /= np.linalg.norm(b, axis=1, keepdims=True) + 1e-9; Nn = np.cross(b, t); wd = np.broadcast_to(wd, (n,))[:, None]
        R = np.stack([C - b * wd / 2, C - b * wd * .44 + Nn * th, C + b * wd * .44 + Nn * th, C + b * wd / 2], 1); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; v = np.abs(((L * rep / 2) % 1) * 2 - 1); T = []
        for i in range(n if closed else n - 1):
            j = (i + 1) % n
            for k in range(3): a, b_, c, d = i * 4 + k, i * 4 + k + 1, j * 4 + k + 1, j * 4 + k; T += [[a, b_, c], [a, c, d]]
        T = np.array(T); P = R.reshape(-1, 3); fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); m = (fn * Nn[T[:, 0] // 4]).sum(1).sum() < 0; s.add(acc, P, T, uvt(tile, np.tile([0, .06, .94, 1], n), np.repeat(v, 4)), w, rgh, flip=m)
    def wrap(s, o, d, off): r = s.ray(o, d); ok = ~np.isnan(r); r = np.interp(np.arange(len(r)), np.where(ok)[0], r[ok]); return o + d * (r + off)[:, None]

    # ---- それぞれの持ち物 ----
    def backpack(s, kid=False, size=None, tiles=('front', 'side', 'side')):
        k = s.k; J = s.J; top = J[KI['Spine2']][1] + (.155 if not kid else .15) * k; w, h, d = size or ((.29 * k, .43 * k, .15 * k) if not kid else (.235, .29, .16)); y = np.linspace(top - h * .85, top - h * .1, 5); zz = np.linspace(-w * .3, w * .3, 4); cx = J[KI['Spine1']][0]
        o = np.array([[cx, a, b] for a in y for b in zz]); r = s.ray(o, np.tile([-1., 0, 0], (len(o), 1))); bx = cx - np.nanpercentile(r, 85); s.bag(BACK, [bx - d / 2 + .006, top - h / 2, 0], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [d, w, h], tiles if not kid else ('rand', 'leather', 'leather'), {'Spine2': .7, 'Spine1': .3}, p=5 if not kid else 9, rgh=.7 if not kid else .42, taper=.12 if not kid else 0, bulge=.18 if not kid else .05)
        for sg in (1, -1):  # 肩ひも：背中の上 → 肩 → 胸 → わきの下 → 背中の下
            z0 = .088 * k; yc = J[KI['Spine2']][1] - .02 * k; th = np.radians(np.linspace(140, -28, 11)); zc = np.interp(np.degrees(th), [-28, 40, 90, 140], [.118 * k, .10 * k, z0, z0 * .8]); C = s.wrap(np.c_[np.full(11, cx), np.full(11, yc), zc * sg], np.c_[np.cos(th), np.sin(th), np.zeros(11)], .007); C = np.vstack([[bx - .01, top - .03 * k, z0 * .8 * sg], C[(C[:, 0] > bx - .02)]])
            ph = np.radians(np.linspace(40, 150, 6)); yl = np.linspace(C[-1, 1] - .05 * k, top - h * .86, 6); D = s.wrap(np.c_[np.full(6, cx), yl, np.zeros(6)], np.c_[np.cos(ph), np.zeros(6), np.sin(ph) * sg], .006); C = np.vstack([C, D[D[:, 0] > bx - .005], [bx - .01, top - h * .88, w * .4 * sg]]); 
            L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; C = np.stack([np.interp(np.linspace(0, L[-1], 17), L, C[:, i]) for i in range(3)], 1)
            for _ in range(2): C[1:-1] = (C[:-2] + C[1:-1] * 2 + C[2:]) / 4
            ce = np.array([cx, 0, 0]); Nn = C - np.c_[np.full(len(C), cx), np.minimum(C[:, 1], yc), C[:, 2] * .55]; Nn /= np.linalg.norm(Nn, axis=1, keepdims=True); wd = np.where(np.arange(len(C)) < len(C) * .62, .052, .028) * k; s.strip(BACK, C, Nn, wd, th=.010 * k)
    def shoulder(s, size=(.26, .19, .075), tiles=('leather', 'web', 'leather'), sg=-1, az=112, drop=.0, rgh=.5):  # 斜めがけ
        k = s.k; J = s.J; h = J[KI['Pelvis']]; a = np.radians(az); dr = np.array([np.cos(a), 0, np.sin(a) * sg]); hip = h + [0, .02 * k - drop, 0]; low = hip + dr * s.ray(hip, dr)[0]; up = np.array([J[KI['Neck']][0] - .005, J[KI['Neck']][1] - .02 * k, -sg * .085 * k]); c = (low + up) / 2; e1 = low - up; L = np.linalg.norm(e1); e1 /= L; nn = np.cross(e1, [1., 0, 0]); nn /= np.linalg.norm(nn); e2 = np.cross(nn, e1); t = np.linspace(0, 2 * np.pi, 48, endpoint=False); d = np.outer(np.cos(t), e1) + np.outer(np.sin(t), e2); r = s.ray(np.tile(c, (48, 1)), d); r = np.where(np.isnan(r), np.nanmedian(r), r); q = np.c_[r * np.cos(t), r * np.sin(t)] * 1.0; H = ConvexHull(q); V = q[H.vertices]
        L_ = np.vstack([V, V[:1]]); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L_, axis=0), axis=1))]; u = np.linspace(0, l[-1], 24, endpoint=False); V = np.c_[np.interp(u, l, L_[:, 0]), np.interp(u, l, L_[:, 1])]; rr = np.linalg.norm(V, axis=1, keepdims=True); V = V * (rr + .006) / rr; C = c + V[:, :1] * e1 + V[:, 1:] * e2; Nn = (V[:, :1] * e1 + V[:, 1:] * e2) / rr; s.strip(SIDE, C, Nn, .032 * k, th=.006, closed=True)
        w_, h_, d_ = np.array(size) * k; ct = low + dr * (d_ / 2 + .008) + [0, -h_ * .34, 0]; s.bag(SIDE, ct, [dr, np.cross([0, 1, 0], dr), [0, 1, 0]], [d_, w_, h_], tiles, {'Pelvis': .6, 'Spine': .4}, p=5, rgh=rgh, bulge=.1)
    def handbag(s, size=(.38, .27, .075), tiles=('leather', 'web', 'leather'), handle=.09, rgh=.45, taper=0., p=7):
        g = s.J[KI['Bag']]; w, h, d = size; k = s.k; ct = g + [0, -handle - h / 2, 0]; s.bag(HAND, ct, [[0, 0, -1], [1, 0, 0], [0, 1, 0]], [d, w, h], tiles, {'Bag': 1}, p=p, n=3, rgh=rgh, taper=taper)
        for dz in (-1, 1):
            a = np.linspace(0, np.pi, 8); hw = w * .19 if handle < .14 else w * .24; C = np.c_[g[0] - np.cos(a) * hw, ct[1] + h / 2 - .012 + (handle + .012) * np.sin(a) ** (.45 if handle < .14 else .7), g[2] + dz * d * .22 * (1 - np.sin(a) * .85)]; s.strip(HAND, C, np.tile([0, 0, float(dz)], (8, 1)), .014 if handle < .14 else .022, tile='web' if handle >= .14 else 'leather', th=.006, w={'Bag': 1})
    def cap(s, brim=False):
        P, uv = s.head, s.huv; e = P[(uv[:, 0] > .19) & (uv[:, 0] < .35) & (uv[:, 1] > .85)]; ey = e[:, 1].mean(); top = P[:, 1].max(); hh = P[P[:, 1] > ey + .02]; cz = 0.; x0, x1 = hh[:, 0].min(), hh[:, 0].max(); cx = (x0 + x1) / 2; a = (x1 - x0) / 2 + .008; b = np.abs(hh[:, 2]).max() + .008; yb = ey + .034; c = top - yb + .012
        for _ in range(40):  # 頭が出ないところまで広げる
            q = np.c_[(hh[:, 0] - cx) / a, np.maximum(hh[:, 1] - yb, 0) / c, hh[:, 2] / b]; o = (np.abs(q) ** 2.35).sum(1)
            if (o > 1).mean() < .01: break
            a *= 1.008; b *= 1.008; c *= 1.01
        na, ne = 24, 6; az = np.linspace(0, 2 * np.pi, na + 1); el = np.linspace(0, np.pi / 2, ne + 1); X = []; U = []
        for j, t in enumerate(el):
            r = np.cos(t) ** (2 / 2.35) if t < np.pi / 2 - .01 else 0; y = np.sin(t) ** (2 / 2.35); tilt = (.018 * np.cos(az) - .012) * (1 - y); X.append(np.c_[cx + a * r * np.cos(az), yb + c * y + tilt, b * r * np.sin(az)]); U.append(uvt('cap', np.abs(((az / (2 * np.pi) + 1 / 12) * 6 / 6) % 1), np.full(na + 1, 1 - y)))
        i = np.arange((na + 1) * (ne + 1)).reshape(ne + 1, na + 1); A, B, C, D = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); T = np.r_[np.c_[A, C, B], np.c_[A, D, C]]; P_ = np.concatenate(X); T = T[(np.linalg.norm(P_[T[:, 0]] - P_[T[:, 1]], axis=1) > 1e-6) & (np.linalg.norm(P_[T[:, 1]] - P_[T[:, 2]], axis=1) > 1e-6) & (np.linalg.norm(P_[T[:, 2]] - P_[T[:, 0]], axis=1) > 1e-6)]; s.add(CAP, P_, T, np.concatenate(U), {'Head': 1}, .8)
        # つば
        m = 25 if brim else 11; t = np.linspace(-np.pi, np.pi, m) if brim else np.linspace(-1.12, 1.12, m); X = []; U = []
        for j, f in enumerate((0, .5, 1)):
            rx, rz = a, b; L = (.062 if brim else .076 * np.sqrt(np.maximum(1 - (t / 1.12) ** 2, 0)) + .001) * f; y = yb + (.018 * np.cos(t) - .012) - (.030 * f if brim else -.006 + (.022 + .030 * np.sin(t) ** 2) * f * (L / (.076 * f + 1e-6)) ** .5); rx, rz = rx * (.99 if f == 0 else 1), rz * (.99 if f == 0 else 1); X.append(np.c_[cx + (rx + L) * np.sign(np.cos(t)) * np.abs(np.cos(t)) ** .92, y, (rz + (L if brim else L * .55)) * np.sin(t) if brim else (rz * .995 + L * .25) * np.sin(t)]); U.append(uvt('brim', (t - t[0]) / np.ptp(t), np.full(m, f)))
        i = np.arange(m * 3).reshape(3, m); A, B, C, D = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); s.add(CAP, np.concatenate(X), np.r_[np.c_[A, B, C], np.c_[A, C, D]], np.concatenate(U), {'Head': 1}, .8)
        s.rim = yb
    def scarf(s):
        J, k = s.J, s.k; n = 20; t = np.linspace(0, 2 * np.pi, n + 1); yc = J[KI['Neck']][1] + .028 * k; o = np.c_[np.full(n + 1, J[KI['Neck']][0] + .012), yc - .020 * np.cos(t) * k, np.zeros(n + 1)]; d = np.c_[np.cos(t), np.zeros(n + 1), np.sin(t)]; A = s.head[:0]; hp = s.body; T = hp['T']; q = (hp['P'][T][..., 1].max(1) < J[KI['Head']][1] + .01) & (hp['kind'][T].max(1) == 0); r = np.nan_to_num(s.ray(o, d, hp['P'][T[q]]), nan=.07); r = np.clip(r, .055 * k, .088 * k); r = (np.roll(r[:-1], 1) + r[:-1] + np.roll(r[:-1], -1)) / 3; r = np.r_[r, r[0]]
        X = []; U = []; pr = [(-.004, -.040), (.017, -.034), (.026, 0.), (.019, .032), (.002, .040)]
        for j, (dr, dy) in enumerate(pr): X.append(o + d * (r + dr + (.012 if dy < 0 else 0))[:, None] + np.c_[np.zeros(n + 1), np.full(n + 1, dy * k) + .004 * np.sin(t * 3 + j), np.zeros(n + 1)]); U.append(uvt('knit', np.full(n + 1, j / 4), t / (2 * np.pi)))
        i = np.arange((n + 1) * 5).reshape(5, n + 1); A, B, C, D = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); s.add(SCARF, np.concatenate(X), np.r_[np.c_[A, C, B], np.c_[A, D, C]], np.concatenate(U), {'Spine2': .55, 'Neck': .45}, .9)
        for sg, ln in ((1, .43), (-1, .37)):  # 胸に垂れる両端
            m = 9; y = np.linspace(yc - .045 * k, yc - ln * k, m); X = []; U = []
            for j, f in enumerate((-1, -.33, .33, 1)):
                z = sg * np.linspace(.050, .078, m) * k + f * np.linspace(.040, .062, m) * k; r = s.ray(np.c_[np.full(m, J[KI['Spine2']][0]), y, z], np.tile([1., 0, 0], (m, 1))); r = np.interp(np.arange(m), np.where(~np.isnan(r))[0], r[~np.isnan(r)]); x = J[KI['Spine2']][0] + r; x = np.maximum.accumulate(x) if False else x; x[1:] = np.maximum(x[1:], x[:-1] - .012); X.append(np.c_[x + .014 + .006 * (abs(f) < .5) + .003 * np.sin(np.arange(m) * 1.3 + j * 2 + sg), y, z]); U.append(uvt('knit', np.full(m, (f + 1) / 2), np.linspace(.1, 1, m)))
            i = np.arange(m * 4).reshape(4, m); A, B, C, D = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); P_ = np.concatenate(X); T = np.r_[np.c_[A, B, C], np.c_[A, C, D]]; fn = np.cross(P_[T[0, 1]] - P_[T[0, 0]], P_[T[0, 2]] - P_[T[0, 0]]); s.add(SCARF, P_, T, np.concatenate(U), None, .9, flip=fn[0] < 0)
    def glasses(s):
        P, uv = s.head, s.huv; e = P[(uv[:, 0] > .19) & (uv[:, 0] < .35) & (uv[:, 1] > .85)]; T = []
        for sg in (1, -1):
            q = e[e[:, 2] * sg > 0]; c = q.mean(0); xf = q[:, 0].max() + .013; w, h = .0255, .0165; t = np.linspace(0, 2 * np.pi, 17); r = (np.abs(np.cos(t)) ** 3.2 + np.abs(np.sin(t)) ** 3.2) ** (-1 / 3.2); zc = c[2] + sg * .001; C = np.c_[xf - .010 * ((np.abs(zc + w * r * np.cos(t)) / .055) ** 2), c[1] - .003 + h * r * np.sin(t), zc + w * r * np.cos(t)]
            Nn = np.c_[np.zeros(17), np.sin(t), np.cos(t)]; s.strip(GLASS, C[:-1], np.tile([1., 0, 0], (16, 1)), .0034, tile='dark', th=.002, w={'Head': 1}, rgh=.3, closed=True)
            a = np.array([xf - .010, c[1] + .006, sg * (abs(zc) + w)]); side = P[(np.abs(P[:, 1] - a[1]) < .02) & (P[:, 2] * sg > .04)]; zs = np.abs(side[:, 2]).max(); ear = np.array([a[0] - .100, a[1] - .004, sg * (zs - .002)]); mid = np.array([a[0] - .045, a[1], sg * max(np.abs(side[np.abs(side[:, 0] - a[0] + .045) < .02][:, 2]).max(initial=.06) + .003, abs(a[2]))]); s.strip(GLASS, np.array([a, (a + mid) / 2 + [0, 0, sg * .002], mid, ear, ear + [-.012, -.02, -sg * .004]]), np.tile([0, 0, float(sg)], (5, 1)), .004, tile='dark', th=.0015, w={'Head': 1}, rgh=.3)
            T.append(np.array([C[:, 0].max(), c[1] + .003, zc - sg * w]))
        s.strip(GLASS, np.array([T[0], (T[0] + T[1]) / 2 + [.003, .003, 0], T[1]]), np.tile([1., 0, 0], (3, 1)), .004, tile='dark', th=.002, w={'Head': 1}, rgh=.3)
    def mask(s):  # 顔の絵の座標に格子を置き、顔の表面を写し取ってからならす
        p = s.body; T = p['T']; uv = p['uv']; hd = (p['slot'] == 2) & (p['kind'] == 0) & (uv[:, 1] < .6) & (np.abs(uv[:, 0] - .5) < .24) & (uv[:, 1] > .24); t = T[hd[T].all(1)]; a, b, c = (uv[t[:, i]] for i in range(3)); na, nb = 13, 9; X = []; NN = []; U = []; den = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (b[:, 1] - a[:, 1]); den = np.where(np.abs(den) < 1e-12, 1e-12, den)
        for j in range(nb):
            f = j / (nb - 1)
            for i in range(na):
                g = i / (na - 1) * 2 - 1; hw = .062 + .088 * np.sin(np.pi * min(1, .12 + f * .95)) ** .6; q = np.array([.5 + g * hw, .306 + .196 * f - .020 * (1 - f) * -abs(g) - .030 * f * g * g]); w1 = ((q[0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (q[1] - a[:, 1])) / den; w2 = ((b[:, 0] - a[:, 0]) * (q[1] - a[:, 1]) - (q[0] - a[:, 0]) * (b[:, 1] - a[:, 1])) / den; k = np.minimum(np.minimum(w1, w2), 1 - w1 - w2).argmax(); w = np.array([1 - w1[k] - w2[k], w1[k], w2[k]]); X.append(w @ p['P'][t[k]]); NN.append(w @ p['N'][t[k]]); U.append(uvt('mask', i / (na - 1), f))
        Q0 = np.array(X); nn = np.array(NN); nn /= np.linalg.norm(nn, axis=1, keepdims=True); G = Q0.reshape(nb, na, 3); n_ = nn.reshape(nb, na, 3); mg = .0042 + .0095 * np.exp(-(np.linspace(-1, 1, na)[None] / .22) ** 2 - ((np.linspace(0, 1, nb)[:, None] - .30) / .17) ** 2); Q = G + n_ * .006
        for _ in range(26):
            R = Q.copy(); R[1:-1, 1:-1] = (Q[:-2, 1:-1] + Q[2:, 1:-1] + Q[1:-1, :-2] + Q[1:-1, 2:]) / 4; R[0, 1:-1] = (Q[0, :-2] + Q[0, 2:]) / 2; R[-1, 1:-1] = (Q[-1, :-2] + Q[-1, 2:]) / 2; R[1:-1, 0] = (Q[:-2, 0] + Q[2:, 0]) / 2; R[1:-1, -1] = (Q[:-2, -1] + Q[2:, -1]) / 2; g = ((R - G) * n_).sum(-1); Q = R + n_ * np.maximum(mg - g, 0)[..., None]
        i = np.arange(na * nb).reshape(nb, na); A, B, C, D = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); T_ = np.r_[np.c_[A, B, C], np.c_[A, C, D]]; q = Q.reshape(-1, 3); fn = np.cross(q[T_[:, 1]] - q[T_[:, 0]], q[T_[:, 2]] - q[T_[:, 0]]); s.add(MASK, q, T_, np.array(U), {'Head': 1}, .85, flip=(fn * nn[T_[:, 0]]).sum() < 0)
        for e, us in ((0, -1), (-1, 1)):  # 耳のひも
            h = s.head; ear = h[(np.abs(s.huv[:, 0] - (.5 + .245 * us)) < .03) & (np.abs(s.huv[:, 1] - .33) < .03)]
            if len(ear) == 0: continue
            sg = np.sign(ear[:, 2].mean()); ep = ear.mean(0) + [.004, .004, sg * .004]
            for a in (Q[1, e], Q[-2, e]): s.strip(MASK, np.array([a, a * .5 + ep * .5 + [0, 0, sg * .006], ep]), np.tile([0, 0, float(sg)], (3, 1)), .004, tile='mask', th=.001, w={'Head': 1}, rgh=.85)
