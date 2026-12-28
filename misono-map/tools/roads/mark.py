# 路面標示: 車線・横断歩道・停止線・導流帯・矢印・文字の位置
import pickle,sys,time,numpy as np,collections
from area import *
from shapely import contains_xy
from scipy.ndimage import label,uniform_filter1d,gaussian_filter1d,binary_opening,binary_closing,find_objects
OF=16.;DT=.2
for _r in R: _r['brk']=brk(_r)
def xy(r,i,t): 
    i=np.asarray(i,float);a=np.clip(np.floor(i).astype(int),0,r['n']-1);b=np.minimum(a+1,r['n']-1);f=(i-a)[...,None];q=r['q'][a]*(1-f)+r['q'][b]*f;n=r['nm'][a]*(1-f)+r['nm'][b]*f;return q+n*np.asarray(t,float)[...,None]
def runs2(b,mn=1): return [(a,c) for a,c in runs(b) if c-a>=mn]
def fitdash(w,cls):
    # 80mごとに周期と位相を合わせる。戻り値: [(中心, 長さ)] （番号の単位）
    n=len(w);x=gaussian_filter1d(w,1.);x=x-uniform_filter1d(x,int(24/DS),mode='nearest');f=np.arange(n)*DS;pers=np.arange(7.5,21,.1);W=np.abs((x[None]*np.exp(-2j*np.pi*f[None]/pers[:,None])).sum(1));per=float(pers[W.argmax()]);per=min((10,12,15,20),key=lambda p:abs(p-per)) if abs(per-min((10,12,15,20),key=lambda p:abs(p-per)))<.6 else per
    out=[];last=-1e9;L=per*(.5 if per<14 else .42);C=max(1,round(n*DS/80));b=np.linspace(0,n,C+1).astype(int)
    for a,c in zip(b[:-1],b[1:]):
        ph=-np.angle((x[a:c]*np.exp(-2j*np.pi*f[a:c]/per)).sum())/(2*np.pi)*per;k0=np.floor((f[a]-ph)/per)
        for k in np.arange(k0,k0+(c-a)*DS/per+2):
            u=ph+k*per
            if f[a]-.01<=u<f[c-1]+.5 and u-last>per*.7: out.append((u/DS,L/DS));last=u
    return out,per
