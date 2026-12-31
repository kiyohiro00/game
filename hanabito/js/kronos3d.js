// 魔王クロノスの見た目：触手・冥界の門・メテオ・止まった時計（計算側の状態を見て描くだけ）
import * as T from '../lib/three.custom.js';
import { PB, canvasTex, plane } from './scene.js';
import { TY } from './fx.js';
import { TENT, tentLen, floorOf } from './sim.js';
const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, R = Math.random, cl = (v, a, b) => v < a ? a : v > b ? b : v, ez = t => { t = cl(t, 0, 1); return t * t * (3 - 2 * t); };
// ── 触手：輪切りの点を毎コマ置き直す、やわらかい管 ──
const RN = 17, SD = 8;
function mkTent() {
  const g = new T.BufferGeometry(), n = RN * SD + 1, idx = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3).map((_, i) => i * .01), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
  for (let i = 0; i < RN - 1; i++) for (let k = 0; k < SD; k++) { const a = i * SD + k, b = i * SD + (k + 1) % SD; idx.push(a, a + SD, b, b, a + SD, b + SD); } for (let k = 0; k < SD; k++) idx.push((RN - 1) * SD + k, RN * SD, (RN - 1) * SD + (k + 1) % SD); g.setIndex(idx);
  const b = new PB(); b.add(g, '#5a2ab0'); const G = b.build(.024), q = G.children[0].geometry, C = q.attributes.aCol.array, put = (i, c, e = 0) => { C[i * 4] = c[0]; C[i * 4 + 1] = c[1]; C[i * 4 + 2] = c[2]; C[i * 4 + 3] = e; };
  for (let i = 0; i <= RN * SD; i++) { const u = Math.floor(i / SD) / RN, k = i % SD, mixc = (a, b) => a.map((v, j) => v + (b[j] - v) * u); put(i, i < RN * SD && k >= 5 && k <= 7 ? (Math.floor(i / SD) % 2 && k === 6 ? [1, .72, .86] : mixc([.86, .16, .42], [1, .42, .62])) : mixc([.24, .1, .48], [.52, .26, .92])); }
  q.attributes.aCol.needsUpdate = true; const P = q.attributes.position, N = q.attributes.normal, O = q.attributes.aOn;
  // p: 3次ベジェの4点 [x,y,z]、len: 見えている長さ(0〜1)、r: 根もとの太さ、wg: うねり
  G.shape = (p, len, r, t, wg = .08, sgn = 1) => {
    len = Math.max(.02, len); let i = 0; const at = u => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; return [0, 1, 2].map(k => a * p[0][k] + b * p[1][k] + c * p[2][k] + d * p[3][k]); };
    for (let j = 0; j < RN; j++) {
      const w = j / (RN - .4), u = w * len, c = at(u), e = at(Math.min(1, u + .02)), f = at(Math.max(0, u - .02)); let tx = e[0] - f[0], ty = e[1] - f[1], tz = e[2] - f[2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l; const m = Math.hypot(tx, ty) || 1, nx = -ty / m * sgn, ny = tx / m * sgn, bx = ny * tz * -1, by = nx * tz, bz = (tx * ny - ty * nx);
      const s = sin(w * 8 - t * 9) * wg * w * (1.25 - w * .5), rr = r * (1 - w * .82) * (1 + .1 * (j % 2)); c[0] += nx * s; c[1] += ny * s;
      for (let k = 0; k < SD; k++) { const a = k / SD * TAU, ca = cos(a), sa = sin(a), x = ca * bx + sa * nx, y = ca * by + sa * ny, z = ca * bz; P.setXYZ(i, c[0] + x * rr, c[1] + y * rr, c[2] + z * rr); N.setXYZ(i, x, y, z); O.setXYZ(i, x, y, z); i++; } if (j === RN - 1) { P.setXYZ(i, c[0] + tx * rr * 1.6, c[1] + ty * rr * 1.6, c[2]); N.setXYZ(i, tx, ty, tz); O.setXYZ(i, tx, ty, tz); }
    }
    P.needsUpdate = N.needsUpdate = O.needsUpdate = true; return G;
  };
  return G;
}
let _c, _r; const TX = { clock: () => _c || (_c = canvasTex(512, 512, g => { // 時計の文字盤
  g.translate(256, 256); g.strokeStyle = '#ffd98a'; g.fillStyle = '#ffd98a'; g.lineWidth = 10; const ring = (q, w) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, q, 0, TAU); g.stroke(); }; ring(244, 11); ring(222, 4); ring(150, 4); ring(60, 5);
  for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * TAU / 60); g.fillRect(-2, -220, 4, i % 5 ? 14 : 30); g.restore(); } g.font = '400 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * TAU / 12); for (const d of [[0], [-6, 6], [-11, 0, 11]][i % 3]) g.fillRect(d - 2.5, -190, 5, 34); g.restore(); } for (let i = 0; i < 24; i++) { g.save(); g.rotate(i * TAU / 24); g.beginPath(); g.moveTo(-9, -66); g.lineTo(9, -66); g.lineTo(0, -92); g.fill(); g.restore(); } })),
