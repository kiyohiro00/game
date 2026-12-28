import sys,numpy as np,rasterio,json,re,glob,math
from rasterio.windows import from_bounds
from PIL import Image,ImageDraw;Image.MAX_IMAGE_PIXELS=None
from geo import *
MESH=['53396557','53396558','53396559','53396567','53396568','53396569','53396577','53396578','53396579','53396587','53396588','53396589']
def ortho(x0,z0,x1,z1,s):
    W=int((x1-x0)*s);H=int((z1-z0)*s);out=np.zeros((H,W,3),'uint8');a,t=x2l(x0,z0);b,u=x2l(x1,z1)
    from rasterio.warp import reproject,Resampling
    from rasterio.transform import from_bounds as fb
    T=fb(a,u,b,t,W,H);acc=np.full((3,H,W),256,'f4')
    for m in MESH:
        d=rasterio.open(f'ortho/{m}.tif');B=d.bounds
        if B.right<a or B.left>b or B.top<u or B.bottom>t: continue
        w=from_bounds(max(a-1e-4,B.left),max(u-1e-4,B.bottom),min(b+1e-4,B.right),min(t+1e-4,B.top),d.transform).round_offsets().round_lengths()
        src=d.read(window=w);tr=d.window_transform(w);tmp=np.full((3,H,W),256,'f4')
        reproject(src,tmp,src_transform=tr,src_crs=d.crs,dst_transform=T,dst_crs=d.crs,resampling=Resampling.cubic,src_nodata=256,dst_nodata=256);k=tmp[0]<255.9;acc[:,k]=tmp[:,k]
    return Image.fromarray(np.clip(np.moveaxis(acc,0,2),0,255).astype('uint8'))
GC={}
def game(x0,z0,x1,z1,s):
    if not GC:
        for i in range(2):
            for j in range(2): GC[i,j]=Image.open(DATA+f'g{j}{i}.webp').convert('RGB')
        full=Image.new('RGB',(5376,5632));[full.paste(GC[i,j],(i*2688,j*2816)) for i in range(2) for j in range(2)];GC['f']=full
    px=5376/(RG['x1']-RG['x0']);py=5632/(RG['z1']-RG['z0'])
    return GC['f'].transform((int((x1-x0)*s),int((z1-z0)*s)),Image.EXTENT,((x0-RG['x0'])*px,(z0-RG['z0'])*py,(x1-RG['x0'])*px,(z1-RG['z0'])*py),Image.BICUBIC)
def gsi(x0,z0,x1,z1,s):
    import urllib.request,io,os
    n=2**18;ax,at=x2l(x0,z0);bx,bt=x2l(x1,z1);f=lambda lo,la:((lo+180)/360*n,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n)
    X0,Y0=f(ax,at);X1,Y1=f(bx,bt);i0,j0,i1,j1=int(X0),int(Y0),int(X1),int(Y1);im=Image.new('RGB',((i1-i0+1)*256,(j1-j0+1)*256));os.makedirs('gsi',exist_ok=True)
    for i in range(i0,i1+1):
        for j in range(j0,j1+1):
            p=f'gsi/{i}_{j}.jpg'
            if not os.path.exists(p): open(p,'wb').write(urllib.request.urlopen(f'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/18/{i}/{j}.jpg',timeout=20).read())
            im.paste(Image.open(p),((i-i0)*256,(j-j0)*256))
    return im.transform((int((x1-x0)*s),int((z1-z0)*s)),Image.EXTENT,((X0-i0)*256,(Y0-j0)*256,(X1-i0)*256,(Y1-j0)*256),Image.BICUBIC)
def roads(m=None):
    P=[]
    for f in sorted(glob.glob('gml/*_tran_*.gml')):
        s=open(f,encoding='utf8').read()
        for r in re.finditer(r'<tran:Road .*?</tran:Road>',s,re.S):
            t=r.group(0);fn=re.search(r'<tran:function[^>]*>([^<]*)',t).group(1);sc=re.search(r'<uro:sectionType[^>]*>([^<]*)',t);
            for pg in re.finditer(r'<gml:Polygon.*?</gml:Polygon>',t,re.S):
                R=[]
                for q in re.finditer(r'<gml:posList>([^<]*)',pg.group(0)):
                    a=np.array(q.group(1).split(),float).reshape(-1,3);x,z=l2x(a[:,1],a[:,0]);R.append(np.c_[x,z])
                P.append((fn,sc.group(1) if sc else '',R))
    return P
if __name__=='__main__':
    cx,cz,r=map(float,sys.argv[1:4]);s=float(sys.argv[4]);b=(cx-r,cz-r,cx+r,cz+r);ims=[]
    A=[f(*b,s) for f in (ortho,game,gsi)]
    ov=A[0].copy();d=ImageDraw.Draw(ov)
    for fn,sc,R in roads():
        for q in R:
            if q[:,0].max()<b[0] or q[:,0].min()>b[2] or q[:,1].max()<b[1] or q[:,1].min()>b[3]: continue
            d.line([((x-b[0])*s,(z-b[1])*s) for x,z in q],fill={'9020':(0,255,255),'2':(255,0,255),'1':(255,80,0),'3':(255,255,0)}[fn],width=2)
    O=json.load(open('work/osm.json'))['elements']
    for e in O:
        if e['type']=='way' and 'highway' in e.get('tags',{}):
            p=[l2x(g['lon'],g['lat']) for g in e['geometry']];d.line([((x-b[0])*s,(z-b[1])*s) for x,z in p],fill=(80,255,60) if e['tags']['highway'] not in('footway','path','steps','cycleway') else (255,60,60),width=2)
    A.append(ov);w,h=A[0].size;o=Image.new('RGB',(w*2,h*2));[o.paste(a,(i%2*w,i//2*h)) for i,a in enumerate(A)];o.save(sys.argv[5])
