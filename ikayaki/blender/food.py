"""皿とイカ串 (写真41〜43)"""
from kit import *
R = np.random.RandomState(21); nrm = lambda v: v/(np.linalg.norm(v, axis=-1, keepdims=True)+1e-12)
PLATES = [(-.965, .150, .165, 'red'), (-.586, .150, .165, 'red'), (-.166, .150, .165, 'red'), (.189, .155, .165, 'red'), (.610, .178, .205, 'ver'), (1.038, .182, .205, 'ver')]; Z0 = .898
C = {k: np.array(lin(v)) for k, v in dict(gold='#e0a035', cream='#f0c878', dark='#4a1a08', brown='#97481a', purple='#53201f', plum='#7a302a', orange='#c86a24', char='#301006', pink='#c98f80', white='#d9b8a4', flesh='#efc584', peach='#d18f4c', glaze='#9c4a18', skin='#742c10').items()}
def mix(a, b, t): t = np.clip(t, 0, 1)[..., None]; return a*(1-t)+b*t
def mfood(): return mat('squid', '#ffffff', rough=.30, spec=.6, coat=1., coat_r=.05, vcol='Col', sss=.12, sssr=(1, .35, .12), nor='pore_n.png', nrep=14, ns=.35)
def mstick(): return mat('bamboo', '#dcb877', rough=.55)
def nz(P, f, o=3, s=0): return fbm(np.asarray(P).reshape(-1, 3), f, o, s).reshape(np.asarray(P).shape[:-1])
class Bag:
    def __init__(s): s.V, s.F, s.C, s.U, s.b = [], [], [], [], 0
    def add(s, V, F, col, U=None): V = np.asarray(V); s.V.append(V); s.F += [tuple(int(i)+s.b for i in f) for f in F]; s.C.append(np.broadcast_to(col, V.shape)); s.U.append(V[:, :2]*3+V[:, 2:]*2 if U is None else U); s.b += len(V)
    def obj(s, name, m, M=None): V = np.concatenate(s.V); V = V if M is None else V@M[0].T+M[1]; return obj(name, V, s.F, m, np.concatenate(s.U), col=np.clip(np.concatenate(s.C), 0, 1), c='food')
PV = np.array([[0, 1], [.3, 1], [.6, 1], [.85, .95], [.98, .66], [1.05, 0], [.98, -.66], [.85, -.95], [.6, -1], [.3, -1], [0, -1]])      # 1枚の断面: 表, 丸い先, 裏
def petal(b, c, ax, up, w, h, th=.0042, seed=0, tone=0., nx=13):
    """切れ目の入った胴の1枚(厚い身)。c: 付け根, ax: 串の向き, up: 上"""
    sd = np.cross(ax, up); u, k = np.meshgrid(np.linspace(-1, 1, nx), np.arange(len(PV))); v, s_ = PV[k, 0], PV[k, 1]; lean = R.uniform(.35, .75); cu = R.uniform(.3, .8); hh = h*(1-.38*np.abs(u)**2.4)*R.uniform(.85, 1.12); X = sd*(u*w*(1-.10*v))[..., None]+up*(hh*np.sin(v*1.35)/np.sin(1.35)-w*.42*u**2)[..., None]+ax*(lean*hh*v**1.4+.007*cu*v**3*np.cos(u*3+seed))[..., None]+c
    n = nz(X, 55, 3, seed); X = X+ax*(s_*th*(1-.12*v)*(1-np.abs(u)**7*.9)*(1+n*.35))[..., None]+up*(n*.0018)[..., None]+sd*(nz(X, 80, 2, seed+3)*.0014)[..., None]
    skin = np.clip((v-.80)*5+n*1.5+.15, 0, 1); c1 = mix(C['flesh'], C['peach'], np.clip(.55-v*.45+n*1.3+tone*.6, 0, 1)); c1 = mix(c1, C['glaze'], np.clip(.18+tone+n*1.6+(1-v)*.35, 0, .85)); c1 = mix(c1, C['skin'], skin*np.clip(.78+tone, 0, 1)); c1 = mix(c1, C['char'], np.clip((v-.9)*4, 0, 1)*np.clip(n*4-.25+tone, 0, .8)); F = [tuple(q) for q in gridf(nx, len(PV))]; b.add(X.reshape(-1, 3), F, c1.reshape(-1, 3))
