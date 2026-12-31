"""イカ焼きの屋台。寸法は写真から三角測量した値 (間口2.56, 天板高0.90, のれん幅3.40)"""
from kit import *
from mathutils.bvhtree import BVHTree
zr = lambda y: 2.36-.257*(y+.75)
XL, XR, YF = -1.735, 1.665, -.75

def mats():
    M = {}
    M['ban_front'] = mat('ban_front', tex='ban_front.png', rough=.82, nor='weave.png' if 0 else None, transl=.22, sheen=.2)
    M['ban_side'] = mat('ban_side', tex='ban_side.png', rough=.82, transl=.22, sheen=.2)
    M['ban_rear'] = mat('ban_rear', tex='ban_rear.png', rough=.85, transl=.1, sheen=.2)
    M['back_front'] = mat('back_front', tex='back_front.png', rough=.85, transl=.3); M['back_side'] = mat('back_side', tex='back_side.png', rough=.85, transl=.3)
    M['fringe'] = mat('fringe', '#d58a24', rough=.5, sheen=.4, vcol='Col'); M['braid'] = mat('braid', '#b06a1c', rough=.6)
    M['tarp_out'] = mat('tarp_out', '#3d221d', rough=.36, coat=.3, coat_r=.22); M['tarp_in'] = mat('tarp_in', '#dcae7c', rough=.5, transl=.15)
    M['tarp_white'] = mat('tarp_white', tex='tarp_white.png', rough=.5, transl=.22, rep=1); M['steel_black'] = mat('steel_black', '#1a1a1c', rough=.42, metal=.6)
    M['steel_pipe'] = mat('steel_pipe', '#8d8f92', rough=.38, metal=1); M['alu'] = mat('alu', '#c9cbcc', rough=.33, metal=1); M['steel'] = mat('steel', '#c4c4c2', rough=.2, metal=1)
    M['panel'] = mat('panel', tex='panel.png', rough=.42); M['frame'] = mat('frame', '#34322f', rough=.55, metal=.5); M['orange'] = mat('orange', tex='counter.png', rough=.24, coat=.6, coat_r=.14)
    M['band'] = mat('band', tex='band.png', rough=.4); M['iron'] = mat('iron', tex='iron.png', rough=.5, metal=.55); M['wood'] = mat('wood', tex='wood.png', rough=.65); M['wood_dark'] = mat('wood_dark', '#4a3526', rough=.7)
    M['string'] = mat('string', '#e9e4d8', rough=.8); M['rubber'] = mat('rubber', '#121213', rough=.6); M['red_plastic'] = mat('red_plastic', '#b0141e', rough=.35); M['yellow'] = mat('yellow', '#d9a520', rough=.45)
    M['paper'] = mat('paper', '#d9d2c6', rough=.7); M['foam'] = mat('foam', '#e9e8e4', rough=.85); M['blue'] = mat('blue', '#1c3f8f', rough=.5); M['green'] = mat('green', '#1f7a3c', rough=.4)
    M['ext_red'] = mat('ext_red', '#b3101c', rough=.25, coat=.6); M['cyl'] = mat('cyl', '#8c9292', rough=.45); M['bag'] = mat('bag', '#f2f0ec', rough=.3, transl=.35); M['clear'] = mat('clear', tex='vinylnet.png', atex=True, rough=.12, spec=.7)
    M['bamboo'] = mat('bamboo', '#dcb877', rough=.55); M['cloth_w'] = mat('cloth_w', '#dcd6cc', rough=.8, transl=.2)
    for k in ('sign_teri', 'sign_geso', 'sign_sugata', 'poster'): M[k] = mat(k, tex=k+'.png', rough=.35, coat=.2)
    M['led'] = mat('led', '#ffffff', emis='#ffe3b0', es=60, rough=.3); M['lead'] = mat('lead', '#e8e4da', rough=.5)
    M['clearplastic'] = mat('clearplastic', '#ffffff', rough=.06, alpha=.16)
    return M

def cloth_offset(s, v, seed, a=.010):
    """のれんの自然なしわ。s: 横(m), v: 0上→1下"""
    P = np.stack([s.ravel()*1.1, v.ravel()*.35, np.zeros(s.size)], 1); Q = np.stack([s.ravel()*4.2+v.ravel()*.6, v.ravel()*1.2, np.zeros(s.size)], 1)
    g = np.abs(np.sin(np.pi*s/.42))**.6
    return a*(2.2*fbm(P, 1, 3, seed).reshape(s.shape)*(.25+v)+.55*fbm(Q, 1, 3, seed+3).reshape(s.shape)*(.5+.5*v))+.006*(1-g)*np.exp(-v*7)

def fringe(M, pts, down, name, per=.0042, L=.088, back=False):
    """pts: 裾の線(m)。ふさ糸を1本ずつ"""
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; n = int(s[-1]/per); V, F, C = [], [], []; b = 0
    t0 = np.gradient(pts, axis=0); t0 /= np.linalg.norm(t0, axis=1)[:, None]
    for layer in range(2):
        for i in range(n):
            u = (i+.5*layer+RS.uniform(-.25, .25))/n*s[-1]; p = np.array([np.interp(u, s, pts[:, k]) for k in range(3)]); t = np.array([np.interp(u, s, t0[:, k]) for k in range(3)]); nn = np.cross(t, [0, 0, 1.]); nn /= np.linalg.norm(nn)
            w = per*RS.uniform(.36, .5); l = L*RS.uniform(.93, 1.05); sw = RS.uniform(-.006, .006); bow = RS.uniform(-.003, .003); o = nn*(layer*.004-.002)
            for k, q in enumerate((0, .5, 1)):
                c = p+o+t*(sw*q*q)+nn*(bow*q)+np.array([0, 0, -l*q]); ww = w*(1-.35*q); V += [c-t*ww, c+nn*ww*.7, c+t*ww]
            F += [(b+3*k+j, b+3*k+j+3, b+3*k+j+4, b+3*k+j+1) for k in range(2) for j in range(2)]
            c = RS.uniform(.72, 1.15)*np.array([1, .93+.1*RS.rand(), .85]); C += [lin_c(c*x) for x in (.8, .8, .8, 1, 1, 1, 1.12, 1.12, 1.12)]; b += 9
    o = obj(name, V, F, M['fringe'], np.zeros((len(V), 2)), col=np.array(C)); return o
