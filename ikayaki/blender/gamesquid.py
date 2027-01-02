"""ゲームの鉄板にのせる, いか3種類(姿焼・ゲソ・てり焼)を1本ずつ。生の形と焼けた形を同じ点の並びで作り, 画面の側で混ぜる
原点は胴のまん中の下, +Y が串の持ち手(焼き手の側)。色は 生・白く火が通った・食べごろ・焦げ の4つ"""
import sys
from food import *
NC, NA = 10, 30                                                   # 切れ目の数, 胴まわりの点の数
LEN = (.168, .150); Y0 = -.105                                    # 胴の長さ(生, 焼けた)
ROWS = np.r_[(np.arange(NC)[:, None]+np.array([0, .16, .42, .70, .90, .985])).ravel()/NC, 1.]
def prof(t): return np.interp(t, [0, .04, .12, .28, .5, .75, .92, 1], [.10, .34, .60, .86, 1., 1., .94, .84])
def mantle(k):
    """胴。k=0: なめらかな生の胴, 1: 切れ目が開いて, うろこのように反った胴"""
    t, a = np.meshgrid(ROWS, np.linspace(0, 2*np.pi, NA, endpoint=False), indexing='ij'); s = (t*NC) % 1.; s = np.where(t >= 1, .99, s); saw = np.clip(s/.90, 0, 1)**1.25*np.where(s > .95, .12, 1.); w = prof(t); W, Hh = (.0330, .0125) if k == 0 else (.0325, .0150); x, z = np.cos(a), np.sin(a); z_ = np.sign(z)*np.abs(z)**.82; r = 1+(k*(.19*saw-.03)+(1-k)*.012*(s > .95)*-1); y = Y0+LEN[k]*t+(LEN[0]-LEN[1])*.45*k+k*(.0045*saw*(1-np.abs(x)**3*.4)); P = np.stack([x*W*w*r, y, z_*Hh*w*(r if k == 0 else 1+1.55*(.19*saw-.03))+Hh+.001], -1)
    n = nz(P, 70, 3, 5); d = np.stack([x, 0*x, z_], -1); P = P+d*(n*(.0006+.0011*k))[..., None]; 
    if k: P[..., 0] += .0035*np.sin(t*5.2+.6); P[..., 2] += .0030*np.abs(t-.5)**1.5
    P[..., 2] = np.maximum(P[..., 2], .0004); return P, s, t, z_, n
def fins(k):
    """ヒレ: 先の方に付く, 丸みのある三角の厚い身"""
    o = []
    for sg in (1, -1):
        u, j = np.meshgrid(np.linspace(-1, 1, 11), np.arange(len(PV))); v, q = PV[j, 0], PV[j, 1]; c = np.clip(v, 0, 1); ln = .044*(1-c**1.5*.80); X = sg*(.010+.044*v*(1-.06*k)*(1-.12*u*u)); Y = Y0+.040+u*ln-.010*c+.012*k*c*.4; Z = .0135+q*(.0026+.0012*k)*(1-np.abs(u)**5*.8)*(1-.35*c)+k*(.0095*c**2*np.cos(u*1.9+.5*sg)+.0016*np.sin(u*9+c*4)); o.append(np.stack([X, Y, Z], -1))
    return o
def legs(k, seed=8):
    """足10本: 生はだらりと伸び, 焼けると丸まる"""
    r = np.random.RandomState(seed); o = []; yb = Y0+LEN[k]+(LEN[0]-LEN[1])*.45*k+.014
    for i in range(10):
        q = (i-4.5)/4.5; L = (.072+.010*r.rand()+(.016 if i in (1, 8) else 0))*(1-.16*k); a = q*.62+r.uniform(-.08, .08); cu = r.uniform(.55, 1.)*(1 if r.rand() < .5+.35*np.sign(q) else -1); rz = r.uniform(.2, 1.); p = [np.array([q*.0165, yb-.012, .012+.004*((i % 3)-1)])]; n = 15
        for m in range(n-1):
            t = m/(n-1); b = a+(.25*math.sin(t*4+i)*(1-k)+cu*(3.6 if k else .5)*t**1.8); d = np.array([math.sin(b), math.cos(b), (.10*k*rz*(1-t)*1.6-.06*(1-k)-.05)]); p.append(p[-1]+nrm(d)*L/(n-1))
        p = np.array(p); rr = (.0047+.0008*k)*(1-.78*np.linspace(0, 1, n)**.85); p[:, 2] = np.maximum(p[:, 2], rr*.95); o.append((p, rr))
    return o
