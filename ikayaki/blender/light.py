"""夜の光とカメラ"""
from kit import *
import json
CAMS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cams.json')))
BULBS = [(-.456, .09, 1.728), (.90, .04, 1.722)]
def light(kind, name, loc, power, col, size=.03, rot=None, **k):
    l = bpy.data.lights.new(name, kind); l.energy = power; l.color = col
    if kind == 'AREA': l.shape = 'RECTANGLE'; l.size, l.size_y = size
    else: l.shadow_soft_size = size
    for a, b in k.items(): setattr(l, a, b)
    o = bpy.data.objects.new(name, l); o.location = loc; coll('lights').objects.link(o)
    if rot is not None: o.rotation_euler = rot
    if kind == 'AREA': o.visible_glossy = o.visible_camera = False
    return o
WARM, DAY, COOL = (1, .85, .66), (1, .93, .82), (.78, .90, 1)
def night(k=1.):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.010, .012, .022, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .12*k
    for i, p in enumerate(BULBS): light('POINT', f'bulb{i}', (p[0], p[1], p[2]-.005), 78*k, WARM, .032)
    light('AREA', 'street', (1.5, -8.5, 5.2), 270*k, DAY, (6, 1.5), (math.radians(58), 0, 0))            # 向かい側から届く光
    light('AREA', 'bounce', (0, .25, 1.98), 16*k, WARM, (2.4, .5), (0, 0, 0)); light('AREA', 'down', (0, .13, 1.70), 5*k, WARM, (2.3, .08), (0, 0, 0), spread=math.radians(100)); light('AREA', 'front', (0, -3.2, 2.5), 13*k, (1, .88, .74), (3., .5), (math.radians(74), 0, 0))   # のれんの裏と向かいからの照り返し
    # 隣の屋台
    for i, (x, y, z, p) in enumerate(((-2.95, -.35, 1.95, 30), (-4.1, -.35, 1.95, 30), (2.9, -.2, 1.95, 26), (4.1, -.2, 1.95, 26))): light('POINT', f'nb{i}', (x, y, z), p*k, WARM if i > 1 else (1, .86, .62), .05)
    light('AREA', 'lbR', (2.42, -.10, 1.2), 14*k, COOL, (.5, .8), (math.radians(90), 0, 0)); light('AREA', 'lbL', (-2.32, -.16, 1.67), 12*k, COOL, (.5, .6), (math.radians(90), 0, 0)); light('AREA', 'caseL', (-3.0, -.02, .98), 9*k, COOL, (1., .1), (math.radians(60), 0, 0))
def camera(n, name=None):
    c = CAMS[n]; cd = bpy.data.cameras.new(name or 'cam'+n); o = bpy.data.objects.new(cd.name, cd); coll('cams').objects.link(o); R = np.array(c['rot']); o.matrix_world = Matrix.Translation(c['pos']) @ Matrix(np.stack([R[:, 0], -R[:, 1], -R[:, 2]], 1).tolist()).to_4x4()
    cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.lens = 24*c['f']/4080; cd.clip_start = .02; return o
def look(name, eye, at, lens=35, fstop=None, focus=None):
    cd = bpy.data.cameras.new(name); o = bpy.data.objects.new(name, cd); coll('cams').objects.link(o); d = Vector(at)-Vector(eye); o.location = eye; o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens; cd.clip_start = .01
    if fstop: cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop; cd.dof.focus_distance = focus or d.length
    return o
def setup(w, h, spp=48, pct=100, border=None, exposure=0., look_='None'):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 4; c.transparent_max_bounces = 12; c.sample_clamp_indirect = 4; c.caustics_reflective = c.caustics_refractive = False; c.light_sampling_threshold = .02
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, pct; s.render.use_persistent_data = True; s.view_settings.view_transform = 'Khronos PBR Neutral'; s.view_settings.look = look_; s.view_settings.exposure = exposure; s.render.image_settings.file_format = 'PNG'
    if border: s.render.use_border = s.render.use_crop_to_border = True; s.render.border_min_x, s.render.border_max_x, s.render.border_min_y, s.render.border_max_y = border[0], border[2], 1-border[3], 1-border[1]
    return s
def shoot(cam, path): s = bpy.context.scene; s.camera = cam; s.render.filepath = path; bpy.ops.render.render(write_still=True)
