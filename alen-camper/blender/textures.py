"""内装などのテクスチャをプログラムで生成する(写真は使わない)"""
import numpy as np, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter as gf, map_coordinates
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'); os.makedirs(D, exist_ok=True); rng = np.random.default_rng(7)
def noise(h, w, sy, sx):
    n = gf(rng.standard_normal((h, w)), (sy, sx), mode='wrap'); return (n - n.mean()) / n.std()
def save(a, f, q=90): Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(os.path.join(D, f), quality=q)
def mix(a, b, t): t = np.clip(t, 0, 1)[..., None]; return np.array(a) * (1 - t) + np.array(b) * t
N = 1024
# 木目(ウォールナット調, 横方向): 細い筋を重ね, 色の差は控えめに
g = .55 * noise(N, N, 1.0, 110) + .45 * noise(N, N, 3, 180) + .55 * noise(N, N, 12, 260) + .35 * noise(N, N, 40, 300) + .25 * noise(N, N, .6, 30)
w = mix((92, 75, 65), (119, 101, 89), .5 + .22 * g); p = noise(N, N, .7, 16) > 2.1; w[p] *= .84; save(w + noise(N, N, .6, .6)[..., None] * 1.2, 'wood.jpg')
# 床(オーク調の板)
f = np.zeros((N, N, 3)); ph = N // 8
for r in range(8):
    off = rng.integers(0, N); xs = (np.arange(N) + off) % N; k = (xs // (N // 2)); 
    for j in range(2):
        g = .5 * noise(ph, N, 1.0, 70) + .7 * noise(ph, N, 4, 120) + .3 * noise(ph, N, .7, 18); t = rng.normal(0, .09); c = mix((124, 95, 70), (166, 133, 102), .5 + .18 * g + t); m = k == j; f[r * ph:(r + 1) * ph][:, m] = c[:, m]
    f[r * ph:r * ph + 2] *= .55; e = np.where(np.diff(k, prepend=k[-1]) != 0)[0]; f[r * ph:(r + 1) * ph, e] *= .55
save(f, 'floor.jpg')
# 生地(ツイード織り)
def weave(cols, probs, n=128, seed=1):
    r = np.random.default_rng(seed); s = N // n; img = np.zeros((N, N, 3)); H = np.zeros((N, N)); yy, xx = np.mgrid[0:s, 0:s] / (s - 1) * 2 - 1
    for i in range(n):
        for j in range(n):
            hor = (i + j) % 2 == 0; c = np.array(cols[r.choice(len(cols), p=probs)], float) * r.uniform(.88, 1.12); a, b = (yy, xx) if hor else (xx, yy); h = np.sqrt(np.clip(1 - a * a * .9, 0, 1)) * (1 - .35 * b * b); sh = .55 + .52 * h
            img[i * s:(i + 1) * s, j * s:(j + 1) * s] = c * sh[..., None]; H[i * s:(i + 1) * s, j * s:(j + 1) * s] = h
    return img + noise(N, N, .7, .7)[..., None] * 3, H
f1, H = weave([(96, 84, 76), (114, 101, 92), (70, 61, 56), (158, 146, 133), (84, 73, 66)], [.32, .26, .18, .10, .14]); save(f1, 'fabric.jpg', 90)
f2, _ = weave([(206, 194, 176), (194, 181, 162), (218, 208, 192), (178, 163, 143)], [.4, .28, .22, .1], seed=2); save(f2, 'fabric2.jpg', 90)
H = gf(H, 1.0, mode='wrap'); gy, gx = np.gradient(H); n = np.stack([-gx * 5, gy * 5, np.ones_like(H)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); save((n * .5 + .5) * 255, 'fabric_n.jpg', 90)
# 天板(白い石目): 斜めに流れる淡いグレーの筋
def streak(sg, L):
    n = noise(N, N, sg, L); y, x = np.mgrid[0:N, 0:N].astype(float); return map_coordinates(n, [(y + x + 15 * W1) % N, (x + 15 * W2) % N], order=1, mode='grid-wrap')
W1, W2 = noise(N, N, 70, 70), noise(N, N, 70, 70); a = streak(5, 120); b_ = streak(1.6, 90); c = streak(28, 160); vein = np.clip(np.exp(-np.abs(a) * 5) * (.35 + .5 * noise(N, N, 45, 45)), 0, 1)
save(mix((212, 208, 203), (160, 156, 153), .22 + .09 * c + .05 * b_ + .45 * vein), 'marble.jpg')
# 壁紙(白い織り目), 天井のスエード
a = 229 + 3.5 * noise(N, N, .8, 16) + 3.5 * noise(N, N, 16, .8) + 1.5 * noise(N, N, 1, 1); save(np.stack([a, a - 2, a - 9], -1), 'wall.jpg')
a = noise(N, N, 14, 9) * 2.5 + noise(N, N, 40, 30) * 3 + noise(N, N, 1, 1) * 2.5; save(np.array([176, 168, 158]) + a[..., None], 'suede.jpg')
font = lambda s: ImageFont.load_default(s)
# ナビ画面
im = Image.new('RGB', (800, 480), (236, 233, 224)); d = ImageDraw.Draw(im); d.polygon([(0, 330), (260, 290), (470, 360), (800, 300), (800, 480), (0, 480)], fill=(170, 206, 236)); d.polygon([(520, 0), (800, 0), (800, 210), (620, 190)], fill=(196, 222, 178))
for a, b, w_, c in (((0, 120), (800, 200), 16, (255, 255, 255)), ((180, 0), (260, 480), 14, (255, 255, 255)), ((430, 0), (400, 480), 10, (255, 255, 255)), ((640, 0), (560, 480), 12, (255, 255, 255)), ((0, 250), (800, 60), 24, (247, 200, 96)), ((400, 480), (404, 240), 20, (64, 120, 235)), ((404, 240), (700, 90), 20, (64, 120, 235))): d.line([a, b], fill=c, width=w_)
d.polygon([(400, 236), (380, 286), (400, 274), (420, 286)], fill=(226, 60, 50)); d.rectangle([0, 0, 800, 44], fill=(30, 40, 58)); d.text((16, 8), '12:49', font=font(26), fill='white'); d.text((640, 8), '5.2 km', font=font(26), fill='white'); im.save(os.path.join(D, 'nav.jpg'), quality=90)
# メーター
im = Image.new('RGB', (1024, 512), (17, 18, 20)); d = ImageDraw.Draw(im); cx, cy, R = 430, 300, 230; d.arc([cx - R, cy - R, cx + R, cy + R], 150, 390, fill=(120, 124, 128), width=10)
for v in range(0, 181, 10):
    a = np.radians(165 + 210 * v / 180); r0 = R - (40 if v % 20 == 0 else 26); d.line([cx + (R - 14) * np.cos(a), cy + (R - 14) * np.sin(a), cx + r0 * np.cos(a), cy + r0 * np.sin(a)], fill='white', width=6)
    if v % 20 == 0: d.text((cx + (R - 68) * np.cos(a), cy + (R - 68) * np.sin(a)), str(v), font=font(32), fill='white', anchor='mm')
d.text((cx, cy - 110), 'km/h', font=font(26), fill='white', anchor='mm'); a = np.radians(163); d.line([cx, cy, cx + 190 * np.cos(a), cy + 190 * np.sin(a)], fill=(235, 235, 235), width=9); d.ellipse([cx - 36, cy - 36, cx + 36, cy + 36], fill=(38, 39, 42)); d.rounded_rectangle([720, 180, 960, 330], 12, fill=(46, 50, 56)); d.text((735, 190), 'P', font=font(56), fill=(225, 225, 225)); d.text((790, 200), '12:49', font=font(40), fill=(225, 225, 225)); d.text((800, 280), 'ODO', font=font(24), fill=(225, 225, 225)); im.save(os.path.join(D, 'gauge.jpg'), quality=92)
