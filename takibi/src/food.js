// 肴：食材の形・焼ける見た目・焼き加減の計算
// 熱は「いま燃えている薪と熾」から受ける（cookHeat）。炎は強くて焦げやすく、熾は弱いが芯まで届く。
// 表と裏の焼き色、芯の温度、脂、しょうゆを持ち、シェーダがそれをそのまま色と艶にする。
import * as THREE from '../lib/three.module.js';
import { NODES } from './wood.js';
import { mulberry, noise3, fbm3, canvas, tex } from './scene.js';
import { mergeGeos, rod, lathe, GRILL } from './camp.js';

const V3 = THREE.Vector3;
const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const spow = (v, e) => Math.sign(v)*Math.pow(Math.abs(v), e);

// ───────── 熱 ─────────
export function cookHeat(hearth, x, y, z, out) {
  let fl = 0, em = 0;
  for (const p of hearth.pieces) {
    const seg = p.L/(NODES - 1);
    for (let i = 0; i < NODES; i++) {
      const f = p.flame[i], g = p.glow[i]; if (f + g < 0.02) continue;
      const a = Math.min(1.5, p.rad[i]*seg/0.0036), t = i/(NODES - 1), dx = x - p.p0.x - (p.p1.x - p.p0.x)*t, dy = y - p.p0.y - (p.p1.y - p.p0.y)*t, dz = z - p.p0.z - (p.p1.z - p.p0.z)*t;
      const h2 = dx*dx + dz*dz, up = dy > -0.03 ? Math.exp(-Math.max(0, dy)/0.38)*Math.exp(-h2/0.022) : 0, k = 0.34*up + 0.0050/(h2 + dy*dy + 0.012);
      fl += f*a*k; em += g*a*k*0.85;
    }
  }
  em += hearth.bed.E*0.075/(x*x + z*z + y*y + 0.05);
  out.flame = fl; out.ember = em; return out;
}

// ───────── 焼ける材質 ─────────
const FOOD_GLSL = /* glsl */`
varying vec4 vF; varying vec3 vOp;
uniform vec2 uB, uMk, uBand; uniform vec3 uCookA, uCookB, uBrown, uInner;
uniform float uBiteS, uCk, uCore, uWet, uSauce, uRnd, uMail, uThick, uBite, uYaw, uMarks, uSteakCut, uSoot;
float fh(vec3 p){ p = fract(p*vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y)*p.z); }
float fn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(mix(fh(i), fh(i + vec3(1,0,0)), f.x), mix(fh(i + vec3(0,1,0)), fh(i + vec3(1,1,0)), f.x), f.y), mix(mix(fh(i + vec3(0,0,1)), fh(i + vec3(1,0,1)), f.x), mix(fh(i + vec3(0,1,1)), fh(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 doneness(float T){
  vec3 c = mix(vec3(0.300, 0.018, 0.030), vec3(0.500, 0.035, 0.045), smoothstep(38.0, 48.0, T));
  c = mix(c, vec3(0.600, 0.120, 0.095), smoothstep(49.0, 56.0, T));
  c = mix(c, vec3(0.500, 0.230, 0.155), smoothstep(56.0, 63.0, T));
  return mix(c, vec3(0.300, 0.180, 0.110), smoothstep(62.0, 72.0, T));
}
`;
const FOOD_MAIN = /* glsl */`
  #include <roughnessmap_fragment>
  if (vOp.x*uBiteS > uBite + 0.006*(fn(vOp*vec3(20.0, 420.0, 420.0)) - 0.5) + 0.004*sin(vOp.z*260.0)) discard;
  float fS = vF.x, up = smoothstep(-0.45, 0.45, fS), kind = vF.y;
  float nA = fn(vOp*75.0 + uRnd*7.0)*0.6 + fn(vOp*31.0 + uRnd*3.0)*0.4, nB = fn(vOp*240.0 + uRnd*5.0);
  float br = mix(uB.y, uB.x, up)*(0.66 + 0.68*nA)*mix(0.58, 1.0, smoothstep(0.45, 0.95, abs(fS)));
  float ck = clamp(max(br*2.6, uCk), 0.0, 1.0), wetK = uWet;
  vec3 raw = diffuseColor.rgb; if (uSteakCut > 0.5) raw = mix(raw, vec3(0.80, 0.63, 0.47)*(0.85 + 0.3*nB), kind); float lm = clamp(dot(raw, vec3(0.32, 0.45, 0.23))*2.2, 0.25, 1.5);
  vec3 c = mix(raw, mix(uCookA, uCookB, kind)*(0.50 + 0.62*lm), ck*0.94);
  float mail = smoothstep(0.20, 0.90, br)*uMail*(1.0 - 0.75*kind);
  c = mix(c, mix(uBrown*2.1, uBrown*0.85, smoothstep(0.45, 1.15, br))*(0.70 + 0.55*nB), mail);
  float bar = abs(fract((vOp.x*cos(uYaw) - vOp.z*sin(uYaw))/0.0175 + 0.5) - 0.5)*2.0;
  float mk = smoothstep(0.66, 0.90, bar + (nB - 0.5)*0.14)*smoothstep(0.60, 0.92, abs(fS))*smoothstep(0.18, 0.75, mix(uMk.y, uMk.x, up))*uMarks;
  c = mix(c, uBrown*0.16, mk*0.88);
  float ch = smoothstep(1.10, 1.85, br + mk*0.15 + (nA - 0.5)*0.55);
  c = mix(c, vec3(0.0075, 0.0062, 0.0055), ch); c = mix(c, vec3(0.012), uSoot*(1.0 - up)*0.8*nA);
  c = mix(c, c*vec3(0.60, 0.34, 0.17) + vec3(0.012, 0.004, 0.001), uSauce*smoothstep(0.0, 0.7, fS)*0.85);
  float shine = clamp(wetK*(0.45 + 0.75*nA) + uSauce*0.7*up, 0.0, 1.0)*(1.0 - 0.7*ch);
  roughnessFactor = mix(mix(0.66, 0.46, mk), 0.27, shine);
  if (vF.z > 0.5) {
    if (uSteakCut > 0.5) {
      // 切り口：表面からの深さで温度を出し、色にする
      float dT = (1.0 - fS)*uThick, dB = (1.0 + fS)*uThick, rim = (1.0 - vF.w)*uThick*1.4;
      float e = max(max(exp(-dT/(0.7 + uBand.x)), exp(-dB/(0.7 + uBand.y))), 0.75*exp(-rim/2.0));
      float T = uCore + (96.0 - uCore)*e*smoothstep(0.05, 0.4, max(uB.x, uB.y)) + (nA - 0.5)*3.0;
      c = doneness(T);
      float fib = fn(vec3(vOp.z*420.0, vOp.y*150.0, uRnd)), mar = fn(vec3(vOp.z*95.0, vOp.y*70.0, vOp.x*30.0 + 3.0));
      c *= 0.80 + 0.36*fib; c = mix(c, vec3(0.74, 0.55, 0.42), smoothstep(0.62, 0.70, mar)*(1.0 - smoothstep(0.70, 0.80, mar))*0.40);
      float crust = max(smoothstep(1.5, 0.3, dT)*smoothstep(0.2, 0.7, uB.x), smoothstep(1.5, 0.3, dB)*smoothstep(0.2, 0.7, uB.y));
      c = mix(c, uBrown*0.75, crust); roughnessFactor = mix(0.24, 0.5, fib*0.6 + crust*0.4);
    } else { c = uInner*(0.75 + 0.45*nB); roughnessFactor = 0.6; }
  }
  if (!gl_FrontFacing) { c = uInner*(0.70 + 0.5*nB); roughnessFactor = 0.75; }
  diffuseColor.rgb = c;
`;
const U0 = () => ({ uB: { value: new THREE.Vector2() }, uMk: { value: new THREE.Vector2() }, uBand: { value: new THREE.Vector2(1, 1) }, uCookA: { value: new THREE.Color(0.3, 0.17, 0.1) }, uCookB: { value: new THREE.Color(0.5, 0.4, 0.3) }, uBrown: { value: new THREE.Color(0.16, 0.052, 0.014) }, uInner: { value: new THREE.Color(0.6, 0.5, 0.4) },
  uCk: { value: 0 }, uCore: { value: 12 }, uWet: { value: 0.35 }, uSauce: { value: 0 }, uRnd: { value: 0 }, uMail: { value: 1 }, uThick: { value: 19 }, uBite: { value: 9 }, uBiteS: { value: 1 }, uYaw: { value: 0 }, uMarks: { value: 1 }, uSteakCut: { value: 0 }, uSoot: { value: 0 } });
