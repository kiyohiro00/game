# 歩く人（misono-map/data/folk.bin, folk*.webp）を作る。
#   もとの人物と動き: Microsoft Rocketbox（MIT）。入手から仕上げまでの手順は CREDITS.md
#   fetch.sh    人物と動きのFBX・絵を取ってくる（リポジトリの外の作業場所へ）
#   extract.py / exanim.py  Blender(bpy)でFBXを読み、npzにする
#   make.py     配役表 cast.py のとおりに体・頭・持ち物(gear.py)・動き(rig.py)を組み合わせ、絵を1枚に詰めて stage/ に書く
#   pack.mjs    近景・中景・遠景に面を減らし、folk.bin に詰める
#   tex.py      絵を webp にする
# 使い方: python make.py 作業場所 [suit,girl …作る人の名前]
import json, sys, os
import numpy as np, cv2
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
import rig, gear, sheet as S
from sheet import Z, lin, srgb, sm, blur
from cast import BODY, CAST, SKIN, HAIR
W0 = sys.argv[1]; SRC = W0 + '/dl/rbf'; ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 else None
AT = 4096; os.makedirs(W0 + '/stage', exist_ok=True)

_npz = {}
def load(n):
    if n in _npz: return _npz[n]
    z = dict(np.load(f'{W0}/ex/{n}.npz')); b = [str(x) for x in z['bones']]; bm = rig.bone_map(b, z['par']); ib = {x: i for i, x in enumerate(b)}
    J = np.array([z['head'][ib[k]] for k in rig.K]); R0 = np.array([z['rot'][ib[k]] for k in rig.K])
    # 指は歩いているときの軽く曲げた形にして、手と一体にする
    a = np.load(f"{W0}/an/{'m_walk_neutral' if J[0, 1] > 0 and n.startswith(('Male', 'Bus' if 'Male' in n else 'Male', 'Sports_M')) else 'f_walk_neutral'}.npz"); ia = {str(x): i for i, x in enumerate(a['bones'])}; P = z['P'].copy(); w = z['w']
    fr = 0; GR = {}; GH = {}
    for i, x in enumerate(b):
        if 'Finger' not in x: continue
        h = x[0] + ' Hand'; rel = a['R'][fr, ia[h]].T @ a['R'][fr, ia[x]]; GR[i] = z['rot'][ib[h]] @ rel; p = z['par'][i]; Rp = GR.get(p, z['rot'][p]); Hp = GH.get(p, z['head'][p]); GH[i] = Hp + Rp @ z['rot'][p].T @ (z['head'][i] - z['head'][p])
    f = list(GR); o = P * (1 - w[:, f].sum(1))[:, None]; NM = np.repeat(np.eye(3)[None], len(P), 0) * (1 - w[:, f].sum(1))[:, None, None]
    for i in f: D = GR[i] @ z['rot'][i].T; o += w[:, [i]] * ((P - z['head'][i]) @ D.T + GH[i]); NM += w[:, i][:, None, None] * D
    W = np.zeros((len(P), 22)); np.add.at(W.T, bm, w.T)
    N = np.einsum('nij,nj->ni', NM[z['V']], z['N']); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    uv = z['U'].copy(); uv[:, 1] = 1 - uv[:, 1]
    _npz[n] = dict(P=o, V=z['V'], N=N, uv=uv.astype(float), T=z['T'], mt=z['mt'], mats=[str(x) for x in z['mats']], W=W, J=J, R0=R0); return _npz[n]

def piece(z, sel):  # 選んだ面だけの、角ごとの頂点
    t = z['T'][sel]; u, i = np.unique(t, return_inverse=True); return dict(P=z['P'][z['V'][u]], N=z['N'][u], uv=z['uv'][u], W=z['W'][z['V'][u]], T=i.reshape(-1, 3))
def islands(uv, T):
    k = np.unique(np.round(uv, 4), axis=0, return_inverse=True)[1].reshape(-1); a = k[T]; g = coo_matrix((np.ones(len(a) * 2), (np.r_[a[:, 0], a[:, 1]], np.r_[a[:, 1], a[:, 2]])), shape=(k.max() + 1,) * 2); return connected_components(g, directed=False)[1][k]
def join(L):
    o = {}; n = 0; T = []
    for p in L: T.append(p['T'] + n); n += len(p['P'])
    for k in L[0]: o[k] = np.concatenate([p[k] for p in L]) if k != 'T' else np.concatenate(T)
    return o

# ---- 服と体 ----
def gid():  # 持ち物の絵
    if 'gear' not in sheets: sheets['gear'] = gear.sheet()
    return list(sheets).index('gear')
class Sheets(dict):   # 名前 → 絵(rgb, 染める所, 凹凸) と島の拡大率。場所をとるので8ビットでためる
    def __setitem__(s, k, v): super().__setitem__(k, {a: (np.clip(b, 0, 1) * 255 + .5).astype(np.uint8) if isinstance(b, np.ndarray) else b for a, b in v.items()})
sheets = Sheets()
def tone(img, m, sex):  # 肌を同じ色味にそろえる
    if m.sum() < 500: return
    t = lin(np.array(SKIN[sex]) / 255.); c = np.median(lin(img[m]), 0); a = lin(img[m]) * (t / c); y = (a @ np.array([.3, .6, .1]))[:, None]; r0 = t / (t @ np.array([.3, .6, .1])); img[m] = srgb(np.clip(y * (r0 + (a / (y + 1e-4) - r0) * .55), 0, 1))
