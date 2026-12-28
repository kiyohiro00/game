# 表面の格子。下まわりの帯・肩の帯・中央の帯・側面窓の4枚を、特徴線にそろえて張る
import numpy as np
from shape import Body, sstep


class Mesh:
    """頂点: 位置3 法線3 展開図番号 u v 陰り / 面: 3頂点"""
    def __init__(s): s.p, s.n, s.uv, s.ch, s.w, s.f, s.c = [], [], [], [], [], [], 0
    def add(s, P, N, chart, UV, F, wheel=(0, 0, 0)):
        P = np.asarray(P, float).reshape(-1, 3); k = len(P); s.p.append(P); s.n.append(np.asarray(N, float).reshape(-1, 3)); s.uv.append(np.broadcast_to(np.asarray(UV, float).reshape(-1, 2), (k, 2)).copy()); s.ch += [chart] * k
        s.w.append(np.tile(np.array(wheel, float), (k, 1))); s.f.append(np.asarray(F, int).reshape(-1, 3) + s.c); s.c += k; return s
    def grid(s, P, N, chart, UV, keep=None):
        a, b = P.shape[:2]; I = np.arange(a * b).reshape(a, b); q = np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 4)
        if keep is not None: q = q[np.broadcast_to(keep, (a - 1, b - 1)).reshape(-1)]
        X = P.reshape(-1, 3); d0 = np.linalg.norm(X[q[:, 0]] - X[q[:, 2]], axis=1); d1 = np.linalg.norm(X[q[:, 1]] - X[q[:, 3]], axis=1); m = d0 <= d1 + 1e-9
        F = np.concatenate([q[m][:, [0, 1, 2]], q[m][:, [0, 2, 3]], q[~m][:, [0, 1, 3]], q[~m][:, [1, 2, 3]]]);
        g = np.cross(X[F[:, 1]] - X[F[:, 0]], X[F[:, 2]] - X[F[:, 0]]); nn = np.asarray(N).reshape(-1, 3)[F].sum(1)
        w = (g * nn).sum(1)
        if (w < -1e-15).sum() > (w > 1e-15).sum(): F = F[:, ::-1]   # 表裏は格子ごとに多数決でそろえる
        return s.add(P, N, chart, UV, F)
    def done(s):
        P, N, UV, W = map(np.concatenate, (s.p, s.n, s.uv, s.w)); F = np.concatenate(s.f); return dict(p=P, n=N, uv=UV, ch=np.array(s.ch), w=W, f=F)


def clean(m, tol=2e-4):
    """重なった頂点をまとめ、つぶれた面を捨てる。面の向きは法線に合わせる"""
    ch, ci = np.unique(m['ch'], return_inverse=True); K = np.column_stack([np.round(m['p'] / tol), np.round(m['n'] * 40), np.round(m['uv'] / 1e-3), ci, np.round(m['w'] * 1000)]).astype(np.int64)
    _, ix, inv = np.unique(K, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); F = inv[m['f']]; r = {k: m[k][ix] for k in ('p', 'n', 'uv', 'ch', 'w')}
    a, b, c = (r['p'][F[:, k]] for k in range(3)); A = np.linalg.norm(np.cross(b - a, c - a), axis=1); F = F[A > 2e-7]
    u = np.unique(F); mp = -np.ones(len(r['p']), int); mp[u] = np.arange(len(u)); r = {k: v[u] for k, v in r.items()}; r['f'] = mp[F]; return r


def mirror(m, flipch=None):
    """左半分をつくる。flipch: 左右で別の絵を使う展開図 {右:左}"""
    q = {k: v.copy() for k, v in m.items()}; q['p'][:, 2] *= -1; q['n'][:, 2] *= -1; q['w'][:, 2] *= -1; q['f'] = q['f'][:, ::-1]
    if flipch: q['ch'] = np.array([flipch.get(c, c) for c in q['ch']])
    return join([m, q])


