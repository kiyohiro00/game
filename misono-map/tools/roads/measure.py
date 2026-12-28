# 全道路を測って work/meas.pkl に保存する
import sys,pickle
from stroke import *
from scipy.ndimage import label,binary_opening,binary_closing
def edges(A):
    n,rk,S=A['n'],A['rk'],A['S'];out=[]
    lim={7:(2.5,9),6:(2.4,9.5),5:(2.4,8),4:(2.2,8.5)}.get(int(rk),(1.7,5.4))
    if S['h'].endswith('_link'): lim=(1.7,6)
    for sd in(-1,1):
        P=A['PR'] if sd>0 else A['PL'];cand=[[] for _ in range(n)]
        for ti,t in enumerate(A['T']):
            if t['b'][0]>.5 and t['cov']<.8: continue
            if t.get('yel',0)>.5: continue
            if t['r']<(.09 if rk>=4 else .08): continue
            v=t['r']*min(1,.4+t['len']/70)*(1.15 if t['cov']>.85 else 1)
            for i,p in zip(t['i'],t['t']):
                if lim[0]<p*sd<lim[1] and p*sd<max(P[i],3)+.9: cand[i].append((p*sd,v,ti))
        al=[c[0] for q in cand for c in q for _ in range(int(c[1]*20))];m=float(np.median(al)) if al else np.nan;out_t=np.full(n,np.nan)
        if al:
            pc=np.array([0.]);ps=[(m,0,-1)];bk=[]
            for i in range(n):
                cs=cand[i]+[(m,.065,-1)];b=np.empty(len(cs),int);nc=np.empty(len(cs))
                for a,c in enumerate(cs):
                    tr=np.array([0. if c[2]==p[2] else .25+.35*abs(c[0]-p[0]) for p in ps]);k=pc+tr;b[a]=k.argmin();nc[a]=k.min()-c[1]+.012*abs(c[0]-m)
                bk.append((cs,b));pc=nc;ps=cs
            a=int(pc.argmin())
            for i in range(n-1,-1,-1):
                cs,b=bk[i];
                if cs[a][2]>=0: out_t[i]=cs[a][0]
                a=b[a]
        ok=np.isfinite(out_t);cov=ok.mean();out.append((out_t,cov,m))
    return out
def longi(A,KL,KR):
    # 明るさの山から、横断歩道と停止線を探す
    n=A['n'];g=A['a'].mean(-1);o=np.arange(g.shape[1])*DT-16;res=[]
    m=(o[None]>-KL[:,None]+.7)&(o[None]<KR[:,None]-.7);med=np.array([np.median(g[i][m[i]]) if m[i].any() else np.nan for i in range(n)]);med=np.where(np.isfinite(med),med,np.nanmedian(med) if np.isfinite(med).any() else 1)
    base=percentile_filter(med,35,int(30/DS));H=(g>1.22*np.minimum(base,med*1.0+40)[:,None])
    return g,o,m,base,H
def runs(b):
    d=np.diff(np.r_[0,b.astype(int),0]);return list(zip(np.flatnonzero(d==1),np.flatnonzero(d==-1)))
def work(k):
    S=SS[k]
    if LineString(S['p']).length<12: return None
    A=analyse(S);(eL,cL,mL),(eR,cR,mR)=edges(A);n=A['n'];rk=A['rk'];PL=percentile_filter(A['PL'],25,int(24/DS)|1);PR=percentile_filter(A['PR'],25,int(24/DS)|1);side=[]
    for e,c,m,P in((eL,cL,mL,PL),(eR,cR,mR,PR)):
        ok=np.isfinite(e);dflt=np.clip(P,1.7,4.2 if rk>=4 else 3.4)
        if ok.sum()*DS>12 and (c>.25 or rk>=4):
            K=np.interp(np.arange(n),np.flatnonzero(ok),e[ok])+.42
            # 線が長く途切れている所は、敷地の幅にもどす
            dist=np.full(n,1e9);idx=np.flatnonzero(ok);dist=np.abs(np.arange(n)-idx[np.abs(np.arange(n)[:,None]-idx[::max(1,len(idx)//400)]).argmin(1)//1 if False else np.searchsorted(idx,np.arange(n)).clip(0,len(idx)-1)]);src=ok
        else: K=dflt;src=np.zeros(n,bool)
        K=median_filter(K,int(12/DS)|1,mode='nearest');K=gaussian_filter1d(K,4/DS,mode='nearest');side.append((K,P,src))
    KL,KR=side[0][0],side[1][0];g,o,m,base,H=longi(A,KL,KR)
    keep=[]
    for t in A['T']:
        keep.append(dict(i0=int(t['i'][0]),t=t['t'].astype('f4'),r=t['r'],b=t['b'],cov=t['cov'],yel=t.get('yel',0),len=t['len'],w=t['w'].astype('f4')))
    ye=[dict(i0=int(t['i'][0]),t=t['t'].astype('f4'),r=t['r'],b=t['b'],cov=t['cov'],yel=1,len=t['len'],w=t['w'].astype('f4')) for t in A['TY'] if not t['dup']]
    # 横方向の塗り: 左半分・右半分・全体の割合
    cov=lambda M:(H&M).sum(1)/np.maximum(M.sum(1),1);c0=(-KL+KR)/2;L=m&(o[None]<c0[:,None]);Rr=m&(o[None]>c0[:,None])
    # 導流帯: 進行方向に細かく変わる明るさ
    v=A['a'].mean(-1);hp=np.abs(v-uniform_filter1d(v,5,axis=0))/(base[:,None]+18);en=uniform_filter1d(uniform_filter1d(hp,13,axis=0),5,axis=1)
    red=(A['a'][:,:,0]-A['a'][:,:,1])/(v+10)
    return dict(k=k,S=S,q=A['q'].astype('f4'),nm=A['nm'].astype('f4'),KL=KL,KR=KR,PL=PL,PR=PR,rawL=A['PL'],rawR=A['PR'],eL=eL,eR=eR,cL=cL,cR=cR,T=keep,TY=ye,cov=(cov(m),cov(L),cov(Rr)),hat=(en*200).clip(0,255).astype('u1'),rk=rk,n=n)
SS,CC,deg,PP=strokes()
if __name__=='__main__':
    from multiprocessing import Pool
    road_raster()
    with Pool(2) as p: R=[r for r in p.imap_unordered(work,range(len(SS)),chunksize=4) if r]
    pickle.dump(R,open('work/meas.pkl','wb'));print(len(R))
