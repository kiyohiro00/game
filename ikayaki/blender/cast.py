"""人の部品(pkl)を Blender に並べる。材質の一覧もここ"""
from kit import *
import human as H, pickle, cv2
PT = os.environ.get('IKA_PTEX', os.path.join(TEX, 'people'))
def skin_tex(name, skin, tint, hairline, Vuv):
    """MakeHuman(CC0)の肌に, 髪の生えぎわの下地と毛穴の細かいむらを足す"""
    f = f'{PT}/skin_{name}.png'
    if os.path.exists(f): return f
    src = glob_(f'{H.MH}/skins/{skin}/textures/*'); im = cv2.imread(src).astype(np.float32)/255; S = 1024; im = cv2.resize(im, (S, S), interpolation=cv2.INTER_CUBIC); im = np.clip(im, 0, 1); r = np.random.RandomState(3); n = r.randn(S, S).astype(np.float32); d = cv2.GaussianBlur(n, (0, 0), 1.0)*2.2-cv2.GaussianBlur(n, (0, 0), 2.5)*3; b = cv2.GaussianBlur(n, (0, 0), 14)*14; im *= (1+.030*d+.03*b)[..., None]; im *= np.array(tint[::-1], np.float32)
    if hairline:
        line, col, k = hairline; h, ids, uv, F = Vuv; f_ = h.scalp_f(h.V[ids], line); M = np.zeros((S, S), np.float32); p = np.stack([uv[:, 0]*S, (1-uv[:, 1])*S], 1); e = h.W[ids, H.BI['head']] > .5; ear = np.isin(ids, h.ear_ids)
        m = np.clip((f_+.004)/.012, 0, 1)*e*~ear
        for q in F:
            if m[list(q)].max() > 0: cv2.fillConvexPoly(M, np.round(p[list(q)]*8).astype(int), float(m[list(q)].mean()), cv2.LINE_AA, 3)
        M = cv2.GaussianBlur(M, (0, 0), 3.0)*(.35+.65*k); M *= np.clip(.99+.10*d, .82, 1); c = np.array(lin(col))[::-1]; c = np.where(c <= .0031308, c*12.92, 1.055*c**(1/2.4)-.055); im = im*(1-M[..., None])+c*M[..., None]
    os.makedirs(PT, exist_ok=True); cv2.imwrite(f, (np.clip(im, 0, 1)*255).astype(np.uint8)); return f
def glob_(p): import glob; return sorted(glob.glob(p))[0]
PM = dict(knit_navy=dict(color='#23283a', rough=.88, sheen=.35, nor='knit_n.png', ns=.28), rib_navy=dict(color='#1f2434', rough=.9, sheen=.35, nor='rib_n.png', ns=.5), gingham=dict(tex='gingham.png', rough=.8, sheen=.2, nor='weave_n.png', ns=.35), badge=dict(tex='badge.png', rough=.8, atex=True), samue=dict(color='#7f5446', rough=.86, sheen=.3, nor='weave_n.png', ns=.28), samue_band=dict(color='#734b3e', rough=.86, sheen=.3, nor='weave_n.png', ns=.28),
    shirt_gray=dict(color='#c9c7c6', rough=.85, nor='weave_n.png', ns=.4), armcover=dict(color='#15161b', rough=.75, sheen=.3, nor='knit_n.png', ns=.15), glove=dict(color='#ece9e2', rough=.9, sheen=.3, nor='knit_n.png', ns=.35), mask=dict(color='#f1efec', rough=.85, transl=.12), jacket_brown=dict(color='#69483a', rough=.8, sheen=.25, nor='weave_n.png', ns=.5), pants_gray=dict(color='#3a3a3e', rough=.85, nor='weave_n.png', ns=.5), pants_black=dict(color='#1b1b1f', rough=.85, sheen=.2, nor='weave_n.png', ns=.5), pants_charcoal=dict(color='#34353a', rough=.88, sheen=.2, nor='weave_n.png', ns=.5), pants_navy=dict(color='#232a3e', rough=.86, nor='weave_n.png', ns=.5),
    knit_black=dict(color='#1c1c20', rough=.92, sheen=.4, nor='knit_n.png', ns=.4), sweat_gray=dict(color='#a9a8a8', rough=.9, sheen=.3, nor='knit_n.png', ns=.35), jersey_black=dict(color='#2a2e3a', rough=.85, sheen=.15, nor='weave_n.png', ns=.35), parka_olive=dict(color='#565a41', rough=.86, sheen=.2, nor='weave_n.png', ns=.55), knit_red=dict(color='#8e2a26', rough=.92, sheen=.4, nor='knit_n.png', ns=.4), coat_beige=dict(color='#a98d6c', rough=.88, sheen=.3, nor='weave_n.png', ns=.6), white_tape=dict(color='#e8e6e2', rough=.7), frame_black=dict(color='#17120f', rough=.25, coat=.6), lens=dict(color='#ffffff', rough=.02, alpha=.10, spec=.9))
