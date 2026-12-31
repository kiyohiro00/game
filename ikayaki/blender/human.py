"""人の体。MakeHuman / MPFB の CC0 メッシュを年齢・体格のターゲットで変形し, 骨格・IK・スキニングを numpy で行う。
座標は kit.py と同じ(m, Z上, 人の正面は -Y, 本人の左が +X)。"""
import os, json, gzip, glob, functools, numpy as np
MPFB = os.environ['IKA_MPFB']; MH = os.environ['IKA_MH']      # anny の data/mpfb2, makehuman-data の public/data
AX = lambda v: np.stack([v[..., 0], -v[..., 2], v[..., 1]], -1)*.1
nrm = lambda v: v/(np.linalg.norm(v, axis=-1, keepdims=True)+1e-12)

@functools.lru_cache(None)
def base():
    V, T, F, FT, G, g = [], [], [], [], [], ''
    for l in open(MPFB+'/3dobjs/base.obj'):
        p = l.split()
        if not p: continue
        if p[0] == 'v': V.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': T.append([float(x) for x in p[1:3]])
        elif p[0] == 'g': g = p[1]
        elif p[0] == 'f': q = [x.split('/') for x in p[1:]]; F.append([int(x[0])-1 for x in q]); FT.append([int(x[1])-1 for x in q]); G.append(g)
    return np.array(V), np.array(T), F, FT, np.array(G)
@functools.lru_cache(None)
def target(rel):
    I, D = [], []
    for l in gzip.open(f'{MPFB}/targets/{rel}.target.gz', 'rt'):
        p = l.split()
        if len(p) == 4 and p[0][0] != '#': I.append(int(p[0])); D.append([float(x) for x in p[1:]])
    return np.array(I, int), np.array(D).reshape(-1, 3)
def shape(gender, age, muscle=.5, weight=.5, height=.5, prop=.5, extra=(), race='asian'):
    """age: 0.5=25才, 1.0=90才"""
    V = base()[0].copy()
    def add(rel, w):
        if abs(w) > 1e-4: i, d = target(rel); V[i] += w*d
    gs = {'male': gender, 'female': 1-gender}; ag = {'young': 1-(age-.5)*2, 'old': (age-.5)*2}; ms = {'minmuscle': max(0, 1-2*muscle), 'averagemuscle': 1-abs(2*muscle-1), 'maxmuscle': max(0, 2*muscle-1)}; ws = {'minweight': max(0, 1-2*weight), 'averageweight': 1-abs(2*weight-1), 'maxweight': max(0, 2*weight-1)}
    for g, a in gs.items():
        for y, b in ag.items():
            if a*b <= 0: continue
            add(f'macrodetails/{race}-{g}-{y}', a*b)
            for m, c in ms.items():
                for w, d in ws.items():
                    k = a*b*c*d
                    if k <= 0: continue
                    add(f'macrodetails/universal-{g}-{y}-{m}-{w}', k)
                    if height != .5: add(f'macrodetails/height/{g}-{y}-{m}-{w}-'+('max' if height > .5 else 'min')+'height', k*abs(height-.5)*2)
                    if prop != .5: add(f'macrodetails/proportions/{g}-{y}-{m}-{w}-'+('ideal' if prop > .5 else 'uncommon')+'proportions', k*abs(prop-.5)*2)
    for rel, w in extra: add(rel, w)
    return V

def rot(axis, a):
    x, y, z = nrm(np.asarray(axis, float)); c, s = np.cos(a), np.sin(a); C = 1-c
    return np.array([[c+x*x*C, x*y*C-z*s, x*z*C+y*s], [y*x*C+z*s, c+y*y*C, y*z*C-x*s], [z*x*C-y*s, z*y*C+x*s, c+z*z*C]])
def euler(yaw=0, pitch=0, roll=0):
    """yaw>0: 本人の左を向く, pitch>0: 前(下)へ倒す, roll>0: 本人の左へ傾く"""
    return rot((0, 0, 1), yaw)@rot((1, 0, 0), pitch)@rot((0, 1, 0), roll)
