// 薪・細枝・火口・熾床の見た目
// 木目・樹皮・年輪・焦げ・亀甲状の割れ・赤熱・灰は すべてシェーダで手続き的に描く。
import * as THREE from '../lib/three.module.js';
import { NODES } from './wood.js';

function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; };
}

// ───────── 形状 ─────────
// 長さ1（x: -0.5〜0.5）、太さ1 の単位形状。mesh.scale で実寸にする。
const geoCache = new Map();

function buildSolid(sides, rng, rings, wobble) {
  // sides: [{pts:[[y,z],...], bark:0|1}]  断面を辺グループごとに持つ（グループ境界は稜線として立つ）
  const pos = [], bark = [], cap = [], uv = [], idx = [];
  const ph = [rng()*6.28, rng()*6.28, rng()*6.28, rng()*6.28];
  const ringT = (j) => {
    const x = j/rings - 0.5;
    const s = 1 + wobble*(Math.sin(x*5.1 + ph[0])*0.6 + Math.sin(x*11.3 + ph[1])*0.4);
    const oy = wobble*0.8*Math.sin(x*3.3 + ph[2]), oz = wobble*0.8*Math.sin(x*4.1 + ph[3]);
    return [x, s, oy, oz];
  };
  let per = 0;
  for (const side of sides) {
    const base = pos.length/3, n = side.pts.length, len = [0];
    for (let k = 1; k < n; k++) len.push(len[k - 1] + Math.hypot(side.pts[k][0] - side.pts[k - 1][0], side.pts[k][1] - side.pts[k - 1][1]));
    for (let j = 0; j <= rings; j++) {
      const [x, s, oy, oz] = ringT(j);
      for (let k = 0; k < n; k++) {
        pos.push(x, side.pts[k][0]*s + oy, side.pts[k][1]*s + oz);
        bark.push(side.bark); cap.push(0);
        uv.push(per + len[k], j/rings);
      }
    }
    for (let j = 0; j < rings; j++) for (let k = 0; k < n - 1; k++) {
      const a = base + j*n + k, b = a + 1, c = a + n, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    per += len[n - 1];
  }
  // 木口（両端）
  const loop = [];
  for (const side of sides) for (let k = 0; k < side.pts.length - 1; k++) loop.push(side.pts[k]);
  let cy = 0, cz = 0; for (const p of loop) { cy += p[0]; cz += p[1]; } cy /= loop.length; cz /= loop.length;
  for (const end of [0, rings]) {
    const [x, s, oy, oz] = ringT(end);
    const base = pos.length/3;
    pos.push(x, cy*s + oy, cz*s + oz); bark.push(0); cap.push(1); uv.push(cy, cz);
    for (const p of loop) { pos.push(x, p[0]*s + oy, p[1]*s + oz); bark.push(0); cap.push(1); uv.push(p[0], p[1]); }
    for (let k = 0; k < loop.length; k++) {
      const a = base + 1 + k, b = base + 1 + (k + 1) % loop.length;
      if (end === 0) idx.push(base, a, b); else idx.push(base, b, a);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aBark', new THREE.Float32BufferAttribute(bark, 1));
  g.setAttribute('aCap', new THREE.Float32BufferAttribute(cap, 1));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // 面の向きを外向きに揃える（断面の回り方によって裏返ることがあるため）
  const nrm = g.attributes.normal, p3 = g.attributes.position;
  let out = 0;
  for (let i = 0; i < nrm.count; i++) if (cap.length && cap[i] === 0) out += nrm.getY(i)*(p3.getY(i) - cy) + nrm.getZ(i)*(p3.getZ(i) - cz);
  if (out < 0) {
    for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
    g.setIndex(idx); g.computeVertexNormals();
  }
  return g;
}

function normalizeSides(sides) {
  // 重心を原点に、最大半径を1に
  let cy = 0, cz = 0, n = 0;
  for (const s of sides) for (const p of s.pts) { cy += p[0]; cz += p[1]; n++; }
  cy /= n; cz /= n;
  let m = 0;
  for (const s of sides) for (const p of s.pts) { p[0] -= cy; p[1] -= cz; m = Math.max(m, Math.hypot(p[0], p[1])); }
  for (const s of sides) for (const p of s.pts) { p[0] /= m; p[1] /= m; }
  return sides;
}

function logGeometry(shape) {
  const rng = mulberry(shape);
  const type = rng();
  let sides;
  const jit = (v) => v*(1 + (rng() - 0.5)*0.12);
  if (type < 0.55) {
    // 四つ割り（くさび形）：樹皮の弧＋2つの割り面
    const th = 1.35 + rng()*0.6;
    const arc = [];
    for (let k = 0; k <= 8; k++) { const a = -th/2 + th*k/8; arc.push([Math.cos(a)*jit(1), Math.sin(a)*jit(1)]); }
    const e0 = arc[0], e1 = arc[arc.length - 1];
    const apex = [(rng() - 0.5)*0.12, (rng() - 0.5)*0.12];
    const mid = (a, b) => [(a[0] + b[0])/2 + (rng() - 0.5)*0.1, (a[1] + b[1])/2 + (rng() - 0.5)*0.1];
    sides = [{ pts: arc, bark: 1 }, { pts: [e1, mid(e1, apex), apex], bark: 0 }, { pts: [apex, mid(apex, e0), e0], bark: 0 }];
  } else if (type < 0.82) {
    // 半割り
    const arc = [];
    for (let k = 0; k <= 10; k++) { const a = -Math.PI/2 + Math.PI*k/10; arc.push([Math.cos(a)*jit(1), Math.sin(a)*jit(1)]); }
    const e0 = arc[0], e1 = arc[arc.length - 1];
    sides = [{ pts: arc, bark: 1 }, { pts: [e1, [(rng() - 0.5)*0.12, 0.33], [(rng() - 0.5)*0.12, -0.33], e0], bark: 0 }];
  } else {
    // 丸太（細めの枝）
    const arc = [];
    const base = [];
    for (let k = 0; k < 12; k++) base.push(jit(1));
    for (let k = 0; k <= 12; k++) { const a = Math.PI*2*k/12; const r = base[k % 12]; arc.push([Math.cos(a)*r, Math.sin(a)*r]); }
    sides = [{ pts: arc, bark: 1 }];
  }
  return buildSolid(normalizeSides(sides), rng, 14, 0.05);
}

function kindlingGeometry(shape) {
  const rng = mulberry(shape);
  const n = 4 + (rng() < 0.4 ? 1 : 0);
  const pts = [];
  for (let k = 0; k < n; k++) { const a = Math.PI*2*k/n + (rng() - 0.5)*0.5; const r = 0.75 + rng()*0.35; pts.push([Math.cos(a)*r, Math.sin(a)*r]); }
  const sides = [];
  for (let k = 0; k < n; k++) sides.push({ pts: [pts[k].slice(), pts[(k + 1) % n].slice()], bark: rng() < 0.2 ? 1 : 0 });
  normalizeSides(sides);
  const flat = 0.5 + rng()*0.3;   // 鉈で割った薄い木っ端
  for (const sd of sides) for (const q of sd.pts) q[1] *= flat;
  return buildSolid(sides, rng, 8, 0.10);
}

function tinderGeometry(shape) {
  // フェザースティックの削り屑：くるりと巻いた薄い木のリボンを丸めたかたまり
  const rng = mulberry(shape);
  const pos = [], nor = [], bark = [], cap = [], uv = [], idx = [];
  const curls = 34;
  const A = new THREE.Vector3(), U = new THREE.Vector3(), W = new THREE.Vector3(), P = new THREE.Vector3(), N = new THREE.Vector3(), C = new THREE.Vector3();
  for (let s = 0; s < curls; s++) {
    const a = rng()*6.283, b = Math.acos(2*rng() - 1), rr = 0.75*Math.pow(rng(), 0.6);
    C.set(Math.cos(b)*0.36*rr, Math.sin(b)*Math.cos(a)*rr*0.62 - 0.08, Math.sin(b)*Math.sin(a)*rr*0.8);
    A.set(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize();
    U.set(rng() - 0.5, rng() - 0.5, rng() - 0.5).cross(A).normalize(); W.crossVectors(A, U);
    const rad = 0.18 + rng()*0.26, turns = 0.8 + rng()*1.5, pitch = (rng() - 0.3)*0.34, wdt = 0.07 + rng()*0.12;
    const seg = Math.ceil(turns*14), base = pos.length/3, tone = rng();
    for (let k = 0; k <= seg; k++) {
      const t = k/seg, ang = t*turns*6.283, r = rad*(1 - 0.55*t + 0.9*Math.pow(Math.max(0, t - 0.75), 2));
      N.copy(U).multiplyScalar(Math.cos(ang)).addScaledVector(W, Math.sin(ang));
      P.copy(C).addScaledVector(N, r).addScaledVector(A, pitch*t*turns);
      P.x *= 0.5;   // 長さ方向（x）は ±0.5 に収める
      for (const sg of [-1, 1]) {
        pos.push(P.x + A.x*wdt*sg*0.5, P.y + A.y*wdt*sg, P.z + A.z*wdt*sg);
        { const ox = P.x*1.6 + N.x*0.35, oy = P.y + 0.25 + N.y*0.35, oz = P.z + N.z*0.35, ol = Math.hypot(ox, oy, oz) || 1; nor.push(ox/ol, oy/ol, oz/ol); } bark.push(tone); cap.push(0); uv.push(t, sg*0.5 + 0.5);
      }
    }
    for (let k = 0; k < seg; k++) { const q = base + k*2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aBark', new THREE.Float32BufferAttribute(bark, 1));
  g.setAttribute('aCap', new THREE.Float32BufferAttribute(cap, 1));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export function pieceGeometry(kind, shape) {
  const key = kind + ':' + (kind === 'tinder' ? shape % 3 : shape % 24);
  let g = geoCache.get(key);
  if (!g) {
    g = kind === 'log' ? logGeometry(shape % 24 + 11) : kind === 'kindling' ? kindlingGeometry(shape % 24 + 101) : tinderGeometry(shape % 3 + 7);
    geoCache.set(key, g);
  }
  return g;
}

// ───────── 材質 ─────────
const GLSL_NOISE = /* glsl */`
float wh31(vec3 p){ p = fract(p*vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y)*p.z); }
float wn3(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(mix(wh31(i), wh31(i+vec3(1,0,0)), f.x), mix(wh31(i+vec3(0,1,0)), wh31(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(wh31(i+vec3(0,0,1)), wh31(i+vec3(1,0,1)), f.x), mix(wh31(i+vec3(0,1,1)), wh31(i+vec3(1,1,1)), f.x), f.y), f.z);
}
float wfbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a*wn3(p); p = p*2.02 + vec3(3.1, 1.7, 5.3); a *= 0.5; } return s; }
// 3次元ボロノイ：x=最近点までの距離, y=境界までの近さ, z=セルの乱数
vec3 wvoro(vec3 p, float jit){
  vec3 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++){
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 c = i + g;
    vec3 o = 0.5 + jit*(vec3(wh31(c), wh31(c + 17.3), wh31(c + 41.7)) - 0.5);
    vec3 r = g + o - f;
    float d = dot(r, r);
    if (d < d1){ d2 = d1; d1 = d; id = wh31(c + 7.7); } else if (d < d2) d2 = d;
  }
  return vec3(sqrt(d1), sqrt(d2) - sqrt(d1), id);
}
`;

// ───────── 木肌の焼き込みテクスチャ ─────────
// 16cm 四方で継ぎ目なく繰り返す。R=高さ G=明暗/割れ目 B=升目ごとの乱数/筋 A=細かなむら
const TILE = 0.16;
const TX = { char: { value: null }, wood: { value: null }, bark: { value: null } };
const BAKE_HEAD = /* glsl */`
precision highp float; varying vec2 vUv;
float h2(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
float pn(vec2 p, vec2 per){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f); vec2 a = mod(i, per), b = mod(i + 1.0, per);
  return mix(mix(h2(a), h2(vec2(b.x, a.y)), f.x), mix(h2(vec2(a.x, b.y)), h2(b), f.x), f.y); }
float pf(vec2 p, vec2 per){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a*pn(p, per); p = p*2.0 + 17.0*0.0; per *= 2.0; a *= 0.5; } return s; }
vec3 pv(vec2 p, vec2 per, float jit){ vec2 i = floor(p), f = fract(p); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++){ vec2 g = vec2(float(x), float(y)), c = mod(i + g, per); vec2 o = 0.5 + jit*(vec2(h2(c + 3.1), h2(c + 71.7)) - 0.5); vec2 r = g + o - f; float d = max(abs(r.x), abs(r.y))*0.55 + length(r)*0.45; if (d < d1){ d2 = d1; d1 = d; id = h2(c + 19.3); } else if (d < d2) d2 = d; }
  return vec3(d1, d2 - d1, id); }
`;
const BAKE = {
  char: `void main(){
    vec2 w = vUv + 0.018*vec2(pn(vUv*18.0, vec2(18.0)) - 0.5, pn(vUv*18.0 + 7.0, vec2(18.0)) - 0.5) + 0.006*vec2(pn(vUv*60.0, vec2(60.0)) - 0.5, pn(vUv*60.0 + 5.0, vec2(60.0)) - 0.5);
    vec3 a = pv(w*vec2(8.0, 6.0), vec2(8.0, 6.0), 0.75), b = pv(w*vec2(21.0, 16.0) + 0.5, vec2(21.0, 16.0), 0.95);
    float big = smoothstep(0.02, 0.17, a.y), fine = smoothstep(0.0, 0.13, b.y);
    float grain = pn(vUv*vec2(190.0, 26.0), vec2(190.0, 26.0));
    float dome = 1.0 - 0.35*a.x*a.x;                                        // 升目の上は少し反って盛り上がる
    float hgt = big*(0.62*dome + 0.16*a.z + 0.13*fine + 0.07*grain);
    float deep = 1.0 - smoothstep(0.0, 0.085, a.y), thin = (1.0 - smoothstep(0.0, 0.06, b.y))*0.45;
    gl_FragColor = vec4(hgt, max(deep, thin*big), a.z, pf(vUv*24.0, vec2(24.0))); }`,
  wood: `void main(){
    float wob = pn(vUv*vec2(6.0, 3.0), vec2(6.0, 3.0))*0.030;
    vec2 q = vec2(vUv.x + wob, vUv.y);
    float fib = pn(q*vec2(150.0, 6.0), vec2(150.0, 6.0))*0.55 + pn(q*vec2(330.0, 14.0), vec2(330.0, 14.0))*0.45;
    float ring = 0.5 + 0.5*sin((q.x*13.0 + 0.5*pn(vUv*vec2(4.0, 2.0), vec2(4.0, 2.0)))*6.28318);
    float str = pn(q*vec2(46.0, 2.0), vec2(46.0, 2.0));
    float split = smoothstep(0.80, 0.96, pn(q*vec2(70.0, 3.0) + 9.0, vec2(70.0, 3.0)));     // 割れ肌の段差
    gl_FragColor = vec4(0.45*fib + 0.35*str + 0.20*ring - 0.45*split*0.5 + 0.2, 0.30 + 0.42*fib + 0.28*ring, smoothstep(0.55, 0.9, str), pf(vUv*30.0, vec2(30.0))); }`,
  bark: `void main(){
    // 縦に長い稜と、深く細い溝。ところどころ横にひびが入る
    vec2 q = vUv + vec2(0.030*(pn(vUv*vec2(7.0, 5.0), vec2(7.0, 5.0)) - 0.5) + 0.010*(pn(vUv*vec2(24.0, 16.0), vec2(24.0, 16.0)) - 0.5), 0.0);
    float r1 = 1.0 - abs(2.0*pn(q*vec2(15.0, 3.0), vec2(15.0, 3.0)) - 1.0), r2 = 1.0 - abs(2.0*pn(q*vec2(31.0, 6.0) + 4.0, vec2(31.0, 6.0)) - 1.0);
    float groove = max(pow(r1, 5.0), 0.55*pow(r2, 7.0));
    float cross = 0.5*pow(1.0 - abs(2.0*pn(q*vec2(9.0, 26.0) + 2.0, vec2(9.0, 26.0)) - 1.0), 12.0);
    float n = pf(vUv*vec2(44.0, 12.0), vec2(44.0, 12.0)), f = pn(vUv*vec2(180.0, 50.0), vec2(180.0, 50.0));
    float h = clamp(1.0 - groove - cross, 0.0, 1.0);
    gl_FragColor = vec4(h*(0.70 + 0.30*n) + 0.05*f, smoothstep(0.15, 0.9, h)*(0.30 + 0.75*n)*(0.8 + 0.2*f), smoothstep(0.50, 0.70, pf(vUv*7.0, vec2(7.0))), f); }`,
};
export function initWoodTextures(renderer) {
  const S = 1024, sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); sc.add(q);
  for (const k of ['char', 'wood', 'bark']) {
    const rt = new THREE.WebGLRenderTarget(S, S, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()) });
    q.material = new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: BAKE_HEAD + BAKE[k], depthTest: false, blending: THREE.NoBlending });
    renderer.setRenderTarget(rt); renderer.render(sc, cam); q.material.dispose(); TX[k].value = rt.texture;
  }
  renderer.setRenderTarget(null);
}

const VERT_PARS = /* glsl */`
attribute float aBark;
attribute float aCap;
uniform float uLen, uTexOff, uR0, uSeed;
varying vec2 vTx;
uniform float uNodeRad[${NODES}];
varying vec3 vObj;
varying float vT, vBark, vCap;
float nodeLerpV(float arr[${NODES}], float t){
  float f = clamp(t, 0.0, 1.0)*${(NODES - 1).toFixed(1)};
  int i = int(min(floor(f), ${(NODES - 2).toFixed(1)}));
  return mix(arr[i], arr[i+1], f - float(i));
}
`;
const VERT_BEGIN = /* glsl */`
float tt = position.x + 0.5;
transformed.yz *= nodeLerpV(uNodeRad, tt);
vObj = vec3(tt*uLen + uTexOff, position.yz*uR0);
vT = tt; vBark = aBark; vCap = aCap;
vTx = aCap > 0.5 ? uv*uR0 : vec2(uv.x*uR0, tt*uLen + uTexOff);
`;

const FRAG_PARS = /* glsl */`
uniform float uTime, uSeed, uKind, uR0;
uniform float uNodeChar[${NODES}], uNodeHeat[${NODES}], uNodeAsh[${NODES}];
uniform sampler2D tChar, tWood, tBark;
varying vec3 vObj;
varying vec2 vTx;
varying float vT, vBark, vCap;
float gRough; vec3 gEmis; vec2 gSlope;
${GLSL_NOISE}
float nodeLerp(float arr[${NODES}], float t){
  float f = clamp(t, 0.0, 1.0)*${(NODES - 1).toFixed(1)};
  int i = int(min(floor(f), ${(NODES - 2).toFixed(1)}));
  return mix(arr[i], arr[i+1], f - float(i));
}
// 高さの傾き（メートルあたり）。amp は凹凸の深さ（メートル）
vec2 slope(sampler2D t, vec2 uv, float amp, float cs){
  float e = 1.5/1024.0, h = texture2D(t, uv).r;
  return vec2(texture2D(t, uv + vec2(e, 0.0)).r - h, texture2D(t, uv + vec2(0.0, e)).r - h)*amp/(e*${TILE.toFixed(3)}/cs);
}
`;

const FRAG_COLOR = /* glsl */`
{
  vec2 so = fract(vec2(uSeed*0.1371, uSeed*0.0713));
  vec2 uvm = vTx/${TILE.toFixed(3)} + so;
  vec3 Q = vObj + vec3(so*3.0, so.x);                  // 値の小さな座標（桁落ちさせない）
  vec3 alb; float rough = 0.86; vec2 sl = vec2(0.0);
  if (uKind > 1.5) {
    // 火口（削り屑）
    alb = mix(vec3(0.46, 0.29, 0.13), vec3(0.72, 0.53, 0.29), vBark);
    alb *= 0.70 + 0.55*wn3(Q*vec3(60.0, 400.0, 400.0));
    alb *= 0.55 + 0.45*smoothstep(-0.6, 0.7, vObj.y/uR0);     // かたまりの奥は暗い
    rough = 1.0;
  } else if (vCap > 0.5) {
    // 木口：年輪と放射状の干割れ、のこぎりの跡
    float rr = length(vObj.yz)/uR0, w = wn3(Q*55.0);
    float ring = 0.5 + 0.5*sin(rr*38.0 + w*4.0 + so.x*9.0);
    alb = mix(vec3(0.42, 0.265, 0.13), vec3(0.62, 0.45, 0.26), ring*0.8 + 0.2*w);
    float ang = atan(vObj.z, vObj.y);
    float crk = smoothstep(0.80, 0.98, wn3(vec3(ang*4.0, so.x*20.0, 2.0)))*smoothstep(0.15, 0.7, rr);
    alb *= (1.0 - 0.8*crk)*(0.78 + 0.35*texture2D(tWood, vObj.yz*9.0 + so).a);
    alb = mix(alb, vec3(0.10, 0.07, 0.05), smoothstep(0.93, 1.0, rr)*vBark);
    rough = 0.93;
  } else if (vBark > 0.5 && uKind < 0.5) {
    vec4 t = texture2D(tBark, uvm);
    alb = mix(vec3(0.030, 0.022, 0.017), vec3(0.235, 0.180, 0.135), t.g);
    alb = mix(alb, vec3(0.17, 0.20, 0.14), t.b*0.45*smoothstep(0.3, 0.7, t.r));      // 地衣・苔
    alb *= 0.8 + 0.4*t.a;
    sl = slope(tBark, uvm, 0.0036, 1.0); rough = 0.96;
  } else {
    // 割り面：繊維に沿った筋と段差
    vec4 t = texture2D(tWood, uvm);
    alb = mix(vec3(0.38, 0.235, 0.110), vec3(0.70, 0.525, 0.310), t.g);
    alb = mix(alb, vec3(0.34, 0.180, 0.080), t.b*0.45);
    alb *= 0.82 + 0.36*t.a;
    if (uKind > 0.5 && vBark > 0.5) alb *= vec3(0.42, 0.34, 0.29);
    sl = slope(tWood, uvm, uKind < 0.5 ? 0.00075 : 0.0004, 1.0); rough = 0.80;
  }
  // 焦げ：縁を崩しながら、きつね色 → 黒
  float ch = nodeLerp(uNodeChar, vT), heat = nodeLerp(uNodeHeat, vT), ash = nodeLerp(uNodeAsh, vT);
  float cs = uKind < 0.5 ? 1.0 : 2.0;                  // 細いものほど細かく割れる
  vec2 uvc = uvm*cs;
  vec4 c = texture2D(tChar, uvc);
  float low = texture2D(tChar, uvm*0.31 + 0.37).a;     // ゆるいむら
  float cn = mix(low, c.a, 0.35);
  float toast = smoothstep(0.0, 0.5, ch*1.5 - cn*0.55), black = smoothstep(0.25, 0.75, ch*1.7 - cn*0.85);
  alb = mix(alb, alb*vec3(0.34, 0.2, 0.1), toast);
  alb = mix(alb, mix(vec3(0.010, 0.009, 0.009), vec3(0.040, 0.037, 0.036), c.r), black);
  sl = mix(sl, slope(tChar, uvc, uKind < 0.5 ? 0.0030 : 0.0011, cs), black);
  rough = mix(rough, 0.46 + 0.30*c.b, black);          // 炭の上面はわずかに艶がある
  // 灰：炎が去った面に、白くうっすら残る。割れ目の縁に厚い
  float film = smoothstep(0.42, 0.95, heat);           // 炎が去った熾には、薄い灰の膜がかかる
  float am = black*smoothstep(0.42, 0.80, c.a*0.75 + max(ash*0.75, film*0.34*(0.6 + 0.8*low)) - 0.10 + 0.10*c.b);
  // 赤熱：熱のこもる割れ目の底から。熾になると面が、まだらに、ゆっくり明滅しながら光る
  float slow = wn3(vec3(vObj.x*26.0, (vObj.y + vObj.z)*30.0, uTime*0.22 + so.y*9.0));
  float pulse = 0.70 + 0.30*wn3(vec3(vObj.xy*40.0, vObj.z*40.0 + uTime*0.6)) + 0.08*sin(uTime*5.0 + c.b*40.0);
  float patchy = smoothstep(0.42, 0.86, low*0.80 + slow*0.55 + (heat - 0.75)*0.34);
  float seam = c.g*(0.35 + 0.65*patchy)*smoothstep(0.03, 0.35, heat);
  float face = patchy*smoothstep(0.34, 1.05, heat + (c.b - 0.5)*0.30)*(1.0 - 0.45*c.r);
  float gl = black*(seam*(0.45 + 0.50*heat) + face*0.80*heat)*pulse*(1.0 - 0.80*am);
  gl = gl/(1.0 + 0.40*gl);
  if (uKind > 1.5) gl = heat*black*pulse*(0.35 + 0.9*slow)*0.9;
  vec3 hot = mix(vec3(1.0, 0.055, 0.004), vec3(1.0, 0.20, 0.022), smoothstep(0.10, 0.60, gl));
  hot = mix(hot, vec3(1.0, 0.42, 0.10), smoothstep(0.65, 1.45, gl));
  alb = mix(alb, vec3(0.40, 0.385, 0.37), am*0.80);
  rough = mix(rough, 1.0, am); sl *= 1.0 - 0.35*am;
  diffuseColor.rgb = alb;
  gRough = rough;
  gSlope = sl;
  gEmis = hot*(gl*gl*5.2 + gl*0.10);
}
`;

const FRAG_BUMP = /* glsl */`
{
  // 表面に沿った座標(vTx)の勾配から、傾きぶん法線を倒す
  vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
  vec2 s0 = dFdx(vTx), s1 = dFdy(vTx);
  vec3 a = cross(q1, normal), b = cross(normal, q0);
  vec3 Tn = a*s0.x + b*s1.x, Bn = a*s0.y + b*s1.y;
  float dd = max(dot(Tn, Tn), dot(Bn, Bn));
  if (uKind > 1.5) normal = normalize(vNormal);        // 薄い削り屑は光が透けるので、表裏で明るさを変えない
  else if (dd > 0.0) { float k = inversesqrt(dd); vec2 sl = clamp(gSlope, -2.2, 2.2); normal = normalize(normal - (Tn*sl.x + Bn*sl.y)*k*0.75); }
}
`;

function patch(shader, uniforms) {
  Object.assign(shader.uniforms, uniforms);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\n' + VERT_PARS)
    .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + VERT_BEGIN);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\n' + FRAG_PARS)
    .replace('#include <color_fragment>', '#include <color_fragment>\n' + FRAG_COLOR)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = gRough;')
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + FRAG_BUMP)
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += gEmis;');
}

