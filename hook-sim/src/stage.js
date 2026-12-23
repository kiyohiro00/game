// 描画ステージ：筐体・クレーン・店内・照明・カメラ。物理の状態を絵にするだけで、挙動には触れない。
// 座標は mm（physics.js の m を 1000 倍したもの）。
import * as T from 'three';
import {OrbitControls} from 'three/addons/OrbitControls.js';
import * as M from './models.js';
import * as X from './textures.js';
import {createPost,installSoftShadows} from './post.js';
const PI=Math.PI,K=1000,{rbox,cyl,ring,plane,disc,Kit}=M;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};

export const TIERS={
 high:{dpr:2,pixels:4.0e6,msaa:4,ao:true,dof:12,shadow:2048,room:true,scope:true,floor:1.9e6},
 mid:{dpr:1.6,pixels:2.1e6,msaa:4,ao:true,dof:0,shadow:2048,room:true,scope:true,floor:1.0e6},
 low:{dpr:1.6,pixels:1.05e6,msaa:2,ao:false,dof:0,shadow:1024,room:false,scope:false,floor:.42e6}
};

export async function loadArt(sources){
 const art={};await Promise.all(Object.entries(sources).map(async([k,src])=>{const i=new Image();i.src=src;await i.decode();art[k]=i}));return art
}

