// 酒：グラス・氷・液体・泡・瓶。
// 液体と氷は、直前のコマの画面（ぼかし済みの縮小画像）を曲げて映すので、炎を背にかざすと本当に透けて見える。
import * as THREE from '../lib/three.module.js';
import { mulberry, fbm3, canvas, tex } from './scene.js';
import { lathe, mergeGeos, rod, box } from './camp.js';

const V3 = THREE.Vector3;
const clamp = THREE.MathUtils.clamp;

// ───────── 献立 ─────────
export const LIQ = {
  whisky: { name: 'ウイスキー', col: [1.00, 0.50, 0.10], k: 0.66, cloud: 0.03, abv: 0.40 },
  shochu: { name: '焼酎', col: [0.95, 0.97, 0.98], k: 0.10, cloud: 0.01, abv: 0.25 },
  soda:   { name: '炭酸水', col: [0.96, 0.98, 1.00], k: 0.05, cloud: 0.0, abv: 0, fizz: 1 },
  lemon:  { name: 'レモン', col: [0.98, 0.93, 0.52], k: 0.75, cloud: 0.75, abv: 0 },
  beer:   { name: 'ビール', col: [1.00, 0.68, 0.17], k: 0.42, cloud: 0.10, abv: 0.05, fizz: 0.7 },
  sake:   { name: '日本酒', col: [0.97, 0.96, 0.86], k: 0.12, cloud: 0.02, abv: 0.15 },
  tea:    { name: 'ほうじ茶', col: [0.86, 0.42, 0.11], k: 0.9, cloud: 0.05, abv: 0 },
};
export const DRINKS = {
  beer:  { name: '瓶ビール', sub: 'きんきんに冷えたやつ', glass: 'jokki', steps: [['pour', 'beer', 1.0]] },
  high:  { name: 'ハイボール', sub: '濃いめも、薄めも', glass: 'jokki', steps: [['ice', 4], ['pour', 'whisky', 0.40], ['pour', 'soda', 1.0], ['stir']] },
  sour:  { name: 'レモンサワー', sub: '生をぎゅっと搾る', glass: 'jokki', steps: [['ice', 4], ['pour', 'shochu', 0.40], ['pour', 'soda', 1.0], ['lemon'], ['stir']] },
  kan:   { name: '熱燗', sub: '焚火の端で、ちろりを温める', glass: 'ochoko', steps: [['kan'], ['pour', 'sake', 1.0]] },
  rock:  { name: 'ウイスキー・ロック', sub: '氷がゆっくり溶ける', glass: 'rock', steps: [['ice', 1], ['pour', 'whisky', 0.80]] },
  tea:   { name: '熱いほうじ茶', sub: 'お酒を飲まない夜に。酔いざましにも', glass: 'mug', steps: [['pour', 'tea', 1.0]] },
};
export const DRINK_ORDER = ['beer', 'high', 'sour', 'kan', 'rock', 'tea'];

// ri: 内径, y0: 底の厚み, h: 口の高さ, cap: 満杯の量(ml), hold: 握る高さ
const SHAPE = {
  jokki:  { ri: 0.0365, ro: 0.0415, y0: 0.013, h: 0.128, cap: 400, hold: 0.064, r: 0.043, clear: true },
  rock:   { ri: 0.0370, ro: 0.0405, y0: 0.016, h: 0.086, cap: 240, hold: 0.046, r: 0.041, clear: true },
  ochoko: { ri: 0.0235, ro: 0.0262, y0: 0.006, h: 0.044, cap: 55, hold: 0.026, r: 0.026, clear: false },
  mug:    { ri: 0.0375, ro: 0.0390, y0: 0.003, h: 0.080, cap: 260, hold: 0.042, r: 0.040, clear: false },
};

// ───────── 透ける材質 ─────────
const COMMON = /* glsl */`
uniform sampler2D uPrev; uniform vec2 uRes, uCen; uniform float uTime, uFire, uLan, uAmb; uniform vec3 uFireP, uLanP;
varying vec3 vW, vN, vL;
float h3(vec3 p){ p = fract(p*vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y)*p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
// 炎とランタンの、つやとしての映り込み
vec3 gleam(vec3 n, vec3 v, float p){
  vec3 lf = uFireP - vW, ll = uLanP - vW; float df = dot(lf, lf), dl = dot(ll, ll); lf = normalize(lf); ll = normalize(ll); vec3 r = reflect(-v, n);
  return vec3(1.0, 0.52, 0.18)*uFire*(pow(max(0.0, dot(r, lf)), p)*7.0 + pow(max(0.0, dot(r, lf)), 7.0)*0.55)/(0.35 + df) + vec3(1.0, 0.72, 0.42)*uLan*pow(max(0.0, dot(r, ll)), p)*9.0/(0.3 + dl) + vec3(0.30, 0.36, 0.48)*uAmb*(0.25 + 0.75*max(0.0, r.y));
}
// 液体・氷の中に満ちる光
vec3 inner(void){ vec3 lf = uFireP - vW, ll = uLanP - vW; return vec3(1.0, 0.50, 0.17)*uFire/(0.35 + dot(lf, lf)) + vec3(1.0, 0.66, 0.34)*uLan/(0.3 + dot(ll, ll)) + vec3(0.42, 0.48, 0.60)*uAmb; }
`;
const VERT = /* glsl */`
varying vec3 vW, vN, vL; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; vL = position; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`;

