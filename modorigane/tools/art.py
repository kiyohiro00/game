# 生成した絵（大きなPNG）を、ゲームで使う大きさの webp と、まばたき・口・表情の「差分」に切り分ける
# 使い方: python3 tools/art.py <PNGのあるフォルダ>
import sys, json, os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
S = sys.argv[1]; R = os.path.join(os.path.dirname(__file__), '..', 'assets'); H = 1000
os.makedirs(R + '/bust', exist_ok=True); os.makedirs(R + '/cg', exist_ok=True)
load = lambda n: Image.open(f'{S}/{n}.png').convert('RGBA')
def diff(a, b):
    x, y = (np.asarray(i.convert('RGBA')).astype(float) for i in (a, b)); d = np.abs(x[..., :3] - y[..., :3]).sum(2) * (x[..., 3] / 255) * (y[..., 3] / 255); return nd.gaussian_filter(d, 5)
def cut(img, mask, base, out):
    m = nd.gaussian_filter(nd.binary_dilation(mask, iterations=9).astype(float), 5); m = np.clip(m * 1.15, 0, 1); ys, xs = np.where(m > .01); k = H / img.height; q = 8
    x0, y0, x1, y1 = [int(v) for v in (xs.min() // q * q, ys.min() // q * q, (xs.max() // q + 1) * q, (ys.max() // q + 1) * q)]; a = np.asarray(img).copy(); a[..., 3] = (a[..., 3] * m).astype('uint8'); p = Image.fromarray(a).crop((x0, y0, x1, y1)); w, h = round((x1 - x0) * k), round((y1 - y0) * k); p.resize((w, h), Image.LANCZOS).save(out, quality=86, method=6); return [round(x0 * k, 2), round(y0 * k, 2), round((x1 - x0) * k, 2), round((y1 - y0) * k, 2)]
def blobs(d, th):
    L, n = nd.label(d > th); A = nd.sum(d, L, range(1, n + 1)); o = np.argsort(-A); return [(L == o[i] + 1, nd.center_of_mass(L == o[i] + 1)) for i in range(min(n, 8)) if A[o[i]] > A[o[0]] * .04]
art = {}
def bust(i, src=None, ex={}, st=None, shut=None, talk=None):
    b = load(src or i); W = round(b.width * H / b.height); b.resize((W, H), Image.LANCZOS).save(f'{R}/bust/{i}.webp', quality=84, method=6); a = art[i] = {'w': W, 'h': H}
    for k, n in ex.items():
        e = load(n); d = diff(b, e); d[int(b.height * .47):] = 0; m = d > 26; L, c = nd.label(nd.binary_dilation(m, iterations=14)); A = nd.sum(d, L, range(1, c + 1)); m = m & np.isin(L, 1 + np.where(A > A.max() * .05)[0]); m = nd.binary_closing(m, iterations=16); a[k] = cut(e, m, b, f'{R}/bust/{i}_{k}.webp')
    for n, want in ((st, 'both'), (shut, 'shut'), (talk, 'talk')):
        if not n: continue
        e = load(n); d = diff(b, e); d[int(b.height * .47):] = 0; B = blobs(d, 30)
        if want == 'both':
            top = min(c[0] for _, c in B[:3]); eyes = [m for m, c in B if c[0] < top + b.height * .045]; mo = [m for m, c in B if c[0] > top + b.height * .05 and c[0] < top + b.height * .16]
        elif want == 'shut': eyes = [m for m, _ in B]; mo = []
        else: eyes = []; mo = [B[0][0]]
        if eyes: a['shut'] = cut(e, np.any(eyes, axis=0), b, f'{R}/bust/{i}_shut.webp')
        if mo: a['talk'] = cut(e, np.any(mo, axis=0), b, f'{R}/bust/{i}_talk.webp')
bust('haru', ex={k: 'haru_' + k for k in ('serious', 'shock', 'sad', 'smile')}, shut='haru_shut', talk='haru_talk')
bust('nene', ex={k: 'nene_' + k for k in ('serious', 'shock', 'sad', 'laugh')}, shut='nene_shut', talk='nene_talk')
bust('garo', ex={'shout': 'garo_shout', 'smile': 'garo_smile'}, st='garo_st'); bust('sou', ex={'smile': 'sou_smile'}, st='sou_st'); bust('seren'); bust('bold')
for i in ('seren_open', 'bold_open', 'mira', 'pino', 'marta', 'jorg', 'doris', 'guard', 'chiyo'): bust(i, st=i + '_st')
json.dump(art, open(R + '/art.json', 'w'), separators=(',', ':'))
for f in sorted(os.listdir(S)):
    if f.startswith('cg_') and f.endswith('.png'): Image.open(f'{S}/{f}').convert('RGB').resize((1440, 960), Image.LANCZOS).save(f'{R}/cg/{f[:-4]}.webp', quality=80, method=6)
print(json.dumps(art, indent=0)[:1500])
