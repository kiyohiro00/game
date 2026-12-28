"""日本の街を走る車12種をつくる道具。

使いかた（リポジトリの外に仮想環境を作っておく）:
    python3 -m venv /tmp/venv && /tmp/venv/bin/pip install numpy scipy numba pillow embreex trimesh
    (cd alen-camper && bun install)                  # 圧縮に使う meshoptimizer
    /tmp/venv/bin/python misono-map/tools/autos/build.py            # data/autos.bin と autos*.webp を書き出す
    ... build.py --only keiwagon,hatch --out /tmp/x       # 一部だけ試しに作る

しくみ: shape.py=車体の曲面, grid.py=格子, parts.py=車輪など, cars.py=12種の寸法, art.py=絵柄, paint.py=塗る道具, pack.mjs=面を減らして圧縮
実在の車名・記章・会社名は入れていない。ナンバーは架空の文字。
"""
import sys, os, json, time, tempfile, subprocess, argparse; sys.dont_write_bytecode = True
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import cars, grid, parts, art, plates
from paint import Chart, MAT
ap = argparse.ArgumentParser(); ap.add_argument('--only'); ap.add_argument('--out', default=HERE + '/../../data'); ap.add_argument('--tmp'); ap.add_argument('--k', type=float, default=1.0); O = ap.parse_args()
TMP = O.tmp or tempfile.mkdtemp(); os.makedirs(TMP, exist_ok=True); os.makedirs(O.out, exist_ok=True); T0 = time.time(); log = lambda *a: print(f'[{time.time() - T0:5.1f}s]', *a, flush=True)
names = O.only.split(',') if O.only else cars.ORDER; DENS = dict(S=228, L=228, F=300, R=265, T=110); AT, charts, kinds, styles = {}, {}, [], {}


def ao(m, near, n=96, far=1.8):
    """まわりの形にさえぎられる割合。足もとの地面も少しさえぎる"""
    import trimesh; tm = trimesh.Trimesh(near['p'], near['f'], process=False); from trimesh.ray.ray_pyembree import RayMeshIntersector; R = RayMeshIntersector(tm)
    k = np.arange(n) + .5; r = np.sqrt(k / n); t = k * 2.39996; L = np.stack([r * np.cos(t), r * np.sin(t), np.sqrt(1 - k / n)], -1); P, N = m['p'], m['n']; h = np.where(abs(N[:, :1]) < .9, [[1., 0, 0]], [[0, 1., 0]]); A = grid.nrm(np.cross(N, h)); B = np.cross(N, A); o = np.zeros(len(P)); G = np.zeros_like(P); w = np.zeros(len(P)); cen = P[m['f']].mean(1)
    for q in range(3): np.add.at(G, m['f'][:, q], cen); np.add.at(w, m['f'][:, q], 1)
    G = G / np.maximum(w, 1)[:, None] - P; G -= m['n'] * (G * m['n']).sum(1, keepdims=True); l = np.linalg.norm(G, axis=1, keepdims=True); P = P + G / (l + 1e-9) * np.minimum(l * .3, .02)   # 面の少し内側から測る
    lo, hi = near['p'].min(0), near['p'].max(0)
    for l in L:
        D = A * l[0] + B * l[1] + N * l[2]; Q = P + N * .004; _, ri, loc = (lambda x: (x[1], x[1], x[0]))(R.intersects_location(Q, D, multiple_hits=False)); hit = np.zeros(len(P)); dist = np.linalg.norm(loc - Q[ri], axis=1); hit[ri] = np.clip(1.4 - dist / far, 0, 1)
        tg = np.where(D[:, 1] < -.05, -Q[:, 1] / np.minimum(D[:, 1], -.05), 1e9); g = Q + D * tg[:, None]; dx = np.maximum(lo[0] - g[:, 0], g[:, 0] - hi[0]); dz = abs(g[:, 2]) - hi[2]; sh = np.clip(1 - np.maximum(np.maximum(dx, dz), 0) / .8, 0, 1) * (tg < 5); o += np.maximum(hit, sh * .7)
    return 1 - o / n


BODY = ('S', 'L', 'F', 'R', 'T')


FAR = dict(mul=1, nF=1, nC=1, nB=2, gap=9, archAng=[0, 45, 90, 135, 180], rowsG=[0, .5, 1], rows=[(0, 0, 0), (.42, .42, .42), (1, 1, 1)])   # 遠くの車の粗い格子


def parts_of(d, b, info, lod):
    """車体に足す部品。左右対称のものは鏡写しにする"""
    L = []
    for f, sym in ((cars.extras, 1), (cars.single, 0)):
        m = grid.Mesh(); f(d, b, info, m, lod=lod)
        if m.c: m = grid.clean(m.done()); L.append(grid.mirror(m, d.get('asym')) if sym else m)
    return grid.join(L) if L else None


