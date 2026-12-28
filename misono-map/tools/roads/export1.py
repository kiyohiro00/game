# 面を地形の三角形で切り、層ごとの三角形にする → work/mesh.pkl
import pickle,sys,time,json,numpy as np,shapely
from mark import *
from shapely import intersection,box as sbox,polygons,area as sarea,get_parts,constrained_delaunay_triangles,get_coordinates,distance,points
from shapely.ops import unary_union
MJ=json.load(open(DATA+'map.json'));NX,NZ=MJ['NX'],MJ['NZ'];HX=(RG['x1']-RG['x0'])/(NX-1);HZ=(RG['z1']-RG['z0'])/(NZ-1);N=8
def tri_grid(b):
    # 範囲 b に入る地形の三角形
    i0=max(0,int((b[0]-RG['x0'])/HX));i1=min(NX-2,int((b[2]-RG['x0'])/HX));j0=max(0,int((b[1]-RG['z0'])/HZ));j1=min(NZ-2,int((b[3]-RG['z0'])/HZ))
    I,J=np.meshgrid(np.arange(i0,i1+1),np.arange(j0,j1+1));I=I.ravel();J=J.ravel();x=RG['x0']+I*HX;z=RG['z0']+J*HZ
    a=np.c_[x,z];b_=np.c_[x+HX,z];c=np.c_[x,z+HZ];d=np.c_[x+HX,z+HZ];return polygons(np.concatenate([np.stack([a,c,b_],1),np.stack([b_,c,d],1)]))
def cut(gs,tag=None):
    # 図形の集まりを地形の三角形で切って三角形にする: (m,3,2)
    gs=[p for g in gs for p in polys(g) if p.area>1e-3]
    if not gs: return np.zeros((0,3,2)),np.zeros(0,int)
    G=np.array(gs,dtype=object);T=tri_grid(unary_union(gs[:1]).bounds if len(gs)==1 else (min(g.bounds[0] for g in gs),min(g.bounds[1] for g in gs),max(g.bounds[2] for g in gs),max(g.bounds[3] for g in gs)));tr=STRtree(T);shapely.prepare(G)
    a,b=tr.query(G,predicate='intersects');inn=shapely.contains_properly(G[a],T[b]);out=[shapely.get_coordinates(T[b[inn]]).reshape(-1,4,2)[:,:3]];own=[a[inn]]
    a,b=a[~inn],b[~inn];q=intersection(G[a],T[b]);p,ix=get_parts(q,return_index=True);k=(shapely.get_type_id(p)==3)&(sarea(p)>2e-4);p,ix=p[k],ix[k]
    # 三角形はそのまま、それ以外は分割
    t=constrained_delaunay_triangles(p);u,iu=get_parts(t,return_index=True);k=sarea(u)>1e-5;u,iu=u[k],iu[k];c=shapely.get_coordinates(u).reshape(-1,4,2)[:,:3];out.append(c);own.append(a[ix[iu]])
    return np.concatenate(out),np.concatenate(own)
def tri(gs):
    # 図形をそのまま三角形に分ける（地形に沿わせるのは表示側）
    p=np.array([q for g in gs for q in polys(g) if q.area>1e-3],dtype=object)
    if not len(p): return np.zeros((0,3,2)),None
    u=get_parts(constrained_delaunay_triangles(p));u=u[sarea(u)>1e-5];return shapely.get_coordinates(u).reshape(-1,4,2)[:,:3],None
SEGA=[];SEGB=[]
for r in R:
    q=r['q'][::6]
    if len(q)<2: q=r['q'][[0,-1]]
    SEGA.append(np.stack([q[:-1],q[1:]],1))
SEGA=np.concatenate(SEGA);SEGT=STRtree(shapely.linestrings(SEGA));qa=lambda d:(np.round((np.arctan2(d[:,1],d[:,0])%np.pi)/np.pi*64).astype(int)%64)
def dirs(t,T=None,S=None):
    if not len(t): return np.zeros(0,int)
    S=SEGA if S is None else S;i=(T or SEGT).nearest(points(t.mean(1)));return qa(S[i,1]-S[i,0])
