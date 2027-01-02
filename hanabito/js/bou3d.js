// らくがき（えんぴつ・はしご・絵・筆の線）と、勇者の一撃の見た目（計算側の状態を見て描くだけ）
import * as T from '../lib/three.custom.js';
import { PB, canvasTex, plane } from './scene.js';
import { TY } from './fx.js';
const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, R = Math.random, cl = (v, a, b) => v < a ? a : v > b ? b : v, PEN = '#3657c8', INK = '#1a1826', RED = '#e8213a';
const tx = {}, tex = (k, w, h, f) => tx[k] || (tx[k] = canvasTex(w, h, f));
const wob = (g, pts, w, close, fill) => { g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + sin(i * 2.7) * 2, y + cos(i * 3.1) * 2)); if (close) g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } g.stroke(); };
const ringP = (x, y, a, b, n = 26) => Array.from({ length: n }, (_, i) => [x + cos(i / n * TAU) * a, y + sin(i / n * TAU) * b]);
const DOOD = [
  g => { g.strokeStyle = PEN; wob(g, [[40, 190], [26, 130], [56, 66], [112, 34], [170, 44], [222, 96], [232, 160], [206, 214], [128, 230], [66, 222]], 11, 1, '#e4e6ee'); g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(150 + i * 14, 214 - i * 3); g.lineTo(178 + i * 8, 168 - i * 10); g.stroke(); } wob(g, [[74, 104], [108, 118]], 10); wob(g, [[182, 104], [148, 118]], 10); g.fillStyle = PEN; for (const x of [98, 158]) { g.beginPath(); g.arc(x, 134, 9, 0, TAU); g.fill(); } wob(g, [[96, 180], [128, 164], [160, 180]], 9); },
  g => { g.strokeStyle = PEN; wob(g, [[24, 96], [56, 190], [200, 190], [232, 96]], 11, 1, '#ffe08a'); wob(g, ringP(128, 96, 105, 28), 11, 1, '#fff6d8'); wob(g, [[44, 138], [212, 138]], 7); g.strokeStyle = '#ffffff'; wob(g, [[70, 112], [86, 172]], 9); },
  g => { g.strokeStyle = '#3a9a4a'; wob(g, [[128, 150], [122, 190], [130, 246]], 11); wob(g, [[126, 214], [84, 188], [70, 212], [126, 220]], 8, 1, '#a8e89a'); g.strokeStyle = '#e0487a'; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; wob(g, ringP(128 + cos(a) * 54, 90 + sin(a) * 54, 30, 30, 14), 8, 1, '#ffc2d8'); } g.strokeStyle = PEN; wob(g, ringP(128, 90, 36, 36), 8, 1, '#ffe57a'); g.fillStyle = PEN; for (const x of [116, 140]) { g.beginPath(); g.arc(x, 84, 5, 0, TAU); g.fill(); } wob(g, [[112, 98], [128, 108], [144, 98]], 6); },
  g => { g.strokeStyle = PEN; for (const x of [88, 152, 178]) wob(g, [[x, 190], [x + 2, 238], [x + 26, 238], [x + 26, 190]], 9, 1, '#b9c6ee'); wob(g, ringP(142, 148, 84, 62), 11, 1, '#cfd8f6'); wob(g, [[222, 130], [240, 150], [236, 172]], 8); wob(g, ringP(78, 104, 50, 46), 11, 1, '#cfd8f6'); wob(g, [[46, 122], [26, 156], [30, 196], [50, 208], [56, 190], [46, 176], [64, 146]], 10, 1, '#cfd8f6'); wob(g, ringP(122, 96, 30, 40), 10, 1, '#ffc2d8'); g.fillStyle = PEN; g.beginPath(); g.arc(66, 96, 8, 0, TAU); g.fill(); wob(g, [[62, 142], [74, 148], [84, 142]], 7); },
];
const fudeTex = () => tex('fude', 256, 256, g => { // 筆のひとふり：三日月の線と、かすれ
  g.translate(20, 128); for (const [c, r, w] of [[RED, 150, 30], [INK, 138, 52]]) { g.strokeStyle = c; g.lineCap = 'round'; for (let i = 0; i < 26; i++) { const u = i / 25, q = sin(i * 7.7) * .5 + .5; g.globalAlpha = .8 + .2 * q; g.lineWidth = w / 26 * 2.3; g.beginPath(); g.arc(0, 0, r + (u - .5) * w, -1.02 + q * .16 + u * .08, 1.02 - (1 - q) * .3 - u * .06); g.stroke(); } } g.globalAlpha = 1; g.fillStyle = INK; for (let i = 0; i < 14; i++) { const a = -1.2 + i * .17, r = 176 + sin(i * 5.1) * 22; g.beginPath(); g.arc(cos(a) * r, sin(a) * r, 2.5 + (i % 4) * 1.6, 0, TAU); g.fill(); } });
