"""形状ライブラリ: 陰関数の曲面と、その面に沿ったパネルを作る。
座標系(m): x=前輪軸から後方, y=車両の右(運転席側), z=上。"""
import numpy as np, bpy, bmesh, os
from scipy.interpolate import CubicSpline, PchipInterpolator, RectBivariateSpline
from mathutils.geometry import delaunay_2d_cdt
from mathutils import Vector
import shapely
from shapely.geometry import Polygon, LineString

MATS = {}
Q = float(os.environ.get('CAMPER_Q', 1))      # 面の粗さ(Web用は大きくして軽くする)
def V(*a): return np.array(a, float)
def unit(v): return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)
def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def pc(xs, ys): 
    f = PchipInterpolator(xs, ys); lo, hi = xs[0], xs[-1]
    return lambda x: f(np.clip(x, lo, hi))
def rmax(a, b, r, p=2.2):
    """2つの面を半径 r で丸めてつなぐ(凸の角)"""
    A = np.maximum(a + r, 0); B = np.maximum(b + r, 0)
    return (A ** p + B ** p) ** (1 / p) + np.minimum(np.maximum(a, b) + r, 0) - r
def rmin(a, b, r, p=2.2): return -rmax(-a, -b, r, p)

# ---------- メッシュ生成 ----------
def coll(name):
    c = bpy.data.collections.get(name)
    if not c:
        c = bpy.data.collections.new(name); bpy.context.scene.collection.children.link(c)
    return c
CUR = ['Body']
def mk(name, verts, faces, mat=None, normals=None, smooth=True, sharp=None, uv=None, col=None, matidx=None):
    me = bpy.data.meshes.new(name)
    verts = np.asarray(verts, float)
    if isinstance(faces, np.ndarray): faces = faces.tolist()
    me.from_pydata(verts.tolist(), [], faces); me.validate(verbose=False)
    ob = bpy.data.objects.new(name, me); coll(col or CUR[0]).objects.link(ob)
    for m in (mat if isinstance(mat, (list, tuple)) else [mat]):
        if m is not None: me.materials.append(MATS[m] if isinstance(m, str) else m)
    if matidx is not None: me.polygons.foreach_set('material_index', np.asarray(matidx, np.int32))
    me.polygons.foreach_set('use_smooth', np.full(len(me.polygons), smooth))
    if uv is not None:
        l = me.uv_layers.new(name='UVMap'); vi = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', vi)
        l.data.foreach_set('uv', np.asarray(uv, np.float32)[vi].ravel())
    me.update()
    if sharp is not None: me.set_sharp_from_angle(angle=np.radians(sharp))
    if normals is not None: me.normals_split_custom_set_from_vertices(unit(np.asarray(normals, float)).tolist())
    return ob
def bm_obj(name, bm, mat, sharp=35, col=None):
    me = bpy.data.meshes.new(name); bm.normal_update(); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); coll(col or CUR[0]).objects.link(ob)
    if mat: me.materials.append(MATS[mat])
    me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.set_sharp_from_angle(angle=np.radians(sharp))
    return ob

# ---------- 陰関数の曲面 ----------
class Surf:
    def __init__(s, f): s.f = f
    def grad(s, P, e=1.5e-3):
        g = np.empty_like(P)
        for i in range(3):
            d = np.zeros(3); d[i] = e; g[:, i] = (s.f(P + d) - s.f(P - d)) / (2 * e)
        return g
    def normal(s, P): return unit(s.grad(P))
    def snap(s, P, n=10):
        P = np.array(P, float)
        for _ in range(n):
            g = s.grad(P); st = (s.f(P) / np.maximum((g * g).sum(1), 1e-3))[:, None] * g
            l = np.linalg.norm(st, axis=1, keepdims=True); P -= st * np.minimum(1, .03 / np.maximum(l, 1e-9))
        return P
    def cast(s, O, D, T=14.0, n=0):
        """外側から光線を飛ばして最初に当たる点(スフィアトレース + 二分法)"""
        m = max(len(np.atleast_2d(O)), len(np.atleast_2d(D))); O = np.broadcast_to(np.asarray(O, float), (m, 3)); D = unit(np.broadcast_to(np.asarray(D, float), (m, 3)))
        t = np.zeros(m); lo = np.zeros(m); hi = np.full(m, np.nan); act = np.arange(m)
        for _ in range(900):
            f = s.f(O[act] + D[act] * t[act, None]); hit = f <= 0; hi[act[hit]] = t[act[hit]]; act = act[~hit]; f = f[~hit]
            lo[act] = t[act]; t[act] += np.clip(f * .55, .0025, .5); act = act[t[act] < T]
            if not len(act): break
        g = ~np.isnan(hi); lo, hi2, Og, Dg = lo[g], hi[g], O[g], D[g]
        for _ in range(16):
            mid = (lo + hi2) / 2; v = s.f(Og + Dg * mid[:, None]) > 0; lo = np.where(v, mid, lo); hi2 = np.where(v, hi2, mid)
        R = np.full((m, 3), np.nan); R[g] = Og + Dg * ((lo + hi2) / 2)[:, None]; return R
    def offset(s, d): return Surf(lambda P: s.f(P) - d)