def segs(g):
    P=[np.array(l.coords) for l in get_parts(g) if l.geom_type in('LineString','LinearRing')];P=[np.stack([p[:-1],p[1:]],1) for p in P if len(p)>1];return np.concatenate(P) if P else np.zeros((0,2,2))
def work(ij):
    i,j=ij;W=(RG['x1']-RG['x0'])/N;H=(RG['z1']-RG['z0'])/N;C=box(RG['x0']+i*W,RG['z0']+j*H,RG['x0']+(i+1)*W,RG['z0']+(j+1)*H);out={}
    q=lambda T,L,g=C:[L[k] for k in T.query(g)]
    cw=unary_union([p.intersection(C) for p in q(TC,Lcw)]);hw=unary_union(q(TH,Lhw));wk=[p for p in q(TW,Lwk)];md=[p for p in q(TM,Lmd)];big=C.buffer(4)
    red=unary_union(q(TR_,Lrd)) if len(Lrd) else Polygon()
    cwb=unary_union([p.intersection(big) for p in q(TC,Lcw,big)]);inner=cwb.buffer(-.42,join_style=2,mitre_limit=2);gut=cwb.difference(inner).difference(hw.buffer(.5)).intersection(C) if not cwb.is_empty else Polygon()
    pl=[p.buffer(0) for p in polys(cw.difference(gut))];rd=[p for g in pl for p in polys(g.intersection(red))];pl=[p for g in pl for p in polys(g.difference(red))]
    dip=unary_union([d for d in q(TD,Ldip,big)]).simplify(.08);A,B1,B2=[dip.buffer(v,quad_segs=2) for v in(.35,1.,1.7)]
    surf=unary_union([p.intersection(big) for p in wk+md]);kerb=surf.difference(surf.buffer(-.16,join_style=2,mitre_limit=2)).intersection(cwb.buffer(.2)) if not surf.is_empty else Polygon()
    def bands(g):
        r=[]
        for a,b in((A,None),(B1,A),(B2,B1),(None,B2)):
            h=g if a is None else g.intersection(a);h=h if b is None else h.difference(b);r+=polys(h)
        return r
    L={0:pl,1:rd,5:polys(gut)};wide=lambda p:not p.buffer(-3.2).is_empty
    kerb=kerb.simplify(.01);w1=[];w2=[]
    for p in wk:
        c=p.intersection(C).difference(kerb)
        if c.is_empty: continue
        core=p.buffer(-3.2).buffer(5) if wide(p) else Polygon();w2+=polys(c.intersection(core));w1+=polys(c.difference(core))
    L[2]=[b for p in w1 for b in bands(p)];L[3]=[b for p in w2 for b in bands(p)];L[4]=[b for p in md for b in bands(p.intersection(C).difference(kerb))];L[6]=[b for p in polys(kerb.intersection(C)) for b in bands(p)]
    ds=lambda v:(shapely.distance(points(v),dip) if not dip.is_empty else np.full(len(v),9.))
    for k,g in L.items():
        t,o=tri(g);r=np.zeros(t.shape[:2]);
        if k in(2,3,4,6) and len(t): r=.02+.13*np.clip((ds(t.reshape(-1,2)).reshape(-1,3)-.35)/1.35,0,1)
        A_=np.zeros(len(t),int)
        if k in(2,3,4): A_=dirs(t)
        elif k in(5,6) and len(t):
            E_=segs((cwb if k==5 else surf).boundary.intersection(big.buffer(-.01)) if 1 else None)
            if len(E_): A_=dirs(t,STRtree(shapely.linestrings(E_)),E_)
        out[k]=(t,r,np.repeat(A_,3))
    # 縁石・歩道の側面
    if not surf.is_empty:
        s=surf.boundary.intersection(C);P=[]
        for l in get_parts(s) if s.geom_type!='LineString' else [s]:
            if l.geom_type not in('LineString','LinearRing'): continue
            c=np.array(l.coords)
            for a,b in zip(c[:-1],c[1:]):
                d=b-a;ts=[0,1]
                L0=np.hypot(*d);
                if L0>.9 and not dip.is_empty and LineString([a,b]).distance(dip)<1.8: ts+=list(np.arange(1,int(L0/.7)+1)/(int(L0/.7)+1))
                ts=np.unique(np.clip(ts,0,1).round(5));q0=a+d*ts[:,None]
                P+=[(u,v) for u,v in zip(q0[:-1],q0[1:]) if np.hypot(*(v-u))>.01]
        P=np.array(P) if P else np.zeros((0,2,2));
        if len(P):
            # 面の内側が左に来るようにそろえる
            m=P.mean(1);d=P[:,1]-P[:,0];n=np.c_[d[:,1],-d[:,0]]/np.hypot(*d.T)[:,None];t=m+n*.03;shapely.prepare(surf);ins=shapely.contains_xy(surf,t[:,0],t[:,1]);P[ins]=P[ins][:,::-1]
            r=.02+.13*np.clip((ds(P.reshape(-1,2)).reshape(-1,2)-.35)/1.35,0,1);shapely.prepare(cwb);cwn=cwb.buffer(.12);m=P.mean(1);road=shapely.contains_xy(cwn,m[:,0],m[:,1]);out['k']=(P,r,road)
    w,y=[],[]
    mw=[(c,g) for c,g in q(TK,Lmk) if C.contains(g.centroid)]
    out[7]=tri([g for c,g in mw if c==(228,228,224)])[0];out[8]=tri([g for c,g in mw if c==(236,178,60)])[0];t9=tri([g for g in q(TT,Ltac) if C.contains(g.centroid)])[0];out[9]=(t9,.026+.13*np.clip((ds(t9.reshape(-1,2)).reshape(-1,3)-.35)/1.35,0,1) if len(t9) else np.zeros((0,3)));out['d']=[tri([g for c,g in DK if c==cc and C.contains(g.centroid)])[0] for cc in((228,228,224),(236,178,60))]
    return ij,out
