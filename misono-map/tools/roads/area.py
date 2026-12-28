# 測った幅から、車道・歩道・中央分離帯の面を組み立てる
import pickle,sys,numpy as np,time,collections
from net import *
from crop import roads
from shapely.ops import unary_union
from shapely import make_valid,set_precision,prepare
from shapely.geometry import MultiLineString
R=pickle.load(open('work/meas2.pkl','rb'));DS=.5
RB=box(RG['x0'],RG['z0'],RG['x1'],RG['z1'])
def polys(g):
    if g.is_empty: return []
    if g.geom_type=='Polygon': return [g]
    return [q for p in getattr(g,'geoms',[]) for q in polys(p)]
def strip_poly(q,nm,a,b,i0,i1,st=8):
    out=[];i1=min(i1,len(q))
    for s in range(i0,i1-1,60):
        e=min(s+61,i1);k=np.unique(np.r_[np.arange(s,e,2),e-1]);A=q[k]+nm[k]*a[k][:,None];B=q[k]+nm[k]*b[k][:,None];p=Polygon(np.r_[A,B[::-1]]);out.append(make_valid(p) if not p.is_valid else p)
    return out
def brk(r):
    # 橋の区間（点ごと）
    p=r['S']['p'];d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];s=np.arange(r['n'])*DS*(d[-1]/max(1e-6,(r['n']-1)*DS));br=r['S']['br'];j=np.clip(np.searchsorted(d,s,'right')-1,0,len(p)-2);return br[j]&br[j+1] if br.any() else np.zeros(r['n'],bool)
def runs(b):
    d=np.diff(np.r_[0,b.astype(int),0]);return list(zip(np.flatnonzero(d==1),np.flatnonzero(d==-1)))

from scipy.ndimage import median_filter
def collect():
    maj=[];mino=[];side=[];medL=[]
    for r in R:
        r['brk']=brk(r);land=~r['brk'];h=r['S']['h'];sv=h=='service'
        for a,b in runs(land):
            if b-a<4: continue
            P=strip_poly(r['q'],r['nm'],-r['KL'],r['KR'],a,b);(maj if r['rk']>=4 else mino).extend(P)
            if r['rk']>=6.5 or h.endswith('_link') or sv: continue
            for sd in(-1,1):
                K=r['KR'] if sd>0 else r['KL'];P0=r['PR'] if sd>0 else r['PL']
                if sd>0 and r['S']['one'] and r['rk']>=3: medL+=strip_poly(r['q'],r['nm'],K,np.minimum(P0,K+9),a,b);continue
                c=r['cR'] if sd>0 else r['cL'];w=P0-K;ok=(w>(1.35 if r['rk']>=4 else 1.7)) if (r['rk']>=4 or c>.25) else (w>2.6);ok=median_filter(ok.astype('u1'),41)>0
                for u,v in runs(ok[a:b]):
                    if v-u>16: side+=strip_poly(r['q'],r['nm'],sd*K,sd*np.maximum(P0,K+.1),a+u,a+v)
    rp=[make_valid(Polygon(a[0],a[1:])).buffer(.06,join_style=2) for fn,sc,a in roads() if len(a[0])>3]
    sw=[LineString([l2x(g['lon'],g['lat']) for g in e['geometry']]).buffer(1.) for e in OSM if e['type']=='way' and e.get('tags',{}).get('footway')=='sidewalk']
    return [[g.simplify(.02) for g in L] for L in (maj,mino,side,medL,rp,sw)]
def tile(ij):
    N=8;W=(RG['x1']-RG['x0'])/N;H=(RG['z1']-RG['z0'])/N;i,j=ij;core=box(RG['x0']+i*W,RG['z0']+j*H,RG['x0']+(i+1)*W,RG['z0']+(j+1)*H);B=core.buffer(30,join_style=2)
    maj,mino,side,medL,rp,sw=[set_precision(unary_union([L[k].intersection(B) for k in T.query(B)]) if len(L) else Polygon(),.005) for L,T in zip(LS,TR)]
    RP=rp.buffer(-.05,join_style=2);MED=medL.difference(maj);C0=unary_union([maj,mino])
    c1=maj.buffer(7,quad_segs=6).buffer(-7,quad_segs=6);c2=C0.buffer(3.5,quad_segs=5).buffer(-3.5,quad_segs=5);add=unary_union([c1,c2]).difference(C0).difference(MED.buffer(.05));ways=unary_union([C0,add.intersection(RP.buffer(.3))]).buffer(0)
    pos=unary_union([side,sw.intersection(RP)]);rem=RP.difference(ways).buffer(-.55,join_style=2).buffer(.6,join_style=2).intersection(RP).difference(ways);walk=[];med=[];asp=[]
    for p in polys(rem):
        if p.area<3: asp.append(p);continue
        a=p.intersection(MED).area/p.area;b=p.intersection(pos).area/p.area
        if a>.4 and a>=b*.8: med.append(p)
        elif b>.18: q=p.intersection(pos.buffer(3.2));walk+=[k for k in polys(q) if k.area>4];asp+=polys(p.difference(q))
        else: asp.append(p)
    rd=lambda g,k:g.buffer(-k,quad_segs=4).buffer(k,quad_segs=4);wk=rd(unary_union(walk),.6);md=rd(unary_union(med),.4);cw=unary_union([ways,RP.difference(ways)]).difference(unary_union([wk,md])).buffer(.12).buffer(-.12)
    return [set_precision(g.intersection(core),.005) for g in (cw,wk,md,RP,C0)]
def join(L): return unary_union([g.buffer(.004,join_style=2) for g in L]).buffer(-.004,join_style=2)
if __name__=='__main__':
    from multiprocessing import Pool
    t=time.time();LS=collect();TR=[STRtree(L) for L in LS];print('collect',time.time()-t)
    with Pool(3) as p: O=p.map(tile,[(i,j) for i in range(8) for j in range(8)],chunksize=1)
    print('tiles',time.time()-t);cw,wk,md,RP,C0=[join([o[k] for o in O]) for k in range(5)];walk=[p.simplify(.02) for p in polys(wk)];med=[p.simplify(.02) for p in polys(md)]
    print('out',round(cw.area),round(sum(p.area for p in walk)),round(sum(p.area for p in med)),len(walk),len(med),time.time()-t)
    pickle.dump(dict(cw=cw,walk=walk,med=med,RP=RP,strips=C0),open('work/area.pkl','wb'))
