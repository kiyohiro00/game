# data/bldg.bin と data/broof.webp を作る
#   python3 make.py <作業フォルダ> <出力フォルダ>
# 作業フォルダに置くもの: bldg0.bin(前の版) bldg.pkl(gml.py の出力) ortho4.npy(2024年オルソ, 0.25m/画素)
#                         road.png(道路の面, 0.5m) osm.json game4.npy(写真のない北端・西端で使う航空写真)
import sys, os, json, math, struct, pickle, collections
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter, distance_transform_edt
from shapely.geometry import Polygon, Point, box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely import contains_xy
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from roof import *
WK, OUT = sys.argv[1], sys.argv[2]; X0, Z0, X1, Z1 = -1211.5354538783104, -1302.491822945784, 1392.0494698954594, 1413.0809471866232
USE = {411: 0, 412: 1, 413: 2, 415: 3, 402: 4, 404: 5, 401: 6, 403: 7, 422: 8, 421: 9, 431: 10, 441: 11, 452: 12, 451: 13, 461: 14}
KIND = ['house', 'shed', 'hshop', 'aptL', 'apt', 'hotel', 'office', 'shop', 'factory', 'logi', 'school', 'clinic', 'green', 'farm', 'garage', 'temple', 'kinder', 'roofonly']
SUB = ['', 'convenience', 'fuel', 'food', 'clinic', 'car', 'kinder', 'temple', 'market', 'school', 'gym', 'police', 'post', 'fire', 'pharmacy', 'bank', 'storage']
# ---- 前の版の一覧と、PLATEAU の属性を合わせる
b0 = open(WK + '/bldg0.bin', 'rb').read(); n0 = struct.unpack('<i', b0[:4])[0]; m0 = np.frombuffer(b0, '<i2', n0 * 10, 8).reshape(n0, 10); v0 = np.frombuffer(b0, '<i2', offset=8 + n0 * 20).reshape(-1, 2) / 20; o0 = np.r_[0, np.cumsum(m0[:, 0])]
PL = pickle.load(open(WK + '/bldg.pkl', 'rb')); PP = [Polygon(b['P'][0][0]).buffer(0) for b in PL]; T = STRtree(PP); B = []; used = set()
for i in range(n0):
    r = v0[o0[i]:o0[i + 1]]; p = Polygon(r).buffer(0); bi, bv = -1, .5
    for j in T.query(p):
        a = p.intersection(PP[j]).area; u = a / (p.area + PP[j].area - a + 1e-9)
        if u > bv: bi, bv = int(j), u
    a = PL[bi] if bi >= 0 else {}; used.add(bi)
    B.append(dict(r=r, h=m0[i, 1] / 10, g=m0[i, 2] / 10, use=int(m0[i, 3]), st=int(m0[i, 4]), sty=int(a.get('sty') or 0) if a.get('sty') != '88' else 0, upd=a.get('upd', 2016 if not m0[i, 8] else 0) if a else (0 if m0[i, 8] else 2016), rc=m0[i, 5:8], tfa=a.get('tfa', -1), fpa=a.get('fpa', -1), src=i))
# 前の版で抜けていたもの（面積の大きい3棟）。競技場は別に作ってある
for j, b in enumerate(PL):
    p = PP[j]
    if j in used or p.is_empty: continue
    c = p.centroid
    if not (X0 + 5 < c.x < X1 - 5 and Z0 + 5 < c.y < Z1 - 5) or p.area < 300 or (c.x + 620) ** 2 + (c.y + 566) ** 2 < 240 ** 2: continue
    r = np.asarray(p.exterior.coords)[:-1]
    if area(r) > 0: r = r[::-1]
    B.append(dict(r=r, h=b['z1'] - b['z0'], g=b['z0'], use=USE.get(b['use'], 14), st=b['st'] if b['st'] < 90 else 0, sty=int(b['sty']) if b['sty'] != '88' else 0, upd=b['upd'], rc=(150, 150, 150), tfa=b['tfa'], fpa=b['fpa'], src=-1, new=1)); print('add', c.x, c.y, p.area)
