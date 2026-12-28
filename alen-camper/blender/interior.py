"""内装: 運転席, ダイネット, キッチン, バンクベッド, リヤ2段ベッド"""
from geo import *
import geo, os
from shellsurf import *
from cabsurf import CAB, WIND_S, f_wind, f_cab
from shell import Fr, plate, ring, inset, _in
FZ, W, TH = .74, .890, .036
def _cl(P):      # 内壁は床・前壁まで真っすぐ下ろす
    x, y, z = P.T; return np.stack([np.where((x > 1.15) & (z < 1.88), np.maximum(x, 1.40), x), y, np.where(x > 1.15, np.maximum(z, .95), z)], -1)
INN = Surf(lambda P: -(f_shell(_cl(P)) + TH))
FREE = ('floor', 'step', 'riser', 'wall', 'ceil_', 'wf_', 'wr_', 'wh_', 'wl', 'ws_', 'door', 'bulkhead', 'bulkhead_b', 'dtrim', 'dreveal', 'ptrim')
def fit_inside():
    """家具・ダッシュボードの頂点が車体の外へ出ないように、内側へ寄せる"""
    A = SH.offset(-TH - .004); B = CAB.offset(-.040); C = WIND_S.offset(-.030)
    for o in geo.coll('Interior').objects:
        if o.name.startswith(FREE) or o.type != 'MESH': continue
        me = o.data; n = len(me.vertices); co = np.empty(n * 3); me.vertices.foreach_get('co', co); M = np.array(o.matrix_basis); P = co.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; Q = P.copy()
        k = (P[:, 0] > 1.2) & (P[:, 2] > 1.95); k[k] = A.f(P[k]) > 0
        if k.any(): Q[k] = A.snap(P[k], 12)
        for S_, g in ((B, P[:, 2] < 1.20), (C, P[:, 2] >= 1.0)):
            k = (P[:, 0] < 1.18) & (P[:, 2] < 1.80) & g; k[k] = S_.f(Q[k]) > 0
            if k.any(): Q[k] = S_.snap(Q[k], 12)
        if np.abs(Q - P).max() > 1e-6: me.vertices.foreach_set('co', ((Q - M[:3, 3]) @ np.linalg.inv(M[:3, :3]).T).astype(np.float32).ravel()); me.update()
LW = (2.290, 3.026, 1.647, 2.079); RW = (2.297, 3.029, 1.612, 2.044); SW = (1.617, 2.151, 1.905, 2.242); WR = [(-.605, .167, 1.863, 2.216), (-.603, .162, 1.301, 1.657)]
def wb(n, a, b, m='wood', g=None, bev=.002, **k):
    o = box(n, a, b, m, bev, 2, **k)
    if g: o['grain'] = g
    return o
def knob(p, d, r=.009): p = V(*p); d = V(*d); cyl('knob_s', p, p + d * .010, r * .55, 'satin', 16); cyl('knob', p + d * .008, p + d * .019, r, 'satin', 20, .003)
def led(p, d=(0, 0, -1), r=.030, m='led'): p = V(*p); d = V(*d); cyl('led_ring', p, p + d * .010, r + .008, 'chrome', 32, .003); cyl('led_l', p + d * .006, p + d * .0125, r, m, 32, .004)
def build():
    geo.CUR[0] = 'Interior'
    shell_inside(); dinette(); kitchen(); beds(); ceiling(); curtains(); cabin(); fit_inside()

