# 路面の質感アトラス（色=平均を灰色にそろえたもの / 法線xy+粗さ）
import numpy as np
from PIL import Image
from g import dl
L=['asphalt_04','brushed_concrete','brick_pavement_03','granite_tile_04','leafy_grass','gravel_ground_01','brown_mud_dry'];N=512
C=[];M=[]
for n in L:
    c=np.array(Image.open(dl(n,'Diffuse')).convert('RGB').resize((N,N),Image.LANCZOS)).astype('f4');m=c.reshape(-1,3).mean(0);lf=np.array(Image.fromarray(c.astype('uint8')).resize((8,8),Image.BOX).resize((N,N),Image.BICUBIC)).astype('f4')
    k=.65 if n not in('granite_tile_04',) else .2;c=c/(lf*k+m*(1-k))*118;C.append(np.clip(c,0,255))
    nr=np.array(Image.open(dl(n,'nor_gl')).convert('RGB').resize((N,N),Image.LANCZOS));r=np.array(Image.open(dl(n,'Rough')).convert('L').resize((N,N),Image.LANCZOS));M.append(np.dstack([nr[...,0],nr[...,1],r]));print(n,m,r.mean(),nr[...,:2].std())
Image.fromarray(np.concatenate(C).astype('uint8')).save('gtex.webp',quality=80,method=6);Image.fromarray(np.concatenate(M)).save('gtexn.webp',quality=78,method=6)
