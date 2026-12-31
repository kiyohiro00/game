// 所作 ― 体・両手・道具の一連の動き
// ひとつの動作（薪を取る、マッチを擦る…）を、時間の流れのとおりに書いたコルーチンで表す。
// ・道具や薪が「どこへどう動くか」を決め、手はそれを自然な向きで握って付いていく。
// ・表示する道具は、少し遅れて追いつく実際の手に固定する。だから握った物が手の中で滑らない。
import * as THREE from '../lib/three.module.js';
import { Arm, makeHandMaterials, basisZY, basisGrip, Sleeve, TONG, PIPE_LEN } from './hands.js';
import { staticPiece } from './logs.js';
import { MAX_PIECES } from './wood.js';

const V3 = THREE.Vector3, Q4 = THREE.Quaternion;
const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const ease = (k) => k*k*(3 - 2*k);
export const jerk = (k) => k*k*k*(10 - 15*k + 6*k*k);      // 人の手の動きに近い、躍度最小の加減速
const UP = new V3(0, 1, 0), AX = new V3(1, 0, 0);
const isPiece = (k) => k === 'tinder' || k === 'kindling' || k === 'log';
const T = () => ({ pos: new V3(), quat: new Q4() });

// 目標（毎フレーム計算しなおす関数）へ、弧を描いて移る
export class Mover {
  constructor() { this.pos = new V3(); this.quat = new Q4(); this.f = T(); this.o = T(); this.fn = null; this.t = 1; this.dur = 1; this.arc = 0; }
  set(t) { this.pos.copy(t.pos); this.quat.copy(t.quat); this.fn = null; return this; }
  go(fn, dur, arc = 0) { this.f.pos.copy(this.pos); this.f.quat.copy(this.quat); this.fn = fn; this.t = 0; this.dur = Math.max(1e-3, dur); this.arc = arc; return this; }
  get done() { return this.t >= this.dur; }
  update(dt) {
    if (!this.fn) return;
    this.t += dt; this.o.pos.copy(this.pos); this.o.quat.copy(this.quat);
    this.fn(this.o);
    const u = Math.min(1, this.t/this.dur), k = jerk(u);
    this.pos.lerpVectors(this.f.pos, this.o.pos, k); this.pos.y += this.arc*Math.sin(Math.PI*k);
    this.quat.copy(this.f.quat).slerp(this.o.quat, jerk(Math.min(1, u*1.12)));
  }
}

// 薪の向き（軸 dir と、軸まわりの回り roll）⇄ 四元数
const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _e = new V3(), _g = new V3(), _h = new V3(), _m = new THREE.Matrix4(), _q = new Q4(), _q2 = new Q4(), _q3 = new Q4();
function quatOf(out, dir, roll) {
  _a.copy(dir).normalize(); _b.crossVectors(_a, UP); if (_b.lengthSq() < 1e-5) _b.set(0, 0, 1); _b.normalize(); _c.crossVectors(_b, _a);
  _m.makeBasis(_a, _c, _b); out.setFromRotationMatrix(_m);
  return out.multiply(_q.setFromAxisAngle(AX, roll));
}
export function dirRoll(quat) {          // PieceView と同じ約束（setFromUnitVectors × roll）での値に直す
  const dir = new V3(1, 0, 0).applyQuaternion(quat);
  const r = new Q4().setFromUnitVectors(AX, dir).invert().multiply(quat);
  return { dir, roll: 2*Math.atan2(r.x, r.w) };
}

export const LIB = { quatOf };
export class Gestures {
  constructor(o) {
    Object.assign(this, o);               // scene, env, hearth, sound, sparks, chunks, hover, blow, onTool, onHint
    const mats = this.mats = makeHandMaterials();
    this.R = new Arm(this.scene, 1, mats); this.L = new Arm(this.scene, -1, mats);
    this.mR = new Mover(); this.mL = new Mover();
    this.attached = [];                   // { obj, arm, m } 手に固定して表示する物
    this.want = 'hand'; this.mode = 'hand'; this.time = 0; this.quiet = 99; this.idle = 0;
    this.click = -9; this.req = { grab: null, poke: null }; this.warmReq = false;
    this.twist = 0; this.tiltAdj = 0; this.stR = 17; this.stL = 17;
    this.visible = false; this.jobs = []; this.job = null; this.extra = new Set();      // 料理と酒の所作（feast.js）が順番待ちする列
    // 体
    this.body = { eye: new V3(0, 0.88, 1.9), vel: new V3(), look: new V3(0, 0.36, 0), lookVel: new V3(), work: 0, workT: 0, crouch: 0, crouchHold: 0, focus: new V3(0, 0.1, 0), lean: 0, leanT: 0, move: 0, reach: new V3(), reachT: new V3(), glance: 0, glanceT: 0, glanceP: new V3(), st: 0, stT: 0, stE: new V3(0, 0.88, 1.9), stL: new V3(0, 0.36, 0), stK: 0, stEt: new V3(0, 0.88, 1.9), stLt: new V3(0, 0.36, 0), stKt: 0, sip: 0, sipT: 0 };
    this.vF = new V3(0, -0.3, -1).normalize(); this.vR = new V3(1, 0, 0); this.vU = new V3(0, 1, 0);
    this.sR = new V3(); this.sL = new V3();
    this._buildLegs(mats);
    // 手に持っている薪
    this.piece = null; this.aim = { yaw: 0, tilt: { kindling: 0.95, log: 0.38, tinder: 0 }, q: new Q4(), has: false, tx: 0, tz: -1 };
    this.flinch = 0; this.sgn = { r: 1, l: 1 };
    // 道具
    this.tong = { m: new Mover().set(this.env.tongsHome), held: false, open: 0.02, openT: 0.02, tip: new V3(0.2, 0.2, 0.5), n: new V3(0.75, 0.62, 0.1), rate: 6, tap: false };
    this.pipe = { m: new Mover().set(this.env.pipeHome), held: false };
    this.box = { m: new Mover().set(this.env.matchHome), held: false, tray: 0, trayT: 0, home: this.env.matchHome };
    this.bundle = null;
    this.match = { state: 'none', t: 0, pos: new V3(), m: new Mover(), smokeT: 0, burn: 11, flash: 0 };
    this._buildMatch();
    this.tossed = null;
    this.placedLogs = 0;
    this.knee(this.mR, 1); this.knee(this.mL, -1);
    this._basis(); this.mR.update(1); this.mL.update(1);
    this.R.setPose('knee'); this.L.setPose('knee');
    this.co = this.main(); this.co.next();
  }