def shell_inside():
    wb('floor', (1.215, -.62, FZ - .02), (3.92, .62, FZ), 'floor', bev=0); wb('floor4', (1.262, .62, FZ - .02), (3.92, W, FZ), 'floor', bev=0); wb('floor2', (1.262, -W, FZ - .02), (1.545, -.62, FZ), 'floor', bev=0); wb('floor3', (2.186, -W, FZ - .02), (3.92, -.62, FZ), 'floor', bev=0)
    wb('step', (1.545, -.925, .385), (2.186, -.62, .400), 'greypl'); wb('riser', (1.545, -.625, .39), (2.186, -.615, FZ - .001), 'trimw'); wb('riser2', (1.538, -.925, .39), (1.546, -.62, FZ), 'trimw'); wb('riser3', (2.184, -.925, .39), (2.192, -.62, FZ), 'trimw'); wb('step_edge', (1.545, -.628, FZ - .012), (2.186, -.606, FZ + .003), 'alu')
    # 天井と壁の境の線
    y0 = .80; xs = np.linspace(3.895, 1.5, 70); up = INN.cast(np.stack([xs, 0 * xs + y0, 0 * xs + 2.05], -1), V(0, 0, 1), T=2)
    a0 = np.arctan2(up[-1][2] - 2.05, up[-1][0] - 1.0); th = np.linspace(a0, np.pi + .40, 60)[1:]; ra = INN.cast(np.broadcast_to(V(1.0, y0, 2.05), (59, 3)), np.stack([np.cos(th), 0 * th, np.sin(th)], -1), T=2); ra = ra[ra[:, 2] > 1.925]; SC = np.vstack([up, ra]); top = SC[:, [0, 2]]
    prj = lambda s: Planar((0, s, 0), start=0.); cast = lambda q, s: INN.cast(np.c_[q[:, 0], 0 * q[:, 0], q[:, 1]], V(0, s, 0), T=2)
    door = Polygon(rpoly([(1.549, .30), (2.181, .30), (2.181, 2.150), (1.549, 2.150)], [0, 0, .18, .18], .02))
    k = np.argmin(np.abs(top[:, 0] - 2.2)); front = np.vstack([top[k:], [(top[-1][0], 1.905), (1.24, 1.905), (1.24, 1.875), (top[k][0], 1.875)]]); low = np.vstack([top[:k + 1], [(top[k][0], 1.875), (1.24, 1.875), (1.24, FZ), (3.895, FZ)]])
    hole = lambda w: rect(w[0] + .018, w[1] - .018, w[2] + .018, w[3] - .018, .05, .02)
    for s, nm, hs in ((-1, 'L', [LW]), (1, 'R', [RW, SW])):
        for reg, q, m in (('u', front, 'wood'), ('d', low, 'wall')):
            pol = Polygon(q)
            if s < 0: pol = pol.difference(door)
            for w in hs: pol = pol.difference(Polygon(hole(w)))
            for i, g in enumerate(pol.geoms if pol.geom_type == 'MultiPolygon' else [pol]):
                if g.area < .002: continue
                l = [resample(np.array(r.coords)[:-1], .035, True) for r in [g.exterior, *g.interiors]]; panel(f'wall_{nm}{reg}{i}', INN, [cast(a, s) for a in l], prj(s), m, h=.07, gap=0, edge=False)
    # 天井(後ろ=白, 前=スエード)
    m = lambda P: P * [1, -1, 1]
    A = np.vstack([up, m(up)[::-1]]); A = resample(A, .04, True); xe = up[-1][0]
    b = lambda x: INN.cast(np.stack([0 * np.linspace(0, 1, 40) + x, np.linspace(y0, -y0, 40), 0 * np.linspace(0, 1, 40) + 2.05], -1), V(0, 0, 1), T=2)
    panel('ceil_rear', INN, [np.vstack([up, b(xe)[1:-1], m(up)[::-1], b(3.895)[::-1][1:-1]])], Planar((0, 0, 1), (0, 1, 0), start=-2.05), 'wall', h=.07, gap=0, edge=False)
    fr = np.vstack([up[-1:], ra]); yy = np.linspace(y0, -y0, 40)[1:-1]; zb = fr[-1][2]; bt = INN.cast(np.stack([0 * yy + 1.0, yy, 0 * yy + zb], -1), V(-1, 0, 0), T=2); d = unit(V(-.62, 0, .78))
    panel('ceil_front', INN, [np.vstack([fr, bt, m(fr)[::-1], b(xe)[::-1][1:-1]])], Planar(d, start=-(d @ V(1.0, 0, 2.05))), 'suede', h=.06, gap=0, edge=False)
    o = bpy.data.objects['ceil_front']; bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if min(v.co.z for v in f.verts) < 1.915 and max(v.co.x for v in f.verts) < 1.1], context='FACES'); bm.to_mesh(o.data); bm.free()
    # 後ろ壁, 前の間仕切り(運転席への開口), バンク床
    fB = Fr((3.900, 0, 0), (0, -1, 0), (0, 0, 1)); yy = np.linspace(-.90, .90, 30); tp = np.stack([yy, z_roof(0 * yy + 3.9, yy) - .05 - .16 * sstep(.70, .90, np.abs(yy))], -1); q = np.vstack([[(-.90, FZ), (.90, FZ)], tp[::-1]]); pol = Polygon(q)
    for w in WR: pol = pol.difference(Polygon(rect(-w[1] + .018, -w[0] - .018, w[2] + .018, w[3] - .018, .05, .02)))
    l = [np.array(r.coords)[:-1] for r in [pol.exterior, *pol.interiors]]; G, F = tri2d(l, .3); qq = np.vstack(l + [G]) if len(G) else np.vstack(l); mk('wall_rear', fB(qq, 0 * qq[:, 0]), F, 'wall', smooth=False)
    fF = Fr((1.240, 0, 0), (0, 1, 0), (0, 0, 1)); pol = Polygon([(-.90, FZ), (.90, FZ), (.90, 1.90), (-.90, 1.90)]).intersection(shapely.box(-.858, 0, .858, 1.88)).difference(Polygon(rpoly([(-.62, .80), (.62, .80), (.55, 1.785), (-.55, 1.785)], .06, .03))); l = [np.array(r.coords)[:-1] for r in [pol.exterior, *pol.interiors]]; plate('bulkhead', fF, l[0], -.018, .0, 'wood', 0, l[1])['grain'] = 'v'
    plate('bunk_floor', Fr((0, 0, 1.878), (1, 0, 0), (0, 1, 0)), rpoly([(.42, -.42), (.68, -.80), (1.24, -.80), (1.24, .80), (.68, .80), (.42, .42)], [.1, .1, 0, 0, .1, .1], .03), 0, .018, 'wood', .002)
    # 窓の内枠(クリーム色)と見込み
    fL = Fr((0, -W, 0), (-1, 0, 0), (0, 0, 1)); fR = Fr((0, W, 0), (1, 0, 0), (0, 0, 1))
    def wf(n, f, u0, u1, v0, v1):
        o = rect(u0 - .040, u1 + .040, v0 - .040, v1 + .040, .055, .02); h = rect(u0 + .020, u1 - .020, v0 + .020, v1 - .020, .045, .02); plate('wf_' + n, f, o, -.003, .016, 'curtain' if 0 else 'trimw', .006, h)
        m = len(h); mk('wr_' + n, np.vstack([f(h, 0 * h[:, 0] + .014), f(h, 0 * h[:, 0] - .044)]), [[i, (i + 1) % m, m + (i + 1) % m, m + i] for i in range(m)], 'rubber', smooth=False)
        plate('wh_' + n, f, rect(u0 + .02, u1 - .02, v1 - .035, v1 - .020, .002), -.02, .010, 'alu', .002)
        for uu in (u0 + .10, u1 - .10): plate('wl_' + n, f, rect(uu - .035, uu + .035, v0 + .030, v0 + .046, .004), -.03, -.012, 'blackpl', .004); plate('wlr_' + n, f, rect(uu - .008, uu + .008, v0 + .030, v0 + .048, .004), -.014, -.008, 'redbtn', .002)
        for uu in (u0 + .035, u1 - .035): plate('ws_' + n, f, rect(uu - .008, uu + .008, v0 + .06, v1 - .08, .003), -.035, -.018, 'blackpl', .003)
    wf('L', fL, -LW[1], -LW[0], *LW[2:]); wf('R', fR, *RW); wf('S', fR, *SW)
    for i, w in enumerate(WR): wf(f'B{i}', fB, -w[1], -w[0], *w[2:])
    # エントランスドアの内側
    fD = Fr((0, -.900, 0), (-1, 0, 0), (0, 0, 1)); L = rpoly([(-2.181, .395), (-1.549, .395), (-1.549, 2.150), (-2.181, 2.150)], [.01, .01, .18, .18], .02); gw = rect(-2.03, -1.69, 1.42, 1.99, .05, .02); plate('door_in', fD, inset(L, .012), -.012, .0, 'trimw', .002, gw); ring('door_trim', Fr((0, -W, 0), (-1, 0, 0), (0, 0, 1)), L[(L[:, 1] > -1)], [(-.01, -.014), (.020, -.014), (.024, 0), (.020, .014), (-.01, .014)], 'wood'); plate('door_in_low', fD, rect(-2.13, -1.60, .46, 1.10, .02), .0, .004, 'mesh', .002); plate('door_in_lock', fD, rect(-2.12, -1.93, 1.18, 1.35, .012), 0, .030, 'blackpl', .008); plate('door_in_lever', fD, rect(-2.09, -1.97, 1.235, 1.262, .010), .03, .052, 'greypl', .008); plate('door_in_frame', fD, rect(-2.055, -1.665, 1.395, 2.015, .06), 0, .010, 'trimw', .004, gw)

