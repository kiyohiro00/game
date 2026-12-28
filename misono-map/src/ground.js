// 地形・航空写真・路面・水面・遠景
import * as THREE from 'three';
import { D, U, hAt, lerp } from './util.js';

export const NOISE = /* glsl */`
float h21(vec2 p){p=mod(p,509.);p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
export function buildGround(scene, tex) {
  const { region: R, NX, NZ } = D.map, H = D.H, W = R.x1 - R.x0, L = R.z1 - R.z0, g = new THREE.Group(); scene.add(g);
  const tr = D.trench, tp = Array.from({ length: 13 }, (_, i) => new THREE.Vector2(...(tr ? tr.pts[Math.min(i, tr.cut)] : [1e6, 1e6]).slice(0, 2)));
  const mats = tex.g.map((map, mi) => {
    const m = new THREE.MeshStandardMaterial({ map, roughness: .95, metalness: 0 }); m.customProgramCacheKey = () => 'ground' + mi;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { tPaint: { value: tex.paint }, tMask: { value: tex.mask }, uR: { value: new THREE.Vector4(R.x0, R.z0, W, L) }, uT: { value: tp }, tD: { value: tex.gd }, tDn: { value: tex.gn } }, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;uniform sampler2D tPaint,tMask;uniform vec4 uR;uniform float uTime,uPhoto,uNight;uniform highp sampler2DArray tD,tDn;float gWater,gRough,gRoad;vec2 gN;uniform vec2 uT[13];uniform sampler2D tLight;\n` + NOISE)
        .replace('#include <map_fragment>', /* glsl */`
${mi === 3 && tr ? `if(vW.x>380.&&vW.x<520.&&vW.z>630.&&vW.z<835.&&uPhoto<.5){for(int i=${tr.from};i<12;i++){vec2 a=uT[i],e=uT[i+1]-a,w=vW.xz-a;float t=dot(w,e)/dot(e,e);if(t>=0.&&t<=1.&&abs(w.x*e.y-w.y*e.x)/length(e)<${(tr.half + .3).toFixed(2)})discard;}}` : ''}
${mi === 0 ? `if(length((vW.xz-vec2(-620.5,-566.))/vec2(117.,114.))<1.&&uPhoto<.5)discard;` : ''}
vec2 q=vW.xz,guv=(q-uR.xy)/uR.zw;float dist=length(vViewPosition);vec3 b=texture2D(map,vMapUv).rgb;vec4 ms=texture2D(tMask,guv);
float sd=(ms.r*255.-128.)/127.*8.;gWater=smoothstep(.45,.6,ms.b)*(1.-uPhoto);b*=vec3(1.10,1.02,.86);float veg=ms.g;gRoad=smoothstep(-.25,.25,sd);
float nr=smoothstep(260.,40.,dist)*(1.-uPhoto),n2=smoothstep(45.,6.,dist)*(1.-uPhoto);
{float l=dot(b,vec3(.3,.59,.11)),bu=smoothstep(.25,.6,(b.b-b.r)/max(l,.02))*nr*(1.-gWater);vec3 bq=vec3(min(l,.3));b=mix(b,bq,bu);veg*=1.-bu;} // 青い屋根や車の色を地面に残さない
float a1=vn(q*1.7),a2=vn(q*9.),a3=vn(q*41.),a4=vn(q*.23);float lum=dot(b,vec3(.3,.59,.11));
{float l=dot(b,vec3(.3,.59,.11));float sat=(max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b)))/max(l,.01);b=mix(b,l*vec3(1.02,1.,.965),gRoad*(1.-clamp(veg*1.6,0.,1.))*.8*smoothstep(1.,.35,sat));}
// 近くでは、写真に焼き込まれた影や車の色むらをならす
if(nr>0.){vec3 bl=texture2D(map,vMapUv,3.6).rgb;float l0=dot(b,vec3(.3,.59,.11)),l1=dot(bl,vec3(.3,.59,.11));float hard=(1.-smoothstep(.12,.40,veg))*(1.-gWater);float tone=clamp(mix(l0,l1,.65),.105,.42);tone=mix(.215,tone,mix(.42,.7,smoothstep(.12,.45,veg)));vec3 chroma=bl/max(l1,.02);chroma=mix(vec3(1.03,1.,.94),clamp(chroma,vec3(.8),vec3(1.25)),.22);b=mix(b,tone*chroma,hard*nr*(1.-gRoad*.35)*.88);
float gl=dot(b,vec3(.3,.59,.11));vec3 gc=clamp(mix(gl,l1,.4),.045,.22)*mix(vec3(.98,1.12,.42),vec3(1.22,1.05,.62),smoothstep(.02,.16,bl.r-bl.g*.86));b=mix(b,gc,smoothstep(.15,.45,veg)*(1.-gWater)*nr*.62);}
// 草地と土
float gr=clamp(veg*1.5,0.,1.)*(1.-gWater);vec3 gb=b*(.70+.36*a1+.42*a2*a3+.12*a4);gb=mix(gb,gb*vec3(1.08,1.05,.78),a4*.5);b=mix(b,gb,gr*nr);
// 敷地の質感：写真の色から 草・土・砂利・舗装 を見分けて重ねる
float pv=(1.-gr)*(1.-gWater);vec2 dN=vec2(0.);float dR=.93;if(nr>0.){vec3 bl=texture2D(map,vMapUv,2.8).rgb;float ll=max(dot(bl,vec3(.3,.59,.11)),.02),wm=(bl.r-bl.b)/ll;float br=smoothstep(.30,.62,wm+(a4-.5)*.12)*(1.-gRoad),wt=smoothstep(.20,.30,ll+(a4-.5)*.06)*(1.-br)*(1.-gRoad),gv=gr,so=(1.-gr)*br*smoothstep(.16,.09,ll),gl=(1.-gr)*br*(1.-smoothstep(.16,.09,ll)),co=(1.-gr)*wt,as=max(0.,1.-gv-so-gl-co);
vec2 gx=dFdx(q),gy=dFdy(q);vec3 dt=vec3(0.),dn=vec3(0.);
#define LY(w,l,s) if(w>.02){dt+=w*textureGrad(tD,vec3(q/s,l),gx/s,gy/s).rgb;dn+=w*textureGrad(tDn,vec3(q/s,l),gx/s,gy/s).rgb;}
LY(gv,4.,2.2)LY(so,6.,1.8)LY(gl,5.,2.8)LY(co,1.,2.6)LY(as,0.,4.)
b*=mix(vec3(1.),dt/.181,nr*(gv>.5?.75:.9));dN=(dn.xy*2.-1.)*nr*(gv>.5?.9:.6);dR=mix(.93,dn.b,.7);b*=mix(1.,.90+.12*vn(q*.45)+.06*a1,nr);}
// 白線：近くは線の形状（buildMarks）、遠くは同じ線を焼いた絵
float P=texture2D(tPaint,guv).r;b=mix(b,vec3(.70,.70,.68),clamp(P*1.25,0.,1.)*mix(.85,smoothstep(170.,420.,dist),1.-uPhoto)*(1.-gWater));
// 川と池
if(gWater>.001){vec3 wc=mix(vec3(.035,.055,.045),b*.55,.35);b=mix(b,wc,gWater);}
diffuseColor.rgb*=b;gRough=mix(dR,.07,gWater);gN=vec2(0.);
if(gWater>.001){float e=.35;vec2 w=q*.55+vec2(uTime*.10,uTime*.07),w2=q*1.9-vec2(uTime*.16,-uTime*.12);float f0=vn(w)+.35*vn(w2);gN=vec2(vn(w+vec2(e,0.))+.35*vn(w2+vec2(e,0.))-f0,vn(w+vec2(0.,e))+.35*vn(w2+vec2(0.,e))-f0)*.20*gWater*smoothstep(900.,60.,dist);}
else gN=vec2(-dN.x,dN.y);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRough;').replace('#include <emissivemap_fragment>', 'if(uNight>0.)totalEmissiveRadiance+=(diffuseColor.rgb+.02)*texture2D(tLight,(vW.xz-uR.xy)/uR.zw).rgb*uNight*1.9;')
        .replace('#include <normal_fragment_maps>', 'normal=normalize(normal+(viewMatrix*vec4(-gN.x,0.,-gN.y,0.)).xyz);');
    }; return m;
  });
  const N = 10, cx = (NX - 1) / N, cz = (NZ - 1) / N, hx = W / (NX - 1), hz = L / (NZ - 1);
  const nrm = (i, j) => { const a = H[j * NX + Math.max(0, i - 1)], b = H[j * NX + Math.min(NX - 1, i + 1)], c = H[Math.max(0, j - 1) * NX + i], d = H[Math.min(NZ - 1, j + 1) * NX + i]; const x = (a - b) / (2 * hx), z = (c - d) / (2 * hz), l = Math.hypot(x, 1, z); return [x / l, 1 / l, z / l]; };
  for (let J = 0; J < N; J++) for (let I = 0; I < N; I++) {
    const i0 = I * cx, j0 = J * cz, P = [], Nn = [], Uv = [], Id = [], qi = I < N / 2 ? 0 : 1, qj = J < N / 2 ? 0 : 1, w = cx + 1;
    for (let j = 0; j <= cz; j++) for (let i = 0; i <= cx; i++) { const a = i0 + i, b = j0 + j; P.push(R.x0 + a * hx, H[b * NX + a], R.z0 + b * hz); Nn.push(...nrm(a, b)); Uv.push(a / (NX - 1) * 2 - qi, b / (NZ - 1) * 2 - qj); }
    for (let j = 0; j < cz; j++) for (let i = 0; i < cx; i++) { const o = j * w + i; Id.push(o, o + w, o + 1, o + 1, o + w, o + w + 1); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(Uv, 2)); q.setIndex(Id);
    const m = new THREE.Mesh(q, mats[qj * 2 + qi]); m.receiveShadow = true; m.matrixAutoUpdate = false; g.add(m);
  }
  // 遠景（約14km四方）
  const F = D.far, n = F.N, P = [], Uv = [], Id = [], fh = D.farH;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = F.x0 + (F.x1 - F.x0) * i / (n - 1), z = F.z0 + (F.z1 - F.z0) * j / (n - 1); const inside = x > R.x0 - 160 && x < R.x1 + 160 && z > R.z0 - 160 && z < R.z1 + 160; P.push(x, inside ? hAt(x, z) - (x > R.x0 && x < R.x1 && z > R.z0 && z < R.z1 ? 9 : .6) : fh[j * n + i] / 100, z); Uv.push(i / (n - 1), j / (n - 1)); }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const o = j * n + i; Id.push(o, o + n, o + 1, o + 1, o + n, o + n + 1); }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(Uv, 2)); q.setIndex(Id); q.computeVertexNormals();
  const fm = new THREE.MeshStandardMaterial({ map: tex.far, roughness: 1, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4 }); fm.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;uniform float uNight;' + NOISE).replace('#include <emissivemap_fragment>', `if(uNight>0.){float ds=length(vViewPosition),k=max(1.,ds/1500.);vec2 a=vW.xz/22.,c=floor(a),f=fract(a)-.5-(vec2(h21(c+3.),h21(c+8.))-.5)*.6;float town=smoothstep(.10,.30,dot(diffuseColor.rgb,vec3(.33)))*(.3+vn(vW.xz/260.));float on=step(1.-.42*town,h21(c));float px=length(fwidth(a));totalEmissiveRadiance+=mix(vec3(1.,.70,.40),vec3(.85,.92,1.),step(.7,h21(c+5.)))*on*smoothstep(.10+px,.02,length(f))*uNight*3.2*min(1.,.09/max(px,.01));}`).replace('#include <map_fragment>', `if(vW.x>${(R.x0 + 1).toFixed(1)}&&vW.x<${(R.x1 - 1).toFixed(1)}&&vW.z>${(R.z0 + 1).toFixed(1)}&&vW.z<${(R.z1 - 1).toFixed(1)})discard;\n#include <map_fragment>`); };
  const far = new THREE.Mesh(q, fm); g.add(far);
  const base = new THREE.Mesh(new THREE.RingGeometry(6500, 42000, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x5c6a58, roughness: 1 })); base.position.y = -11; g.add(base);
  return g;
}

