// 面を減らして3段階の細かさを作り、1つのファイルに圧縮する（build.py から呼ばれる）
import { readFileSync, writeFileSync } from 'fs';
import { gzipSync } from 'zlib';
import { MeshoptEncoder as E, MeshoptSimplifier as S } from '../../../alen-camper/node_modules/meshoptimizer/index.js';
await Promise.all([E.ready, S.ready]);
const [, , TMP, OUT] = process.argv, J = JSON.parse(readFileSync(TMP + '/head.json')), ST = 13, chunks = []; let off = 0; const put = (b) => { const o = [off, b.length]; chunks.push(Buffer.from(b)); off += b.length; while (off & 3) { chunks.push(Buffer.alloc(1)); off++; } return o; };
const load = (f) => { const v = readFileSync(`${TMP}/${f}.v`), i = readFileSync(`${TMP}/${f}.i`); return { v: new Float32Array(v.buffer.slice(v.byteOffset, v.byteOffset + v.length)), i: new Uint32Array(i.buffer.slice(i.byteOffset, i.byteOffset + i.length)) }; };
const merge = (L) => { let n = 0; const V = [], I = []; for (const m of L) { for (const x of m.i) I.push(x + n); V.push(m.v); n += m.v.length / ST; } const v = new Float32Array(n * ST); let o = 0; for (const a of V) { v.set(a, o); o += a.length; } return { v, i: new Uint32Array(I) }; };
const tidy = (m) => { const mp = new Map(), v = [], i = new Uint32Array(m.i.length); m.i.forEach((x, k) => { let y = mp.get(x); if (y === undefined) { y = mp.size; mp.set(x, y); for (let q = 0; q < ST; q++) v.push(m.v[x * ST + q]); } i[k] = y; }); return { v: new Float32Array(v), i }; };
// 位置・法線・絵の座標・陰りを見ながら面を減らす
function simp(m, tris, err, wn = .15, wu = 1.2) {
  if (m.i.length / 3 <= tris) return m; const n = m.v.length / ST, P = new Float32Array(n * 3), A = new Float32Array(n * 6); for (let k = 0; k < n; k++) { for (let q = 0; q < 3; q++) { P[k * 3 + q] = m.v[k * ST + q]; A[k * 6 + q] = m.v[k * ST + 3 + q]; } A[k * 6 + 3] = m.v[k * ST + 6] * J.tex[0] / 250; A[k * 6 + 4] = m.v[k * ST + 7] * J.tex[1] / 250; A[k * 6 + 5] = m.v[k * ST + 8]; }
  let [i, e] = S.simplifyWithAttributes(m.i, P, 3, A, 6, [wn, wn, wn, wu, wu, .15], null, tris * 3, err, ['ErrorAbsolute']); if (i.length > tris * 3 * 1.05 && err >= .05) i = S.simplifySloppy(m.i, P, 3, null, tris * 3, .2)[0]; return { ...tidy({ v: m.v, i }), e };
}
const bytes = (a) => new Uint8Array(a.buffer, a.byteOffset, a.byteLength), head = { v: 1, tex: J.tex, plate: J.plate, kinds: [] };
for (const K of J.kinds) {
  const p = Object.fromEntries(Object.keys(K.parts).map((k) => [k, load(`${K.name}_${k}`)])), n = (m) => m.i.length / 3, [B0, B1, B2] = K.budget, k = { ...K, lod: [] }; delete k.parts; delete k.budget;
  let e0 = .0015, b0; const t0 = Math.min(B0 - n(p.fine) - n(p.w0), 4600); do { b0 = simp(p.body, t0, e0); e0 *= 1.5; } while (n(b0) > t0 * 1.02 && e0 < .03); const b1 = simp(p.body, B1 - n(p.mid) - n(p.w1), .05, .1, .7), b2 = simp(p.bfar, B2 - n(p.w2) - (p.far ? n(p.far) : 0), .5, .04, .25);
  for (const L of [[b0, p.fine, p.w0], [b1, p.mid, p.w1], p.far ? [b2, p.far, p.w2] : [b2, p.w2]]) {
    const m = merge(L), N = m.v.length / ST, q = new Int16Array(N * 4), c = new Int8Array(N * 4), u = new Uint16Array(N * 2), piv = [];
    for (let a = 0; a < N; a++) { const o = a * ST, V = m.v; for (let k = 0; k < 3; k++) { q[a * 4 + k] = Math.round(V[o + k] * 4000); c[a * 4 + k] = Math.round(V[o + 3 + k] * 127); } q[a * 4 + 3] = Math.round(Math.min(1, Math.max(0, V[o + 8])) * 255) | V[o + 9] << 8; u[a * 2] = Math.round(V[o + 6] * 65535); u[a * 2 + 1] = Math.round(V[o + 7] * 65535); let w = 0; if (V[o + 11] > 0) { const s = [V[o + 10], V[o + 11], V[o + 12]].map((x) => Math.round(x * 1000) / 1000).join(); w = piv.indexOf(s) + 1 || piv.push(s); } c[a * 4 + 3] = w; }
    const [rm, uq] = E.reorderMesh(m.i, true, true), S2 = (src, st) => { const s = bytes(src), t = new Uint8Array(uq * st); for (let a = 0; a < N; a++) if (rm[a] !== 0xffffffff) t.set(s.subarray(a * st, a * st + st), rm[a] * st); return t; };
    k.lod.push({ n: uq, t: m.i.length / 3, p: put(E.encodeVertexBuffer(S2(q, 8), uq, 8)), c: put(E.encodeVertexBuffer(S2(c, 4), uq, 4)), u: put(E.encodeVertexBuffer(S2(u, 4), uq, 4)), i: put(E.encodeIndexBuffer(bytes(m.i), m.i.length, 4)), w: piv.map((s) => s.split(',').map(Number)) });
  }
  head.kinds.push(k); console.log(K.name.padEnd(8), 'tris', k.lod.map((l) => l.t).join(' / '), 'verts', k.lod.map((l) => l.n).join(' / '), 'err', [b0, b1, b2].map((b) => (b.e || 0).toFixed(4)).join(' '));
}
// 面の向きの絵（1/4の細かさ, 12ビット）: 左と上から予測した差だけを、上位と下位に分けて gzip
{ const [w, h] = J.normal, b = readFileSync(TMP + '/normal.bin'), s = new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), n = w * h, d = new Uint8Array(n * 6); for (let k = 0; k < 3; k++) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const g = (a, c) => a < 0 || c < 0 ? 0 : s[(c * w + a) * 3 + k], v = g(x, y) - (y ? x ? g(x - 1, y) + g(x, y - 1) - g(x - 1, y - 1) : g(x, y - 1) : g(x - 1, y)), z = (v << 1) ^ (v >> 31), o = k * n * 2 + y * w + x; d[o] = z & 255; d[o + n] = z >> 8; } head.normal = [w, h, ...put(gzipSync(d, { level: 9 }))]; console.log('面の向き', (head.normal[3] / 1024).toFixed(0) + 'KB'); }
const H = Buffer.from(JSON.stringify(head) + ' '.repeat((4 - Buffer.byteLength(JSON.stringify(head)) % 4) % 4)), l = Buffer.alloc(4); l.writeUInt32LE(H.length); const o = Buffer.concat([l, H, ...chunks]); writeFileSync(OUT + '/autos.bin', o); console.log('autos.bin', (o.length / 1024).toFixed(0) + 'KB');
