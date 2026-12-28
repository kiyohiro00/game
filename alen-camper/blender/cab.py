"""キャブ外装: ボンネット, フェンダー, ドア, ガラス, バンパー, グリル, ライト, ミラー, ワイパー"""
from geo import *
import geo, os
from cabsurf import *
import photo as ph
def tr(crop, uv, surf=CAB, h=.012, sp=True):
    P = ph.onsurf(crop, uv, surf); P[:, 1] = -np.abs(P[:, 1]) if P[:, 1].mean() < 0 else P[:, 1]
    return surf.snap(spline(P, h) if sp and len(P) > 2 else resample(P, h))
def ends(C, a=None, b=None):
    """曲線の端点をそろえる"""
    C = C.copy(); n = len(C); t = np.linspace(0, 1, n)[:, None]
    if a is not None: C += (a - C[0]) * (1 - t) ** 3
    if b is not None: C += (b - C[-1]) * t ** 3
    return C
def tohalf(C):
    """y<0 の部分だけ残して中心線 y=0 で切り、中心の近くは左右対称になめらかにつなぐ"""
    k = np.where(C[:, 1] >= 0)[0]
    if len(k) and k[0] > 0: i = k[0]; a, b = C[i - 1], C[i]; t = -a[1] / (b[1] - a[1]); C = np.vstack([C[:i], a + (b - a) * t])
    j = np.where(C[:, 1] < -.30)[0]; j = j[-1] if len(j) else 0; T = C[j:]; m = np.r_[True, T[1:, 1] > np.maximum.accumulate(T[:, 1])[:-1] + 1e-5]; T = T[m]; y = np.linspace(T[0, 1], 0, 26); Q = np.stack([np.interp(y, T[:, 1], T[:, i]) for i in range(3)], -1)
    A = np.stack([y ** 0, y ** 2], -1); w = sstep(.05, .27, -y)
    for i in (0, 2): fit = A @ np.linalg.lstsq(A, Q[:, i], rcond=None)[0]; Q[:, i] = fit + (Q[:, i] - fit) * w
    Q[-1, 1] = 0; return np.vstack([C[:j], Q])
def even_z(L):
    """下グリルの口: 上下の縁を、写真をなぞった線のブレを除いたなめらかな左右対称の曲線にする"""
    L = L.copy(); k = L[:, 1].argmin(); y2 = L[:, 1] ** 2; low = np.arange(len(L)) >= k; up = ~low & (L[:, 2] > .49); side = ~low & ~up
    L[up, 2] = .513 - .045 * y2[up]; L[low, 2] = .391 - .020 * y2[low]; y0, z0 = L[up][-1, 1:]; y1, z1 = L[low][0, 1:]; t = np.linspace(0, 1, side.sum() + 2)[1:-1]; L[side, 1] = y0 + (y1 - y0) * t; L[side, 2] = z0 + (z1 - z0) * t
    return BMP.snap(L)
def full(L): return join(L, mir(L)[::-1])
def strip(name, C, surf, w=.02, d=.013, closed=False):
    """隙間の奥をふさぐ黒い帯"""
    C = resample(C, .02, closed); n = surf.normal(C); sweep(name, C - n * d, [(0, -w), (0, w), (-.002, w), (-.002, -w)], 'seam', up=n, closed=closed)

