# 車線の位置・橋の幅・街灯・電柱・信号・標識の位置 → street.json ／ 標示の焼き込み画像とマスク
import json,sys
from mark import *
from shapely import contains_xy,prepare
from PIL import Image,ImageDraw;Image.MAX_IMAGE_PIXELS=None
K=pickle.load(open('work/mark.pkl','rb'));JZ=pickle.load(open('work/jz.pkl','rb'));A=pickle.load(open('work/area.pkl','rb'));MJ=json.load(open(DATA+'map.json'));RD=MJ['roads'];rd3=lambda v:round(float(v),2)
def meta():
    ln=collections.defaultdict(list)
    for k,i,p,w,c,d in K['M']['line']:
        if len(i)*DS>=14: ln[k].append((i,p))
    G=collections.defaultdict(list)
    for k,r in enumerate(R): 
        for m in range(0,r['n'],4): G[int(r['q'][m,0]//12),int(r['q'][m,1]//12)].append((k,m))
    out={}
    for x,r in enumerate(RD):
        if r['t'] not in DRV or len(r['p'])<2: continue
        p=np.array([q[:2] for q in r['p']]);d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];S=[];W=[]
        for s in np.arange(min(4,d[-1]/2),d[-1],8.):
            c=np.array([np.interp(s,d,p[:,0]),np.interp(s,d,p[:,1])]);j=min(len(p)-2,np.searchsorted(d,s,'right')-1);t=p[j+1]-p[j];t=t/(np.hypot(*t)+1e-9);best=None
            for a in(-1,0,1):
                for b in(-1,0,1):
                    for k,m in G.get((int(c[0]//12)+a,int(c[1]//12)+b),()):
                        if R[k]['S']['h']!=r['t']: continue
                        e=np.hypot(*(R[k]['q'][m]-c))
                        if best is None or e<best[0]: best=(e,k,m)
            if best is None or best[0]>3.5: continue
            _,k,m=best;q=R[k];tt=q['q'][min(q['n']-1,m+2)]-q['q'][max(0,m-2)];sg=1 if tt@t>0 else -1;nr=np.array([-t[1],t[0]]);o0=float((q['q'][m]-c)@nr);KL,KR=q['KL'][m],q['KR'][m];W.append((o0-(KL if sg>0 else KR),o0+(KR if sg>0 else KL)))
            if JZ[k]['dead'] is not None and JZ[k]['dead'][m]: continue
            b=sorted([-KL+.35]+[float(np.interp(m,i,p)) for i,p in ln[k] if i[0]-6<=m<=i[-1]+6 and -KL[()]+1.2<np.interp(m,i,p)<KR-1.2]+[KR-.35]);b=[v*sg+o0 for v in b];S.append(sorted(b))
        if not W: continue
        W=np.array(W);wl,wr=np.median(W[:,0]),np.median(W[:,1]);n=collections.Counter(len(b) for b in S).most_common(1)[0][0] if S else 2;B=np.median([b for b in S if len(b)==n],0) if S else np.array([wl+.35,wr-.35])
        # 幅が広すぎる・狭すぎる区画は車線として使わない
        L=[(a,b) for a,b in zip(B[:-1],B[1:]) if b-a>2.1];o={}
        if r['o']: o['f']=[rd3((a+b)/2) for a,b in L]
        elif len(L)>=2:
            c=min(B[1:-1],key=abs);o['f']=[rd3((a+b)/2) for a,b in L if (a+b)/2<c][::1];o['b']=[rd3((a+b)/2) for a,b in L if (a+b)/2>c][::-1]
        else:
            a,b=wl+.3,wr-.3;w=b-a;c=(a+b)/2;o['f']=[rd3(c-w*.25 if w>4.4 else c-min(.6,w*.15))];o['b']=[rd3(c+w*.25 if w>4.4 else c+min(.6,w*.15))]
        if not o.get('f'): o['f']=[rd3((wl+wr)/2)]
        o['w']=[rd3(wl),rd3(wr)];out[x]=o
    return out
def ang(r,i):
    q=r['q'];i=int(i);t=q[min(r['n']-1,i+2)]-q[max(0,i-2)];return float(np.arctan2(t[1],t[0]))
def furniture():
    global stops_
    stops_=[]
    lamps=[];poles=[];sigs=[];signs=[];pp=lambda r,i,t:[rd3(v) for v in xy(r,np.array(float(i)),np.array(float(t)))]
    cw=A['cw'].buffer(-.05);prepare(cw);walk=unary_union(A['walk']+A['med']).buffer(.1);prepare(walk);mini=lambda L,p,d:all((a[0]-p[0])**2+(a[1]-p[1])**2>d*d for a in L)
    for k,r in enumerate(R):
        n=r['n'];rk=r['rk'];z=JZ[k]
        if z['dead'] is None or rk<1: continue
        q=r['q'];tan=np.gradient(q,axis=0);one=r['S']['one']
        if rk>=3:
            side=1
            for i in range(20,n-10,72):
                if z['dead'][i] or r['brk'][i]: continue
                side=-1 if one else -side;K0=(r['KR'] if side>0 else r['KL'])[i];p=pp(r,i,side*(K0+.55))
                if contains_xy(cw,*p) or not mini(lamps,p,18): continue
                a=ang(r,i)+(-np.pi/2 if side>0 else np.pi/2);lamps.append(p+[rd3(a)])
        elif r['S']['h'] in('residential','unclassified'):
            pr=0
            for i in range(14,n-8,60):
                if z['J'][max(0,i-6):i+7].any() or r['brk'][i]: pr=0;continue
                sd=1 if (k*7)%2 else -1;K0=(r['KR'] if sd>0 else r['KL'])[i];p=pp(r,i,sd*(K0-.12))
                if not mini(poles,p,17): pr=0;continue
                poles.append(p+[rd3(ang(r,i)),k]);
    from shapely.ops import nearest_points
    OUT=A['cw'].boundary
    def off(p,mx):
        q=Point(p[:2])
        if not contains_xy(cw,*p[:2]) and q.distance(OUT)>.3: return p
        n=nearest_points(OUT,q)[0];d=np.array([n.x-p[0],n.y-p[1]]);l=np.hypot(*d)
        if l>mx: return None
        for v in ([d/l,-d/l] if l>1e-3 else [np.array([np.cos(a),np.sin(a)]) for a in np.arange(0,6.3,.5)]):
            z=[n.x+v[0]*.5,n.y+v[1]*.5]
            if not contains_xy(cw,*z): return [rd3(z[0]),rd3(z[1])]+list(p[2:])
        return None
    OF=lambda L,mx:[q for q in (off(p,mx) for p in L) if q]
    T=STRtree([LineString(r['q'][::4]) if r['n']>12 else LineString(r['q']) for r in R])
    for k,j,a,b,w in K['M']['stop']:
        r=R[k];z=JZ[k];n=r['n'];one=r['S']['one'];d=1 if one or (a+b)/2<0 else -1;near=[Z for Z in z['Z'] if 0<(Z[0]-j)*d*DS<16];sg=any(Z[3] for Z in near)
        J=z['J'];i=int(j);stops_.append(pp(r,j,(a+b)/2)+[rd3(ang(r,j)+(0 if d>0 else np.pi)),1 if sg else 0])
        if sg:
            # 交差点の向こう側の左に立てる
            m=i;seen=False
            for o in range(4,110):
                m=int(j+d*o)
                if not 0<=m<n: m=int(np.clip(m,0,n-1));break
                if J[m]: seen=True
                elif seen: break
                elif o>50: break
            if not seen: m=int(np.clip(j+d*(near[0][2] if False else 14),0,n-1))
            m=int(np.clip(m+d*3,0,n-1));K0=(r['KL'] if d>0 else r['KR'])[m];p=pp(r,m,-d*(K0+.5));sigs.append(p+[rd3(ang(r,m)+(0 if d>0 else np.pi)),rd3(min(5.2,max(2.4,K0*.6))),0 if abs(np.cos(ang(r,m)))>.707 else 1])
    for k,j,t,d,w in K['M']['txt']:
        r=R[k];m=int(np.clip(j+d*4,0,r['n']-1));K0=(r['KL'] if d>0 else r['KR'])[m];signs.append(pp(r,m,-d*(K0+.35))+[rd3(ang(r,m)+(0 if d>0 else np.pi)),0])
    for k,j,t,d in K['M']['dia']: pass
    for k,m,L,sk,a,b in K['M']['zeb']:
        r=R[k];Z=next((Z for Z in JZ[k]['Z'] if Z[0]==m),None)
        if Z is None or Z[3] or r['rk']<2: continue
        for d in((1,) if r['S']['one'] else (1,-1)):
            i=int(np.clip(m-d*(L/2+.8)/DS,0,r['n']-1));K0=(r['KL'] if d>0 else r['KR'])[i];signs.append(pp(r,i,-d*(K0+.45))+[rd3(ang(r,i)+(0 if d>0 else np.pi)),1])
    peds=[];stops=[]
    for k,m,L,sk,a,b in K['M']['zeb']:
        r=R[k];Z=next((Z for Z in JZ[k]['Z'] if Z[0]==m),None)
        if Z is None or not Z[3]: continue
        # 渡る人に向けて、両端に立てる（向き=渡っていく方向）
        i=int(np.clip(m+(L/2+.5)/DS,0,r['n']-1));t=ang(r,i)
        for sd,K0 in((1,r['KR'][i]),(-1,r['KL'][i])): peds.append(pp(r,i,sd*(K0+.7))+[rd3(t+sd*np.pi/2),0 if abs(np.cos(t))>.707 else 1])
    for k,r in enumerate(R):
        if r['rk']<4 or r['S']['t'].get('maxspeed') is None or r['rk']>=6.5: continue
        for i in range(120,r['n']-60,700):
            if JZ[k]['dead'][i]: continue
            for d in((1,) if r['S']['one'] else (1,-1)):
                K0=(r['KL'] if d>0 else r['KR'])[i];signs.append(pp(r,i,-d*(K0+.45))+[rd3(ang(r,i)+(0 if d>0 else np.pi)),int(''.join(c for c in r['S']['t']['maxspeed'] if c.isdigit()) or 40)])
    txt=[pp(R[k],j,t)+[rd3(float(np.arctan2(np.gradient(R[k]['q'],axis=0)[int(np.clip(j,0,R[k]['n']-1))][1],np.gradient(R[k]['q'],axis=0)[int(np.clip(j,0,R[k]['n']-1))][0]))+(0 if d>0 else np.pi)),rd3(min(w,2.4))] for k,j,t,d,w in K['M']['txt']]
    # マンホール・雨水桝・植え込み
    hole=[];grate=[];rnd=np.random.default_rng(4)
    for k,r in enumerate(R):
        n=r['n'];z=JZ[k]
        if z['dead'] is None or r['rk']<1 or r['rk']>=7: continue
        for i in range(int(rnd.integers(10,50)),n-8,76):
            i+=int(rnd.integers(-14,14));
            if not 0<=i<n or r['brk'][i]: continue
            t=float(rnd.uniform(-.8,.8)) if r['rk']<4 else float(rnd.choice([-1.6,1.6]));p=pp(r,i,t)
            if contains_xy(cw,*p) and mini(hole,p,9): hole.append(p)
        for i in range(int(rnd.integers(6,20)),n-6,44):
            if r['brk'][i]: continue
            for sd,K0 in((1,r['KR'][i]),(-1,r['KL'][i])):
                p=pp(r,i,sd*(K0-.24))
                if contains_xy(cw,*p): grate.append(p+[rd3(ang(r,i))])
    VG=np.array(Image.open('work/mask0.webp').convert('RGB'))[...,1];g=np.stack(np.meshgrid(np.arange(RG['x0']+2,RG['x1']-2,.75),np.arange(RG['z0']+2,RG['z1']-2,.75)),-1).reshape(-1,2);g+=rnd.uniform(-.14,.14,g.shape);h,w=VG.shape
    v=VG[((g[:,1]-RG['z0'])/(RG['z1']-RG['z0'])*h).astype(int),((g[:,0]-RG['x0'])/(RG['x1']-RG['x0'])*w).astype(int)]>135;g=g[v]
    med=unary_union(A['med']).buffer(-.42);prepare(med);wk=unary_union(A['walk']).buffer(-.42);prepare(wk);im=contains_xy(med,g[:,0],g[:,1]);iw=contains_xy(wk,g[:,0],g[:,1]);st=A['cw'].buffer(1.7);prepare(st);iw&=contains_xy(st,g[:,0],g[:,1])
    zs=unary_union([rect(R[k],m-L/2/DS-1,m+L/2/DS+1,-a-4,b+4,sk).buffer(.5) for k,m,L,sk,a,b in K['M']['zeb']]);prepare(zs);ok=(im|iw)&~contains_xy(zs,g[:,0],g[:,1]);g=g[ok]
    # ぽつんと離れた点は除く
    from scipy.spatial import cKDTree
    c=np.array([len(x) for x in cKDTree(g).query_ball_point(g,1.6)]);g=g[c>=4];print('植え込み',len(g),'マンホール',len(hole),'桝',len(grate));B=np.round((g-[RG['x0'],RG['z0']])*20).astype('<u2');B[np.lexsort((B[:,0],B[:,1]//800))].tofile('work/shrub.bin')
    keep=lambda L,m:[a for a in L if RG['x0']+m<a[0]<RG['x1']-m and RG['z0']+m<a[1]<RG['z1']-m]
    return dict(lamps=keep(lamps,4),poles=keep(poles,4),sigs=keep(OF(sigs,9.),4),peds=keep(OF(peds,5.),4),signs=keep(OF(signs,2.5),4),txt=keep(txt,4),stops=keep(stops_,2),hole=keep(hole,3),grate=keep(grate,3))
if __name__=='__main__':
    t=time.time();m=meta();print('meta',len(m),time.time()-t);f=furniture();print({k:len(v) for k,v in f.items()},time.time()-t);json.dump(dict(road=m,**f),open('work/street.json','w'),separators=(',',':'),ensure_ascii=False)
    for q in(0,5,40,100): print(RD[q]['t'],RD[q]['o'],RD[q]['l'],RD[q]['w'],m.get(q))