def tube_c(b, p, r, col, k=9, wob=.12, seed=0):
    V, F, U = tubeg(p, r, k); n = nz(V, 70, 3, seed); N = nrm(V-np.repeat(p, k, 0)); V = V+N*(n*wob*np.repeat(np.broadcast_to(r, (len(p),)), k))[:, None]; b.add(V, F, col(V, n, np.repeat(np.linspace(0, 1, len(p)), k), N)); return V
def stick(b2, a, e, r=.0016): b2.append(tubeg(np.linspace(a, e, 3), r, 6))
def tentacle(b, p0, d, L, r0, seed=0, floor=None, curl=1., suck=True):
    r = np.random.RandomState(seed); n = 26; p = [np.array(p0, float)]; d = nrm(np.array(d, float)); a1, a2 = r.uniform(-1, 1, 2)*curl
    for i in range(n): t = i/n; w = (a1*.10+a2*.22*t**2*2); c, s = math.cos(w), math.sin(w); d = np.array([c*d[0]-s*d[1], s*d[0]+c*d[1], d[2]*.86-.05]); d = nrm(d); q = p[-1]+d*L/n; q[2] = max(q[2], (floor or 0)+r0*(1-.8*t)*.9); p.append(q)
    p = np.array(p); rr = r0*(1-.80*np.linspace(0, 1, n+1)**.9)
    def col(V, m, t, N): c = mix(np.broadcast_to(C['orange'], V.shape), C['gold'], np.clip(.2-N[:, 2]*.4+m, 0, 1)); c = mix(c, C['brown'], np.clip(.25+N[:, 2]*.7+m*1.2, 0, 1)); return mix(c, C['dark'], np.clip((t-.55)*1.3+m*1.2, 0, 1))
    tube_c(b, p, rr, col, 9, .22, seed)
    if suck:
        t_, a, bb = frames(p); 
        for i in range(2, n-2):
            for s in (-1, 1): sd = nrm(np.cross(t_[i], [0, 0, 1.])); o = nrm(-.35*np.array([0, 0, 1.])*0+sd*s*.72+np.array([0, 0, .55 if s > 0 else -.2])); q = p[i]+o*rr[i]*.92; rs = rr[i]*.34; lat = [q+nrm(np.cross(o, t_[i]))*rs*math.cos(x)+t_[i]*rs*math.sin(x) for x in np.arange(6)*np.pi/3]; V = np.r_[np.array(lat), np.array(lat)*.55+(q+o*rs*.75)*.45, [q+o*rs*.35]]; F = [(j, (j+1) % 6, (j+1) % 6+6, j+6) for j in range(6)]+[(j+6, (j+1) % 6+6, 12) for j in range(6)]; b.add(V, F, mix(C['cream'], C['orange'], np.array(r.rand()*.7)))
def chunk(b, c, ax, sd, up, L, r0, seed):
    """ゲソのぶつ切り: 紫の皮, 切り口はクリーム色, 黄色い吸盤"""
    r = np.random.RandomState(seed); d = nrm(sd*r.choice([-1, 1])+ax*r.uniform(-.5, .5)+up*r.uniform(-.2, .3)); p = spline([c-d*L*.5, c+up*r.uniform(-.1, .3)*r0+ax*r.uniform(-.3, .3)*r0, c+d*L*.5], 9); rr = r0*np.array([.55, .92, 1, 1, 1.02, .98, .95, .85, .5])*r.uniform(.85, 1.15)
    def col(V, n, t, N): cut = np.clip((np.abs(t-.5)-.40)*12, 0, 1); c1 = mix(np.broadcast_to(C['purple'], V.shape), C['plum'], np.clip(.4+n, 0, 1)); c1 = mix(c1, C['orange'], np.clip(n*1.6-.25, 0, .7)); return mix(c1, C['cream'], cut*.85)
    tube_c(b, p, rr, col, 10, .20, seed)
    for i in range(r.randint(3, 6)): t = r.uniform(.15, .85); j = int(t*8); a = r.uniform(0, 6.28); o = nrm(up*abs(math.sin(a))+ax*math.cos(a)); q = p[j]+o*rr[j]*.95; s = r0*r.uniform(.22, .48); V, F, _ = tubeg([q-o*s*.4, q+o*s*.35, q+o*s*.6], [s*.9, s, s*.5], 8); b.add(V, F, mix(C['cream'], C['gold'], np.array(r.rand()))*r.uniform(.8, 1.1))
