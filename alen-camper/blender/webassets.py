"""Web用の画像素材: 空, 環境光, 砂利, 室内テクスチャ, ライトマップ
  webassets.py env|tex|lm 作業フォルダ 出力フォルダ"""
import sys, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, maximum_filter, distance_transform_edt, zoom
HERE = os.path.dirname(os.path.abspath(__file__)); AS = os.environ.get('CAMPER_ASSETS', os.path.join(HERE, 'assets')); SUN_AZ = -140.
def webp(a, f, q=88): Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(f, quality=q, method=6); print(os.path.basename(f), os.path.getsize(f) // 1024, 'KB')
def hdr(a, f):
    m = a.max(-1); e = np.where(m > 1e-32, np.ceil(np.log2(np.maximum(m, 1e-32)) + 1e-9), -128); s = np.ldexp(1., (-e).astype(int)) * 256; o = np.concatenate([np.clip(a * s[..., None], 0, 255), (e + 128)[..., None]], -1).astype(np.uint8); o[m <= 1e-32] = 0
    open(f, 'wb').write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n' % a.shape[:2] + o.tobytes()); print(os.path.basename(f), os.path.getsize(f) // 1024, 'KB')
def env(W, out):
    import bpy; im = bpy.data.images.load(AS + '/meadow_2_4k.hdr'); w, h = im.size; a = np.array(im.pixels[:], np.float32).reshape(h, w, 4)[::-1, :, :3]
    rot = np.radians(-(.6003 - .5) * 360 - SUN_AZ); a = np.roll(a, int(round(rot / (2 * np.pi) * w)), 1); L = a.mean(-1); v, u = np.unravel_index(L.argmax(), L.shape); el = np.pi / 2 - np.pi * (v + .5) / h; az = -((u + .5) / w - .5) * 2 * np.pi
    d = np.array([np.cos(el) * np.cos(az), np.sin(el), -np.cos(el) * np.sin(az)]); cap = 24.; ex = np.maximum(a - cap, 0); so = (2 * np.pi / w) * (np.pi / h) * np.sin(np.pi * (np.arange(h) + .5) / h); E = (ex * so[:, None, None]).sum((0, 1)); print('sun dir', np.round(d, 4).tolist(), 'irradiance', np.round(E, 3).tolist())
    b = np.minimum(a, cap); el = np.pi / 2 - np.pi * (np.arange(h) + .5) / h; up = np.sin(el) > 0; sk = (b[up] * (so * np.sin(el))[up][:, None, None]).sum((0, 1)); G = np.array([.40, .375, .35]) * (sk + E * d[1]) / np.pi; print('sky', np.round(sk, 2), 'gravel', np.round(G, 2)); t = np.clip((-np.degrees(el) - 5) / 5, 0, 1)[:, None, None]; c = b * (1 - t) + G * t   # 足もとは草ではなく砂利の照り返しにする
    hdr(c.reshape(h // 8, 8, w // 8, 8, 3).mean((1, 3)), out + '/env.hdr'); k = 6.; webp((np.clip(a / k, 0, 1)) ** (1 / 2.2) * 255, out + '/sky.webp', 91)
    # 砂利の範囲(R), 色むら(G), 車の下の陰(B)
    N = 1024; rng = np.random.default_rng(3); X, Y = np.meshgrid(np.linspace(-9, 12, N), np.linspace(10.5, -10.5, N)); nz = lambda s: (lambda q: (q - q.mean()) / q.std())(gf(rng.standard_normal((N, N)), s * N / 21))
    r = np.sqrt(((X - 1.5) / 10.2) ** 2 + (Y / 10) ** 2) + .045 * nz(.25) + .02 * nz(.06); fade = np.clip((.98 - r) / .10, 0, 1); edge = np.minimum.reduce([X + 9, 12 - X, Y + 10.5, 10.5 - Y]); fade *= np.clip(edge / .3, 0, 1); tone = np.clip(.5 + .22 * nz(1.4), 0, 1)
    g = np.load(W + '/ground.npy'); from scipy.ndimage import map_coordinates; ao = map_coordinates(gf(g, 1.5), [(Y + 4) / 8 * 512 - .5, (X + 2.35) / 8 * 512 - .5], order=1, mode='nearest'); webp(np.stack([fade, tone, ao], -1) * 255, out + '/pad.webp', 90)
    for n, q, s in (('diff', 80, 1024), ('nor_gl', 82, 1024)): webp(np.asarray(Image.open(f'{AS}/clean_pebbles_{n}_2k.jpg').convert('RGB').resize((s, s), Image.LANCZOS)), f'{out}/gravel_{n[:3]}.webp', q)
def tex(W, out):
    for n in ('wood', 'floor', 'fabric', 'fabric_n', 'marble', 'wall', 'suede', 'nav', 'gauge'): im = Image.open(f'{HERE}/tex/{n}.jpg').convert('RGB'); webp(np.asarray(im), f'{out}/t_{n}.webp', 86)
def lm(W, out):
    import oidn
    for k in ('day', 'night'):
        if not os.path.exists(f'{W}/{k}.npy'): continue
        a = np.load(f'{W}/{k}.npy').astype(np.float32)
        if k == 'day' and os.path.exists(f'{W}/night.npy'): a += .7 * np.load(f'{W}/night.npy')   # 昼も室内灯をつけておく
        a = a[::-1, :, :3].copy(order='C'); a = np.minimum(a, 30); o = np.zeros_like(a); n = a.shape[0]; d = oidn.NewDevice(); oidn.CommitDevice(d); f = oidn.NewFilter(d, 'RTLightmap'); oidn.SetSharedFilterImage(f, 'color', a, oidn.FORMAT_FLOAT3, n, n); oidn.SetSharedFilterImage(f, 'output', o, oidn.FORMAT_FLOAT3, n, n); oidn.CommitFilter(f); oidn.ExecuteFilter(f); print(oidn.GetDeviceError(d))
        m = maximum_filter(a.max(-1), 5) > 1e-5; o[~m] = 0; i = distance_transform_edt(~m, return_distances=False, return_indices=True); o = o[i[0], i[1]]; q = np.percentile(o[m], [5, 25, 50, 75, 95, 99.5]); print(k, 'percentiles', np.round(q, 4)); s = float(max(np.percentile(o[m], 99.7), 1e-3)); s = 4. if k == 'day' else round(s, 3); print(k, 'scale', s); r = np.random.default_rng(0).uniform(-.5, .5, o.shape); q = np.sqrt(np.clip(o / s, 0, 1)); q = np.where(q <= .0031308, q * 12.92, 1.055 * q ** (1 / 2.4) - .055); webp(q * 255 + r, f'{out}/lm_{k}.webp', 90)   # 暗い所の階調を残すため平方根+sRGB
if __name__ == '__main__': globals()[sys.argv[1]](*sys.argv[2:])