const timeU = { value: 0 };
export function setLogTime(t) { timeU.value = t; }

export function makePieceMaterial(kind, opts = {}) {
  const u = {
    tChar: TX.char, tWood: TX.wood, tBark: TX.bark,
    uTime: timeU,
    uSeed: { value: opts.seed || 0 },
    uKind: { value: kind === 'log' ? 0 : kind === 'kindling' ? 1 : 2 },
    uLen: { value: opts.L || 0.36 }, uTexOff: { value: opts.texOff || 0 }, uR0: { value: opts.r0 || 0.04 },
    uNodeRad: { value: new Float32Array(NODES).fill(1) },
    uNodeChar: { value: new Float32Array(NODES) },
    uNodeHeat: { value: new Float32Array(NODES) },
    uNodeAsh: { value: new Float32Array(NODES) },
  };
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, side: kind === 'tinder' ? THREE.DoubleSide : THREE.FrontSide });
  m.userData.u = u;
  m.onBeforeCompile = (shader) => patch(shader, u);
  m.customProgramCacheKey = () => 'takibi-wood3';
  return m;
}

// 薪1本ぶんのメッシュ
export class PieceView {
  constructor(piece) {
    this.piece = piece;
    this.mat = makePieceMaterial(piece.kind, { seed: piece.seed, L: piece.L, texOff: piece.texOff, r0: piece.r0 });
    this.mesh = new THREE.Mesh(pieceGeometry(piece.kind, piece.shape), this.mat);
    this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    this.mesh.userData.piece = piece;
    this.sync();
  }
  sync() {
    const p = this.piece, m = this.mesh, u = this.mat.userData.u;
    m.position.copy(p.p0).add(p.p1).multiplyScalar(0.5);
    _d.copy(p.p1).sub(p.p0).normalize();
    _q.setFromUnitVectors(_x, _d);
    _q2.setFromAxisAngle(_x, p.roll);
    m.quaternion.copy(_q).multiply(_q2);
    let mean = 0; for (let i = 0; i < NODES; i++) mean += p.rad[i]; mean /= NODES;
    m.scale.set(p.L, mean, mean);
    u.uLen.value = p.L;
    for (let i = 0; i < NODES; i++) {
      u.uNodeRad.value[i] = p.rad[i]/mean;
      u.uNodeChar.value[i] = p.charVis[i];
      const hot = Math.max(Math.min(1.6, p.glow[i]), 0.22*Math.min(1, Math.max(0, (p.T[i] - 480)/450)));
      u.uNodeHeat.value[i] += (hot - u.uNodeHeat.value[i])*0.2;
      u.uNodeAsh.value[i] = p.ash[i];
    }
  }
  dispose() { this.mat.dispose(); }
}
const _d = new THREE.Vector3(), _x = new THREE.Vector3(1, 0, 0), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();