def body(name, part, sex):
    z = load(name); B = BODY[name]; sel = np.array(['body' in z['mats'][m] for m in z['mt']]); p = piece(z, sel); uv, T = p['uv'], p['T']; isl = islands(uv, T)
    # 左右対称の島は片側の絵を共有する
    side = B.get('side', 'L'); tr = {i: cKDTree(uv[isl == i]) for i in range(isl.max() + 1)}
    raw = uv.copy()
    for i in range(isl.max() + 1):
        q = uv[isl == i]; c = q[:, 0].mean()
        if (c > .64 if side == 'L' else c < .36):
            m = np.c_[1 - q[:, 0], q[:, 1]]
            if min(np.percentile(t.query(m)[0], 95) for j, t in tr.items() if j != i) < .006: uv[isl == i] = m
    # 島ごと（四角の中に島が収まる）に番号をつける。5番目が 'f' のものは面ごとに調べる
    c = raw[T].mean(1); lab = np.full(len(T), 0, int); NAME = {'w': 4, 'k': 5, 's': 6, 'x': 9}; hit = np.zeros(len(T), bool); it = isl[T[:, 0]]; bx = np.array([[*raw[isl == i].min(0), *raw[isl == i].max(0)] for i in range(isl.max() + 1)])[it]
    for x0, y0, x1, y1, s, *fl in B['r']:
        q = np.c_[c, c] if fl else bx; e = 0 if fl else .012; s = NAME.get(s, s); m = (q[:, 1] >= y0 - e) & (q[:, 3] <= y1 + e); a = (q[:, 0] >= x0 - e) & (q[:, 2] <= x1 + e)
        if x1 <= .5: a |= (1 - q[:, 2] >= x0 - e) & (1 - q[:, 0] <= x1 + e)
        m &= a & ~hit; lab[m] = s; hit |= m
        if not m.any(): print('  効いていない四角', name, x0, y0, x1, y1, s)
    px = S.tex(SRC, name, 'body_color')[np.clip((c[:, 1] * Z).astype(int), 0, Z - 1), np.clip((c[:, 0] * Z).astype(int), 0, Z - 1), :3]
    for i in np.unique(it[~hit]):   # 番号のない島のうち、肌色のものは肌にする
        r, g, b = np.median(px[it == i], 0); lab[it == i] = 5 if r > .55 and r - b > .17 and r - g > .08 and g - b > .02 and r - b < .45 else lab[it == i]
    key = name
    if key not in sheets:
        img = S.tex(SRC, name, 'body_color')[..., :3].copy(); nr = S.tex(SRC, name, 'body_normal')[..., :3].copy()
        for d, s in B.get('patch', []): S.patch(img, d, s)
        L = S.spread(S.raster(uv, T, lab)); a = np.zeros((Z, Z), np.float32)
        for s in range(4):
            if (L == s).sum() > 100: S.dye(img, L, s, sat=B.get('sat', {}).get(s, 0), con=B.get('con', {}).get(s, .9)); a[L == s] = 1
        if 'pleat' in B:   # 制服のスカートのひだ
            u = np.mgrid[0:Z, 0:Z][1] / Z; t = (u / B['pleat']) % 1; m = L == 1; g = .72 + .34 * sm(0, .5, t) - .5 * sm(.94, 1, t); img[m] = srgb(np.clip(lin(img[m]) * g[m][:, None], 0, 1)); nr[..., 0][m] += (.16 * sm(.5, .95, t) - .5 * sm(.95, 1, t) * 0)[m]
        if (L == 4).any(): S.dye(img, L, 4, gain=.62, con=.75)
        IL = S.spread(S.raster(uv, T, np.where(lab == 5, it, -1))); [tone(img, (L == 5) & (IL == i), sex) for i in np.unique(it[lab == 5])]
        if name == 'Female_Adult_12':   # 女子生徒の脚：紺のハイソックスと黒い運動靴にする
            v, u = np.mgrid[0:Z, 0:Z] / Z; m = (L == 5) & (v > .765); e = sm(.846, .85, v) * m; rib = 1 + .10 * np.sin(u * Z * 2 * np.pi / 9) * sm(.846, .85, v); base = lin(img).mean(-1); base = base / np.median(base[m]); sk = np.array([.016, .019, .034]) * (base * rib)[..., None]
            cuff = (sm(.846, .85, v) - sm(.866, .87, v)) * .35; img[:] = srgb(np.clip(lin(img) * (1 - e[..., None]) + sk * (1 + cuff[..., None]) * e[..., None], 0, 1))
            q = L == 6; g = lin(img).mean(-1); img[q] = srgb(np.clip(np.where(g[q][:, None] > .3, g[q][:, None] * .8, g[q][:, None] * .35 + .006) * [1, 1, 1.02], 0, 1))
        sheets[key] = dict(img=img, a=a, nr=nr, k=.40)
    keep = lab != 9; y = p['P'][T][..., 1]
    if part == 'upper': keep &= (lab == 0) | ((lab == 5))
    if part == 'lower': keep &= ((lab != 0) & (lab != 5)) | ((lab == 5) & (y.max(1) < .80))
    rgh = np.array([.86, .86, .6, .8, .8, .58, .5])
    out = []
    for s in np.unique(lab[keep]):
        q = keep & (lab == s); u, i = np.unique(T[q], return_inverse=True); n = len(u)
        out.append(dict(P=p['P'][u], N=p['N'][u], uv=uv[u], W=p['W'][u], T=i.reshape(-1, 3), slot=np.full(n, s if s < 4 else 0), kind=np.zeros(n, int), acc=np.zeros(n, int), rgh=np.full(n, rgh[s]), sh=np.full(n, list(sheets).index(key))))
    return out, z

# ---- 顔 ----
def key3(p): return np.c_[p['uv'], np.sign(np.round(p['P'][:, 2], 3)) * .3]
def headmat(z, w): return np.array([w in z['mats'][m] for m in z['mt']])
def region(uv): return sm(1.25, .75, np.hypot((uv[:, 0] - .5) / .20, (uv[:, 1] - .355) / .175))
def strand(g, m, gain=.21, want=.42):  # 髪の毛筋だけを残し、明るさと強さをそろえる
    m = m.astype(np.float32); L = blur(g * m, 14) / (blur(m, 14) + 1e-3) + 1e-4; h = np.log((g + .002) / (L + .002)); q = m > .8; k = np.clip(want / (np.std(h[q]) + 1e-3), .6, 2.2); W = blur(L * m, 60) / (blur(m, 60) + 1e-3); r = np.clip((L + .001) / (W + .001), .4, 2.2) ** .5; return np.clip(np.exp(np.clip(h * k, -1.6, 1.2)) * r * gain, 0, 1)