def dinette():
    plate('bulkhead_b', Fr((1.219, 0, 0), (0, 1, 0), (0, 0, 1)), [(-.86, .80), (.86, .80), (.86, 1.80), (-.86, 1.80)], -.006, 0, 'gel', 0, rpoly([(-.62, .80 + .02), (.62, .82), (.55, 1.785), (-.55, 1.785)], .06, .03))
    y0, y1 = -.02, W - .005
    # 前席(後ろ向き)と後席(前向き)
    for n, x0, x1, bx0, bx1 in (('F', 1.40, 1.86, 1.275, 1.395), ('R', 2.44, 2.93, 2.945, 3.055)):
        wb('bench_' + n, (min(x0, bx0) + .02, y0 + .02, FZ), (max(x1, bx0) - .05, y1, 1.045)); cushion('seat_' + n, (x0 - .01, y0, 1.045), (x1, y1 - .01, 1.175), 'fabric', .035, .014)
        cushion('back_' + n, (bx0, y0, 1.185), (bx1, y1 - .01, 1.645), 'fabric', .035, .012, rot=(0, -.05 if n == 'F' else .05, 0))
    for y in (.20, .64): cushion('head_F', (1.285, y - .125, 1.70), (1.385, y + .125, 1.875), 'fabric', .045, .012); [cyl('head_st', (1.335, y + d, 1.60), (1.335, y + d, 1.72), .006, 'chrome', 12) for d in (-.05, .05)]
    cushion('head_R', (2.955, .10, 1.93), (3.045, .82, 2.10), 'fabric', .04, .010)
    xs = 2.44
    for y in (.16, .52): wb('bench_door', (2.425 + .02, y - .165, .80), (2.445 + .02, y + .165, 1.02), g='v'); knob((2.448, y + (.13 if y < .3 else -.13), .96), (-1, 0, 0))
    # 後席の後ろの仕切り(白) と上部カーブ
    q = rpoly([(-.02, FZ), (.90, FZ), (.90, 2.52), (.62, 2.56), (.30, 2.57), (.30, 2.10), (.16, 2.02), (.16, 1.42), (-.02, 1.34)], [0, 0, .1, .1, .02, .10, .06, .10, .05], .02); plate('part_R', Fr((3.060, 0, 0), (0, 1, 0), (0, 0, 1)), q, 0, .022, 'wall', .003); ring('part_R_edge', Fr((3.071, 0, 0), (0, 1, 0), (0, 0, 1)), q, [(-.013, -.004), (.013, -.004), (.013, .004), (-.013, .004)], 'trimw')
    for y in (.36, .46): sweep('belt', [(2.94, y, 1.18), (2.935, y, 1.66), (2.945, y, 1.80), (3.045, y, 1.915), (3.052, y, 2.12)], [(-.0015, -.024), (.0015, -.024), (.0015, .024), (-.0015, .024)], 'seat', up=(-1, 0, .1)); wb('buckle', (2.925, y - .021, 1.775), (2.955, y + .021, 1.865), 'blackpl', bev=.006, rot=(0, .10, 0)); wb('buckle_r', (2.920, y - .014, 1.848), (2.934, y + .014, 1.868), 'redbtn', bev=.003)
    # テーブル(壁付け)
    T = rpoly([(1.905, .885), (1.905, .12), (2.385, .12), (2.385, .885)], [.004, .09, .09, .004], .012); ft = Fr((0, 0, 1.418), (1, 0, 0), (0, 1, 0)); plate('table', ft, T, 0, .024, 'marble', .002); ring('table_edge', Fr((0, 0, 1.430), (1, 0, 0), (0, 1, 0)), T, [(-.0135, -.003), (.0135, -.003), (.0115, .004), (-.0115, .004)], 'woodt'); cyl('table_leg', (2.145, .20, FZ), (2.145, .20, 1.418), .022, 'alu', 28, .003); cyl('table_foot', (2.145, .20, FZ), (2.145, .20, FZ + .010), .075, 'alu', 32, .004)
    wb('table_rail', (1.70, W - .018, 1.40), (2.66, W + .002, 1.500), 'trimw', bev=.005); wb('table_rail2', (1.70, W - .030, 1.404), (2.66, W - .015, 1.418), 'alu', bev=.002)
    text('atoz', 'AtoZ', .066, 'gold', (1.90, W - .0195, 1.458), (np.pi / 2, 0, 0), .0012)
    # 壁ぎわの低い棚, 右上の吊戸棚
    wb('side_box', (1.86, W - .10, FZ), (2.44, W, 1.04)); z0, z1 = 2.155, 2.475
    wb('ov_R', (2.215, .60, z0), (3.058, W + .01, z1 + .04)); wb('ov_R_lip', (2.215, .575, z0 - .055), (3.058, .605, z0 + .015))
    for a, b in ((2.230, 2.636), (2.644, 3.050)): wb('ov_R_door', (a, .583, z0 + .022), (b, .602, z1), bev=.003); knob(((a + b) / 2, .583, z0 + .055), (0, -1, 0))
    for x in (2.45, 2.85): led((x, .72, z0 + .002), r=.026)
    q = rpoly([(W - .13, 1.80), (W + .01, 1.80), (W + .01, 2.52), (.58, 2.55), (.572, 2.45), (.572, 2.10), (W - .13, 2.06)], [.06, 0, .05, .05, .03, .03, .10], .015); plate('ov_R_end', Fr((2.190, 0, 0), (0, 1, 0), (0, 0, 1)), q, 0, .024, 'wood', .006)['grain'] = 'v'
    wb('shelf_R', (1.42, W - .11, 1.835), (2.195, W + .01, 1.858), bev=.004); wb('shelf_R_lip', (1.42, W - .115, 1.835), (2.195, W - .100, 1.885), bev=.004)
    # 入口わきの小さい棚
    wb('cab_front', (1.262, -W, FZ), (1.525, -.45, 1.430), g='v'); wb('cab_front_t', (1.255, -W, 1.430), (1.535, -.44, 1.452), 'marble', bev=.003); wb('cab_front_d', (1.290, -.452, .80), (1.498, -.436, 1.395), g='v', bev=.003); knob((1.475, -.436, 1.33), (0, 1, 0))
    wb('outlet', (1.241, -.78, 1.52), (1.250, -.71, 1.64), 'white', bev=.003); wb('outlet2', (1.241, .70, 1.62), (1.252, .84, 1.67), 'blackpl', bev=.003); wb('outlet3', (1.241, .72, 1.53), (1.252, .79, 1.60), 'blackpl', bev=.003)

