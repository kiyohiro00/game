"""店の3人とお客さん。体は human.py, 服は布の計算でしわを作り, 作業中の姿勢で骨に結びつける。
使い方: python people.py 出力フォルダ 名前   → 名前.pkl (メッシュ・重み・骨)"""
import sys, pickle
from kit import *
import human as H
from mathutils.bvhtree import BVHTree
nrm = H.nrm; ARM = [[H.BI[b+'_'+s] for b in ('upperarm', 'lowerarm', 'twist', 'hand')] for s in 'lr']; LEG = [[H.BI[b+'_'+s] for b in ('thigh', 'calf', 'foot', 'ball')] for s in 'lr']

# ---- メッシュの道具 ------------------------------------------------
def tri(F): return np.array([t for f in F for t in ((f[0], f[1], f[2]),)+(((f[0], f[2], f[3]),) if len(f) == 4 else ())], int)
def clip(V, F, f, *A):
    """f>=0 の側を残して, 境目を面の途中できれいに切る。A: 頂点ごとの属性"""
    out, cut, new, f = [], {}, [], np.where(np.abs(f) < 1e-7, 1e-7, f)
    def mid(a, b):
        k = (min(a, b), max(a, b))
        if k not in cut: cut[k] = len(V)+len(new); t = f[k[0]]/(f[k[0]]-f[k[1]]); new.append((k[0], k[1], t))
        return cut[k]
    for q in F:
        s = [f[i] >= 0 for i in q]
        if all(s): out.append(tuple(q)); continue
        if not any(s): continue
        p = []
        for i in range(len(q)):
            a, b = q[i], q[(i+1) % len(q)]
            if f[a] >= 0: p.append(a)
            if (f[a] >= 0) != (f[b] >= 0): p.append(mid(a, b))
        if len(p) <= 4: out.append(tuple(p))
        else: out += [(p[0], p[i], p[i+1]) for i in range(1, len(p)-1)]
    def ext(X):
        if not new: return X
        a, b, t = (np.array(z) for z in zip(*new)); t = t.reshape((-1,)+(1,)*(X.ndim-1)); return np.concatenate([X, X[a.astype(int)]*(1-t)+X[b.astype(int)]*t])
    V, A = ext(V), [ext(x) for x in A]; u = np.unique(np.concatenate([np.array(q) for q in out])); m = -np.ones(len(V), int); m[u] = np.arange(len(u)); return (V[u], [tuple(m[i] for i in q) for q in out], *[x[u] for x in A])
def weld(V, F, *A):
    k = np.round(V, 6); u, i, inv = np.unique(k, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); F = [tuple(dict.fromkeys(int(inv[j]) for j in q)) for q in F]; return (V[i], [q for q in F if len(q) > 2], *[x[i] for x in A])
def normals(V, F):
    N = np.zeros_like(V); T = tri(F); n = np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]); [np.add.at(N, T[:, k], n) for k in range(3)]; return nrm(N)
def edges(F):
    E = {}
    for q in F:
        for i in range(len(q)): a, b = q[i], q[(i+1) % len(q)]; E.setdefault((min(a, b), max(a, b)), []).append((a, b))
    return E
def loops(F):
    nx = {}; 
    for k, v in edges(F).items():
        if len(v) == 1: nx[v[0][0]] = v[0][1]
    out = []
    while nx:
        a = next(iter(nx)); l = [a]; b = nx.pop(a)
        while b != a and b in nx: l.append(b); b = nx.pop(b)
        out.append(l)
    return sorted(out, key=len, reverse=True)
def smooth(V, F, n, k=.5, w=None):
    e = np.array(list(edges(F))); d = np.zeros(len(V)); np.add.at(d, e[:, 0], 1); np.add.at(d, e[:, 1], 1)
    for _ in range(n): S = np.zeros_like(V); np.add.at(S, e[:, 0], V[e[:, 1]]); np.add.at(S, e[:, 1], V[e[:, 0]]); q = k*(S/d[:, None]-V); V = V+(q if w is None else q*w[:, None])
    return V
def subd(V, F, *A):
    """1回の線形細分(属性も)"""
    E = list(edges(F)); ei = {e: len(V)+i for i, e in enumerate(E)}; a = np.array(E); ext = lambda X: np.concatenate([X, (X[a[:, 0]]+X[a[:, 1]])/2, np.array([X[list(q)].mean(0) for q in F])]); b = len(V)+len(E); O = []
    for i, q in enumerate(F):
        for j in range(len(q)): p, c, n = q[j-1], q[j], q[(j+1) % len(q)]; O.append((ei[min(p, c), max(p, c)], c, ei[min(c, n), max(c, n)], b+i))
    return (ext(V), O, *[ext(x) for x in A])
def bvh(V, F): return BVHTree.FromPolygons([tuple(v) for v in V], [tuple(int(i) for i in q) for q in F])
def nearest(t, P):
    r = [t.find_nearest(Vector(p)) for p in P]; return np.array([x[0] for x in r]), np.array([x[1] for x in r]), np.array([x[2] for x in r])