def fr(d, n): d = nrm(np.asarray(d, float)); n = np.asarray(n, float); n = nrm(n-d*(n@d)); return np.stack([d, n, np.cross(d, n)], 1)
def quat(R):
    t = np.trace(R)
    if t > 0: s = np.sqrt(t+1)*2; q = [(R[2, 1]-R[1, 2])/s, (R[0, 2]-R[2, 0])/s, (R[1, 0]-R[0, 1])/s, s/4]
    else:
        i = int(np.argmax(np.diag(R))); j, k = (i+1) % 3, (i+2) % 3; s = np.sqrt(max(1e-12, 1+R[i, i]-R[j, j]-R[k, k]))*2; q = [0]*4; q[i] = s/4; q[j] = (R[j, i]+R[i, j])/s; q[k] = (R[k, i]+R[i, k])/s; q[3] = (R[k, j]-R[j, k])/s
    return np.array(q)/np.linalg.norm(q)
RIG = json.load(open(MPFB+'/rigs/standard/rig.game_engine.json')); WGT = json.load(open(MPFB+'/rigs/standard/weights.game_engine.json'))['weights']
def _order():
    o = []
    def go(n): o.append(n); [go(k) for k in sorted(RIG) if RIG[k]['parent'] == n]
    [go(k) for k in RIG if not RIG[k]['parent']]; return o
BONES = _order(); PAR = {b: RIG[b]['parent'] or None for b in BONES}
for s in 'lr': BONES += ['twist_'+s, 'eye_'+s]; PAR['twist_'+s] = 'lowerarm_'+s; PAR['eye_'+s] = 'head'
BI = {b: i for i, b in enumerate(BONES)}; NB = len(BONES)

