# 建物データを作り直すときの下ごしらえ（航空写真を1枚に並べる・道路の面を塗る）
#   1) python3 -I gml.py <PLATEAU の bldg gml フォルダ> <作業>/bldg.pkl      … 建物の輪郭・高さ・階数・用途・構造
#   2) python3 prep.py <元データ> <作業>                                     … ortho4.npy game4.npy road.png
#   3) 一つ前の data/bldg.bin（2026年12月までの形式）を <作業>/bldg0.bin に、OSM の書き出しを <作業>/osm.json に置く
#   4) python3 make.py <作業> ../../data                                     … bldg.bin broof.webp
#   5) python3 tex.py <CC0素材フォルダ> ../../data                           … bwall.webp bwall_h.webp（素材は CREDITS.md）
# <元データ> は ../roads と同じ置き方（ortho/ に 2024年オルソ、gml/ に道路、work/osm.json）
import sys, os, json, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SRC, WK = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]); sys.path.insert(0, HERE + '/../roads'); os.chdir(SRC)
from crop import ortho, game, roads, l2x, RG
from PIL import Image, ImageDraw
def mosaic(f, name, S=4, st=2000):
    W, H = int((RG['x1'] - RG['x0']) * S), int((RG['z1'] - RG['z0']) * S); out = np.lib.format.open_memmap(f'{WK}/{name}', 'w+', np.uint8, (H, W, 3))
    for j in range(0, H, st):
        for i in range(0, W, st): w, h = min(st, W - i), min(st, H - j); x, z = RG['x0'] + i / S, RG['z0'] + j / S; out[j:j + h, i:i + w] = np.asarray(f(x, z, x + (w + .01) / S, z + (h + .01) / S, S))[:h, :w]
    out.flush()
def roadmask():
    im = Image.new('L', (int((RG['x1'] - RG['x0']) * 2), int((RG['z1'] - RG['z0']) * 2))); d = ImageDraw.Draw(im); T = lambda R: [((x - RG['x0']) * 2, (z - RG['z0']) * 2) for x, z in R]
    for _, _, R in roads(): d.polygon(T(R[0]), fill=255)
    wide = {'trunk': 12, 'primary': 10, 'secondary': 9, 'tertiary': 7, 'unclassified': 5, 'residential': 5, 'service': 3.5, 'living_street': 4}
    for e in json.load(open('work/osm.json'))['elements']:
        t = e.get('tags', {}); w = wide.get(t.get('highway'), 0)
        if e['type'] == 'way' and w and 'bridge' not in t and 'tunnel' not in t: d.line(T([l2x(g['lon'], g['lat']) for g in e['geometry']]), fill=255, width=int(w * 2), joint='curve')
    im.save(WK + '/road.png')
if __name__ == '__main__': roadmask(); mosaic(ortho, 'ortho4.npy'); mosaic(game, 'game4.npy')