def join(L):
    o, k = {}, 0; F = []
    for m in L: F.append(m['f'] + k); k += len(m['p'])
    for a in ('p', 'n', 'uv', 'ch', 'w'): o[a] = np.concatenate([m[a] for m in L])
    o['f'] = np.concatenate(F); return o


def nrm(a): return a / (np.linalg.norm(a, axis=-1, keepdims=True) + 1e-12)


def dense(k, v, m):
    """m倍に細かくした格子（形の確認用）"""
    if m == 1: return v
    if k in ('nF', 'nC', 'nB'): return v * m
    if k == 'gap': return v / m
    if k == 'rowsG': return [a + (b - a) * j / m for a, b in zip(v, v[1:]) for j in range(m)] + [v[-1]]
    if k == 'archAng': return list(np.linspace(0, 180, 12 * m + 1))
    if k == 'rows': r = [tuple(q[0] if i == 1 and isinstance(q[1], tuple) else q[i] for i in range(3)) for q in v]; return [tuple(a[i] + (b[i] - a[i]) * j / m for i in range(3)) for a, b in zip(r, r[1:]) for j in range(m)] + [r[-1]]
    return v


def shell(d):
    b = Body(d); hw = b.hw; mul = d.get('mul', 1); g = lambda k, v=None: dense(k, d.get(k, v), mul); R = b.R; nF, nC, nB, G = g('nF', 7), g('nC', 4), g('nB', 4), np.array(g('rowsG', [0, .03, .075, .28, .5, .72, .9, 1])); nG = len(G) - 1; M = Mesh(); info = {}
    # ---- 角の中心 ----
    def corner(sgn, X, top, rT, rC):
        rc = rC * .8; x = sgn * (b.xf - .2); z = hw - rc
        for _ in range(12): ys = float(top(x, z)) - rT * 1.05; z = float(b.side(x, ys)) - rc; x = float(X(ys, z)) - sgn * rc
        return x, ys, z, rc
    xcf, yF, zcf, rcf = corner(1, b.Xf, b.Yh, R['front'], R['cF']); xcr, yR, zcr, rcr = corner(-1, b.Xr, b.Yd, R['deck'], R['cR']); xA, xC = b.xA, b.xC; info |= dict(xcf=xcf, yF=yF, zcf=zcf, xcr=xcr, yR=yR, zcr=zcr)
    if not xcf > xA: raise SystemExit(f'前の角がピラーより後ろ {xcf:.3f} {xA:.3f}')
    if not xcr < xC: raise SystemExit(f'後ろの角 {xcr:.3f} {xC:.3f}')
    # ---- 側面の縦線 ----
    fix = [xcf, xA, xC, xcr]; th = np.radians(g('archAng', [0, 13, 28, 44, 60, 76, 90, 104, 120, 136, 152, 167, 180]))
    for cx, cy, Ra in b.wheels: fix += [x for x in cx + Ra * np.cos(th) if xcr + .012 < x < xcf - .012]
    fix = np.array(sorted(set(fix), reverse=True)); keepx = [xcf, xA, xC, xcr]; X = []
    for x in fix:
        if x not in keepx and any(abs(x - k) < .028 for k in keepx): continue
        X.append(x)
    gap = g('gap', .15); o = [X[0]]
    for x in X[1:]: n = max(1, int(np.ceil((o[-1] - x) / gap))); o += list(np.linspace(o[-1], x, n + 1)[1:])
    X = np.array(o); kA, kC, K = int(np.argmin(abs(X - xA))), int(np.argmin(abs(X - xC))), len(X)
    # ---- 肩の高さと奥行き ----
    ysh = np.zeros(K); ze = np.zeros(K); rA0 = R['A'] * 1.05; rC0 = R['C'] * 1.05
    for k, x in enumerate(X):
        if k <= kA:
            t = k / max(1, kA); q = sstep(0, .45, t); e = sstep(.6, 1, t); rh = rcf + (R['hood'] * 1.05 - rcf) * q; rh += (rA0 - rh) * e; rv = R['front'] * 1.05 + (R['hood'] - R['front']) * 1.05 * q; ysh[k] = float(b.Yh(x, hw - rh)) - rv
        elif k >= kC:
            t = (K - 1 - k) / max(1, K - 1 - kC); q = sstep(0, .5, t); e = sstep(.5, 1, t); rh = rcr + (R['deck'] * 1.05 - rcr) * q; rh += (rC0 - rh) * e; ysh[k] = float(b.Yd(x, hw - rh)) - R['deck'] * 1.05
        else: ysh[k] = float(b.belt(x)); rh = .05
        ze[k] = float(b.side(x, ysh[k])) - rh
    ysh[0], ze[0], ysh[-1], ze[-1] = yF, zcf, yR, zcr
    for k in range(kA + 1, kC): x = X[k]; ysh[k] += (ysh[kA] - float(b.belt(xA))) * (1 - sstep(0, .30, xA - x)) + (ysh[kC] - float(b.belt(xC))) * (1 - sstep(0, .30, x - xC))
    rho = lambda t, a, c: (lambda q: q + (c - q) * t ** 5)(g('rho0', c))   # 前後の縁の奥行き（バスは中央ほど浅く）
    # ---- 下まわりの帯 ----
    tc = np.linspace(0, np.pi / 2, nC + 1); cols = []   # (基点x, 基点z, 向きx, 向きz, 種類, s, 重み前, 重み後, 肩の高さ)
    for i in range(nF): cols.append((None, zcf * i / nF, 1, 0, 'F', zcf * i / nF, 1, 0, yF))
    for j in range(nC): cols.append((xcf, zcf, np.cos(tc[j]), np.sin(tc[j]), 'C', zcf + rcf * tc[j], 1, 0, yF))
    s0 = zcf + rcf * np.pi / 2; wf = lambda x: float(sstep(xcf - .75, xcf, x)); wr = lambda x: float(sstep(xcr + .75, xcr, x))
    for k, x in enumerate(X): cols.append((x, hw * .35, 0, 1, 'S', 0, wf(x), wr(x), ysh[k]))
    s1 = zcr + rcr * np.pi / 2
    for j in range(1, nC + 1): cols.append((xcr, zcr, -np.sin(tc[j]), np.cos(tc[j]), 'D', zcr + rcr * (np.pi / 2 - tc[j]), 0, 1, yR))
    for i in range(1, nF + 1): cols.append((None, zcr * (1 - i / nF), -1, 0, 'R', zcr * (1 - i / nF), 0, 1, yR))
    NC = len(cols); iS = nF + nC; rows = g('rows'); NR = len(rows); lo = g('low', (.18, .21, .24)); Y = np.zeros((NC, NR)); Bp = np.zeros((NC, NR, 3)); Dp = np.zeros((NC, NR, 3)); U = np.zeros((NC, NR)); PX = np.zeros(NC); arch = np.zeros((NC, NR), bool)
    for c, (bx, bz, dx, dz, kind, s_, w0, w1, yt) in enumerate(cols):
        w2 = 1 - w0 - w1; y0 = lo[0] * w0 + lo[1] * w2 + lo[2] * w1; x = bx if bx is not None else 0
        for r, q in enumerate(rows):
            fF, fS, fR = q[:3]; f = fF * w0 + fR * w1; yS = None
            if isinstance(fS, tuple): yS = float(b.lines[fS[0]]['y'](x)) + fS[1]; yS = min(yS, yt - .012)
            else: yS = y0 + fS * (yt - y0)
            Y[c, r] = (y0 + f / max(w0 + w1, 1e-9) * (yt - y0)) * (w0 + w1) + yS * w2 if w2 < 1 else yS
        Y[c] = np.maximum.accumulate(Y[c])
        if kind == 'S':
            for cx, cy, Ra in b.wheels:
                if abs(x - cx) < Ra - 1e-6: ya = cy + np.sqrt(Ra * Ra - (x - cx) ** 2); arch[c] |= Y[c] < ya + .004; Y[c] = np.where(Y[c] < ya + .012, ya, Y[c])
        px = bx if bx is not None else (float(b.Xf(yF, bz)) - rho(bz / zcf, R['front'], rcf) if dx > 0 else float(b.Xr(yR, bz)) + rho(bz / zcr, R['deck'], rcr)); PX[c] = px; Bp[c, :, 0], Bp[c, :, 1], Bp[c, :, 2] = px - (.12 * dx if bx is None else 0), Y[c], bz; Dp[c] = (dx, 0, dz); U[c] = s_
    P = b.ray(Bp, Dp); Nn = b.normal(P.reshape(-1, 3)).reshape(P.shape); info['cols'] = cols
    # 前後の絵が側面へ回り込む範囲
    wrapF, wrapR = g('wrapF', .16), g('wrapR', .16); kF = int(np.argmin(abs(X - (xcf - wrapF)))); kR = int(np.argmin(abs(X - (xcr + wrapR)))); cF, cR = iS + kF, iS + kR; info |= dict(xwF=X[kF], xwR=X[kR])
    for c in range(iS, NC):
        if cols[c][4] == 'S': x = cols[c][0]; U[c] = s0 + xcf - x if x > 0 else s1 + x - xcr
    UVf = np.stack([U, P[..., 1]], -1); M.grid(P[:cF + 1], Nn[:cF + 1], 'F', UVf[:cF + 1]); M.grid(P[cF:cR + 1], Nn[cF:cR + 1], 'S', P[cF:cR + 1][..., :2]); M.grid(P[cR:], Nn[cR:], 'R', UVf[cR:]); info['edge'] = [(P[iS + k, 0], Nn[iS + k, 0]) for k in range(K)]; info['bottom'] = P[:, 0].copy()
    # ---- 肩の帯と中央の帯の「駅」 ----
    st = []   # (cx, cy, z端, 向き, 前後の張り出し)
    sag = b.wsag * 1.35 * .74; gs = b.gsag * 1.35 * .74
    for k in range(kA + 1): t = k / max(1, kA); st.append([X[k], ysh[k], ze[k], np.array([0, 1.]), sag * sstep(0, 1, t), 'H'])
    yh0 = float(b.Yh(xA, ze[kA]))
    def pillar(front, Xs, y0, yt, r0, rr, k0):
        L = []
        for m in range(1, nG + 1):
            yw = y0 + (yt - y0) * G[m]; e = .01; sl = (float(Xs(yw + e)) - float(Xs(yw - e))) / 2 / e; n = np.array([1., -sl]) if front else np.array([-1., sl]); n /= np.linalg.norm(n); rr_ = r0 + (rr - r0) * sstep(.55, 1, G[m]); c = np.array([float(Xs(yw)), yw]) - n * rr_
            L.append((c, n, rr_))
        return L
    ex = .74 ** .5 * hw; fA = lambda y: b.Xw(y, ex); fC = lambda y: b.Xg(y, ex); fR = lambda x: float(b.Yr(x, hw * .80))
    xt = b.xAt; 
    for _ in range(20): yAt = fR(xt); xt = float(fA(yAt))
    xAt, yAt = xt, yAt; xt = b.xCt
    for _ in range(20): yCt = fR(xt); xt = float(fC(yCt))
    xCt = xt; info |= dict(xAt=xAt, yAt=yAt, xCt=xCt, yCt=yCt, xA=xA, xC=xC); rl = R['rail'] * 1.05
    A = pillar(True, fA, yh0, yAt, rA0, rl, 0); C = pillar(False, fC, float(b.Yd(xC, ze[kC])), yCt, rC0, rl, 0)
    st[-1][3] = nrm(np.array([0, 1.]) + A[0][1]) if g('cowlBis', True) else st[-1][3]
    zed = lambda x, y, r: float(b.side(x, y)) - r
    for m, (c, n, r) in enumerate(A):
        if m == nG - 1: n = nrm(n + np.array([0, 1.])); c = np.array([xAt, yAt]) - n * rl * 1.15
        st.append([c[0], c[1], zed(c[0], c[1], r), n, sag, 'W'])
    kk = np.arange(kA + 1, kC); qk = (xA - X[kk]) / (xA - xC); TX = xAt + qk * (xCt - xAt); lo_, hi_ = st[-1][0], None
    nC2 = nrm(C[-1][1] + np.array([0, 1.])); cC = np.array([xCt, yCt]) - nC2 * rl * 1.15
    for q, x in zip(qk, TX): x = st[kA + nG][0] + q * (cC[0] - st[kA + nG][0]); y = fR(x) - rl; st.append([x, y, zed(x, y, rl), np.array([0, 1.]), sag * (1 - sstep(0, .6, q)) - gs * sstep(.4, 1, q), 'T'])
    st.append([cC[0], cC[1], zed(cC[0], cC[1], rl), nC2, -gs, 'T'])
    for m in range(nG - 2, -1, -1): c, n, r = C[m]; st.append([c[0], c[1], zed(c[0], c[1], r), n, -gs, 'G'])
    n0 = nrm(np.array([0, 1.]) + C[0][1]); 
    for k in range(kC, K): t = (K - 1 - k) / max(1, K - 1 - kC); st.append([X[k], ysh[k], ze[k], n0 if k == kC else np.array([0, 1.]), -gs * sstep(0, 1, t), 'D' if k > kC else 'G'])
    NS = len(st); SA, SAt, SCt, SC = kA, kA + nG, kA + nG + (kC - kA), kA + nG + (kC - kA) + nG; assert NS == SC + (K - 1 - kC) + 1, (NS, SC, K, kC)
    # ---- 中央の帯 ----
    zi = np.arange(nF + 1) / nF; B = np.zeros((NS, nF + 1, 3)); D = np.zeros_like(B)
    f0 = np.array([float(b.Xf(yF, zcf * i / nF)) - rho(i / nF, R['front'], rcf) for i in range(nF + 1)]) - xcf; f1 = np.array([float(b.Xr(yR, zcr * i / nF)) + rho(i / nF, R['deck'], rcr) for i in range(nF + 1)]) - xcr
    for k, (cx, cy, z, n, bg, kd) in enumerate(st):
        off = bg * (1 - zi ** 2)
        if kd == 'H': off = off + f0 * (1 - sstep(0, .7, k / max(1, kA)))
        if kd == 'D': off = off + f1 * (1 - sstep(0, .7, (NS - 1 - k) / max(1, NS - 1 - SC)))
        oy = 0
        if SA < k <= SAt or SCt <= k < SC:   # 中央が盛り上がったぶん、窓の列も上へずらす
            fr = k <= SAt; gg = G[k - SA] if fr else G[SC - k]; zz = z * zi; base = b.Yh(xA, zz) - b.Yh(xA, z) if fr else b.Yd(xC, zz) - b.Yd(xC, z); tp = b.Yr(xAt if fr else xCt, zz) - b.Yr(xAt if fr else xCt, z); oy = base * (1 - gg) + tp * gg
        xx = cx + off; zz = z * zi
        if k < SA: xx[:-1] = np.maximum(xx, b.Xw(b.Yh(xA, 0), zz) + .012 * (SA - k))[:-1]     # ボンネットの列は必ず窓より前に
        if k > SC: xx[:-1] = np.minimum(xx, b.Xg(b.Yd(xC, 0), zz) - .012 * (k - SC))[:-1]
        B[k, :, 0], B[k, :, 1], B[k, :, 2] = xx, cy + oy, zz; D[k, :, 0], D[k, :, 1] = n
    SP = b.ray(B, D); dm = .012 / mul   # 窓の付け根で列が前後逆にならないよう、少しずつずらす
    def push(k, q, ax, sg):
        e = np.maximum(0, sg * (SP[q, :, ax] - SP[k, :, ax]) + dm)
        if (e > 1e-5).any(): B[k, :, ax] += sg * e; SP[k] = b.ray(B[k], D[k])
    for k in range(SA + 1, SA + 1 + 3 * mul): push(k, k - 1, 1, 1)
    for k in range(SC - 1, SC - 1 - 3 * mul, -1): push(k, k + 1, 1, 1)
    for k in range(SA - 1, -1, -1): push(k, k + 1, 0, 1)
    for k in range(SC + 1, NS): push(k, k - 1, 0, -1)
    info['SP'] = SP; SN = b.normal(SP.reshape(-1, 3)).reshape(SP.shape)
    # 展開図の縦の長さ
    dl = np.linalg.norm(np.diff(SP, axis=0), axis=2); dl = (dl[:, 0] + dl[:, nF * 2 // 3]) / 2; tF = yF + R['front'] * 1.05 * 1.55 + np.concatenate([[0], np.cumsum(dl)]); tR = yR + R['deck'] * 1.05 * 1.55 + np.concatenate([[0], np.cumsum(dl[::-1])])[::-1]
    if 'ref' in d:   # 粗い形でも、細かい形と同じ絵の位置になるように合わせる
        L = np.array([q[:2] for q in d['ref']['st']], float); e = np.diff(L, axis=0); l2 = (e * e).sum(1) + 1e-12
        for k in range(NS): c = np.array(st[k][:2], float); u = np.clip(((c - L[:-1]) * e).sum(1) / l2, 0, 1); j = int(np.argmin(np.linalg.norm(L[:-1] + e * u[:, None] - c, axis=1))); tF[k], tR[k] = (t[j] + (t[j + 1] - t[j]) * u[j] for t in (d['ref']['tF'], d['ref']['tR']))
        tF[0], tR[0], tF[-1], tR[-1] = d['ref']['tF'][0], d['ref']['tR'][0], d['ref']['tF'][-1], d['ref']['tR'][-1]
    cutF = {'hood': 0, 'ws': SAt}[g('cutF', 'hood')]; cutR = {'deck': NS - 1, 'rg': SCt, 'none': NS - 1}[g('cutR', 'rg')]; info |= dict(tF=tF, tR=tR, cutF=cutF, cutR=cutR, SA=SA, SAt=SAt, SCt=SCt, SC=SC, NS=NS)
    seg = [('F', 0, cutF, tF), ('T', cutF, cutR, tF), ('R', cutR, NS - 1, tR)]
    for ch, a, e, t in seg:
        if e > a: M.grid(SP[a:e + 1], SN[a:e + 1], ch, np.stack([SP[a:e + 1, :, 2], np.broadcast_to(t[a:e + 1, None], (e + 1 - a, nF + 1))], -1))
    # ---- 肩の帯 ----
    ph = np.linspace(0, np.pi / 2, nB + 1); hb = nB // 2; BB = np.zeros((NS, nB + 1, 3)); BD = np.zeros_like(BB)
    for k, (cx, cy, z, n, bg, kd) in enumerate(st): BB[k] = (cx, cy, z); BD[k, :, 0], BD[k, :, 1], BD[k, :, 2] = n[0] * np.sin(ph), n[1] * np.sin(ph), np.cos(ph)
    BP = b.ray(BB, BD); BN = b.normal(BP.reshape(-1, 3)).reshape(BP.shape); BP[:, -1], BN[:, -1] = SP[:, -1], SN[:, -1]
    for k in range(kA + 1): BP[k, 0], BN[k, 0] = P[iS + k, -1], Nn[iS + k, -1]
    for k in range(kC, K): BP[SC + k - kC, 0], BN[SC + k - kC, 0] = P[iS + k, -1], Nn[iS + k, -1]
    M.grid(BP[:, :hb + 1], BN[:, :hb + 1], 'S', BP[:, :hb + 1][..., :2])
    for ch, a, e, t in seg:
        if e > a: M.grid(BP[a:e + 1, hb:], BN[a:e + 1, hb:], ch, np.stack([BP[a:e + 1, hb:, 2], np.broadcast_to(t[a:e + 1, None], (e + 1 - a, nB + 1 - hb))], -1))
    for sg, ch, cc, xc0, yy, zc, rc, t, rT in ((1, 'F', range(0, iS + 1), xcf, yF, zcf, rcf, tF[0], R['front']), (-1, 'R', range(NC - 1, iS + K - 2, -1), xcr, yR, zcr, rcr, tR[-1], R['deck'])):
        cc = list(cc); b0 = np.zeros((len(cc), nB + 1, 3)); d0 = np.zeros_like(b0); uv = np.zeros((len(cc), nB + 1, 2))
        for i, c in enumerate(cc):
            _, bz, dx, dz, kd, s_, *_ = cols[c]; bx = PX[c]
            if kd == 'S': bx, bz, s_ = xc0, zc, zc + rc * np.pi / 2
            b0[i] = (bx, yy, bz); b0[i, :, 0] += (B[0 if sg > 0 else NS - 1, min(i, nF), 0] - bx) * np.sin(ph) ** 2; d0[i, :, 0], d0[i, :, 1], d0[i, :, 2] = np.cos(ph) * dx, np.sin(ph), np.cos(ph) * dz; uv[i, :, 0] = s_ + (min(s_, zc) - s_) * ph / (np.pi / 2); uv[i, :, 1] = yy + (t - yy) * ph / (np.pi / 2)
        q = b.ray(b0, d0); n = b.normal(q.reshape(-1, 3)).reshape(q.shape); e = 0 if sg > 0 else NS - 1
        for i, c in enumerate(cc): q[i, 0], n[i, 0] = P[c, -1], Nn[c, -1]; ii = min(i, nF); q[i, -1], n[i, -1] = SP[e, ii], SN[e, ii]
        q[-1], n[-1] = BP[e], BN[e]; M.grid(q, n, ch, uv)
    # ---- 側面窓 ----
    nx = kC - kA; u = ((xA - X[kA:kC + 1]) / (xA - xC)); bot = np.stack([X[kA:kC + 1], ysh[kA:kC + 1]], -1); top = np.array([[s[0], s[1]] for s in st[SAt:SCt + 1]]); lef = np.array([[s[0], s[1]] for s in st[SA:SAt + 1]]); rig = np.array([[s[0], s[1]] for s in st[SCt:SC + 1]])[::-1]
    v = G[None, :, None]; uu = u[:, None, None]; Q = (1 - v) * bot[:, None] + v * top[:, None] + (1 - uu) * lef[None] + uu * rig[None] - (1 - uu) * (1 - v) * lef[0] - (1 - uu) * v * lef[-1] - uu * (1 - v) * rig[0] - uu * v * rig[-1]
    W = b.ray(np.concatenate([Q, np.full(Q.shape[:2] + (1,), hw * .35)], -1), (0, 0, 1)); WN = b.normal(W.reshape(-1, 3)).reshape(W.shape)
    W[:, 0], WN[:, 0] = P[iS + kA:iS + kC + 1, -1], Nn[iS + kA:iS + kC + 1, -1]; W[:, -1], WN[:, -1] = BP[SAt:SCt + 1, 0], BN[SAt:SCt + 1, 0]; W[0], WN[0] = BP[SA:SAt + 1, 0], BN[SA:SAt + 1, 0]; W[-1], WN[-1] = BP[SCt:SC + 1, 0][::-1], BN[SCt:SC + 1, 0][::-1]
    M.grid(W, WN, 'S', W[..., :2]); info.update(X=X, kA=kA, kC=kC, st=st); return b, clean(M.done()), info
