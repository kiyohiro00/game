// stage/folk.json, folk.raw → data/folk.bin。近景・中景・遠景に面を減らして詰める:  node pack.mjs 作業場所 出力先.bin
// meshoptimizer は alen-camper に入れてあるもの（そこで bun install）を使う
import { MeshoptEncoder as E, MeshoptSimplifier as S } from '../../../alen-camper/node_modules/meshoptimizer/index.js';
import { readFileSync, writeFileSync } from 'fs';
const [, , W, OUT] = process.argv; await Promise.all([E.ready, S.ready]); S.useExperimentalFeatures = true;
const H = JSON.parse(readFileSync(W + '/stage/folk.json')), raw = readFileSync(W + '/stage/folk.raw'), A = (o, T) => { const b = raw.buffer.slice(raw.byteOffset + o[0], raw.byteOffset + o[0] + o[1]); return new T(b); };
const NEAR = 5800, MID = 1190, FAR = 190, bufs = []; let off = 0; const put = (b) => { bufs.push(b); const o = [off, b.length]; off += b.length; return o; };
const enc = (a, st) => put(E.encodeVertexBuffer(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), a.byteLength / st, st)), idx = (a) => [...put(E.encodeIndexBuffer(new Uint8Array(Uint32Array.from(a).buffer), a.length, 4)), a.length];
// 中景の目：片目を板1枚にして、まぶたの少し前に置く（目玉の丸みから、位置→絵の座標の対応を最小二乗で求める）
const eyes = (o, n) => {
  const add = {}, T = []; for (const k in o) add[k] = [];
  for (const side of [-1, 1]) {
    let E = []; for (let i = 0; i < n; i++) if (o.M[i * 4 + 3] === 12 && Math.sign(o.P[i * 3 + 2]) === side) E.push(i); const xm = Math.max(...E.map((i) => o.P[i * 3])); E = E.filter((i) => o.P[i * 3] > xm - .006);
    const m = (f) => E.reduce((s, i) => s + f(i), 0) / E.length, y = (i) => o.P[i * 3 + 1], z = (i) => o.P[i * 3 + 2], my = m(y), mz = m(z), yy = m((i) => (y(i) - my) ** 2), zz = m((i) => (z(i) - mz) ** 2), yz = m((i) => (y(i) - my) * (z(i) - mz)), D = yy * zz - yz * yz;
    const fit = [0, 1].map((c) => { const u = (i) => o.UV[i * 2 + c], mu = m(u), uy = m((i) => (u(i) - mu) * (y(i) - my)), uz = m((i) => (u(i) - mu) * (z(i) - mz)); return [mu, (uy * zz - uz * yz) / D, (uz * yy - uy * yz) / D]; }), b = n + T.length / 6 * 4;
    for (const [dy, dz] of [[-.0045, -.0095], [-.0045, .0095], [.0045, .0095], [.0045, -.0095]]) { for (const k of ['C', 'M', 'WI', 'WW']) { const w = o[k].length / n; for (let c = 0; c < w; c++) add[k].push(o[k][E[0] * w + c]); } add.P.push(xm + .002 - Math.max(0, dz * side) * .35, my + dy, mz + dz); add.N.push(.98, .15, 0); add.UV.push(...fit.map((f) => f[0] + f[1] * dy + f[2] * dz)); }
    T.push(b, b + 2, b + 1, b, b + 3, b + 2);
  }
  for (const k in o) { const t = new o[k].constructor(o[k].length + add[k].length); t.set(o[k]); t.set(add[k], o[k].length); o[k] = t; } return Uint32Array.from(T); };
