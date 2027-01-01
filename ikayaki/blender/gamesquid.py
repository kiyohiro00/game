"""ゲームの鉄板にのせる, いかの姿焼き1本。生の形と焼けた形を同じ点の並びで作り, 画面の側で混ぜる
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
def build_game():
    S = [[], []]; F, C, U, TH, b = [], [[], [], [], []], [], [], 0
    def put(P0, P1, f, cols, th): nonlocal b; S[0].append(P0); S[1].append(P1); F.extend(tuple(int(i)+b for i in q) for q in f); [C[i].append(np.broadcast_to(c, P0.shape)) for i, c in enumerate(cols)]; U.append(P0[:, :2]*6+P0[:, 2:]*3); TH.append(np.broadcast_to(th, (len(P0),))); b += len(P0)
    K = {k: np.array(lin(v)) for k, v in dict(raw='#d9c6bd', raw2='#b98f8c', spot='#7d4a4c', milk='#f1e6d6', milk2='#dcb9a2', gold='#cf8430', amber='#934715', edge='#4b1b09', flesh='#efc27c', black='#120a08', coal='#2b211d', ash='#4a423d').items()}
    def colors(P, top, edge, cut, seed):
        """top: 皮の側(0..1), edge: 反った縁, cut: 切れ目の中の身"""
        n, n2, n3 = nz(P, 45, 3, seed), nz(P, 170, 2, seed+1), nz(P, 22, 2, seed+2); raw = mix(K['raw'], K['raw2'], np.clip(.25+n*1.1+edge*.2, 0, .8)); raw = mix(raw, K['spot'], np.clip((n2-.16)*5, 0, .62)*(1-cut)); milk = mix(K['milk'], K['milk2'], np.clip(.30+n*1.2, 0, .9)); milk = mix(milk, K['spot'], np.clip((n2-.24)*4, 0, .30)*(1-cut))
        ok = mix(K['gold'], K['amber'], np.clip(.38+n*1.5+n3*.8, 0, 1)); ok = mix(ok, K['flesh'], np.clip(cut*.95+n*.2, 0, 1)); ok = mix(ok, K['edge'], np.clip(edge*1.05+n*.9-.16, 0, .92)); bl = mix(K['black'], K['coal'], np.clip(.35+n*1.6, 0, 1)); bl = mix(bl, K['ash'], np.clip((n2+n-.20)*2.5, 0, .7)); return (raw, milk, ok, bl), np.clip(n*.9+n3*.7, -.5, .5)
    P0, s, t, z, n = mantle(0); P1 = mantle(1)[0]; edge = np.clip((s-.70)/.25, 0, 1)*(s < .97); cut = np.clip((.16-s)/.16, 0, 1)*(t > .02); co, th = colors(P0, 0, edge, cut, 11); f = [(i*NA+j, i*NA+(j+1) % NA, (i+1)*NA+(j+1) % NA, (i+1)*NA+j) for i in range(len(ROWS)-1) for j in range(NA)]; R_ = lambda X: X.reshape(-1, 3); put(R_(P0), R_(P1), [q[::-1] for q in f], [R_(c) for c in co], th.ravel())
    for i in (0, -1): c0, c1 = P0[i].mean(0), P1[i].mean(0); c0[2] = P0[i][:, 2].mean(); ring = [(NA, j, (j+1) % NA) if i == 0 else (NA, (j+1) % NA, j) for j in range(NA)]; put(np.r_[P0[i], c0[None]], np.r_[P1[i], c1[None]], ring, [np.r_[c[i], c[i].mean(0)[None]] for c in co], 0.)      # 先と口をふさぐ
    for g, (A0, A1) in enumerate(zip(fins(0), fins(1))): v = PV[np.arange(len(PV)), 0][:, None]+0*A0[..., 0]; co, th = colors(A0, 0, np.clip((v-.72)*3.5, 0, 1), 0*v, 31+g); fq = [tuple(x) for x in gridf(11, len(PV))]; N = np.cross(A0[0, 1]-A0[0, 0], A0[1, 0]-A0[0, 0]); fq = fq if (N[2] > 0) == (gridf(11, 2)[0][1] == 1) else [x[::-1] for x in fq]; put(R_(A0), R_(A1), fq, [R_(c) for c in co], th.ravel())
    for i, ((p0, r0), (p1, r1)) in enumerate(zip(legs(0), legs(1))): V0, f, _ = tubeg(p0, r0, 7); V1, _, _ = tubeg(p1, r1, 7); q = np.repeat(np.linspace(0, 1, len(p0)), 7); q = np.r_[q, np.full(len(V0)-len(q), .5)]; co, th = colors(V0, 0, np.clip((q-.55)*1.6, 0, 1), 0*q, 60+i); co = list(co); co[0] = mix(co[0], K['raw2'], np.full(len(V0), .5)); co[2] = mix(co[2], K['amber'], np.full(len(V0), .45)); put(V0, V1, f, co, th)
    V0, V1 = np.concatenate(S[0]), np.concatenate(S[1]); cols = [np.clip(np.concatenate(c), 0, 1) for c in C]; o = obj('game_squid', V0, F, mfood(), np.concatenate(U), col=cols[2], c='food'); o1 = obj('game_squid1', V1, F, mfood(), np.concatenate(U), col=cols[2], c='food')
    a = np.array([0, Y0+.02, .0125]); V, f, U_ = tubeg(np.linspace(a, [0, .225, .030], 5), .0021, 7); st = obj('game_stick', V, f, mstick(), U_, c='food'); return o, o1, st, cols, np.concatenate(TH)
if __name__ == '__main__':                                          # 確認: 4段階を並べて描く
    import light; reset(); CUR[0] = 'food'; o, o1, st, cols, th = build_game(); V0, V1 = verts(o).copy(), verts(o1).copy(); out = sys.argv[-1]; me = o.data; sh = lambda x, a, b: np.clip((x-a)/(b-a), 0, 1)**2*(3-2*np.clip((x-a)/(b-a), 0, 1))
    F = [tuple(p.vertices) for p in me.polygons]; box('pan', -.5, -.25, -.02, .5, .25, 0, mat('iron', '#15120f', rough=.35, metal=0))
    for i, d in enumerate((0., .5, 1., 1.3, 1.75)): D = d+th*.22*min(d, 1); c = cols[0]*(1-sh(D, .10, .45)[:, None])+cols[1]*sh(D, .10, .45)[:, None]; c = mix(c, cols[2], sh(D, .50, .95)); c = mix(c, cols[2]*.30, sh(D, 1.12, 1.38)); c = mix(c, cols[3], sh(D, 1.34, 1.68)); k = sh(d, .25, 1.); x = obj(f's{i}', V0*(1-k)+V1*k+[-.26+.13*i, 0, 0], F, mfood(), None, col=np.clip(c, 0, 1), c='food'); q = obj(f't{i}', verts(st)+[-.26+.13*i, 0, 0], [tuple(p.vertices) for p in st.data.polygons], mstick(), None, c='food')
    for x in (o, o1, st): x.hide_render = True
    light.light('AREA', 'k', (.5, .9, .9), 14, (1, .9, .78), (.4, .4), (math.radians(-45), 0, 0)); light.light('AREA', 'f', (-.8, -.5, .8), 5, (1, .9, .8), (.5, .5), (math.radians(45), 0, -.8)); w_ = bpy.data.worlds.new('w'); bpy.context.scene.world = w_; w_.use_nodes = True; w_.node_tree.nodes['Background'].inputs[0].default_value = (.12, .11, .10, 1); light.setup(1100, 560, 24); light.shoot(light.look('c', (0, .60, .62), (0, .02, 0), 46), out)