def curlpiece(b, c, ax, sd, up, s, seed):
    r = np.random.RandomState(seed); a = np.linspace(0, r.uniform(2.6, 4.6), 14); p = c+sd*(np.cos(a)*s*r.choice([-1, 1]))[:, None]+up*(np.sin(a)*s*.8+s*.4)[:, None]+ax*(a*s*.12)[:, None]; tube_c(b, p, s*np.linspace(.42, .24, 14), lambda V, n, t, N: mix(mix(np.broadcast_to(C['cream'], V.shape), C['gold'], np.clip(.5+n, 0, 1)), C['dark'], np.clip(n*1.3+t*.3-.15, 0, 1)), 7, .2, seed)
def basis(d, tilt=.06): ax = nrm(np.array([d[0], d[1], tilt])); sd = nrm(np.cross(ax, [0, 0, 1.])); return ax, sd, np.cross(sd, ax)
def sugata(b, st, tip, d, L=.125, w=.030, seed=0, sticklen=.10, n=13, glaze=0.):
    """姿焼: 切れ目が開いた胴とヒレ。tip: 先, d: 持ち手の向き, glaze: たれの濃さ"""
    ax, sd, up = basis(d); tip = np.array(tip, float)
    for i in range(n): t = i/(n-1); petal(b, tip+ax*(L*t)+sd*R.uniform(-.0025, .0025)+up*.007, ax*-1, up, w*(.62+.5*math.sin(math.pi*min(1, t*.8+.22))), .0145*R.uniform(.8, 1.2), seed=seed*31+i, tone=R.uniform(-.25, .2)*.7+glaze)
    for s in (-1, 1):                                              # ヒレ: 先の丸い三角の厚い身
        u, k = np.meshgrid(np.linspace(-1, 1, 13), np.arange(len(PV))); v, q = PV[k, 0], PV[k, 1]; X = tip+ax*(.006+u*.019*(1-np.clip(v, 0, 1)**1.7*.72)-.010*v)[..., None]+sd*(s*(v*w*1.12+.004))[..., None]+up*(.009+.010*np.sin(v*2.3+.3*s)+.003*u*v+q*.0030*(1-np.abs(u)**6*.85))[..., None]; m = nz(X, 60, 3, seed+s); X = X+up*(m*.0016)[..., None]
        c1 = mix(C['peach'], C['skin'], np.clip(.25+v*.55+m*1.4+glaze, 0, 1)); c1 = mix(c1, C['char'], np.clip((v-.85)*3+m*2.2-.35, 0, .75)); f = [tuple(x) for x in gridf(13, len(PV))]; b.add(X.reshape(-1, 3), f if s > 0 else [x[::-1] for x in f], c1.reshape(-1, 3))
    a = tip+ax*.02+up*.006; stick(st, a, a+ax*(L+sticklen))
def geso(b, st, tip, d, seed=0, n=8, L=.135, sticklen=.09, raw=0.):
    ax, sd, up = basis(d, .03); tip = np.array(tip, float); b2 = Bag()
    for i in range(n):
        t = (i+.5)/n; c = tip+ax*(L*t)+up*(.0085+R.uniform(-.001, .002)); chunk(b2, c, ax, sd, up, R.uniform(.022, .034), R.uniform(.0066, .0086), seed*97+i)
        if R.rand() < .8: curlpiece(b2, c+up*.005+sd*R.uniform(-.008, .008), ax, sd, up, R.uniform(.004, .007), seed*53+i)
    for V, col in zip(b2.V, b2.C): pass
    if raw: b2.C = [mix(np.array(c), C['pink'] if i % 3 else C['white'], np.full(len(c), raw*.75)) for i, c in enumerate(b2.C)]
    for v, c in zip(b2.V, b2.C): pass
    k = b.b; b.V += b2.V; b.C += [np.array(c) for c in b2.C]; b.U += b2.U; b.F += [tuple(i+k for i in f) for f in b2.F]; b.b += b2.b; a = tip+ax*.0+up*.008; stick(st, a, a+ax*(L+sticklen))
