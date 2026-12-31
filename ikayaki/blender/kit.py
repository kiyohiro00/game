"""小さな道具箱: 配列からメッシュを作る関数と, 材質の一覧。単位はm, Zが上, 屋台の正面は -Y。"""
import bpy, os, math, json, numpy as np
from mathutils import Matrix, Vector, noise
TEX = os.environ.get('IKA_TEX', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'))
def texfile(f):
    """元の絵が無ければ, 公開している軽い絵(assets/tex)を使う"""
    p = os.path.join(TEX, f); q = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../assets/tex', os.path.splitext(f)[0]+'.webp'); return p if os.path.exists(p) or not os.path.exists(q) else os.path.abspath(q)
RS = np.random.RandomState(7)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def coll(n):
    c = bpy.data.collections.get(n)
    if not c: c = bpy.data.collections.new(n); bpy.context.scene.collection.children.link(c)
    return c
CUR = ['static']
def lin(h):
    h = h.lstrip('#'); c = np.array([int(h[i:i+2], 16)/255 for i in (0, 2, 4)])
    return tuple(np.where(c <= .04045, c/12.92, ((c+.055)/1.055)**2.4))
def image(f, data=False):
    k = f + ('#d' if data else ''); im = bpy.data.images.get(k)
    if not im:
        im = bpy.data.images.load(texfile(f)); im.name = k
        if data: im.colorspace_settings.name = 'Non-Color'
    return im
MATP = {}
def mat(name, color='#ffffff', rough=.6, metal=0, tex=None, nor=None, ns=1., nrep=1., rep=1., spec=.5, coat=0, coat_r=.1, trans=0, ior=1.45,
        alpha=1, emis=None, es=0, sheen=0, sss=0, sssr=(1, .3, .15), transl=0, back=None, vcol=None, atex=False):
    m = bpy.data.materials.get(name)
    if m: return m
    MATP[name] = {k: v for k, v in dict(color=color, rough=rough, metal=metal, tex=tex, nor=nor, ns=ns, nrep=nrep, rep=rep, spec=spec, coat=coat, coat_r=coat_r, alpha=alpha, emis=emis, es=es, sheen=sheen, transl=transl, vcol=vcol, atex=atex).items() if v not in (None, 0, False)}
    m = bpy.data.materials.new(name); m['p'] = json.dumps(MATP[name]); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links; b = N['Principled BSDF']; I = b.inputs
    c = (*lin(color), 1); I['Base Color'].default_value = c; I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['Specular IOR Level'].default_value = spec
    I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = coat_r; I['IOR'].default_value = ior; I['Transmission Weight'].default_value = trans; I['Alpha'].default_value = alpha
    if sheen: I['Sheen Weight'].default_value = sheen; I['Sheen Roughness'].default_value = .5
    if sss: I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = sssr; I['Subsurface Scale'].default_value = .008
    def tx(f, data, r):
        t = N.new('ShaderNodeTexImage'); t.image = image(f, data)
        if r != 1:
            u = N.new('ShaderNodeUVMap'); mp = N.new('ShaderNodeMapping'); r = r if hasattr(r, '__len__') else (r, r); mp.inputs['Scale'].default_value = (r[0], r[1], 1); L.new(u.outputs[0], mp.inputs[0]); L.new(mp.outputs[0], t.inputs[0])
        return t
    csrc = None
    if tex:
        t = tx(tex, False, rep); csrc = t.outputs[0]
        if atex: L.new(t.outputs[1], I['Alpha'])
    if vcol:
        v = N.new('ShaderNodeVertexColor'); v.layer_name = vcol
        if csrc:
            x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; L.new(csrc, x.inputs[6]); L.new(v.outputs[0], x.inputs[7]); csrc = x.outputs[2]
        else: csrc = v.outputs[0]
    if csrc: L.new(csrc, I['Base Color'])
    if nor:
        t = tx(nor, True, nrep); n = N.new('ShaderNodeNormalMap'); n.inputs[0].default_value = ns; L.new(t.outputs[0], n.inputs[1]); L.new(n.outputs[0], I['Normal'])
    if emis is not None:
        I['Emission Strength'].default_value = es
        if emis == 'tex': L.new(csrc, I['Emission Color'])
        else: I['Emission Color'].default_value = (*lin(emis), 1)
    if transl:   # thin cloth: light passes through
        out = N['Material Output']; tb = N.new('ShaderNodeBsdfTranslucent'); mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = transl
        if csrc: L.new(csrc, tb.inputs[0])
        else: tb.inputs[0].default_value = c
        L.new(b.outputs[0], mx.inputs[1]); L.new(tb.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0])
    m['tag'] = name
    return m