const out = { par: H.par, v: [] };
for (const v of H.v) {
  const src = { P: A(v.P, Float32Array), N: A(v.N, Float32Array), UV: A(v.U, Float32Array), C: A(v.C, Float32Array), M: A(v.M, Uint8Array), WI: A(v.WI, Uint8Array), WW: A(v.WW, Float32Array) }, eyeT = eyes(src, v.nv);
  const n = v.nv + 8, { P, N, UV, C, M, WI, WW } = src, T = A(v.T, Uint32Array), k = v.h / 1.7;
  // 部位ごとに減らし方を変える（顔と手は残す）。属性: 法線・絵の座標
  const at = new Float32Array(n * 5); for (let i = 0; i < n; i++) { at.set(N.subarray(i * 3, i * 3 + 3), i * 5); at[i * 5 + 3] = UV[i * 2] * 4; at[i * 5 + 4] = UV[i * 2 + 1] * 4; }
  const cat = (L) => { const o = new Uint32Array(L.reduce((s, a) => s + a.length, 0)); let i = 0; for (const a of L) { o.set(a, i); i += a.length; } return o; };
  const grp = (f) => { const o = []; for (let i = 0; i < T.length; i += 3) if (f(T[i])) o.push(T[i], T[i + 1], T[i + 2]); return Uint32Array.from(o); };
  const red = (I, want, w, uvw, fl = ['Permissive', 'Prune']) => I.length <= want * 3 ? I : S.simplifyWithAttributes(I, P, 3, at, 5, [w, w, w, uvw, uvw], null, Math.round(want) * 3, .2, fl)[0];
  const y0 = (i) => P[i * 3 + 1], isHair = (i) => M[i * 4 + 1] === 1, isAcc = (i) => M[i * 4 + 2] > 0 && M[i * 4 + 2] < 8, isEye = (i) => M[i * 4 + 3] === 12, isLid = (i) => M[i * 4 + 3] === 53, isHead = (i) => M[i * 4] === 2 && !isHair(i) && !isAcc(i), handY = (i) => WI[i * 3] === 9 || WI[i * 3] === 13;
  const G = { hair: grp((i) => isHair(i) && !isAcc(i)), acc: grp(isAcc), head: grp(isHead), hand: grp((i) => !isHead(i) && !isHair(i) && !isAcc(i) && handY(i)), rest: grp((i) => !isHead(i) && !isHair(i) && !isAcc(i) && !handY(i)) };
  const accs = [...new Set(Array.from({ length: n }, (_, i) => M[i * 4 + 2]))].filter((x) => x > 0 && x < 8), ga = (a) => grp((i) => M[i * 4 + 2] === a), red2 = (q, w) => cat(accs.filter((a) => q[a]).map((a) => red(ga(a), q[a], w, .05)));
  const sz = Object.fromEntries(Object.entries(G).map(([a, b]) => [a, b.length / 3])), fixed = sz.hair + sz.acc;
  const share = (tot, r) => { const s = r.head + r.hand + r.rest; return { head: tot * r.head / s, hand: tot * r.hand / s, rest: tot * r.rest / s }; };
  const NA = red2({ 1: 330, 2: 240, 3: 190, 4: 250, 5: 230, 6: 170, 7: 216 }, .004), MA = red2({ 1: 80, 2: 54, 3: 40, 4: 64, 5: 56, 7: 34 }, .02);
  const q = share(NEAR - Math.min(sz.hair, 900) - NA.length / 3, { head: 2.1, hand: .75, rest: 2.6 });
  const near = [red(G.hair, 900, .004, .05, ['LockBorder']), NA, red(G.head, q.head, .012, .1, ['Prune']), red(G.hand, q.hand, .008, .02), red(G.rest, q.rest, .01, .06)];
  const face = grp((i) => isHead(i) && !isEye(i) && !isLid(i));
  const r = share(MID - 94 - MA.length / 3, { head: 1.55, hand: .35, rest: 3 });
  const mid = [red(G.hair, 90, .004, .02, ['Prune']), MA, eyeT, red(face, r.head, .012, .1), red(G.hand, r.hand, .008, .02), red(G.rest, r.rest, .01, .06)];
  // 遠景：絵を使わず、頂点の色で塗る。位置だけでつなぎ直してから減らす
  const key = new Map(), wd = new Uint32Array(n); for (let i = 0; i < n; i++) { const s = Math.round(P[i * 3] * 2e3) + ',' + Math.round(P[i * 3 + 1] * 2e3) + ',' + Math.round(P[i * 3 + 2] * 2e3) + ',' + (M[i * 4 + 2]); if (!key.has(s)) key.set(s, i); wd[i] = key.get(s); }
  const ca = new Float32Array(n * 5); for (let i = 0; i < n; i++) { for (let c = 0; c < 4; c++) ca[i * 5 + c] = C[i * 4 + c]; ca[i * 5 + 4] = M[i * 4] / 3; }
  const fr = (I, want, fw) => { let J = I.map((i) => wd[i]), o = []; for (let i = 0; i < J.length; i += 3) if (J[i] !== J[i + 1] && J[i + 1] !== J[i + 2] && J[i] !== J[i + 2]) o.push(J[i], J[i + 1], J[i + 2]); J = Uint32Array.from(o); let a = S.simplifyWithAttributes(J, P, 3, ca, 5, [fw, fw, fw, fw, fw], null, want * 3, .5, ['Permissive', 'Prune'])[0]; if (a.length > want * 3 * 1.3) a = S.simplifySloppy(J, P, 3, null, want * 3, .5)[0]; return a; };
  const far = cat([fr(cat([G.rest, G.hand]), 118, .02), fr(face, 48, .02), ...accs.filter((a) => a < 6).map((a) => fr(ga(a), 11, .02))]);
  // 頂点を使う順に並べる（近景と中景は同じ頂点を使う）
  const ord = (a) => { const t = Uint32Array.from(a), u = [...new Set(t)], m0 = new Map(u.map((x, i) => [x, i])), l = t.map((x) => m0.get(x)), [mp] = E.reorderMesh(l, true, true); return [l, (() => { const o = []; mp.forEach((d, s) => { if (d !== 0xffffffff) o[d] = u[s]; }); return o; })()]; };
  const [I1, V1] = ord(cat(near)), pos = new Map(V1.map((x, i) => [x, i])), I2 = cat(mid).map((x) => { if (!pos.has(x)) { pos.set(x, V1.length); V1.push(x); } return pos.get(x); }), [, ] = [0]; const t2 = Uint32Array.from(I2), [I3, V3] = ord(far);
  const lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < n * 3; i++) { lo[i % 3] = Math.min(lo[i % 3], P[i]); hi[i % 3] = Math.max(hi[i % 3], P[i]); } const sc = Math.max(...hi.map((x, i) => x - lo[i])) / 16383;
  const wq = (i) => { const w = [0, 1, 2].map((j) => Math.round(WW[i * 3 + j] * 255)); w[0] += 255 - w[0] - w[1] - w[2]; const b = [0, 1, 2].map((j) => w[j] ? WI[i * 3 + j] : 0); return [...b, w[1], w[2]]; };
  const vtx = (V, flat) => { const m = V.length, p = new Uint16Array(m * 4), nn = new Int8Array(m * 4), u = flat ? new Uint8Array(m * 4) : new Uint16Array(m * 2), w = new Uint8Array(m * 8); V.forEach((i, o) => { for (let c = 0; c < 3; c++) { p[o * 4 + c] = Math.round((P[i * 3 + c] - lo[c]) / sc); nn[o * 4 + c] = Math.round(N[i * 3 + c] * 127); } const [s, kd, ac, rg] = M.subarray(i * 4, i * 4 + 4); p[o * 4 + 3] = s | kd << 2 | ac << 3; nn[o * 4 + 3] = rg; if (flat) for (let c = 0; c < 4; c++) u[o * 4 + c] = Math.round(Math.min(1, c < 3 ? Math.sqrt(C[i * 4 + c]) : C[i * 4 + c]) * 255); else for (let c = 0; c < 2; c++) u[o * 2 + c] = Math.round(UV[i * 2 + c] * 65535); const g = wq(i); w.set([g[0], g[1], g[2], 0, g[3], g[4], 0, 0], o * 8); }); return [m, enc(p, 8), enc(nn, 4), enc(u, 4), enc(w, 8)]; };
  const Q = A(v.Q, Float32Array), X = A(v.X, Float32Array), NB = v.J.length, F = v.nw * v.stride.length + v.ni, q16 = new Int16Array(F * NB * 4), x16 = new Int16Array(F * 4); for (let f = 0; f < F; f++) { for (let b = 0; b < NB; b++) for (let c = 0; c < 4; c++) q16[(b * F + f) * 4 + c] = Math.round(Q[(f * NB + b) * 4 + c] * 32767); for (let c = 0; c < 3; c++) x16[f * 4 + c] = Math.round(X[f * 3 + c] * 16384); }
  out.v.push({ n: v.n, sex: v.sex, h: v.h, lo: lo.map((x) => +x.toFixed(5)), sc, a: vtx(V1, 0), i: [idx(I1), idx(t2)], f: vtx(V3, 1), fi: idx(I3), J: v.J.flat().map((x) => Math.round(x * 1e4)), st: v.stride, sec: v.sec, isec: v.isec, nw: v.nw, ni: v.ni, q: enc(q16, 8), x: enc(x16, 8) });
  console.log(v.n.padEnd(10), '髪', sz.hair, '元', T.length / 3, '近', I1.length / 3, '中', t2.length / 3, '遠', I3.length / 3, '頂点', V1.length, '/', V3.length, near.map((a) => a.length / 3).join(','), '|', mid.map((a) => a.length / 3).join(','));
}
const h = Buffer.from(JSON.stringify(out)), pad = (4 - h.length % 4) % 4, hh = Buffer.concat([h, Buffer.alloc(pad, 32)]), L = Buffer.alloc(4); L.writeUInt32LE(hh.length); const o = Buffer.concat([L, hh, ...bufs]); writeFileSync(OUT, o); console.log(OUT, (o.length / 1024).toFixed(0) + 'KB', 'header', hh.length);