def prep():
    A=pickle.load(open('work/area.pkl','rb'));K=pickle.load(open('work/mark.pkl','rb'));M=K['M'];cw=A['cw'];
    hw=[make_valid(Polygon(a[0])) for fn,sc,a in roads() if fn=='1'];HW=unary_union(hw)
    nw=len(A['walk']);cv=shapely.coverage_simplify(np.array(polys(cw)+A['walk']+A['med'],dtype=object),.35);nc=len(polys(cw));cw=unary_union([g.buffer(0) for g in cv[:nc]]);A['walk']=[p for g in cv[nc:nc+nw] for p in polys(g.buffer(0).difference(cw))];A['med']=[p for g in cv[nc+nw:] for p in polys(g.buffer(0).difference(cw))]
    # 横断歩道・細い道の口では、歩道を低くする
    dip=[];tac=[];CWp=cw
    for k,m,L,sk,a,b in M['zeb']:
        r=R[k];i=int(m);dip.append(rect(r,m-L/2/DS,m+L/2/DS,-a-3.5,b+3.5,sk).buffer(0))
        for t0,t1 in((-a-.75-.35,-a-.45),(b+.45,b+.75+.35)): tac.append(rect(r,m-(L/2+.2)/DS,m+(L/2+.2)/DS,t0,t1,sk).buffer(0))
    for r in R:
        if r['rk']<4 and r['rk']>=0:
            for a,b in runs(~r['brk']):
                if b-a>3: dip+=[p.buffer(.05) for p in strip_poly(r['q'],r['nm'],-r['KL']-.3,r['KR']+.3,a,b)]
    walk=unary_union(A['walk']);tac=[g.intersection(walk) for g in tac];tac=[p for g in tac for p in polys(g) if p.area>.4]
    keep=[];cwp=cw.buffer(-.02);shapely.prepare(cwp)
    global DK;DK=[(c,q.simplify(.02)) for c,q,b in K['poly'] if b];P=[(c,q.simplify(.02)) for c,q,b in K['poly'] if not b];g=np.array([q[1] for q in P],dtype=object);inn=shapely.contains(cwp,g);hit=~inn&shapely.intersects(cwp,g);mk=[]
    for (c,q),a,b in zip(P,inn,hit):
        if c==(132,72,62): continue
        if a: mk.append((c,q))
        elif b:
            for u in polys(q.intersection(cwp)):
                if u.area>.04: mk.append((c,u))
    # 白線どうしの重なりは許す（同じ高さ・同じ色）
    red=[]
    for q in K['M'].get('red',[]):
        h=q.convex_hull;h=h if q.area/h.area>.62 else q.buffer(3).buffer(-3);zs=unary_union([rect(R[k],m-(L/2+.3)/DS,m+(L/2+.3)/DS,-a-.4,b+.4,sk).buffer(0) for k,m,L,sk,a,b in M['zeb'] if Point(R[k]['q'][int(m)]).distance(q)<30] or [Polygon()]);h=max(polys(h.buffer(1.).intersection(cw).difference(zs)) or [q],key=lambda p:p.area);red.append(h.buffer(-.8).buffer(.8))
    return polys(cw),polys(HW),A['walk'],A['med'],red,dip,mk,tac
