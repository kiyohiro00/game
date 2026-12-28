import sys,numpy as np
from crop import *
import urllib.request,concurrent.futures as CF,os
k=sys.argv[1]
if k=='gsi':
    n=2**18;lo,la=x2l(RG['x0']+5,RG['z0']+5);X=int((lo+180)/360*n);Y=int((1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n);print(X,Y)
    os.makedirs('gsi',exist_ok=True)
    def g(ij):
        p=f'gsi/{ij[0]}_{ij[1]}.jpg'
        if not os.path.exists(p) or os.path.getsize(p)<500: open(p,'wb').write(urllib.request.urlopen(f'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/18/{ij[0]}/{ij[1]}.jpg',timeout=20).read())
    L=[(X+i,Y+j) for i in range(21) for j in range(22)]
    with CF.ThreadPoolExecutor(6) as ex: list(ex.map(g,L))
    im=Image.new('RGB',(5376,5632));[im.paste(Image.open(f'gsi/{i}_{j}.jpg'),((i-X)*256,(j-Y)*256)) for i,j in L];np.save('work/gsi.npy',np.array(im))
else:
    # 0.25m/px の 2024年写真（帯ごと）
    q=int(k);S=4;H=round((RG['z1']-RG['z0'])*S);W=round((RG['x1']-RG['x0'])*S);n=4;a=H*q//n;b=H*(q+1)//n
    im=ortho(RG['x0'],RG['z0']+a/S,RG['x0']+W/S,RG['z0']+b/S,S);np.save(f'work/o{q}.npy',np.array(im));print(q,im.size)
