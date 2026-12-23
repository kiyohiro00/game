// 動きの定義。歩行・走行は実測に近い関節角の周期曲線、その他は要所の姿勢を補間して作る。
// 状態が切り替わるときは「直前の姿勢との差」を持ち越して減衰させ、つなぎ目を消す。
import * as T from '../lib/three.module.js';
import { P, CI, NC, newPose, mirror, mixP, addP, B } from './human.js';
const V = T.Vector3, clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a)*t, TAU = Math.PI*2;
export const sst = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const cyc = (a, u) => { const n = a.length; u = ((u%1) + 1)%1*n; const i = Math.floor(u), f = u - i, p0 = a[(i + n - 1)%n], p1 = a[i%n], p2 = a[(i + 1)%n], p3 = a[(i + 2)%n]; return p1 + 0.5*f*(p2 - p0 + f*(2*p0 - 5*p1 + 4*p2 - p3 + f*(3*(p1 - p2) + p3 - p0))); };
// 10等分の1歩行周期（0 = かかとが着く瞬間）
const G = {
  walk: { hip: [28, 24, 14, 4, -7, -12, -3, 15, 28, 31], knee: [4, 16, 14, 7, 5, 13, 38, 61, 44, 11], ank: [0, -4, 4, 8, 11, 4, -17, -4, 2, 2], v: 1.35, L: 1.42, arm: 19, a0: 2, e0: 18, e1: 7, lean: 2, py: 5, cy: 8, st: 1.0, fl: 0, roll: 3 },
  jog: { hip: [36, 31, 18, 2, -13, -9, 10, 32, 45, 44], knee: [16, 37, 40, 27, 20, 48, 86, 99, 72, 32], ank: [3, 16, 22, 5, -20, -12, -3, 1, 4, 4], v: 3.4, L: 2.45, arm: 34, a0: -4, e0: 84, e1: 10, lean: 7, py: 8, cy: 14, st: 0.70, fl: 0.028, roll: 4 },
  run: { hip: [44, 27, 4, -18, -21, 3, 37, 66, 78, 64], knee: [24, 35, 29, 21, 58, 110, 125, 99, 60, 27], ank: [-2, 12, 3, -26, -20, -6, 0, 4, 3, 0], v: 6.4, L: 3.75, arm: 58, a0: -4, e0: 92, e1: 18, lean: 14, py: 10, cy: 19, st: 0.54, fl: 0.050, roll: 5 },
};
const mixG = (a, b, t) => { const r = {}; for (const k in a) r[k] = Array.isArray(a[k]) ? a[k].map((x, i) => lerp(x, b[k][i], t)) : lerp(a[k], b[k], t); return r; };
const TAB = []; for (let i = 0; i <= 24; i++) { const v = i/24*6.8; TAB.push(v < G.walk.v ? G.walk : v < G.jog.v ? mixG(G.walk, G.jog, sst(G.walk.v, G.jog.v, v)) : mixG(G.jog, G.run, sst(G.jog.v, G.run.v, v))); }
const gaitAt = (v) => TAB[clamp(Math.round(v/6.8*24), 0, 24)];
export const strideLen = (v) => { const a = v/6.8*24, i = clamp(Math.floor(a), 0, 23); return lerp(TAB[i].L, TAB[i + 1].L, clamp(a - i, 0, 1))*(v < 1.35 ? lerp(0.62, 1, clamp(v/1.35, 0, 1)) : 1); };