class Person:
    def __init__(s, name, tall, pose, **k): s.name = name; s.h = H.Human(tall, **k); s.P0 = pose(s.h); s.RX = s.h.pose(s.P0); s.out = []; s.k = k
    def add(s, name, V, F, W, m, uv=None, posed=False, morph=None, col=None, nor=None):
        """V は休めの形。posed=True なら基本姿勢の形で渡す"""
        if posed: V = s.h.unskin(V, W, s.RX)
        s.out.append(dict(name=name, V=np.asarray(V, np.float32), F=F, W=W, mat=m, uv=np.zeros((len(V), 2), np.float32) if uv is None else np.asarray(uv, np.float32), morph=morph, col=col, nor=nor))
    # ---- 体 --------------------------------------------------------
    def body(s, skin, tint=(1, 1, 1), forearm=0., legs=False, brow='eyebrow004', eyes='brown_eye', slit=.0, hairline=None, gloved=False, browtilt=0.):
        h = s.h; V = h.V; W = h.W; arm = W[:, sum(ARM, [])].sum(1); hand = W[:, [H.BI[b] for b in H.BONES if b.split('_')[0] in ('hand', 'index', 'middle', 'ring', 'pinky', 'thumb')]].sum(1); fa = np.zeros(len(V))
        for sd in 'lr': a, b = h.h('lowerarm_'+sd), h.h('hand_'+sd); sg = 1 if sd == 'l' else -1; t = (V-a)@(b-a)/((b-a)@(b-a)); fa = np.maximum(fa, np.where((sg*V[:, 0] > .15) & (arm+hand > .6), t, -9))
        zc = h.jc['joint-neck'][2]-.055*h.height/1.6; keep = ((V[:, 2] > zc) & (np.abs(V[:, 0]) < np.where(V[:, 2] < h.jc['joint-neck'][2]+.02, .085, .2))) | (hand > .3) | (fa > 1-forearm-.12); keep &= ~((V[:, 0] < -.15) & bool(gloved)); ids, uv, F = h.part(('body',), keep)
        cl = {}; i_, d_ = [], []                                  # まぶた
        M = np.zeros_like(V)
        for sd in ('left', 'right'): i, d = H.target(f'expression/units/asian/eye-{sd}-closure'); M[i] += d
        M = H.AX(M)*h.scale; V = V+M*slit; s.lid = M*(1-slit); s.add('skin', V[ids], F, W[ids], dict(skin=skin, tint=tint, hairline=hairline), uv, morph=s.lid[ids]); s.ids = ids; s.HV = V
        for path, m in ((f'eyes/HighPolyEyes', dict(tex=eyes)), ('eyelashes/eyelashes02', dict(tex='lash')), ('eyebrows/'+brow, dict(tex=brow))):
            v0 = h.V; h.V = V; v, uv, F, w = h.proxy(path); h.V = V+s.lid; v2 = h.proxy(path)[0]; h.V = v0; tl = browtilt*(.034-np.abs(v[:, 0])) if 'brows/' in path else 0; s.add(path.split('/')[0], v+np.outer(tl, [0, 0, 1]) if browtilt and 'brows/' in path else v, F, w, m, uv, morph=None if 'eyes/' in path else v2-v)
    # ---- 服 --------------------------------------------------------
    def suit(s):
        h = s.h; ids, _, F = h.part(('helper-tights',)); v = h.V[ids]; V, F, W = weld(v, F, h.W[ids]); V = smooth(V, F, 2)
        from scipy.spatial import cKDTree; kt = cKDTree(h.V[:13380])
        for l in loops(F):                                       # 腕の筒を手首まで延ばす
            c = V[l].mean(0)
            if abs(c[0]) < .2: continue
            sd = 'l' if c[0] > 0 else 'r'; a, b = h.h('lowerarm_'+sd), h.h('hand_'+sd); u = nrm(b-a); r = V[l]-c; r -= u*(r@u)[:, None]; r *= .028*h.height/1.65/np.linalg.norm(r, axis=1).mean(); prev = np.array(l); n = len(l); base = a+u*((c-a)@u); L = (b-a)@u+.02-(c-a)@u
            if L < .01: continue
            for t in (.34, .67, 1.): P = base+u*L*t+(V[l]-c-u*((V[l]-c)@u)[:, None])*(1-t)+r*t; i0 = len(V); V = np.r_[V, P]; W = np.r_[W, h.W[kt.query(P)[1]]]; cur = np.arange(i0, i0+n); F = F+[(int(prev[(k+1) % n]), int(prev[k]), int(cur[k]), int(cur[(k+1) % n])) for k in range(n)]; prev = cur
        return V, F, W
    def region(s, V, W):
        """t: 腕に沿った長さ(肩0, 肘1, 手首2), z と体の中心からの角度"""
        h = s.h; T = np.full(len(V), -1.); C = np.zeros_like(V)
        for i, sd in enumerate('lr'):
            aw = W[:, ARM[i]].sum(1); a, e, w = (h.h(b+sd) for b in ('upperarm_', 'lowerarm_', 'hand_')); tu = (V-a)@(e-a)/((e-a)@(e-a)); tl = (V-e)@(w-e)/((w-e)@(w-e)); t = np.where(tu < 1, tu, 1+np.maximum(tl, 0)); m = aw > .5; T[m] = t[m]; C[m] = np.where(tu[m, None] < 1, a+(e-a)*tu[m, None], e+(w-e)*np.maximum(tl[m, None], 0))
        return T, C
    def body_seq(s, V, F, W, name='col'):
        """衣服がぶつかる体(休め→基本姿勢へ動く)"""
        o = obj(name, V, F, None); o['w'] = 0; return o
    def drape(s, V, F, W, pin, frames=70, settle=30, mass=.25, ten=18, bend=.6, coll=(), dist=.004, grav=1., quality=7, tau=3):
        """休めの形から基本姿勢へ体を動かしながら布を計算する。coll: [(V,F,W)] ぶつかる相手"""
        h = s.h; o = obj('cloth', V, F, None); s._vg(o, W); cs = []
        for i, (cv, cf, cw) in enumerate(coll): c = obj(f'c{i}', cv, cf, None); s._vg(c, cw); cs.append(c)
        g = o.vertex_groups.new(name='pin'); pin = np.asarray(pin, float)
        for lv in np.unique(np.round(pin, 2)):
            if lv > 0: g.add([int(i) for i in np.nonzero(np.round(pin, 2) == lv)[0]], float(lv), 'REPLACE')
        P0 = H.neutral(h); 
        # 休め(Aポーズ)→基本姿勢: 骨の回転を直接補間
        R1, X1 = s.RX; from scipy.spatial.transform import Rotation as Ro
        loc = [];                                   # 親に対する回転
        for i, b in enumerate(H.BONES): p = H.PAR[b]; loc.append(Ro.from_matrix(R1[H.BI[p]].T@R1[i] if p else R1[i]).as_rotvec())
        loc = np.array(loc); root = X1[H.BI['pelvis']]; r0 = h.H[H.BI['pelvis']]
        def at(t):
            R = np.zeros((H.NB, 3, 3)); X = np.zeros((H.NB, 3)); L = Ro.from_rotvec(loc*t).as_matrix()
            for i, b in enumerate(H.BONES):
                p = H.PAR[b]; j = H.BI[p] if p else None; R[i] = L[i] if p is None else R[j]@L[i]; X[i] = h.H[i] if p is None else X[j]+R[j]@(h.H[i]-h.H[j])
                if b == 'pelvis': X[i] = r0+(root-r0)*t
            return R, X
        n = frames+settle; rig = s._rig([at((lambda t: t*t*(3-2*t))(min(1, f/frames))) for f in range(n)])
        for c in cs+[o]: md = c.modifiers.new('a', 'ARMATURE'); md.object = rig
        for c in cs: c.modifiers.new('c', 'COLLISION'); c.collision.thickness_outer = dist; c.collision.thickness_inner = .02; c.collision.cloth_friction = 6
        m = o.modifiers.new('cloth', 'CLOTH'); q = m.settings; q.quality = quality; q.mass = mass; q.tension_stiffness = q.compression_stiffness = ten; q.shear_stiffness = ten*.4; q.bending_stiffness = bend; q.vertex_group_mass = 'pin'; q.air_damping = 1.5; q.effector_weights.gravity = grav; q.pin_stiffness = 1
        m.collision_settings.use_collision = True; m.collision_settings.distance_min = dist; m.collision_settings.collision_quality = 3; m.collision_settings.use_self_collision = False
        m.point_cache.frame_end = n; sc = bpy.context.scene; sc.frame_start = 1; sc.frame_end = n
        for f in range(1, n+1): sc.frame_set(f)
        dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg); me = e.to_mesh(); P = np.empty(len(me.vertices)*3); me.vertices.foreach_get('co', P); e.to_mesh_clear(); P = P.reshape(-1, 3).copy()
        for x in [o, rig]+cs: bpy.data.objects.remove(x)
        lp = set(int(i) for l in loops(F) for i in l); wb = np.ones(len(P)); wb[list(lp)] = .0; bl = loops(F)      # 細かいぎざぎざをならし(大きなしわは残す), 体へめり込んだ所を押し出す
        TB = [(bvh(h.skin(cv, cw, s.RX), cf)) for cv, cf, cw in coll]
        for r in range(3):
            for _ in range(tau): P = smooth(P, F, 1, .55, wb); P = smooth(P, F, 1, -.50, wb)
            for l in bl: q = P[l]; P[l] = smooth_loop(q, 6)
            P = smooth(P, F, 1, .5, wb)
            for t in TB: q, n_, _ = nearest(t, P); d = np.einsum('ij,ij->i', P-q, n_); P = P+n_*np.maximum(dist+.001-d, 0)[:, None]*(np.linalg.norm(P-q, axis=1) < .05)[:, None]
        bad = np.linalg.norm(P-h.skin(V, W, s.RX), axis=1); print(s.name, 'drape', len(V), 'move mean %.3f max %.3f' % (bad.mean(), bad.max())); return P
    def _vg(s, o, W):
        for j in np.nonzero(W.max(0) > .004)[0]:
            g = o.vertex_groups.new(name=H.BONES[j]); w = np.round(W[:, j], 2)
            for lv in np.unique(w):
                if lv > 0: g.add(np.nonzero(w == lv)[0].tolist(), float(lv), 'REPLACE')
    def _rig(s, poses):
        """布の計算用に, 骨の動きをそのまま持つアーマチュア(親なし)を作る"""
        a = bpy.data.armatures.new('rig'); o = bpy.data.objects.new('rig', a); coll(CUR[0]).objects.link(o); bpy.context.view_layer.objects.active = o; bpy.ops.object.mode_set(mode='EDIT')
        for i, b in enumerate(H.BONES): e = a.edit_bones.new(b); e.head = s.h.H[i]; e.tail = s.h.H[i]+[0, 0, .05]
        bpy.ops.object.mode_set(mode='OBJECT'); M0 = {b.name: b.matrix_local.copy() for b in a.bones}
        for f, (R, X) in enumerate(poses):
            for i, b in enumerate(H.BONES):
                D = np.eye(4); D[:3, :3] = R[i]; D[:3, 3] = X[i]-R[i]@s.h.H[i]; p = o.pose.bones[b]; p.rotation_mode = 'QUATERNION'; q = p.rotation_quaternion.copy(); p.matrix_basis = M0[b].inverted() @ Matrix(D.tolist()) @ M0[b]
                if f and q.dot(p.rotation_quaternion) < 0: p.rotation_quaternion = -p.rotation_quaternion
                p.keyframe_insert('location', frame=f+1); p.keyframe_insert('rotation_quaternion', frame=f+1)
        return o
    def cloth_uv(s, V, F, W, k=1.):
        """面ごとに 腕/胴 の円筒UV (m単位)。(面の角ごと)"""
        h = s.h; T, C = s.region(V, W); arm = T > -.5; c = np.array([0, V[:, 1].mean(), 0]); at = np.arctan2(V[:, 0]-c[0], -(V[:, 1]-c[1]))*.16; r = V-C; aa = np.arctan2(r[:, 1], r[:, 2])*.055; U = []
        for q in F:
            q = list(q); a = arm[q].mean() > .5; ang, per = (aa, .055*2*np.pi) if a else (at, .16*2*np.pi); u = ang[q]; u = np.where(u-u[0] > per/2, u-per, np.where(u-u[0] < -per/2, u+per, u)); v = T[q]*.25+3 if a else V[q, 2]; U += [(x*k, y*k) for x, y in zip(u, v)]
        return np.array(U)
    def garment(s, name, m, sleeve=1.9, hem=.62, neck=.0, ease=(.012, .010, .010), vneck=None, sm=3, coll=None, uvk=6., thick=.004, cuff=0., flare=0., **dr):
        """上着。sleeve: 袖の長さ(肘=1, 手首=2), hem: すその高さ(身長比), ease: 胴/上腕/袖口のゆとり"""
        h = s.h; V, F, W = s.suit(); T, C = s.region(V, W); zn = h.jc['joint-neck'][2]; hz = hem*h.height
        rn = lambda V: np.linalg.norm((V-h.jc['joint-neck']-[0, .008, 0])*[1, 1, .9], axis=1)
        V, F, W, T = clip(V, F, V[:, 2]-hz+1e3*(T > -.5), W, T); V, F, W, T = clip(V, F, np.where(T > -.5, sleeve-T, 1.), W, T); V, F, W, T = subd(V, F, W, T); V, F, W, T = clip(V, F, np.where(V[:, 2] > zn-.12, (h.jc['joint-neck'][2]+neck+.018*np.clip((V[:, 1]-h.jc['joint-neck'][1])/.05, -1.6, 1))-V[:, 2], 1.), W, T)
        if vneck: V, F, W, T = clip(V, F, np.where((V[:, 1] < h.jc['joint-neck'][1]) & (T < .2), np.abs(V[:, 0]-vneck[2]*(V[:, 2]-vneck[0]))-np.clip((V[:, 2]-vneck[0])*vneck[1], -1, 1), 1.), W, T)
        N = normals(V, F); e = np.where(T < 0, ease[0], np.interp(T, [0, 1, sleeve], [ease[1], (ease[1]+ease[2])/2, ease[2]])); top = np.clip((zn+neck-V[:, 2])/.10, 0, 1); e = e*(.25+.75*top); tor = (T < 0)
        V0 = V.copy(); V = V+N*e[:, None]; V = smooth(V, F, sm, .5, np.where(top < .3, .2, 1.)); hang = np.clip((h.jc['joint-spine-2'][2]+.10-V[:, 2])/.3, 0, 1)*tor; V[:, 1] -= .012*hang*np.sign(-(V[:, 1]-V[tor, 1].mean())); V[:, :2] *= 1+flare*hang[:, None]
        pin = np.where(top < .12, 1., 0.); pin = np.maximum(pin, np.where((T < 0) & (V[:, 2] < hz+.03), .0 if flare else .35, 0)); sv, sf, sw = coll or s.collider(); P = s.drape(V, F, W, pin, coll=[(sv, sf, sw)], **dr); s.last = (P, F, W, V)
        s.finish(name, P, F, W, V, m, thick, uvk); return P, F, W, V
    def finish(s, name, P, F, W, Vr, m, thick=.004, uvk=6., post=None):
        """縁を内側へ折り返して厚みを見せ, UVを付けて登録"""
        uv = s.cloth_uv(Vr, F, W, uvk); N = normals(P, F); add, aw, af, au = [], [], [], []; b = len(P)
        for l in loops(F):
            l = np.array(l); k = len(l); c = np.roll(P[l], -1, 0)-np.roll(P[l], 1, 0); inn = nrm(np.cross(nrm(c), N[l]));
            for j, (d, w) in enumerate(((.0006, 1.), (.016, 1.6))): add.append(P[l]-N[l]*thick*w-inn*(0 if j == 0 else 1)*(-d) if 0 else P[l]-N[l]*thick*w+s._inw(P, F, l)*d); aw.append(W[l])
            for i in range(k): j = (i+1) % k; af += [(l[j], l[i], b+i, b+j), (b+j, b+i, b+k+i, b+k+j)]; au += [(0, 0), (.1, 0), (.1, .03), (0, .03)]*2
            b += 2*k
        V = np.concatenate([P]+add); W2 = np.concatenate([W]+aw); F2 = list(F)+[tuple(int(i) for i in q) for q in af]; uv = np.concatenate([uv, np.array(au).reshape(-1, 2)]) if af else uv; s.addc(name, V, F2, W2, m, uv)
    def _inw(s, P, F, l):
        """縁から布の内側へ向かう向き"""
        nb = {}; L = set(int(i) for i in l)
        for q in F:
            for i in q:
                if i in L: nb.setdefault(i, []).extend(j for j in q if j not in L)
        d = np.array([P[nb[i]].mean(0)-P[i] if nb.get(i) else [0, 0, .01] for i in l]); return nrm(d)
    def addc(s, name, P, F, W, m, uvc):
        """角ごとのUVを頂点へ割り付けて登録(基本姿勢の形)"""
        mp, ids, uv, O, k = {}, [], [], [], 0; r = np.round(uvc, 4)
        for q in F:
            o = []
            for v in q:
                t = (int(v), r[k][0], r[k][1]); k += 1
                if t not in mp: mp[t] = len(ids); ids.append(int(v)); uv.append(r[k-1])
                o.append(mp[t])
            O.append(tuple(o))
        N = normals(P, F); s.add(name, P[ids], O, W[ids], m, uv, posed=True, nor=N[ids])
    def collider(s, ease=.0):
        V, F, W = s.suit(); return V+normals(V, F)*ease, F, W
    def ribbon(s, name, m, line, wid, base, off=.004, thick=.004, closed=True, uvk=6., rows=5, side=1):
        """布の表面に沿う帯(襟, 袖口, 肩ひも)。line: 基本姿勢の点列, base:(P,F,W)"""
        P, F, W = base; t = bvh(P, F); T = tri(F); fi = []
        for i, q in enumerate(F): fi += [i]
        q, n, f = nearest(t, line); tg = nrm(np.roll(line, -1, 0)-np.roll(line, 1, 0)) if closed else nrm(np.gradient(line, axis=0)); 
        for _ in range(3): n = nrm(n+np.roll(n, 1, 0)+np.roll(n, -1, 0)) if closed else n
        b = nrm(np.cross(tg, n))*side; nn = len(line); G, WW = [], []; w = np.linspace(wid[0], wid[1], rows)
        prof = [(w[0], -.002)]+[(x, off+thick*np.sin(np.pi*np.clip((i+.6)/(rows+.2), 0, 1))**.5) for i, x in enumerate(w)]+[(w[-1], -.002)]
        for x, o in prof: r, nr, fc = nearest(t, line+b*x); G.append(r+nrm(nr+n)*o); WW.append(np.array([W[list(F[k])].mean(0) for k in fc]))
        G = np.array(G); k = len(prof); FF = gridf(nn, k, closed); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))]; uv = np.stack(np.broadcast_arrays(np.array([p[0] for p in prof])[:, None], L[None]), -1).reshape(-1, 2)*uvk; V = G.reshape(-1, 3); W2 = np.array(WW).reshape(-1, H.NB)
        N = normals(V, FF); c = np.einsum('ij,ij->i', N, np.tile(n, (k, 1))).mean(); FF = [tuple(q[::-1]) for q in FF] if c < 0 else [tuple(q) for q in FF]; s.add(name, V, FF, W2, m, uv, posed=True); return V
    def pants(s, m, ease=(.012, .022, .03), leng=.955, wide=0., up=.02, **dr):
        h = s.h; V, F, W = s.suit(); lg = [h.h('thigh_l'), h.h('calf_l'), h.h('foot_l')]; za = lg[2][2]; V, F, W = clip(V, F, h.jc['joint-spine-4'][2]+up*h.height/1.7-V[:, 2]-1e3*(W[:, sum(ARM, [])].sum(1) > .3), W); V, F, W = clip(V, F, V[:, 2]-za*(1.9-leng)-.0, W); N = normals(V, F); q = np.clip((lg[0][2]-V[:, 2])/(lg[0][2]-za), 0, 1); V = V+N*(np.interp(q, [0, .4, 1], ease)*np.clip((V[:, 2].max()-V[:, 2])/.12, .25, 1))[:, None]
        if wide:
            for sg, L in ((1, LEG[0]), (-1, LEG[1])): i = V[:, 0]*sg > .0; ax = np.array([np.interp(V[i, 2], [za, lg[1][2], lg[0][2]], [p[j] for p in (lg[2], lg[1], lg[0])]) for j in (0, 1)]).T*[sg, 1]; V[i, :2] = ax+(V[i, :2]-ax)*(1+wide*q[i, None])
        V = smooth(V, F, 2); V, F, W = subd(V, F, W) if len(V) < 6000 else (V, F, W); pin = (V[:, 2] > V[:, 2].max()-.05)*1.; P = s.drape(V, F, W, pin, coll=[s.collider()], **dr); s.finish('pants', P, F, W, V, m); s.pn = (P, F, W)
    def shoes(s, n, tex=None): v, uv, F, w = s.h.proxy('clothes/'+n); s.add('shoes', v, F, w, dict(tex=tex or n), uv)
    # ---- 髪 --------------------------------------------------------
    def headframe(s):
        h = s.h; e = (h.jc['joint-l-eye']+h.jc['joint-r-eye'])/2; ids = np.arange(13380); hd = h.W[ids, H.BI['head']] > .9; V = h.V[ids][hd]; top = V[:, 2].max(); c = np.array([0, (V[:, 1].min()+V[:, 1].max())/2+.006, e[2]+.02]); return c, e, top
    def scalp(s, V, line):
        """髪の生えぎわ。line: [(方位角°, 目の高さからの上下 m)] → 正の値=髪"""
        c, e, top = s.headframe(); az = np.degrees(np.abs(np.arctan2(V[:, 0], -(V[:, 1]-c[1])))); lim = np.interp(az, *zip(*line)); return V[:, 2]-e[2]-lim
    def ears(s):
        o = []
        for a in 'lr': i, d = H.target(f'ears/{a}-ear-scale-incr'); m = np.linalg.norm(d, axis=1); q = s.h.V[i]; o.append(i[(m > m.max()*.30)])
        s.ear = dict(l=o[0], r=o[1]); return np.unique(np.concatenate(o))
    def strands(s, line, n, length, col, whorl=(0, .045, 1), flow='crown', lift=.25, wave=.12, width=.0009, seg=4, seed=1, gap=.0025, clump=.5, gray=0., droop=.25, jit=.35, part=None):
        """短い髪を1本ずつ。length: f(方位角°, 高さ0..1) → 長さ"""
        r = np.random.RandomState(seed); h = s.h; ids, _, F = h.part(('body',), h.W[:, H.BI['head']] > .5); V = getattr(s, 'HV', h.V)[ids]; T = tri(F); c, e, top = s.headframe(); ear = np.isin(ids, s.ears()); f = s.scalp(V, line); ok = (f[T].max(1) > 0) & ~ear[T].any(1); T = T[ok]; ar = np.linalg.norm(np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]), axis=1); k = r.choice(len(T), n*2, p=ar/ar.sum()); a, b = r.rand(2, n*2); q = a+b > 1; a[q], b[q] = 1-a[q], 1-b[q]; P = V[T[k, 0]]*(1-a-b)[:, None]+V[T[k, 1]]*a[:, None]+V[T[k, 2]]*b[:, None]
        g = s.scalp(P, line); keep = g+r.randn(len(P))*.0025 > .001; P = P[keep][:n]; n = len(P); tree = bvh(V, [tuple(t) for t in tri(F)]); _, N, _ = nearest(tree, P); N = nrm(N*np.sign(np.einsum('ij,ij->i', N, P-c))[:, None]); az = np.degrees(np.arctan2(P[:, 0], -(P[:, 1]-c[1]))); hz = np.clip((P[:, 2]-e[2])/(top-e[2]), -1, 1); L = np.array([length(x, y) for x, y in zip(az, hz)])*r.uniform(.72, 1.15, n)
        wh = c+nrm(np.array(whorl, float))*.1; cl = np.floor(P*140/ (1+clump)).astype(int); hs = np.array([hash((*x, seed)) % 9973 for x in cl])/9973.; hs2 = np.array([hash((*x, seed+7)) % 9973 for x in cl])/9973.
        if flow == 'crown': D = P-wh
        elif flow == 'back': D = np.tile([0, 1., -.25], (n, 1))+(P-c)*[0, 0, -4.]
        if part is not None: D = D+np.stack([np.sign(P[:, 0]-part)*.09*np.clip(hz, 0, 1), 0*L, 0*L], 1)
        def tang(D, N): return nrm(D-N*np.einsum('ij,ij->i', D, N)[:, None])
        D = tang(D, N); B = np.cross(N, D); an = (hs-.5)*2*jit+r.randn(n)*jit*.25; D = D*np.cos(an)[:, None]+B*np.sin(an)[:, None]; pts = [P-N*.001]; cur = P.copy(); d = nrm(D+N*(lift*(1+(hs2-.5)))[:, None]); layer = gap*(.3+1.4*r.rand(n)*(1+hs2)*.5)
        for i in range(seg):
            cur = cur+d*(L/seg)[:, None]; q, nn, _ = nearest(tree, cur); o = cur-q; nn = nn*np.sign(np.einsum('ij,ij->i', nn, q-c))[:, None]; dist = np.einsum('ij,ij->i', o, nn); push = np.maximum(layer*(1+i*.5)-dist, 0); cur = cur+nn*push[:, None]; pts.append(cur.copy()); d = nrm(d*.8+tang(d, nn)*.35+np.array([0, 0, -droop])+wave*np.stack([np.sin(hs*40+i), np.cos(hs*31+i*1.3), 0*hs], 1)*.4)
        Q = np.stack(pts, 1); t = np.gradient(Q, axis=1); up = nrm(Q-c); sd = nrm(np.cross(t, up)); sd = nrm(sd+up*(r.randn(n)*.5)[:, None, None]); wd = width*np.linspace(1, .25, seg+1)[None, :, None]*r.uniform(.7, 1.3, n)[:, None, None]; V2 = np.stack([Q-sd*wd/2, Q+sd*wd/2], 2).reshape(-1, 3); m = 2*(seg+1); base = (np.arange(n)*m)[:, None]; F2 = np.concatenate([np.stack([base[:, 0]+2*i, base[:, 0]+2*i+1, base[:, 0]+2*i+3, base[:, 0]+2*i+2], 1) for i in range(seg)]); isg = r.rand(n) < gray; c0 = np.array(lin(col)); C = c0[None]*r.uniform(.6, 1.5, n)[:, None]; C[isg] = np.array(lin('#9c9892'))*r.uniform(.6, 1.1, isg.sum())[:, None]; C = np.repeat(C, m, 0); W = np.zeros((len(V2), H.NB)); W[:, H.BI['head']] = 1; nn = nrm(nrm(V2-c)*1.+np.repeat(sd.reshape(-1, 3), 2, 0)*np.tile([[-.5], [.5]], (len(V2)//2, 1))); s.add('hair', V2, [tuple(q) for q in F2], W, dict(hair=1), np.zeros((len(V2), 2)), col=np.clip(C, 0, 1), nor=nn)
    def bun(s, r=.027, n=2600, col='#120e0c', seed=4):
        """後ろでまとめた髪: 芯の玉に短い毛を巻きつける"""
        c, e, top = s.headframe(); V = s.HV[:13380]; V = V[s.h.W[:13380, H.BI['head']] > .5]; z = c[2]+.35*(top-c[2]); b = V[(abs(V[:, 0]-c[0]) < .02) & (abs(V[:, 2]-z) < .015)]; o = np.array([c[0], b[:, 1].max()+r*.45, z]); S = np.array([1.15, .80, 1.])*r; q = np.random.RandomState(seed); d = nrm(q.randn(n, 3)); d = d[d[:, 1] > -.35]; n = len(d)
        ax = nrm(np.array([0, 1., .15])+q.randn(n, 3)*.22); t = nrm(np.cross(ax, d)); a = np.linspace(-.7, .7, 4)[None, :, None]; lift = 1+.05*q.rand(n)[:, None, None]; Q = o+(d[:, None]*np.cos(a)+t[:, None]*np.sin(a))*S*lift; up = nrm(Q-o); sd = nrm(np.cross(np.gradient(Q, axis=1), up)); w = .0009*np.array([.4, 1, 1, .4])[None, :, None]
        V2 = np.stack([Q-sd*w/2, Q+sd*w/2], 2).reshape(-1, 3); k = (np.arange(n)*8)[:, None]; F2 = np.concatenate([np.stack([k[:, 0]+2*i, k[:, 0]+2*i+1, k[:, 0]+2*i+3, k[:, 0]+2*i+2], 1) for i in range(3)]); W = np.zeros((len(V2), H.NB)); W[:, H.BI['head']] = 1; C = np.repeat(np.array(lin(col))[None]*q.uniform(.6, 1.5, n)[:, None], 8, 0); nn = nrm(np.repeat(up.reshape(-1, 3), 2, 0)+np.repeat(sd.reshape(-1, 3), 2, 0)*np.tile([[-.5], [.5]], (len(V2)//2, 1)))
        s.add('hair', V2, [tuple(f) for f in F2], W, dict(hair=1), np.zeros((len(V2), 2)), col=np.clip(C, 0, 1), nor=nn)
        u, v = np.meshgrid(np.linspace(0, 2*np.pi, 25), np.linspace(.02, np.pi-.02, 13)); G = np.stack([np.cos(u)*np.sin(v), np.cos(v), np.sin(u)*np.sin(v)], -1).reshape(-1, 3); Vc = o+G*S*.97; f = [tuple(x) for x in gridf(25, 13)]; f = f if np.einsum('ij,ij->', normals(Vc, f), G) > 0 else [x[::-1] for x in f]; W = np.zeros((len(Vc), H.NB)); W[:, H.BI['head']] = 1; s.add('buncore', Vc, f, W, dict(mat='hairtie'), np.zeros((len(Vc), 2)))
    def longhair(s, n=6200, col='#3b251a', part=-.014, zend=1.055, seed=3, seg=15, width=.0011):
        """胸の下まである長い髪。頭に沿わせてとかし, 前の束は胸元へ, 残りは背中へ落とす(服とぶつかる所は外へ押し出す)"""
        r = np.random.RandomState(seed); h = s.h; R, X = s.RX; ih = H.BI['head']; toW = lambda P: (P-h.H[ih])@R[ih].T+X[ih]; ids, _, F = h.part(('body',), h.W[:, ih] > .5); V = s.HV[ids]; T = tri(F); c0, e0, top0 = s.headframe(); f = s.scalp(V, HL_W); ear = np.isin(ids, s.ears()); ok = (f[T].max(1) > 0) & ~ear[T].any(1); T = T[ok]
        ar = np.linalg.norm(np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]), axis=1); k = r.choice(len(T), n*2, p=ar/ar.sum()); a, b = r.rand(2, n*2); q = a+b > 1; a[q], b[q] = 1-a[q], 1-b[q]; P = V[T[k, 0]]*(1-a-b)[:, None]+V[T[k, 1]]*a[:, None]+V[T[k, 2]]*b[:, None]; P = P[s.scalp(P, HL_W)+r.randn(len(P))*.0025 > .001][:n]; n = len(P)
        PV, PF, PW, o = [], [], [], 0                                # ぶつかる相手: 基本姿勢の肌と服
        for x in s.out:
            if x['name'] in ('skin', 'sweater', 'neckrib', 'apron', 'aprhem', 'strap'): v = h.skin(x['V'].astype(float), x['W'], s.RX); PV.append(v); PW.append(x['W']); PF += [tuple(int(i)+o for i in t) for t in tri(x['F'])]; o += len(v)
        PV, PW = np.concatenate(PV), np.concatenate(PW); tree = bvh(PV, PF); c = toW(c0); up = R[ih]@np.array([0, 0, 1.]); ze = toW(e0)[2]; zs = X[H.BI['upperarm_l']][2]; cx = X[H.BI['neck_01']][0]; side = np.where(P[:, 0]+r.randn(n)*.0015 > part, 1., -1.); yr = P[:, 1]-c0[1]; az = np.degrees(np.arctan2(np.abs(P[:, 0]), -yr)); hz = np.clip((P[:, 2]-e0[2])/(top0-e0[2]), -1, 1); front = az+r.randn(n)*7+np.clip(hz, 0, 1)*18 < 74; rk = np.clip((az-60)/120, 0, 1)
        u = r.rand(n); tx = np.where(front, side*(.064+.036*u), side*(.094*(1-rk)**.9+.018*r.randn(n))); lay = np.where(front, .004+.016*r.rand(n)**1.3, .004+.024*r.rand(n)**1.2); cur = toW(P); bk = np.clip((az-62)/50, 0, 1); D = np.stack([side*(1.15-.95*bk), .75+.25*bk, -.35-.15*bk], 1)@R[ih].T
        ch = np.floor(np.stack([tx*190, lay*150, front*3.], 1)).astype(int); hs = np.array([[hash((*t, j)) % 9973/9973. for j in range(3)] for t in ch]); _, N, _ = nearest(tree, cur); N = nrm(N*np.sign(np.einsum('ij,ij->i', N, cur-c))[:, None]); d = nrm(D-N*np.einsum('ij,ij->i', D, N)[:, None]+N*.25); pts = [cur-N*.001]; ds = .020; hl = .0025+.011*r.rand(n)**1.2
        for i in range(36):
            z = cur[:, 2]; zt = np.where(front, ze-.045, ze+.01); w = np.clip((zt-z)/(zt-zs-.02), 0, 1); w = w*w*(3-2*w); lat = np.clip((.080-side*(cur[:, 0]-c[0]))/.045, 0, 1)*front*(z > ze-.075)*np.clip((c[1]+.030-cur[:, 1])/.05, 0, 1); low = np.clip((zs+.03-z)/.06, 0, 1); ty = np.where(front, c[1]-.105, c[1]+.10); tx_ = cx+tx*(1+.10*np.sin(z*9+hs[:, 0]*6)); want = np.stack([(tx_-cur[:, 0])*9*w, (ty-cur[:, 1])*9*w*(1-low*np.where(front, .75, .2)), -np.ones(n)], 1); wl = np.stack([side*1.7, .85+0*z, -.30+0*z], 1); want = nrm(want)*(1-lat[:, None])+nrm(wl)*lat[:, None]; d = nrm(d*.52+nrm(want)*.48); cur = cur+d*ds
            q, nn, _ = nearest(tree, cur); dist = np.einsum('ij,ij->i', cur-q, nn); L = np.where(z > ze-.07, hl, lay*(.35+.65*low)+.002); near = np.linalg.norm(cur-q, axis=1) < .05; push = np.where(near, np.maximum(L-dist, 0), 0); cur = cur+nn*push[:, None]; m = push > 0; d[m] = nrm(d[m]-nn[m]*np.minimum(np.einsum('ij,ij->i', d[m], nn[m]), 0)[:, None]*.9); pts.append(cur.copy())
        Q = np.stack(pts, 1); ya = X[H.BI['upperarm_l']][1]; lowz = Q[..., 2] < zs+.045; bad = ((Q[..., 1] < ya+.012) & lowz & ~front[:, None]).any(1) | ((abs(Q[..., 0]-cx) > .150) & lowz).any(1) | ((abs(Q[..., 0]-cx) < .045) & (Q[..., 2] < ze-.10) & front[:, None]).any(1); g = ~bad; Q, front, hs, ch, side = Q[g], front[g], hs[g], ch[g], side[g]; n = int(g.sum())      # 首の前へ回った毛と, 腕の方へ広がった毛は除く
        ze_ = zend+.035*hs[:, 1]+r.randn(n)*.012+np.where(front, .0, -.02); O = np.zeros((n, seg+1, 3))
        for i in range(n):                                       # 毛先の高さで切って, 長さで割りなおす
            p = Q[i]; j = np.nonzero(p[:, 2] < ze_[i])[0]; p = p[:j[0]+1] if len(j) else p; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; g = l[-1]*(np.linspace(0, 1, seg+1)**1.0); O[i] = np.stack([np.interp(g, l, p[:, a]) for a in range(3)], 1)
        key = {}; [key.setdefault(tuple(t), []).append(i) for i, t in enumerate(ch)]; t = np.linspace(0, 1, seg+1)[:, None]   # 毛先へ向かって束にまとめる
        for v in key.values(): m = O[v].mean(0); g = hs[v[0]]; O[v] = O[v]+(m-O[v])*(.50*t**2.2)+np.array([1, .5, 0])*(.006*np.sin(t*7+g[2]*6.3)*t**1.4)
        tg = np.gradient(O, axis=1); flat = O.reshape(-1, 3); q, nn, fc = nearest(tree, flat); Z = flat[:, 2]; kz = np.clip((ze-.06-Z)/(ze-.06-zs), 0, 1)[:, None]; on = nrm(flat-c)*(1-kz)+nn*kz; on = nrm(on).reshape(n, seg+1, 3); sd = nrm(np.cross(tg, on)); sd = nrm(sd+on*(r.randn(n)*.45)[:, None, None]); wd = width*np.interp(np.linspace(0, 1, seg+1), [0, .1, .8, 1], [.8, 1.1, 1., .3])[None, :, None]*r.uniform(.7, 1.3, n)[:, None, None]
        V2 = np.stack([O-sd*wd/2, O+sd*wd/2], 2).reshape(-1, 3); m = 2*(seg+1); base = np.arange(n)*m; F2 = np.concatenate([np.stack([base+2*i, base+2*i+1, base+2*i+3, base+2*i+2], 1) for i in range(seg)]); arm = sum(ARM, []); PF_ = np.array(PF); WB = PW[PF_[fc]].mean(1); ex = WB[:, arm].sum(1); WB[:, arm] = 0; WB[:, H.BI['spine_03']] += ex; WB /= WB.sum(1, keepdims=True)
        kw = np.clip((ze-.075-Z)/(ze-.075-zs+.015), 0, 1); kw = (kw*kw*(3-2*kw))[:, None]; W = WB*kw; W[:, ih] += (1-kw[:, 0]); W = np.repeat(W/W.sum(1, keepdims=True), 2, 0); C = np.array(lin(col))[None]*(r.uniform(.65, 1.45, n)*(.8+.4*hs[:, 0]))[:, None]; C = np.repeat(C, m, 0)*np.tile(np.repeat(np.linspace(.8, 1.25, seg+1), 2), n)[:, None]; N2 = nrm(np.repeat(on.reshape(-1, 3), 2, 0)+np.repeat(sd.reshape(-1, 3), 2, 0)*np.tile([[-.5], [.5]], (len(V2)//2, 1)))
        for x in s.out:                                          # 背中のひもは髪の下に隠れるので, 髪のすき間からのぞく所だけ省く
            if x['name'] == 'strap': v = h.skin(x['V'].astype(float), x['W'], s.RX); hid = (v[:, 1] > ya+.015) & (v[:, 2] > 1.07) & (v[:, 2] < zs+.02); x['F'] = [f for f in x['F'] if not hid[list(f)].all()]
        M = np.einsum('nb,bij->nij', W, h.mats(*s.RX)); N0 = nrm(np.einsum('nji,nj->ni', M[:, :, :3], N2)); s.add('hair', V2, [tuple(int(i) for i in q) for q in F2], W, dict(hair=2), np.zeros((len(V2), 2)), posed=True, col=np.clip(C, 0, 1), nor=N0); print('longhair', n, 'front', int(front.sum()), 'zmin', O[..., 2].min())
    def hairmesh(s, n, tint, name=None): v, uv, F, w = s.h.proxy('hair/'+n); s.add('hairmesh', v, F, w, dict(tex=n, tint=tint, hairmesh=1, name=name or n), uv)
    # ---- マスク・眼鏡 ----------------------------------------------
    def mask(s, low=0.):
        h = s.h; c, e, top = s.headframe(); ids, _, F = h.part(('body',), h.W[:, H.BI['head']] > .3); V = s.HV[ids]; t = bvh(V, F); nose = V[np.argmin(V[:, 1])]; chin = h.jc['joint-jaw'] if 'joint-jaw' in h.jc else None; zt = e[2]-.012-low; f_ = V[(np.abs(V[:, 0]) < .012)]; zb = e[2]-.112*h.height/1.62; nu, nv = 41, 30; u = np.linspace(-1, 1, nu); v = np.linspace(0, 1, nv); G = np.zeros((nv, nu, 3)); R = np.zeros((nv, nu)); A = np.zeros((nv, nu)); Z = np.zeros((nv, nu))
        for j in range(nv):
            for i in range(nu):
                a = u[i]*np.radians(61-9*v[j]); z = zt-(zt-zb)*v[j]-.024*abs(u[i])**1.8*(1-2.0*v[j])-(.004*(abs(u[i]) > .12)*(1-v[j])*0); d = np.array([np.sin(a), -np.cos(a), 0]); o = np.array([0, c[1], z]); r = t.ray_cast(Vector(o+d*.3), Vector(-d)); A[j, i], Z[j, i] = a, z; R[j, i] = .3-r[3] if r[0] is not None and r[3] < .3 else np.nan
        for j in range(nv):
            b = np.isnan(R[j]); R[j, b] = np.interp(u[b], u[~b], R[j, ~b]) if (~b).any() else .08
        from scipy.ndimage import maximum_filter, gaussian_filter; S = np.maximum(R, gaussian_filter(maximum_filter(R, (5, 7)), 2.2)-.002); ed = np.clip((1-np.abs(u))/.22, 0, 1)[None]; S = R+.0025+(gaussian_filter(np.maximum(S, R+.001), 1.2)-R)*np.sqrt(ed)*np.clip(v[:, None]/.12+.35, 0, 1); S[-6:] = S[-6:]+0; pl = sum(np.exp(-((v[:, None]-q)/.020)**2) for q in (.34, .47, .60)); S += .0022*pl*ed**.5+.0006*np.sin(u*37)[None]*pl; S[0] += 0
        G = np.stack([np.sin(A)*S, c[1]-np.cos(A)*S, Z], -1); uu, vv = np.meshgrid(u*.5+.5, v); V1 = G.reshape(-1, 3); F1 = [tuple(q[::-1]) for q in gridf(nu, nv)]; N = normals(V1, F1); F1 = [q[::-1] for q in F1] if N[len(N)//2, 1] > 0 else F1; N = normals(V1, F1); V1 = np.r_[V1, V1-N*.0014]; F1 = F1+[tuple(i+nu*nv for i in q[::-1]) for q in F1]; W = np.zeros((len(V1), H.NB)); W[:, H.BI['head']] = 1; s.add('mask', V1, F1, W, dict(mat='mask'), np.r_[np.stack([uu, vv], -1).reshape(-1, 2)]*[1, 1] if 0 else np.tile(np.stack([uu, 1-vv], -1).reshape(-1, 2), (2, 1)))
        parts = []; s.ears(); ear = {sd: s.HV[s.ear[sd]] for sd in 'lr'}
        for sd, i in (('l', nu-1), ('r', 0)):
            E = ear[sd]; sg = 1 if sd == 'l' else -1; tp = np.array([E[:, 0].mean()-sg*.004, E[:, 1].mean()+.004, E[:, 2].max()-.006]); bk = np.array([E[:, 0].mean()-sg*.008, E[:, 1].max()-.004, E[:, 2].mean()+.004]); bt = np.array([E[:, 0].mean()-sg*.010, E[:, 1].mean()+.002, E[:, 2].min()+.006]); a, b = G[2, i], G[-4, i]; fw = np.array([sg*.004, -.012, 0]); parts.append(tubeg(spline([a, (a+tp)/2+[sg*.004, 0, .003], tp, bk, bt, (b+bt)/2+[sg*.004, 0, -.002], b], 30), .0014, 5))
        v_, f_, u_ = merge(parts); W = np.zeros((len(v_), H.NB)); W[:, H.BI['head']] = 1; s.add('maskloop', v_, f_, W, dict(mat='mask'), u_)
    def glasses(s, down=.008, col='frame_black'):
        h = s.h; c, e, _ = s.headframe(); ex = h.jc['joint-l-eye'][0]; V = s.HV[:13380]; hd = h.W[:13380, H.BI['head']] > .5; V = V[hd]; fy = V[(np.abs(np.abs(V[:, 0])-ex) < .02) & (np.abs(V[:, 2]-e[2]) < .02), 1].min(); y0 = fy-.011; parts, rims, lens = [], [], []; w, hh = .0245, .0165; z0 = e[2]-down
        for sg in (1, -1):
            a = np.linspace(0, 2*np.pi, 40, endpoint=False); X = np.sign(np.cos(a))*np.abs(np.cos(a))**.55*w; Z = np.sign(np.sin(a))*np.abs(np.sin(a))**.6*hh; p = np.stack([sg*(ex+.001)+X, y0+.10*np.abs(X+sg*.0)*0+.18*np.maximum(sg*X, 0)*.6, z0+Z], 1); q = np.r_[p, p[:2]]; r = np.where(q[:, 2] > z0+hh*.45, .0021, .0008); parts.append(tubeg(q, r, 7, cap=False)); lens.append((np.r_[p, p.mean(0)[None]], [(i, (i+1) % 40, 40) for i in range(40)], np.zeros((41, 2)))); s.ears(); E = s.HV[s.ear['l' if sg > 0 else 'r']]; tp = np.array([sg*(np.abs(E[:, 0]).min()+.006), E[:, 1].mean()-.004, E[:, 2].max()-.008]); o = np.array([sg*(ex+w+.002), y0+.004, z0+hh*.7]); o2 = np.array([sg*max(ex+w+.014, abs(tp[0])-.004), y0+.012, z0+hh*.72]); parts.append(tubeg(spline([o, o2, (o2+tp)/2+[sg*.003, 0, .002], tp, tp+[-sg*.004, .022, -.022]], 24), .0019, 6))
        parts.append(tubeg(spline([[ex-w+.001, y0, z0+hh*.5], [0, y0-.003, z0+hh*.75], [-ex+w-.001, y0, z0+hh*.5]], 9), .0016, 6)); v, f, u = merge(parts); W = np.zeros((len(v), H.NB)); W[:, H.BI['head']] = 1; s.add('glasses', v, f, W, dict(mat=col), u); v, f, u = merge(lens); W = np.zeros((len(v), H.NB)); W[:, H.BI['head']] = 1; s.add('lens', v, f, W, dict(mat='lens'), u)
    def glove(s, sd, t0=.80, off=.0022, m='glove'):
        h = s.h; W = h.W; a, b = h.h('lowerarm_'+sd), h.h('hand_'+sd); t = (h.V-a)@(b-a)/((b-a)@(b-a)); sg = 1 if sd == 'l' else -1; keep = (sg*h.V[:, 0] > .15) & (t > t0) & (W[:, [H.BI[k] for k in H.BONES if k.endswith('_'+sd) and k.split('_')[0] in ('twist', 'lowerarm', 'hand', 'index', 'middle', 'ring', 'pinky', 'thumb')]].sum(1) > .5); keep[13380:] = False; ids, uv, F = h.part(('body',), keep); V, F, w = weld(h.V[ids], F, W[ids]); V = V+normals(V, F)*off; V = smooth(V, F, 2, .35); s.add('glove', V, F, w, dict(mat=m), s_uv(V)*8)
    def armcover(s, sd, t0, t1, m='armcover', off=.004):
        h = s.h; V, F, W = s.suit(); T, C = s.region(V, W); sg = 1 if sd == 'l' else -1; T = np.where(V[:, 0]*sg > 0, T, -1); V, F, W, T = clip(V, F, np.minimum(T-t0, t1-T), W, T); V, F, W, T = subd(V, F, W, T); V = smooth(V, F, 2); N = normals(V, F); V = V+N*(off+.0016*np.sin(T*95+3*np.sin(V[:, 2]*60)))[:, None]; s.add('armcover', V, F, W, dict(mat=m), s_uv(V)*8)
    def trim(s, low, over, m=.07):
        """上着に隠れる所のズボンを切り取る(動いたときに突き抜けないように)"""
        q = {p['name']: p for p in s.out}; z = np.percentile(q[over]['V'][:, 2], .5)+m; p = q[low]; p['F'] = [f for f in p['F'] if p['V'][list(f)][:, 2].min() < z]
    def save(s, d): h = s.h; pickle.dump(dict(name=s.name, H=h.H, parts=s.out, k=s.k, tall=h.height), open(f'{d}/{s.name}.pkl', 'wb')); print(s.name, {p['name']: (len(p['V']), len(tri(p['F']))) for p in s.out})
def s_uv(V): return np.stack([V[:, 0]+V[:, 1]*.6, V[:, 2]], 1)

# ==== 登場人物 ========================================================
HL_W = [(0, .050), (22, .046), (38, .032), (50, .010), (58, -.012), (66, -.038), (78, -.030), (100, -.020), (115, -.050), (150, -.082), (180, -.086)]
HL_M = [(0, .056), (22, .058), (36, .040), (48, .014), (57, -.010), (66, -.036), (78, -.028), (100, -.016), (115, -.045), (150, -.076), (180, -.080)]
def feet(h, x, y, yaw=0, sp=.1, st=0.):
    f = H.euler(yaw); return {f'foot_{sd}': dict(pos=np.array([x, y, 0])+f@np.array([sg*sp, .03+sg*st, h.h('foot_'+sd)[2]]), yaw=yaw+sg*.15) for sd, sg in (('l', 1), ('r', -1))}
def pose_woman(h):
    P = dict(pelvis=(.005, 1.015, h.h('pelvis')[2]-.020), pyaw=0, pitch=.05, spine=(.05, 0, 0), head=(.10, .02, .02), gaze=(.16, -.04), **feet(h, .0, 1.06))
    for sd, sg in (('l', 1), ('r', -1)): P['hand_'+sd] = dict(pos=(.005+sg*.255, .835, .938), f=(sg*.10, -.90, -.42), p=(-sg*.05, -.3, -1), curl=(.45, .5, .55, .6), thumb=(.3, .3), elbow=np.array([sg*.25, 1., .0]))
    return P
def pose_cook(h):
    P = dict(pelvis=(.875, 1.17, h.h('pelvis')[2]-.035), pyaw=0, pitch=.28, spine=(.40, .0, -.03), head=(-.16, .72, .02), gaze=(0, .15), **feet(h, .87, 1.20, 0, .13))
    import anim; P['hand_l'] = anim.c_left(0); P['hand_r'] = anim.C0; return P
def pose_old(h):
    P = dict(pelvis=(-1.31, 1.52, .52), pyaw=.15, pitch=.26, spine=(.45, .10, .05), head=(.62, .16, .10), gaze=(.15, 0), knee=.05); 
    for sd, sg in (('l', 1), ('r', -1)): P['foot_'+sd] = dict(pos=(-1.27+sg*.14, 1.14, h.h('foot_'+sd)[2]), yaw=sg*.1); P['hand_'+sd] = dict(pos=(-1.24+sg*.13, 1.14, .655), f=(-sg*.55, -.75, -.1), p=(-sg*.3, .1, -1), curl=.6, thumb=(.5, .4), elbow=np.array([sg*.8, .4, -.4]))
    return P

def woman():
    s = Person('woman', 1.585, pose_woman, gender=0., age=.66, weight=.56, muscle=.42, height=.40, extra=[('head/head-round', .7), ('head/head-fat-incr', .35), ('cheek/l-cheek-volume-incr', .25), ('cheek/r-cheek-volume-incr', .25), ('neck/neck-scale-horiz-incr', .2), ('torso/torso-scale-horiz-decr', .55), ('torso/measure-shoulder-dist-decr', .75), ('arms/l-upperarm-fat-decr', .4), ('arms/r-upperarm-fat-decr', .4)])
    s.body('middleage_asian_female', (1.0, .94, .90), forearm=.56, brow='eyebrow001', browtilt=.06, slit=.04, hairline=(HL_W, '#17120f', .93)); s.hairmesh_ = None
    knit = dict(mat='knit_navy'); P, F, W, Vr = s.garment('sweater', knit, sleeve=1.52, hem=.555, neck=.004, ease=(.016, .017, .013), frames=60, settle=26, mass=.3, ten=14, bend=1.2)
    l = max((q for q in loops(F)), key=lambda q: P[q][:, 2].mean()); s.ribbon('neckrib', dict(mat='rib_navy'), P[l], (-.012, .020), (P, F, W), off=.002, thick=.004, side=side_down(P, F, l))
    for q in loops(F):                                       # 袖口はたくし上げて溜まった折り返し
        if q is not l and P[q][:, 2].std() < .2 and abs(P[q][:, 0].mean()) > .12: s.ribbon('cuff', knit, P[q], (-.004, .036), (P, F, W), off=.004, thick=.007, side=side_in(P, F, q), rows=7)
    apron(s, P, F, W); s.pants(dict(mat='pants_black'), ease=(.012, .02, .035), frames=40, settle=16, mass=.3, ten=14, bend=1.); s.shoes('shoes04'); s.mask(low=.003); s.longhair(); return s
def cent(P, F, l):
    """縁のループから布の内側へ向かう平均の向き"""
    L = set(int(i) for i in l); c = np.array([P[[j for j in q if j not in L]].mean(0) for q in F if len(set(q) & L) == 2 and any(j not in L for j in q)]); return c.mean(0)
def _side(P, F, l):
    line = P[l]; n = normals(P, F)[l]; t = nrm(np.roll(line, -1, 0)-np.roll(line, 1, 0)); b = np.cross(t, n); L = set(int(i) for i in l); nb = {}
    for q in F:
        for i in q:
            if i in L: nb.setdefault(int(i), []).extend(j for j in q if j not in L)
    d = np.array([P[nb[int(i)]].mean(0)-P[int(i)] if nb.get(int(i)) else np.zeros(3) for i in l]); return 1 if np.einsum('ij,ij->', b, d) > 0 else -1
side_down = side_in = _side
def apron(s, P, F, W):
    """ギンガムの胸当てエプロン: 服の表面へ前から写し, 布として少し落とす"""
    h = s.h; t = bvh(P, F); hum = s.RX; X = hum[1]; ch = X[H.BI['spine_03']]; Rb = hum[0][H.BI['spine_02']]; k = h.height/1.6; ztop = X[H.BI['neck_01']][2]-.100*k; zb = .70; cx = ch[0]; nu, nv = 64, 90; v = np.linspace(0, 1, nv); Z = ztop+(zb-ztop)*v; half = np.interp(Z, [.7, .95, 1.03, 1.12, 1.20, ztop], [.222, .212, .196, .158, .118, .105]); G = np.zeros((nv, nu, 3)); u = np.linspace(-1, 1, nu)
    for j in range(nv):
        yy = []
        for i in range(nu):
            x = cx+u[i]*half[j]; r = t.ray_cast(Vector((x, -.5, Z[j])), Vector((0, 1, 0))); yy.append(r[0][1] if r[0] is not None and r[0][1] < 1.12 else np.nan)
        yy = np.array(yy); ok = ~np.isnan(yy); yy = np.interp(u, u[ok], yy[ok]) if ok.sum() > 3 else np.full(nu, G[j-1, :, 1].mean() if j else 0); G[j] = np.stack([cx+u*half[j], yy, np.full(nu, Z[j])], 1)
    from scipy.ndimage import gaussian_filter, minimum_filter; Y = G[..., 1]; Y = np.minimum(Y, gaussian_filter(minimum_filter(Y, (7, 5)), 3)+.004)-.009; Yc = np.minimum.accumulate(Y+0*Y, 0); w = np.clip((ztop-.12-Z)/.3, 0, 1)[:, None]; Y = Y*(1-w*.6)+Yc*w*.6; G[..., 1] = Y; G[-1] = G[-1]; V = G.reshape(-1, 3); f = [tuple(q[::-1]) for q in gridf(nu, nv)]; N = normals(V, f); f = [q[::-1] for q in f] if N[:, 1].mean() > 0 else f
    o = obj('apron', V, f, None); c = obj('ac', P, F, None); jw = int(np.argmin(abs(Z-1.04*k))); pin = [0, 1, nu-2, nu-1, 2, nu-3]+[jw*nu+i for i in (0, 1, nu-2, nu-1)]+[(jw+1)*nu+i for i in (0, nu-1)]; cloth(o, pin, 26, .25, 22, 1.2, cols=(c,), dist=.005, gravity=.8); V = verts(o).copy(); bpy.data.objects.remove(o); bpy.data.objects.remove(c); s.apron_v = V
    rest_uv = np.stack(np.meshgrid(u*.5, 1-v), -1).reshape(-1, 2)*[.49, (ztop-zb)]; uvc = np.concatenate([rest_uv[list(q)] for q in f])*22.
    _, _, fc = nearest(t, V); Wn = np.array([W[list(F[i])].mean(0) for i in fc]); arm = Wn[:, sum(ARM, [])]; Wn[:, sum(ARM, [])] = 0; Wn[:, H.BI['spine_03']] += arm.sum(1); Wn = blur_w(Wn, nu, nv); Vt = np.r_[V, V-normals(V, f)*.0016]; n = len(V); ft = f+[tuple(i+n for i in q[::-1]) for q in f]; s.addc('apron', Vt, ft, np.r_[Wn, Wn], dict(mat='gingham'), np.concatenate([uvc, uvc[::1]*0+uvc]))
    # 縁のパイピング, 肩ひも, 腰ひも
    pip = []; g = V.reshape(nv, nu, 3)
    for ln in (g[0], g[:, 0], g[:, -1]): pip.append(ln)
    for i, ln in enumerate(pip): strip(s, 'aprhem', ln, .012, (V, f, Wn), dict(mat='gingham'), .0012, sd=1 if i else -1)
    t2 = bvh(P, F)
    for sg in (1, -1):                                       # 肩ひも: 胸の角 → 肩 → 背中
        a = g[0, -1 if sg > 0 else 0]+[-sg*.020, 0, -.012]; nk = X[H.BI['neck_01']]; sh = nk+Rb@np.array([sg*.098*k, .005, -.02]); path = [a, a+[sg*.004, .012, .05], sh+[0, -.055, .02], sh+[0, 0, .05], sh+[0, .075, .0], sh+[-sg*.02, .12, -.11], sh+[-sg*.09, .13, -.28]]; ln = spline(path, 46); q, n_, _ = nearest(t2, ln); ln = q+n_*.0035; ln[0] = a+[0, -.004, 0]; ln[1] = ln[1]*.5+(a+[0, -.004, .012])*.5; strip(s, 'strap', smooth_line(ln, 3), .040, (P, F, W), dict(mat='gingham'), .0025)
    zs = Z[jw]; ring = []
    for a in np.linspace(-np.pi*.42, np.pi*1.42, 70):
        d = np.array([np.cos(a), -np.sin(a), 0]); d = np.array([np.sin(a+np.pi/2), np.cos(a+np.pi/2), 0]); o_ = np.array([cx, X[H.BI['spine_01']][1]-.01, zs-.01]); r = t2.ray_cast(Vector(o_+d*.6), Vector(-d)); ring.append(np.array(r[0])+d*.006 if r[0] is not None else o_+d*.15)
    ring = np.array(ring); ring = ring[ring[:, 1] > g[jw, 0, 1]-.004]; ring = ring[np.argsort(np.arctan2(ring[:, 0]-cx, -(ring[:, 1]-o_[1])) % (2*np.pi))]; ring = np.r_[g[jw, -1][None], ring, g[jw, 0][None]]; strip(s, 'tie', smooth_line(ring, 3), .026, (P, F, W), dict(mat='gingham'), .003)
    # 胸の小さな刺しゅう
    c0 = g[int(nv*.115), nu//2]; a = np.linspace(-1, 1, 7); q = np.array([[c0[0]+x*.022, 0, c0[2]+z*.018] for z in a for x in a]); r = [t_[0] for t_ in [bvh(V, f).ray_cast(Vector((x, -.5, z)), Vector((0, 1, 0))) for x, _, z in q]]; q = np.array([np.array(p)+[0, -.0012, 0] for p in r]); fl = [tuple(i) for i in gridf(7, 7)]; N = normals(q, fl); fl = [i[::-1] for i in fl] if N[:, 1].mean() > 0 else fl; s.add('badge', q, fl, near_w(s, q, (V, f, Wn)), dict(mat='badge'), np.stack(np.meshgrid(a*.5+.5, a*.5+.5), -1).reshape(-1, 2), posed=True)
def smooth_line(p, n):
    for _ in range(n): p = np.r_[p[:1], p[1:-1]*.5+(p[:-2]+p[2:])*.25, p[-1:]]
    return p
def blur_w(W, nu, nv):
    from scipy.ndimage import gaussian_filter; W = gaussian_filter(W.reshape(nv, nu, -1), (5, 5, 0)).reshape(nu*nv, -1); return W/W.sum(1, keepdims=True)
def near_w(s, V, base): P, F, W = base; _, _, fc = nearest(bvh(P, F), V); return np.array([W[list(F[i])].mean(0) for i in fc])
def strip(s, name, ln, wid, base, m, off=.002, sd=0, uvk=22.):
    """面に沿う細い帯(ひも・縁)"""
    P, F, W = base; t = bvh(P, F); _, n, _ = nearest(t, ln); tg = nrm(np.gradient(ln, axis=0))
    for _ in range(4): n = nrm(np.r_[n[:1], n[:-1]]+n+np.r_[n[1:], n[-1:]])
    b = nrm(np.cross(tg, n)); w = np.array([-.5, -.46, -.2, .2, .46, .5])*wid; h_ = np.array([0, 1, 1.15, 1.15, 1, 0])*.0016; G = ln[None]+b[None]*w[:, None, None]+n[None]*(off+h_)[:, None, None]; k, nn = len(w), len(ln); f = [tuple(q) for q in gridf(nn, k)]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ln, axis=0), axis=1))]; V = G.reshape(-1, 3); N = normals(V, f); f = [q[::-1] for q in f] if np.einsum('ij,ij->', N, np.tile(n, (k, 1))) < 0 else f; V2 = np.r_[V, V-np.tile(n, (k, 1))*.0012]; f2 = f+[tuple(i+len(V) for i in q[::-1]) for q in f]; uv = np.tile(np.stack(np.broadcast_arrays(w[:, None], L[None]), -1).reshape(-1, 2)*uvk, (2, 1)); Wn = near_w(s, V2, base)
    if name in ('aprhem', 'strap', 'tie'): j = sum(ARM, []); Wn[:, H.BI['spine_03']] += Wn[:, j].sum(1); Wn[:, j] = 0          # エプロンのひもと縁は腕に引っぱられない
    s.add(name, V2, f2, Wn, m, uv, posed=True)

def cook():
    s = Person('cook', 1.70, pose_cook, gender=1., age=.80, weight=.82, muscle=.5, height=.5, extra=[('head/head-fat-incr', .55), ('head/head-square', .3), ('cheek/l-cheek-volume-incr', .3), ('cheek/r-cheek-volume-incr', .3), ('neck/neck-double-incr', .4), ('stomach/stomach-pregnant-incr', .25) if os.path.exists(H.MPFB+'/targets/stomach/stomach-pregnant-incr.target.gz') else ('head/head-round', .1)])
    s.body('middleage_asian_male', (1.0, .97, .96), forearm=.22, gloved=True, brow='eyebrow008', slit=.42, hairline=(HL_M, '#2a2522', .80))
    s.strands(HL_M, 9000, lambda az, z: .030+.018*np.clip(1-abs(az)/70, 0, 1)*np.clip(z, 0, 1), '#1d1917', whorl=(0, .05, .10), lift=.30, wave=.2, gap=.0045, seg=5, jit=.6, seed=5, gray=.10, droop=.22, width=.0007)
    inner = dict(mat='shirt_gray'); V, F, W = s.suit(); T, C = s.region(V, W); jn = s.h.jc['joint-neck']; V, F, W = clip(V, F, np.minimum(np.minimum(V[:, 2]-jn[2]+.34, .085-np.abs(V[:, 0])), jn[1]+.03-V[:, 1]), W); V, F, W = clip(V, F, jn[2]+.012+.018*np.clip((V[:, 1]-jn[1])/.05, -1.6, 1)-V[:, 2], W); V, F, W = subd(V, F, W); s.add('undershirt', V+normals(V, F)*.004, F, W, inner, s_uv(V)*8)
    m = dict(mat='samue'); vn = (jn[2]-.215, .40, .10); P, F, W, Vr = s.garment('samue', m, sleeve=1.60, hem=.50, neck=.0, ease=(.022, .027, .038), vneck=vn, frames=60, settle=26, mass=.33, ten=16, bend=2.4, grav=.75)
    ls = loops(F); l = max(ls, key=lambda q: P[q][:, 2].max()); cl = smooth_loop(P[l], 10); s.ribbon('collar', dict(mat='samue_band'), cl, (-.006, .046), (P, F, W), off=.004, thick=.005, side=_side(P, F, l), rows=7)
    b = cl[np.argmin(cl[:, 2])]; t = bvh(P, F); ln = []                                  # 右前の打ち合わせの線
    for q in np.linspace(0, 1, 26): r = t.ray_cast(Vector((b[0]+.012+.10*q, -.6, b[2]+.03-.30*q)), Vector((0, 1, 0))); r[0] is not None and ln.append(np.array(r[0]))
    strip(s, 'lap', smooth_line(np.array(ln), 3), .046, (P, F, W), dict(mat='samue_band'), .003)
    for q in ls:
        if q is not l and abs(P[q][:, 0].mean()-.875) > .12 and len(q) < len(l)*2 and P[q][:, 2].std() < .1 and P[q][:, 2].mean() > .95: s.ribbon('sleevehem', m, P[q], (-.002, .022), (P, F, W), off=.001, thick=.002, side=_side(P, F, q), rows=4)
    for sd in 'lr': s.armcover(sd, 1.05, 1.93)
    s.glove('r', .86, .0028); s.pants(dict(mat='pants_black'), ease=(.016, .026, .04), frames=40, settle=16, mass=.3, ten=14, bend=1.); s.trim('pants', 'samue'); s.shoes('shoes04'); s.mask(low=.012); s.glasses(.010); return s
def smooth_loop(p, n):
    for _ in range(n): p = p*.5+(np.roll(p, 1, 0)+np.roll(p, -1, 0))*.25
    return p
def old():
    s = Person('old', 1.64, pose_old, gender=1., age=.86, weight=.50, muscle=.42, height=.45, extra=[('head/head-rectangular', .3), ('cheek/l-cheek-inner-decr', .3), ('cheek/r-cheek-inner-decr', .3)]); s.body('old_asian_male', (.98, 1.08, 1.16), forearm=.3, brow='eyebrow010', slit=.30, hairline=(HL_M, '#4a443e', .72))
    s.strands(HL_M, 8500, lambda az, z: .046+.014*np.clip(z, 0, 1), '#5e5146', whorl=(.02, .04, .10), lift=.36, wave=.14, gap=.005, seg=5, jit=.45, seed=8, gray=.36, droop=.20, part=-.03, width=.0008)
    m = dict(mat='jacket_brown'); P, F, W, Vr = s.garment('jacket', m, sleeve=1.88, hem=.53, neck=.012, ease=(.024, .024, .022), frames=60, settle=26, mass=.35, ten=16, bend=1.8); l = max(loops(F), key=lambda q: P[q][:, 2].mean()); s.ribbon('neckrib', m, smooth_loop(P[l], 2), (-.028, .018), (P, F, W), off=.003, thick=.006, side=_side(P, F, l), rows=6)
    s.pants(dict(mat='pants_gray'), ease=(.014, .024, .04), frames=50, settle=20, mass=.3, ten=14, bend=1.); s.shoes('shoes04'); return s
def standing(h): P = H.neutral(h, spread=.095); return P
def guest(name, tall, top, bottom, shoes, skin, hair, seed, sleeve=1.93, hem=.50, ease=(.020, .020, .016), wide=0., band=None, mask=False, stripe=False, **k):
    s = Person(name, tall, standing, **k); s.body(skin, (1., .97, .95), forearm=.18, brow='eyebrow00'+('2' if k['gender'] else '7'), slit=.1, hairline=(HL_M if k['gender'] else HL_W, '#15110f', .92))
    if 'mesh' in hair: s.hairmesh(hair['mesh'], hair.get('tint', (.35, .33, .33)), hair.get('name')); s.strands(HL_W, 2500, lambda az, z: .05, hair.get('col', '#14100e'), lift=.12, wave=.05, gap=.006, seg=5, seed=seed, droop=.5, part=.01, jit=.2)
    else: s.strands(HL_M, 8000, hair['len'], hair['col'], whorl=hair.get('whorl', (.01, .05, .10)), lift=hair.get('lift', .4), wave=.2, gap=.006, seg=5, seed=seed, jit=.5, droop=hair.get('droop', .3), width=.0010)
    m = dict(mat=top); P, F, W, Vr = s.garment('top', m, sleeve=sleeve, hem=hem, neck=.006, ease=ease, frames=40, settle=26, mass=.3, ten=14, bend=1.4); l = max(loops(F), key=lambda q: P[q][:, 2].mean()); s.ribbon('neckrib', dict(mat=band or top), smooth_loop(P[l], 2), (-.016, .020), (P, F, W), off=.002, thick=.005, side=_side(P, F, l), rows=5)
    for q in loops(F):
        if q is not l: s.ribbon('rib', dict(mat=band or top), P[q], (-.004, .05), (P, F, W), off=.001, thick=.003, side=_side(P, F, q), rows=5)
    if stripe:                                               # 袖の白線
        V, F0, W0 = P, F, W; T, C = s.region(Vr, W); t = bvh(P, F)
        for sd, sg in (('l', 1), ('r', -1)):
            for k_ in (-.012, 0, .012):
                ln = []
                for q in np.linspace(.12, 1.8, 40): i = np.nonzero((T > -.5) & (Vr[:, 0]*sg > 0) & (np.abs(T-q) < .06))[0]; d = (Vr[i]-C[i])@np.array([sg*.55, .25, .8]); ln.append(P[i[np.argsort(-d)[:4]]].mean(0))
                ln = smooth_line(np.array(ln), 6)+[0, k_, 0]; ln = nearest(t, ln)[0]; strip(s, 'stripe', ln, .006, (P, F, W), dict(mat='white_tape'), .0012)
    s.pants(dict(mat=bottom), ease=(.014, .026, .05), wide=wide, frames=30, settle=20, mass=.3, ten=14, bend=1.2); s.shoes(*shoes); mask and s.mask(low=.003); return s
CAST = dict(woman=woman, cook=cook, old=old,
    guest1=lambda: guest('guest1', 1.74, 'knit_black', 'pants_charcoal', ('shoes05',), 'young_asian_male', dict(len=lambda a, z: .055, col='#120e0c'), 11, wide=.35, gender=1., age=.5, weight=.45, muscle=.5, height=.55),
    guest2=lambda: guest('guest2', 1.71, 'sweat_gray', 'pants_navy', ('shoes06',), 'young_asian_male', dict(len=lambda a, z: .045+.02*z, col='#1b1411', droop=.2, lift=.5), 12, wide=.25, gender=1., age=.52, weight=.52, muscle=.5, height=.5),
    guest3=lambda: guest('guest3', 1.60, 'jersey_black', 'pants_black', ('shoes05',), 'young_asian_female', dict(mesh='long01', tint=(.26, .24, .25)), 13, stripe=True, mask=True, gender=0., age=.5, weight=.45, muscle=.45, height=.5),
    guest4=lambda: guest('guest4', 1.62, 'coat_beige', 'pants_charcoal', ('shoes04',), 'middleage_asian_female', dict(mesh='bob01', tint=(.5, .42, .38)), 14, hem=.40, ease=(.030, .026, .026), gender=0., age=.60, weight=.55, muscle=.45, height=.5),
    guest5=lambda: guest('guest5', 1.65, 'parka_olive', 'pants_gray', ('shoes04',), 'old_asian_male', dict(len=lambda a, z: .030+.012*z, col='#8d877e', droop=.25, lift=.35), 15, hem=.46, ease=(.026, .026, .026), gender=1., age=.88, weight=.55, muscle=.42, height=.45),
    guest6=lambda: guest('guest6', 1.57, 'knit_red', 'pants_navy', ('shoes05',), 'young_asian_female', dict(mesh='bob01', name='bob02', tint=(.27, .22, .21)), 16, ease=(.022, .022, .018), gender=0., age=.5, weight=.48, muscle=.42, height=.48))
if __name__ == '__main__':
    reset(); d = sys.argv[-2]; s = CAST[sys.argv[-1]](); s.save(d)
