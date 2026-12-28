// PLATEAU の輪郭・高さ・用途から、壁・窓・屋根・ベランダを組み立てる
import * as THREE from 'three';
import { D, U, Mesher, rng, srgb, hex, hAt, pip, clamp } from './util.js';

export const USES = ['住宅', '共同住宅', '店舗等併用住宅', '作業所併用住宅', '商業施設', '商業系複合施設', '業務施設', '宿泊施設', '文教厚生施設', '官公庁施設', '運輸倉庫施設', '工場', '供給処理施設', '農林漁業用施設', '用途不明'];
// 外壁の種類ごとの部品 [1階8枠, 上階8枠]（番号は facade.mjs のセル）
const ST = {
  house: [[1, 0, 2, 4, 0, 5, 6, 3], [1, 0, 2, 1, 0, 5, 3, 0]], houseB: [[0, 5, 0, 1, 6, 0, 0, 3], [0, 1, 0, 5, 0, 0, 3, 0]],
  blank: [[0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0]], aptS: [[7, 8, 7, 7, 8, 7, 7, 8], [7, 8, 7, 7, 8, 7, 7, 8]], aptN: [[9, 9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9, 9, 9, 9, 9]], aptE: [[10, 10, 11, 10, 10, 10, 11, 10], [10, 10, 11, 10, 10, 11, 10, 10]],
  shop: [[15, 16, 15, 14, 15, 16, 15, 14], [14, 12, 14, 14, 12, 14, 12, 14]], shopB: [[14, 14, 17, 14, 14, 12, 14, 14], [14, 14, 14, 12, 14, 14, 14, 14]], office: [[15, 12, 15, 12, 13, 12, 15, 12], [12, 12, 12, 12, 12, 12, 12, 12]], glass: [[13, 13, 13, 13, 13, 13, 13, 13], [13, 13, 13, 13, 13, 13, 13, 13]],
  factory: [[18, 20, 18, 19, 18, 20, 18, 18], [18, 19, 18, 18, 19, 18, 18, 18]], school: [[21, 21, 21, 22, 21, 21, 21, 21], [21, 21, 21, 21, 21, 21, 21, 22]], logi: [[20, 20, 14, 20, 20, 20, 14, 20], [14, 14, 12, 14, 14, 12, 14, 14]],
  mall: [[15, 23, 16, 23, 23, 15, 23, 23], [23, 23, 23, 23, 23, 23, 23, 23]], deck: [[24, 24, 24, 24, 24, 24, 24, 24], [24, 24, 24, 24, 24, 24, 24, 24]], sta: [[15, 25, 13, 13, 25, 13, 15, 25], [26, 25, 26, 26, 25, 26, 26, 26]], staP: [[25, 25, 25, 25, 25, 25, 25, 25], [25, 25, 25, 25, 25, 25, 25, 25]],
  green: [[27, 27, 27, 27, 27, 27, 27, 27], [27, 27, 27, 27, 27, 27, 27, 27]], panel: [[14, 14, 14, 14, 14, 14, 14, 14], [14, 14, 14, 14, 14, 14, 14, 14]], conc: [[22, 22, 22, 22, 22, 22, 22, 22], [22, 22, 22, 22, 22, 22, 22, 22]], hotel: [[15, 15, 14, 15, 13, 15, 14, 15], [11, 11, 11, 11, 11, 11, 11, 11]],
};
export const SID = Object.fromEntries(Object.keys(ST).map((k, i) => [k, i]));
const HOUSE = [0xe9e4d8, 0xf0ede6, 0xd9cfbd, 0xe4dccb, 0xcfc8bb, 0xf3f1ec, 0xc9b99d, 0xdad6cf, 0xb7ada0, 0xece2cf, 0xe8d9c0, 0xbfc3c4, 0x9a8f83, 0xf5f3ee, 0x7b7672, 0xd6c5ae], APT = [0xf1efe9, 0xe6e1d6, 0xd8cdbd, 0xeae8e4, 0xc9b8a3, 0xdedcd8], SHOP = [0xf2f2f0, 0xe7e5df, 0xdfe2e4, 0xf5f4f1, 0xd3cdc2, 0xc4c8cb], FAC = [0xdfe3e4, 0xcfd6d8, 0xe6e5df, 0xc3cdd0, 0xd8d8d0, 0xb9c6cb, 0xe9e9e6];
const DEFROOF = [[62, 64, 70], [78, 74, 72], [96, 92, 90], [58, 62, 66], [104, 84, 74]];

