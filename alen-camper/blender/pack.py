"""配布用の .blend を作る: pack.py 入力.blend 出力.blend
  シーンは「外観」と「室内」の2つ。画像はすべて中に入れるので, 1ファイルで開いてそのままF12でレンダリングできる"""
import os, sys, bpy, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scene, prev
from render import SHOTS
NAME = dict(front34='左前', front34r='右前', rear34='左後ろ', side_l='左側面', side_r='右側面', front='正面', rear='真後ろ', face='顔まわり', tail='テールランプ', wheel='前輪', in_rear='後ろを見る', in_front='前を見る', in_dinette='ダイニング', in_kitchen='キッチン', in_beds='2段ベッド', cockpit='運転席')
src, out = sys.argv[1:3]; bpy.ops.wm.open_mainfile(filepath=src); cols = list(bpy.context.scene.collection.children); s0 = bpy.context.scene
for c, n in (('Cab', 'キャブ(車体前部)'), ('Shell', 'シェル(居住部の外装)'), ('Chassis', 'シャシー'), ('Interior', '内装')):
    if c in bpy.data.collections: bpy.data.collections[c].name = n
def build(sc, inside):
    before = set(bpy.data.objects); prev.cycles(256, 0); sc.cycles.adaptive_threshold = .012; az = -60 if inside else -165
    E = scene.env('meadow_2_4k.hdr', az); scene.ground(E, d=.04 if inside else .024)
    if inside: scene.cabin_lights(); sc.cycles.diffuse_bounces = 8; sc.cycles.max_bounces = 12; sc.cycles.sample_clamp_indirect = 4
    cams = []
    for k, (p, t, mm, ar, _, ev, ins, fs) in SHOTS.items():
        if ins != int(inside): continue
        c = scene.camera(p, t, mm, 1920, int(1920 * ar), fs); c.name = 'カメラ ' + NAME[k]; cams.append(c)
    sc.camera = cams[0]; scene.exposure(3.3 if inside else -.25)
    for n, f in (('背景', lambda o: o.type == 'MESH'), ('照明', lambda o: o.type == 'LIGHT'), ('カメラ', lambda o: o.type == 'CAMERA')):
        ob = [o for o in set(bpy.data.objects) - before if f(o)]
        if not ob: continue
        c = bpy.data.collections.new(f'{n}({sc.name})'); sc.collection.children.link(c)
        for o in ob: c.objects.link(o); sc.collection.objects.unlink(o)
s0.name = '外観'; build(s0, False)
s1 = bpy.data.scenes.new('室内'); [s1.collection.children.link(c) for c in cols]; w = bpy.context.window; w.scene = s1; build(s1, True); w.scene = s0
# HDRIは軽いEXRに変えて入れる
hd = [i for i in bpy.data.images if i.filepath.endswith('.hdr')]; f = os.path.join(tempfile.mkdtemp(), 'meadow_2_4k.exr'); st = s0.render.image_settings; old = st.file_format; st.file_format = 'OPEN_EXR'; st.color_depth = '16'; st.exr_codec = 'DWAA'; hd[0].save_render(f, scene=s0); st.file_format = old
ex = bpy.data.images.load(f); ex.name = 'meadow_2 (Poly Haven, CC0)'
for i in hd: i.user_remap(ex); bpy.data.images.remove(i)
for i in bpy.data.images:
    if i.source == 'FILE' and not i.packed_file: i.pack()
    if i.source == 'FILE': i.filepath = i.filepath_raw = '//' + os.path.basename(i.filepath)
for s in (s0, s1): s.render.filepath = '//render.png'
bpy.ops.outliner.orphans_purge(do_recursive=True); bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print('packed', round(os.path.getsize(out) / 1e6, 1), 'MB', [(s.name, len(s.collection.all_objects)) for s in bpy.data.scenes])