DROP = set(json.load(open(WK + '/drop.json'))) if os.path.exists(WK + '/drop.json') else set(); B = [b for b in B if b['src'] not in DROP]; print('buildings', len(B), 'dropped', len(DROP))
sgn = np.sign(area(v0[o0[0]:o0[1]])); print('ring sign', sgn, collections.Counter(np.sign(area(b['r'])) for b in B))
# ---- 地図の施設から建物の種類を足す
KX, KZ, LO, LA = 90284.534, 110957.031, 139.7245, 35.898; EL = json.load(open(WK + '/osm.json'))['elements']; poly = [Polygon(b['r']).buffer(0) for b in B]; T = STRtree(poly)
def tag(t):
    a, s, h = t.get('amenity', ''), t.get('shop', ''), t.get('healthcare', '')
    if s == 'convenience': return 1
    if a == 'fuel': return 2
    if a in ('restaurant', 'fast_food', 'cafe', 'pub', 'bar', 'ice_cream'): return 3
    if a in ('clinic', 'dentist', 'doctors', 'hospital', 'veterinary') or h: return 4
    if s in ('car', 'car_repair', 'car_parts', 'tyres', 'motorcycle'): return 5
    if a in ('kindergarten', 'childcare') or t.get('building') == 'kindergarten': return 6
    if a == 'place_of_worship' or t.get('building') in ('temple', 'shrine'): return 7
    if s in ('supermarket', 'mall', 'department_store', 'doityourself', 'electronics', 'clothes'): return 8
    if a in ('school', 'university') or t.get('building') == 'school': return 9
    if t.get('leisure') in ('sports_centre', 'fitness_centre'): return 10
    if a == 'police': return 11
    if a == 'post_office': return 12
    if a == 'fire_station': return 13
    if a == 'pharmacy' or s == 'chemist': return 14
    if a == 'bank': return 15
    if s == 'storage_rental': return 16
    return 0
for b in B: b['sub'] = 0; b['lv'] = 0; b['bt'] = ''
osmb = []
for e in EL:
    t = e.get('tags') or {}; k = tag(t)
    if e['type'] == 'node':
        if not k: continue
        q = Point((e['lon'] - LO) * KX, -(e['lat'] - LA) * KZ); c = [int(j) for j in T.query(q.buffer(4)) if poly[j].distance(q) < 4]
        if c: j = min(c, key=lambda j: (poly[j].distance(q), -poly[j].area)); B[j]['sub'] = k if k != 6 or poly[j].area > 80 else B[j]['sub']
    elif e['type'] == 'way' and len(e.get('geometry', [])) > 3 and ('building' in t or k):
        q = Polygon([((g['lon'] - LO) * KX, -(g['lat'] - LA) * KZ) for g in e['geometry']]).buffer(0)
        if q.is_empty or q.area > 60000: continue
        if 'building' in t: osmb.append(q)
        for j in T.query(q):
            f = q.intersection(poly[j]).area
            if f > .6 * poly[j].area and (k and (k not in (7, 9, 6, 2) or poly[j].area > 60 or k == 2)): B[j]['sub'] = k
            if 'building' in t and f > .5 * poly[j].area and f > .4 * q.area:
                B[j]['bt'] = t['building']
                if t.get('building:levels', '').isdigit(): B[j]['lv'] = int(t['building:levels'])
print('sub', collections.Counter(SUB[b['sub']] for b in B), 'levels', sum(b['lv'] > 0 for b in B))
# ---- 建物どうし・道路との位置関係
road = np.asarray(Image.open(WK + '/road.png')) > 0; RH, RW = road.shape; occ = Image.new('I', (RW, RH), 0); dr = ImageDraw.Draw(occ)
for i, b in enumerate(B): dr.polygon([((x - X0) * 2, (z - Z0) * 2) for x, z in b['r']], fill=i + 1)
occ = np.asarray(occ)
def look(x, z, nx, nz, i, far):
    """外向きにたどって、最初に当たる建物と道路までの距離"""
    db = far; dr_ = far; k = np.arange(.6, far, .5); px = ((x + nx * k - X0) * 2).astype(int).clip(0, RW - 1); pz = ((z + nz * k - Z0) * 2).astype(int).clip(0, RH - 1); o = occ[pz, px]; h = np.where((o > 0) & (o != i + 1))[0]
    if len(h): db = k[h[0]]
    h = np.where(road[pz, px])[0]
    if len(h) and k[h[0]] < db: dr_ = k[h[0]]
    return db, dr_
