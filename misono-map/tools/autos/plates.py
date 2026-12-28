# ナンバープレートの絵。文字は架空の組み合わせ（種類5 × 8枚）
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from paint import Chart
FONT = '/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'; KIND = dict(white=((.93, .93, .91), (.02, .24, .13)), commerW=((.93, .93, .91), (.02, .24, .13)), kei=((.93, .74, .05), (.05, .05, .05)), green=((.02, .25, .14), (.92, .92, .90)), commerK=((.05, .05, .05), (.93, .74, .05)))
PLACE = ['大宮', '春日部', '川口', '越谷', '大宮', '所沢', '熊谷', '野田']; KANA = 'さすせそたちつて'; NUM = ['12-34', '58-07', '・3-15', '46-21', '・・82', '73-90', '20-68', '35-49']; CLS = dict(white='500 530 300 501 580 330 502 301'.split(), kei='580 480 581 583 480 582 580 581'.split(), commerW='400 401 430 400 480 402 400 431'.split(), green='500 200 100 501 230 130 502 101'.split(), commerK='480 481 480 481 480 481 480 481'.split()); GKANA = 'あいうえかきくけ'


def draw(k, i, W=512, H=256):
    bg, fg = KIND[k]; to = lambda c: tuple(int(v * 255) for v in c); im = Image.new('RGB', (W, H), to(bg)); D = ImageDraw.Draw(im); f = lambda s: ImageFont.truetype(FONT, s); D.rounded_rectangle([5, 5, W - 6, H - 6], 16, outline=tuple(int(v * 255 * (.82 if sum(bg) > 1 else 1.5)) for v in bg), width=4)
    def t(x, y, s, z, w=0): D.text((x, y), s, font=f(z), fill=to(fg), anchor='mm', stroke_width=w, stroke_fill=to(fg))
    t(200, 52, PLACE[i], 62, 1); t(345, 52, CLS[k][i], 64, 1); t(44, 165, (GKANA if k in ('green', 'commerK') else KANA)[i], 56, 1); x = 110
    for ch in NUM[i]:
        if ch == '-': D.rectangle([x - 8, 160, x + 18, 172], fill=to(fg)); x += 38; continue
        if ch == '・': D.ellipse([x + 28, 158, x + 46, 176], fill=to(fg)); x += 88; continue
        t(x + 38, 166, ch, 150, 5); x += 88
    for bx in (120, W - 120): D.ellipse([bx - 11, 14, bx + 11, 36], fill=(150, 150, 150), outline=(90, 90, 90), width=2)
    return np.asarray(im, np.float32) / 255


def make():
    out = {}
    for k in KIND:   # 横に8枚
        c = Chart.plane(0, 8, 0, .5, 128, 1); A = np.concatenate([np.asarray(Image.fromarray((draw(k, i) * 255).astype(np.uint8)).resize((128, 64), Image.LANCZOS), np.float32) / 255 for i in range(8)], 1); c.a[:] = A[::-1]; c.pt[:] = 0; c.r[:] = .42; out['P:' + k] = c
    return out


def layout(ch, W, H): return [128 / W]