export function wallMaterial(tex) {
  const n = Object.keys(ST).length, a = new Uint8Array(16 * n); Object.values(ST).forEach((s, i) => { a.set(s[0], i * 16); a.set(s[1], i * 16 + 8); });
  const tS = new THREE.DataTexture(a, 16, n, THREE.RedIntegerFormat, THREE.UnsignedByteType); tS.internalFormat = 'R8UI'; tS.unpackAlignment = 1; tS.needsUpdate = true;
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tF: { value: tex.fac }, tS: { value: tS } }, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aUv;attribute vec4 aS;varying vec2 vU;flat varying vec4 vS;varying float vH;varying vec2 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aUv;vS=aS;vH=position.y;vL=position.xz+normal.xz*2.2;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', /* glsl */`#include <common>
precision highp sampler2DArray;precision highp usampler2D;varying vec2 vU;flat varying vec4 vS;varying float vH;uniform sampler2DArray tF;uniform usampler2D tS;uniform float uNight;uniform sampler2D tLight;uniform vec4 uLR;varying vec2 vL;float gG,gE;vec3 gC;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}`)
      .replace('#include <color_fragment>', /* glsl */`
vec2 cell=floor(vU);cell.y=min(cell.y,vS.w-1.);vec2 f=vU-cell;f=clamp(f,0.,1.);float h=h31(vec3(cell,vS.y*77.));int slot=int(h*8.);
int lay=int(texelFetch(tS,ivec2(slot+(cell.y>=1.?8:0),int(vS.x+.5)),0).r);
vec4 fc=textureGrad(tF,vec3(f.x,1.-f.y,float(lay)),dFdx(vU),-dFdy(vU));
float fw=max(fwidth(vU.x),fwidth(vU.y));vec3 tint=vColor.rgb;
// 住宅の貼り分け（濃い色の帯）
if(vS.x<1.5){float ac=step(.70,h31(vec3(cell.x,3.,vS.y*31.)))*step(.45,vS.y);tint=mix(tint,vec3(.10,.085,.075)+tint*.10,ac);}
float fixedc=smoothstep(.1,.45,fc.a);gG=smoothstep(.6,.95,fc.a);vec3 alb=fc.rgb;float grime=.93+.07*h31(vec3(floor(vU*4.),vS.y));
diffuseColor.rgb=mix(alb*tint*1.06*grime,alb,fixedc);
float lit=step(h31(vec3(cell+5.,vS.y*13.)),vS.z);gE=gG*lit*uNight;gC=mix(vec3(1.,.72,.42),vec3(.95,.95,1.),step(.62,h31(vec3(cell.yx,vS.y*5.))));gC*=(.35+.9*dot(alb,vec3(.33)))*(.75+.5*(1.-f.y));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.86,.07,gG);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gC*gE*1.5;if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vL-uLR.xy)/uLR.zw).rgb*uNight*1.5*exp(-max(vU.y-.6,0.)*.55);');
  }; return m;
}
export function roofMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .78 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aR;varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=aR;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}').replace('#include <color_fragment>', /* glsl */`#include <color_fragment>
float fw=fwidth(vR.y)+fwidth(vR.x),k=smoothstep(.22,.03,fw);
if(vR.z<.5){float r=vR.y/.19,rw=floor(r);float e=smoothstep(.16,.0,fract(r));float j=smoothstep(.03,.0,abs(fract(vR.x/.45+hh(vec2(rw,1.))*3.)-.5)-.47+.03);diffuseColor.rgb*=mix(1.,(.9+.2*hh(vec2(rw,floor(vR.x/.45+hh(vec2(rw,1.))*3.))))*(1.-.38*e)*(1.-.12*j),k);}
else if(vR.z<1.5){float j=smoothstep(.07,.0,abs(fract(vR.x/.42)-.5)*.42);diffuseColor.rgb*=mix(1.,1.-.32*j+.14*smoothstep(.0,.05,abs(fract(vR.x/.42+.08)-.5)*.42)*0.,k);}
else if(vR.z<2.5){vec2 q=vec2(vR.x/.29,vR.y/.27);float w=.62+.38*abs(sin(q.x*3.14159));float e=smoothstep(.2,.0,fract(q.y));diffuseColor.rgb*=mix(.85,w*(1.-.35*e),k);}
else if(vR.z<3.5){vec2 q=vec2(vR.x/1.0,vR.y/1.6);vec2 g=abs(fract(q)-.5);float e=smoothstep(.475,.49,max(g.x,g.y));vec2 c=abs(fract(q*vec2(6.,10.))-.5);diffuseColor.rgb=mix(vec3(.012,.02,.05)*(1.+.8*smoothstep(.44,.5,max(c.x,c.y))),vec3(.35),e);}
else{float n=hh(floor(vR.xy*1.3))*.05+hh(floor(vR.xy*7.))*.04;diffuseColor.rgb*=.94+n;}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vR.z>2.5&&vR.z<3.5?.12:vR.z>.5&&vR.z<1.5?.5:.82;');
  }; return m;
}