const LIQ_FRAG = COMMON + /* glsl */`
uniform vec3 uCol; uniform float uK, uCloud, uFizz, uLevel, uAge; uniform vec3 uTop, uBase, uAxis;
void main(){
  if (vW.y > uTop.y + 0.0006*sin(vW.x*260.0 + uTime*5.0)) discard;
  vec3 v = normalize(cameraPosition - vW), n = normalize(vN); bool back = !gl_FrontFacing; if (back) n = vec3(0.0, 1.0, 0.0);
  vec2 uv = gl_FragCoord.xy/uRes, q = uv - uCen;
  // 円筒のレンズ：背景が左右さかさに、広く写る
  vec2 s = back ? uv + vec2(0.010*sin(vW.x*190.0 + uTime*3.0), 0.05) : uCen + vec2(-q.x*2.6, q.y*1.25 + 0.012);
  vec3 bg = texture2D(uPrev, clamp(s, 0.002, 0.998)).rgb;
  float th = back ? 0.55 : 0.35 + 0.95*max(0.0, dot(n, v));
  vec3 ab = pow(max(uCol, vec3(0.02)), vec3(uK*th*2.4)); vec3 lit = inner();
  vec3 c = bg*ab*(1.0 - 0.75*uCloud) + lit*uCol*uCol*(0.30*uK + 0.45*uCloud)*(0.6 + 0.7*th);
  // 炭酸の粒：壁に沿って昇る
  if (uFizz > 0.01 && !back) { float a = atan(vL.z, vL.x); for (int i = 0; i < 3; i++) { float fi = float(i), w = 26.0 + fi*15.0; vec2 g = vec2(a*w*0.32, vL.y*(150.0 + 60.0*fi) - uTime*(5.0 + 3.0*fi)); g.y += 23.0*fract(sin(floor(g.x)*12.9898 + fi)*43758.5); vec2 id = floor(g); vec2 f = fract(g) - 0.5; float r = h3(vec3(id, fi*7.0)); f.x += (r - 0.5)*0.5; float d = length(f*vec2(1.0, 1.15)); c += lit*vec3(1.0, 0.95, 0.85)*smoothstep(0.20, 0.10, d)*step(1.0 - 0.20*uFizz, r)*(0.30 + 0.45*fract(r*37.0)); } }
  if (back) { float ed = smoothstep(0.80, 1.0, length(vL.xz)/0.037); c += lit*uCol*0.10 + gleam(n, v, 60.0)*0.35 + lit*ed*0.10; }
  else c += gleam(n, v, 90.0)*0.25;
  gl_FragColor = vec4(c, 1.0);
}`;
const ICE_FRAG = COMMON + /* glsl */`
uniform float uMelt, uWetL; uniform vec3 uTint, uTopI;
void main(){
  vec3 v = normalize(cameraPosition - vW), n = normalize(vN + 0.35*(vec3(n3(vL*90.0), n3(vL*90.0 + 9.0), n3(vL*90.0 + 17.0)) - 0.5)); vec2 uv = gl_FragCoord.xy/uRes;
  vec2 s = uv + vec2(n.x, n.y)*0.085; vec3 bg = texture2D(uPrev, clamp(s, 0.002, 0.998)).rgb, bg2 = texture2D(uPrev, clamp(uv - vec2(n.x, n.y)*0.05, 0.002, 0.998)).rgb;
  float fr = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0), vein = smoothstep(0.50, 0.78, n3(vL*vec3(120.0, 60.0, 120.0) + 3.0)*0.6 + n3(vL*260.0)*0.4), core = smoothstep(0.018, 0.0, length(vL));
  vec3 lit = inner(), c = (bg*0.62 + bg2*0.30)*vec3(0.93, 0.98, 1.0) + lit*vec3(0.92, 0.97, 1.0)*(0.05 + 0.20*vein*(1.0 - uMelt) + 0.12*core + 0.30*fr) + gleam(n, v, 70.0)*0.7;
  float sub = smoothstep(uTopI.y + 0.002, uTopI.y - 0.004, vW.y); c = mix(c, c*uTint, sub);
  gl_FragColor = vec4(c, 1.0);
}`;
const GLASS_FRAG = COMMON + /* glsl */`
uniform float uFrost;
void main(){
  vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float fr = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.6); vec2 uv = gl_FragCoord.xy/uRes; vec3 lit = inner();
  vec3 bg = texture2D(uPrev, clamp(uv + vec2(n.x*0.16, n.y*0.05), 0.002, 0.998)).rgb;
  vec3 c = gleam(n, v, 120.0) + bg*fr*0.70 + lit*fr*0.16; float a = 0.05 + 0.42*fr;
  // 冷えたジョッキの曇りと水滴
  float hz = smoothstep(0.004, 0.03, vL.y)*(1.0 - smoothstep(0.100, 0.120, vL.y)), dr = smoothstep(0.70, 0.82, n3(vL*vec3(760.0, 620.0, 760.0)))*uFrost*hz, fz = uFrost*hz*(0.05 + 0.10*n3(vL*vec3(70.0, 40.0, 70.0))); c += lit*(fz*0.30 + dr*0.12) + bg*dr*0.25; a += fz*0.55 + dr*0.10;
  gl_FragColor = vec4(min(c, vec3(1.5)), clamp(a, 0.0, 1.0));   // 顔に近づけたとき、照り返しが白く飛ばないように
}`;

