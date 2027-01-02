// トランプ男爵の見た目：手札・飛ぶカード・カードの家・革命のシャッフル。計算側の状態を見て描くだけ
import * as T from '../lib/three.custom.js';
import { PB, canvasTex, flatMat, FONT } from './scene.js';
import { TY } from './fx.js';
const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, R = Math.random, cl = (v, a, b) => v < a ? a : v > b ? b : v, ez = t => { t = cl(t, 0, 1); return t * t * (3 - 2 * t); };
const RED = '#d61f3c', INK = '#241640', GOLD = '#ffc83a', SUIT = [INK, RED, INK, RED], RANK = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'], CW = 104, CH = 150, H = 1.44;
// ♠♥♣♦ を s の大きさで描く
function pip(g, k, x, y, s, c = SUIT[k]) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.fillStyle = c; g.beginPath();
  if (k === 1 || k === 0) { const u = k ? 1 : -1; g.moveTo(0, 46 * u); g.bezierCurveTo(-20 * 1, 22 * u, -50, 4 * u, -48, -18 * u); g.bezierCurveTo(-46, -46 * u, -10, -48 * u, 0, -20 * u); g.bezierCurveTo(10, -48 * u, 46, -46 * u, 48, -18 * u); g.bezierCurveTo(50, 4 * u, 20, 22 * u, 0, 46 * u); g.fill(); if (!k) { g.beginPath(); g.moveTo(-5, 10); g.quadraticCurveTo(-4, 40, -22, 50); g.lineTo(22, 50); g.quadraticCurveTo(4, 40, 5, 10); g.fill(); } }
  else if (k === 3) { g.moveTo(0, -50); g.quadraticCurveTo(14, -18, 38, 0); g.quadraticCurveTo(14, 18, 0, 50); g.quadraticCurveTo(-14, 18, -38, 0); g.quadraticCurveTo(-14, -18, 0, -50); g.fill(); }
  else { for (const [a, b] of [[0, -24], [-24, 8], [24, 8]]) { g.beginPath(); g.arc(a, b, 23, 0, TAU); g.fill(); } g.beginPath(); g.moveTo(-5, -6); g.quadraticCurveTo(-4, 38, -20, 50); g.lineTo(20, 50); g.quadraticCurveTo(4, 38, 5, -6); g.fill(); } g.restore();
}
const box = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
// 52枚＋うら面＋ジョーカーを、1枚の絵にまとめる（列＝数、行＝マーク）
let sheet = null, mat = null; const geos = {};
function paint(g) {
  g.textAlign = 'center'; g.textBaseline = 'middle'; for (let c = 0; c < 14; c++) for (let s = 0; s < 4; s++) {
    g.save(); g.translate(c * CW, s * CH); box(g, 5, 5, CW - 10, CH - 10, 13); g.fillStyle = '#fffdf6'; g.fill(); g.save(); g.clip();
    if (c < 13) { const t = RANK[c]; if (c === 12) pip(g, s, 54, 88, 78); else { if (c > 8) { g.fillStyle = GOLD; g.beginPath(); g.moveTo(58, 40); g.lineTo(62, 20); g.lineTo(70, 32); g.lineTo(77, 14); g.lineTo(84, 32); g.lineTo(93, 20); g.lineTo(96, 40); g.closePath(); g.fill(); } pip(g, s, 58, 98, 64); } g.fillStyle = SUIT[s]; g.font = `${t.length > 1 ? 42 : 50}px ${FONT}`; g.fillText(t, t.length > 1 ? 36 : 31, 37); }
    else if (s === 1) { // ジョーカー
      g.fillStyle = '#2b1160'; g.fillRect(0, 0, CW, CH); g.fillStyle = '#fff3dc'; g.beginPath(); g.ellipse(52, 92, 27, 29, 0, 0, TAU); g.fill(); for (const [x, y, c2, d] of [[14, 52, RED, -1], [90, 52, '#1fc088', 1], [52, 26, GOLD, 0]]) { g.fillStyle = c2; g.beginPath(); g.moveTo(52 + (d || -1) * 26, 78); g.quadraticCurveTo(52 + d * 30, 40, x, y); g.quadraticCurveTo(52 + d * 8, 50, 52 - (d ? 0 : -26), d ? 66 : 78); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); }
      g.fillStyle = INK; for (const x of [42, 62]) { g.beginPath(); g.moveTo(x, 80); g.lineTo(x + 5, 89); g.lineTo(x, 98); g.lineTo(x - 5, 89); g.fill(); } g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.arc(52, 96, 16, .2, Math.PI - .2); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(52, 96, 5, 0, TAU); g.fill(); g.fillStyle = GOLD; g.font = `19px ${FONT}`; g.fillText('JOKER', 52, 133);
    } else { g.fillStyle = RED; g.fillRect(13, 13, CW - 26, CH - 26); g.strokeStyle = '#ffe9dc'; g.lineWidth = 4; for (let i = -6; i < 9; i++) { g.beginPath(); g.moveTo(13 + i * 18, 13); g.lineTo(13 + i * 18 + 124, 137); g.moveTo(13 + i * 18 + 124, 13); g.lineTo(13 + i * 18, 137); g.stroke(); } g.fillStyle = GOLD; g.beginPath(); g.arc(52, 75, 22, 0, TAU); g.fill(); pip(g, 1, 52, 77, 30); g.strokeStyle = '#fffdf6'; g.lineWidth = 10; g.strokeRect(8, 8, CW - 16, CH - 16); }
    g.restore(); box(g, 5, 5, CW - 10, CH - 10, 13); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.restore(); }
}
const tex = () => sheet || (sheet = canvasTex(CW * 14, CH * 4, paint)), geo = (c, s) => { const k = c * 4 + s; if (geos[k]) return geos[k]; const q = new T.PlaneGeometry(1, H), u = q.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, (c + u.getX(i)) / 14, 1 - (s + 1 - u.getY(i)) / 4); return geos[k] = q; };
const BACK = [13, 0], JOKER = [13, 1];
function card(f = BACK, b = BACK, order = 14) { if (!mat) { mat = flatMat({ map: { value: tex() } }); mat.side = T.FrontSide; } const g = new T.Group(); g.f = new T.Mesh(geo(...f), mat); g.b = new T.Mesh(geo(...b), mat); g.b.rotation.y = Math.PI; g.b.position.z = -.004; g.f.renderOrder = g.b.renderOrder = order; g.f.frustumCulled = g.b.frustumCulled = false; g.add(g.f, g.b); return g; }
// 役の番号と種から、見せる5枚を決める。[数, マーク, 役に入っているか]
function handOf(h, seed) {
  let q = seed * 7 + 13; const r = n => (q = (q * 16807 + 11) % 2147483647) % n, a = r(13), s = seed % 4, m = (i, k = 0) => (s + i * 3 + k) % 4, L = (o, f) => o.map((d, i) => [(a + d) % 13, m(i), f && f(i) ? 1 : 0]);
  switch (h) {
    case 1: return L([0, 0, 3, 6, 10], i => i < 2); case 2: return L([0, 0, 4, 4, 9], i => i < 4); case 3: return L([0, 0, 0, 5, 9], i => i < 3); case 4: { const b = r(9); return [0, 1, 2, 3, 4].map(i => [b + i, m(i, i > 2 ? 1 : 0), 1]); }
    case 5: { const b = r(3); return [0, 2, 3, 7, 10].map(d => [b + d, s, 1]); } case 6: return L([0, 0, 0, 5, 5], () => 1); case 7: return [0, 1, 2, 3].map(i => [a, i, 1]).concat([[(a + 6) % 13, s, 0]]); case 8: return [8, 9, 10, 11, 12].map(c => [c, s, 1]); default: return L([0, 2, 5, 7, 10]);
  }
}
const NAME = ['ブタ…', 'ワンペア', 'ツーペア！', 'スリーカード！', 'ストレート！', 'フラッシュ！！', 'フルハウス！！', 'フォーカード！！', 'ロイヤル！！！'], NC = ['#8f95bd', '#4a8aff', '#1fb088', '#9a4aff', '#ff8a1a', '#ff3a7a', '#e0281a', '#c02ae0', '#ffae00'];
const near = (v, x) => cl(x, v.c.x - v.c.w * .24, v.c.x + v.c.w * .24);
// ── 持ち物 ──
const fan = (n, o) => () => { const g = new T.Group(); g.c = Array.from({ length: n }, () => { const c = card(BACK, BACK, o); g.add(c); return c; }); return g; };
const MKB = {
  bte: fan(5, 21), bst: () => { const g = new T.Group(); g.c = [1, 2, 3].map(i => { const c = card([i, i % 4]); g.add(c); return c; }); return g; }, bsf: () => card([12, 1]), bsh: fan(18, 15), bmk: () => card(JOKER, BACK, 21),
  ie: () => { // トランプの家
    const g = new T.Group(), b = new PB(); b.box(1.6, 1.15, 1.2, '#fffaf0', 0, -.3, 0); b.box(1.8, .14, 1.4, GOLD, 0, -.86, 0); b.cone(1.5, 1.05, RED, 0, .8, 0, { n: 4, ry: 45, c2: '#ff6a7a' }); b.sph(.13, GOLD, 0, 1.36, 0, { n: 10, m2: 8 }); b.box(.26, .6, .26, '#6a1030', .55, .95, -.1); g.add(b.build(.045)); const d = card([11, 1]); d.scale.setScalar(.6); d.position.set(0, -.38, .64); g.add(d); for (const s of [-1, 1]) { const w = card([12, s < 0 ? 0 : 3]); w.scale.setScalar(.36); w.position.set(s * .54, -.22, .63); g.add(w); } return g;
  },
};
export const BMADE = ['bte', 'bst', 'bsf', 'bsh', 'bmk']; export const MK5 = MKB;
export function baronWarm() { tex(); }
const put = (c, [a, b]) => { const q = geo(a, b); if (c.f.geometry !== q) c.f.geometry = q; };
const scatter = (fx, x, y, n, o = {}) => fx.burst(x, y, n, { t: TY.trump, v0: 3, v1: 10, l: .7, s: .34, s1: .16, vr: 9, d: .93, g: -7, add: false, c: '#ffffff', ...o });
// ── 飛ぶカード ──
export function baronShot(v, S, p, x, y, t, dt, get, n) {
  const fx = v.fx, o = v.F[p.s]; let m; switch (p.k) {
    case 'card': {
      m = get(p.id, p.k, () => { const h = o && o.hand && o.hand[p.v]; return card(h && p.r < .6 ? [h[0], h[1]] : [12, p.g % 4]); }); const big = p.fl === 2, weak = p.fl === 1; m.position.set(x, y, .3); m.scale.setScalar(big ? .74 : .56);
      if (weak) m.rotation.set(sin(t * 7) * .9, sin(t * 5) * .8, sin(t * 4) * .5); else m.rotation.set(0, .5 * p.fc, -t * 22 * p.fc);
      if (!weak && n(big ? 60 : 34)) fx.add({ t: big ? TY.glow : TY.shock, x: x - p.vx, y: y + (R() - .5) * .3, z: .1, vx: -p.vx * 14, vy: -p.vy * 14, l: .24, s: big ? .55 : .36, s1: .05, st: big ? 0 : .5, add: big, c: p.hm ? '#c48aff' : big ? (p.g & 1 ? '#ff5a7a' : '#8a7aff') : '#ffffff', al: .8 }); if (p.hm && n(26)) fx.add({ t: TY.star, x, y, z: .2, l: .4, s: .2, s1: .03, vr: 5, c: '#ffffff', c1: '#9a4aff' }); return true;
    }
    case 'ie': { m = get(p.id, p.k, MKB.ie); const q = Math.min(1, .3 + p.t / 9); m.position.set(x, y, 0); m.rotation.set(.06, -.35 + sin(t * 9) * .05, sin(t * 11) * .05); m.scale.setScalar(1.06 * q); if (n(40)) fx.add({ t: TY.shock, x: x + (R() - .5) * 1.8, y: y + 1, z: .3, vy: 7, l: .25, s: .4, s1: .1, st: 1, r: Math.PI / 2, c: '#ffe9a8', al: .7 }); return true; }
    case 'suit': { m = get(p.id, p.k, () => card([12, p.g % 4])); const q = p.t < 0 ? .02 : Math.min(1, .25 + p.t * .25) * Math.min(1, (p.life - p.t) / 7), k = p.t >= 0 && p.t < 6 ? 1 + sin(p.t * .9) * .14 : 1; m.position.set(p.x, p.y + H * .86 * Math.max(.02, q), .1); m.scale.set(1.6 * (p.t < 0 ? .5 : 1), 1.72 * Math.max(.02, q) * k, 1); m.rotation.z = (p.g - 1.5) * -.05; if (p.t >= 0 && p.t < 14) for (let i = n(40); i--;) fx.add({ t: TY.glow, x: p.x + (R() - .5) * 1.4, y: p.y + R() * 2, z: .4, vy: 5 + R() * 5, l: .4, s: .3, s1: .04, c: p.g & 1 ? '#ff6a7a' : '#a08aff' }); return true; }
    case 'royal': { // 10・J・Q・K・A が、光の矢になって飛ぶ
      m = get(p.id, p.k, () => { const g = new T.Group(); g.b = new T.Mesh(new T.PlaneGeometry(1, 1), v.beam('#ffae00', '#fff6c8')); g.b.renderOrder = 12; g.b.frustumCulled = false; g.add(g.b); g.c = [8, 9, 10, 11, 12].map(c => { const q = card([c, o && o.hand ? o.hand[4][1] : 1], BACK, 15); g.add(q); return q; }); return g; }); const e = Math.min(1, p.t / 5) * Math.min(1, (p.life - p.t) / 8); m.position.set(x, y, .3);
      [[-1.25, .95], [-1.25, -.95], [-.55, .5], [-.55, -.5], [.35, 0]].forEach(([a, b], i) => { const c = m.c[i]; c.position.set(p.fc * a, b + sin(t * 12 + i) * .06, i * .03); c.scale.setScalar((i === 4 ? 1.35 : 1) * Math.max(.02, e)); c.rotation.set(0, p.fc * .35, p.fc * (-.2 - b * .25)); }); m.b.position.set(-p.fc * 2.6, 0, -.3); m.b.scale.set(5.2 * p.fc, 2.5 * Math.max(.02, e), 1);
      for (let i = n(190); i--;) fx.add({ t: R() < .3 ? TY.trump : R() < .5 ? TY.star : TY.glow, add: true, x: x - p.fc * R() * 3, y: y + (R() - .5) * 2.4, z: .4, vx: -p.fc * (2 + R() * 6), vy: (R() - .5) * 5, l: .5, s: .28, s1: .04, vr: 8, c: '#fff3b0', c1: '#ffae00' }); return true; }
    case 'ace': { m = get(p.id, p.k, () => card(p.g ? JOKER : [12, p.n % 4], BACK, 16)); const k = p.g ? 1.9 : 1.35; m.position.set(x, y + .5, .2); m.scale.setScalar(k); m.rotation.set(-.15, sin(t * 6 + p.n) * .25, sin(t * 5 + p.n * 2) * .16); for (let i = n(p.g ? 90 : 34); i--;) fx.add({ t: p.g ? TY.flame : TY.shock, add: !p.g, x: x + (R() - .5) * k, y: y + 1.2 + R(), z: -.1, vy: p.g ? 3 : 8, l: .3, s: p.g ? .6 : .5, s1: .06, st: p.g ? 0 : 1, r: p.g ? 0 : Math.PI / 2, c: p.g ? '#d98aff' : '#fff0b8', c1: p.g ? '#5a1ae0' : '#ffae00' }); return true; }
  } return false;
}
// ── 体のまわり：手札・階段・サーフィン・シャッフル ──
export function baronProps(v, S, f, o, x, y, dt, t, use, n, hand) {
  const fx = v.fx, m = f.mt, k = f.st === 'atk' ? f.mv : '', d = f.fc; let q;
  if (k === 'spN' && f.a1 > 0) { const id = f.a1 * 1e5 + f.a2; if (o.bid !== id) { o.bid = id; o.bt = t; o.hand = handOf(f.a1 - 1, f.a2); } }
  if ((q = use('bte', k === 'spN' && f.a1 > 0 && m >= 8 && m < 40))) { // 頭の上に手札をひろげる
    const H5 = o.hand, hit = m >= 20, out = m > 22 ? Math.max(.01, 1 - (m - 22) / 12) : 1; q.position.set(near(v, x), y + 2.66, .9); q.scale.setScalar(out); q.c.forEach((c, i) => { const u = cl((t - o.bt - i * .035) / .13, 0, 1), a = i - 2; put(c, H5[i]); const up = hit && H5[i][2] ? .14 + sin(t * 22 + i) * .03 : 0; c.position.set(a * .42, -a * a * .038 + up + sin(u * Math.PI) * .2, i * .012); c.rotation.set(0, Math.PI * (1 - u), -a * .13); c.scale.setScalar(.55 * (up ? 1.12 : 1)); }); if (hit && f.a1 > 4 && n(50)) fx.add({ t: TY.star, x: q.position.x + (R() - .5) * 2.6, y: y + 2.7 + (R() - .5), z: 1, l: .4, s: .26, s1: .03, vr: 5, c: '#ffffff', c1: NC[f.a1 - 1] }); }
  if ((q = use('bst', k === 'spU' && m > 6 && m < 44))) { o.ks = o.ks || []; q.c.forEach((c, i) => { const s = o.ks[i], u = s ? t - s.t : 9; c.visible = u < .5 && m >= 7 + i * 8; if (c.visible) { c.position.set(s.x, s.y - .08 - u * .3, .1); c.rotation.set(-1.05, 0, .12 * d + Math.PI / 2); c.scale.setScalar(.95 * Math.min(1, u * 14) * (u > .36 ? Math.max(.01, 1 - (u - .36) / .14) : 1)); } }); }
  if ((q = use('bsf', k === 'spS' && m > 4 && m < 32))) { const u = Math.min(1, (m - 4) / 4) * (m > 27 ? 1 - (m - 27) / 6 : 1); q.position.set(x + d * .1, y + .03 + sin(t * 20) * .03, .12); q.rotation.set(-1.02, 0, Math.PI / 2 - d * .1); q.scale.setScalar(1.55 * Math.max(.01, u)); if (m > 7) { for (let i = n(60); i--;) fx.add({ t: TY.shock, x: x - d * R(), y: y + R() * 1.3, z: .4, vx: -d * 11, l: .24, s: .4, s1: .1, st: 1, c: '#ffffff', c1: '#ff6a8a', al: .8 }); if (n(24)) fx.add({ t: TY.trump, add: false, x: x - d * .6, y: y + .2, z: .2, vx: -d * 4 * R(), vy: 2 + R() * 3, g: -8, l: .6, s: .3, s1: .15, vr: 9, c: '#ffffff' }); } }
  const sh = k === 'spD' && m > 2 && m < 46, big = sh && f.a2 > 0;
  if ((q = use('bsh', sh))) { // 両手のあいだと、体のまわりを舞うカード
    const a = hand('handL').clone(), b = hand('handR').clone(); q.c.forEach((c, i) => { if (i < 9) { const u = (t * 1.9 + i / 9) % 1, e = ez(u); c.position.set(a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e + sin(u * Math.PI) * .75, .55 + sin(u * Math.PI) * .2); c.rotation.set(.2, u * TAU * 1.5, (u - .5) * 1.4); c.scale.setScalar(.42); put(c, [(i * 5) % 13, i % 4]); c.visible = true; } else { c.visible = big; const w = t * 5.5 + i * TAU / 9, r = 1.1 + Math.min(1, m / 30) * .35; c.position.set(x + cos(w) * r, y + .95 + sin(w * 2) * .3, sin(w) * r); c.rotation.set(0, -w + Math.PI / 2, .3); c.scale.setScalar(.46 * Math.min(1, m / 10)); put(c, [(i * 4) % 13, i % 4]); } }); if (big && n(46)) { const w = R() * TAU; fx.add({ t: TY.glow, x: x + cos(w) * 1.8, y: y + 1 + sin(w) * 1.6, z: .5, vx: -cos(w) * 5, vy: -sin(w) * 5, l: .3, s: .26, s1: .04, c: R() < .5 ? '#ff5a7a' : '#ffd23a' }); } }
  const g = big ? S.F[f.a2 - 1] : null; if ((q = use('bmk', g && g.st !== 'dead' && g.st !== 'out' && m > 5))) { const e = Math.min(1, (m - 5) / 8); q.position.set(g.x, g.y + 2.75 + sin(t * 6) * .08, .8); q.rotation.set(0, t * (3 + m * .16), 0); q.scale.setScalar(.72 * e); if (n(30)) fx.add({ t: TY.star, x: g.x + (R() - .5), y: g.y + 2.7 + (R() - .5), z: .9, l: .35, s: .22, s1: .03, vr: 5, c: '#ffffff', c1: '#c04aff' }); }
}
// ── 出来事 ──
export function baronEvent(v, e, S, w, tr) {
  const fx = v.fx, o = v.F[e.s], x = e.x, y = e.y; switch (e.t) {
    case 'teo': if (e.up === 2) fx.add({ key: 1, t: TY.ring, x: near(v, x), y: y + 2.7, z: .8, s: .5, s1: 3, l: .3, c: GOLD }); return true;
    case 'yaku': { const h = e.h, X = near(v, x); w(NAME[h], X, y + 3.72, [.75, .85, .95, 1.05, 1.15, 1.25, 1.35, 1.4, 1.7][h], NC[h], h > 4 ? 1.1 : .8); if (h > 2) for (let i = 0; i < Math.min(4, h - 2); i++) fx.add({ key: 1, t: TY.ring, x: X, y: y + 2.7, z: .7, s: .4, s1: 2.4 + i + h * .2, l: .4, dl: i * .05, c: i % 2 ? '#ffffff' : NC[h] }); if (h > 4) { scatter(fx, x, y + 1.2, 10 + h * 2, { key: 1 }); tr(.2 + (h - 4) * .12); } if (h === 8) { v.dimT = .7; v.dimColor('#2a1400'); setTimeout(() => { v.dimT = 0; }, 900); for (let i = 0; i < 4; i++) fx.add({ key: 1, t: TY.glow, x, y: y + 1, z: -.9, s: 6 - i, s1: 2, l: .5, dl: i * .07, c: '#ff9a00', al: .7 }); fx.burst(x, y + 1, 30, { key: 1, t: TY.star, v0: 5, v1: 14, l: .8, s: .34, s1: .04, vr: 6, d: .93, c: '#fff6c0', c1: '#ffae00' }); } return true; }
    case 'deal': fx.burst(x, y, 7, { t: TY.shock, dir: o && o.fc < 0 ? Math.PI : 0, arc: 1.3, v0: 4, v1: 10, l: .22, s: .4, s1: .08, st: 1, c: '#ffffff', al: .8 }); return true;
    case 'surf': fx.dust(x, y, 1, 6, .4); fx.dust(x, y, -1, 6, .4); return true;
    case 'kaidan': if (o) { o.ks = o.ks || []; o.ks[e.n] = { x, y, t: v.time }; } fx.add({ t: TY.ring, x, y, z: .2, s: .3, s1: 1.5, l: .25, c: GOLD }); return true;
    case 'suit': scatter(fx, x, y + .3, 6, { dir: Math.PI / 2, arc: 1.4, v0: 4, v1: 10 }); fx.dust(x, y, 1, 4, .4); fx.dust(x, y, -1, 4, .4); tr(.3); return true;
    case 'ace': fx.add({ key: 1, t: TY.ring, x, y: Math.max(0, y) + .1, z: .4, s: 2.6, s1: .5, l: .4, c: e.n === 4 ? '#c04aff' : GOLD, al: .8 }); return true;
    case 'kiru': if (e.o >= 0) { v.dimT = .35; v.dimColor('#1a0a2e'); setTimeout(() => { v.dimT = 0; }, 800); w('シャッフル…！', near(v, x), y + 3.2, 1, '#9a4aff', .7); } return true;
    case 'chirasu': scatter(fx, x, y + .9, 22, { v1: 13 }); fx.add({ t: TY.ring, x, y: y + .9, z: .3, s: .4, s1: 3.6, l: .3, c: '#ff8aa0' }); return true;
    case 'kakumei': { // 2人の「熱さ」が、カードの流れに乗って入れかわる
      v.dimT = .8; v.dimColor('#2a0616'); setTimeout(() => { v.dimT = 0; }, 1100); const X = e.x1, Y = e.y1, L = .62, hot = e.a >= e.b; for (let i = 0; i < 30; i++) for (const s of [0, 1]) { const ax = s ? X : x, ay = (s ? Y : y) + .9, bx = s ? x : X, by = (s ? y : Y) + .9, j = (R() - .5) * .6, g = (s ? 1 : -1) * 15, h = s ? !hot : hot, q = i % 3 === 0; fx.add({ key: 1, t: q ? TY.trump : TY.glow, add: !q, x: ax + j, y: ay + j, z: .7, vx: (bx - ax) / L, vy: (by - ay) / L - g * L / 2, g, d: 1, l: L, dl: i * .016, s: q ? .42 : .5, s1: q ? .36 : .12, vr: 10, c: q ? '#ffffff' : h ? '#ff9a3a' : '#9fe8ff', c1: q ? '#ffffff' : h ? '#ff2a12' : '#2a8cff' }); }
      for (const [a, b] of [[x, y], [X, Y]]) for (let i = 0; i < 3; i++) fx.add({ key: 1, t: TY.ring, x: a, y: b + .9, z: .5, s: .4, s1: 3.2 + i, l: .45, dl: .55 + i * .06, c: i % 2 ? GOLD : '#ff3a5a' }); setTimeout(() => { scatter(fx, x, y + 1, 12); scatter(fx, X, Y + 1, 12); }, 620); tr(.8); return true; }
    case 'kgaeshi': { const a = v.F[e.by]; fx.boom(x, y + .9, 1.6, '#5aa8ff', '#ffffff', false); scatter(fx, x, y + 1, 18, { v1: 14 }); w('革命返し！！', near(v, x), y + 2.8, 1.5, '#1f7af0', 1.1); if (a) a.an && a.an.kick(-3); tr(.5); return true; }
    case 'kakuok': if (o) { for (let i = 0; i < 3; i++) fx.add({ t: TY.trump, add: false, x: x + (i - 1) * .5, y: y + 1.9, z: .5, vy: 2.4, l: .7, s: .34, s1: .2, vr: 6, c: '#ffffff' }); fx.add({ t: TY.ring, x, y: y + .9, z: .4, s: .4, s1: 2.2, l: .35, c: GOLD }); } return true;
    case 'boom': if (e.k === 'ie') { fx.boom(x, y, 2.3, '#ff3a5a', '#ffe07a'); scatter(fx, x, y + .4, 34, { key: 1, v1: 16, l: 1, dir: Math.PI / 2, arc: 3 }); for (const d of [-1, 1]) fx.dust(x, y - .8, d, 12, .55); w('ドッカーン！', near(v, x), y + 2, 1.5, '#ff3a2a', .8); tr(.8); return true; }
      if (e.k === 'ace') { const j = e.r > 1.5; fx.boom(x, y, j ? 2.3 : 1.05, j ? '#9a3aff' : '#ffb02a', j ? '#ffe07a' : '#ffffff', j ? undefined : false); scatter(fx, x, y + .3, j ? 34 : 9, { v1: j ? 15 : 9, dir: Math.PI / 2, arc: 3 }); if (j) { fx.firework(x, y + 1, 'baron', '#ff3a5a', GOLD, .7); w('ジョーカー！！', near(v, x), y + 2.4, 1.7, '#9a3aff', 1); } tr(j ? .9 : .35); return true; } return false;
  } return false;
}
