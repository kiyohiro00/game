// 歩く人。形・絵・動きは tools/folk で作る（出どころは tools/folk/CREDITS.md）
// 骨の動きを1枚の絵（骨×コマ）に入れておき、頂点シェーダーで体を曲げる。距離で3段階の細かさに分け、種類ごとにまとめて描く
import * as THREE from 'three';
import { MeshoptDecoder as MD } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const FILES = ['folk.bin', 'folk.webp', 'folk_n.webp'];
const hash = (i, k = 0) => { let t = Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(k + 7, 0x85ebca6b); t = Math.imul(t ^ (t >>> 15), 0x2c1b3c6d); t = Math.imul(t ^ (t >>> 12), 0x297a2d39); return ((t ^ (t >>> 15)) >>> 0) / 4294967296; };
// 服装：w=出てくる割合, t=上着, b=ズボン・スカート（0は「上着と同じ」）, h=髪, x=差し色, z=身長の幅
// a=持ち物がつく割合 [背負う鞄, 斜めがけ, 手提げ, 帽子, マフラー, 眼鏡, マスク], c=持ち物の色
const JEANS = [0x3f5470, 0x2c3a50, 0x55708f, 0x23272e, 0x6f87a0, 0x4a4d52], CHINO = [0x2b2f38, 0x4b4640, 0x8a7a60, 0x33363c, 0x5b5f63], BK = [0x17130f, 0x120f0d, 0x1d1611, 0x0f0e0e], BR = [0x17130f, 0x2a1c12, 0x3a2617, 0x120f0d, 0x241811];
const BAG = [0x1b1c20, 0x23262e, 0x2b2f3f, 0x4a3a2c, 0x5b5f63, 0x3f4a3d], TOTE = [0xd9d0bd, 0x2a2b30, 0x8a6a4a, 0x6b7a86, 0xb9a58c, 0x9a3b34], LAND = [0x9c1f22, 0x6fa3c9, 0xc9788c, 0x5a3a26, 0x8a7aa8], RED = [0x9e171c, 0x9e171c, 0x8f1319, 0x23252a];
const LOOK = {
  suit: { w: 9, t: [0x20242f, 0x2b2d33, 0x1b1c20, 0x3b3f47, 0x262c3d, 0x4a4f5a], b: 0, h: BK, x: [0x2c3f66, 0x6b2430, 0x3c4a44, 0x5a5f72, 0x7a6a45], a: [.25, 0, .5, 0, 0, .35, .2], z: [.96, 1.04] },
  suit50: { w: 7, t: [0x35373d, 0x23262e, 0x4a4743, 0x1f2228], b: 0, h: [0x2b2927, 0x4a4846, 0x1a1816, 0x6a6764], x: [0x5b2a33, 0x2b3c5c, 0x7d7a72, 0x3d5148], a: [0, 0, .7, 0, 0, .5, .15], z: [.95, 1.02] },
  student_m: { w: 8, t: [0xf0f1f0, 0xe9edf2], b: [0x1b1d24, 0x24262c, 0x20283a], h: BK, x: [0x1c1e24, 0x24304a, 0x2b2b2b], a: [.75, 0, 0, 0, 0, .25, .1], z: [.94, 1.04] },
  shirt: { w: 8, t: [0xa9c0d8, 0xe8e8e4, 0x5d7390, 0x7d8a78, 0x34405a, 0xc9bca6, 0x8fa39a, 0xd8cfe0, 0x6b5f56], b: CHINO, h: BK, x: [0x3a2f28, 0x22252b], a: [.3, .3, 0, 0, 0, .35, .15], z: [.95, 1.04] },
  tee: { w: 7, t: [0x26282d, 0xe6e4de, 0x44566b, 0x7b8a72, 0xb5483f, 0x9aa3ab, 0x2f4a3e, 0xd0b46a, 0x6a4f5f, 0x3a4a78], b: JEANS, h: BR, x: [0x23252a, 0x4c5a49, 0x35435c], a: [.35, .3, 0, .25, 0, 0, 0], z: [.96, 1.04] },
  henley: { w: 9, t: [0x9e171c, 0x9e171c, 0x8f1319, 0x33475f, 0x8b8f92], b: JEANS, h: BR, x: [0x9e171c], a: [.25, 0, 0, .25, .5, 0, 0], c: RED, z: [.95, 1.05] },
  elder_m: { w: 6, t: [0xb39a72, 0x7c7a68, 0x9b9a92, 0x5e6b72, 0x8a6f58, 0x4d5a4a, 0xc4b79a], b: [0x4b4238, 0x55585c, 0x3a3d44], h: [0xa09c96, 0x8a8782, 0xbab6b0], x: [0x4c5a48, 0x6b4a44, 0x4f5d73], a: [0, .35, 0, .5, 0, .4, .2], c: [0x4b4a42, 0x2f3440, 0x7a6c56, 0x3a3a3c], z: [.96, 1.04] },
  jogger: { w: 3, t: [0x2f6fb0, 0x24262b, 0xd6dadd, 0xc9502f], b: [0x202226, 0x2b3347], h: BK, x: [0x222222], a: [0, 0, 0, .4], c: [0x1b1c20, 0xd6dadd, 0x2b3347], z: [.96, 1.04] },
  office_f: { w: 8, t: [0x2a2d38, 0x55524f, 0x8b8078, 0x24252b, 0x6d7280, 0x3f4a5f, 0xa39a90], b: 0, h: BR, x: [0xe9e6e0, 0xdfe5ec, 0xefe3dc], a: [0, .75, 0, 0, 0, 0, .25], c: TOTE, z: [.95, 1.05] },
  tee_f: { w: 9, t: [0x9e171c, 0xe9e6df, 0x9db3c4, 0x9e171c, 0xc7b7a6, 0x5c6f5c, 0xd8b9b4, 0x3a4152, 0xcfd8c9], b: JEANS, h: BR, x: [0x9e171c], a: [0, .55, 0, 0, .45, 0, .1], c: RED, z: [.95, 1.05] },
  cardigan: { w: 9, t: [0x8c8274, 0x3a4152, 0xb9ab97, 0x6c5a58, 0x9ba39b, 0xc9c3b8, 0x7a4a48, 0x5f7468, 0x9a8aa0], b: [0x24252a, 0x3a3630, 0x2b3140], h: BR, x: [0xcfc4b2, 0x6b4d38, 0x2c2e33], a: [0, .55, .3, 0, 0, 0, .25], c: TOTE, z: [.95, 1.05] },
  knit: { w: 9, t: [0xcfc5b4, 0xa58f86, 0x7d8794, 0xb8a58a, 0x5b4f55, 0x8a4f4a, 0x44525f, 0xe3dcd0, 0x6f7a5f], b: JEANS, h: BR, x: [0x2a2a2d, 0xe2ddd4], a: [0, .6, .25, 0, 0, .3, .2], c: TOTE, z: [.95, 1.05] },
  student_f: { w: 8, t: [0xd9d3c4, 0x2a3148, 0xc9c0ac], b: [0x27304a, 0x3a3d44, 0x222838], h: BK, x: [0x1c1e24, 0x24304a], a: [.75, 0, 0, 0, 0, 0, .15], z: [.95, 1.04] },
  elder_f: { w: 6, t: [0x7b6a78, 0x8c7f70, 0x5c6470, 0x94747a, 0xa9927c, 0x4f5a58, 0x9a8fa8, 0xb9a9a2, 0x55465a], b: [0x35333a, 0x4a463f, 0x2f343d], h: [0x8d8984, 0x6f6b67, 0x4a4543], x: [0xcfc8bb, 0xb9a5aa], a: [0, 0, .5, .5, 0, 0, .25], c: TOTE, z: [.95, 1.04] },
  boy: { w: 5, t: [0x2f5f8f, 0x8f9aa2, 0x3f6b4f, 0xb04a35, 0x2b3345, 0xd8d4c8, 0xc79a3a], b: JEANS, h: BK, x: [0x17181b, 0x1d2b4c], a: [.6, 0, 0, .35], c: [0x16171a, 0x1d2b52, 0x5a3a26, 0x2f4a3e], z: [.86, 1.06] },
  girl: { w: 5, t: [0xc98a9a, 0x8fa9c4, 0xd8c98f, 0xa58cb5, 0xdedad2, 0x7fa89a, 0xc9705f], b: JEANS, h: BR, x: [0xece8e2, 0xdcd3c8, 0xc9d3dc], a: [.6, 0, 0, .3], c: LAND, z: [.86, 1.08] },
};