# ---- 1棟ずつ
M = np.load(WK + '/ortho4.npy', mmap_mode='r'); G4 = np.load(WK + '/game4.npy', mmap_mode='r') if os.path.exists(WK + '/game4.npy') else None
def sample(M, U, V, c, s):
    x = U * c - V * s; z = U * s + V * c; fx = (x - X0) * 4 - .5; fz = (z - Z0) * 4 - .5; i0, j0 = max(int(fx.min()) - 2, 0), max(int(fz.min()) - 2, 0); i1, j1 = int(fx.max()) + 4, int(fz.max()) + 4
    C = np.asarray(M[j0:j1, i0:i1]).astype('f4'); return np.stack([map_coordinates(C[..., k], [fz - j0, fx - i0], order=1, mode='nearest') for k in range(3)], -1)
def step_score(r):
    """輪郭に沿った明るさの段差（弱いほど、写真ではまだ更地）"""
    i0, j0 = max(int((r[:, 0].min() - X0) * 4) - 12, 0), max(int((r[:, 1].min() - Z0) * 4) - 12, 0); C = np.asarray(M[j0:int((r[:, 1].max() - Z0) * 4) + 12, i0:int((r[:, 0].max() - X0) * 4) + 12]).astype('f4').mean(-1); L = np.log(C + 8); on = of = w = 0
    for k in range(len(r)):
        p, q = r[k], r[(k + 1) % len(r)]; d = q - p; l = math.hypot(*d)
        if l < 2: continue
        P = p + d * (np.arange(.4, l - .4, .25)[:, None] / l); n = np.array([-d[1], d[0]]) / l; f = lambda o: map_coordinates(L, [(P[:, 1] + n[1] * o - Z0) * 4 - j0 - .5, (P[:, 0] + n[0] * o - X0) * 4 - i0 - .5], order=1, mode='nearest'); g = lambda o: abs(np.median(f(o + .45) - f(o - .45)))
        on += max(g(-.3), g(0), g(.3)) * l; of += (g(-1.6) + g(-2.2) + g(1.6)) / 3 * l; w += l
    return (on - .6 * of) / max(w, 1e-6)
grp = list(range(len(B)))   # 壁を接する棟（段々のマンションなど）をひとまとめにする
def root(i):
    while grp[i] != i: grp[i] = grp[grp[i]]; i = grp[i]
    return i
for i, b in enumerate(B):
    if poly[i].is_empty or b['use'] not in (1, 2, 5, 14) or b['h'] < 10: continue
    for j in T.query(poly[i].buffer(.3)):
        if j > i and B[j]['use'] in (1, 2, 5, 14) and B[j]['h'] > 7 and poly[i].buffer(.3).intersection(poly[j]).area > .5: grp[root(int(j))] = root(i)
