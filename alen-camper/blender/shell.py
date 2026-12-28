"""キャンピングシェル外装"""
from geo import *
import geo, photo as ph
from shellsurf import *
class Fr:
    """平面上の部品を置くためのローカル座標: u=右, v=上, w=外向き"""
    def __init__(s, o, u, v): s.o, s.u, s.v = V(*o), V(*u), V(*v); s.w = np.cross(s.u, s.v)
    def __call__(s, q, w=0): q = np.asarray(q, float); return s.o + q[..., :1] * s.u + q[..., 1:2] * s.v + np.asarray(w, float).reshape(-1, 1) * s.w if q.ndim > 1 else s.o + q[0] * s.u + q[1] * s.v + w * s.w
def plate(name, fr, loop, w0, w1, mat, bev=.0, hole=None, seg=3):
    """輪郭 loop の板。hole があれば枠"""
    loops = [np.asarray(loop)] + ([np.asarray(hole)] if hole is not None else []); l2 = [l if (area2(l) > 0) == (i == 0) else l[::-1] for i, l in enumerate(loops)]
    G, F = tri2d(l2, .5); q = np.vstack(l2); n = len(q); vs = np.vstack([fr(q, w1 + 0 * q[:, 0]), fr(q, w0 + 0 * q[:, 0])]); fs = F.tolist() + (F[:, ::-1] + n).tolist(); o = 0
    for l in l2: m = len(l); fs += [[o + i, n + o + i, n + o + (i + 1) % m, o + (i + 1) % m] for i in range(m)]; o += m
    ob = mk(name, vs, fs, mat, smooth=False); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bev:
        ed = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > 1.2]; bmesh.ops.bevel(bm, geom=ed, offset=bev, segments=seg, profile=.5, affect='EDGES', clamp_overlap=True)
    bm.to_mesh(ob.data); bm.free(); ob.data.polygons.foreach_set('use_smooth', np.ones(len(ob.data.polygons), bool)); ob.data.set_sharp_from_angle(angle=np.radians(30)); return ob
def ring(name, fr, loop, prof, mat, sharp=35):
    P = fr(loop, 0 * loop[:, 0]); return sweep(name, P, prof, mat, up=np.broadcast_to(fr.w, P.shape), closed=True, sharp=sharp)
def inset(l, d): 
    g = Polygon(l).buffer(-d); return np.array(g.exterior.coords)[:-1]
def window(name, fr, u0, u1, v0, v1, r=.062):
    """アクリル二重窓: 黒い外枠 + 少し浮いたスモークのパネル"""
    L = rect(u0, u1, v0, v1, r, .02); sgn = 1
    a = L if area2(L) > 0 else L[::-1]
    P = fr(a, 0 * a[:, 0]); ring(name + '_frame', fr, a, _in([(-.004, 0), (.010, .0), (.016, .004), (.018, .012), (.017, .022), (.010, .026), (-.02, .027)], fr, a), 'blackpl', 50)
    b = inset(a, .027); ring(name + '_ch', fr, b, _in([(-.02, -.001), (.006, .0), (.006, .008), (-.02, .008)], fr, b), 'rubber', 50)
    c = inset(a, .034); d = inset(a, .058); plate(name + '_border', fr, c, .004, .014, 'blackgl', .004, d); plate(name + '_pane', fr, inset(a, .057), .0115, .0135, 'acryl')
    for s in (0, 1):   # 内側のステーの縦線
        uu = (u0 + .075) if s == 0 else (u1 - .075); plate(name + '_stay', fr, rect(uu - .005, uu + .005, v0 + .12, v1 - .09, .002), -.010, -.004, 'galv', .001)
        for k in (.18,): plate(name + '_ltc', fr, rect(uu - .012, uu + .012, v0 + .075, v0 + .12, .004), -.014, -.004, 'blackpl', .002)
    return a
def _in(prof, fr, loop):
    """断面の横方向を、輪郭の内側が正になるようにそろえる"""
    P = fr(loop, 0 * loop[:, 0]); T = P[1] - P[0]; B = np.cross(T, fr.w); c = P.mean(0) - P[0]; s = 1 if B @ c > 0 else -1; return [(a, b * s) for a, b in prof]