export function foodMaterial(o = {}, shared = null) {
  const U = U0(); if (shared) for (const k of ['uB', 'uMk', 'uBand', 'uCk', 'uCore', 'uWet', 'uSauce', 'uSoot']) U[k] = shared[k];
  for (const k in o.u || {}) { const v = o.u[k]; if (Array.isArray(v)) U[k].value.setRGB(...v); else U[k].value = v; }
  const m = new THREE.MeshStandardMaterial({ map: o.map || null, vertexColors: true, bumpMap: o.bump || null, bumpScale: o.bumpScale || 1, roughness: 0.6, metalness: 0, side: THREE.DoubleSide, envMap: o.envMap || null, envMapIntensity: o.env || 0.16 });
  m.userData.U = U;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aF; varying vec4 vF; varying vec3 vOp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvF = aF; vOp = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FOOD_GLSL).replace('#include <roughnessmap_fragment>', FOOD_MAIN)
      // 目は、火のそばの食べ物の色もちゃんと見分ける。強い光はなだらかに抑え、橙一色に染まりすぎないようにする
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec3 fA = max(material.diffuseColor, vec3(0.012)), fI = reflectedLight.directDiffuse/fA; float fM = max(fI.r, max(fI.g, fI.b));
          if (fM > 1e-4) reflectedLight.directDiffuse = fA*mix(fI/fM, vec3(1.0, 0.75, 0.50), 0.55)*(1.4*fM/(1.0 + 0.75*fM));
          float fS = max(reflectedLight.directSpecular.r, reflectedLight.directSpecular.g); reflectedLight.directSpecular /= 1.0 + 0.9*fS; }`);
  };
  m.customProgramCacheKey = () => 'food4';
  return m;
}

// ───────── 形 ─────────
// 長手方向 x に断面をつないだ塊。fn(u) → { x, zc, w, ht, hb, y0, e }。u0〜u1 の部分だけも作れる（切り身用）
function loft(fn, o = {}) {
  const u0 = o.u0 || 0, u1 = o.u1 === undefined ? 1 : o.u1, nu = o.nu === undefined ? 26 : o.nu, nr = o.nr || 18, uvf = o.uv || (() => [0, 0]), colf = o.col || (() => [1, 1, 1]), kindf = o.kind || (() => 0);
  const pos = [], nrm = [], uv = [], aF = [], colr = [], idx = [];
  const P = (u, f, out) => { const s = fn(clamp(u, 0, 1)), c = Math.cos(f), n = Math.sin(f), e = s.e || 0.6; out.set(s.x, (s.y0 || 0) + (n >= 0 ? s.ht : s.hb)*spow(n, e), (s.zc || 0) + s.w*spow(c, e)); if (o.warp) o.warp(out, u, f); return out; };
  const A = new V3(), B = new V3(), C = new V3(), D = new V3(), E = new V3(), N = new V3(), mid = new V3();
  if (nu > 0) for (const half of [0, 1]) {
    const base = pos.length/3;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nr; j++) {
      const u = u0 + (u1 - u0)*i/nu, f = (half + j/nr)*Math.PI, s = fn(u), sn = spow(Math.sin(f), s.e || 0.6); P(u, f, A);
      P(u + 0.004, f, B); P(u - 0.004, f, C); P(u, f + 0.05, D); P(u, f - 0.05, E); B.sub(C); D.sub(E); N.crossVectors(D, B); mid.set(s.x, s.y0 || 0, s.zc || 0); if (N.lengthSq() < 1e-16) N.set(u < 0.5 ? -1 : 1, 0, 0); N.normalize(); if (N.dot(E.copy(A).sub(mid)) < 0 && Math.abs(N.x) < 0.9) N.negate();
      pos.push(A.x, A.y, A.z); nrm.push(N.x, N.y, N.z); uv.push(...uvf(u, A, half, s)); aF.push(sn, kindf(u, f, half), 0, 1); colr.push(...colf(u, A, half, f));
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nr; j++) { const a = base + i*(nr + 1) + j, b = a + nr + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  for (const [on, u, sg] of [[o.cap0, u0, -1], [o.cap1, u1, 1]]) if (on) {
    const base = pos.length/3, s = fn(u), M = nr*2; pos.push(s.x, s.y0 || 0, s.zc || 0); nrm.push(sg, 0, 0); uv.push(0, 0); aF.push(0, 0, 1, 0); colr.push(1, 1, 1);
    for (let j = 0; j <= M; j++) { const f = j/M*Math.PI*2; P(u, f, A); pos.push(A.x, A.y, A.z); nrm.push(sg, 0, 0); uv.push(0, 0); aF.push(spow(Math.sin(f), s.e || 0.6), 0, 1, 1); colr.push(1, 1, 1); }
    for (let j = 0; j < M; j++) sg > 0 ? idx.push(base, base + j + 2, base + j + 1) : idx.push(base, base + j + 1, base + j + 2);
  }
  return pack(pos, nrm, uv, aF, colr, idx);
}
function pack(pos, nrm, uv, aF, colr, idx) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aF', new THREE.Float32BufferAttribute(aF, 4)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); return g;
}
// 上から見た輪郭 r(θ) に厚みをつけた塊
function slab(r, h, e, o = {}) {
  const nt = o.nt || 48, np = o.np || 14, pos = [], nrm = [], uv = [], aF = [], colr = [], idx = [], A = new V3(), B = new V3(), C = new V3(), D = new V3(), E = new V3(), N = new V3(), sc = o.uv || 8, colf = o.col || (() => [1, 1, 1]);
  const P = (t, f, out) => { const c = Math.pow(Math.max(0, Math.cos(f)), e), n = spow(Math.sin(f), e), R = r(t)*c; out.set(Math.cos(t)*R, n*h, Math.sin(t)*R); if (o.warp) o.warp(out, t, f); return out; };
  for (let i = 0; i <= nt; i++) for (let j = 0; j <= np; j++) {
    const t = i/nt*Math.PI*2, f = (j/np - 0.5)*Math.PI, ff = clamp(f, -1.54, 1.54); P(t, f, A); P(t + 0.03, ff, B); P(t - 0.03, ff, C); P(t, ff + 0.03, D); P(t, ff - 0.03, E); B.sub(C); D.sub(E); N.crossVectors(D, B); if (N.lengthSq() < 1e-18) N.set(0, Math.sign(f), 0); N.normalize(); if (N.dot(A) < 0) N.negate();
    pos.push(A.x, A.y, A.z); nrm.push(N.x, N.y, N.z); uv.push(A.x*sc + 0.5, A.z*sc + 0.5 + (Math.abs(N.y) < 0.5 ? A.y*sc : 0)); aF.push(spow(Math.sin(f), e), 0, 0, 1); colr.push(...colf(A, N, t, f));
  }
  for (let i = 0; i < nt; i++) for (let j = 0; j < np; j++) { const a = i*(np + 1) + j, b = a + np + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  return pack(pos, nrm, uv, aF, colr, idx);
}
// ふつうの形に、焼ける材質用の属性をつける
function dress(g, colf, fS = () => 0, kind = 0) {
  if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
  const p = g.attributes.position, n = p.count, a = new Float32Array(n*4), c = new Float32Array(n*3), v = new V3();
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i); a.set([fS(v), kind, 0, 1], i*4); c.set(typeof colf === 'function' ? colf(v) : colf, i*3); }
  g.setAttribute('aF', new THREE.BufferAttribute(a, 4)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}

// ───────── 絵 ─────────
const TX = {};
const once = (k, f) => TX[k] || (TX[k] = f());
const steakTex = () => once('steak', () => {
  const W = 1024, H = 720, c = canvas(W, H), x = c.getContext('2d'), r = mulberry(21), id = x.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = i/W, v = j/H, n = fbm3(u*9, v*6, 1, 4), f = noise3(u*60 + v*22, v*140 - u*30, 3), s = 0.72 + 0.55*(n - 0.45) + 0.20*(f - 0.5), k = (j*W + i)*4; id.data[k] = 176*s; id.data[k + 1] = 34*s; id.data[k + 2] = 40*s; id.data[k + 3] = 255; }
  x.putImageData(id, 0, 0); x.lineCap = 'round';
  // さし：細かく枝分かれする脂
  const vein = (a, b, t, l, w, d) => { for (let k = 0; k < l; k++) { const a2 = a + Math.cos(t)*8, b2 = b + Math.sin(t)*8, ww = w*(1 - k/l)*(0.6 + 0.8*r()); x.strokeStyle = `rgba(${236 - r()*18},${204 - r()*22},${186 - r()*24},${0.50 + r()*0.42})`; x.lineWidth = Math.max(0.5, ww); x.beginPath(); x.moveTo(a, b); x.lineTo(a2, b2); x.stroke(); a = a2; b = b2; t += (r() - 0.5)*0.95; if (d > 0 && r() < 0.11) vein(a, b, t + (r() < 0.5 ? 1 : -1)*(0.5 + r()*0.7), l*0.5, w*0.62, d - 1); } };
  for (let i = 0; i < 125; i++) vein(r()*W, r()*H, r()*6.28, 7 + r()*17, 1.2 + r()*3.6, 2);
  // 芯とかぶりを分ける脂の帯
  x.lineWidth = 17; x.strokeStyle = 'rgba(240,212,190,0.92)'; x.beginPath(); x.moveTo(W*0.02, H*0.40); x.bezierCurveTo(W*0.30, H*0.62, W*0.40, H*0.20, W*0.70, H*0.30); x.bezierCurveTo(W*0.84, H*0.35, W*0.88, H*0.22, W, H*0.20); x.stroke();
  for (let i = 0; i < 9; i++) vein(W*(0.1 + r()*0.8), H*(0.3 + r()*0.12), r()*6.28, 14, 8, 2);
  return tex(c);
});
const ajiTex = () => once('aji', () => {
  const S = 1024, c = canvas(S, S), x = c.getContext('2d'), r = mulberry(5), H = S/2;
  const noise = (y0, f) => { const id = x.getImageData(0, y0, S, H); for (let j = 0; j < H; j++) for (let i = 0; i < S; i++) { const k = (j*S + i)*4, s = f(i/S, j/H); id.data[k] *= s; id.data[k + 1] *= s; id.data[k + 2] *= s; } x.putImageData(id, 0, y0); };
  // 上半分：身の側（v が 0.5〜1 → 画像では上）
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9a9288'); g.addColorStop(0.12, '#c79f7c'); g.addColorStop(0.36, '#d3a884'); g.addColorStop(0.47, '#a9674c'); g.addColorStop(0.5, '#8a4a38'); g.addColorStop(0.53, '#a9674c'); g.addColorStop(0.64, '#d3a884'); g.addColorStop(0.88, '#c79f7c'); g.addColorStop(1, '#9a9288'); x.fillStyle = g; x.fillRect(0, 0, S, H);
  noise(0, (u, v) => 0.80 + 0.42*fbm3(u*12, v*9, 2, 4));
  x.strokeStyle = 'rgba(238,214,190,0.75)'; x.lineWidth = 5; x.beginPath(); x.moveTo(S*0.2, H*0.485); x.lineTo(S*0.86, H*0.5); x.stroke();
  x.strokeStyle = 'rgba(242,222,204,0.35)'; for (let i = 0; i < 46; i++) { const u = S*(0.22 + i*0.0135), l = 115*Math.sin((i + 6)/54*Math.PI); x.lineWidth = 1.6; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(u, H*0.49); x.quadraticCurveTo(u + 26, H*0.49 + s*l*0.6, u + 58, H*0.49 + s*l); x.stroke(); } }
  for (const s of [-1, 1]) { x.fillStyle = 'rgba(116,72,58,0.55)'; x.beginPath(); x.ellipse(S*0.33, H*(0.5 + s*0.19), 120, 40, s*0.1, 0, 6.29); x.fill(); x.fillStyle = 'rgba(92,48,38,0.85)'; x.beginPath(); x.ellipse(S*0.095, H*(0.5 + s*0.12), 76, 40, s*0.25, 0, 6.29); x.fill(); x.fillStyle = '#1b1412'; x.beginPath(); x.arc(S*0.075, H*(0.5 + s*0.225), 15, 0, 6.29); x.fill(); x.fillStyle = '#d8d2c0'; x.beginPath(); x.arc(S*0.075, H*(0.5 + s*0.225), 6, 0, 6.29); x.fill(); }
  // 下半分：皮の側（中央が背）
  g = x.createLinearGradient(0, H, 0, S); g.addColorStop(0, '#d6d3c8'); g.addColorStop(0.2, '#b9b8b0'); g.addColorStop(0.36, '#87897f'); g.addColorStop(0.46, '#3f4a4a'); g.addColorStop(0.5, '#2c3638'); g.addColorStop(0.54, '#3f4a4a'); g.addColorStop(0.64, '#87897f'); g.addColorStop(0.8, '#b9b8b0'); g.addColorStop(1, '#d6d3c8'); x.fillStyle = g; x.fillRect(0, H, S, H);
  noise(H, (u, v) => 0.82 + 0.36*fbm3(u*16, v*16, 6, 3) + 0.08*Math.sin(u*330)*Math.sin(v*190));
  for (const s of [-1, 1]) { x.strokeStyle = 'rgba(70,66,52,0.7)'; x.lineWidth = 4; x.beginPath(); x.moveTo(S*0.2, H + H*(0.5 + s*0.2)); x.quadraticCurveTo(S*0.5, H + H*(0.5 + s*0.2), S*0.85, H + H*(0.5 + s*0.05)); x.stroke(); x.fillStyle = '#12100f'; x.beginPath(); x.arc(S*0.08, H + H*(0.5 + s*0.2), 14, 0, 6.29); x.fill(); }
  // 尾びれの筋
  for (let i = 0; i < 40; i++) for (const y0 of [0, H]) { x.strokeStyle = `rgba(${60 + r()*60},${54 + r()*50},40,0.6)`; x.lineWidth = 1.5; x.beginPath(); x.moveTo(S*0.87, y0 + H*0.5); x.lineTo(S, y0 + H*(0.18 + 0.64*i/39)); x.stroke(); }
  return tex(c);
});
const ebiTex = () => once('ebi', () => {
  const S = 1024, c = canvas(S, S), x = c.getContext('2d'), r = mulberry(8), H = S/2;
  x.fillStyle = '#6a2a1c'; x.fillRect(0, 0, S, S);
  // 断面（身）
  let g = x.createLinearGradient(0, 0, S, 0); g.addColorStop(0, '#7d4a24'); g.addColorStop(0.34, '#9a6a2e'); g.addColorStop(0.42, '#b9a48c'); g.addColorStop(1, '#c4b6a2'); x.fillStyle = g; x.fillRect(0, H*0.10, S, H*0.80);
  x.fillStyle = 'rgba(92,96,52,0.75)'; x.beginPath(); x.ellipse(S*0.26, H*0.5, 120, 62, 0.1, 0, 6.29); x.fill(); x.fillStyle = 'rgba(186,104,30,0.75)'; x.beginPath(); x.ellipse(S*0.20, H*0.44, 74, 36, -0.2, 0, 6.29); x.fill();
  x.fillStyle = 'rgba(226,216,204,0.55)'; for (let i = 0; i < 24; i++) x.fillRect(S*(0.05 + r()*0.12), H*(0.2 + r()*0.55), 40, 3);
  for (let i = 0; i < 7; i++) { const u = S*(0.42 + i*0.082); x.strokeStyle = 'rgba(120,96,80,0.55)'; x.lineWidth = 4; x.beginPath(); x.moveTo(u, H*0.10); x.quadraticCurveTo(u + 34, H*0.5, u, H*0.90); x.stroke(); }
  x.strokeStyle = 'rgba(60,44,40,0.7)'; x.lineWidth = 5; x.beginPath(); x.moveTo(S*0.40, H*0.24); x.quadraticCurveTo(S*0.7, H*0.19, S*0.97, H*0.30); x.stroke();
  for (let i = 0; i < 1300; i++) { x.strokeStyle = `rgba(255,248,236,${r()*0.22})`; const a = S*(0.4 + r()*0.58), b = H*(0.14 + r()*0.72); x.lineWidth = 1; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 22, b + (r() - 0.5)*8); x.stroke(); }
  // 殻
  const id = x.getImageData(0, H, S, H); for (let j = 0; j < H; j++) for (let i = 0; i < S; i++) { const u = i/S, v = j/H, n = fbm3(u*18, v*12, 4, 4), seg = u > 0.4 ? 0.55 + 0.45*Math.pow(Math.abs(Math.sin((u - 0.4)*12.2*Math.PI*1.0)), 0.35) : 1, s = (0.55 + 0.85*(n - 0.2))*seg, k = (j*S + i)*4; id.data[k] = 122*s; id.data[k + 1] = 44*s; id.data[k + 2] = 30*s; } x.putImageData(id, 0, H);
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(214,150,110,${0.25 + r()*0.4})`; x.beginPath(); x.arc(r()*S, H + r()*H, 1 + r()*3, 0, 6.29); x.fill(); }
  return tex(c);
});
const riceTex = () => once('rice', () => {
  const S = 512, c = canvas(S, S), x = c.getContext('2d'), b = canvas(S, S), y = b.getContext('2d'), r = mulberry(12); x.fillStyle = '#b8ae98'; x.fillRect(0, 0, S, S); y.fillStyle = '#444'; y.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) { const a = r()*S, d = r()*S, t = r()*6.28, l = 11 + r()*4, w = 5 + r()*1.6, v = 214 + r()*38; for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { if (a + ox < -20 || a + ox > S + 20 || d + oy < -20 || d + oy > S + 20) continue; x.save(); x.translate(a + ox, d + oy); x.rotate(t); const g = x.createLinearGradient(0, -w, 0, w); g.addColorStop(0, `rgb(${v},${v*0.975},${v*0.92})`); g.addColorStop(1, `rgb(${v*0.70},${v*0.67},${v*0.60})`); x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, l, w, 0, 0, 6.29); x.fill(); x.restore(); y.save(); y.translate(a + ox, d + oy); y.rotate(t); const q = y.createRadialGradient(0, 0, 1, 0, 0, l); q.addColorStop(0, '#fff'); q.addColorStop(1, '#666'); y.fillStyle = q; y.beginPath(); y.ellipse(0, 0, l, w, 0, 0, 6.29); y.fill(); y.restore(); } }
  return { map: tex(c), bump: tex(b, { data: true }) };
});

