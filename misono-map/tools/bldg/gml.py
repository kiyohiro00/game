# PLATEAU の建物 GML から、輪郭・高さ・階数・用途・構造を抜き出す
#   python3 -I gml.py <gmlのフォルダ> <出力.pkl>
import re, sys, glob, math, pickle
import numpy as np
LON0, LAT0, KX, KZ = 139.7245, 35.898, 90284.534, 110957.031  # 地図の原点と縮尺
def g(t, k, d=None):
    m = re.search(r'<%s[^>]*>([^<]*)<' % k, t); return m.group(1) if m else d
def ring(s):
    a = np.array(s.split(), float).reshape(-1, 3); return np.c_[(a[:, 1] - LON0) * KX, -(a[:, 0] - LAT0) * KZ, a[:, 2]]
out = []
for f in sorted(glob.glob(sys.argv[1] + '/*_bldg_6697_op.gml')):
    s = open(f, encoding='utf8').read()
    for t in re.findall(r'<bldg:Building .*?</bldg:Building>', s, re.S):
        m = re.search(r'<bldg:lod0(?:RoofEdge|FootPrint)>(.*?)</bldg:lod0', t, re.S)
        if not m: print('no lod0', f); continue
        polys = re.findall(r'<gml:Polygon.*?</gml:Polygon>', m.group(1), re.S); P = []
        for p in polys:
            ex = ring(re.search(r'<gml:exterior>.*?<gml:posList>([^<]*)', p, re.S).group(1))[:-1, :2]
            ho = [ring(q)[:-1, :2] for q in re.findall(r'<gml:interior>.*?<gml:posList>([^<]*)', p, re.S)]; P.append((ex, ho))
        z = np.concatenate([ring(q)[:, 2] for q in re.findall(r'<gml:posList>([^<]*)', re.search(r'<bldg:lod1Solid>(.*?)</bldg:lod1Solid>', t, re.S).group(1))])
        yr = re.search(r'name="更新年"><gen:value>(\d+)', t); kv = dict(re.findall(r'<uro:key [^>]*>(\d+)</uro:key>\s*<uro:codeValue[^>]*>([^<]*)', t))
        out.append(dict(id=re.search(r'gml:id="([^"]+)"', t).group(1), bid=g(t, 'uro:buildingID'), f=f[-26:-17] if 0 else re.search(r'(\d{8})_bldg', f).group(1), P=P, z0=float(z.min()), z1=float(z.max()), use=int(g(t, 'bldg:usage', 0) or 0), mh=float(g(t, 'bldg:measuredHeight', -9999)), st=int(g(t, 'bldg:storeysAboveGround', -9999)),
            tfa=float(g(t, 'uro:totalFloorArea', -9999)), fpa=float(g(t, 'uro:buildingFootprintArea', -9999)), sty=g(t, 'uro:buildingStructureOrgType'), fire=g(t, 'uro:fireproofStructureType'), org=g(t, 'uro:orgUsage2'), sy=g(t, 'uro:surveyYear'), upd=int(yr.group(1)) if yr else 0, nog='建物現況なし' in t, kv=kv, lod2='lod2Solid' in t or 'lod2MultiSurface' in t, cre=g(t, 'core:creationDate')))
pickle.dump(out, open(sys.argv[2], 'wb')); print(len(out))