const S = {
  idle: P({ aaL: 9, aaR: 9, eL: 14, eR: 17, tfL: 3, tfR: -3, kL: 5, kR: 3, taL: 3, taR: 3, ttL: 9, ttR: 12, sx: 2, nx: 5, hx: -3, atL: 12, atR: 12 }),
  crouch: P({ rx: 30, sx: 15, cx: 10, nx: -20, hx: -16, tfL: 108, kL: 124, fL: 18, tfR: 66, kR: 124, fR: 30, taL: 8, taR: 8, afL: 48, eL: 62, afR: 30, eR: 74, aaL: 8, aaR: 8 }),
  jumpRun: P({ rx: 7, sx: 4, cx: 4, cy: 14, tfR: 78, kR: 78, fR: 0, tfL: -20, kL: 26, fL: -38, oL: -10, afL: 100, aaL: 14, eL: 58, afR: -38, aaR: 12, eR: 58, nx: -8 }),
  jumpUp: P({ rx: -3, sx: -4, cx: -6, tfR: 32, kR: 58, fR: -20, tfL: -6, kL: 16, fL: -38, afL: 162, eL: 14, afR: 150, eR: 22, aaL: 8, aaR: 8, nx: -18, hx: -10, clL: 10, clR: 10 }),
  fall: P({ rx: 5, sx: 6, cx: 4, tfL: 50, kL: 62, fL: -12, tfR: 14, kR: 46, fR: -20, afL: 58, aaL: 52, eL: 38, afR: 24, aaR: 58, eR: 42, nx: 6, hx: 8 }),
  land: P({ rx: 34, sx: 18, cx: 8, nx: -14, hx: -8, tfL: 88, kL: 104, fL: 22, tfR: 66, kR: 96, fR: 26, afL: 30, aaL: 30, eL: 34, afR: 8, aaR: 36, eR: 30, taL: 7, taR: 7 }),
  hard: P({ rx: 58, sx: 22, cx: 14, nx: -10, hx: 6, tfL: 128, kL: 138, fL: 22, tfR: 74, kR: 132, fR: 6, oR: 34, afR: 78, eR: 6, wR: -40, afL: 40, aaL: 20, eL: 50, taL: 14, taR: 6 }),
  tuck: P({ py: -0.50, sx: 42, cx: 34, nx: 34, hx: 24, tfL: 122, kL: 138, tfR: 116, kR: 134, fL: -10, fR: -10, afL: 78, eL: 98, afR: 78, eR: 98, atL: 30, atR: 30 }),
  slide: P({ py: -0.735, rx: -50, sx: 16, cx: 16, nx: 18, hx: 16, tfR: 36, kR: 10, fR: 6, tfL: 50, kL: 112, fL: -20, taL: 20, ttL: 25, afL: -46, aaL: 30, eL: 26, afR: 34, aaR: 46, eR: 44, cy: 12 }),
  hang: P({ rx: -3, afL: 172, aaL: 9, eL: 16, afR: 172, aaR: 9, eR: 16, clL: 22, clR: 22, nx: -20, hx: -14, tfL: 14, kL: 24, tfR: 3, kR: 12, fL: -28, fR: -32 }),
  pull: P({ rx: 8, sx: 6, afL: 124, eL: 112, afR: 124, eR: 112, aaL: 18, aaR: 18, nx: -14, tfL: 34, kL: 62, tfR: 60, kR: 92, fL: -20, fR: -10 }),
  press: P({ rx: 44, sx: 14, cx: 6, nx: -14, hx: -14, afL: 34, eL: 40, afR: 40, eR: 44, aaL: 20, aaR: 20, tfR: 108, kR: 122, fR: 0, tfL: 12, kL: 40, fL: -24 }),
  kneel: P({ rx: 46, sx: 18, cx: 6, nx: -18, hx: -12, tfR: 118, kR: 122, fR: 16, tfL: 72, kL: 112, fL: -4, afL: 62, eL: 12, afR: 34, eR: 40 }),
  kongA: P({ rx: 38, sx: 10, cx: 4, nx: -20, hx: -10, afL: 98, eL: 14, afR: 98, eR: 14, tfR: -24, kR: 20, fR: -34, tfL: 58, kL: 86 }),
  kongB: P({ rx: 50, sx: 22, cx: 12, nx: -20, hx: -14, afL: 58, eL: 10, afR: 58, eR: 10, tfL: 118, kL: 122, tfR: 106, kR: 128, fL: 4, fR: 4, taL: 10, taR: 10 }),
  kongC: P({ rx: -4, sx: 8, afL: -14, eL: 30, afR: -20, eR: 34, aaL: 24, aaR: 24, tfR: 62, kR: 18, fR: 6, tfL: 34, kL: 64, fL: -10, nx: 4 }),
  sideB: P({ rx: 12, ry: 20, rz: -26, sz: -8, cz: -6, sx: 10, afR: 20, eR: 8, aaR: 26, afL: 60, eL: 50, aaL: 30, tfL: 92, kL: 40, tfR: 84, kR: 78, taL: 14, nx: -4, hz: 12 }),
  wallHold: P({ rx: 6, sx: 4, tfL: 84, kL: 104, fL: 12, tfR: 34, kR: 66, fR: 14, afL: 132, eL: 62, afR: 104, eR: 84, aaL: 14, aaR: 14, nx: -16, hx: -12 }),
  ropeB: P({ rx: -4, sx: 6, afL: 164, eL: 48, afR: 150, eR: 84, aaL: 4, aaR: 4, tfL: 48, kL: 74, fL: -18, tfR: 38, kR: 78, fR: -18, nx: -10, clL: 16, clR: 10 }),
  bar: P({ afL: 176, afR: 176, eL: 4, eR: 4, aaL: 10, aaR: 10, clL: 20, clR: 20, tfL: 8, kL: 12, tfR: 2, kR: 16, fL: -30, fR: -30, nx: -8 }),
  zip: P({ rx: -14, sx: 6, afL: 166, eL: 34, afR: 162, eR: 40, aaL: 4, aaR: 4, clL: 16, clR: 16, tfL: 58, kL: 46, fL: -14, tfR: 34, kR: 62, fR: -20, nx: 4, hx: 6 }),
  push: P({ rx: 34, sx: 8, cx: 5, nx: -18, hx: -12, afL: 92, eL: 34, afR: 92, eR: 34, aaL: 4, aaR: 4 }),
  lever: P({ rx: 12, sx: 8, cx: 4, cy: 16, afR: 84, eR: 28, afL: 14, eL: 30, aaL: 14, tfL: 22, kL: 20, tfR: -10, kR: 14, nx: 4 }),
  stance: P({ ry: -22, cy: -4, ny: 16, hy: 10, rx: 7, sx: 6, tfL: 27, kL: 26, fL: 0, tfR: -12, kR: 26, fR: 14, taR: 8, afL: 58, eL: 104, aaL: 10, atL: 14, afR: 40, eR: 120, aaR: 10, atR: 16, nx: 6 }),
  jab: P({ ry: 16, cy: 30, ny: -24, hy: -12, rx: 11, sx: 5, afR: 90, eR: 4, clR: 6, aaR: 4, afL: 46, eL: 126, aaL: 14, tfL: 36, kL: 40, fL: 4, tfR: -24, kR: 14, fR: 8, oR: 14, nx: 6 }),
  hook: P({ ry: -36, cy: -34, ny: 34, hy: 18, rx: 9, sx: 6, afL: 82, aaL: 40, eL: 74, atL: 50, clL: 8, afR: 44, eR: 124, aaR: 12, tfL: 30, kL: 36, tfR: -14, kR: 28, nx: 6 }),
  chamber: P({ ry: 26, rx: -4, sx: 8, tfR: 96, kR: 112, fR: 0, tfL: -2, kL: 16, fL: 8, afL: 58, eL: 102, afR: 10, eR: 80, aaR: 24, aaL: 18, nx: 8 }),
  kick: P({ ry: 34, rx: -24, sx: 16, cx: 8, tfR: 108, kR: 4, fR: 12, tfL: -24, kL: 12, fL: 2, oL: 10, afL: 66, eL: 86, aaL: 20, afR: -26, eR: 36, aaR: 30, nx: 14 }),
  fly: P({ ry: 24, rx: -20, sx: 18, cx: 10, tfR: 104, kR: 3, fR: 14, tfL: 78, kL: 124, fL: -10, afL: 48, eL: 88, aaL: 22, afR: -34, eR: 52, aaR: 26, nx: 14 }),
  hitF: P({ rx: -20, sx: -10, cx: -14, nx: -10, hx: -14, hz: 8, afL: 34, eL: 42, aaL: 38, afR: 26, eR: 50, aaR: 42, tfL: 30, kL: 28, tfR: -6, kR: 30, fL: 6 }),
  hitB: P({ rx: 26, sx: 14, cx: 10, nx: -20, hx: -10, afL: -28, eL: 30, aaL: 34, afR: -22, eR: 26, aaR: 36, tfL: 48, kL: 44, tfR: -14, kR: 24 }),
  choke: P({ rx: -8, sx: 4, cx: 6, nx: 8, afR: 96, eR: 112, atR: 58, aaR: 4, afL: 84, eL: 118, atL: 40, aaL: 6, tfL: 30, kL: 32, tfR: -14, kR: 30, taL: 8, taR: 8 }),
  choked: P({ rx: -14, sx: -8, cx: -10, nx: -14, hx: -16, afL: 104, eL: 124, atL: 40, afR: 104, eR: 124, atR: 40, tfL: 36, kL: 54, tfR: 6, kR: 40, taL: 8 }),
  batonUp: P({ ry: -28, cy: -24, ny: 24, hy: 12, rx: -6, sx: -4, afR: 172, eR: 84, aaR: 22, clR: 16, afL: 62, eL: 62, aaL: 8, tfL: 26, kL: 22, tfR: -16, kR: 26, fR: 8 }),
  batonHit: P({ ry: 24, cy: 28, ny: -20, rx: 24, sx: 12, cx: 8, afR: 58, eR: 10, aaR: 0, afL: 10, eL: 60, aaL: 20, tfL: 44, kL: 46, fL: 6, tfR: -26, kR: 22, oR: 16, nx: -10 }),
  torch: P({ afL: 58, eL: 48, aaL: 2, atL: 10 }), tired: P({ rx: 50, sx: 16, cx: 10, nx: -14, hx: -8, tfL: 54, kL: 26, fL: -2, tfR: 48, kR: 26, fR: 4, taL: 8, taR: 8, afL: 46, eL: 22, aaL: 12, afR: 44, eR: 24, aaR: 12 }),
  watch: P({ aaL: 2, afL: 52, atL: 68, eL: 98, aaR: 9, eR: 17, nx: 14, hx: 18, hy: 12, tfL: 3, tfR: -3, kL: 5, kR: 3, taL: 3, taR: 3, ttL: 9, ttR: 12, sx: 4 }),
  wob: P({ aaL: 66, aaR: 66, eL: 12, eR: 12, afL: 6, afR: 6 }), windF: P({ rx: 24, sx: 8, cx: 4, nx: 4, hx: 8, afL: 84, eL: 104, atL: 34, aaL: 4 }), windB: P({ rx: -12, sx: 4, nx: 8, aaL: 18, aaR: 18 }),
  cover: P({ rx: 18, sx: 10, cx: 8, nx: 26, hx: 20, afL: 104, eL: 122, atL: 30, afR: 104, eR: 122, atR: 30, aaL: 8, aaR: 8 }),
  give: P({ rx: 6, sx: 4, afL: 62, eL: 46, afR: 62, eR: 46, atL: 12, atR: 12, tfL: 6, kL: 6, tfR: -6, kR: 5, taL: 3, taR: 3, nx: 8, hx: 4 }),
  tread: P({ rx: 14, sx: 4, nx: -10, hx: -8, afL: 58, aaL: 46, eL: 40, afR: 58, aaR: 46, eR: 40, tfL: 40, kL: 60, tfR: 24, kR: 50, fL: -20, fR: -20, taL: 14, taR: 14 }),
};
export const POSE = S;
const KF = (keys) => { const f = (o, t) => { if (t <= keys[0][0]) return o.set(keys[0][1]); for (let i = 0; i < keys.length - 1; i++) if (t < keys[i + 1][0]) return mixP(o, keys[i][1], keys[i + 1][1], sst(0, 1, (t - keys[i][0])/(keys[i + 1][0] - keys[i][0]))); return o.set(keys[keys.length - 1][1]); }; f.dur = keys[keys.length - 1][0]; return f; };
const kLand = KF([[0, S.land], [0.10, S.land], [0.38, S.idle]]), kHard = KF([[0, S.hard], [0.38, S.hard], [0.68, S.land], [1.0, S.idle]]);
const kKong = KF([[0, S.kongA], [0.16, S.kongA], [0.34, S.kongB], [0.55, S.kongC]]), kSide = KF([[0, S.kongA], [0.28, S.sideB], [0.52, S.kongC]]);
const kMant = KF([[0, S.hang], [0.26, S.pull], [0.52, S.press], [0.78, S.kneel], [1.0, S.land], [1.12, S.idle]]);
const kP1 = KF([[0, S.stance], [0.07, S.stance], [0.15, S.jab], [0.23, S.jab], [0.40, S.stance]]), kP2 = KF([[0, S.jab], [0.05, S.stance], [0.15, S.hook], [0.22, S.hook], [0.42, S.stance]]), kP3 = KF([[0, S.hook], [0.12, S.chamber], [0.23, S.kick], [0.33, S.kick], [0.46, S.chamber], [0.62, S.stance]]);
const kBat = KF([[0, S.stance], [0.30, S.batonUp], [0.50, S.batonUp], [0.62, S.batonHit], [0.82, S.batonHit], [1.1, S.stance]]);
const tmp = newPose(), tmp2 = newPose();