def build():
    geo.CUR[0] = 'Cab'; X = {}
    J = lambda c, u, v, s=CAB: ph.onsurf(c, [(u, v)], s)[0]
    A, B, C, D = J('c1a', 885, 468), J('c2a', 462, 518), J('c2a', 449, 850), J('c2a', 224, 877); E = J('w2', 1412, 374); F_ = J('w2', 1240, 140)
    hoodside = ends(tr('c1a', [(885, 470), (862, 500), (835, 542), (808, 605), (790, 680)]), A, F_)
    doorfront = ends(tr('c2a', [(462, 518), (455, 600), (450, 700), (447, 780), (449, 850)]), B, C)
    fendertop = ends(tr('c1a', [(885, 468), (955, 461), (1000, 455), (1050, 447)]), A, B)
    lampout = ends(tr('w2', [(1240, 140), (1330, 131), (1415, 121)], sp=False), F_); lampo2 = tr('w2', [(1436, 142), (1432, 240), (1410, 368)])
    lampbot = tr('w2', [(1398, 372), (1240, 394), (1100, 390), (960, 377), (842, 362)]); lampin = tr('w2', [(838, 345), (846, 275), (890, 207), (930, 156)]); lamptop = ends(tr('w2', [(945, 149), (1090, 146), (1240, 140)]), None, F_)
    LAMP = join(lampout, lampo2, lampbot, lampin, lamptop)
    arch = ph.onsurf('c2a', [(224, 877), (300, 851), (370, 842), (420, 844), (449, 850)], CAB); archf = ends(CAB.snap(spline(arch, .012)), D, C)
    bseam = ends(tr('w2', [(1414, 384), (1435, 428), (1463, 474)]), E, D)
    hoodfr = tohalf(tr('w2', [(932, 156), (890, 205), (847, 271), (700, 257), (530, 236), (440, 215), (350, 192)], h=.01, sp=True))
    # --- ボンネット
    half = join(hoodside, lamptop[::-1], hoodfr)
    HOOD = join(half, mir(half)[::-1]); back = tr('c1a', [(885, 468), (800, 468), (720, 467), (620, 463), (520, 456), (440, 448)]); back = tohalf(ends(back, A)); HOOD = join(HOOD, mir(back), back[::-1])
    panel('hood', CAB, [HOOD], Planar((.62, 0, -.78)), 'paint', h=.022, gap=.004)
    # --- フェンダー
    FEN = join(fendertop, doorfront, archf[::-1], bseam[::-1], lampo2[::-1], lampout[::-1], hoodside[::-1])
    panel('fender_L', CAB, [FEN], Planar((.45, .78, -.42)), 'paint', h=.02, gap=.004); panel('fender_R', CAB, [mir(FEN)], Planar((.45, -.78, -.42)), 'paint', h=.02, gap=.004)
    # --- ドア
    dtop = ends(tr('c2a', [(462, 518), (480, 480), (520, 427), (560, 372), (625, 291), (690, 217), (745, 172), (800, 150), (870, 140), (1000, 137), (1160, 135)]), B)
    drear = tr('c2a', [(1174, 146), (1170, 400), (1165, 600), (1160, 850), (1156, 1085)]); dbot = tr('c2a', [(1148, 1096), (900, 1099), (640, 1101)]); archd = ends(tr('c2a', [(618, 1092), (607, 1040), (588, 985), (548, 912), (500, 869), (449, 850)]), None, C)
    DOOR = join(dtop, drear, dbot, archd, doorfront[::-1])
    WIN = ph.onsurf('c2a', [(598, 508), (606, 372), (665, 288), (735, 226), (800, 197), (870, 183), (960, 178), (1080, 177), (1108, 190), (1100, 270), (1082, 370), (1062, 430), (1010, 470), (930, 481)], CAB)
    win2 = Planar((0, 1, 0)); q = win2.to2d(WIN); q = rpoly(q, [.012, .02, .25, .3, .4, .5, .5, .03, .03, .5, .4, .13, .12, .4], .01); O_, D_ = win2.ray(q); WIN = CAB.cast(O_, D_)
    for sg, m in (('L', lambda a: a), ('R', mir)):
        s = 1 if sg == 'L' else -1; pj = Planar((0, s, 0))
        hx0, hx1 = .965, 1.108; HAN = xz(rect(hx0, hx1, 1.062, 1.118, .018, .008), -.84); hl = [m(DOOR), m(WIN), m(HAN)]
        panel('door_' + sg, CAB, hl, pj, 'paint', h=.022, gap=.005)
        w = m(WIN); n, t, k = loop_frame(CAB, w); 
        if (t[:, 2] * (w[:, 2] - w[:, 2].mean())).sum() < 0: t = -t
        inner = CAB.snap(w - t * .020); CABi = CAB.offset(-.004)
        panel('winframe_' + sg, CABi, [CABi.snap(w), CABi.snap(inner)], pj, 'blackpl', h=.03, gap=.0005, r=.002)
        CABg = CAB.offset(-.0085); panel('doorglass_' + sg, CABg, [CABg.snap(w - t * .012)], pj, 'glass', h=.04, edge=False)
        # 三角窓側の白いミラー台座
        # ハンドル: 黒いくぼみ + 取っ手
        y = -.838 * s; cx = (hx0 + hx1) / 2
        box('handle_cup_' + sg, (hx0 - .004, y + .004 * s, 1.058), (hx1 + .004, y + .045 * s, 1.122), 'blackpl', .012, 4)
        sweep('handle_' + sg, [(hx0 + .006 + (hx1 - hx0 - .012) * i / 10, y - s * (.004 + .006 * np.sin(np.pi * i / 10)), 1.098) for i in range(11)], [(.018, -.006), (.020, .002), (.012, .008), (-.012, .008), (-.018, .002), (-.012, -.006)], 'blackpl', sharp=50)
        cyl('key_' + sg, (1.045, -s * .834, 1.012), (1.045, -s * .8425, 1.012), .014, 'chrome'); cyl('key2_' + sg, (1.045, -s * .84, 1.012), (1.045, -s * .8435, 1.012), .007, 'blackpl')
        for nm, cv in (('sd', DOOR), ('sf', FEN)): strip(nm + sg, m(cv), CAB, closed=True)
        # ホイールハウス縁(折り返し)と内張り
        full_arch = join(ends(tr('c2a', [(125, 1120), (127, 1050), (140, 985), (172, 918), (224, 877)], BMP), None, D), archf, archd[::-1])
        X['arch_' + sg] = m(full_arch)
        # サイドシル
        sw = np.array([(x, -(.828) , z) for x, z in rpoly([(.375, .300), (1.18, .306), (1.18, .332), (.385, .332)], .004, .05)]); SIL = CAB.offset(-.004); panel('sill_' + sg, SIL, [m(sw)], pj, 'paint', h=.03, gap=.001)
    # 給油口のふた(右)
    q = ph.onsurf('c4b', [(134, 1055), (190, 1058), (214, 1080), (221, 1105), (219, 1148), (130, 1145)], CAB); pj = Planar((0, -1, 0)); q2 = rpoly(pj.to2d(q), [.004, .05, .05, .01, .004, .004], .01); O_, D_ = pj.ray(q2); q = CAB.cast(O_, D_)
    c = CAB.offset(.0006); sweep('fuel_gap', c.snap(resample(q, .01, True)), [(.0, -.0016), (.0, .0016), (-.003, .0016), (-.003, -.0016)], 'seam', up=CAB.normal(resample(q, .01, True)), closed=True)
    X.update(DOOR=DOOR, WIN=WIN)
    # --- フロントガラス・ピラー・屋根
    wside = tr('c1a', [(1121, 104), (1098, 185), (1042, 310), (975, 440)], WIND_S); wbot = tohalf(tr('c1a', [(960, 460), (880, 467), (720, 467), (620, 463), (520, 456), (440, 448)], WIND_S)); wtop = tohalf(tr('c1a', [(1100, 80), (1070, 74), (980, 71), (900, 71), (800, 76), (700, 84), (600, 95)], WIND_S))[::-1]
    h = join(wtop, wside, wbot); WS = join(h, mir(h)[::-1]); roofb = 1.195
    zr = np.linspace(0, 1, 40); q = np.stack([0 * zr + roofb, -.70 * (1 - zr), 0 * zr + 4], -1); rr = WIND_S.cast(q, V(0, 0, -1)); dt = join(dtop, WIND_S.snap(np.array([[roofb, -.722, 1.795]])))
    low = ends(tr('c1a', [(1050, 447), (1000, 454), (962, 459)], WIND_S), B); hp = join(dt, resample(WIND_S.snap(np.linspace(dt[-1], rr[0], 8)), .015), rr); 
    PIL = join(low[::-1], hp, mir(hp)[::-1], mir(low), mir(wbot), wbot[::-1])
    wo, tt, kk = loop_frame(WIND_S, WS); 
    if (tt[:, 1] * WS[:, 1]).sum() < 0: tt = -tt
    # ピラー+ヘッダー: 左右に分け、それぞれ斜めから投影
    hb = join(low[::-1], dt, resample(WIND_S.snap(np.linspace(dt[-1], rr[0], 8)), .015), rr, resample(WIND_S.cast(np.stack([np.linspace(roofb, wtop[0][0], 30), 0 * np.arange(30.), 0 * np.arange(30.) + 4], -1), V(0, 0, -1)), .015), wtop, wside)
    for sg, m, s in (('L', lambda a: a, 1), ('R', mir, -1)): panel('pillar_' + sg, WIND_S, [m(hb)], Planar((.55, .50 * s, -.67)), 'paint', h=.022, gap=.0, edge=False)
    X['PIL'] = hb
    WG = WIND_S.offset(.002); band = WG.snap(WS - tt * .035); seal = WS + tt * .002
    panel('ws_band', WG, [seal, band], Planar((.72, 0, -.69)), 'blackgl', h=.05, gap=0, r=.002, depth=.006); panel('windshield', WG, [band + tt * .001], Planar((.72, 0, -.69)), 'glassf', h=.04, edge=False, gap=0)
    # カウル(黒)
    cw = resample(wbot, .02); cw = np.vstack([cw, mir(cw)[::-1][1:]]); sweep('cowl', cw + [-.030, 0, -.004], [(-.03, -.035), (-.010, -.035), (-.003, -.01), (-.004, .03), (-.03, .03)], 'blackpl', up=(0, -.0, 1))
    # --- バンパー
    top = tr('w2', [(1412, 377), (1340, 388), (1240, 398), (1100, 395), (960, 383), (842, 368)], BMP); top2 = tohalf(tr('w2', [(838, 370), (786, 402), (752, 404), (640, 386), (440, 341), (330, 312), (270, 296)], BMP))
    bs = ends(BMP.snap(bseam), None, None); ab = tr('c2a', [(224, 877), (172, 918), (140, 985), (127, 1050), (124, 1120)], BMP); ab = ends(ab, bs[-1]); zb = .238
    y0 = ab[-1]; yy = np.linspace(0, 1, 60); a0 = np.arctan2(y0[1], -(y0[0] - .3)); aa = a0 * (1 - yy); d = np.stack([-np.cos(aa), np.sin(aa), 0 * aa], -1); bt = BMP.cast(np.array([.3, 0, zb]) + d * 2, -d); 
    hb = join(top2[::-1], top[::-1], bs, ab, BMP.snap(resample(np.vstack([y0, bt[0]]), .012)), bt)
    lo = join(tohalf(tr('w2', [(842, 714), (700, 685), (530, 640), (400, 590), (280, 548)], BMP))[::-1], tr('w2', [(852, 722), (880, 800), (902, 888)], BMP), tohalf(tr('w2', [(895, 896), (700, 832), (560, 785), (440, 742), (330, 700), (250, 672)], BMP)))
    lo = even_z(lo)
    prj = PolarZ(.3, .9); LO = full(lo); panel('bumper', BMP, [full(hb), LO], prj, 'paint', h=.010, gap=.003, depth=.02)
    # 下グリル
    bk = BMP.offset(-.055); panel('lowgr_back', bk, [bk.snap(LO)], prj, 'seam', h=.04, edge=False)
    n, t, k = loop_frame(BMP, LO); rg = BMP.offset(-.008); sweep('lowgr_frame', rg.snap(LO), [(.0, -.010), (.002, .004), (-.03, .004), (-.03, -.004)], 'blackpl', up=BMP.normal(LO), closed=True)
    for i, z in enumerate((.405, .447, .482)):
        w = .585 - (z - .30) * .30 - .012; yy = np.linspace(-w, w, 60); P = BMP.offset(-.028).cast(np.stack([0 * yy - 2, yy, 0 * yy + z], -1), V(1, 0, 0)); sweep(f'lowgr_bar{i}', P, [(.006, -.016), (.009, .010), (-.004, .012), (-.008, -.012)], 'greypl' if i != 1 else 'blackpl', up=(0, 0, 1))
    for y in (-.33, -.11, .11, .33): p = BMP.offset(-.04).cast(np.array([[-2, y, .43]]), V(1, 0, 0))[0]; box('lowgr_v', p + [-.004, -.004, -.075], p + [.006, .004, .075], 'dark', .001)
    # ナンバー台座
    pl = yz(rect(-.18, .18, .497, .682, .012, .01), -.6); PLS = BMP.offset(.007); panel('plate_base', PLS, [PLS.cast(np.c_[pl[:, 0] * 0 - 2, pl[:, 1:]], V(1, 0, 0))], Planar((1, 0, 0)), 'paint', h=.03, gap=0, depth=.012)
    for y, zz, w, hh in [(-.084, .624, .022, .078), (.084, .624, .022, .078), (-.106, .653, .024, .020), (.106, .653, .024, .020), (0, .655, .030, .013)]:
        p = PLS.cast(np.array([[-2, y, zz - (0 if hh < .05 else .0)]]), V(1, 0, 0))[0]; box('plate_slot', p + [-.0012, -w / 2, -hh / 2], p + [.004, w / 2, hh / 2], 'seam', .001)
    # --- 上グリル
    NS = CAB.offset(-.012); gt = tohalf(tr('w2', [(842, 276), (700, 262), (530, 240), (440, 219), (350, 197)], CAB)); gb = tohalf(tr('w2', [(832, 364), (782, 398), (752, 399), (640, 381), (440, 336), (330, 307), (270, 291)], CAB)); gs = tr('w2', [(843, 285), (836, 350)], CAB, sp=False)
    G = full(join(gt[::-1], gs, gb)); G = CAB.snap(G); gbk = CAB.offset(-.05); panel('gr_back', gbk, [gbk.snap(G)], Planar((1, 0, 0)), 'seam', h=.04, edge=False)
    gf = CAB.offset(-.006); ng = CAB.normal(G); sweep('gr_frame', gf.snap(G), [(.002, -.012), (.004, .003), (-.03, .003), (-.03, -.006)], 'blackpl', up=ng, closed=True)
    zc = lambda y: .789 + 0 * y
    for nm, dz, w, pf in (('mid', 0, .455, [(.013, -.018), (.013, .006), (-.013, .010), (-.013, -.012)]), ('low', -.052, .40, [(.010, -.012), (.012, .004), (-.014, .006), (-.016, -.008)])):
        yy = np.linspace(-w, w, 60); P = CAB.offset(-.016).cast(np.stack([0 * yy - 2, yy, 0 * yy + .792 + dz], -1), V(1, 0, 0)); sweep('gr_' + nm, P, pf, 'greypl', up=(0, 0, 1), sharp=30)
    for y in np.linspace(-.36, .36, 9): p = CAB.offset(-.035).cast(np.array([[-2, y, .785]]), V(1, 0, 0))[0]; box('gr_v', p + [-.003, -.003, -.05], p + [.012, .003, .05], 'dark', .001)
    # --- ライト
    for sg, m, s in (('L', lambda a: a, 1), ('R', mir, -1)): lamp(sg, m, s, LAMP)
    # --- エンブレム
    lc = ph.onsurf('w2', [(498, 72)], CAB)[0]; lc[1] = 0; lc = CAB.snap(lc[None])[0]; badge(lc)
    # ウォッシャーノズル
    for y in (-.28, .28): p = CAB.cast(np.array([[-.285, y, 3]]), V(0, 0, -1))[0]; n = CAB.normal(p[None])[0]; box('washer', p - [.010, .006, .004], p + [.010, .006, .006], 'blackpl', .003)
    wipers(); mirrors()
    # 屋根まわりの黒いシール
    up = ends(tr('c1a', [(1050, 28), (1150, 38), (1250, 20), (1330, 14), (1400, 12)], WIND_S), None)
    np.savez(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'curves.npz'), **X)   # 内装側で使う
    return X