def hinge(fr, u, v, h=.095, d=1):
    plate('hinge', fr, rect(u - .017, u + .012, v - h / 2, v + h / 2, .002), .001, .0045, 'trimw', .001); p = fr(np.array([[u, v - h / 2], [u, v + h / 2]]), np.array([.007, .007])); cyl('hinge_pin', p[0], p[1], .0062, 'trimw', 14)
    for t in (-.17, .17): p = fr(np.array([[u, v + h * t - .0008], [u, v + h * t + .0008]]), np.array([.007, .007])); cyl('hinge_gap', p[0], p[1], .0064, 'seam', 14, 0)
def latch(fr, u, v):
    P = rpoly([(u - .012, v - .038), (u + .012, v - .038), (u + .019, v - .018), (u + .019, v + .018), (u + .012, v + .038), (u - .012, v + .038), (u - .019, v + .018), (u - .019, v - .018)], .004); plate('latch', fr, P, .0, .013, 'blackpl', .004)
    a, b = fr(np.array([[u, v]] * 2), np.array([.010, .0150])); cyl('latch_lock', a, b, .0085, 'chrome', 20)
def screw(fr, u, v, w=0, r=.011): a, b = fr(np.array([[u, v]] * 2), np.array([w - .004, w + .003])); cyl('skirt_lock', a, b, r, 'screw', 20, .0015)