K = {k: np.array(lin(v)) for k, v in dict(raw='#d9c6bd', raw2='#b98f8c', spot='#7d4a4c', milk='#f1e6d6', milk2='#dcb9a2', gold='#cf8430', amber='#934715', edge='#4b1b09', flesh='#efc27c', black='#120a08', coal='#2b211d', ash='#4a423d', plum='#8a5158', plum2='#64343f', wine='#7a2f22', wine2='#4d1a14', disc='#e9d9c6', discok='#e2a850', white='#eee6df', pearl='#d8c8c0', tare='#9a4512', tare2='#5f2108').items()}
SKIN = ('raw', 'raw2', 'milk', 'milk2', 'gold', 'amber', 'flesh'); GESO = ('plum', 'plum2', 'milk2', 'plum', 'wine', 'wine2', 'discok'); TERI = ('white', 'pearl', 'milk', 'milk2', 'tare', 'tare2', 'flesh')
def colors(P, edge, cut, seed, pal=SKIN, spot=1.):
    """edge: 反った縁(早く焦げる), cut: 切れ目の中の身。→ 生・白く火が通った・食べごろ・焦げ の色と, 焼けむら"""
    a, a2, m, m2, g, g2, fl = (K[k] for k in pal); n, n2, n3 = nz(P, 45, 3, seed), nz(P, 170, 2, seed+1), nz(P, 22, 2, seed+2); raw = mix(a, a2, np.clip(.25+n*1.1+edge*.2, 0, .8)); raw = mix(raw, K['spot'], np.clip((n2-.16)*5, 0, .62)*(1-cut)*spot); milk = mix(m, m2, np.clip(.30+n*1.2, 0, .9)); milk = mix(milk, K['spot'], np.clip((n2-.24)*4, 0, .30)*(1-cut)*spot)
    ok = mix(g, g2, np.clip(.38+n*1.5+n3*.8, 0, 1)); ok = mix(ok, fl, np.clip(cut*.95+n*.2, 0, 1)); ok = mix(ok, K['edge'], np.clip(edge*1.05+n*.9-.16, 0, .92)); bl = mix(K['black'], K['coal'], np.clip(.35+n*1.6, 0, 1)); bl = mix(bl, K['ash'], np.clip((n2+n-.20)*2.5, 0, .7)); return [raw, milk, ok, bl], np.clip(n*.9+n3*.7, -.5, .5)
class Two:
    """生と焼けた形を, 同じ点の並びでためていく"""
    def __init__(s): s.S, s.F, s.C, s.U, s.T, s.b = [[], []], [], [[], [], [], []], [], [], 0
    def put(s, P0, P1, f, cols, th): s.S[0].append(P0); s.S[1].append(P1); s.F.extend(tuple(int(i)+s.b for i in q) for q in f); [s.C[i].append(np.broadcast_to(c, P0.shape)) for i, c in enumerate(cols)]; s.U.append(P0[:, :2]*6+P0[:, 2:]*3); s.T.append(np.broadcast_to(th, (len(P0),))); s.b += len(P0)
    def done(s, n):
        V0, V1 = np.concatenate(s.S[0]), np.concatenate(s.S[1]); cols = [np.clip(np.concatenate(c), 0, 1) for c in s.C]; U = np.concatenate(s.U); o = obj(f'game_squid{n}', V0, s.F, mfood(), U, col=cols[2], c='food'); return o, obj(f'game_squid{n}_1', V1, s.F, mfood(), U, col=cols[2], c='food'), cols, np.concatenate(s.T)