for name in names:
    d = cars.CARS[name]; b, sh, info = grid.shell(d | dict(mul=3)); M = grid.Mesh(); parts.well(M, info, b, b.wheels, b.hw); base = grid.mirror(grid.join([sh, grid.clean(M.done())]), d.get('asym')); W = []; al = sorted([(cx, cy, 'more' in d or cx < 0, 0) for cx, cy in d.get('more', d['wheels'][:1])] + [(cx, cy, False, 1) for cx, cy in d['wheels'][0 if 'more' in d else 1:]])
    for lod in range(3): W.append(grid.mirror(grid.join([parts.wheel(d['wheel'], d['tire'], (cx, d['tire'], (d['wid'] / 2 if 'boxbody' in d and rear else b.hw) - d.get('inset', .035) - parts.STY[d['wheel']]['w'] / 2), lod, dual=d.get('dual', False) and rear) for cx, cy, rear, _ in al])))
    styles[d['wheel']] = d['tire']; A = art.Art(d, sh, info, b, DENS); (A.draw if name != 'bus' else lambda f: f(A))(getattr(art, name)); L = {}
    for c, q in A.c.items():   # 描き終えた図はすぐ縮小して、作業用の大きな配列を捨てる
        charts[name + ':' + c] = q; q.res = q.out(), q.normals() if c in BODY else None
        for n in ('X', 'Y', 'Z', 'N', 'U', 'V', 'a', 'pt', 'r', 'g', 'hh', 'e', 'ok'): q.__dict__.pop(n, None)
    fine, midx, farx = (parts_of(d, b, info, k) for k in range(3)); allp = grid.join([base, fine, W[0]])
    _, sf, _ = grid.shell(d | FAR | dict(ref=info)); M = grid.Mesh(); xs = [cx + k * b.wheels[0][2] for cx, _, _ in b.wheels for k in (-1, 1)]; z = b.hw - .28; y = d.get('low', (.18, .21, .24))[1]; cars.rect(M, ((min(xs) + max(xs)) / 2, (y + d['arch'] + d['wheels'][0][1]) / 2, z), ((max(xs) - min(xs)) / 2, 0, 0), (0, (d['arch'] + d['wheels'][0][1] - y) / 2, 0), '#under'); bfar = grid.mirror(grid.join([sf, M.done()]), d.get('asym')); sx = d.get('shift', 0)
    for key, m in (('body', base), ('bfar', bfar), ('fine', fine), ('mid', midx), ('far', farx), ('w0', W[0]), ('w1', W[1]), ('w2', W[2])):
        if m is None: continue
        if key == 'bfar': m['ao'] = np.quantile(base['ao'][cKDTree(base['p']).query(m['p'], k=40)[1]], .7, axis=1)   # 番号板などの裏の暗い点を拾わない
        else: m['ao'] = ao(m, allp if key in ('body', 'fine', 'w0') else grid.join([base, m]) if key == 'mid' else base, 64)
        m['ch'] = np.array([c if c[0] == '#' or ':' in c or c == 'TR' else name + ':' + c for c in m['ch']]); L[key] = m
    for m in L.values():   # 荷台のある車は最後に前へずらす
        m['p'][:, 0] += sx; m['w'][:, 0] += sx * (m['w'][:, 1] > 0)
    kinds.append(dict(name=name, d=d, m=L, info=info, ax=[q[0] + sx for q in al])); log(name, {k: len(v['f']) for k, v in L.items()}, {k: (q.w, q.h) for k, q in A.c.items()})
for st, R in styles.items():
    r = parts.STY[st]['r'] / R; charts['W:' + st] = art.wheel_face(st, R); charts['B:' + st] = art.wheel_back(st, R)
charts |= plates.make(); charts |= art.swatches(); 
# ---- 絵を1枚に並べる ----
need = {c for k in kinds for m in k['m'].values() for c in np.unique(m['ch'])}; miss = need - set(charts); assert not miss, miss
it = sorted(((c, q) for c, q in charts.items() if c in need), key=lambda t: (-t[1].h, -t[1].w)); area = sum(q.w * q.h for _, q in it); W_ = 4096 if not O.only else 2048
sky = [(0, 0, W_)]
for c, q in it:   # 下から詰める
    best = None
    for i in range(len(sky)):
        x = sky[i][0]; w = q.w; y = 0; j = i
        if x + w > W_: continue
        while w > 0 and j < len(sky): y = max(y, sky[j][1]); w -= sky[j][2] if j > i else sky[i][2]; j += 1
        if best is None or y + q.h < best[0]: best = (y + q.h, x, y)
    _, x, y = best; q.at = (x, y); n = []
    for a, b_, w in sky:
        if a + w <= x or a >= x + q.w: n.append((a, b_, w)); continue
        if a < x: n.append((a, b_, x - a))
        if a + w > x + q.w: n.append((x + q.w, b_, a + w - x - q.w))
    n.append((x, y + q.h, q.w)); sky = sorted(n)
