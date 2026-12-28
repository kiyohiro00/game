# 展開図への描きこみ。どの点が車体のどこかを先に求めておき、図形までの距離から色・つや・凹凸を塗る
import os; os.environ.setdefault('NUMBA_NUM_THREADS', '2')
import numpy as np, numba as nb
from scipy.ndimage import distance_transform_edt, gaussian_filter


@nb.njit(cache=False)
def raster(uv, F, A, W, H, sc, u0, v0):
    out = np.full((H, W, A.shape[1]), np.nan, np.float32)
    for t in range(len(F)):
        a, b, c = F[t]; x0, y0 = (uv[a, 0] - u0) * sc, (uv[a, 1] - v0) * sc; x1, y1 = (uv[b, 0] - u0) * sc, (uv[b, 1] - v0) * sc; x2, y2 = (uv[c, 0] - u0) * sc, (uv[c, 1] - v0) * sc; d = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
        if abs(d) < 1e-9: continue
        for j in range(max(0, int(min(y0, y1, y2) - .5)), min(H, int(max(y0, y1, y2) + 1.5))):
            for i in range(max(0, int(min(x0, x1, x2) - .5)), min(W, int(max(x0, x1, x2) + 1.5))):
                px, py = i + .5, j + .5; w1 = ((px - x0) * (y2 - y0) - (x2 - x0) * (py - y0)) / d; w2 = ((x1 - x0) * (py - y0) - (px - x0) * (y1 - y0)) / d; w0 = 1 - w1 - w2
                if w0 > -1e-4 and w1 > -1e-4 and w2 > -1e-4:
                    for k in range(A.shape[1]): out[j, i, k] = w0 * A[a, k] + w1 * A[b, k] + w2 * A[c, k]
    return out


@nb.njit(parallel=True, cache=False)
def polydist(X, Y, P, closed):
    """折れ線までの距離。閉じた図形なら中が負"""
    H, W = X.shape; out = np.empty((H, W), np.float32); n = len(P); m = n if closed else n - 1
    for j in nb.prange(H):
        for i in range(W):
            x, y = X[j, i], Y[j, i]; best = 1e9; ins = False
            for k in range(m):
                ax, ay = P[k, 0], P[k, 1]; bx, by = P[(k + 1) % n, 0], P[(k + 1) % n, 1]; dx, dy = bx - ax, by - ay; l = dx * dx + dy * dy
                t = 0. if l == 0 else min(1., max(0., ((x - ax) * dx + (y - ay) * dy) / l)); ex, ey = x - ax - t * dx, y - ay - t * dy; q = ex * ex + ey * ey
                if q < best: best = q
                if closed and ((ay > y) != (by > y)) and x < (bx - ax) * (y - ay) / (by - ay) + ax: ins = not ins
            r = np.sqrt(best); out[j, i] = -r if ins else r
    return out


def rnd(P, r=.02, n=6):
    """角を丸めた多角形。点に3つ目の値があれば、その角の半径"""
    P = [tuple(p) for p in P]; o = []; m = len(P)
    for i in range(m):
        a, b, c = np.array(P[i - 1][:2], float), np.array(P[i][:2], float), np.array(P[(i + 1) % m][:2], float); q = P[i][2] if len(P[i]) > 2 else r; u, v = a - b, c - b; lu, lv = np.linalg.norm(u), np.linalg.norm(v); u, v = u / (lu + 1e-12), v / (lv + 1e-12); co = np.clip(u @ v, -1, 1); h = np.arccos(co) / 2
        if q <= 0 or h > 1.55: o.append(b); continue
        d = min(q / np.tan(h), lu * .49, lv * .49); s, e = b + u * d, b + v * d
        for t in np.linspace(0, 1, n): o.append((1 - t) ** 2 * s + 2 * t * (1 - t) * b + t * t * e)
    return np.array(o)


def spl(P, closed=False, n=8):
    """点を通るなめらかな線"""
    P = np.array([p[:2] for p in P], float); m = len(P); o = []
    if closed: Q = np.concatenate([P[-1:], P, P[:2]]); k = m
    else: Q = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]); k = m - 1
    for i in range(k):
        a, b, c, d = Q[i:i + 4]; t = np.linspace(0, 1, n, endpoint=False)[:, None]; o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    if not closed: o.append(P[-1:])
    return np.concatenate(o)


def ell(cx, cy, rx, ry=None, n=36, a=0): t = np.linspace(0, 2 * np.pi, n, endpoint=False); x, y = rx * np.cos(t), (ry or rx) * np.sin(t); c, s = np.cos(a), np.sin(a); return np.stack([cx + x * c - y * s, cy + x * s + y * c], -1)
def box(cx, cy, w, h, r=0): return rnd([(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2)], r)


