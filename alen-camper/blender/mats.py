"""材質。MODE='cycles' はレンダリング用、'gltf' はWeb表示用の書き出しに使う"""
import bpy, os, numpy as np
from geo import MATS
HERE = os.path.dirname(os.path.abspath(__file__)); TEX = os.path.join(HERE, 'tex')
MODE = os.environ.get('CAMPER_MODE', 'cycles')
def pr(name, col, rough=.5, metal=0, coat=0, coat_r=.03, spec=.5, emit=None, es=0, trans=0, ior=1.45, alpha=1, sheen=0, bev=0, tex=None, nrm=None, nstr=1, bump=None, sub=0):
    m = bpy.data.materials.new(name); MATS[name] = m; m.use_nodes = True; nt = m.node_tree; b = nt.nodes.get('Principled BSDF'); I = b.inputs
    I['Base Color'].default_value = (*col, 1); I['Roughness'].default_value = rough; I['Metallic'].default_value = metal
    I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = coat_r; I['Specular IOR Level'].default_value = spec; I['IOR'].default_value = ior; I['Transmission Weight'].default_value = trans; I['Alpha'].default_value = alpha
    if sheen: I['Sheen Weight'].default_value = sheen
    if emit: I['Emission Color'].default_value = (*emit, 1); I['Emission Strength'].default_value = es
    m.diffuse_color = (*col, alpha)
    def img(f, cs):
        n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(os.path.join(TEX, f), check_existing=True); n.image.colorspace_settings.name = cs; return n
    if tex: nt.links.new(img(tex, 'sRGB').outputs[0], I['Base Color'])
    last = None
    if bev and MODE == 'cycles':
        n = nt.nodes.new('ShaderNodeBevel'); n.samples = 4; n.inputs['Radius'].default_value = bev; last = n
    if nrm:
        n = nt.nodes.new('ShaderNodeNormalMap'); n.inputs['Strength'].default_value = nstr; nt.links.new(img(nrm, 'Non-Color').outputs[0], n.inputs['Color']); last = n
    if bump and MODE == 'cycles':
        sc, st, dist = bump; t = nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = sc; t.inputs['Detail'].default_value = 3; g = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(g.outputs['Object'], t.inputs['Vector'])
        n = nt.nodes.new('ShaderNodeBump'); n.inputs['Strength'].default_value = st; n.inputs['Distance'].default_value = dist; nt.links.new(t.outputs[0], n.inputs['Height'])
        if last: nt.links.new(last.outputs[0], n.inputs['Normal'])
        last = n
    if last: nt.links.new(last.outputs[0], I['Normal']); nt.links.new(last.outputs[0], I['Coat Normal']) if bump or nrm else None
    return m
def thin_glass(name, tint, rough=.0, refl=1.0, galpha=.35, gcol=None):
    """薄板ガラス: 反射(フレネル)+着色透過"""
    m = pr(name, gcol or tuple(t * .15 for t in tint), rough=max(rough, .03), alpha=galpha if MODE == 'gltf' else 1, spec=.6)
    if MODE == 'gltf': m.surface_render_method = 'BLENDED'; return m
    nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); mx = nt.nodes.new('ShaderNodeMixShader'); f = nt.nodes.new('ShaderNodeFresnel')
    gm = nt.nodes.new('ShaderNodeNewGeometry'); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[3].default_value = 1.5; mr.inputs[4].default_value = 1 / 1.5; nt.links.new(gm.outputs['Backfacing'], mr.inputs[0]); nt.links.new(mr.outputs[0], f.inputs['IOR'])   # 裏から出る光が全反射しないように
    t = nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (*tint, 1); g = nt.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = rough; g.inputs[0].default_value = (refl, refl, refl, 1)
    mm = nt.nodes.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = 1.6; mm.use_clamp = True; nt.links.new(f.outputs[0], mm.inputs[0])
    nt.links.new(mm.outputs[0], mx.inputs[0]); nt.links.new(t.outputs[0], mx.inputs[1]); nt.links.new(g.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0]); return m
