// 1棟ずつの設計図。同じ手順で、いつも描く形(G)と、近くだけの細部(N)を作る
import * as THREE from 'three';
import { D, rng, hex, hAt, clamp, pip } from './util.js';
import { M, T } from './bldg-mat.js';

export const KIND = ['house', 'shed', 'hshop', 'aptL', 'apt', 'hotel', 'office', 'shop', 'factory', 'logi', 'school', 'clinic', 'green', 'farm', 'garage', 'temple', 'kinder', 'roofonly'];
export let AH = 3200; const AW = 2048;
// bldg.bin を読む（作り方は tools/bldg/make.py）
export function parseBuildings(buf) {
  const h = new Int32Array(buf, 0, 4), n = h[0], nv = h[1], np = h[2], S = 16; AH = h[3]; let q = 16; const m = new Int16Array(buf, q, n * S); q += n * S * 2; const v = new Int16Array(buf, q, nv * 2); q += nv * 4; const p = new Int16Array(buf, q, np * 4); q += np * 8; const e = new Uint8Array(buf, q, nv * 2); q += nv * 2; const pk = new Uint8Array(buf, q, np), out = [];
  for (let i = 0, o = 0, w = 0; i < n; i++) {
    const k = i * S, r = [], ed = []; for (let j = 0; j < m[k]; j++, o++) { r.push([v[o * 2] / 20, v[o * 2 + 1] / 20]); ed.push([e[o * 2] / 4, e[o * 2 + 1] / 10]); }
    const an = m[k + 8] / 1e4, c = Math.cos(an), s = Math.sin(an), u0 = r[0][0] * c + r[0][1] * s, v0 = -r[0][0] * s + r[0][1] * c, P = []; for (let j = 0; j < m[k + 5]; j++, w++) P.push([pk[w], u0 + p[w * 4] / 20, u0 + p[w * 4 + 1] / 20, v0 + p[w * 4 + 2] / 20, v0 + p[w * 4 + 3] / 20]);
    let cx = 0, cz = 0, a = 0; r.forEach((t, j) => { const z = r[(j + 1) % r.length]; cx += t[0] / r.length; cz += t[1] / r.length; a += t[0] * z[1] - z[0] * t[1]; }); const f = m[k + 7], rg = m[k + 11] & 65535, bo = m[k + 12] & 65535, kf = m[k + 13] & 65535, sq = (t) => (t / 255) ** 2;
    out.push({ i, r, ed, parts: P, an, c, s, h: m[k + 1] / 10, g: m[k + 2] / 10, use: m[k + 3], st: m[k + 4], front: m[k + 6], sty: f & 7, era: f >> 3 & 3, sub: f >> 5 & 31, ax: m[k + 9], ay: m[k + 10], rc: [sq(rg & 255), sq(rg >> 8), sq(bo & 255)], old: (bo >> 8) / 255, k0: KIND[kf & 255], fl: kf >> 8, grp: m[k + 14], fd: m[k + 15] / 10, cx, cz, a: Math.abs(a) / 2 });
  } return out;
}

