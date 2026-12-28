"""撮影セット: 空(HDRI), 砂利の駐車スペース, 車内の照明, カメラ。素材は Poly Haven (CC0)"""
import bpy, os, numpy as np
from mathutils import Matrix
from scipy.ndimage import gaussian_filter as gf, map_coordinates
from PIL import Image
AS = os.environ.get('CAMPER_ASSETS', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets'))
SUN_U, HC = .6003, 1.65          # HDRI内の太陽の横位置, HDRIの撮影高さ
def _n(nt, t, **k):
    n = nt.nodes.new(t)
    for a, v in k.items(): setattr(n, a, v)
    return n
def env(hdri='meadow_2_4k.hdr', sun_az=-120., strength=1., clamp=None):
    """sun_az: 太陽の方位(度)。x=車の後ろ, y=車の右"""
    w = bpy.data.worlds.new('sky'); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; rot = np.radians(-(SUN_U - .5) * 360 - sun_az)
    t = _n(nt, 'ShaderNodeTexEnvironment'); t.image = bpy.data.images.load(os.path.join(AS, hdri)); m = _n(nt, 'ShaderNodeMapping'); g = _n(nt, 'ShaderNodeTexCoord'); m.inputs['Rotation'].default_value[2] = rot
    nt.links.new(g.outputs['Generated'], m.inputs[0]); nt.links.new(m.outputs[0], t.inputs[0]); nt.links.new(t.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength; w.cycles.sampling_method = 'MANUAL'; w.cycles.sample_map_resolution = 2048
    return t.image, rot, strength
def ground(E, tex='clean_pebbles', tile=2.1, x=(-5.5, 8.5), y=(-6.5, 6.5), d=.0125, amp=.034, far=70., center=(1.5, 0)):
    """近くは本物の凹凸がある砂利, 外側はHDRIの草地を地面へ投影してつなぐ"""
    img, rot, st = E; rng = np.random.default_rng(3); H = np.asarray(Image.open(f'{AS}/{tex}_disp_2k.jpg').convert('L'), np.float32) / 255; n = H.shape[0]
    X, Y = np.meshgrid(np.arange(x[0], x[1], d), np.arange(y[0], y[1], d), indexing='ij'); s = lambda u, v: map_coordinates(H, [(-v % 1) * n, (u % 1) * n], order=1, mode='grid-wrap')
    c, si = np.cos(1.1), np.sin(1.1); U1 = (X / tile, Y / tile); U2 = ((c * X - si * Y) / tile + .37, (si * X + c * Y) / tile + .61)
    nz = lambda sg: (lambda q: (q - q.mean()) / q.std())(gf(rng.standard_normal(X.shape).astype(np.float32), sg / d)); M = np.clip(.5 + 1.6 * nz(.35), 0, 1); M = M * M * (3 - 2 * M)
    big = nz(.9); Z = (s(*U1) * (1 - M) + s(*U2) * M - .5) * amp + big * .004
    r = np.sqrt(((X - center[0]) / 6.4) ** 2 + ((Y - center[1]) / 5.6) ** 2) + .045 * nz(.25) + .02 * nz(.06); fade = np.clip((.98 - r) / .10, 0, 1); edge = np.minimum.reduce([X - x[0], x[1] - X, Y - y[0], y[1] - Y]); fade *= np.clip(edge / .3, 0, 1)
    # タイヤの下は少し沈める
    for ax in (0., 2.65):
        for sy in (-.655, .655): Z -= .012 * np.exp(-(((X - ax) / .16) ** 2 + ((Y - sy) / .12) ** 2) ** 2) + Z * .6 * np.exp(-(((X - ax) / .14) ** 2 + ((Y - sy) / .11) ** 2) ** 2)
    Z = Z * fade - .004; nx, ny = X.shape; P = np.stack([X, Y, Z], -1).reshape(-1, 3); i = np.arange(nx * ny).reshape(nx, ny); F = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4)
    me = bpy.data.meshes.new('gravel'); me.vertices.add(len(P)); me.vertices.foreach_set('co', P.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(len(F)) * 4); me.update(calc_edges=True); me.shade_smooth()
    a = me.color_attributes.new('mix', 'FLOAT_COLOR', 'POINT'); tone = np.clip(.5 + .22 * nz(1.4), 0, 1); a.data.foreach_set('color', np.stack([M, fade, tone, np.ones_like(M)], -1).astype(np.float32).ravel())
    o = bpy.data.objects.new('gravel', me); bpy.context.scene.collection.objects.link(o)
    def mat(name, near):
        m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); L = nt.links.new; out = _n(nt, 'ShaderNodeOutputMaterial'); geo = _n(nt, 'ShaderNodeNewGeometry')
        sub = _n(nt, 'ShaderNodeVectorMath', operation='SUBTRACT'); sub.inputs[1].default_value = (*center, HC); mp = _n(nt, 'ShaderNodeMapping'); mp.inputs['Rotation'].default_value[2] = rot; te = _n(nt, 'ShaderNodeTexEnvironment'); te.image = img; em = _n(nt, 'ShaderNodeEmission'); em.inputs[1].default_value = st
        L(geo.outputs['Position'], sub.inputs[0]); L(sub.outputs[0], mp.inputs[0]); L(mp.outputs[0], te.inputs[0]); L(te.outputs[0], em.inputs[0])
        if not near: L(em.outputs[0], out.inputs[0]); return m
        at = _n(nt, 'ShaderNodeVertexColor'); at.layer_name = 'mix'; sp = _n(nt, 'ShaderNodeSeparateColor'); L(at.outputs[0], sp.inputs[0]); mk_ = []
        for th, off in ((0, (0, 0, 0)), (1.1, (.37, .61, 0))):
            q = _n(nt, 'ShaderNodeMapping'); q.inputs['Rotation'].default_value[2] = th; q.inputs['Scale'].default_value = (1 / tile,) * 3; q.inputs['Location'].default_value = off; L(geo.outputs['Position'], q.inputs[0]); r_ = []
            for f, cs in (('diff', 'sRGB'), ('rough', 'Non-Color')): t = _n(nt, 'ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{AS}/{tex}_{f}_2k.jpg', check_existing=True); t.image.colorspace_settings.name = cs; L(q.outputs[0], t.inputs[0]); r_.append(t)
            mk_.append(r_)
        def mx(a, b, f): z = _n(nt, 'ShaderNodeMix', data_type='RGBA'); L(f, z.inputs[0]); L(a, z.inputs[6]); L(b, z.inputs[7]); return z.outputs[2]
        col = mx(mk_[0][0].outputs[0], mk_[1][0].outputs[0], sp.outputs[0]); rg = mx(mk_[0][1].outputs[0], mk_[1][1].outputs[0], sp.outputs[0]); hs = _n(nt, 'ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = .45; mr = _n(nt, 'ShaderNodeMapRange'); mr.inputs[3].default_value = .95; mr.inputs[4].default_value = 1.35; L(sp.outputs[2], mr.inputs[0]); L(mr.outputs[0], hs.inputs['Value']); L(col, hs.inputs['Color'])
        b = _n(nt, 'ShaderNodeBsdfPrincipled'); b.inputs['Specular IOR Level'].default_value = .3; L(hs.outputs[0], b.inputs['Base Color']); L(rg, b.inputs['Roughness']); ms = _n(nt, 'ShaderNodeMixShader'); L(sp.outputs[1], ms.inputs[0]); L(em.outputs[0], ms.inputs[1]); L(b.outputs[0], ms.inputs[2]); L(ms.outputs[0], out.inputs[0]); return m
    me.materials.append(mat('gravel', True))
    # 遠景: 平らな地面から立ち上がる大きなドーム(カメラと窓越しにだけ見える。光はHDRIから直接あてる)
    R0, R1 = 15., 46.; rr = np.r_[np.linspace(5., R0, 6), R0 + (R1 - R0) * np.sin(np.linspace(.05, 1, 26) * np.pi / 2)]; zz = np.where(rr <= R0, -.006, 0.) + np.r_[np.zeros(6), 34 * (1 - np.cos(np.linspace(.05, 1, 26) * np.pi / 2))]; k = 96; t = np.arange(k) * 2 * np.pi / k; rr = np.r_[rr, 40, 20, .01]; zz = np.r_[zz, 60, 76, 80]
    v = [(center[0] + r_ * np.cos(a_), center[1] + r_ * np.sin(a_), z_) for r_, z_ in zip(rr, zz) for a_ in t]; q = [[i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j] for i in range(len(rr) - 1) for j in range(k)]
    m2 = bpy.data.meshes.new('meadow'); m2.from_pydata(v, [], q); m2.materials.append(mat('meadow', False)); o2 = bpy.data.objects.new('meadow', m2); bpy.context.scene.collection.objects.link(o2); o2.visible_shadow = o2.visible_diffuse = o2.visible_glossy = o2.visible_volume_scatter = False
def cabin_lights(power=.32):
    """LED(発光材質の小さな円)の位置に面光源を足し, 窓にはポータルを置く"""
    warm = (1, .78, .55)
    def area(n, p, size, w, col, d=(0, 0, -1), sy=None, portal=False):
        l = bpy.data.lights.new(n, 'AREA'); l.energy = w; l.color = col; l.shape = 'RECTANGLE' if sy else 'DISK'; l.size = size
        if sy: l.size_y = sy
        o = bpy.data.objects.new(n, l); bpy.context.scene.collection.objects.link(o); from mathutils import Vector; o.location = p; o.rotation_euler = Vector(d).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; l.cycles.is_portal = portal
    for x, y in ((1.69, -.33), (1.69, .33), (2.38, -.33), (2.38, .33)): area('l_c', (x, y, 2.552), .05, power, warm)
    for x in (2.45, 2.85): area('l_o', (x, .72, 2.138), .045, power * .5, warm)
    area('l_bar', (2.67, -.70, 2.120), .48, power * .9, (.86, .93, 1), sy=.02)
    for s in (-1, 1): area('l_b', (1.45, s * .835, 2.24), .10, power * .5, warm, (0, -s, 0), sy=.05)
    for z in (1.99, 1.47): area('l_r', (3.33, -.80, z), .08, power * .3, warm, (0, 1, 0), sy=.05)
def exposure(ev, look='AgX - Medium High Contrast', wb=None):
    v = bpy.context.scene.view_settings; v.use_white_balance = bool(wb); v.white_balance_temperature = wb or 6500; v.exposure = ev; v.view_transform = 'AgX'
    try: v.look = look
    except Exception: v.look = 'None'
def camera(pos, tgt, mm, w, h, fstop=None, focus=None, shift=(0, 0), roll=0):
    sc = bpy.context.scene; cd = bpy.data.cameras.new('cam'); co = bpy.data.objects.new('cam', cd); sc.collection.objects.link(co); sc.camera = co; p = np.array(pos, float); F = np.array(tgt, float) - p; L = np.linalg.norm(F); F /= L; R = np.cross(F, [0, 0, 1]); R /= np.linalg.norm(R); U = np.cross(R, F)
    c, s = np.cos(np.radians(roll)), np.sin(np.radians(roll)); R, U = c * R + s * U, c * U - s * R; co.matrix_world = Matrix([[R[i], U[i], -F[i], p[i]] for i in range(3)] + [[0, 0, 0, 1]]); cd.sensor_width = 36; cd.lens = mm; cd.shift_x, cd.shift_y = shift; cd.clip_start = .01; cd.clip_end = 1000
    if fstop: cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop; cd.dof.focus_distance = focus or L
    sc.render.resolution_x = w; sc.render.resolution_y = h; sc.render.resolution_percentage = 100; return co