# 材質: 色(sRGB), 塗装, 粗さ(窓では光の通しやすさ), 透明(1=窓 .5=灯火のレンズ)
MAT = dict(paint=((1, 1, 1), 1, .40, 0), plastic=((.17, .17, .175), 0, .60, 0), dark=((.075, .075, .08), 0, .75, 0), gloss=((.055, .055, .06), 0, .06, 0), chrome=((.90, .905, .91), 0, .10, 0), satin=((.72, .725, .74), 0, .28, 0), glass=((.06, .07, .07), 0, .92, 1), privacy=((.06, .06, .065), 0, .30, 1),
  rubber=((.09, .09, .092), 0, .85, 0), white=((.88, .88, .87), 0, .45, 0), lens=((.10, .10, .11), 0, .05, .5), red=((.62, .03, .035), 0, .05, .5), redd=((.30, .012, .016), 0, .05, .5), amber=((.85, .38, .05), 0, .05, .5), clear=((.70, .71, .72), 0, .05, .5), steel=((.50, .50, .51), 0, .55, 0), body=((.90, .90, .89), 0, .36, 0), alu=((.66, .67, .68), 0, .30, 0))


class Chart:
    """1枚の展開図。sc=1mあたりの画素数"""
    @classmethod
    def plane(cls, u0, u1, v0, v1, sc, SS=2):
        """平らな板（車輪・ナンバー・見本など）"""
        P = np.array([[u0, v0, 0], [u1, v0, 0], [u1, v1, 0], [u0, v1, 0]], float); m = dict(p=P, n=np.tile([0, 0, 1.], (4, 1)), uv=P[:, :2], ch=np.array(['p'] * 4), f=np.array([[0, 1, 2], [0, 2, 3]])); return cls(m, 'p', sc, 0, SS)

    def __init__(s, m, ch, sc, pad=.03, SS=2, body=None):
        s.body = body
        q = m['ch'][m['f'][:, 0]] == ch; F = m['f'][q]; uv = m['uv']; a = uv[np.unique(F)]; s.u0, s.v0 = a.min(0) - pad; s.u1, s.v1 = a.max(0) + pad; s.sc = sc; s.SS = SS; s.w, s.h = [int(np.ceil((e - b) * sc / 4)) * 4 for b, e in ((s.u0, s.u1), (s.v0, s.v1))]
        S = sc * SS; s.S = S; f = raster(uv.astype(np.float64), F.astype(np.int64), np.concatenate([m['p'], m['n']], 1).astype(np.float64), s.w * SS, s.h * SS, S, s.u0, s.v0); bad = np.isnan(f[..., 0]); s.ok = ~bad
        i = distance_transform_edt(bad, return_distances=False, return_indices=True); f = f[i[0], i[1]]; s.X, s.Y, s.Z = (f[..., k] for k in range(3)); s.N = f[..., 3:6]; s.U = ((np.arange(s.w * SS) + .5) / S + s.u0)[None].repeat(s.h * SS, 0).astype(np.float32); s.V = ((np.arange(s.h * SS) + .5) / S + s.v0)[:, None].repeat(s.w * SS, 1).astype(np.float32)
        sh = s.X.shape; s.a = np.ones(sh + (3,), np.float32); s.pt = np.ones(sh, np.float32); s.r = np.full(sh, .40, np.float32); s.g = np.zeros(sh, np.float32); s.hh = np.zeros(sh, np.float32); s.e = np.zeros(sh + (3,), np.float32); s.ax = ('X', 'Y'); s.clip = None

    def co(s, ax=None): a, b = ax or s.ax; return getattr(s, a), getattr(s, b)
    def d(s, P, ax=None): X, Y = s.co(ax); return polydist(X, Y, np.asarray(P, np.float64), True)
    def dl(s, P, ax=None): X, Y = s.co(ax); return polydist(X, Y, np.asarray(P, np.float64), False)
    def cov(s, d): m = np.clip(.5 - d * s.S, 0, 1); return m if s.clip is None else m * s.clip

    def fill(s, d, mat=None, col=None, rough=None, k=1, glass=None):
        m = s.cov(d) * k; c, p, r, g = MAT[mat] if mat else (None, None, None, None); c = col if col is not None else c
        if c is not None: s.a += (np.asarray(c, np.float32) - s.a) * m[..., None]
        if p is not None: s.pt += (p - s.pt) * m
        r = rough if rough is not None else r; g = glass if glass is not None else g
        if r is not None: s.r += (r - s.r) * m
        if g is not None: s.g += (g - s.g) * m
        return s
    def shade(s, m, k): s.a *= 1 - (1 - k) * (m if s.clip is None else m * s.clip)[..., None]; return s     # 暗くする
    def up(s, d, h, bev=.004): m = np.clip(.5 - d / bev, 0, 1); m = m * m * (3 - 2 * m); s.hh += h * (m if s.clip is None else m * s.clip); return s   # 盛る(負なら掘る)
    def gap(s, d, w=.0045, k=.06): s.fill(d - w / 2, None, col=(k, k, k), rough=.8); s.up(d - w / 2, -.004, .005); s.shade(np.clip(1 - d / (w * 2.2), 0, 1) ** 2, .82); return s   # 板のすき間
    def glow(s, d, v, k=1, soft=0):
        m = (s.cov(d) if not soft else np.clip(-d / soft, 0, 1)) * k
        for i in range(3): s.e[..., i] = np.maximum(s.e[..., i], m * v[i])
        return s

    def text(s, t, x, y, h, col, flip=False, k=1, glow=None, wid=None, bold=.03):
        """文字を描く。flip=左側面用に左右を裏返す"""
        from PIL import Image, ImageDraw, ImageFont
        z = max(8, int(h * s.S)); f = ImageFont.truetype('/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf', z); w = int(f.getlength(t)) + 8; im = Image.new('L', (w, int(z * 1.3))); ImageDraw.Draw(im).text((4, z * .12), t, font=f, fill=255, stroke_width=max(0, int(z * bold)), stroke_fill=255)
        if wid: im = im.resize((int(wid * s.S), im.height), Image.LANCZOS)
        m = np.asarray(im, np.float32)[::-1] / 255; m = m[:, ::-1] if flip else m; i, j = int((x - s.u0) * s.S - m.shape[1] / 2), int((y - s.v0) * s.S - m.shape[0] / 2); g = np.zeros_like(s.r); a, b = max(0, i), max(0, j); e, c = min(g.shape[1], i + m.shape[1]), min(g.shape[0], j + m.shape[0]); g[b:c, a:e] = m[b - j:c - j, a - i:e - i]; g = g * k
        s.a += (np.asarray(col, np.float32) - s.a) * g[..., None]; s.pt *= 1 - g
        if glow is not None:
            for q in range(3): s.e[..., q] = np.maximum(s.e[..., q], g * glow[q])
        return s

    def out(s):
        """縮小して (地の色RGB+塗装の濃さ, 凹凸の傾きxy+粗さ+透明, 光) を返す"""
        SS = s.SS; dn = lambda a: a.reshape(s.h, SS, s.w, SS, *a.shape[2:]).mean((1, 3)); h = gaussian_filter(s.hh, .7); gy, gx = np.gradient(h, 1 / s.S); gx, gy = np.clip(gx, -1.5, 1.5), np.clip(gy, -1.5, 1.5)
        lin = s.a ** 2.2; P = s.pt[..., None]; col = dn(lin * (1 - P)) ** (1 / 2.2); return np.dstack([col, dn((lin * P).mean(-1))]), np.dstack([dn(gx) / 3 + .5, dn(gy) / 3 + .5, dn(s.r), dn(s.g)]), dn(s.e)
    def normals(s, q=4):
        k = s.SS * q
        if s.body is not None:   # 曲面の式から直接もとめる（折れ線がくっきり出る）
            w, h = s.w // q, s.h // q; o = 0
            for a in (k // 4, k * 3 // 4):
                for b in (k // 4, k * 3 // 4): g = np.s_[a::k, b::k]; p = np.stack([s.X[g], s.Y[g], np.abs(s.Z[g])], -1)[:h, :w].astype(float).reshape(-1, 3); m = s.body.normal(p, .002); p = p - m * np.clip(s.body.F(*p.T), -.004, .004)[:, None]; o = o + s.body.normal(p, .002).reshape(h, w, 3)
            o = gaussian_filter(o, (.75, .75, 0)); return o / np.linalg.norm(o, axis=2, keepdims=True)   # 折れ線が階段状にならないよう少しぼかす
        n = s.N[:s.h * s.SS // k * k, :s.w * s.SS // k * k]; n = n.reshape(n.shape[0] // k, k, n.shape[1] // k, k, 3).mean((1, 3)); return n / np.linalg.norm(n, axis=2, keepdims=True)
