// キャラの3Dモデル：読み込み、トゥーン調の描画、骨の計算
import * as T from '../lib/three.custom.js';
import { faceTexture } from './faces.js';
export const BONES = ['hips', 'chest', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR', 'tail1', 'tail2', 'acc1', 'acc2', 'wpn'];
const NB = BONES.length, D = Math.PI / 180;
export const LIGHT = { key: new T.Vector3(-.45, .75, .62).normalize(), rim: new T.Color('#ffb46b'), shade: new T.Color('#7b6bc4'), glow: new T.Color(0, 0, 0) };
const SKIN = `
attribute vec4 aCol,aSi,aSw; uniform vec4 uB[${NB * 3}]; varying vec3 vN,vP; varying vec4 vC;
void sk(vec4 p,vec3 n,out vec3 q,out vec3 m){q=vec3(0.);m=vec3(0.);for(int i=0;i<4;i++){float w=aSw[i];if(w<=0.)continue;int b=int(aSi[i]+.5)*3;vec4 r0=uB[b],r1=uB[b+1],r2=uB[b+2];q+=w*vec3(dot(r0,p),dot(r1,p),dot(r2,p));m+=w*vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n));}}`;
const HUE = `vec3 hue(vec3 c,float a){if(a==0.)return c;vec3 k=vec3(.57735);float s=sin(a),o=cos(a);return clamp(c*o+cross(k,c)*s+k*dot(k,c)*(1.-o),0.,1.);}`;
const bodyVS = `${SKIN}
void main(){vec3 q,m;sk(vec4(position/8192.,1.),normal,q,m);vec4 w=modelMatrix*vec4(q,1.);vN=normalize(mat3(modelMatrix)*m);vP=w.xyz;vC=aCol;gl_Position=projectionMatrix*viewMatrix*w;}`;
const LITE = `uniform vec3 uKey,uRim,uShade,uGlow,uFlashC; uniform float uFlash,uHeat,uHue,uIce,uT;
vec3 lit(vec3 c,vec3 N,vec3 V,float gl){float d=dot(N,uKey);float r=smoothstep(-.12,.1,d);vec3 sh=c*mix(vec3(1.),uShade,.72)*.92;vec3 o=mix(sh,c*mix(.93,1.0,smoothstep(.1,.8,d)),r);o+=c*.05*smoothstep(.2,1.,N.y);
float f=1.-max(dot(N,V),0.);o+=uRim*smoothstep(.58,.82,f)*(.32+.68*smoothstep(-.3,.6,N.y-N.x*.35))*.62;vec3 H=normalize(uKey+V);float s=max(dot(N,H),0.);o+=vec3(1.)*gl*(smoothstep(.955,.972,s)*.75+smoothstep(.75,1.,s)*.12);
o+=c*uGlow*(.35+.65*max(N.y,0.));if(uHeat>0.){float p=.75+.25*sin(uT*9.);o+=vec3(1.,.32,.05)*uHeat*(smoothstep(.35,.95,f)*1.1+.12)*p;}if(uIce>0.)o=mix(o,vec3(.62,.88,1.)*(.55+.45*r)+smoothstep(.5,.9,f)*.5,uIce);return mix(o,uFlashC,uFlash);}`;
const bodyFS = `precision highp float; varying vec3 vN,vP; varying vec4 vC; uniform float uAlpha; ${HUE} ${LITE}
void main(){if(uAlpha<1.){vec2 p=mod(floor(gl_FragCoord.xy),4.);float t=fract(dot(p,vec2(.5,.25))+dot(p,p)*.0625);if(t>=uAlpha)discard;}vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float a=vC.a*255.;bool dye=a>=127.5;float gl=dye?(a-128.)/127.:a/127.;vec3 c=dye?hue(vC.rgb,uHue):vC.rgb;gl_FragColor=vec4(lit(c,N,V,gl),1.);}`;
const outVS = `${SKIN} uniform float uOut;
void main(){vec3 q,m;sk(vec4(position/8192.,1.),normal,q,m);vec4 w=modelMatrix*vec4(q,1.);vec3 n=normalize(mat3(modelMatrix)*m);vec4 v=viewMatrix*w;float k=uOut*clamp(-v.z*.075,.55,2.4);v.xyz+=(mat3(viewMatrix)*n)*k;vC=aCol;vN=n;vP=w.xyz;gl_Position=projectionMatrix*v;}`;
const outFS = `precision highp float; varying vec4 vC; varying vec3 vP,vN; uniform vec3 uLine; uniform float uAlpha,uHue,uFlash; ${HUE}
void main(){if(uAlpha<1.){vec2 p=mod(floor(gl_FragCoord.xy),4.);float t=fract(dot(p,vec2(.5,.25))+dot(p,p)*.0625);if(t>=uAlpha)discard;}vec3 c=vC.a>.499?hue(vC.rgb,uHue):vC.rgb;gl_FragColor=vec4(c*c*vec3(.17,.1,.2)+uLine,1.);}`;
const faceVS = `uniform vec4 uB[${NB * 3}]; uniform float uBone,uCell; attribute vec2 aUv; varying vec2 vU; varying vec3 vN,vP;
void main(){int b=int(uBone)*3;vec4 p=vec4(position/8192.,1.);vec3 q=vec3(dot(uB[b],p),dot(uB[b+1],p),dot(uB[b+2],p)),n=vec3(dot(uB[b].xyz,normal),dot(uB[b+1].xyz,normal),dot(uB[b+2].xyz,normal));vec4 w=modelMatrix*vec4(q,1.);vN=normalize(mat3(modelMatrix)*n);vP=w.xyz;vU=(vec2(aUv.x,1.-aUv.y)+vec2(mod(uCell,4.),floor(uCell/4.)))/vec2(4.,2.);gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z-=.0008*gl_Position.w;}`;
const faceFS = `precision highp float; varying vec2 vU; varying vec3 vN,vP; uniform sampler2D map; uniform float uAlpha; ${LITE}
void main(){if(uAlpha<1.){vec2 p=mod(floor(gl_FragCoord.xy),4.);float t=fract(dot(p,vec2(.5,.25))+dot(p,p)*.0625);if(t>=uAlpha)discard;}vec4 c=texture2D(map,vU);if(c.a<.02)discard;vec3 N=normalize(vN),V=normalize(cameraPosition-vP);gl_FragColor=vec4(lit(c.rgb,N,V,0.),c.a);}`;

const cache = {};
export async function loadModel(key) {
  if (cache[key]) return cache[key]; return cache[key] = (async () => {
    const buf = await (await fetch(new URL(`../assets/${key}.bin`, import.meta.url))).arrayBuffer(), n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), base = 4 + n, A = { Int16Array, Int8Array, Uint8Array, Uint16Array, Uint32Array, Float32Array };
    const get = k => { const [o, l, t] = h.seg[k], C = A[t]; return new C(buf.slice(base + o, base + o + l * C.BYTES_PER_ELEMENT)); }, at = (k, s, nm) => new T.BufferAttribute(get(k), s, nm);
    const g = new T.BufferGeometry(); g.setAttribute('position', at('pos', 3)); g.setAttribute('normal', at('nor', 3, true)); g.setAttribute('aCol', at('col', 4, true)); g.setAttribute('aSi', at('si', 4)); g.setAttribute('aSw', at('sw', 4, true)); g.setIndex(at('idx', 1));
    const f = new T.BufferGeometry(); f.setAttribute('position', at('fpos', 3)); f.setAttribute('normal', at('fnor', 3, true)); f.setAttribute('aUv', at('fuv', 2)); f.setIndex(at('fidx', 1));
    return { key, g, f, tex: faceTexture(key), bind: h.bind, faceBone: BONES.indexOf(h.faceBone) };
  })();
}
// 「極の姿」は、もとのキャラと同じ動きかたをする
export const baseKey = k => /^(hibana|ponta|sui|kon|daru|yuki)2$/.test(k) ? k.slice(0, -1) : k;
// ポーズの並び
export const PO = { hy: 0, hz: 1, hx: 2, h: 3, c: 6, n: 9, R: 12, L: 15, FR: 18, FL: 21, rs: 24, ls: 25, frs: 26, fls: 27, fr: 28, fl: 29, sp: 30, sq: 33, w: 34, ty: 37, tp: 38, hs: 39, N: 40 };
export const poseArr = o => { const a = new Float32Array(PO.N); a[24] = a[25] = a[26] = a[27] = a[33] = a[39] = 1; return setPose(a, o); };
export function setPose(a, o) { for (const k in o) { const i = PO[k], v = o[k]; if (i === undefined) continue; if (typeof v === 'number') a[i] = v; else for (let j = 0; j < v.length; j++) a[i + j] = v[j]; } return a; }
const q1 = new T.Quaternion(), q2 = new T.Quaternion(), qh = new T.Quaternion(), qc = new T.Quaternion(), qn = new T.Quaternion(), qr = new T.Quaternion(), e1 = new T.Euler(), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), v4 = new T.Vector3(), m1 = new T.Matrix4(), m2 = new T.Matrix4(), root = new T.Matrix4(), one = new T.Vector3(1, 1, 1);
const eq = (q, x, y, z) => q.setFromEuler(e1.set(x * D, y * D, z * D, 'YXZ'));