def lamp(sg, m, s, LAMP):
    L = m(LAMP); d = unit(V(.72, .62 * s, -.16)); pj = Planar(d); LS = CAB.offset(.003)
    n, t, k = loop_frame(CAB, L); cen = L.mean(0)
    if (t * (L - cen)).sum() < 0: t = -t
    panel('lamp_lens_' + sg, LS, [LS.snap(L)], pj, 'lens', h=.015, gap=.004, depth=.008)
    bz = CAB.offset(-.003); inn = bz.snap(L - t * k * .0055); panel('lamp_rim_' + sg, bz, [bz.snap(L), inn], pj, 'blackpl', h=.03, gap=.001, r=.0010, depth=.004)
    inn2 = bz.snap(L - t * k * .020); bz2 = CAB.offset(-.010); panel('lamp_bezel_' + sg, bz2, [bz2.snap(inn), bz2.snap(inn2)], pj, 'lampwhite', h=.02, gap=0, r=.004, depth=.02)
    # 奥のハウジング(メッキ)
    hs = CAB.offset(-.060); hb = hs.snap(inn2); panel('lamp_house_' + sg, hs, [hb], pj, 'lampwhite', h=.03, edge=False)
    P0 = bz2.snap(inn2); mm = len(P0); vs = np.vstack([P0, hb]); mk('lamp_wall_' + sg, vs, [[i, (i + 1) % mm, mm + (i + 1) % mm, mm + i] for i in range(mm)], 'lampwhite', smooth=False)
    # 上段の横長リフレクター, 下段のLEDリフレクター
    q = pj.to2d(inn2); x0, x1 = q[:, 0].min(), q[:, 0].max(); z0, z1 = q[:, 1].min(), q[:, 1].max(); poly = Polygon(q).buffer(-.004)
    def bar(nm, za, zb, da, db, mat, xa=0, xb=1, ribs=0):
        k = 70; xs = np.linspace(x0 + (x1 - x0) * xa, x0 + (x1 - x0) * xb, k); rows = 9; V_, N = [], []
        for j in range(rows):
            v = j / (rows - 1); z = z1 + (z0 - z1) * (za + (zb - za) * v); q2 = np.stack([xs, 0 * xs + z], -1); O, D = pj.ray(q2); P = CAB.cast(O, D); dep = da + (db - da) * np.sin(np.pi * v * .5) + (.010 * np.abs(np.sin(np.linspace(0, np.pi * ribs, k))) if ribs else 0)
            ins = shapely.contains(poly, shapely.points(q2)); V_.append(np.where(ins[:, None], P + d * np.reshape(dep, (-1, 1)), np.nan))
        V_ = np.array(V_).reshape(-1, 3); ok = ~np.isnan(V_).any(1); F = [[j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i] for j in range(rows - 1) for i in range(k - 1) if ok[[j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i]].all()]
        mk(nm + sg, np.nan_to_num(V_), F, mat, sharp=40)
    bar('lamp_up_', .02, .26, .018, .045, 'lampwhite'); bar('lamp_ledge_', .27, .33, .014, .018, 'chrome'); bar('lamp_refl_', .36, .80, .05, .018, 'chrome', .10, .74, ribs=5); bar('lamp_turn_', .36, .80, .05, .022, 'chrome', .76, .93, ribs=1); bar('lamp_low_', .84, .97, .014, .034, 'lampwhite')
    xs = x0 + (x1 - x0) * (.80 if s > 0 else .20)
    for nm, fx, fz, r, mt in (('amb', .845, .56, .011, 'amber'), ('led1', .25, .50, .014, 'lens'), ('led2', .42, .50, .014, 'lens'), ('led3', .58, .50, .014, 'lens')):
        fx = fx if (pj.to2d(cen[None])[0, 0] < pj.to2d((L[np.argmax(np.abs(L[:, 1]))])[None])[0, 0]) else 1 - fx
        O, D = pj.ray(np.array([[x0 + (x1 - x0) * fx, z1 + (z0 - z1) * fz]])); p = CAB.cast(O, D)[0]; cyl('lamp_' + nm + sg, p + d * .045, p + d * .020, r, mt, 20, .004)