def build():
    geo.CUR[0] = 'Shell'
    fL = Fr((0, -YS, 0), (1, 0, 0), (0, 0, 1)); fR = Fr((0, YS, 0), (-1, 0, 0), (0, 0, 1)); fB = Fr((3.950, 0, 0), (0, 1, 0), (0, 0, 1))
    # --- 側面パネルの縁(モール)の線
    a = np.vstack([ph.onplane('c2b', [(27, 990), (27, 222)], 1, -YS), ph.onplane('c2b', [(60, 203), (110, 181), (150, 168), (195, 163)], 1, -YS)])[:, [0, 2]]
    a[0] = (1.392, .775); a[1, 0] = 1.392
    top = 2.306; crv = spline(np.array([a[1], a[2], a[3], a[4], (a[5][0], top - .001), (a[5][0] + .10, top)]), .012); EDGE = np.vstack([resample(np.array([a[0], a[1]]), .03)[:-1], crv, resample(np.array([crv[-1], (3.826, top)]), .04)[1:], resample(np.array([(3.826, top), (3.826, .775)]), .04)[1:]])
    # --- FRP本体
    fr = mc('shell_frp', SH, (.10, 0, .70), (4.0, .98, 2.78), .0165, 'gel'); cut = []
    for s in (-1, 1): cut.append(prism('c', EDGE, 'xz', s * .86, s * 1.02))
    RO = rpoly([(-.80, .80), (.80, .80), (.80, 2.485), (.76, 2.528), (.62, 2.560), (.30, 2.580), (0, 2.585), (-.30, 2.580), (-.62, 2.560), (-.76, 2.528), (-.80, 2.485)], .02, .025); cut.append(prism('c', RO, 'yz', 3.90, 4.05)); cut.append(box('c', (1.10, -.66, .70), (1.45, .66, 1.80), None, 0)); cut.append(box('c', (.62, -.66, 1.70), (1.40, .66, 1.905), None, 0)); cut.append(box('c', (1.225, -.87, 1.60), (1.46, .87, 1.90), None, 0)); cut.append(box('c', (1.25, -.90, .70), (3.93, .90, .765), None, 0))
    boolean(fr, cut); analytic_normals(fr, SH, 3e-3, prune=.012)
    bm = bmesh.new(); bm.from_mesh(fr.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if (lambda c: 1.212 < c.x < 1.8 and abs(c.y) < .80 and .75 < c.z < 1.94)(f.calc_center_median())], context='FACES'); bm.to_mesh(fr.data); bm.free()   # 室内に残る切り口を消す
    me = fr.data; print('frp faces', len(me.polygons))
    panel('rear_panel', REAR, [REAR.cast(np.c_[RO[:, 0] * 0 + 6, RO], V(-1, 0, 0))], Planar((-1, 0, 0)), 'gel', h=.0145, gap=0, edge=False) if False else None
    WR = [(-.605, .167, 1.863, 2.216), (-.603, .162, 1.301, 1.657)]
    holes = [rect(u0 + .02, u1 - .02, v0 + .02, v1 - .02, .05, .02) for u0, u1, v0, v1 in WR]
    q3 = lambda l: REAR.cast(np.c_[l[:, 0] * 0 + 6, l], V(-1, 0, 0)); panel('rear_panel', REAR, [q3(RO)] + [q3(h) for h in holes], Planar((-1, 0, 0)), 'gel', h=.0145, gap=0, edge=False)
    # --- 側面パネル
    door = dict(x0=1.549, x1=2.181, z0=.380, z1=2.156)
    DO = rpoly([(door['x0'], .70), (door['x1'], .70), (door['x1'], door['z1']), (door['x0'], door['z1'])], [.001, .001, .185, .185], .015)
    LW = (2.290, 3.026, 1.647, 2.079); RW = (2.297, 3.029, 1.612, 2.044); SW = (1.617, 2.151, 1.905, 2.242); HT = (3.222, 3.633, .888, 1.836)
    SF = Surf(lambda P: np.abs(P[:, 1]) - (YS - .007)); ED = np.vstack([EDGE, [(3.826, .74), (1.392, .74)]])
    for sg, s, hs in (('L', -1, [DO, rect(*(np.array(LW) + [.02, -.02, .02, -.02]), .05), rect(*HT, .075)]), ('R', 1, [rect(*(np.array(RW) + [.02, -.02, .02, -.02]), .05), rect(*(np.array(SW) + [.02, -.02, .02, -.02]), .05), rect(*HT, .075)])):
        if sg == 'L':   # ドアは下端まで抜ける
            E2 = Polygon(ED).difference(Polygon(DO)); E2 = max(E2.geoms, key=lambda g: g.area) if E2.geom_type == 'MultiPolygon' else E2; geoms = list(Polygon(ED).difference(Polygon(DO)).geoms) if Polygon(ED).difference(Polygon(DO)).geom_type == 'MultiPolygon' else [E2]
            loops = [[resample(np.array(g.exterior.coords)[:-1], .03, True)] for g in geoms]; loops[0] = [np.array(geoms[0].exterior.coords)[:-1]] + hs[1:]
        else: loops = [[ED] + hs]
        for i, l in enumerate(loops): panel(f'side_{sg}{i}', SF, [xz(q, s * (YS - .007)) for q in l], Planar((0, -s, 0)), 'gelflat', h=.06, gap=0, edge=False)
        P = xz(EDGE, s * (YS - .001)); bead = [(.0095 * np.cos(t), .0115 * np.sin(t)) for t in np.linspace(-np.pi / 2, np.pi / 2, 9)]; sweep('bead_' + sg, P, [(-.006, .0115)] and bead + [(-.012, .0115), (-.012, -.0115)], 'gel', up=(0, s, 0), sharp=50)
    # --- 窓
    window('win_L', fL, *LW); window('win_R', fR, -RW[1], -RW[0], *RW[2:]); window('win_Rs', fR, -SW[1], -SW[0], *SW[2:])
    for i, w in enumerate(WR): window(f'win_B{i}', fB, *w)
    # --- 外部収納ドア
    for sg, fr_, k in (('L', fL, 1), ('R', fR, -1)):
        u0, u1 = sorted((HT[0] * k, HT[1] * k)); v0, v1 = HT[2:]; L = rect(u0, u1, v0, v1, .078, .012); O = rect(u0 - .020, u1 + .020, v0 - .020, v1 + .020, .098, .012)
        plate('hatch_fl_' + sg, fr_, O, -.012, .004, 'trimw', .004, L); ring('hatch_seal_' + sg, fr_, L, _in([(-.012, -.001), (.0045, -.001), (.0045, .006), (-.012, .006)], fr_, L), 'rubber')
        D = inset(L, .0065); plate('hatch_' + sg, fr_, D, -.02, .0035, 'gelflat', .003); e = inset(L, .030); ring('hatch_rib_' + sg, fr_, e, _in([(.002, -.006), (.0062, -.003), (.0062, .003), (.002, .006)], fr_, e), 'gelflat', 60)
        hu = HT[0] * k + (.0 if k > 0 else 0); lu = (HT[1] - .062) * k
        for vv in (1.665, 1.355, 1.052): hinge(fr_, HT[0] * k - .003 * k, vv, .115)
        for vv in (1.655, 1.055): latch(fr_, lu, vv)
    entry(fL, door); belt(fL, fR, door); skirts(fL, fR, door); rear(fB)
    # 小物: ドアキャッチ, 側面ライト類
    for x in (1.450, 1.698): plate('catch', fL, rect(x - .026, x + .026, 1.337, 1.359, .006), 0, .022, 'trimw', .005)
    for f, u in ((fL, 3.265), (fR, -3.262), (fR, -2.205)): plate('gutter_end', f, rect(u - .032, u + .032, .822, .846, .008), -.005, .030, 'trimw', .009)
    for z in (1.735, 1.335): p = fR((-1.352, z), 0); q = fR((-1.352, z), .03); cyl('awn', p, q, .010, 'blackpl', 16); box('awn2', q - [.022, .006, .010], q + [.022, .006, .010], 'blackpl', .004)
    # 屋根上のファン(MAXファン)
    x0, z0 = 2.02, z_roof(np.array([2.02]), np.array([0.]))[0]; f = Fr((x0, 0, z0 - .012), (1, 0, 0), (0, 1, 0)); plate('fan_base', f, rect(-.21, .21, -.21, .21, .04), -.02, .030, 'trimw', .008); plate('fan_lid', f, rect(-.225, .225, -.205, .205, .05), .034, .062, 'acrylin', .018, seg=5)