// ───────── 献立 ─────────
// kc: 芯の温まり方, br: 焼き色のつき方, need: 食べてよい芯温, fat: 脂の落ちやすさ, sauce: 網の上でしょうゆ
export const DISHES = {
  steak: { name: '厚切りステーキ', sub: 'リブロース 五百グラム', plate: 'board', flip: true, kc: 0.0096, br: 0.0270, need: 0, core: [50, 60], fat: 0.55, bites: 8, eat: 'pick', cut: true, u: { uCookA: [0.27, 0.150, 0.092], uCookB: [0.62, 0.44, 0.26], uThick: 19, uSteakCut: 1 } },
  horumon: { name: '牛ホルモン', sub: '脂のついた丸腸とシマチョウ', plate: 'plate', flip: true, kc: 0.030, br: 0.0290, need: 68, core: [70, 96], fat: 1.0, bites: 6, eat: 'pick', u: { uCookA: [0.62, 0.41, 0.23], uCookB: [0.62, 0.40, 0.22], uBrown: [0.24, 0.085, 0.020] } },
  yakitori: { name: '焼き鳥（ねぎま）', sub: 'もも肉と長ねぎ', plate: 'plate', flip: true, kc: 0.0225, br: 0.0270, need: 70, core: [72, 92], fat: 0.55, bites: 6, eat: 'hand', sauce: 'たれ', u: { uCookA: [0.62, 0.42, 0.24], uCookB: [0.50, 0.52, 0.24], uBrown: [0.24, 0.085, 0.018], uInner: [0.62, 0.46, 0.33] } },
  aji: { name: 'アジの干物', sub: '伊豆の一夜干し', plate: 'board', flip: true, kc: 0.030, br: 0.0260, need: 58, core: [62, 88], fat: 0.35, bites: 5, eat: 'tear', u: { uMarks: 0.42, uCookA: [0.66, 0.44, 0.24], uCookB: [0.5, 0.4, 0.24], uBrown: [0.24, 0.092, 0.022], uInner: [0.76, 0.64, 0.50] } },
  sazae: { name: 'サザエのつぼ焼き', sub: '磯の香り、二つ', plate: 'plate', flip: false, kc: 0.0200, br: 0, need: 76, core: [80, 99], fat: 0, bites: 2, eat: 'tear', sauce: 'しょうゆ', u: { uMail: 0, uMarks: 0, uCookA: [0.2, 0.16, 0.10], uCookB: [0.2, 0.17, 0.12] } },
  ebi: { name: '伊勢海老の半割り', sub: '今夜は、ちょっと奮発', plate: 'board', flip: true, kc: 0.0200, br: 0.0220, need: 62, core: [65, 85], fat: 0.10, bites: 5, eat: 'tear', sauce: 'しょうゆ', u: { uMarks: 0.32, uCookA: [0.86, 0.66, 0.46], uCookB: [0.70, 0.115, 0.028], uBrown: [0.34, 0.13, 0.03], uInner: [0.88, 0.78, 0.66] } },
  shiitake: { name: '原木しいたけ', sub: '肉厚のどんこ、三つ', plate: 'plate', flip: false, kc: 0.0210, br: 0.0170, need: 60, core: [66, 90], fat: 0, bites: 3, eat: 'pick', sauce: 'しょうゆ', u: { uMarks: 0.25, uCookA: [0.46, 0.33, 0.18], uCookB: [0.20, 0.11, 0.055], uBrown: [0.14, 0.055, 0.018], uMail: 0.8 } },
  onigiri: { name: '焼きおにぎり', sub: '締めの二つ', plate: 'plate', flip: true, kc: 0.022, br: 0.0230, need: 0, core: [40, 99], fat: 0, bites: 6, eat: 'hand', sauce: 'しょうゆ', u: { uMarks: 0.55, uCookA: [0.78, 0.66, 0.46], uCookB: [0.7, 0.6, 0.4], uBrown: [0.36, 0.150, 0.036], uInner: [0.80, 0.77, 0.68] } },
};
export const DISH_ORDER = ['steak', 'horumon', 'yakitori', 'aji', 'sazae', 'ebi', 'shiitake', 'onigiri'];

