# 遠景用に標示を絵に焼く / マスク（R=車道の端までの距離）を作り直す
import pickle,numpy as np,sys
from PIL import Image;Image.MAX_IMAGE_PIXELS=None
from geo import *
import rasterio.features as F
from affine import Affine
from scipy.ndimage import distance_transform_edt as EDT
from shapely.geometry import box
D=DATA;W,H=5376,5632;LX=RG['x1']-RG['x0'];LZ=RG['z1']-RG['z0'];o=sys.argv[1]
A=pickle.load(open('work/area.pkl','rb'))
if o=='paint':
    K=pickle.load(open('work/mark.pkl','rb'));im=np.zeros((H,W),'f4');G=[g for c,g,b in K['poly'] if c!=(132,72,62) and g.area>.02]
    old=np.fromfile('work/marks0.bin','<i2').reshape(-1,5);from shapely.geometry import LineString;import shapely
    cw=A['cw'].buffer(.6);wk=shapely.union_all(A['walk']+A['med']);shapely.prepare(cw);shapely.prepare(wk);p=old[:,:4]/20.;m=(p[:,:2]+p[:,2:])/2;ins=shapely.contains_xy(cw,m[:,0],m[:,1])|shapely.contains_xy(wk,m[:,0],m[:,1]);k=(~ins)&(old[:,4]>0);print('旧い線',len(old),'残す',k.sum());old[k].astype('<i2').tofile('work/marks.bin')
    G+=[LineString([a[:2],a[2:]]).buffer(.07,cap_style=2) for a in p[k] if np.hypot(*(a[:2]-a[2:]))>.3]
    T=lambda s,ox,oz:Affine(LX/W/s,0,RG['x0']+ox,0,LZ/H/s,RG['z0']+oz)
    for q in range(4):
        h=H//4;b=box(RG['x0'],RG['z0']+LZ*q/4,RG['x1'],RG['z0']+LZ*(q+1)/4);g=[(x,1) for x in G if x.intersects(b)];r=F.rasterize(g,out_shape=(h*4,W*4),transform=T(4,0,LZ*q/4),dtype='u1');im[q*h:(q+1)*h]=r.reshape(h,4,W,4).mean((1,3))
    Image.fromarray(np.clip(im*255,0,255).astype('u1')).save('work/paint.webp',quality=70,method=6)
else:
    M=np.array(Image.open('work/mask0.webp').convert('RGB'));h,w=M.shape[:2];s=2;T=Affine(LX/w/s,0,RG['x0'],0,LZ/h/s,RG['z0']);r=F.rasterize([(A['cw'],1)],out_shape=(h*s,w*s),transform=T,dtype='u1')>0;px=LX/w/s
    d=np.where(r,EDT(r)-.5,-(EDT(~r)-.5))*px;d=d.reshape(h,s,w,s).mean((1,3));M[...,0]=np.clip(np.round(128+d*16),0,255)
    # 歩道・分離帯の上は、草を生やさない（分離帯は別に植える）
    wk=F.rasterize([(g.buffer(.4),1) for g in A['walk']+A['med']],out_shape=(h,w),transform=Affine(LX/w,0,RG['x0'],0,LZ/h,RG['z0']),dtype='u1')>0;M[...,1][wk]=0
    Image.fromarray(M).save('work/mask.webp',quality=82,method=5)
