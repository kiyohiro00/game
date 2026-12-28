# 車体の形。横・上・前後から見た曲線を組み合わせた「中か外か」の関数 F を作り、
# 特徴線にそろえた格子から光線を飛ばして表面の点と法線を求める（+x=前, +y=上, +z=右。z>=0 の半分だけ作る）
import numpy as np
from scipy.interpolate import PchipInterpolator, Akima1DInterpolator
from scipy.ndimage import gaussian_filter1d


class Cv:
    """点列をつなぐ曲線。s=角の丸み(m)、k: 'l'=直線 'c'=なめらか"""
    def __init__(s, pts, r=0.0, k='l', stop=False):
        p = sorted(pts); x = np.array([a[0] for a in p], float); y = np.array([a[1] for a in p], float)
        a, b = x[0] - .4, x[-1] + .4; s.g = np.arange(a, b, .001)
        if k == 'l' or len(p) < 3:
            v = np.interp(s.g, x, y); m0 = (y[1] - y[0]) / (x[1] - x[0]) if len(p) > 1 else 0; m1 = (y[-1] - y[-2]) / (x[-1] - x[-2]) if len(p) > 1 else 0
        else:
            f = (Akima1DInterpolator(x, y, method='makima') if k == 'c' else PchipInterpolator(x, y)); v = f(np.clip(s.g, x[0], x[-1])); m0, m1 = float(f(x[0], 1)), float(f(x[-1], 1))
        if stop: m0 = 0
        lo, hi = s.g < x[0], s.g > x[-1]; v[lo] = y[0] + (s.g[lo] - x[0]) * m0; v[hi] = y[-1] + (s.g[hi] - x[-1]) * m1
        s.v = gaussian_filter1d(v, r / .001 / 2, mode='nearest') if r else v

    def __call__(s, x): return np.interp(x, s.g, s.v)


def flat(v): return lambda x: np.full(np.shape(x), float(v))


def rmax(a, b, r, p=2.35):
    A, B = np.maximum(a + r, 0), np.maximum(b + r, 0)
    return np.where((A > 0) & (B > 0), (A ** p + B ** p + 1e-30) ** (1 / p) - r, np.maximum(a, b))


