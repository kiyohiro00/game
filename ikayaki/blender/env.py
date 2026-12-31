"""まわり: 道, 土と苔, 隣の屋台, 木立"""
from kit import *
from stall import cloth_offset, bow, cylinder
EDGE = np.array([(-30, -3.4), (-24, -3.2), (-12, -2.9), (-6.2, -2.0), (-3.1, -2.56), (-2.4, -2.46), (-1.58, -2.69), (-1.25, -2.87), (-.77, -2.88), (-.41, -2.63), (.18, -2.70), (.66, -2.79), (1.13, -2.84), (1.56, -2.72), (1.9, -2.86), (2.5, -2.85), (3.1, -2.95), (3.71, -3.11), (4.4, -3.2), (5.2, -3.32), (6.8, -3.43), (9, -3.6), (14, -3.9), (24, -4.4)])
def edge(x): x = np.asarray(x, float); j = np.interp(x, EDGE[:, 0], EDGE[:, 1]); r = np.array([noise.noise((v*7, 0, 0))*.05+noise.noise((v*19, 3, 0))*.028+noise.noise((v*47, 9, 0))*.012 for v in x.ravel()]).reshape(x.shape); return j+r
def ground():
    m = mat('asphalt', tex='asphalt.png', nor='asphalt_n.png', ns=1.0, rough=.62, spec=.55); d = mat('dirt', tex='dirt.png', nor='dirt_n.png', ns=1.1, rough=.8); dk = mat('edge', '#2e2a24', rough=.9)
    # 道: 縁がぎざぎざに割れている
    xs = np.unique(np.r_[np.linspace(-26, -5, 100), np.linspace(-5, 9, 620), np.linspace(9, 20, 60)]); e = edge(xs); t = np.linspace(0, 1, 16)**2.2; Y = e[None]*(1-t[:, None])+2.6*t[:, None]; X = np.broadcast_to(xs, Y.shape); Z = .004*fbm(np.stack([X.ravel()*.6, Y.ravel()*.6, 0*X.ravel()], 1), 1, 2, 3).reshape(X.shape)-.006*np.exp(-(Y-e[None])/.05)
    sheet('road', np.stack([X, Y, Z], -1), m, uv=np.stack([X/1.04, Y/1.04], -1))
    k = np.linspace(0, 1, 5); in_ = .02*np.array([noise.noise((v*30, 5, 0)) for v in xs]); Yk = e[None]+in_[None]*k[:, None]+.012*k[:, None]; sheet('road_edge', np.stack([np.broadcast_to(xs, Yk.shape), Yk, Z[0][None]-.075*k[:, None]], -1), dk, uv=np.stack([np.broadcast_to(xs, Yk.shape)*2, k[:, None]*.1+0*Yk], -1), flip=True)
    # 土: 道より5cmほど低く, でこぼこ
    xs = np.unique(np.r_[np.linspace(-14, -5, 50), np.linspace(-5, 7.5, 250), np.linspace(7.5, 13, 34)]); ys = np.unique(np.r_[np.linspace(-12, -6.6, 24), np.linspace(-6.6, -1.6, 100)]); X, Y = np.meshgrid(xs, ys); P = np.stack([X.ravel(), Y.ravel(), 0*X.ravel()], 1); Z = (-.036+.034*fbm(P, .55, 4, 8)+.012*fbm(P, 6, 3, 2)).reshape(X.shape); ed = np.interp(X, EDGE[:, 0], EDGE[:, 1]); q = np.clip((Y-ed+.35)/.35, 0, 1); Z = Z*(1-q)+(-.050+.03*fbm(P, 2.2, 3, 5).reshape(X.shape))*q
    mo = np.exp(-(((X-3.35)/.75)**2+((Y+4.2)/.7)**2)); Z += .05*mo*(1+fbm(P, 2.4, 3, 12).reshape(X.shape))
    sheet('dirt', np.stack([X, Y, Z], -1), d, uv=np.stack([(X+5)/13, (Y+7.5)/5.3], -1))
    RD = np.random.RandomState(12)
    def gz(x, y): i, j = np.argmin(abs(ys-y)), np.argmin(abs(xs-x)); return Z[i, j]
    # 小石・小枝・落ち葉
    V, F, b = [], [], 0; ico = np.array([[0, 0, 1], [.9, 0, .4], [.28, .85, .4], [-.72, .52, .4], [-.72, -.52, .4], [.28, -.85, .4], [.72, .52, -.4], [-.28, .85, -.4], [-.9, 0, -.4], [-.28, -.85, -.4], [.72, -.52, -.4], [0, 0, -1]]); icf = [(0, 1, 2), (0, 2, 3), (0, 3, 4), (0, 4, 5), (0, 5, 1), (1, 6, 2), (2, 7, 3), (3, 8, 4), (4, 9, 5), (5, 10, 1), (6, 7, 2), (7, 8, 3), (8, 9, 4), (9, 10, 5), (10, 6, 1), (11, 7, 6), (11, 8, 7), (11, 9, 8), (11, 10, 9), (11, 6, 10)]
    for i in range(700):
        x = RD.uniform(-6, 9); y = edge(np.array([x]))[0]-abs(RD.randn())*1.4-.02; r = RD.uniform(.004, .016)*(3 if RD.rand() < .03 else 1); V.append(ico*r*RD.uniform(.6, 1.2, 3)*[1, 1, .7]+RD.randn(12, 3)*r*.12+[x, y, gz(x, y)+r*.2]); F += [tuple(q+b for q in f) for f in icf]; b += 12
    obj('stones', np.concatenate(V), F, mat('stone', '#4e4a42', rough=.85), np.zeros((b, 2)))
    leaf = mat('leaf', '#9a7648', rough=.6, vcol='Col', transl=.1); V, F, C, b = [], [], [], 0
    for i in range(520):
        onroad = RD.rand() < .28; x = RD.uniform(-9, 9) if RD.rand() < .75 else RD.uniform(-13, -3); y = RD.uniform(-2.4, .2) if onroad else edge(np.array([x]))[0]-abs(RD.randn())*1.7-.05
        if onroad and y < edge(np.array([x]))[0]: continue
        z = .004 if onroad else gz(x, y)+.006; L, W, a, cu = RD.uniform(.025, .06), RD.uniform(.010, .02), RD.uniform(0, 6.28), RD.uniform(-.4, .9); q = np.linspace(-1, 1, 7); w = np.sqrt(np.clip(1-q**2, 0, 1))*W*(1-.25*q); c, s_ = math.cos(a), math.sin(a); p = []
        for t_, w_ in zip(q, w):
            for k in (-1, 0, 1): lx, ly = t_*L*.5, k*w_; lz = cu*(t_**2)*L*.25+abs(k)*w_*.35; p.append([x+lx*c-ly*s_, y+lx*s_+ly*c, z+max(lz, 0)])
        V.append(np.array(p)); F += [(b+3*i_+j, b+3*i_+j+1, b+3*i_+j+4, b+3*i_+j+3) for i_ in range(6) for j in range(2)]; cc = np.array(lin(['#8a6238', '#a98454', '#6e4a2a', '#c4a878', '#7d6a3a'][RD.randint(5)])); C.append(np.tile(cc*RD.uniform(.7, 1.2), (21, 1))); b += 21
    obj('leaves', np.concatenate(V), F, leaf, np.zeros((b, 2)), col=np.clip(np.concatenate(C), 0, 1)); P = []
    for i in range(130): x = RD.uniform(-6, 8); y = edge(np.array([x]))[0]-abs(RD.randn())*1.6-.08; a = RD.uniform(0, 6.28); L = RD.uniform(.04, .22); z = gz(x, y)+.006; P.append(tubeg(spline([[x, y, z], [x+L*.5*math.cos(a), y+L*.5*math.sin(a), z+.006], [x+L*math.cos(a+.25), y+L*math.sin(a+.25), z+.002]], 6), np.linspace(.0035, .0014, 6)*RD.uniform(.6, 1.6), 5))
    V, F, U = merge(P); obj('twigs', V, F, mat('twig', '#3a2c20', rough=.85), U)
    # マンホール: 写真の鋳物模様をそのまま
    cx, cy, R = -.285, -4.68, .335; z0 = gz(cx, cy)+.05; n = 64; th = np.linspace(0, 2*np.pi, n, endpoint=False); rr = np.linspace(0, 1, 14); T, Q = np.meshgrid(th, rr); X, Y = cx+R*Q*np.cos(T), cy+R*Q*np.sin(T); obj('manhole', np.stack([X, Y, z0+0*X], -1).reshape(-1, 3), gridf(n, 14, True), mat('manhole', tex='manhole.png', nor='manhole_n.png', ns=1.6, rough=.42, metal=.75), np.stack([(Q*np.cos(T)+1)/2, (Q*np.sin(T)+1)/2], -1).reshape(-1, 2)); lathe('manring', [[R, 0], [R+.012, -.004], [R+.016, -.06], [R+.02, -.12]], mat('iron2', '#4c443a', rough=.5, metal=.7), 64, (cx, cy, z0))
    lathe('rock1', [[0, .06], [.05, .055], [.09, .03], [.11, -.03]], mat('rock', '#4a453e', rough=.8), 14, (-.20, -4.23, gz(-.2, -4.23)), wob=.008)
    # 苔むした石のベンチ
    mb = mat('bench', tex='moss.png', nor='moss_n.png', ns=1., rough=.9); o = box('bench', -.70, -.17, .20, .70, .17, .33, mb, .012); o.rotation_euler = (0, 0, -.28); o.location = (4.05, -5.65, -.06); 
    for s in (-.45, .45): o = box(f'benchl{s}', -.12+s, -.13, 0, .12+s, .13, .20, mb, .01); o.rotation_euler = (0, 0, -.28); o.location = (4.05, -5.65, -.08)
    o = box('bench2', -.70, -.20, .20, .70, .20, .34, mb, .012); o.rotation_euler = (0, 0, -.18); o.location = (6.1, -6.1, -.06)
    # 切り株
    n, k = 72, 16; th = np.linspace(0, 2*np.pi, n, endpoint=False); lob = .30+.05*np.sin(3*th+.5)+.03*np.sin(7*th+1)+.02*np.sin(13*th); h = np.linspace(0, 1, k); T, H = np.meshgrid(th, h); root = 1+.9*(1-H)**4*(1+.5*np.sin(5*T)); top = .30+.07*np.sin(2*T+1)+.05*np.sin(9*T); R_ = lob[None]*root; V = np.stack([4.75+R_*np.cos(T), -4.35+R_*np.sin(T), -.08+H*top], -1).reshape(-1, 3); V += .012*np.stack([fbm(V, 6, 3, 30+i) for i in range(3)], 1); rings = [V.reshape(k, n, 3)[-1]*(1-q)+np.array([4.75, -4.35, .15])*q for q in (.15, .4, .7, .95)]; V = np.r_[V, np.concatenate(rings)]; obj('stump', V, gridf(n, k+4, True), mat('stump', tex='bark.png', nor='bark_n.png', ns=1.2, rough=.9), np.stack([np.tile(th/6.28*3, k+4), np.repeat(np.linspace(0, 1, k+4), n)], 1))