// 写真から読み取った駐車場などの区画線（道路の標示は road.js）
export function buildMarks(scene) {
  const A = D.marks, n = A.length / 5, CS = 300, ch = new Map(), W = [.66, .66, .64], K = [.36, .355, .34]; const get = (x, z) => { const k = Math.floor(x / CS) + ',' + Math.floor(z / CS); let c = ch.get(k); if (!c) ch.set(k, c = { x: (Math.floor(x / CS) + .5) * CS, z: (Math.floor(z / CS) + .5) * CS, p: [], n: [], c: [], i: [] }); return c; };
  for (let m = 0; m < n; m++) {
    const x0 = A[m * 5] / 20, z0 = A[m * 5 + 1] / 20, x1 = A[m * 5 + 2] / 20, z1 = A[m * 5 + 3] / 20, w = A[m * 5 + 4] / 100, L = Math.hypot(x1 - x0, z1 - z0); if (L < .3) continue; const ux = (x1 - x0) / L, uz = (z1 - z0) / L, C = get((x0 + x1) / 2, (z0 + z1) / 2), k = Math.max(1, Math.ceil(L / 3)), hw = Math.abs(w) / 2, curb = w < 0, up = curb ? .15 : .022; const v = (x, y, z, nx, ny, nz, c) => { C.p.push(x, y, z); C.n.push(nx, ny, nz); C.c.push(...c); return C.p.length / 3 - 1; };
    const q = (a, b, c, d) => C.i.push(a, b, c, a, c, d), col = curb ? K : W; let P = null; for (let i = 0; i <= k; i++) { const t = L * i / k, x = x0 + ux * t, z = z0 + uz * t, ax = x - uz * hw, az = z + ux * hw, bx = x + uz * hw, bz = z - ux * hw, ya = hAt(ax, az), yb = hAt(bx, bz); const N = [v(ax, ya + up, az, 0, 1, 0, col), v(bx, yb + up, bz, 0, 1, 0, col)]; if (curb) N.push(v(ax, ya - .05, az, -uz, 0, ux, col), v(ax, ya + up, az, -uz, 0, ux, col), v(bx, yb - .05, bz, uz, 0, -ux, col), v(bx, yb + up, bz, uz, 0, -ux, col)); if (P) { q(P[0], N[0], N[1], P[1]); if (curb) { q(P[2], N[2], N[3], P[3]); q(N[4], P[4], P[5], N[5]); } } P = N; }
  }
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), out = []; mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;' + NOISE).replace('#include <emissivemap_fragment>', 'if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat wr=vn(vW.xz*3.1)*.6+vn(vW.xz*17.)*.4;diffuseColor.rgb*=.72+.42*wr;'); };
  for (const c of ch.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(c.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(c.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c.c, 3)); g.setIndex(c.i); g.computeBoundingSphere(); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m); out.push([m, c.x, c.z]); }
  return (cam) => { for (const [m, x, z] of out) m.visible = U.uPhoto.value < .5 && Math.hypot(cam.position.x - x, cam.position.y, cam.position.z - z) < 640; };
}