export const STEAK_L = 0.196, SLICES = 8;
const steakShape = (u) => { const t = u*2 - 1, k = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.7)), 0.46); return { x: t*STEAK_L*0.5, w: Math.max(0.0004, 0.061*k*(1 + 0.09*Math.sin(u*5.2 + 0.7))), zc: 0.007*Math.sin(u*4.1 + 0.4), ht: 0.0195*Math.pow(k, 0.45), hb: 0.0190*Math.pow(k, 0.45), y0: 0, e: 0.42 }; };

const steakWarp = (p) => { const n = fbm3(p.x*46 + 3, p.y*46, p.z*46, 3) - 0.45; p.y *= 1 + 0.16*n; p.z += 0.0042*n; };

const BUILD = {
  steak(d) {
    const g = new THREE.Group(), m = foodMaterial({ map: steakTex(), envMap: d.env, u: d.def.u }, d.S); d.mats.push(m); g.userData.slices = [];
    for (let i = 0; i < SLICES; i++) {
      const geo = loft(steakShape, { u0: i/SLICES, u1: (i + 1)/SLICES + (i < SLICES - 1 ? 0.003 : 0), nu: i === 0 || i === SLICES - 1 ? 9 : 4, nr: 20, uv: (u, A) => [u, clamp(A.z/0.135 + 0.5, 0, 1)], kind: (u, f) => smooth(0.70, 0.93, spow(Math.cos(f), 0.42) + 0.05*Math.sin(u*31)), warp: steakWarp });
      const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; g.add(o); g.userData.slices.push(o); o.userData.caps = [null, null];
      for (const e of [0, 1]) if (e ? i < SLICES - 1 : i > 0) { const c = new THREE.Mesh(loft(steakShape, { u0: i/SLICES, u1: (i + 1)/SLICES, nu: 0, nr: 20, cap0: !e, cap1: !!e, warp: steakWarp }), m); c.visible = false; c.castShadow = c.receiveShadow = true; o.add(c); o.userData.caps[e] = c; }
    }
    return [{ o: g, x: 0, z: 0, yaw: 0.42, h: 0.019, r: 0.058 }];
  },
  horumon(d) {
    const out = [], lay = [[-0.066, -0.036], [0.002, -0.040], [0.068, -0.032], [-0.064, 0.030], [0.004, 0.030], [0.066, 0.038]];
    for (let i = 0; i < 6; i++) {
      const sd = i*3.7, big = 0.9 + 0.25*Math.sin(i*2.3), geo = loft((u) => { const t = u*2 - 1, k = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 3)), 0.5); return { x: t*0.034*big, w: Math.max(0.0003, 0.0205*k*(1 + 0.16*Math.sin(u*15 + sd))), zc: 0.007*Math.sin(u*4.4 + sd), ht: 0.0112*k + 0.0001, hb: 0.0066*k + 0.0001, y0: 0.0050*(1 - t*t)*Math.cos(sd), e: 0.72 }; }, { nu: 16, nr: 12,
        col: (u, A, half) => { const n = fbm3(A.x*130 + sd, A.y*130, A.z*130, 3); return half ? [0.60 + 0.16*n, 0.20 + 0.16*n, 0.13 + 0.12*n] : [0.70 + 0.18*n, 0.31 + 0.34*n, 0.19 + 0.27*n]; }, warp: (p) => { const n = fbm3(p.x*110 + sd, p.y*90, p.z*110, 3) - 0.45; p.y += 0.0100*n; p.z += 0.008*n; } });
      const m = foodMaterial({ envMap: d.env, u: { ...d.def.u, uRnd: i + 1 } }, d.S); d.mats.push(m); const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true;
      out.push({ o, x: lay[i][0], z: lay[i][1], yaw: 0.5 + i*1.3, h: 0.0076, r: 0.017 });
    }
    return out;
  },
  yakitori(d) {
    const out = [], bam = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.52, 0.37, 0.18), roughness: 0.7 });
    for (let s = 0; s < 2; s++) {
      const parts = [], r = mulberry(31 + s);
      for (let i = 0; i < 7; i++) {
        const x = -0.054 + i*0.0215, neg = i % 2 === 1;
        if (neg) { const g = new THREE.CylinderGeometry(0.0098, 0.0098, 0.034, 18, 4).rotateX(Math.PI/2); g.translate(x, 0, 0); const k = 0.4 + r()*0.6; dress(g, (v) => { const q = clamp(v.z/0.034 + 0.5, 0, 1), rr = Math.hypot(v.x - x, v.y), end = Math.abs(v.z) > 0.0165 ? 0.75 + 0.25*Math.sin(rr*2400) : 1; return [(0.62 - 0.36*q*k)*end, (0.66 - 0.16*q*k)*end, (0.42 - 0.30*q*k)*end]; }, (v) => clamp(v.y/0.0098, -1, 1), 0.8); parts.push(g); }
        else { const a = r()*6, w = 0.0168 + r()*0.002; const g = slab((t) => w*(1 + 0.14*Math.sin(t*3 + a) + 0.06*Math.sin(t*5 + a*2)), 0.0126, 0.55, { nt: 22, np: 10, col: (p) => { const n = fbm3(p.x*90 + a, p.y*90, p.z*90, 3); return [0.72 + 0.16*n, 0.36 + 0.18*n, 0.25 + 0.14*n]; }, warp: (p) => { const n = fbm3(p.x*85 + a, p.y*85, p.z*85, 3) - 0.45; p.multiplyScalar(1 + 0.42*n); p.x *= 0.72; } }); g.translate(x, 0, 0); parts.push(g); }
      }
      const m = foodMaterial({ envMap: d.env, u: { ...d.def.u, uRnd: s*4 + 1, uBiteS: -1 } }, d.S); d.mats.push(m); const g = new THREE.Group(), o = new THREE.Mesh(mergeGeos(parts), m); g.add(o);
      const st = new THREE.Mesh(rod(new V3(-0.080, 0, 0), new V3(0.128, 0, 0), 0.0014, 7), bam); g.add(st); g.traverse(q => { if (q.isMesh) q.castShadow = q.receiveShadow = true; });
      out.push({ o: g, m, x: -0.008, z: -0.022 + s*0.046, yaw: 0.10 - s*0.12, h: 0.0125, r: 0.014, from: 0.074, to: -0.092 });
    }
    return out;
  },
  aji(d) {
    const W = (u) => { const b = 0.050*Math.pow(Math.max(0, Math.sin(Math.PI*Math.pow(clamp((u + 0.015)/0.90, 0, 1), 0.72))), 0.62)*(1 - 0.22*smooth(0.45, 0.85, u)); return Math.max(0.0085*smooth(0, 0.04, u) + 0.001, b, 0.010 + 0.034*Math.pow(smooth(0.84, 1.0, u), 1.4)); };
    const geo = loft((u) => ({ x: (u - 0.47)*0.225, w: W(u), ht: 0.0048*(1 - 0.75*smooth(0.80, 0.9, u)), hb: 0.0042*(1 - 0.75*smooth(0.80, 0.9, u)), y0: 0.0035*Math.sin(u*3.1), e: 0.40 }), { nu: 44, nr: 16, uv: (u, A, half) => [u, (half ? 0 : 0.5) + 0.5*clamp(A.z/0.112 + 0.5, 0.01, 0.99)], kind: (u, f, half) => 0,
      warp: (p, u, f) => { const w = W(u), q = Math.abs(p.z)/w; p.y += (Math.sin(f) > 0 ? -1 : 0.4)*0.0026*Math.exp(-Math.pow(p.z/0.006, 2)) + 0.0035*q*q + 0.0022*(fbm3(p.x*60, 2, p.z*60, 2) - 0.45); if (u > 0.93) p.x -= 0.016*(1 - Math.min(1, Math.abs(p.z)/0.03))*smooth(0.93, 1, u); } });
    const m = foodMaterial({ map: ajiTex(), envMap: d.env, u: d.def.u }, d.S); d.mats.push(m); const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true;
    return [{ o, m, x: 0, z: 0, yaw: 0.25, h: 0.0046, r: 0.040, from: 0.120, to: -0.052 }];
  },
  sazae(d) {
    const out = [], r = mulberry(6);
    for (let s = 0; s < 2; s++) {
      const TH = Math.PI*2*3.4, NT = 150, NR = 18, k = 0.135, pos = [], nrm = [], uv = [], aF = [], colr = [], idx = [], C = new V3(), T = new V3(), A = new V3(), R1 = new V3(), R2 = new V3(), ax = new V3(0, 1, 0);
      const cen = (t, o) => { const q = Math.exp(k*(t - TH)); return o.set(Math.cos(t)*0.0235*q, 0.052*(1 - q), Math.sin(t)*0.0235*q); };
      const frame = (t) => { cen(t + 0.01, A); cen(t - 0.01, T); T.subVectors(A, T).normalize(); R1.set(Math.cos(t), 0, Math.sin(t)); R1.addScaledVector(T, -R1.dot(T)).normalize(); R2.crossVectors(T, R1); };
      for (let i = 0; i <= NT; i++) { const t = TH*i/NT, q = Math.exp(k*(t - TH)), rho = 0.0225*q; frame(t); cen(t, C);
        for (let j = 0; j <= NR; j++) { const f = j/NR*Math.PI*2, horn = Math.pow(Math.max(0, Math.cos((t - TH)*3.5 + 0.8)), 8)*Math.exp(-Math.pow((f - 0.75)/0.38, 2)), rib = 0.05*Math.sin(f*9 + t*0.6), rr = rho*(1 + rib + 0.75*horn*smooth(0.45, 0.8, i/NT) + 0.10*(fbm3(Math.cos(f)*2 + t, Math.sin(f)*2, t*2, 2) - 0.45)); A.copy(R1).multiplyScalar(Math.cos(f)*rr).addScaledVector(R2, Math.sin(f)*rr);
          pos.push(C.x + A.x, C.y + A.y, C.z + A.z); A.normalize(); nrm.push(A.x, A.y, A.z); uv.push(0, 0); aF.push(0, 1, 0, 1); const n = fbm3(t*3 + s*9, Math.cos(f)*3, Math.sin(f)*3, 3), w = smooth(0.52, 0.62, n)*0.5, b = 0.5 + 0.5*Math.sin(f*9 + t*0.6); colr.push(0.115 + 0.16*w + 0.07*b*n, 0.105 + 0.16*w + 0.06*b*n, 0.070 + 0.13*w + 0.03*b*n); } }
      for (let i = 0; i < NT; i++) for (let j = 0; j < NR; j++) { const a = i*(NR + 1) + j, b = a + NR + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
      const geo = pack(pos, nrm, uv, aF, colr, idx), m = foodMaterial({ envMap: d.env, u: { ...d.def.u, uRnd: s, uInner: [0.42, 0.40, 0.36] } }, d.S); m.userData.U.uCk = { value: 0 }; d.mats.push(m);
      // 口（ふたのある側）が上を向くように起こす
      const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const shell = new THREE.Mesh(geo, m); body.add(shell); frame(TH); cen(TH, C); const q = new THREE.Quaternion().setFromUnitVectors(T.clone(), new V3(0.10, 0.98, 0.12).normalize()); body.quaternion.copy(q); const mouth = C.clone().applyQuaternion(q); body.position.set(-mouth.x, 0.030 - mouth.y, -mouth.z);
      const lid = new THREE.Group(); lid.position.set(0, 0.0285, 0); g.add(lid); const lm = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.40, 0.37, 0.27), roughness: 0.62 });
      const lg = new THREE.CircleGeometry(0.0168, 34, 0, Math.PI*2); { const L = new THREE.SphereGeometry(0.0168, 34, 12, 0, 6.29, 0, Math.PI/2); L.scale(1, 0.34, 1); const p = L.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), rr = Math.hypot(x, z)/0.0168, th = Math.atan2(z, x); p.setY(i, p.getY(i) + 0.0009*Math.sin(rr*16 - th)*rr); } L.computeVertexNormals(); const o = new THREE.Mesh(L, lm); o.castShadow = o.receiveShadow = true; lid.add(o); } lg.dispose();
      const juice = new THREE.Mesh(new THREE.CircleGeometry(0.0205, 26).rotateX(-Math.PI/2), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.055, 0.040, 0.022), roughness: 0.06, envMap: d.env, envMapIntensity: 1.6 })); juice.position.y = 0.0290; g.add(juice);
      const bub = []; const bm = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.62, 0.55, 0.42), roughness: 0.15, transparent: true, opacity: 0.72, envMap: d.env, envMapIntensity: 1.2 }); for (let i = 0; i < 20; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.0021, 8, 6), bm), a = r()*6.28, rr = 0.0165 + r()*0.0035; b.position.set(Math.cos(a)*rr, 0.0292, Math.sin(a)*rr); b.userData.s = r()*9; b.scale.setScalar(0.001); g.add(b); bub.push(b); }
      shell.castShadow = shell.receiveShadow = true; g.rotation.y = 0; out.push({ o: g, lid, bub, juice, x: -0.042 + s*0.086, z: s ? 0.016 : -0.012, yaw: s*2.1 + 0.4, h: 0.024, r: 0.026 });
    }
    return out;
  },
  ebi(d) {
    const W = (u) => u < 0.40 ? 0.0065 + 0.030*Math.pow(Math.sin(clamp(u/0.44, 0, 1)*Math.PI*0.62), 0.8) : (0.0305 - 0.0135*smooth(0.40, 0.86, u))*(1 + 0.045*Math.cos((u - 0.4)*76)) + 0.016*Math.pow(smooth(0.87, 1, u), 1.2);
    const f = (u) => ({ x: (u - 0.5)*0.232, w: W(u)*(1 - smooth(0.985, 1.0, u)*0.4), ht: 0.0035*(1 - smooth(0.88, 0.95, u)*0.6), hb: 0.0205*(1 - 0.35*smooth(0.4, 0.88, u))*(1 - smooth(0.86, 0.95, u)*0.82)*Math.min(1, 0.3 + u*6), y0: 0.006*Math.sin(u*Math.PI*0.9), e: 0.62 });
    const parts = [loft(f, { nu: 60, nr: 16, uv: (u, A, half) => [u, (half ? 0 : 0.5) + 0.5*clamp(A.z/(W(u)*2.02) + 0.5, 0.02, 0.98)], kind: (u, a, half) => half ? 1 : Math.max(smooth(0.80, 0.90, Math.abs(spow(Math.cos(a), 0.62))), smooth(0.89, 0.92, u)) })];
    const shellCol = [0.95, 0.95, 0.95], limb = (pts, r0, r1, n = 22) => { const cv = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(cv, n, 1, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.floor(i/8)/n, c = cv.getPointAt(Math.min(1, k)), rr = r0 + (r1 - r0)*k; p.setXYZ(i, c.x + (p.getX(i) - c.x)*rr, c.y + (p.getY(i) - c.y)*rr, c.z + (p.getZ(i) - c.z)*rr); } const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, 0.12 + u.getX(i)*0.2, 0.2); g.computeVertexNormals(); return dress(g, shellCol, () => 0, 1); };
    parts.push(limb([new V3(-0.104, 0.004, 0.010), new V3(-0.135, 0.022, 0.030), new V3(-0.128, 0.028, 0.080), new V3(-0.060, 0.016, 0.118)], 0.0036, 0.0006, 30));
    for (let i = 0; i < 4; i++) parts.push(limb([new V3(-0.070 + i*0.017, -0.004, 0.026), new V3(-0.076 + i*0.020, 0.004, 0.044), new V3(-0.090 + i*0.026, -0.008, 0.064), new V3(-0.086 + i*0.030, -0.014, 0.078)], 0.0021, 0.0007, 12));
    const geo = mergeGeos(parts), m = foodMaterial({ map: ebiTex(), envMap: d.env, u: d.def.u }, d.S); d.mats.push(m); const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true;
    return [{ o, x: 0.004, z: -0.012, yaw: -0.18, h: 0.0185, hf: 0.0115, r: 0.030, m, from: 0.118, to: -0.022 }];
  },
  shiitake(d) {
    const out = [], lay = [[-0.046, -0.022], [0.030, -0.034], [0.012, 0.036]];
    for (let i = 0; i < 3; i++) {
      const R = 0.0275 + i*0.0014, pts = [], prof = [[0, -0.0165], [0.35, -0.0160], [0.65, -0.0135], [0.88, -0.0080], [0.98, -0.0015], [1.0, 0.0025], [0.95, 0.0058], [0.86, 0.0060], [0.76, 0.0022], [0.45, 0.0004], [0.24, 0.0006], [0.215, 0.0040], [0.20, 0.0092], [0.0, 0.0098]];
      for (const p of prof) pts.push(new THREE.Vector2(p[0]*R, p[1])); const g = new THREE.LatheGeometry(pts, 96), sd = i*5.3, p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), n = fbm3(x*70 + sd, y*70, z*70, 2) - 0.45, a = Math.atan2(z, x), w = 1 + 0.06*Math.sin(a*2 + sd) + 0.04*Math.sin(a*3 + sd); p.setXYZ(k, x*w, y + 0.0022*n + (y > 0 && Math.hypot(x, z) > R*0.24 ? 0.0006*((k/14 | 0) % 2 ? 1 : -1) : 0), z*w); } g.computeVertexNormals();
      dress(g, (v) => { const rr = Math.hypot(v.x, v.z)/R, a = Math.atan2(v.z, v.x); if (v.y > 0.0068 && rr < 0.3) return [0.74, 0.62, 0.44]; if (v.y > -0.001 && rr < 0.93) { const s = 0.72 + 0.28*Math.sign(Math.sin(a*48)); return [0.78*s, 0.68*s, 0.50*s]; } const n = fbm3(v.x*170 + sd, v.y*60, v.z*170, 3), cr = smooth(0.47, 0.43, Math.abs(n - 0.5)*2 + 0.40); return [0.21 + 0.42*cr*0.55, 0.115 + 0.34*cr*0.5, 0.060 + 0.22*cr*0.45]; }, (v) => v.y > -0.001 ? 1 : clamp(v.y/0.0145, -1, 0), 0);
      { const a = g.attributes.aF; for (let k = 0; k < a.count; k++) if (p.getY(k) < 0) a.setY(k, 1); }
      const m = foodMaterial({ envMap: d.env, u: { ...d.def.u, uRnd: i } }, d.S); d.mats.push(m); const o = new THREE.Group(), me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; o.add(me);
      const dm = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.16, 0.12, 0.07), roughness: 0.05, transparent: true, opacity: 0.80, envMap: d.env, envMapIntensity: 2 }), drops = []; for (let k = 0; k < 9; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.0021 + (k % 3)*0.0006, 10, 8), dm), a = k*2.4 + i, rr = R*(0.38 + 0.40*((k*0.37) % 1)); b.position.set(Math.cos(a)*rr, 0.0014, Math.sin(a)*rr); b.scale.setScalar(0.001); o.add(b); drops.push(b); }
      out.push({ o, drops, x: lay[i][0], z: lay[i][1], yaw: i*1.1, h: 0.0166, r: 0.026 });
    }
    return out;
  },
  onigiri(d) {
    const out = [], t = riceTex();
    for (let i = 0; i < 2; i++) {
      const rr = (a) => { const s = a + Math.PI/6, k = Math.cos(((s % (Math.PI*2/3)) + Math.PI*2/3) % (Math.PI*2/3) - Math.PI/3); return 0.0305/Math.pow(Math.pow(Math.max(0.3, k), 5)*0.72 + 0.28*Math.pow(0.76, 5), 0.2)*0.90; };
      const g = slab(rr, 0.0145, 0.42, { nt: 60, np: 16, uv: 9, col: () => [0.96, 0.86, 0.68], warp: (p) => { const n = fbm3(p.x*180 + i*5, p.y*180, p.z*180, 2) - 0.45; p.multiplyScalar(1 + 0.055*n); } });
      const m = foodMaterial({ map: t.map, bump: t.bump, bumpScale: 2.2, envMap: d.env, u: { ...d.def.u, uRnd: i*3 } }, d.S); d.mats.push(m); const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true;
      out.push({ o, x: -0.040 + i*0.080, z: i ? 0.010 : -0.008, yaw: 0.3 + i*2.6, h: 0.0145, r: 0.030, m, from: 0.042, to: -0.042 });
    }
    return out;
  },
};