export class Rig {
  constructor(model, hue = 0) {
    this.m = model; this.rub = /^pacha/.test(model.key) ? .9 : 0; // ゴムひもの手足は、のびても細くならない
    this.u = { uB: { value: Array.from({ length: NB * 3 }, () => new T.Vector4()) }, uFlash: { value: 0 }, uFlashC: { value: new T.Color(1, 1, 1) }, uHeat: { value: 0 }, uHue: { value: hue }, uIce: { value: 0 }, uT: { value: 0 }, uAlpha: { value: 1 }, uKey: { value: LIGHT.key }, uRim: { value: LIGHT.rim }, uShade: { value: LIGHT.shade }, uGlow: { value: LIGHT.glow }, uOut: { value: .021 }, uLine: { value: new T.Color(.045, .02, .07) }, uBone: { value: model.faceBone }, uCell: { value: 0 }, map: { value: model.tex } };
    const mk = (vs, fs, o) => new T.ShaderMaterial(Object.assign({ vertexShader: vs, fragmentShader: fs, uniforms: this.u }, o));
    this.g = new T.Group(); this.body = new T.Mesh(model.g, mk(bodyVS, bodyFS)); this.out = new T.Mesh(model.g, mk(outVS, outFS, { side: T.BackSide })); this.face = new T.Mesh(model.f, mk(faceVS, faceFS, { transparent: true, depthWrite: false }));
    for (const m of [this.body, this.out, this.face]) { m.frustumCulled = false; this.g.add(m); } this.face.renderOrder = 2;
    const b = this.b = {}; for (const k of BONES) b[k] = new T.Vector3(...model.bind[k]); this.pos = {}; for (const k of BONES) this.pos[k] = new T.Vector3(); this.sway = { x: 0, y: 0, vx: 0, vy: 0 }; this.lim = {};
    for (const [a, c, d] of [['armL', 'foreL', 'handL'], ['armR', 'foreR', 'handR'], ['legL', 'shinL', 'footL'], ['legR', 'shinR', 'footR']]) { const dir = b[d].clone().sub(b[a]); this.lim[a] = { a, c, d, len: dir.length(), dir: dir.normalize() }; }
  }
  set(bone, m) { const e = m.elements, i = BONES.indexOf(bone) * 3, B = this.u.uB.value, p = this.b[bone]; for (let r = 0; r < 3; r++) { const x = e[r], y = e[4 + r], z = e[8 + r]; B[i + r].set(x, y, z, e[12 + r] - (x * p.x + y * p.y + z * p.z)); } }
  put(bone, pos, q, s = one) { m1.compose(pos, q, s); m1.premultiply(root); this.pos[bone].setFromMatrixPosition(m1); this.set(bone, m1); }
  apply(p, sway) { // p: ポーズ
    const b = this.b, P = PO, sq = p[33], sx = 1 / Math.sqrt(Math.max(.2, sq)); const cyy = b.head.y; eq(qr, p[30], p[31], p[32]); m1.makeTranslation(0, cyy, 0); m2.makeRotationFromQuaternion(qr); root.copy(m1).multiply(m2); m1.makeTranslation(0, -cyy, 0); root.multiply(m1); m1.makeScale(sx, sq, sx); root.multiply(m1);
    eq(qh, p[3], p[4], p[5]); const hip = v1.set(b.hips.x + p[2], b.hips.y + p[0], b.hips.z + p[1]).clone(); this.put('hips', hip, qh);
    eq(qc, p[6], p[7], p[8]).premultiply(qh); const ch = b.chest.clone().sub(b.hips).applyQuaternion(qh).add(hip); this.put('chest', ch, qc);
    eq(qn, p[9], p[10], p[11]).premultiply(qc); const hd = b.head.clone().sub(b.chest).applyQuaternion(qc).add(ch); v2.setScalar(p[39]); this.put('head', hd, qn, v2);
    const limb = (l, S, H, pole, scale, rootQ, rotEnd) => {
      const B = this.lim[l], d = v3.copy(H).sub(S), L = d.length() || .001, len = B.len; let bend = L < len ? Math.sqrt(len * len - L * L) * .5 : 0; bend = Math.min(bend, .16); const E = S.clone().add(H).multiplyScalar(.5).addScaledVector(pole, bend); const seg = (bone, A, C, half) => { const dv = C.clone().sub(A), l2 = dv.length() || .001; dv.divideScalar(l2); q1.setFromUnitVectors(B.dir, dv); m1.makeRotationFromQuaternion(q1); const k = l2 / (len * .5), t = Math.max(this.rub, Math.min(1.25, 1 / Math.sqrt(k))), dd = B.dir, e = m2.identity().elements, f = k - t; const X = [dd.x, dd.y, dd.z]; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) e[c * 4 + r] = (r === c ? t : 0) + f * X[r] * X[c]; m1.multiply(m2); m1.setPosition(A); m1.premultiply(root); this.pos[bone].setFromMatrixPosition(m1); this.set(bone, m1); return dv; };
      seg(B.a, S, E); const dv = seg(B.c, E, H); if (rotEnd) q2.copy(rotEnd); else q2.setFromUnitVectors(B.dir, dv); v2.setScalar(scale); this.put(B.d, H, q2, v2);
    };
    const sh = k => b[k].clone().sub(b.chest).applyQuaternion(qc).add(ch), hj = k => b[k].clone().sub(b.hips).applyQuaternion(qh).add(hip);
    limb('armR', sh('armR'), new T.Vector3(-p[14], p[13], p[12]), v4.set(-.55, -.5, -.65).normalize(), p[24], null); const handR = new T.Vector3(-p[14], p[13], p[12]);
    limb('armL', sh('armL'), new T.Vector3(p[17], p[16], p[15]), v4.set(.55, -.5, -.65).normalize(), p[25], null);
    const fq = (k, pit) => eq(new T.Quaternion(), pit, p[4] * .5 + (k === 'R' ? -14 : 14), 0), fy = b.footL.y;
    limb('legR', hj('legR'), new T.Vector3(-p[20], fy + p[19], p[18]), v4.set(-.15, .1, 1).normalize(), p[26], null, fq('R', p[28])); limb('legL', hj('legL'), new T.Vector3(p[23], fy + p[22], p[21]), v4.set(.15, .1, 1).normalize(), p[27], null, fq('L', p[29]));
    const s = sway || this.sway, cape = this.m.key === 'kronos' || this.m.key === 'baron' || this.m.key === 'bou2', kite = this.m.key === 'hayate', tq = kite || cape && this.m.key !== 'bou2' ? qc : qh, cl0 = v => cape ? Math.max(-5, v) : v; const tl = b.tail1.clone().sub(cape || kite ? b.chest : b.hips).applyQuaternion(tq).add(cape || kite ? ch : hip); eq(q1, cl0(p[38] + s.y * 34), p[37] + s.x * (cape ? 9 : 26), 0).premultiply(tq); this.put('tail1', tl, q1); const t2 = b.tail2.clone().sub(b.tail1).applyQuaternion(q1).add(tl); eq(q2, cl0(p[38] * .6 + s.y * 46), p[37] * .8 + s.x * (cape ? 12 : 40), 0).premultiply(q1); this.put('tail2', t2, q2);
    const key = baseKey(this.m.key), par = key === 'kon' ? [qc, b.chest, ch] : key === 'daru' ? [qc, b.chest, ch] : [qn, b.head, hd]; const a1 = b.acc1.clone().sub(par[1]).applyQuaternion(par[0]).add(par[2]); eq(q1, s.z * -26 + s.y * (key === 'kon' ? 38 : 14), 0, key === 'sui' ? s.y * -30 : s.x * 14).premultiply(par[0]); this.put('acc1', a1, q1);
    if (key === 'kon') { const a2 = b.acc2.clone().sub(b.acc1).applyQuaternion(q1).add(a1); eq(q2, s.y * 40, s.x * 30, 0).premultiply(q1); this.put('acc2', a2, q2); } else { const a2 = b.acc2.clone().sub(par[1]).applyQuaternion(par[0]).add(par[2]); eq(q2, key === 'gara' ? p[34] : cape ? Math.max(-3, s.y * 26) : s.z * -26 + s.y * 14, 0, key === 'sui' ? s.y * 30 : 0).premultiply(par[0]); this.put('acc2', a2, q2); }
    eq(q1, p[34], p[35], p[36]); this.put('wpn', handR, q1); this.tipv = (this.tipv || new T.Vector3()).set(0, 0, 1.15).applyQuaternion(q1).add(handR).applyMatrix4(root);
  }
}
