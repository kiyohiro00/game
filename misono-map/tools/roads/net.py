# 道路網を交差点から交差点までの1本ずつの線にまとめる
import json,collections,numpy as np
from geo import *
from shapely.geometry import LineString,box,Polygon,MultiPolygon,Point
from shapely import STRtree
DRV={'motorway','motorway_link','trunk','trunk_link','secondary','tertiary','tertiary_link','unclassified','residential','service'}
OSM=json.load(open('work/osm.json'))['elements']
BX=box(RG['x0']-30,RG['z0']-30,RG['x1']+30,RG['z1']+30)
NT={e['id']:e.get('tags',{}) for e in OSM if e['type']=='node'}
def chains():
    W=[];P={}
    for e in OSM:
        if e['type']!='way': continue
        t=e.get('tags',{});h=t.get('highway')
        if h not in DRV or t.get('area')=='yes' or t.get('tunnel')=='yes': continue
        for n,g in zip(e['nodes'],e['geometry']): P[n]=tuple(float(v) for v in l2x(g['lon'],g['lat']))
        ns=e['nodes'][::-1] if t.get('oneway')=='-1' else e['nodes'];W.append((ns,t,h,e['id']))
    deg=collections.Counter()
    for ns,*_ in W:
        for i,n in enumerate(ns): deg[n]+=1 if i in(0,len(ns)-1) else 2
    S=[]
    for ns,t,h,i in W:
        s=0
        for k in range(1,len(ns)):
            if k==len(ns)-1 or deg[ns[k]]>2:
                S.append([ns[s:k+1],t,h,[i]]);s=k
    sig=lambda s:(s[2],s[1].get('oneway')=='yes',s[1].get('bridge') in('yes','viaduct'),s[1].get('layer','0'),s[1].get('lanes'))
    end=collections.defaultdict(list)
    for q in S: end[q[0][0]].append(q);end[q[0][-1]].append(q)
    out=[];used=set()
    for q in S:
        if id(q) in used: continue
        used.add(id(q));ns=list(q[0]);ids=list(q[3])
        for side in(1,0):
            while True:
                n=ns[-1] if side else ns[0]
                if deg[n]!=2: break
                c=[r for r in end[n] if id(r) not in used and sig(r)==sig(q)]
                if len(c)!=1: break
                r=c[0];m=r[0]
                if side:
                    if m[0]!=n:
                        if q[1].get('oneway')=='yes': break
                        m=m[::-1]
                    ns+=m[1:]
                else:
                    if m[-1]!=n:
                        if q[1].get('oneway')=='yes': break
                        m=m[::-1]
                    ns=m[:-1]+ns
                used.add(id(r));ids+=r[3]
        out.append(dict(n=ns,p=np.array([P[n] for n in ns]),t=q[1],h=q[2],one=q[1].get('oneway') in('yes','-1'),br=q[1].get('bridge') in('yes','viaduct'),ids=ids))
    out=[c for c in out if LineString(c['p']).intersects(BX)]
    return out,deg,P
if __name__=='__main__':
    C,deg,P=chains();print(len(C));c=collections.Counter();L=collections.Counter()
    for q in C: c[q['h'],q['one'],q['br']]+=1;L[q['h'],q['one'],q['br']]+=LineString(q['p']).length
    for k,v in sorted(L.items(),key=lambda a:-a[1]): print(k,c[k],round(v))
    M=json.load(open(DATA+'map.json'));T=STRtree([LineString([a[:2] for a in r['p']]) for r in M['roads'] if len(r['p'])>1])
    miss=0
    for q in C:
        l=LineString(q['p']).intersection(BX);pts=[l.interpolate(d) for d in np.arange(0,l.length,10)];d=[T.geometries[T.nearest(p)].distance(p) for p in pts if BX.buffer(-35).contains(p)]
        if d and np.mean(np.array(d)>4)>.5: miss+=len(d)*10;print('新',q['h'],q['t'].get('name'),np.round(q['p'].mean(0)),round(l.length))
    print('missing',miss)