def kitchen():
    x0, x1, yf, zt = 2.235, 3.110, -.445, 1.600
    wb('kit_body', (x0 + .02, -W, FZ + .05), (x1, yf - .012, zt - .15), g='v'); wb('kit_front', (x0 + .02, yf - .030, zt - .16), (x1, yf - .012, zt), g='v'); wb('kit_back', (x1 - .02, -W, zt - .16), (x1, yf - .012, zt), g='v'); wb('kit_kick', (x0 + .04, -W, FZ), (x1, yf - .04, FZ + .06), 'blackpl'); wb('kit_side', (x0, -W, FZ), (x0 + .022, yf, zt), 'wood', g='v')
    cn = rect(-W + .0, yf + .012, x0 - .012, x1, .010); 
    # 天板(シンクの穴あき)
    sk = rect(-.835, -.535, 2.760, 3.060, .05); pol = rpoly([(-W, x0 - .012), (yf + .014, x0 - .012), (yf + .014, x1), (-W, x1)], [.002, .03, .002, .002], .015); ft = Fr((0, 0, zt), (0, 1, 0), (-1, 0, 0)); fl = lambda q: np.stack([q[:, 0], -q[:, 1]], -1); plate('kit_top', ft, fl(pol), 0, .022, 'marble', .002, fl(sk)); ring('kit_edge', Fr((0, 0, zt + .011), (0, 1, 0), (-1, 0, 0)), fl(pol), _in([(-.0125, -.003), (.0105, -.003), (.0105, .004), (-.0125, .004)], Fr((0, 0, zt), (0, 1, 0), (-1, 0, 0)), fl(pol)), 'woodt')
    # シンクと蛇口
    v = []; m = len(sk)
    for d, z in ((0, .0225), (.004, .010), (.012, -.06), (.035, -.115), (.07, -.125)): q = np.array(Polygon(sk).buffer(-d).exterior.coords)[:-1]; q = resample(q, .02, True); t = np.linspace(0, 1, m, endpoint=False); a = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([q, q[:1]]), axis=0), axis=1))]; a /= a[-1]; Q = np.vstack([q, q[:1]]); p = np.stack([np.interp(t, a, Q[:, i]) for i in (0, 1)], -1); k = np.argmin(np.hypot(*(p - V(-.835, 2.90)).T)); v.append(np.c_[np.roll(p, -k, 0)[:, ::-1], np.full(m, zt + z)])
    n = len(v); V_ = np.vstack(v); mk('sink', V_, [[r * m + i, r * m + (i + 1) % m, (r + 1) * m + (i + 1) % m, (r + 1) * m + i] for r in range(n - 1) for i in range(m)] + [list(range((n - 1) * m, n * m))], 'sinkw', sharp=60); cyl('drain', (2.91, -.685, zt - .124), (2.91, -.685, zt - .121), .022, 'chrome')
    cyl('faucet_b', (2.91, -.80, zt + .020), (2.91, -.80, zt + .055), .021, 'chrome', 28, .004); tube('faucet', [(2.91, -.80, zt + .045), (2.91, -.79, zt + .085), (2.91, -.74, zt + .098), (2.91, -.665, zt + .080)], .010, 'chrome', 14); wb('faucet_l', (2.900, -.835, zt + .062), (2.920, -.785, zt + .074), 'chrome', bev=.004)
    # シンクのふた(外して手前に置いた状態。指穴つき)
    fr = Fr((2.455, -.660, zt + .0225), unit(V(.985, .17, 0)), unit(V(-.17, .985, 0))); plate('sink_lid', fr, rect(-.150, .150, -.150, .150, .045), 0, .014, 'marble', .002); plate('sink_lid_e', fr, rect(-.151, .151, -.151, .151, .046), .003, .011, 'woodt', .001); a, b = fr(np.array([[.0, .095]] * 2), np.array([.0135, .0146])); cyl('sink_lid_h', a, b, .012, 'seam', 24, 0)
    # 扉・引き出し
    y = yf - .012
    for a, b, c, d, kx in ((2.262, 2.700, 1.375, 1.590, None), (2.262, 2.700, FZ + .07, 1.365, 'air'), (2.710, 2.905, FZ + .07, 1.590, 1), (2.911, 3.104, FZ + .07, 1.590, 0)):
        wb('kit_door', (a, y - .002, c), (b, y + .016, d), g=None if kx is None else 'v', bev=.003)
        if kx is None: knob(((a + b) / 2, y + .016, (c + d) / 2), (0, 1, 0))
        elif kx == 'air':
            wb('kit_vent', (a + .05, y + .014, 1.255), (b - .05, y + .019, 1.300), 'blackpl', bev=.002); [wb('kit_vs', (a + .06 + i * .0225, y + .018, 1.260), (a + .066 + i * .0225, y + .021, 1.295), 'greypl', bev=0) for i in range(15)]; wb('kit_pull', (a + .11, y + .016, 1.05), (b - .11, y + .042, 1.075), 'woodt', bev=.008)
        else: knob((b - .025 if kx else a + .025, y + .016, 1.50), (0, 1, 0))
    # 冷蔵庫(前向き)と木の手すり
    wb('fridge', (x0 - .022, -.880, FZ + .055), (x0 + .02, -.475, 1.340), 'blackpl', bev=.006); wb('fridge_d', (x0 - .034, -.865, FZ + .085), (x0 - .018, -.490, 1.245), 'fridge', bev=.004); wb('fridge_t', (x0 - .036, -.870, 1.255), (x0 - .018, -.485, 1.330), 'blackpl', bev=.004); wb('fridge_h', (x0 - .040, -.735, 1.272), (x0 - .030, -.615, 1.312), 'greypl', bev=.004)
    tube('handrail', [(x0 + .004, -.50, 1.545), (x0 - .035, -.505, 1.535), (x0 - .042, -.56, 1.520), (x0 - .042, -.80, 1.445), (x0 - .035, -.855, 1.430), (x0 + .004, -.862, 1.428)], .015, 'woodt', 16)
    # 吊戸棚: 電子レンジ + 収納
    z0, z1 = 2.150, 2.490; ym = -.555
    wb('ov_L_b', (2.235, -W - .01, z0), (3.115, ym, z0 + .022)); wb('ov_L_t', (2.235, -W - .01, z1), (3.115, ym, z1 + .025)); wb('ov_L_m', (2.655, -W - .01, z0), (2.677, ym, z1)); wb('ov_L_e', (3.095, -W - .01, z0), (3.115, ym + .0, z1)); wb('ov_L_back', (2.235, -W - .012, z0), (3.115, -W + .004, z1)); wb('ov_L_lip', (2.235, ym - .018, z0 - .060), (3.115, ym + .004, z0 + .006))
    wb('ov_L_door', (2.250, ym - .018, z0 + .012), (2.654, ym + .002, z1 + .008), bev=.003); knob((2.452, ym + .002, z0 + .045), (0, 1, 0))
    q = rpoly([(-W - .01, 1.86), (-W + .13, 1.86), (-W + .13, 2.05), (-.545, 2.09), (-.545, 2.45), (-.55, 2.55), (-W - .01, 2.52)], [0, .06, .10, .03, .03, .05, .05], .015); plate('ov_L_end', Fr((2.212, 0, 0), (0, 1, 0), (0, 0, 1)), q, 0, .024, 'wood', .006)['grain'] = 'v'
    mz0, mz1 = z0 + .025, z1 - .040; wb('mw_body', (2.690, -.875, mz0), (3.085, ym - .025, mz1), 'blackpl', bev=.006); wb('mw_door', (2.695, ym - .027, mz0 + .006), (2.975, ym - .012, mz1 - .006), 'blackgl', bev=.004); wb('mw_ctl', (2.980, ym - .027, mz0 + .006), (3.082, ym - .012, mz1 - .006), 'satin', bev=.004)
    tube('mw_handle', [(2.965, ym - .014, mz0 + .030), (2.962, ym + .022, mz0 + .055), (2.962, ym + .030, (mz0 + mz1) / 2), (2.962, ym + .022, mz1 - .055), (2.965, ym - .014, mz1 - .030)], .008, 'chrome', 12)
    for z in (mz0 + .075, mz0 + .175): cyl('mw_knob', (3.032, ym - .014, z), (3.032, ym + .012, z), .025, 'chrome', 28, .004)
    cyl('led_bar', (2.42, -.70, z0 - .012), (2.92, -.70, z0 - .012), .011, 'ledw', 16, .004)
    # キッチン横の仕切り
    q = rpoly([(-W - .01, FZ), (-.43, FZ), (-.43, 1.62), (-.50, 1.70), (-.50, 2.10), (-.56, 2.20), (-.56, 2.53), (-W - .01, 2.51)], [0, 0, .06, .1, .1, .1, .02, .08], .02); plate('part_L', Fr((3.118, 0, 0), (0, 1, 0), (0, 0, 1)), q, 0, .022, 'wall', .003)
    # スイッチパネル(ドアの上)
    f = Fr((0, -W, 0), (-1, 0, 0), (0, 0, 1)); plate('sw_panel', f, rect(-2.03, -1.74, 2.245, 2.325, .022), 0, .010, 'greypl', .003)
    for i in range(9): u = -2.010 + i * .030; plate('sw', f, rect(u, u + .022, 2.262, 2.308, .003), .008, .016, 'blackpl', .002); plate('sw_l', f, rect(u + .008, u + .014, 2.298, 2.302, .001), .016, .0168, 'led' if i in (1, 4) else 'white')