const yushaTex = () => tex('yusha', 256, 512, g => { // 光の刃
  const cres = (o, a, c) => { const q = g.createLinearGradient(0, 0, 256, 0); q.addColorStop(0, c + '00'); q.addColorStop(.42, c + a); q.addColorStop(1, c + 'ff'); g.fillStyle = q; g.beginPath(); g.moveTo(24, 8 + o * .3); g.quadraticCurveTo(330 - o * 1.6, 256, 24, 504 - o * .3); g.quadraticCurveTo(150 + o * .5, 256, 24, 8 + o * .3); g.fill(); }; cres(0, '88', '#ffb02a'); cres(18, 'aa', '#ffe27a'); cres(44, 'ee', '#ffffff'); g.strokeStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) { g.lineWidth = 2 + i % 3; g.beginPath(); g.moveTo(16 + i * 5, 120 + i * 33); g.lineTo(110 + (4 - Math.abs(i - 4)) * 14, 120 + i * 33); g.stroke(); } });
const MKB = {
  empitsu: () => { const b = new PB(), z = { rz: -90 }; b.cyl(.075, .075, .46, '#ffc93a', 0, 0, 0, { n: 6, ...z }); b.cone(.075, .17, '#ffe6c0', .31, 0, 0, { n: 6, ...z }); b.cone(.03, .07, INK, .37, 0, 0, { n: 6, ...z }); b.cyl(.078, .078, .06, '#cfd6e6', -.25, 0, 0, { n: 8, ...z }); b.cyl(.078, .07, .09, '#ff8aa0', -.32, 0, 0, { n: 8, ...z }); const g = new T.Group(); g.add(b.build(.02)); g.scale.setScalar(1.35); return g; },
  hashigo: c => { const g = new T.Group(); g.L = []; for (let i = 0; i < 13; i++) { const b = new PB(), s = sin(i * 2.3) * .025; b.box(.075, .5, .06, c, -.3 + s, .24, 0, { rz: s * 60 }); b.box(.075, .5, .06, c, .3 + s, .24, 0, { rz: -s * 50 }); b.box(.62, .07, .06, c, s, .26, .01, { rz: s * 160 }); const m = b.build(.014); m.position.y = i * .48; g.L.push(m); g.add(m); } return g; },
  raku: i => { const g = new T.Group(); g.p = plane(tex('d' + i, 256, 256, DOOD[i]), 1, 1, 0, 0, 0, { order: 9 }); g.add(g.p); return g; },
  fude: () => { const g = new T.Group(); g.p = plane(fudeTex(), 2.3, 2.3, -.35, 0, 0, { order: 9 }); g.add(g.p); return g; },
  yusha: () => { const g = new T.Group(); g.p = plane(yushaTex(), 1, 1, 0, 0, 0, { order: 11 }); g.q = plane(yushaTex(), 1, 1, 0, 0, -.1, { order: 10 }); g.add(g.p, g.q); return g; },
};
const splash = (fx, x, y, n, v = 6, c = INK) => fx.burst(x, y, n, { t: TY.puff, v0: v * .2, v1: v, l: .5, s: .26, s1: .05, d: .9, g: -5, add: false, c, z: .5 });
// 飛ぶもの
export function bouShot(v, S, p, x, y, t, dt, get, n) {
  const fx = v.fx; let m; switch (p.k) {
    case 'empitsu': m = get(p.id, p.k, MKB.empitsu); m.position.set(x, y, .1); m.rotation.z = Math.atan2(p.vy, p.vx); if (n(16)) fx.add({ t: TY.puff, x, y, z: -.1, l: .3, s: .1, s1: .02, add: false, c: PEN, al: .7 }); return true;
    case 'hashigo': { m = get(p.id, p.k, () => MKB.hashigo(p.el === 'sumi' ? INK : PEN)); const f = S.F[p.s], up = f && f.mv === 'spU' && p.t < 26; if (up) m.h = Math.max(.4, f.y - p.y + .5); const out = p.t > 32 ? (p.t - 32) / 12 : 0; m.position.set(p.x, p.y, -.35); m.L.forEach((q, i) => { q.visible = i * .48 < (m.h || .4) && i >= out * 13; }); return true; }
    case 'raku': { m = get(p.id, p.k + p.g, () => MKB.raku(p.g)); const s = [2.5, 2, 1.7, 3.7][p.g], i = Math.min(1, p.t / 7); m.position.set(x + (p.g === 2 ? sin(t * 4) * .25 : 0), y + (p.g === 2 ? .2 : 0), .15); m.scale.setScalar(s * i); m.rotation.z = p.g === 2 ? sin(t * 4) * .25 : sin(p.t * .35) * .1; return true; }
    case 'fude': { m = get(p.id, p.k, MKB.fude); const s = Math.min(1, .5 + p.t * .12); m.position.set(x, y, .3); m.scale.set(p.fc * s, s, 1); m.p.material.uniforms.uA.value = cl((p.life - p.t) / 7, 0, 1); for (let i = n(40); i--;) fx.add({ t: TY.puff, x: x - p.fc * R() * .5, y: y + (R() - .5) * 1.5, z: .1, vx: -p.vx * 6, l: .35, s: .2, s1: .03, add: false, c: R() < .3 ? RED : INK }); return true; }
    case 'yusha': { m = get(p.id, p.k, MKB.yusha); const b = p.g ? .72 : 1, s = Math.min(1, .3 + p.t * .16), h = 13 * b * s, w = 4.6 * b * (1 + sin(t * 60) * .04); m.position.set(x - p.fc * w * .32, y + h * .1, .6); m.scale.set(p.fc, 1, 1); m.p.scale.set(w, h, 1); m.q.scale.set(w * 1.7, h * 1.12, 1); m.q.material.uniforms.uA.value = .4; for (let i = n(p.g ? 90 : 200); i--;) { const q = (R() - .5) * h; fx.add({ t: R() < .3 ? TY.star : TY.spark, x: x - p.fc * (R() * 1.6 + q * q / h * .5), y: y + h * .1 + q, z: .5, vx: -p.vx * (10 + R() * 14), vy: (R() - .5) * 3, l: .35 + R() * .3, s: .24, s1: .03, st: 1.4, vr: 5, c: '#ffffff', c1: R() < .5 ? '#ffc83d' : '#5cf0c0' }); } fx.add({ t: TY.glow, x, y, z: .4, l: .05, s: 4 * b, s1: 3.6, c: '#ffc23a', al: .7 }); return true; }
  } return false;
}
// 体のまわり
export function bouBody(v, S, f, o, x, y, n) {
  const fx = v.fx, m = f.mt, mv = f.st === 'atk' ? f.mv : '', g = o.rig.g; if (mv === 'spD' && m > 2 && m < (f.fm > 0 ? 31 : 22)) { g.rotation.y = f.fc * Math.PI / 2; g.scale.z = .12 + .06 * sin(m * 1.1); }
  if (o.key !== 'bou2') return; if (n(13)) fx.add({ t: TY.puff, x: x + (R() - .5) * .9, y: y + R() * 1.3, z: -.3, vy: 1.6 + R(), l: .6, s: .24, s1: .03, add: false, c: INK, al: .75 }); if (n(9)) fx.add({ t: TY.glow, x: x + (R() - .5) * 1.1, y: y + R() * 1.4, z: -.2, vy: 2.2, l: .5, s: .16, s1: .02, c: '#ff3a4a', c1: '#ffc23a' });
  if (mv === 'spN' && m > 4 && m < 37) for (let i = n(60); i--;) { const a = m * .5 + R() * 1.4, r = 1.1 + R() * .8; fx.add({ t: TY.puff, x: x + cos(a) * r * f.fc, y: y + 1 + sin(a) * r, z: .4, vx: -sin(a) * 4 * f.fc, vy: cos(a) * 4, l: .3, s: .2, s1: .03, add: false, c: R() < .25 ? RED : INK }); }
}
export const bouHide = (f, o) => o.key === 'bou2' && f.st === 'atk' && f.mv === 'spS' && f.mt >= 5 && f.mt < 12;
// 目をさます場面：途中で姿が変わる
export const bouHold = (S, f) => f.mv === 'wake' && S.frzBy === f.s && S.frz > 36;
export function bouWake(v, o, x, y) { const fx = v.fx; for (let i = 0; i < 4; i++) fx.add({ key: 1, t: TY.ring, x, y: y + .9, z: .4, s: .3, s1: 4 + i * 2, l: .5, dl: i * .05, c: i % 2 ? '#ffc23a' : '#ff3a4a' }); splash(fx, x, y + .9, 46, 15); splash(fx, x, y + .9, 18, 11, RED); fx.boom(x, y + .9, 2.2, '#ff3a4a', '#ffd34a', false); v.shake = Math.max(v.shake, .8); v.words.show('待たせたな、クロノス', x, y + 2.7, 1.25, '#ff3a4a', 1.1); }
// ── 出来事 → 演出 ──
export function bouEvent(v, e, S, w, tr) {
  const fx = v.fx, o = v.F[e.s]; switch (e.t) {
    case 'koke': w('ずてっ', e.x, e.y + 1.4, .85, '#5a78d8', .6); for (const d of [-1, 1]) fx.dust(e.x, e.y, d, 6, .3); return true;
    case 'kaku': fx.burst(e.x, e.y + .3, 10, { t: TY.puff, dir: Math.PI / 2, arc: 1.4, v0: 1, v1: 5, l: .4, s: .16, s1: .04, add: false, c: o && o.key === 'bou2' ? INK : PEN }); w('カキカキ…', e.x, e.y + 1.9, .7, '#5a78d8', .5); return true;
    case 'pera': w('ぺらり', e.x, e.y + 2, .8, o && o.key === 'bou2' ? '#ff3a4a' : '#5a78d8', .5); return true;
    case 'raku': fx.add({ t: TY.ring, x: e.x, y: e.y + 7.4, z: .5, s: 1.6, s1: .2, l: .3, c: '#8fb0ff' }); w(['岩！！', 'たらい！', 'お花…', 'ゾウさん！？'][e.g], e.x, e.y + 4.4, 1.2, ['#5a78d8', '#e0a020', '#ff6a9a', '#5a78d8'][e.g], 1); return true;
    case 'hana': fx.burst(e.x, e.y + .5, 16, { t: TY.petal, dir: Math.PI / 2, arc: 2.2, v0: 1, v1: 5, l: .9, s: .2, s1: .1, d: .94, g: -3, vr: 5, add: false, c: '#ffb0cc', c1: '#ff6a9a' }); w('ほっこり', e.x, e.y + 1.8, .8, '#ff6a9a', .7); return true;
    case 'fude': splash(fx, e.x, e.y, 10, 7); return true;
    case 'sen': splash(fx, e.x, e.y + .8, 14, 5); for (let i = 0; i < 3; i++) fx.add({ key: 1, t: TY.spark, x: e.x, y: e.y + .9, z: .6, vy: .01, r: Math.PI / 2, s: 2.2 + i * .5, s1: 3.4, l: .16 + i * .05, c: '#ff3a4a' }); if (e.k === 1) w('うらまわり', e.x, e.y + 2.2, .85, '#ff3a4a', .5); if (e.k === 2) w('ぺらり返し！', e.x, e.y + 2.3, 1.05, '#ff3a4a', .6); return true;
    case 'saki': fx.boom(e.x, e.y + 1, 1.5, '#ff3a4a', '#ffd34a', false); w('お見通しだ！', e.x, e.y + 2.8, 1.35, '#ff3a4a', .9); tr(.5); return true;
    case 'hazu': fx.boom(e.x, e.y + .4, 1.3, '#ff3a4a', '#ffd34a', false); splash(fx, e.x, e.y, 18, 8); w('はしごはずし！', e.x, e.y + 2.2, 1.2, '#ff3a4a', .8); tr(.5); return true;
    case 'alarm': for (let i = 0; i < 4; i++) fx.add({ key: 1, t: TY.ring, x: e.x, y: e.y + 1.3, z: .6, s: .3, s1: 2.6 + i * .5, l: .35, dl: i * .09, c: i % 2 ? '#ffd34a' : '#ffffff' }); w('ジリリリリ！！', e.x, e.y + 2.6, 1.3, '#ffb01f', 1); tr(.4); return true;
    case 'kaki': splash(fx, e.x, e.y, 20, 9); fx.add({ key: 1, t: TY.ring, x: e.x, y: e.y, z: .6, s: 2.2, s1: .3, l: .25, c: '#ff3a4a' }); w('書きかえ！', e.x, e.y + 1.2, 1.1, '#ff3a4a', .7); return true;
    case 'drain': splash(fx, e.x, e.y, 7, 5); return true;
    case 'denchi': for (let i = 0; i < 4; i++) fx.add({ key: 1, t: TY.ring, x: e.x, y: e.y, z: .5, s: .4, s1: 12 + i * 3, l: .6, dl: i * .06, c: i % 2 ? '#ffd34a' : '#ff3a4a' }); splash(fx, e.x, e.y, 30, 14); w('電池、ぬいといた。', e.x, e.y + 2.6, 1.4, '#ff3a4a', 1.3); tr(.7); return true;
    case 'wake': v.dimT = .82; v.dimColor('#12060c'); setTimeout(() => { v.dimT = 0; }, e.n ? 1300 : 260); if (e.n) w('…………！', e.x, e.y + 2.3, 1.1, '#9fb4ff', .6); else splash(fx, e.x, e.y + .9, 20, 8); return true;
    case 'ichiok': fx.boom(e.x, e.y + .9, 1.5, '#ffc83d', '#5cf0c0', false); w('まだ…終われない！', e.x, e.y + 2.7, 1.1, '#ffb01f', 1.1); return true;
    case 'ichi': v.dimT = .82; v.dimColor('#14305a'); setTimeout(() => { v.dimT = 0; }, 1500); fx.burst(e.x, e.y + .9, 46, { key: 1, t: TY.spark, v0: 6, v1: 20, l: .9, s: .26, s1: .03, st: 1.2, d: .93, c: '#ffffff', c1: '#ffc83d' }); return true;
    case 'yusha': fx.boom(e.x, e.y, 2.8, '#ffc23a', '#ffffff', false); for (let i = 0; i < 3; i++) fx.add({ key: 1, t: TY.ring, x: e.x, y: e.y, z: .5, s: .5, s1: 6 + i * 3, l: .45, dl: i * .05, c: ['#ffffff', '#ffe27a', '#5cf0c0'][i] }); w('ひっさつ！', e.x - (e.fc || 1), e.y + 2.8, 1.5, '#ffb01f', .8); tr(1); return true;
  } return false;
}