def entry(f, d):
    x0, x1, z0, z1 = d['x0'], d['x1'], d['z0'], d['z1']; L = rpoly([(x0, z0), (x1, z0), (x1, z1), (x0, z1)], [.006, .006, .185, .185], .014)
    ring('door_seal', f, L, _in([(-.03, -.002), (.004, -.002), (.007, .002), (.007, .008), (.003, .011), (-.03, .011)], f, L), 'rubber')
    D = inset(L, .0125); W = (1.661, 2.058, 1.394, 2.016); wh = rect(W[0] + .02, W[1] - .02, W[2] + .02, W[3] - .02, .055); plate('entry_door', f, D, -.03, .008, 'gelflat', .004, wh)
    e = inset(L, .042); e = np.array([(x, z) for x, z in e]); ring('door_rib', f, e, _in([(.006, -.007), (.0115, -.003), (.0115, .003), (.006, .007)], f, e), 'gelflat', 60)
    a = rect(*W, .070, .015); ring('door_win_frame', f, a, _in([(0, 0), (.012, .0), (.018, .004), (.019, .012), (.018, .030), (.012, .034), (-.02, .035)], f, a), 'blackpl', 50); b = inset(a, .034); plate('door_win', f, b, .008, .011, 'acryl'); plate('door_shade', f, b, -.022, -.018, 'mesh')
    # ハンドル
    h = rpoly([(1.956, 1.196), (2.116, 1.196), (2.116, 1.336), (1.956, 1.336)], [.055, .003, .003, .055], .006); plate('ed_handle', f, h, .004, .020, 'blackpl', .005); plate('ed_cup', f, rect(2.008, 2.106, 1.222, 1.312, .010), .0195, .0205, 'seam'); plate('ed_grip', f, rect(2.042, 2.100, 1.236, 1.300, .008), .014, .026, 'blackpl', .004)
    for u, v in ((1.990, 1.218), (2.072, 1.240)): p, q = f(np.array([[u, v]] * 2), np.array([.015, .029])); cyl('ed_key', p, q, .008, 'chrome', 18)
    for v in (1.86, 1.42, .95, .60): hinge(f, x0 + .010, v, .16)
    # 雨どい(まゆ形)
    t = np.linspace(0, 1, 40); c = rpoly([(x0 - .028, 1.90), (x1 + .028, 1.90), (x1 + .028, z1 + .030), (x0 - .028, z1 + .030)], [0, 0, .205, .205], .015); c = c[(c[:, 1] > 1.985)]; k = np.argsort(np.arctan2(c[:, 1] - 1.95, c[:, 0] - 1.865)); c = c[k]
    P = f(c, 0 * c[:, 0]); n = len(P); sc = np.minimum(1, np.minimum(np.arange(n), np.arange(n)[::-1]) / 5 + .25); sweep('eyebrow', P, [(-.01, -.013), (.012, -.013), (.024, -.004), (.026, .006), (.018, .012), (-.01, .013)], 'gel', up=f.w, scale=sc, sharp=50)
    plate('door_sill', f, rect(x0 - .012, x1 + .010, .324, z0 - .004, .006), -.10, .004, 'gel', .006); plate('door_sill2', f, rect(x0 + .01, x1 - .01, z0 - .004, z0 + .004, .001), -.05, .012, 'alu', .001)