function unpack(buf) {
  const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), raw = (o) => new Uint8Array(buf, 4 + n + o[0], o[1]);
  const dec = (o, c, st) => { const t = new Uint8Array(c * st); MD.decodeVertexBuffer(t, c, st, raw(o)); return t.buffer; }, idx = (o) => { const t = new Uint32Array(o[2]); MD.decodeIndexBuffer(new Uint8Array(t.buffer), o[2], 4, raw(o)); return new THREE.BufferAttribute(new Uint16Array(t), 1); };
  const attrs = ([m, p, nn, u, w], v, flat) => {
    const q = new Uint16Array(dec(p, m, 8)), N = new Int8Array(dec(nn, m, 4)), W = new Uint8Array(dec(w, m, 8)), P = new Float32Array(m * 3), K = new Uint8Array(m * 4); for (let i = 0; i < m; i++) { for (let k = 0; k < 3; k++) P[i * 3 + k] = v.lo[k] + q[i * 4 + k] * v.sc; const s = q[i * 4 + 3]; K.set([s & 3, s >> 2 & 1, s >> 3, N[i * 4 + 3]], i * 4); N[i * 4 + 3] = 0; }
    const A = { position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(N, 4, true), aK: new THREE.BufferAttribute(K, 4) }, ib = new THREE.InterleavedBuffer(W, 8); A.aI = new THREE.InterleavedBufferAttribute(ib, 3, 0); A.aW = new THREE.InterleavedBufferAttribute(ib, 2, 4, true);
    if (flat) A.aC = new THREE.BufferAttribute(new Uint8Array(dec(u, m, 4)), 4, true); else A.uv = new THREE.BufferAttribute(new Uint16Array(dec(u, m, 4)), 2, true); return A; };
  return { par: head.par, v: head.v.map((v) => { const a = attrs(v.a, v), f = attrs(v.f, v, true), F = v.nw * v.st.length + v.ni; return { ...v, geo: [[a, idx(v.i[0])], [a, idx(v.i[1])], [f, idx(v.fi)]], J: v.J.map((x) => x / 1e4), Q: new Int16Array(dec(v.q, F * head.par.length, 8)), X: new Int16Array(dec(v.x, F, 8)), F }; }) };
}