def slab(b, c, ax, sd, up, L, w, seed, tone=0.):
    """胴の輪切り: 波打つ厚い帯"""
    r = np.random.RandomState(seed); u, v = np.meshgrid(np.linspace(-1, 1, 12), np.linspace(-1, 1, 5)); h = .008+.010*np.cos(u*1.5+r.uniform(-.4, .4))+.004*np.sin(u*6+seed); X = c+sd*(u*L)[..., None]+ax*(v*w+.004*np.sin(u*3+seed))[..., None]+up*(h-.003*v**2)[..., None]; m = nz(X, 60, 3, seed); c1 = mix(mix(np.broadcast_to(C['gold'], X.shape), C['orange'], np.clip(.45+m, 0, 1)), C['dark'], np.clip(np.abs(u)**5*.8+m*1.1+tone+np.abs(v)**6*.25, 0, .9)); T = up*.0055; f = [tuple(q) for q in gridf(12, 5)]; k = 60; V = np.r_[X.reshape(-1, 3), (X-T).reshape(-1, 3)]; e = [i for i in range(12)]+[12*j+11 for j in range(1, 5)]+[48+i for i in range(10, -1, -1)]+[12*j for j in range(3, 0, -1)]; F = f+[tuple(i+k for i in q[::-1]) for q in f]+[(e[(i+1) % len(e)], e[i], e[i]+k, e[(i+1) % len(e)]+k) for i in range(len(e))]; b.add(V, F, np.tile(c1.reshape(-1, 3), (2, 1)))
def plate(i, x, y, r, kind):
    red = mat('lacq_red', '#7a0716', rough=.12, coat=1, coat_r=.04); ver = mat('lacq_ver', '#8c2c07', rough=.14, coat=1, coat_r=.05); blk = mat('lacq_blk', '#0c0a0a', rough=.14, coat=1, coat_r=.05); at = (x, y, Z0)
    if kind == 'red': lathe(f'plate{i}', [[0, .010], [.095, .010], [.120, .0125], [.148, .024], [r-.003, .0345]], red, 96, at, c='food'); lathe(f'plateb{i}', [[r-.003, .0345], [r, .0362], [r+.0018, .0345], [.150, .0195], [.118, .007], [.070, .005], [.066, 0], [.060, 0], [.058, .004], [0, .004]], blk, 96, at, c='food'); return Z0+.010
    lathe(f'plate{i}', [[0, .011], [.120, .011], [.150, .0135], [.170, .023], [.1735, .0262]], ver, 96, at, c='food'); lathe(f'plateb{i}', [[.1735, .0262], [.176, .0285], [.200, .0345], [r+.001, .0345], [r+.002, .031], [.176, .018], [.150, .008], [.090, .006], [.084, 0], [.076, 0], [.074, .005], [0, .005]], blk, 96, at, c='food'); return Z0+.011
def sauce(i, x, y, z, r0, off, seed):
    n = 90; th = np.linspace(0, 2*np.pi, n, endpoint=False); q = np.stack([np.cos(th), np.sin(th), 0*th+seed], 1); r = r0*(1+.22*fbm(q, 1.3, 3, seed)); rr = [1., .97, .85, .5, 0.02]; hz = [0, .0010, .0016, .0018, .0018]; V = np.concatenate([np.stack([x+off[0]+r*k*np.cos(th), y+off[1]+r*k*np.sin(th), np.full(n, z+.0003+h)], 1) for k, h in zip(rr, hz)]); d = V[:, :2]-[x, y]; L = np.linalg.norm(d, axis=1); m = .128 if r0 < .12 else .155; V[:, :2] = [x, y]+d*np.minimum(1, m/np.maximum(L, 1e-6))[:, None]; obj(f'sauce{i}', V, gridf(n, 5, True), mat('tare_pool', '#1c0204', rough=.04, coat=1, coat_r=.02, alpha=.80), V[:, :2], c='food')