export function createStage({host,canvas,scope,art,quality,WORLD}){
 let tier=TIERS[quality]||TIERS.high,pixels=tier.pixels,w=1,h=1,dpr=1,machine=null;
 const attrs={antialias:false,alpha:false,powerPreference:'high-performance',depth:false,stencil:false};
 const rend=new T.WebGLRenderer({canvas,...attrs});
 canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
 installSoftShadows();rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFSoftShadowMap;rend.toneMapping=T.NoToneMapping;rend.outputColorSpace=T.LinearSRGBColorSpace;rend.info.autoReset=false;
 const post=createPost(rend);let post2=null;
 const sc=new T.Scene();sc.background=new T.Color(0x2a2620);
 const cam=new T.PerspectiveCamera(34,1,20,9500),macro=new T.PerspectiveCamera(26,1.25,30,4000);
 const controls=new OrbitControls(cam,canvas);
 Object.assign(controls,{enableDamping:true,dampingFactor:.08,enablePan:false,minDistance:200,maxDistance:2700,maxPolarAngle:PI*.62,rotateSpeed:.6,zoomSpeed:.7});
 const maps=X.materialMaps(),px=X.prints(art),lcd=X.lcdPainter();

 // ---------------------------------------------------------------- 寸法
 const B=WORLD.board,S=WORLD.stand,C=WORLD.chute,DECK=WORLD.deckY*K,FLOOR=C.floor*K;
 const HW=372,ZF=300,ZB=-452,TOP=1236,GROUND=-990,SHELF=478,cx0=C.x0*K,cx1=C.x1*K,cz0=C.z0*K;

 // ---------------------------------------------------------------- 素材
 const tx=(t,rx,ry)=>{const c=t.clone();c.repeat.set(rx,ry??rx);c.needsUpdate=true;return c};
 const powder=tx(maps.powder,2.2),v2=(a,b=a)=>new T.Vector2(a,b);
 const std=(color,roughness,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
 const phy=(color,roughness,o={})=>new T.MeshPhysicalMaterial({color,roughness,...o});
 const led=(hex,k)=>{const m=new T.MeshBasicMaterial();m.userData={base:new T.Color(hex),k};m.color.copy(m.userData.base).multiplyScalar(k);return m};
 const paper=(c,o={})=>std(0xffffff,.42,0,{map:X.canvasTex(c),transparent:true,...o});
 const mat={
  white:std(0xe6e9ec,.46,0,{normalMap:powder,normalScale:v2(.16)}),
  panel:std(0xb4bfca,.5,.1,{normalMap:powder,normalScale:v2(.16)}),
  body:std(0xeceef2,.4,0,{vertexColors:true,envMapIntensity:.62,normalMap:powder,normalScale:v2(.12)}),
  gloss:phy(0xf2f3f5,.3,{clearcoat:.8,clearcoatRoughness:.12}),
  head:phy(0xf4f5f7,.24,{clearcoat:1,clearcoatRoughness:.07}),
  grey:std(0xaab0b8,.55,0,{normalMap:powder,normalScale:v2(.2)}),
  wall:std(0xe6e9ec,.5,0,{vertexColors:true,normalMap:powder,normalScale:v2(.16)}),
  steel:std(0xd4d8dd,.26,1,{roughnessMap:tx(maps.streak,1,3),envMapIntensity:1.35}),
  chrome:std(0xd3d8df,.07,1),bar:std(0xd6dade,.15,1),ball:std(0xc9ced5,.16,1),
  brass:std(0xf0c263,.2,1,{envMapIntensity:1.45}),
  dark:std(0x15161b,.62),rubber:std(0x101114,.86),
  hole:new T.MeshBasicMaterial({color:0x15161a}),
  yellow:phy(0xffc90f,.3,{clearcoat:.7,clearcoatRoughness:.12}),
  chain:phy(0xffcb12,.34,{clearcoat:.5,clearcoatRoughness:.2}),
  pink:phy(0xf08fc0,.38,{clearcoat:.4,clearcoatRoughness:.3}),
  net:std(0xf1f3f4,.36,0),
  foam:std(0xf7f8f9,.92,0,{normalMap:tx(maps.powder,3),normalScale:v2(.8)}),
  tube:led(0xf3f8ff,6),strip:led(0xf6faff,3.4),
  ledA:led(0x33d6ff,4.2),ledB:led(0xff4f9e,4.2),
  board:new T.MeshBasicMaterial({map:X.canvasTex(cropBack())}),
  marquee:new T.MeshBasicMaterial({map:X.canvasTex(px.marquee)}),
  price:paper(px.price),limit:paper(px.limit),pop:paper(px.pop),outlet:paper(px.outlet),
  coin:std(0xffffff,.35,0,{map:X.canvasTex(px.coin)}),label:paper(px.label),tagL:paper(px.tagL),tagR:paper(px.tagR),
  acrylic:phy(0xf4fbff,.06,{transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.2}),
  acrylicEdge:phy(0xa9c9d2,.12,{transparent:true,opacity:.78,depthWrite:true,emissive:0xcfeef4,emissiveIntensity:.1}),
  glass:phy(0x000000,.03,{transparent:true,blending:T.AdditiveBlending,depthWrite:false,roughnessMap:tx(maps.smudge,1),envMapIntensity:.8,side:T.DoubleSide}),
  // 景品ケース（透明アクリル）：側面・天面・印刷面・よくすべる印刷板
  case:phy(0xf2f8fb,.08,{transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.15,clearcoat:1,clearcoatRoughness:.05}),
  caseTop:phy(0xdfe8ee,.34,{transparent:true,opacity:.3,depthWrite:true,roughnessMap:tx(maps.scratch,2.2),clearcoat:.55,clearcoatRoughness:.22,envMapIntensity:1}),
  casePrint:std(0xffffff,.9,0,{map:X.canvasTex(px.plate,{aniso:16}),transparent:true,depthWrite:false}),
  slick:phy(0xffffff,.12,{map:X.canvasTex(px.glossy,{aniso:16}),clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25})
 };
 mat.board.color.setScalar(.98);mat.marquee.color.setScalar(1.5);mat.glass.roughness=.28;
 mat.body.userData.shadeY=[-990,-120,.42];
 const rim=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float edgeK=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);outgoingLight+=vec3(.86,.95,.97)*edgeK*.35;diffuseColor.a=min(1.,diffuseColor.a+edgeK*.4);\n#include <opaque_fragment>')};return m};
 rim(mat.case);
 // 板には天井灯の映り込みだけを残し、平行光の白飛びを抑える（真上から見てもリングの影が読める）
 const calm=m=>{const before=m.onBeforeCompile;m.onBeforeCompile=(s,g)=>{before(s,g);s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=.06;\n#ifdef USE_CLEARCOAT\nclearcoatSpecularDirect*=.06;\n#endif')}};
 for(const m of [mat.case,mat.caseTop,mat.slick,mat.white,mat.foam])calm(m);
 // 背板は絵の上のほう（ロゴとくま）を横長に使う
 function cropBack(){return X.surface(1480,1060,(c,W,H)=>{const b=art.back;c.drawImage(b,0,0,b.width,b.height,0,0,W,H)})}

 // ---------------------------------------------------------------- 箱（景品・在庫）
 const P0=WORLD.prize,PW=P0.w*K,PH=P0.h*K,PD=P0.d*K,carton=M.cartonBox(PW,PH,PD),laminate=tx(maps.laminate,1),packs={};
 function packMats(name){
   return packs[name]||(packs[name]=X.boxPrint(art,name,PW,PH,PD,tier===TIERS.low?4.5:7).map((c,i)=>i===3?std(0xffffff,.8,0,{map:X.canvasTex(c)}):phy(0xffffff,.42,{map:X.canvasTex(c,{aniso:16}),clearcoat:.8,clearcoatRoughness:.1,clearcoatNormalMap:laminate,clearcoatNormalScale:v2(.085),specularIntensity:.5})))
 }

 // ---------------------------------------------------------------- 筐体（隣の台と共用する固定部分）
 // 穴あきの受け。z 方向に長い板に、2列の丸穴
 function railPlate(k,s,y,hgt,z0,z1){
   const len=z1-z0,zc=(z0+z1)/2;k.add(rbox(16,hgt,len,2.4),mat.white,s*(HW+4),y,zc);
   for(let z=z0+18;z<z1-10;z+=25)for(const dy of [-hgt*.26,hgt*.26])k.add(disc(4.6,16),mat.hole,s*(HW-4.3),y+dy,z,0,-s*PI/2,0,false)
 }
 function buildBay(k){
   for(const s of [-1,1]){
     k.add(M.shadedWall(590,302,.97,.72),mat.wall,s*(HW+9),209,-2,0,-s*PI/2,0);
     // 下部筐体
     k.add(rbox(14,1050,764,4),mat.body,s*(HW+13),-465,-76);k.add(rbox(3,420,360,1),mat.grey,s*(HW+20),-560,-76);
     for(let y=-740;y<-400;y+=22)k.add(rbox(2,6,280,.8),mat.dark,s*(HW+22),y,-76);
     for(const z of [210,-360])k.add(cyl(30,20,'x',22),mat.rubber,s*330,GROUND+26,z)
   }
   // 床と落とし口
   k.add(rbox(HW-cx1+8,12,590,2),mat.white,(HW+8+cx1)/2,DECK-6,2);k.add(rbox(cx1-cx0+22,12,cz0+293,2),mat.white,(cx0+cx1)/2-5,DECK-6,(cz0-293)/2);
   k.add(rbox(5,16,ZF-cz0-12,1.6),mat.gloss,cx1+1,DECK-1,(ZF+cz0)/2-4);k.add(rbox(cx1-cx0+8,16,5,1.6),mat.gloss,(cx0+cx1)/2,DECK-1,cz0-1);
   const deep=DECK-12-FLOOR,yc=(DECK-12+FLOOR)/2;
   k.add(M.shadedWall(cx1-cx0,deep,.8,.24),mat.wall,(cx0+cx1)/2,yc,cz0);
   k.add(M.shadedWall(ZF+20-cz0,deep,.8,.24),mat.wall,cx0,yc,(ZF+20+cz0)/2,0,PI/2,0);k.add(M.shadedWall(ZF+20-cz0,deep,.8,.24),mat.wall,cx1,yc,(ZF+20+cz0)/2,0,-PI/2,0);
   k.add(rbox(cx1-cx0,10,ZF+24-cz0,2),mat.rubber,(cx0+cx1)/2,FLOOR-5.4,(ZF+24+cz0)/2);for(let x=cx0+10;x<cx1-4;x+=9)k.add(rbox(3.4,1.2,ZF+14-cz0,.4),mat.dark,x,FLOOR-.7,(ZF+14+cz0)/2);
   // 穴のふちの光とアクリルの囲い
   k.add(rbox(3,3,ZF-cz0-24,1),mat.strip,cx1-3,DECK-10,(ZF+cz0)/2,0,0,0,false);k.add(rbox(cx1-cx0-8,3,3,1),mat.strip,(cx0+cx1)/2,DECK-10,cz0+3,0,0,0,false);
   // 奥の壁と棚
   k.add(rbox(HW*2+4,SHELF-DECK-14,8,2),mat.panel,0,(SHELF+DECK-14)/2,-291);for(const x of [-124,124])k.add(rbox(1.4,SHELF-DECK-40,1,.3),mat.grey,x,(SHELF+DECK)/2-20,-286.7);
   k.add(rbox(HW*2+4,14,168,2.5),mat.white,0,SHELF-7,-370);k.add(rbox(HW*2+4,40,4,1.6),mat.white,0,SHELF-24,-286);
   for(let x=-300;x<=300;x+=120)k.add(cyl(4.4,2,'z',18),mat.steel,x,SHELF-24,-283.4);
   k.add(rbox(HW*2-12,60,4,1.4),mat.acrylic,0,SHELF+30,-287,0,0,0,false);k.add(rbox(HW*2-12,2.2,4.4,.6),mat.acrylicEdge,0,SHELF+60,-287,0,0,0,false);
   k.add(plane(HW*2+16,(HW*2+16)*.716),mat.board,0,TOP-266,ZB+4,0,0,0,false);k.add(rbox(HW*2+16,936,6,2),mat.white,0,784,ZB-1);
   k.add(rbox(HW*2-6,5,6,1.5),mat.strip,0,TOP-14,ZB+12,0,0,0,false);
   // 正面パネル（取り出し口を開けて組む）
   const y0=FLOOR-8,y1=-240,zf=ZF+9;
   k.add(rbox(HW*2+28,DECK-y1+4,14,3),mat.body,0,(DECK+4+y1)/2,zf);
   k.add(rbox(HW+14+cx0,y1-y0,14,3),mat.body,(-HW-14+cx0)/2,(y0+y1)/2,zf);k.add(rbox(HW+14-cx1,y1-y0,14,3),mat.body,(HW+14+cx1)/2,(y0+y1)/2,zf);
   k.add(rbox(HW*2+28,y0-GROUND-20,14,3),mat.body,0,(y0+GROUND+20)/2,zf);
   for(const [x,y,ww,hh] of [[(cx0+cx1)/2,y1-3,cx1-cx0+18,9],[(cx0+cx1)/2,y0+3,cx1-cx0+18,9],[cx0-4,(y0+y1)/2,9,y1-y0],[cx1+4,(y0+y1)/2,9,y1-y0]])k.add(rbox(ww,hh,12,3),mat.chrome,x,y,zf+6);
   k.add(plane(cx1-cx0+10,37),mat.outlet,(cx0+cx1)/2,y1+29,zf+7.4,0,0,0,false);
   k.add(rbox(400,330,4,3),mat.body,150,-690,zf+7);for(const x of [-20,320]){k.add(cyl(11,6,'z',24),mat.chrome,x,-690,zf+11);k.add(rbox(2,9,1,.3),mat.hole,x,-690,zf+14.4)}
   k.add(rbox(720,34,700,4),mat.dark,0,GROUND+12,-76);
   // 前のふちと操作盤
   k.add(rbox(HW*2+28,16,26,4),mat.gloss,0,DECK+2,ZF+3);
   k.add(M.profile([[ZF+10,-26],[ZF+36,-30],[ZF+164,-82],[ZF+170,-96],[ZF+160,-130],[ZF+40,-180],[ZF+10,-182]],HW*2+24,4),mat.gloss,0,0,0);
   k.add(rbox(HW*2+24,3,3,1),mat.ledA,0,-110,ZF+171,0,0,0,false)
 }
 // 横から見るときに外せるよう、左右の柱は別の部品にしておく
 function buildSide(k,s){
   railPlate(k,s,408,104,-290,286);
   // 受けの柱と補強、奥の棚の側板
   for(const z of [-262,258]){k.add(rbox(20,300,34,3),mat.white,s*(HW+3),208,z);for(let y=92;y<340;y+=25)k.add(disc(4,14),mat.hole,s*(HW-7.3),y,z,0,-s*PI/2,0,false);for(const y of [372,446])k.add(cyl(5,3,'x',6),mat.steel,s*(HW-5),y,z)}
   k.add(rbox(14,404,156,3),mat.white,s*(HW+2),SHELF+178,-372);
   for(const z of [ZF-2,ZB+6]){
     k.add(rbox(26,TOP-DECK+20,26,5,2),mat.white,s*(HW+4),(TOP+DECK)/2+6,z);
     k.add(rbox(5,TOP-DECK-30,5,1.6),s<0?mat.ledA:mat.ledB,s*(HW-10),(TOP+DECK)/2,z+(z>0?-6:9),0,0,0,false);
     k.add(rbox(3,TOP-DECK-30,8,1),mat.gloss,s*(HW-8),(TOP+DECK)/2,z+(z>0?-13:16))
   }
   k.add(rbox(26,24,ZF-ZB,4),mat.white,s*(HW+4),TOP-12,(ZF+ZB)/2);
   k.add(rbox(26,24,560,2),mat.white,s*(HW-38),TOP-46,-6);k.add(cyl(5,560,'z',14),mat.chrome,s*(HW-38),TOP-62,-6)
 }
 function buildCrown(k){
   k.add(rbox(HW*2+28,24,24,4),mat.white,0,TOP-12,ZF-2);k.add(rbox(HW*2+28,24,24,4),mat.white,0,TOP-12,ZB+6);
   k.add(rbox(HW*2+36,150,48,7,2),mat.gloss,0,TOP+72,ZF-14);k.add(plane(HW*2-6,121),mat.marquee,0,TOP+72,ZF+11,0,0,0,false);
   for(const y of [TOP+2,TOP+142])k.add(rbox(HW*2+28,5,5,1.5),mat.ledB,0,y,ZF+9,0,0,0,false);
   for(const s of [-1,1]){k.add(rbox(20,150,740,5),mat.gloss,s*(HW+3),TOP+72,-78);k.add(rbox(3,5,720,1),s<0?mat.ledA:mat.ledB,s*(HW+14),TOP+6,-78,0,0,0,false)}
 }
 function buildRoof(k){
   k.add(rbox(HW*2+10,8,ZF-ZB,2),mat.white,0,TOP+8,(ZF+ZB)/2,0,0,0,false);
   for(const z of [218,40,-140,-330]){k.add(rbox(650,9,22,3),mat.tube,0,TOP-4,z,0,0,0,false);k.add(rbox(690,5,44,2),mat.gloss,0,TOP+2,z,0,0,0,false)}
 }
 const show=(parts,parent,cast=true)=>parts.map(p=>{const f=new T.Mesh(p.geo,p.mat);f.castShadow=cast&&p.cast;f.receiveShadow=!p.mat.isMeshBasicMaterial&&p.mat!==mat.body&&p.mat!==mat.gloss;parent.add(f);return f});
 const make=(fn,...a)=>{const k=new Kit();fn(k,...a);return k.geometries()};
 const fixed=new T.Group(),roof=new T.Group(),crown=new T.Group();sc.add(fixed,roof,crown);
 const bayParts=make(buildBay),crownParts=make(buildCrown),roofParts=make(buildRoof);
 show(bayParts,fixed);show(crownParts,crown,false);show(roofParts,roof,false);
 const frames=[-1,1].map(s=>{const q=new T.Group(),parts=make(buildSide,s);show(parts,q);sc.add(q);return {q,parts}}),sideParts=frames.flatMap(f=>f.parts);
 // この台だけの貼り紙・ガラス
 const front=new T.Group();sc.add(front);
 {const k=new Kit();k.add(plane(HW*2+4,TOP-DECK-24),mat.glass,0,(TOP+DECK)/2,ZF+4,0,0,0,false);
  k.add(plane(72,96),mat.price,-HW+66,1132,ZF+6,0,0,0,false);k.add(plane(96,96),mat.limit,-HW+72,1022,ZF+6,0,0,0,false);
  k.build(front).forEach(m=>{if(m.material===mat.glass)m.renderOrder=6});
  const q=new Kit();q.add(plane(176,112),mat.pop,262,SHELF+20,-281,-.06,0,.03,false);q.build(sc)}
 const panes=[-1,1].map(s=>{const g=new T.Mesh(plane(ZF-ZB,TOP-DECK-24),mat.glass);g.position.set(s*(HW+12),(TOP+DECK)/2,(ZF+ZB)/2);g.rotation.y=s*PI/2;g.renderOrder=6;sc.add(g);return g});

 // 奥の棚の在庫：手前の景品と同じ箱を積む。1つだけ立てかけてある
 const stock=[];for(let r=0;r<2;r++)for(let i=0;i<4;i++)stock.push([(i-1.5)*174+(r?3:0)+Math.sin(i*7+r*3)*2.4,SHELF+PH/2+r*(PH+.6)+.4,-370+Math.sin(i*5+r)*3,Math.sin(i*11+r*5)*.03,0]);
 for(const i of [0,1,3])stock.push([(i-1.5)*174-2,SHELF+PH*2.5+1.6,-372,Math.sin(i*3)*.05,0]);
 const stockM=stock.map(([x,y,z,ry,rx])=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,0)),new T.Vector3(1,1,1)));
 const shelf=new T.InstancedMesh(carton,packMats('standard'),stockM.length);stockM.forEach((m,i)=>shelf.setMatrixAt(i,m));{const dim=new T.Color(.64,.64,.67);for(let i=0;i<stockM.length;i++)shelf.setColorAt(i,dim)}shelf.castShadow=shelf.receiveShadow=true;sc.add(shelf);

 // ---------------------------------------------------------------- 操作盤
 const deck=new T.Group();deck.position.set(0,-52,ZF+100);deck.rotation.x=Math.atan2(52,128);sc.add(deck);
 {const k=new Kit();k.add(rbox(180,5,104,3),mat.dark,-150,1.5,0);k.add(rbox(310,3,104,3),mat.dark,140,1.5,0);k.add(rbox(92,5,70,3),mat.gloss,-304,1.5,0);
  for(const [x,z] of [[-234,-46],[-66,-46],[-234,46],[-66,46],[-8,-46],[288,-46],[-8,46],[288,46]])k.add(cyl(3,2,'y',12),mat.steel,x,3.6,z);k.build(deck)}
 const screen=new T.Mesh(plane(154,86),new T.MeshBasicMaterial({map:lcd.tex}));screen.material.color.setScalar(1.3);screen.rotation.x=-PI/2;screen.position.set(-150,4.3,0);deck.add(screen);
 const coinPlate=new T.Mesh(plane(84,62),mat.coin);coinPlate.rotation.x=-PI/2;coinPlate.position.set(-304,4.3,0);deck.add(coinPlate);
 const buttons=[[1,46,0xffc62e,px.arrowX],[2,140,0x2fd6b4,px.arrowZ],[3,234,0xff6f9f,px.arrowDown]].map(([id,x,hex,face])=>{
   const g=new T.Group();g.position.set(x,3,0);deck.add(g);const k=new Kit();k.add(cyl(40,9,'y',44,36),mat.chrome,0,3,0);k.add(cyl(34,9,'y',44),mat.rubber,0,4.6,0);k.build(g);
   const capMat=phy(hex,.22,{clearcoat:1,clearcoatRoughness:.05,emissive:hex,emissiveMap:X.canvasTex(face,{srgb:false}),emissiveIntensity:.1});
   const pts=[[0,14],[18,13.4],[25,11.4],[29,8],[30,3],[30,-8]].map(([a,b])=>v2(a,b)).reverse(),dome=new T.LatheGeometry(pts,44),p=dome.attributes.position,uv=dome.attributes.uv;
   for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/62+.5,-p.getZ(i)/62+.5);
   const top=new T.Mesh(dome,capMat);top.position.y=6;top.castShadow=true;g.add(top);const halo=new T.Mesh(ring(35.5,1.5,'y',44),led(hex,3));halo.position.y=8.4;g.add(halo);
   return {id,g,top,halo,mat:capMat,press:0}});
 // 取り出し口の透明なふた。景品が当たるとゆれる
 const flap=new T.Group();flap.position.set((cx0+cx1)/2,-246,ZF+12);sc.add(flap);
 {const fw=cx1-cx0-8,fh=-246-FLOOR-6,g=new T.Mesh(rbox(fw,fh,4,1.6),phy(0x8a929c,.08,{transparent:true,opacity:.34,depthWrite:false,envMapIntensity:1.1,clearcoat:1,clearcoatRoughness:.04}));g.position.y=-fh/2;flap.add(g);
  const p=new T.Mesh(plane(fw,fh),new T.MeshBasicMaterial({map:X.canvasTex(px.flap),transparent:true,depthWrite:false}));p.position.set(0,-fh/2,3);p.renderOrder=2;flap.add(p);const r=new T.Mesh(cyl(4,fw+4,'x',14),mat.steel);flap.add(r)}
 const trayLight=new T.PointLight(0xfff0d8,0,460,1.6);trayLight.position.set((cx0+cx1)/2,-262,170);sc.add(trayLight);

 // ---------------------------------------------------------------- 景品をのせる網と、黄色い鎖
 const HINGE=[(S.cx+S.hx)*K,S.top*K,S.cz*K],LX=(S.cx-S.hx)*K,NZ=S.hz*K,SPAN=2*S.hx*K;
 {const k=new Kit(),[hx,hy,hz]=HINGE;
  k.add(cyl(7,540,'z',20),mat.bar,hx+2,hy-5,-2);
  for(const z of [-262,258]){k.add(rbox(20,176,4,1.4),mat.white,hx+2,DECK+86,z+(z>0?9:-9));k.add(rbox(40,5,34,1.6),mat.white,hx+2,DECK+2.5,z);for(let y=DECK+26;y<DECK+165;y+=25)k.add(disc(4,14),mat.hole,hx+2,y,z+(z>0?6.7:-6.7),0,z>0?PI:0,0,false);k.add(rbox(26,24,22,4,2),mat.gloss,hx+2,hy-5,z);k.add(cyl(3.6,3,'x',6),mat.steel,hx-12,hy-5,z)}
  k.build(sc)}
 const net=new T.Group();net.position.set(...HINGE);sc.add(net);
 {const k=new Kit(),r=1.55;for(let i=1;i<15;i++)k.add(cyl(r,2*NZ,'z',8),mat.net,-SPAN*i/15,0,0);for(let i=1;i<10;i++)k.add(cyl(r,SPAN,'x',8),mat.net,-SPAN/2,-2.6,-NZ+2*NZ*i/10);
  for(const z of [-NZ,NZ])k.add(cyl(2.7,SPAN+4,'x',12),mat.net,-SPAN/2,-2,z);for(const x of [0,-SPAN])k.add(cyl(2.7,2*NZ+5,'z',12),mat.net,x,-2,0);
  // 棒に巻いた結束バンド
  for(const z of [-62,0,62])k.add(ring(9.4,1.5,'z',22),mat.yellow,2,-5,z);k.build(net)}
 // 前後の吊り金具（ケースの棒から下がり、網の左端を留める）
 const locks=[1,-1].map(s=>{const g=new T.Group();sc.add(g);const pin=new T.Group();sc.add(pin);
   const k=new Kit();k.add(cyl(3.1,26,'y',16),mat.yellow,0,1,0);k.add(cyl(5.4,5,'y',18),mat.yellow,0,14,0);k.add(ring(4.4,1.2,'z',18),mat.steel,0,20.5,0);k.build(pin);return {s,g,pin,z:HINGE[2]+s*(NZ+7)}});
 const LINKS=11,PITCH=17.6;
 function plasticLink(){const c=[];const R=5.6,d=PITCH/2+2.1-R;for(let i=0;i<=28;i++){const a=i/28*PI*2;c.push(new T.Vector3(Math.cos(a)*R,Math.sin(a)*R+(Math.sin(a)>=0?d:-d),0))}return new T.TubeGeometry(new T.CatmullRomCurve3(c.slice(0,-1),true,'catmullrom',.35),40,2.05,8,true)}
 const yellowChain=new T.InstancedMesh(plasticLink(),mat.chain,LINKS*2);yellowChain.castShadow=yellowChain.receiveShadow=true;yellowChain.frustumCulled=false;sc.add(yellowChain);
 const rope={p:[],q:[],ready:false};

 // ---------------------------------------------------------------- 景品ケース（板）。傾き・フックは台ごとに作り直す
 const lift=new T.Group();sc.add(lift);const caseG=new T.Group();caseG.matrixAutoUpdate=false;lift.add(caseG);
 const TH=B.thick*K,bw=B.hx*2*K,bd=B.hz*2*K;
 {const k=new Kit(),hw=bw/2,hd=bd/2,ht=TH/2;
  k.add(rbox(bw-4,2.6,bd-4,.8),mat.case,0,-ht+1.3,0,0,0,0,false);
  for(const s of [-1,1]){k.add(rbox(bw,TH-5,3,1),mat.case,0,-1,s*(hd-1.5),0,0,0,false);k.add(rbox(3,TH-5,bd-6,1),mat.case,s*(hw-1.5),-1,0,0,0,0,false)}
  for(const x of [-hw/3,hw/3])k.add(rbox(2,TH-8,bd-8,.6),mat.case,x,-1,0,0,0,0,false);
  // 光る縁
  for(const s of [-1,1])for(const y of [ht-1,-ht+1.2]){k.add(rbox(bw,1.6,1.8,.5),mat.acrylicEdge,0,y,s*(hd-.8));k.add(rbox(1.8,1.6,bd,.5),mat.acrylicEdge,s*(hw-.8),y,0)}
  for(const a of [-1,1])for(const b of [-1,1])k.add(rbox(2.2,TH-3,2.2,.7),mat.acrylicEdge,a*(hw-1),0,b*(hd-1));
  // 中の白い緩衝材
  for(const [x,z,ww,dd] of [[-hw+52,-hd+34,84,46],[hw-52,-hd+34,84,46],[-hw+44,hd-32,70,42],[hw-44,hd-32,70,42]])k.add(rbox(ww,17,dd,6,2),mat.foam,x,-ht+11.5,z);
  // 留め具とねじ
  for(const x of [-150,150]){k.add(rbox(34,20,4.4,1.6),mat.case,x,2,hd+2.2,0,0,0,false);k.add(rbox(34,1.8,5.4,.6),mat.acrylicEdge,x,11,hd+2.4);k.add(rbox(22,1.6,5,.5),mat.acrylicEdge,x,-6,hd+2.4)}
  for(const a of [-1,1])for(const b of [-1,1]){k.add(cyl(4.6,2.2,'y',20),mat.steel,a*(hw-14),ht+.7,b*(hd-14));k.add(rbox(6,.5,1.2,.2),mat.hole,a*(hw-14),ht+1.9,b*(hd-14),0,a*b*.7,0,false)}
  k.add(plane(212,24),mat.label,0,-2,hd+.4,0,0,0,false);k.add(plane(44,20),mat.tagL,-hw+36,ht+.35,hd-15,-PI/2,0,0,false);k.add(plane(44,20),mat.tagR,hw-36,ht+.35,hd-15,-PI/2,0,0,false);
  k.build(caseG).forEach(m=>{m.renderOrder=m.material===mat.case?1:m.material===mat.acrylicEdge?2:3})}
 const lid=new T.Mesh(rbox(bw-1,4,bd-1,1),mat.caseTop);lid.position.y=TH/2-2;lid.receiveShadow=true;lid.renderOrder=2.5;caseG.add(lid);
 const lidPrint=new T.Mesh(plane(bw-8,bd-8),mat.casePrint);lidPrint.rotation.x=-PI/2;lidPrint.position.y=TH/2+.12;lidPrint.receiveShadow=true;lidPrint.renderOrder=3;caseG.add(lidPrint);
 const shade=new T.Mesh(plane(bw-3,bd-3),new T.ShadowMaterial({color:0x18222e,opacity:.6,depthWrite:false}));shade.rotation.x=-PI/2;shade.position.y=TH/2+.2;shade.receiveShadow=true;shade.renderOrder=4;caseG.add(shade);
 const sheet=new T.Mesh(plane(bw-3,bd-3),mat.slick);sheet.rotation.x=-PI/2;sheet.position.y=TH/2+.08;sheet.receiveShadow=sheet.castShadow=true;caseG.add(sheet);
 const rack=new T.Group();sc.add(rack);let dyn=null;
 const V=a=>new T.Vector3(a[0]*K,a[1]*K,a[2]*K),up=new T.Vector3(0,1,0);
 const mat3=(R,p)=>new T.Matrix4().set(R[0],R[1],R[2],p[0]*K,R[3],R[4],R[5],p[1]*K,R[6],R[7],R[8],p[2]*K,0,0,0,1);
 const drop=g=>{g.traverse(o=>{if(o.isMesh&&o.userData.own)o.geometry.dispose()});g.clear()};
 const own=l=>l.forEach(m=>{m.userData.own=true});

 // ---------------------------------------------------------------- クレーン
 const crane=new T.Group(),mast=new T.Group();sc.add(crane);crane.add(mast);
 {// 白い円盤型の本体
  const prof=[[0,3],[30,2.6],[58,2.4],[76,4],[86,9],[91,17],[92.5,25],[91,33],[85,42],[74,49.5],[60,54.5],[44,57.5],[30,59],[26,60.5],[26,68],[0,68]].map(([a,b])=>v2(a,b));
  const fine=new T.SplineCurve(prof.slice(1,13)).getPoints(64),shape=[v2(0,2.6),...fine,v2(26,60.5),v2(26,68),v2(0,68)];
  const g=new T.Mesh(new T.LatheGeometry(shape,96),mat.head);g.castShadow=g.receiveShadow=true;crane.add(g);
  const k=new Kit();k.add(ring(91.6,.7,'y',96),mat.grey,0,21,0);k.add(cyl(70,1.4,'y',64),mat.gloss,0,2.2,0);k.add(ring(62,1.8,'y',72),mat.ledA,0,2.2,0,0,0,0,false);
  for(let i=0;i<6;i++){const a=i*PI/3+.3;k.add(cyl(3.4,2.4,'y',6),mat.steel,Math.cos(a)*50,1.6,Math.sin(a)*50)}
  k.add(cyl(11,8,'y',30),mat.steel,0,1,0);k.add(cyl(6,6,'y',24),mat.chrome,0,-2,0);
  // 支柱の受け
  k.add(cyl(33,7,'y',44),mat.gloss,0,71,0);k.add(rbox(76,12,20,5,2),mat.gloss,0,77,0);k.add(rbox(20,12,76,5,2),mat.gloss,0,77,0);
  for(const [x,z] of [[30,0],[-30,0],[0,30],[0,-30]]){k.add(cyl(7,9,'y',18),mat.gloss,x,87,z);k.add(cyl(4,3,'y',6),mat.steel,x,92.5,z)}
  k.add(cyl(23,20,'y',36),mat.gloss,0,90,0);k.build(crane)}
 const tubes=[[14.5,mat.chrome],[18.5,mat.gloss],[23,mat.gloss]].map(([r,m])=>{const f=new T.Mesh(cyl(r,1,'y',30),m);f.castShadow=true;f.receiveShadow=true;mast.add(f);return f});
 const collars=[18.8,23.4].map(r=>{const f=new T.Mesh(cyl(r+2.2,9,'y',30),mat.dark);mast.add(f);return f});
 const lead=new T.Mesh(M.coil(15,8,2.3,230),std(0x191a1e,.48));lead.castShadow=true;mast.add(lead);
 const gantry=new T.Group(),trolley=new T.Group();sc.add(gantry,trolley);
 {const k=new Kit();k.add(rbox(620,30,40,3),mat.white,0,TOP-46,0);k.add(cyl(5,620,'x',14),mat.chrome,0,TOP-58,26);k.add(cyl(5,620,'x',14),mat.chrome,0,TOP-58,-26);
  for(const s of [-1,1]){k.add(rbox(34,40,74,5),mat.gloss,s*(HW-46),TOP-46,0)}for(let i=0;i<24;i++)k.add(rbox(17,12,18,2.4),mat.dark,-280+i*18,TOP-24,-24);k.build(gantry);
  const q=new Kit();q.add(rbox(112,34,92,7,2),mat.gloss,0,TOP-62,0);q.add(rbox(80,16,60,4),mat.dark,0,TOP-82,0);q.add(cyl(28,16,'y',36),mat.gloss,0,TOP-92,0);for(const x of [-40,40])for(const z of [-26,26])q.add(cyl(8,13,'x',18),mat.chrome,x,TOP-52,z);q.build(trolley)}
 const swivel=new T.Mesh(cyl(3.4,1,'y',14,2.4),mat.chrome);swivel.castShadow=true;sc.add(swivel);
 // 玉鎖：粒と、粒をつなぐ細い芯
 const MAXB=96,balls=new T.InstancedMesh(new T.SphereGeometry(1.78,14,10),mat.ball,MAXB),cores=new T.InstancedMesh(cyl(.62,1,'y',6),mat.steel,MAXB);
 for(const m of [balls,cores]){m.castShadow=true;m.frustumCulled=false;sc.add(m)}
 const loops=[0,1].map(()=>{const m=new T.Mesh(new T.BufferGeometry(),mat.chrome);m.castShadow=true;sc.add(m);return m}),clasp=new T.Mesh(cyl(2.5,8,'y',16),mat.chrome);clasp.castShadow=true;sc.add(clasp);
 const hoop=new T.Mesh(new T.BufferGeometry(),mat.chrome);hoop.castShadow=true;sc.add(hoop);
 const prize=new T.Mesh(carton,packMats('standard'));prize.castShadow=prize.receiveShadow=true;sc.add(prize);
 const TRAIL=260,trailGeo=new T.BufferGeometry();trailGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(TRAIL*3),3));
 const trail=new T.Line(trailGeo,new T.LineBasicMaterial({color:new T.Color(0xff3d7f).multiplyScalar(1.6),transparent:true,opacity:.9}));trail.frustumCulled=false;trail.visible=false;sc.add(trail);let trailPts=[];

 function build(m){
   machine=m;const P=m.P;drop(rack);if(dyn)drop(dyn.hooks);
   caseG.matrix.copy(mat3(P.boardBox.R,P.boardBox.c));caseG.matrixWorldNeedsUpdate=true;
   const slick=!!m.setup.slippery;sheet.visible=slick;shade.visible=!slick;lid.visible=lidPrint.visible=!slick;
   // ケースを載せる棒と、受けの金具
   const k=new Kit(),R=new T.Matrix4().extractRotation(caseG.matrix),e=new T.Euler().setFromRotationMatrix(R);
   P.bars.forEach((b,i)=>{const a=V(b.a),c=V(b.b),mid=a.clone().add(c).multiplyScalar(.5);k.push(mid.x,mid.y,mid.z,e.x,e.y,e.z);
     k.add(cyl(b.r*K,a.distanceTo(c),'x',26),mat.bar);
     for(const s of [-1,1]){k.add(cyl(11,30,'x',26),mat.grey,s*(HW-26),0,0);k.add(cyl(11.4,2,'x',26),mat.steel,s*(HW-41),0,0);k.add(cyl(3.6,5,'y',6),mat.steel,s*(HW-26),12,0);
       // ケースの横ずれを止める樹脂の輪
       k.add(cyl(11.6,13,'x',26),mat.pink,s*(bw/2+9),0,0);k.add(rbox(7,14,7,2),mat.pink,s*(bw/2+9),11,0)}
     k.pop();for(const s of [-1,1]){const p=s<0?a:c;k.add(rbox(12,34,34,4),mat.gloss,s*(HW-9),p.y,p.z);k.add(cyl(6,4,'x',6),mat.steel,s*(HW-16),p.y+12,p.z+(i?11:-11))}});
   // 網を吊る金具：前後の棒から下がる
   locks.forEach(l=>{const b=P.bars[l.s>0?1:0],t=(LX/K-b.a[0])/(b.b[0]-b.a[0]),y=(b.a[1]+(b.b[1]-b.a[1])*t)*K,z=(b.a[2]+(b.b[2]-b.a[2])*t)*K,zo=z+l.s*12.5,low=HINGE[1]-20,hgt=y-low;
     k.add(rbox(20,hgt+16,3,1),mat.white,LX-4,low+hgt/2+8,zo);for(let u=low+18;u<y-16;u+=22)k.add(disc(3.4,14),mat.hole,LX-4,u,zo+1.7,0,0,0,false),k.add(disc(3.4,14),mat.hole,LX-4,u,zo-1.7,0,PI,0,false);
     k.add(cyl(11.5,16,'x',24),mat.gloss,LX-4,y,z);k.add(rbox(16,9,16,2),mat.gloss,LX-4,y,z+l.s*8);
     k.add(rbox(20,7,Math.abs(zo-l.z)+10,2),mat.white,LX-4,HINGE[1]-9,(zo+l.z)/2);k.add(rbox(15,9,13,2.5),mat.white,LX-1,HINGE[1]-4,l.z)});
   own(k.build(rack));
   // フック
   const hooks=new T.Group();lift.add(hooks);
   const wires=P.hooks.map(hk=>{
     const pts=[V(hk.wire[0][0]),...hk.wire.map(q=>V(q[1]))],G=new T.Group(),gate=new T.Group(),pivot=V(hk.pivot),axis=new T.Vector3(hk.R[2],hk.R[5],hk.R[8]);
     hooks.add(G);G.add(gate);gate.position.copy(pivot);const rw=hk.rw*K;
     const tube=(parent,path)=>{const c=new T.CatmullRomCurve3(path,false,'centripetal'),f=new T.Mesh(new T.TubeGeometry(c,Math.max(30,path.length*8),rw,16,false),mat.brass);f.castShadow=f.receiveShadow=true;parent.add(f);own([f])};
     tube(G,pts.slice(0,hk.hinge+1));tube(gate,pts.slice(hk.hinge).map(q=>q.clone().sub(pivot)));
     const j=new Kit();j.add(cyl(rw*1.22,6.2,'z',18),mat.steel);const joint=j.build(G);own(joint);joint.forEach(f=>{f.position.copy(pivot);f.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),axis)});
     const tip=new T.Mesh(new T.SphereGeometry(rw*1.16,18,14),mat.brass);tip.position.copy(pts.at(-1)).sub(pivot);tip.castShadow=true;gate.add(tip);own([tip]);
     // 黄色い台座とナット
     const base=new T.Group();base.matrixAutoUpdate=false;base.matrix.copy(mat3(hk.R,hk.origin));hooks.add(base);
     const s=new T.Shape();s.moveTo(-16.6,.6);s.lineTo(16.6,.6);s.lineTo(11.4,13.6);s.lineTo(-11.4,13.6);s.closePath();const bg=new T.ExtrudeGeometry(s,{depth:20.4,bevelEnabled:true,bevelSize:1.5,bevelThickness:1.5,bevelSegments:4});bg.translate(0,0,-10.2);
     const f=new T.Mesh(bg,mat.yellow);f.castShadow=f.receiveShadow=true;base.add(f);own([f]);
     const q=new Kit();q.add(cyl(7,1.4,'y',26),mat.steel,0,15.7,0);q.add(cyl(5.6,4.6,'y',6),mat.steel,0,18.6,0);for(let y=21.6;y<26.4;y+=1.1)q.add(ring(rw+.05,.32,'y',18),mat.brass,0,y,0);
     for(const x of [-1,1]){q.add(cyl(2.8,1.6,'z',18),mat.steel,x*7.5,7,12);q.add(rbox(3.6,.7,.5,.2),mat.hole,x*7.5,7,12.9,0,0,.6,false)}own(q.build(base));
     return {G,gate,axis}});
   dyn={hooks,wires};
   // 輪・玉鎖の先の小さな輪
   hoop.geometry.dispose();hoop.geometry=new T.TorusGeometry(P.Rc*K,P.rt*K,22,120);
   const small=P.rt*K+2.4;loops.forEach((l,i)=>{l.geometry.dispose();l.geometry=new T.TorusGeometry(i?3.1:small,i?.8:1,10,32)});
   prize.material=packMats(m.setup.package);shelf.material=prize.material;
   rope.ready=false;trailPts=[];trailGeo.setDrawRange(0,0);buttons[2].g.visible=!!m.setup.descentButton;swingV=swing=0;sync(0)
 }

 // ---------------------------------------------------------------- 物理の状態を写す
 const a3=new T.Vector3(),b3=new T.Vector3(),c3=new T.Vector3(),q4=new T.Quaternion(),q5=new T.Quaternion(),m4=new T.Matrix4(),one=new T.Vector3(1,1,1),sc3=new T.Vector3();
 let swing=0,swingV=0;
 function between(im,i,a,b,roll,sy){a3.copy(b).sub(a);const l=a3.length()||1e-6;a3.multiplyScalar(1/l);q4.setFromUnitVectors(up,a3);if(roll)q4.multiply(q5.setFromAxisAngle(up,roll));im.setMatrixAt(i,m4.compose(b3.copy(a).add(b).multiplyScalar(.5),q4,sc3.set(1,sy?l:1,1)))}
 function beadChain(path,end){
   // 物理の点列をなめらかにつなぎ、等間隔に粒を置く
   const c=new T.CatmullRomCurve3(path,false,'centripetal'),pts=c.getPoints(path.length*5);pts.push(end);let n=0,left=0;const step=4.75,at=[];
   for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=a.distanceTo(b);while(left<=l&&n<MAXB){at.push(a.clone().lerp(b,l?left/l:0));left+=step;n++}left-=l}
   at.forEach((p,i)=>{balls.setMatrixAt(i,m4.compose(p,q4.identity(),one));if(i)between(cores,i-1,at[i-1],p,0,true)});
   balls.count=n;cores.count=Math.max(0,n-1);balls.instanceMatrix.needsUpdate=cores.instanceMatrix.needsUpdate=true
 }
 // 黄色い鎖：両端を板とピンに留めた、たるむ鎖
 function ropeStep(dt,top,pin,free){
   const p=rope.p,q=rope.q,n=LINKS+1;
   if(!rope.ready){for(let i=0;i<n;i++){const t=i/LINKS;p[i]=top.clone().lerp(pin,t).add(new T.Vector3(Math.sin(t*PI)*10,-Math.sin(t*PI)*4,0));q[i]=p[i].clone()}rope.ready=true;dt=.6}
   const steps=Math.min(90,Math.max(1,Math.round(dt*240))),hh=1/240;
   for(let s=0;s<steps;s++){
     for(let i=1;i<n;i++){if(i===n-1&&!free)continue;c3.copy(p[i]).sub(q[i]).multiplyScalar(.985);q[i].copy(p[i]);p[i].add(c3);p[i].y-=9810*hh*hh}
     for(let r=0;r<10;r++){p[0].copy(top);if(!free)p[n-1].copy(pin);for(let i=1;i<n;i++){const a=p[i-1],b=p[i];c3.copy(b).sub(a);const l=c3.length()||1e-6;if(l<=PITCH&&!(i===1&&l<PITCH*.98))continue;c3.multiplyScalar((l-PITCH)/l*.5);if(i===1)b.addScaledVector(c3,-2);else if(i===n-1&&!free)a.addScaledVector(c3,2);else{a.add(c3);b.sub(c3)}}}
     for(let i=1;i<n;i++)if(i<n-1||free)p[i].y=Math.max(p[i].y,HINGE[1]+3)
   }
 }
 function sync(dt){
   const P=machine.P,x=machine.x,np=machine.np,hx=(machine.head[0]+machine.drift[0])*K,hy=machine.head[1]*K,hz=(machine.head[2]+machine.drift[1])*K,gx=machine.head[0]*K,gz=machine.head[2]*K;
   crane.position.set(hx,hy,hz);gantry.position.z=gz;trolley.position.set(gx,0,gz);
   const reach=TOP-100-hy;mast.rotation.z=(hx-gx)/reach;mast.rotation.x=-(hz-gz)/reach;
   const L=reach-96,s3=Math.min(L,Math.max(70,L*.42)),s2=Math.min(L,Math.max(110,L*.72));
   [L,s2,s3].forEach((l,i)=>{tubes[i].scale.y=l;tubes[i].position.y=96+L-l/2});collars.forEach((c,i)=>{c.position.y=96+L-[s2,s3][i]+4});
   lead.position.set(-31,84,-8);lead.scale.y=(L+18)/230;
   // 根元の振り子
   const root=V(x[0]);swivel.visible=P.rootLen>0;if(swivel.visible){a3.set(hx,hy,hz);c3.copy(root).sub(a3);swivel.scale.y=c3.length();swivel.position.copy(a3).addScaledVector(c3,.5);swivel.quaternion.setFromUnitVectors(up,c3.normalize())}
   // リングと、リングを通る小さな輪
   const r=machine.ring,rc=V(r.c),e=V(x[np-1]);hoop.position.copy(rc);hoop.quaternion.set(...r.q);
   const n=new T.Vector3(0,0,1).applyQuaternion(hoop.quaternion),rad=e.clone().sub(rc);rad.addScaledVector(n,-rad.dot(n));if(rad.lengthSq()<1e-6)rad.set(0,1,0);rad.normalize();
   const tube=rc.clone().addScaledVector(rad,P.Rc*K),pull=V(x[np-2]).sub(tube).normalize(),tan=new T.Vector3().crossVectors(n,rad).normalize();
   pull.addScaledVector(tan,-pull.dot(tan));if(pull.lengthSq()<1e-5)pull.copy(rad);pull.normalize();
   const sr=P.rt*K+2.4,c0=tube.clone().addScaledVector(pull,sr-1-P.rt*K),side=new T.Vector3().crossVectors(pull,tan);
   loops[0].position.copy(c0);loops[0].quaternion.setFromRotationMatrix(m4.makeBasis(side,pull,tan));
   const c1=c0.clone().addScaledVector(pull,sr+2.4);loops[1].position.copy(c1);loops[1].quaternion.setFromRotationMatrix(m4.makeBasis(tan,pull,side.clone().negate()));
   const c2=c1.clone().addScaledVector(pull,6.6);clasp.position.copy(c2);clasp.quaternion.setFromUnitVectors(up,pull);
   const path=[];for(let i=0;i<np-2;i++)path.push(V(x[i]));const end=c2.clone().addScaledVector(pull,4);if(path.at(-1).distanceTo(end)<5)path.pop();beadChain([...path,end],end);
   // 板とフック
   const b=machine.board.b*K;lift.position.set(P.U[0]*b,P.U[1]*b,P.U[2]*b);
   P.hooks.forEach((hk,i)=>{const {G,gate,axis}=dyn.wires[i];G.position.set(hk.flex[0]*K,hk.flex[1]*K,hk.flex[2]*K);gate.quaternion.setFromAxisAngle(axis,hk.angle)});
   // 景品・網・ピン・黄色い鎖
   const d=machine.delivery;prize.position.set(d.x*K,d.y*K,d.z*K);prize.rotation.z=d.angle;net.rotation.z=d.gate;
   const U=machine.P.boardR,l=locks[0],atX=(LX+14)/K-B.cx,top=new T.Vector3(LX+14,P.boardBox.c[1]*K+U[3]*atX*K-TH/2-3+b,l.z-3),pin=new T.Vector3(LX,HINGE[1]+20+15*d.pull,l.z);
   ropeStep(dt,top,pin,d.open);if(d.open)pin.copy(rope.p[LINKS]);
   locks.forEach((q,j)=>{q.pin.position.set(pin.x,pin.y-20,j?2*HINGE[2]-pin.z:pin.z)});
   for(let j=0;j<2;j++)for(let i=0;i<LINKS;i++){const f=v=>j?v.clone().setZ(2*HINGE[2]-v.z):v;between(yellowChain,j*LINKS+i,f(rope.p[i]),f(rope.p[i+1]),i%2?PI/2:0)}yellowChain.instanceMatrix.needsUpdate=true;
   // 取り出し口のふた
   swingV+=(-swing*120-swingV*5)*dt;swing=clamp(swing+swingV*dt,0,.6);flap.rotation.x=-swing;
   if(trail.visible&&dt>0){trailPts.push(rc.x,rc.y,rc.z);if(trailPts.length>TRAIL*3)trailPts.splice(0,trailPts.length-TRAIL*3);trailGeo.attributes.position.array.set(trailPts);trailGeo.attributes.position.needsUpdate=true;trailGeo.setDrawRange(0,trailPts.length/3)}
 }
 function event(e){if(e.type==='landed')swingV=5.2;else if(e.type==='impact'&&e.surface==='tray')swingV=Math.max(swingV,e.speed*1.6)}

 // ---------------------------------------------------------------- 店内
 const room=new T.Group(),far=new T.Group();sc.add(room,far);const near=[new T.Group(),new T.Group()];sc.add(...near);
 const floorM=new T.Mesh(plane(12000,12000),std(0xffffff,.34,0,{map:X.canvasTex(px.floor,{repeat:[13,13],aniso:16}),envMapIntensity:.5}));floorM.rotation.x=-PI/2;floorM.position.y=GROUND-10;sc.add(floorM);
 // 奥の台を並べない「軽い」では、壁を暗くしてリングを見やすくする
 const wm=new T.MeshBasicMaterial({map:X.canvasTex(px.wall,{repeat:[2,1]})}),wallTone=()=>wm.color.setScalar(tier.room?1:.24);
 {
  for(const [x,z,r] of [[0,-4200,0],[0,4200,PI],[-4800,0,PI/2],[4800,0,-PI/2]]){const f=new T.Mesh(plane(12000,3200),wm);f.position.set(x,GROUND+1600,z);f.rotation.y=r;room.add(f)}
  const f=new T.Mesh(plane(12000,12000),std(0xb9b6b0,.95,0,{envMapIntensity:.35}));f.rotation.x=PI/2;f.position.y=2150;room.add(f);
  const lamps=new T.InstancedMesh(rbox(1180,14,150,4),led(0xfff6e6,4),24);let i=0;for(let x=-3750;x<=3750;x+=1500)for(let z=-3300;z<=3300;z+=2200)lamps.setMatrixAt(i++,m4.makeTranslation(x,2138,z));room.add(lamps);
  px.signs.forEach((c,k)=>{const s=new T.MeshBasicMaterial({map:X.canvasTex(c)});s.color.setScalar(1.3);for(const d of [1,-1]){const q=new T.Mesh(plane(1900,410),s);q.position.set((k-1)*2350*d,1640,-4150*d);if(d<0)q.rotation.y=PI;room.add(q)}})}
 const PIT=HW*2+42,names=['light','standard','heavy'],all=[...bayParts,...sideParts,...crownParts,...roofParts];
 const spots=[];for(let x=-3;x<=3;x++){spots.push([x*PIT,-2150,0]);spots.push([x*PIT,2900,PI])}for(const z of [-1000,-215,680,1465]){spots.push([-2850,z,PI/2]);spots.push([2850,z,-PI/2])}
 let crowded=false;
 function crowd(){
   crowded=true;const at=spots.map(([x,z,r])=>new T.Matrix4().makeRotationY(r).setPosition(x,0,z));
   for(const {geo,mat:m} of all){if(m.transparent)continue;const q=new T.InstancedMesh(geo,m,at.length);at.forEach((a,i)=>q.setMatrixAt(i,a));q.frustumCulled=false;far.add(q)}
   names.forEach((n,k)=>{const mine=at.filter((_,i)=>i%3===k),q=new T.InstancedMesh(carton,packMats(n),mine.length*stockM.length),t=new T.Matrix4();let i=0;for(const a of mine)for(const s of stockM)q.setMatrixAt(i++,t.multiplyMatrices(a,s));q.frustumCulled=false;far.add(q)})
 }
 near.forEach((g,i)=>{const s=i?1:-1;g.position.x=s*PIT;for(const p of all){const f=new T.Mesh(p.geo,p.mat);f.userData.crown=crownParts.includes(p)||roofParts.includes(p);g.add(f)}
   const n=names[i*2],q=new T.InstancedMesh(carton,packMats(n),stockM.length+1);stockM.forEach((m,j)=>q.setMatrixAt(j,m));q.setMatrixAt(stockM.length,m4.makeRotationY(.16*s).setPosition(50,HINGE[1]+PH/2,HINGE[2]));g.add(q);
   for(const f of net.children)g.add(new T.Mesh(f.geometry,f.material).translateX(HINGE[0]).translateY(HINGE[1]).translateZ(HINGE[2]));
   for(const f of caseG.children){if(f===sheet||f===shade)continue;const c=new T.Mesh(f.geometry,f.material);c.position.set(0,B.top*K-TH/2,B.cz*K).add(f.position);c.quaternion.copy(f.quaternion);c.renderOrder=f.renderOrder;g.add(c)}
   for(const z of [-117,117]){const r=new T.Mesh(cyl(8,HW*2,'x',18),mat.bar);r.position.set(0,B.top*K-TH-8,B.cz*K+z);g.add(r)}});
 far.visible=tier.room;wallTone();if(tier.room)crowd();

 // ---------------------------------------------------------------- 照明
 const sun=new T.DirectionalLight(0xfffdf9,1.35);sun.position.set(-26,1500,34);sun.target.position.set(0,0,-20);sc.add(sun,sun.target);
 sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-430,right:430,top:430,bottom:-430,near:250,far:2100});sun.shadow.mapSize.set(tier.shadow,tier.shadow);sun.shadow.bias=-.0006;sun.shadow.normalBias=1.1;sun.shadow.radius=.045;
 const fill=new T.DirectionalLight(0xeaf0ff,.5);fill.position.set(200,300,900);sc.add(fill);
 const pm=new T.PMREMGenerator(rend);
 // 筐体内と店内をその場で撮影し、金属やアクリルの映り込みに使う（2回撮って1バウンスぶん足す）
 function bake(){
   const hide=[crane,gantry,trolley,balls,cores,...loops,clasp,hoop,swivel,prize,lift,yellowChain,...panes,front],was=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);for(const m of [mat.ledA,mat.ledB])m.color.multiplyScalar(.3);if(!tier.room)wm.color.setRGB(.62,.7,1);
   const shoot=(x,y,z,n)=>{const rt=new T.WebGLCubeRenderTarget(n,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),c=new T.CubeCamera(8,9000,rt);c.position.set(x,y,z);c.update(rend,sc);const e=pm.fromCubemap(rt.texture);rt.dispose();return e.texture};
   sc.environment=null;const a=shoot(0,640,40,256);sc.environment=a;const b=shoot(0,640,40,256);sc.environment=b;a.dispose();
   mat.glass.envMap=shoot(0,560,950,256);mat.glass.needsUpdate=true;hide.forEach((o,i)=>o.visible=was[i]);wallTone()
 }

 // 本体の大きな影は落とさない（リングと鎖の影が板の上で読めるように）
 for(const g of [crane,gantry,trolley])g.traverse(o=>{o.castShadow=false});

 // ---------------------------------------------------------------- 見る位置（H・W＝目標の位置で写したい高さと幅 mm）
 const nearestHook=x=>machine.P.hooks.reduce((a,b)=>Math.abs(a.origin[2]-x)<Math.abs(b.origin[2]-x)?a:b).origin;
 const VIEWS={
  front:()=>({pos:[0,850,1500],tgt:[0,572,-16],H:885,W:770}),
  side:()=>({pos:[1420,760,-6],tgt:[0,548,-10],H:900,W:660}),
  hook:()=>{const o=nearestHook(machine.head[2]).map(v=>v*K);return {pos:[o[0]+165,o[1]+150,o[2]+290],tgt:[o[0]-6,o[1]+44,o[2]],H:158,W:176}},
  top:()=>({pos:[20,1950,40],tgt:[20,460,-12],H:600,W:790}),
  prize:()=>({pos:[-120,400,960],tgt:[-46,262,0],H:440,W:600}),
  tray:()=>({pos:[-300,-236,1150],tgt:[-248,-334,300],H:330,W:420})
 };
 let tween=null,view='front',userMoved=false,started=false;const onView=[];
 function fit(v){
   const p=new T.Vector3(...v.pos),t=new T.Vector3(...v.tgt),a=w/h,need=Math.max(v.H/2,v.W/2/a);let D=p.distanceTo(t),k=need/D;
   if(k>.62){const D2=need/.62;p.sub(t).multiplyScalar(D2/D).add(t);D=D2;k=.62}return {p,t,fov:Math.atan(k)*360/PI}
 }
 function setView(name,instant,duration=.6){
   const {p,t,fov}=fit(VIEWS[name]());view=name;userMoved=false;onView.forEach(f=>f(name));
   if(instant){tween=null;cam.position.copy(p);controls.target.copy(t);cam.fov=fov;cam.updateProjectionMatrix();controls.update();return}
   tween={t:0,d:duration,p0:cam.position.clone(),t0:controls.target.clone(),f0:cam.fov,p1:p,t1:t,f1:fov}
 }
 controls.addEventListener('start',()=>{userMoved=true;tween=null});

 // ---------------------------------------------------------------- 画面サイズと画質の自動調整
 let auto=true,slow=0;
 function size(){
   w=host.clientWidth||800;h=host.clientHeight||600;cam.aspect=w/h;dpr=Math.min(tier.dpr,window.devicePixelRatio||1,Math.sqrt(pixels/(w*h)));if(tier===TIERS.high&&dpr<1.25)dpr=Math.min(1.25,Math.sqrt(pixels/(w*h)));
   rend.setPixelRatio(dpr);rend.setSize(w,h,false);post.size(Math.round(w*dpr),Math.round(h*dpr),tier.msaa);cam.updateProjectionMatrix()
 }
 function resize(){if(!host.clientWidth||!host.clientHeight)return;size();if(started){if(!userMoved)setView(view,true);draw(0)}}
 function setQuality(name,automatic=false){
   auto=automatic;const t=TIERS[name];if(!t)return;tier=t;pixels=t.pixels;if(t.room&&!crowded)crowd();far.visible=t.room;wallTone();
   if(sun.shadow.mapSize.x!==t.shadow){sun.shadow.mapSize.set(t.shadow,t.shadow);sun.shadow.map?.dispose();sun.shadow.map=null}size();if(started)draw(0)
 }
 function watch(dt){
   if(!auto||dt>.4||dt<=0)return null;slow=dt>.028?slow+1:Math.max(0,slow-1.5);if(slow<45)return null;slow=0;
   if(pixels>tier.floor){pixels=Math.max(tier.floor,pixels*.72);size();return null}
   const next=tier===TIERS.high?'mid':tier===TIERS.mid?'low':null;if(next)setQuality(next,true);return next
 }

 // ---------------------------------------------------------------- 毎フレーム
 let clock=0,hue=0;const tmp=new T.Color();
 function lights(dt,ui){
   clock+=dt;const d=machine.delivery,win=d.detected,open=d.open,wave=Math.sin(clock*.5);hue+=dt*(win?1.3:0);
   tmp.setHSL(win?hue%1:open?.1:.535+.03*wave,1,.55);mat.ledA.color.copy(tmp).multiplyScalar(open&&!win?2.6+2.4*Math.sin(clock*16):4.1);
   tmp.setHSL(win?(hue+.5)%1:open?.08:.92+.02*wave,1,.62);mat.ledB.color.copy(tmp).multiplyScalar(open&&!win?2.6-2.4*Math.sin(clock*16):4.1);
   trayLight.intensity+=((win?9e4*(.85+.15*Math.sin(clock*10)):3e4)-trayLight.intensity)*Math.min(1,dt*6);
   for(const u of buttons){const on=ui.lit[u.id],hold=ui.held[u.id];u.press+=((hold?1:0)-u.press)*(1-Math.exp(-dt*32));u.top.position.y=6-6*u.press;
     const lit=hold?2.6:on?1.15+.75*Math.sin(clock*6.2):.1;u.mat.emissiveIntensity+=(lit-u.mat.emissiveIntensity)*(1-Math.exp(-dt*18));u.halo.material.color.copy(u.halo.material.userData.base).multiplyScalar(hold?6:on?2.2+1.4*Math.sin(clock*6.2):.25)}
   lcd.paint(ui.lcd)
 }
 function cull(c){
   const p=c.position,above=p.y>TOP-60,beside=[-1,1].map(s=>s*p.x>HW+20&&p.z<Math.abs(p.x)*1.25);
   roof.visible=crown.visible=crane.visible=gantry.visible=trolley.visible=!above;
   [0,1].forEach(i=>{frames[i].q.visible=!beside[i]&&!above;panes[i].visible=!beside[i]&&!above;near[i].visible=!beside[i]});
   for(const g of near)for(const o of g.children)if(o.userData.crown)o.visible=!above;front.visible=p.z>ZF&&!above
 }
 const opts=(c,D,t)=>({ao:tier.ao,aoRadius:clamp(D*.06,14,70),dof:view==='top'&&c===cam&&!userMoved?0:tier.dof,focus:D,far0:Math.max(150,D*.08),far1:Math.max(560,D*(view==='side'?.95:.6)),bloom:.06,exposure:1.0,time:t,vignette:.26});
 function draw(dt){
   if(tween){tween.t=Math.min(1,tween.t+dt/tween.d);const k=smooth(tween.t);cam.position.lerpVectors(tween.p0,tween.p1,k);controls.target.lerpVectors(tween.t0,tween.t1,k);cam.fov=tween.f0+(tween.f1-tween.f0)*k;if(tween.t>=1)tween=null}
   controls.update();const D=cam.position.distanceTo(controls.target);cam.near=clamp(D*.05,8,70);cam.updateProjectionMatrix();cam.updateMatrixWorld();cull(cam);
   rend.info.reset();rend.shadowMap.autoUpdate=true;rend.setScissorTest(false);rend.setViewport(0,0,w,h);post.render(sc,cam,opts(cam,D,clock));
   const on=tier.scope&&['front','side','top'].includes(view)&&!userMoved&&!tween;scope.hidden=!on;if(!on||!scope.offsetWidth)return;
   // 右下のフック拡大：同じ場面をもう1台のカメラで撮る。影は本画面のものを使い回す
   const sw=scope.offsetWidth-4,sh=scope.offsetHeight-4;if(!post2)post2=createPost(rend);const r=Math.max(1.25,dpr);post2.size(Math.round(sw*r),Math.round(sh*r),4);
   const o=nearestHook(machine.ring.c[2]).map(v=>v*K),b=machine.board.b*K;macro.position.set(o[0]+118,o[1]+150+b,o[2]+232);macro.aspect=sw/sh;macro.fov=29;macro.updateProjectionMatrix();macro.lookAt(o[0]-3,o[1]+31+b,o[2]);macro.updateMatrixWorld();cull(macro);
   rend.shadowMap.autoUpdate=false;const left=scope.offsetLeft+2,bottom=h-scope.offsetTop-sh-2;rend.setViewport(left,bottom,sw,sh);rend.setScissor(left,bottom,sw,sh);rend.setScissorTest(true);
   post2.render(sc,macro,{...opts(macro,292,clock),dof:tier.dof?7:0,vignette:.1});rend.setScissorTest(false);rend.setViewport(0,0,w,h);rend.shadowMap.autoUpdate=true
 }
 function start(m){
   build(m);size();cull({position:new T.Vector3(0,700,1000)});sc.updateMatrixWorld(true);bake();setView('front',true);started=true;new ResizeObserver(resize).observe(host)
 }
 return {start,build,sync,event,lights,draw,setView,resize,setQuality,watch,onView,controls,cam,sc,rend,T,mat,
  get view(){return view},get userMoved(){return userMoved},get tier(){return Object.keys(TIERS).find(k=>TIERS[k]===tier)},get info(){return {...rend.info.render,dpr,w,h}},
  trail(on){trail.visible=on;trailPts=[];trailGeo.setDrawRange(0,0)}}
}