function gait(o, A, v, k = {}) {
  const g = gaitAt(v), u = A.ph, c = Math.cos(TAU*u), amp = k.amp ?? 1, low = clamp(v/1.35, 0, 1); o.set(S.idle);
  const w = sst(0.05, 0.9, v)*amp;
  for (const [s, ph] of [['R', u], ['L', u + 0.5]]) {
    o[CI['tf' + s]] = lerp(o[CI['tf' + s]], cyc(g.hip, ph)*lerp(0.7, 1, low), w); o[CI['k' + s]] = lerp(o[CI['k' + s]], cyc(g.knee, ph), w); const an = cyc(g.ank, ph); o[CI['f' + s]] = an*w; o[CI['o' + s]] = Math.max(0, -an)*1.1*w*(ph%1 < 0.62 ? 1 : 0.3); o[CI['ta' + s]] = lerp(3, 1, w); o[CI['tt' + s]] = lerp(9, 4, w);
  }
  o[CI.afL] = lerp(0, g.a0 + g.arm*c, w); o[CI.afR] = lerp(0, g.a0 - g.arm*c, w); o[CI.eL] = lerp(14, g.e0 + g.e1*c, w); o[CI.eR] = lerp(17, g.e0 - g.e1*c, w); o[CI.aaL] = o[CI.aaR] = lerp(9, 7 + g.lean*0.5, w); o[CI.atL] = o[CI.atR] = lerp(12, 10 + g.e0*0.14, w);
  o[CI.ry] = g.py*c*w; o[CI.cy] = -g.cy*c*w; o[CI.ny] = g.cy*0.5*c*w; o[CI.rz] = -g.roll*Math.sin(TAU*(u + 0.04))*w; o[CI.cz] = g.roll*0.8*Math.sin(TAU*(u + 0.04))*w;
  o[CI.rx] = lerp(0, g.lean*0.72, w); o[CI.sx] = lerp(2, g.lean*0.40, w) + Math.sin(TAU*u*2)*1.2*w; o[CI.cx] = g.lean*0.15*w; o[CI.nx] = lerp(5, -g.lean*0.35, w); o[CI.hx] = lerp(-3, -g.lean*0.25, w) + Math.sin(TAU*u*2 + 1)*1.0*w;
  const h = (u*2%1 + 1)%1; A.lift = h > g.st ? Math.sin((h - g.st)/(1 - g.st)*Math.PI)*g.fl*w : 0;
}
// 状態ごとの目標姿勢。A=Animator, t=経過秒, c=周囲の情報
const F = {
  loco(o, A, t, c) { const v = Math.abs(c.vx);
    if (c.crouch > 0.02) { gait(tmp2, A, Math.min(v, 1.3)*1.0); tmp.set(S.crouch); const w = sst(0.1, 0.8, v), s = Math.sin(TAU*A.ph), q = Math.cos(TAU*A.ph); tmp[CI.tfL] = lerp(108, 84 - 26*q, w); tmp[CI.tfR] = lerp(66, 84 + 26*q, w); tmp[CI.kL] = lerp(124, 106 + 14*s, w); tmp[CI.kR] = lerp(124, 106 - 14*s, w); tmp[CI.fL] = lerp(18, 20, w); tmp[CI.fR] = lerp(30, 20, w); tmp[CI.afL] += 14*q*w; tmp[CI.afR] -= 14*q*w; tmp[CI.cy] = -8*q*w; const L = A.lift; gait(o, A, v); mixP(o, o, tmp, c.crouch); A.lift = L*(1 - c.crouch); }
    else gait(o, A, v);
    const st = 1 - sst(0.05, 0.6, v);
    if (st > 0) { const b = Math.sin(A.time*(1.6 + c.exert*3)), z = Math.sin(A.time*0.45); o[CI.cx] -= b*(1.3 + 2.4*c.exert)*st; o[CI.sx] += b*0.8*st; o[CI.clL] += (b + 1)*(1.2 + 3*c.exert)*st; o[CI.clR] += (b + 1)*(1.2 + 3*c.exert)*st; o[CI.px] += z*0.018*st; o[CI.rz] += z*2.2*st; o[CI.cz] -= z*1.8*st; o[CI.hy] += Math.sin(A.time*0.31)*14*st*(1 - c.exert);
      if (c.crouch < 0.1) { if (c.stance > 0) mixP(o, o, S.stance, c.stance*st); else { const tw = c.exert > 0.55 ? sst(0.7, 1.4, A.still)*sst(0.45, 0.62, c.exert) : 0; if (tw > 0) mixP(o, o, S.tired, tw*st); const wt = sst(7, 7.6, A.still)*(1 - sst(10, 10.6, A.still)); if (wt > 0) mixP(o, o, S.watch, wt*st); } } } },
  skid(o, A, t, c) { o.set(S.idle); mixP(o, o, P1.skid, 1); A.lift = 0; },
  jump(o, A, t, c) { const k = sst(1.2, 3.6, Math.abs(c.vx)); mixP(o, S.jumpUp, A.flip ? jumpM : S.jumpRun, k); const d = sst(1.5, -4, c.vy); mixP(o, o, A.flip ? fallM : S.fall, d); if (c.vy < -8) { const f = sst(-8, -12, c.vy), a = A.time*13; o[CI.afL] += Math.sin(a)*42*f; o[CI.afR] += Math.cos(a)*42*f; o[CI.tfL] += Math.sin(a*0.8)*24*f; o[CI.tfR] -= Math.sin(a*0.8)*24*f; } },
  land(o, A, t, c) { kLand(o, t); if (Math.abs(c.vx) > 1) { const k = sst(0.02, 0.22, t); gait(tmp2, A, Math.abs(c.vx)); mixP(o, o, tmp2, k); } A.lift = 0; },
  hard(o, A, t) { kHard(o, t); },
  roll(o, A, t, c) { const D = 0.58, u = clamp(t/D, 0, 1); A.spin = 360*sst(0, 1, u*0.94 + 0.03); mixP(o, S.land, S.tuck, sst(0, 0.18, u)); gait(tmp2, A, Math.abs(c.vx)); mixP(o, o, tmp2, sst(0.78, 1, u)); o[CI.py] = lerp(0, -0.50, sst(0, 0.2, u)*(1 - sst(0.76, 1, u))); A.free = u < 0.86; if (u >= 1) A.spin = 0; },
  slide(o, A, t) { o.set(S.slide); o[CI.rx] += Math.sin(A.time*31)*0.8; },
  vault(o, A, t, c) { (c.vt ? kSide : kKong)(o, t*(0.55/c.vd)); }, mantle(o, A, t, c) { kMant(o, t/c.md*1.12); },
  hang(o, A, t, c) { o.set(S.hang); const s = Math.sin(t*5)*Math.exp(-t*1.4)*16 + Math.sin(A.time*1.3)*1.5; o[CI.tfL] += s; o[CI.tfR] += s*0.8; o[CI.rx] -= s*0.2; },
  wallrun(o, A, t) { const a = t*19, s = Math.sin(a), q = 0.5 + 0.5*s; o.set(S.jumpUp); o[CI.rx] = -6; o[CI.tfL] = 18 + 80*q; o[CI.kL] = 24 + 74*q; o[CI.tfR] = 98 - 80*q; o[CI.kR] = 98 - 74*q; o[CI.fL] = o[CI.fR] = 8; o[CI.afL] = 150 - 60*q; o[CI.afR] = 90 + 60*q; o[CI.eL] = o[CI.eR] = 60; },
  wallhold(o) { o.set(S.wallHold); },
  ladder(o, A, t, c) { const a = c.cp*TAU, s = Math.sin(a); o.set(S.wallHold); o[CI.rx] = 3; o[CI.tfL] = 56 + 26*s; o[CI.kL] = 78 + 34*s; o[CI.tfR] = 56 - 26*s; o[CI.kR] = 78 - 34*s; o[CI.fL] = o[CI.fR] = 14; o[CI.afL] = 132 - 26*s; o[CI.afR] = 132 + 26*s; o[CI.eL] = 58 + 30*s; o[CI.eR] = 58 - 30*s; o[CI.rz] = 4*s; },
  rope(o, A, t, c) { o.set(S.ropeB); const w = clamp(c.sw*9, -40, 40); o[CI.tfL] += w; o[CI.tfR] += w*0.8; o[CI.rx] += -w*0.25; },
  bar(o, A, t, c) { o.set(S.bar); const w = clamp(c.sw*7, -30, 60); o[CI.tfL] += Math.max(0, w); o[CI.tfR] += Math.max(0, w)*0.85; o[CI.kL] += Math.abs(w)*0.6; o[CI.kR] += Math.abs(w)*0.7; o[CI.sx] += w*0.2; },
  zip(o, A, t) { o.set(S.zip); const s = Math.sin(A.time*7)*5; o[CI.tfL] += s; o[CI.tfR] -= s; },
  push(o, A, t, c) { gait(o, A, Math.abs(c.vx)); const up = [CI.afL, CI.afR, CI.eL, CI.eR, CI.aaL, CI.aaR, CI.rx, CI.sx, CI.cx, CI.nx, CI.hx], k = c.pull ? -0.35 : 1; for (const i of up) o[i] = S.push[i]*(i === CI.rx || i === CI.nx || i === CI.hx ? k : 1); for (const s of ['L', 'R']) { o[CI['tf' + s]] += c.pull ? 8 : 20; o[CI['k' + s]] += 14; o[CI['f' + s]] += 8; } o[CI.cy] *= 0.3; A.lift = 0; },
  lever(o, A, t) { o.set(S.lever); },
  swim(o, A, t, c) { const v = clamp(Math.abs(c.vx)/1.7, 0, 1), u = A.time*0.85, a = A.time*13; o.set(S.idle); const L = (s, u) => { u = ((u%1) + 1)%1; o[CI['af' + s]] = 176 - 360*u; o[CI['e' + s]] = 12 + 96*sst(0.52, 0.68, u)*(1 - sst(0.82, 0.98, u)) + 34*sst(0.1, 0.25, u)*(1 - sst(0.35, 0.5, u)); o[CI['aa' + s]] = 6 + 20*sst(0.55, 0.7, u)*(1 - sst(0.85, 1, u)); };
    L('L', u); L('R', u + 0.5); o[CI.rx] = 74; o[CI.sx] = -4; o[CI.cx] = -6; o[CI.nx] = -30; o[CI.hx] = -26; o[CI.cy] = 24*Math.sin(TAU*u); o[CI.tfL] = 4 + 15*Math.sin(a); o[CI.tfR] = 4 - 15*Math.sin(a); o[CI.kL] = 12 - 10*Math.sin(a); o[CI.kR] = 12 + 10*Math.sin(a); o[CI.fL] = o[CI.fR] = -32;
    tmp.set(S.tread); const b = A.time*4.2; tmp[CI.aaL] += 16*Math.sin(b); tmp[CI.aaR] += 16*Math.sin(b); tmp[CI.tfL] += 20*Math.sin(b); tmp[CI.tfR] -= 20*Math.sin(b); tmp[CI.kL] += 24*Math.cos(b); tmp[CI.kR] -= 24*Math.cos(b); mixP(o, tmp, o, sst(0.1, 0.5, v)); },
  dive(o, A, t, c) { const u = (A.time*0.72)%1, a = sst(0, 0.35, u)*(1 - sst(0.5, 0.95, u)); o.set(S.idle); o[CI.rx] = c.pitch; o[CI.nx] = -24; o[CI.hx] = -18; o[CI.afL] = o[CI.afR] = 174 - 118*a; o[CI.aaL] = o[CI.aaR] = 4 + 58*Math.sin(a*Math.PI); o[CI.eL] = o[CI.eR] = 10 + 74*sst(0.5, 0.7, u)*(1 - sst(0.75, 0.95, u)); const k = sst(0.45, 0.7, u)*(1 - sst(0.72, 0.92, u)); o[CI.tfL] = o[CI.tfR] = 4 + 62*k; o[CI.kL] = o[CI.kR] = 8 + 96*k; o[CI.taL] = o[CI.taR] = 4 + 26*k; o[CI.fL] = o[CI.fR] = -30 + 40*k; },
  punch1(o, A, t) { kP1(o, t); }, punch2(o, A, t) { kP2(o, t); }, kick3(o, A, t) { kP3(o, t); }, fly(o) { o.set(S.fly); },
  choke(o, A, t) { o.set(S.choke); const s = Math.sin(t*17)*2; o[CI.rx] += s; o[CI.cy] += s*2; }, choked(o, A, t) { o.set(S.choked); const s = Math.sin(t*19); o[CI.tfL] += s*20; o[CI.tfR] -= s*20; o[CI.eL] += s*8; },
  hit(o, A, t, c) { mixP(o, c.hb ? S.hitB : S.hitF, S.stance, sst(0.12, 0.45, t)); }, baton(o, A, t) { kBat(o, t); },
  alert(o, A, t) { mixP(o, S.idle, S.stance, sst(0, 0.25, t)); }, give(o, A, t) { mixP(o, S.idle, S.give, sst(0, 0.8, t)); }, idle(o, A, t, c) { F.loco(o, A, t, { ...c, vx: 0 }); },
  poseof(o, A, t, c) { o.set(S[c.pose]); },
};
const P1 = { skid: P({ rx: -16, sx: 10, cx: 8, tfL: 52, kL: 26, fL: 4, tfR: 18, kR: 62, fR: 20, afL: 30, aaL: 34, eL: 40, afR: -20, aaR: 36, eR: 40, taL: 5, taR: 5, nx: 6 }) };
const jumpM = mirror(S.jumpRun), fallM = mirror(S.fall);
// contact: 足裏を地面に合わせる状態
const CONTACT = { loco: 1, idle: 1, skid: 1, land: 1, hard: 1, push: 1, lever: 1, punch1: 1, punch2: 1, kick3: 1, choke: 1, choked: 1, hit: 1, baton: 1, alert: 1, give: 1, poseof: 1, roll: 1 };