def obj(name, V, F, m, uv=None, smooth=True, col=None, c=None):
    V = np.asarray(V, float); me = bpy.data.meshes.new(name); me.from_pydata(V.tolist(), [], [tuple(int(i) for i in f) for f in F]); me.update()
    if uv is not None:
        l = me.uv_layers.new(name='UVMap'); li = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', li); uv = np.asarray(uv, np.float32)
        l.data.foreach_set('uv', (uv[li] if len(uv) == len(V) else uv).ravel())
    if col is not None:
        a = me.color_attributes.new('Col', 'BYTE_COLOR', 'POINT'); cc = np.ones((len(V), 4), np.float32); cc[:, :3] = col; a.data.foreach_set('color', cc.ravel())
    o = bpy.data.objects.new(name, me); coll(c or CUR[0]).objects.link(o)
    if m: me.materials.append(m)
    if smooth: me.shade_smooth()
    return o
def gridf(nu, nv, wrap=False, base=0):
    i = np.arange(nv-1)[:, None]; j = np.arange(nu if wrap else nu-1)[None]; j1 = (j+1) % nu
    return (np.stack([i*nu+j, i*nu+j1, (i+1)*nu+j1, (i+1)*nu+j], -1).reshape(-1, 4)+base)
def sheet(name, P, m, uv=None, flip=False, **k):
    """P: (nv,nu,3)。UVは左上から"""
    nv, nu = P.shape[:2]; F = gridf(nu, nv)
    if flip: F = F[:, ::-1]
    if uv is None: u, v = np.meshgrid(np.linspace(0, 1, nu), np.linspace(1, 0, nv)); uv = np.stack([u, v], -1)
    return obj(name, P.reshape(-1, 3), F, m, uv.reshape(-1, 2), **k)
def frames(p):
    p = np.asarray(p, float); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]+1e-12
    n = np.zeros_like(p); a = np.array([0, 0, 1.]) if abs(t[0][2]) < .9 else np.array([1., 0, 0]); n[0] = np.cross(t[0], a); n[0] /= np.linalg.norm(n[0])
    for i in range(1, len(p)): v = n[i-1]-t[i]*(n[i-1]@t[i]); n[i] = v/(np.linalg.norm(v)+1e-12)
    return t, n, np.cross(t, n)
def tubeg(p, r, k=8, cap=True, prof=None):
    """中心線 p に沿う管。r は半径(点ごと可), prof は断面の (k,2)"""
    p = np.asarray(p, float); n = len(p); t, a, b = frames(p); r = np.broadcast_to(np.asarray(r, float), (n,)); th = np.arange(k)*2*np.pi/k
    c = np.stack([np.cos(th), np.sin(th)], 1) if prof is None else np.asarray(prof); k = len(c)
    V = p[:, None]+r[:, None, None]*(a[:, None]*c[None, :, :1]+b[:, None]*c[None, :, 1:]); V = V.reshape(-1, 3); F = [tuple(f) for f in gridf(k, n, True)]
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; uv = np.stack(np.broadcast_arrays(np.linspace(0, 1, k)[None], s[:, None]*4), -1).reshape(-1, 2)
    if cap: F += [tuple(range(k))[::-1], tuple(range((n-1)*k, n*k))]
    return V, F, uv
def tube(name, p, r, m, k=8, **q):
    V, F, uv = tubeg(p, r, k); return obj(name, V, F, m, uv, **q)
def merge(parts):
    V, F, U, b = [], [], [], 0
    for v, f, u in parts: V.append(v); U.append(u); F += [tuple(i+b for i in x) for x in f]; b += len(v)
    return np.concatenate(V), F, np.concatenate(U)
def spline(p, n=40):
    from scipy.interpolate import CubicSpline
    p = np.asarray(p, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1)+1e-9)]; return CubicSpline(t, p)(np.linspace(0, t[-1], n))