// 夜の明かり：街灯・店先・駅前の光を1枚の絵にまとめ、地面と壁に当てる
export function buildLightMap(lite) {
  const R = D.map.region, W = R.x1 - R.x0, L = R.z1 - R.z0, N = lite ? 1024 : 2048, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.globalCompositeOperation = 'lighter';
  const X = (x) => (x - R.x0) / W * N, Z = (z) => (z - R.z0) / L * N; const spot = (x, z, r, [cr, cg, cb], k) => { const a = X(x), b = Z(z), rr = r / W * N, G = g.createRadialGradient(a, b, 0, a, b, rr); for (const [t, v] of [[0, 1], [.12, .86], [.3, .46], [.55, .16], [.8, .04], [1, 0]]) G.addColorStop(t, `rgba(${cr},${cg},${cb},${(v * k).toFixed(3)})`); g.fillStyle = G; g.fillRect(a - rr, b - rr, rr * 2, rr * 2); };
  const WARM = [255, 205, 140], WHITE = [225, 236, 255];
  for (const l of D.lamps) spot(l[0], l[2], l[4] > .8 ? 30 : 15, l[4] > .8 ? WARM : WHITE, l[4] > .8 ? .62 : .34);
  for (const p of D.map.poi) { const shop = /convenience|supermarket|restaurant|fast_food|cafe|fuel|car|clothes|mall|bank|pharmacy|chemist|doityourself|electronics/.test(p[3] || ''); if (shop) spot(p[1], p[2], /convenience|fuel|supermarket/.test(p[3]) ? 26 : 17, WHITE, /convenience|fuel|supermarket/.test(p[3]) ? .55 : .26); }
  for (const [x, z, r, k] of [[258, 455, 46, .5], [360, 372, 44, .5], [300, 470, 40, .5], [318, 520, 34, .4], [-620, -440, 60, .4], [-500, -566, 60, .4], [-740, -566, 60, .4], [-620, -700, 60, .4]]) spot(x, z, r, WHITE, k);
  const lot = (x0, z0, x1, z1, st, r, k) => { for (let x = x0; x <= x1; x += st) for (let z = z0; z <= z1; z += st) if (!D.hit(x, z)) spot(x, z, r, WHITE, k); }; lot(470, 640, 760, 860, 44, 34, .28);
  for (const r of D.map.roads) if (/^motorway/.test(r.t) && !r.b) { let s = 0; for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); s += l; if (s > 38) { s = 0; spot(b[0], b[1], 30, WARM, .34); } } }
  if (D.tollB) { const t = D.tollB; for (const p of t.r) spot(p[0], p[1], 46, WHITE, .4); for (let i = 0; i < t.r.length; i++) { const a = t.r[i], b = t.r[(i + 1) % t.r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(l / 16); for (let k = 1; k < n; k++) spot(lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n), 30, WHITE, .5); } }
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; U.tLight.value = t; U.uLR.value.set(R.x0, R.z0, W, L); return c;
}