def beds():
    # リヤ2段ベッド
    y0, y1 = -W + .005, W - .005
    wb('bed_l_box', (3.150, y0, FZ), (3.895, y1, 1.085)); cushion('bed_l1', (3.150, y0, 1.085), (3.895, -.30, 1.190), 'fabric', .03, .006); cushion('bed_l2', (3.150, -.295, 1.085), (3.895, .30, 1.190), 'fabric', .03, .006); cushion('bed_l3', (3.150, .305, 1.085), (3.895, y1, 1.190), 'fabric', .03, .006)
    wb('bed_l_door', (3.138, -.38, .80), (3.152, .10, 1.045)); knob((3.138, -.14, .985), (-1, 0, 0)); wb('bed_l_lip', (3.128, -.42, 1.052), (3.152, .14, 1.080), 'woodt', bev=.005)
    wb('bed_u_board', (3.150, y0, 1.715), (3.895, y1, 1.733)); [cushion('bed_u', (3.150, a, 1.733), (3.895, b, 1.812), 'fabric', .03, .006) for a, b in ((y0, -.30), (-.295, .30), (.305, y1))]
    # 後ろの吊戸棚とエアコン
    z0, z1 = 2.270, 2.520; wb('ov_B_l', (3.640, .37, z0), (3.90, W, z1)); wb('ov_B_r', (3.640, -W, z0), (3.90, -.47, z1)); wb('ov_B_b', (3.640, -W, z0 - .030), (3.90, W, z0))
    for a, b, k in ((.385, .72, 1), (-.72, -.485, 0)): wb('ov_B_d', (3.624, a, z0 + .010), (3.642, b, z1 - .010), bev=.003); knob((3.624, a + .05 if k else b - .05, z0 + .045), (-1, 0, 0))
    q = rpoly([(0, 0), (.225, 0), (.225, .235), (.02, .235), (-.0, .19), (-.004, .06)], [.02, .002, .002, .035, .05, .02], .008); fr = Fr((3.655, 0, z0 + .004), (1, 0, 0), (0, 0, 1)); o = plate('ac', fr, q, -.36, .46, 'white', .006); o.name = 'aircon'
    wb('ac_vent', (3.645, -.40, z0 + .012), (3.668, .30, z0 + .048), 'blackpl', bev=.003); [wb('ac_fin', (3.641, -.385 + i * .0345, z0 + .014), (3.650, -.380 + i * .0345, z0 + .046), 'greypl', bev=0) for i in range(20)]; wb('ac_flap', (3.640, -.41, z0 + .046), (3.660, .31, z0 + .055), 'white', bev=.003); cyl('ac_disp', (3.6485, -.27, z0 + .150), (3.651, -.27, z0 + .150), .020, 'blackgl', 28); wb('ac_led', (3.6475, -.280, z0 + .145), (3.650, -.262, z0 + .155), 'display', bev=0)
    for y, z in ((-W + .03, 1.99), (-W + .03, 1.47)): wb('bed_lamp', (3.30, y - .035, z - .05), (3.36, y, z + .05), 'led', bev=.012)
    # バンクベッド(引き出し式。手前に畳んだ状態)
    [cushion('bunk', (a, -.76, 1.900), (b, .76, 1.985), 'fabric', .03, .006) for a, b in ((.66, .955), (.96, 1.25))]; cushion('bunk_n', (.42, -.58, 1.900), (.655, .58, 1.985), 'fabric', .03, .006)
    cushion('bunk_front', (1.262, -.80, 1.885), (1.330, .80, 2.105), 'fabric', .02, .004); wb('bunk_beam', (1.245, -.86, 1.862), (1.330, .86, 1.888)); 
    for s in (-1, 1): wb('bunk_clip', (1.328, s * .72 - .025, 2.055), (1.337, s * .72 + .025, 2.090), 'chrome', bev=.002); wb('lamp_b', (1.42, s * (W - .012) - .022, 2.17), (1.485, s * (W - .012) + .022, 2.31), 'led', bev=.015); wb('lamp_bb', (1.410, s * (W + .004) - .016, 2.155), (1.495, s * (W + .004) + .016, 2.325), 'white', bev=.012)