class Planar:
    """方向 d に平行な光線での投影"""
    def __init__(s, d, up=(0, 0, 1), start=8.0):
        s.d = unit(V(*d)); r = np.cross(s.d, up); s.r = unit(r); s.u = np.cross(s.r, s.d); s.st = start
    def to2d(s, P): return np.stack([P @ s.r, P @ s.u], -1)
    def ray(s, q): return q[:, :1] * s.r + q[:, 1:] * s.u - s.d * s.st, np.broadcast_to(s.d, (len(q), 3))
class PolarZ:
    """鉛直軸まわりに巻き付ける投影(バンパー等)"""
    def __init__(s, x0, R, back=False): s.x0, s.R, s.sg = x0, R, (1 if back else -1)
    def to2d(s, P): return np.stack([np.arctan2(P[:, 1], s.sg * (P[:, 0] - s.x0)) * s.R, P[:, 2]], -1)
    def ray(s, q):
        a = q[:, 0] / s.R; d = np.stack([s.sg * np.cos(a), np.sin(a), 0 * a], -1); c = np.stack([0 * a + s.x0, 0 * a, q[:, 1]], -1)
        return c + d * 3.0, -d

# ---------- 曲線 ----------
def resample(P, h, closed=False):
    P = np.asarray(P, float); Q = np.vstack([P, P[:1]]) if closed else P
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))]; n = max(2, int(round(d[-1] / h)) + 1)
    t = np.linspace(0, d[-1], n); R = np.stack([np.interp(t, d, Q[:, i]) for i in range(Q.shape[1])], -1)
    return R[:-1] if closed else R
def spline(P, h=.01, closed=False):
    P = np.asarray(P, float); Q = np.vstack([P, P[:1]]) if closed else P
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1) ** .5)]
    c = CubicSpline(d, Q, bc_type='periodic' if closed else 'natural'); return resample(c(np.linspace(0, d[-1], 400)), h, False)[: -1 if closed else None]
def rpoly(P, r, h=.012, nseg=None):
    """角を丸めた多角形。r は角ごとの半径"""
    P = np.asarray(P, float); n = len(P); r = np.broadcast_to(np.asarray(r, float), (n,)); out = []
    for i in range(n):
        a, b, c = P[i - 1], P[i], P[(i + 1) % n]; u = unit(a - b); v = unit(c - b); ang = np.arccos(np.clip(u @ v, -1, 1))
        if r[i] < 1e-5 or ang > np.pi - .02: out.append(b); continue
        l = min(r[i] / np.tan(ang / 2), .49 * np.linalg.norm(a - b), .49 * np.linalg.norm(c - b)); R = l * np.tan(ang / 2)
        ctr = b + unit(u + v) * R / np.sin(ang / 2); p0 = b + u * l - ctr; p1 = b + v * l - ctr; th = np.pi - ang; k = max(3, int(np.ceil(th / .16)))
        for t in np.linspace(0, 1, k + 1): out.append(ctr + (np.sin((1 - t) * th) * p0 + np.sin(t * th) * p1) / np.sin(th))
    out = np.array(out); res = []
    for i in range(len(out)):
        a, b = out[i], out[(i + 1) % len(out)]; k = max(1, int(np.ceil(np.linalg.norm(b - a) / h)))
        res += [a + (b - a) * j / k for j in range(k)]
    return np.array(res)
