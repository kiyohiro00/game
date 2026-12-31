"""Web用の書き出し: 材質ごとに頂点をまとめた生データ(raw/) と一覧(scene.json)。圧縮は pack.mjs"""
import sys, pickle, glob
from kit import *
import cast, food, anim, human as H, cv2
OUT = os.environ['IKA_WORK']; RAW = OUT+'/raw'; os.makedirs(RAW, exist_ok=True); [os.remove(f) for f in glob.glob(RAW+'/*.bin')]
MAN = dict(meshes=[], mats={}, tex={}); LMS = 16.
enc = lambda v: np.clip((np.maximum(v, 0)/LMS)**(1/3), 0, 1)
def put(name, **A):
    d = {}
    for k, a in A.items():
        if a is None: continue
        a = np.ascontiguousarray(a, np.uint32 if k == 'index' else np.float32); a.tofile(f'{RAW}/{name}.{k}.bin'); d[k] = int(a.shape[1]) if a.ndim > 1 else 1
    return d
def texpath(f): return f if os.path.isabs(f) else texfile(f)
def matp(name, m=None):
    if name in MAN['mats']: return
    p = json.loads(m['p']) if m is not None else dict(MATP[name])
    for k in ('tex', 'nor'):
        if k in p: f = texpath(p[k]); b = os.path.splitext(os.path.basename(f))[0]; MAN['tex'][b] = os.path.realpath(f); p[k] = b
    MAN['mats'][name] = p
def uniq(cols):
    a = np.concatenate([np.round(c.astype(np.float64)*s).astype(np.int64) for c, s in cols], 1); _, i, inv = np.unique(a, axis=0, return_index=True, return_inverse=True); return i, inv.ravel()
def static(o, prefix, bake=None, lm=None, kind='static', deep=1.):
    me = o.data; me.calc_loop_triangles(); nt = len(me.loop_triangles); L = np.empty(nt*3, int); me.loop_triangles.foreach_get('loops', L); mi = np.empty(nt, int); me.loop_triangles.foreach_get('material_index', mi); V = verts(o); li = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', li); N = np.empty(len(me.loops)*3, np.float32); me.corner_normals.foreach_get('vector', N); N = N.reshape(-1, 3); uv = {}
    for l in me.uv_layers: u = np.empty(len(me.loops)*2, np.float32); l.data.foreach_get('uv', u); uv[l.name] = u.reshape(-1, 2)
    col = None
    if 'Col' in me.color_attributes: c = np.empty(len(V)*4, np.float32); me.color_attributes['Col'].data.foreach_get('color', c); col = c.reshape(-1, 4)[:, :3]**deep
    for k, m in enumerate(me.materials):
        q = L[np.repeat(mi == k, 3)]
        if not len(q): continue
        p = json.loads(m['p']); v = li[q]; T = uv['UVMap'][q]; cs = [(v[:, None], 1), (N[q], 60), (T, 4096)]; lmuv = uv['LM'][q] if lm else None
        if lm: cs.append((lmuv, 8192))
        i, inv = uniq(cs); name = f'{prefix}_{m.name}'; b = None if bake is None else enc(bake[v[i]]); d = put(name, position=V[v[i]], normal=N[q][i], uv=T[i], uv1=None if lmuv is None else lmuv[i], color=col[v[i]] if p.get('vcol') and col is not None else None, bake=b, index=inv); matp(m.name, m); MAN['meshes'].append(dict(name=name, mat=m.name, kind=kind, lm=lm, attrs=d, n=len(i), tris=len(q)//3))
def skins():
    """肌の絵は, 服の外に出ている所(頭・首・手)だけを残して塗りつぶす"""
    for m in MAN['meshes']:
        t = MAN['mats'].get(m['mat'], {}).get('tex', '')
        if m['kind'] != 'skin' or not t.startswith('skin_'): continue
        im = cv2.imread(MAN['tex'][t])[..., :3]; h, w = im.shape[:2]; uv = np.fromfile(f"{RAW}/{m['name']}.uv.bin", np.float32).reshape(-1, 2); I = np.fromfile(f"{RAW}/{m['name']}.index.bin", np.uint32).reshape(-1, 3); k = np.zeros((h, w), np.uint8)
        [cv2.fillConvexPoly(k, q, 255) for q in np.round(np.stack([uv[:, 0]*w, (1-uv[:, 1])*h], 1)[I]).astype(np.int32)]
        k = cv2.dilate(k, np.ones((17, 17), np.uint8)) > 0; im[~k] = im[k].mean(0); f = f'{RAW}/{t}.png'; cv2.imwrite(f, im); MAN['tex'][t] = f; print(t, 'used', round(float(k.mean()), 3))
def person(n):
    d = pickle.load(open(f'{OUT}/../ppl/{n}.pkl', 'rb')); act = cast.Actor(OUT+'/../ppl', n); parts = {}
    for (o, x) in act.obs:
        if x['name'] == 'tie': continue
        V, F = x['V'].astype(float), x['F']; mname = o.data.materials[0].name; T = np.array([t for f in F for t in ((f[0], f[1], f[2]),)+(((f[0], f[2], f[3]),) if len(f) == 4 else ())]); W = x['W']; nor = x['nor'] if x['name'] == 'hair' else None; col = x['col']; uv = x['uv']; mo = x['morph']
        if x['name'] == 'hair':                                # 髪は節の数を減らす
            m = F[1][0]-F[0][0]; ns = len(V)//m; k = m//2; row = np.unique(np.round(np.linspace(0, k-1, 4 if k > 4 else k)).astype(int)); keep = ns if n in ('woman', 'cook', 'old') else int(ns*.8); pick = np.sort(np.random.RandomState(1).permutation(ns)[:keep]); from scipy.spatial import cKDTree; rt = V.reshape(ns, m, 3)[:, 0]; den = np.array([len(q) for q in cKDTree(rt).query_ball_point(rt, .009)]); pick = pick[den[pick] > np.median(den)*(.55 if n == 'woman' else .3)]; eye = act.h.jc['joint-l-eye']; tip = V.reshape(ns, m, 3)[:, -1]; pick = pick[~((tip[pick, 2] < eye[2]-.030) & (rt[pick, 1] < eye[1]+.115) & (abs(rt[pick, 0]) > .045))] if n.startswith('guest') else pick; keep = len(pick); ii = (pick[:, None, None]*m+row[None, :, None]*2+np.arange(2)[None, None]).ravel(); m2 = 2*len(row); V, W, nor, col, uv = V[ii], W[ii], nor[ii], col[ii], uv[ii]; c = V.reshape(-1, 2, 3).mean(1, keepdims=True); V = (c+(V.reshape(-1, 2, 3)-c)*1.6).reshape(-1, 3); q = np.arange(keep)[:, None]*m2+np.arange(len(row)-1)[None]*2; q = q.ravel(); T = np.stack([np.stack([q, q+1, q+3], 1), np.stack([q, q+3, q+2], 1)], 1).reshape(-1, 3)
        if nor is None:
            u, inv = np.unique(np.round(V, 5), axis=0, return_inverse=True); inv = inv.ravel(); fn = np.cross(V[T[:, 1]]-V[T[:, 0]], V[T[:, 2]]-V[T[:, 0]]); A = np.zeros((len(u), 3)); [np.add.at(A, inv[T[:, k]], fn) for k in range(3)]; nor = H.nrm(A)[inv]
        ix = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, ix, 1); w /= w.sum(1, keepdims=True); parts.setdefault(mname, []).append((V, nor, uv, col, ix, w, mo, T))
    for mname, P in parts.items():
        b, I = 0, []
        for p in P: I.append(p[7]+b); b += len(p[0])
        cat = lambda k, f=None: np.concatenate([p[k] if p[k] is not None else np.full((len(p[0]), 3), f) for p in P]); hm = any(p[6] is not None for p in P); hc = any(p[3] is not None for p in P); name = f'{n}_{mname}'; matp(mname, bpy.data.materials[mname]); dd = put(name, position=cat(0), normal=cat(1), uv=cat(2), color=cat(3, 1.) if hc else None, joints=cat(4), weights=cat(5), morph=cat(6, 0.) if hm else None, index=np.concatenate(I).ravel()); MAN['meshes'].append(dict(name=name, mat=mname, kind='skin', actor=n, attrs=dd, n=b, tris=sum(len(i) for i in I)))
    h = act.h; MAN.setdefault('actors', {})[n] = dict(head=np.round(h.H, 5).tolist(), tall=h.height); return h
def lightmap(g):
    r = np.load(f'{OUT}/bake_{g}_dn.npy'); cv2.imwrite(f'{RAW}/lm_{g}.png', np.round(enc(r)[..., ::-1]*255).astype(np.uint8)); MAN['tex'][f'lm_{g}'] = f'{RAW}/lm_{g}.png'
def envmap(k):
    os.environ['OPENCV_IO_ENABLE_OPENEXR'] = '1'; im = bpy.data.images.load(f'{OUT}/env_{k}.exr'); w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1, :, :3]; a = np.maximum(a, 0); M = np.clip(a.max(2, keepdims=True)/32, 1e-6, 1)**.5; M = np.ceil(M*255)/255; rgb = np.clip(a/32/(M*M), 0, 1)**.5; cv2.imwrite(f'{RAW}/env_{k}.png', np.round(np.concatenate([rgb[..., ::-1], M], 2)*255).astype(np.uint8)); MAN['tex'][f'env_{k}'] = f'{RAW}/env_{k}.png'; print('env', k, a.mean((0, 1)))