def booth(name, x0, x1, tex, yf=-.68, zt=2.60, zb=2.0, roofc='#e8d14a', side=None, low=None, lz=(.12, .70), nose=False, wave=.012, slope=.24, seed=1, edge_yellow=None):
    """隣の屋台: のれん・屋根・台・下の幕"""
    nu, nv = 150, 24; s = np.linspace(x0, x1, nu); S, V = np.meshgrid(s, np.linspace(0, 1, nv)); d = cloth_offset(S, V, 20+seed, wave)+.012*np.sin(S*5+seed)*V; b = mat('nb_'+tex[:-4], tex=tex, rough=.8, transl=.3); u = np.linspace(0, 1, nu)
    sheet(name+'_f', np.stack([S, yf-d, zt-(zt-zb)*V+.01*np.sin(S*3.5+seed)*V], -1), b, flip=True); yy = np.linspace(yf, .85, 70)
    for sd, X in ((0, x0), (1, x1)):
        S2, V2 = np.meshgrid(yy, np.linspace(0, 1, nv)); d = cloth_offset(S2, V2, 30+seed+sd, .014)*np.clip((S2-yf)/.2, 0, 1); q = (S2-yf)/(.85-yf); q = q if sd else 1-q; sheet(f'{name}_s{sd}', np.stack([X+(1 if sd else -1)*d, S2, zt-slope*(S2-yf)-(zt-zb)*V2], -1), mat('nb_'+(side or tex)[:-4], tex=side or tex, rough=.8, transl=.3), uv=np.stack([q, 1-V2], -1), flip=bool(sd))
    X, T = np.meshgrid(np.linspace(x0-.06, x1+.06, 80), np.linspace(0, 1, 30)); Y = 2.0-T*(2.0-yf+.14); Z = zt+.05-slope*(Y-yf)-.02*np.abs(np.sin((X-x0)*3.6))+.018*np.sin(X*8+seed)*(T > .93); sheet(name+'_r', np.stack([X, Y, Z], -1), mat('nr_'+name, roofc, rough=.5, transl=.35))
    P = [tubeg([[x, y, 0], [x, y, zt-slope*(y-yf)]], .015, 10) for x in (x0+.12, x1-.12) for y in (-.02, 1.0)]+[tubeg([[x0-.05, yf, zt+.02], [x1+.05, yf, zt+.02]], .014, 10)]; V, F, U = merge(P); obj(name+'_p', V, F, mat('steel_pipe2', '#8d8f92', rough=.38, metal=1), U)
    box(name+'_top', x0+.14, 0, .70, x1-.14, .80, .74, mat('wood2', tex='wood.png', rough=.5), .004); box(name+'_bd', x0+.16, .04, .1, x1-.16, .78, .70, mat('dark2', '#2a2522', rough=.8), 0)
    if low:
        S, V = np.meshgrid(np.linspace(x0+.06, x1-.06, nu), np.linspace(0, 1, nv)); d = cloth_offset(S, V, 40+seed, .02)+.015*np.sin(S*4+seed)*V; sheet(name+'_l', np.stack([S, -.04-d-.03*V, lz[1]-(lz[1]-lz[0])*V-.02*np.sin(np.pi*V)*0+.02*np.sin(S*2.3+seed)*V], -1), mat('nb_'+low[:-4], tex=low, rough=.55, transl=.1), flip=True)
    w = mat('cloth_w', '#dcd6cc', rough=.8, transl=.2); X, V = np.meshgrid(np.linspace(x0, x1, 90), np.linspace(0, 1, 14)); sheet(name+'_bk', np.stack([X, 1.75+.03*np.sin(X*9), 1.9*(1-V)+.02], -1), w, flip=True)
    for sd, X0 in ((0, x0), (1, x1)): Yq, V = np.meshgrid(np.linspace(.35, 1.75, 50), np.linspace(0, 1, 14)); sheet(f'{name}_w{sd}', np.stack([X0+.03*np.sin(Yq*11), Yq, (zt-slope*(Yq-yf))*(1-V)+.02], -1), w, flip=bool(sd))