FR = np.array(lin('#d9912c'))
def lin_c(c): return np.clip(FR*c, 0, 1)

def ribbon(p, h, m, name):   # 帯
    q = p.copy(); q[:, 2] -= h; return sheet(name, np.stack([p, q]), m)

def valance(M):
    # 正面のれん
    tot = 3.50; nu, nv = 330, 36; s = np.linspace(0, tot, nu); r = .035; W = XR-XL; e = (tot-W)/2+r*.4
    def path(s):
        x, y = np.empty_like(s), np.empty_like(s)
        for i, q in enumerate(s-e):
            if q < 0: x[i], y[i] = XL, YF-q+0
            elif q > W: x[i], y[i] = XR, YF+(q-W)
            else: x[i], y[i] = XL+q, YF
        # 角を丸める
        k = np.exp(-np.arange(-8, 9)**2/14.); k /= k.sum(); f = lambda a: np.convolve(np.pad(a, 8, mode='reflect', reflect_type='odd'), k, 'valid'); return f(x), f(y)
    x, y = path(s); S, Vv = np.meshgrid(s, np.linspace(0, 1, nv)); d = cloth_offset(S, Vv, 1)
    top = 2.302-.005*np.abs(np.sin(np.pi*s/.42)); z = top[None]-.588*Vv+.004*np.sin(S*3.1)*Vv; nx = np.where(s < e, -1., np.where(s > e+W, 1., 0)); ny = np.where((s < e) | (s > e+W), 0, -1.)
    P = np.stack([x[None]+nx*d, y[None]+ny*d, z], -1); sheet('valance_front', P, M['ban_front'], flip=True); B = P.copy(); B[..., 0] -= nx*.003; B[..., 1] -= ny*.003; sheet('valance_front_b', B, M['back_front'])
    ribbon(P[-1]+[0, -.001, .006], .012, M['braid'], 'braid_f').data.materials[0]; fringe(M, P[-1], None, 'fringe_front')
    # 金具(ハトメ)と結びひも
    parts = []; 
    for g in np.arange(.06, tot, .42):
        i = np.argmin(abs(s-g)); c = P[1, i]; th = np.linspace(0, 2*np.pi, 13); ring = np.stack([c[0]+.009*np.cos(th), np.full(13, c[1]-.003), c[2]-.006+.009*np.sin(th)], 1); parts.append(tubeg(ring, .0028, 6))
        a = c+[0, -.004, 0]; parts.append(tubeg(spline([a, a+[.004, -.02, .03], a+[0, .0, .062], a+[0, .035, .03], a+[0, .01, 0]], 12), .0018, 5))
    V, F, U = merge(parts); obj('grommets', V, F, M['steel_pipe'], U)
    # 左右ののれん (屋根の傾きに沿って下がる)
    for sd, X in (('R', XR+.012), ('L', XL-.012)):
        nu2, nv2 = 150, 34; yy = np.linspace(YF+.01, .86, nu2); S, Vv = np.meshgrid(yy, np.linspace(0, 1, nv2)); d = cloth_offset(S+9*(sd == 'R'), Vv, 5 if sd == 'R' else 8, .014); d *= np.clip((S-YF)/.25, 0, 1)
        sg = 1 if sd == 'R' else -1; z = (np.vectorize(zr)(S)-.055)-.588*Vv; P = np.stack([X+sg*d+sg*.03*Vv*np.clip((S-YF)/.8, 0, 1), S, z], -1)
        u = (S-S.min())/(S.max()-S.min())*.975; u = u if sd == 'R' else 1-u; uv = np.stack([u, 1-Vv], -1); sheet('valance_'+sd, P, M['ban_side'], uv, flip=sd == 'R'); B = P.copy(); B[..., 0] -= sg*.003; sheet('valance_b'+sd, B, M['back_side'], uv, flip=sd == 'L'); fringe(M, P[-1], None, 'fringe_'+sd, per=.0055)