def belt(fL, fR, d):
    """腰の高さの帯(2段のモール)"""
    prof = [(-.02, .036), (.008, .036), (.0165, .031), (.0185, .023), (.0155, .015), (.0145, .010), (.0145, -.026), (.010, -.033), (-.02, -.033)]; z = .792
    for sg, s, segs in (('L', -1, [(1.285, d['x0'] - .006), (d['x1'] + .006, 3.955)]), ('R', 1, [(1.285, 3.955)])):
        for i, (a, b) in enumerate(segs):
            x = np.arange(a, b + .001, .02); y = np.full(len(x), YS - .001); xe = 3.873; m = x > xe
            P = np.stack([x, y, 0 * x + z], -1)
            if b > 3.9:   # 後ろの角に沿って回り込む
                P = P[~m]; th = np.linspace(0, np.pi / 2, 14); R = .085; P = np.vstack([P, np.stack([3.873 + (R - .001) * np.sin(th), YS - R + (R - .001) * np.cos(th), 0 * th + z], -1)])
            U = np.zeros_like(P); U[:, 1] = 1; k = P[:, 0] > 3.8735
            if b > 3.9: cx = np.maximum(P[:, 0] - 3.873, 0); cy = np.maximum(P[:, 1] - (YS - .085), 0); U = np.stack([cx, cy, 0 * cx], -1); U[P[:, 0] <= 3.873] = (0, 1, 0); U[P[:, 1] < YS - .085] = (1, 0, 0)
            sc = np.ones(len(P)); 
            if a < 1.3: sc = np.clip(.25 + .75 * np.sqrt(np.clip((P[:, 0] - a) / .11, 0, 1)), 0, 1)
            if b > 3.9: sc[-14:] = np.linspace(1, .15, 14)
            P[:, 1] *= s; U[:, 1] *= s; sweep(f'belt_{sg}{i}', P, [(p, q * -s) for p, q in prof] if True else prof, 'gel', up=U, scale=sc, sharp=40)

