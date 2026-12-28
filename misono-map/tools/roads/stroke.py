# 交差点をまっすぐ通り抜ける道を1本につなぎ、線・横断歩道・停止線・車道の幅を測る
import sys,pickle,math,collections,numpy as np
from net import *;from strip import *;from lines import *
from scipy.ndimage import median_filter,percentile_filter
from rasterio.features import rasterize
from affine import Affine
RANK={'motorway':7,'trunk':6,'secondary':5,'tertiary':4,'motorway_link':3.6,'trunk_link':3.5,'tertiary_link':3.4,'unclassified':2,'residential':1,'service':0}
def strokes():
    C,deg,P=chains();at=collections.defaultdict(list)
    for i,c in enumerate(C):
        for e in(0,-1): at[c['n'][e]].append((i,e))
    def dr(c,e):
        p=c['p'] if e==0 else c['p'][::-1];d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];q=np.array([np.interp(min(12,d[-1]),d,p[:,k]) for k in(0,1)])-p[0];return q/(np.hypot(*q)+1e-9)
    nxt={}
    for n,L in at.items():
        pr=[]
        for a in range(len(L)):
            for b in range(a):
                (i,e),(j,f)=L[a],L[b]
                if i==j: continue
                ci,cj=C[i],C[j]
                if ci['h']!=cj['h'] or ci['one']!=cj['one'] or (ci['one'] and (e==0)==(f==0)): continue
                k=float(dr(ci,e)@dr(cj,f));nm=ci['t'].get('name')==cj['t'].get('name')
                if k<-.8: pr.append((k-(.1 if nm else 0),(i,e),(j,f)))
        for k,a,b in sorted(pr):
            if a not in nxt and b not in nxt: nxt[a]=b;nxt[b]=a
    used=set();out=[]
    for i in sorted(range(len(C)),key=lambda i:-len(C[i]['p'])):
        if i in used: continue
        seq=collections.deque([(i,1)]);used.add(i)
        for side in(1,0):
            while True:
                j,d=seq[-1] if side else seq[0];e=(-1 if d==1 else 0) if side else (0 if d==1 else -1);m=nxt.get((j,e))
                if not m or m[0] in used: break
                used.add(m[0]);k,f=m;dd=(1 if f==0 else -1) if side else (1 if f==-1 else -1);(seq.append if side else seq.appendleft)((k,dd))
        ns=[];pp=[];br=[]
        for k,d in seq:
            n=C[k]['n'][::d];p=C[k]['p'][::d];s=1 if ns else 0;ns+=list(n[s:]);pp+=list(p[s:]);br+=[C[k]['br']]*(len(n)-s)
        c=C[seq[0][0]];pp=np.array(pp)
        if c['one'] and seq[0][1]<0: pp=pp[::-1];ns=ns[::-1];br=br[::-1]
        out.append(dict(p=pp,n=ns,br=np.array(br),h=c['h'],one=c['one'],t=c['t'],ch=list(seq)))
    return out,C,deg,P
_R=None
def road_raster():
    # PLATEAU の道路の敷地（0.25m）
    global _R
    if _R is None:
        from crop import roads
        S=4;T=Affine(1/S,0,RG['x0'],0,1/S,RG['z0']);H=round((RG['z1']-RG['z0'])*S);W=round((RG['x1']-RG['x0'])*S)
        G=[(Polygon(R[0],R[1:]).buffer(.05),1) for fn,sc,R in roads() if len(R[0])>3];_R=rasterize(G,out_shape=(H,W),transform=T,dtype='u1');np.save('work/roadmask.npy',_R)
    return _R
def inside(p,sm,o,q,n):
    x=q[:,0][:,None]+n[:,0][:,None]*o;z=q[:,1][:,None]+n[:,1][:,None]*o;H,W=sm.shape;i=((z-RG['z0'])*4).astype(int);j=((x-RG['x0'])*4).astype(int);ok=(i>=0)&(j>=0)&(i<H)&(j<W);v=np.zeros(x.shape,bool);v[ok]=sm[i[ok],j[ok]]>0;return v
def half(I,o):
    m=len(o)//2;n=len(I);L=np.zeros(n);R=np.zeros(n)
    A=~I[:,m:];R=np.where(A.any(1),A.argmax(1),A.shape[1])*DT;B=~I[:,:m+1][:,::-1];L=np.where(B.any(1),B.argmax(1),B.shape[1])*DT;return L,R
def fill(v,ok,n):
    i=np.flatnonzero(ok);return np.interp(np.arange(n),i,v[i]) if len(i) else None
def analyse(S,HW=16.):
    s,o,q,nm,a,g=strip(S['p'],hw=HW);n=len(s);rk=RANK[S['h']];w,y=resp(a);R,sl=shear_mean(np.maximum(w,0),16);T=tracks(R,sl,.055,14,HW)
    Y,ys=shear_mean(np.maximum(y,0),16);TY=tracks(Y,ys,.04,14,HW);I=inside(S['p'],road_raster(),o,q,nm);PL,PR=half(I,o)
    for t in T: t['w']=along(w,t,HW);b,hi,lo=dash(t['w']);t['b']=b;t['hi']=hi;t['lo']=lo;t['len']=len(t['i'])*DS;t['y']=0;t['cov']=float((t['w']>.45*hi).mean())
    # 黄色い線は、重なる白線に色として渡す
    for t in TY:
        yv=along(y,t,HW);t['w']=yv;t['len']=len(t['i'])*DS;t['y']=1;t['b']=dash(yv)[0];t['cov']=float((yv>.45*np.percentile(yv,85)).mean());hit=False
        for u in T:
            c=np.intersect1d(t['i'],u['i'])
            if len(c)>.6*len(t['i']) and np.median(np.abs(t['t'][c-t['i'][0]]-u['t'][c-u['i'][0]]))<.45: u['yel']=max(u.get('yel',0),len(c)/len(u['i']));hit=hit or len(c)/len(u['i'])>.6
        t['dup']=hit
    # 車道の端: 両側の強い実線
    lim={7:(2.5,8),6:(2.4,9),5:(2.6,8),4:(2.2,8)}.get(int(rk),(1.6,5.2))
    E=[]
    for sd in(-1,1):
        e=np.full(n,np.nan);sc=np.zeros(n)
        for t in T:
            u=t['t']*sd;med=np.median(u)
            if t['b'][0]>.5 and t['cov']<.8: continue
            if t['r']<(.10 if rk>=4 else .085): continue
            P=PR if sd>0 else PL;k=(u>lim[0])&(u<lim[1])&(u<P[t['i']]+.8);v=t['r']*min(1,t['len']/40)*(1.15 if t['cov']>.85 else 1);i=t['i'][k];b=v>sc[i];e[i[b]]=t['t'][k][b];sc[i[b]]=v
        E.append((e,sc))
    return dict(S=S,s=s,q=q,nm=nm,T=T,TY=TY,PL=PL,PR=PR,E=E,a=a,w=w,yy=y,n=n,rk=rk)
if __name__=='__main__':
    S,C,deg,P=strokes();print(len(C),len(S));L=[(LineString(s['p']).length,s) for s in S];L.sort(key=lambda a:-a[0]);print([(round(l),s['h'],s['t'].get('name')) for l,s in L[:14]]);import time;t=time.time();road_raster();print(time.time()-t)