def roof(M):
    # 屋根シート: 垂木の間でたわみ, 前は管より張り出して, ひもの所だけ引き込まれる
    nx, ny = 190, 56; xs = np.linspace(-1.80, 1.745, nx); t = np.linspace(0, 1, ny); X, T = np.meshgrid(xs, t); rib = np.array([-1.72, -.86, 0, .83, 1.66]); ties = np.array([-1.74, -1.30, -.93, -.52, -.05, .44, .93, 1.36, 1.68]); lift = .5*np.array([.4, 1, .7, .9, 1.1, .8, 1., 1.25, .5])
    dt = np.min(np.abs(X[..., None]-ties), -1); it = np.argmin(np.abs(X[..., None]-ties), -1); sc = np.clip(dt/.17, 0, 1)**.7*lift[it]; w = np.clip((T-.86)/.14, 0, 1)
    P0 = np.stack([X.ravel()*2.2, T.ravel()*3., 0*X.ravel()], 1); nse = fbm(P0, 1.3, 4, 2).reshape(X.shape); nse2 = fbm(P0*[4, 1, 1], 1.6, 3, 6).reshape(X.shape)
    yf = -.905-.045*sc-.02*nse2; Y = 1.98-T*(1.98-yf); dr = np.min(np.abs(X[..., None]-rib), -1); sag = .035*np.clip(dr/.43, 0, 1)**1.5*np.sin(np.pi*np.clip(T/.93, 0, 1))**.5
    Z = np.vectorize(zr)(Y)+.028-sag+.012*nse*(1-w)+w*(.030*sc-.030*np.exp(-(dt/.045)**2)+.022*nse2-.012)
    P = np.stack([X, Y, Z], -1); sheet('roof_out', P, M['tarp_out'], uv=np.stack([X, Y], -1), flip=False); B = P.copy(); B[..., 2] -= .006; sheet('roof_in', B, M['tarp_in'], uv=np.stack([X, Y], -1), flip=True)
    k = np.linspace(0, 1, 6)[:, None]; e = P[-1]; q = np.stack([X[-1], np.full(nx, -.812), np.minimum(np.full(nx, 2.340), e[:, 2]-.004)], 1); sk = e[None]*(1-k[..., None])+q[None]*k[..., None]; sk[..., 1] -= .010*np.sin(np.pi*k)*(1+nse2[-1])[None]; sheet('roof_skirt', sk, M['tarp_out'], uv=np.stack([sk[..., 0], sk[..., 2]], -1), flip=False)       # 前の縁は管へ巻きつけてあり, 裏は見えない
    hem = P[-1].copy(); r = .012+.006*np.clip(nse2[-1], -1, 1)+.006*sc[-1]; V, F, U = tubeg(hem+[0, 0, -.004], r, 10); obj('hem', V, F, M['tarp_out'], U); 
    for i in (0, -1): V, F, U = tubeg(np.stack([X[:, i], Y[:, i], Z[:, i]-.004], 1), .010, 8); obj(f'hem{i}', V, F, M['tarp_out'], U)
    parts = []
    for x in rib: parts.append(tubeg([[x, -.80, zr(-.80)-.012], [x, 1.97, zr(1.97)-.012]], .0135, 10))
    for y in (.06, .92, 1.9): parts.append(tubeg([[-1.76, y, zr(y)-.036], [1.72, y, zr(y)-.036]], .0135, 10))
    V, F, U = merge(parts); obj('roof_frame', V, F, M['wood_dark'], U)
    V, F, U = merge([tubeg([[-1.77, -.755, 2.318], [1.72, -.755, 2.318]], .0125, 12), tubeg([[-1.78, -.79, 2.352], [1.73, -.79, 2.352]], .0165, 12)]); obj('front_pipe', V, F, M['steel_black'], U)
    parts = []
    for i, x in enumerate(ties):
        h = hem[np.argmin(abs(xs-x))]
        for k in range(3): d = .007*(k-1); parts.append(tubeg(spline([[x+d, -.79, 2.372], h+[d*1.5, 0, .014], h+[d, -.014, -.004], [x-d, -.80, 2.330], [x+d, -.772, 2.345], [x+d, -.79, 2.372]], 16), .0026, 5))
        for k in range(2): a = np.array([x, -.812, 2.335]); parts.append(tubeg(spline([a, a+[RS.uniform(-.03, .03), -.02, -.015], a+[RS.uniform(-.05, .05), -.012, -.045-.03*k]], 8), .0024, 5))
    V, F, U = merge(parts); obj('roof_ties', V, F, M['rubber'], U)

def bow(c, d=(1, 0, 0), s=.05):   # ちょう結び
    c = np.array(c, float); d = np.array(d, float); n = np.array([0, 0, 1.]); o = np.cross(d, n); R = RS.uniform; P = []
    for sg in (1, -1): P.append(tubeg(spline([c, c+d*sg*s*.6+n*s*.35-o*.006, c+d*sg*s*1.0+n*s*R(-.1, .2), c+d*sg*s*.55-n*s*.25+o*.004, c], 14), .0019, 5)); P.append(tubeg(spline([c, c+d*sg*s*.4-n*s*.5-o*.01, c+d*sg*s*R(.5, 1.)-n*s*R(1.2, 2.2)], 10), .0019, 5))
    P.append(tubeg(np.stack([c[0]+.006*np.cos(np.linspace(0, 6.28, 8)), c[1]+.006*np.sin(np.linspace(0, 6.28, 8)), np.full(8, c[2])], 1), .003, 5)); return P

def frame_posts(M):
    for x in (-1.305, 1.305): tube('post_f%+d' % x, [[x, .035, .0], [x, .035, zr(.035)-.04]], .0125, M['steel_black'], 12); tube('post_i%+d' % x, [[x, .92, 0], [x, .92, zr(.92)-.04]], .0165, M['steel_pipe'], 14)
    # 右の柱に束ねた電線とホース
    for i, (m, dx, dy) in enumerate((('red_plastic', .028, -.004), ('yellow', .02, -.022), ('rubber', .041, .012), ('rubber', .006, .022))):
        z = np.linspace(2.05, .35, 26); p = np.stack([1.305+dx+.004*np.sin(z*5+i), .035+dy+.004*np.cos(z*4+i*2), z], 1); tube(f'cable{i}', p, [.0055, .0045, .004, .0035][i], M[m], 8)
    box('plug', 1.332, .0, 1.335, 1.362, .03, 1.455, M['rubber'], .004); tube('plugc', spline([[1.347, .015, 1.455], [1.352, .01, 1.56], [1.33, .02, 1.75], [1.31, .05, 2.0]], 16), .0035, M['rubber'], 6)
    P = []
    for z in (.97, 1.18, .42, .06): P += bow((1.315, -.0, z), (.9, -.2, 0), .055)
    P.append(tubeg(spline([[1.30, .0, .97], [1.40, -.03, .88], [1.50, .1, .80], [1.62, .3, .74], [1.66, .45, .50], [1.65, .42, .32]], 30), .0025, 5)); P.append(tubeg(spline([[1.45, .02, .83], [1.47, .05, .60], [1.50, .06, .38], [1.51, .06, .28]], 16), .0025, 5))
    V, F, U = merge(P); obj('strings_r', V, F, M['string'], U)