def skirts(fL, fR, d):
    ob = mc('fairing', FAIR, (1.15, 0, .30), (1.43, .97, .83), .0125, 'gel'); boolean(ob, [box('c', (1.10, -.84, .2), (1.50, .84, .9), None, 0), box('c', (1.391, -1, .2), (1.6, 1, .9), None, 0)]); analytic_normals(ob, FAIR, 2e-3, prune=.010)
    arc = lambda a0, a1, n=46: [(AC[0] + AR * np.cos(t), AC[1] + AR * np.sin(t)) for t in np.linspace(a0, a1, n)]
    zt = .752; t0 = np.arcsin((.334 - AC[1]) / AR); t1 = np.arcsin((.356 - AC[1]) / AR)
    archp = lambda xa, xb: np.array([(xb, .356), *arc(t1, np.pi - t0), (xa, .334), (xa, zt), (xb, zt)])[::1]
    pan = {'L': [([(1.394, .345), (1.536, .345), (1.536, zt), (1.394, zt)], .006), (archp(2.195, 3.246), 0), ([(3.248, .356), (3.822, .402), (3.822, .728), (3.248, .728)], .012), ([(3.248, .730), (3.822, .730), (3.822, zt), (3.248, zt)], .002)],
           'R': [([(1.394, .334), (2.193, .334), (2.193, .722), (1.394, .722)], .012), ([(1.394, .724), (2.193, .724), (2.193, zt), (1.394, zt)], .002), (archp(2.195, 3.246), 0), ([(3.248, .356), (3.822, .402), (3.822, .728), (3.248, .728)], .012), ([(3.248, .730), (3.822, .730), (3.822, zt), (3.248, zt)], .002)]}
    for sg, s in (('L', -1), ('R', 1)):
        for i, (P, r) in enumerate(pan[sg]): 
            q = rpoly(P, r, .02) if r else resample(np.asarray(P), .015, True); q = q if r else rpoly(P, 0, .02); O = np.c_[q[:, 0], 0 * q[:, 0] + s * 1.5, q[:, 1]]; panel(f'skirt_{sg}{i}', SK, [SK.cast(O, V(0, -s, 0))], Planar((0, -s, 0)), 'gel', h=.006 if i == 1 else .016, gap=.004, depth=.022)
        f = Fr((0, 0, 0), (1, 0, 0) if s < 0 else (-1, 0, 0), (0, 0, 1)); k = 1 if s < 0 else -1
        for x, z in [(3.283, .555), (3.782, .560)] + ([(1.432, .555), (2.158, .552)] if s > 0 else []): screw(f, x * k, z, float(Wsk(np.array([x]), np.array([z]))[0]))
        # 後輪ハウス
        A = np.array(arc(-.15, np.pi + .15, 60)); A = AC + (A - AC) * 1.015; q = [xz(A, s * .905), xz(A, s * .42)]; n = len(A); mk('rwell_' + sg, np.vstack(q + [[[AC[0], s * .42, AC[1]]]]), [[i, i + 1, n + i + 1, n + i] for i in range(n - 1)] + [[n + i, n + i + 1, 2 * n] for i in range(n - 1)], 'under')

