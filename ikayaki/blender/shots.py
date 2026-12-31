"""描いたPNGを公開用のWebPと一覧(src/shots.json)と見出しの絵(thumb.jpg)にする。 python shots.py PNGのフォルダ 出力フォルダ"""
import sys, os, json
from PIL import Image
T = dict(front=('屋台の正面', '正面から見たいか焼きの屋台。3人が並んで働いている'), sale=('姿焼きを手わたすところ', '店員がお客さんに姿焼きを手わたしている'),
         cook=('串にたれを塗るところ', '作務衣の店員が鉄板の串にはけでたれを塗っている'), food=('イカゲソと姿焼き', '皿に並んだイカゲソの串と姿焼き'), food2=('生いかのてり焼', '足のついた串と切り身の串が赤い皿に並んでいる'), side=('夜の参道から', 'となりの屋台と並ぶ夜の参道。お客さんがいか焼きを買っている'),
         photo=('写真と同じ位置と画角', 'もとの写真（正面）と同じカメラの位置と画角で描いた屋台'))
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); L = []
for k, (text, alt) in T.items():
    f = f'{src}/{k}.png'
    if not os.path.exists(f): continue
    im = Image.open(f).convert('RGB'); im.save(f'{out}/{k}.webp', quality=88, method=6); L.append(dict(file=k+'.webp', w=im.width, h=im.height, alt=alt, text=text))
json.dump(L, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/shots.json'), 'w'), ensure_ascii=False, indent=1); print([l['file'] for l in L])
f = f'{src}/front.png'
if os.path.exists(f): im = Image.open(f).convert('RGB'); h = int(im.width*9/16); y = int((im.height-h)*.42); im.crop((0, y, im.width, y+h)).resize((1280, 720), 3).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../thumb.jpg'), quality=86, optimize=True, progressive=True)
