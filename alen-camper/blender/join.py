"""部品ごとの .blend を1つにまとめる: join.py out.blend a.blend b.blend ..."""
import sys, bpy
out, *src = sys.argv[1:]; bpy.ops.wm.read_factory_settings(use_empty=True)
for s in src:
    with bpy.data.libraries.load(s, link=False) as (a, b): b.collections = list(a.collections)
    for c in b.collections: bpy.context.scene.collection.children.link(c)
by = {}
for m in list(bpy.data.materials):   # 重複した材質をまとめる
    k = m.name.split('.')[0]
    if k in by: m.user_remap(by[k]); bpy.data.materials.remove(m)
    else: by[k] = m; m.name = k
for i in list(bpy.data.images):
    k = i.filepath
    if ('I', k) in by and i.source == 'FILE': i.user_remap(by[('I', k)]); bpy.data.images.remove(i)
    else: by[('I', k)] = i
bpy.ops.wm.save_as_mainfile(filepath=out, compress=False); print('joined', len(bpy.data.objects), sum(len(o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'))