def rmin(a, b, r): return -rmax(-a, -b, r)
def sstep(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


class Body:
    def __init__(s, d):
        s.d = d; g = d.get; s.hw = d['W'] / 2; s.xf = d['L'] / 2; s.xr = -s.xf
        s.nose = Cv(d['nose'], g('noseR', .05)); s.tail = Cv(d['tail'], g('tailR', .05)); s.sF, s.sR = g('sweepF', (.12, 2.6)), g('sweepR', (.06, 3))
        s.hood = Cv(d['hood'], g('hoodR', .10), g('hoodK', 'c')); s.hc = g('hoodCrown', .03)
        s.ws = Cv([(y, x) for x, y in d['ws']], g('wsR', .10), stop=True); s.wsag = g('wsSag', .10); s.roof = Cv(d['roof'], g('roofR', .10), 'c'); s.rc = g('roofCrown', .035)
        s.rg = Cv([(y, x) for x, y in d['rg']], g('rgR', .06), stop=True); s.gsag = g('rgSag', .06); s.deck = Cv(d['deck'], .05); s.dc = g('deckCrown', .02)
        s.belt = Cv(d['belt'], g('beltR', .12), 'l'); s.plan = Cv(d['plan'], g('planR', .3), 'c'); s.sec = Cv(d['sec'], g('secR', .05)); s.up = Cv(d['up'], g('upR', .012), stop=True)
        s.lines = [dict(l, y=Cv(l['path'], .10, 'l'), fade=Cv(l['fade'], .05)) for l in g('lines', [])]
        s.wheels = [(w[0], w[1], d['arch']) for w in d['wheels']]; s.flare = g('flare', (.012, .10)); s.R = dict(cowl=.02, front=.05, hood=.05, A=.045, rail=.06, C=.05, deck=.04, cF=.16, cR=.10, **{}) | d['R']
        s.prep()

    # 右側面の張り出し
    def side(s, x, y):
        yb = s.belt(x); v = y - yb; w = s.hw - s.plan(x) - s.sec(np.clip(y / yb, 0, 1)) - s.up(np.maximum(v, -.1)) * sstep(s.xA + .09, s.xA - .03, x) * sstep(s.xC - .07, s.xC + .03, x)
        for l in s.lines:
            q = y - l['y'](x); k = l['amp'] * l['fade'](x); w = w + k * np.where(q > 0, np.maximum(0, 1 - q / l['up']), np.maximum(0, 1 + q / l['dn'])) ** l.get('pw', 2)
        f, fw = s.flare
        for cx, cy, R in s.wheels: q = np.hypot(x - cx, y - cy) - R; w = w + f * np.clip(1 - np.maximum(q, 0) / fw, 0, 1) ** 2
        return w

    def Xf(s, y, z): a, p = s.sF; return s.xf + s.nose(y) - a * (np.abs(z) / s.hw) ** p
    def Xr(s, y, z): a, p = s.sR; return s.xr + s.tail(y) + a * (np.abs(z) / s.hw) ** p
    def Yh(s, x, z): return s.hood(x) - s.hc * (z / s.hw) ** 2
    def Yd(s, x, z): return s.deck(x) - s.dc * (z / s.hw) ** 2
    def Xw(s, y, z): return s.ws(y) + s.wsag * (1 - (z / s.hw) ** 2 * 1.35)
    def Xg(s, y, z): return s.rg(y) - s.gsag * (1 - (z / s.hw) ** 2 * 1.35)
    def Yr(s, x, z): return s.roof(x) - s.rc * (np.abs(z) / s.hw) ** 2.2 * 1.5

    def F(s, x, y, z):
        e = .004; z = np.abs(z); R = s.R; w = s.side(x, y); gx = (s.side(x + e, y) - s.side(x - e, y)) / 2 / e; gy = (s.side(x, y + e) - s.side(x, y - e)) / 2 / e; dz = (z - w) / np.sqrt(1 + gx * gx + gy * gy)
        def pl(v, f, a, b): return (v - f(a, b)) / np.sqrt(1 + ((f(a + e, b) - f(a - e, b)) / 2 / e) ** 2 + ((f(a, b + e) - f(a, b - e)) / 2 / e) ** 2)
        fr = pl(x, s.Xf, y, z); re = -pl(x, s.Xr, y, z); mid = (s.xA + s.xC) / 2
        top = np.where(x > mid, pl(y, s.Yh, x, z), pl(y, s.Yd, x, z)); low = rmax(np.where(x > mid, fr, re), top, np.where(x > mid, R['front'], R['deck']))
        ws = pl(x, s.Xw, y, z); rg = -pl(x, s.Xg, y, z); ro = pl(y, s.Yr, x, z); m2 = (s.xAt + s.xCt) / 2; upp = rmax(np.where(x > m2, ws, rg), ro, np.where(x > m2, R.get('head', .08), R.get('tailtop', .06)))
        U = rmin(low, upp, R['cowl']); yb = s.belt(x); h = np.clip((y - yb) / (s.yR - yb), 0, 1); lowf = np.where(x > mid, R['cF'], R['cR']); shl = np.where(x > mid, R['hood'], R['deck'])
        ytop = np.where(x > mid, s.hood(x), s.deck(x)); ysh = np.minimum(ytop, yb + .3); rl = shl + (lowf - shl) * sstep(-.03, -.20, y - ysh)
        ru = np.where(x > m2, R['A'], R['C']); ru = ru + (R['rail'] - ru) * sstep(.55, .95, h); r = rl + (ru - rl) * sstep(0, .10, y - np.maximum(yb, ytop - .02) - .01)
        return rmax(dz, U, r)

    def prep(s):
        """ピラーの付け根と屋根の角の位置を求める"""
        d = s.d; s.xAt, s.yAt = d['ws'][-1]; s.xCt, s.yCt = d['rg'][-1]; s.yR = max(p[1] for p in d['roof']); s.xA, s.xC = d['ws'][0][0], d['rg'][0][0]; s.xA = float(s.xA - d.get('Aoff', 0) * d['R']['A']); s.xC = float(s.xC + d.get('Coff', 0) * d['R']['C'])

    def ray(s, P, D, tm=None, n=96):
        tm = tm or max(.7, s.hw * .85); P, D = np.broadcast_arrays(np.asarray(P, float), np.asarray(D, float)); D = D / np.linalg.norm(D, axis=-1, keepdims=True); t = np.linspace(0, tm, n)
        Q = P[..., None, :] + D[..., None, :] * t[:, None]; f = s.F(Q[..., 0], Q[..., 1], Q[..., 2]); out = f > 0; k = np.argmax(out, -1); bad = ~out.any(-1) | out[..., 0]; k = np.clip(k, 1, n - 1); a, b = t[k - 1], t[k]
        for _ in range(18): m = (a + b) / 2; q = P + D * m[..., None]; g = s.F(q[..., 0], q[..., 1], q[..., 2]) > 0; b = np.where(g, m, b); a = np.where(g, a, m)
        if bad.any(): print('   ray miss', int(bad.sum()), P[bad][:3], D[bad][:3])
        return P + D * a[..., None]

    def normal(s, p, e=.0025):
        g = [s.F(*(p + np.eye(3)[k] * e).T) - s.F(*(p - np.eye(3)[k] * e).T) for k in range(3)]; g = np.stack(g, -1)
        g[np.abs(p[:, 2]) < 1e-6, 2] = 0; return g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-12)