class Human:
    def __init__(s, tall, **k):
        V = shape(**k); body = V[:13380]; k_ = tall/(body[:, 1].max()-body[:, 1].min()); V = AX(V); V[:, 2] -= V[:13380, 2].min(); s.scale = k_*10; V *= k_*10; s.V = V; s.k = k; s.height = tall
        jc = {}; _, _, F, _, G = base()
        for g in set(G):
            if g.startswith('joint'): jc[g] = V[np.unique(np.concatenate([F[i] for i in np.nonzero(G == g)[0]]))].mean(0)
        s.jc = jc; H, T = {}, {}
        for b, r in RIG.items():
            for e, D in (('head', H), ('tail', T)):
                q = r[e]; D[b] = jc[q['cube_name']] if q['strategy'] == 'CUBE' else V[q['vertex_index']] if q['strategy'] == 'VERTEX' else V[q['vertex_indices']].mean(0)
        for sd in 'lr': H['eye_'+sd] = jc[f'joint-{sd}-eye']; T['eye_'+sd] = H['eye_'+sd]+[0, -.02, 0]; H['twist_'+sd] = (H['lowerarm_'+sd]+H['hand_'+sd])/2; T['twist_'+sd] = H['hand_'+sd]
        s.H = np.array([H[b] for b in BONES]); s.T = np.array([T[b] for b in BONES]); W = np.zeros((len(V), NB))
        for b, w in WGT.items():
            if w: a = np.array(w); W[a[:, 0].astype(int), BI[b]] = a[:, 1]
        for sd in 'lr':                                         # 前腕のねじれ用の骨へ重みを分ける
            a, b = s.H[BI['lowerarm_'+sd]], s.H[BI['hand_'+sd]]; t = np.clip((V-a)@(b-a)/((b-a)@(b-a)), 0, 1); w = W[:, BI['lowerarm_'+sd]].copy(); q = np.clip((t-.1)/.85, 0, 1); W[:, BI['twist_'+sd]] = w*q; W[:, BI['lowerarm_'+sd]] = w*(1-q)
        z = W.sum(1) < 1e-6; W[z, BI['head']] = 1
        eye = [np.unique(np.concatenate([F[i] for i in np.nonzero(G == f'helper-{sd}-eye')[0]])) for sd in 'lr']; W[eye[0]] = 0; W[eye[0], BI['eye_l']] = 1; W[eye[1]] = 0; W[eye[1], BI['eye_r']] = 1
        s.W = W/W.sum(1, keepdims=True); s._rest()
    def h(s, b): return s.H[BI[b]]
    def _rest(s):
        s.r = {}
        for sd in 'lr':
            sg = 1 if sd == 'l' else -1; S, E, W_ = s.h('upperarm_'+sd), s.h('lowerarm_'+sd), s.h('hand_'+sd); u, l = nrm(E-S), nrm(W_-E); n = nrm(np.cross(u, (0, -1, 0))); m = nrm(s.h('middle_01_'+sd)-W_); ac = s.h('pinky_01_'+sd)-s.h('index_01_'+sd); p = nrm(np.cross(m, ac)*-sg)   # p: 手のひらの向き
            s.r['arm'+sd] = dict(u=u, l=l, n=n, f=m, p=p, lu=np.linalg.norm(E-S), ll=np.linalg.norm(W_-E))
            S, E, W_ = s.h('thigh_'+sd), s.h('calf_'+sd), s.h('foot_'+sd); u, l = nrm(E-S), nrm(W_-E); s.r['leg'+sd] = dict(u=u, l=l, n=nrm(np.cross(u, (0, 1, 0))), lu=np.linalg.norm(E-S), ll=np.linalg.norm(W_-E))
    # --- ポーズ -------------------------------------------------------
    def pose(s, P):
        """P: pelvis(pos), pyaw, pitch, proll, spine=(前屈,ひねり,横), neck, head=(yaw,pitch,roll)絶対, hand_l/r=dict(pos,f,p,curl,elbow), foot_l/r=dict(pos,yaw,pitch), look"""
        R = np.tile(np.eye(3), (NB, 1, 1)); X = np.zeros((NB, 3)); done = set(); I = BI
        def setw(b, Rw): i = I[b]; p = PAR[b]; R[i] = Rw; X[i] = X[I[p]]+R[I[p]]@(s.H[i]-s.H[I[p]]) if p else s.H[i]; done.add(b)
        R0 = euler(P.get('pyaw', 0), P.get('pitch', 0), P.get('proll', 0)); setw('Root', np.eye(3)); setw('pelvis', R0); off = np.asarray(P['pelvis'], float)-X[I['pelvis']]; X[I['pelvis']] += off
        b, tw, sd_ = P.get('spine', (0, 0, 0)); Rs = R0
        for i, w in enumerate((.25, .4, .35)): Rs = Rs@euler(tw*w, b*w, sd_*w); setw(f'spine_0{i+1}', Rs)
        hy, hp, hr = P.get('head', (0, 0, 0)); Rh = euler(hy, hp, hr); Rr = Rs.T@Rh; q = quat(Rr); a = 2*np.arccos(np.clip(abs(q[3]), 0, 1)); ax = q[:3]*np.sign(q[3] or 1); Rn = Rs@(rot(ax, a*.45) if a > 1e-4 else np.eye(3)); setw('neck_01', Rn); setw('head', Rh)
        ex, ey = P.get('gaze', (0, 0))
        for sd in 'lr': setw('eye_'+sd, Rh@euler(ex, ey, 0))
        for sd in 'lr':
            sg = 1 if sd == 'l' else -1; q = s.r['arm'+sd]; Tg = P['hand_'+sd]; pos = np.asarray(Tg['pos'], float); setw('clavicle_'+sd, Rs); setw('upperarm_'+sd, Rs); S = X[I['upperarm_'+sd]]; d = pos-S; rch = np.linalg.norm(d)/(q['lu']+q['ll']); v = Rs.T@nrm(d); up = np.clip((v[2]+.25)*.5, 0, .5)+np.clip(rch-.85, 0, .3); Rc = Rs@rot((0, -1*sg, 0), up*.8)@rot((0, 0, -sg), np.clip(-v[1]*rch-.4, 0, .5)*.6); setw('clavicle_'+sd, Rc); setw('upperarm_'+sd, Rs); S = X[I['upperarm_'+sd]]
            u, l = s._ik(S, pos, q['lu'], q['ll'], np.asarray(Tg.get('elbow', (sg*.6, .5, -.7)), float)); n = np.cross(u, l); n = n if np.linalg.norm(n) > 1e-3 else np.cross(u, (0, -1, 0)); Ru = fr(u, n)@fr(q['u'], q['n']).T; setw('upperarm_'+sd, Ru); Rl = fr(l, n)@fr(q['l'], q['n']).T; setw('lowerarm_'+sd, Rl)
            Rh_ = fr(Tg['f'], Tg['p'])@fr(q['f'], q['p']).T if 'f' in Tg else Rl@rot(q['l'], Tg.get('tw', 0))
            D = Rl.T@Rh_; w = quat(D); ta = 2*np.arctan2(w[:3]@q['l'], w[3]); ta = (ta+np.pi) % (2*np.pi)-np.pi; setw('twist_'+sd, Rl@rot(q['l'], ta)); setw('hand_'+sd, Rh_); s._fingers(sd, sg, Tg, q, R, setw)
            q = s.r['leg'+sd]; Tg = P['foot_'+sd]; setw('thigh_'+sd, R0); S = X[I['thigh_'+sd]]; yaw = Tg.get('yaw', 0); kn = euler(P.get('knee', yaw))@np.array([sg*.12, -1, .1]); u, l = s._ik(S, np.asarray(Tg['pos'], float), q['lu'], q['ll'], kn); n = np.cross(u, l); n = n if np.linalg.norm(n) > 1e-3 else np.cross(u, -kn); setw('thigh_'+sd, fr(u, n)@fr(q['u'], q['n']).T); setw('calf_'+sd, fr(l, n)@fr(q['l'], q['n']).T); Rf = euler(yaw, Tg.get('pitch', 0)); setw('foot_'+sd, Rf); setw('ball_'+sd, Rf@euler(0, Tg.get('toe', 0)))
        return R, X
    def _ik(s, S, W, a, b, pole):
        d = W-S; L = np.linalg.norm(d); L_ = min(L, (a+b)*.998); d = d/L; c = np.clip((a*a+L_*L_-b*b)/(2*a*L_), -1, 1); pole = pole-d*(pole@d); pole = nrm(pole); E = S+d*a*c+pole*a*np.sqrt(1-c*c); return nrm(E-S), nrm(S+d*L_-E)
    def _fingers(s, sd, sg, Tg, q, R, setw):
        c = Tg.get('curl', .25); c = dict(index=c, middle=c, ring=c, pinky=c) if np.isscalar(c) else dict(zip(('index', 'middle', 'ring', 'pinky'), c)); th = Tg.get('thumb', (.2, .2)); Rh = R[BI['hand_'+sd]]; f0, p0 = q['f'], q['p']; ax = nrm(np.cross(f0, p0)); spread = Tg.get('spread', 0)
        for i, (f, v) in enumerate(c.items()):
            Rk = Rh@rot(p0, spread*(i-1.5)*.12*(-sg))
            for k, w in ((1, 1.05), (2, 1.25), (3, .75)): Rk = Rk@rot(ax, v*w*1.25); setw(f'{f}_0{k}_{sd}', Rk)
        fold, bend = th; d = nrm(s.h('thumb_02_'+sd)-s.h('thumb_01_'+sd)); Rk = Rh@rot(f0, sg*-fold*.9)@rot(p0, sg*fold*.35); setw('thumb_01_'+sd, Rk); hin = nrm(np.cross(d, nrm(f0*.4-nrm(np.cross(f0, p0))*0+p0*.5+nrm(s.h('pinky_01_'+sd)-s.h('index_01_'+sd))*.8)))
        for k in (2, 3): Rk = Rk@rot(hin, bend); setw(f'thumb_0{k}_{sd}', Rk)
    def mats(s, R, X): return np.concatenate([R, (X-np.einsum('bij,bj->bi', R, s.H))[..., None]], 2)
    def skin(s, V, W, RX):
        M = np.einsum('nb,bij->nij', W, s.mats(*RX)); return np.einsum('nij,nj->ni', M[:, :, :3], V)+M[:, :, 3]
    def unskin(s, V, W, RX):
        M = np.einsum('nb,bij->nij', W, s.mats(*RX)); return np.einsum('nij,nj->ni', np.linalg.inv(M[:, :, :3]), V-M[:, :, 3])
    def grip(s, sd, RX, w=.5):
        """手の中心(握った物が通る点)と手の向き"""
        R, X = RX; i = BI['hand_'+sd]; q = s.r['arm'+sd]; m = s.h('middle_01_'+sd)-s.h('hand_'+sd); return X[i]+R[i]@(m*.95+q['p']*.032*s.height/1.65), R[i]@fr(q['f'], q['p'])
    # --- メッシュを取り出す ------------------------------------------
    def part(s, groups=('body',), keep=None):
        """(V添字, UV, 面) UVの継ぎ目で頂点を分ける"""
        _, T, F, FT, G = base(); ids, uv, faces, mp = [], [], [], {}
        for i in np.nonzero(np.isin(G, groups))[0]:
            if keep is not None and not all(keep[v] for v in F[i]): continue
            q = []
            for v, t in zip(F[i], FT[i]):
                if (v, t) not in mp: mp[v, t] = len(ids); ids.append(v); uv.append(T[t])
                q.append(mp[v, t])
            faces.append(tuple(q))
        return np.array(ids), np.array(uv), faces
    def proxy(s, path):
        """MakeHumanのプロキシ(髪, 目, 靴など)を体に合わせる → V, UV, 面, 重み"""
        d = json.load(open(glob.glob(f'{MH}/proxies/{path}/{os.path.basename(path)}.json')[0])); ref = np.array(d['ref_vIdxs']); w = np.array(d['weights']); off = np.array(d['offsets']); V = np.einsum('nk,nkj->nj', w, s.V[ref])+AX(off)*s.scale; W = np.einsum('nk,nkb->nb', w, s.W[ref]); W /= W.sum(1, keepdims=True); uvs = np.array(d['uvs'][0]).reshape(-1, 2); f = d['faces']; i = 0; ids, uv, F, mp = [], [], [], {}
        while i < len(f):
            t = f[i]; i += 1; n = 4 if t & 1 else 3; vi = f[i:i+n]; i += n
            if t & 2: i += 1
            ti = f[i:i+n] if t & 8 else [0]*n; i += n if t & 8 else 0
            if t & 16: i += 1
            if t & 32: i += n
            if t & 64: i += 1
            if t & 128: i += n
            q = []
            for a, b in zip(vi, ti):
                if (a, b) not in mp: mp[a, b] = len(ids); ids.append(a); uv.append(uvs[b])
                q.append(mp[a, b])
            F.append(tuple(q))
        ids = np.array(ids); return V[ids], np.array(uv), F, W[ids]
def neutral(h, x=0, y=0, yaw=0, spread=.1):
    """まっすぐ立つ"""
    f = euler(yaw); z = h.h('pelvis')[2]-.012; c = np.array([x, y, 0]); P = dict(pelvis=c+[0, 0, z], pyaw=yaw, head=(yaw, .05, 0), spine=(.04, 0, 0))
    for sd in 'lr':
        sg = 1 if sd == 'l' else -1; an = h.h('foot_'+sd); P['foot_'+sd] = dict(pos=c+f@np.array([sg*spread, .03, an[2]]), yaw=yaw+sg*.12); S = h.h('upperarm_'+sd); L = h.r['arm'+sd]['lu']+h.r['arm'+sd]['ll']; P['hand_'+sd] = dict(pos=c+f@np.array([S[0]+sg*.09, .0, S[2]-L*.975]), f=f@np.array([sg*.05, -.12, -1]), p=f@np.array([-sg, .25, 0]), curl=.32, thumb=(.25, .25), elbow=f@np.array([sg*.35, 1, 0]))
    return P