def sugata_g(G):
    """姿焼: 切れ目の入った胴, ヒレ, 足"""
    P0, s, t, z, n = mantle(0); P1 = mantle(1)[0]; edge = np.clip((s-.70)/.25, 0, 1)*(s < .97); cut = np.clip((.16-s)/.16, 0, 1)*(t > .02); co, th = colors(P0, edge, cut, 11); f = [(i*NA+j, i*NA+(j+1) % NA, (i+1)*NA+(j+1) % NA, (i+1)*NA+j) for i in range(len(ROWS)-1) for j in range(NA)]; R_ = lambda X: X.reshape(-1, 3); G.put(R_(P0), R_(P1), [q[::-1] for q in f], [R_(c) for c in co], th.ravel())
    for i in (0, -1): c0, c1 = P0[i].mean(0), P1[i].mean(0); c0[2] = P0[i][:, 2].mean(); ring = [(NA, j, (j+1) % NA) if i == 0 else (NA, (j+1) % NA, j) for j in range(NA)]; G.put(np.r_[P0[i], c0[None]], np.r_[P1[i], c1[None]], ring, [np.r_[c[i], c[i].mean(0)[None]] for c in co], 0.)      # 先と口をふさぐ
    for g, (A0, A1) in enumerate(zip(fins(0), fins(1))): v = PV[np.arange(len(PV)), 0][:, None]+0*A0[..., 0]; co, th = colors(A0, np.clip((v-.72)*3.5, 0, 1), 0*v, 31+g); fq = [tuple(x) for x in gridf(11, len(PV))]; N = np.cross(A0[0, 1]-A0[0, 0], A0[1, 0]-A0[0, 0]); fq = fq if (N[2] > 0) == (gridf(11, 2)[0][1] == 1) else [x[::-1] for x in fq]; G.put(R_(A0), R_(A1), fq, [R_(c) for c in co], th.ravel())
    for i, ((p0, r0), (p1, r1)) in enumerate(zip(legs(0), legs(1))): V0, f, _ = tubeg(p0, r0, 7); V1, _, _ = tubeg(p1, r1, 7); q = np.repeat(np.linspace(0, 1, len(p0)), 7); q = np.r_[q, np.full(len(V0)-len(q), .5)]; co, th = colors(V0, np.clip((q-.55)*1.6, 0, 1), 0*q, 60+i); co[0] = mix(co[0], K['raw2'], np.full(len(V0), .5)); co[2] = mix(co[2], K['amber'], np.full(len(V0), .45)); G.put(V0, V1, f, co, th)