  // ───────── 見える体（座った膝と靴） ─────────
  _buildLegs() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), id = x.createImageData(128, 128);
    for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const tw = 0.5 + 0.5*Math.sin((i - j)*Math.PI/4), n = Math.random(), v = 0.7 + 0.25*tw + 0.2*(n - 0.5), k = (j*128 + i)*4; id.data[k] = 74*v; id.data[k + 1] = 63*v; id.data[k + 2] = 46*v; id.data[k + 3] = 255; }
    x.putImageData(id, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(5, 6); t.anisotropy = 8;
    const mat = new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.2, roughness: 0.96, side: THREE.DoubleSide });
    const boot = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.055, 0.034, 0.020), roughness: 0.7 });
    this.legRoot = new THREE.Group(); this.scene.add(this.legRoot); this.legs = [];
    for (const s of [1, -1]) {
      const sl = new Sleeve(this.legRoot, mat, s > 0 ? 1.3 : 4.1);
      const b = new THREE.Group();
      const toe = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), boot); toe.scale.set(0.050, 0.042, 0.075); toe.position.set(0, 0.040, -0.095);
      const mid = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), boot); mid.scale.set(0.047, 0.060, 0.095); mid.position.set(0, 0.055, -0.015);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.020, 0.265), boot); sole.position.set(0, 0.010, -0.040);
      const ank = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.050, 0.13, 16), boot); ank.position.set(0, 0.115, 0.030);
      for (const o of [toe, mid, sole, ank]) { o.castShadow = o.receiveShadow = true; b.add(o); }
      b.rotation.y = -s*0.16; this.legRoot.add(b);
      this.legs.push({ s, sl, b, hip: new V3(), knee: new V3(), foot: new V3(), bend: new V3() });
    }
  }
  _updateLegs(dt) {
    const e = this.body.eye, w = Math.max(ease(clamp(this.body.work, 0, 1))*(1 - this.body.st), ease(clamp(this.body.crouch, 0, 1)), this.body.stK*ease(this.body.st));
    for (const l of this.legs) {
      // 腰掛けている ⇄ 片膝をついて身を乗り出す
      const s = l.s;
      l.foot.set(s*0.185, 0, 1.20).lerp(_a.set(s*0.21, 0, e.z + (s > 0 ? 0.02 : 0.10)), w);
      l.knee.set(s*0.185, 0.505, 1.405).lerp(_a.set(s*0.20, s > 0 ? 0.42 : 0.30, e.z + 0.02), w);
      l.hip.set(s*0.10, 0.43, 1.93).lerp(_a.set(s*0.10, 0.36, e.z + 0.46), w);
      l.knee.y += 0.002*Math.sin(this.time*1.25);
      l.b.position.copy(l.foot);
      l.bend.set(s*0.1, 1, -0.5).normalize();
      l.sl.update(l.hip, l.knee, _b.copy(l.foot).setY(0.10).add(_a.set(0, 0, 0.03)), l.bend, LEG_R);
    }
  }
  _buildMatch() {
    const g = this.match.mesh = new THREE.Group();
    this.match.stick = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.0021, 0.0021), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
    { const geo = this.match.stick.geometry, n = geo.attributes.position.count; geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n*3).fill(1), 3)); }
    this.match.stick.position.x = -0.023;
    this.match.head = new THREE.Mesh(new THREE.SphereGeometry(0.0021, 10, 8), new THREE.MeshStandardMaterial({ color: 0x7a1a14, roughness: 0.7 })); this.match.head.scale.x = 1.4;
    g.add(this.match.stick, this.match.head); g.visible = false; this.scene.add(g);
    // 炎：涙形の板（流体の格子より小さいため）
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 92, 2, 32, 80, 46);
    gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(0.25, 'rgba(255,205,105,0.95)'); gr.addColorStop(0.6, 'rgba(255,120,30,0.5)'); gr.addColorStop(1, 'rgba(255,60,0,0)');
    x.fillStyle = gr; x.beginPath(); x.moveTo(32, 4); x.bezierCurveTo(52, 60, 56, 92, 32, 122); x.bezierCurveTo(8, 92, 12, 60, 32, 4); x.fill();
    x.globalCompositeOperation = 'source-atop'; const bl = x.createLinearGradient(0, 96, 0, 124); bl.addColorStop(0, 'rgba(60,110,255,0)'); bl.addColorStop(1, 'rgba(60,110,255,0.75)'); x.fillStyle = bl; x.fillRect(0, 90, 64, 38);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sp = this.match.flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: new THREE.Color(3.2, 3.0, 2.6) }));
    sp.center.set(0.5, 0.06); sp.visible = false; sp.renderOrder = 11; this.scene.add(sp);
  }
  setVisible(v) { this.visible = v; this.R.root.visible = this.L.root.visible = this.legRoot.visible = v; }

  // ───────── 体の動き ─────────
  _basis() {
    const b = this.body; this.vF.copy(b.look).sub(b.eye).normalize(); this.vR.crossVectors(this.vF, UP).normalize(); this.vU.crossVectors(this.vR, this.vF);
    this.sR.copy(b.eye).addScaledVector(this.vR, 0.185).addScaledVector(UP, -0.235).addScaledVector(this.vF, -0.05); this.sR.z += 0.05;
    this.sL.copy(b.eye).addScaledVector(this.vR, -0.185).addScaledVector(UP, -0.235).addScaledVector(this.vF, -0.05); this.sL.z += 0.05;
  }
  view(out, x, y, z) { return out.copy(this.body.eye).addScaledVector(this.vR, x).addScaledVector(this.vU, y).addScaledVector(this.vF, z); }

  updateBody(dt, base, baseLook) {
    const b = this.body, bl = this.blow, h = this.hover;
    b.lean += (b.leanT - b.lean)*Math.min(1, dt*3);
    b.work += (b.workT - b.work)*Math.min(1, dt*3.4);
    if (bl.phase !== 'idle') b.crouchHold = 0.8; else b.crouchHold -= dt;
    b.crouch += ((b.crouchHold > 0 ? 1 : 0) - b.crouch)*Math.min(1, dt*3.4);
    b.glance += (b.glanceT - b.glance)*Math.min(1, dt*6.5);
    b.reach.lerp(b.reachT, Math.min(1, dt*5));
    b.st += (b.stT - b.st)*Math.min(1, dt*3.2); { const q = b.st < 0.05 ? 1 : Math.min(1, dt*3.6); b.stE.lerp(b.stEt, q); b.stL.lerp(b.stLt, q); b.stK += (b.stKt - b.stK)*q; } b.sip += (b.sipT - b.sip)*Math.min(1, dt*3);
    if (h.valid && b.glanceT < 0.1) b.focus.lerp(h.point, Math.min(1, dt*2.5));
    const f = b.focus, w = ease(clamp(b.work, 0, 1)), c = ease(clamp(b.crouch, 0, 1));
    const y0 = base.y - 0.20*b.lean, z0 = base.z - 0.75*b.lean;
    _a.set(base.x + (-0.05 + f.x*0.12 - base.x)*w, y0 + (0.67 - y0)*w, z0 + (1.02 + 0.35*clamp(f.z, -0.4, 0.4) - z0)*w).add(b.reach).lerp(b.stE, ease(clamp(b.st, 0, 1)));
    if (this.pipe.held) _b.set(bl.pos.x*0.6 - 0.03, Math.max(0.42, bl.pos.y + 0.43), bl.pos.z + PIPE_LEN + 0.06);    // 竹の長さぶん離れて吹ける
    else _b.set(bl.pos.x*0.45, Math.max(0.27, bl.pos.y + 0.19), bl.pos.z + 0.72);
    _a.lerp(_b, c);
    const om = 5.6; _c.copy(_a).sub(b.eye).multiplyScalar(om*om).addScaledVector(b.vel, -2*om); b.vel.addScaledVector(_c, dt); b.eye.addScaledVector(b.vel, dt);
    b.move += (b.vel.length() - b.move)*Math.min(1, dt*8);
    _a.copy(baseLook).lerp(_b.set(f.x*0.55, 0.10 + f.y*0.5, f.z*0.5), w).lerp(b.stL, ease(clamp(b.st, 0, 1))).lerp(b.glanceP, b.glance*0.62).lerp(bl.pos, c);
    const ol = 7; _c.copy(_a).sub(b.look).multiplyScalar(ol*ol).addScaledVector(b.lookVel, -2*ol); b.lookVel.addScaledVector(_c, dt); b.look.addScaledVector(b.lookVel, dt);
    this._basis();
  }
  lookAt(p, w = 1) { this.body.glanceP.copy(p); this.body.glanceT = w; }
  lookBack() { this.body.glanceT = 0; }
  // 立ち位置を移す（網の前・卓の前）。null で腰掛けへ戻る
  station(s, w = 1) { const b = this.body; if (!s) { b.stT = 0; return; } b.stEt.set(...s.eye); b.stLt.set(...s.look); b.stKt = s.k || 0; b.stT = w; }

  // ───────── 手の形と向き ─────────
  knee(m, s, dur = 0.7) {
    const f = (o) => {
      // 膝の上に手を置く。前かがみのときは腿の脇へ
      const l = this.legs[s > 0 ? 0 : 1], w = ease(clamp(this.body.work, 0, 1));
      o.pos.set(l.knee.x - s*0.004, l.knee.y + 0.094, l.knee.z + 0.085).lerp(this.view(_g, s*0.30, -0.42, 0.20), w);
      o.pos.y += 0.0025*Math.sin(this.time*1.25 + s);
      basisZY(o.quat, _g.set(-s*0.20, -0.30, -0.92), _h.set(s*0.16, 0.94, -0.24));
    };
    m.go(f, dur, 0.03); return m;
  }
  // 握る：物の姿勢 → 手首の姿勢
  _wristFrom(o, grip, lx, ly, lz, side) { o.pos.set(lx*side, ly, lz).applyQuaternion(o.quat).multiplyScalar(-1).add(grip); return o; }
  _signed(axis, n, ang, side, shoulder, grip) {
    // 指先が体から見て自然な側（右手なら左前）を向くよう、軸の向きを選ぶ
    const key = side > 0 ? 'r' : 'l';
    _e.copy(grip).sub(shoulder).normalize().multiplyScalar(0.6).addScaledVector(this.vR, -0.62*side).addScaledVector(UP, -0.1);
    basisGrip(_q2, axis, n, ang, side); const d1 = _d.set(0, 0, 1).applyQuaternion(_q2).dot(_e);
    _h.copy(axis).negate(); basisGrip(_q3, _h, n, ang, side); const d2 = _d.set(0, 0, 1).applyQuaternion(_q3).dot(_e);
    if (this.sgn[key] > 0 ? d2 > d1 + 0.22 : d1 > d2 + 0.22) this.sgn[key] *= -1;
    return this.sgn[key] > 0 ? _q2 : _q3;
  }
  // 薪の手前の端を、上からかぶせて握る
  gripLog(o, p, spec, side = 1) {
    const ax = _a.set(1, 0, 0).applyQuaternion(p.quat).clone(), sh = side > 0 ? this.sR : this.sL;
    const dd = _b.copy(sh).sub(p.pos).dot(ax); if (Math.abs(dd) > 0.06) p.end = Math.sign(dd); const e = (p.end || 1);
    const g = _c.copy(p.pos).addScaledVector(ax, e*(spec.L*0.5 - 0.095)).clone();
    const n = _g.copy(UP).multiplyScalar(0.86).addScaledVector(this.vR, 0.42*side).addScaledVector(this.vF, -0.20).normalize().clone();
    o.quat.copy(this._signed(ax, n, 0.45, side, sh, g));
    return this._wristFrom(o, g, 0.002, -(0.014 + spec.r*0.86), 0.070, side);
  }
  // 反対の手で、薪の向こう側を下から支える
  underLog(o, p, spec, side = -1) {
    const ax = _a.set(1, 0, 0).applyQuaternion(p.quat).clone(), e = (p.end || 1);
    const g = _c.copy(p.pos).addScaledVector(ax, -e*(spec.L*0.5 - 0.13)).clone();
    const n = _g.copy(UP).multiplyScalar(-0.92).addScaledVector(this.vR, 0.30*side).addScaledVector(this.vF, 0.18).normalize().clone();
    o.quat.copy(this._signed(ax, n, 0.12, side, side > 0 ? this.sR : this.sL, g));
    return this._wristFrom(o, g, 0.000, -(0.012 + spec.r*0.86), 0.082, side);
  }
  // 細枝を親指と人差し指でつまむ
  gripStick(o, p, spec, top = false) {
    const ax = _a.set(1, 0, 0).applyQuaternion(p.quat).clone();
    if (top) p.end = ax.dot(this.vU) >= 0 ? 1 : -1; else { const dd = _b.copy(this.sR).sub(p.pos).dot(ax); if (Math.abs(dd) > 0.03) p.end = Math.sign(dd); }
    const g = _c.copy(p.pos).addScaledVector(ax, (p.end || 1)*(top ? spec.L*0.5 - 0.03 : spec.L*0.14)).clone();
    const n = _g.copy(UP).multiplyScalar(0.80).addScaledVector(this.vR, 0.52).addScaledVector(this.vF, -0.25).normalize().clone();
    o.quat.copy(this._signed(ax, n, 0.25, 1, this.sR, g));
    return this._wristFrom(o, g, 0.028, -0.076, 0.095, 1);
  }
  // 火口を両手のひらで包むように持つ
  cupNest(o, p, side) {
    basisZY(o.quat, _g.copy(this.vF).multiplyScalar(0.80).addScaledVector(this.vR, -0.52*side).addScaledVector(UP, -0.18), _h.copy(this.vR).multiplyScalar(0.80*side).addScaledVector(UP, -0.52).addScaledVector(this.vF, 0.10));
    return this._wristFrom(o, _c.copy(p.pos).addScaledVector(this.vR, 0.010*side), 0.002, -0.052, 0.096, side);
  }
  // 握った束・筒（親指側が a の向き）
  gripRod(o, at, a, n, side, r, ang = 0.18) {
    basisGrip(o.quat, _d.copy(a).normalize().clone(), n, ang, side);
    return this._wristFrom(o, at, 0.0, -(0.019 + r), 0.074, side);
  }
  // つまんだマッチ：軸が指先から前へ突き出す
  gripMatch(o, p) {
    const md = _a.set(1, 0, 0).applyQuaternion(p.quat).clone(), n = _g.copy(this.vU).multiplyScalar(0.72).addScaledVector(this.vR, 0.55).addScaledVector(this.vF, -0.2);
    basisZY(_q2, md, n); basisZY(_q3, _b.set(-0.18, -0.62, 0.76), _c.set(0, 1, 0));
    o.quat.copy(_q2).multiply(_q3.invert());
    return this._wristFrom(o, _d.copy(p.pos).addScaledVector(md, -0.037).clone(), 0.028, -0.078, 0.095, 1);
  }
  tongHand(o) {
    const m = this.tong.m, z = _a.set(0, 0, 1).applyQuaternion(m.quat).clone(), y = _b.set(0, 1, 0).applyQuaternion(m.quat).clone();
    basisGrip(o.quat, z, y, 0.87, 1);
    return this._wristFrom(o, m.pos, 0.002, -0.0185 - (this.env.tongs.userData.half || 0.02), 0.066, 1);
  }
  // 先端・挟む向きから火ばさみの姿勢を作る。手は視線の右下、道具は画面を斜めに横切る
  tongPose(o, tip, nHint) {
    const z = _a.copy(tip).sub(this.view(_b, 0.56, -0.27, 0.50)).normalize().clone();
    const y = _c.copy(nHint).addScaledVector(z, -nHint.dot(z)); if (y.lengthSq() < 1e-4) y.copy(UP).addScaledVector(z, -z.y); y.normalize();
    const x = _d.crossVectors(y, z); _m.makeBasis(x, y, z); o.quat.setFromRotationMatrix(_m); o.pos.copy(tip).addScaledVector(z, -TONG.tip); return o;
  }

  // ───────── 流れを書くための部品 ─────────
  *wait(t) { let a = 0; while (a < t) a += (yield)*this.rate; }
  *until(fn, max = 6) { let a = 0; while (!fn() && a < max) a += (yield)*this.rate; }
  get rate() { return this.want !== this.mode ? 1.9 : 1; }    // 気が変わったときは手早く切り上げる
  hold(obj, arm, m) { this.attached.push({ obj, arm, m }); }
  letgo(obj) { this.attached = this.attached.filter(a => a.obj !== obj); }
  get needTongs() { if (this.jobs.length) return this.jobs[0].tool === 'tongs'; return !!(this.req.grab || this.req.poke) || (this.quiet < 1.0 && this.overPit && this.hearth.pieces.length + this.hearth.bed.coal*10 > 0.5 && this.blow.phase === 'idle'); }
  get overPit() { const p = this.hover.point; return this.hover.valid && Math.hypot(p.x, p.z) < 0.52; }

  *main() {
    yield;
    while (true) {
      this.mode = this.want;
      if (this.mode === 'hand') yield* this.handMode();
      else if (this.mode === 'log') yield* this.logMode();
      else if (this.mode === 'kindling') yield* this.kindlingMode();
      else if (this.mode === 'tinder') yield* this.tinderMode();
      else if (this.mode === 'match') yield* this.matchMode();
      else if (this.mode === 'pipe') yield* this.pipeMode();
      this.lookBack(); this.body.reachT.set(0, 0, 0);
      yield;
    }
  }

  // ── 手ぶら ／ 火ばさみ ──
  *handMode() {
    this.rest(); let nextWarm = 9 + Math.random()*8;
    while (this.want === 'hand') {
      if (this.jobs.length && this.jobs[0].tool !== 'tongs') { yield* this.runJob(); if (this.want === 'hand' && !this.jobs.length && !this.needTongs) this.rest(); nextWarm = this.idle + 14 + Math.random()*10; continue; }
      if (this.needTongs) { yield* this.takeTongs(); yield* this.tongsLoop(); yield* this.layTongs(); if (this.want === 'hand') this.rest(); nextWarm = 9 + Math.random()*10; continue; }
      if ((this.idle > nextWarm || this.warmReq) && this.hearth.intensity > 0.12 && this.blow.phase === 'idle') { yield* this.warm(); this.warmReq = false; if (this.want === 'hand' && !this.needTongs) this.rest(); nextWarm = this.idle + 25 + Math.random()*40; continue; }
      yield;
    }
  }
  *runJob() { const j = this.job = this.jobs.shift(); yield* j.gen(); this.job = null; this.lookBack(); this.stR = this.stL = 17; this.body.reachT.set(0, 0, 0); if (!this.jobs.length) this.station(null); }
  rest() { this.body.workT = 0; this.knee(this.mR, 1, 0.75); this.knee(this.mL, -1, 0.75); this.R.setPose('knee', 7); this.L.setPose('knee', 7); }

  *takeTongs() {
    const t = this.tong, fast = !!(this.req.grab || this.req.poke || this.jobs.length), k = fast ? 0.75 : 1;
    this.body.workT = 0.55;
    this.mR.go((o) => this.tongHand(o), 0.40*k, 0.05); this.R.setPose('tongsO', 12); t.m.set(this.env.tongsHome);
    if (!this.attached.some(a => a.arm === this.L)) this.knee(this.mL, -1, 0.7);      // 左手に板や皿を持っているときは、そのまま
    yield* this.wait(0.40*k);
    t.held = true; this.hold(this.env.tongs, this.R, t.m); this.sound.tongs('pick');
    t.tip.set(0, 0, TONG.tip).applyQuaternion(t.m.quat).add(t.m.pos);
    t.m.go((o) => this.tongReady(o), 0.42*k, 0.05);
    if (!fast) {     // 手に取ると、つい二度カチカチと鳴らす
      yield* this.wait(0.20);
      for (let i = 0; i < 2 && !this.req.grab; i++) { t.openT = 0.003; yield* this.wait(0.085); this.sound.tongs('click', 0.8 - i*0.2); t.openT = 0.05; yield* this.wait(0.095); }
    } else yield* this.wait(0.24);
  }
  tongReady(o) {
    const t = this.tong; this.view(_g, 0.10, -0.16, 0.74);
    if (this.overPit) _g.lerp(_h.copy(this.hover.point).setY(this.hover.point.y + 0.10), 0.40);
    _g.x += 0.004*Math.sin(this.time*1.7); _g.y += 0.004*Math.sin(this.time*1.25 + 1);
    t.tip.lerp(_g, 1 - Math.exp(-this.dt*t.rate)); t.n.lerp(_h.copy(this.vR).multiplyScalar(0.72).addScaledVector(UP, 0.66), 1 - Math.exp(-this.dt*6));
    return this.tongPose(o, t.tip, t.n);
  }
  *tongsLoop() {
    const t = this.tong; let used = 0;
    while (true) {
      if (this.jobs.length) { if (this.jobs[0].tool !== 'tongs' || this.want !== 'hand') return; this.body.workT = 0.5; yield* this.runJob(); used = 0.9; continue; }
      this.body.workT = this.req.grab || this.req.poke || used > 0 ? 0.9 : 0.5;
      if (this.req.grab) { yield* this.tongsGrab(); used = 1.4; t.tap = true; continue; }
      if (this.req.poke) { yield* this.tongsPoke(); used = 1.4; t.tap = true; continue; }
      if (this.want !== 'hand') return;
      if (used > 0) { used -= this.dt; if (used <= 0 && t.tap) { t.tap = false; if (Math.random() < 0.75) yield* this.tongsTap(); } }
      else if (this.quiet > 5 || (!this.overPit && this.quiet > 1.6)) return;
      t.openT = this.overPit ? 0.045 : 0.030; t.rate = 7;
      yield;
    }
  }
  *layTongs() {
    const t = this.tong;
    if (this.blow.phase !== 'idle') yield* this.until(() => this.body.crouch < 0.4, 4);
    this.body.workT = Math.min(this.body.workT, 0.55);
    t.openT = 0.02; t.m.go((o) => { o.pos.copy(this.env.tongsHome.pos); o.quat.copy(this.env.tongsHome.quat); }, 0.50, 0.05);
    yield* this.wait(0.50);
    this.sound.tongs('lay'); this.letgo(this.env.tongs); t.held = false; t.m.set(this.env.tongsHome); this.R.setPose('open', 14);
    yield* this.wait(0.10);
  }
  *tongsGrab() {
    const t = this.tong, r = this.req.grab, p = r.piece, gp = new V3(), n = new V3(), ax = new V3();
    const point = () => gp.lerpVectors(p.p0, p.p1, r.s);
    const jaw = () => { ax.copy(p.p1).sub(p.p0).normalize(); _e.copy(gp).sub(this.view(_b, 0.56, -0.27, 0.50)).normalize(); n.crossVectors(ax, _e); if (n.lengthSq() < 0.03) n.copy(this.vR); n.normalize(); if (n.dot(_h.copy(this.vR).multiplyScalar(0.6).addScaledVector(UP, 0.75)) < 0) n.negate(); return n; };
    const alive = () => this.hearth.pieces.includes(p);
    // 口を開いて手前から差し入れ、当たってから握り込む
    point(); t.openT = p.rc + 0.020; let back = 0.07;
    const approach = (o) => { point(); jaw(); _g.copy(gp).addScaledVector(_e, -back); t.tip.lerp(_g, 1 - Math.exp(-this.dt*26)); t.n.lerp(n, 1 - Math.exp(-this.dt*16)).normalize(); this.tongPose(o, t.tip, t.n); };
    t.m.go(approach, 0.30, 0.02); this.stR = 24;
    yield* this.wait(0.28);
    for (let a = 0; a < 0.13; a += this.dt) { back = 0.07*(1 - a/0.13) - 0.012; yield; }
    back = -0.012;
    if (!alive() || (!r.active && r.moved < 0.04)) { t.openT = 0.05; this.req.grab = null; this.stR = 17; t.m.go((o) => this.tongReady(o), 0.4); return; }
    t.openT = p.rc*0.94; yield* this.wait(0.07);
    this.sound.tongs('grab', 1, gp, p.kind);
    if (p.maxT > 350) this.sparks.emit(gp.x, gp.y, gp.z, 4, 0.5);
    ax.copy(p.p1).sub(p.p0).normalize();
    const heavy = clamp((p.L*p.rc*p.rc)/(0.40*0.0022), 0.1, 1), dir0 = ax.clone(), dir = ax.clone();
    p.grab = { s: r.s, target: gp.clone(), dir: dir.clone(), hold: 0.24 - 0.12*heavy }; this.twist = 0; this.tiltAdj = 0;
    const lever = (r.s - 0.5)*p.L;
    t.m.go(approach, 0.12);
    // すばやく離されたときも、最後に示された場所まで運んでから置く
    for (let rest = 0; alive() && (r.active || (rest < 0.9 && p.grab.target.distanceTo(r.point) > 0.025));) {
      if (!r.active) rest += this.dt;
      // 持ち上げると重みで端が下がり、手がわずかに震える
      dir.copy(dir0).applyAxisAngle(UP, this.twist); _h.crossVectors(dir, UP).normalize(); dir.applyAxisAngle(_h, this.tiltAdj + (p.contact ? 0 : -lever*1.1*heavy*Math.sign(1)));
      p.grab.dir.lerp(dir, 1 - Math.exp(-this.dt*7)).normalize();
      p.grab.target.lerp(r.point, 1 - Math.exp(-this.dt*(13 - 6*heavy)));
      p.grab.target.y += 0.0012*heavy*Math.sin(this.time*23);
      if (p.maxT > 400 && Math.random() < this.dt*5) this.sparks.emit(gp.x, gp.y, gp.z, 2, 0.6);
      yield;
    }
    // そっと降ろし、下に当たってから口を開く
    if (alive()) {
      const g = p.grab; let a = 0, touch = 0; g.target.copy(point());
      while (a < 0.9 && alive()) { g.target.y -= this.dt*0.36; if (p.contact) touch += this.dt; if (touch > 0.05 || g.target.y < 0.01) break; a += this.dt; yield; }
      p.grab = null;
    }
    this.sound.tongs('release', 1, gp); t.openT = p.rc + 0.022; this.req.grab = null;
    for (let a = 0; a < 0.22; a += this.dt) { back = -0.012 + 0.10*ease(a/0.22); yield; }
    this.stR = 17; t.m.go((o) => this.tongReady(o), 0.45, 0.03);
  }
  *tongsPoke() {
    const t = this.tong, P = this.req.poke, tip = new V3(); this.req.poke = null; t.openT = 0.012; this.stR = 24;
    const f = (o) => { t.tip.lerp(tip, 1 - Math.exp(-this.dt*30)); return this.tongPose(o, t.tip, t.n); };
    _e.copy(P).sub(this.view(_b, 0.56, -0.27, 0.50)).normalize(); const e = _e.clone();
    tip.copy(P).addScaledVector(e, -0.07); tip.y += 0.02; t.m.go(f, 0.26, 0.02); yield* this.wait(0.26);
    tip.copy(P).addScaledVector(e, 0.012); yield* this.wait(0.09);
    this.hearth.poke(P.x, P.y, P.z, 1);
    // 先を左右に動かして、熾を崩し空気を入れる
    for (let a = 0; a < 0.42; a += this.dt) { tip.copy(P).addScaledVector(this.vR, 0.030*Math.sin(a*16)).addScaledVector(e, 0.012*Math.cos(a*9)); this.scrapeReq = 0.5; yield; }
    this.hearth.poke(tip.x, P.y, tip.z, 0.6);
    tip.copy(P).addScaledVector(e, -0.10); tip.y += 0.05; yield* this.wait(0.18);
    this.stR = 17; t.m.go((o) => this.tongReady(o), 0.4, 0.02);
  }
  // 先についた灰を、石に二度打ちつけて落とす
  *tongsTap() {
    const t = this.tong; let best = null, bd = 9;
    for (const s of this.env.stones) { const d = Math.hypot(s.x - 0.30, s.z - 0.50); if (d < bd) { bd = d; best = s; } }
    const hit = new V3(best.x*0.95, best.y + best.R*0.80, best.z*0.95), tip = hit.clone(); t.openT = 0.004; this.stR = 26;
    t.m.go((o) => { t.tip.lerp(tip, 1 - Math.exp(-this.dt*34)); return this.tongPose(o, t.tip, t.n); }, 0.30, 0.02); tip.y += 0.055; yield* this.wait(0.32);
    for (let i = 0; i < 2; i++) { tip.copy(hit); yield* this.wait(0.075); this.sound.tongs('tap', 1 - i*0.25, hit); if (this.hearth.bed.E > 0.2) this.sparks.emit(hit.x, hit.y, hit.z, 3, 0.3); tip.y = hit.y + 0.045; yield* this.wait(0.13); if (this.want !== 'hand' || this.req.grab) break; }
    this.stR = 17; t.m.go((o) => this.tongReady(o), 0.4);
  }

  // ── 火にあたる：手をかざし、ときどきこすり合わせる ──
  *warm() {
    const h = this.hearth, stop = () => this.want !== 'hand' || this.jobs.length > 0 || this.needTongs || (this.idle < 0.3 && !this.warmReq) || this.blow.phase !== 'idle' || h.intensity < 0.05;
    this.body.workT = 0.30; this.warmReq = false;
    let away = 0;
    const palm = (s) => (o) => {
      o.pos.set(h.centroid.x*0.3 + s*0.185, 0.300 + 0.008*Math.sin(this.time*0.9 + s), h.centroid.z + 0.70 + away);
      basisZY(o.quat, _g.set(-s*0.10, 0.62, -0.72), _h.set(s*0.30, 0.70, 0.64)); o.pos.y += 0.004*Math.sin(this.time*2.1 + s*2);
    };
    this.mR.go(palm(1), 1.0, 0.04); this.mL.go(palm(-1), 1.1, 0.04); this.R.setPose('warm', 6); this.L.setPose('warm', 6);
    yield* this.wait(1.0);
    for (let round = 0; round < 2 && !stop(); round++) {
      for (let a = 0, T1 = 4 + Math.random()*4; a < T1 && !stop(); a += this.dt) {
        const q = h.heatAt(0, 0.38, h.centroid.z + 0.56 + away); away = clamp(away + clamp(q - 0.75, -0.4, 1)*this.dt*0.12, -0.06, 0.22);   // 熱ければ少し引く
        yield;
      }
      if (stop()) break;
      // こすり合わせる
      const rub = (s) => (o) => {
        const u = Math.sin(this.time*15)*0.020*s; this.view(_c, 0, -0.235, 0.46);
        basisZY(o.quat, _g.copy(this.vF).multiplyScalar(0.80).addScaledVector(UP, 0.40).addScaledVector(this.vR, -0.10*s), _h.copy(this.vR).multiplyScalar(s));
        this._wristFrom(o, _c.addScaledVector(_g.normalize(), u), 0, -0.0205, 0.085, s);
      };
      this.mR.go(rub(1), 0.42); this.mL.go(rub(-1), 0.42); this.R.setPose('flat', 9); this.L.setPose('flat', 9);
      yield* this.wait(0.40);
      for (let a = 0; a < 1.7 && !stop(); a += this.dt) { this.rubbing = 1; yield; }
      this.rubbing = 0;
      if (round === 0 && !stop()) { this.mR.go(palm(1), 0.55); this.mL.go(palm(-1), 0.6); this.R.setPose('warm', 7); this.L.setPose('warm', 7); yield* this.wait(0.5); }
    }
    this.rubbing = 0;
  }

  // ───────── 薪・細枝・火口を置く ─────────
  _aimPose(o, spec) {
    // カーソルの場所に、炉の中心へ向けて立てかける姿勢で構える
    const A = this.aim, hp = this.hover.point, kind = spec.kind, tilt = A.tilt[kind]; const l = Math.hypot(hp.x, hp.z);
    if (l > 0.075 || !A.has) { A.tx = l > 1e-3 ? -hp.x/l : 0; A.tz = l > 1e-3 ? -hp.z/l : -1; }
    const ca = Math.cos(A.yaw), sa = Math.sin(A.yaw), hx = A.tx*ca - A.tz*sa, hz = A.tx*sa + A.tz*ca, ct = Math.cos(tilt), st = Math.sin(tilt);
    _e.set(hx*ct, st, hz*ct); quatOf(_q3, _e, this.piece ? this.piece.roll : 0);
    if (!A.has) { A.q.copy(_q3); A.has = true; } else A.q.slerp(_q3, 1 - Math.exp(-this.dt*8));
    o.quat.copy(A.q); _e.set(1, 0, 0).applyQuaternion(A.q);
    o.pos.copy(hp); o.pos.y += spec.r + (kind === 'tinder' ? 0.075 : 0.055) + spec.L*0.5*Math.abs(_e.y);
    if (tilt > 0.2) { o.pos.x += _e.x*spec.L*0.5; o.pos.z += _e.z*spec.L*0.5; }
    // 熱くて近づけない：手前の上へ逃がす
    const f = ease(this.flinch); if (f > 0) { _g.copy(this.body.eye).sub(o.pos).setY(0).normalize(); o.pos.addScaledVector(_g, 0.10*f); o.pos.y += 0.07*f + 0.003*f*Math.sin(this.time*31); }
    return o;
  }
  _take(spec, from) {         // from: 今ある場所の姿勢。手に持った薪として扱い始める
    const mesh = staticPiece(spec.kind, spec.shape, spec.L, spec.r, spec.seed); mesh.position.copy(from.pos); mesh.quaternion.copy(from.quat); this.scene.add(mesh);
    const p = { spec, mesh, m: new Mover().set(from), end: 0, roll: 0 };
    _a.set(1, 0, 0).applyQuaternion(from.quat); quatOf(_q2, _a.clone(), 0); _q2.invert().multiply(from.quat); p.roll = 2*Math.atan2(_q2.x, _q2.w);
    p.m.end = 0; this.aim.has = false; this.piece = p; return p;
  }
  _drop() { const p = this.piece; if (!p) return; this.letgo(p.mesh); this.scene.remove(p.mesh); p.mesh.material.dispose(); this.piece = null; }
  _heat(arm) { arm.toWorld(_g, 0.01, -0.03, 0.08); return this.hearth.heatAt(_g.x, _g.y, _g.z); }

  // 構えて、クリックされたら置く。返り値：'placed' | 'cancel'
  *aimAndPlace(p, opt) {
    let support = opt.support; this.flinch = 0;
    while (true) {
      if (this.want !== this.mode) return 'cancel';
      // 熱さへの反応：我慢できる時間が過ぎると手が引ける
      const q = this._heat(this.R); this.flinch = clamp(this.flinch + (q > 1.15 ? (q - 1.0)*0.55 : -0.7)*this.dt, 0, 1);
      if (support && this._heat(this.L) > 0.62) { support = false; this.knee(this.mL, -1, 0.45); this.L.setPose('open', 12); }
      if (this.time - this.click < 0.75 && p.m.done && this.blow.phase === 'idle') {
        this.click = -9;
        if (this.hearth.pieces.length >= MAX_PIECES) { this.onHint('炉がいっぱいだ。燃え落ちるのを待とう'); yield; continue; }
        break;
      }
      yield;
    }
    // 手が狙った場所に届くのを待ってから、物理の薪に置き換え、握ったまま下ろす。何かに当たったら手を開く
    for (let a = 0; a < 0.7 && p.mesh.position.distanceTo(p.m.pos) > 0.028; a += this.dt) yield;
    const s = p.spec, { dir, roll } = dirRoll(p.mesh.quaternion), c = p.mesh.position.clone();
    const q = this.hearth.addPiece(s.kind, c, dir, { L: s.L, r: s.r, shape: s.shape }); if (!q) return 'cancel';
    q.seed = s.seed; q.roll = roll; q.grab = { s: 0.5, target: c.clone(), dir: dir.clone(), hold: 0.5 };
    this.letgo(p.mesh); this.scene.remove(p.mesh); p.mesh.material.dispose(); this.piece = null;
    const pose = T(), live = (o) => { pose.pos.copy(q.p0).add(q.p1).multiplyScalar(0.5); quatOf(pose.quat, _d.copy(q.p1).sub(q.p0).normalize().clone(), 0); pose.end = p.m.end; return opt.grip(o, pose, s); };
    this.mR.go(live, 0.10); this.stR = 24;
    if (opt.gripL && support) this.mL.go((o) => { live(o); return opt.gripL(o, pose, s); }, 0.10);
    let a = 0, touch = 0; const v = s.kind === 'log' ? 0.24 : 0.30;
    while (a < 0.8) { q.grab.target.y -= this.dt*v; if (q.contact) touch += this.dt; if (touch > 0.045) break; a += this.dt; yield; }
    q.grab = null; this.sound.letGo(s.kind); this.R.setPose('open', 16); if (support) this.L.setPose('open', 16);
    yield* this.wait(0.07);
    // 手を引く。熱ければ素早く、そのあと手を振って冷ます
    const hot = this._heat(this.R) > 0.9 || this.flinch > 0.35, off = _b.copy(this.R.wrist).sub(this.sR).normalize().multiplyScalar(-0.13).clone(); off.y = 0.075;
    const from = this.R.wrist.clone(), fq = this.R.quat.clone(); this.mR.go((o) => { o.pos.copy(from).add(off); o.quat.copy(fq); }, hot ? 0.15 : 0.26);
    if (support) { const fl = this.L.wrist.clone(), ql = this.L.quat.clone(); this.mL.go((o) => { o.pos.copy(fl).add(_g.set(-0.10, 0.02, 0.12)); o.quat.copy(ql); }, 0.26); }
    yield* this.wait(hot ? 0.15 : 0.20); this.stR = 17;
    if (hot && this.flinch > 0.6) {
      this.flinch = 0; this.R.setPose('relax', 14); this.sound.shake();
      const w = this.R.wrist.clone(), qw = this.R.quat.clone(); this.stR = 32;
      for (let t = 0; t < 0.42; t += this.dt) { const u = Math.sin(t*38); this.mR.go((o) => { o.pos.copy(w).add(_g.set(0.05, -0.03 + 0.018*u, 0.09)); o.quat.copy(qw).multiply(_q.setFromAxisAngle(AX, 0.45*u)); }, 0.03); yield; }
      this.stR = 17;
    }
    this.flinch = 0; return 'placed';
  }

  // ── 薪 ──
  *logMode() {
    this.placedLogs = 0; const pile = this.env.logPile, w = T();
    while (this.want === 'log') {
      const vis = pile.children.filter(m => m.visible), src = vis.reduce((a, m) => !a || m.userData.lvl > a.userData.lvl || (m.userData.lvl === a.userData.lvl && m.position.z < a.position.z) ? m : a, null);
      src.updateWorldMatrix(true, false); src.getWorldPosition(w.pos); src.getWorldQuaternion(w.quat); const spec = src.userData.spec, home = { pos: w.pos.clone(), quat: w.quat.clone() };
      // 山のほうを見て体を傾け、両手で一本を取る
      this.body.workT = 1; this.lookAt(home.pos, 0.85); this.body.reachT.set(0.17, -0.03, 0.10);
      const at = { pos: home.pos, quat: home.quat, end: 0 };
      this.mR.go((o) => this.gripLog(o, at, spec), 0.50, 0.07); this.R.setPose('open', 10);
      this.mL.go((o) => this.underLog(o, at, spec), 0.58, 0.05); this.L.setPose('open', 10);
      yield* this.wait(0.52); this.R.setPose('log', 16); this.sound.pickup('log'); yield* this.wait(0.10); this.L.setPose('under', 14);
      const p = this._take(spec, home); p.m.end = at.end; if (vis.length > 5) src.visible = false;
      this.hold(p.mesh, this.R, p.m); this.mR.go((o) => this.gripLog(o, p.m, spec), 0.05); this.mL.go((o) => this.underLog(o, p.m, spec), 0.12);
      this.lookBack(); this.body.reachT.set(0, 0, 0); this.click = -9;
      p.m.go((o) => this._aimPose(o, spec), 0.68, 0.13); yield* this.wait(0.62);
      const r = yield* this.aimAndPlace(p, { grip: (o, q, s) => this.gripLog(o, q, s), gripL: (o, q, s) => this.underLog(o, q, s), support: true });
      if (r === 'cancel') {
        this.lookAt(home.pos, 0.6); this.body.reachT.set(0.15, -0.02, 0.10);
        this.mL.go((o) => this.underLog(o, p.m, spec), 0.3); p.m.go((o) => { o.pos.copy(home.pos); o.quat.copy(home.quat); }, 0.62, 0.10); yield* this.wait(0.64);
        src.visible = true; this._drop(); this.sound.knock(0.35, 'log', 0.6); this.R.setPose('open', 14); this.L.setPose('open', 14); yield* this.wait(0.08);
      } else this.placedLogs++;
    }
    if (this.placedLogs > 0 && this.want === 'hand') yield* this.dustOff();
  }
  // 木くずを払う：手を二度打ち合わせる
  *dustOff() {
    let gap = 0.05; const f = (s) => (o) => {
      this.view(_c, 0.0, -0.17, 0.42); basisZY(o.quat, _g.copy(this.vF).multiplyScalar(0.60).addScaledVector(UP, 0.42).addScaledVector(this.vR, -0.30*s), _h.copy(this.vR).multiplyScalar(s).addScaledVector(UP, 0.25*s));
      this._wristFrom(o, _c.addScaledVector(this.vR, gap*s).addScaledVector(this.vU, 0.012*s), 0, -0.021, 0.085, s);
    };
    this.lookBack(); this.body.reachT.set(0, 0, 0); this.body.workT = 0.5; this.R.setPose('flat', 12); this.L.setPose('flat', 12);
    this.mR.go(f(1), 0.32); this.mL.go(f(-1), 0.32); yield* this.wait(0.30); this.stR = this.stL = 34;
    for (let i = 0; i < 2; i++) { gap = 0.0; yield* this.wait(0.07); this.sound.clap(1 - 0.25*i); gap = 0.045; yield* this.wait(0.13); }
    this.stR = this.stL = 17;
  }

  // ── 細枝 ── 左手に一握り持ち、右手で一本ずつ抜いて置く
  *kindlingMode() {
    const pile = this.env.kindlingPile, B = () => this.bundle;
    const holdPose = (o) => { this.view(o.pos, -0.150, -0.150, 0.40); quatOf(o.quat, _g.copy(this.vU).multiplyScalar(0.80).addScaledVector(this.vF, 0.46).addScaledVector(this.vR, 0.30).normalize().clone(), 0.3); };
    const gripB = (o) => { const m = B().m; _g.set(1, 0, 0).applyQuaternion(m.quat); return this.gripRod(o, _h.copy(m.pos).addScaledVector(_g, -0.045).clone(), _g.clone(), _e.copy(this.vR).multiplyScalar(-0.92).addScaledVector(UP, 0.12).addScaledVector(this.vF, 0.22).clone(), -1, 0.010, 0.22); };
    while (this.want === 'kindling') {
      if (!this.bundle || !this.bundle.sticks.length) {
        // 束の山から左手でつかみ取る
        this.body.workT = 1; if (this.bundle) { this.letgo(this.bundle.g); this.scene.remove(this.bundle.g); this.bundle = null; }
        const wp = pile.getWorldPosition(new V3()); wp.y = 0.075; this.lookAt(wp, 0.75); this.body.reachT.set(-0.10, -0.03, 0.10);
        const g = new THREE.Group(), b = this.bundle = { g, m: new Mover(), sticks: [], src: [] };
        b.m.pos.copy(wp); quatOf(b.m.quat, _g.set(Math.cos(pile.rotation.y), 0, -Math.sin(pile.rotation.y)).clone(), 0);
        const vis = pile.children.filter(m => m.visible).sort((x, y) => y.position.y - x.position.y);
        this.knee(this.mR, 1, 0.5); this.R.setPose('relax');
        this.mL.go((o) => { gripB(o); basisZY(o.quat, _g.set(0.35, -0.72, -0.60), _h.set(-0.45, 0.66, -0.30)); return this._wristFrom(o, wp, 0, -0.045, 0.085, -1); }, 0.46, 0.06); this.L.setPose('claw', 11);
        yield* this.wait(0.48); this.L.setPose('bundle', 13); this.sound.pickup('kindling');
        for (let i = 0; i < 7; i++) {
          const src = vis[i % vis.length], sp = { ...src.userData.spec }; if (vis.length > 12 && i < vis.length) { src.visible = false; b.src.push(src); }
          const m = staticPiece('kindling', sp.shape, sp.L, sp.r, sp.seed), a = i*2.4, rr = i ? 0.0105 + 0.0035*(i % 2) : 0;
          m.position.set((Math.random() - 0.5)*0.05, Math.cos(a)*rr, Math.sin(a)*rr); m.rotation.set(Math.random()*6.28, (Math.random() - 0.5)*0.13, (Math.random() - 0.5)*0.13, 'YZX'); m.userData.spec = sp; g.add(m); b.sticks.push(m);
        }
        this.scene.add(g); this.hold(g, this.L, b.m); this.mL.go(gripB, 0.22); b.m.go(holdPose, 0.50, 0.06); this.lookBack(); this.body.reachT.set(0, 0, 0);
        yield* this.wait(0.40);
      }
      // 右手で一本抜く
      const b = this.bundle, m = b.sticks[b.sticks.length - 1], sp = m.userData.spec, at = T();
      const where = () => { m.updateWorldMatrix(true, false); m.getWorldPosition(at.pos); m.getWorldQuaternion(at.quat); return at; };
      this.mR.go((o) => this.gripStick(o, where(), sp, true), 0.34, 0.03); this.R.setPose('open', 12);
      yield* this.wait(0.33); this.R.setPose('pinch', 20); yield* this.wait(0.07);
      where(); b.sticks.pop(); b.g.remove(m); m.material.dispose(); const p = this._take(sp, at); p.m.end = at.end; this.sound.pickup('stick');
      this.hold(p.mesh, this.R, p.m); this.mR.go((o) => this.gripStick(o, p.m, sp, !p.free), 0.05);
      const pull = _g.set(1, 0, 0).applyQuaternion(at.quat).multiplyScalar((at.end || 1)*0.16).add(at.pos).clone(), pq = at.quat.clone();
      p.m.go((o) => { o.pos.copy(pull); o.quat.copy(pq); }, 0.17); yield* this.wait(0.15); p.free = true; this.click = Math.max(this.click, -9);
      p.m.go((o) => this._aimPose(o, sp), 0.40, 0.04); yield* this.wait(0.30);
      const r = yield* this.aimAndPlace(p, { grip: (o, q, s) => this.gripStick(o, q, s) });
      if (r === 'cancel') { p.m.go((o) => { o.pos.copy(b.m.pos); o.quat.copy(b.m.quat); }, 0.32); yield* this.wait(0.33); this._drop(); this.R.setPose('open'); }
    }
    // 残りは山へ戻す
    const b = this.bundle; if (b) {
      const wp = pile.getWorldPosition(new V3()); wp.y = 0.08; b.m.go((o) => { o.pos.copy(wp); quatOf(o.quat, _g.set(Math.cos(pile.rotation.y), 0, -Math.sin(pile.rotation.y)).clone(), 0); }, 0.50, 0.05);
      yield* this.wait(0.50); this.sound.pickup('kindling'); this.letgo(b.g); this.scene.remove(b.g); b.sticks.forEach(m => m.material.dispose()); b.src.slice(0, b.sticks.length).forEach(m => { m.visible = true; }); this.mL.fn = null; this.bundle = null; this.L.setPose('open'); yield* this.wait(0.06);
    }
  }

  // ── 火口 ── 両手で包んで運び、そっと置く
  *tinderMode() {
    if (this.env.nests.every(n => !n.visible)) this.env.nests.forEach(n => { n.visible = true; });
    const src = this.env.nests.find(n => n.visible), spec = src.userData.spec, home = { pos: src.position.clone(), quat: src.quaternion.clone() };
    this.body.workT = 1; this.lookAt(home.pos, 0.8); this.body.reachT.set(-0.14, -0.02, 0.06);
    this.mL.go((o) => { basisZY(o.quat, _g.set(-0.25, -0.60, -0.75), _h.set(-0.35, 0.72, -0.45)); return this._wristFrom(o, home.pos, 0.012, -0.066, 0.104, -1); }, 0.50, 0.07); this.L.setPose('open', 10);
    this.knee(this.mR, 1, 0.5); this.R.setPose('open');
    yield* this.wait(0.52); this.L.setPose('claw', 14); this.sound.pickup('tinder'); yield* this.wait(0.12);
    const p = this._take(spec, home); src.visible = false; p.roll = 0; this.hold(p.mesh, this.L, p.m); this.lookBack(); this.body.reachT.set(0, 0, 0);
    this.mL.go((o) => this.cupNest(o, p.m, -1), 0.45); this.mR.go((o) => this.cupNest(o, p.m, 1), 0.50, 0.02); this.L.setPose('cup', 8); this.R.setPose('cup', 8); this.click = -9;
    p.m.go((o) => this._aimPose(o, spec), 0.62, 0.06); yield* this.wait(0.56);
    // 置くときは両手を一緒に下ろし、左右へ開く
    this.flinch = 0;
    while (true) {
      if (this.want !== 'tinder') {
        this.knee(this.mR, 1, 0.5); p.m.go((o) => { o.pos.copy(home.pos); o.quat.copy(home.quat); }, 0.55, 0.06); yield* this.wait(0.56); src.visible = true; this._drop(); this.L.setPose('open'); yield* this.wait(0.06); return;
      }
      if (this.time - this.click < 0.75 && p.m.done && this.blow.phase === 'idle') { this.click = -9; if (this.hearth.pieces.length < MAX_PIECES) break; this.onHint('炉がいっぱいだ。燃え落ちるのを待とう'); }
      yield;
    }
    for (let a = 0; a < 0.7 && p.mesh.position.distanceTo(p.m.pos) > 0.028; a += this.dt) yield;
    const { dir, roll } = dirRoll(p.mesh.quaternion), c = p.mesh.position.clone(), q = this.hearth.addPiece('tinder', c, dir, { L: spec.L, r: spec.r, shape: spec.shape });
    q.seed = spec.seed; q.roll = roll; q.grab = { s: 0.5, target: c.clone(), dir: dir.clone(), hold: 0.6 }; this._drop();
    const pose = T(), live = (s) => (o) => { pose.pos.copy(q.p0).add(q.p1).multiplyScalar(0.5); return this.cupNest(o, pose, s); };
    this.mR.go(live(1), 0.1); this.mL.go(live(-1), 0.1);
    for (let a = 0, t = 0; a < 0.9; a += this.dt) { q.grab.target.y -= this.dt*0.20; if (q.contact) t += this.dt; if (t > 0.06) break; yield; }
    q.grab = null; this.sound.letGo('tinder'); this.R.setPose('open', 9); this.L.setPose('open', 9);
    const wr = this.R.wrist.clone(), wl = this.L.wrist.clone(), qr = this.R.quat.clone(), ql = this.L.quat.clone();
    this.mR.go((o) => { o.pos.copy(wr).add(_g.set(0.075, 0.035, 0.05)); o.quat.copy(qr); }, 0.34); this.mL.go((o) => { o.pos.copy(wl).add(_g.set(-0.075, 0.035, 0.05)); o.quat.copy(ql); }, 0.34);
    yield* this.wait(0.36); if (this.want === 'tinder') this.onTool('hand');
  }

  // ── マッチ ── 左手に箱、右手で一本取り、側薬で擦る。左手で風をよけて運ぶ
  *matchMode() {
    const B = this.box, M = this.match, X = this.env.matchBox, bp = T();
    const boxPose = (o) => {      // 箱：長い辺を前上へ、側薬の面を右へ向けて構える
      this.view(o.pos, -0.030, -0.095, 0.36); const u = _g.copy(this.vF).multiplyScalar(0.72).addScaledVector(this.vU, 0.52).addScaledVector(this.vR, 0.22).normalize().clone();
      const s = _h.copy(this.vR).multiplyScalar(0.86).addScaledVector(this.vU, 0.36); s.addScaledVector(u, -s.dot(u)).normalize(); _e.crossVectors(s, u); _m.makeBasis(u, _e, s); o.quat.setFromRotationMatrix(_m);
    };
    const gripBox = (o) => {      // 左手の指先で、上下の面をはさむ
      const m = B.m, u = _g.set(1, 0, 0).applyQuaternion(m.quat).clone(), s = _h.set(0, 0, 1).applyQuaternion(m.quat).clone();
      basisZY(o.quat, _e.copy(s).multiplyScalar(0.62).addScaledVector(u, 0.70).clone(), _d.copy(s).multiplyScalar(-0.70).addScaledVector(u, 0.55).clone().addScaledVector(this.vR, -0.35));
      return this._wristFrom(o, _c.copy(m.pos).addScaledVector(u, -0.012).addScaledVector(s, -0.008).clone(), 0.036, -0.079, 0.100, -1);
    };
    this.body.workT = 1; this.lookAt(B.m.pos, 0.6); this.body.reachT.set(B.m.pos.x < -0.6 ? -0.13 : -0.04, -0.02, 0.06);
    this.mL.go((o) => { basisZY(o.quat, _g.set(-0.20, -0.62, -0.75), _h.set(-0.30, 0.74, -0.45)); return this._wristFrom(o, B.m.pos, 0.036, -0.074, 0.104, -1); }, 0.48, 0.06); this.L.setPose('open', 10);
    this.mR.go((o) => { this.view(o.pos, 0.20, -0.30, 0.30); basisZY(o.quat, _g.copy(this.vF).addScaledVector(this.vR, -0.6), _h.copy(this.vU).addScaledVector(this.vR, 0.5)); }, 0.5); this.R.setPose('relax');
    yield* this.wait(0.50); this.L.setPose('box', 14); this.sound.pickup('match'); yield* this.wait(0.08);
    B.held = true; this.hold(X, this.L, B.m); this.lookBack(); this.body.reachT.set(0, 0, 0); this.mL.go(gripBox, 0.35); B.m.go(boxPose, 0.46, 0.05); yield* this.wait(0.42);
    // 中箱を指で押し出し、一本つまむ
    const at = (o, x, out) => { const u = _g.set(1, 0, 0).applyQuaternion(B.m.quat).clone(), up = _h.set(0, 1, 0).applyQuaternion(B.m.quat).clone(); o.pos.copy(B.m.pos).addScaledVector(u, x).addScaledVector(up, out).addScaledVector(this.vR, out*0.6); _e.copy(this.vR).multiplyScalar(-0.72).addScaledVector(this.vF, 0.42).addScaledVector(this.vU, -0.42).normalize(); quatOf(o.quat, _e.clone(), 0); };
    M.m.pos.copy(this.R.wrist); this.mR.go((o) => { at(bp, 0.052, 0.012); this.gripMatch(o, bp); }, 0.30, 0.02); this.R.setPose('pinch', 12); yield* this.wait(0.26);
    B.trayT = 0.024; this.sound.matchbox('slide'); yield* this.wait(0.16);
    at(bp, 0.046, 0.0); M.m.set(bp); M.mesh.visible = true; M.head.material.color.setHex(0x7a1a14); this._char(0); this.hold(M.mesh, this.R, M.m); this.mR.go((o) => this.gripMatch(o, M.m), 0.05);
    M.m.go((o) => at(o, 0.060, 0.055), 0.17); yield* this.wait(0.12); B.trayT = 0; this.sound.matchbox('close'); yield* this.wait(0.10);
    // 擦る。たまに一度では点かない
    const stroke = (o, k) => {
      const u = _g.set(1, 0, 0).applyQuaternion(B.m.quat).clone(), s = _h.set(0, 0, 1).applyQuaternion(B.m.quat).clone(), up = _e.set(0, 1, 0).applyQuaternion(B.m.quat).clone(), lift = k > 1 ? (k - 1)*0.10 : 0;
      o.pos.copy(B.m.pos).addScaledVector(u, -0.026 + 0.062*k).addScaledVector(s, 0.0205 + lift).addScaledVector(up, 0.10*lift);
      quatOf(o.quat, _d.copy(s).multiplyScalar(-0.62).addScaledVector(u, 0.62).addScaledVector(up, -0.35).normalize().clone(), 0);
    };
    let tries = Math.random() < 0.22 ? 2 : 1; M.state = 'strike';
    while (tries-- > 0) {
      let k = -0.35; this.stR = 30; this.stL = 26; M.m.go((o) => stroke(o, k), 0.17); yield* this.wait(0.19); k = 0; yield* this.wait(0.06);
      this.sound.matchStrike(tries === 0);
      for (let a = 0; a < 0.15; a += this.dt) { k = ease(Math.min(1, a/0.15))*1.0; if (tries === 0 && k > 0.55 && M.state === 'strike') { M.state = 'lit'; M.t = 0; M.flash = 0.8; M.burn = 10.5 + Math.random()*2; this.onFlash && this.onFlash(0.5); } yield; }
      for (let a = 0; a < 0.12; a += this.dt) { k = 1 + a*4.5; yield; }
      if (tries > 0) yield* this.wait(0.16);
    }
    if (M.state === 'strike') { M.state = 'lit'; M.t = 0; M.flash = 0.8; }
    this.stR = 17; this.stL = 17;
    // 炎が落ち着くまで一呼吸。箱は左手で足もとへ置き、その手で炎をかばう
    const md = _g.set(-0.80, -0.28, -0.52).normalize().clone(); let drift = 0;
    const carry = (o) => { o.pos.copy(this.hover.point); o.pos.y += 0.024; if (!this.hover.valid) this.view(o.pos, 0, -0.05, 0.6); o.pos.x += 0.0015*Math.sin(this.time*2.3); quatOf(o.quat, _e.copy(md).clone(), 0); };
    M.m.go((o) => { this.view(o.pos, 0.055, -0.075, 0.42); quatOf(o.quat, md, 0); }, 0.26); this.click = -9;
    const put = { pos: new V3(-0.36, 0.0092, 0.98), quat: new Q4().setFromAxisAngle(UP, 0.7) };
    B.m.go((o) => { o.pos.copy(put.pos); o.quat.copy(put.quat); }, 0.52, 0.02);
    this.mL.go((o) => { basisZY(o.quat, _g.set(-0.10, -0.66, -0.72), _h.set(-0.30, 0.72, -0.50)); return this._wristFrom(o, B.m.pos, 0.036, -0.074, 0.104, -1); }, 0.5);
    yield* this.wait(0.34); M.m.go(carry, 0.60, 0.03); yield* this.wait(0.20);
    this.letgo(X); B.held = false; B.m.set(put); this.sound.matchbox('put'); this.L.setPose('open', 12); let cupOn = true;
    const cup = (o) => { basisZY(o.quat, _g.copy(this.vF).multiplyScalar(0.74).addScaledVector(UP, 0.10).addScaledVector(this.vR, 0.42), _h.copy(this.vR).multiplyScalar(-0.90).addScaledVector(this.vF, 0.34).addScaledVector(UP, 0.16)); return this._wristFrom(o, _c.copy(M.m.pos).addScaledVector(this.vR, -0.022).addScaledVector(UP, 0.012).addScaledVector(this.vF, 0.030).clone(), 0.0, -0.046, 0.105, -1); };
    this.mL.go(cup, 0.45, 0.05); this.L.setPose('cup', 9);
    while (this.want === 'match' && M.t < M.burn) {
      if (this.time - this.click < 0.5 && M.m.done) break;
      if (this.blow.amount > 0.6 && Math.random() < this.dt*3) { M.state = 'out'; break; }
      if (cupOn && this._heat(this.L) > 0.50) { cupOn = false; this.knee(this.mL, -1, 0.5); this.L.setPose('knee'); }
      if (this._heat(this.R) > 1.1) { drift = Math.min(1, drift + this.dt*2); if (drift > 0.8) break; }
      yield;
    }
    // 手首を振って消し、軸を火へ放る（指まで燃えてきたら、あわてて放す）
    const burnt = M.t >= M.burn; this.sound.matchOut(); this.click = -9; const b0 = M.m.pos.clone().add(_g.copy(this.body.eye).sub(M.m.pos).setY(0).normalize().multiplyScalar(0.10)).setY(M.m.pos.y + 0.07).clone(); this.stR = 34;
    for (let a = 0; a < (burnt ? 0.20 : 0.34); a += this.dt) { const u = Math.sin(a*44); M.m.go((o) => { o.pos.copy(b0).addScaledVector(this.vR, 0.045*u); quatOf(o.quat, _e.copy(md).addScaledVector(this.vR, -0.9*u).normalize().clone(), 0); }, 0.05); if (a > 0.12 && M.state === 'lit') { M.state = 'out'; M.smokeT = 1.8; } yield; }
    M.state = 'out'; if (M.smokeT <= 0) M.smokeT = 1.2;
    this.stR = 20; M.m.go((o) => { this.view(o.pos, 0.05, -0.13, 0.52); quatOf(o.quat, md, 0); }, 0.14); yield* this.wait(0.13);
    this._toss(); this.R.setPose('open', 18); yield* this.wait(0.12);
    if (this.want === 'match') this.onTool('hand');
  }
  _char(k) {        // 軸の焦げ：頭から k の割合まで黒くなる
    const g = this.match.stick.geometry, p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const u = (0.023 - p.getX(i))/0.046, b = smooth(k + 0.05, k - 0.25, u); c.setXYZ(i, 0.80 - 0.77*b, 0.62 - 0.595*b, 0.38 - 0.36*b); } c.needsUpdate = true;
  }
  _toss() {
    const M = this.match; this.letgo(M.mesh); M.state = 'none'; const to = _g.set(this.hearth.centroid.x*0.5 + (Math.random() - 0.5)*0.1, 0.02, this.hearth.centroid.z*0.5 + (Math.random() - 0.5)*0.1), t = 0.46;
    const v = to.clone().sub(M.mesh.position).divideScalar(t); v.y = (0.02 - M.mesh.position.y + 0.5*9.8*t*t)/t; this.tossed = { v, t: 0, life: 9, w: new V3(Math.random()*8 - 4, Math.random()*10 - 5, 12) };
  }

  // ── 火吹き竹 ── 両手で口元へ運び、一点へ細く強く吹く
  *pipeMode() {
    const P = this.pipe, X = this.env.pipe; const zAx = () => _g.set(0, 0, 1).applyQuaternion(P.m.quat).clone();
    const aimPipe = (o, m, to) => { const z = _a.copy(to).sub(m).normalize().clone(), x = _b.crossVectors(UP, z).normalize().clone(); _m.makeBasis(x, _c.crossVectors(z, x), z); o.quat.setFromRotationMatrix(_m); o.pos.copy(m); };
    const ready = (o) => { this.view(_g, 0.20, -0.17, 0.12); this.view(_h, 0.02, -0.22, 0.64); aimPipe(o, _g.clone(), _h.clone()); };
    const mouth = (o) => { this.view(_g, 0.0, -0.082, 0.020 - 0.03*this.blow.inhale); _h.copy(this.blow.pos); _h.y += 0.02; aimPipe(o, _g.clone(), _h.clone()); };
    const hR = (d) => (o) => { const z = zAx(), m = clamp((0.30 - d)/0.2, 0, 1); return this.gripRod(o, _h.copy(P.m.pos).addScaledVector(z, d).clone(), z.clone().negate(), _e.copy(this.vR).multiplyScalar(0.86 - 0.40*m).addScaledVector(UP, -0.10 - 0.90*m).addScaledVector(this.vF, 0.35 - 0.45*m).clone(), 1, 0.010, 0.30); };
const hL = (o) => { const z = zAx(); return this.gripRod(o, _h.copy(P.m.pos).addScaledVector(z, 0.345).clone(), z.clone().negate(), _e.copy(this.vR).multiplyScalar(-0.52).addScaledVector(UP, -0.84).addScaledVector(this.vF, 0.10).clone(), -1, 0.010, 0.25); };    // 左手は中ほどを下から支える
    let slide = 0.30; const hRm = (o) => hR(slide)(o);
    this.body.workT = 0.7; this.lookAt(this.env.pipeHome.pos, 0.6); this.body.reachT.set(0.12, -0.02, 0.06);
    this.mR.go((o) => { const z = zAx(); basisGrip(o.quat, z.clone().negate(), _e.copy(UP).multiplyScalar(0.9).addScaledVector(this.vR, 0.4).clone(), 0.4, 1); return this._wristFrom(o, _h.copy(P.m.pos).addScaledVector(z, 0.27).clone(), 0, -0.030, 0.074, 1); }, 0.46, 0.05); this.R.setPose('open', 10); this.knee(this.mL, -1, 0.6);
    yield* this.wait(0.46); this.R.setPose('pipe', 14); this.sound.pickup('pipe'); yield* this.wait(0.08);
    P.held = true; this.hold(X, this.R, P.m); this.mR.go(hRm, 0.25); P.m.go(ready, 0.50, 0.05); this.lookBack(); this.body.reachT.set(0, 0, 0); let up = false; yield* this.wait(0.35);
    while (this.want === 'pipe') {
      const b = this.blow.phase !== 'idle' || this.body.crouchHold > 0.35;
      if (b && !up) { up = true; P.m.go(mouth, 0.36); this.mL.go(hL, 0.36, 0.02); this.L.setPose('pipe', 12); }
      if (!b && up) { up = false; P.m.go(ready, 0.50); this.knee(this.mL, -1, 0.7); this.L.setPose('knee'); }
      slide += ((up ? 0.060 : 0.30) - slide)*Math.min(1, this.dt*7); this.body.workT = 0.75; yield;       // 右手は吸い口の近くへ滑らせて口元で押さえる
    }
    this.blow.held = false; if (up) this.knee(this.mL, -1, 0.5); this.lookAt(this.env.pipeHome.pos, 0.5); this.body.reachT.set(0.10, 0, 0.05);
    P.m.go((o) => { o.pos.copy(this.env.pipeHome.pos); o.quat.copy(this.env.pipeHome.quat); }, 0.52, 0.05); yield* this.wait(0.53);
    this.sound.pickup('pipe'); this.letgo(X); P.held = false; P.m.set(this.env.pipeHome); this.R.setPose('open', 14); yield* this.wait(0.08);
  }

  // ───────── 毎フレーム ─────────
  update(dt) {
    this.dt = dt; this.time += dt; this.quiet += dt; this.idle += dt; this.scrapeReq = 0;
    this.co.next(dt);
    const r = dt*this.rate, t = this.tong, M = this.match;
    for (const m of [t.m, this.pipe.m, this.box.m, M.m, this.bundle && this.bundle.m, this.piece && this.piece.m, ...this.extra]) if (m) m.update(r);
    t.open += (t.openT - t.open)*(1 - Math.exp(-dt*30)); this.env.tongs.userData.setOpen(t.open);
    if (t.held && this.mode === 'hand') { const k = clamp(t.open/0.055, 0, 1); this.R.setPoseMix('tongsC', 'tongsO', k); }
    this.mR.update(r); this.mL.update(r);
    // 息を吹くあいだ、空いた手は石に突いて体を支え、道具を持つ手は脇へ引く
    const c = ease(clamp(this.body.crouch, 0, 1))*(this.pipe.held ? 0 : 1); const tR = this._tR || (this._tR = T()), tL = this._tL || (this._tL = T());
    tR.pos.copy(this.mR.pos); tR.quat.copy(this.mR.quat); tL.pos.copy(this.mL.pos); tL.quat.copy(this.mL.quat);
    if (c > 0.001) {
      if (!this.plant) { let bd = 9; for (const s of this.env.stones) { const d = Math.hypot(s.x + 0.33, s.z - 0.50); if (d < bd) { bd = d; this.plant = s; } } }
      const s = this.plant, busyL = this.attached.some(a => a.arm === this.L);
      this.view(_a, 0.36, -0.30, 0.26); tR.pos.lerp(_a, c);
      if (busyL) { this.view(_a, -0.36, -0.30, 0.26); tL.pos.lerp(_a, c); }
      else {
        basisZY(_q2, _b.set(0.25, -0.30, -0.92), _c.set(-0.15, 0.95, -0.25)); _a.set(s.x + 0.0, s.y + s.R*0.92 + 0.026, s.z + 0.085); tL.pos.lerp(_a, c); tL.quat.slerp(_q2, c); if (c > 0.35) this.L.setPose('knee', 9);
      }
    }
    // 呼吸で肩がわずかに上下する
    const br = 0.004*Math.sin(this.time*1.25) + 0.012*this.blow.inhale; this.sR.y += br; this.sL.y += br;
    this.R.update(dt, tR.pos, tR.quat, this.sR, this.stR); this.L.update(dt, tL.pos, tL.quat, this.sL, this.stL);
    for (const a of this.attached) {
      const target = a.arm === this.R ? tR : tL, src = a.arm === this.R ? this.mR : this.mL;
      // 物 = 実際の手 ×（目標の手からみた物の姿勢）
      _q2.copy(src.quat).invert(); _a.copy(a.m.pos).sub(src.pos).applyQuaternion(_q2); _q3.copy(_q2).multiply(a.m.quat);
      a.obj.position.copy(_a).applyQuaternion(a.arm.quat).add(a.arm.wrist); a.obj.quaternion.copy(a.arm.quat).multiply(_q3);
    }
    for (const [o, h] of [[this.env.tongs, t], [this.env.pipe, this.pipe], [this.env.matchBox, this.box]]) if (!h.held) { o.position.copy(h.m.pos); o.quaternion.copy(h.m.quat); }
    this.box.tray += (this.box.trayT - this.box.tray)*Math.min(1, dt*16); this.env.matchBox.userData.tray.position.x = this.box.tray;
    this._matchFlame(dt); this._refill(); this._updateLegs(dt);
    this.moveAmt = this.R.speed + this.L.speed*0.8;
  }
  _matchFlame(dt) {
    const M = this.match; M.t += dt; M.flash *= Math.exp(-dt*4.5); if (M.smokeT > 0) M.smokeT -= dt; M.pos.copy(M.mesh.position);
    const lit = M.state === 'lit', L = this.env.matchLight, h = this.hearth.match; h.lit = lit;
    if (lit) {
      const k = M.t/M.burn, w = 0.86 + 0.10*Math.sin(this.time*21) + 0.07*Math.sin(this.time*37.7); this._char(k*0.85); M.head.material.color.setRGB(0.02, 0.018, 0.018);
      // 炎は燃え進むにつれて軸をのぼる
      _a.set(-1, 0, 0).applyQuaternion(M.mesh.quaternion).multiplyScalar(0.030*k); h.pos.copy(M.pos).add(_a);
      M.flame.visible = true; M.flame.position.copy(h.pos); const mv = clamp(this.R.speed*0.6, 0, 0.6);
      M.flame.material.rotation = clamp(this.R.vel.dot(this.vR)*0.9, -0.7, 0.7); M.flame.scale.set(0.016*(1 + M.flash*2.2), 0.040*w*(1 + M.flash*1.6)*(1 - 0.35*mv), 1);
      L.position.copy(h.pos); L.position.y += 0.045; L.intensity = 0.13*w*(1 + M.flash*2.2);
    } else { M.flame.visible = false; L.intensity *= Math.exp(-dt*20); }
    const o = this.tossed; if (o) {
      o.t += dt; if (M.mesh.position.y > 0.012 || o.v.y > 0) { o.v.y -= 9.8*dt; M.mesh.position.addScaledVector(o.v, dt); M.mesh.rotation.x += o.w.x*dt; M.mesh.rotation.z += o.w.z*dt; if (M.mesh.position.y < 0.012) { M.mesh.position.y = 0.012; o.v.set(0, 0, 0); M.mesh.rotation.set(0, Math.random()*6, 0); } }
      if (o.t > o.life || M.state !== 'none') { this.tossed = null; if (M.state === 'none') M.mesh.visible = false; }
    }
  }
  // 薪の山は、見ていないあいだに元へ戻る
  _refill() {
    if (this.mode !== 'hand' || (this._rf = (this._rf || 0) + 1) % 60) return; const cam = this.camera;
    for (const g of [this.env.logPile, this.env.kindlingPile]) {
      const hid = g.children.filter(m => !m.visible); if (!hid.length) continue; g.getWorldPosition(_a); _a.y = 0.15; _a.project(cam); const off = Math.abs(_a.x) > 1.35 || Math.abs(_a.y) > 1.35 || _a.z > 1;
      if (off) hid.forEach(m => { m.visible = true; });
    }
    if (this.env.nests.every(n => !n.visible)) { this.env.nests[0].getWorldPosition(_a); _a.project(cam); if (Math.abs(_a.x) > 1.2 || _a.z > 1) this.env.nests.forEach(n => { n.visible = true; }); }
  }
}
const LEG_R = (u) => 0.098 - 0.026*smooth(0.1, 0.55, u) - 0.012*smooth(0.55, 0.95, u);
