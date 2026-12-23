// 形状づくり。単位はすべて mm で、物理(physics.js)の寸法 ×1000 と同じ座標系。
import * as T from 'three';
const PI=Math.PI;

// ---- 基本形 ----
export function rbox(w,h,d,r=2,seg=1){
 r=Math.min(r,w/2-.01,h/2-.01,d/2-.01);
 const n=seg*2+1,g=new T.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,q=g.attributes.normal,uv=g.attributes.uv,face=(n+1)*(n+1),hs=.5/n,b=[w/2-r,h/2-r,d/2-r],v=[0,0,0],m=[0,0,0];
 for(let i=0;i<p.count;i++){
   v[0]=p.getX(i);v[1]=p.getY(i);v[2]=p.getZ(i);let len=0;
   for(let k=0;k<3;k++){m[k]=v[k]-Math.sign(v[k])*hs;len+=m[k]*m[k]}len=Math.sqrt(len)||1;
   for(let k=0;k<3;k++){m[k]/=len;v[k]=b[k]*Math.sign(v[k])+m[k]*r}
   p.setXYZ(i,...v);q.setXYZ(i,...m);
   const f=Math.floor(i/face)>>1;uv.setXY(i,(f===0?v[2]:v[0])/100,(f===1?v[2]:v[1])/100)
 }
 return g
}
// 景品箱：角が少し丸い紙箱。面の並びは [右,左,上,底,表,裏]。
export function cartonBox(w,h,d,r=1.6){
 const g=rbox(w,h,d,r,2),p=g.attributes.position,uv=g.attributes.uv,face=36;
 for(let i=0;i<p.count;i++){
   const x=p.getX(i)/w,y=p.getY(i)/h,z=p.getZ(i)/d,f=Math.floor(i/face);
   uv.setXY(i,.5+[-z,z,x,x,x,-x][f],.5+[y,y,-z,z,y,y][f])
 }
 return g
}
export function cyl(r,len,axis='y',seg=24,r2=r){
 const g=new T.CylinderGeometry(r2,r,len,seg,1);
 if(axis==='x')g.rotateZ(-PI/2);if(axis==='z')g.rotateX(PI/2);return g
}
export function ring(R,r,axis='z',seg=32,arc=PI*2){const g=new T.TorusGeometry(R,r,8,seg,arc);if(axis==='x')g.rotateY(PI/2);if(axis==='y')g.rotateX(PI/2);return g}
export function plane(w,h){return new T.PlaneGeometry(w,h)}
export function disc(r,seg=14){return new T.CircleGeometry(r,seg)}