// 置き場などに飾る、燃えない薪
export function staticPiece(kind, shape, L, r, seed) {
  const mat = makePieceMaterial(kind, { seed, L, r0: r });
  const mesh = new THREE.Mesh(pieceGeometry(kind, shape), mat);
  mesh.userData.mat = mat;
  mesh.scale.set(L, r, r);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}

// ───────── 熾床（おきどこ） ─────────
export function makeEmberBed() {
  const g2 = new THREE.PlaneGeometry(0.96, 0.96, 96, 96);
  g2.rotateX(-Math.PI/2);
  const u = {
    tChar: TX.char, uTime: timeU, uBedH: { value: 0.006 }, uBedE: { value: 0 }, uCoal: { value: 0 }, uAsh: { value: 0 }, uBlow: { value: 0 },
  };
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, transparent: true });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uBedH; varying vec2 vXZ; varying float vH;
        float bh21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
        float bn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(bh21(i), bh21(i+vec2(1,0)), f.x), mix(bh21(i+vec2(0,1)), bh21(i+vec2(1,1)), f.x), f.y); }`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vXZ = position.xz;
        float r2 = dot(position.xz, position.xz);
        float lump = 0.6 + 0.8*bn2(position.xz*26.0) + 0.3*bn2(position.xz*70.0);
        vH = uBedH*exp(-r2/0.075);
        transformed.y += vH*lump + 0.002;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D tChar; uniform float uTime, uBedE, uCoal, uAsh, uBlow; varying vec2 vXZ; varying float vH;
        vec3 bEmis; vec2 bSlope;
        ${GLSL_NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          float r = length(vXZ);
          float fade = 1.0 - smoothstep(0.36, 0.47, r + 0.04*wn3(vec3(vXZ*14.0, 1.0)));
          vec3 P = vec3(vXZ.x, 0.0, vXZ.y);
          float n = wfbm(P*30.0), n2 = wfbm(P*110.0 + 9.0);
          // 焼けた土 → 灰
          vec3 soil = vec3(0.022, 0.017, 0.013)*(0.6 + 0.9*n);
          vec3 ashc = mix(vec3(0.16, 0.155, 0.15), vec3(0.42, 0.41, 0.39), n2);
          float ashAmt = clamp(uAsh*2.2 + uCoal*0.6, 0.0, 1.0)*exp(-r*r/0.06);
          vec3 alb = mix(soil, ashc, smoothstep(0.2, 0.8, ashAmt + n*0.5 - 0.25));
          // 熾：ボロノイの塊ごとに温度が違う
          // 大小の炭のかけらが敷きつめられている。すき間の奥ほど熱く、上面は灰をかぶる
          vec2 w = 0.010*vec2(wn3(P*38.0) - 0.5, wn3(P*38.0 + 7.0) - 0.5);
          vec2 u1 = (vXZ + w*1.6)/0.19, u2 = (vXZ*mat2(0.8, -0.6, 0.6, 0.8) + w)/0.095 + 0.31;
          vec4 c1 = texture2D(tChar, u1), c2 = texture2D(tChar, u2);
          float cov = clamp(uCoal*2.4, 0.0, 1.0)*exp(-r*r/0.05);
          float edge = wfbm(P*46.0); float isCoal = smoothstep(0.34, 0.58, cov*1.05 + (edge - 0.45)*0.85 - 0.02);
          float hgt = c1.r*0.65 + c2.r*0.35, gap = 1.0 - smoothstep(0.10, 0.62, hgt);
          float slow = wn3(vec3(vXZ*11.0, uTime*0.16)), quick = wn3(vec3(vXZ*42.0, uTime*0.7));
          float pulse = 0.62 + 0.55*slow + 0.18*(quick - 0.5);
          float heat = uBedE*(0.45 + 0.75*c1.b)*pulse*(1.0 + uBlow*0.55);
          float ashTop = smoothstep(0.30, 0.72, c2.a*0.55 + hgt*0.55 - heat*0.30 + 0.08);
          float gl = isCoal*heat*(gap*0.95*(0.35 + 0.65*edge*1.6) + (1.0 - ashTop)*(0.16 + 0.30*(1.0 - hgt)) + 0.03);
          gl = gl/(1.0 + 0.38*gl);
          alb = mix(alb, vec3(0.016, 0.015, 0.0145), isCoal);
          alb = mix(alb, mix(vec3(0.19, 0.185, 0.18), vec3(0.36, 0.35, 0.34), c2.a), isCoal*ashTop*0.85);
          vec3 hot = mix(vec3(1.0, 0.045, 0.003), vec3(1.0, 0.185, 0.020), smoothstep(0.10, 0.60, gl));
          hot = mix(hot, vec3(1.0, 0.40, 0.09), smoothstep(0.65, 1.35, gl));
          bEmis = hot*gl*gl*5.0;
          { vec2 e = vec2(1.5/1024.0, 0.0);
            vec2 g1 = vec2(texture2D(tChar, u1 + e.xy).r - c1.r, texture2D(tChar, u1 + e.yx).r - c1.r)/(e.x*0.19), g2 = vec2(texture2D(tChar, u2 + e.xy).r - c2.r, texture2D(tChar, u2 + e.yx).r - c2.r)/(e.x*0.095);
            bSlope = isCoal*(g1*0.0070 + (mat2(0.8, -0.6, 0.6, 0.8)*g2)*0.0030); }
          diffuseColor.rgb = alb;
          diffuseColor.a = fade;
        }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 s0 = dFdx(vXZ), s1 = dFdy(vXZ);
          vec3 a = cross(q1, normal), b = cross(normal, q0), Tn = a*s0.x + b*s1.x, Bn = a*s0.y + b*s1.y; float dd = max(dot(Tn, Tn), dot(Bn, Bn));
          if (dd > 0.0) { vec2 sl = clamp(bSlope, -2.0, 2.0); normal = normalize(normal - (Tn*sl.x + Bn*sl.y)*inversesqrt(dd)*0.8); }
        }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += bEmis;');
  };
  const mesh = new THREE.Mesh(g2, m);
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  mesh.userData.u = u;
  return mesh;
}

// ───────── 熾の塊 ─────────
// 燃え崩れた薪は、ごろりとした炭の塊になって熾床に残る。奥のすき間ほど強く光り、上面は灰をかぶる。
export class EmberChunks {
  constructor(scene, max = 150) {
    this.max = max;
    const g = new THREE.IcosahedronGeometry(1, 3);
    const p = g.attributes.position, nr = g.attributes.normal;
    // 角の取れた、ややつぶれた木片。割れて欠けた面をいくつか持つ
    const cuts = [[0.75, 0.35, 0.56, 0.74], [-0.55, 0.62, -0.56, 0.72], [0.1, -0.5, 0.86, 0.78], [-0.82, -0.2, 0.53, 0.80], [0.35, 0.86, -0.36, 0.76]];
    const shape = (x, y, z, o) => {
      const l = Math.hypot(x, y, z); x /= l; y /= l; z /= l;
      let r = 1/Math.pow(Math.pow(Math.abs(x), 3.4) + Math.pow(Math.abs(y), 3.4) + Math.pow(Math.abs(z), 3.4), 1/3.4);
      for (const c of cuts) { const d = x*c[0] + y*c[1] + z*c[2]; if (d > 0.05) { const m = c[3]/d; const h = Math.max(0.10 - Math.abs(r - m), 0)/0.10; r = Math.min(r, m) - h*h*0.025; } }
      r *= 1 + 0.05*Math.sin(x*7 + 1)*Math.sin(y*6 + 2)*Math.sin(z*8) + 0.025*Math.sin(x*17)*Math.sin(z*15 + y*9);
      return o.set(x*r*1.18, y*r*0.72, z*r*0.92);
    };
    { const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), D = new THREE.Vector3(), T1 = new THREE.Vector3(), T2 = new THREE.Vector3();
      for (let k = 0; k < p.count; k++) {
        D.set(p.getX(k), p.getY(k), p.getZ(k)).normalize(); T1.set(-D.z, 0, D.x); if (T1.lengthSq() < 1e-4) T1.set(1, 0, 0); T1.normalize(); T2.crossVectors(D, T1);
        shape(D.x, D.y, D.z, A); shape(D.x + T1.x*0.05, D.y + T1.y*0.05, D.z + T1.z*0.05, B); shape(D.x + T2.x*0.05, D.y + T2.y*0.05, D.z + T2.z*0.05, C);
        B.sub(A); C.sub(A); B.cross(C).normalize(); if (B.dot(D) < 0) B.negate(); p.setXYZ(k, A.x, A.y, A.z); nr.setXYZ(k, B.x, B.y, B.z);
      } }
    this.heat = new Float32Array(max); this.seed = new Float32Array(max);
    g.setAttribute('aHeat', new THREE.InstancedBufferAttribute(this.heat, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(this.seed, 1).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = timeU; sh.uniforms.tChar = TX.char;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aHeat; attribute float aSeed; varying float vHeat; varying float vSeed; varying vec3 vLoc; varying vec3 vLN; varying float vUpN;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHeat = aHeat; vSeed = aSeed; vLoc = position; vLN = normal;\n#ifdef USE_INSTANCING\nvUpN = normalize(mat3(instanceMatrix)*normal).y;\n#else\nvUpN = normal.y;\n#endif');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform sampler2D tChar; uniform float uTime; varying float vHeat; varying float vSeed; varying vec3 vLoc; varying vec3 vLN; varying float vUpN; vec3 cEmis; float cRough;
          ${GLSL_NOISE}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          {
            // 炭の肌を三方向から貼る
            vec3 an = pow(abs(vLN), vec3(4.0)); an /= an.x + an.y + an.z; vec2 so = fract(vec2(vSeed*0.37, vSeed*0.73));
            vec4 c = texture2D(tChar, vLoc.zy*0.21 + so)*an.x + texture2D(tChar, vLoc.xz*0.21 + so.yx)*an.y + texture2D(tChar, vLoc.xy*0.21 + so + 0.5)*an.z;
            vec3 P = vLoc*1.7 + vec3(so*9.0, so.x*5.0);
            float n = wfbm(P), slow = wn3(vec3(P.xy*0.7, uTime*0.18 + so.y*7.0));
            // 上面は灰をかぶって暗く、下や横のすき間ほど熱がこもる
            float ash = smoothstep(0.05, 0.70, vUpN*0.9 + 0.55*n + 0.25*c.r - 0.35)*(1.0 - 0.55*smoothstep(0.8, 1.7, vHeat));
            float low2 = 1.0 - smoothstep(-0.7, 0.75, vUpN);
            float gl = vHeat*(0.55 + 0.6*slow)*(0.14 + 0.80*low2 + 0.65*c.g*smoothstep(0.15, 0.6, vHeat))*(1.0 - 0.80*ash)*(0.55 + 0.9*n);
            gl = gl/(1.0 + 0.42*gl);
            vec3 hot = mix(vec3(1.0, 0.045, 0.003), vec3(1.0, 0.185, 0.020), smoothstep(0.10, 0.60, gl));
            hot = mix(hot, vec3(1.0, 0.40, 0.09), smoothstep(0.65, 1.35, gl));
            cEmis = hot*gl*gl*4.4;
            vec3 coal = mix(vec3(0.010, 0.0095, 0.009), vec3(0.036, 0.034, 0.033), c.r);
            diffuseColor.rgb = mix(coal, mix(vec3(0.070, 0.068, 0.066), vec3(0.185, 0.180, 0.174), c.a), ash*0.85);
          }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += cEmis;');
    };
    this.mesh = new THREE.InstancedMesh(g, m, max);
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.castShadow = false; this.mesh.receiveShadow = true;
    scene.add(this.mesh);
    this.items = [];
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._p = new THREE.Vector3(); this._e = new THREE.Euler();
  }
  spawn(x, y, z, size, hearth, count = 0) {
    const n = count || 2 + Math.floor(Math.random()*3);
    for (let i = 0; i < n; i++) {
      if (this.items.length >= this.max) this.items.shift();
      const a = Math.random()*6.283, d = Math.random()*0.07;
      const px = x + Math.cos(a)*d, pz = z + Math.sin(a)*d;
      const s = size*(0.55 + Math.random()*0.7);
      this.items.push({ x: px, z: pz, dy: Math.max(0, y - hearth.groundY(px, pz)), s, s0: s, rx: Math.random()*6.283, ry: Math.random()*6.283, rz: Math.random()*6.283, k: 0.6 + Math.random()*0.8, seed: Math.random()*100, heat: 1.2, vy: 0 });
    }
  }
  clear() { this.items.length = 0; this.mesh.count = 0; }
  kick(x, z, r) {   // つつかれた塊は少し転がる
    for (const c of this.items) {
      const d = Math.hypot(c.x - x, c.z - z);
      if (d < r) { c.rx += (Math.random() - 0.5)*1.5; c.rz += (Math.random() - 0.5)*1.5; c.x += (c.x - x)*0.25 + (Math.random() - 0.5)*0.012; c.z += (c.z - z)*0.25 + (Math.random() - 0.5)*0.012; c.heat = Math.min(2, c.heat + 0.5); }
    }
  }
  update(dt, hearth, blow) {
    const E = hearth.bed.E, burn = hearth.bed.burn*hearth.pace;
    const want = Math.min(this.max - 12, Math.floor(hearth.bed.coal*170)); let add = Math.min(2, want - this.items.length);
    while (add-- > 0) {
      const a = Math.random()*6.283, d = 0.17*Math.sqrt(-Math.log(1 - Math.random()*0.93))*0.72, s = 0.010 + 0.015*Math.random()*Math.random() + 0.004;
      this.items.push({ x: Math.cos(a)*d, z: Math.sin(a)*d*0.9, dy: 0, s: s*0.32, s0: s, grow: 1, rx: Math.random()*6.283, ry: Math.random()*6.283, rz: Math.random()*6.283, k: 0.5 + Math.random()*0.9, seed: Math.random()*100, heat: E, vy: 0 });
    }
    let n = 0;
    for (let i = 0; i < this.items.length; i++) {
      const c = this.items[i];
      if (c.dy > 0) { c.vy += 9.8*dt; c.dy = Math.max(0, c.dy - c.vy*dt); }   // 落ちて熾床にのる
      if (c.grow > 0) { c.grow -= dt*0.6; c.s += dt*0.6*c.s0*0.68; }                          // 灰の下から現れる
      c.s -= dt*burn*c.s0*0.0045*c.k;                                          // 熾床が燃えているあいだ、少しずつ痩せる
      if (c.s < c.s0*0.3) { this.items.splice(i--, 1); continue; }
      const near = Math.exp(-(c.x*c.x + c.z*c.z)/0.07);
      const tgt = E*(0.45 + 0.75*c.k)*(0.35 + 0.65*near)*(1 + 0.6*blow);
      c.heat += (tgt - c.heat)*Math.min(1, dt*(tgt > c.heat ? 2.5 : 0.25));
      this.heat[n] = c.heat; this.seed[n] = c.seed;
      this._e.set(c.rx, c.ry, c.rz); this._q.setFromEuler(this._e);
      this._m.compose(this._p.set(c.x, hearth.groundY(c.x, c.z) + c.dy + c.s*0.42, c.z), this._q, this._s.set(c.s, c.s, c.s));
      this.mesh.setMatrixAt(n, this._m);
      n++;
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.geometry.attributes.aHeat.needsUpdate = true;
    this.mesh.geometry.attributes.aSeed.needsUpdate = true;
  }
}