H_ = int(np.ceil(max(q[1] for q in sky) / 128)) * 128; log('絵の面積', f'{area / 1e6:.2f}M / {W_ * H_ / 1e6:.2f}M', len(it), '枚'); c0 = np.zeros((H_, W_, 4), np.float32); c1 = np.zeros((H_, W_, 4), np.float32); c1[..., :2] = .5; ce = np.zeros((H_, W_, 3), np.float32); cn = np.zeros((H_ // 4, W_ // 4, 3), np.float32); cn[..., 1] = 1
for c, q in it:
    x, y = q.at; a, t, e = q.res[0] if hasattr(q, 'res') else q.out(); s = np.s_[y:y + q.h, x:x + q.w]; c0[s], c1[s], ce[s] = a, t, e
    if c.split(':')[-1] in BODY and ':' in c: cn[y // 4:(y + q.h) // 4, x // 4:(x + q.w) // 4] = q.res[1]
if O.tmp: np.save(TMP + '/c1.npy', c1)
u8 = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8); qn = lambda a, n: np.round(a * n) / n   # 凹凸の絵は段階を減らして無劣化で圧縮する（にじみ防止）
c1 = np.dstack([qn(c1[..., :2] - .5, 48) + .5, qn(c1[..., 2:3], 24), qn(c1[..., 3:], 16)]); Image.fromarray(u8(c0), 'RGBA').save(O.out + '/autos0.webp', quality=84, alpha_quality=100, method=6, exact=True); Image.fromarray(u8(c1), 'RGBA').save(O.out + '/autos1.webp', lossless=True, quality=100, method=6, exact=True); E = u8(ce).reshape(H_ // 2, 2, W_ // 2, 2, 3).mean((1, 3)).astype(np.uint8); Image.fromarray(E).save(O.out + '/autos2.webp', quality=70, method=5)
# ---- 形を書き出す ----
UV = lambda m: np.array([((u - charts[c].u0) * charts[c].sc + charts[c].at[0], (v - charts[c].v0) * charts[c].sc + charts[c].at[1]) if c[0] != '#' else (charts[c].at[0] + charts[c].w / 2, charts[c].at[1] + charts[c].h / 2) for c, (u, v) in zip(m['ch'], m['uv'])]) / (W_, H_)
nq = (np.clip(cn, -1, 1) * 2047).round().astype('<i2'); nq.tofile(TMP + '/normal.bin'); J = dict(tex=[W_, H_], normal=[W_ // 4, H_ // 4], plate=plates.layout(charts, W_, H_), kinds=[])
for k in kinds:
    d, info = k['d'], k['info']; J['kinds'].append(dict(name=k['name'], len=d.get('full', d['L']), wid=d.get('wid', d['W']), hgt=d.get('hgt', d['H']), axles=[round(v, 3) for v in k['ax']], tire=d['tire'], use=d.get('use', 'car'), paints=d['paints'], cabin=cars.cabin(d, info), side=[float(v) for v in ((lambda q: ((q.at[0] - (q.u0 + d.get('shift', 0)) * q.sc) / W_, q.sc / W_, (q.at[1] - q.v0 * q.sc) / H_, q.sc / H_))(charts[k['name'] + ':S']))], budget=d.get('budget', [8800, 1750, 245]), parts={}))
    for key, m in k['m'].items():
        w = m['w']; use = np.array([(1 if c.split(':')[0] == k['name'] and c.split(':')[1] in BODY else 0) + (2 if c[0] == 'P' else 0) for c in m['ch']]); fn = f"{k['name']}_{key}"; np.concatenate([m['p'], m['n'], UV(m), m['ao'][:, None], use[:, None], w], 1).astype('<f4').tofile(f'{TMP}/{fn}.v'); m['f'].astype('<u4').tofile(f'{TMP}/{fn}.i'); J['kinds'][-1]['parts'][key] = [len(m['p']), len(m['f'])]
json.dump(J, open(TMP + '/head.json', 'w')); log('絵', *(f'{f} {os.path.getsize(O.out + "/" + f) / 1024:.0f}KB' for f in ('autos0.webp', 'autos1.webp', 'autos2.webp'))); subprocess.run(['node', HERE + '/pack.mjs', TMP, O.out], check=True); log('完了')