def head(c):
    sex = c['sex']; H = load(c['hair']); p = piece(H, headmat(H, 'head')); uv, T = p['uv'], p['T']
    i_ = islands(uv, T); inn = np.array([(uv[i_ == j][:, 0].max() < .215) and (uv[i_ == j][:, 1].min() > .57) for j in range(i_.max() + 1)])[i_]
    for x0, y0, x1, y1 in HAIR.get(c['hair'], {}).get('drop', []): inn |= (uv[:, 0] > x0) & (uv[:, 0] < x1) & (uv[:, 1] > y0) & (uv[:, 1] < y1)   # 耳飾りなど
    T = T[~inn[T].any(1)]                      # 口の中は見えないので使わない
    eye = (uv[:, 0] > .195) & (uv[:, 0] < .345) & (uv[:, 1] > .83); bk = eye[T].all(1) & (p['N'][T][..., 0].mean(1) < .15); T = T[~bk]
    # 首の下端を服の中まで延ばす（襟もとの隙間をなくす）
    k = np.unique(np.round(p['P'], 5), axis=0, return_inverse=True)[1].reshape(-1); e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); _, i, m = np.unique(np.sort(k[e], 1), axis=0, return_index=True, return_counts=True); e = e[i[m == 1]]; e0 = e; ok = (p['P'][:, 1] < H['J'][5, 1] - .02) & (uv[:, 1] > .46); fi = islands(uv, T); fi = fi == fi[np.argmin(np.hypot(uv[:, 0] - .5, uv[:, 1] - .45))]; ok &= fi; e = e[ok[e].all(1)]
    if len(e):
        u_, i = np.unique(e, return_inverse=True); i = i.reshape(-1, 2); lo = u_; ax = p['P'][u_][:, [0, 2]].mean(0)
        for dy, sh_ in c.get('ext', ((.022, .95), (.05, .80))):
            n = len(p['P']); q = {a: b[u_] for a, b in p.items() if a != 'T'}; q['P'] = q['P'] - [0, dy, 0]; q['P'][:, [0, 2]] = ax + (q['P'][:, [0, 2]] - ax) * sh_; p = {a: np.concatenate([b, q[a]]) for a, b in p.items() if a != 'T'} | {'T': p['T']}; hi = n + np.arange(len(u_)); T = np.r_[T, np.c_[lo[i[:, 1]], lo[i[:, 0]], hi[i[:, 0]]], np.c_[lo[i[:, 1]], hi[i[:, 0]], hi[i[:, 1]]]]; lo = hi
        uv = p['uv']; eye = np.r_[eye, np.zeros(len(uv) - len(eye), bool)]
    ext = np.zeros(len(uv), bool); ext[len(ok):] = True; ok = (np.abs(p['uv'][:, 0] - .5) < .07) & (uv[:, 1] > .36) & (uv[:, 1] < .44); e = e0[ok[e0].all(1)]
    lidn = 0
    if len(e):   # 唇のすき間から頭の中が見えないよう、奥にふたをする
        u_, i = np.unique(e, return_inverse=True); i = i.reshape(-1, 2); n = len(uv); q = {a: b[u_] for a, b in p.items() if a != 'T'}; q['P'] = q['P'] * .6 + q['P'].mean(0) * .4 - [.007, 0, 0]; cc = q['P'].mean(0); p = {a: np.concatenate([b, q[a], q[a][:1]]) for a, b in p.items() if a != 'T'} | {'T': p['T']}; p['P'][-1] = cc; hi = n + i; T = np.r_[T, np.c_[u_[i[:, 1]], u_[i[:, 0]], hi[:, 0]], np.c_[u_[i[:, 1]], hi[:, 0], hi[:, 1]], np.c_[hi[:, 1], hi[:, 0], np.full(len(i), n + len(u_))]]; uv = p['uv']; lidn = len(uv) - n; eye, ext = (np.r_[a, np.zeros(len(uv) - n, bool)] for a in (eye, ext))
    # 顔の形：同じ絵の座標をもつ頂点どうしを混ぜる
    k0 = key3(p); core = region(uv) > .3; tot = np.zeros_like(p['P']); tn = np.zeros_like(p['P']); ws = np.zeros(len(uv)); far = np.zeros(len(uv))
    for f, w in c['face']:
        F = load(f); q = piece(F, headmat(F, 'head')); d, i = cKDTree(key3(q)).query(k0); ok = d < .004; m = ok & core; A, B = q['P'][i][m], p['P'][m]
        ca, cb = A.mean(0), B.mean(0); U, D, Vt = np.linalg.svd((A - ca).T @ (B - cb)); g = np.sign(np.linalg.det(U @ Vt)); R = (U @ np.diag([1, 1, g]) @ Vt).T; s = (D * [1, 1, g]).sum() / ((A - ca) ** 2).sum()
        x = (q['P'][i] - ca) @ R.T * s + cb; tot[ok] += w * x[ok]; tn[ok] += w * (q['N'][i] @ R.T)[ok]; ws[ok] += w; far = np.maximum(far, np.where(ok, np.linalg.norm(x - p['P'], axis=1), 1))
    w = (region(uv) * sm(.022, .010, far)); w[eye] = (ws[eye] > .99); w[ws < .99] = 0; ws = np.maximum(ws, 1e-6)
    off = (tot / ws[:, None] - p['P']) * w[:, None]; off *= c.get('fk', .85 if sex != 'c' else .45); n = p['N'] * (1 - w[:, None]) + tn / ws[:, None] * w[:, None]; p['N'] = n / np.linalg.norm(n, axis=1, keepdims=True)
    P0 = p['P'].copy(); p['P'] = P0 + off
    # 顔の絵
    hc = S.tex(SRC, c['hair'], 'head_color')[..., :3].copy(); hn = S.tex(SRC, c['hair'], 'head_normal')[..., :3]
    for q in HAIR.get(c['hair'], {}).get('patch', []): S.patch(hc, *q)
    v, u = np.mgrid[0:Z, 0:Z].astype(np.float32) / Z
    if 1:
        f = S.tex(SRC, {'m': 'Male_Adult_01', 'f': 'Female_Adult_08'}[c.get('topo', sex)], 'head_color')[..., :3]; ok = blur((cv2.erode((f.max(-1) > .3).astype(np.uint8), np.ones((25, 25))) > 0).astype(np.float32), 8); d = np.abs(u - .5); k = np.maximum(sm(.47, .52, v), sm(.22, .27, d) * sm(.39, .42, v)) * (v < .85) * sm(.35, .45, blur(hc.max(-1), 3)) * ok; q = lambda a: np.median(lin(a)[(d < .15) & (v > .53) & (v < .57)], 0); hc[:] = srgb(np.clip(lin(hc) * (1 - k[..., None]) + lin(f) * (q(hc) / q(f)) * k[..., None], 0, 1))
    hp = dict(ear=1, brow=0, **{}) | HAIR.get(c['hair'], {})
    def hairy(a, mode=None):  # 髪らしさ 0..1
        mx, mn = a.max(-1), a.min(-1); b = blur(mx, 3)
        if mode == 'sat': h = sm(.34, .22, blur((mx - mn) / (mx + 1e-3), 6))
        elif mode == 'hue': h = np.maximum(sm(.42, .52, blur((a[..., 1] - a[..., 2]) / (mx - mn + 1e-3), 5)), sm(.62, .5, b))
        else: h = sm(.56, .40, b)
        in_face = sm(1.12, .95, np.hypot((u - .5) / .165, (v - .365) / .15)) * sm(hp['brow'] - .012, hp['brow'] + .012, v); ear = hp['ear'] * sm(1.15, .95, np.hypot((np.abs(u - .5) - .245) / (.044 if 'line' in hp else .055), (v - .36) / (.07 if 'line' in hp else .085))); low = sm(.47, .52, v) * (np.abs(u - .5) < .3); h = h * (1 - in_face) * (1 - ear) * (1 - low)
        d = np.abs(u - .5)
        if mode != 'sat': h = np.maximum(h, np.maximum(sm(.12, .09, v), (sm(.29, .32, d) if hp['ear'] else sm(.225, .25, d)) * sm(.41, .38, v)))
        if 'line' in hp and a is hc:   # 生えぎわを折れ線で決める
            lx, ly = np.array(hp['line']).T; h = sm(.010, -.010, blur(v - np.interp(u, lx, ly, .33, .33) + (blur(a[..., 1], 1.5) - blur(a[..., 1], 12)) * .12, 2)); h = np.maximum(h * (1 - ear), sm(.27, .30, d) * sm(.42, .37, v)) * (1 - ear)
        for x0, y0, x1, y1, *f in hp.get('tail', []): q = (u > x0) & (u < x1) & (v > y0) & (v < y1) & (np.hypot(u - .2605, v - .934) > .068); q &= (v > .80 - .45 * np.abs(u - .5)) | (not f); h[q] = sm(.6, .5, blur(mx, 2))[q] if f else 1
        if 'tl' in hp: lx, ly = np.array(hp['tl']).T; h[(u > lx[0]) & (v > np.interp(u, lx, ly))] = 1
        return h
    hh = hairy(hc, hp.get('mode')); mx = hc.max(-1); dark = sm(.50, .36, blur(mx, 4)) * (v < .27)      # 前髪の下は顔を差し替えない
    M = sm(1.12, .82, np.hypot((u - .5) / .185, (v - .345) / .165)) * (1 - np.maximum(dark, 0)); L0 = lin(hc); acc = np.zeros_like(hc); nac = np.zeros_like(hn); wt = np.zeros((Z, Z), np.float32)
    ring = (M > .15) & (M < .6) & (hh < .1) & (v > .3); eyeR = (u > .195) & (u < .355) & (v > .83)
    for f, w_ in c['face']:
        a = S.tex(SRC, f, 'head_color')[..., :3]; ln = lin(a); ck = (v > .33) & (v < .44) & (np.abs(u - .5) > .09) & (np.abs(u - .5) < .15); g = np.median(L0[ck], 0) / np.median(ln[ck], 0); fd = sm(.50, .36, blur(a.max(-1), 4)) * ((v < .235) | (np.abs(u - .5) > .125)); k = w_ * (1 - fd) + 1e-4
        acc += ln * g * k[..., None]; nac += S.tex(SRC, f, 'head_normal')[..., :3] * k[..., None]; wt += k
    acc /= wt[..., None]; nac /= wt[..., None]; o = L0 * (1 - M[..., None]) + acc * M[..., None]; nr = hn * (1 - M[..., None]) + nac * M[..., None]
    ed = np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1); kk = np.unique(np.round(uv, 4), axis=0, return_inverse=True)[1].reshape(-1); ke = np.sort(kk[ed], 1); _, i1, n1 = np.unique(ke, axis=0, return_index=True, return_counts=True); lid = np.zeros((Z, Z), np.float32)
    for a, b in ed[i1[n1 == 1]]:
        q = uv[[a, b]]; m = q.mean(0); cx = .4265 if m[0] < .5 else .5735
        if abs(m[0] - cx) < .05 and abs(m[1] - .28) < .03: cv2.line(lid, *[tuple(int(t * Z * 16) for t in w) for w in q], 1. if m[1] < .2815 else .4, 9 if sex != 'c' else 7, cv2.LINE_AA, 4)
    yo = c.get('smooth', .55 if sex == 'f' else .6 if sex == 'c' else .35)
    if yo:
        ey_ = np.minimum(np.hypot((u - .4265) / .062, (v - .268) / .034), np.hypot((u - .5735) / .062, (v - .268) / .034)); mo = np.hypot((u - .5) / .068, (v - .405) / .026); no = np.hypot((u - .5) / .042, (v - .342) / .022); k = M * (1 - hh) * sm(.9, 1.25, ey_) * sm(.95, 1.3, mo) * sm(.95, 1.3, no) * np.maximum(yo, .85 * sm(.235, .215, v)); B = np.maximum(o @ np.array([.3, .6, .1]), 1e-4); mk_ = np.clip(M - hh, 0, 1) + 1e-3; W_ = blur(B * mk_, 46) / blur(mk_, 46); N_ = blur(B, 5); o *= ((W_ / np.maximum(N_, 1e-3)) ** k * (N_ / B) ** (k * .5))[..., None]; nr = nr * (1 - k[..., None] * .7) + blur(nr, 24) * k[..., None] * .7
    lid = blur(lid, 2.2) * (.8 if sex == 'f' else .62); o *= (1 - np.clip(lid, 0, .85))[..., None]
    if c.get('age'):  # しわ・しみ：年配の男性の細かい明暗と凹凸を重ねる
        e = S.tex(SRC, 'Male_Adult_03', 'head_color')[..., :3]; g = lin(e).mean(-1); hi = np.clip(g / (blur(g, 22) + .01), .45, 1.5); r = sm(1.2, .9, np.hypot((u - .5) / .24, (v - .33) / .22)) * (1 - hh) * c['age']; o *= (1 + (hi - 1) * r * .8)[..., None]
        nr += (S.tex(SRC, 'Male_Adult_03', 'head_normal')[..., :3] - [.5, .5, 1]) * (r * .9)[..., None]
    ey = lin(S.tex(SRC, 'Business_Male_02', 'head_color')[..., :3]); er = np.hypot(u - .2605, v - .934); o[eyeR] = (ey * (.80 - .42 * sm(.0225, .0185, er))[..., None])[eyeR]; img = srgb(np.clip(o, 0, 1)).astype(np.float32)
    # 肌の色をそろえ、髪は染められる灰色に
    ck = (v > .33) & (v < .44) & (np.abs(u - .5) > .08) & (np.abs(u - .5) < .15); tg = lin(np.array(SKIN[sex]) / 255.); li = lin(img); g = tg / np.median(li[ck], 0); low = (v > .5) & (v < .72) & (np.abs(u - .5) < .3) & (hh < .1) & (li[..., 0] > .12); g2 = tg / np.median(li[low], 0) if low.sum() > 20000 else g; e = sm(.43, .53, v)[..., None]; e = np.where(v[..., None] < .75, e, 0)
    s = li * np.where(eyeR[..., None], 1, g * (1 - e) + g2 * e); y_ = (s @ np.array([.3, .6, .1]))[..., None]; r_ = s / (y_ + 1e-4); r0 = tg / (tg @ np.array([.3, .6, .1])); mk = c.get('makeup', .6 if sex == 'f' else .75); s = np.where(eyeR[..., None], s, y_ * (r0 + (r_ - r0) * mk))
    T_ = strand(lin(hc) @ np.array([.3, .6, .1]), hh > .5)
    h_ = hh[..., None]; img = srgb(np.clip((s * (1 - h_) + T_[..., None] * h_ * .06) / (1 - h_ + .06 * h_), 0, 1)).astype(np.float32)
    kn = 'head_' + c['n']; sheets[kn] = dict(img=img, a=hh.astype(np.float32), nr=nr.astype(np.float32), k=.30)
    u_, i = np.unique(T, return_inverse=True); n = len(u_); is_eye = eye[u_]
    lidm = np.arange(len(uv)) >= len(uv) - lidn; fi = islands(uv, T); fi = fi == fi[np.argmin(np.hypot(uv[:, 0] - .5, uv[:, 1] - .45))]   # 顔から首へ続く島
    out = [dict(P=p['P'][u_], N=p['N'][u_], uv=uv[u_], W=p['W'][u_], T=i.reshape(-1, 3), slot=np.full(n, 2), kind=np.zeros(n, int), acc=np.zeros(n, int), rgh=np.where(is_eye, .12, np.where(lidm[u_], .53, np.where(ext[u_], .521, np.where((hh[tuple(np.clip((uv[u_][:, ::-1] * Z).astype(int), 0, Z - 1).T)] > .5) | ~(fi | ext)[u_], .56, .52)))), sh=np.full(n, list(sheets).index(kn)))]
    if headmat(H, 'opacity').any():  # 透ける髪の毛・まつげ
        q = piece(H, headmat(H, 'opacity')); d, i = cKDTree(P0).query(q['P'], k=4); w = 1 / (d + 1e-4); q['P'] = q['P'] + (off[i] * w[..., None]).sum(1) / w.sum(1)[:, None]; hc_ = P0[(uv[:, 1] < .3)].mean(0); nn = q['P'] - hc_; nn[:, 1] *= np.where(nn[:, 1] < 0, .15, 1); nn /= np.linalg.norm(nn, axis=1, keepdims=True); nn = nn * .55 + (p['N'][i] * w[..., None]).sum(1) / w.sum(1)[:, None] * .45; q['N'] = nn / np.linalg.norm(nn, axis=1, keepdims=True)
        t = S.tex(SRC, c['hair'], 'opacity_color'); g = lin(t[..., :3]) @ np.array([.3, .6, .1]); T_ = srgb(strand(g, t[..., 3] > .4)); kn = 'hair_' + c['hair']
        # まつげ（顔の前の小さな板）は使わない
        isl = islands(q['uv'], q['T']); lash = np.array([(np.ptp(q['P'][isl == j], 0).max() < .045) and q['P'][isl == j][:, 0].mean() > P0[eye][:, 0].mean() - .01 for j in range(isl.max() + 1)])
        tt = q['T'][~lash[isl[q['T'][:, 0]]]]
        if len(tt):
            sheets[kn] = (dict(img=np.repeat(T_[..., None], 3, 2).astype(np.float32), a=t[..., 3], nr=np.full((Z, Z, 3), [.5, .5, 1], np.float32), k=.24))
            u_, i = np.unique(tt, return_inverse=True); n = len(u_); out.append(dict(P=q['P'][u_], N=q['N'][u_], uv=q['uv'][u_], W=q['W'][u_], T=i.reshape(-1, 3), slot=np.full(n, 2), kind=np.ones(n, int), acc=np.zeros(n, int), rgh=np.full(n, .56), sh=np.full(n, list(sheets).index(kn))))
    return out

