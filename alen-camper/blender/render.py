"""仕上げのレンダリング: render.py camper.blend out_dir shot[,shot] [--res 1920] [--spp 160] [--th 4]"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import argparse, bpy, scene, prev
# name: (位置, 注視点, 焦点距離mm, 縦横比 h/w, 太陽の方位, 露出, 室内?, 絞り)
SHOTS = {
    'front34': ((-4.55, -4.70, 1.55), (1.35, -.10, 1.22), 38, 2 / 3, -165, -.25, 0, 11),
    'front34r': ((-4.4, 5.0, 1.45), (1.35, .10, 1.22), 38, 2 / 3, 162, -.25, 0, 11),
    'rear34': ((8.9, -5.0, 1.60), (1.95, .0, 1.25), 38, 2 / 3, -14, -.25, 0, 11),
    'side_l': ((1.65, -9.6, 1.45), (1.65, 0, 1.28), 50, .5625, -118, -.25, 0, 11),
    'side_r': ((1.65, 9.6, 1.45), (1.65, 0, 1.28), 50, .5625, 122, -.25, 0, 11),
    'front': ((-7.2, -.35, 1.45), (0, 0, 1.30), 50, 2 / 3, -138, -.25, 0, 11),
    'rear': ((11.2, -.4, 1.45), (4, 0, 1.30), 50, 2 / 3, -42, -.25, 0, 11),
    'face': ((-2.9, -2.35, 1.10), (-.25, -.05, .95), 45, 2 / 3, -165, -.25, 0, 5.6),
    'tail': ((6.4, -2.2, 1.25), (3.7, -.35, 1.15), 45, 2 / 3, -14, -.25, 0, 5.6),
    'wheel': ((-1.05, -2.5, .72), (.10, -.80, .52), 45, 2 / 3, -140, -.25, 0, 5.6),
    'in_rear': ((1.36, -.30, 1.96), (3.6, .16, 1.62), 17, 2 / 3, -60, 3.3, 1, None),
    'in_front': ((3.02, -.16, 2.03), (1.2, .02, 1.66), 17, 2 / 3, -60, 3.3, 1, None),
    'in_dinette': ((1.62, -.52, 1.96), (2.62, .70, 1.50), 18, 2 / 3, -60, 3.3, 1, None),
    'in_kitchen': ((1.62, .46, 1.98), (2.72, -.80, 1.60), 18, 2 / 3, -60, 3.3, 1, None),
    'in_beds': ((2.55, -.22, 2.00), (3.90, -.04, 1.62), 16, 2 / 3, -60, 3.5, 1, None),
    'cockpit': ((.99, .03, 1.60), (.16, .045, 1.13), 18, .5625, 165, 2.6, 1, None),
}
if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('blend'); ap.add_argument('out'); ap.add_argument('shots'); ap.add_argument('--res', type=int, default=1920); ap.add_argument('--spp', type=int, default=160); ap.add_argument('--th', type=int, default=0); ap.add_argument('--ev', type=float, default=0); ap.add_argument('--az', type=float); ap.add_argument('--tag', default=''); ap.add_argument('--hdri', default='meadow_2_4k.hdr'); ap.add_argument('--fmt', default='png')
    a = ap.parse_args()
    for s in a.shots.split(','):
        t0 = time.time(); pos, tgt, mm, ar, az, ev, ins, fs = SHOTS[s]; az = az if a.az is None else a.az; bpy.ops.wm.open_mainfile(filepath=a.blend); prev.cycles(a.spp, a.th); c = bpy.context.scene.cycles; c.adaptive_threshold = .012 if a.spp > 60 else .03
        E = scene.env(a.hdri, az); scene.ground(E) if not ins else scene.ground(E, d=.05)
        if ins: scene.cabin_lights(); c.diffuse_bounces = 8; c.max_bounces = 12; c.sample_clamp_indirect = 4
        scene.exposure(ev + a.ev, wb=7600 if s == 'cockpit' else None); scene.camera(pos, tgt, mm, a.res, int(a.res * ar), fs); r = bpy.context.scene.render; r.filepath = os.path.join(a.out, s + a.tag + '.' + a.fmt)
        if a.fmt == 'jpg': r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 94
        t1 = time.time(); bpy.ops.render.render(write_still=True); print('shot', s, 'setup', round(t1 - t0, 1), 'render', round(time.time() - t1, 1), flush=True)