def badge(c):
    n = CAB.normal(c[None])[0]; u = unit(np.cross(V(0, 1, 0), n)); u = -u if u[2] < 0 else u; r = V(0, -1, 0)   # r=正面から見て右(車の左)
    pt = lambda x, y, d=.004: CAB.snap((c + r * x + u * y)[None])[0] + n * d
    R = .045; t = np.linspace(0, 2 * np.pi, 72, endpoint=False); ring = np.array([pt(R * 1.04 * np.cos(a), R * .84 * np.sin(a), .004) for a in t]); sweep('badge_ring', ring, circ(.0040, 10, .8, 1), 'chrome', up=n, closed=True)
    # 羽ばたく翼の形(V字)
    for sx in (1, -1):
        P = np.array([pt(sx * a, b, .0045) for a, b in [(.0002, -.0205), (.0075, -.0150), (.0160, -.0030), (.0255, .0085), (.0345, .0150), (.0415, .0172)]]); sweep('badge_wing', spline(P, .003), [(.0034, 0), (.0004, .0066), (-.004, .0066), (-.004, -.0066), (.0004, -.0066)], 'chrome', up=n, scale=np.linspace(1.05, .62, len(spline(P, .003))), sharp=25)

def wipers():
    G = WIND_S.offset(.012)
    for piv, tip, b0, b1 in (((-.60, 1.183), (-.10, 1.205), (-.52, 1.225), (.045, 1.215)), ((.06, 1.165), (.52, 1.21), (.10, 1.195), (.60, 1.235))):
        f = lambda y, z: G.cast(np.array([[-2, y, z]]), V(1, 0, 0), T=5, n=400)[0]
        p = f(*piv); q = f(*tip); cyl('wip_piv', p + [.01, 0, -.02], p + [-.012, 0, .014], .013, 'blackpl', 20, .003)
        P = [p + [-.012, 0, .008]] + [f(piv[0] + (tip[0] - piv[0]) * t, piv[1] + (tip[1] - piv[1]) * t) + [-.014 * np.sin(np.pi * t) - .006, 0, .012 * np.sin(np.pi * t)] for t in (.15, .4, .7, 1)]
        tube('wip_arm', P, .0055, 'blackpl', 8)
        yy = np.linspace(b0[0], b1[0], 24); zz = np.linspace(b0[1], b1[1], 24); B = np.array([f(a, b) for a, b in zip(yy, zz)]); sweep('wip_blade', B + [-.004, 0, 0], [(.009, -.003), (.009, .003), (-.006, .0015), (-.006, -.0015)], 'rubber', up=WIND_S.normal(B)); sweep('wip_bridge', B[3:-3] + [-.010, 0, .003], circ(.004, 6), 'blackpl', up=(0, 0, 1))

