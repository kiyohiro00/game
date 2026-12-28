# 外壁と屋根の素材 24枚（各 512x512, 4x6 に並べる）を作る。 色 bwall.webp / 高さ bwall_h.webp
#   python3 tex.py <CC0素材のフォルダ> <出力フォルダ>
# 日本の建材（窯業系サイディング・二丁掛タイル・ALC・スレート・瓦・折板など）は式で描き、質感のあるものは Poly Haven (CC0) の写真を使う
import sys, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
SRC, OUT = sys.argv[1], sys.argv[2]; N = 512; rng = np.random.default_rng(7)
yy, xx = np.mgrid[0:N, 0:N]; X, Y = (xx + .5) / N, 1 - (yy + .5) / N   # Y は上向き
def noise(beta=1.6, seed=0, ax=1., ay=1.):
    r = np.random.default_rng(seed); f = np.fft.fft2(r.normal(size=(N, N))); fy, fx = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N, indexing='ij'); k = np.hypot(fx * ax, fy * ay); k[0, 0] = 1
    g = np.fft.ifft2(f / k ** beta).real; g -= g.mean(); return g / g.std()
G = lambda a, s: gaussian_filter(a, s, mode='wrap')
def cells(nx, ny, off=0., seed=1, sigma=1.):
    """段ごとにずらした格子: (各マスの乱数, マス内の x, y 0..1)"""
    r = np.random.default_rng(seed); row = np.floor(Y * ny).astype(int) % ny; u = X * nx + (row * off if np.isscalar(off) else np.asarray(off)[row]); c = np.floor(u).astype(int) % nx; return r.normal(size=(ny, nx))[row, c] * sigma, u % 1, Y * ny % 1, row, c
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
def edge(u, w): return np.minimum(u, 1 - u) / w    # 目地からの距離（w で 1）
def photo(name, scale=1., chroma=.35, rot=0, flat=30, con=1.):
    d = Image.open(f'{SRC}/{name}_d.jpg').convert('RGB'); h = Image.open(f'{SRC}/{name}_h.jpg').convert('L')
    if rot: d, h = d.rotate(90), h.rotate(90)
    d = np.asarray(d.resize((N, N), Image.LANCZOS)).astype('f4') / 255; h = np.asarray(h.resize((N, N), Image.LANCZOS)).astype('f4') / 255; d = np.where(d <= .04045, d / 12.92, ((d + .055) / 1.055) ** 2.4)
    l = d.mean(-1); lf = G(l, flat); l2 = l / lf; c = d / l[..., None]; c = c / c.mean((0, 1)); return (np.maximum(l2, .02) ** con)[..., None] * (1 + (c - 1) * chroma), (h - h.min()) / (np.ptp(h) + 1e-6)
