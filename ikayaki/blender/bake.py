"""光の焼き込み。静止している物をまとめ, 直接光+間接光の拡散分をライトマップ(大きい面)と頂点(細かい物)に焼く。
python bake.py prep  → bake.blend / python bake.py bake 組 解像度 サンプル数 / python bake.py env"""
import sys, time
from kit import *
import light
OUT = os.environ['IKA_WORK']
SKIP = {'led', 'led2', 'ledw'}; VC = ('squid', 'foliage', 'leaf', 'stone', 'twig', 'fringe', 'braid', 'string', 'rubber', 'bamboo', 'bristle', 'ame', 'amest', 'tare_pool', 'clear', 'glass', 'clearplastic', 'oil', 'decosquid', 'bark', 'bag', 'lead', 'bread', 'kraft', 'green')
def group(o):
    m = o.data.materials[0].name; c = o.users_collection[0].name
    if m in SKIP or m.startswith('lb_'): return 'emit'
    if o.name == 'roof_skirt': return 'env_vc'
    if c == 'food': return 'food_lm' if m.startswith('lacq') or m in ('tare_pool', 'oil') else 'food_vc'
    if o.name in ('road', 'dirt', 'road_edge'): return 'ground'
    if c == 'env': return 'env_vc' if m in VC or o.name[:3] in ('fru', 'yak', 'tak', 'ame') else 'env_lm'
    a = sum(p.area for p in o.data.polygons); return 'stall_vc' if m in VC or a < .012 else 'stall_lm'
FLIP = ('plate', 'leaves', 'manhole', 'roof_in', 'roof_out', 'rock', 'screw', 'foil', 'tare', 'cur_L', 'tarp_R')       # 見える側を表にする
def join(L, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in L: o.data = o.data.copy() if o.data.users > 1 else o.data; o.select_set(True)
    bpy.context.view_layer.objects.active = L[0]; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); len(L) > 1 and bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; o.name = name; return o
def prep():
    import cast, anim; bpy.ops.wm.open_mainfile(filepath=OUT+'/base.blend'); light.night(); G = {}; t = time.time()
    for o in [o for o in bpy.data.objects if o.type == 'MESH']: G.setdefault(group(o), []).append(o)
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.name.startswith(FLIP) and o.name != 'cur_L2': o.data = o.data.copy() if o.data.users > 1 else o.data; o.data.flip_normals()
    for g, L in G.items():
        o = join(L, g); print(g, len(o.data.polygons), time.time()-t)
        if g.endswith('_lm') or g == 'ground': u = o.data.uv_layers.new(name='LM'); o.data.uv_layers.active = u
        if g.endswith('_lm'):
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=.0012, area_weight=0., correct_aspect=False, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT'); print(' uv', time.time()-t)
        if g == 'ground':
            V = verts(o); li = np.empty(len(o.data.loops), int); o.data.loops.foreach_get('vertex_index', li); P = V[li]; uv = np.stack([np.clip((P[:, 0]+10)/20, .002, .998), np.clip((P[:, 1]+8)/11, .002, .998)], 1); o.data.uv_layers['LM'].data.foreach_set('uv', uv.astype(np.float32).ravel())
        if g.endswith('_vc'): a = o.data.color_attributes.new('Bake', 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color = a
        if len(o.data.uv_layers): o.data.uv_layers['UVMap'].active_render = True
    CUR[0] = 'people'; hs = {}
    for n in ('woman', 'cook', 'old'): A = cast.Actor(OUT+'/../ppl', n); A.pose(anim.FN[n](A.h, 0.))
    bpy.ops.wm.save_as_mainfile(filepath=OUT+'/bake.blend')
def bake(g, w, h, spp):
    bpy.ops.wm.open_mainfile(filepath=OUT+'/bake.blend'); s = light.setup(64, 64, spp); s.cycles.use_denoising = False; s.cycles.use_adaptive_sampling = False; s.cycles.sample_clamp_indirect = 3; s.cycles.max_bounces = 5; o = bpy.data.objects[g]; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; b = s.render.bake; b.use_pass_direct = b.use_pass_indirect = True; b.use_pass_color = False; b.margin = 8; t = time.time()
    for m in bpy.data.materials:                               # 金属は拡散光が無いので, 焼くあいだだけ金属でなくする
        if m.node_tree and 'Principled BSDF' in m.node_tree.nodes: m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0
    if g.endswith('_vc'):
        b.target = 'VERTEX_COLORS'; R = []; o.data.color_attributes.active_color = o.data.color_attributes['Bake']
        for k in range(2):                                     # 薄い物は裏からも焼いて明るい方をとる(どちら向きでも真っ黒にならない)
            if k: o.data.flip_normals()
            bpy.ops.object.bake(type='DIFFUSE'); a = np.empty(len(o.data.vertices)*4, np.float32); o.data.color_attributes['Bake'].data.foreach_get('color', a); R.append(a.reshape(-1, 4)[:, :3].copy())
        a = np.maximum(*R)
    else:
        im = bpy.data.images.new('LM', w, h, float_buffer=True, alpha=True)
        for m in o.data.materials: n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; m.node_tree.nodes.active = n; [setattr(x, 'select', x == n) for x in m.node_tree.nodes]
        o.data.uv_layers.active = o.data.uv_layers['LM']; b.target = 'IMAGE_TEXTURES'; bpy.ops.object.bake(type='DIFFUSE', uv_layer='LM'); a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1]
    np.save(f'{OUT}/bake_{g}.npy', a); print('bake', g, a.shape, 'mean', a[..., :3].mean(), 'p99', np.percentile(a[..., :3], 99.5), 'time', time.time()-t)
def envmaps(which, spp):
    """反射用の全天球。人や動く物の間接光にも使う(電球そのものは除く)"""
    bpy.ops.wm.open_mainfile(filepath=OUT+'/bake.blend'); s = light.setup(512, 256, spp); s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '16'; pos = dict(inside=(.05, .55, 1.42), street=(.1, -1.45, 1.45), counter=(0, .10, 1.12))[which]
    for o in bpy.data.objects:
        if o.name == 'emit': 
            for i, m in enumerate(o.data.materials):
                if m.name in ('led', 'led2'): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 2.
        if o.users_collection[0].name == 'people': o.hide_render = which != 'street'
    cd = bpy.data.cameras.new('pano'); cd.type = 'PANO'; cd.panorama_type = 'EQUIRECTANGULAR'; c = bpy.data.objects.new('pano', cd); s.collection.objects.link(c); c.location = pos; c.rotation_euler = (math.pi/2, 0, 0); cd.clip_start = .02; light.shoot(c, f'{OUT}/env_{which}.exr')
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'prep': prep()
    elif a[0] == 'env': envmaps(a[1], int(a[2]))
    else: bake(a[1], *[int(v) for v in a[2:5]])
