// 人体：焼いたメッシュの読み込み、骨の姿勢計算(FK)、手足の逆算(IK)、マフラーの布、倒れたときのラグドール
import * as T from '../lib/three.module.js';
import { BONES, B, UPPER, FORE, THIGH, SHIN } from './rig.js';
import { humanMaterial, propMaterial } from './mat.js';
const V = T.Vector3, Q = T.Quaternion, D2R = Math.PI/180;
export { B };
// ── 読み込み ──
export function parseHuman(ab) {
  const [n, m] = new Uint32Array(ab, 0, 2); let o = 8; const g = new T.BufferGeometry();
  const pq = new Int16Array(ab, o, n*4); o += n*8; const pos = new Float32Array(n*3); for (let i = 0; i < n; i++) { pos[i*3] = pq[i*4]/16000; pos[i*3 + 1] = pq[i*4 + 1]/16000; pos[i*3 + 2] = pq[i*4 + 2]/16000; }
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(ab, o, n*4), 4, true)); o += n*4;
  for (const [k, norm] of [['aCol', true], ['aMat', true], ['skinIndex', false], ['skinWeight', true]]) { g.setAttribute(k, new T.BufferAttribute(new Uint8Array(ab, o, n*4), 4, norm)); o += n*4; }
  g.setIndex(new T.BufferAttribute(new Uint32Array(ab, o, m), 1));
  g.boundingSphere = new T.Sphere(new V(0, 0.9, 0), 2.2); return g;
}
// ── 姿勢の項目（角度は度、p* は m） ──
export const CH = ['px', 'py', 'pz', 'rx', 'ry', 'rz', 'sx', 'sy', 'sz', 'cx', 'cy', 'cz', 'nx', 'ny', 'hx', 'hy', 'hz',
  ...['L', 'R'].flatMap(s => ['cl' + s, 'af' + s, 'aa' + s, 'at' + s, 'e' + s, 'w' + s, 'tf' + s, 'ta' + s, 'tt' + s, 'k' + s, 'f' + s, 'o' + s])];
export const CI = Object.fromEntries(CH.map((c, i) => [c, i])); export const NC = CH.length;
export const newPose = () => new Float32Array(NC);
export const P = (o) => { const a = new Float32Array(NC); for (const k in o) { if (!(k in CI)) throw new Error('pose ' + k); a[CI[k]] = o[k]; } return a; };
const MIR = CH.map(c => /[LR]$/.test(c) ? CI[c.slice(0, -1) + (c.endsWith('L') ? 'R' : 'L')] : CI[c]), NEG = CH.map(c => ['ry', 'rz', 'sy', 'sz', 'cy', 'cz', 'ny', 'hy', 'hz', 'px'].includes(c) ? -1 : 1);
export const mirror = (a) => { const r = new Float32Array(NC); for (let i = 0; i < NC; i++) r[i] = a[MIR[i]]*NEG[i]; return r; };
export const mixP = (o, a, b, t) => { for (let i = 0; i < NC; i++) o[i] = a[i] + (b[i] - a[i])*t; return o; };
export const addP = (o, a, k = 1) => { for (let i = 0; i < NC; i++) o[i] += a[i]*k; return o; };

const _q = new Q(), _q2 = new Q(), _e = new T.Euler(), _a = new V(), _b = new V(), _c = new V(), _d = new V(), _t = new V(), _p = new V(), X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1);
const ALIGN = { L: new Q().setFromAxisAngle(Z, -Math.PI/4), R: new Q().setFromAxisAngle(Z, Math.PI/4) }, ALIGNi = { L: ALIGN.L.clone().invert(), R: ALIGN.R.clone().invert() };
const eul = (b, x, y, z, ord = 'YXZ') => b.quaternion.setFromEuler(_e.set(x*D2R, y*D2R, z*D2R, ord));
const HEEL = new V(0, -0.075, -0.045), BALL = new V(0, -0.028, 0.035), TIP = new V(0, -0.024, 0.085);
let ASSET = {};
export const setAssets = (a) => { ASSET = a; };