def food_objs(name, b, st, M=None): 
    o = b.obj(name, mfood(), M); V, F, U = merge(st); V = V if M is None else V@M[0].T+M[1]; return o, obj(name+'_st', V, F, mstick(), U, c='food')
TILT = math.radians(6)
def build():
    CUR[0] = 'food'; dh = nrm(np.array([.36, 1.]))
    for i, (x, y, r, k) in enumerate(PLATES):
        z = plate(i, x, y, r, k); b, st = Bag(), []; c = np.array([x, y, z])
        if i == 0:                                                # 生いかのてり焼: 胴の切り身とゲソ
            sauce(i, x, y, z, .075, (.02, -.055), 3)
            for j in range(5):
                o = c+np.array([-.062+.030*j, .030-.005*j, .004+.006*(j % 2)]); ax, sd, up = basis(dh, .05)
                for q in range(4): slab(b, o+ax*(.012*q)+sd*R.uniform(-.006, .006), ax, sd, up, R.uniform(.018, .027), .011, 40+j*7+q, R.uniform(-.2, .1))
                a = o+up*.008; stick(st, a, a+ax*R.uniform(.155, .175))
                for q in range(6 if j else 8): a_ = math.radians(R.uniform(-150, -45)); tentacle(b, o+np.array([R.uniform(-.014, .014), -.004, .012]), (math.cos(a_)*.55+.25, math.sin(a_), .18), R.uniform(.075, .125), R.uniform(.0060, .0084), 300+j*11+q, z)
        if i == 1:
            sauce(i, x, y, z, .070, (.015, -.045), 5)
            for j in range(5):
                o = c+np.array([-.050+.026*j, -.025+.004*j, .004+.005*(j % 2)]); ax, sd, up = basis(dh, .05)
                for q in range(7): slab(b, o+ax*(.0105*q)+sd*R.uniform(-.008, .008)+up*.002, ax, sd, up, R.uniform(.018, .026), .010, 140+j*9+q, R.uniform(-.3, .05))
                a = o+up*.008; stick(st, a, a+ax*R.uniform(.165, .19))
            for q in range(7): a_ = math.radians(R.uniform(-140, -30)); tentacle(b, c+np.array([R.uniform(-.05, .05), -.03, .01]), (math.cos(a_), math.sin(a_), .1), R.uniform(.03, .05), .0045, 700+q, z)
        if i == 2: sauce(i, x, y, z, .030, (.05, -.07), 9)
        if i == 3:                                                # イカゲソ
            sauce(i, x, y, z, .085, (.01, -.03), 7)
            for j in range(7): geso(b, st, c+np.array([-.098+.0265*j, -.090+.010*abs(j-3), .003]), dh, seed=3+j, n=9, L=.140)
            for j in range(4): geso(b, st, c+np.array([-.070+.030*j, -.070, .021]), dh+[.05, 0], seed=13+j, n=8, L=.125)
        if i >= 4:                                                # 姿焼
            sauce(i, x, y, z, .105, (.02, -.05), 11+i); nr = 5
            for j in range(nr): sugata(b, st, c+np.array([-.095+.041*j, -.075-.012*(j % 2), .002+.006*(j % 2)]), dh+[.10-.05*j, 0], L=R.uniform(.12, .135), w=R.uniform(.026, .031), seed=i*10+j, sticklen=R.uniform(.075, .105), glaze=.02 if i == 4 else .24)
            if i == 4:
                for j in range(2): sugata(b, st, c+np.array([-.05+.055*j, -.050, .024]), dh+[.05-.12*j, 0], L=.115, w=.026, seed=80+j, sticklen=.09, glaze=-.03)
        if st: food_objs(f'food{i}', b, st)
    A = np.array([[1, 0, 0], [0, math.cos(TILT), -math.sin(TILT)], [0, math.sin(TILT), math.cos(TILT)]])      # 皿は奥を少し上げて客の方へ傾けてある
    for o in list(coll('food').objects):
        n = o.name; k = next((i for i in range(6) if n in (f'plate{i}', f'plateb{i}', f'sauce{i}', f'food{i}', f'food{i}_st')), None)
        if k is not None: q = np.array([0, PLATES[k][1]-(.066 if PLATES[k][3] == 'red' else .084), Z0]); V = verts(o)-q; V[:, 2] = V[:, 2]*1.35 if n.startswith('plate') else V[:, 2]+.0036; setv(o, V@A.T+q)
    sheet('oil', np.stack([*np.meshgrid(np.linspace(.30, 1.04, 30), np.linspace(.41, .78, 16)), np.full((16, 30), .9256)], -1), mat('oil', '#120604', rough=.10, coat=1, alpha=.55), c='food')
