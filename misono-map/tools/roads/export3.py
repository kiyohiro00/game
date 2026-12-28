# 歩道の経路網（人が歩く線）→ walks.json : 辺 [種類(0歩道 1横断歩道 2信号つき), hd, 幅の半分, [x,z,...]]
import json
from mark import *
from shapely import contains_xy,prepare
from shapely.ops import nearest_points
from scipy.spatial import cKDTree
T0=time.time();K=pickle.load(open('work/mark.pkl','rb'));JZ=pickle.load(open('work/jz.pkl','rb'));A=pickle.load(open('work/area.pkl','rb'))
W=unary_union(A['walk']);prepare(W);CW=A['cw'].buffer(-.25)
def tiles(g,n=20):
    W_,H_=(RG['x1']-RG['x0'])/n,(RG['z1']-RG['z0'])/n;import shapely;c=shapely.box(RG['x0']+np.repeat(np.arange(n),n)*W_,RG['z0']+np.tile(np.arange(n),n)*H_,RG['x0']+(np.repeat(np.arange(n),n)+1)*W_,RG['z0']+(np.tile(np.arange(n),n)+1)*H_);q=[shapely.clip_by_rect(g,*b.bounds) for b in c];return [p for p in q if not p.is_empty]
CWT=tiles(CW);CTR=STRtree(CWT)
P=[]
for k,r in enumerate(R):
    n=r['n']
    for sd,K0 in((1,r['KR']),(-1,r['KL'])):
        i=np.arange(0,n,2);c=np.full(len(i),np.nan);h=np.zeros(len(i));T=np.arange(.3,7.,.35);ins=np.zeros((len(i),len(T)),bool)
        for j,t in enumerate(T): p=xy(r,i.astype(float),sd*(K0[i]+t));ins[:,j]=contains_xy(W,p[:,0],p[:,1])
        w=np.where(ins.all(1),len(T),np.argmax(~ins,1))*.35;ok=w>=1.
        for a,b in runs(ok):
            if (b-a)<8: continue
            ww=np.minimum(w[a:b],4.5);ww=np.convolve(np.pad(ww,5,mode='edge'),np.ones(11)/11,'valid');o=K0[i[a:b]]+.25+ww/2;o=np.convolve(np.pad(o,5,mode='edge'),np.ones(11)/11,'valid');q=xy(r,i[a:b].astype(float),sd*o);l=LineString(q).simplify(.15);P.append((np.array(l.coords),float(np.median(ww))/2))
print(time.time()-T0,'歩道の線',len(P),sum(LineString(p).length for p,_ in P))
E=[];ends=[]
Z=[]
for k,m,L,sk,a,b in K['M']['zeb']:
    r=R[k];z=next((z for z in JZ[k]['Z'] if z[0]==m),None);i=int(np.clip(m,0,r['n']-1));p=xy(r,np.array([m,m],float),np.array([-r['KL'][i]-.7,r['KR'][i]+.7]));t=r['q'][min(r['n']-1,i+2)]-r['q'][max(0,i-2)];hd=0 if abs(t[0])>abs(t[1]) else 1
    Z.append((p,2 if z is not None and z[3] else 1,hd,L/2*.7))
# 横断歩道の端で歩道の線を切ってつなぐ
S=[LineString(p) for p,_ in P];cutat=collections.defaultdict(list);link=[]
T=STRtree(S)
def clear(a,b):
    l=LineString([a,b]);return l.length<.1 or sum(l.intersection(CWT[i]).length for i in CTR.query(l))<.5
for p,ty,hd,h in Z:
    E.append((ty,hd,h,p))
    for e in p:
        q=Point(e);c=[(S[j].distance(q),j) for j in T.query(q.buffer(11))];c=[x for x in sorted(c) if x[0]<11]
        done=0
        for d,j in c:
            s=S[j].project(q);f=S[j].interpolate(s);f=np.array([f.x,f.y])
            if clear(e,f): cutat[j].append(s);link.append((e,f));done+=1
            if done>1: break
        ends.append(e)
for j,(p,h) in enumerate(P):
    l=S[j];c=sorted(set([0.]+[round(s,2) for s in cutat[j] if 1.<s<l.length-1.]+[l.length]))
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    for a,b in zip(c[:-1],c[1:]):
        if b-a<.3: continue
        g=lambda s:np.array([np.interp(s,d,p[:,0]),np.interp(s,d,p[:,1])]);m=(d>a+.05)&(d<b-.05);E.append((0,0,h,np.r_[[g(a)],p[m],[g(b)]]))
    ends+=[p[0],p[-1]]
for e,f in link: E.append((0,0,.6,np.array([e,f])))
# 線の端どうし
ep=np.array(ends);tr=cKDTree(ep)
for a,b in tr.query_pairs(15):
    if clear(ep[a],ep[b]) and np.hypot(*(ep[a]-ep[b]))>.05: E.append((0,0,.8,ep[[a,b]]))
# 節点をまとめる
N=collections.defaultdict(list);cntN=[0]
def node(p):
    c=(int(p[0]//.6),int(p[1]//.6))
    for dx in(-1,0,1):
        for dz in(-1,0,1):
            for i,q in N.get((c[0]+dx,c[1]+dz),()):
                if np.hypot(*(q-p))<.6: return i
    N[c].append((cntN[0],np.array(p)));cntN[0]+=1;return cntN[0]-1
out=[];seen=set()
for ty,hd,h,p in E:
    a,b=node(p[0]),node(p[-1]);key=(min(a,b),max(a,b),len(p),ty)
    if a==b or (len(p)==2 and key in seen): continue
    seen.add(key);out.append([ty,hd,round(h,2),a,b,[round(float(v),1) for v in np.asarray(p).ravel()]])
# つながった塊が小さい所は捨てる
par=list(range(cntN[0]))
def fd(a):
    while par[a]!=a: par[a]=par[par[a]];a=par[a]
    return a
for e in out: par[fd(e[3])]=fd(e[4])
ln=collections.Counter()
for e in out: ln[fd(e[3])]+=LineString(np.array(e[5]).reshape(-1,2)).length
out=[e for e in out if ln[fd(e[3])]>70];print('辺',len(out),'横断',sum(e[0]>0 for e in out),'長さ',round(sum(ln[g] for g in ln if ln[g]>70)),'塊',[round(v) for _,v in ln.most_common(6)])
json.dump(dict(n=cntN[0],e=out),open('work/walks.json','w'),separators=(',',':'))