def mirrors():
    for sg, s in (('L', -1), ('R', 1)):
        # ドアミラー本体(黒): 角の丸い箱型
        c = V(.335, s * .955, 1.330); f = lambda P: rmax(rmax(np.abs(P[:, 1] - c[1]) - (.098 - .010 * sstep(0, .13, P[:, 2] - c[2])), np.abs(P[:, 2] - c[2]) - .108, .034), rmax((P[:, 0] - c[0]) - .050, -(P[:, 0] - c[0]) - .062 + .55 * np.maximum(np.abs(P[:, 1] - c[1]) - .02, 0) ** 1.3 + .35 * np.maximum(np.abs(P[:, 2] - c[2]) - .03, 0) ** 1.3, .03), .022)
        S = Surf(f); ob = mc('mirror_' + sg, S, c - .16, c + .16, .009, 'blackpl', half=False); analytic_normals(ob, S)
        y0, y1 = c[1] - .082, c[1] + .082; g = rect(y0, y1, c[2] - .092, c[2] + .092, .024); prism('mirror_glass_' + sg, g, 'yz', c[0] + .044, c[0] + .0525, 'mirror')
        # 白い台座とアーム
        yb = CAB.cast(np.array([[.36, s * 2, 1.22]]), V(0, -s, 0))[0][1]
        A = [(.355, yb + s * .002, 1.212), (.350, yb + s * .045, 1.205), (.345, c[1] - s * .02, 1.206), (.340, c[1] + s * .035, 1.212)]; sweep('mirror_arm_' + sg, spline(A, .01), circ(1, 20, .020, .040), 'paint', up=(0, 0, 1), sharp=60)
        cyl('mirror_neck_' + sg, (c[0] + .002, c[1] - s * .005, 1.205), (c[0] + .002, c[1] - s * .005, 1.235), .030, 'paint', 32, .006)
        tri = CAB.cast(np.array([(x, s * 2, z) for x, z in rpoly([(.295, 1.198), (.432, 1.200), (.392, 1.245), (.372, 1.395)], [.012, .012, .03, .008], .01)]), V(0, -s, 0)); T = CAB.offset(.010); panel('mirror_base_' + sg, T, [T.snap(tri)], Planar((0, -s, 0)), 'paint', h=.02, gap=0, r=.005, depth=.014)
    # 助手席側の補助ミラー(ボンネット左端)
    b = CAB.cast(np.array([[-.03, -.70, 3]]), V(0, 0, -1))[0]; box('aux_foot', b - [.03, .018, .01], b + [.035, .018, .012], 'blackpl', .008, 3); tube('aux_stem', [b + [0, 0, .005], b + [-.004, -.006, .03], b + [-.002, -.012, .062]], .011, 'blackpl', 12)
    c = b + [.006, -.016, .105]; f = lambda P: np.sqrt(((P[:, 0] - c[0]) * .8 + (P[:, 2] - c[2]) * -.6) ** 2 / .036 ** 2 + ((P[:, 1] - c[1]) / .052) ** 2 + ((P[:, 0] - c[0]) * .6 + (P[:, 2] - c[2]) * .8) ** 2 / .060 ** 2) * .045 - .045
    S = Surf(lambda P: rmax(f(P), (P[:, 0] - c[0]) * .8 - (P[:, 2] - c[2]) * .6 - .008, .006)); ob = mc('aux_mirror', S, c - .09, c + .09, .006, 'blackpl', half=False); analytic_normals(ob, S)