def weld(p):  # 同じ角をまとめる
    k = np.concatenate([np.round(p['P'], 5), np.round(p['uv'], 5), np.round(p['N'], 2), p['slot'][:, None], p['kind'][:, None], p['acc'][:, None], p['sh'][:, None]], 1); _, i, j = np.unique(k, axis=0, return_index=True, return_inverse=True); j = j.reshape(-1); o = {a: b[i] for a, b in p.items() if a != 'T'}; T = j[p['T']]; o['T'] = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; return o

def tuck(p, J):  # 肩にかかる髪が服に埋もれないよう、外へ押し出す
    b = np.where(p['slot'] != 2)[0]; tr = cKDTree(p['P'][b]); hd = (p['slot'] == 2) & (p['P'][:, 1] < J[4, 1] + .05)
    def dist(q, k): d, i = tr.query(q, k=k); w = 1 / (d + .003); w /= w.sum(1, keepdims=True); c = (p['P'][b][i] * w[..., None]).sum(1); n = (p['N'][b][i] * w[..., None]).sum(1); n /= np.linalg.norm(n, axis=1, keepdims=True); return ((q - c) * n).sum(1), n, sm(.12, .06, d[:, 0])
    h = np.where(hd & (p['rgh'] == .56))[0]
    for _ in range(3 if len(h) else 0):
        q = p['P'][h]; e, n, near = dist(q, 5); m = .014; o = np.where(e < m, m + (e - m) * .15 - e, 0) * near; d, i = cKDTree(q).query(q, k=min(12, len(q))); w = np.exp(-(d / .03) ** 2); g = (o[i] * w).sum(1) / w.sum(1); p['P'][h] = q + n * np.maximum(o, g)[:, None]
    # 服より外へ出ている首の肌を、首の軸へ向けて服の内側まで縮める
    T = p['T']; A = p['P'][T[(p['slot'][T] != 2).all(1) & (p['rgh'][T[:, 0]] != .58) & (p['P'][T][..., 1].max(1) > J[4, 1] - .25)]]; h = np.where(hd & (p['kind'] == 0) & (p['rgh'] < .522) & (p['rgh'] > .5) & (p['P'][:, 1] < J[4, 1] + .03))[0]
    def over(q, m):  # 軸から見て服より何m外にいるか（服の内なら0）
        o = np.array([J[4, 0], q[1], 0]); d = q - o; r = np.linalg.norm(d) + 1e-9; t = gear.hit(A, o, d / r); t = t[t < r + .02]; return (max(0, r - t.max() + m), -d / r) if len(t) else (0, d)
    for i in h: e, d = over(p['P'][i], .017); p['P'][i] += d * e
    ih = np.zeros(len(p['P']), bool); ih[h] = True; tt = T[ih[T].any(1)]; key = np.unique(np.round(p['P'], 5), axis=0, return_inverse=True)[1].reshape(-1)
    for _ in range(5):
        mv = np.zeros((key.max() + 1, 3)); ml = np.zeros(key.max() + 1)
        for t in tt:
            for w in ((1, 1, 1), (1, 1, 0), (0, 1, 1), (1, 0, 1)):
                e, d = over(np.array(w) @ p['P'][t] / sum(w), .010)
                for v in key[t[ih[t]]] if e > 0 else ():
                    if e > ml[v]: ml[v] = e; mv[v] = d * (e + .002)
        if not ml.any(): break
        p['P'][h] += mv[key[h]]; tt = tt[(ml[key[tt]] > 0).any(1)]