def counter(M):
    x0, x1 = -1.28, 1.28
    box('top', x0, .034, .872, x1, .345, .898, M['orange'], .001); box('alu_front', x0, .0, .862, x1, .036, .900, M['alu'], .0015); box('alu_back', x0, .345, .87, x1, .372, .905, M['alu'], .0015)
    parts = [lathe(f'screw{i}', [[0, .004], [.004, .0036], [.0062, .0012], [.0066, 0]], M['steel'], 12, (x, .018, .8998)) for i, x in enumerate(np.linspace(-1.2, 1.2, 11))]
    u = np.array([[0, 0], [1, 0], [1, 1], [0, 1]]); obj('band', [[x0, -.002, .668], [x1, -.002, .668], [x1, -.002, .862], [x0, -.002, .862]], [(0, 1, 2, 3)], M['band'], u, smooth=False); box('band_b', x0, 0, .66, x1, .02, .862, M['frame'], 0)
    # 下の扉: 濃い鉄枠と赤茶の板
    for a, b in ((x0+.03, .412), (.452, .845), (.885, x1-.03)):
        n = 24; X, Z = np.meshgrid(np.linspace(a, b, n), np.linspace(.655, .20, 10)); Y = .012+.003*np.sin((X-a)/(b-a)*np.pi)*np.sin((Z-.2)/.455*np.pi)
        sheet(f'panel{a:.1f}', np.stack([X, Y, Z], -1), M['panel'], uv=np.stack([X*.4+.5, Z*.9], -1), flip=True)
    for a, b in ((x0-.008, x0+.03), (.412, .432), (.432, .452), (.845, .865), (.865, .885), (x1-.03, x1+.008)): box(f'fr{a:.2f}', a, -.004, .165, b, .03, .665, M['frame'], .002)
    box('fr_b', x0-.008, -.006, .165, x1+.008, .034, .205, M['frame'], .003); box('fr_t', x0, -.005, .648, x1, .02, .668, M['frame'], .002)
    for x in (x0, x1-.02): box(f'sd{x:.1f}', x, .03, .165, x+.02, .82, .86, M['panel'], .002)
    box('shelf', x0+.02, .034, .17, x1-.02, .82, .19, M['frame'], 0); box('ledge', x0, .80, .84, x1, .83, .90, M['alu'], .002)
    for x, y in ((x0+.06, .06), (x1-.06, .06), (x0+.06, .76), (x1-.06, .76)):   # キャスター
        for sx in (-.013, .013): o = lathe(f'cw{x:.1f}{y:.1f}{sx}', [[0, -.009], [.034, -.009], [.040, -.006], [.040, .006], [.034, .009], [0, .009]], M['rubber'], 24); o.rotation_euler = (0, math.pi/2, 0); o.location = (x+sx, y+.02, .055)
        box(f'cb{x:.1f}{y:.1f}', x-.026, y-.02, .10, x+.026, y+.04, .168, M['steel_pipe'], .004)
    for a, b, y in ((-1.30, -1.05, -.05), (.12, .40, -.07), (1.02, 1.24, -.03)): box(f'plk{a}', a, y, 0, b, y+.10, .018, M['wood'], .002)
    # 値札
    def sign(n, m, xa, xb, za, zb, y, tilt=.012, t=.004):
        V = [[xa, y-tilt, za], [xb, y-tilt, za], [xb, y, zb], [xa, y, zb]]; obj(n, V, [(0, 1, 2, 3)], M[m], u, smooth=False); W = np.array(V); W[:, 1] += t; obj(n+'_b', np.r_[np.array(V), W], [(4, 7, 6, 5), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], M['paper'], np.zeros((8, 2)), smooth=False)
    sign('sign1', 'sign_teri', -1.176, -.590, .592, .882, -.022, .014); sign('sign2', 'sign_geso', .022, .326, .660, .876, -.018, .03, .003); sign('sign3', 'sign_sugata', .634, .934, .657, .876, -.018, .03, .003); sign('sign4', 'poster', .985, 1.292, .682, .876, -.012, .004, .002)

