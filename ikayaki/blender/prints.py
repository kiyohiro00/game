"""ゲームで使う物の絵: 持ち帰り袋の印と, お札(本物の図柄は使わず, 枠と数字だけ)"""
import sys, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1]; FONT = '/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'; r = np.random.RandomState(4)
def text(d, xy, s, size, col, w=0): d.text(xy, s, font=ImageFont.truetype(FONT, size), fill=col, anchor='mm', stroke_width=w, stroke_fill=col)
def bag():
    S = 2; im = Image.new('RGB', (512*S, 512*S), (246, 244, 240)); d = ImageDraw.Draw(im); R = (196, 24, 40); c = (256*S, 268*S); q = 128*S; d.ellipse([c[0]-q, c[1]-q, c[0]+q, c[1]+q], fill=R); q = 118*S; d.ellipse([c[0]-q, c[1]-q, c[0]+q, c[1]+q], outline=(246, 244, 240), width=4*S)
    text(d, (256*S, 226*S), 'いか', 92*S, (250, 246, 238), 4*S); text(d, (256*S, 318*S), '焼', 92*S, (250, 246, 238), 4*S); im = np.array(im.resize((512, 512), Image.LANCZOS)).astype(float); n = cv2.GaussianBlur(r.randn(512, 512), (0, 0), 9)*9; im *= (1+.030*n)[..., None]; Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)).save(f'{OUT}/bagprint.png')
def note(n, base, ink):
    w, h = 512, 260; im = Image.new('RGB', (w, h), base); d = ImageDraw.Draw(im); mid = tuple((a+b)//2 for a, b in zip(base, ink)); [d.line([(x, 0), (x+90, h)], fill=tuple((a*5+b)//6 for a, b in zip(base, ink)), width=2) for x in range(-90, w, 9)]; d.rectangle([10, 10, w-10, h-10], outline=ink, width=5); d.rectangle([20, 20, w-20, h-20], outline=mid, width=2)
    d.ellipse([196, 50, 316, 210], fill=base, outline=mid, width=4); [d.ellipse([256-q, 130-q*1.3, 256+q, 130+q*1.3], outline=mid, width=2) for q in (16, 30, 44)]; text(d, (410, 62), str(n), 54, ink, 2); text(d, (100, 200), str(n), 54, ink, 2); text(d, (100, 70), '円', 60, mid, 2); im.save(f'{OUT}/note{n}.png')
bag(); note(1000, (203, 212, 222), (52, 74, 108)); note(5000, (214, 200, 220), (92, 52, 112))