def rect(x0, x1, z0, z1, r, h=.012): return rpoly([(x0, z0), (x1, z0), (x1, z1), (x0, z1)], r, h)
def xz(P, y): P = np.asarray(P, float); return np.stack([P[:, 0], np.full(len(P), float(y)), P[:, 1]], -1)
def yz(P, x): P = np.asarray(P, float); return np.stack([np.full(len(P), float(x)), P[:, 0], P[:, 1]], -1)
def join(*cs):
    out = []
    for c in cs:
        for p in c:
            if not out or np.linalg.norm(p - out[-1]) > 1.2e-3: out.append(p)
    if np.linalg.norm(out[0] - out[-1]) < 1.2e-3: out.pop()
    return np.array(out)
def mir(P): return np.asarray(P) * [1, -1, 1]

def loop_frame(surf, L):
    n = surf.normal(L); a = unit(L - np.roll(L, 1, 0)); b = unit(np.roll(L, -1, 0) - L)
    ta = unit(np.cross(a, n)); tb = unit(np.cross(b, n)); t = unit(ta + tb); k = 1 / np.maximum((t * ta).sum(1), .6)
    return n, t, k[:, None]
def area2(q): x, y = q.T; return .5 * np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y)

def tri2d(loops, h):
    """境界つき三角形分割。戻り値: 追加した内部点と三角形"""
    poly = Polygon(loops[0], [l for l in loops[1:]]); poly = poly if poly.is_valid else poly.buffer(0)
    x0, y0, x1, y1 = poly.bounds; dy = h * .866; pts = []
    ys = np.arange(y0 + dy / 2, y1, dy); xs = np.arange(x0, x1 + h, h)
    G = np.array([(x + (i % 2) * h / 2, y) for i, y in enumerate(ys) for x in xs]) if len(ys) else np.zeros((0, 2))
    if len(G):
        g = shapely.points(G); m = shapely.contains(poly, g); G = G[m]
        if len(G): G = G[shapely.distance(poly.boundary, shapely.points(G)) > h * .55]
    B = np.vstack(loops); E = []; o = 0
    for l in loops: n = len(l); E += [(o + i, o + (i + 1) % n) for i in range(n)]; o += n
    A = np.vstack([B, G]) if len(G) else B
    vo, _, fo, ov, _, _ = delaunay_2d_cdt([Vector(p) for p in A], E, [], 0, 1e-7)
    vo = np.array([tuple(v) for v in vo]); mp = np.array([o[0] if len(o) else -1 for o in ov]); F = np.array(fo)
    c = vo[F].mean(1); F = F[shapely.contains(poly, shapely.points(c))]; F = mp[F]; F = F[(F >= 0).all(1)]
    return G, F

