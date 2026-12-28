# 帯の写真から、道路に沿った線（白・黄）を拾う
import numpy as np
from scipy.ndimage import uniform_filter1d,median_filter,gaussian_filter1d
DT=.2;DS=.5
SL=np.arange(-.08,.0801,.0133)
def resp(img):
    v=img[:,:,:].mean(-1);bad=v<3
    med=median_filter(v,size=(1,13));w=np.clip((v-med)/(med+18),-.15,.9)
    c=img[:,:,0]*.6+img[:,:,1]*.4-img[:,:,2];cm=median_filter(c,size=(1,13));y=np.clip((c-cm)/(med+18),-.1,.6)
    w[bad]=0;y[bad]=0;return w,y
def shear_mean(r,L):
    n,m=r.shape;k=max(3,int(L/DS)|1);best=np.full(r.shape,-1.,'f4');arg=np.zeros(r.shape,'i1');S=np.arange(n)[:,None];T=np.arange(m)[None]
    out=[]
    for j,sl in enumerate(SL):
        # 傾き sl の線に沿った平均: 行ごとにずらして平均し、戻す
        sh=np.round(sl*S*DS/DT).astype(int);mx=np.abs(sh).max()+1
        pad=np.pad(r,((0,0),(mx,mx)));idx=T+mx+sh+0
        # t' = t - sl*s
        big=np.zeros((n,m+2*mx),'f4');tt=np.arange(-mx,m+mx)[None]+sh;ok=(tt>=0)&(tt<m);big[ok]=r[np.broadcast_to(S,tt.shape)[ok],tt[ok]]
        q=uniform_filter1d(big,k,axis=0,mode='nearest');back=np.arange(m)[None]-sh+mx;val=q[S,back]
        g=val>best;best[g]=val[g];arg[g]=j
    return best,SL[arg]
def tracks(R,sl,thr,minlen,off0,maxgap=9):
    n,m=R.shape;pk=(R>thr)&(R>=np.roll(R,1,1))&(R>np.roll(R,-1,1));pk[:,:2]=pk[:,-2:]=False;live=[];done=[]
    for i in range(n):
        js=np.flatnonzero(pk[i]);
        # 0.6m以内の弱い山は捨てる
        keep=[]
        for j in js[np.argsort(-R[i,js])]:
            if all(abs(j-q)>3 for q in keep): keep.append(j)
        used=set()
        for t in sorted(live,key=lambda t:-len(t)):
            i0,j0,s0=t[-1][:3];pred=j0+s0*(i-i0)*DS/DT;c=[(abs(j-pred),j) for j in keep if j not in used and abs(j-pred)<=1.6+.05*(i-i0)]
            if c:
                j=min(c)[1];used.add(j)
                a,b,c0=R[i,j-1],R[i,j],R[i,j+1];d=.5*(a-c0)/(a-2*b+c0-1e-9);t.append((i,j+np.clip(d,-.5,.5),.8*s0+.2*sl[i,j],b))
        L2=[]
        for t in live:
            (L2 if i-t[-1][0]<=maxgap/DS else done).append(t)
        live=L2
        for j in keep:
            if j not in used: live.append([(i,float(j),sl[i,j],R[i,j])])
    done+=live;out=[]
    for t in done:
        a=np.array(t)
        if (a[-1,0]-a[0,0])*DS<minlen: continue
        i=np.arange(int(a[0,0]),int(a[-1,0])+1);p=np.interp(i,a[:,0],a[:,1])*DT-off0;p=gaussian_filter1d(p,6/DS,mode='nearest') if len(p)>24 else np.full(len(p),p.mean())
        out.append(dict(i=i,t=p,r=float(a[:,3].mean()),n=len(a)/len(i)))
    return out
def along(r,tr,off0,w=.35):
    # 線の上の強さ（横 ±w の最大）
    k=int(round(w/DT));j=np.round((tr['t']+off0)/DT).astype(int);v=np.stack([r[tr['i'],np.clip(j+d,0,r.shape[1]-1)] for d in range(-k,k+1)]);return v.max(0)
def dash(v):
    # 破線の周期を調べる。戻り値: (種類, 塗りの割合, 周期, 位相)
    n=len(v);x=gaussian_filter1d(v,1.);hi=np.percentile(x,85);lo=np.percentile(x,15);x0=x-uniform_filter1d(x,int(24/DS),mode='nearest');best=(0,0,0)
    if n*DS>24:
        f=np.arange(n)*DS
        for per in (6.,7.5,8.,9.,10.,12.,15.,20.):
            c=np.exp(-2j*np.pi*f/per);p=abs((x0*c).sum())/(np.abs(x0).sum()+1e-9)
            if p>best[0]: best=(p,per,np.angle((x0*c).sum()))
    return best,hi,lo
