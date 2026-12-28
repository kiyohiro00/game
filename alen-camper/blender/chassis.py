"""ホイール, タイヤ, 足回り"""
from geo import *
import geo
def wheel(nm, x, s, yo, rot=0):
    """yo: タイヤ外側面の |y|。s: 左=-1 右=1"""
    R = .312; w = .165; ym = yo - w / 2; at = V(x, s * ym, R - .004); k = s
    P = lambda pts: [(r, k * a) for r, a in pts]
    # タイヤ: サイドウォール+トレッド
    side = [(.180, .060), (.186, .072), (.196, .076), (.206, .0745), (.215, .079), (.235, .0835), (.255, .0850), (.272, .0830), (.284, .0790), (.2885, .0800), (.2895, .0772), (.298, .0735), (.305, .0675), (.3095, .061)]
    tr = []; 
    for a in np.linspace(.060, -.060, 121 if geo.Q < 1.2 else 41): tr.append((R - .010 * (abs(a) / .062) ** 4 * .5 - (.0075 if min(abs(abs(a) - .012), abs(abs(a) - .037)) < .0042 else 0), a))
    lathe('tire_' + nm, P(side + tr + [(r, -a) for r, a in side[::-1]]), 'tire', 'y', at, 128 if geo.Q < 1.2 else 72, 25)
    # トレッドの横溝(サイプ)
    th = np.arange(72) * 2 * np.pi / 72; vs, fs = [], []
    for i, t in enumerate(th):
        for a0, a1, r0 in ((.043, .0665, .3085), (-.0665, -.043, .3085)):
            c, sn = np.cos(t), np.sin(t); d = .0022; tn = V(-sn, 0, c); er = V(c, 0, sn); o = len(vs)
            for a in (a0, a1):
                rr_ = .3125 - .010 * (abs(a) / .062) ** 4 * .5 + .0004 
                vs += [er * rr_ + V(0, k * a, 0) - tn * d, er * rr_ + V(0, k * a, 0) + tn * d]
            fs.append([o, o + 1, o + 3, o + 2])
    mk('tread_' + nm, np.array(vs) + at, fs, 'seam', smooth=False)
    # 文字風のリブ
    ob = lathe('tire_rib_' + nm, P([(.262, .0845), (.2635, .0862), (.2655, .0862), (.267, .0838)]), 'tire', 'y', at, 128)
    # リム
    rim = [(.150, -.02), (.160, .000), (.163, .030), (.164, .052), (.168, .060), (.176, .064), (.183, .066), (.190, .0705), (.193, .076), (.1915, .0795), (.188, .080), (.183, .0765), (.178, .070), (.170, .066), (.160, .0625), (.1565, .056), (.155, .030), (.152, .012)]
    lathe('rim_' + nm, P(rim), 'steel', 'y', at, 96, 40)
    # ディスク(穴16個): 平面で穴あき分割してから断面高さへ持ち上げる
    zz = pc([.0, .030, .037, .040, .064, .072, .078, .084, .100, .108, .114, .120, .150, .156, .160], [.040, .040, .038, .034, .034, .030, .022, .018, .021, .040, .046, .046, .030, .028, .028])
    zz2 = lambda r: zz(r)
    a = np.linspace(0, 2 * np.pi, 97)[:-1]; loops = [np.stack([.157 * np.cos(a), .157 * np.sin(a)], -1), np.stack([.031 * np.cos(a[::2]), .031 * np.sin(a[::2])], -1)[::-1]]
    H = []
    for i in range(16): t = (i + .5) * 2 * np.pi / 16; c = .1345 * V(np.cos(t), np.sin(t)); b = np.linspace(0, 2 * np.pi, 17)[:-1]; e = V(np.cos(t), np.sin(t)); n = V(-e[1], e[0]); h = c + np.outer(np.cos(b), e) * .0095 + np.outer(np.sin(b), n) * .0118; loops.append(h[::-1]); H.append(h)
    G, F = tri2d(loops, .0062); q = np.vstack(loops + [G]); r = np.hypot(*q.T); vs = np.stack([q[:, 0], k * zz2(r), q[:, 1]], -1); 
    fn = np.cross(vs[F[:, 1]] - vs[F[:, 0]], vs[F[:, 2]] - vs[F[:, 0]])[:, 1] * k < 0; F[fn] = F[fn][:, ::-1]
    e = 1e-4; dz = (zz2(r + e) - zz2(r - e)) / (2 * e); N = np.stack([-dz * q[:, 0] / np.maximum(r, 1e-6), 0 * r + k, -dz * q[:, 1] / np.maximum(r, 1e-6)], -1)
    ang = rot; M = np.array([[np.cos(ang), 0, -np.sin(ang)], [0, 1, 0], [np.sin(ang), 0, np.cos(ang)]]); mk('disc_' + nm, vs @ M.T + at, F, 'steel', normals=N @ M.T)
    for h in H:   # 穴の縁の折り返し
        rr_ = np.hypot(*h.T); v0 = np.stack([h[:, 0], k * zz2(rr_), h[:, 1]], -1); v1 = v0 - [0, k * .006, 0]; m = len(h); mk('hole_' + nm, np.vstack([v0, v1]) @ M.T + at, [[i, (i + 1) % m, m + (i + 1) % m, m + i] for i in range(m)], 'steel')
    for i in range(5):
        t = i * 2 * np.pi / 5 + ang + .3; c = at + V(.057 * np.cos(t), k * .034, .057 * np.sin(t)); b = V(0, k, 0); hexn = lathe('nut_' + nm, [(0, .018), (.0075, .018), (.0100, .0155), (.0102, 0)], 'screw', 'y', c, 6, 10); hexn.scale = (1, k, 1); cyl('stud_' + nm, c, c + b * .026, .0055, 'galv', 14)
    lathe('hub_' + nm, P([(0, .060), (.020, .060), (.026, .057), (.030, .050), (.0305, .030)]), 'blackpl', 'y', at, 40, 30)
    lathe('drum_' + nm, P([(.0, -.01), (.125, -.01), (.130, -.02), (.130, -.06), (0, -.06)]), 'under', 'y', at, 48); lathe('barrel_' + nm, P([(.165, .05), (.150, .03), (.148, -.05), (.175, -.075)]), 'under', 'y', at, 64)