export class Animator {
  constructor(body) { this.b = body; this.st = 'loco'; this.t = 0; this.time = Math.random()*50; this.ph = Math.random(); this.lift = 0; this.spin = 0; this.free = false; this.flip = false; this.still = 0; this.tgt = newPose(); this.cur = newPose(); this.off = newPose(); this.bl = 0.16; this.fresh = true; this.sh = 0; this.yaw = Math.PI/2*0.87; this.face = 1; this.over = []; this.spinAdd = 0; }
  set(st, bl = 0.16, force = false) { if (this.st === st && !force) return; this.st = st; this.t = 0; this.bl = bl; this.fresh = true; }
  update(dt, c) {
    this.time += dt; this.t += dt; const v = Math.abs(c.vx), o = this.tgt; this.still = v < 0.1 && this.st === 'loco' ? this.still + dt : 0;
    const p0 = this.ph; if (v > 0.03) this.ph = (this.ph + (c.pull ? -1 : 1)*v*dt/(c.crouch > 0.5 ? 0.95 : strideLen(v)) + 1)%1; else if (this.st === 'loco') { const g = this.ph < 0.25 || this.ph > 0.75 ? 0 : 0.5; }
    this.step = Math.floor(p0*2) !== Math.floor(this.ph*2) && v > 0.3;                      // 足が着いた瞬間
    this.lift = 0; this.free = false; this.spin = 0; F[this.st](o, this, this.t, c);
    for (const w of this.over) if (w.w > 0.001) { if (w.f) w.f(o, w.w, this); else for (const i of w.i) o[i] = lerp(o[i], w.p[i], w.w); }
    if (this.fresh) { for (let i = 0; i < NC; i++) this.off[i] = this.cur[i] - o[i]; this.fresh = false; }
    const k = Math.exp(-dt*3.6/this.bl); for (let i = 0; i < NC; i++) { this.off[i] *= k; this.cur[i] = o[i] + this.off[i]; }
    // 向き：カメラ側を通って振り向く
    const want = (c.yaw ?? 78*Math.PI/180)*c.face; this.yaw += (want - this.yaw)*(1 - Math.exp(-dt*(c.turn ?? 16)));
    const b = this.b; b.spin = this.spin + this.spinAdd; b.root.position.set(c.x, c.y, c.z || 0); b.apply(this.cur, this.yaw);
    if (CONTACT[this.st] && !this.free && c.grounded) { const g = b.footGap(c.ground), s = -g + this.lift; this.sh = this.shOn ? this.sh + (s - this.sh)*(1 - Math.exp(-dt*34)) : s; if (Math.abs(this.sh - s) > 0.12) this.sh = s; this.shOn = true; b.shift(this.sh); } else { this.sh *= Math.exp(-dt*14); this.shOn = false; if (Math.abs(this.sh) > 0.002) b.shift(this.sh); }
  }
}
export const overlay = (pose, keys) => ({ w: 0, p: S[pose], i: keys.map(k => CI[k]) });
export const DUR = { mantle: 0.86, vault: 0.5, roll: 0.58, land: 0.38, hard: 1.0, punch1: 0.40, punch2: 0.42, kick3: 0.62, baton: 1.1, hit: 0.42 };