def cooking(M):
    """天板の奥: 鉄板, たれの鍋, へら, やかん, 串立て (写真41〜43)"""
    box('slab', -1.24, .40, .925, -.44, .80, .965, M['iron'], .004); box('slab_leg', -1.22, .42, .84, -.46, .78, .925, M['frame'], .002)
    box('griddle', .28, .39, .885, 1.06, .80, .925, M['iron'], .003)
    for a in ((.28, .39, .925, 1.06, .397, .945), (.28, .793, .925, 1.06, .80, .955), (.28, .39, .925, .287, .80, .95), (1.053, .39, .925, 1.06, .80, .95)): box('gr%f' % (a[0]+a[1]), *a, M['iron'], .001)
    box('tray', -.42, .385, .792, .27, .80, .80, M['steel'], .001)
    for a in ((-.42, .385, .80, .27, .391, .90), (-.42, .794, .80, .27, .80, .90)): box('tr%f' % a[1], *a, M['steel'], .001)
    # くしゃくしゃのアルミ箔
    X, Y = np.meshgrid(np.linspace(-.40, .27, 90), np.linspace(.376, .46, 14)); J = np.random.RandomState(6); X[1:-1, 1:-1] += J.uniform(-.0032, .0032, X[1:-1, 1:-1].shape); Y[1:-1, 1:-1] += J.uniform(-.0027, .0027, X[1:-1, 1:-1].shape); Q = np.stack([X.ravel()*22, Y.ravel()*22, 0*X.ravel()], 1); Z = J.uniform(-.0011, .0011, X.shape)+.906+.010*fbm(Q, 1, 3, 4).reshape(X.shape)-.06*np.clip((Y-.43), 0, 1); o = sheet('foil', np.stack([X, Y, Z], -1), M['steel'], flip=True); o.data.shade_flat()
    lathe('bowl', [[0, .004], [.09, .006], [.118, .03], [.132, .085], [.140, .092], [.137, .096], [.126, .088], [.112, .034], [.086, .012], [0, .010]], M['steel'], 64, (-.10, .60, .80)); lathe('tare', [[0, .058], [.119, .058]], mat('sauce', '#2a0a04', rough=.08, coat=1), 48, (-.10, .60, .80))
    lathe('bowl2', [[0, .003], [.05, .003], [.062, .05], [.066, .052], [.058, .046], [.046, .008], [0, .008]], M['steel'], 40, (.15, .70, .80))
    for i, (x, y, a) in enumerate(((.10, .47, .5), (.215, .46, .95))):   # 緑の柄のへら
        d = np.array([math.sin(a)*.4, -.12, .85]); d /= np.linalg.norm(d); b = np.array([x, y+.02, .835]); tube(f'sp_h{i}', [b, b+d*.012, b+d*.10, b+d*.108], [.010, .0125, .0125, .009], M['green'], 12); tube(f'sp_s{i}', [b-d*.02-[0, -.05, .02], b], .004, M['steel'], 8); box(f'sp_b{i}', x-.035, y+.06, .828, x+.035, y+.15, .8305, M['steel'], 0)
    V, F, U = tubeg([[-.345, .44, .90], [-.365, .405, .985]], .017, 20, cap=False); obj('steelpipe', V, F, M['steel_pipe'], U); solid(bpy.data.objects['steelpipe'], .003)
    # ふた付きの鍋 + 柄
    lathe('pot', [[0, 0], [.078, 0], [.085, .008], [.085, .098], [.09, .102], [.09, .106], [0, .106]], M['steel'], 56, (1.17, .47, .885)); lathe('potlid', [[.091, 0], [.088, .008], [.05, .020], [.012, .024], [.012, .034], [.018, .040], [.016, .050], [0, .052]], M['steel'], 56, (1.17, .47, .992)); tube('ladle', spline([[1.19, .50, 1.0], [1.215, .47, 1.08], [1.245, .43, 1.155]], 8), [.007]*3+[.009]*5, M['steel_pipe'], 10); tube('pothandle', spline([[1.10, .43, .965], [1.06, .38, .985], [1.10, .33, .99], [1.17, .345, .985]], 12), .006, M['rubber'], 8)
    # 木箱
    box('wb1', 1.05, .84, .84, 1.27, 1.0, 1.0, M['wood'], .003); box('wb2', .80, .86, .84, 1.02, 1.0, .985, M['wood'], .003)
    # 左端: 紙箱, 木の台, 奥の棚と小さなステンレス箱
    box('wbox', -1.265, .075, .900, -1.125, .235, .972, M['paper'], .003); box('wbox_p', -1.262, .072, .905, -1.13, .073, .938, mat('pinkpaper', '#d98a86', rough=.7), 0)
    tube('stick', [[-1.42, .12, 1.0], [-1.14, .19, 1.028]], .006, M['bamboo'], 6); box('tray_w', -1.30, .20, .975, -1.10, .36, .99, M['bamboo'], .002); box('tag', -1.415, .11, .80, -1.35, .114, .985, M['paper'], 0); box('tag2', -1.405, .108, .83, -1.36, .1095, .87, M['yellow'], 0)
    box('steelbox', -1.53, .95, .93, -1.335, 1.16, 1.115, M['steel'], .006); box('sb_table', -1.62, .92, .55, -1.32, 1.4, .93, M['foam'], .01)
    # 発泡スチロール箱と青いコンテナ
    for i, a in enumerate(((-.95, 1.25, 0, -.45, 1.62, .34), (-.40, 1.28, 0, .06, 1.62, .30), (-.90, 1.27, .34, -.48, 1.6, .62), (-.38, 1.30, .30, .02, 1.6, .52))): box(f'foam{i}', *a, M['foam'], .012); box(f'fl{i}', a[0]-.008, a[1]-.008, a[5], a[3]+.008, a[4]+.008, a[5]+.035, M['blue' if i > 1 else 'foam'], .008)
    for i, a in enumerate(((.15, 1.3, 0, .60, 1.62, .32), (.68, 1.32, 0, 1.15, 1.64, .40))): box(f'crate{i}', *a, M['foam'], .012)

def bulbs(M):
    P = []
    for i, (x, y, z) in enumerate(((-.456, .09, 1.728), (.90, .04, 1.722))):
        lathe(f'led{i}', [[0, -.030], [.014, -.028], [.024, -.018], [.0295, 0], [.028, .014], [.022, .028]], M['led'], 32, (x, y, z)); lathe(f'ledb{i}', [[.022, .028], [.021, .05], [.0135, .062], [.0135, .085], [.02, .087], [.02, .125], [.006, .135], [0, .135]], M['lead'], 24, (x, y, z)); P.append(tubeg(spline([[x, y, z+.13], [x+.01, y-.02, z+.25], [x+.0, y-.03, zr(y)-.02]], 14), .0035, 6))
    P.append(tubeg(spline([[-1.3, .06, 2.09], [-.9, .05, 2.07], [-.456, .06, 2.11], [.2, .05, 2.07], [.9, .01, 2.11], [1.3, .04, 2.08]], 40), .0035, 6)); V, F, U = merge(P); obj('wires', V, F, M['rubber'], U)

