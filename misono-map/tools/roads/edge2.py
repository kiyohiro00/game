# 車道の端を決め直す（中央分離帯の側は、内側の線を優先）
import pickle,numpy as np
from multiprocessing import Pool
from scipy.ndimage import median_filter,gaussian_filter1d,percentile_filter
DS=.5
def dp(cand,n,m):
    pc=np.array([0.]);ps=[(m,0,-1)];bk=[]
    for i in range(n):
        cs=cand[i]+[(m,.065,-1)];b=np.empty(len(cs),int);nc=np.empty(len(cs));pt=np.array([p[0] for p in ps]);pi=np.array([p[2] for p in ps])
        for a,c in enumerate(cs):
            k=pc+np.where(pi==c[2],0.,.25+.35*np.abs(c[0]-pt));b[a]=k.argmin();nc[a]=k.min()-c[1]+.012*abs(c[0]-m)
        bk.append((cs,b));pc=nc;ps=cs
    a=int(pc.argmin());o=np.full(n,np.nan);ti=np.full(n,-1)
    for i in range(n-1,-1,-1):
        cs,b=bk[i]
        if cs[a][2]>=0: o[i]=cs[a][0];ti[i]=cs[a][2]
        a=b[a]
    return o,ti
def one(r):
    n,rk,S=r['n'],r['rk'],r['S'];lim={7:(2.5,9),6:(2.4,9.5),5:(2.4,8),4:(2.2,8.5)}.get(int(rk),(1.7,5.4))
    if S['h'].endswith('_link'): lim=(1.7,6)
    res=[]
    for sd in(-1,1):
        P=r['rawR'] if sd>0 else r['rawL'];inner=sd>0 and S['one'] and rk>=4;cand=[[] for _ in range(n)]
        for ti,t in enumerate(r['T']):
            if (t['b'][0]>.5 and t['cov']<.8) or t['yel']>.5 or t['r']<(.09 if rk>=4 else .08): continue
            v=t['r']*min(1,.4+t['len']/70)*(1.15 if t['cov']>.85 else 1)
            for j,p in enumerate(t['t']):
                i=t['i0']+j
                if i<n and lim[0]<p*sd<lim[1] and p*sd<max(P[i],3)+.9: cand[i].append((p*sd,v,ti))
        for i in range(n):
            c=cand[i]
            if len(c)>1 and inner: cand[i]=[a for a in c if not any(b[0]<a[0]-.6 and b[0]>a[0]-3.4 and b[1]>.5*a[1] for b in c)]
            elif len(c)>1 and rk>=4: cand[i]=[a for a in c if not any(b[0]<a[0]-.8 and b[0]>a[0]-2.6 and b[1]>.8*a[1] for b in c)]
        al=[c[0] for q in cand for c in q for _ in range(int(c[1]*20))];m=float(np.median(al)) if al else 0.;e,ti=dp(cand,n,m) if al else (np.full(n,np.nan),np.full(n,-1));ok=np.isfinite(e);c=ok.mean()
        P2=r['PR'] if sd>0 else r['PL'];d=np.clip(P2,1.7,4.2 if rk>=4 else 3.4)
        if ok.sum()*DS>12 and (c>.25 or rk>=4): K=np.interp(np.arange(n),np.flatnonzero(ok),e[ok])+.42
        else: K=d
        K=gaussian_filter1d(median_filter(K,int(12/DS)|1,mode='nearest'),4/DS,mode='nearest');res.append((e,ti,c,K))
    (r['eL'],r['tL'],r['cL'],r['KL']),(r['eR'],r['tR'],r['cR'],r['KR'])=res;return r
if __name__=='__main__':
    R=pickle.load(open('work/meas.pkl','rb'))
    with Pool(3) as p: R=p.map(one,R,chunksize=6)
    pickle.dump(R,open('work/meas2.pkl','wb'));print(len(R))