def panel(name, surf, loops, proj, mat, h=.02, gap=.002, r=.0022, depth=.012, edge=True, uv=None, col=None, back=False):
    """曲面 surf に沿うパネル。loops[0]=外周, 以降=穴 (3D点列, 閉曲線)。縁を折り返す。"""
    h *= Q
    loops = [surf.snap(np.asarray(L, float)) for L in loops]; rings = []; first = []
    for i, L in enumerate(loops):
        a = area2(proj.to2d(L)); n0 = surf.normal(L).mean(0)
        # 視線側から見て外周=反時計回り, 穴=時計回り にそろえる
        if (a > 0) != (i == 0): L = L[::-1]
        n, t, k = loop_frame(surf, L)
        q = proj.to2d(L); qo = proj.to2d(L + t * 1e-3); pol = Polygon(q)
        if (area2(qo) > area2(q)) != (a > 0 if False else (i != 0) == (area2(q) > 0) if False else True) and i == 0: t = -t
        # t は常に材料の外側へ
        A0 = abs(area2(q)); A1 = abs(area2(proj.to2d(L + t * 1e-3)))
        if (A1 > A0) != (i == 0): t = -t
        g2 = gap / 2
        if edge:
            rA = surf.snap(L - t * k * (g2 + r), 4)
            nA = surf.normal(rA)
            rings.append((rA, nA, [(L - t * k * (g2 + r * .293) - n * r * .293, unit(n + t)), (L - t * k * g2 - n * r, t), (L - t * k * g2 - n * (r + depth), t)]))
        else: rings.append((surf.snap(L - t * k * g2, 4), n, []))
    l2 = [proj.to2d(R[0]) for R in rings]
    G, F = tri2d(l2, h)
    O, D = proj.ray(G) if len(G) else (np.zeros((0, 3)),) * 2
    P = surf.cast(O, D) if len(G) else np.zeros((0, 3))
    bad = np.isnan(P).any(1)
    if bad.any(): F = F[~np.isin(F, np.where(bad)[0] + sum(map(len, l2))).any(1)]; P[bad] = 0
    vs = [R[0] for R in rings] + [P]; ns = [R[1] for R in rings] + [surf.normal(P) if len(P) else P]
    VV = np.vstack(vs); NN = np.vstack(ns)
    # 面の向き
    fn = np.cross(VV[F[:, 1]] - VV[F[:, 0]], VV[F[:, 2]] - VV[F[:, 0]]); fl = (fn * NN[F[:, 0]]).sum(1) < 0; F[fl] = F[fl][:, ::-1]
    faces = F.tolist(); off = 0; tot = len(VV); ev = []; en = []
    for (rA, nA, ex) in rings:
        m = len(rA); prev = np.arange(off, off + m); off += m; pv = rA
        for (q, nq) in ex:
            cur = np.arange(tot, tot + m); tot += m; ev.append(q); en.append(nq)
            i = 0; j = 1; fnn = np.cross(pv[1] - pv[0], q[0] - pv[0]); flip = fnn @ (nq[0] + 1e-6) < 0
            a = prev; b = np.roll(prev, -1); c = np.roll(cur, -1); d = cur
            faces += (np.stack([a, b, c, d] if not flip else [d, c, b, a], 1)).tolist(); prev = cur; pv = q
    if ev: VV = np.vstack([VV] + ev); NN = np.vstack([NN] + en)
    if back: NN = -NN; faces = [f[::-1] for f in faces]
    return mk(name, VV, faces, mat, normals=NN, uv=uv(VV) if uv else None, col=col)

def mc(name, surf, lo, hi, h, mat, half=True, keep=None, col=None, snapn=6):
    """陰関数 → メッシュ(左右対称は半分だけ計算)"""
    h *= Q
    from skimage.measure import marching_cubes
    lo = np.array(lo, float); hi = np.array(hi, float)
    ax = [np.arange(lo[i], hi[i] + h, h) for i in range(3)]
    if half: ax[1] = np.arange(0, hi[1] + h, h)
    vol = np.empty([len(a) for a in ax], np.float32); Y, Z = np.meshgrid(ax[1], ax[2], indexing='ij'); q = np.stack([0 * Y.ravel(), Y.ravel(), Z.ravel()], -1)
    for i, x in enumerate(ax[0]): q[:, 0] = x; vol[i] = surf.f(q).reshape(Y.shape)
    v, f, _, _ = marching_cubes(vol, 0.0, spacing=(h, h, h)); v += [a[0] for a in ax]; f = f[:, ::-1].copy()
    if half:
        s = v[:, 1] < 1e-6; v = surf.snap(v, snapn); v[s, 1] = 0; n = len(v); v2 = v * [1, -1, 1]; mp = np.arange(n) + n; mp[s] = np.where(s)[0]
        v = np.vstack([v, v2]); f = np.vstack([f, mp[f][:, ::-1]])
    else: v = surf.snap(v, snapn)
    fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); g = surf.grad(v[f].mean(1)); 
    if np.median((fn * g).sum(1)) < 0: f = f[:, ::-1]
    ob = mk(name, v, f, mat, col=col)
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=h * .12); bmesh.ops.dissolve_degenerate(bm, dist=1e-5, edges=bm.edges); bm.to_mesh(ob.data); bm.free()
    return ob