// 折れ線の角を丸める
export function fillet(pts,radii,seg=7){
 const out=[pts[0]];
 for(let i=1;i<pts.length-1;i++){
   const [a,b,c]=[pts[i-1],pts[i],pts[i+1]],R=radii[i-1]||0;if(!R){out.push(b);continue}
   const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),d=Math.min(R,lu*.48,lv*.48);
   const s=[b[0]+u[0]/lu*d,b[1]+u[1]/lu*d],e=[b[0]+v[0]/lv*d,b[1]+v[1]/lv*d];
   for(let k=0;k<=seg;k++){const t=k/seg,q=1-t;out.push([q*q*s[0]+2*q*t*b[0]+t*t*e[0],q*q*s[1]+2*q*t*b[1]+t*t*e[1]])}
 }
 out.push(pts.at(-1));return out
}
// XY平面の折れ線に沿って、角丸の断面(幅w × 奥行d)を押し出す
export function sweep(path,w,d,r=1,k=3,offset=0){
 r=Math.min(r,w/2-.01,d/2-.01);const sec=[];
 [[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([sx,sy],c)=>{for(let i=0;i<=k;i++){const t=(c+i/k)*PI/2;sec.push([sx*(w/2-r)+Math.cos(t)*r,sy*(d/2-r)+Math.sin(t)*r,Math.cos(t),Math.sin(t)])}});
 const n=sec.length,pos=[],nor=[],uv=[],idx=[];let run=0;
 path.forEach((p,i)=>{
   const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(a[1]-b[1])/L,ny=(b[0]-a[0])/L;
   if(i)run+=Math.hypot(p[0]-path[i-1][0],p[1]-path[i-1][1]);
   for(const [u,z,nu,nz] of sec){pos.push(p[0]+nx*(u+offset),p[1]+ny*(u+offset),z);nor.push(nx*nu,ny*nu,nz);uv.push(z/20,run/60)}
   if(i)for(let j=0;j<n;j++){const p0=(i-1)*n+j,p1=(i-1)*n+(j+1)%n;idx.push(p0,p1,p1+n,p0,p1+n,p0+n)}
 });
 for(const [i,s] of [[0,-1],[path.length-1,1]]){
   const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=[(b[0]-a[0])/L*s,(b[1]-a[1])/L*s],o=pos.length/3;
   for(let j=0;j<n;j++){const q=(i*n+j)*3;pos.push(pos[q],pos[q+1],pos[q+2]);nor.push(t[0],t[1],0);uv.push(0,0)}
   for(let j=1;j<n-1;j++)s<0?idx.push(o,o+j+1,o+j):idx.push(o,o+j,o+j+1)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
 // 断面の回り方しだいで裏返るので、最初の三角形の向きを法線に合わせる
 const P=i=>new T.Vector3().fromArray(pos,idx[i]*3),N=new T.Vector3().fromArray(nor,idx[0]*3),e1=P(1).sub(P(0)),e2=P(2).sub(P(0));
 if(e1.cross(e2).dot(N)<0){const body=(path.length-1)*n*6;for(let i=0;i<body;i+=3){const t=idx[i+1];idx[i+1]=idx[i+2];idx[i+2]=t}g.setIndex(idx)}
 return g
}
// 断面(z,y)を横幅いっぱいに押し出す（操作盤など）
export function profile(points,len,bevel=3){
 const s=new T.Shape(points.map(([z,y])=>new T.Vector2(z,y))),g=new T.ExtrudeGeometry(s,{depth:len-bevel*2,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,steps:1}),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
 for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),a=n.getX(i),b=n.getY(i),c=n.getZ(i);p.setXYZ(i,-(Z-(len-bevel*2)/2),Y,X);n.setXYZ(i,-c,b,a);uv.setXY(i,p.getX(i)/100,X/100)}
 return g
}
// 上が明るく下が暗い壁（投下口の奥行きを出すための頂点陰影）
export function shadedWall(w,h,top,bottom,seg=10){
 const g=new T.PlaneGeometry(w,h,8,seg),p=g.attributes.position,uv=g.attributes.uv,c=[];
 for(let i=0;i<p.count;i++){const t=(p.getY(i)/h+.5),e=1-Math.pow(Math.abs(p.getX(i))/w*2,5)*.22,v=(bottom+(top-bottom)*Math.pow(t,1.5))*e;c.push(v,v,v*1.015);uv.setXY(i,p.getX(i)/100,p.getY(i)/100)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g
}

// ---- 部品をマテリアルごとに1メッシュへまとめる ----
const mtx=new T.Matrix4(),nm=new T.Matrix3(),qt=new T.Quaternion(),eu=new T.Euler(),pv=new T.Vector3(),pv2=new T.Vector3(),sv=new T.Vector3(1,1,1);
export class Kit{
 constructor(){this.bins=new Map();this.stack=[new T.Matrix4()]}
 push(x,y,z,rx=0,ry=0,rz=0){this.stack.push(this.stack.at(-1).clone().multiply(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1))));return this}
 pop(){this.stack.pop();return this}
 add(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,cast=true){
   mtx.compose(pv.set(x,y,z),qt.setFromEuler(eu.set(rx,ry,rz)),sv).premultiply(this.stack.at(-1));
   const key=mat.uuid+cast;if(!this.bins.has(key))this.bins.set(key,{mat,cast,pos:[],nor:[],uv:[],col:[],idx:[]});
   const b=this.bins.get(key),o=b.pos.length/3,p=geo.attributes.position,n=geo.attributes.normal,u=geo.attributes.uv,c=geo.attributes.color;nm.getNormalMatrix(mtx);
   for(let i=0;i<p.count;i++){pv.fromBufferAttribute(p,i).applyMatrix4(mtx);b.pos.push(pv.x,pv.y,pv.z);pv.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();b.nor.push(pv.x,pv.y,pv.z);b.uv.push(u?u.getX(i):0,u?u.getY(i):0);if(mat.userData.shadeY){const [y0,y1,lo]=mat.userData.shadeY,t=Math.max(0,Math.min(1,(pv2.fromBufferAttribute(p,i).applyMatrix4(mtx).y-y0)/(y1-y0))),v=lo+(1-lo)*t;b.col.push(v,v,v*1.01)}else if(mat.vertexColors)c?b.col.push(c.getX(i),c.getY(i),c.getZ(i)):b.col.push(1,1,1)}
   if(geo.index)for(let i=0;i<geo.index.count;i++)b.idx.push(o+geo.index.getX(i));else for(let i=0;i<p.count;i++)b.idx.push(o+i);
   return this
 }
 geometries(){return [...this.bins.values()].map(b=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));if(b.col.length)g.setAttribute('color',new T.Float32BufferAttribute(b.col,3));g.setIndex(b.idx);return {geo:g,mat:b.mat,cast:b.cast&&!b.mat.transparent}})}
 build(parent,receive=true){const out=this.geometries().map(({geo,mat,cast})=>{const m=new T.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=receive&&!mat.isMeshBasicMaterial;parent.add(m);return m});return out}
}

export function coil(turns,r,wire,height){const p=[];for(let k=0;k<=turns*12;k++){const a=k*PI/6;p.push(new T.Vector3(r*Math.cos(a),k/(turns*12)*height,r*Math.sin(a)))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),turns*14,wire,6,false)}