def person(c):
    L = []; z = None
    for n, part in c['body']: a, zz = body(n, part, c['sex']); L += a; z = z or zz
    L += head(c); p = weld(join(L)); J, R0 = z['J'].copy(), z['R0']; P = p['P']
    if c.get('skirt'):   # スカートの裏地は、歩くと表に突き出るので外す（布は両面描き）
        t = p['T']; m = p['P'][t].mean(1) - J[0]; nn = p['N'][t].mean(1); r = np.hypot(m[:, 0], m[:, 2]) + 1e-6; bad = (p['slot'][t] == 1).all(1) & (m[:, 1] < -.08) & ((nn[:, 0] * m[:, 0] + nn[:, 2] * m[:, 2]) / r < -.3); print('  裏地', bad.sum(), '/', (p['slot'][t] == 1).all(1).sum()); p['T'] = t[~bad]
    tuck(p, J)
    # 体つき：脚を少し短く、頭を少し大きくして、身長に合わせる
    leg, hd = {'m': (.965, 1.045), 'f': (.965, 1.05), 'c': (.97, 1.04)}[c['sex']]; yh = J[14, 1]; f = lambda y: np.where(y < yh, y * leg, y - (1 - leg) * yh); P[:, 1] = f(P[:, 1]); J[:, 1] = f(J[:, 1])
    t = sm(J[4, 1] - .01, J[5, 1] + .03, P[:, 1]) * (np.abs(P[:, 2]) < .16); cc = J[5]; P[:] = P + (P - cc) * ((hd - 1) * t)[:, None]
    top = P[p['sh'] == list(sheets).index('head_' + c['n'])][:, 1].max() if True else 0; s = c['h'] / (top - .012); P *= s; J *= s
    # 持ち物。提げた鞄のための骨を右手の先に足す
    p['W'] = np.c_[p['W'], np.zeros(len(P))]; hd_ = R0[13]; ha = p['W'][:, 13] > .6; gp = P[ha].mean(0) * .6 + J[13] * .4; tip = P[ha][np.argsort(P[ha] @ (J[13] - J[12]))[-40:]].mean(0); J = np.vstack([J, J[13] + (tip - J[13]) * .52])
    if c.get('gear'):
        G = gear.Gear(p, J, c['sex'], gid())
        for g in c['gear']: getattr(G, g[0])(**(g[1] if len(g) > 1 else {}))
        if hasattr(G, 'rim'):
            q = (p['kind'] == 1); k_ = islands(p['uv'], p['T']); top_ = np.array([P[k_ == i][:, 1].mean() > G.rim + .015 for i in range(k_.max() + 1)]); p['acc'][q & top_[k_]] = gear.UNDER
        p = join([p] + G.out); P = p['P']
    # 骨は強いほうから3つ
    w = p['W']; ix = np.argsort(-w, 1)[:, :3]; ww = np.take_along_axis(w, ix, 1); ww /= ww.sum(1, keepdims=True); p['wi'], p['ww'] = ix, ww; W3 = np.zeros_like(w); np.put_along_axis(W3, ix, ww, 1)
    # 動きを焼く
    feet = np.isin(ix[:, 0], [16, 17, 20, 21]); fV, fW = P[feet], W3[feet]
    def bake(name, n):
        Q, X, D, sec = rig.clip(f'{W0}/an/{name}.npz', R0, n, True); X = X * [s * leg, 1, s * leg]; X[:, 1] = J[0, 1]
        R, H = rig.fk(Q, X, J); lo = np.array([rig.skin(fV, fW, J, R[i], H[i])[:, 1].min() for i in range(n)])
        if 'run' in name: lo[:] = np.percentile(lo, 12)
        X[:, 1] -= lo; f = H[:, 13] - H[:, 12]; al = np.unwrap(np.arctan2(f[:, 0], -f[:, 1])); al = np.roll((al - al.mean()) * .4 + .02, max(1, n // 24)); return np.concatenate([Q, np.stack([al * 0, al * 0, np.sin(al / 2), np.cos(al / 2)], -1)[:, None]], 1), X, D * s * leg, sec
    # 接地している足が滑らないように腰の進みを直し、歩幅を決める
    wq = []
    for nm in (c['walk'] if isinstance(c['walk'], (list, tuple)) else [c['walk']]):
        Q, X, D, sec = bake(nm, 32); X, D2, sl, mv = rig.lock(Q, X, D, fV, fW, J); wq.append((Q, X, D2, sec)); print(f"  {c['n']:10s} {nm:18s} 頂点{len(P)} 面{len(p['T'])} 歩幅 {D:.3f}→{D2:.3f}m 周期{sec:.2f}s 自然な速さ{D2 / sec:.2f}m/s すべり{sl * 1000:.1f}mm/コマ({sl / D2 * 32 * 100:.1f}%) 腰の直し{mv * 1000:.0f}mm", flush=True)
    sec = np.load(f"{W0}/an/{c['idle']}.npz")['R'].shape[0] / 30; n = 12   # 立ち姿は長くてゆっくり。1コマで大きく回らない（間を直線でつなぐので縮んで見える）だけの数にする
    while n < 96:
        q = rig.clip(f"{W0}/an/{c['idle']}.npz", R0, n, True)[0]; d = np.abs((q * np.roll(q, -1, 0)).sum(-1)).clip(0, 1); n += 6
        if np.degrees(2 * np.arccos(d)).max() < 18: break
    iq = bake(c['idle'], n)
    p.update(J=J, wq=[q[0] for q in wq], wx=[q[1] for q in wq], stride=[q[2] for q in wq], sec=[q[3] for q in wq], iq=iq[0], ix=iq[1], isec=iq[3]); return p

people = [(c, person(c)) for c in CAST if not ONLY or c['n'] in ONLY]

# ---- 1枚の絵に詰める ----
PAD = 4; names = list(sheets); at = S.Atlas(AT); place = {}
for si, sn in enumerate(names):
    sh = sheets[sn]; uv = []; T = []; own = []; n = 0
    for pi, (c, p) in enumerate(people):
        q = p['sh'] == si
        if not q.any(): continue
        ix = np.where(q)[0]; inv = np.full(len(q), -1); inv[ix] = np.arange(len(ix)); t = inv[p['T'][q[p['T']].all(1)]]; uv.append(p['uv'][ix]); T.append(t + n); own.append((pi, ix, n)); n += len(ix)
    if not uv: continue
    uv = np.concatenate(uv); T = np.concatenate(T); isl = islands(uv, T); B = {}
    for i in range(isl.max() + 1): q = uv[isl == i]; B[i] = [*q.min(0), *q.max(0), {i}]
    go = True
    while go:  # 重なる四角はまとめる
        go = False; ks = list(B)
        for a in range(len(ks)):
            for b in range(a + 1, len(ks)):
                x, y = B[ks[a]], B[ks[b]]; w = min(x[2], y[2]) - max(x[0], y[0]); h = min(x[3], y[3]) - max(x[1], y[1])
                if w > 0 and h > 0 and w * h > .12 * min((x[2] - x[0]) * (x[3] - x[1]), (y[2] - y[0]) * (y[3] - y[1])): B[ks[a]] = [min(x[0], y[0]), min(x[1], y[1]), max(x[2], y[2]), max(x[3], y[3]), x[4] | y[4]]; del B[ks[b]]; go = True; break
            if go: break
    of = np.empty(len(uv), int)
    for x0, y0, x1, y1, s_ in B.values():
        k = sh['k']; eye = sn.startswith('head_') and x0 > .15 and x1 < .36 and y0 > .8; k = .2 if eye else k
        X0, Y0, X1, Y1 = [int(np.floor(x0 * Z)) , int(np.floor(y0 * Z)), int(np.ceil(x1 * Z)), int(np.ceil(y1 * Z))]; w, h = max(6, round((X1 - X0) * k)), max(6, round((Y1 - Y0) * k)); r = at.add(w + PAD * 2, h + PAD * 2); place[r] = (sn, X0, Y0, X1, Y1, w, h); of[np.isin(isl, list(s_))] = r
    for pi, ix, n0 in own: people[pi][1].setdefault('rc', np.zeros(len(people[pi][1]['P']), int))[ix] = of[n0:n0 + len(ix)]
pos = at.pack(); HT = int(np.ceil(at.H / 256) * 256); print('絵', AT, 'x', at.H, '→', HT)
col = np.zeros((HT, AT, 4), np.float32); col[..., :3] = .4; nrm = np.zeros((HT, AT, 3), np.float32); nrm[:] = [.5, .5, 1]
for r, (sn, X0, Y0, X1, Y1, w, h) in place.items():
    sh = sheets[sn]; kx, ky = w / (X1 - X0), h / (Y1 - Y0); px, py = PAD / kx, PAD / ky; M = np.array([[1 / kx, 0, X0 - px], [0, 1 / ky, Y0 - py]]); M[:, 2] += .5 * np.array([1 / kx, 1 / ky]) - .5
    sg = .42 / min(kx, ky); g = lambda a: cv2.warpAffine(blur(a, sg), M, (w + 2 * PAD, h + 2 * PAD), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    mg = 40; ya, yb, xa, xb = max(0, Y0 - mg), min(Z, Y1 + mg), max(0, X0 - mg), min(Z, X1 + mg); M[0, 2] -= xa; M[1, 2] -= ya
    x, y = pos[r]; cut = lambda a: g(a[ya:yb, xa:xb].astype(np.float32) / 255); s_ = slice(y, y + h + 2 * PAD), slice(x, x + w + 2 * PAD); col[s_][..., :3] = cut(sh['img']); col[s_][..., 3] = cut(sh['a']); nrm[s_] = cut(sh['nr'])
for c, p in people:
    r = p['rc']; o = np.empty((len(r), 2))
    for i in np.unique(r): sn, X0, Y0, X1, Y1, w, h = place[i]; q = r == i; x, y = pos[i]; o[q] = np.c_[(x + PAD + (p['uv'][q, 0] * Z - X0) * w / (X1 - X0)) / AT, (y + PAD + (p['uv'][q, 1] * Z - Y0) * h / (Y1 - Y0)) / HT]
    p['at'] = o
# 使っていない所は近くの色で埋める（縮めて描くとき、隣の色がにじまないように）
used = np.zeros((HT, AT), np.uint8)
for c, p in people:
    for t in np.round((p['at'][p['T']] * [AT, HT] - .5) * 16).astype(np.int32): cv2.fillConvexPoly(used, t, 1, cv2.LINE_8, 4)
_, ix = cv2.distanceTransformWithLabels(1 - cv2.dilate(used, np.ones((3, 3), np.uint8)), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); u_ = cv2.dilate(used, np.ones((3, 3), np.uint8)) > 0; lut = np.zeros((ix.max() + 1, 2), np.int32); lut[ix[u_]] = np.argwhere(u_); q = lut[ix]; col = col[q[..., 0], q[..., 1]]; nrm = nrm[q[..., 0], q[..., 1]]; del q, ix
np.save(W0 + '/stage/col.npy', (np.clip(col, 0, 1) * 255 + .5).astype(np.uint8)); np.save(W0 + '/stage/nrm.npy', (np.clip(nrm, 0, 1) * 255 + .5).astype(np.uint8))

# ---- 書き出し（pack.mjs が読む） ----
cl = col.copy(); cl[..., :3] = lin(cl[..., :3]); small = cv2.resize(cl, (AT // 8, HT // 8), interpolation=cv2.INTER_AREA)
head_, blob, off = [], [], 0
def put(a, t):
    global off; b = np.ascontiguousarray(a, dtype=t).tobytes(); blob.append(b); o = [off, len(b)]; off += len(b); return o
for c, p in people:
    x = np.clip((p['at'][p['T']].mean(1) * [AT // 8, HT // 8]).astype(int), 0, [AT // 8 - 1, HT // 8 - 1]); tc = small[x[:, 1], x[:, 0]]; vc = np.zeros((len(p['P']), 5)); np.add.at(vc, p['T'].ravel(), np.repeat(np.c_[tc, np.ones(len(tc))], 3, 0)); vc = vc[:, :4] / np.maximum(vc[:, 4:], 1)
    head_.append(dict(n=c['n'], sex=c['sex'], h=c['h'], nv=len(p['P']), nt=len(p['T']), P=put(p['P'], '<f4'), N=put(p['N'], '<f4'), U=put(p['at'], '<f4'), C=put(vc, '<f4'), M=put(np.c_[p['slot'], p['kind'], p['acc'], np.round(p['rgh'] * 100)], 'u1'), WI=put(p['wi'], 'u1'), WW=put(p['ww'], '<f4'), T=put(p['T'], '<u4'),
        J=[[round(float(v), 5) for v in j] for j in p['J']], stride=[round(float(x), 4) for x in p['stride']], sec=[round(float(x), 3) for x in p['sec']], isec=round(float(p['isec']), 3), nw=32, ni=len(p['iq']), Q=put(np.concatenate([*p['wq'], p['iq']]), '<f4'), X=put(np.concatenate([*p['wx'], p['ix']]), '<f4')))
open(W0 + '/stage/folk.json', 'w').write(json.dumps(dict(par=rig.PAR, v=head_))); open(W0 + '/stage/folk.raw', 'wb').write(b''.join(blob)); print('stage', off // 1024, 'KB')
