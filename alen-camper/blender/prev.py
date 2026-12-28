"""確認用の軽いレンダリング: prev.py <part...> --cam L|R|B|F|x,y,z,tx,ty,tz,f --out file --res w --spp n"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import argparse, importlib, time, bpy, numpy as np
from mathutils import Matrix
def setcam(spec, w, h=None):
    import photo; sc = bpy.context.scene; cd = bpy.data.cameras.new('cam'); co = bpy.data.objects.new('cam', cd); sc.collection.objects.link(co); sc.camera = co; cd.sensor_width = 36; cd.clip_start = .02; cd.clip_end = 500
    if spec in photo.CAM:
        c = np.array(photo.CAM[spec]); F, R, U = photo.basis(c); p = c[:3]; f = c[6] / 1280
    else:
        a = list(map(float, spec.split(','))); p = np.array(a[:3]); F = np.array(a[3:6]) - p; F /= np.linalg.norm(F); R = np.cross(F, [0, 0, 1]); R /= np.linalg.norm(R); U = np.cross(R, F); f = a[6]
    M = Matrix([[R[i], U[i], -F[i], p[i]] for i in range(3)] + [[0, 0, 0, 1]]); co.matrix_world = M; cd.lens = f * 36; sc.render.resolution_x = w; sc.render.resolution_y = h or int(w * 9 / 16); return co
def world(kind='sky', strength=1.0):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']
    hd = os.environ.get('HDRI')
    if hd:
        t = nt.nodes.new('ShaderNodeTexEnvironment'); t.image = bpy.data.images.load(hd); m = nt.nodes.new('ShaderNodeMapping'); g = nt.nodes.new('ShaderNodeTexCoord'); m.inputs['Rotation'].default_value[2] = np.radians(float(os.environ.get('HROT', 0))); nt.links.new(g.outputs['Generated'], m.inputs[0]); nt.links.new(m.outputs[0], t.inputs[0]); nt.links.new(t.outputs[0], bg.inputs[0])
    else: bg.inputs[0].default_value = (.6, .7, .85, 1)
    bg.inputs[1].default_value = strength
def cycles(spp, threads=0, denoise=True):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = denoise; c.denoiser = 'OPENIMAGEDENOISE'
    c.max_bounces = 10; c.transparent_max_bounces = 24; c.transmission_bounces = 8; c.glossy_bounces = 5; c.diffuse_bounces = 4; c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 8
    if threads: sc.render.threads_mode = 'FIXED'; sc.render.threads = threads
    sc.view_settings.view_transform = 'AgX'
    try: sc.view_settings.look = 'AgX - Medium High Contrast'
    except Exception: pass
if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('parts', nargs='*'); ap.add_argument('--cam', nargs='+', default=['F']); ap.add_argument('--out', default='/tmp/p'); ap.add_argument('--res', type=int, default=960); ap.add_argument('--spp', type=int, default=24); ap.add_argument('--blend'); ap.add_argument('--th', type=int, default=0); ap.add_argument('--save'); ap.add_argument('--ground', type=int, default=1); ap.add_argument('--h', type=int)
    a = ap.parse_args(); t0 = time.time()
    if a.blend: bpy.ops.wm.open_mainfile(filepath=a.blend)
    else:
        bpy.ops.wm.read_factory_settings(use_empty=True); import mats; mats.setup()
        for p in a.parts: importlib.import_module(p).build(); import geo; [geo.boxuv(o) for o in bpy.data.objects if o.type == 'MESH']; print(p, round(time.time() - t0, 1), 's', flush=True)
    if a.save: bpy.ops.wm.save_as_mainfile(filepath=a.save); print('saved')
    if a.out != 'none':
        if a.ground:
            bpy.ops.mesh.primitive_plane_add(size=60); g = bpy.context.object; m = bpy.data.materials.new('g'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.32, .31, .30, 1); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .9; g.data.materials.append(m)
        world(); cycles(a.spp, a.th)
        for i, c in enumerate(a.cam): setcam(c, a.res, a.h); bpy.context.scene.render.filepath = f'{a.out}_{i}.png'; bpy.ops.render.render(write_still=True); print('render', c, round(time.time() - t0, 1), flush=True)