def bag():
    """持ち帰りの手さげ袋(レジ袋)。原点=持ち手を握る所。口から串が出る"""
    M, N = 15, 17; lv = np.linspace(0, 1, M); V, F, U, b = [], [], [], 0; w = np.interp(lv, [0, .08, .3, .7, 1], [.070, .088, .100, .098, .092]); dp = np.interp(lv, [0, .08, .3, .7, 1], [.030, .046, .052, .044, .030]); z = -.315+.200*lv
    for sg in (-1, 1):                                            # 前と後ろの2枚(脇でつながる)
        a = np.linspace(-np.pi/2, np.pi/2, N); x = np.sin(a)*np.abs(np.sin(a))**-.25; x = np.where(np.isfinite(x), x, 0); y = sg*np.cos(a)**.55; L, A_ = np.meshgrid(np.arange(M), np.arange(N), indexing='ij'); P = np.stack([x[A_]*w[L], y[A_]*dp[L], z[L]], -1); q = nz(P, 26, 3, 5+sg)*.016+nz(P, 70, 2, 9)*.005; P[..., 1] += sg*q*np.cos(a)[A_]; P[..., 2] += nz(P, 30, 2, 17)*.006*(L > 0); u = (P[..., 0]+.10)/.20; V.append(P.reshape(-1, 3)); U.append(np.stack([u if sg < 0 else 1-u, lv[L]*.96+.02], -1).reshape(-1, 2)); f = [tuple(int(i)+b for i in t) for t in gridf(N, M)]; F += f if sg < 0 else [t[::-1] for t in f]; b += M*N
    bt = np.r_[V[0][:N], V[1][:N][::-1]]; V.append(np.r_[bt, bt.mean(0)[None]]); U.append(np.full((2*N+1, 2), .02)); F += [(b+i, b+(i+1) % (2*N), b+2*N) for i in range(2*N)]; b += 2*N+1
    for sg in (-1, 1):                                            # 持ち手: 前と後ろに1本ずつ
        p = spline([[-.070, sg*.027, -.122], [-.062, sg*.024, -.075], [-.030, sg*.008, -.018], [0, sg*.003, 0], [.030, sg*.008, -.018], [.062, sg*.024, -.075], [.070, sg*.027, -.122]], 25); t = nrm(np.gradient(p, axis=0)); sd = nrm(np.cross(t, [0, 1., 0])); hw = np.interp(np.linspace(-1, 1, 25), [-1, -.55, 0, .55, 1], [.017, .014, .009, .014, .017])[:, None]; c = np.array([-1, -.35, .35, 1]); G = p[:, None]+sd[:, None]*c[None, :, None]*hw[:, None]+np.array([0, sg*.003, 0])*np.cos(c*3)[None, :, None]; V.append(G.reshape(-1, 3)); U.append(np.full((100, 2), .02)); F += [tuple(int(i)+b for i in q) for q in gridf(4, 25)]; b += 100
    return (obj('prop_shopbag', np.concatenate(V), F, mat('shopbag', tex='bagprint.png', rough=.42, spec=.5, transl=.15), np.concatenate(U), c='food'),)