def analytic_normals(ob, surf, tol=2e-4, flat=True, prune=None):
    """面上の頂点には曲面の正確な法線、切り口には面の法線を割り当てる"""
    if prune:   # 表面以外の面(くり抜きの底など)を消す
        bm = bmesh.new(); bm.from_mesh(ob.data); bm.faces.ensure_lookup_table(); c = np.array([f.calc_center_median()[:] for f in bm.faces]); d = np.abs(surf.f(c)) > prune; bmesh.ops.delete(bm, geom=[f for f, k in zip(bm.faces, d) if k], context='FACES'); bm.to_mesh(ob.data); bm.free()
    me = ob.data; nv = len(me.vertices); co = np.empty(nv * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    on = np.abs(surf.f(co)) < tol; N = surf.normal(co)
    lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv)
    ls = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get('loop_total', ls); pf = np.repeat(np.arange(len(ls)), ls)
    fn = np.empty(len(ls) * 3); me.polygons.foreach_get('normal', fn); fn = fn.reshape(-1, 3)
    L = N[lv].copy(); bad = ~on[lv] | ((L * fn[pf]).sum(1) < .55); fb = np.zeros(len(ls), bool); np.logical_or.at(fb, pf, bad); m = fb[pf]; L[m] = fn[pf][m]
    me.polygons.foreach_set('use_smooth', np.ones(len(ls), bool)); me.normals_split_custom_set(unit(L).tolist()); return ob
def boolean(ob, cutters, op='DIFFERENCE', delete=True):
    bpy.context.view_layer.objects.active = ob
    for c in cutters:
        m = ob.modifiers.new('b', 'BOOLEAN'); m.operation = op; m.object = c; m.solver = 'EXACT'
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); ob.modifiers.clear(); old = ob.data; ob.data = me; bpy.data.meshes.remove(old)
    if delete:
        for c in cutters: d = c.data; bpy.data.objects.remove(c); bpy.data.meshes.remove(d)
    return ob
def prism(name, P2, plane, a, b, mat=None, col=None):
    """2D輪郭を plane='xz','yz','xy' に垂直に a..b だけ押し出す"""
    P = np.asarray(P2, float); n = len(P)
    if area2(P) < 0: P = P[::-1]
    f = {'xz': lambda q, t: np.stack([q[:, 0], 0 * q[:, 0] + t, q[:, 1]], -1), 'yz': lambda q, t: np.stack([0 * q[:, 0] + t, q[:, 0], q[:, 1]], -1), 'xy': lambda q, t: np.stack([q[:, 0], q[:, 1], 0 * q[:, 0] + t], -1)}[plane]
    vs = np.vstack([f(P, a), f(P, b)]); F = [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]
    ob = mk(name, vs, F, mat, smooth=False, col=col); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free(); return ob

# ---------- 部品 ----------
def bevel_obj(ob, w, seg=3, ang=30, sharp=40):
    bm = bmesh.new(); bm.from_mesh(ob.data); ed = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > np.radians(ang)]
    bmesh.ops.bevel(bm, geom=ed, offset=w, segments=seg, profile=.5, affect='EDGES', clamp_overlap=True); bm.normal_update(); bm.to_mesh(ob.data); bm.free()
    ob.data.polygons.foreach_set('use_smooth', np.ones(len(ob.data.polygons), bool)); ob.data.set_sharp_from_angle(angle=np.radians(sharp)); return ob
def box(name, c0, c1, mat, bev=.003, seg=2, rot=None, col=None):
    a = np.minimum(c0, c1); b = np.maximum(c0, c1); c = (a + b) / 2; s = (b - a) / 2
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2)
    for v in bm.verts: v.co = Vector((v.co.x * s[0], v.co.y * s[1], v.co.z * s[2]))
    if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bev, .49 * 2 * s.min()), segments=seg, profile=.5, affect='EDGES', clamp_overlap=True)
    ob = bm_obj(name, bm, mat, 40, col); ob.location = c
    if rot is not None: ob.rotation_euler = rot
    return ob