rift: () => _r || (_r = canvasTex(256, 256, g => { // 冥界の門：黒いうずと、赤紫のふち
  g.translate(128, 128); const q = g.createRadialGradient(0, 0, 30, 0, 0, 126); q.addColorStop(0, '#0a0014'); q.addColorStop(.55, '#25064a'); q.addColorStop(.74, '#8a1ad8'); q.addColorStop(.84, '#ff4a9a'); q.addColorStop(.92, 'rgba(255,90,190,.5)'); q.addColorStop(1, 'rgba(120,20,200,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 126, 0, TAU); g.fill(); g.lineCap = 'round';
  for (let k = 0; k < 3; k++) { g.strokeStyle = ['#b04aff', '#ff5aa8', '#6a2ad0'][k]; g.lineWidth = 7 - k; g.beginPath(); for (let a = 0; a < 8; a += .2) { const r = 92 - a * 10; g.lineTo(cos(a + k * 2.1) * r, sin(a + k * 2.1) * r); } g.stroke(); } })) };
export const MK2 = {
  tn0: mkTent, tn1: mkTent,
  shoku: () => { const g = new T.Group(); g.tn = mkTent(); g.pt = plane(TX.rift(), 1, 1, 0, 0, 0, { order: 9 }); g.add(g.pt, g.tn); return g; },
  yagura: () => { const g = new T.Group(); g.L = [0, 1, 2].map(mkTent); g.pt = plane(TX.rift(), 1, 1, 0, 0, 0, { order: 9 }); g.add(g.pt, ...g.L); return g; },
  meteo: () => { const g = new T.Group(), b = new PB(); b.ico(1, '#7a3246', 0, 0, 0, { j: .17, det: 2, c2: '#2c1030' }); for (let i = 0; i < 11; i++) { const a = i * 2.4, y = 1 - i / 5, r = Math.sqrt(Math.max(0, 1 - y * y)); b.ico(.26, i % 3 ? '#ff7a1f' : '#ffd23a', cos(a) * r * .86, y * .86, sin(a) * r * .86, { j: .2, det: 1, e: 1 }); } g.r = b.build(.03); g.mk = plane(TX.clock(), 1, 1, 0, 0, .3, { order: 9 }); g.add(g.r, g.mk); return g; },
  zen: () => { const g = new T.Group(); g.c = plane(TX.clock(), 1.9, 1.9, 0, 0, 0, { order: 3 }); g.c.rotation.x = -1.2; g.add(g.c); return g; },
  tclock: () => { const g = new T.Group(); g.f = plane(TX.clock(), 1, 1, 0, 0, 0, { order: 4 }); g.f.material.uniforms.uA.value = .5; const hand = (l, w) => { const h = new T.Group(), b = new PB(); b.box(w, l, .004, '#ffe9a8', 0, l * .42, 0, { e: 1 }); h.add(b.build(0)); g.add(h); return h; }; g.add(g.f); g.h = hand(.24, .016); g.m = hand(.37, .009); return g; },
};
export const KPROPS = ['tn0', 'tn1', 'zen'];
// ── 触手を使う攻撃：ふりかぶり(w) → ふり下ろし(s)。前がプラスの座標 ──
const TV = {
  ftilt: [{ r: .15, w: [[-.2, 1], [-.9, 1.2], [-1.1, .6], [-.5, .4]], s: [[-.2, 1], [.5, .7], [1.1, 1.1], [2.1, .85]] }],
  fsmash: [{ r: .25, w: [[-.2, 1.1], [-1.4, 1.7], [-1.3, 3.1], [.2, 3.3]], s: [[-.2, 1.1], [.5, 2.6], [2, 2.2], [2.75, .25]] }],
  usmash: [{ r: .23, w: [[.1, .5], [1.4, .1], [2, .7], [1.5, 1.4]], s: [[.1, .8], [1.7, 1.2], [1.3, 3.3], [-.9, 3.2]], sw: 1 }],
  dsmash: [1, -1].map(d => ({ r: .2, w: [[d * .1, .5], [d * .6, 1.3], [d * .9, 1.9], [d * .3, 2.2]], s: [[d * .1, .5], [d * .7, 1.5], [d * 1.7, 1.4], [d * 2.2, .1]] })),
  fair: [{ r: .21, w: [[-.2, 1.1], [-1.1, 1.8], [-.7, 2.9], [.4, 2.8]], s: [[-.2, 1.1], [.4, 2.3], [1.8, 1.9], [2, .2]] }],
  bair: [{ r: .19, w: [[.1, 1.1], [.7, 1.3], [.9, .8], [.4, .5]], s: [[-.1, 1.1], [-.7, 1.4], [-1.4, .75], [-2.2, 1]] }],
  dair: [{ r: .19, w: [[0, .5], [.7, .1], [-.5, -.2], [.1, .4]], s: [[0, .6], [.5, .1], [-.35, -.6], [.1, -1.25]] }],
};
const N3 = (a, d, x, y, k) => a.map((p, i) => [x + p[0] * d, y + p[1], -.1 + i * .16 * k]);
export function kronosProps(v, f, o, x, y, dt, t, use, n) {
  const fx = v.fx, d = f.fc, m = f.mt, mv = f.st === 'atk' ? f.mv : '', L = TV[mv]; let q;
  if (L || mv === 'nair') { const D = mv === 'nair' ? [0, 1] : L, hb = HB[mv], t0 = hb[0], t1 = hb[1]; D.forEach((c, i) => { const grow = ez((m - 1) / (t0 * .55)), ret = 1 - ez((m - t1 - 5) / 12), len = Math.min(grow, ret); if (len <= .02 || !(q = use('tn' + i, true))) return;
    if (mv === 'nair') { const a = -m * .42 + i * Math.PI, p = [[0, .1], [.5, .55], [1.1, .4], [1.55, -.1]].map(([r, e]) => [(cos(a) * r - sin(a) * e) * d, 1 + sin(a) * r + cos(a) * e, 0]); q.shape(p.map(e => [x + e[0], y + e[1], .1]), len, .17, t, .05, d); return; }
    const u = c.sw ? ez((m - t0 + 2) / (t1 - t0 + 2)) : ez((m - t0 + 4) / 5), sh = f.ch ? Math.min(1, f.ch / 40) * .06 : 0, P = c.w.map((a, k) => [a[0] + (c.s[k][0] - a[0]) * u + (R() - .5) * sh, a[1] + (c.s[k][1] - a[1]) * u + (R() - .5) * sh]); q.shape(N3(P, d, x, y, 1), len, c.r * (1 + (f.ch || 0) / 160), t, .1 * (1 - u * .6), d);
    if (u > .1 && u < .95) { const e = P[3]; for (let k = n(130); k--;) fx.add({ t: TY.fox, x: x + e[0] * d + (R() - .5) * .3, y: y + e[1] + (R() - .5) * .3, z: .2, l: .3, s: .3, s1: .05, c: '#ffb0dc', c1: '#7a1ae0' }); } }); }
  if ((q = use('zen', mv === 'spD' && m > 5 && m < 208))) { const s = ez((m - 5) / 12) * (m > 200 ? ez((210 - m) / 9) : 1); q.position.set(x, y + .1, .1); q.scale.setScalar(Math.max(.01, s)); q.c.rotation.z = -t * .8; if (m > 13 && m < 200) { for (let k = n(26); k--;) { const a = R() * TAU; fx.add({ t: TY.glow, x: x + cos(a) * .95, y: y + .1 + sin(a) * .25, z: sin(a) * .6, vy: 1.9 + R(), l: .8, s: .16, s1: .03, c: '#b8ff9a', c1: '#ffe07a' }); } if (n(3)) fx.add({ t: TY.ring, x, y: y + .15, z: .3, vy: 1.6, l: .7, s: .9, s1: .3, st: 0, c: '#c9ffb0', al: .55 }); } }
  // 吸収した力が、まわりをただよう
  if (f.ab > 0 && f.st !== 'respawn') { const full = f.ab >= 100, c = Math.ceil(f.ab / 20); for (let i = 0; i < c; i++) { const a = t * (full ? 4.5 : 2.4) + i * TAU / c; fx.add({ t: TY.glow, x: x + cos(a) * .95, y: y + 1 + sin(a * 1.3 + i) * .35, z: sin(a) * .7, l: .05, s: full ? .3 : .2, s1: .16, c: full ? '#ff5a2a' : '#c04aff' }); fx.add({ t: TY.glow, x: x + cos(a) * .95, y: y + 1 + sin(a * 1.3 + i) * .35, z: sin(a) * .7 + .05, l: .04, s: .08, c: '#ffffff' }); } if (full) for (let k = n(34); k--;) fx.add({ t: TY.flame, x: x + (R() - .5) * 1.1, y: y + R() * .8, z: -.3, vy: 3 + R() * 2, l: .5, s: .36, s1: .05, c: '#ff9a4a', c1: '#c0104a' }); }
}
const HB = { nair: [8, 24], ftilt: [8, 12], fsmash: [19, 24], usmash: [14, 21], dsmash: [14, 19], fair: [12, 17], bair: [9, 14], dair: [16, 22] };
export function kronosSpecial(f, x, y, fx, n) {
  const m = f.mt, k = f.mv, d = f.fc; if (k === 'spN' && m < 14) for (let i = n(40 + (f.ch || 0)); i--;) { const a = R() * TAU, r = .5 + R() * .5; fx.add({ t: TY.fox, x: x + d * .8 + cos(a) * r, y: y + 1.05 + sin(a) * r, z: .4, vx: -cos(a) * 3, vy: -sin(a) * 3, l: .28, s: .26, s1: .04, c: '#ffb0dc', c1: '#7a1ae0' }); }
  if (k === 'meteo' && m < 60) for (let i = n(90); i--;) { const a = R() * TAU; fx.add({ t: TY.spark, x: x + cos(a) * .5, y: y + 1 + R(), z: .2, vx: cos(a) * 3, vy: 8 + R() * 8, l: .6, s: .2, s1: .02, st: 1.2, c: '#ffe07a', c1: '#ff2f4a' }); }
  if (k === 'tthrow' && m > 5 && !f.gnd) for (let i = n(70); i--;) fx.add({ t: TY.fox, x: x + (R() - .5) * .9, y: y + .4 + R() * .8, z: -.2, vy: -f.vy * 14, l: .35, s: .36, s1: .05, c: '#ffb0dc', c1: '#7a1ae0' });
}
// ── 弾として飛ぶもの ──
export function kronosShot(v, S, p, x, y, t, dt, get, n) {
  const fx = v.fx; let m; if (p.k === 'shoku') { m = get(p.id, 'shoku', MK2.shoku); m.visible = p.t >= 0; if (p.t < 0) return true; const cx = cos(p.v * Math.PI / 180), cy = sin(p.v * Math.PI / 180), len = tentLen(p.t); let s0 = -TENT.back; if (cy > .5) { const [c0, w0] = v.st ? floorOf({ S, cfg: v.cfg }, x) : [0, v.W0]; if (y + cy * s0 < .06 && y > -.5 && Math.abs(x - c0) < w0) s0 = (.06 - y) / cy; } const e0 = -TENT.back + len, g = ez(p.t / 9) * (p.t > 36 ? ez((p.life - p.t) / 8) : 1), rx = x + cx * s0, ry = y + cy * s0;
    m.pt.position.set(rx, ry, .3); m.pt.rotation.z = Math.atan2(cy, cx) + Math.PI / 2; m.pt.scale.set(Math.max(.01, 1.75 * g * (1 + sin(t * 20) * .03)), Math.max(.01, .72 * g), 1); if (p.t < 24) for (let i = n(26); i--;) fx.add({ t: TY.fox, x: rx + (R() - .5) * 1.1 * Math.abs(cy), y: ry + (R() - .5) * 1.1 * Math.abs(cx), z: .4, vx: cx * 2.4, vy: cy * 2.4, l: .4, s: .3, s1: .05, c: '#ffb0dc', c1: '#7a1ae0' });
    const L = e0 - s0; m.tn.visible = L > .1; if (m.tn.visible) { const q = u => [rx + cx * L * u, ry + cy * L * u], w = .55 * sin(p.id * 2.1 + 1) + .2 * sin(t * 9), a = q(.33), b = q(.7), c = q(1); m.tn.shape([[rx, ry, .32], [a[0] - cy * w, a[1] + cx * w, .34], [b[0] + cy * w, b[1] - cx * w, .36], [c[0], c[1], .36]], 1, .26, t, .06, p.fc); } return true; }
  if (p.k === 'yagura') { m = get(p.id, 'yagura', MK2.yagura); const f = S.F[p.s], up = p.t < 24 && f && f.mv === 'spU' ? Math.max(.2, f.y - p.y + .25) : 0; m.h = up || (m.h || 1) * Math.pow(.84, dt * 60); m.tx = up ? f.x : m.tx ?? x; const g = Math.min(1, p.t / 5) * ez((p.life - p.t) / 10); m.pt.position.set(p.x, p.y + .05, .3); m.pt.scale.set(Math.max(.01, 2 * g), Math.max(.01, .7 * g), 1); m.L.forEach((q, i) => { const a = i * TAU / 3 + p.t * .12, e = cos(a) * .42, z = sin(a) * .42, h = m.h; q.visible = h > .15; if (q.visible) q.shape([[p.x + e, p.y, z], [p.x - e * 1.6, p.y + h * .33, -z], [m.tx + e * 1.6, p.y + h * .7, z], [m.tx - e * .5, p.y + h, -z * .5]], 1, .2, t, .06); }); return true; }
  if (p.k === 'meteo') { m = get(p.id, 'meteo', MK2.meteo); const r = p.r * (p.g ? 1.05 : .92); m.r.position.set(x, y, 0); m.r.rotation.set(t * 3, t * 2.2, p.id); m.r.scale.setScalar(r); const tl = p.y > 0 && p.vy < 0 ? p.y / -p.vy : 0, gx = p.x + p.vx * tl, on = p.g && tl > 2; m.mk.visible = !!on; if (on) { m.mk.position.set(gx, .07, .5); m.mk.rotation.set(-1.15, 0, t * 3); const s = 5.2 * (1 + sin(t * 18) * .05); m.mk.scale.set(s, s, 1); }
    fx.add({ t: TY.glow, x, y, z: -.2, l: .05, s: r * 2.3, s1: r * 2, c: '#ff5a1a' }); for (let i = n(p.g ? 170 : 60); i--;) { const a = R() * TAU; fx.add({ t: TY.flame, x: x + cos(a) * r * .8, y: y + sin(a) * r * .8, z: -.1, vx: -p.vx * 20, vy: -p.vy * 30 + R() * 3, l: .45, s: r * .75, s1: .06, c: '#ffd23a', c1: '#ff1a28' }); } for (let i = n(p.g ? 40 : 14); i--;) fx.add({ t: TY.puff, x: x + (R() - .5) * r, y: y + r, z: -.4, vy: 2, l: .9, s: r * .5, s1: r, add: false, al: .55, c: '#5a2a5a' }); return true; }
  return false;
}
// 止まった時計：画面の奥に大きく出る
export function timeStop(v, S, dt, ENV) {
  if (S.ts > 0) { v.dimT = .56; ENV.uDimC.value.set('#3a1f86'); if (!v.tcl) { v.tcl = MK2.tclock(); v.tcl.renderOrder = 4; v.scene.add(v.tcl); v.tcl.traverse(q => { const u = q.material && q.material.uniforms; if (u && u.uDim) u.uDim = { value: 0 }; }); } const c = v.tcl, C = v.c, k = S.ts / 200; c.visible = true; c.position.set(C.x, C.y + .3, -2.2); c.scale.setScalar(C.w * .56 * (1 + Math.max(0, S.ts - 188) * .06)); c.h.rotation.z = -.9 + (1 - k) * .3; c.m.rotation.z = Math.floor((1 - k) * 12) * -TAU / 12; c.f.rotation.z = 0; c.f.material.uniforms.uA.value = S.ts < 30 ? (S.ts % 10 < 5 ? .25 : .6) : .5; v.tsOn = 1; }
  else if (v.tsOn) { v.tsOn = 0; v.dimT = 0; if (v.tcl) v.tcl.visible = false; }
}
// ── 出来事 → 演出 ──
export function kronosEvent(v, e, S, w, tr) {
  const fx = v.fx, D = { c: '#ffb0dc', c1: '#7a1ae0' }; switch (e.t) {
    case 'summonk': fx.boom(e.x, e.y, .9, '#7a1ae0', '#ff8ad0', false); if (e.n > 1) { w('冥界の門！', e.x, e.y + 1.9, 1.15, '#b03aff', .7); tr(.3); } return true;
    case 'shokuo': fx.burst(e.x - cos(e.a * Math.PI / 180) * TENT.back * .8, e.y - sin(e.a * Math.PI / 180) * TENT.back * .8, 12, { t: TY.fox, dir: e.a * Math.PI / 180, arc: 1.3, v0: 2, v1: 8, l: .45, s: .34, s1: .05, d: .92, z: .4, ...D }); return true;
    case 'warp': if (e.k !== 0) { fx.burst(e.x, e.y + 1, 18, { t: TY.fox, v0: 1, v1: 6, l: .5, s: .42, s1: .06, d: .9, ...D }); fx.add({ key: 1, t: TY.spark, x: e.x, y: e.y + 1, z: .4, vy: .01, r: Math.PI / 2, s: 2.6, s1: 3.4, l: .22, c: '#ff7ac8' }); fx.add({ t: TY.ring, x: e.x, y: e.y + 1, z: .5, s: e.k === 1 ? 1.5 : .2, s1: e.k === 1 ? .1 : 1.7, l: .3, c: '#ffd98a' }); } else fx.add({ t: TY.ring, x: e.x, y: e.y + 1, z: .5, s: 1.8, s1: .5, l: .2, c: '#b04aff' }); return true;
    case 'slamk': fx.boom(e.x, e.y + .4, 1.9, '#7a1ae0', '#ff8ad0'); for (const d of [-1, 1]) fx.dust(e.x, e.y, d, 12, .46); fx.add({ key: 1, t: TY.ring, x: e.x, y: e.y + .2, z: .5, s: .4, s1: 3.6, l: .35, c: '#ffd98a' }); w('叩きつけ！！', e.x, e.y + 2.4, 1.3, '#d02aff', .7); tr(.8); return true;
    case 'yagurak': fx.burst(e.x, e.y + .2, 14, { t: TY.fox, dir: Math.PI / 2, arc: 1.6, v0: 2, v1: 8, l: .5, s: .36, s1: .05, d: .93, ...D }); return true;
    case 'zen': w('瞑想…', e.x, e.y + 1.9, .85, '#6ac83a', .9); return true;
    case 'absorb': for (let i = 0; i < 10; i++) { const a = R() * TAU, r = 1.3; fx.add({ t: TY.glow, x: e.x + cos(a) * r, y: e.y + sin(a) * r, z: .7, vx: -cos(a) * 5, vy: -sin(a) * 5, l: .26, s: .2, s1: .04, c: '#ff8ad0', c1: '#7a1ae0' }); } fx.add({ t: TY.ring, x: e.x, y: e.y, z: .8, s: 1.3, s1: .1, l: .22, c: '#c04aff' }); if (e.n < 100) w('吸収！', e.x, e.y + 1.3, .7, '#b03aff', .4); return true;
    case 'absfull': fx.boom(e.x, e.y, 1.7, '#ff2f6e', '#ffd23a', false); for (let i = 0; i < 3; i++) fx.add({ key: 1, t: TY.ring, x: e.x, y: e.y, z: .5, s: 3 + i, s1: .3, l: .4, dl: i * .06, c: '#ff7a3a' }); w('吸収 満タン！', e.x, e.y + 2.1, 1.15, '#ff3a5a', 1); tr(.4); return true;
    case 'meteor': v.dimT = .7; ENVD(v, '#5a0a20'); setTimeout(() => { v.dimT = 0; }, 900); fx.boom(e.x, e.y, 2, '#ff2f4a', '#ffd23a', false); w('メテオ！！', e.x, e.y + 2.5, 1.9, '#ff3a2a', 1.1); tr(.6); return true;
    case 'tstop': for (let i = 0; i < 4; i++) fx.add({ key: 1, t: TY.ring, x: e.x, y: e.y, z: .5, s: .4, s1: 12 + i * 3, l: .6, dl: i * .06, c: i % 2 ? '#ffd98a' : '#c04aff' }); w('時よ、止まれ！', e.x, e.y + 2.6, 1.6, '#c98aff', 1.2); tr(.7); return true;
    case 'tgo': { const o = v.F[e.s]; if (o) { for (let i = 0; i < 2; i++) fx.add({ key: 1, t: TY.ring, x: o.px, y: o.py + 1, z: .5, s: 14, s1: .5, l: .4, dl: i * .07, c: '#ffd98a' }); w('時は、動きだす', o.px, o.py + 3, 1.1, '#ffb01f', .9); } tr(.5); return true; }
  } return false;
}
const ENVD = (v, c) => v.dimColor(c);