def boxg(x0, y0, z0, x1, y1, z1, bev=0.):
    V, F, U = [], [], []; b = bev; lo, hi = np.array([x0, y0, z0], float), np.array([x1, y1, z1], float); idx = {}
    def add(p, n):
        V.append(p); a = np.argmax(np.abs(n)); U.append([p[i] for i in ((1, 2), (0, 2), (0, 1))[a]]); return len(V)-1
    if b <= 0:
        for a in range(3):
            u, v = [(1, 2), (2, 0), (0, 1)][a]
            for s in (0, 1):
                q = []; n = np.zeros(3); n[a] = 2*s-1
                for du, dv in ((0, 0), (1, 0), (1, 1), (0, 1)): p = lo.copy(); p[a] = (lo, hi)[s][a]; p[u] = (lo, hi)[du][u]; p[v] = (lo, hi)[dv][v]; q.append(add(p, n))
                F.append(tuple(q if s else q[::-1]))
        return np.array(V), F, np.array(U)
    # chamfered box
    C = {}
    for sx in (0, 1):
        for sy in (0, 1):
            for sz in (0, 1):
                s = (sx, sy, sz); c = np.array([(lo, hi)[s[i]][i] for i in range(3)]); d = np.array([1-2*s[i] for i in range(3)])*b
                for a in range(3): p = c+d; p[a] = c[a]; n = np.zeros(3); n[a] = 1; C[s, a] = add(p, n)
    def q(*k): F.append(tuple(k))
    for a in range(3):
        u, v = [(1, 2), (2, 0), (0, 1)][a]
        def key(sa, su, sv): s = [0]*3; s[a] = sa; s[u] = su; s[v] = sv; return tuple(s)
        for s in (0, 1):
            r = [C[key(s, *w), a] for w in ((0, 0), (1, 0), (1, 1), (0, 1))]; F.append(tuple(r if s else r[::-1]))
        for su in (0, 1):
            for sv in (0, 1):
                k0, k1 = key(0, su, sv), key(1, su, sv); r = [C[k0, u], C[k1, u], C[k1, v], C[k0, v]]; F.append(tuple(r if su ^ sv else r[::-1]))
    for s in [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]:
        r = [C[s, 0], C[s, 1], C[s, 2]]; F.append(tuple(r if (sum(s) % 2) else r[::-1]))
    return np.array(V), F, np.array(U)
def box(name, x0, y0, z0, x1, y1, z1, m, bev=.003, **k):
    V, F, U = boxg(x0, y0, z0, x1, y1, z1, bev); return obj(name, V, F, m, U, smooth=False, **k)
def lathe(name, prof, m, seg=48, at=(0, 0, 0), wob=0, **k):
    pr = np.asarray(prof, float); n = len(pr); th = np.arange(seg)*2*np.pi/seg; V = np.stack([pr[:, :1]*np.cos(th), pr[:, :1]*np.sin(th), np.repeat(pr[:, 1:], seg, 1)], -1).reshape(-1, 3)
    if wob: V += wob*RS.randn(*V.shape)
    F = gridf(seg, n, True); uv = np.stack([V[:, 0], V[:, 1]], 1); return obj(name, V+np.array(at), F, m, uv, **k)
def fbm(P, f=1., o=4, seed=0):
    out = np.zeros(len(P))
    for i, p in enumerate(P):
        v, a, q = 0, 1, Vector(p)*f+Vector((seed*17.3, seed*5.1, 3.7*seed))
        for _ in range(o): v += a*noise.noise(q); q = q*2.03; a *= .5
        out[i] = v
    return out
def cloth(o, pins, frames=50, mass=.25, tension=20, bend=.4, gravity=1., cols=(), dist=.006, quality=6, air=2., pressure=None, self_col=False, move=None, sew=None):
    """布の計算をして, その形で固定する。pins: 頂点番号"""
    sc = bpy.context.scene; bpy.context.view_layer.objects.active = o; g = o.vertex_groups.new(name='pin'); g.add([int(i) for i in pins], 1, 'REPLACE')
    for c in cols:
        if not any(x.type == 'COLLISION' for x in c.modifiers): md = c.modifiers.new('c', 'COLLISION')
        c.collision.thickness_outer = dist; c.collision.cloth_friction = 8
    m = o.modifiers.new('cloth', 'CLOTH'); s = m.settings; s.quality = quality; s.mass = mass; s.tension_stiffness = s.compression_stiffness = tension; s.shear_stiffness = tension*.4; s.bending_stiffness = bend; s.vertex_group_mass = 'pin'; s.air_damping = air; s.effector_weights.gravity = gravity
    m.collision_settings.use_collision = bool(cols); m.collision_settings.distance_min = dist; m.collision_settings.use_self_collision = self_col; m.collision_settings.self_distance_min = dist*.7
    if pressure: s.use_pressure = True; s.uniform_pressure_force = pressure
    m.point_cache.frame_end = frames; sc.frame_start = 1; sc.frame_end = frames
    for f in range(1, frames+1):
        sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg); me = e.to_mesh(); V = np.empty(len(me.vertices)*3); me.vertices.foreach_get('co', V); e.to_mesh_clear(); o.modifiers.remove(m); o.data.vertices.foreach_set('co', V); o.data.update(); sc.frame_set(1)
    return o
def solid(o, t, offset=0):
    m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = t; m.offset = offset; return apply(o)
def apply(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); o.modifiers.clear(); o.data = me; return o
def subdiv(o, n=1):
    m = o.modifiers.new('d', 'SUBSURF'); m.levels = m.render_levels = n; return apply(o)
def verts(o):
    V = np.empty(len(o.data.vertices)*3); o.data.vertices.foreach_get('co', V); return V.reshape(-1, 3)
def setv(o, V): o.data.vertices.foreach_set('co', np.asarray(V, float).ravel()); o.data.update()