def cushion(name, c0, c1, mat, r=.03, puff=.012, col=None, rot=None, n=14):
    """ふくらみのあるクッション"""
    a = np.minimum(c0, c1); b = np.maximum(c0, c1); c = (a + b) / 2; s = (b - a) / 2; r = min(r, s.min() * .95)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2); bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=n, use_grid_fill=True)
    P = np.array([v.co[:] for v in bm.verts]); W = np.sign(P) * (1 - (1 - np.abs(P)) ** 1.35); Q = W * s; core = np.clip(Q, -(s - r), s - r); d = Q - core; l = np.linalg.norm(d, axis=1, keepdims=True)
    R = core + d / np.maximum(l, 1e-9) * np.minimum(r, np.abs(d).max(1, keepdims=True) * 1.0 + 0 * l); th = np.argmin(s); u = P[:, [i for i in range(3) if i != th]]
    R[:, th] += np.sign(P[:, th]) * puff * ((1 - u[:, 0] ** 4) * (1 - u[:, 1] ** 4)) * (np.abs(P[:, th]) > .5)
    for v, q in zip(bm.verts, R): v.co = Vector(q)
    ob = bm_obj(name, bm, mat, 80, col); ob.location = c
    if rot is not None: ob.rotation_euler = rot
    return ob
def lathe(name, prof, mat, axis='y', at=(0, 0, 0), n=96, sharp=32, col=None, flip=False):
    """(半径, 軸方向) の断面を回転"""
    prof = np.asarray(prof, float); m = len(prof); th = np.arange(n) * 2 * np.pi / n
    r = prof[:, 0][None] ; h = prof[:, 1][None]; c = np.cos(th)[:, None]; s = np.sin(th)[:, None]
    A = {'y': np.stack([r * c, 0 * r * c + h, r * s], -1), 'x': np.stack([0 * r * c + h, r * c, r * s], -1), 'z': np.stack([r * c, r * s, 0 * r * c + h], -1)}[axis].reshape(-1, 3)
    F = [[i * m + j, ((i + 1) % n) * m + j, ((i + 1) % n) * m + j + 1, i * m + j + 1] for i in range(n) for j in range(m - 1)]
    ob = mk(name, A, F, mat, col=col); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if flip: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(ob.data); bm.free(); ob.data.polygons.foreach_set('use_smooth', np.ones(len(ob.data.polygons), bool)); ob.data.set_sharp_from_angle(angle=np.radians(sharp)); ob.location = at; return ob
def sweep(name, path, prof, mat, up=None, closed=False, cap=True, sharp=35, col=None, scale=None):
    """断面 prof(法線方向 a, 横方向 b) を path に沿って押し出す。up=各点の法線"""
    P = np.asarray(path, float); n = len(P); prof = np.asarray(prof, float); m = len(prof)
    T = (np.roll(P, -1, 0) - np.roll(P, 1, 0)) if closed else np.gradient(P, axis=0); T = unit(T)
    U = np.broadcast_to(np.asarray((0, 0, 1) if up is None else up, float), P.shape); U = unit(U - (U * T).sum(1, keepdims=True) * T); B = np.cross(T, U)
    if not closed:
        pass
    k = np.ones(n)
    a = unit(P - np.roll(P, 1, 0)); 
    if closed: k = 1 / np.maximum(np.sqrt((1 + (a * np.roll(a, -1, 0)).sum(1)) / 2), .5)
    sc = np.ones(n) if scale is None else np.asarray(scale)
    A = (P[:, None] + U[:, None] * prof[None, :, :1] * sc[:, None, None] + B[:, None] * prof[None, :, 1:] * (k * sc)[:, None, None]).reshape(-1, 3)
    F = [[i * m + j, i * m + (j + 1) % m, ((i + 1) % n) * m + (j + 1) % m, ((i + 1) % n) * m + j] for i in range(n if closed else n - 1) for j in range(m)]
    if cap and not closed: F += [list(range(m))[::-1], list(range((n - 1) * m, n * m))]
    ob = mk(name, A, F, mat, col=col); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free()
    ob.data.polygons.foreach_set('use_smooth', np.ones(len(ob.data.polygons), bool)); ob.data.set_sharp_from_angle(angle=np.radians(sharp)); return ob
