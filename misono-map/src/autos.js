// 街の車（12種）の形と材質。data/autos.bin と autos*.webp は tools/autos/build.py で作る
// 座標は +x=前, +y=上, +z=右。原点は車の中央の地面。種類と細かさごとに1つの BufferGeometry なので InstancedMesh 1つで描ける
import * as THREE from 'three';
import { MeshoptDecoder as MD } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { U } from './util.js';

export const FILES = ['autos.bin', 'autos0.webp', 'autos1.webp', 'autos2.webp'];
const MAXK = 12;

async function unpack(buf) {
  const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), raw = (o) => new Uint8Array(buf, 4 + n + o[0], o[1]);
  const kinds = head.kinds.map((K, id) => {
    const lod = K.lod.map((L, lv) => {
      const N = L.n, dec = (o, st) => { const t = new Uint8Array(N * st); MD.decodeVertexBuffer(t, N, st, raw(o)); return t.buffer; }, q = new Int16Array(dec(L.p, 8)), c = new Int8Array(dec(L.c, 4)), P = new Float32Array(N * 3), X = new Uint8Array(N * 4), W = new Float32Array(N * 3), I = N > 65535 ? new Uint32Array(L.t * 3) : new Uint16Array(L.t * 3);
      MD.decodeIndexBuffer(new Uint8Array(I.buffer), L.t * 3, I.BYTES_PER_ELEMENT, raw(L.i));
      for (let i = 0; i < N; i++) { for (let k = 0; k < 3; k++) P[i * 3 + k] = q[i * 4 + k] / 4000; const e = q[i * 4 + 3], w = c[i * 4 + 3]; X[i * 4] = e & 255; X[i * 4 + 1] = (e >> 8) & 255; X[i * 4 + 2] = id; X[i * 4 + 3] = lv; if (w) W.set(L.w[w - 1], i * 3); c[i * 4 + 3] = 0; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(c, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(dec(L.u, 4)), 2, true)); g.setAttribute('aX', new THREE.BufferAttribute(X, 4)); g.setAttribute('aW', new THREE.BufferAttribute(W, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
    });
    return { name: K.name, len: K.len, wid: K.wid, hgt: K.hgt, axles: K.axles, tire: K.tire, lod, use: K.use, paints: K.paints, cabin: K.cabin, side: K.side };
  });
  // 面の向きの絵（12ビット）を半精度の画像に戻す
  const [w, h, a, l] = head.normal, d = new Uint8Array(await new Response(new Blob([raw([a, l])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), m = w * h, H = new Uint16Array(m * 4), s = new Int16Array(m), lut = new Uint16Array(4096); for (let i = 0; i < 4096; i++) lut[i] = THREE.DataUtils.toHalfFloat((i - 2048) / 2047);
  for (let k = 0; k < 3; k++) { const o = k * m * 2; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const z = d[o + i] | d[o + m + i] << 8, e = (z >>> 1) ^ -(z & 1); s[i] = e + (y ? x ? s[i - 1] + s[i - w] - s[i - w - 1] : s[i - w] : x ? s[i - 1] : 0); H[i * 4 + k] = lut[s[i] + 2048]; } }
  for (let i = 0; i < m; i++) H[i * 4 + 3] = 15360;
  const tN = new THREE.DataTexture(H, w, h, THREE.RGBAFormat, THREE.HalfFloatType); tN.minFilter = THREE.LinearMipmapLinearFilter; tN.magFilter = THREE.LinearFilter; tN.generateMipmaps = true; tN.needsUpdate = true; return { kinds, tN, plate: head.plate, tex: head.tex };
}

const VERT = /* glsl */`
attribute vec4 aX;attribute vec3 aW;varying vec2 vAu;varying vec3 vLp,vLe;flat varying vec4 vF;varying float vAo;flat varying mat3 vR;
#ifdef AUTO_MOVE
attribute vec4 iA;flat varying vec2 vM;
#endif
vec3 spin(vec3 p,bool dir){
#ifdef AUTO_MOVE
 if(aW.y>0.){if(!dir)p-=aW;float c=cos(iA.x),s=-sin(iA.x);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);if(aW.x>0.){c=cos(iA.y);s=sin(iA.y);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);}if(!dir)p+=aW;}
#endif
 return p;}`;
const FRAG = /* glsl */`
varying vec2 vAu;varying vec3 vLp,vLe;flat varying vec4 vF;varying float vAo;flat varying mat3 vR;uniform sampler2D tC,tS,tE,tN;uniform float uNight;uniform vec4 uK0[${MAXK}],uK1[${MAXK}],uK2[${MAXK}];uniform float uPlate;
#ifdef AUTO_MOVE
flat varying vec2 vM;
#endif
float aGloss,aGlass,aLens,aPaint;vec3 aTint;
float bx(vec2 p,vec2 c,vec2 h,float r){vec2 q=abs(p-c)-h+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float hh(float x){return fract(sin(x*127.1)*43758.5453);}
// 映りこみに街並みの影を足す（空の下のほうを暗くする）
float city(vec3 d,vec3 w){float a=atan(d.z,d.x)*1.9+w.x*.013+w.z*.011,i=floor(a*2.),f=fract(a*2.);float h=mix(hh(i),hh(i+1.),smoothstep(.25,.75,f))*.12+.06+.03*sin(a*1.7);return d.y<0.?mix(.62,.85,smoothstep(0.,-.5,d.y)):mix(.40,1.,smoothstep(h-.05,h+.07,d.y));}
#ifdef USE_ENVMAP
vec3 envAt(vec3 d,float r){return textureLod(envMap,envMapRotation*d,roughnessToMip(r)).rgb*envMapIntensity;}
float egg(vec3 p,vec3 d,vec3 c,vec3 r,out vec3 n){vec3 o=(p-c)/r,e=d/r;float a=dot(e,e),b=dot(o,e),k=b*b-a*(dot(o,o)-1.);n=vec3(0.);if(k<0.)return -1.;float t=(-b-sqrt(k))/a;n=normalize((o+e*t)/r);return t;}
// 窓の奥: 座席・背もたれ・向こう側の窓を、視線をのばして求める
vec3 cabin(vec3 p,vec3 d,mat3 toW,float seed){
 int k=int(vF.z+.5);vec4 A=uK0[k],B=uK1[k],S=uK2[k];float hw=A.w,yf=A.x,yr=A.y,xd=A.z,xb=B.w;vec3 amb=envAt(vec3(0.,1.,0.),1.)*.85;float iv=vF.w;vec3 ic=iv<.45?vec3(.070,.070,.073):iv<.75?vec3(.17,.17,.175):vec3(.30,.26,.21);vec3 sg=sign(d);
 vec3 t3=vec3(((d.x>0.?xd+.75:xb)-p.x)/d.x,((d.y>0.?yr:yf)-p.y)/d.y,(sg.z*hw-p.z)/d.z);float t=min(max(t3.x,.02),min(max(t3.y,.02),max(t3.z,.02)));vec3 q=p+d*t,c;
 vec3 wd=normalize(toW*d);vec3 sky=envAt(wd,.12)*city(wd,vec3(0.));float up=smoothstep(yf,yr,q.y);
 if(t==t3.z){vec4 g=textureLod(tS,vec2(S.x+q.x*S.y,S.z+q.y*S.w),1.);c=mix(vec3(.12)*amb*(.4+up),sky*vec3(.90,1.,.96)*g.b,smoothstep(.7,.9,g.a));}
 else if(t==t3.y)c=d.y>0.?vec3(.42)*amb*.7:vec3(.03)*amb;
 else c=d.x>0.?(q.y>A.x+.62?sky*.7:vec3(.035)*amb):(q.y>yf+.72?sky*.12:vec3(.04)*amb);
 float best=t;
 for(int i=0;i<3;i++){float x=i==0?B.x:i==1?B.y:B.z;if(x<-50.)continue;float ts=(x-p.x)/d.x;if(ts<.01||ts>best)continue;vec3 s=p+d*ts;float z=abs(s.z),top=yf+.80;
  float m=min(bx(vec2(z,s.y),vec2(hw*.47,yf+.40),vec2(hw*.36,.40),.09),bx(vec2(z,s.y),vec2(hw*.47,yf+.90),vec2(.125,.085),.05));vec3 sc=ic*(.5+.9*smoothstep(yf+.2,yf+1.,s.y));
  if(m<0.){best=ts;c=sc*amb*1.25;}}
#ifdef AUTO_MOVE
 // 運転手: 頭と胴をだ円体で。暗めの色で控えめに
 {float z=hw*.47;vec3 n;float ts=egg(p,d,vec3(B.x+.17,yf+.56,z),vec3(.15,.31,.225),n);if(ts>.01&&ts<best){best=ts;vec3 cl=hh(seed*9.)<.5?vec3(.16,.17,.19):vec3(.035,.045,.07);c=cl*amb*(.55+.45*n.y);}
  ts=egg(p,d,vec3(B.x+.17,yf+.97,z),vec3(.095,.122,.078),n);if(ts>.01&&ts<best){best=ts;c=(n.x>.30+max(0.,n.y-.05)*1.3&&n.y>-.95?vec3(.20,.125,.09):vec3(.018,.015,.014))*amb*(.55+.45*n.y);}}
#endif
 {float x=B.x+.62,ts=(x-p.x)/d.x;if(ts>.01&&ts<best){vec3 s=p+d*ts;float r=length((s.yz-vec2(yf+.60,hw*.47)));if(abs(r-.175)<.014||(r<.05)||(abs(s.y-yf-.60)<.012&&r<.175)){c=vec3(.02)*amb;best=ts;}if(s.y<yf+.50){c=vec3(.035)*amb*(.5+.5*smoothstep(yf,yf+.5,s.y));}}}
 return c;}
#endif`;

export async function loadAutos(files) {
  await MD.ready; const { kinds, tN, plate } = await unpack(files['autos.bin']);
  const tex = (f, cs) => { const t = new THREE.Texture(files[f]); t.flipY = false; t.colorSpace = cs; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t; }, tC = tex('autos0.webp', THREE.SRGBColorSpace), tS = tex('autos1.webp', THREE.NoColorSpace), tE = tex('autos2.webp', THREE.SRGBColorSpace);
  const V4 = (f) => ({ value: Array.from({ length: MAXK }, (_, i) => { const k = kinds[i]; return new THREE.Vector4(...(k ? f(k) : [0, 1, 0, 1])); }) }), row = (k, i) => k.cabin.seats[i] ?? -99, uni = { tC: { value: tC }, tS: { value: tS }, tE: { value: tE }, tN: { value: tN }, uNight: U.uNight, uPlate: { value: plate[0] }, uK0: V4((k) => [k.cabin.floor, k.cabin.roof, k.cabin.dash, k.wid / 2 - .10]), uK1: V4((k) => [row(k, 0), row(k, 1), row(k, 2), k.cabin.back]), uK2: V4((k) => k.side) };
  const cache = {};
  function material({ moving = false } = {}) {
    if (cache[moving]) return cache[moving]; const m = cache[moving] = new THREE.MeshPhysicalMaterial({ roughness: .4, metalness: 0, clearcoat: 1, clearcoatRoughness: .035, shadowSide: THREE.DoubleSide }); m.defines = { ...m.defines, ...(moving ? { AUTO_MOVE: '' } : {}) }; m.customProgramCacheKey = () => 'autos' + moving;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uni); const V = (a, b) => { if (!s.vertexShader.includes(a)) console.error('autos', a); s.vertexShader = s.vertexShader.replace(a, b); }, F = (a, b) => { if (!s.fragmentShader.includes(a)) console.error('autos', a); s.fragmentShader = s.fragmentShader.replace(a, b); };
      V('#include <common>', '#include <common>\n' + VERT);
      V('#include <beginnormal_vertex>', 'vec3 objectNormal=spin(normal.xyz,true);');
      V('#include <begin_vertex>', `vec3 transformed=spin(position,false);vAu=uv;vLp=transformed;vAo=aX.x/255.;mat3 iM=mat3(1.);vec3 io=vec3(0.);float sd=.37;
#ifdef USE_INSTANCING
 iM=mat3(instanceMatrix);io=instanceMatrix[3].xyz;sd=fract(sin(dot(io.xz,vec2(12.9898,78.233)))*43758.5453);
#endif
#ifdef AUTO_MOVE
 vM=vec2(iA.z,iA.w);sd=iA.w;
#endif
 {vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-io;float sc=dot(iM[0],iM[0]);vLe=transpose(iM)*cl/sc;vR=normalMatrix*iM/sqrt(sc);}vF=vec4(mod(aX.y,2.),step(aX.w,.5),aX.z,sd);if(aX.y>1.5)vAu.x+=floor(sd*7.99)*uPlate;`);
      V('#include <common>', '#include <common>\nuniform float uPlate;');
      F('#include <clearcoat_pars_fragment>', '#include <clearcoat_pars_fragment>\n' + FRAG);
      F('#include <map_fragment>', `vec4 aS=texture2D(tS,vAu),aC=texture2D(tC,vAu);aLens=smoothstep(.2,.45,aS.a)*(1.-smoothstep(.6,.85,aS.a));aGlass=smoothstep(.7,.92,aS.a);aPaint=aC.a;
 vec3 body=vec3(1.);
#if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
 body=vColor.rgb;
#endif
 aTint=vec3(.90,1.,.96)*aS.b;diffuseColor.rgb=(aC.rgb+body*aPaint)*(1.-aGlass);float bl=dot(body,vec3(.3,.6,.1));float mtl=smoothstep(.10,.22,bl)*smoothstep(.62,.48,bl)*.55*aPaint;aGloss=(1.-aPaint)*(1.-aLens)*(1.-aGlass)*smoothstep(.42,.35,aS.b);float lum=dot(aC.rgb,vec3(.3,.6,.1));mtl=max(mtl,(1.-aPaint)*(1.-aGlass)*smoothstep(.16,.36,lum)*smoothstep(.345,.27,aS.b)*(1.-aLens*.4));`);
      F('#include <color_fragment>', '');
      F('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(aS.b,.03,max(aGlass,aLens));'); F('#include <metalnessmap_fragment>', 'float metalnessFactor=mtl;');
      F('#include <normal_fragment_maps>', `if(vF.x>.5){vec3 nO=texture2D(tN,vAu).xyz;float cv=0.;if(vF.y>.5){vec2 px=1./vec2(textureSize(tN,0));vec3 a=textureLod(tN,vAu+vec2(px.x,0.),0.).xyz-textureLod(tN,vAu-vec2(px.x,0.),0.).xyz,b=textureLod(tN,vAu+vec2(0.,px.y),0.).xyz-textureLod(tN,vAu-vec2(0.,px.y),0.).xyz;cv=smoothstep(.20,.50,sqrt(max(dot(a,a),dot(b,b))));}if(vLp.z<0.)nO.z=-nO.z;normal=normalize(mix(normalize(vR*nO),normal,cv));}
 {vec2 fw=fwidth(vAu)*vec2(textureSize(tS,0));vec2 g=(aS.rg-.502)*-3./(1.+max(0.,max(fw.x,fw.y)-1.2)*.8);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 ux=dFdx(vAu),uy=dFdy(vAu);float dt=ux.x*uy.y-ux.y*uy.x;if(abs(dt)>1e-14&&dot(g,g)>.0006){vec3 tu=normalize(px*uy.y-py*ux.y)*sign(dt),tv=normalize(py*ux.x-px*uy.x)*sign(dt);normal=normalize(normal+tu*g.x+tv*g.y);}}`);
      F('#include <clearcoat_normal_fragment_begin>', 'vec3 clearcoatNormal=normal;'); F('#include <clearcoat_normal_fragment_maps>', '');
      F('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat=max(max(smoothstep(.1,.6,aPaint),aLens),max(aGlass,aGloss*.8));');
      F('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
#ifdef USE_ENVMAP
 {vec3 wp=(vec4(-vViewPosition,1.)-vec4(viewMatrix[3].xyz,0.)).xyz*mat3(viewMatrix),wr=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);float ct=city(wr,wp);clearcoatRadiance*=ct;radiance*=mix(ct,1.,smoothstep(.1,.6,roughnessFactor));}
#endif`);
      F('#include <aomap_fragment>', `{float ao=vAo;reflectedLight.indirectDiffuse*=ao;float nv=saturate(dot(normal,normalize(vViewPosition))),so=saturate(pow(nv+ao,exp2(-16.*max(roughnessFactor,.2)-1.))-1.+ao);so=mix(so,1.,.25);reflectedLight.indirectSpecular*=so;clearcoatSpecularIndirect*=min(1.,so*1.15);reflectedLight.directDiffuse*=smoothstep(.0,.25,ao);}`);
      F('#include <emissivemap_fragment>', `
#ifdef AUTO_MOVE
 {vec3 em=texture2D(tE,vAu).rgb;float on=smoothstep(.25,.6,uNight);totalEmissiveRadiance+=em.r*vec3(1.,.95,.86)*(on*11.+.0)+vec3(1.,.022,.012)*(em.g*on*1.5+em.b*vM.x*4.5);}
#endif`);
      F('#include <opaque_fragment>', `
#ifdef USE_ENVMAP
 if(aGlass>.01){vec3 rd=normalize(vLp-vLe);float ds=length(vViewPosition);vec3 cb=envAt(vec3(0.,1.,0.),1.)*.03;
#ifdef AUTO_MOVE
  float sd=vM.y;
#else
  float sd=0.;
#endif
  if(ds<70.){mat3 toW=transpose(mat3(viewMatrix))*vR;cb=mix(cabin(vLp,rd,toW,sd),cb,smoothstep(45.,70.,ds));}outgoingLight+=cb*aTint*aGlass*(1.-.9*pow(1.-saturate(dot(normal,normalize(vViewPosition))),5.));}
#endif
#include <opaque_fragment>`);
    };
    return m;
  }
  return { kinds, material };
}