def rear(f):
    ob = mc('rear_bumper', RB, (3.78, -.98, .36), (4.03, .98, .78), .010, 'gel', half=False); boolean(ob, [box('c', (3.6, -1, .3), (3.8245, 1, .9), None, 0)]); analytic_normals(ob, RB, 6e-3, prune=.012)
    # ハイマウントストップランプ / バックカメラ
    a = rect(-.142, .158, 2.500, 2.538, .018, .006); plate('hm_base', f, inset(a, -.004), -.006, .010, 'blackpl', .003); plate('hm_lens', f, a, .005, .020, 'redlens', .006, seg=4)
    c = rpoly([(-.062, 2.392), (.066, 2.392), (.066, 2.455), (-.062, 2.455)], .010); plate('cam_house', f, c, -.01, .050, 'trimw', .010, seg=4)
    for y in (-.032, .034): plate('cam_body', f, rect(y - .024, y + .024, 2.360, 2.398, .006), .004, .044, 'blackpl', .004); p, q = f(np.array([[y, 2.379]] * 2), np.array([.040, .049])); cyl('cam_lens', p, q, .010, 'blackgl', 24)
    # テールランプ(ハイエース型レンズ)
    for sg, s in (('L', -1), ('R', 1)):
        O = ph.onsurf('c3', [(56, 764), (68, 772), (90, 800), (107, 840), (112, 880), (113, 1000), (113, 1048), (55, 1050)], SH); O[:, 1] = s * np.abs(O[:, 1]); d = unit(V(-.62, -.78 * s, 0)); pj = Planar(d)
        e = SH.cast(np.array([[3.912, s * 3, z] for z in np.linspace(.918, 1.352, 24)]), V(0, -s, 0)); L = np.vstack([spline(O[:6], .012), resample(np.array([O[5], O[6]]), .012)[1:], e]); L = rpoly(pj.to2d(L), .006, .012); T = SH.offset(.014); o_, d_ = pj.ray(L); L = T.cast(o_, d_)
        z = L[:, 2]; za, zb = .985, 1.150; q = pj.to2d(L); pol = Polygon(q); u0, u1 = q[:, 0].min() - 1, q[:, 0].max() + 1; zz = lambda v: v
        for nm, lo, hi, mt in (('lo', 0, za, 'redlens'), ('cl', za, zb, 'lens'), ('up', zb, 9, 'redlens')):
            g = pol.intersection(shapely.box(u0, lo, u1, hi)); b = resample(np.array(g.exterior.coords)[:-1], .008, True); o_, d_ = pj.ray(b); panel(f'tail_{nm}_{sg}', T, [T.cast(o_, d_)], pj, mt, h=.012, gap=.0012 if nm == 'cl' else .0, r=.004 if nm != 'cl' else .001, depth=.012)
        H = SH.offset(-.030); g = pol.intersection(shapely.box(u0, za, u1, zb)); b = resample(np.array(g.exterior.coords)[:-1], .02, True); o_, d_ = pj.ray(b); hb_ = H.cast(o_, d_); panel(f'tail_house_{sg}', H, [hb_], pj, 'chrome', h=.03, edge=False); w = SH.offset(.012).cast(o_, d_); n = len(b); mk(f'tail_wall_{sg}', np.vstack([w, hb_]), [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)], 'chrome', smooth=False)
        c = T.cast(*pj.ray(np.array([[q[:, 0].mean(), (za + zb) / 2]])))[0]
        r_ = rpoly([(q[:, 0].min() + .012, za + .006), (q[:, 0].max() - .010, za + .006), (q[:, 0].max() - .010, zb - .006), (q[:, 0].min() + .012, zb - .006)], .008, .01); o_, d_ = pj.ray(r_); TT = SH.offset(.0155); sweep(f'tail_trim_{sg}', TT.cast(o_, d_), circ(.0022, 8), 'chrome', up=SH.normal(TT.cast(o_, d_)), closed=True)
        for dz in (-.040, .040): p = c + [0, 0, dz]; cyl(f'tail_bulb_{sg}', p + d * .036, p + d * .012, .014, 'amber' if dz > 0 else 'lens', 20, .004)
        m_ = resample(L, .01, True); sweep(f'tail_gasket_{sg}', SH.snap(m_), [(-.004, -.003), (.006, -.003), (.006, .003), (-.004, .003)], 'blackpl', up=SH.normal(m_), closed=True)
        for k in range(5): zz_ = 1.185 + k * .032; ln = [(x, zz_) for x in np.linspace(q[:, 0].min(), q[:, 0].max(), 26)]; ln = np.array([p for p in ln if pol.buffer(-.010).contains(shapely.Point(p))]); 
    # ナンバー枠と灯
    f2 = Fr((3.930, 0, 0), (0, 1, 0), (0, 0, 1)); y0, y1, z0, z1 = -.158, .148, .418, .565
    for a in ((y0, y1, z1 - .030, z1), (y0, y1, z0, z0 + .018), (y0 + .018, y0 + .038, z0 + .016, z1 - .028), (y1 - .038, y1 - .018, z0 + .016, z1 - .028)): plate('pl_frame', f2, rect(*a, .003), .0, .010 if a[1] - a[0] > .1 else .0085, 'blackpl', .002)
    for y in (-.11, .10): plate('pl_lamp', f2, rect(y - .04, y + .04, .592, .602, .003), .0, .03, 'blackpl', .003)
    box('fog', (3.86, -.07, .345), (3.90, .06, .392), 'redlens', .004); box('fog_b', (3.83, -.065, .35), (3.862, .055, .388), 'blackpl', .003); plate('knob', f, rect(-.843, -.808, .845, .880, .012), .0, .02, 'blackpl', .006)