def circ(r, n=12, sx=1, sy=1): t = np.arange(n) * 2 * np.pi / n; return np.stack([np.cos(t) * r * sx, np.sin(t) * r * sy], -1)
def tube(name, path, r, mat, n=12, closed=False, col=None, h=.01, smooth=True):
    p = spline(path, h, closed) if smooth and len(path) > 2 else np.asarray(path, float)
    t = unit(p[-1] - p[0] + 1e-9); up = (0, 0, 1) if abs(t[2]) < .9 else (1, 0, 0)
    return sweep(name, p, circ(r, n), mat, up=up, closed=closed, col=col)
def cyl(name, a, b, r, mat, n=32, bev=.001, col=None):
    a = np.asarray(a, float); b = np.asarray(b, float); d = b - a; L = np.linalg.norm(d)
    ob = lathe(name, [(0, 0), (r - bev, 0), (r, bev), (r, L - bev), (r - bev, L), (0, L)], mat, 'z', a, n, col=col); ob.rotation_mode = 'QUATERNION'; ob.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(Vector(d)); return ob
def text(name, s, size, mat, loc, rot, ext=.001, font=None, col=None, align='CENTER'):
    c = bpy.data.curves.new(name, 'FONT'); c.body = s; c.size = size; c.extrude = ext; c.align_x = align; c.align_y = 'CENTER'
    if font: c.font = font
    o = bpy.data.objects.new(name, c); coll(col or CUR[0]).objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    ob = bpy.data.objects.new(name, me); coll(col or CUR[0]).objects.link(ob); me.materials.clear(); me.materials.append(MATS[mat]); ob.location = loc; ob.rotation_euler = rot; return ob
def mirror_y(ob, name=None):
    """左右反転コピー"""
    me = ob.data.copy(); o = ob.copy(); o.data = me; o.name = name or ob.name + '_R'
    from mathutils import Matrix
    M = Matrix.Diagonal((1, -1, 1, 1)) @ ob.matrix_basis; o.matrix_basis = Matrix.Identity(4)
    has = me.has_custom_normals
    if has:
        n = np.empty(len(me.loops) * 3); me.corner_normals.foreach_get('vector', n); n = n.reshape(-1, 3)
        R = np.array(M.to_3x3()); 
        ls = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get('loop_total', ls); st = np.r_[0, np.cumsum(ls)[:-1]]
    me.transform(M); me.flip_normals()
    if has:
        n = n @ np.linalg.inv(R); idx = np.arange(len(n)); 
        # flip_normals は各面の先頭ループを固定して逆順にする
        k = idx - np.repeat(st, ls); tot = np.repeat(ls, ls); new = np.repeat(st, ls) + np.where(k == 0, 0, tot - k); me.normals_split_custom_set(unit(n[new]).tolist())
    for c in ob.users_collection:
        if o.name not in c.objects: c.objects.link(o)
    return o
UVS = dict(wood=1.0, floor=1.1, fabric=.34, fabric2=.34, marble=.9, wall=.35, suede=.7, seat=.25)
def boxuv(ob):
    """テクスチャ用の箱型UV(1タイルの大きさ=UVS)。ob['grain']='v' で木目を縦に"""
    me = ob.data; nl = len(me.loops)
    if not nl or not me.materials or me.uv_layers: return
    mats_ = [m.name.split('.')[0] if m else '' for m in me.materials]
    if not any(m in UVS for m in mats_): return
    ob_m = np.array(ob.matrix_basis); co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3) @ ob_m[:3, :3].T + ob_m[:3, 3]
    vi = np.empty(nl, np.int32); me.loops.foreach_get('vertex_index', vi); nn = np.empty(len(me.polygons) * 3); me.polygons.foreach_get('normal', nn); nn = np.abs(nn.reshape(-1, 3) @ ob_m[:3, :3].T); lt = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get('loop_total', lt); mi = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get('material_index', mi)
    ax = np.repeat(np.argmax(nn, 1), lt); sc = np.repeat(np.array([UVS.get(m, 1.) for m in mats_])[mi], lt); P = co[vi]; u = np.where(ax == 0, P[:, 1], P[:, 0]); v = np.where(ax == 2, P[:, 1], P[:, 2]); off = (sum(map(ord, ob.name)) * 31 % 97) / 97
    if ob.get('grain') == 'v': u, v = v, u
    l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', np.stack([u / sc + off, v / sc + off * 3], -1).astype(np.float32).ravel())