def build():
    geo.CUR[0] = 'Chassis'
    for nm, x, s, yo, r in (('FL', 0, -1, .812, .05), ('FR', 0, 1, .812, .7), ('RL', 2.65, -1, .790, 1.1), ('RR', 2.65, 1, .790, .33)): wheel(nm, x, s, yo, r)
    import cab
    # 前輪ハウス
    for s in (-1, 1):
        t = np.linspace(-.12, np.pi + .12, 50); A = np.stack([.012 - .378 * np.cos(t), .318 + .392 * np.sin(t)], -1); q = np.vstack([xz(A, s * .80), xz(A, s * .42), [[0, s * .42, .3]]]); n = len(A); mk('fwell', q, [[i, i + 1, n + i + 1, n + i] for i in range(n - 1)] + [[n + i, n + i + 1, 2 * n] for i in range(n - 1)], 'under')
        box('frame_rail', (-.35, s * .33, .43), (3.80, s * .39, .55), 'under', .006); box('floor_side', (.45, s * .40, .50), (1.25, s * .80, .52), 'under', .003)
        tube('leaf', [(2.05, s * .52, .43), (2.35, s * .52, .335), (2.65, s * .52, .30), (2.95, s * .52, .335), (3.25, s * .52, .45)], .02, 'under', 8); cyl('shock', (2.50, s * .46, .32), (2.38, s * .46, .62), .024, 'under', 16)
        box('flapF', (.40, s * .62, .165), (.412, s * .82, .42), 'rubber', .003)
        box('arm', (-.05, s * .30, .24), (.05, s * .66, .27), 'under', .01)
    cyl('axleR', (2.65, -.64, .305), (2.65, .64, .305), .038, 'under', 24); lathe('diff', [(0, -.12), (.09, -.10), (.13, 0), (.09, .10), (0, .12)], 'under', 'x', (2.65, .02, .305), 32); cyl('shaft', (.9, 0, .40), (2.55, .02, .32), .032, 'galv', 20)
    cyl('axleF', (0, -.62, .30), (0, .62, .30), .028, 'under', 20); box('engine', (.25, -.30, .27), (1.15, .30, .58), 'under', .03); box('tank', (1.55, .10, .33), (2.12, .62, .52), 'under', .03, 3)
    tube('exhaust', [(1.1, -.18, .34), (1.7, -.2, .33), (2.2, -.24, .36), (2.55, -.26, .47), (2.9, -.28, .42), (3.6, -.45, .36)], .022, 'galv', 14); cyl('muffler', (3.0, -.32, .40), (3.48, -.42, .37), .075, 'galv', 32, .02)
    box('underfloor', (1.22, -.88, .60), (3.90, .88, .64), 'under', .004); box('under_front', (-.42, -.60, .30), (.45, .60, .33), 'under', .01); box('radiator', (-.44, -.42, .28), (-.40, .42, .74), 'under', .004); box('waste', (1.45, -.60, .36), (2.05, -.28, .58), 'under', .02)