cen = np.array([[p.centroid.x, p.centroid.y] if not p.is_empty else b['r'].mean(0) for p, b in zip(poly, B)]); axs = np.array([axis(b['r']) for b in B]); ar = np.array([abs(area(b['r'])) for b in B])
cr = lambda a, b: a[0] * b[1] - a[1] * b[0]; stat = collections.Counter(); PATCH = []; RES = 2.
for i, b in enumerate(B):
    A = ar[i]; b['a'] = A; h = b['h']; use = b['use']; st = b['st'] if 0 < b['st'] < 60 else 0
    # まわりの古さ: 向きがばらばらで小屋や大きな家が多いところは昔からの集落
    k = np.where((np.abs(cen - cen[i]).max(1) < 65) & (ar > 40))[0]; w = ar[k]; co = abs((w * np.exp(4j * axs[k])).sum()) / max(w.sum(), 1); ks = ((np.abs(cen - cen[i]).max(1) < 45) & (ar < 40)).sum() / max(1, len(k)); big = np.median(ar[k]) if len(k) else 100
    old = float(np.clip(.9 - co, 0, 1) * 1.2 + np.clip((big - 85) / 90, 0, .7) + np.clip(ks - .4, 0, .5) * .6) if len(k) else .8
    if b['upd'] != 2016: old = min(old, .2)
    elif b['sty'] == 5: old += .25
    elif b['sty'] == 3: old -= .3
    b['old'] = old = float(np.clip(old, 0, 1)); era = 2 if b['upd'] == 0 else 1 if b['upd'] == 2021 else 0
    # 種類
    s = b['sub']
    if A <= 24 or h < 2.6 or (A < 34 and h < 3.4 and use in (0, 2, 3, 14, 13)): kd = 'shed'
    elif A < 60 and h < 4.2 and use in (0, 1, 2, 3, 14, 13, 11, 10): kd = 'garage'
    elif s == 7 and A > 40: kd = 'temple'
    elif s == 6 and use in (8, 14): kd = 'kinder'
    elif use in (0, 3): kd = 'house' if A < 330 and h < 12 else 'apt' if h >= 12 else 'office' if use == 3 else 'house'
    elif use == 14: kd = 'house' if A < 230 and h < 11.5 and h > 4.4 else 'garage' if A < 120 and h <= 4.4 else 'apt' if h > 12 else 'shop' if A < 900 and b['sty'] == 0 and h < 9 else 'factory' if h < 13 else 'logi'
    elif use == 2: kd = 'hshop' if A < 240 and h < 11.5 else 'apt'
    elif use == 1: kd = 'aptL' if h < 11.2 and A < 700 and (st or 2) <= 3 else 'apt'
    elif use == 7: kd = 'hotel'
    elif use == 13: kd = 'green' if (b['bt'] == 'greenhouse' or (A > 150 and h < 4.2)) else 'farm'
    elif use == 8: kd = 'school' if (s == 9 or A > 420) and s != 4 else 'clinic' if s == 4 or A > 90 else 'house' if h > 4.5 else 'garage'
    elif use in (6, 9, 5): kd = 'office'
    elif use == 4: kd = 'shop'
    elif use == 10: kd = 'logi' if A > 2500 and h > 11 else 'factory'
    else: kd = 'factory'
    if s in (1, 3, 5, 8, 14, 15) and kd in ('house', 'factory', 'office') and use in (4, 14, 6, 5) and A > 60: kd = 'shop'
    if s == 4 and kd in ('office', 'shop', 'house') and A > 60 and use != 0: kd = 'clinic'
    # 細長く高すぎるもの: マンションに接していれば階段室、そうでなければ木や電線を拾った高さなので階数まで下げる
    if kd in ('shed', 'garage') and h > 6.4 and A < 60:
        if st >= 5 and use in (1, 5, 14): kd = 'apt'
        else: h = b['h'] = round(min(h, 2.9 * max(1, min(st or 1, 2)) + .4), 1)
    if kd == 'house' and st and h > 3.3 * st + 3.4: h = b['h'] = round(3.3 * st + 3.0, 1)
    b['kind'] = kd
    # 階数
    if kd in ('house', 'hshop', 'aptL', 'clinic', 'kinder', 'temple', 'farm'):
        lim = 1 if h < 5.2 else 2 if h < 8.9 else 3 if h < 11.6 else 4
        f = min(st, lim + (1 if st == 3 and h > 8.4 else 0)) if st else (b['lv'] or lim); f = max(1, min(f, int(max(1, (h - .4) // 2.35)))); f = max(f, 2) if h > 7.4 and kd != 'temple' and kd != 'farm' else f
    elif kd in ('apt', 'hotel'): f = max(1, round((h - .5) / (3.02 if kd == 'apt' else 3.3)))
    elif kd in ('shed', 'garage', 'green'): f = 1
    else:
        f = b['lv'] or st or max(1, round(h / 3.7)); f = min(f, max(1, int(h // 2.9))); f = max(f, math.ceil(h / 9))
    b['fl'] = int(f)
    # 輪郭と屋根
    an, q = ortho_ring(b['r']); c, sn = math.cos(an), math.sin(an); b['an'] = an; b['parts'] = []; loc = rot(b['r'], c, sn); pt = None; FL = 0
    cov = (b['r'][:, 0].min() > -1095 and b['r'][:, 1].min() > -1146) if A > 24 else True
    if q is not None and area(q) * sgn < 0: q = q[::-1]
    fitk = q is not None and A > 14 and h < 12.6 and (A < 420 and kd in ('house', 'shed', 'garage', 'hshop', 'aptL', 'farm', 'temple', 'clinic', 'kinder', 'office', 'shop', 'factory')) and h > 2.4
    if q is not None: loc = q
    u0, vv0 = loc.min(0); u1, vv1 = loc.max(0); src = M
    if A > 14:
        U, V = np.meshgrid(np.arange(u0 + .125, u1 + .12, .25), np.arange(vv0 + .125, vv1 + .12, .25)); C8 = sample(M, U, V, c, sn)
        if (C8.min(-1) > 250).mean() > .3 and G4 is not None and not cov: C8 = np.asarray(sample(G4, U, V, c, sn)) * np.array([1.08, 1., .9]); src = G4
        C = lin(np.clip(C8, 0, 255) / 255); I = C @ np.array([.3, .59, .11]); ins = contains_xy(Polygon(loc).buffer(-.45), U, V)
        if ins.sum() < 12: ins = contains_xy(Polygon(loc), U, V)
        md0 = np.median(C[ins], 0); sc0 = step_score(b['r']) if b['upd'] == 0 and src is M else 1; b['later'] = bool(b['upd'] == 0 and src is M and (sc0 < .115 or (sc0 < .33 and (md0[0] > md0[2] * 1.42 or (md0[1] > md0[0] * 1.02 and md0[1] > md0[2] * 1.3)))))
        if b['later']: C[:] = [(.10, .105, .115), (.075, .078, .085), (.13, .12, .115), (.16, .165, .17)][i * 7 % 4]; I = C @ np.array([.3, .59, .11]); I = I * np.where((U + V) * .7 % 2 > 1, 1.02, .98)
    sh = np.full(5, AMB + SUN[1]); AS = None; tp = 0
    if fitk and ins.sum() > 25:
        R, BP = rects(q); f = fit(R, an, U, V, I, ins)
        if f:
            best = f[0]; al = {}
            for x in f: al.setdefault(x[2], x)
            if src is G4: # ずれのある写真では形だけ控えめに決める
                w, d = R[0][1] - R[0][0], R[0][3] - R[0][2]; best = al[1] if .7 < w / d < 1.4 or al[1][1] < min(al[2][1], al[3][1]) else al[2 if w >= d else 3]
            sc, e, tp, ws, pit, md = best; lum = float(np.median(I[ins])); w, d = R[0][1] - R[0][0], R[0][3] - R[0][2]
            if b['later']: k_ = (i * 2654435761 >> 8) % 100; best = al[1 if k_ < 45 else (2 if w >= d else 3) if k_ < 75 else 5]; sc, e, tp, ws, pit, md = best
            # 色が一様で向きが決めにくいもの: 家は棟が長手方向の切妻、白く平らなものは陸屋根
            if kd in ('house', 'hshop', 'aptL') and not b['later'] and tp in (0, 4, 6, 7) and al[0][1] - e < .02:
                if lum > .55 or (old < .3 and (i * 7919) % 10 < 3): tp, ws = 0, tuple(0 for _ in ws)
                elif old < .3 and (i * 104729) % 10 < 5: tp = 5 if math.cos(an) > .3 else 4; ws = tuple(ws)
                else: g = al.get(2 if w >= d else 3); tp, ws, pit = g[2], g[3], g[4]
            if kd in ('garage', 'factory', 'shop', 'office', 'clinic') and (al[0][1] - e < .035 or b['later']): tp, ws = 0, tuple(0 for _ in ws)
            if kd == 'shed' or (kd == 'garage' and tp): tp = 0 if tp in (0, 1) or A < 16 else tp
            ts = [tp] + [(0 if tp == 0 else t) for t in ws] + [t for t in [1] * (len(R) - 1 - len(ws))]; b['parts'] = [(t, r[:4]) for t, r in zip(ts, R)]
            if kd in ('house', 'hshop', 'aptL', 'clinic', 'kinder', 'temple', 'farm') and tp:
                un = unary_union([box(r[0] - .001, r[2] - .001, r[1] + .001, r[3] + .001) for r in R])
                if un.geom_type == 'Polygon': # 壁は屋根のかかる範囲だけにして、出っぱりは別の部品にする
                    e2 = np.asarray(un.exterior.coords)[:-1]; e2 = np.round(e2, 2); e2 = e2[::-1] if area(e2) * sgn < 0 else e2; k2 = [j for j in range(len(e2)) if abs(cr(e2[j] - e2[j - 1], e2[(j + 1) % len(e2)] - e2[j])) > 1e-3]; loc = e2[k2]; b['parts'] += [(8, r) for r in BP if min(r[1] - r[0], r[3] - r[2]) > .55 and (r[1] - r[0]) * (r[3] - r[2]) > .9]
            else: b['parts'] = [p for p in b['parts'] if tp]
            if tp: _, AS = compose([p for p in b['parts'] if p[0] < 8], U, V); sh = shade(an, pit)
            stat[kd, tp] += 1
    b['tp'] = tp; b['loc'] = loc; b['r2'] = unrot(loc, c, sn)
    # 屋根の色（陰影を割り戻した反射率）
    if A > 14:
        S_ = sh[AS] if AS is not None else np.full(U.shape, AMB + SUN[1]); a = C / (S_[..., None] if not b['later'] else 1) * (.52 if not b['later'] else 1.); med = np.median(a[ins], 0); la = a @ np.array([.3, .59, .11]); lm = float(np.median(la[ins])); lit = S_ > .3
        if AS is not None and (ins & lit).sum() > 20: med = np.median(a[ins & lit], 0); lm = float(med @ np.array([.3, .59, .11]))
        k = np.clip(la / max(lm, .01), .02, 9); low = np.clip((.62 - k) / .5, 0, 1); a *= (1 + low * (.62 / np.maximum(k, .08) - 1) * .72)[..., None] # 落ちた影を持ち上げる
        rel = np.where(S_ > .3, .92, .45)[..., None]; a = med * (1 - rel) + a * rel; a = np.clip(a, med * .28, np.maximum(med * 2.6, .5)); a[~contains_xy(Polygon(loc).buffer(.05), U, V)] = med
        if src is G4: a = med * .45 + a * .55
        if AS is not None: # 勾配屋根: 小さなむらは弱め、パネルなど大きな違いは残す
            lr = np.log(np.maximum(a, 1e-3) / np.maximum(med, 1e-3)); lr = np.stack([gaussian_filter(lr[..., q_], .8) for q_ in range(3)], -1); m_ = np.abs(lr.mean(-1, keepdims=True)); a = med * np.exp(lr * np.clip((m_ - .12) / .4, .22, 1.))
        elif A > 3000 and use in (4, 5): bl = np.stack([gaussian_filter(a[..., q_], 6) for q_ in range(3)], -1); kp = np.clip((gaussian_filter(a.mean(-1), 9) / max(g_ := float(med.mean()), .01) - 1.5) / .5, 0, 1)[..., None]; a = a * kp + (bl * .6 + med * .4) * (1 - kp)   # 屋上駐車場: 写り込んだ車をぼかす
        g = med.mean(); gr = med[1] / max(med[0], med[2]); b['pbad'] = gr > 1.25 and lm < .12; b['col'] = np.clip(med, .02, .8)
        if A > 26 and kd not in ('green',): W_, H_ = max(3, math.ceil((u1 - u0) * RES)), max(3, math.ceil((vv1 - vv0) * RES)); PATCH.append((i, a, U, V, u0, vv0, W_, H_, 1 / RES))
    else: b['col'] = np.array([.35, .35, .35])
    b['lum'] = float(np.mean(b['col']))
    # 辺ごと: となりの建物・道路までの距離
    r = b['r2']; n = len(r); b['edge'] = []; bs = -1e9; b['front'] = 0; b['fd'] = 99.
    for j in range(n):
        p, qq = r[j], r[(j + 1) % n]; d = qq - p; L = math.hypot(*d); nx, nz = (-d[1] / L, d[0] / L) if L > 0 else (0, 1); hn = 0; D = []; Rr = []
        for t in (.2, .5, .8): x, z = p + d * t; db, dd = look(x, z, nx, nz, i, 26); D.append(db); Rr.append(dd)
        near = [k_ for t in (.15, .5, .85) for k_ in T.query(Point(p[0] + d[0] * t + nx * .4, p[1] + d[1] * t + nz * .4), predicate='within') if k_ != i]
        if near: k_, cn = collections.Counter(near).most_common(1)[0]; hn = B[k_]['g'] + B[k_]['h'] - b['g'] if cn >= 2 else 0
        b['edge'].append((max(0, min(63.5, hn)), min(D[1], sorted(D)[1])))
        rd = min(Rr); sc = -rd - (6 if rd >= 26 else 0) + min(L, 9) * .55 + nz * .8
        if L > 1.6 and sc > bs: bs = sc; b['front'] = j; b['fd'] = rd
for k, v in sorted(stat.items()): print(k, v)
pickle.dump(B, open(WK + '/out.pkl', 'wb'))
# ---- 屋根写真の詰め合わせ
AW = 2048; PATCH.sort(key=lambda p: (-p[7], -p[6])); x = y = sh_ = 0; pos = {}
for p in PATCH:
    w, h_ = p[6] + 2, p[7] + 2
    if x + w > AW: x = 0; y += sh_; sh_ = 0
    pos[p[0]] = (x, y); x += w; sh_ = max(sh_, h_)
AH = math.ceil((y + sh_) / 128) * 128; at = np.zeros((AH, AW, 3), 'f4'); print('atlas', AW, AH, len(PATCH), 'fill', sum((p[6] + 2) * (p[7] + 2) for p in PATCH) / AW / AH)
for i, a, U, V, u0, vv0, w, h_, st in PATCH:
    px, py = pos[i]; g = np.stack([gaussian_filter(a[..., k], .55) for k in range(3)], -1); us = u0 + (np.arange(-1, w + 1) + .5) * st; vs = vv0 + (np.arange(-1, h_ + 1) + .5) * st; UU, VV = np.meshgrid((us - U[0, 0]) / .25, (vs - V[0, 0]) / .25); at[py:py + h_ + 2, px:px + w + 2] = np.stack([map_coordinates(g[..., k], [VV, UU], order=1, mode='nearest') for k in range(3)], -1)
c8 = np.where(at <= .0031308, at * 12.92, 1.055 * np.maximum(at, 1e-6) ** (1 / 2.4) - .055); Image.fromarray((c8 * 255 + .5).clip(0, 255).astype('uint8')).save(OUT + '/broof.webp', quality=58, method=6)
# ---- 書き出し
MM, VV, EE, PQ, PK = [], [], [], [], []
for i, b in enumerate(B):
    r = b['r2']; o = b['loc'][0]; col = b['col']; q = lambda v: int(round(min(1, max(0, v)) ** .5 * 255)); ax, ay = pos.get(i, (-1, 0)); sy = b['sty']; era = 2 if b['upd'] == 0 else 1 if b['upd'] == 2021 else 0
    MM.append([len(r), round(b['h'] * 10), round(b['g'] * 10), b['use'], b['st'], len(b['parts']), b['front'], sy | era << 3 | b['sub'] << 5 | (1 << 10 if b.get('new') else 0), round(b['an'] * 1e4), ax, ay, q(col[0]) | q(col[1]) << 8, q(col[2]) | round(b['old'] * 255) << 8, KIND.index(b['kind']) | b['fl'] << 8, root(i), round(min(b['fd'], 30) * 10)]); VV.append(r)
    EE += [(min(255, round(e[0] * 4)), min(255, round(e[1] * 10))) for e in b['edge']]
    for t, R in b['parts']: PQ.append([round((R[0] - o[0]) * 20), round((R[1] - o[0]) * 20), round((R[2] - o[1]) * 20), round((R[3] - o[1]) * 20)]); PK.append(t)
MM = np.array(MM); MM = np.where(MM > 32767, MM - 65536, MM).astype('<i2'); VV = np.round(np.concatenate(VV) * 20).astype('<i2')
buf = struct.pack('<4i', len(B), len(VV), len(PQ), AH) + MM.tobytes() + VV.tobytes() + np.array(PQ, '<i2').tobytes() + np.array(EE, 'u1').tobytes() + np.array(PK, 'u1').tobytes(); open(OUT + '/bldg.bin', 'wb').write(buf)
print('bldg.bin', len(buf), 'verts', len(VV), 'parts', len(PQ), 'broof', os.path.getsize(OUT + '/broof.webp')); print(collections.Counter(b['kind'] for b in B), 'later', sum(b.get('later', False) for b in B), 'pbad', sum(b.get('pbad', False) for b in B), 'groups', sum(1 for i in range(len(B)) if root(i) != i))