const FACE = [[0.13, '生'], [0.40, 'うっすら'], [0.62, '焼き色'], [1.20, 'こんがり'], [1.50, '焼きすぎ'], [99, '焦げ']];
export const faceWord = (b) => FACE.find(f => b < f[0])[1];
export const coreWord = (t) => t < 45 ? '生' : t < 50 ? 'レア' : t < 57 ? 'ミディアムレア' : t < 63 ? 'ミディアム' : t < 70 ? 'ミディアムウェル' : 'ウェルダン';

let _did = 1;
export class Dish {
  constructor(key, envMap) {
    this.id = _did++; this.key = key; this.def = DISHES[key]; this.env = envMap; this.mats = [];
    const u = U0(); this.S = { uB: u.uB, uMk: u.uMk, uBand: u.uBand, uCk: u.uCk, uCore: u.uCore, uWet: u.uWet, uSauce: u.uSauce, uSoot: u.uSoot };
    this.b = [0, 0]; this.mk = [0, 0]; this.ts = [14, 14]; this.core = key === 'onigiri' ? 30 : 12; this.flipped = false; this.sauce = 0; this.sauceT = 0; this.wet = key === 'onigiri' ? 0.05 : key === 'sazae' ? 0.12 : 0.35; this.flips = 0;
    this.where = 'tray'; this.slot = -1; this.q = 0; this.qf = 0; this.sizz = 0; this.smoke = 0; this.rest = 0; this.restGain = 0; this.age = 0; this.bitten = 0; this.cut = 0; this.drip = 1 + Math.random()*2; this.heat = { flame: 0, ember: 0 };
    this.pieces = BUILD[key](this); this.total = this.def.bites; this.pieces.forEach((p, i) => { p.i = i; p.ph = 0; p.gone = false; p.base = new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), p.yaw); p.o.quaternion.copy(p.base); });
  }
  // 皿や網の上での位置（親のローカル）。top は面の高さ
  poseOf(p, cx, cz, top, out) { const h = this.flipped ? (p.hf || p.h) : p.h; return out.set(cx + p.x, top + h, cz + p.z); }
  layOn(parent, cx, cz, top) { for (const p of this.pieces) if (!p.gone) { parent.add(p.o); this.poseOf(p, cx, cz, top, p.o.position); p.o.quaternion.copy(p.base); } }
  get left() { return this.total - this.bitten; }
  get down() { return this.flipped ? 0 : 1; }

  // over: 網が火の上にあるか（0..1）。pos: 皿の中心のワールド座標
  cook(dt, hearth, pos, over, pace = 1) {
    const d = this.def, h = this.heat; this.age += dt;
    if (this.where === 'grill' && over > 0.02) cookHeat(hearth, pos.x, pos.y, pos.z, h); else h.flame = h.ember = 0;
    const q = Math.min(1.9, (h.flame*0.72 + h.ember*1.15)*over), dn = this.down; this.q += (q - this.q)*Math.min(1, dt*2); this.qf += (h.flame*over - this.qf)*Math.min(1, dt*2);
    const Q = this.q, t = dt*pace, T = this.ts;
    T[dn] += (20 + Math.min(330, Q*265) - T[dn])*Math.min(1, t*0.32); T[1 - dn] += (Math.min(95, 20 + Q*45 + (T[1 - dn] > 60 ? 12 : 0)) - T[1 - dn])*Math.min(1, t*0.07);
    if (d.br) {
      const r = Math.max(0, (T[dn] - 112)/135)*d.br*(1 + 0.45*Math.max(0, this.qf - 1.0))*(this.sauce > 0.1 ? 1.25 : 1);
      this.b[dn] += r*t; this.mk[dn] = Math.min(1.4, this.mk[dn] + r*t*1.5); this.b[1 - dn] += t*0.0016*Q;
      const u = d.flip ? 0.9 : 1.3; this.S.uBand.value.set(...[0, 1].map(i => u*(1 + 2.6*Math.min(1.6, this.b[i]))));
    } else this.S.uSoot.value = Math.min(1, this.S.uSoot.value + t*0.012*Q);
    if (Q > 0.05) { this.core += (106 - this.core)*d.kc*Q*t; this.rest = 0; this.restGain = Math.min(4.5, 1.5 + 3*Math.min(1, Q)); }
    else { this.rest += dt; if (this.restGain > 0 && this.key === 'steak') { const g = Math.min(this.restGain, dt*0.22); this.core += g; this.restGain -= g; } else if (this.rest > 40) this.core += (30 - this.core)*dt*0.0016; }
    if (this.sauceT > 0) { const g = Math.min(this.sauceT, dt*0.8); this.sauceT -= g; this.sauce = Math.min(1, this.sauce + g); }
    // 脂と水気：焼けるほど表面に浮いてくる
    const wT = d.fat*smooth(0.15, 0.7, this.b[dn])*0.9 + 0.25 + (d.key === 'aji' ? 0.1 : 0); this.wet += ((this.key === 'onigiri' ? 0.04 : this.key === 'sazae' ? 0.12 : wT) - this.wet)*Math.min(1, dt*0.4);
    const hot = smooth(100, 190, T[dn]); this.sizz = this.where === 'grill' ? hot*(0.35 + 0.65*Math.min(1, Q))*(d.br ? 1 : 0.35*smooth(70, 95, this.core))*(0.6 + 0.5*d.fat) : Math.max(0, this.sizz - dt*0.6);
    this.smoke = this.where === 'grill' ? hot*(0.20 + 0.35*d.fat + 1.6*smooth(1.1, 1.7, this.b[dn])) + 0.3*this.sauceT : Math.max(0, this.smoke - dt*0.3);
    this._sync(dt);
  }
  _sync() {
    const S = this.S; S.uB.value.set(this.b[0], this.b[1]); S.uMk.value.set(this.mk[0], this.mk[1]); S.uCore.value = this.core; S.uCk.value = smooth(38, 68, this.core)*(this.key === 'onigiri' ? 0.1 : 0.9); S.uWet.value = this.wet; S.uSauce.value = this.sauce;
    if (this.key === 'sazae') { const bo = smooth(72, 92, this.core)*(this.where === 'grill' ? 1 : Math.max(0, 1 - this.rest/12)); for (const p of this.pieces) { p.lid.position.y = 0.0285 + bo*(0.0012 + 0.0009*Math.sin(this.age*23 + p.i*2)); p.lid.rotation.z = bo*0.05*Math.sin(this.age*17 + p.i); for (const b of p.bub) { const k = (this.age*1.7 + b.userData.s) % 1; b.scale.setScalar(Math.max(0.001, bo*(0.4 + 1.1*Math.sin(k*Math.PI)))); } } }
    if (this.key === 'shiitake') { const w = smooth(52, 74, this.core)*(1 - 0.8*smooth(90, 99, this.core)); for (const p of this.pieces) p.drops.forEach((b, i) => b.scale.setScalar(Math.max(0.001, w*smooth(i*0.06, i*0.06 + 0.4, w)*1.2))); }
  }

  // いまの状態を言葉にする
  status() {
    const d = this.def, dn = this.down, a = this.b[1 - dn], b = this.b[dn], o = { up: '', down: '', core: '', tip: '', want: '' };
    if (d.br && d.flip) { o.up = '上 ' + faceWord(a); o.down = '下 ' + faceWord(b); } else if (d.br) o.down = '傘 ' + faceWord(b);
    if (this.key === 'steak') o.core = '芯 ' + coreWord(this.core); else if (this.key === 'sazae') o.core = this.core < 55 ? 'まだ静か' : this.core < d.need ? '湯気が出てきた' : 'ふつふつ煮えている'; else if (this.key === 'shiitake') o.core = this.core < d.need ? 'まだ生' : '汗をかいてきた'; else if (d.need) o.core = '芯 ' + (this.core < d.need - 18 ? '生' : this.core < d.need ? 'もうすこし' : this.core > d.core[1] ? '焼きすぎ' : '火が通った');
    const burn = Math.max(this.b[0], this.b[1]);
    if (this.where === 'grill') {
      if (this.q < 0.12 && this.age > 4) { o.tip = '火が弱い'; }
      else if (b > 1.28) { o.tip = '焦げる'; o.want = d.flip && a < 0.6 ? 'flip' : 'serve'; }
      else if (this.ready) { o.tip = '食べごろ'; o.want = 'serve'; }
      else if (d.flip && b > 0.66 && a < 0.62) { o.tip = '返しどき'; o.want = 'flip'; }
      else if (d.flip && b > 0.92 && this.core < d.need) { o.tip = '返しながら'; o.want = 'flip'; }
      else if (d.sauce && this.sauce < 0.2 && ((d.br ? burn > 0.45 : this.core > 62))) { o.tip = d.sauce + 'をひとたらし'; o.want = 'sauce'; }
    }
    return o;
  }
  get ready() { const d = this.def, lo = d.br ? (d.flip ? Math.min(this.b[0], this.b[1]) : this.b[1]) : 1; return lo > (d.flip ? 0.58 : 0.42) && this.core >= Math.max(d.need, d.core[0] - (this.key === 'steak' ? 4 : 0)) && (!d.sauce || this.sauce > 0.2 || this.key === 'yakitori' || this.key === 'ebi'); }
  // 出来：3=最高 2=うまい 1=いまひとつ 0=焦げ ／ -1=まだ生（火に戻す）
  grade() {
    const d = this.def, hi = Math.max(this.b[0], this.b[1]), lo = d.flip ? Math.min(this.b[0], this.b[1]) : hi;
    if (d.need && this.core < d.need - 1) return -1;
    if (hi > 1.55) return 0;
    let s = 3; if (d.br && (lo < 0.5 || hi > 1.3)) s--; if (d.br && lo < 0.25) s--; if (this.core > d.core[1] + 1) s--; if (this.key === 'steak' && this.core < d.core[0] - 3) s--; if (d.sauce && this.sauce < 0.2 && this.key !== 'ebi') s--; if (this.key === 'steak' && this.rest < 12 && this.cut === 0) this.hurried = true;
    return Math.max(1, s);
  }
  dispose() { for (const p of this.pieces) { p.o.removeFromParent(); p.o.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); } this.mats.forEach(m => m.dispose()); }
}

// ───────── 網の上の置き場所 ─────────
export const SLOTS = [[-0.112, 0.086], [0.112, 0.086], [-0.112, -0.086], [0.112, -0.086]];
export const GRATE_TOP = 0.0022;
export { GRILL };