def props():
    """手に持つ物: 名前→(物の一覧)。原点が握る所, +Zが持ち手の先"""
    out = {}
    def rec(n, f): b, st = Bag(), []; f(b, st); M = (np.eye(3), np.zeros(3)); out[n] = food_objs('prop_'+n, b, st, M)
    # 原点=串の握る所。+Y 方向へ食べ物が伸びる
    rec('geso', lambda b, st: geso(b, st, np.array([0, .235, 0]), np.array([0, -1.]), seed=901, n=9, L=.140, sticklen=.10)); rec('sugata', lambda b, st: sugata(b, st, np.array([0, .235, 0]), np.array([0, -1.]), L=.130, w=.029, seed=902, sticklen=.10, glaze=.06)); rec('ika', lambda b, st: geso(b, st, np.array([0, .235, 0]), np.array([0, -1.]), seed=903, n=9, L=.140, sticklen=.10))
    for j in (2, 5, 8, 11): rec(f'turn{j}', lambda b, st: geso(b, st, np.array([0, .235, 0]), np.array([0, -1.]), seed=130+j, n=9, L=.150, sticklen=.13, raw=.34+.08*(j % 3)))
    P = []; r = np.random.RandomState(4)
    for i in range(46): q = .0125*math.sqrt(r.rand()); a = r.rand()*6.28; e = np.array([q*math.cos(a), 0, q*math.sin(a)]); P.append(tubeg([e*.92+[0, -.115+r.uniform(-.006, .006), 0], e*1.1+[0, .115+r.uniform(-.008, .008), 0]], .0017, 6))
    V, F, U = merge(P); out['bundle'] = (obj('prop_bundle', V, F, mstick(), U, c='food'),)
    s = mat('steel', '#c4c4c2', rough=.2, metal=1); P = [tubeg(spline([[0, -.10, 0], [0, -.05, .006], [sg*.006, .06, .010], [sg*.014, .125, .002]], 14), np.linspace(.004, .0022, 14), 7) for sg in (-1, 1)]; V, F, U = merge(P); out['tongs'] = (obj('prop_tongs', V, F, s, U, c='food'),)
    w = mat('wood', tex='wood.png', rough=.65); V, F, U = tubeg([[0, -.11, 0], [0, .06, 0], [0, .07, 0]], [.006, .007, .009], 10); a = obj('prop_brush', V, F, w, U, c='food'); V, F, U = boxg(-.018, .065, -.005, .018, .115, .005, .002); out['brush'] = (a, obj('prop_brush2', V, F, mat('bristle', '#5a2a10', rough=.4, coat=.6), U, smooth=False, c='food'))
    # 持ち帰りの透明パック, 千円札, 小銭
    pk = mat('clearplastic', '#ffffff', rough=.06, alpha=.16); u, v = np.meshgrid(np.linspace(-1, 1, 21), np.linspace(-1, 1, 13)); h = -.028*np.clip((1-np.maximum(np.abs(u), np.abs(v)))*6, 0, 1); out['pack'] = (sheet('prop_pack', np.stack([u*.05, v*.105, h+.014], -1), pk, c='food'),)
    for n, k in ((1000, 'bill'), (5000, 'bill5')): u, v = np.meshgrid(np.linspace(0, 1, 9), np.linspace(0, 1, 5)); G = np.stack([(u-.5)*.150, (v-.5)*.076, .004*np.sin(u*3)], -1); out[k] = (obj('prop_'+k, G.reshape(-1, 3), gridf(9, 5), mat(f'note{n}', tex=f'note{n}.png', rough=.72), np.stack([u, v], -1).reshape(-1, 2), c='food'),)
    for k, r_, col in (('coin5', .0133, '#c9a24a'), ('coin1', .0113, '#b9bcc0')): out[k] = (lathe('prop_'+k, [[0, .0009], [r_*.88, .0009], [r_*.90, .0012], [r_, .0011], [r_, -.0011], [r_*.90, -.0012], [0, -.0009]], mat(k, col, rough=.28, metal=1.), 28, (0, 0, 0), c='food'),)
    out['shopbag'] = bag()
    # 鉄板の上: 焼いている途中のゲソ串と姿焼き(ゲームでは片づける)
    b, st = Bag(), []
    for j in [j for j in range(13) if j not in (2, 5, 8, 11)]: geso(b, st, np.array([.345+.0265*j, .455+.004*(j % 2), .9275]), np.array([.02, 1.]), seed=130+j, n=9, L=.15, sticklen=.13, raw=.34+.08*(j % 3))
    for j in range(3): sugata(b, st, np.array([.86+.066*j, .46, .926]), np.array([.03, 1.]), L=.13, w=.028, seed=210+j, sticklen=.12, glaze=.12)
    out['grill'] = food_objs('prop_grill', b, st)
    return out