def build():
    t0=time.time();maj=[r for r in R if r['rk']>=4]
    SP=[];SI=[]
    for k,r in enumerate(R):
        r['brk']=brk(r)
        for a,b in runs(~r['brk']):
            if b-a>3:
                for p in strip_poly(r['q'],r['nm'],-r['KL'],r['KR'],a,b): SP.append(p);SI.append(k)
    T=STRtree(SP);SI=np.array(SI)
    # 横断歩道の候補（OSM）
    cr=[];
    for e in OSM:
        t=e.get('tags',{})
        if e['type']=='node' and t.get('highway')=='crossing' and t.get('crossing')!='unmarked': cr.append((Point(*[float(v) for v in l2x(e['lon'],e['lat'])]),t.get('crossing','')=='traffic_signals'))
        if e['type']=='way' and t.get('footway')=='crossing' and t.get('crossing')!='unmarked': cr.append((LineString([l2x(g['lon'],g['lat']) for g in e['geometry']]),t.get('crossing')=='traffic_signals'))
    CT=STRtree([c[0] for c in cr]);sig=np.array([l2x(e['lon'],e['lat']) for e in OSM if e['type']=='node' and e.get('tags',{}).get('highway')=='traffic_signals'],float).reshape(-1,2)
    line=[];zeb=[];stop=[];arrow=[];dia=[];hatch=[];txt=[];stats=collections.Counter()
    for k,r in enumerate(R):
        n=r['n'];rk=r['rk'];q=r['q'];KL,KR=r['KL'],r['KR'];one=r['S']['one'];h=r['S']['h']
        if rk>=6.5 or n<24: 
            if rk<6.5: continue
        # 交差する大きい道の範囲
        J=np.zeros(n,bool);side=np.zeros((2,n),bool);u=(q[min(n-1,8)]-q[0]);
        tan=np.gradient(q,axis=0);tan/=np.hypot(*tan.T)[:,None]+1e-9;B=LineString(q[::4] if n>12 else q)
        bigger=lambda j:(R[j]['rk']>=4 and rk>=4) or R[j]['rk']>rk or (R[j]['rk']==rk and rk<4)
        for m in T.query(B,predicate='intersects'):
            j=SI[m]
            if j==k: continue
            p=SP[m];b=p.bounds;idx=np.flatnonzero((q[:,0]>b[0]-1)&(q[:,0]<b[2]+1)&(q[:,1]>b[1]-1)&(q[:,1]<b[3]+1))
            if not len(idx): continue
            on=idx[contains_xy(p,q[idx,0],q[idx,1])]
            if not len(on): continue
            mid=R[j]['q'];d=np.hypot(*(mid-q[on[len(on)//2]]).T).argmin();tj=mid[min(len(mid)-1,d+3)]-mid[max(0,d-3)];tj=tj/(np.hypot(*tj)+1e-9);
            if abs(tj@tan[on[len(on)//2]])>.92: continue
            if bigger(j): J[on]=True
        nd=[]
        for m in T.query(box(*(np.r_[q.min(0),q.max(0)]+[-9,-9,9,9]))):
            j=SI[m]
            if j==k or (R[j]['rk']>rk): continue
            for s,(K,sg) in enumerate(((KL,-1),(KR,1))):
                e=q+r['nm']*(sg*(K-.4))[:,None];b=SP[m].bounds;idx=np.flatnonzero((e[:,0]>b[0])&(e[:,0]<b[2])&(e[:,1]>b[1])&(e[:,1]<b[3]))
                if len(idx):
                    on=idx[contains_xy(SP[m],e[idx,0],e[idx,1])]
                    if len(on):
                        d=np.hypot(*(R[j]['q']-e[on[0]]).T).argmin();tj=R[j]['q'][min(R[j]['n']-1,d+3)]-R[j]['q'][max(0,d-3)];tj=tj/(np.hypot(*tj)+1e-9)
                        if abs(tj@tan[on[0]])<.9: side[s,on]=True
        J=binary_closing(np.pad(J,60),np.ones(41))[60:-60] if rk>=4 else J
        # 横断歩道
        c,cL,cR=r['cov'];ev=np.zeros(n);sg=np.zeros(n,bool)
        for m in CT.query(B.buffer(10)):
            g,s=cr[m]
            if g.geom_type=='Point':
                if B.distance(g)>max(KL.mean(),KR.mean())+2: continue
                i=np.hypot(*(q-[g.x,g.y]).T).argmin()
            else:
                x=g.intersection(B)
                if x.is_empty: continue
                x=x.centroid;i=np.hypot(*(q-[x.x,x.y]).T).argmin()
            ev[max(0,i-16):i+17]=1;sg[max(0,i-24):i+25]|=s
            r.setdefault('ce',[]).append((i,s))
        Z=[]
        if rk<6.5:
            th=np.where(ev>0,.30,.52);cc=gaussian_filter1d(c,.8);cand=[]
            for a,b in runs2(cc>th,4):
                if b-a<=18 and cc[a:b].max()>(.42 if ev[a] or ev[b-1] else .66): cand.append((a,b))
            for a,b in cand:
                m=(a+b)/2
                if J[max(0,int(m)-3):int(m)+4].mean()>.8 and not ev[int(m)]: continue
                if r['brk'][int(m)]: continue
                nj=J[max(0,int(m)-56):int(m)+57].any();nn=J[max(0,int(m)-34):int(m)+35].any()
                if not ev[int(m)] and not ((rk>=4 and nj and cc[a:b].max()>.6) or (rk>=2 and nn and cc[a:b].max()>.72)): continue
                f=lambda v:(np.arange(max(0,a-6),min(n,b+6))*np.clip(v[max(0,a-6):b+6]-.2,0,1)).sum()/(np.clip(v[max(0,a-6):b+6]-.2,0,1).sum()+1e-9) if np.clip(v[max(0,a-6):b+6]-.2,0,1).sum()>.4 else m
                sk=np.clip((f(cR)-f(cL))*DS/((KL+KR)[int(m)]/2),-.8,.8);L=np.clip((b-a)*DS+.2,3,5.);Z.append([m,L,sk if abs(sk)>.08 else 0.,bool(sg[int(m)])])
            for i,s in r.get('ce',[]):
                if all(abs(i-z[0])*DS>13 for z in Z) and not J[i] and 8<i<n-8 and not r['brk'][i] and (KL+KR)[i]<16: Z.append([float(i),4.,0.,bool(s)]);stats['zebra by rule']+=1
        stats['zebra']+=len(Z);zi=np.zeros(n,bool)
        for m,L,sk,s in Z:
            i=int(m);a,b=KL[i]-.35,KR[i]-.35;zeb.append((k,m,L,sk,a,b));w=L/2+.5+abs(sk)*max(a,b);zi[max(0,int(m-w/DS)):int(m+w/DS)+1]=True
        # 交差点と横断歩道の間は線を消す
        dead=J|zi
        for a,b in runs(J):
            for m,L,sk,s in Z:
                if b<=m<b+36: dead[b:int(m)]=True
                if a-36<m<=a: dead[int(m):a]=True
        if rk<4:
            for a,b in runs(J): dead[max(0,a-3):b+3]=True
        r['dead']=dead;r['J']=J;r['Z']=Z
        # 線
        cand=[]
        for t in r['T']+[dict(t,yel=1) for t in r['TY']]:
            i=np.arange(t['i0'],t['i0']+len(t['t']));ok=(i<n);i=i[ok];p=t['t'][ok].astype(float);w=t['w'][ok]
            inn=(p>-KL[i]+1.35)&(p<KR[i]-1.35)&~dead[i]
            for a,b in runs2(inn,int((14 if rk>=4 else 22)/DS)): cand.append(dict(i=i[a:b],p=p[a:b],w=w[a:b],r=float(np.mean(w[a:b])),yel=t['yel'],b=t['b'],cov=t['cov'],len=(b-a)*DS))
        def pri(t):
            v=t['len']**.7*t['r'];
            if not one: v*=np.exp(-(np.median(t['p'])/1.8)**2)+.35
            if t['yel']>.5: v*=1.5
            if t['b'][0]>.5: v*=1.3
            return -v
        acc=[]
        for t in sorted(cand,key=pri):
            if t['r']<(.05 if rk>=4 else .07) : continue
            if rk<4 and (KL+KR)[t['i'][0]]<5.2: continue
            g=9.
            for u in acc:
                c0,ia,ib=np.intersect1d(t['i'],u['i'],return_indices=True)
                if len(c0)*DS>4: g=min(g,float(np.median(np.abs(t['p'][ia]-u['p'][ib]))))
            if g<2.35: continue
            acc.append(t)
        for t in acc:
            solid=t['yel']>.3 or not(t['b'][0]>.42 or t['cov']<.62)
            if rk<4 and not one and abs(np.median(t['p']))>1.6: continue
            col=1 if t['yel']>.3 else 0
            if solid: line.append((k,t['i'],t['p'],.15,col,None))
            else:
                d,per=fitdash(t['w'],0);line.append((k,t['i'],t['p'],.15,0,[(t['i'][0]+a,L) for a,L in d]));stats[f'dash{per:.0f}']+=1
            stats['solid' if solid else 'dash']+=1
        r['acc']=acc
        for s,(e,ti,sgn,K) in enumerate(((r['eL'],r['tL'],-1,KL),(r['eR'],r['tR'],1,KR))):
            ok=np.isfinite(e);
            if ok.sum()*DS<14: continue
            idx=np.flatnonzero(ok);full=np.interp(np.arange(n),idx,e[idx]);gap=np.ones(n,bool)
            for a,b in runs(~ok):
                if (b-a)*DS>(70 if rk>=4 else 25) or a==0 or b==n: gap[a:b]=False
            full=np.minimum(gaussian_filter1d(full,4/DS,mode='nearest'),K-.3);m=gap&~dead&~side[s]
            for a,b in runs2(m,12): line.append((k,np.arange(a,b),sgn*full[a:b],.15 if rk<6 else .2,0,None));stats['edge']+=1
        # 停止線・矢印・ひし形・止まれ
        def lanes(i):
            b=[-KL[i]+.35]+sorted(float(np.interp(i,t['i'],t['p'])) for t in acc if t['i'][0]-24<=i<=t['i'][-1]+24)+[KR[i]-.35];return b
        def approach(i,d,ruleonly,signal,minor=False):
            # i: 横断歩道/交差点の手前の端, d: 進む向き(+1/-1)
            if one and d<0: return
            best=None
            hv=c if one else (cL if d>0 else cR)
            for o in range(2,30):
                j=int(i-d*o)
                if not 1<=j<n-1: break
                if J[j]: return
                v=hv[j];nb=max(hv[max(0,j-3)],hv[min(n-1,j+3)])
                if v>.42 and v>=hv[j-1] and v>=hv[j+1] and nb<v*.6 and (best is None or v>best[1]+.1): best=(j,v)
            if best is None:
                if not signal: return
                j=int(i-d*5)
                if not 1<=j<n-1 or J[j]: return
            else: j=best[0];stats['stop found']+=1
            B=lanes(j);cen=0. if one else min(B[1:-1],key=abs,default=0.);a,b=(B[0],B[-1]) if one else ((B[0],cen) if d>0 else (cen,B[-1]))
            if b-a<1.8: return
            stop.append((k,j,a+.12,b-.12,.45 if rk>=4 else .3));stats['stop']+=1;bb=[x for x in B if a-.01<=x<=b+.01]
            if a not in bb: bb=[a]+bb
            if b not in bb: bb=bb+[b]
            ln=[(bb[x],bb[x+1]) for x in range(len(bb)-1) if bb[x+1]-bb[x]>2.1];ln=ln if d>0 else ln[::-1]
            if minor: txt.append((k,j-d*(3.2/DS),(a+b)/2,d,b-a))
            if signal and rk>=4 and len(ln)>=2:
                for x,(u,v) in enumerate(ln):
                    kd='LS' if x==0 else 'R' if x==len(ln)-1 else 'S'
                    for o in (9,34):
                        jj=j-d*o/DS
                        if 4<jj<n-4 and not dead[int(jj)] and v-u>2.3: arrow.append((k,jj,(u+v)/2,d,kd))
        ends=[]
        for m,L,sk,s in Z:
            i=int(m);w=(L/2+abs(sk)*3)/DS
            for d in(1,-1): approach(m-d*w,d,True,s)
            if not s and rk>=2 and not J[max(0,i-50):i+50].any():
                for d in ((1,) if one else (1,-1)):
                    for o in(30,50):
                        j=int(m-d*o/DS)
                        if 6<j<n-6 and not dead[j]:
                            B=lanes(j);cen=0. if one else min(B[1:-1],key=abs,default=0.);a,b=(B[0],B[-1]) if one and len(B)==2 else ((B[0],cen) if d>0 else (cen,B[-1])) if not one else (B[0],B[1]);
                            if b-a>2.2: dia.append((k,j,(a+b)/2,d))
        if rk<4 and rk>=1:
            for a,b in runs(J):
                near=lambda i:any(abs(z[0]-i)*DS<12 for z in Z)
                if not near(a): approach(a,1,False,False,True)
                if not near(b): approach(b,-1,False,False,True)
        # 導流帯（ゼブラ）
        if rk>=4 and rk<6.5:
            H=r['hat'].astype('f4')/200;oo=np.arange(H.shape[1])*DT-OF;m=(oo[None]>-KL[:,None]+.2)&(oo[None]<KR[:,None]-.2)&~zi[:,None]&~J[:,None]&(H>.085)
            m=binary_opening(binary_closing(m,np.ones((9,5))),np.ones((15,4)));lb,cnt=label(m)
            for x,sl in enumerate(find_objects(lb)):
                M=lb[sl]==x+1;L=M.shape[0]*DS;ar=M.sum()*DS*DT
                if L<9 or ar<10 or ar/L<.8 or ar/L>4.5: continue
                i0=sl[0].start;j0=sl[1].start;any_=M.any(1);lo=np.where(any_,M.argmax(1),0);hi=np.where(any_,M.shape[1]-1-M[:,::-1].argmax(1),0);idx=np.flatnonzero(any_)
                lo=gaussian_filter1d(np.interp(np.arange(len(M)),idx,lo[idx]),5)*DT+j0*DT-OF;hi=gaussian_filter1d(np.interp(np.arange(len(M)),idx,hi[idx]),5)*DT+j0*DT-OF;hatch.append((k,i0,lo-.1,hi+.1));stats['hatch']+=1
    print(dict(stats),len(line),time.time()-t0);return dict(line=line,zeb=zeb,stop=stop,arrow=arrow,dia=dia,hatch=hatch,txt=txt)
def redpave():
    # 赤い舗装（交差点など）
    import rasterio.features as F
    from affine import Affine
    A=pickle.load(open('work/area.pkl','rb'));ORT=np.load('work/ort.npy',mmap_mode='r');S=ORT[::2,::2].astype('f4');v=S.mean(-1)+12;d=uniform_filter1d(uniform_filter1d((S[...,0]-S[...,1])/v,3,axis=0),3,axis=1);b=uniform_filter1d(uniform_filter1d((S[...,1]-S[...,2])/v,3,axis=0),3,axis=1)
    T=Affine(.5,0,RG['x0'],0,.5,RG['z0']);cw=F.rasterize([(A['cw'],1)],out_shape=d.shape,transform=T,dtype='u1')>0
    m=(d>.13)&(b<.16)&cw;m=binary_opening(m,np.ones((3,3)));m=binary_closing(m,np.ones((9,9)))&cw;m=binary_opening(m,np.ones((7,7)));out=[]
    for g,x in F.shapes(m.astype('u1'),mask=m,transform=T):
        p=Polygon(g['coordinates'][0]).buffer(1.2).buffer(-2.).buffer(.8).simplify(.35)
        for q in polys(p):
            if q.area>45: out.append(q)
    return out,A
def rect(r,i0,i1,t0,t1,sk=0.):
    return Polygon(np.r_[xy(r,np.array([i0+sk*t0/DS,i0+sk*t1/DS]),np.array([t0,t1])),xy(r,np.array([i1+sk*t1/DS,i1+sk*t0/DS]),np.array([t1,t0]))])
AR={}
def shape(r,j,t,d,P):
    # P: [前(m), 左が負の横(m)]
    P=np.asarray(P,float);return Polygon(xy(r,j+d*P[:,0]/DS,t+d*P[:,1]))
ST=[(-2.5,-.09),(1.,-.09),(1.,-.33),(2.5,0),(1.,.33),(1.,.09),(-2.5,.09)]
RT=[(-2.5,-.09),(.9,-.09),(.9,.38),(.35,.38),(1.05,.82),(1.75,.38),(1.2,.38),(1.2,-.09)][:]
RT=[(-2.5,-.09),(1.25,-.09),(1.25,.42),(1.75,.42),(1.05,.95),(.35,.42),(.85,.42),(.85,.09),(-2.5,.09)]
LT=[(a,-b) for a,b in RT]
def topoly(M):
    # 戻り値: (色, 図形, 橋の上か)
    out=[];W=(228,228,224);Y=(236,178,60)
    def add(k,i,c,g): out.append((c,g if g.is_valid else g.buffer(0),bool(R[k]['brk'][int(min(max(i,0),R[k]['n']-1))])))
    for k,i,p,w,c,d in M['line']:
        r=R[k]
        if d is None:
            st=8 if r['brk'][i].any() else 24
            for a in range(0,len(i)-1,st):
                b=min(a+st+1,len(i));A=xy(r,i[a:b],p[a:b]-w/2);B=xy(r,i[a:b],p[a:b]+w/2);add(k,i[a],Y if c else W,Polygon(np.r_[A,B[::-1]]))
        else:
            for m,L in d:
                u=np.array([m-L/2,m+L/2]).clip(i[0],i[-1])
                if u[1]-u[0]<1: continue
                t=np.interp(u,i,p);add(k,m,W,Polygon(np.r_[xy(r,u,t-w/2),xy(r,u[::-1],t[::-1]+w/2)]))
    for k,m,L,sk,a,b in M['zeb']:
        r=R[k];n=int((a+b)/.9);t0=(-a+b)/2-n*.9/2
        for x in range(n+1):
            t=t0+x*.9-.225
            if t<-a or t+.45>b: continue
            add(k,m,W,rect(r,m-L/2/DS,m+L/2/DS,t,t+.45,sk))
    for k,j,a,b,w in M['stop']: add(k,j,W,rect(R[k],j-w/2/DS,j+w/2/DS,a,b))
    for k,i0,lo,hi in M['hatch']:
        r=R[k];n=len(lo);i=np.arange(i0,i0+n);full=Polygon(np.r_[xy(r,i,lo),xy(r,i[::-1],hi[::-1])]).buffer(0)
        for a in np.arange(-6,n*DS+6,1.45):
            t0,t1=lo.min()-1,hi.max()+1;s=lambda t:i0+(a+(t-t0)*1.)/DS;P=Polygon(np.r_[xy(r,np.array([s(t0),s(t1)]).clip(0,r['n']-1),np.array([t0,t1])),xy(r,np.array([s(t1)+.64/DS,s(t0)+.64/DS]).clip(0,r['n']-1),np.array([t1,t0]))])
            for g in polys(P.buffer(0).intersection(full)):
                if g.area>.05: add(k,s((t0+t1)/2),W,g)
        for e in(lo,hi): add(k,i0+n//2,W,Polygon(np.r_[xy(r,i,e-.07),xy(r,i[::-1],e[::-1]+.07)]).buffer(0))
    for k,j,t,d,kd in M['arrow']:
        for q in ([ST] if kd=='S' else [RT] if kd=='R' else [ST,LT]): add(k,j,W,shape(R[k],j,t,d,q))
    for k,j,t,d in M['dia']:
        o=[(-2.5,0),(0,-.75),(2.5,0),(0,.75)];q=shape(R[k],j,t,d,o).buffer(0);add(k,j,W,q.difference(shape(R[k],j,t,d,[(a*.78,b*.62) for a,b in o]).buffer(0)))
    return out
if __name__=='__main__':
    M=build();rd,A=redpave();print('red',len(rd),[round(p.area) for p in rd][:60]);P=[((132,72,62),p.intersection(A['cw']),False) for p in rd]+topoly(M);M['red']=rd;print(len(P));pickle.dump(dict(M=M,poly=P),open('work/mark.pkl','wb'));pickle.dump([dict(k=k,J=r.get('J'),dead=r.get('dead'),Z=r.get('Z')) for k,r in enumerate(R)],open('work/jz.pkl','wb'))