const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
function insetRing(r, d) { const n = r.length, o = []; for (let i = 0; i < n; i++) { const a = r[(i + n - 1) % n], b = r[i], c = r[(i + 1) % n]; let ux = b[0] - a[0], uz = b[1] - a[1], vx = c[0] - b[0], vz = c[1] - b[1]; const lu = Math.hypot(ux, uz) || 1, lv = Math.hypot(vx, vz) || 1; const n1 = [uz / lu, -ux / lu], n2 = [vz / lv, -vx / lv]; let mx = n1[0] + n2[0], mz = n1[1] + n2[1]; const q = mx * mx + mz * mz; const k = q > .2 ? 2 / q : 1; o.push([b[0] + mx * d * Math.min(k, 1.6), b[1] + mz * d * Math.min(k, 1.6)]); } return o; }
// 輪郭を、向きをそろえた長方形に分ける（L字の家を2棟の屋根として組むため）
function rects(r, area) {
  let cx = 0, sx = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), t = Math.atan2(dz, dx) * 4; cx += L * Math.cos(t); sx += L * Math.sin(t); }
  const an = Math.atan2(sx, cx) / 4, c = Math.cos(an), s = Math.sin(an), q = r.map((p) => [p[0] * c + p[1] * s, -p[0] * s + p[1] * c]); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of q) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
  const W = x1 - x0, Hh = z1 - z0, out = [], done = (u0, u1, v0, v1) => { const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2; out.push({ x: cu * c - cv * s, z: cu * s + cv * c, w: u1 - u0, d: v1 - v0, a: an, u0, u1, v0, v1 }); };
  if (area / (W * Hh) > .9) { done(x0, x1, z0, z1); return { R: out, cover: 1 }; }
  const st = Math.max(.35, Math.max(W, Hh) / 44), nx = Math.ceil(W / st), nz = Math.ceil(Hh / st), g = new Uint8Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) g[j * nx + i] = pip(x0 + (i + .5) * st, z0 + (j + .5) * st, q) ? 1 : 0;
  let tot = 0, got = 0; for (const v of g) tot += v; const full = g.slice();
  for (let k = 0; k < 3; k++) {
    const hh = new Int32Array(nx + 1); let best = 0, B = null; for (let j = 0; j < nz; j++) { for (let i = 0; i < nx; i++) hh[i] = g[j * nx + i] ? hh[i] + 1 : 0; const stk = []; for (let i = 0; i <= nx; i++) { const v = i < nx ? hh[i] : 0; let s0 = i; while (stk.length && stk.at(-1)[1] >= v) { const [p, h] = stk.pop(); const A = h * (i - p); if (A > best) { best = A; B = [p, i, j - h + 1, j + 1]; } s0 = p; } stk.push([s0, v]); } }
    if (!B || best < tot * .09 || (B[1] - B[0]) * st < 1.8 || (B[3] - B[2]) * st < 1.8) break; got += best; for (let j = B[2]; j < B[3]; j++) for (let i = B[0]; i < B[1]; i++) g[j * nx + i] = 0;
    let [i0, i1, j0, j1] = B; if (k) { // 母屋に食い込ませて棟をつなぐ
      const ok = (a, b, u, v) => { for (let j = u; j < v; j++) for (let i = a; i < b; i++) if (i < 0 || j < 0 || i >= nx || j >= nz || !full[j * nx + i]) return false; return true; }; const m = out[0], li = Math.round((m.u1 - m.u0) / 2 / st), lj = Math.round((m.v1 - m.v0) / 2 / st);
      if (x0 + i0 * st >= m.u1 - st) for (let t = 0; t < li && ok(i0 - 1, i0, j0, j1); t++) i0--; else if (x0 + i1 * st <= m.u0 + st) for (let t = 0; t < li && ok(i1, i1 + 1, j0, j1); t++) i1++; else if (z0 + j0 * st >= m.v1 - st) for (let t = 0; t < lj && ok(i0, i1, j0 - 1, j0); t++) j0--; else if (z0 + j1 * st <= m.v0 + st) for (let t = 0; t < lj && ok(i0, i1, j1, j1 + 1); t++) j1++;
    }
    done(x0 + i0 * st, Math.min(x1, x0 + i1 * st), z0 + j0 * st, Math.min(z1, z0 + j1 * st));
  } return { R: out, cover: got / tot };
}

