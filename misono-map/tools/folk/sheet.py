# 絵の下ごしらえ：服の色を抜いて「あとから染められる布」にし、顔・肌・髪を整え、使う島だけを1枚に詰める
import glob, os
import numpy as np, cv2
from functools import lru_cache
Z = 2048
lin = lambda c: np.where(c <= .04045, c / 12.92, ((np.maximum(c, 0) + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
blur = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)

@lru_cache(maxsize=14)
def tex(src, name, kind):  # kind: body_color など。0..1 の sRGB
    f = [p for p in glob.glob(f'{src}/Assets/Avatars/*/{name}/Textures/*{kind}.tga') if 'wrinkle' not in p]
    if not f: return None
    a = cv2.imread(f[0], cv2.IMREAD_UNCHANGED)
    if a is None:
        from PIL import Image; a = np.asarray(Image.open(f[0]))[..., [2, 1, 0, 3][:len(Image.open(f[0]).getbands())]]
    if a.ndim == 2: a = np.repeat(a[..., None], 3, 2)
    a = a[..., [2, 1, 0] + ([3] if a.shape[2] == 4 else [])].astype(np.float32) / 255
    return a if a.shape[0] == Z else cv2.resize(a, (Z, Z), interpolation=cv2.INTER_AREA)

def raster(uv, tri, lab):  # 面ごとの番号を絵にする（-1=使っていない）
    m = np.full((Z, Z), -1, np.int16)
    for t, l in zip(tri, lab): cv2.fillConvexPoly(m, np.round(uv[t] * Z * 16).astype(np.int32), int(l), cv2.LINE_8, 4)
    return m
def spread(m, r=26):  # 使っていない所へ、近くの番号を広げる
    d, ix = cv2.distanceTransformWithLabels((m < 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    lut = np.zeros(ix.max() + 1, np.int16); lut[ix[m >= 0]] = m[m >= 0]; o = lut[ix]; o[d > r] = -1; return o

def patch(img, dst, src, nrm=None):
    """絵柄を消す。dst の大まかな明るさは周りから作り、布目は src から持ってくる（どちらも u0,v0,u1,v1）"""
    x0, y0, x1, y1 = [int(v * Z) for v in dst]; h, w = y1 - y0, x1 - x0; sx, sy = int(src[0] * Z), int(src[1] * Z); k = 16; p = 48
    a = img[y0 - p:y1 + p, x0 - p:x1 + p].copy(); m = np.zeros(a.shape[:2], np.uint8); m[p:-p, p:-p] = 1
    s = cv2.resize(a, None, fx=1 / k, fy=1 / k, interpolation=cv2.INTER_AREA); ms = cv2.resize(m, s.shape[1::-1], interpolation=cv2.INTER_NEAREST)
    low = cv2.inpaint((np.clip(s, 0, 1) * 255).astype(np.uint8), cv2.dilate(ms, np.ones((3, 3), np.uint8)), 4, cv2.INPAINT_TELEA).astype(np.float32) / 255; low = cv2.resize(low, a.shape[1::-1], interpolation=cv2.INTER_CUBIC)
    b = img[sy:sy + h, sx:sx + w]; hi = b - blur(b, k * .8); e = blur(m.astype(np.float32), 10)[p:-p, p:-p, None] ** .5; e = np.clip(e * 1.4 - .4, 0, 1)
    img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - e) + np.clip(low[p:-p, p:-p] + hi, 0, 1) * e

def dye(img, lab, slot, gain=.25, sat=0., con=1., cap=9.):
    """番号 slot の所を、平均が灰色(線形で gain)の布に直す。sat: もとの色むらを残す割合, con: 明暗の強さ"""
    m = lab == slot; L = lin(img[m]); med = np.maximum(np.median(L, 0), .004); r = (L + .002) / (med + .002); g = (r @ np.array([.3, .6, .1]))[:, None]
    r = np.minimum((g + (r - g) * sat), cap) ** con; img[m] = srgb(np.clip(r * gain, 0, 1)); return med

class Atlas:
    """島の四角を棚に詰める"""
    def __init__(s, W): s.W = W; s.R = []
    def add(s, w, h): s.R.append((int(np.ceil(w)), int(np.ceil(h)))); return len(s.R) - 1
    def pack(s):
        P = [None] * len(s.R); sky = [(0, 0, s.W)]
        for i in sorted(range(len(s.R)), key=lambda i: (-s.R[i][1], -s.R[i][0])):
            w, h = s.R[i]; best = None
            for k, (x, y, _) in enumerate(sky):
                if x + w > s.W: continue
                top = 0; q = k; r = w
                while r > 0 and q < len(sky): top = max(top, sky[q][1]); r -= sky[q][2] - (0); q += 1
                if r > 0: continue
                waste = sum((top - sky[j][1]) * min(sky[j][2], x + w - sky[j][0]) for j in range(k, q)); c = (top + h, waste)
                if best is None or c < best[0]: best = (c, x, top)
            _, x, y = best; P[i] = (x, y); new = []
            for a, b, c in sky:
                l, r = max(a, x), min(a + c, x + w)
                if l >= r: new.append((a, b, c)); continue
                if a < l: new.append((a, b, l - a))
                if a + c > r: new.append((r, b, a + c - r))
            new.append((x, y + h, w)); new.sort(); sky = []
            for t in new:
                if sky and sky[-1][1] == t[1] and sky[-1][0] + sky[-1][2] == t[0]: sky[-1] = (sky[-1][0], t[1], sky[-1][2] + t[2])
                else: sky.append(t)
        s.H = max(P[i][1] + s.R[i][1] for i in range(len(P))); return P