def ceiling():
    x0 = 2.02; zt = 2.612; zb = 2.572
    q = rpoly([(1.60, -.44), (2.48, -.44), (2.48, .44), (1.60, .44)], .06, .02); h = rect(x0 - .20, x0 + .20, -.20, .20, .03); plate('ceil_panel', Fr((0, 0, zb), (1, 0, 0), (0, 1, 0)), q, 0, .020, 'wood', .005, h)
    fan = Fr((x0, 0, zb), (1, 0, 0), (0, -1, 0)); a = rect(-.245, .245, -.245, .245, .05); b = rect(-.185, .185, -.185, .185, .03); plate('fan_trim', fan, a, -.01, .020, 'white', .008, b); m = len(b); mk('fan_well', np.vstack([fan(b, 0 * b[:, 0] + .01), fan(b * .96, 0 * b[:, 0] - .055)]), [[i, (i + 1) % m, m + (i + 1) % m, m + i] for i in range(m)], 'white')
    plate('fan_top', fan, rect(-.19, .19, -.19, .19, .02), -.062, -.056, 'acrylin'); cyl('fan_motor', (x0, 0, zb + .02), (x0, 0, zb + .055), .045, 'blackpl', 32, .008)
    for i in range(8): t = i * np.pi / 4; c, s = np.cos(t), np.sin(t); r = np.array([(.04, -.016), (.158, -.038), (.165, .012), (.04, .018)]); P = np.array([[x0 + c * u - s * w, s * u + c * w, zb + .035 + w * .35] for u, w in r]); mk('fan_blade', np.vstack([P, P + [0, 0, .003]]), [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], 'greypl', smooth=False)
    for r in (.06, .10, .14, .172): sweep('fan_grid', V(x0, 0, zb + .004) + np.c_[circ(r, 48), np.zeros(48)], circ(.0018, 6), 'white', closed=True)
    for x, y in ((1.69, -.33), (1.69, .33), (2.38, -.33), (2.38, .33)): led((x, y, zb + .001))
    for s in (-1, 1): wb('ceil_beam', (1.345, s * .46 - .03, 2.505), (1.64, s * .46 + .03, 2.560), 'wood', bev=.006, rot=(0, -.06, 0))
    wb('ceil_cross', (3.060, -.56, 2.500), (3.140, .32, 2.560), 'wood', bev=.006)

def curtains():
    def cur(n, x0, x1, y, z0, z1, waves=5, axis='x', tie=.45):
        nz, nx = 26, 60; V_ = []
        for i in range(nz):
            v = i / (nz - 1); z = z1 + (z0 - z1) * v; pinch = 1 - .42 * np.exp(-((v - tie) / .16) ** 2)
            for j in range(nx):
                u = j / (nx - 1); w = (u - .5) * pinch + .5; a = x0 + (x1 - x0) * w; b = y + (.016 * pinch + .004 * v) * np.sin(u * waves * 2 * np.pi + .4 * np.sin(v * 3)) + .004 * np.sin(u * 23 + v * 4); V_.append((a, b, z) if axis == 'x' else (b, a, z))
        mk('curtain_' + n, V_, [[i * nx + j, i * nx + j + 1, (i + 1) * nx + j + 1, (i + 1) * nx + j] for i in range(nz - 1) for j in range(nx - 1)], 'curtain'); 
        c = (x0 + x1) / 2; w = abs(x1 - x0) * .32; z = z1 + (z0 - z1) * tie; o = (lambda a, b: (a, b, z)) if axis == 'x' else (lambda a, b: (b, a, z)); sweep('ctie_' + n, [o(c + w * np.cos(t), y + .026 * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 28)[:-1]], [(-.014, -.002), (.014, -.002), (.014, .002), (-.014, .002)], 'curtain', closed=True)
    y = W - .040
    for n, a, b, s, z0, z1 in (('R1', 2.215, 2.335, 1, 1.565, 2.10), ('R2', 2.975, 3.050, 1, 1.565, 2.10), ('L1', 2.245, 2.350, -1, 1.625, 2.10), ('L2', 2.990, 3.100, -1, 1.625, 2.10)): cur(n, a, b, s * y, z0, z1)
    cur('B1', -.80, -.66, 3.845, 1.83, 2.235, 4, 'y'); cur('P', .20, .36, 3.105, 2.05, 2.50, 5, 'y', .9)
    for s, a, b, z in ((1, 2.21, 3.055, 2.105), (-1, 2.24, 3.11, 2.105)): cyl('crail', (a, s * y, z), (b, s * y, z), .005, 'white', 10)