def rear(M):
    H, W = 1.10, 2.04
    def ban(name, xa, zt, y, sagk, path=None):
        nu, nv = 130, 60; u = np.linspace(0, 1, nu); s = u*W; S, Vv = np.meshgrid(s, np.linspace(0, 1, nv)); off = np.interp(u, [0, .17, .34, .48, .69, .85, .95, 1], np.array([0, .010, .042, .064, .053, .02, .008, 0]))*sagk
        d = cloth_offset(S+xa*3, Vv, 11, .034)+.020*np.sin(S*9+Vv*3)*Vv+.030*fbm(np.stack([S.ravel()*2.6+xa*7, Vv.ravel()*2.2+S.ravel()*1.3, 0*S.ravel()], 1), 1.4, 4, 31).reshape(S.shape)*(.25+.75*Vv); X, Y = xa+S, y-d+(.05*np.clip((.74-xa-S)/.2, 0, 1) if name == 'rear_R' else 0)     # 重なる所は左の幕の後ろへ下げる
        if path is not None: q = path(s); X = q[:, 0][None]+0*S; Y = q[:, 1][None]-d
        sheet(name, np.stack([X, Y, zt-off[None]-H*Vv], -1), M['ban_rear'], flip=True); return off
    ban('rear_L', -1.49, 1.665, 1.745, 1.)
    ban('rear_R', -.475, 1.672, 1.785, .35)
    tube('rear_pole', [[-1.62, 1.80, 1.70], [1.62, 1.80, 1.70]], .0135, M['steel_pipe'], 12); P = []
    for x in (-1.47, -1.06, -.62, -.16, .12, .50, .92, 1.38): zt = 1.665-(.06 if -.9 < x < .3 else .01); P += bow((x, 1.755, zt+.012), (1, 0, 0), .045); P.append(tubeg(spline([[x, 1.75, zt], [x+.01, 1.775, 1.70], [x, 1.81, 1.72], [x-.01, 1.80, 1.69], [x, 1.755, zt]], 14), .0018, 5))
    V, F, U = merge(P); obj('rear_ties', V, F, M['string'], U)
    # 奥と左の白幕
    def curtain(name, pts, z0, z1, m, amp=.022, fr=9., nu=120, nv=30, seed=0, flip=False):
        p = spline(pts, nu); t, n = np.gradient(p, axis=0), None; t /= np.linalg.norm(t, axis=1)[:, None]; n = np.cross(t, [0, 0, 1.]); s = np.linspace(0, 1, nu); S, Vv = np.meshgrid(s, np.linspace(0, 1, nv)); L = np.linalg.norm(np.diff(p, axis=0), axis=1).sum()
        d = amp*np.sin(S*L*fr*2*np.pi/1.+1.5*np.sin(S*7+seed))*(.35+.65*Vv)+.03*fbm(np.stack([S.ravel()*L*2, Vv.ravel()*1.5, 0*S.ravel()], 1), 1, 3, seed).reshape(S.shape)
        z1 = np.broadcast_to(z1, (nu,)); sheet(name, np.stack([p[None, :, 0]+n[None, :, 0]*d, p[None, :, 1]+n[None, :, 1]*d, z1[None]-(z1[None]-z0)*Vv], -1), m, uv=np.stack([S*L, 1-Vv], -1), flip=flip)
    curtain('cur_back', [[-1.66, 1.93, 0], [-.5, 1.95, 0], [.6, 1.95, 0], [1.68, 1.93, 0]], .02, zr(1.93)-.02, M['cloth_w'], .03, 3, seed=1, flip=True); curtain('cur_L', [[-1.40, .42, 0], [-1.42, .9, 0], [-1.50, 1.4, 0], [-1.62, 1.92, 0]], .03, np.linspace(zr(.42)-.03, zr(1.92)-.03, 120), M['tarp_white'], .030, 3.6, seed=3)
    curtain('cur_L2', [[-1.78, .50, 0], [-1.60, .46, 0], [-1.40, .44, 0]], .03, 1.98, M['tarp_white'], .02, 5, nu=50, seed=5, flip=True)
    # 白いレジ袋 (幕の前に吊ってある)
    for i, (x, y, z, w, h) in enumerate(((.185, 1.655, 1.53, .16, .30), (.25, 1.625, 1.42, .15, .28))):
        nu, nv = 40, 40; th = np.linspace(0, 2*np.pi, nu, endpoint=False); T, Vv = np.meshgrid(th, np.linspace(0, 1, nv)); wd = w*.5*np.interp(Vv, [0, .12, .25, .5, 1], [.12, .25, .75, 1., .92]); dp = .055*np.interp(Vv, [0, .15, .4, .8, 1], [.15, .3, .8, 1., .12])
        P0 = np.stack([np.cos(T).ravel()*2+i*5, Vv.ravel()*5, np.sin(T).ravel()*2], 1); n1 = np.abs(fbm(P0, 1.5, 4, 3+i)).reshape(T.shape); k = 1-.35*n1; X = x+wd*np.sign(np.cos(T))*np.abs(np.cos(T))**.7*k+.03*Vv*fbm(P0, .6, 2, 9).reshape(T.shape); Y = y+dp*np.sin(T)*k-.02*Vv; Z = z-h*Vv+.02*fbm(P0, 1, 3, 5+i).reshape(T.shape)
        P = np.stack([X, Y, Z], -1).reshape(-1, 3); F = gridf(nu, nv, True).tolist()+[tuple(range((nv-1)*nu, nv*nu))]; obj(f'bag{i}', P, F, M['bag'], np.zeros((len(P), 2))); tube(f'bagh{i}', spline([[x, y, z-.005], [x+.012, y+.02, z+.07], [x-.01, 1.74, 1.68-.02*i]], 10), .004, M['bag'], 6)