export class Body {
  constructor(kind, scene, opt = {}) {
    this.kind = kind; this.scene = scene; this.root = new T.Group(); this.bones = BONES.map(b => { const o = new T.Bone(); o.name = b.n; return o; });
    BONES.forEach((b, i) => { const p = b.p ? BONES[B[b.p]].at : [0, 0, 0]; this.bones[i].position.set(b.at[0] - p[0], b.at[1] - p[1], b.at[2] - p[2]); (b.p ? this.bones[B[b.p]] : this.root).add(this.bones[i]); });
    this.mat = humanMaterial(ASSET.face[kind === 'guard' ? 'guard' : 'nagi'], opt);
    this.mesh = new T.SkinnedMesh(ASSET[kind], this.mat); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.root.updateMatrixWorld(true);
    this.mesh.bind(new T.Skeleton(this.bones), new T.Matrix4()); this.mesh.bindMode = 'detached'; this.mesh.bindMatrixInverse.identity();
    scene.add(this.root); scene.add(this.mesh);                  // 骨が世界座標を持つので、メッシュは根に付けない（付けると回転が二重になる）
    this.spin = 0; this.hipY = 0.93;
    this.scarf = opt.scarf ? new Scarf(scene, opt.scarf) : null; this.rag = null;
  }
  dispose() { this.scene.remove(this.root, this.mesh); this.scarf && this.scarf.dispose(); this.mesh.skeleton.dispose(); }
  // 姿勢 → 骨
  apply(p, yaw) {
    const b = this.bones, g = (n) => p[CI[n]];
    this.root.rotation.set(0, yaw, 0); const h = b[0];
    h.position.set(g('px'), 0.93 + g('py'), g('pz')); eul(h, g('rx') + this.spin, g('ry'), g('rz'));
    eul(b[B.spine], g('sx'), g('sy'), g('sz')); eul(b[B.chest], g('cx'), g('cy'), g('cz')); eul(b[B.neck], g('nx'), g('ny'), 0); eul(b[B.head], g('hx'), g('hy'), g('hz'));
    for (const s of ['L', 'R']) { const m = s === 'L' ? 1 : -1;
      eul(b[B['clav' + s]], 0, 0, g('cl' + s)*m);
      _q.setFromAxisAngle(X, -g('af' + s)*D2R).multiply(_q2.setFromAxisAngle(Z, g('aa' + s)*D2R*m)).multiply(_q2.setFromAxisAngle(Y, -g('at' + s)*D2R*m)); b[B['arm' + s]].quaternion.copy(_q).multiply(ALIGN[s]);
      b[B['fore' + s]].quaternion.copy(ALIGNi[s]).multiply(_q.setFromAxisAngle(X, -g('e' + s)*D2R)).multiply(ALIGN[s]);
      b[B['hand' + s]].quaternion.copy(ALIGNi[s]).multiply(_q.setFromAxisAngle(X, -g('w' + s)*D2R)).multiply(ALIGN[s]);
      _q.setFromAxisAngle(X, -g('tf' + s)*D2R).multiply(_q2.setFromAxisAngle(Z, g('ta' + s)*D2R*m)).multiply(_q2.setFromAxisAngle(Y, g('tt' + s)*D2R*m)); b[B['thigh' + s]].quaternion.copy(_q);
      b[B['shin' + s]].quaternion.setFromAxisAngle(X, g('k' + s)*D2R); b[B['foot' + s]].quaternion.setFromAxisAngle(X, -g('f' + s)*D2R); b[B['toe' + s]].quaternion.setFromAxisAngle(X, -g('o' + s)*D2R);
    }
    this.root.updateMatrixWorld(true);
  }
  wpos(n, o = new V()) { return o.setFromMatrixPosition(this.bones[B[n]].matrixWorld); }
  // 足裏のいちばん低い点と地面との差
  footGap(ground) {
    let m = 9; for (const s of ['L', 'R']) { const f = this.bones[B['foot' + s]].matrixWorld, t = this.bones[B['toe' + s]].matrixWorld;
      for (const [M, o] of [[f, HEEL], [t, BALL], [t, TIP]]) { _a.copy(o).applyMatrix4(M); m = Math.min(m, _a.y - ground(_a.x)); } } return m;
  }
  shift(dy) { this.bones[0].position.y += dy; this.root.updateMatrixWorld(true); }
  setBoneWorldQ(b, q) { b.parent.getWorldQuaternion(_q2); b.quaternion.copy(_q2.invert().multiply(q)); b.updateWorldMatrix(false, true); }
  // 2関節の逆算。a:付け根 b:中間 c:先 / pole: 肘・膝を向ける方向
  ik(na, nb, nc, target, pole, w = 1) {
    if (w <= 0.001) return; const ba = this.bones[B[na]], bb = this.bones[B[nb]], la = nb[0] === 'f' ? UPPER : THIGH, lb = nb[0] === 'f' ? FORE : SHIN;
    const A = _a.setFromMatrixPosition(ba.matrixWorld), C = _c.setFromMatrixPosition(this.bones[B[nc]].matrixWorld); _t.copy(C).lerp(target, w);
    const dir = _d.copy(_t).sub(A); let d = dir.length(); if (d < 1e-4) return; dir.divideScalar(d); d = Math.min(d, (la + lb)*0.998);
    const ca = Math.min(1, Math.max(-1, (la*la + d*d - lb*lb)/(2*la*d))), sa = Math.sqrt(1 - ca*ca);
    _p.copy(pole).addScaledVector(dir, -pole.dot(dir)); if (_p.lengthSq() < 1e-6) _p.set(0, 0, 1); _p.normalize();
    const E = A.clone().addScaledVector(dir, la*ca).addScaledVector(_p, la*sa), Tt = A.clone().addScaledVector(dir, d);
    for (const [b, tip, to] of [[ba, nb, E], [bb, nc, Tt]]) {
      const o = _a.setFromMatrixPosition(b.matrixWorld).clone(), cur = _b.setFromMatrixPosition(this.bones[B[tip]].matrixWorld).sub(o).normalize(), want = _c.copy(to).sub(o).normalize();
      const dq = new Q().setFromUnitVectors(cur, want), wq = b.getWorldQuaternion(new Q()); this.setBoneWorldQ(b, dq.multiply(wq));
    }
  }
  ikHand(s, target, w = 1, pole) { this.ik('arm' + s, 'fore' + s, 'hand' + s, target, pole || _p.set(0, -1, 0).clone(), w); }
  ikFoot(s, target, w = 1, pole) { this.ik('thigh' + s, 'shin' + s, 'foot' + s, target, pole, w); }
  // ── ラグドール（ベルレ法の点と棒） ──
  startRagdoll(vx, vy, hit) {
    const n = ['head', 'neck', 'chest', 'hips', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'];
    this.root.updateMatrixWorld(true); const p = {}; for (const k of n) { const v = this.wpos(k); if (k === 'head') { _a.set(0, 0.10, 0.01).applyMatrix4(this.bones[B.head].matrixWorld); v.copy(_a); } p[k] = { x: v.clone(), o: v.clone().sub(_a.set(vx/108, vy/108, 0)), r: k === 'head' ? 0.10 : k === 'hips' || k === 'chest' ? 0.12 : 0.055 }; }
    if (hit) for (const [k, dx, dy, dz] of hit) p[k].o.sub(_a.set(dx/108, dy/108, (dz || 0)/108));
    const link = [], L = (a, b, k = 1, mn = 1) => link.push([p[a], p[b], p[a].x.distanceTo(p[b].x), k, mn]);
    for (const [a, b] of [['head', 'neck'], ['neck', 'chest'], ['chest', 'hips'], ['neck', 'armL'], ['neck', 'armR'], ['armL', 'armR'], ['chest', 'armL'], ['chest', 'armR'], ['thighL', 'thighR'], ['hips', 'thighL'], ['hips', 'thighR'], ['neck', 'hips'], ['armL', 'thighL'], ['armR', 'thighR'], ['armL', 'thighR'], ['armR', 'thighL'], ['armL', 'foreL'], ['foreL', 'handL'], ['armR', 'foreR'], ['foreR', 'handR'], ['thighL', 'shinL'], ['shinL', 'footL'], ['thighR', 'shinR'], ['shinR', 'footR']]) L(a, b);
    // 曲がりすぎ・折れすぎを防ぐ最短距離
    for (const [a, b, m] of [['head', 'armL', 0.16], ['head', 'armR', 0.16], ['head', 'chest', 0.34], ['armL', 'handL', 0.22], ['armR', 'handR', 0.22], ['thighL', 'footL', 0.32], ['thighR', 'footR', 0.32], ['shinL', 'shinR', 0.13], ['footL', 'footR', 0.12], ['chest', 'shinL', 0.42], ['chest', 'shinR', 0.42], ['handL', 'hips', 0.16], ['handR', 'hips', 0.16]]) link.push([p[a], p[b], m, 1, 0]);
    this.rag = { p, link, t: 0, still: 0, q0: this.bones.map(b => b.getWorldQuaternion(new Q())), yaw: this.root.rotation.y };
    for (const k in p) p[k].r0 = p[k].r; return this.rag;
  }
  stepRagdoll(dt, W, opt = {}) {
    const R = this.rag; if (!R) return; R.t += dt; const n = 2, h = dt/n, water = opt.water ?? -1e9, rt = R.h ? h/R.h : h*120; R.h = h; let mv = 0;
    for (let s = 0; s < n; s++) {
      for (const k in R.p) { const a = R.p[k], q = s ? 1 : rt, vx = (a.x.x - a.o.x)*q, vy = (a.x.y - a.o.y)*q, vz = (a.x.z - a.o.z)*q, wet = a.x.y < water, d = wet ? 0.96 : 0.9985; mv = Math.max(mv, Math.abs(vx) + Math.abs(vy)); a.o.copy(a.x); a.x.x += vx*d; a.x.y += vy*d - (wet ? -2 : 17)*h*h; a.x.z += vz*d; }
      for (let it = 0; it < 7; it++) {
        for (const l of R.link) { const a = l[0].x, b = l[1].x, dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1e-5; if (!l[4] && d >= l[2]) continue; const f = (d - l[2])/d*0.5*l[3]; a.x += dx*f; a.y += dy*f; a.z += dz*f; b.x -= dx*f; b.y -= dy*f; b.z -= dz*f; }
        for (const k in R.p) { const a = R.p[k]; if (a.x.z > 0.75) a.x.z = 0.75; if (a.x.z < -0.75) a.x.z = -0.75; W.pushOut(a, a.r); }
      }
    }
    R.still = mv < 0.0035 ? R.still + dt : 0;
  }
  // 点の並びから骨の向きを復元する
  poseRagdoll() {
    const R = this.rag, p = R.p, b = this.bones, M = new T.Matrix4(); this.root.position.set(0, 0, 0); this.root.rotation.set(0, 0, 0); this.root.updateMatrixWorld(true);
    const frame = (y, x) => { const Yv = y.clone().normalize(), Xv = x.clone().addScaledVector(Yv, -x.dot(Yv)).normalize(), Zv = new V().crossVectors(Xv, Yv); return new Q().setFromRotationMatrix(M.makeBasis(Xv, Yv, Zv)); };
    const up1 = p.chest.x.clone().sub(p.hips.x), up2 = p.neck.x.clone().sub(p.chest.x), xh = p.thighL.x.clone().sub(p.thighR.x), xs = p.armL.x.clone().sub(p.armR.x);
    const qh = frame(up1, xh), qc = frame(up2, xs);
    b[0].position.copy(p.thighL.x).add(p.thighR.x).multiplyScalar(0.5).add(_a.set(0, 0.03, 0).applyQuaternion(qh)); b[0].quaternion.copy(qh); this.root.updateMatrixWorld(true);
    this.setBoneWorldQ(b[B.spine], qh.clone().slerp(qc, 0.5)); this.setBoneWorldQ(b[B.chest], qc); const qn = frame(p.head.x.clone().sub(p.neck.x), xs);
    this.setBoneWorldQ(b[B.neck], qc.clone().slerp(qn, 0.6)); this.setBoneWorldQ(b[B.head], qn);
    for (const s of ['L', 'R']) { b[B['clav' + s]].quaternion.identity(); b[B['clav' + s]].updateWorldMatrix(false, true); }
    const aim = (n, from, to, ref) => { const bn = b[B[n]], i = B[n], rd = new V(...BONES[B[ref]].at).sub(_a.set(...BONES[i].at)).normalize(); bn.parent.getWorldQuaternion(_q); const cur = rd.clone().applyQuaternion(_q), want = to.clone().sub(from).normalize(); this.setBoneWorldQ(bn, new Q().setFromUnitVectors(cur, want).multiply(_q)); };
    for (const s of ['L', 'R']) { aim('arm' + s, p['arm' + s].x, p['fore' + s].x, 'fore' + s); aim('fore' + s, p['fore' + s].x, p['hand' + s].x, 'hand' + s); aim('thigh' + s, p['thigh' + s].x, p['shin' + s].x, 'shin' + s); aim('shin' + s, p['shin' + s].x, p['foot' + s].x, 'foot' + s); }
  }
}

// ── マフラー：首に巻いた輪と、風になびく2本の垂れ ──
class Scarf {
  constructor(scene, color) {
    this.N = 11; this.scene = scene; this.tails = [0, 1].map(i => ({ p: Array.from({ length: this.N }, () => new V()), o: Array.from({ length: this.N }, () => new V()), len: i ? 0.040 : 0.053, init: false }));
    const vn = this.N*4*2, g = new T.BufferGeometry(); this.pos = new Float32Array(vn*3); this.nor = new Float32Array(vn*3); const idx = [], uv = new Float32Array(vn*2);
    for (let t = 0; t < 2; t++) for (let i = 0; i < this.N; i++) { const o = (t*this.N + i)*4; for (let k = 0; k < 4; k++) { uv[(o + k)*2] = k < 2 ? k : 3 - k; uv[(o + k)*2 + 1] = i*0.55; } if (i < this.N - 1) for (let k = 0; k < 4; k++) { const a = o + k, b = o + (k + 1)%4, c = a + 4, d = b + 4; idx.push(a, b, c, b, d, c); } else idx.push(o, o + 2, o + 1, o, o + 3, o + 2); }
    g.setAttribute('position', new T.BufferAttribute(this.pos, 3)); g.setAttribute('normal', new T.BufferAttribute(this.nor, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(idx); this.geo = g;
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#' + new T.Color(color).getHexString(); x.fillRect(0, 0, 64, 64);
    for (let j = 0; j < 64; j += 4) for (let i = 0; i < 64; i += 4) { x.fillStyle = ((i + j)/4)%2 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.22)'; x.fillRect(i, j, 3, 3); } x.fillStyle = 'rgba(20,24,30,.55)'; x.fillRect(0, 44, 64, 7);
    const tex = new T.CanvasTexture(c); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    const m = propMaterial({ map: tex, roughness: 0.95, side: T.DoubleSide }); this.mesh = new T.Mesh(g, m); this.mesh.castShadow = true; this.mesh.frustumCulled = false; scene.add(this.mesh);
    const tg = new T.TorusGeometry(0.076, 0.030, 10, 26); const tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) { const a = Math.atan2(tp.getY(i), tp.getX(i)); tp.setZ(i, tp.getZ(i)*1.35 + Math.sin(a*3)*0.007); tp.setXY(i, tp.getX(i)*(1 + 0.03*Math.sin(a*7)), tp.getY(i)*1.06); } tg.computeVertexNormals();
    this.ring = new T.Mesh(tg, m); this.ring.castShadow = true; scene.add(this.ring);
  }
  dispose() { this.scene.remove(this.mesh, this.ring); this.geo.dispose(); }
  update(dt, body, wind, gravity = 9.8) {
    const nk = body.bones[B.neck].matrixWorld; _q.setFromRotationMatrix(nk); this.ring.position.set(0, 0.022, 0.004).applyMatrix4(nk); this.ring.quaternion.copy(_q).multiply(_q2.setFromAxisAngle(X, Math.PI/2 + 0.20));
    const h = Math.min(dt, 1/30), rt = this.ph ? h/this.ph : 1, t = this.time = (this.time || 0) + h; this.ph = h;
    this.tails.forEach((s, ti) => {
      const a = new V(ti ? 0.045 : -0.030, 0.005, ti ? -0.078 : -0.088).applyMatrix4(nk);
      if (!s.init || s.p[0].distanceTo(a) > 1.5) { s.p.forEach((q, i) => { q.set(a.x, a.y - i*s.len, a.z); s.o[i].copy(q); }); s.init = true; }
      s.p[0].copy(a); s.o[0].copy(a);
      for (let i = 1; i < this.N; i++) { const q = s.p[i], o = s.o[i], vx = (q.x - o.x)*0.965*rt, vy = (q.y - o.y)*0.965*rt, vz = (q.z - o.z)*0.95*rt, f = Math.sin(t*9 - i*0.9 + ti*2)*0.5 + Math.sin(t*5.3 - i*0.55)*0.5, sp = Math.hypot(wind.x, wind.y); o.copy(q);
        q.x += vx + wind.x*h*h*3.2; q.y += vy + (-gravity*0.55 + wind.y*2.2 + f*sp*0.9)*h*h; q.z += vz + (f*sp*1.1 - (q.z + 0.16)*3)*h*h; }
      const ch = body.wpos('chest', _d);
      for (let it = 0; it < 6; it++) for (let i = 1; i < this.N; i++) { const p = s.p[i - 1], q = s.p[i]; _a.copy(q).sub(p); const d = _a.length() || 1e-5; _a.multiplyScalar((d - s.len)/d); if (i > 1) { p.addScaledVector(_a, 0.5); q.addScaledVector(_a, -0.5); } else q.sub(_a);
        _b.copy(q).sub(ch); _b.y *= 0.6; const r = _b.length(); if (r < 0.19 && r > 1e-4) q.addScaledVector(_b, (0.19 - r)/r*0.6); }
      for (let i = 0; i < this.N; i++) { const p = s.p[i], q = s.p[Math.min(this.N - 1, i + 1)], r = s.p[Math.max(0, i - 1)]; _a.copy(q).sub(r).normalize(); const tw = i*0.22 + ti*0.7 + Math.sin(t*3 - i*0.4)*0.35; _b.set(-_a.y*0.3, 1, 0.55 + Math.sin(tw)*0.7); _b.addScaledVector(_a, -_a.dot(_b)).normalize(); _c.crossVectors(_a, _b).normalize();
        const w = (ti ? 0.050 : 0.058)*(1 - 0.1*Math.sin(i*1.7)), th = 0.006, o = (ti*this.N + i)*4; [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([u, v], k) => { const j = (o + k)*3; this.pos[j] = p.x + _b.x*w*u + _c.x*th*v; this.pos[j + 1] = p.y + _b.y*w*u + _c.y*th*v; this.pos[j + 2] = p.z + _b.z*w*u + _c.z*th*v; this.nor[j] = _c.x*v + _b.x*u*0.35; this.nor[j + 1] = _c.y*v + _b.y*u*0.35; this.nor[j + 2] = _c.z*v + _b.z*u*0.35; }); }
    });
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true;
  }
}