if __name__=='__main__':
    from multiprocessing import Pool
    t=time.time();Lcw,Lhw,Lwk,Lmd,Lrd,Ldip,Lmk,Ltac=prep();TC,TH,TW,TM,TR_,TD,TT=[STRtree(L) for L in(Lcw,Lhw,Lwk,Lmd,Lrd,Ldip,Ltac)];TK=STRtree([g for c,g in Lmk]);print('prep',time.time()-t,len(Lmk),len(Ltac))
    with Pool(3) as p: O=p.map(work,[(i,j) for j in range(N) for i in range(N)],chunksize=1)
    print({k:sum(len(o.get(k,([],))[0]) if k not in(7,8) else len(o[k]) for _,o in O) for k in(0,1,2,3,4,5,6,'k',7,8,9)},time.time()-t);pickle.dump(O,open('work/mesh.pkl','wb'))
if __name__=='__main__':
    # 書き出し（頂点は区画の左上から 1/160m 単位）
    head=[];buf=[];pos=0;W=(RG['x1']-RG['x0'])/N;H=(RG['z1']-RG['z0'])/N
    def add(V):
        global pos
        V=V.astype([('x','<u2'),('z','<u2'),('r','u1'),('k','u1'),('a','u1'),('e','u1')]) if V.dtype.names is None else V;b=V.tobytes();buf.append(b);o=pos;pos+=len(b);return [o,len(V)]
    def rec(t,r,k,cx,cz,a=None,e=0):
        v=np.zeros(t.reshape(-1,2).shape[0],dtype=[('x','<u2'),('z','<u2'),('r','u1'),('k','u1'),('a','u1'),('e','u1')]);p=t.reshape(-1,2);v['x']=np.clip(np.round((p[:,0]-cx)*160),0,65535);v['z']=np.clip(np.round((p[:,1]-cz)*160),0,65535);v['r']=np.clip(np.round(np.asarray(r).reshape(-1)*500),0,255) if np.ndim(r) else r;v['k']=k;v['a']=0 if a is None else a;v['e']=e;return v
    for ij,o in O:
        cx,cz=RG['x0']+ij[0]*W-1,RG['z0']+ij[1]*H-1;A=[rec(o[k][0],o[k][1],k,cx,cz,o[k][2]) for k in range(7) if len(o[k][0])]
        if len(o[9][0]): A.append(rec(o[9][0],o[9][1],9,cx,cz,np.repeat(dirs(o[9][0]),3)))
        if 'k' in o and len(o['k'][0]):
            P,r,rd=o['k'];d=P[:,1]-P[:,0];an=np.arctan2(-d[:,0],d[:,1])%(2*np.pi);a=np.repeat((np.round(an/(2*np.pi)*256).astype(int)%256),6)
            q=np.stack([P[:,0],P[:,1],P[:,1],P[:,0],P[:,1],P[:,0]],1);z=np.zeros(len(P));rr=np.stack([z,z,r[:,1],z,r[:,1],r[:,0]],1);A.append(rec(q,rr,np.repeat(np.where(rd,10,11),6),cx,cz,a))
        M=[rec(o[k],0,k,cx,cz) for k in(7,8) if len(o[k])];Dk=[rec(o['d'][k],0,7+k,cx,cz) for k in(0,1) if len(o['d'][k])]
        E=lambda L:add(np.concatenate(L)) if L else [pos,0]
        head.append(dict(x=cx,z=cz,b=E(A),m=E(M),d=E(Dk)))
    open('work/raw.bin','wb').write(b''.join(buf));json.dump(head,open('work/raw.json','w'));print(pos/1e6)