// 骨の絵：1行が1コマ、横は骨×3（行列の3行）。周回の最後に先頭のコマをもう1行足し、縦の補間でなめらかにつなぐ
function bones({ par, v }) {
  const NB = par.length, H = v.reduce((s, a) => s + a.F + a.st.length + 1, 0), W = NB * 3, d = new Uint16Array(W * H * 4), hf = THREE.DataUtils.toHalfFloat, R = new Float32Array(NB * 9), P = new Float32Array(NB * 3); let y = 0;
  const row = (a, f) => {
    for (let b = 0; b < NB; b++) {
      const o = (b * a.F + f) * 4, l = 1 / Math.hypot(a.Q[o], a.Q[o + 1], a.Q[o + 2], a.Q[o + 3]), x = a.Q[o] * l, Y = a.Q[o + 1] * l, z = a.Q[o + 2] * l, w = a.Q[o + 3] * l; R.set([1 - 2 * (Y * Y + z * z), 2 * (x * Y - z * w), 2 * (x * z + Y * w), 2 * (x * Y + z * w), 1 - 2 * (x * x + z * z), 2 * (Y * z - x * w), 2 * (x * z - Y * w), 2 * (Y * z + x * w), 1 - 2 * (x * x + Y * Y)], b * 9);
      const p = par[b]; for (let k = 0; k < 3; k++) P[b * 3 + k] = p < 0 ? a.X[f * 4 + k] / 16384 : P[p * 3 + k] + R[p * 9 + k * 3] * (a.J[b * 3] - a.J[p * 3]) + R[p * 9 + k * 3 + 1] * (a.J[b * 3 + 1] - a.J[p * 3 + 1]) + R[p * 9 + k * 3 + 2] * (a.J[b * 3 + 2] - a.J[p * 3 + 2]);
      for (let k = 0; k < 3; k++) { const r = b * 9 + k * 3, t = P[b * 3 + k] - R[r] * a.J[b * 3] - R[r + 1] * a.J[b * 3 + 1] - R[r + 2] * a.J[b * 3 + 2], e = (y * W + b * 3 + k) * 4; d[e] = hf(R[r]); d[e + 1] = hf(R[r + 1]); d[e + 2] = hf(R[r + 2]); d[e + 3] = hf(t); }
    } y++; };
  for (const a of v) { a.rw = a.st.map((_, k) => { const r = y; for (let f = 0; f <= a.nw; f++) row(a, k * a.nw + f % a.nw); return r; }); a.ri = y; for (let f = 0; f <= a.ni; f++) row(a, a.nw * a.st.length + f % a.ni); }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

const VS = /* glsl */`
attribute vec4 aK,iA,iB;attribute vec3 aI;attribute vec2 aW;uniform highp sampler2D tBone,tWho;uniform vec2 uBone;varying vec4 vTint;varying vec3 vSkin;varying vec2 vKR;varying float vHair;
vec4 fkA,fkB,fkC;vec3 fkS;
vec4 fkT(float x,float r){return textureLod(tBone,vec2(x*uBone.x,(r+.5)*uBone.y),0.);}
void folk(){ivec2 w=ivec2(0,int(iB.w+.5));vec3 g=vec3(1.-aW.x-aW.y,aW);fkA=fkB=fkC=vec4(0.);
 for(int k=0;k<3;k++){if(g[k]<.004)continue;float x=aI[k]*3.+.5;if(iB.z<.999){float q=g[k]*(1.-iB.z);fkA+=q*fkT(x,iB.x);fkB+=q*fkT(x+1.,iB.x);fkC+=q*fkT(x+2.,iB.x);}if(iB.z>.001){float q=g[k]*iB.z;fkA+=q*fkT(x,iB.y);fkB+=q*fkT(x+1.,iB.y);fkC+=q*fkT(x+2.,iB.y);}}
 vec4 a=texelFetch(tWho,w,0),b=texelFetch(tWho,w+ivec2(1,0),0),c=texelFetch(tWho,w+ivec2(2,0),0),d=texelFetch(tWho,w+ivec2(3,0),0);float s=.75+a.w*.5;fkS=vec3(s*(.85+b.w*.3),s,s*(.85+b.w*.3));
 int m=int(c.w*255.+.5),i=int(aK.z+.5);if(i==8?((m>>3)&1)==1:i>0&&((m>>(i-1))&1)==0)fkS=vec3(0.);
 vec3 t=aK.x<.5?a.rgb:aK.x<1.5?b.rgb:aK.x<2.5?c.rgb:i>0&&i<8?texelFetch(tWho,w+ivec2(4,0),0).rgb:d.rgb;vTint=vec4(t*t,1.);float k=d.w*2.-1.;vSkin=vec3(1.+k*.10,1.+k*.13,1.+k*.16);vKR=vec2(aK.y,aK.w*.01);vHair=abs(aK.x-2.)<.5?1.:0.;}
vec3 fkTurn(vec3 p){float c=cos(iA.w),s=sin(iA.w);return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);}
vec3 fkPos(vec3 p){vec4 q=vec4(p,1.);return fkTurn(vec3(dot(fkA,q),dot(fkB,q),dot(fkC,q))*fkS)+iA.xyz;}
vec3 fkNor(vec3 n){return fkTurn(vec3(dot(fkA.xyz,n),dot(fkB.xyz,n),dot(fkC.xyz,n)));}`;
const FS = 'varying vec4 vTint;varying vec3 vSkin;varying vec2 vKR;varying float vHair;';
const ALPHA = 'float al=1.;if(vKR.x>.5){vec2 fz=fwidth(vMapUv)*uTex;float lo=max(0.,log2(max(fz.x,fz.y)));al=tx.a*(1.+lo*.3);al=clamp((al-.42)/max(fwidth(al),.0001)+.5,0.,1.);if(al<.02)discard;}';
function mats(tBone, tWho, map, nrm) {
  const un = { tBone: { value: tBone }, tWho: { value: tWho }, uBone: { value: new THREE.Vector2(1 / tBone.image.width, 1 / tBone.image.height) }, uTex: { value: new THREE.Vector2(map.image.width, map.image.height) } };
  const cen = (q) => THREE.ShaderChunk[q].replaceAll('varying vec2', 'centroid varying vec2');   // 縁で絵の外を拾わないように
  const mk = (m, key, far, depth) => { m.customProgramCacheKey = () => 'folk' + key; m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, un); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VS + (far ? 'attribute vec4 aC;varying vec4 vC;' : '')).replace('#include <begin_vertex>', (depth ? 'folk();' : '') + 'vec3 transformed=fkPos(position);' + (far ? 'vC=aC;' : ''));
    if (!depth && !far) { s.vertexShader = s.vertexShader.replace('#include <uv_pars_vertex>', cen('uv_pars_vertex')); s.fragmentShader = s.fragmentShader.replace('#include <uv_pars_fragment>', cen('uv_pars_fragment')); }
    if (!depth) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'folk();vec3 objectNormal=fkNor(normal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FS + 'uniform vec2 uTex;' + (far ? 'varying vec4 vC;' : ''));
    if (depth) { if (!far) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec4 tx=texture2D(map,vMapUv);if(vKR.x>.5&&tx.a<.4)discard;'); return; }
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', (far ? 'vec4 tx=vec4(vC.rgb*vC.rgb,vC.a);float al=1.;' : 'vec4 tx=texture2D(map,vMapUv);' + ALPHA) + 'float dy=max(tx.a,step(.5,vKR.x));diffuseColor=vec4(mix(tx.rgb*vSkin,tx.rgb*4.*vTint.rgb,dy),al);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vKR.y;')
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ?', 'gl_FrontFacing||vKR.x>.5 ?'))
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nfloat sg=vHair*dy>.5?clamp(tx.g*tx.g*12.,.05,1.6)*(1.-.55*vKR.x):.7;material.specularColor*=sg;material.specularColorBlended*=sg;');
  }; return m; };
  const std = () => ({ roughness: 1, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 1 });
  return { near: mk(new THREE.MeshStandardMaterial({ ...std(), map, normalMap: nrm, normalScale: new THREE.Vector2(1, 1), alphaToCoverage: true }), 'near'), far: mk(new THREE.MeshStandardMaterial(std()), 'far', true), dNear: mk(new THREE.MeshDepthMaterial({ map, side: THREE.DoubleSide }), 'dn', false, true), dFar: mk(new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), 'df', true, true) };
}

