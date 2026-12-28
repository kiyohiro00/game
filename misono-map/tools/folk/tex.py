# stage の絵 → folk.webp（色＋不透明度・染める所）, folk_n.webp（凹凸）:  python tex.py 作業場所 出力フォルダ [色の品質] [凹凸の品質] [凹凸の幅]
import sys, os, numpy as np
from PIL import Image
w, out = sys.argv[1:3]; q1, q2, nw = (list(map(int, sys.argv[3:])) + [74, 74, 2048][len(sys.argv) - 3:])
c = Image.fromarray(np.load(w + '/stage/col.npy')); n = Image.fromarray(np.load(w + '/stage/nrm.npy'))
c.save(out + '/folk.webp', quality=q1, method=6, alpha_quality=60, exact=True, use_sharp_yuv=True); n.resize((nw, nw * n.height // n.width), Image.BOX).save(out + '/folk_n.webp', quality=q2, method=6, use_sharp_yuv=True)
for f in ('folk.webp', 'folk_n.webp'): print(f, os.path.getsize(out + '/' + f) // 1024, 'KB', Image.open(out + '/' + f).size)
