"""Web用の書き出し: 部品をまとめ, 車内の光(ライトマップ)と外装の陰(AO)をCyclesで焼き込んでGLBにする
  CAMPER_MODE=gltf CAMPER_Q=1.7 で作った部品 .blend を使う
  web.py assemble web.blend part.blend ... / web.py bake web.blend day|night|ao|ground 出力先 spp 並列数 [大きさ] / web.py cull web.blend 試し焼き.npy / web.py export web.blend out.glb"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np, bmesh
import scene, prev, mats
GLASS = ('glass', 'glassf', 'acryl', 'lens'); DOOR = ('entry_door', 'door_rib', 'door_win', 'door_shade', 'ed_', 'door_in')
LMW = 3072
def arr(me, col, attr, n, t=np.float32): a = np.empty(len(col) * n, t); col.foreach_get(attr, a); return a.reshape(-1, n) if n > 1 else a
def join(obs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; o.name = name; o.data.name = name; return o
def islands(obs):
    """部品×6方向を1つの島として番号をつける"""
    k0 = 0
    for o in obs:
        me = o.data; N = arr(me, me.polygons, 'normal', 3) @ np.array(o.matrix_basis)[:3, :3].T; ax = np.argmax(np.abs(N), 1); sg = N[np.arange(len(N)), ax] > 0
        me.attributes.new('isl', 'INT', 'FACE').data.foreach_set('value', (k0 + ax * 2 + sg).astype(np.int32)); k0 += 6
        for n in ('UVMap', 'LM'): me.uv_layers.get(n) or me.uv_layers.new(name=n)
def lightmap_uv(obs, W):
    """島を棚づめで1枚に並べ, 焼き込み用のUV(LM)を作る"""
    isl = []; UV = {}
    for o in obs:
        me = o.data; nl = len(me.loops); M = np.array(o.matrix_basis); L = (arr(me, me.vertices, 'co', 3) @ M[:3, :3].T + M[:3, 3])[arr(me, me.loops, 'vertex_index', 1, np.int32)]; key = np.empty(len(me.polygons), np.int32); me.attributes['isl'].data.foreach_get('value', key); key = np.repeat(key, arr(me, me.polygons, 'loop_total', 1, np.int32)); UV[o.name] = np.zeros((nl, 2), np.float32)
        od = np.argsort(key, kind='stable'); ks, st = np.unique(key[od], return_index=True)
        for k, m in zip(ks, np.split(od, st[1:])): q = L[m][:, [i for i in range(3) if i != (k % 6) // 2]]; lo = q.min(0); isl.append([o.name, m, q - lo, *(q.max(0) - lo)])
    pad = 3
    def pack(d):
        its = [(i, h > w, max(np.ceil(max(w, h) * d), 1) + pad, max(np.ceil(min(w, h) * d), 1) + pad) for i, (_, _, _, w, h) in enumerate(isl)]; its.sort(key=lambda t: (-t[3], -t[2])); x = y = pad; sh = 0; pos = {}
        for i, r, w, h in its:
            if x + w > W: x = pad; y += sh; sh = 0
            sh = max(sh, h); pos[i] = (x, y, r); x += w
            if y + sh > W: return None
        return pos
    a, b = 10., 1200.
    for _ in range(18): c = (a + b) / 2; a, b = (c, b) if pack(c) else (a, c)
    pos = pack(a); print('islands', len(isl), 'texel/m', round(a, 1), flush=True)
    for i, (n, m, q, w, h) in enumerate(isl): x, y, r = pos[i]; UV[n][m] = ((q[:, ::-1] if r else q) * a + [x + .5, y + .5]) / W
    for o in obs: o.data.uv_layers['LM'].data.foreach_set('uv', UV[o.name].ravel())
def shiny(m):
    b = m and m.node_tree and m.node_tree.nodes.get('Principled BSDF'); return bool(b) and (b.inputs['Metallic'].default_value > .5 or b.inputs['Transmission Weight'].default_value > .5)
def cull(blend, lm):
    """試し焼きで光がまったく届かない島(家具の裏など)を捨てて, 残りを大きく並べ直す"""
    bpy.ops.wm.open_mainfile(filepath=blend); A = np.load(lm).astype(np.float32)[..., :3].max(-1); W = len(A); obs = [bpy.data.objects[n] for n in ('int', 'door_int')]; val = {}; D = []
    
    for o in obs:
        me = o.data; nl = len(me.loops); uv = np.empty(nl * 2, np.float32); me.uv_layers['LM'].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); lt = arr(me, me.polygons, 'loop_total', 1, np.int32); key = np.empty(len(lt), np.int32); me.attributes['isl'].data.foreach_get('value', key); 
        kl = np.repeat(key, lt); mx = np.zeros(key.max() + 1); q = np.clip((uv * W).astype(int), 0, W - 1)
        for k in np.unique(key): r = q[kl == k]; (x0, y0), (x1, y1) = r.min(0), r.max(0); mx[k] = A[y0:y1 + 1, x0:x1 + 1].max()   # 島の四角の中で一番明るい所
        keep = [i for i, t in enumerate(o.material_slots) if shiny(t.material)]; dead = (mx[key] < 2e-4) & ~np.isin(arr(me, me.polygons, 'material_index', 1, np.int32), keep)   # 金属やガラスは拡散光を受けないので, 暗くても残す
        bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.faces[i] for i in np.where(dead)[0]], context='FACES'); bm.to_mesh(me); bm.free(); print(o.name, 'faces', len(dead), '->', len(me.polygons), flush=True)
    lightmap_uv(obs, LMW); bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
def assemble(out, parts):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for p in parts:
        with bpy.data.libraries.load(p) as (a, b): b.objects = a.objects
        for o in b.objects:
            if o is not None and o.type == 'MESH': bpy.context.scene.collection.objects.link(o); o['grp'] = os.path.basename(p).split('.')[0].replace('w_', '')
    # 同じ名前の材質を1つに
    for o in bpy.data.objects:
        for s in o.material_slots:
            if s.material is None: s.material = next((t.material for t in o.material_slots if t.material), None); print('空の材質', o.name)
            if s.material is None: continue
            n = s.material.name.split('.')[0]
            if n in bpy.data.materials and s.material.name != n: s.material = bpy.data.materials[n]
    G = {'ext': [], 'int': [], 'door_ext': [], 'door_int': []}
    for o in bpy.data.objects:
        g = o.get('grp'); d = o.name.startswith(DOOR) and g in ('shell', 'interior'); 
        if o.name.startswith('door_') and not d: d = False
        G[('door_' if d else '') + ('int' if g == 'interior' else 'ext')].append(o)
    islands(G['int'] + G['door_int']); lightmap_uv(G['int'] + G['door_int'], 1024)
    for k, v in G.items(): o = join(v, k); o.data.calc_loop_triangles(); print(k, len(v), 'tris', len(o.data.loop_triangles), 'mats', len(o.material_slots), flush=True)
    bpy.ops.wm.save_as_mainfile(filepath=out, compress=True)
def cycles_glass():
    mats.MODE = 'cycles'
    for n, t in (('glass', (.80, .87, .84)), ('glassf', (.74, .84, .80)), ('acryl', (.78, .80, .81)), ('lens', (.95, .96, .97))):
        m = mats.thin_glass('cy_' + n, t)
        for o in bpy.data.objects:
            for s in o.material_slots:
                if s.material and s.material.name == n: s.material = m
def target(obs, img):
    for o in obs:
        for s in o.material_slots:
            nt = s.material.node_tree; n = nt.nodes.get('BAKE') or nt.nodes.new('ShaderNodeTexImage'); n.name = 'BAKE'; n.image = img; nt.nodes.active = n
def bake(blend, kind, out, spp, th, W=LMW):
    bpy.ops.wm.open_mainfile(filepath=blend); cycles_glass(); sc = bpy.context.scene; prev.cycles(spp, th, False); sc.cycles.use_adaptive_sampling = False; sc.cycles.diffuse_bounces = 8; sc.cycles.max_bounces = 10; sc.cycles.sample_clamp_indirect = 6; t0 = time.time(); D = bpy.data.objects
    if kind in ('day', 'night'):
        if kind == 'day': E = scene.env('meadow_2_4k.hdr', -140.); scene.ground(E, d=.06); [bpy.data.objects.remove(D[n]) for n in ('meadow',)]; scene.cabin_lights(.10)
        else: scene.cabin_lights(.32); w = bpy.data.worlds.new('n'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)
        im = bpy.data.images.new('LM', W, W, float_buffer=True); obs = [D['int'], D['door_int']]; target(obs, im)
        for o in obs: o.data.uv_layers.active = o.data.uv_layers['LM']
        # 灯具の発光は, 面光源(cabin_lights)で代用するので弱める
        for m in bpy.data.materials:
            if m.name.startswith(('led', 'screen', 'display')) and m.node_tree.nodes.get('Principled BSDF'): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value *= .0
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]; sc.render.bake.margin = 0; sc.render.bake.use_clear = True
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}); a = np.array(im.pixels[:], np.float32).reshape(W, W, 4); np.save(out, a.astype(np.float16))
    elif kind == 'ao':
        obs = [D['ext'], D['door_ext']]; w = bpy.data.worlds.new('n'); sc.world = w; w.light_settings.distance = 1.2
        bpy.ops.mesh.primitive_plane_add(size=30, location=(1.5, 0, 0))
        for o in obs:
            c = o.data.color_attributes.new('AO', 'BYTE_COLOR', 'CORNER'); o.data.color_attributes.active_color = c; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; sc.render.bake.target = 'VERTEX_COLORS'; bpy.ops.object.bake(type='AO')
            n = len(o.data.loops); v = np.empty(n * 4, np.float32); c.data.foreach_get('color', v); v = v.reshape(-1, 4)[:, 0]; vi = arr(o.data, o.data.loops, 'vertex_index', 1, np.int32); s = np.bincount(vi, v) / np.maximum(np.bincount(vi), 1); np.save(out + '_' + o.name + '.npy', s.astype(np.float32))
    elif kind == 'ground':
        W = 512; w = bpy.data.worlds.new('n'); sc.world = w; w.light_settings.distance = 3.; bpy.ops.mesh.primitive_plane_add(size=1, location=(1.65, 0, 0)); g = bpy.context.object; g.scale = (8, 8, 1); m = bpy.data.materials.new('g'); m.use_nodes = True; g.data.materials.append(m); im = bpy.data.images.new('g', W, W, float_buffer=True); target([g], im); sc.render.bake.margin = 0; bpy.ops.object.bake(type='AO'); np.save(out, np.array(im.pixels[:], np.float32).reshape(W, W, 4)[..., 0])
    print('bake', kind, round(time.time() - t0, 1), 's', flush=True)
def tidy(me, d=.0007):
    """細すぎる三角(ブラウザでは点々に見える)をつぶす。滑らかな法線は保つ"""
    N = np.empty(len(me.loops) * 3, np.float32); me.corner_normals.foreach_get('vector', N); me.attributes.new('N0', 'FLOAT_VECTOR', 'CORNER').data.foreach_set('vector', N); n0 = len(me.polygons); bm = bmesh.new(); bm.from_mesh(me); g = {}
    for v in bm.verts: g.setdefault(v.link_faces[0].material_index if v.link_faces else -1, []).append(v)
    for k, vs in g.items(): bmesh.ops.remove_doubles(bm, verts=[v for v in vs if v.is_valid], dist=d)
    bmesh.ops.dissolve_degenerate(bm, dist=d * .5, edges=bm.edges[:]); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3]); bm.to_mesh(me); bm.free(); N = np.empty(len(me.loops) * 3, np.float32); me.attributes['N0'].data.foreach_get('vector', N); N = N.reshape(-1, 3); me.attributes.remove(me.attributes['N0']); me.normals_split_custom_set(N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6)); print('tidy', n0, '->', len(me.polygons), flush=True)
def soften(me, s):
    """頂点がまばらな平らな面で, ふちの陰が三角の模様になって広がるのを防ぐ"""
    E = arr(me, me.edges, 'vertices', 2, np.int32); flat = [i for i, m in enumerate(me.materials) if m and m.name == 'gelflat']; lv = arr(me, me.loops, 'vertex_index', 1, np.int32); mi = np.repeat(arr(me, me.polygons, 'material_index', 1, np.int32), arr(me, me.polygons, 'loop_total', 1, np.int32)); on = np.zeros(len(s), bool); on[lv[np.isin(mi, flat)]] = True
    hid = on & (s < .3); s = s.copy()   # 枠の裏に隠れた頂点は, となりの見えている頂点から埋める
    for _ in range(60):
        if not hid.any(): break
        n = np.zeros(len(s)); t = n.copy()
        for a, b in ((0, 1), (1, 0)): k = ~hid[E[:, b]] & hid[E[:, a]]; np.add.at(t, E[k, a], s[E[k, b]]); np.add.at(n, E[k, a], 1)
        g = n > 0
        if not g.any(): break
        s[g] = np.maximum(t[g] / n[g], .94); hid &= ~g
    gl = [i for i, m in enumerate(me.materials) if m and m.name in ('gel', 'paint')]; ng = np.zeros(len(s), bool); ng[lv[np.isin(mi, gl)]] = True
    for _ in range(4):   # まわりより極端に暗い点(内側の部品に触れている頂点)をならす
        t = np.bincount(E[:, 0], s[E[:, 1]], len(s)) + np.bincount(E[:, 1], s[E[:, 0]], len(s)); n = np.bincount(E.ravel(), minlength=len(s)); a = t / np.maximum(n, 1); bad = ng & (s < a - .12); s[bad] = a[bad]
    s[hid] = .95; s[on] = np.maximum(s[on], .88); e = E; P = arr(me, me.vertices, 'co', 3); e = e[np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1) > .018]; r = s.copy()
    for _ in range(2): q = r.copy(); np.maximum.at(q, e[:, 0], r[e[:, 1]]); np.maximum.at(q, e[:, 1], r[e[:, 0]]); r = q
    return .15 * s + .85 * r
def export(blend, out, ao):
    bpy.ops.wm.open_mainfile(filepath=blend); D = bpy.data.objects
    for n in ('ext', 'door_ext'):
        me = D[n].data; s = np.load(f'{ao}_{n}.npy'); s = soften(me, s); vi = arr(me, me.loops, 'vertex_index', 1, np.int32); c = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.stack([s, s, s, np.ones_like(s)], -1).ravel()); me.color_attributes.active_color = c; me.color_attributes.render_color_index = 0
        tidy(me)
        if n == 'ext' or n == 'door_ext':
            u = me.uv_layers.get('UVMap')
            if u: me.uv_layers.remove(u)
    for n in ('int', 'door_int'):   # くり返し模様のUVを0〜1に収める(読み込み側で×32して戻す)
        u = D[n].data.uv_layers['UVMap'].data; q = np.empty(len(u) * 2, np.float32); u.foreach_get('uv', q); u.foreach_set('uv', q / 32 + .5)
    for n in ('door_ext', 'door_int'):   # 蝶番を原点に
        o = D[n]; piv = np.array([1.556, -.938, 0]); me = o.data; P = arr(me, me.vertices, 'co', 3) - piv; me.vertices.foreach_set('co', P.astype(np.float32).ravel()); o.location = piv; me.update()
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_yup=True, export_apply=False, export_materials='EXPORT', export_image_format='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_normals=True, export_tangents=False, export_animations=False, export_skins=False, export_morph=False, export_cameras=False, export_lights=False, export_extras=False)
    print('glb', os.path.getsize(out) / 1e6)
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'assemble': assemble(a[1], a[2:])
    elif a[0] == 'bake': bake(a[1], a[2], a[3], int(a[4]), int(a[5]) if len(a) > 5 else 0, int(a[6]) if len(a) > 6 else LMW)
    elif a[0] == 'cull': cull(a[1], a[2])
    elif a[0] == 'export': export(*a[1:])