def lamp(x, y, z): lathe('nlamp%.2f' % x, [[0, -.035], [.02, -.03], [.032, 0], [.02, .035], [.014, .05], [0, .06]], mat('led2', '#ffffff', emis='#fff0d0', es=45), 20, (x, y, z))
def lightbox(name, tex, x0, x1, z0, z1, y, tilt=0., es=.30):
    f = mat('lb_'+name, tex=tex, rough=.3, emis='tex', es=es); c = np.array([(x0+x1)/2, y, (z0+z1)/2]); w, h = (x1-x0)/2, (z1-z0)/2; ct, st = math.cos(tilt), math.sin(tilt); R = np.array([[ct, 0, -st], [0, 1, 0], [st, 0, ct]]); q = np.array([[-w, 0, -h], [w, 0, -h], [w, 0, h], [-w, 0, h]])@R.T+c; obj('lbx_'+name, q, [(0, 1, 2, 3)], f, np.array([[0, 0], [1, 0], [1, 1], [0, 1]]), smooth=False)
    o = box('lbf_'+name, -w-.012, .002, -h-.012, w+.012, .03, h+.012, mat('lbframe', '#16201e', rough=.4), .003); o.rotation_euler = (0, -tilt, 0); o.location = c
def neighbours():
    # 右: 揚げみたらし
    booth('mit', 1.95, 5.05, 'ban_mit.png', -.60, 2.47, 1.74, '#c98a4a', low='ban_mitL.png', lz=(.10, .68), seed=2); lightbox('mit', 'lb_mit.png', 2.17, 2.67, .82, 1.60, -.07); lamp(2.9, -.2, 1.98); lamp(4.1, -.2, 1.98)
    M = {}; w = mat('kraft', '#c9985e', rough=.8)
    for i in range(6): lathe(f'cone{i}', [[.004, 0], [.03, .10], [.034, .13], [.030, .13], [0, .03]], w, 12, (2.95+.07*i, .25+.05*(i % 2), .76))
    lathe('mbowl', [[0, 0], [.10, 0], [.13, .06], [.12, .06], [.09, .01], [0, .01]], mat('steel', '#c4c4c2', rough=.2, metal=1), 40, (3.65, .3, .74)); box('menu', 2.80, .06, .74, 2.98, .08, .94, mat('paper', '#d9d2c6', rough=.7), .001)
    # 左: 10円パン
    booth('pan', -5.12, -2.08, 'ban_pan.png', -.68, 2.62, 1.99, '#e9cf3c', low='ban_panL.png', lz=(.13, .68), seed=3); lightbox('pan', 'lb_pan.png', -2.58, -2.07, 1.365, 1.955, -.10, .05); lamp(-2.95, -.35, 1.98); lamp(-4.1, -.35, 1.98)
    # ガラスのショーケースと, 10円玉の形のパン
    g = mat('glass', '#ffffff', rough=.03, alpha=.12, spec=.8); box('case_g', -3.55, -.04, .74, -2.38, .32, .98, g, 0); box('case_t', -3.56, -.05, .975, -2.37, .33, .99, mat('alu2', '#c9cbcc', rough=.33, metal=1), .002); box('case_l', -3.5, -.01, .955, -2.42, .02, .972, mat('ledw', '#ffffff', emis='#e8f4ff', es=12), 0); box('case_b', -3.55, -.04, .735, -2.38, .32, .75, mat('blue2', '#2d4f7a', rough=.5), 0)
    br = mat('bread', tex='coin.png', rough=.6)
    for r in range(2):
        for i in range(8): x = -3.44+i*.135; o = lathe(f'coin{r}{i}', [[0, .012], [.048, .012], [.056, .008], [.056, -.008], [0, -.01]], br, 28); o.rotation_euler = (math.radians(62), 0, 0); o.location = (x, .06+.14*r, .80+.05*r); uvf(o, .056)
    # もっと奥の屋台
    booth('fru', -8.6, -5.35, 'ban_fru.png', -.60, 2.52, 1.95, '#efe6d2', low='ban_fruL.png', seed=5); lamp(-6.2, -.3, 1.9); lamp(-7.6, -.3, 1.9); booth('yak', -12.3, -9.0, 'ban_yak.png', -.55, 2.55, 1.98, '#d7b98a', low='ban_yak.png', seed=6); lamp(-10, -.3, 1.9); lamp(-11.4, -.3, 1.9); booth('tak', -16.2, -12.8, 'ban_tak.png', -.5, 2.55, 1.98, '#e2c04a', low='ban_tak.png', seed=7); lamp(-14, -.3, 1.9); lamp(-15.4, -.3, 1.9)
    RD = np.random.RandomState(3); P, V, F, b = [], [], [], 0      # フルーツあめ
    for i in range(90): x, r = RD.uniform(-8.2, -6.0), i % 5; y, z = .05+.13*r, .80+.10*r; P.append(tubeg([[x, y, z-.1], [x, y, z+.06]], .003, 5)); q = lathe(f'ame{i}', [[0, -.03], [.02, -.022], [.03, 0], [.02, .022], [0, .03]], mat('ame', '#c0101c', rough=.05, coat=1), 12, (x, y, z+.08))
    vv, ff, uu = merge(P); obj('amest', vv, ff, mat('bamboo', '#dcb877', rough=.55), uu)