L = {}
g = lambda v: np.repeat(v[..., None], 3, -1)
def shade(h, k=.9, s=2.): return 1 + np.clip((h - G(h, s)) * k, -.45, .3)     # 高さから、くぼみの陰りを少し焼き込む
L[0] = photo('white_stucco_02', chroma=.2, con=.55)
L[1] = photo('exterior_wall_cladding_03', chroma=.3, con=.9)
L[2] = photo('exterior_wall_cladding_02', chroma=.34, con=.9)
L[3] = photo('exterior_wall_cladding', chroma=.5, con=1.9)
# 木目調サイディング（幅 15cm の羽目板）
c, h = photo('oak_wood_planks', chroma=.4, con=1.3); r, u, v, row, _ = cells(1, 8, 0, 4); sh = np.random.default_rng(3).integers(0, N, 8); c = np.stack([c[..., k][yy, (xx + sh[row]) % N] for k in range(3)], -1); e = ss(.0, 1, edge(v, .06)); c = c * (1 + .13 * r)[..., None] * (.35 + .65 * e)[..., None]; L[4] = c, .85 * e + .15 * h
# 平らな大判サイディング（働き 455mm、3.03m ごとの縦目地は壁の側で入れる）
r, u, v, row, _ = cells(1, 4, 0, 5); e = ss(0, 1, edge(v, .011)); m = 1 + .035 * noise(1.1, 11) + .03 * noise(.35, 12); L[5] = g(m * (.62 + .38 * e)), .8 * e + .1 * np.clip(noise(.5, 13) * .2 + .5, 0, 1)
# 45二丁掛タイル 95x45 (目地 5mm) 1m角
r, u, v, row, cc = cells(10, 20, 0, 6); e = np.minimum(ss(0, 1, edge(u, .045)), ss(0, 1, edge(v, .09))); m = (1 + .085 * r + .03 * noise(.6, 14)); L[6] = g(np.where(e > .5, m, .72 + .05 * noise(.4, 15)) * (.86 + .14 * e)), .75 * e + .06 * r * e + .1
# ALC パネル（幅 60cm、吹付け塗装）
r, u, v, row, _ = cells(3, 1, 0, 7); e = ss(0, 1, edge(u, .014)); m = 1 + .03 * r + .03 * noise(1.5, 16) + .05 * noise(.4, 17); L[7] = g(m * (.55 + .45 * e)), .7 * e + .22 * np.clip(noise(.45, 17) * .25 + .5, 0, 1)
L[8] = photo('concrete_wall_008', chroma=.6, flat=60, con=1.1)
# 金属サンドイッチパネル（横張り, 働き 910mm, 細いリブ）
r, u, v, row, _ = cells(1, 2, 0, 8); e = ss(0, 1, edge(v, .009)); rib = .5 + .5 * np.cos(v * 2 * np.pi * 14); m = 1 + .02 * r + .02 * noise(1.8, 18); L[9] = g(m * (.45 + .55 * e) * (.965 + .035 * rib)), .72 * e + .2 * rib
# 角波（縦張り）
r, u, v, row, cc = cells(12, 1, 0, 9); p = ss(.12, .24, u) * (1 - ss(.62, .74, u)); m = 1 + .025 * noise(1.7, 19, 3, .4); L[10] = g(m * (.80 + .22 * p)) , .15 + .75 * p
L[11] = photo('worn_corrugated_iron', chroma=.45, con=.9, flat=60)
L[12] = photo('japanese_wooden_wall', chroma=.5, flat=60, con=.95)
# コンクリートブロック 39x19cm
r, u, v, row, cc = cells(4, 8, [0, .5] * 4, 10); e = np.minimum(ss(0, 1, edge(u, .022)), ss(0, 1, edge(v, .045))); m = 1 + .07 * r + .05 * noise(1.2, 20) + .09 * noise(.25, 21); L[13] = g(m * (.62 + .38 * e)), .7 * e + .15 * np.clip(noise(.3, 22) * .25 + .5, 0, 1)
# 化粧スレート（コロニアル）: 働き 182mm、段ごとに下端がぎざぎざ
off = np.random.default_rng(12).random(10); r, u, v, row, cc = cells(8, 10, off, 11); jag = np.random.default_rng(13).random((10, 8))[row, cc] * .16; vv = v - jag * (v < .5); low = ss(0, .10, vv); e = ss(0, 1, edge(u, .02)); m = 1 + .11 * r + .05 * noise(.7, 23) + .05 * noise(1.6, 24); L[14] = g(m * (.42 + .58 * low) * (.8 + .2 * e) * (1.03 - .06 * v)), np.clip(low * (.95 - .75 * v), 0, 1) * (.5 + .5 * e)
# 桟瓦（和瓦）: 働き幅 265mm x 235mm
r, u, v, row, cc = cells(8, 8, 0, 14); w = np.where(u < .68, -.55 * np.sin(u / .68 * np.pi), .62 * np.sin((u - .68) / .32 * np.pi)); lip = ss(0, .07, v); hh = .45 + .40 * w + .16 * (1 - v); hh = hh * (.35 + .65 * lip); m = 1 + .08 * r + .05 * noise(.8, 25); lit = np.gradient(G(w, 2), axis=1); L[15] = g(np.clip(m * (.36 + .64 * lip) * (.86 + .30 * w), .1, 2)), np.clip(hh, 0, 1)
# 平板瓦（洋風）
r, u, v, row, cc = cells(6, 6, [0, .5] * 3, 15); lip = ss(0, .06, v); e = ss(0, 1, edge(u, .03)); m = 1 + .09 * r + .05 * noise(.8, 26); L[16] = g(m * (.38 + .62 * lip) * (.62 + .38 * e)), np.clip(lip * (.95 - .7 * v), 0, 1) * (.4 + .6 * e)
# 立平葺き（ガルバリウム, 455mm ピッチの立ちはぜ）
r, u, v, row, cc = cells(4, 1, 0, 16); s = 1 - ss(0, .035, np.abs(u - .5) - .012); m = 1 + .02 * r + .035 * noise(1.8, 27, 2.5, .5); L[17] = g(m * (1 + .16 * s) * (1 - .30 * np.clip(ss(.53, .56, u) * (1 - ss(.56, .62, u)), 0, 1))), .1 + .85 * s
# 折板屋根（山 50cm）
r, u, v, row, cc = cells(4, 1, 0, 17); p = ss(.10, .30, u) * (1 - ss(.55, .75, u)); m = 1 + .04 * noise(1.7, 28, 2.5, .5); b = np.exp(-(((u - .43) / .035) ** 2)) * np.exp(-((((Y * 2) % 1 - .5) / .03) ** 2)); L[18] = g(m * (.60 + .42 * p) * (1 - .3 * b)), .08 + .85 * p + .07 * b
# 防水シート・コンクリートの陸屋根
r, u, v, row, cc = cells(2, 2, 0, 18); e = np.minimum(ss(0, 1, edge(u, .008)), ss(0, 1, edge(v, .008))); m = 1 + .07 * noise(1.9, 29) + .05 * noise(.5, 30); L[19] = g(m * (.85 + .15 * e)), .5 + .2 * e + .08 * np.clip(noise(.5, 31), -2, 2)
L[20] = photo('stone_tile_wall', chroma=.4, con=1., flat=60)
L[21] = photo('yellow_plaster', chroma=.5, con=1.2, flat=60)
# 小口タイル風れんが 215x65
r, u, v, row, cc = cells(8, 24, [0, .5] * 12, 19); e = np.minimum(ss(0, 1, edge(u, .03)), ss(0, 1, edge(v, .09))); m = 1 + .16 * r + .06 * noise(.6, 32); L[22] = g(np.where(e > .5, m, 1.18) * (.72 + .28 * e)), .8 * e + .1
# 縦リブの金属サイディング（細かい波）
r, u, v, row, cc = cells(24, 1, 0, 20); p = .5 + .5 * np.cos((u - .5) * 2 * np.pi); m = 1 + .02 * noise(1.7, 33, 3, .4); L[23] = g(m * (.86 + .15 * p ** .7)), .1 + .8 * p
C = np.zeros((6 * N, 4 * N, 3), 'uint8'); H = np.zeros((6 * N, 4 * N), 'uint8')
for k in range(24):
    c, h = L[k]; c = c * shade(np.asarray(h, 'f4'))[..., None] if k in (5, 6, 7, 9, 13, 14, 16) else c; c = c / c.mean() * .46; c = np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-6) ** (1 / 2.4) - .055); j, i = k // 4, k % 4; C[j * N:j * N + N, i * N:i * N + N] = (np.clip(c, 0, 1) * 255 + .5).astype('uint8'); H[j * N:j * N + N, i * N:i * N + N] = (np.clip(h, 0, 1) * 255 + .5).astype('uint8')
Image.fromarray(C).save(OUT + '/bwall.webp', quality=66, method=6); Image.fromarray(H).save(OUT + '/bwall_h.webp', quality=50, method=6); print(os.path.getsize(OUT + '/bwall.webp'), os.path.getsize(OUT + '/bwall_h.webp'))