def geso_g(G, seed=5):
    """ゲソ: 紫の皮と吸盤のある足を, 横向きに重ねて刺したもの。焼けると丸まって縮む"""
    r = np.random.RandomState(seed); n = 11; M = 13; u = np.linspace(-1, 1, M)
    for i in range(n):
        y = Y0+.010+(i+.5)/n*.158; L = r.uniform(.066, .086); a = r.uniform(-.38, .38); ph = r.uniform(0, 6.28); big = r.uniform(.85, 1.15); up = [r.uniform(.6, 1.5), r.uniform(.6, 1.5)]; lay = .0045*(i % 2); sgn = r.choice([-1, 1])
        def path(k): w = L*(1-.16*k)/2; x = u*w*np.cos(a*u*.6)*(1-.10*k*u**4); e = np.abs(u)**2.2; z = .0095+lay+k*(.0165*e*np.where(u > 0, up[0], up[1])*(1-.35*e))-(1-k)*.0035*e; yy = y+(Y0+.09-y)*.06*k+np.sin(a)*u*w*.9+sgn*k*.010*np.sign(u)*e+.0022*np.sin(u*5+ph); return np.stack([x, yy, z], 1)
        prof_ = np.interp(u*sgn, [-1, -.9, -.5, .1, .7, .95, 1], [.45, .86, 1, 1, .78, .50, .22])*big; p0, p1 = path(0), path(1); r0, r1 = .0086*prof_, .0082*prof_*(1+.10*np.sin(u*17+ph)); V0, f, _ = tubeg(p0, r0, 9); V1, _, _ = tubeg(p1, r1, 9); m0, m1 = (np.pad(np.repeat(p, 9, 0), ((0, len(V0)-9*M), (0, 0)), 'edge') for p in (p0, p1)); V1 = m1+(V1-m1)*(1+.45*nz(V0, 110, 2, seed+i))[:, None]; V0[:, 2] = np.maximum(V0[:, 2], .0004); V1[:, 2] = np.maximum(V1[:, 2], .0004)
        q = np.abs(np.r_[np.repeat(u, 9), np.full(len(V0)-9*M, 1.)]); co, th = colors(V0, np.clip((q-.72)*1.9, 0, .85), np.clip((q-.93)*14, 0, .8), 100+i, GESO, .4); G.put(V0, V1, f, co, th)
        for c in range(1, M-1):                                  # 吸盤: 2列
            for sd in (-1, 1):
                if r.rand() < .12: continue
                t0, t1 = (nrm(p[c+1]-p[c-1]) for p in (p0, p1)); rs = .0031*prof_[c]*r.uniform(.85, 1.2); W = []
                for p, t, rr in ((p0, t0, r0), (p1, t1, r1)): nn = nrm(np.cross(np.cross(t, [0, 0, 1.]), t)); bb = np.cross(t, nn); d = nrm(nn*.80+bb*sd*.62); e1 = nrm(np.cross(d, t)); e2 = np.cross(d, e1); o = p[c]+t*.0016*sd+d*rr[c]*.93; A = np.arange(6)*np.pi/3; ring = o+np.outer(np.cos(A), e1)*rs+np.outer(np.sin(A), e2)*rs; W.append(np.r_[ring, ring*.72+(o+d*rs*.75)*.28, [o+d*rs*.28]])
                S0, S1 = W; f2 = [(j, (j+1) % 6, (j+1) % 6+6, j+6) for j in range(6)]+[(j+6, (j+1) % 6+6, 12) for j in range(6)]; f2 = f2 if np.cross(S0[1]-S0[0], S0[7]-S0[0])@nrm(S0[6]-p0[c]) > 0 else [x[::-1] for x in f2]; co, th = colors(S0, 0*S0[:, 0], 0*S0[:, 0], 200+i*20+c, ('disc', 'raw', 'milk', 'disc', 'discok', 'gold', 'flesh'), 0); co = [x*np.r_[np.ones(12), .55][:, None] for x in co]; G.put(S0, S1, f2, co, th)
def teri_g(G, seed=9):
    """生いかのてり焼: 胴の切り身5枚。焼けると反って, 格子の切れ目が開き, たれの色になる"""
    r = np.random.RandomState(seed); n, M, A = 5, 23, 22; u = np.linspace(-1, 1, M); an = np.linspace(0, 2*np.pi, A, endpoint=False); cs, sn = np.cos(an), np.sin(an); sq = lambda v, p: np.sign(v)*np.abs(v)**p
    for i in range(n):
        y = Y0+.018+i*.0335; w0 = r.uniform(.0340, .0385); ti = r.uniform(-.07, .07); wv = r.uniform(.6, 1.3, 2); ph = r.uniform(0, 6.28)
        def shape(k): w = w0*(1-.13*k); hy = .0158*(1-.10*k); hz = .0052+.0016*k; X = np.broadcast_to((u*w)[:, None], (M, A)).copy(); rim = (1-np.abs(u)**7*.72)[:, None]; Yy = sq(cs, .42)[None]*hy*rim*(1+.06*np.sin(u*4+ph))[:, None]; Zz = sq(sn, .75)[None]*hz*rim; e = (np.abs(u)**2)[:, None]; v = Yy/hy; B = .0066+k*(.0120*e*np.where(u > 0, wv[0], wv[1])[:, None]*(1-.25*e)+.0026*np.sin(u*6+ph)[:, None]+.0022*v**2); top = (sn > .15)[None]*1.; g1, g2 = (np.abs(((X*1.0+s_*Yy*1.0)/.0118+.5*i) % 1.-.5) for s_ in (1, -1)); cut = np.maximum(np.clip((g1-.38)/.10, 0, 1), np.clip((g2-.38)/.10, 0, 1))*top*(np.abs(v) < .93); return np.stack([X+ti*Yy, y+Yy-ti*X, B+Zz-cut*(.0006+.0024*k)], -1), cut, v
        P0, cut, v = shape(0); P1 = shape(1)[0]; nn = nz(P0, 60, 3, seed+i); P1[..., 2] += nn*.0016; P0[..., 2] = np.maximum(P0[..., 2], .0004); P1[..., 2] = np.maximum(P1[..., 2], .0004); edge = np.clip((np.maximum(np.abs(u)[:, None]*.98, np.abs(v)*.93)-.84)*5.5, 0, .9)*(1-cut); co, th = colors(P0, edge, cut*.75, 300+i, TERI, .25); f = [(a*A+b, a*A+(b+1) % A, (a+1)*A+(b+1) % A, (a+1)*A+b) for a in range(M-1) for b in range(A)]; N = np.cross(P0[1, 0]-P0[0, 0], P0[0, 1]-P0[0, 0]); R_ = lambda X: X.reshape(-1, 3); f = [x[::-1] for x in f]; G.put(R_(P0), R_(P1), f, [R_(c) for c in co], th.ravel())
        for e in (0, -1): ring = [(A, j, (j+1) % A) if e == 0 else (A, (j+1) % A, j) for j in range(A)]; ring = [x[::-1] for x in ring]; G.put(np.r_[P0[e], P0[e].mean(0)[None]], np.r_[P1[e], P1[e].mean(0)[None]], ring, [np.r_[c[e], c[e].mean(0)[None]] for c in co], 0.)