export async function buildFolk(scene, files, N = 260) {
  await MD.ready; const data = unpack(files['folk.bin']), V = data.v, tBone = bones(data);
  const tx = (img, cs) => { const t = new THREE.Texture(img); t.flipY = false; t.colorSpace = cs; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; };
  // 一人ずつの服の色・背丈・持ち物
  const wsum = V.reduce((s, v) => s + LOOK[v.n].w, 0), kind = new Uint8Array(N), who = new Uint8Array(N * 20), size = new Float32Array(N), c = new THREE.Color(), cnt = V.map(() => 0);
  const pick = (a, r) => a[Math.min(a.length - 1, (r * a.length) | 0)], put = (o, hx, j = 0, s = o) => { c.setHex(hx); if (j) c.offsetHSL((hash(s, 30) - .5) * .035, (hash(s, 31) - .5) * .08, 0); c.toArray(tmp); for (let k = 0; k < 3; k++) who[o + k] = Math.round(Math.sqrt(Math.min(1, tmp[k] * (1 + j))) * 255); }, tmp = [0, 0, 0];
  for (let i = 0; i < N; i++) {
    let r = ((i * .61803398875 + .13) % 1) * wsum, k = 0; while (k < V.length - 1 && (r -= LOOK[V[k].n].w) > 0) k++; kind[i] = k; dress(i, k, cnt[k]++); }
  // 同じ種類の何人目か(q)で色を順に散らし、同じ服が並びにくくする
  function dress(i, k, q = i) { const L = LOOK[V[k].n], o = i * 20, r = (n, p) => (q * p + hash(k, n)) % 1, t = pick(L.t, r(1, .61803)), h = L.z[0] + (L.z[1] - L.z[0]) * (hash(i, 2) + hash(i, 3)) / 2, j = (hash(i, 4) - .5) * .3; size[i] = h; put(o, t, j); put(o + 4, L.b ? pick(L.b, r(5, .75488)) : t, L.b ? (hash(i, 6) - .5) * .3 : j, L.b ? o + 4 : o); put(o + 8, pick(L.h, r(7, .56984))); put(o + 12, L.x ? pick(L.x, r(8, .41421)) : t);
    who[o + 3] = Math.round((h - .75) * 510); who[o + 7] = Math.round((.94 + hash(i, 9) * .14 - .85) / .3 * 255); const f = (L.a || []).reduce((m, p, b) => m | (hash(i, 20 + b) < p ? 1 << b : 0), 0); who[o + 11] = f & 1 ? f & ~2 : f & 2 ? f & ~4 : f; who[o + 15] = Math.round(hash(i, 10) * 255); put(o + 16, pick(L.c || BAG, r(14, .73205)), (hash(i, 15) - .5) * .3); }
  const tWho = new THREE.DataTexture(who, 5, N, THREE.RGBAFormat, THREE.UnsignedByteType); tWho.needsUpdate = true;
  const M = mats(tBone, tWho, tx(files['folk.webp'], THREE.SRGBColorSpace), tx(files['folk_n.webp'], THREE.NoColorSpace)), root = new THREE.Group(); root.name = 'folk'; scene.add(root);
  const sets = V.map((v, k) => v.geo.map(([A, ix], l) => {
    const g = new THREE.InstancedBufferGeometry(); for (const a in A) g.setAttribute(a, A[a]); g.setIndex(ix); const ib = new THREE.InstancedInterleavedBuffer(new Float32Array(Math.max(1, cnt[k]) * 8), 8); ib.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', new THREE.InterleavedBufferAttribute(ib, 4, 0)); g.setAttribute('iB', new THREE.InterleavedBufferAttribute(ib, 4, 4)); g.instanceCount = 0;
    const m = new THREE.Mesh(g, l < 2 ? M.near : M.far); m.customDepthMaterial = l < 2 ? M.dNear : M.dFar; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.visible = false; root.add(m); return { m, ib, a: ib.array, n: 0 }; }));
  // 状態: 位置・向き・速さ・歩きの位相・立ち姿の位相・立ち姿の割合
  const S = new Float32Array(N * 8), vis = new Uint8Array(N); for (let i = 0; i < N; i++) { S[i * 8 + 5] = hash(i, 11); S[i * 8 + 6] = hash(i, 12); }
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sp = new THREE.Sphere(), g = {
    N, on: true, root, mats: M, tris: V.map((v) => v.geo.map((q) => q[1].count / 3)), px: null, stat: [0, 0, 0],
    kinds: V.map((v) => ({ name: v.n, sex: v.sex, height: v.h, speed: v.st.at(-1) / v.sec.at(-1), stride: v.st.at(-1) })), kindOf: (i) => kind[i],
    set(i, x, y, z, h, v) { const o = i * 8; vis[i] = 1; S[o] = x; S[o + 1] = y; S[o + 2] = z; S[o + 3] = h; S[o + 4] = v; },
    hide(i) { vis[i] = 0; },
    // すぐに立ち止まった姿にする（seed で姿勢のずれを変える）。次に速さのある set が来ると歩き出す
    stand(i, seed = 0) { const o = i * 8; S[o + 4] = 0; S[o + 7] = 1; S[o + 6] = hash(i, 13 + seed); },
    update(dt, cam) {
      root.visible = g.on; if (!g.on) return; dt = Math.min(dt, .1); for (const s of sets) for (const l of s) l.n = 0; g.stat.fill(0);
      cam.updateMatrixWorld(); fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const e = cam.matrixWorld.elements, f = cam.projectionMatrix.elements[5] * .5 * (g.px || innerHeight * Math.min(devicePixelRatio || 1, 2)), kb = 1 - Math.exp(-dt * 5);
      for (let i = 0; i < N; i++) {
        const o = i * 8, k = kind[i], v = V[k], s = size[i], sv = S[o + 4], idle = 1 - Math.min(1, Math.max(0, (sv - .04) / .4)); S[o + 7] += (idle * idle * (3 - 2 * idle) - S[o + 7]) * kb; if (S[o + 7] < .002) S[o + 7] = 0; if (S[o + 7] > .998) S[o + 7] = 1;
        const w = v.st.length > 1 && sv > 1.7 ? 1 : 0; S[o + 5] = (S[o + 5] + sv * dt / (v.st[w] * s)) % 1; S[o + 6] = (S[o + 6] + dt / v.isec) % 1; if (!vis[i]) continue;
        const dx = S[o] - e[12], dy = S[o + 1] + .85 - e[13], dz = S[o + 2] - e[14], px = f * v.h * s / Math.max(.3, Math.hypot(dx, dy, dz)); if (px < 2.2) continue; sp.center.set(S[o], S[o + 1] + .9, S[o + 2]); sp.radius = 4.5; if (!fr.intersectsSphere(sp)) continue;
        const l = px > 150 ? 0 : px > 42 ? 1 : 2, q = sets[k][l], p = q.n++ * 8, a = q.a; g.stat[l]++; a[p] = S[o]; a[p + 1] = S[o + 1]; a[p + 2] = S[o + 2]; a[p + 3] = S[o + 3]; a[p + 4] = v.rw[w] + S[o + 5] * v.nw; a[p + 5] = v.ri + S[o + 6] * v.ni; a[p + 6] = S[o + 7]; a[p + 7] = i;
      }
      for (const s of sets) for (const l of s) { l.m.visible = l.n > 0; l.m.geometry.instanceCount = l.n; if (l.n) { l.ib.clearUpdateRanges(); l.ib.addUpdateRange(0, l.n * 8); l.ib.needsUpdate = true; } }
    },
    // 見え方の確認用：歩きの位相を決め打ちする／i番の人の種類（と持ち物）を指定する
    calm(i) { S[i * 8 + 6] = 0; }, heightOf: (i) => V[kind[i]].h * size[i],
    phase(i, p) { S[i * 8 + 5] = p; S[i * 8 + 7] = 0; },
    cast(i, k, gear) { kind[i] = k; dress(i, k); if (gear !== undefined) who[i * 20 + 11] = gear; tWho.needsUpdate = true; } };
  return g;
}