def setup():
    MATS.clear()
    pr('paint', (.80, .80, .785), .32, coat=1, coat_r=.035, bev=.0012)
    pr('gel', (.80, .795, .77), .30, coat=.9, coat_r=.05, bev=.0015, bump=(3.2, .10, .02))
    pr('gelflat', (.79, .785, .76), .33, coat=.8, coat_r=.07, bev=.0015, bump=(2.6, .10, .02))
    pr('trimw', (.78, .775, .755), .38, coat=.3, bev=.001)
    pr('seam', (.004, .004, .004), .9, spec=.2)
    pr('rubber', (.012, .012, .013), .55); pr('blackpl', (.018, .018, .019), .42, bev=.001); pr('blackgl', (.008, .008, .009), .12, coat=1); pr('greypl', (.055, .056, .06), .45, bev=.001)
    pr('tire', (.017, .017, .018), .72, bump=(60, .15, .001)); pr('steel', (.56, .57, .59), .34, metal=.85, bev=.001); pr('chrome', (.88, .88, .90), .06, metal=1); pr('satin', (.62, .62, .63), .28, metal=1)
    pr('alu', (.70, .70, .71), .35, metal=1); pr('dark', (.012, .012, .013), .8, spec=.3); pr('under', (.02, .02, .021), .75, spec=.3); pr('galv', (.35, .36, .37), .5, metal=.8)
    pr('redlens', (.20, .002, .004), .12, coat=1, coat_r=.02); pr('reddark', (.16, .002, .004), .22, coat=1); pr('amber', (.75, .18, .01), .15, coat=1); pr('lampwhite', (.78, .79, .81), .22, metal=.55, coat=1, emit=(.8, .85, .9), es=.06)
    pr('mirror', (.9, .9, .92), .02, metal=1); pr('screw', (.45, .45, .46), .3, metal=1)
    thin_glass('glass', (.80, .87, .84), galpha=.22, gcol=(.05, .07, .065)); thin_glass('glassf', (.74, .84, .80), galpha=.25, gcol=(.05, .07, .065)); thin_glass('acryl', (.78, .80, .81), galpha=.70, gcol=(.012, .013, .015)); thin_glass('lens', (.95, .96, .97), galpha=.16, gcol=(.6, .62, .65))
    pr('acrylin', (.03, .032, .035), .08, coat=1)
    if os.path.exists(os.path.join(TEX, 'wood.jpg')):
        pr('wood', (.25, .16, .11), .42, tex='wood.jpg', coat=.15, coat_r=.3); pr('woodt', (.14, .075, .045), .35, coat=.3, coat_r=.2); pr('floor', (.45, .27, .14), .38, tex='floor.jpg', coat=.3, coat_r=.2)
        pr('fabric', (.2, .16, .13), .95, tex='fabric.jpg', nrm='fabric_n.jpg', sheen=.3, spec=.2); pr('fabric2', (.6, .55, .47), .95, tex='fabric2.jpg', nrm='fabric_n.jpg', sheen=.3, spec=.2)
        pr('marble', (.8, .79, .78), .22, tex='marble.jpg', coat=.4); pr('wall', (.80, .79, .75), .8, tex='wall.jpg'); pr('suede', (.55, .52, .49), .95, sheen=.5, tex='suede.jpg'); pr('seat', (.105, .110, .122), .9, nrm='fabric_n.jpg', nstr=.4)
        pr('curtain', (.80, .76, .69), .95, sheen=.3); pr('white', (.80, .80, .78), .4); pr('sinkw', (.86, .86, .85), .15, coat=.6); pr('mesh', (.45, .45, .44), .9)
        pr('trimg', (.27, .30, .33), .7, bump=(220, .2, .0006)); pr('dash', (.052, .055, .062), .62, bump=(220, .2, .0006)); pr('dashl', (.080, .085, .095), .6, bump=(220, .2, .0006)); pr('carpet', (.012, .012, .013), .95); pr('fridge', (.05, .028, .02), .35); pr('screen', (.02, .03, .05), .1, tex='nav.jpg', emit=(1, 1, 1), es=0)
        pr('led', (1, .82, .6), .5, emit=(1, .72, .42), es=9); pr('ledw', (1, 1, 1), .5, emit=(.9, .95, 1), es=12); pr('display', (.02, .05, .1), .2, emit=(.1, .5, 1), es=2); pr('gauge', (.02, .02, .02), .4, tex='gauge.jpg'); pr('redbtn', (.6, .02, .02), .35)
        pr('gold', (.62, .40, .18), .35, metal=.6)
        n = MATS['screen'].node_tree; b = n.nodes['Principled BSDF']; t = [x for x in n.nodes if x.type == 'TEX_IMAGE'][0]; n.links.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .16