if __name__ == '__main__':
    bpy.ops.wm.open_mainfile(filepath=OUT+'/bake.blend'); ob = bpy.data.objects
    for g in ('stall_lm', 'env_lm', 'ground', 'food_lm'): static(ob[g], g, lm=g); lightmap(g)
    for g in ('stall_vc', 'env_vc', 'food_vc'):
        b = np.load(f'{OUT}/bake_{g}.npy'); me = ob[g].data; E = np.array([e.vertices[:] for e in me.edges]); keep = np.zeros(len(b), bool)
        for q in me.polygons:
            if me.materials[q.material_index].name in ('bag', 'clear', 'bread'): keep[list(q.vertices)] = True
        for _ in range(4):                                     # 袋などの粒をならす
            s = b.copy(); n = np.ones(len(b)); [(np.add.at(s, E[:, i], b[E[:, 1-i]]), np.add.at(n, E[:, i], 1)) for i in (0, 1)]; b = np.where(keep[:, None], s/n[:, None], b)
        static(ob[g], g, bake=b)
    static(ob['emit'], 'emit', kind='emit')
    for k in ('inside', 'street'): envmap(k)
    PR = food.props()
    for k, obs in PR.items():
        for o in obs: static(o, 'p_'+k+'_'+str(obs.index(o)), kind='prop:'+k, deep=1.5 if k in ('geso', 'ika', 'sugata') else 1.15)      # 手に持つ串は重なりの影が出ないぶん, 色を深くする
    hs = {n: person(n) for n in anim.FN}; skins(); anim.export(hs, RAW); MAN['lms'] = LMS; json.dump(MAN, open(RAW+'/scene.json', 'w')); print('meshes', len(MAN['meshes']), 'verts', sum(m['n'] for m in MAN['meshes']), 'tris', sum(m['tris'] for m in MAN['meshes']), 'tex', len(MAN['tex']))