// 瓶：むこうの景色が、色ガラスと中身ごしにゆがんで透ける
const BOTTLE_FRAG = COMMON + /* glsl */`
uniform vec3 uTint; uniform float uDk;
void main(){
  vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float fr = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.0); vec2 uv = gl_FragCoord.xy/uRes, nv = (viewMatrix*vec4(n, 0.0)).xy;
  vec3 bg = texture2D(uPrev, clamp(uv - nv*vec2(0.11, 0.05), 0.002, 0.998)).rgb*0.75 + texture2D(uPrev, clamp(uv + nv*0.045, 0.002, 0.998)).rgb*0.25;
  vec3 lit = inner(), ab = pow(max(uTint, vec3(0.01)), vec3(uDk*(1.0 + 1.6*fr)));
  vec3 c = bg*ab*0.85 + lit*uTint*uTint*(0.030 + 0.10*fr) + gleam(n, v, 110.0)*0.9 + gleam(n, v, 9.0)*0.05*(0.3 + 0.7*fr);
  gl_FragColor = vec4(min(c, vec3(1.8)), 1.0);
}`;

export class Bar {
  // post: 直前の画面を持っている後処理
  constructor(scene, camp, post) {
    this.scene = scene; this.camp = camp; this.post = post;
    this.U = { uPrev: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uCen: { value: new THREE.Vector2(0.5, 0.5) }, uTime: { value: 0 }, uFire: { value: 0 }, uLan: { value: 0 }, uAmb: { value: 0.02 }, uFireP: { value: new V3(0, 0.4, 0) }, uLanP: { value: new V3() } };
    this.glasses = {}; for (const k in SHAPE) { const g = this.glasses[k] = this._glass(k); g.visible = false; scene.add(g); }
    this.bottles = this._bottles(); for (const k in this.bottles) { this.bottles[k].visible = false; scene.add(this.bottles[k]); }
    this.stream = this._stream(); this.reset();
    this._w = new V3();
  }
  reset() { this.mix = {}; this.kind = null; this.drink = null; this.level = 0; this.foam = 0; this.ice = 0; this.melt = 0; this.temp = 20; this.frost = 0; this.squeezed = 0; this.first = true; this.servedMl = 0; }
  get glass() { return this.kind ? this.glasses[this.kind] : null; }
  get sh() { return SHAPE[this.kind]; }
  setKind(k) { for (const n in this.glasses) this.glasses[n].visible = n === k; this.kind = k; }
  get empty() { return this.level < 0.03; }
  get abv() { let a = 0, t = 0; for (const k in this.mix) { a += this.mix[k]*LIQ[k].abv; t += this.mix[k]; } return t > 0 ? a/t : 0; }
  add(what, amt) { this.mix[what] = (this.mix[what] || 0) + amt; this.level = Math.min(1, this.level + amt); }
  drinkUp(amt) { const a = Math.min(amt, this.level), k = this.level > 0 ? (this.level - a)/this.level : 0; const alc = a*this.sh.cap*this.abv; for (const n in this.mix) this.mix[n] *= k; this.level -= a; this.foam = Math.max(0, this.foam - a*0.6); return { ml: a*this.sh.cap, alc: alc*0.79 }; }