def tarps(M):
    """右の白い幕(風よけ): 前柱に結んで奥へ張る。布の計算でしわを作る"""
    n = 60; u, v = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, n)); idx = lambda i, j: i*n+j
    def quad(A, B, C, D): A, B, C, D = [np.array(q, float) for q in (A, B, C, D)]; return (A*(1-u)[..., None]+B*u[..., None])*(1-v)[..., None]+(D*(1-u)[..., None]+C*u[..., None])*v[..., None]
    def smooth_noise(k, sd, a): q = np.stack([u.ravel()*k, v.ravel()*k*1.3, 0*u.ravel()], 1); return a*fbm(q, 1, 2, sd).reshape(u.shape)
    P = quad((1.325, -.005, 1.06), (1.665, .93, 1.86), (1.88, .98, .02), (1.325, -.03, .03)); bul = np.sin(np.pi*u)*np.sin(np.pi*(.12+.8*v)); P[..., 0] += .16*bul+smooth_noise(2.2, 1, .05)*bul; P[..., 1] -= .05*bul+smooth_noise(2.6, 5, .05)*bul
    o = sheet('tarp_R', P, M['tarp_white'], uv=np.stack([u*1.1, 1-v], -1), flip=True); pin = [idx(int(i*(n-1)), 0) for i in (0, .1, .34, .56, .97, 1)]+[idx(0, j) for j in (n//4, n//2, 3*n//4, n-1)]+[idx(i, n-1) for i in (n//3, 2*n//3, n-1)]+[idx(n-1, j) for j in (n//3, 2*n//3)]
    cloth(o, pin, 30, .22, 22, 9., air=6, gravity=.6); subdiv(o)
    P = quad((2.10, -.09, 1.62), (1.90, .75, 1.78), (1.72, .50, .03), (2.09, -.1, .72)); bul = np.sin(np.pi*u)*np.sin(np.pi*v); P[..., 1] -= .06*bul+smooth_noise(2.4, 7, .06)*bul; P[..., 0] -= smooth_noise(2.4, 8, .05)*bul
    o = sheet('tarp_N', P, M['tarp_white'], uv=np.stack([u*1.1, 1-v], -1)); cloth(o, [idx(i, 0) for i in (0, n//3, 2*n//3, n-1)]+[idx(0, j) for j in (n//2, n-1)]+[idx(n-1, n-1), idx(n//2, n-1)], 30, .22, 22, 9., air=6, gravity=.6); subdiv(o)
    T = bpy.data.objects['tarp_R']; t = BVHTree.FromPolygons([tuple(v) for v in verts(T)], [tuple(p.vertices) for p in T.data.polygons])      # 風よけに突き抜けた横のれんと房は外側へ逃がす
    for nm in ('valance_R', 'valance_bR', 'fringe_R'):
        f = bpy.data.objects[nm]; V = verts(f); k = 0
        for i, p in enumerate(V):
            r = t.ray_cast(Vector((p[0]-.012, *p[1:])), Vector((1, 0, 0)), .12)
            if r[0] is not None: V[i, 0] = r[0][0]+(.010 if nm == 'valance_R' else .007); k += 1
        setv(f, V); print(nm, 'tucked', k)
    # 左: 網入りの透明ビニール
    A, B, C, D = [np.array(v, float) for v in ((-2.12, .10, 1.74), (-1.40, .12, 1.66), (-1.42, .10, .34), (-2.15, .06, .13))]; P = (A*(1-u)[..., None]+B*u[..., None])*(1-v)[..., None]+(D*(1-u)[..., None]+C*u[..., None])*v[..., None]; P += .005*RS.randn(*P.shape); P[..., 1] += .05*np.sin(np.pi*u)*v
    o = sheet('vinyl', P, M['clear'], uv=np.stack([u*.75, 1-v*1.5], -1), flip=True); cloth(o, [idx(0, j) for j in range(0, n, 11)]+[idx(n-1, 0), idx(n-1, n-1), idx(n//2, 0), idx(n//2, n-1), idx(n//4, 0), idx(3*n//4, n-1)], 36, .2, 14, 1.5, air=3); subdiv(o)
    box('plank_r1', 1.36, -.06, 0, 1.68, .16, .022, M['yellow'] if 0 else M['wood'], .002); box('plank_r2', 1.40, -.03, .022, 1.62, .12, .055, M['wood'], .003); tube('nei_post', [[2.10, -.09, 0], [2.10, -.09, 2.3]], .015, M['steel_pipe'], 12)

def cylinder(name, M, x, y, h=.70, r=.18, txt=None):
    lathe(name, [[r*.93, .0], [r*.95, .03], [r*.8, .04], [r*.97, .05], [r, .09], [r, h-.09], [r*.93, h-.035], [r*.7, h], [r*.3, h+.015], [0, h+.017]], M['cyl'], 48, (x, y, 0)); V, F, U = tubeg([[x, y, h-.01], [x, y, h+.12]], r*.52, 32, cap=False); o = obj(name+'c', V, F, M['cyl'], U); solid(o, .004); lathe(name+'v', [[.02, 0], [.02, .06], [.03, .065], [.03, .085], [0, .09]], M['steel_pipe'], 16, (x, y, h+.01))
    tube(name+'h', spline([[x+.02, y-.02, h+.06], [x+.1, y-.12, h+.03], [x+.16, y-.17, h-.25], [x+.2, y-.1, .1], [x+.35, y+.05, .02]], 24), .006, mat('hose', '#c45a1c', rough=.5), 8)

def side_things(M):
    cylinder('cyl1', M, -2.0, .72); cylinder('cyl2', M, -1.72, .98, .62, .16); cylinder('cyl3', M, 2.14, .92, .66, .175); lathe('cone', [[.15, 0], [.13, .2], [.07, .45], [.025, .62], [0, .63]], mat('greynet', '#5c6266', rough=.8), 28, (-2.16, 1.05, .62)); box('cone_b', -2.36, .9, 0, -1.95, 1.25, .62, M['foam'], .01)
    # 消火器
    x, y = -1.47, .15; lathe('ext', [[.044, 0], [.048, .006], [.048, .012], [.0475, .27], [.044, .295], [.028, .315], [.015, .322], [.015, .335], [0, .336]], M['ext_red'], 40, (x, y, .004)); box('ext_l', x-.022, y-.0495, .13, x+.022, y-.047, .22, M['paper'], 0); box('ext_h', x-.012, y-.03, .345, x+.012, y+.045, .356, M['steel_black'], .002); box('ext_h2', x-.010, y-.035, .37, x+.010, y+.05, .378, M['steel_black'], .002); lathe('ext_v', [[.014, 0], [.014, .03], [0, .032]], M['steel_pipe'], 16, (x, y, .335)); tube('ext_t', spline([[x, y-.02, .35], [x+.02, y-.04, .39], [x-.01, y-.045, .41], [x-.03, y-.03, .37]], 12), .003, M['yellow'], 6)
    tube('ext_hose', spline([[x-.015, y, .35], [x-.055, y-.01, .34], [x-.062, y-.02, .25], [x-.057, y-.02, .14]], 16), .0075, M['rubber'], 8)
    # 地面に垂れたひも
    P = bow((-2.17, -.02, .10), (1, 0, 0), .09)+bow((2.10, -.12, .70), (1, .1, 0), .07); 
    for k in range(4): a = np.array([-2.17, -.03, .06]); P.append(tubeg(spline([a, a+[RS.uniform(-.1, .1), -.05, -.05], a+[RS.uniform(-.25, .25), RS.uniform(-.15, -.05), -.055], a+[RS.uniform(-.3, .35), RS.uniform(-.2, 0), -.055]], 14), .003, 5))
    V, F, U = merge(P); obj('strings_l', V, F, M['string'], U)

def hanging_squid(M):
    """左の柱の脇に吊るした, 袋入りの飾りイカ (胴が下)"""
    sq = mat('decosquid', '#c9682a', rough=.3, coat=.5, vcol='Col'); x, y = -1.485, .085; n = 60; t = np.linspace(0, 1, n); z = 1.235-t*.165; r = .030*np.interp(t, [0, .08, .35, .7, .92, 1], [.72, .98, 1.08, .86, .35, .02]); V, F, U = tubeg(np.stack([0*t+x, 0*t+y, z], 1), r, 28); c = np.ones((len(V), 3))*np.array(lin('#d87a35')); st = (np.sin((V[:, 2]-1.07)*2*np.pi/.036) > .72); c[st] = lin('#f2c89a'); c *= (1+.18*fbm(V, 60, 3, 1))[:, None]; obj('ds_b', V, F, sq, U, col=np.clip(c, 0, 1))
    a = np.array([[0, .0], [.055, -.028], [.062, -.045], [.03, -.075], [0, -.094]]); c2 = np.array([a[i] for i in range(5)]); 
    for s in (1, -1): p = spline(np.c_[c2[:, 0]*s, c2[:, 1]], 16); V = np.array([[x+q[0]*k, y-.004*(1-k), 1.15+q[1]*1.0-(1-k)*0] for k in np.linspace(0, 1, 5) for q in p]); o = obj(f'ds_f{s}', V, gridf(16, 5), sq, np.zeros((len(V), 2)), col=np.ones((len(V), 3))*np.array(lin('#cf6d2c'))); solid(o, .006)
    P = []
    for k in range(8): a = k/8*6.283; P.append(tubeg(spline([[x+.014*math.cos(a), y+.014*math.sin(a), 1.23], [x+.02*math.cos(a), y+.02*math.sin(a), 1.275], [x+.010*math.cos(a+.4), y+.01*math.sin(a+.4), 1.33], [x+.004*math.cos(a), y+.004*math.sin(a), 1.36]], 14), np.linspace(.0055, .002, 14), 8))
    V, F, U = merge(P); obj('ds_t', V, F, sq, U, col=np.ones((len(V), 3))*np.array(lin('#d9803a'))); tube('ds_s', [[x, y, 1.35], [x-.003, y, 1.6], [x, y, zr(y)-.05]], .0022, M['rubber'], 6)
    nu, nv = 28, 26; T, Vv = np.meshgrid(np.linspace(0, 2*np.pi, nu, endpoint=False), np.linspace(0, 1, nv)); R0 = np.interp(Vv, [0, .1, .4, .8, 1], [.006, .03, .046, .066, .03]); Pn = np.stack([np.cos(T).ravel(), Vv.ravel()*6, np.sin(T).ravel()], 1); R0 = R0*(1+.35*fbm(Pn, 1.6, 3, 2).reshape(T.shape)); obj('ds_bag', np.stack([x+R0*np.cos(T), y+.6*R0*np.sin(T), 1.365-.335*Vv], -1).reshape(-1, 3), gridf(nu, nv, True), M['clearplastic'], np.zeros((nu*nv, 2)))

def build():
    CUR[0] = 'stall'; M = mats(); valance(M); roof(M); frame_posts(M); counter(M); cooking(M); bulbs(M); rear(M); tarps(M); side_things(M); hanging_squid(M); return M