def uvf(o, r):
    me = o.data; V = verts(o); u = np.stack([V[:, 0]/r/2+.5, V[:, 1]/r/2+.5], 1); li = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', li); me.uv_layers[0].data.foreach_set('uv', u[li].astype(np.float32).ravel())

def trees():
    bark = mat('bark', tex='bark.png', nor='bark_n.png', ns=1.2, rough=.9); RD = np.random.RandomState(9); LV, LF, LC = [], [], []; b = 0
    def trunk(name, pts, r0, r1, seed): p = spline(pts, 60); r = np.linspace(r0, r1, 60)*(1+.25*np.exp(-np.linspace(0, 1, 60)*22)); V, F, U = tubeg(p, r, 18); V += .10*r0*np.stack([fbm(V, 3., 3, seed+i) for i in range(3)], 1); obj(name, V, F, bark, U*[2, .3]); return p
    def leaves(c, s, n, sz=.05, col=('#0b1108', '#10180a', '#080d06')):
        nonlocal b
        for i in range(n):
            p = np.array(c)+RD.randn(3)*s; a = RD.randn(3); a /= np.linalg.norm(a); t = np.cross(a, RD.randn(3)); t /= np.linalg.norm(t); l, w = sz*RD.uniform(.7, 1.5), sz*RD.uniform(.25, .45); LV.append(np.array([p-t*l, p+np.cross(a, t)*w, p+t*l, p-np.cross(a, t)*w])); LF.append((b, b+1, b+2, b+3)); LC.append(np.tile(np.array(lin(col[RD.randint(3)]))*RD.uniform(.6, 1.4), (4, 1))); b += 4
    # 道の左手の大きな木(写真1・2枚目の曲がった幹)
    for i, (x, y, pts, r) in enumerate(((-8.2, -4.1, [(0, 0, -.1), (.1, .1, 1.2), (-.1, .35, 2.4), (.35, .7, 3.6), (.2, .55, 4.8), (.5, .9, 7.5)], .20), (-7.0, -4.7, [(0, 0, -.1), (0, 0, 1.6), (.15, -.3, 3.2), (.0, -.5, 5), (.3, -.2, 8)], .17), (-10.5, -4.6, [(0, 0, -.1), (.1, 0, 2), (0, .3, 4), (.2, .1, 8)], .22), (-5.8, -5.3, [(0, 0, -.1), (0, .1, 2), (.2, 0, 4.4), (.1, .3, 8)], .16), (-14, -4.4, [(0, 0, -.1), (.2, .2, 3), (.1, .0, 8)], .25), (-18, -4.0, [(0, 0, -.1), (.2, .2, 3), (.4, .0, 8)], .25))): trunk(f'tree{i}', np.array(pts)+[x, y, 0], r, r*.45, i*5)
    for i, (x, y) in enumerate(((-.9, 5.2), (1.9, 6.0), (4.6, 5.0), (-4.2, 5.6), (7.2, 6.2), (-7.5, 5.0), (-11, 5.5), (10, 5.2), (-2.4, 8), (3.2, 8.5))): a = RD.uniform(-.5, .5); trunk(f'btree{i}', [(x, y, -.1), (x+a*.4, y, 2.5), (x+a, y+.2, 5), (x+a*1.2+RD.uniform(-.6, .6), y, 9)], RD.uniform(.13, .24), .07, 60+i*3); trunk(f'bbr{i}', [(x+a*.8, y, 4.2), (x+a+.5*(1 if i % 2 else -1), y-.3, 5.6), (x+a+1.1*(1 if i % 2 else -1), y-.5, 7.6)], .07, .03, 90+i*3)
    for i in range(60): leaves((RD.uniform(-14, -4.8), RD.uniform(-6.2, -3.9), RD.uniform(.15, 1.6)), .24, 46, .05)           # やぶ
    for i in range(90): leaves((RD.uniform(-13, 12), RD.uniform(4.2, 7), RD.uniform(2.6, 7.5)), .5, 40, .07)
    for i in range(40): leaves((RD.uniform(-13, 10), RD.uniform(3.4, 5), RD.uniform(.1, 1.8)), .35, 50, .06)
    if 0: obj('foliage', np.concatenate(LV), LF, mat('foliage', '#35502a', rough=.6, spec=.2, vcol='Col', transl=.15), np.tile([[0, 0], [1, 0], [1, 1], [0, 1]], (len(LF), 1)), col=np.clip(np.concatenate(LC), 0, 1), smooth=False)
    # 道端の赤白の標識
    tube('pole', [[-6.4, -3.7, -.1], [-6.38, -3.7, 1.75]], .022, mat('paper', '#d9d2c6', rough=.7), 10); box('polef', -6.46, -3.72, 1.62, -6.30, -3.70, 1.92, mat('red_plastic', '#b0141e', rough=.35), 0)
def build(): CUR[0] = 'env'; ground(); neighbours(); trees()