  _mat(frag, extra, o = {}) { return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms: { ...this.U, ...extra }, ...o }); }
  _glass(k) {
    const S = SHAPE[k], g = new THREE.Group(), u = { uCol: { value: new THREE.Color(1, 1, 1) }, uK: { value: 0.1 }, uCloud: { value: 0 }, uFizz: { value: 0 }, uLevel: { value: 0 }, uAge: { value: 0 }, uTop: { value: new V3() }, uBase: { value: new V3() }, uAxis: { value: new V3() } };
    const inner = k === 'ochoko' ? [[0, S.y0], [0.010, S.y0], [0.0165, S.y0 + 0.006], [0.0215, S.y0 + 0.020], [S.ri, S.h]] : [[0, S.y0], [S.ri*0.90, S.y0], [S.ri*0.985, S.y0 + 0.004], [S.ri, S.y0 + 0.012], [S.ri, S.h]];
    const ig = lathe([...inner, [0, S.h]], 48);
    const liq = new THREE.Mesh(ig, this._mat(LIQ_FRAG, u, { side: THREE.DoubleSide })); liq.renderOrder = 21; liq.material.transparent = true; liq.visible = false; if (!S.clear) liq.scale.set(0.955, 1, 0.955); g.add(liq);
    const out = { liq, u, ice: [], foam: null, shell: null };
    if (S.clear) {
      const pts = k === 'jokki' ? [[0, 0.0005], [0.036, 0], [0.0405, 0.003], [S.ro, 0.010], [S.ro, 0.022], [S.ro - 0.001, 0.030], [S.ro - 0.001, 0.112], [S.ro - 0.0024, S.h - 0.003], [S.ro - 0.0032, S.h], [S.ri, S.h - 0.0006], [S.ri, S.y0 + 0.012], [S.ri*0.985, S.y0 + 0.004], [S.ri*0.90, S.y0], [0, S.y0]] : [[0, 0.0005], [0.034, 0], [0.0385, 0.003], [S.ro, 0.012], [S.ro, S.h - 0.002], [S.ro - 0.0016, S.h], [S.ri, S.h - 0.0006], [S.ri, S.y0 + 0.010], [S.ri*0.95, S.y0 + 0.002], [0, S.y0]];
      let sg = lathe(pts, 64);
      // 側面の面取り：ジョッキは縦の溝、ロックは底まわりの切り子
      { const p = sg.attributes.position, nn = 12; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z); if (r < S.ri + 0.001 || r < 0.02) continue; const a = Math.atan2(z, x), on = k === 'jokki' ? Math.min(1, Math.max(0, (y - 0.016)/0.012))*Math.min(1, Math.max(0, (0.108 - y)/0.012)) : Math.min(1, Math.max(0, (0.040 - y)/0.010)), d = 1 - 0.028*on*Math.pow(Math.abs(Math.cos(a*nn/2)), 0.7); p.setX(i, x*d); p.setZ(i, z*d); } sg.computeVertexNormals(); }
      if (k === 'jokki') { const c = new THREE.CatmullRomCurve3([new V3(0.038, 0.104, 0), new V3(0.058, 0.108, 0), new V3(0.073, 0.094, 0), new V3(0.074, 0.055, 0), new V3(0.064, 0.030, 0), new V3(0.038, 0.027, 0)]); sg = mergeGeos([sg, new THREE.TubeGeometry(c, 40, 0.0062, 12)]); }
      out.shell = new THREE.Mesh(sg, this._mat(GLASS_FRAG, { uFrost: { value: 0 } }, { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); out.shell.renderOrder = 24; g.add(out.shell);
      // 氷
      const iu = { uMelt: { value: 0 }, uWetL: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uTopI: { value: new V3() } }; out.iu = iu; const im = this._mat(ICE_FRAG, iu, { transparent: true }), r = mulberry(k === 'rock' ? 4 : 9), n = k === 'rock' ? 1 : 4;
      for (let i = 0; i < n; i++) {
        const s = k === 'rock' ? 0.0250 : 0.0135 + r()*0.0022, ge = new THREE.BoxGeometry(2, 2, 2, 8, 8, 8), p = ge.attributes.position, sd = r()*50; for (let q = 0; q < p.count; q++) { const v = new V3().fromBufferAttribute(p, q), l = v.length(), b = Math.pow(Math.pow(Math.abs(v.x), 6) + Math.pow(Math.abs(v.y), 6) + Math.pow(Math.abs(v.z), 6), 1/6); v.multiplyScalar(1/b).multiplyScalar(s*(0.95 + 0.16*(fbm3(v.x*1.3 + sd, v.y*1.3, v.z*1.3, 2) - 0.4))); void l; p.setXYZ(q, v.x, v.y, v.z); } ge.computeVertexNormals();
        const o = new THREE.Mesh(ge, im); o.renderOrder = 20; o.visible = false; g.add(o); const a = i*1.9 + 0.5, rr = k === 'rock' ? 0 : 0.0165;
        out.ice.push({ o, s, x: Math.cos(a)*rr, z: Math.sin(a)*rr, rest: S.y0 + s + (k === 'rock' ? 0 : i*0.0215), y: 0.3, vy: 0, rx: r()*0.8 - 0.4, ry: r()*6, rz: r()*0.8 - 0.4, ph: r()*6, half: s });
      }
    } else {
      const cer = k === 'ochoko' ? (() => { const c = canvas(256, 64), x = c.getContext('2d'); x.fillStyle = '#e9e5da'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#24407a'; x.fillRect(0, 30, 256, 4); x.fillRect(0, 38, 256, 1.5); return new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.22, envMap: this.camp.envMap, envMapIntensity: 0.6, side: THREE.DoubleSide }); })() : new THREE.MeshStandardMaterial({ color: new THREE.Color(0.055, 0.075, 0.065), roughness: 0.28, envMap: this.camp.envMap, envMapIntensity: 0.8, side: THREE.DoubleSide });
      const pts = k === 'ochoko' ? [[0, 0.002], [0.0125, 0.002], [0.0135, 0], [0.0150, 0], [0.0160, 0.004], [0.0225, 0.016], [0.0255, 0.030], [S.ro, S.h - 0.001], [S.ro - 0.001, S.h], [S.ri, S.h - 0.001], [0.0215, S.y0 + 0.020], [0.0165, S.y0 + 0.006], [0.010, S.y0], [0, S.y0]] : [[0, 0], [0.0365, 0], [S.ro, 0.004], [S.ro, S.h - 0.002], [S.ro + 0.0012, S.h], [S.ri, S.h - 0.0004], [S.ri, 0.006], [S.ri*0.95, S.y0], [0, S.y0]];
      let sg = lathe(pts, 48); if (k === 'mug') { const c = new THREE.CatmullRomCurve3([new V3(0.037, 0.068, 0), new V3(0.056, 0.069, 0), new V3(0.066, 0.052, 0), new V3(0.060, 0.026, 0), new V3(0.037, 0.018, 0)]); sg = mergeGeos([sg, new THREE.TubeGeometry(c, 30, 0.0036, 10)]); }
      out.shell = new THREE.Mesh(sg, cer); out.shell.castShadow = out.shell.receiveShadow = true; g.add(out.shell);
      if (k === 'ochoko') { const c = canvas(128, 128), x = c.getContext('2d'); x.fillStyle = '#ece8de'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#24407a'; x.lineWidth = 11; x.beginPath(); x.arc(64, 64, 46, 0, 6.3); x.stroke(); x.beginPath(); x.arc(64, 64, 21, 0, 6.3); x.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const e = new THREE.Mesh(new THREE.CircleGeometry(0.0145, 32).rotateX(-Math.PI/2), new THREE.MeshStandardMaterial({ map: t, roughness: 0.25 })); e.position.y = S.y0 + 0.0008; g.add(e); }
    }
    // 泡
    { const fg = new THREE.CylinderGeometry(S.ri*0.995, S.ri*0.995, 1, 40, 3), p = fg.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.4) p.setY(i, 0.5 + 0.0 ); const c = canvas(256, 128), x = c.getContext('2d'), r = mulberry(5); x.fillStyle = '#efe4cd'; x.fillRect(0, 0, 256, 128); for (let i = 0; i < 2600; i++) { const v = 200 + r()*50; x.fillStyle = `rgba(${v},${v*0.93},${v*0.80},0.6)`; x.beginPath(); x.arc(r()*256, r()*128, 0.6 + r()*r()*3.2, 0, 6.3); x.fill(); } const t = tex(c); t.repeat.set(3, 1);
      const m = new THREE.Mesh(fg, this._mat(COMMON + `uniform sampler2D uMap; void main(){ vec3 v = normalize(cameraPosition - vW), n = normalize(vN); vec2 uv = n.y > 0.5 ? vL.xz*9.0 : vec2(atan(vL.z, vL.x)*0.6, vW.y*7.0); float k = texture2D(uMap, uv).r; vec3 lf = normalize(uFireP - vW), ll = normalize(uLanP - vW); vec3 l = inner(); float w = 0.40 + 0.35*max(0.0, dot(n, lf)) + 0.25*max(0.0, dot(n, ll)) + 0.30*pow(max(0.0, dot(-v, lf)), 2.0); gl_FragColor = vec4(l*vec3(0.95, 0.86, 0.68)*w*(0.35 + 0.65*k*k)*1.15, 1.0); }`, { uMap: { value: t } }, { transparent: true })); m.visible = false; m.renderOrder = 22; g.add(m); out.foam = m; }
    g.userData = out; return g;
  }
  _bottles() {
    const e = this.camp.envMap, lab = (w, h, fn) => { const c = canvas(w, h), x = c.getContext('2d'); fn(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const F = '"Shippori Mincho","Yu Mincho","Hiragino Mincho ProN","Noto Serif JP",serif', glassy = (r, g, b, dk) => this._mat(BOTTLE_FRAG, { uTint: { value: new THREE.Color(r, g, b) }, uDk: { value: dk } }, { transparent: true });
    const band = (r, h, y, t, arc = 4.4) => { const g = new THREE.CylinderGeometry(r, r, h, 40, 1, true, -arc/2, arc); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, side: THREE.DoubleSide })); m.position.y = y; m.castShadow = m.receiveShadow = true; return m; };
    const add = (g, geo, m) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; g.add(o); return o; }, B = {};
    { // ウイスキー：業務用の大きな瓶
      const g = new THREE.Group();
      const m = glassy(1.0, 0.46, 0.10, 0.9); add(g, lathe([[0, 0], [0.044, 0], [0.048, 0.005], [0.048, 0.180], [0.045, 0.202], [0.030, 0.226], [0.0165, 0.244], [0.0145, 0.272], [0.0155, 0.274], [0.0155, 0.280], [0, 0.280]], 40), m);
      add(g, lathe([[0, 0.280], [0.0168, 0.280], [0.0168, 0.302], [0.0155, 0.304], [0, 0.304]], 24), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.05, 0.045, 0.04), roughness: 0.4, metalness: 0.6, envMap: e })).name = 'cap';
      g.add(band(0.0485, 0.105, 0.100, lab(700, 330, (x, w, h) => { x.fillStyle = '#d9b24a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a1a0c'; x.lineWidth = 6; x.strokeRect(14, 14, w - 28, h - 28); x.lineWidth = 2; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = '#23150a'; x.textAlign = 'center'; x.font = `800 150px ${F}`; x.fillText('熾', w/2, 182); x.font = `600 23px ${F}`; x.fillText('OKIBI  BLENDED  WHISKY', w/2, 236); x.font = `500 24px ${F}`; x.fillText('森の貯蔵庫　四十度', w/2, 284); }))); g.userData = { mouth: 0.304, r: 0.048, grip: 0.135, liq: 'whisky' }; B.whisky = g; }
    { // 焼酎
      const g = new THREE.Group(); add(g, lathe([[0, 0], [0.036, 0], [0.040, 0.004], [0.040, 0.175], [0.036, 0.196], [0.018, 0.224], [0.0135, 0.240], [0.0130, 0.272], [0, 0.272]], 40), glassy(0.86, 0.95, 0.94, 0.8));
      add(g, lathe([[0, 0.272], [0.0148, 0.272], [0.0148, 0.292], [0, 0.293]], 24), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.30, 0.03, 0.02), roughness: 0.4, metalness: 0.4, envMap: e })).name = 'cap';
      g.add(band(0.0405, 0.110, 0.098, lab(620, 370, (x, w, h) => { x.fillStyle = '#ece4d0'; x.fillRect(0, 0, w, h); x.fillStyle = '#7d1b14'; x.fillRect(0, 0, 16, h); x.fillRect(w - 16, 0, 16, h); x.fillStyle = '#1c1612'; x.textAlign = 'center'; x.font = `800 120px ${F}`; x.fillText('月夜', w/2, 170); x.font = `500 30px ${F}`; x.fillText('本格焼酎', w/2, 230); x.fillStyle = '#7d1b14'; x.beginPath(); x.arc(w/2, 300, 30, 0, 6.3); x.fill(); x.fillStyle = '#ece4d0'; x.font = `700 30px ${F}`; x.fillText('森', w/2, 311); }))); g.userData = { mouth: 0.293, r: 0.040, grip: 0.120, liq: 'shochu' }; B.shochu = g; }
    { // 炭酸水
      const g = new THREE.Group(); add(g, lathe([[0, 0], [0.027, 0], [0.032, 0.006], [0.032, 0.120], [0.028, 0.145], [0.0145, 0.180], [0.0130, 0.205], [0, 0.205]], 36), glassy(0.38, 0.86, 0.74, 0.9));
      add(g, lathe([[0, 0.205], [0.0142, 0.205], [0.0142, 0.217], [0, 0.218]], 24), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.45, 0.45, 0.44), roughness: 0.3, metalness: 1, envMap: e })).name = 'cap';
      g.add(band(0.0325, 0.062, 0.072, lab(560, 230, (x, w, h) => { x.fillStyle = '#e8eef0'; x.fillRect(0, 0, w, h); x.fillStyle = '#1f5f8a'; x.fillRect(0, 18, w, 10); x.fillRect(0, h - 28, w, 10); x.textAlign = 'center'; x.font = `800 96px ${F}`; x.fillText('強炭酸', w/2, 142); x.font = '600 24px sans-serif'; x.fillText('SPARKLING WATER', w/2, 182); }))); g.userData = { mouth: 0.218, r: 0.032, grip: 0.085, liq: 'soda' }; B.soda = g; }
    { // 瓶ビール
      const g = new THREE.Group(), m = glassy(0.78, 0.34, 0.09, 1.0); add(g, lathe([[0, 0], [0.032, 0], [0.0365, 0.005], [0.0365, 0.150], [0.033, 0.172], [0.020, 0.205], [0.0145, 0.232], [0.0132, 0.262], [0, 0.262]], 40), m);
      g.add(band(0.0370, 0.078, 0.084, lab(620, 290, (x, w, h) => { x.fillStyle = '#efe6cf'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8862c'; x.fillRect(0, 0, w, 14); x.fillRect(0, h - 14, w, 14); x.fillStyle = '#8d1f16'; x.beginPath(); x.ellipse(w/2, h/2 + 4, 190, 104, 0, 0, 6.3); x.fill(); x.fillStyle = '#f5ead0'; x.textAlign = 'center'; x.font = `800 104px ${F}`; x.fillText('焚火', w/2, h/2 + 24); x.font = `600 28px ${F}`; x.fillText('生 麦 酒', w/2, h/2 + 72); }))); g.userData = { mouth: 0.262, r: 0.0365, grip: 0.120, liq: 'beer' }; B.beer = g; }
    { // ちろり：錫の酒器
      const g = new THREE.Group(), tin = this.camp.steel.clone(); tin.color = new THREE.Color(0.46, 0.43, 0.38); tin.roughness = 0.38; tin.side = THREE.DoubleSide; add(g, lathe([[0, 0], [0.026, 0], [0.029, 0.004], [0.0305, 0.060], [0.0290, 0.088], [0.0315, 0.100], [0.0300, 0.100], [0.0275, 0.088], [0.0290, 0.060], [0.0275, 0.006], [0, 0.005]], 40), tin);
      const c = new THREE.CatmullRomCurve3([new V3(0.029, 0.086, 0), new V3(0.050, 0.094, 0), new V3(0.062, 0.078, 0), new V3(0.060, 0.045, 0), new V3(0.030, 0.026, 0)]); add(g, new THREE.TubeGeometry(c, 28, 0.0032, 8), tin); add(g, new THREE.ConeGeometry(0.0110, 0.030, 14, 1, true).rotateZ(Math.PI/2.7).translate(-0.034, 0.095, 0), tin);
      const s = new THREE.Mesh(new THREE.CircleGeometry(0.0275, 30).rotateX(-Math.PI/2), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.20, 0.18, 0.13), roughness: 0.05, envMap: e, envMapIntensity: 1.4 })); s.position.y = 0.080; g.add(s); g.userData = { mouth: 0.100, r: 0.030, grip: 0.050, liq: 'sake', spout: 0.046, handle: true }; B.chirori = g; }
    { // しょうゆ差し
      const g = new THREE.Group(); add(g, lathe([[0, 0], [0.018, 0], [0.021, 0.006], [0.022, 0.026], [0.016, 0.046], [0.0095, 0.054], [0, 0.054]], 28), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.030, 0.012, 0.006), roughness: 0.08, envMap: e, envMapIntensity: 1.8 })); add(g, lathe([[0, 0.054], [0.0115, 0.054], [0.0125, 0.062], [0.006, 0.069], [0, 0.070]], 24), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.30, 0.02, 0.014), roughness: 0.4 })); g.scale.setScalar(1.5); g.userData = { mouth: 0.100, r: 0.030, grip: 0.040, liq: 'soy' }; B.soy = g; }
    { // レモン半分
      const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.80, 0.55, 0.035), roughness: 0.45 }), s = new THREE.SphereGeometry(0.0245, 28, 14, 0, 6.29, Math.PI/2, Math.PI/2); s.scale(1, 1.25, 1); add(g, s, m); const c = canvas(256, 256), x = c.getContext('2d'); x.fillStyle = '#f3e08a'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fbf3cf'; x.beginPath(); x.arc(128, 128, 120, 0, 6.3); x.fill(); for (let i = 0; i < 9; i++) { const a = i/9*6.283; x.fillStyle = '#f0cf3e'; x.beginPath(); x.moveTo(128 + Math.cos(a + 0.35)*14, 128 + Math.sin(a + 0.35)*14); x.arc(128, 128, 104, a + 0.05, a + 0.64); x.closePath(); x.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; add(g, new THREE.CircleGeometry(0.0245, 30).rotateX(-Math.PI/2), new THREE.MeshStandardMaterial({ map: t, roughness: 0.25 })); g.userData = { r: 0.024 }; B.lemon = g; }
    return B;
  }
  _stream() {
    const N = 14, K = 8, pos = new Float32Array((N + 1)*(K + 1)*3), nrm = new Float32Array(pos.length), idx = []; for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i*(K + 1) + j, b = a + K + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(idx);
    const m = new THREE.Mesh(g, this._mat(COMMON + `uniform vec3 uCol; void main(){ vec3 v = normalize(cameraPosition - vW), n = normalize(vN); vec2 uv = gl_FragCoord.xy/uRes; vec3 bg = texture2D(uPrev, clamp(uv + n.xy*0.05, 0.002, 0.998)).rgb; gl_FragColor = vec4(bg*uCol*0.85 + inner()*uCol*0.10 + gleam(n, v, 60.0)*0.8, 1.0); }`, { uCol: { value: new THREE.Color(1, 1, 1) } }, { transparent: true })); m.frustumCulled = false; m.renderOrder = 23; m.visible = false; this.scene.add(m); return { m, pos, nrm, N, K };
  }
  // 口 p0 から液面 p1 へ落ちる一筋
  setStream(p0, p1, amt, what, t) {
    const S = this.stream; if (!(amt > 0.02)) { S.m.visible = false; return; } S.m.visible = true; const c = LIQ[what] ? LIQ[what].col : [0.10, 0.03, 0.01]; S.m.material.uniforms.uCol.value.setRGB(...c);
    for (let i = 0; i <= S.N; i++) { const k = i/S.N, x = p0.x + (p1.x - p0.x)*Math.sqrt(k), z = p0.z + (p1.z - p0.z)*Math.sqrt(k), y = p0.y + (p1.y - p0.y)*k, r = (what === 'soy' ? 0.0019 : 0.0030)*(0.55 + 0.45*amt)*(1 - 0.42*k)*(1 + 0.14*Math.sin(k*17 - t*26)); for (let j = 0; j <= S.K; j++) { const a = j/S.K*Math.PI*2, q = (i*(S.K + 1) + j)*3; S.nrm[q] = Math.cos(a); S.nrm[q + 1] = 0; S.nrm[q + 2] = Math.sin(a); S.pos[q] = x + Math.cos(a)*r; S.pos[q + 1] = y; S.pos[q + 2] = z + Math.sin(a)*r; } }
    S.m.geometry.attributes.position.needsUpdate = S.m.geometry.attributes.normal.needsUpdate = true;
  }
  dropIce(i) { const q = this.glass.userData.ice[i]; if (!q) return; q.o.visible = true; q.y = this.sh.h + 0.035; q.vy = 0; q.fell = false; this.ice = Math.max(this.ice, i + 1); }
  surfaceY() { return this.sh.y0 + (this.sh.h*0.93 - this.sh.y0)*this.level; }

  update(dt, t, s) {
    const U = this.U, P = this.post; U.uPrev.value = P.down[1] ? P.down[1].texture : null; U.uRes.value.set(P.w, P.h); U.uTime.value = t; U.uFire.value = s.fire; U.uLan.value = s.lan; U.uAmb.value = s.amb; U.uFireP.value.copy(s.fireP); U.uLanP.value.copy(s.lanP);
    const g = this.glass; if (!g) return null; const o = g.userData, S = this.sh, ev = [];
    g.updateMatrixWorld(); this._w.set(0, S.h*0.5, 0).applyMatrix4(g.matrixWorld).project(s.camera); U.uCen.value.set(this._w.x*0.5 + 0.5, this._w.y*0.5 + 0.5);
    // 混ざった色
    let tot = 0, r = 0, gg = 0, b = 0, k = 0, cl = 0, fz = 0; for (const n in this.mix) { const q = LIQ[n], v = this.mix[n]; if (v < 1e-5) continue; const w = v*q.k; tot += v; r += Math.log(Math.max(0.02, q.col[0]))*w; gg += Math.log(Math.max(0.02, q.col[1]))*w; b += Math.log(Math.max(0.02, q.col[2]))*w; k += w; cl += v*q.cloud; fz += v*(q.fizz || 0); }
    if (tot > 0) { o.u.uCol.value.setRGB(Math.exp(r/k), Math.exp(gg/k), Math.exp(b/k)); o.u.uK.value = k/tot; o.u.uCloud.value = cl/tot; o.u.uFizz.value = Math.min(1, fz/tot)*(0.25 + 0.75*Math.exp(-this.flat)); this.flat += dt*0.008; } else this.flat = 0;
    o.liq.visible = this.level > 0.012; const sy = this.surfaceY(); this._w.set(0, sy, 0).applyMatrix4(g.matrixWorld); o.u.uTop.value.copy(this._w);
    if (o.iu) { o.iu.uTopI.value.copy(this._w); o.iu.uTint.value.setRGB(1, 1, 1).lerp(o.u.uCol.value, clamp(o.u.uK.value*0.75, 0, 0.8)); this.melt = Math.min(0.85, this.melt + dt*(this.level > 0.05 ? 0.0011 : 0.0004)); o.iu.uMelt.value = this.melt; }
    o.ice.forEach((q, i) => {
      if (i >= this.ice) { q.o.visible = false; return; } q.o.visible = true; const sc = 1 - 0.42*this.melt, fl = sy - q.half*0.35 - (this.ice - 1 - i)*0.0205*sc, tgt = this.level > 0.05 ? Math.min(Math.max(q.rest, Math.min(fl, q.rest + 0.075)), S.h - q.half*0.4) : q.rest;
      if (!q.fell) { q.vy -= 9.8*dt; q.y += q.vy*dt; if (q.y <= tgt) { q.y = tgt; q.fell = true; q.vy = 0; ev.push('clink'); } } else q.y += (tgt - q.y)*Math.min(1, dt*6);
      const bob = this.level > 0.1 ? 0.0006*Math.sin(t*1.7 + q.ph) : 0, sw = (s.swirl || 0); const a = sw*6; q.o.position.set(q.x*Math.cos(a) - q.z*Math.sin(a), q.y + bob, q.x*Math.sin(a) + q.z*Math.cos(a)); q.o.rotation.set(q.rx, q.ry + a + 0.04*Math.sin(t*0.7 + q.ph), q.rz); q.o.scale.setScalar(sc);
    });
    if (this.foam > 0) this.foam = Math.max(0, this.foam - dt*(0.0035 + 0.018*Math.max(0, this.foam - 0.24)));
    const fh = this.foam*(S.h - S.y0); o.foam.visible = fh > 0.0015 && this.level > 0.02; if (o.foam.visible) { o.foam.scale.set(1, fh, 1); o.foam.position.y = Math.min(sy + fh*0.5 - 0.001, S.h + 0.006 - fh*0.5); }
    if (o.shell.material.uniforms) o.shell.material.uniforms.uFrost.value = this.frost; this.frost += ((this.ice > 0 && this.level > 0.1 ? 0.75 : this.drink === 'beer' ? 0.9 : 0.05) - this.frost)*Math.min(1, dt*0.12);
    return ev;
  }
}