def cabin():
    """運転席まわり"""
    d = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'curves.npz')); m = lambda P: P * [1, -1, 1]
    IC = CAB.offset(-.030); IW = WIND_S.offset(-.022)
    for sg, f, s in (('L', lambda a: a, 1), ('R', m, -1)):
        panel('dtrim_' + sg, IC, [IC.snap(f(d['DOOR'])), IC.snap(f(d['WIN']))], Planar((0, s, 0)), 'trimg', h=.05, gap=.03, edge=False, back=True); w = f(d['WIN']); a = CAB.offset(-.008).snap(w); b = IC.snap(w); k = len(w); mk('dreveal_' + sg, np.vstack([a, b]), [[i, (i + 1) % k, k + (i + 1) % k, k + i] for i in range(k)], 'dash', smooth=False)
        panel('ptrim_' + sg, IW, [IW.snap(f(d['PIL']))], Planar((.55, .50 * s, -.67)), 'trimg', h=.05, gap=0, edge=False, back=True)
        yb = .765 * s * -1; wb('armrest_' + sg, (.62, yb - .035, 1.02), (1.02, yb + .035, 1.075), 'dash', bev=.018); wb('dpocket_' + sg, (.45, yb - .02, .50), (1.08, yb + .03, .68), 'dash', bev=.015); wb('dgrip_' + sg, (.55, yb - .032, 1.075), (.60, yb + .03, 1.20), 'dash', bev=.012)
        tube('agrip_' + sg, [(.44, -s * .635, 1.50), (.455, -s * .600, 1.53), (.54, -s * .590, 1.63), (.575, -s * .620, 1.665)], .013, 'dashl', 12)
    for s in (-1, 1): wb('kick', (-.18, s * .755 - .01, .47), (.60, s * .755 + .01, 1.02), 'dash', bev=0); wb('sill', (.25, s * .735 - .035, .47), (1.21, s * .735 + .035, .56), 'dash', bev=.01)
    wb('cab_floor', (-.25, -.79, .50), (1.215, .79, .52), 'carpet', bev=0); wb('cab_tunnel', (.30, -.19, .50), (1.215, .19, .80), 'carpet', bev=.03); wb('seat_base', (.55, -.76, .50), (1.215, .76, .80), 'carpet', bev=.02); wb('firewall', (-.20, -.74, .50), (-.18, .74, 1.02), 'dash', bev=0); wb('cab_back', (1.195, -.78, .50), (1.215, .78, .82), 'dash', bev=0)
    # シート
    for y in (-.40, .40):
        cushion('cs', (.50, y - .235, .80), (1.02, y + .235, .945), 'seat', .05, .020, rot=(0, .10 * -1, 0)); [cushion('cs_b', (.52, y + k * .245 - .035, .815), (1.00, y + k * .245 + .035, .965), 'seat', .03, .004) for k in (-1, 1)]
        cushion('cb', (.985, y - .215, .90), (1.105, y + .215, 1.50), 'seat', .05, .018, rot=(0, .16, 0)); [cushion('cb_b', (.965, y + k * .222 - .035, .93), (1.085, y + k * .222 + .035, 1.40), 'seat', .03, .004, rot=(0, .16, 0)) for k in (-1, 1)]; cushion('ch', (1.075, y - .120, 1.485), (1.165, y + .120, 1.690), 'seat', .04, .010, rot=(0, .12, 0))
    # ダッシュボード: 断面を横に押し出す
    prof = np.array([(-.13, 1.120), (-.06, 1.150), (.08, 1.168), (.165, 1.160), (.200, 1.125), (.205, 1.07), (.180, 1.03), (.160, .985), (.175, .95), (.215, .925), (.215, .80), (.180, .74), (.05, .72), (-.17, .72), (-.17, 1.06)]); prof = rpoly(prof, .02, .02)
    ys = np.linspace(-.775, .775, 60); n = len(prof); V_ = []
    for y in ys: k = 1 - .30 * sstep(.60, .78, abs(y)); V_.append(np.stack([-.17 + (prof[:, 0] + .17) * k + .10 * y * y * .6, 0 * prof[:, 0] + y, prof[:, 1] - .015 * sstep(.45, .78, abs(y))], -1))
    mk('dash', np.vstack(V_), [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(59) for j in range(n)] + [list(range(n)), list(range(59 * n, 60 * n))[::-1]], 'dash', sharp=50); o = bpy.data.objects['dash']; bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.set_sharp_from_angle(angle=.8)
    fd = lambda x, z, t=0: Fr((x, 0, z), (0, 1, 0), V(-np.sin(t), 0, np.cos(t)))      # 室内側(後ろ)を向く面: u=右(y+)
    c = fd(.232, 1.0, .18); q = rpoly([(-.232, -.09), (-.150, -.27), (.150, -.27), (.232, -.09), (.224, .17), (-.224, .17)], [.06, .05, .05, .06, .03, .03], .012); plate('cstack', c, q, -.10, .012, 'dashl', .012, seg=4)
    plate('c_audio', c, rect(-.115, .115, .035, .135, .008), .010, .016, 'blackpl', .003); plate('c_audio2', c, rect(-.100, .100, .050, .120, .006), .015, .018, 'dash', .002)
    for k in (-1, 1): plate('c_vent', c, rect(k * .165 - .032, k * .165 + .032, .020, .150, .010), .008, .018, 'blackpl', .004); [plate('c_vf', c, rect(k * .165 - .026 + i * .0088, k * .165 - .0235 + i * .0088, .028, .142, .001), .016, .022, 'greypl', 0) for i in range(7)]
    for u, v, r in ((-.125, -.085, .034), (-.040, -.085, .030), (-.075, -.165, .030)): p, q_ = c(np.array([[u, v]] * 2), np.array([.010, .014])); cyl('knb_r', p, q_, r + .010, 'blackpl', 32, .002); p, q_ = c(np.array([[u, v]] * 2), np.array([.012, .036])); cyl('knb', p, q_, r * .62, 'dash', 28, .004); plate('knb_m', c, rect(u - .0015, u + .0015, v + .002, v + r * .55, .0005), .036, .037, 'white')
    plate('hazard', c, rect(.055, .090, -.002, .018, .003), .011, .016, 'redbtn', .002); plate('sw_c', c, rect(-.02, .045, -.002, .018, .003), .011, .015, 'blackpl', .002); plate('sw_ac', c, rect(-.125, -.02, -.035, -.012, .004), .011, .015, 'blackpl', .002)
    plate('shift_b', c, rect(.045, .130, -.190, -.030, .010), .010, .016, 'blackpl', .003); a, b = c(np.array([[.085, -.07], [.075, .02]]), np.array([.01, .085])); cyl('shift_s', a, b, .010, 'blackpl', 16); wb('shift_k', b - [.030, .038, .024], b + [.030, .038, .024], 'dashl', bev=.016)
    for i, ch in enumerate('PRND2L'): p = c(np.array([.119, -.052 - i * .0205]), .0163); o = text('shift_t', ch, .015, 'white', p, (np.pi / 2, 0, np.pi / 2), .0004); o.rotation_euler = (np.pi / 2 - .18, 0, np.pi / 2)
    # メーター, ステアリング, ナビ, グローブボックス, ドリンクホルダー
    f = fd(.150, 1.150, .30); o = plate('meter_hood', f, rpoly([(.215, -.085), (.565, -.085), (.565, .02), (.50, .075), (.28, .075), (.215, .02)], [.02, .02, .06, .06, .06, .06], .01), -.10, .030, 'dash', .015, seg=4); g = f(np.array([(.245, -.070), (.535, -.070), (.535, .055), (.245, .055)]), np.full(4, .0312)); mk('gauge', g, [[0, 1, 2, 3]], 'gauge', smooth=False, uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
    sc = V(.430, .385, 1.115); ax = unit(V(.78, 0, .62)); e1 = V(0, 1, 0); e2 = np.cross(ax, e1); e2 = e2 if e2[2] > 0 else -e2; t = np.linspace(0, 2 * np.pi, 97)[:-1]; R = .180; P = sc + R * (np.cos(t)[:, None] * e1 + np.sin(t)[:, None] * e2); sweep('steer', P, circ(.0145, 16, 1, 1.05), 'dash', up=ax, closed=True)
    hub = Fr(sc - ax * .030, e1, e2); q = rpoly([(-.112, -.030), (-.070, -.084), (.070, -.084), (.112, -.030), (.104, .030), (.052, .060), (-.052, .060), (-.104, .030)], .03, .01); s_ = 1 if hub.w @ ax > 0 else -1; plate('steer_hub', hub, q, -.012 * s_, .032 * s_, 'dashl', .012, seg=5)
    for a, b in (((-.085, .0), (-.176, .018)), ((.085, .0), (.176, .018)), ((-.045, -.070), (-.085, -.158)), ((.045, -.070), (.085, -.158))): p = hub(np.array(a), .012 * s_); q_ = hub(np.array(b), .028 * s_); sweep('spoke', np.linspace(p, q_, 6), [(-.007, -.023), (.005, -.023), (.008, -.015), (.008, .015), (.005, .023), (-.007, .023)], 'dash', up=ax)
    sweep('steer_badge', sc + ax * .004 + .024 * (np.cos(t[::4])[:, None] * e1 + np.sin(t[::4])[:, None] * e2 * .82), circ(.0022, 8), 'chrome', up=ax, closed=True); [sweep('steer_w', np.array([sc + ax * .005 + e1 * k * u + e2 * v for u, v in ((.0, -.010), (.007, -.006), (.014, .005), (.0235, .008))]), [(.0015, -.003), (.0015, .003), (-.002, .003), (-.002, -.003)], 'chrome', up=ax) for k in (-1, 1)]
    cyl('column', sc - ax * .035, sc - ax * .24, .045, 'dash', 28, .008); wb('stalk1', (.33, .22, 1.075), (.35, .335, 1.095), 'blackpl', bev=.008); wb('stalk2', (.33, .435, 1.075), (.35, .55, 1.095), 'blackpl', bev=.008)
    nv = fd(.125, 1.262, .20); plate('navi', nv, rect(-.112, .098, -.058, .062, .008), -.018, .010, 'blackpl', .005); g = nv(np.array([(-.100, -.046), (.074, -.046), (.074, .052), (-.100, .052)]), np.full(4, .0108)); mk('navi_scr', g, [[0, 1, 2, 3]], 'screen', smooth=False, uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); wb('navi_f', (.07, -.04, 1.160), (.14, .03, 1.205), 'blackpl', bev=.005)
    gl = fd(.217, .862, .0); plate('glove', gl, rect(-.72, -.25, -.052, .058, .015), -.01, .006, 'dashl', .004); plate('glove_h', gl, rect(-.52, -.44, .012, .038, .006), .005, .012, 'blackpl', .003)
    for y in (-.70, .70): v = fd(.168, 1.085, .05); plate('s_vent', v, rect(y - .045, y + .045, -.036, .036, .008), -.03, .006, 'blackpl', .004); [plate('s_vf', v, rect(y - .038, y + .038, -.028 + i * .011, -.025 + i * .011, .001), .004, .009, 'greypl', 0) for i in range(6)]; lathe('cup', [(.034, -.03), (.036, .03), (.046, .034), (.047, .026), (.040, -.045), (0, -.045)], 'dashl', 'z', (.225, y, 1.005), 40)
    # ルームミラー(ドラレコ一体), サンバイザー, センターブレーキ
    wb('rmirror', (.470, -.150, 1.600), (.500, .130, 1.670), 'blackpl', bev=.012); wb('rmirror_g', (.4995, -.142, 1.608), (.5015, .122, 1.662), 'mirror', bev=.001); cyl('rm_stem', (.475, -.01, 1.66), (.455, -.01, 1.715), .010, 'blackpl', 14)
    for y in (-.38, .38): wb('visor', (.535, y - .19, 1.735), (.700, y + .19, 1.752), 'dashl', bev=.008, rot=(0, -.10, 0))
    wb('pbrake', (.70, -.028, .80), (.95, .010, .835), 'blackpl', bev=.012, rot=(0, -.25, 0)); wb('eyecam', (.40, -.06, 1.690), (.52, .05, 1.725), 'blackpl', bev=.008, rot=(0, -.6, 0))