def strands(g, al, fine):
    """髪の絵から毛の流れる向きを読み, その向きに引きのばした細かいむら(毛筋)を作る。平均0, ばらつき1"""
    q = np.where(al, g, g[al].mean()).astype(np.float32); q = (q-cv2.GaussianBlur(q, (0, 0), 12))/(np.sqrt(cv2.GaussianBlur((q-cv2.GaussianBlur(q, (0, 0), 12))**2, (0, 0), 12))+2); X, Y = cv2.Sobel(q, cv2.CV_32F, 1, 0), cv2.Sobel(q, cv2.CV_32F, 0, 1); w = al.astype(np.float32); B = lambda a: cv2.GaussianBlur(a*w, (0, 0), 9)
    th = .5*np.arctan2(2*B(X*Y), B(X*X)-B(Y*Y))+np.pi/2; c, s = np.cos(th).astype(np.float32), np.sin(th).astype(np.float32); N = g.shape[0]; yy, xx = np.mgrid[:N, :N].astype(np.float32); rng = np.random.default_rng(3); no = sum(k*cv2.resize(rng.normal(size=(N//r, N//r)).astype(np.float32), (N, N), interpolation=cv2.INTER_CUBIC) for r, k in (((1, 1.5), (2, .8)) if fine else ((2, 1.), (4, .9)))); o = no.copy()
    for sg in (1, -1):
        x, y, dx, dy = xx.copy(), yy.copy(), c*sg, s*sg
        for i in range(34):
            x += dx*1.5; y += dy*1.5; o += cv2.remap(no, x, y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)*(1-i/34); cx, cy = (cv2.remap(a, x, y, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REFLECT) for a in (c, s)); f = np.where(cx*dx+cy*dy < 0, -1, 1).astype(np.float32); dx, dy = cx*f, cy*f
    o -= cv2.GaussianBlur(o, (0, 0), 14); return np.clip(o/o[al].std(), -2.2, 2.2).astype(np.float32)
def pmat(p, m, h=None, F=None):
    if 'skin' in m: f = skin_tex(p['name'], m['skin'], m['tint'], m['hairline'], (h, h.sk_ids, h.sk_uv, F)); return mat('skin_'+p['name'], tex=f, rough=.48, spec=.45, sss=.22, nor='pore_n.png', nrep=7, ns=.10)
    if 'hairmesh' in m:
        nm = m.get('name', m['tex']); f, fn = f'{PT}/{nm}.png', f"{PT}/strand_{m['tex']}_n.png"
        if not os.path.exists(f) or not os.path.exists(fn):
            im = cv2.imread(glob_(f"{H.MH}/proxies/hair/{m['tex']}/textures/*"), -1).astype(np.float32); im = np.clip(cv2.resize(im, (1024, 1024), interpolation=cv2.INTER_CUBIC), 0, 255); g = im[..., :3].mean(2); al = im[..., 3] > 128; lg = m['tex'][:4] in ('long', 'bob0'); d = strands(g, al, lg); g = g*np.exp((.20 if lg else .25)*d)
            im[..., :3] = np.clip((g/max(g[al].mean(), 1))[..., None]*np.array(m['tint'][::-1])*110, 0, 255); os.makedirs(PT, exist_ok=True); cv2.imwrite(f, im.astype(np.uint8))
            hh = cv2.GaussianBlur(d, (0, 0), .5 if lg else .9); n = np.stack([-cv2.Sobel(hh, cv2.CV_32F, 1, 0)/8, cv2.Sobel(hh, cv2.CV_32F, 0, 1)/8, np.full_like(hh, .55)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); cv2.imwrite(fn, cv2.resize(((n*.5+.5)*255)[..., ::-1], (512, 512), interpolation=cv2.INTER_AREA).astype(np.uint8))
        return mat('hm_'+nm, tex=f, atex=True, rough=.52, spec=.36, nor=fn, ns=.16 if m['tex'][:4] in ('long', 'bob0') else .6)
    if 'tex' in m:
        t = m['tex']; pre = H.MH+'/proxies/'
        if t == 'brown_eye':
            f = f'{PT}/brown_eye_d.png'
            if not os.path.exists(f): im = cv2.imread(glob_(pre+'eyes/HighPolyEyes/textures/brown_eye.png'), -1).astype(np.float32); c = im[..., :3]; sat = (c.max(2)-c.min(2))/np.maximum(c.max(2), 1); k = np.clip((sat-.28)/.2, 0, 1)[..., None]; im[..., :3] = c*(1-k*.55); cv2.imwrite(f, np.clip(im, 0, 255).astype(np.uint8))      # 黒に近い茶色の目
            return mat('eye', tex=f, atex=True, rough=.06, spec=.6, coat=.5, coat_r=.02)
        if t == 'lash': return mat('lash', tex=glob_(pre+'eyelashes/eyelashes02/textures/*'), atex=True, rough=.5)
        if t.startswith('eyebrow'): return mat(t, tex=glob_(pre+f'eyebrows/{t}/textures/*'), atex=True, rough=.6)
        return mat(t, tex=glob_(pre+f'clothes/{t}/textures/*diffuse*'), rough=.5)
    return mat(m['mat'], **PM[m['mat']])
class Actor:
    def __init__(s, d, name):
        s.d = p = pickle.load(open(f'{d}/{name}.pkl', 'rb')); s.h = h = H.Human(p['tall'], **p['k']); s.name = name; sk = p['parts'][0]; from people import Person; q = object.__new__(Person); q.h = h; q.HV = h.V; h.scalp_f = q.scalp; h.ear_ids = q.ears(); h.sk_uv = sk['uv']; i, _, _ = h.part(('body',), None); t = {tuple(np.round(v, 5)): k for k, v in enumerate(h.V[:13380])}; h.sk_ids = s._ids(sk, h); s.obs = []
        for x in p['parts']:
            if x['name'] == 'tie': continue                  # 腰ひもは前からは見えない
            o = obj(f"{name}_{x['name']}", x['V'], x['F'], pmat(p, x['mat'], h, x['F']), x['uv'], col=x['col'], c='people'); s.obs.append((o, x))
    def _ids(s, sk, h):
        from scipy.spatial import cKDTree; return cKDTree(h.V[:13380]).query(sk['V'])[1]
    def pose(s, P=None, RX=None, lid=0.):
        RX = RX or s.h.pose(P); M = s.h.mats(*RX)
        for o, x in s.obs:
            V = x['V'].astype(float)+(x['morph']*lid if x['morph'] is not None and lid else 0); m = np.einsum('nb,bij->nij', x['W'], M); setv(o, np.einsum('nij,nj->ni', m[:, :, :3], V)+m[:, :, 3])
        return RX