const soft = (h, k = .42) => { const c = hex(h), l = c[0] * .3 + c[1] * .59 + c[2] * .11; return c.map((x) => x + (l - x) * k); }, cl = (a, k) => a.map((h) => soft(h, k)), pick = (R, a) => a[(R() * a.length) | 0], mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k], mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const lum = (c) => c[0] * .3 + c[1] * .59 + c[2] * .11;
// 外壁の色
const NEW = cl([0xecebe6, 0xf0efec, 0xe6e4de, 0xefeeea, 0xdfdcd3, 0xcfcac0, 0xb9b3a8, 0x8f8b85, 0x6a6b6d, 0x47494c, 0xefedea, 0x465062, 0xa9a39a, 0xc7b9a2, 0xe9e6dd, 0xd8d2c6, 0xf1f0ee, 0xe3e1db, 0xc9c5be, 0x7d766d]), ACC = cl([0x8a5f3c, 0xa5764b, 0x6e4a30, 0x3a3b3d, 0x8c8880, 0x7c5a48, 0x4a4a4c, 0x9a7350]);
const MID = cl([0xe9dfcb, 0xe3d6bf, 0xefe7d8, 0xd9c9ae, 0xeae4da, 0xcbb798, 0xd8cbb9, 0xe6ddd0, 0xf0ebe0, 0xcfc4b4]), LOW = cl([0xa98363, 0xb79a7b, 0x8e6b52, 0xc2a98a, 0x9b8f82, 0x7b6a5c, 0xad8f74, 0xc9b79e]);
const SHO = cl([0xe6dfd0, 0xdcd3c0, 0xcfc5b2, 0xe9e4d8, 0xd5cdbd, 0xc9bda6, 0xc4c9c1, 0xd9c8bb, 0xe3dccd, 0xb9ad99]), PLA = cl([0xe6dfd0, 0xd9cdb5, 0xcdbd9f, 0xe9e4d8, 0xc9b796]), WOD = cl([0x4b3b2e, 0x3b3029, 0x5c4736, 0x6b5744]);
const APT = cl([0xb59f86, 0xc9b9a3, 0xe2dcd0, 0xa68b72, 0xd8cfc0, 0xece8df, 0xbfae98, 0x9c8a7a]), SHOP = cl([0xf0f0ec, 0xe7e5df, 0xdfe2e4, 0xf3f1ec, 0xd3cdc2, 0xc4c8cb, 0x55585c, 0xe2d9c8]), FAC = cl([0xdfe3e4, 0xcfd6d8, 0xe6e5df, 0xc3cdd0, 0xd8d8d0, 0xb9c6cb, 0xe9e9e6, 0xcbd3c9]);
const SASH = { w: hex(0xe8e8e6), s: hex(0xa9adb0), b: hex(0x2b2c2e), z: hex(0x5b4636) }, WHITE = hex(0xe9e8e4), ALU = hex(0xb4b8bb), CONC = hex(0xa8a69f), DARK = hex(0x34363a);
const DOORC = cl([0x6b4226, 0x8a5a34, 0x4a2f20, 0x2f3134, 0x9a6b42, 0x6f6f6e, 0x39424e, 0x7a4b2c]);
const ROOFC = cl([0x3c3f44, 0x44423f, 0x35383c, 0x55504a]);

// 輪郭を d だけ内側へ
export function inset(r, d) { const n = r.length, o = []; for (let i = 0; i < n; i++) { const a = r[(i + n - 1) % n], b = r[i], c = r[(i + 1) % n]; let ux = b[0] - a[0], uz = b[1] - a[1], vx = c[0] - b[0], vz = c[1] - b[1]; const lu = Math.hypot(ux, uz) || 1, lv = Math.hypot(vx, vz) || 1, n1 = [uz / lu, -ux / lu], n2 = [vz / lv, -vx / lv], mx = n1[0] + n2[0], mz = n1[1] + n2[1], q = mx * mx + mz * mz, k = q > .2 ? Math.min(2 / q, 1.7) : 1; o.push([b[0] + mx * d * k, b[1] + mz * d * k]); } return o; }
const EF = (a, c, i = 0) => { const dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz) || 1e-6; return { x: a[0], z: a[1], tx: dx / L, tz: dz / L, nx: -dz / L, nz: dx / L, L, i }; };
const edges = (r) => r.map((a, i) => EF(a, r[(i + 1) % r.length], i));
const at = (e, s, o, y) => [e.x + e.tx * s + e.nx * o, y, e.z + e.tz * s + e.nz * o];
const sub = (e, s0, s1, o = 0) => { const p = at(e, s0, o, 0); return { ...e, x: p[0], z: p[2], L: s1 - s0 }; };
const flip = (e, s0, s1, o) => { const p = at(e, s1, o, 0); return { x: p[0], z: p[2], tx: -e.tx, tz: -e.tz, nx: -e.nx, nz: -e.nz, L: s1 - s0, i: e.i }; };
const side = (e, s, o0, o1, sg) => { const a = at(e, s, sg > 0 ? o1 : o0, 0), c = at(e, s, sg > 0 ? o0 : o1, 0); return EF([a[0], a[2]], [c[0], c[2]], e.i); };