export function buildBuildings(scene, tex, skip) {
  const B = D.b, list = [], wm = wallMaterial(tex), rm = roofMaterial(), chunks = new Map(), CS = 330, grp = new THREE.Group(); scene.add(grp); D.wallMat = wm; D.roofMat = rm;
  const chunk = (x, z) => { const k = Math.floor(x / CS) + ',' + Math.floor(z / CS); let c = chunks.get(k); if (!c) { c = { w: new Mesher({ aUv: 2, aS: 4 }), r: new Mesher({ aR: 3 }), p: [new Mesher({ uv: 2 }), new Mesher({ uv: 2 }), new Mesher({ uv: 2 }), new Mesher({ uv: 2 })], ws: [], rs: [], ps: [[], [], [], []] }; chunks.set(k, c); } return c; };
  const R = D.map.region, parks = D.map.parkb || [];
  for (let bi = 0; bi < B.length; bi++) {
    const b = B[bi], r = b.r, n = r.length; let A = 0; b.cx = 0; b.cz = 0; for (let i = 0; i < n; i++) { const p = r[i], q = r[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; b.cx += p[0] / n; b.cz += p[1] / n; } A = Math.abs(A) / 2; b.a = A; b.gy = b.g; b.top = b.g + b.h;
    const sp = skip(b); if (sp === true) { b.hide = true; continue; }
    const C = chunk(b.cx, b.cz), W = C.w, Rf = C.r, rand = rng(bi * 7919 + 13), seed = rand(), h = b.h, y0 = b.g - .5, use = b.use; C.ws.push(W.count, bi); C.rs.push(Rf.count, bi);
    let kind = sp || null; if (!kind && parks.some((p) => Math.hypot(p[0] - b.cx, p[1] - b.cz) < 14 && A > 300)) kind = 'deck';
    if (!kind) {
      if (A <= 26 || h < 2.6) kind = 'shed'; else if ([0, 3, 14].includes(use) && A < 300 && h < 11.5) kind = 'house'; else if (use === 2 && A < 170 && h < 10.5) kind = 'house'; else if (use === 1 || (use === 2 && (b.st >= 4 || h > 12))) kind = h < 9.2 && A < 420 ? 'aptL' : 'apt'; else if (use === 7) kind = 'hotel';
      else if (use === 13) kind = h < 5.5 ? 'green' : 'factory'; else if (use === 8) kind = A > 420 ? 'school' : (A < 230 && h < 8 ? 'house' : 'office'); else if (use === 6 || use === 9 || use === 5) kind = 'office'; else if (use === 4 || use === 2) kind = 'shop'; else if (A > 3500 && h > 12) kind = 'logi'; else if (use === 14) kind = A < 420 && h > 7 ? 'office' : A > 600 ? 'shop' : 'house'; else kind = 'factory';
    }
    b.kind = kind; const pick = (a) => hex(a[(rand() * a.length) | 0]);
    let wall = kind === 'house' || kind === 'shed' ? pick(HOUSE) : kind === 'aptL' || kind === 'apt' || kind === 'hotel' ? pick(APT) : kind === 'factory' || kind === 'logi' ? pick(FAC) : kind === 'school' ? hex(0xe9e4d8) : kind === 'mall' ? hex(0xdcc7ae) : kind === 'deck' ? hex(0xdedcd6) : kind === 'sta' ? hex(0xf0f0ee) : pick(SHOP);
    if (b.wall) wall = hex(b.wall);
    let rc = b.isNew ? DEFROOF[(rand() * 5) | 0] : b.rc; if (kind === 'house' && !b.isNew) { const l = (rc[0] + rc[1] + rc[2]) / 3; if (l > 175) rc = rc.map((v) => v * .8); if (rc[1] > rc[0] * 1.15 && rc[1] > rc[2] * 1.1) rc = DEFROOF[(rand() * 5) | 0]; } const roofC = srgb(rc[0], rc[1], rc[2]).map((v) => clamp(v * 1.02, .012, .8));
    const pitched = kind === 'house' || (kind === 'aptL' && rand() < .75) || (kind === 'shed' && A > 12 && h > 2.4 && rand() < .4); let eave = h, RR = null, type = 0, pitch = 0;
    if (pitched) {
      RR = rects(r, A); if (RR.cover < .66 || !RR.R.length || Math.min(RR.R[0].w, RR.R[0].d) < 2.2) RR = null;
      if (RR) { const t = rand(); type = t < .42 ? 0 : t < .78 ? 1 : 2; if (A > 170) type = t < .5 ? 0 : 1; pitch = type === 2 ? .14 + rand() * .14 : .36 + rand() * .2; const sh = Math.min(RR.R[0].w, RR.R[0].d); let rise = type === 2 ? sh * pitch : sh / 2 * pitch; const mr = Math.max(.5, Math.min(2.7, h - 2.5)); if (rise > mr) { pitch *= mr / rise; rise = mr; } eave = h - rise; }
    }
    // --- 壁
    const style = { house: 'house', shed: use === 13 ? 'green' : 'blank', aptL: 'house', apt: 'aptE', hotel: 'hotel', green: 'green', factory: 'factory', school: 'school', office: 'office', shop: 'shop', logi: 'logi', mall: 'mall', deck: 'deck', sta: 'sta', staP: 'staP' }[kind];
    let fl = b.st || Math.max(1, Math.round(h / 3.1)); let fh = eave / fl; if (fh < 2.35) fl = Math.max(1, Math.round(eave / 2.7)); if (fh > 4.6 && !['shop', 'factory', 'logi', 'mall', 'sta', 'green'].includes(kind)) fl = Math.max(1, Math.round(eave / 3.4)); if (kind === 'logi') fl = Math.max(2, Math.round(h / 6.5)); if (kind === 'mall') fl = 3; if (kind === 'sta') fl = 3; if (kind === 'shed' || kind === 'green') fl = 1;
    const cw = { house: 2.7, aptL: 2.9, apt: 3.3, hotel: 3.0, factory: 4.6, school: 4.2, logi: 6, mall: 5.5, deck: 6, sta: 4.4, staP: 4.4, office: 3.3, shop: 3.4, shed: 2.7, green: 3 }[kind]; const lit = { house: .42, aptL: .5, apt: .56, hotel: .5, shop: .85, office: .55, school: .12, mall: .95, sta: .95, deck: .6 }[kind] ?? .22;
    const flat = !RR && A > 45 && h > 4 && !['green', 'shed'].includes(kind), wtop = flat ? h : eave; let front = -1, fbest = 0;
    for (let i = 0; i < n; i++) { const a = r[i], c = r[(i + 1) % n], dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz), nz = dx / L; if (L * (nz + .25) > fbest) { fbest = L * (nz + .25); front = i; } }
    W.col = wall; let per = 0;
    for (let i = 0; i < n; i++) {
      const a = r[i], c = r[(i + 1) % n], dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz); if (L < .02) continue; const nx = -dz / L, nz = dx / L; let s = style;
      if (kind === 'apt') s = L < 3.2 ? 'aptE' : nz > .35 || (nz > -.25 && nx > .75 && L > 14) ? 'aptS' : nz < -.35 && L > 8 ? 'aptN' : 'aptE'; if ((kind === 'house' || kind === 'aptL') && nz < -.2) s = 'houseB'; if (kind === 'shop' && i !== front && L < 60 && rand() < .55) s = 'shopB'; if (kind === 'office' && L < 7) s = 'panel'; if (kind === 'sta' && L < 10) s = 'staP';
      if (L < 1.5) s = kind === 'apt' ? 'aptE' : kind === 'sta' || kind === 'mall' ? 'staP' : kind === 'factory' ? 'factory' : 'blank'; const cells = L < 1.5 ? L / cw : Math.max(1, Math.round(L / cw)), u0 = L < 1.5 ? .02 : 0; const S = [SID[s], (seed * 91 + i * .137) % 1, lit, fl]; S[1] = s === 'house' || s === 'houseB' ? seed : S[1]; W.cur.aS = S; const vb = -.5 / (wtop / fl);
      const g0 = b.g - .5; W.quad([a[0], g0, a[1]], [c[0], g0, c[1]], [c[0], b.g + wtop, c[1]], [a[0], b.g + wtop, a[1]], [{ aUv: [u0, vb] }, { aUv: [u0 + cells, vb] }, { aUv: [u0 + cells, fl] }, { aUv: [u0, fl] }]); per += L;
      // --- ベランダ（床・手すり・仕切り）
      if ((kind === 'apt' && s === 'aptS' && L > 4.5) || (kind === 'aptL' && nz > .5 && L > 5) || (kind === 'house' && i === front && L > 6 && fl >= 2 && rand() < .5)) {
        const dep = kind === 'apt' ? 1.55 : kind === 'aptL' ? 1.2 : 1.0, fH = wtop / fl, an = Math.atan2(dz, dx), full = kind !== 'house', LL = full ? L - .1 : Math.min(4.2, L * .5), off = full ? 0 : (rand() - .5) * (L - LL) * .8, mx = (a[0] + c[0]) / 2 + dx / L * off, mz = (a[1] + c[1]) / 2 + dz / L * off; W.cur.aUv = [.2, .2]; W.cur.aS = [SID.panel, seed, 0, 9]; const glass = kind === 'apt' ? (h > 25 ? rand() < .85 : rand() < .45) : rand() < .2;
        for (let f = kind === 'apt' && h > 25 ? 1 : 1; f < fl; f++) { const y = b.g + f * fH; W.col = [wall[0] * .92, wall[1] * .92, wall[2] * .92]; W.box(mx + nx * dep / 2, y - .2, mz + nz * dep / 2, LL, .2, dep, an, true); W.col = glass ? [.46, .58, .55] : f < 3 && h > 30 ? [.30, .38, .47] : wall; W.box(mx + nx * (dep - .06), y, mz + nz * (dep - .06), LL, 1.12, .08, an); W.box(mx - dx / L * (LL / 2 - .04) + nx * dep / 2, y, mz - dz / L * (LL / 2 - .04) + nz * dep / 2, .08, 1.12, dep, an); W.box(mx + dx / L * (LL / 2 - .04) + nx * dep / 2, y, mz + dz / L * (LL / 2 - .04) + nz * dep / 2, .08, 1.12, dep, an); if (glass) { W.col = [.8, .8, .8]; W.box(mx + nx * (dep - .06), y + 1.12, mz + nz * (dep - .06), LL, .06, .1, an); } }
        if (kind === 'apt') { W.col = wall; const m = Math.max(1, Math.round(L / 7)); for (let k = 0; k <= m; k++) { const t = -L / 2 + .15 + (L - .3) * k / m; W.box(mx + dx / L * t + nx * dep * .5, b.g, mz + dz / L * t + nz * dep * .5, .28, wtop, dep + .05, an); } W.col = [wall[0] * .92, wall[1] * .92, wall[2] * .92]; W.box(mx + nx * dep / 2, b.g + wtop - .18, mz + nz * dep / 2, LL, .18, dep, an, true); }
        W.col = wall;
      }
      if (kind === 'shop' && i === front && L > 6) { W.cur.aUv = [.2, .2]; W.cur.aS = [SID.panel, seed, 0, 9]; const pal = [0xc8352c, 0x1f5fa8, 0xe98b1a, 0x2b7d4a, 0x333333, 0xb01f3c, 0x135d8c]; W.col = hex(pal[(rand() * pal.length) | 0]); const an = Math.atan2(dz, dx); W.box((a[0] + c[0]) / 2 + nx * .15, b.g + Math.min(wtop - 1.1, 3.5), (a[1] + c[1]) / 2 + nz * .15, L * .96, .95, .3, an, true); W.col = wall; }
    }
    // --- 屋根
    const Y = b.g + (flat ? h - .65 : eave); if (!RR) {
      const tri = THREE.ShapeUtils.triangulateShape(r.map((p) => new THREE.Vector2(p[0], p[1])), []); const photo = A > 160 && h < 27 && !b.isNew && kind !== 'green'; const inn = flat ? insetRing(r, .22) : r; const qi = b.cx < (R.x0 + R.x1) / 2 ? 0 : 1, qj = b.cz < (R.z0 + R.z1) / 2 ? 0 : 1, T = photo ? C.p[qj * 2 + qi] : Rf; if (photo) C.ps[qj * 2 + qi].push(T.count, bi); T.col = photo ? [1, 1, 1] : kind === 'green' ? [.62, .68, .64] : roofC;
      const o = T.count; for (const p of inn) T.v(p[0], Y, p[1], 0, 1, 0, photo ? { uv: [(p[0] - R.x0) / (R.x1 - R.x0) * 2 - qi, (p[1] - R.z0) / (R.z1 - R.z0) * 2 - qj] } : { aR: [p[0], p[1], 4] }); for (const t of tri) { const [i, j, k] = t; if (cross(r[i], r[j], r[k]) > 0) T.i.push(o + i, o + k, o + j); else T.i.push(o + i, o + j, o + k); }
      if (flat) { W.cur.aUv = [.2, .2]; W.cur.aS = [SID.panel, seed, 0, 9]; W.col = [wall[0] * .9, wall[1] * .9, wall[2] * .9]; const t = b.g + h; for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = r[i], c = r[j], d = inn[j], e = inn[i]; W.quad([a[0], t, a[1]], [c[0], t, c[1]], [d[0], t, d[1]], [e[0], t, e[1]]); W.quad([d[0], Y, d[1]], [e[0], Y, e[1]], [e[0], t, e[1]], [d[0], t, d[1]]); }
        if ((kind === 'apt' || kind === 'hotel') && A > 90 && h > 11) { W.col = [.62, .62, .6]; const m = 1 + (rand() * 3 | 0); for (let k = 0; k < m; k++) { const p = [b.cx + (rand() - .5) * 5, b.cz + (rand() - .5) * 5]; if (pip(p[0], p[1], r)) W.box(p[0], Y, p[1], 1.6 + rand() * 2, 1.1 + rand() * 1.4, 1.4 + rand() * 1.5, Math.atan2(r[1][1] - r[0][1], r[1][0] - r[0][0])); } } }
    } else {
      const mat = b.use === 0 && A > 130 && rand() < .5 ? 2 : rand() < .72 ? 0 : 1, solar = type !== 2 && rand() < .2;
      RR.R.forEach((q, k) => {
        const along = q.w >= q.d, L = along ? q.w : q.d, S = along ? q.d : q.w, an = q.a + (along ? 0 : Math.PI / 2), c = Math.cos(an), s = Math.sin(an), P = (u, y, v) => [q.x + u * c - v * s, b.g + y, q.z + u * s + v * c]; const ov = kind === 'shed' ? .15 : .42, th = .16, hl = L / 2, hs = S / 2; Rf.col = roofC;
        const slope = (p, a0) => { const uv = (z) => ({ aR: [z[0], z[1], mat] }); Rf.quad(p[0], p[1], p[2], p[3], a0.map(uv)); }; const dn = (p) => [p[0], p[1] - th, p[2]];
        const skin = (edge) => { const cc = Rf.col; Rf.col = [cc[0] * .55 + .05, cc[1] * .55 + .05, cc[2] * .55 + .05]; Rf.cur.aR = [0, 0, 9]; for (let i = 0; i < edge.length; i++) { const a = edge[i], d = edge[(i + 1) % edge.length]; Rf.quad(dn(a), dn(d), d, a); } Rf.col = [.55, .53, .5]; Rf.col = cc; };
        W.cur.aUv = [.2, .2]; W.cur.aS = [SID.blank, 0, 0, 9]; W.col = wall;
        if (type === 2) { const rise = S * pitch, e0 = eave - ov * pitch, e1 = eave + rise + ov * pitch; const flip = Math.sin(an) * 0 + Math.cos(an) >= 0 ? 1 : -1; const A1 = P(-hl - ov, flip > 0 ? e1 : e0, -hs - ov), B1 = P(hl + ov, flip > 0 ? e1 : e0, -hs - ov), C1 = P(hl + ov, flip > 0 ? e0 : e1, hs + ov), D1 = P(-hl - ov, flip > 0 ? e0 : e1, hs + ov); slope([D1, C1, B1, A1], [[0, S], [L, S], [L, 0], [0, 0]]); skin([D1, C1, B1, A1]); const hi = -flip * hs, lo = flip * hs, t = eave + rise - .1; const w = [P(-hl, eave, hi), P(hl, eave, hi), P(hl, t, hi), P(-hl, t, hi)]; if (flip > 0) W.quad(w[1], w[0], w[3], w[2]); else W.quad(...w); for (const e of [-1, 1]) { const a = P(e * hl, eave, lo), d = P(e * hl, eave, hi), f = P(e * hl, t, hi); if (e * flip > 0) W.tri(a, d, f); else W.tri(d, a, f); } return; }
        const rise = hs * pitch, e = eave - ov * pitch, top = eave + rise, hip = type === 1 && L > S * .9 && k === 0, rl = hip ? Math.max(0, hl - hs) : hl + ov * .7, O = hs + ov, oL = hip ? hl + ov : hl + ov * .7, sl = Math.hypot(O, rise + ov * pitch);
        const a = P(-oL, e, O), d = P(oL, e, O), f = P(oL, e, -O), g = P(-oL, e, -O), r0 = P(-rl, top, 0), r1 = P(rl, top, 0);
        slope([a, d, r1, r0], [[-oL, sl], [oL, sl], [rl, 0], [-rl, 0]]); slope([f, g, r0, r1], [[-oL, sl], [oL, sl], [rl, 0], [-rl, 0]]);
        if (hip) { Rf.tri(d, f, r1, [{ aR: [-O, sl, mat] }, { aR: [O, sl, mat] }, { aR: [0, 0, mat] }]); Rf.tri(g, a, r0, [{ aR: [-O, sl, mat] }, { aR: [O, sl, mat] }, { aR: [0, 0, mat] }]); skin([a, d, f, g]); }
        else { skin([a, d, r1, r0].slice(0, 2).concat([f, g])); const cc = Rf.col; Rf.col = [.62, .6, .57]; Rf.cur.aR = [0, 0, 9]; for (const m of [[d, r1, f], [g, r0, a]]) { Rf.quad(dn(m[0]), dn(m[1]), m[1], m[0]); Rf.quad(dn(m[1]), dn(m[2]), m[2], m[1]); } Rf.col = cc; W.tri(P(hl, eave, hs), P(hl, eave, -hs), P(hl, top - .12, 0)); W.tri(P(-hl, eave, -hs), P(-hl, eave, hs), P(-hl, top - .12, 0)); }
        // 軒裏
        Rf.col = [.5, .48, .45]; Rf.cur.aR = [0, 0, 9]; Rf.quad(dn(g), dn(f), dn(d), dn(a)); Rf.col = roofC;
        if (solar && k === 0 && L > 6) { const sd = Math.cos(an) >= 0 ? 1 : -1, pw = Math.min(hip ? rl * 2 + 1.2 : L - 1.6, 7), m = (t) => [O * t, e + (top - e) * (1 - t) + .1]; const [v0, y0_] = m(.86), [v1, y1_] = m(.18); if (pw > 2.5) { const w = pw / 2; const p = [P(-w * sd, y0_, v0 * sd), P(w * sd, y0_, v0 * sd), P(w * sd, y1_, v1 * sd), P(-w * sd, y1_, v1 * sd)]; const len = sl * .68; Rf.quad(...p, [[0, 0], [pw, 0], [pw, len], [0, len]].map((q) => ({ aR: [Math.round(pw) / pw * q[0], q[1], 3] }))); } }
      });
    }
    W.cur.aUv = [0, 0];
  }
  const pm = tex.g.map((map) => { const m = new THREE.MeshStandardMaterial({ map, roughness: .9 }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `vec3 pc=texture2D(map,vMapUv).rgb*vec3(1.10,1.02,.86);float pl=dot(pc,vec3(.3,.59,.11));float bs=smoothstep(.10,.55,(pc.b-pc.r)/(pl+.01))*smoothstep(.16,.03,pl);pc=mix(pc,vec3(.17,.17,.165)+pl*.9,bs*.62);pc=mix(pc,vec3(pl),.25);diffuseColor.rgb*=pc;`); }; return m; });
  for (const c of chunks.values()) { const add = (M, mat, idx) => { if (!M.i.length) return; const m = new THREE.Mesh(M.geo(), mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.idx = idx; grp.add(m); list.push(m); }; add(c.w, wm, c.ws); add(c.r, rm, c.rs); c.p.forEach((p, i) => add(p, pm[i], c.ps[i])); }
  // 当たり判定用の升目
  const cell = 24, grid = new Map(); B.forEach((b, i) => { if (b.hide && !b.solid) return; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of b.r) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } for (let i0 = Math.floor(x0 / cell); i0 <= Math.floor(x1 / cell); i0++) for (let j0 = Math.floor(z0 / cell); j0 <= Math.floor(z1 / cell); j0++) { const k = i0 + ',' + j0; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); } });
  D.hit = (x, z) => { for (const i of grid.get(Math.floor(x / cell) + ',' + Math.floor(z / cell)) || []) if (pip(x, z, B[i].r)) return B[i]; return null; };
  D.blocks = (x, z, r) => { const o = new Set(); for (let i = Math.floor((x - r) / cell); i <= Math.floor((x + r) / cell); i++) for (let j = Math.floor((z - r) / cell); j <= Math.floor((z + r) / cell); j++) for (const k of grid.get(i + ',' + j) || []) o.add(B[k]); return [...o]; };
  D.extraPick = []; D.pick = (ray) => { const h = ray.intersectObjects([...list, ...D.extraPick], false)[0]; if (!h) return null; if (h.object.userData.b) return { b: h.object.userData.b, i: -1, p: h.point }; const idx = h.object.userData.idx, v = h.face.a; let bi = -1; for (let i = 0; i < idx.length; i += 2) { if (idx[i] > v) break; bi = idx[i + 1]; } return bi < 0 ? null : { b: B[bi], i: bi, p: h.point }; };
  return { grp, list };
}