KIND = [sugata_g, geso_g, teri_g]                                  # 並びは src/rules.js の KINDS と同じ
def build_game(k=0): G = Two(); KIND[k](G); return G.done(k)
def build_stick(): V, f, U_ = tubeg(np.array([[0, Y0+.006, .0080], [0, -.02, .0080], [0, .045, .0100], [0, .11, .0165], [0, .225, .030]]), .0021, 7); return obj('game_stick', V, f, mstick(), U_, c='food')
if __name__ == '__main__':                                          # 確認: 3種類を, 焼け具合を変えて並べて描く
    import light; reset(); CUR[0] = 'food'; out = sys.argv[-1]; sh = lambda x, a, b: np.clip((x-a)/(b-a), 0, 1)**2*(3-2*np.clip((x-a)/(b-a), 0, 1)); st = build_stick(); SV, SF = verts(st).copy(), [tuple(p.vertices) for p in st.data.polygons]; st.hide_render = True; box('pan', -.5, -.65, -.02, .5, .25, 0, mat('iron', '#15120f', rough=.35, metal=0))
    for r in range(3):
        o, o1, cols, th = build_game(r); V0, V1 = verts(o).copy(), verts(o1).copy(); F = [tuple(p.vertices) for p in o.data.polygons]; print('kind', r, len(V0), sum(len(f)-2 for f in F)); o.hide_render = o1.hide_render = True
        for i, d in enumerate((0., .5, 1., 1.3, 1.75)): D = d+th*.22*min(d, 1); c = cols[0]*(1-sh(D, .10, .45)[:, None])+cols[1]*sh(D, .10, .45)[:, None]; c = mix(c, cols[2], sh(D, .50, .95)); c = mix(c, cols[2]*.30, sh(D, 1.12, 1.38)); c = mix(c, cols[3], sh(D, 1.34, 1.68)); k = sh(d, .25, 1.); at = [-.26+.13*i, -.27*r+.10, 0]; obj(f's{r}{i}', V0*(1-k)+V1*k+at, F, mfood(), None, col=np.clip(c, 0, 1), c='food'); obj(f't{r}{i}', SV*[1, .75, 1]+at, SF, mstick(), None, c='food')
    light.light('AREA', 'k', (.5, .9, .9), 14, (1, .9, .78), (.4, .4), (math.radians(-45), 0, 0)); light.light('AREA', 'f', (-.8, -.5, .8), 5, (1, .9, .8), (.5, .5), (math.radians(45), 0, -.8)); w_ = bpy.data.worlds.new('w'); bpy.context.scene.world = w_; w_.use_nodes = True; w_.node_tree.nodes['Background'].inputs[0].default_value = (.12, .11, .10, 1); light.setup(900, 1050, 20); light.shoot(light.look('c', (0, .50, 1.05), (0, -.10, 0), 52), out)
