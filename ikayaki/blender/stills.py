"""仕上げの画像。 python stills.py 名前 出力フォルダ サンプル数 [縮尺%]"""
import sys
from kit import *
import cast, anim, light, food, pickle, human as H
OUT = os.environ['IKA_WORK']
# 名前: (幅, 高さ, 時刻, カメラ(写真の番号 か eye,at,レンズ,絞り), 出る人, 露出)
SHOTS = dict(
    photo=(1530, 2720, 0., '40', 'woman cook old', .9),
    front=(1920, 1280, 0., ((.30, -3.55, 1.50), (.02, .3, 1.30), 32, None), 'woman cook old', .9),
    sale=(1920, 1280, 25.95, ((-1.55, -1.75, 1.62), (.12, .02, 1.22), 34, 5.6), None, .9),
    cook=(1600, 1200, 17.4, ((.30, -.30, 1.60), (.84, .78, 1.08), 34, 5.6), 'woman cook', .9),
    food=(1920, 1280, 0., ((.50, -.62, 1.42), (.38, .17, .93), 42, 8.), 'woman cook old', .9),
    food2=(1600, 1200, 0., ((-.62, -.42, 1.30), (-.72, .16, .93), 42, 8.), 'woman cook old', .9),
    side=(1920, 1280, 13.1, ((-3.6, -4.6, 1.60), (.1, .1, 1.35), 38, None), None, .9))
def scene(t, who=None):
    bpy.ops.wm.open_mainfile(filepath=OUT+'/base.blend'); light.night(); 
    for m in bpy.data.materials:                                       # 光る看板は自分の光だけで見せる(まわりの光を足すと白く飛ぶ)
        if m.name.startswith('lb_'): b = m.node_tree.nodes['Principled BSDF'].inputs['Base Color']; [m.node_tree.links.remove(l) for l in list(b.links)]; b.default_value = (0, 0, 0, 1)
    CUR[0] = 'people'; act = {n: cast.Actor(OUT+'/../ppl', n) for n in (who.split() if who else [n for n in anim.FN if anim.on(n, t)])}; hs = {}
    for n in anim.FN: d = pickle.load(open(f'{OUT}/../ppl/{n}.pkl', 'rb')); hs[n] = act[n].h if n in act else H.Human(d['tall'], **d['k'])
    PR = food.props(); RX, po = anim.solve(hs, t); [A.pose(RX=RX[n]) for n, A in act.items()]
    for k, obs in PR.items():
        for o in obs:
            o.hide_render = True
            if k in po: p, R, v = po[k]; M = np.eye(4); M[:3, :3] = R; M[:3, 3] = p; o.matrix_world = Matrix(M.tolist()); o.hide_render = not v
def balance(k=5600, tint=6): v = bpy.context.scene.view_settings; v.use_white_balance = True; v.white_balance_temperature = k; v.white_balance_tint = tint
if __name__ == '__main__':
    n, out, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]); pct = int(sys.argv[4]) if len(sys.argv) > 4 else 100; w, h, t, c, who, ex = SHOTS[n]; scene(t, who); light.setup(w, h, spp, pct, [float(x) for x in os.environ['IKA_CROP'].split(',')] if 'IKA_CROP' in os.environ else None, ex); balance(*([float(x) for x in os.environ['IKA_WB'].split(',')] if 'IKA_WB' in os.environ else []))
    cam = light.camera(c) if isinstance(c, str) else light.look(n, c[0], c[1], c[2], c[3]); os.makedirs(out, exist_ok=True); light.shoot(cam, f'{out}/{n}.png'); print('still', n)