// 部品 ------------------------------------------------------------
const alu = (N, c = ALU, r = 90) => { N.c3(c); N.mat(T.plain, 0, 1, r); };
const pl = (N, c, r = 150) => { N.c3(c); N.mat(T.plain, 0, 0, r); };
// 窓: G にガラス面、N にサッシの枠・水切り
function win(C, e, s, y, w, h, o = {}) {
  const { G, N } = C, col = o.c || C.sash, t = o.t || (w > 1.0 ? T.slide : T.fix), S = (C.R() * 255) | 0, z = (C.R() * 15) | 0; if (G) { G.D = 60; G.c3(col).open(e, s, y, w, h, o.o ?? .012, t, S, z * 16 + 1, o.lit ?? 118); }
  if (N) { alu(N, col, 110); const f = .032, d = .045 + (o.o || 0), k = .05; N.box(e, s, s + k, 0, d, y, y + h, 7).box(e, s + w - k, s + w, 0, d, y, y + h, 7).box(e, s + k, s + w - k, 0, d, y + h - k, y + h, 17).box(e, s + k, s + w - k, 0, d + .012, y, y + f + .015, 9); if (t === T.slide) { const n = w > 2.9 ? 4 : 2, p = (w - .1) / n; for (let i = 1; i < n; i++) N.box(e, s + .05 + p * i - .018, s + .05 + p * i + .018, 0, d - .018, y + k, y + h - k, 7); } if (o.sill !== 0 && h < 1.8) N.box(e, s - .03, s + w + .03, 0, .075, y - .03, y, 15);
    if (o.shut) { N.box(e, s - .05, s + w + .05, 0, .17, y + h, y + h + .22, 23); N.box(e, s - .05, s, 0, .075, y, y + h, 7).box(e, s + w, s + w + .05, 0, .075, y, y + h, 7); } if (o.grid) { const n = Math.round(w / .12); for (let i = 0; i <= n; i++) N.box(e, s + (w - .02) * i / n, s + (w - .02) * i / n + .02, .07, .09, y - .02, y + h + .02, 7); N.box(e, s, s + w, .065, .095, y + .1, y + .13, 9).box(e, s, s + w, .065, .095, y + h - .13, y + h - .1, 9); } if (o.hood) N.box(e, s - .08, s + w + .08, 0, .28, y + h + .06, y + h + .10, 31); }
}
const acu = (N, e, s, y, o = .32, R = 0) => { N.c3(hex(0xdedbd0)); N.mat(T.plain, 0, 0, 120); N.box(e, s, s + .8, o - .28, o, y + .06, y + .62, 14); N.c3(hex(0xdedbd0)).open(e, s, y + .06, .8, .56, o, T.ac, R); pl(N, hex(0x55565a)); N.box(e, s + .08, s + .16, o - .28, o, y, y + .06, 7).box(e, s + .64, s + .72, o - .28, o, y, y + .06, 7); };
const duct = (N, e, s, y0, y1, c) => { pl(N, c, 130); N.box(e, s, s + .075, 0, .065, y0, y1, 15); };
const pipe = (N, e, s, y0, y1, c, o = .05) => { pl(N, c, 110); N.box(e, s, s + .06, o, o + .06, y0, y1, 47); };
const lamp = (N, e, s, y, o = 0) => { alu(N, DARK, 100); N.box(e, s, s + .12, o, o + .09, y, y + .2, 14); N.c3(WHITE).open(e, s + .01, y + .02, .1, .16, o + .092, T.lamp, 0, 0, 255); };
// バルコニー。 st: 0 壁, 1 縦格子, 2 ガラス, 3 パネル+笠木
function balcony(C, e, s0, s1, dep, y, st, c, k, S = 0, o = {}) {
  const { G, N } = C, H = o.h || 1.1, L = s1 - s0, th = .2, base = y - (o.drop ?? .24), v0 = C.g; const sL = o.ends === 0 ? [] : [[side(e, s0, 0, dep, -1), 2], [side(e, s1, 0, dep, 1), 4]];
  if (G) {
    G.D = 110; G.c3(mul(c, .94)); G.mat(k, S, 0, 0); G.box(e, s0, s1, 0, dep, base, y, st === 0 ? 24 : 31, v0); const top = y + H;
    if (st === 0) { G.face(e, s0, s1, base, top, dep, v0); G.face(flip(e, s0, s1, dep - .12), 0, L, y, top, 0, v0); for (const [f, m] of sL) { G.face(f, 0, f.L, base, top, 0, v0); G.face(flip(f, 0, f.L, -.12), 0, f.L, y, top, 0, v0); } }
    else { const K = [T.bars, T.bars, T.gpanel, T.gpanel][st], gc = st === 1 ? (o.rail || ALU) : st === 2 ? hex(0x9fb4b3) : (o.rail || c); G.c3(gc).open(e, s0, y, L, H, dep, K, S, 0, 0); G.open(flip(e, s0, s1, dep), 0, y, L, H, 0, K, S, 0, 0); for (const [f] of sL) { G.open(f, 0, y, f.L, H, 0, K, S, 0, 0); G.open(flip(f, 0, f.L, 0), 0, y, f.L, H, 0, K, S, 0, 0); } }
  }
  if (N) { alu(N, o.rail || (st === 0 ? C.sash : ALU), 110); const top = y + H; N.box(e, s0 - .02, s1 + .02, dep - .13, dep + .02, top, top + .035, 31); for (const [f] of sL) N.box(f, 0, f.L, -.13, .02, top, top + .035, 31); if (st === 0 && o.hand !== 0) { N.box(e, s0 + .05, s1 - .05, dep - .08, dep - .04, top + .16, top + .2, 31); for (let i = 0, n = Math.max(1, Math.round(L / 1.2)); i <= n; i++) N.box(e, s0 + .05 + (L - .14) * i / n, s0 + .09 + (L - .14) * i / n, dep - .08, dep - .04, top, top + .16, 39); } if (st === 1 || st === 2) for (let i = 0, n = Math.max(1, Math.round(L / 1.25)); i <= n; i++) N.box(e, s0 + (L - .05) * i / n, s0 + (L - .05) * i / n + .05, dep - .05, dep + .008, y, top, 47); }
}
// 斜め屋根の高さと面 -----------------------------------------------
class Roof {
  constructor(b, E, pit) { this.b = b; this.E = E; this.pit = pit; this.P = b.parts.filter((p) => p[0] < 8); this.sp = Math.min(pit * .55, .22); const r = b.r; let u0 = 1e9, v0 = 1e9; for (const p of r) { u0 = Math.min(u0, p[0] * b.c + p[1] * b.s); v0 = Math.min(v0, -p[0] * b.s + p[1] * b.c); } this.u0 = u0; this.v0 = v0; }
  loc(x, z) { return [x * this.b.c + z * this.b.s, -x * this.b.s + z * this.b.c]; }
  w(u, v, y) { const b = this.b; return [u * b.c - v * b.s, y, u * b.s + v * b.c]; }
  ph(p, u, v) { const [t, a, c, d, e] = p; if (u < a - .06 || u > c + .06 || v < d - .06 || v > e + .06) return -1; const du = Math.max(0, Math.min(u - a, c - u)), dv = Math.max(0, Math.min(v - d, e - v)), s = this.sp; switch (t) { case 0: return .1; case 1: return Math.min(du, dv) * this.pit; case 2: return dv * this.pit; case 3: return du * this.pit; case 4: return Math.max(0, c - u) * s; case 5: return Math.max(0, e - v) * s; case 6: return Math.max(0, u - a) * s; default: return Math.max(0, v - d) * s; } }
  y(x, z) { const [u, v] = this.loc(x, z); let m = -1; for (const p of this.P) m = Math.max(m, this.ph(p, u, v)); return this.E + Math.max(0, m); }
  // 壁の上端が折れる位置（棟や部品の境目を横切るところ）
  breaks(e) { const o = [], [u0, v0] = this.loc(e.x, e.z), du = e.tx * this.b.c + e.tz * this.b.s, dv = -e.tx * this.b.s + e.tz * this.b.c; const cut = (a, d, k) => { if (Math.abs(d) > .2) { const s = (k - a) / d; if (s > .05 && s < e.L - .05) o.push(s); } }; for (const [t, a, c, d, f] of this.P) { cut(u0, du, a); cut(u0, du, c); cut(v0, dv, d); cut(v0, dv, f); if (t === 2 || t === 1) cut(v0, dv, (d + f) / 2); if (t === 3 || t === 1) cut(u0, du, (a + c) / 2); if (t === 1) { const w = Math.min(c - a, f - d) / 2; cut(u0, du, a + w); cut(u0, du, c - w); cut(v0, dv, d + w); cut(v0, dv, f - w); } } return o; }
  max(p) { const [t, a, c, d, e] = p; return this.E + (t === 0 ? .1 : t === 1 ? Math.min(c - a, e - d) / 2 * this.pit : t === 2 ? (e - d) / 2 * this.pit : t === 3 ? (c - a) / 2 * this.pit : t === 4 || t === 6 ? (c - a) * this.sp : (e - d) * this.sp); }
}
// 屋根の写真の上の位置
const uvA = (b, u, v, u0, v0) => [clamp((b.ax + 1 + (u - u0) * 2) / AW, 0, 1) * 65535, clamp((b.ay + 1 + (v - v0) * 2) / AH, 0, 1) * 65535];
function rpoly(G, R, pts, tu, tv) { // pts: [u,v,y], 模様は 軒方向 tu / 勾配方向 tv
  const b = R.b, n = pts.length, W = pts.map((p) => R.w(p[0], p[1], p[2])); const a = W[0], c = W[1], d = W[n - 1]; let ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2], nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const sg = ny < 0 ? -1 : 1; nx *= sg; ny *= sg; nz *= sg; G.grow(n); const o = G.n; pts.forEach((p, i) => { if (b.ax >= 0) { const q = uvA(b, p[0], p[1], R.u0, R.v0); G.W = q[0]; G.H = q[1]; } const x = W[i]; G.v(x[0], x[1], x[2], nx, ny, nz, tu(p), tv(p)); }); for (let i = 1; i < n - 1; i++) if (sg > 0) G.tri3(o, o + i, o + i + 1); else G.tri3(o, o + i + 1, o + i);
}
function pitched(C, R, k, trim) {
  const { G, N, b } = C, { E, pit, sp } = R, seed = C.seed, ph = b.ax >= 0;
  if (G) { G.D = 120; G.c3(C.roofC); G.mat(k, seed, 0, ph ? 0 : 1); }
  R.P.forEach((p, idx) => {
    const [t, a, c, d, e] = p, um = (a + c) / 2, vm = (d + e) / 2, W = c - a, H = e - d, sl = Math.sqrt(1 + pit * pit), ss = Math.sqrt(1 + sp * sp), top = R.max(p); if (!G) return;
    const U = (q) => q[0], V = (q) => q[1]; if (t === 0) { const y = E + .1; G.mat(M.sheet, seed, 0, ph ? 0 : 1); rpoly(G, R, [[a, e, y], [c, e, y], [c, d, y], [a, d, y]], U, V); G.mat(k, seed, 0, ph ? 0 : 1); return; }
    if (t === 1) { const m = Math.min(W, H) / 2, r0 = W >= H ? [a + m, vm, top] : [um, d + m, top], r1 = W >= H ? [c - m, vm, top] : [um, e - m, top]; const A = [a, d, E], B = [c, d, E], Cc = [c, e, E], Dd = [a, e, E]; if (W >= H) { rpoly(G, R, [Dd, Cc, r1, r0], U, (q) => (e - q[1]) * sl); rpoly(G, R, [B, A, r0, r1], U, (q) => (q[1] - d) * sl); rpoly(G, R, [Cc, B, r1], V, (q) => (c - q[0]) * sl); rpoly(G, R, [A, Dd, r0], V, (q) => (q[0] - a) * sl); } else { rpoly(G, R, [Cc, B, r0, r1], V, (q) => (c - q[0]) * sl); rpoly(G, R, [A, Dd, r1, r0], V, (q) => (q[0] - a) * sl); rpoly(G, R, [Dd, Cc, r1], U, (q) => (e - q[1]) * sl); rpoly(G, R, [B, A, r0], U, (q) => (q[1] - d) * sl); } }
    else if (t === 2) { rpoly(G, R, [[a, e, E], [c, e, E], [c, vm, top], [a, vm, top]], U, (q) => (e - q[1]) * sl); rpoly(G, R, [[c, d, E], [a, d, E], [a, vm, top], [c, vm, top]], U, (q) => (q[1] - d) * sl); }
    else if (t === 3) { rpoly(G, R, [[c, e, E], [c, d, E], [um, d, top], [um, e, top]], V, (q) => (c - q[0]) * sl); rpoly(G, R, [[a, d, E], [a, e, E], [um, e, top], [um, d, top]], V, (q) => (q[0] - a) * sl); }
    else { const y = (u, v) => E + R.ph(p, u, v), f = t === 4 ? (q) => (c - q[0]) * ss : t === 5 ? (q) => (e - q[1]) * ss : t === 6 ? (q) => (q[0] - a) * ss : (q) => (q[1] - d) * ss; rpoly(G, R, [[a, e, y(a, e)], [c, e, y(c, e)], [c, d, y(c, d)], [a, d, y(a, d)]], t === 4 || t === 6 ? V : U, f); }
  });
  if (N && trim) trims(C, R, k, trim);
}
// 軒先・破風・軒裏・雨どい・棟
function trims(C, R, k, o) {
  const { N, b } = C, ov = o.ov, tc = o.c || WHITE, gc = o.g || tc, th = k === M.kawara ? .20 : .16; const inside = (u, v, y, me) => R.P.some((p, i) => i !== me && p[0] !== 0 && R.ph(p, u, v) >= 0 && R.E + R.ph(p, u, v) > y - .02);
  R.P.forEach((p, idx) => {
    const [t, a, c, d, e] = p; if (t === 0) { const cs = [[a, e], [c, e], [c, d], [a, d]]; cs.forEach((q, i) => { const w = cs[(i + 1) % 4], m = [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; if (inside(m[0], m[1], R.E + .1, idx)) return; const A = R.w(...q, 0), B = R.w(...w, 0), f = EF([A[0], A[2]], [B[0], B[2]]); pl(N, tc, 130); N.box(f, 0, f.L, -ov - .02, .02, R.E - .1, R.E + .16, 27); }); return; }
    const cor = [[a, e], [c, e], [c, d], [a, d]], Y = (q) => R.E + Math.max(0, R.ph(p, q[0], q[1]));
    for (let i = 0; i < 4; i++) {
      const q = cor[i], w = cor[(i + 1) % 4], mid = [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2], y0 = Y(q), y1 = Y(w), ym = Y(mid), n = 6; const A = R.w(...q, 0), B = R.w(...w, 0), f = EF([A[0], A[2]], [B[0], B[2]]), eave = Math.abs(ym - R.E) < .02 && Math.abs(y0 - y1) < .02;
      // ほかの部品の屋根にもぐっている区間は省く
      let s0 = -1; const seg = []; for (let j = 0; j <= n; j++) { const h = (j + .5) / n, x = q[0] + (w[0] - q[0]) * h, z = q[1] + (w[1] - q[1]) * h, hid = j === n || inside(x, z, Y([x, z]), idx); if (!hid && s0 < 0) s0 = j; if (hid && s0 >= 0) { seg.push([s0 / n * f.L, j / n * f.L]); s0 = -1; } }
      for (const [x0, x1] of seg) {
        if (eave) { pl(N, tc, 130); N.box(f, x0, x1, -.02, .012, R.E - th, R.E + .01, 1); pl(N, o.soffit || mul(WHITE, .9), 180); const P = (s, o_, y) => at(f, s, o_, y); N.quad(P(x0, -ov - .03, R.E - th), P(x1, -ov - .03, R.E - th), P(x1, .012, R.E - th), P(x0, .012, R.E - th)); pl(N, gc, 100); N.box(f, x0, x1, .012, .115, R.E - .13, R.E - .035, 23); alu(N, mul(gc, .45), 120); N.box(f, x0, x1, .03, .1, R.E - .06, R.E - .05, 8); }
        else { // けらば（または片流れの高い側・側面）
          const pts = [x0]; if (Math.abs(ym - (y0 + y1) / 2) > .05) pts.push(f.L / 2); pts.push(x1); for (let j = 0; j < pts.length - 1; j++) { const u0 = pts[j], u1 = pts[j + 1]; if (u1 - u0 < .05) continue; const g = (s) => { const h = s / f.L; return Y([q[0] + (w[0] - q[0]) * h, q[1] + (w[1] - q[1]) * h]); }, h0 = g(u0), h1 = g(u1); pl(N, tc, 130); N.quad(at(f, u0, .02, h0 - th - .03), at(f, u1, .02, h1 - th - .03), at(f, u1, .02, h1 + .03), at(f, u0, .02, h0 + .03)); N.quad(at(f, u0, .02, h0 + .03), at(f, u1, .02, h1 + .03), at(f, u1, -.09, h1 + .035), at(f, u0, -.09, h0 + .035)); pl(N, o.soffit || mul(WHITE, .9), 180); const d2 = -ov - .03; N.quad(at(f, u0, d2, h0 - th), at(f, u1, d2, h1 - th), at(f, u1, .02, h1 - th), at(f, u0, .02, h0 - th)); }
        }
      }
    }
    if (t > 3) return; const um = (a + c) / 2, vm = (d + e) / 2, W = c - a, H = e - d, m = Math.min(W, H) / 2, top = R.max(p), cap = (p0, p1, w, h) => { N.bar(p0, p1, w, h); }; const kw = k === M.kawara || k === M.ftile; N.c3(mul(C.ridge || C.roofC, kw ? .8 : .85)); N.mat(kw ? M.sheet : T.plain, 0, kw ? 0 : 1, kw ? 1 : 110); const rw = k === M.kawara ? .11 : .09, rh = k === M.kawara ? .13 : .035, y = top + rh * .6;
    const r0 = t === 1 ? (W >= H ? [a + m, vm] : [um, d + m]) : t === 2 ? [a, vm] : [um, d], r1 = t === 1 ? (W >= H ? [c - m, vm] : [um, e - m]) : t === 2 ? [c, vm] : [um, e]; const clip = (p0, p1, y0, y1) => { let s = 0, f = 1; for (let i = 0; i < 8 && inside(p0[0] + (p1[0] - p0[0]) * (s + .02), p0[1] + (p1[1] - p0[1]) * (s + .02), y0 + (y1 - y0) * s, idx); i++) s += .125; for (let i = 0; i < 8 && inside(p0[0] + (p1[0] - p0[0]) * (f - .02), p0[1] + (p1[1] - p0[1]) * (f - .02), y0 + (y1 - y0) * f, idx); i++) f -= .125; if (f - s > .1) { const L = (h) => R.w(p0[0] + (p1[0] - p0[0]) * h, p0[1] + (p1[1] - p0[1]) * h, y0 + (y1 - y0) * h); cap(L(s), L(f), rw, rh); } };
    if (Math.hypot(r1[0] - r0[0], r1[1] - r0[1]) > .2) { clip(r0, r1, y, y); if (k === M.kawara && t > 1) for (const q of [r0, r1]) { const w = R.w(q[0], q[1], top); N.box(EF([w[0] - b.c * .16, w[2] - b.s * .16], [w[0] + b.c * .16, w[2] + b.s * .16]), 0, .32, -.16, .16, top - .1, top + .42, 47); } }
    if (t === 1) { const E = R.E + rh * .5; if (W >= H) { clip([a, d], r0, E, y); clip([a, e], r0, E, y); clip([c, d], r1, E, y); clip([c, e], r1, E, y); } else { clip([a, d], r0, E, y); clip([c, d], r0, E, y); clip([a, e], r1, E, y); clip([c, e], r1, E, y); } }
  });
}
// 平らな屋根（写真を貼る）と立ち上がり
let TV = [];
function flat(C, r, y, k, o = {}) {
  const { G, b } = C; if (!G) return; const tri = THREE.ShapeUtils.triangulateShape(r.map((p) => new THREE.Vector2(p[0], p[1])), []); let u0 = 1e9, v0 = 1e9; for (const p of b.r) { u0 = Math.min(u0, p[0] * b.c + p[1] * b.s); v0 = Math.min(v0, -p[0] * b.s + p[1] * b.c); } G.D = 120; G.c3(o.c || C.roofC); G.mat(k, C.seed, 0, b.ax >= 0 && !o.c ? 0 : 1); G.grow(r.length); const n = G.n; for (const p of r) { const u = p[0] * b.c + p[1] * b.s, v = -p[0] * b.s + p[1] * b.c, q = b.ax >= 0 ? uvA(b, u, v, u0, v0) : [0, 0]; G.W = q[0]; G.H = q[1]; G.v(p[0], y, p[1], 0, 1, 0, o.rot ? v : u, o.rot ? u : v); }
  for (const [i, j, l] of tri) { const s = (r[j][0] - r[i][0]) * (r[l][1] - r[i][1]) - (r[j][1] - r[i][1]) * (r[l][0] - r[i][0]); if (s > 0) G.tri3(n + i, n + l, n + j); else G.tri3(n + i, n + j, n + l); }
}
function parapet(C, r, top, d, m, t = .2) { // 屋上のふちの内側と笠木
  const { G } = C, q = inset(r, t); if (!G) return; G.D = 110; r.forEach((a, i) => { const j = (i + 1) % r.length, c = r[j], x = q[j], w = q[i]; if (Math.hypot(c[0] - a[0], c[1] - a[1]) < .05) return; G.c3(C.cope || ALU); G.mat(T.plain, 0, 1, 120); G.quad([a[0], top, a[1]], [c[0], top, c[1]], [x[0], top, x[1]], [w[0], top, w[1]]); G.c3(mul(m.c, .85)); G.mat(m.k, C.seed, 0, 0); G.quad([x[0], top - d, x[1]], [w[0], top - d, w[1]], [w[0], top, w[1]], [x[0], top, x[1]]); });
}
// 壁。 m: {k,c}, z: 切り替え [{s0,s1,y0,y1,m}] （下から順に優先）
function wall(C, e, y0, y1, m, o = {}) {
  const { G } = C; if (!G || e.L < .02) return; G.D = C.dirt; const v0 = C.g, fd = o.fd ?? C.fd, u = (e.i * 1.37) % 3; const put = (s0, s1, a, b, q) => { if (s1 - s0 < .01 || b - a < .01) return; G.c3(q.c); G.mat(q.k, C.seed + (q.s || 0), 0, a < v0 + .05 ? fd : 0); G.face(e, s0, s1, a, b, o.o || 0, v0, u); };
  if (!o.zone) return put(0, e.L, y0, y1, m); const xs = [0, e.L], ys = [y0, y1]; for (const z of o.zone) { xs.push(clamp(z.s0 ?? 0, 0, e.L), clamp(z.s1 ?? e.L, 0, e.L)); ys.push(clamp(z.y0 ?? y0, y0, y1), clamp(z.y1 ?? y1, y0, y1)); } xs.sort((a, b) => a - b); ys.sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++) { if (xs[i + 1] - xs[i] < .02) continue; let a = ys[0], cur = null; const xm = (xs[i] + xs[i + 1]) / 2; for (let j = 0; j < ys.length - 1; j++) { if (ys[j + 1] - ys[j] < .01) continue; const ym = (ys[j] + ys[j + 1]) / 2; let q = m; for (const z of o.zone) if (xm > (z.s0 ?? -1) && xm < (z.s1 ?? 1e9) && ym > (z.y0 ?? -1e9) && ym < (z.y1 ?? 1e9)) { q = z.m; break; } if (q !== cur) { if (cur) put(xs[i], xs[i + 1], a, ys[j], cur); a = ys[j]; cur = q; } } if (cur) put(xs[i], xs[i + 1], a, ys.at(-1), cur); }
}
// 屋根の形に合わせて上端が変わる壁
function wallR(C, e, y0, R, m, zone) {
  const { G } = C; if (!G || e.L < .02) return; const T_ = [0, ...R.breaks(e).sort((a, b) => a - b), e.L]; let low = 1e9; const tp = T_.map((s) => { const c = clamp(s, .03, e.L - .03), p = at(e, c, -.02, 0); return R.y(p[0], p[2]) - .015; }); const seg = []; for (let i = 0; i < T_.length - 1; i++) { if (T_[i + 1] - T_[i] < .02) continue; const f = (s) => { const p = at(e, s, -.02, 0); return R.y(p[0], p[2]) - .015; }; const a = f(T_[i] + .012), b = f(T_[i + 1] - .012); seg.push([T_[i], T_[i + 1], a, b]); low = Math.min(low, a, b); }
  wall(C, e, y0, low, m, { zone }); let q = m; if (zone) for (const z of zone) if ((z.s0 ?? 0) <= .01 && (z.s1 ?? 1e9) >= e.L - .01 && (z.y1 ?? 1e9) > low) { q = z.m; break; } G.D = C.dirt; G.c3(q.c); G.mat(q.k, C.seed + (q.s || 0), 0, 0); const u = (e.i * 1.37) % 3, v = C.g;
  for (const [a, b, h0, h1] of seg) if (Math.max(h0, h1) > low + .01) { const A = at(e, a, 0, low), B = at(e, b, 0, low), c = at(e, b, 0, h1), d = at(e, a, 0, h0); if (h1 - low < .01) G.tri(A, B, d, [a + u, low - v, b + u, low - v, a + u, h0 - v]); else if (h0 - low < .01) G.tri(A, B, c, [a + u, low - v, b + u, low - v, b + u, h1 - v]); else G.quad(A, B, c, d, [a + u, low - v, b + u, low - v, b + u, h1 - v, a + u, h0 - v]); }
  return low;
}
export { EF, edges, at, sub, flip, side, alu, pl, win, acu, duct, pipe, lamp, balcony, Roof, pitched, flat, parapet, wall, wallR, pick, mul, mix, lum, cl, NEW, ACC, MID, LOW, SHO, PLA, WOD, APT, SHOP, FAC, SASH, WHITE, ALU, CONC, DARK, DOORC, ROOFC };
