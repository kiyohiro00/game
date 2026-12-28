// 運転：車の動き・当たり判定・追いかけるカメラ
import * as THREE from 'three';
import { D, U, clamp, lerp, smooth, hAt, pip } from './util.js';
import { state } from './env.js';
import { WB, TRACK } from './camper.js';
import { at, laneGap } from './traffic.js';

const wrap = (a) => { a %= 2 * Math.PI; return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a; };
// 升目に入れておき、近くの物だけを調べる
const grid = (c) => { const m = new Map(), k = (i, j) => i * 4096 + j, f = (v) => Math.floor(v / c) + 2048; return { add(o, x0, z0, x1 = x0, z1 = z0) { for (let i = f(x0); i <= f(x1); i++) for (let j = f(z0); j <= f(z1); j++) { const q = k(i, j); m.has(q) ? m.get(q).push(o) : m.set(q, [o]); } }, near(x, z, r, out) { for (let i = f(x - r); i <= f(x + r); i++) for (let j = f(z - r); j <= f(z + r); j++) { const a = m.get(k(i, j)); if (a) for (const o of a) if (!out.includes(o)) out.push(o); } return out; }, cell(x, z) { return m.get(k(f(x), f(z))); } }; };

export function buildDrive(M, tex, traffic) {
  const R = D.map.region, HW = .94, CX = (M.front - M.back) / 2, HL = (M.front + M.back) / 2, MASS = 1980, POWER = 64e3, PULL = 6300, GRIP = 7.2, MAXST = .62;
  const S = { x: 0, y: 0, z: 0, h: 0, v: 0, st: 0, a: 0, roll: 0, gear: 'P', on: false, hit: 0, out: 0 }, C = { view: 0, d: 9.2, yaw: 0, off: 0, offp: 0, hold: 0 };
  const w = [0, 0, 0, 0], fall = [0, 0, 0, 0], B = { y: 0, vy: 0, p: 0, vp: 0, r: 0, vr: 0 }, fx = () => Math.cos(S.h), fz = () => -Math.sin(S.h); // 前向き(fx,fz)、右向き(-fz,fx)

  // ---- 地面・橋・障害物 ----
  const decks = grid(24), walls = grid(12), solid = grid(12); for (const d of D.decks) { const e = d[6]; decks.add(d, Math.min(d[0], d[2]) - e, Math.min(d[1], d[3]) - e, Math.max(d[0], d[2]) + e, Math.max(d[1], d[3]) + e); }
  const onDeck = (d, x, z, m = 0) => { const vx = d[2] - d[0], vz = d[3] - d[1], L2 = vx * vx + vz * vz || 1, t = ((x - d[0]) * vx + (z - d[1]) * vz) / L2, L = Math.sqrt(L2), g = m ? 0 : .7; if (t * L < -g || t * L > L + g || Math.abs((x - d[0]) * vz - (z - d[1]) * vx) / L > d[6] - m) return null; return d[4] + (d[5] - d[4]) * clamp(t, 0, 1); }; // g: 曲がり角のすき間を埋める余裕
  const support = (x, z, y) => { let b = hAt(x, z); for (const d of decks.cell(x, z) || []) { const h = onDeck(d, x, z); if (h !== null && h > b && h - y < .5) b = h; } return b; };
  const mark = (() => { let m; return (x, z) => { // 車道かどうかと水面は、地面の塗り分け用の絵から読む
    if (!m) { const W = 1344, H = 1408, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(tex.mask.image, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data, n = W * H, r = new Uint8Array(n), g2 = new Uint8Array(n), b = new Uint8Array(n); for (let i = 0; i < n; i++) { r[i] = d[i * 4]; g2[i] = d[i * 4 + 1]; b[i] = d[i * 4 + 2]; } m = { W, H, r, g: g2, b }; }
    const i = clamp((z - R.z0) / (R.z1 - R.z0) * m.H | 0, 0, m.H - 1) * m.W + clamp((x - R.x0) / (R.x1 - R.x0) * m.W | 0, 0, m.W - 1); return [(m.r[i] - 128) / 16, m.b[i] / 255, m.g[i] / 255]; }; })(); // [車道の端からの距離m（+が車道）, 水面, 草木]
  // 橋の欄干。合流や交差で別の道とつながる所は開けておく
  { const lines = grid(24); for (const r of D.map.roads) if (!r.b) for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], e = r.w / 2; lines.add([a[0], a[1], b[0], b[1], hAt(a[0], a[1]), hAt(b[0], b[1]), e], Math.min(a[0], b[0]) - e, Math.min(a[1], b[1]) - e, Math.max(a[0], b[0]) + e, Math.max(a[1], b[1]) + e); }
    for (const d of D.decks) { const vx = d[2] - d[0], vz = d[3] - d[1], l = Math.hypot(vx, vz); if (l < .05) continue; const nx = vz / l, nz = -vx / l, n = Math.ceil(l / 2.5); for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const p = (t) => [d[0] + vx * t + nx * s * (d[6] - .11), d[1] + vz * t + nz * s * (d[6] - .11)], a = p(k / n), b = p((k + 1) / n), m = p((k + .5) / n), y = d[4] + (d[5] - d[4]) * (k + .5) / n; if ((decks.cell(m[0], m[1]) || []).some((q) => { if (q === d) return false; const h = onDeck(q, m[0], m[1], .5); return h !== null && Math.abs(h - y) < 1; }) || (lines.cell(m[0], m[1]) || []).some((q) => { const h = onDeck(q, m[0], m[1]); return h !== null && Math.abs(h - y) < 1; })) continue; walls.add([a[0], a[1], b[0], b[1], y], m[0], m[1]); } } }
  for (const [x, z] of D.poles) if (mark(x, z)[0] < .4 && laneGap(x, z) > 1.7) solid.add([x, z, .16], x, z); for (const [x, z, r] of D.trees) if (!D.hit(x, z) && !D.noTree(x, z) && mark(x, z)[0] < -.3 && laneGap(x, z) > 1.7) solid.add([x, z, clamp(r * .06, .08, .3)], x, z); for (const [x, z] of D.map.towers) for (const i of [-1, 1]) for (const j of [-1, 1]) solid.add([x + i * 3.3, z + j * 3.3, .3], x + i * 3.3, z + j * 3.3);
  for (const [x, z, a] of D.parkedAt) { const c = Math.cos(a), s = Math.sin(a), p = (u, v) => [x + u * c - v * s, z + u * s + v * c]; solid.add({ r: [p(-2.1, -.84), p(2.1, -.84), p(2.1, .84), p(-2.1, .84)] }, x, z); }

  // ---- ぶつかったら押し戻す ----
  let bump = 0; const push = (px, pz, nx, nz, dep, ox = 0, oz = 0) => { const rx = px - S.x, rz = pz - S.z, c = rx * nz - rz * nx, k = 1 + c * c / 2.4, l = Math.min(dep, .5) / k; S.x += l * nx; S.z += l * nz; S.h -= l * c / 2.4; const q = nx * fx() + nz * fz(), vn = S.v * q - ox * nx - oz * nz; if (vn < 0) { S.v -= vn * q * 1.12; bump = Math.max(bump, -vn * Math.abs(q)); } };
  const loc = (x, z) => { const dx = x - S.x, dz = z - S.z, a = fx(), b = fz(); return [dx * a + dz * b - CX, dz * a - dx * b]; }, wld = (u, v) => { const a = fx(), b = fz(); return [S.x + (u + CX) * a - v * b, S.z + (u + CX) * b + v * a]; };
  const inBox = (x, z, r = 0) => { const [u, v] = loc(x, z); if (Math.abs(u) >= HL + r || Math.abs(v) >= HW + r) return false; const du = HL + r - Math.abs(u), dv = HW + r - Math.abs(v), a = fx(), b = fz(); if (du < dv) { const s = -Math.sign(u) || 1; return [a * s, b * s, du]; } const s = -Math.sign(v) || 1; return [-b * s, a * s, dv]; };
  const RIM = [[1, 1], [1, .5], [1, 0], [1, -.5], [1, -1], [.5, -1], [0, -1], [-.5, -1], [-1, -1], [-1, 0], [-1, 1], [-.5, 1], [0, 1], [.5, 1]];
  const poly = (P, ox, oz) => { let best = null; for (const [u, v] of RIM) { const [x, z] = wld(u * HL, v * HW); if (!pip(x, z, P)) continue; let bd = 1e9, q; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const ax = P[j][0], az = P[j][1], vx = P[i][0] - ax, vz = P[i][1] - az, t = clamp(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz || 1), 0, 1), dx = ax + vx * t - x, dz = az + vz * t - z, l = Math.hypot(dx, dz); if (l < bd) { bd = l; q = [dx / (l || 1), dz / (l || 1)]; } } if (!best || bd > best[4]) best = [x, z, q[0], q[1], bd]; } for (const [x, z] of P) { const n = inBox(x, z); if (n && (!best || n[2] > best[4])) best = [x, z, n[0], n[1], n[2]]; } if (best) push(...best, ox, oz); };
  const HALF = [2.25, 1.7, 2.35, 2.22, 3, 5.2], WID = [.88, .74, .86, .91, 1.03, 1.24]; let nb = [], ns = [], nw = [], nc = [];
  const gather = () => { nb = D.blocks(S.x, S.z, 4); ns = solid.near(S.x, S.z, 4, []); nw = walls.near(S.x, S.z, 4, []); nc = traffic.on ? traffic.cars.filter((c) => Math.abs(c.x - S.x) + Math.abs(c.z - S.z) < 13 && Math.abs(c.py - S.y) < 2.5) : []; };
  const collide = () => { for (let it = 0; it < 3; it++) {
    for (const c of nc) { const a = Math.cos(c.h), b = -Math.sin(c.h), l = HALF[c.k], e = WID[c.k], p = (u, v) => [c.x + u * a - v * b, c.z + u * b + v * a]; const n = bump; bump = 0; const x = S.x, z = S.z; poly([p(-l, -e), p(l, -e), p(l, e), p(-l, e)], c.v * a, c.v * b); if (S.x !== x || S.z !== z) c.v *= .4; bump = Math.max(bump, n); }
    for (const o of ns) if (o.r) { if (Math.abs(o.r[0][0] - S.x) + Math.abs(o.r[0][1] - S.z) < 12) poly(o.r); } else { const n = inBox(o[0], o[1], o[2]); if (n) push(o[0], o[1], n[0], n[1], n[2]); }
    for (const q of nw) { if (S.y < q[4] - 1 || S.y > q[4] + 1.2) continue; let vx = q[2] - q[0], vz = q[3] - q[1], hit = false; for (let k = 0; k <= 4 && !hit; k++) hit = !!inBox(q[0] + vx * k / 4, q[1] + vz * k / 4, .1); if (!hit) continue; const l = Math.hypot(vx, vz); let nx = vz / l, nz = -vx / l; const m = wld(0, 0); let e = (m[0] - q[0]) * nx + (m[1] - q[1]) * nz; if (e < 0) { e = -e; nx = -nx; nz = -nz; } const a = nx * fx() + nz * fz(), b = -nx * fz() + nz * fx(), dep = Math.abs(a) * HL + Math.abs(b) * HW + .1 - e; if (dep > 0) push(...wld(-Math.sign(a) * HL, -Math.sign(b) * HW), nx, nz, dep); }
    for (const b of nb) poly(b.r);
  } };
  const wheelAt = (i) => { const f = i < 2 ? WB / 2 : -WB / 2, s = i % 2 ? TRACK : -TRACK; return [S.x + fx() * f - fz() * s, S.z + fz() * f + fx() * s]; };
  // 川・掘割・地図の外・大きな段差には入れない
  const blocked = () => { for (let i = 0; i < 4; i++) { const [x, z] = wheelAt(i); if (x < R.x0 + 4 || x > R.x1 - 4 || z < R.z0 + 4 || z > R.z1 - 4) { S.out = 1; return true; } const h = support(x, z, w[i]); if (w[i] - h > 1.1 || h - w[i] > .8) return true; if (h - hAt(x, z) < .3) { if (D.trenchDepth?.(x, z) > .2) return true; const m = mark(x, z); if (m[1] > .6 && m[0] < -.4) return true; } } return false; };

  // ---- 1コマ進める。inp: gas, brake, steer(-1..1 右が+), hand ----
  const pose = () => { const a = [0, 1, 2, 3].map(wheelAt).map(([x, z], i) => support(x, z, w[i])); return a; };
  function update(dt, inp) {
    if (dt <= 0) return; const v0 = S.v, f = S.v >= 0 ? 1 : -1; let gas = 0, brk = 0; S.out = 0;
    if (S.v > .4) { gas = inp.gas; brk = inp.brake; } else if (S.v < -.4) { gas = -inp.brake; brk = inp.gas; } else gas = inp.gas - inp.brake;
    const pit = Math.atan2((w[0] + w[1] - w[2] - w[3]) / 2, WB), mk = mark(S.x, S.z), dirt = w[0] - hAt(...wheelAt(0)) > .3 ? 0 : (1 - smooth(-.6, .1, mk[0])) * smooth(.2, .5, mk[2]), sp = Math.abs(S.v);
    let F = gas >= 0 ? gas * Math.min(PULL, POWER / Math.max(sp, 1)) : gas * Math.min(4200, 16e3 / Math.max(sp, 1)) * (S.v < -6 ? 0 : 1); F -= f * Math.min(1, sp * 2) * (290 + 1.55 * sp * sp + dirt * (500 + 130 * sp) + (gas ? 0 : 420)); F -= MASS * 9.8 * Math.sin(pit);
    const stop = (brk * GRIP + (inp.hand ? 5 : 0)) * dt; S.v += F / MASS * dt; S.v = Math.abs(S.v) < stop ? 0 : S.v - Math.sign(S.v) * stop; if (!gas && Math.abs(S.v) < .25) S.v = 0;
    const lim = Math.min(MAXST, Math.atan(WB * 4.4 / Math.max(1, S.v * S.v))), want = -inp.steer * lim, rate = (Math.abs(want) < Math.abs(S.st) ? 1.5 : .95) * dt * (inp.fine ? 2 : 1); S.st = clamp(S.st + clamp(want - S.st, -rate, rate), -Math.max(lim, Math.abs(S.st) - 1.8 * dt), Math.max(lim, Math.abs(S.st) - 1.8 * dt));
    gather(); bump = 0; const n = clamp(Math.ceil(Math.abs(S.v) * dt / .22), 1, 5), h = dt / n;
    for (let i = 0; i < n; i++) { const x = S.x, z = S.z, hd = S.h, bx = S.x - fx() * WB / 2 + fx() * S.v * h, bz = S.z - fz() * WB / 2 + fz() * S.v * h; S.h += S.v * Math.tan(S.st) / WB * h; S.x = bx + fx() * WB / 2; S.z = bz + fz() * WB / 2; if (S.v || nc.length) collide(); if (blocked()) { S.x = x; S.z = z; S.h = hd; bump = Math.max(bump, Math.abs(S.v)); S.v *= -.12; break; } }
    S.h = wrap(S.h); S.roll += S.v * dt / .308; S.a = lerp(S.a, (S.v - v0) / dt, 1 - Math.exp(-dt * 10)); S.hit = Math.max(S.hit * Math.exp(-dt * 6), Math.min(1, bump / 8)); S.brake = brk > .05 || inp.hand; S.gear = S.v < -.2 || (gas < 0 && S.v <= .2) ? 'R' : S.v > .2 || gas > 0 ? 'D' : 'P';
    settle(dt, dirt);
  }
  function settle(dt, dirt = 0) { // 車輪は地面に沿い、車体はばねで遅れてついていく
    const g = pose(), j = dirt * Math.min(1, Math.abs(S.v) / 6) * .022; for (let i = 0; i < 4; i++) { const q = S.roll * .308 + (i > 1 ? WB : 0), t = g[i] + j * (Math.sin(q * 2.7 + i * 2.1) + Math.sin(q * 5.3 + i)); if (w[i] > t + .02) { fall[i] += 9.8 * dt; w[i] = Math.max(t, w[i] - Math.max(fall[i] * dt, (w[i] - t) * (1 - Math.exp(-dt * 26)))); if (w[i] <= t + .02) fall[i] = 0; } else { fall[i] = 0; w[i] = lerp(w[i], t, 1 - Math.exp(-dt * 30)); } }
    const y = (w[0] + w[1] + w[2] + w[3]) / 4, p = Math.atan2(w[0] + w[1] - w[2] - w[3], 2 * WB), r = Math.atan2(w[0] + w[2] - w[1] - w[3], 4 * TRACK), ay = S.v * S.v * Math.tan(S.st) / WB; S.y = y; S.pitch = p; S.bank = r;
    const n = Math.max(1, Math.ceil(dt / .012)), h = dt / n; for (let i = 0; i < n; i++) { B.vy += ((y - B.y) * 120 - B.vy * 9) * h; B.y += B.vy * h; B.vp += ((p + S.a * .0085 - B.p) * 95 - B.vp * 8) * h; B.p += B.vp * h; B.vr += ((r + ay * .0135 - B.r) * 70 - B.vr * 7) * h; B.r += B.vr * h; } B.y = clamp(B.y, y - .09, y + .12);
    draw();
  }
  // 路面の傾きは root、ばねの分は body に入れる
  const E = new THREE.Euler(0, 0, 0, 'YZX'); function draw() { M.root.position.set(S.x, S.y, S.z); E.set(S.bank, S.h, S.pitch); M.root.quaternion.setFromEuler(E); M.body.position.y = B.y - S.y; M.body.rotation.set(B.r - S.bank, 0, B.p - S.pitch, 'YZX'); const c = Math.cos(S.bank); M.wheels([0, 1, 2, 3].map((i) => (w[i] - S.y - (i < 2 ? 1 : -1) * Math.tan(S.pitch) * WB / 2 + (i % 2 ? 1 : -1) * Math.tan(S.bank) * TRACK) * c), S.st, S.roll); }
  function place(x, z, h, y) { S.x = x; S.z = z; S.h = h; S.v = S.st = S.a = 0; y ??= hAt(x, z); for (let i = 0; i < 4; i++) { w[i] = support(...wheelAt(i), y + .3); fall[i] = 0; } S.y = B.y = (w[0] + w[1] + w[2] + w[3]) / 4; B.vy = B.vp = B.vr = 0; B.p = Math.atan2(w[0] + w[1] - w[2] - w[3], 2 * WB); B.r = Math.atan2(w[0] + w[2] - w[1] - w[3], 4 * TRACK); settle(.016); C.yaw = S.h - Math.PI / 2; C.off = C.offp = 0; }
  // いちばん近い車道の左車線に置き直す。向きは今の向きに近い側
  const clearAt = (x, z, h, y) => { const o = { ...S }; S.x = x; S.z = z; S.h = h; S.y = y; for (let i = 0; i < 4; i++) w[i] = y; gather(); S.v = 0; collide(); let ok = Math.hypot(S.x - x, S.z - z) < .02 && !blocked(); if (ok) { const g = [0, 1, 2, 3].map((i) => support(...wheelAt(i), y + .3)); ok = Math.abs(g[0] + g[2] - g[1] - g[3]) < .3 && Math.abs(g[0] + g[3] - g[1] - g[2]) < .16; } Object.assign(S, o); return ok; };
  function toRoad(x = S.x, z = S.z, h = S.h) { const L = [], o = []; for (const e of traffic.E) { if (e.L < 7) continue; for (let s = 1; s < e.L; s += 5) { at(e, s, 0, o); const d = Math.hypot(o[0] - x, o[2] - z); if (d < 260) L.push([d + (o[3] * Math.cos(h) - o[4] * Math.sin(h) < 0 ? 5 : 0), o[0], o[2], Math.atan2(-o[4], o[3]), o[1]]); } } L.sort((a, b) => a[0] - b[0]); const keep = [...w]; for (const q of L.slice(0, 160)) if (clearAt(q[1], q[2], q[3], q[4])) { place(q[1], q[2], q[3], q[4]); return true; } keep.forEach((v, i) => { w[i] = v; }); return false; }

  // ---- カメラ ----
  const eye = new THREE.Vector3(), q0 = new THREE.Quaternion(), qy = new THREE.Quaternion(), ev = new THREE.Euler(0, 0, 0, 'YXZ');
  function camera(dt, aspect) { // 位置と向き(yaw,pitch,roll)を返す
    C.hold = Math.max(0, C.hold - dt); if (C.hold <= 0 && Math.abs(S.v) > 1.5) { const k = 1 - Math.exp(-dt * 2.2); C.off = lerp(C.off, 0, k); C.offp = lerp(C.offp, 0, k); } const k = S.hit * .05, t = U.uTime.value; 
    if (C.view) { M.root.updateMatrixWorld(true); eye.set(WB / 2 - .97, 1.54, .385); M.body.localToWorld(eye); M.body.getWorldQuaternion(q0); ev.set(-.07 + clamp(C.offp, -.9, .9), -Math.PI / 2 + C.off + S.st * .25, 0); q0.multiply(qy.setFromEuler(ev)); ev.setFromQuaternion(q0); return { p: eye, yaw: ev.y, pitch: ev.x + Math.sin(t * 60) * k * .3, roll: ev.z, fov: aspect < 1 ? 78 : 64, near: .1 }; }
    const to = S.h - Math.PI / 2; C.yaw += wrap(to - C.yaw) * (1 - Math.exp(-dt * clamp(1 + Math.abs(S.v) * .35, 1, 4.5))); const yaw = C.yaw + C.off, p = clamp(.17 - C.offp, -.02, 1.2), cp = Math.cos(p), sx = Math.sin(yaw) * cp, sz = Math.cos(yaw) * cp, sy = Math.sin(p), y0 = B.y + 1.9; let d = C.d * (aspect < 1 ? 1.5 : 1);
    for (let s = 2.5; s < d; s += .5) { const x = S.x + sx * s, z = S.z + sz * s, y = y0 + sy * s, b = D.hit(x, z); if (b && b.g + b.h > y - .3) { d = Math.max(3.2, s - .7); break; } } C.dd = C.dd === undefined || d < C.dd ? d : lerp(C.dd, d, 1 - Math.exp(-dt * 3)); d = C.dd;
    eye.set(S.x + sx * d, y0 + sy * d, S.z + sz * d); let top = 1e9; for (const q of decks.cell(eye.x, eye.z) || []) { const h = onDeck(q, eye.x, eye.z); if (h !== null) { if (h < y0 + .5) eye.y = Math.max(eye.y, h + .6); else if (h - 1.3 < eye.y) top = Math.min(top, h - 1.4); } } eye.y = Math.max(Math.min(eye.y, top), hAt(clamp(eye.x, R.x0, R.x1), clamp(eye.z, R.z0, R.z1)) + .6);
    return { p: eye, yaw, pitch: Math.atan2(y0 - eye.y, Math.hypot(S.x - eye.x, S.z - eye.z)) - .075 + Math.sin(t * 60) * k * .25, roll: 0, fov: 52 + Math.abs(S.v) * .22, near: null };
  }
  const inv = new THREE.Matrix4(), r2 = new THREE.Ray(), bx = new THREE.Box3(new THREE.Vector3(-M.back, 0, -HW), new THREE.Vector3(M.front, M.height, HW)), hp = new THREE.Vector3();
  // 夜の前照灯。影なしの灯り1つで両側を兼ねる
  const lamp = new THREE.SpotLight(0xfff1dc, 0, 75, .52, .85, 1.6); lamp.position.set(M.front - .1, 1.9, 0); lamp.target.position.set(M.front + 15, 0, 0); M.root.add(lamp, lamp.target);
  function show(cam) { const n = U.uNight.value, on = S.on && n > .15 ? 1 : 0, d = cam.position.distanceTo(M.root.position), cock = S.on && C.view === 1; M.light.head.value = on; M.light.brake.value = S.on && S.brake ? 1 : 0; M.light.inn.value = lerp(cock ? 2.6 : .9, cock ? .16 : .1, n) * (1 - .35 * smooth(16, 2, state.el) * (1 - n)); lamp.intensity = on * 620; M.lod(d, cock); if (d < 14) M.dash(S.x, S.z, R, S.h, Math.abs(S.v) * 3.6, S.gear, state.hour, 1 - n); }
  return { S, C, update, settle, place, toRoad, camera, show, collide, support, clearAt, get obstacle() { return { x: S.x + fx() * CX, z: S.z + fz() * CX, y: S.y, h: S.h, v: S.v, hl: HL, hw: HW }; }, pick(ray) { inv.copy(M.root.matrixWorld).invert(); r2.copy(ray.ray).applyMatrix4(inv); const p = r2.intersectBox(bx, hp); return p ? p.distanceTo(r2.origin) : null; } };
}
