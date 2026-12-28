// 浦和美園マップ（misono-map）で走らせる軽いモデルを書き出す:  node drive.mjs  → ../misono-map/data/camper.bin
// 外側・車内・ガラス・車輪・ハンドルに分け、見た目が変わらない範囲で面を減らす。車内の明るさは lm_day.webp を頂点に焼き込む（python3 と pillow が要る）
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier as S } from 'meshoptimizer';
import { execFileSync } from 'child_process';
import { writeFileSync } from 'fs';
const here = import.meta.dirname + '/', LM = 1024; await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, S.ready]); S.useExperimentalFeatures = true;
const lm = execFileSync('python3', ['-c', `import sys;from PIL import Image;sys.stdout.buffer.write(Image.open(sys.argv[1]).convert('RGB').resize((${LM},${LM}),Image.BOX).tobytes())`, here + 'assets/lm_day.webp'], { maxBuffer: 1e8 });
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }), doc = await io.read(here + 'assets/camper.glb');

const GLASS = { acryl: .3, glass: .2, glassf: .16, lens: .06, shade: .93 }, KIND = { lampwhite: 1, redlens: 2, led: 3 };   // 光り方: 1=前照灯 2=尾灯 3=室内灯
const mats = [], matId = new Map(), quads = {}, parts = {};                                  // parts[名前] = 頂点と面をためる
const part = (n) => parts[n] ||= { p: [], n: [], m: [], c: [], i: [], i2: [] };
const wheelAt = (c) => c.lo[0] > 2.32 && c.hi[0] < 2.98 && c.hi[1] < .64 && c.lo[2] > .6;   // 左後ろの1本だけ使う。残りは同じ形
const tri = (P, I, i) => { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, u = [0, 1, 2].map((k) => P[b + k] - P[a + k]), v = [0, 1, 2].map((k) => P[c + k] - P[a + k]); return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2; }, area = (P, I) => { let s = 0; for (let i = 0; i < I.length; i += 3) s += tri(P, I, i); return s; };
const anyWheel = (c) => [0, 2.65].some((x) => c.lo[0] > x - .33 && c.hi[0] < x + .33) && c.hi[1] < .64 && (c.lo[2] > .6 || c.hi[2] < -.6);
const SC = [.430, 1.115, -.385], steerAt = (c, m) => /^(dash|dashl|chrome)$/.test(m) && [0, 1, 2].every((k) => c.lo[k] > SC[k] - .205 && c.hi[k] < SC[k] + .205) && Math.abs((c.lo[2] + c.hi[2]) / 2 - SC[2]) < .15 && c.lo[0] > .3 && c.lo[1] > .95 && (c.hi[0] + c.hi[1] - c.lo[0] - c.lo[1] > .01) && !(m === 'dash' && c.lo[0] < .32 && c.hi[2] - c.lo[2] < .12);
for (const node of doc.getRoot().listNodes()) {
  const T = node.getTranslation(), K = node.getScale(), inside = /int/.test(node.getName());
  for (const pr of node.getMesh().listPrimitives()) {
    let name = pr.getMaterial().getName().replace(/\.\d+$/, ''); if (name === 'mesh' && !inside) name = 'shade'; const A = (s) => pr.getAttribute(s), N = A('POSITION').getCount(), P = new Float32Array(N * 3), Q = new Float32Array(N * 3), C = new Float32Array(N * 3), e = [];
    for (let i = 0; i < N; i++) {
      A('POSITION').getElement(i, e); for (let k = 0; k < 3; k++) P[i * 3 + k] = e[k] * K[k] + T[k]; A('NORMAL').getElement(i, e); const l = Math.hypot(e[0], e[1], e[2]) || 1; for (let k = 0; k < 3; k++) Q[i * 3 + k] = e[k] / l;
      if (!inside) { A('COLOR_0').getElement(i, e); C[i * 3] = C[i * 3 + 1] = C[i * 3 + 2] = e[0]; }
    }
    // 車内の明るさは、頂点を囲む面の少し内側で読んで平均する（絵の縁のにじみを拾わないため）
    if (inside) { const I = pr.getIndices().getArray(), W = new Float32Array(N), uv = [[], [], []]; for (let i = 0; i < I.length; i += 3) { for (const j of [0, 1, 2]) A('TEXCOORD_1').getElement(I[i + j], uv[j]); const ar = tri(P, I, i) + 1e-9; for (const j of [0, 1, 2]) { const q = I[i + j]; for (const f of [.5, .7, .85]) { const u = [0, 1].map((k) => uv[j][k] * f + (uv[(j + 1) % 3][k] + uv[(j + 2) % 3][k]) * (1 - f) / 2), o = (Math.min(LM - 1, u[1] * LM | 0) * LM + Math.min(LM - 1, u[0] * LM | 0)) * 3; W[q] += ar; for (let k = 0; k < 3; k++) C[q * 3 + k] += lm[o + k] / 255 * ar; } } } for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) C[i * 3 + k] /= W[i] || 1; }
    // 車内は、明るさの絵の継ぎ目で分かれた頂点を1つに戻す（明るさは平均）
    const weld = new Int32Array(N).map((_, i) => i); if (inside) { const g = new Map(); for (let i = 0; i < N; i++) { const k = [0, 1, 2].map((k) => Math.round(P[i * 3 + k] * 5000)).join(); if (!g.has(k)) g.set(k, []); let q = g.get(k).find((q) => Q[q[0] * 3] * Q[i * 3] + Q[q[0] * 3 + 1] * Q[i * 3 + 1] + Q[q[0] * 3 + 2] * Q[i * 3 + 2] > .8); if (!q) g.get(k).push(q = [i, 0, 0, 0, 0]); weld[i] = q[0]; q[1]++; for (let j = 0; j < 3; j++) q[2 + j] += C[i * 3 + j]; } for (const [i, n, ...c] of [...g.values()].flat()) for (let j = 0; j < 3; j++) C[i * 3 + j] = c[j] / n; }
    const ix = Uint32Array.from(pr.getIndices().getArray(), (i) => weld[i]);
    if (inside && /^(screen|gauge)$/.test(name)) { quads[name] = [...ix].map((i) => { A('TEXCOORD_0').getElement(i, e); return [...P.slice(i * 3, i * 3 + 3)].map((v) => +v.toFixed(4)).concat(+(e[0] * 32 - 16).toFixed(3), +(e[1] * 32 - 16).toFixed(3)); }); continue; }
    // つながった塊ごとに、どの部品か決める（inside+ は運転席まわり。近くで見るので細かく残す）
    const pos = new Map(), w = new Int32Array(N), f = new Int32Array(N); for (let i = 0; i < N; i++) { const k = [0, 1, 2].map((k) => Math.round(P[i * 3 + k] * 5000)).join(); if (!pos.has(k)) pos.set(k, i); w[i] = pos.get(k); f[i] = i; } const find = (i) => { while (f[i] !== i) i = f[i] = f[f[i]]; return i; };
    for (let i = 0; i < ix.length; i += 3) { const q = find(w[ix[i]]); for (const j of [1, 2]) f[find(w[ix[i + j]])] = q; } const box = new Map(); for (const i of ix) { const r = find(w[i]); let c = box.get(r); if (!c) box.set(r, c = { lo: [9, 9, 9], hi: [-9, -9, -9] }); for (let k = 0; k < 3; k++) { c.lo[k] = Math.min(c.lo[k], P[i * 3 + k]); c.hi[k] = Math.max(c.hi[k], P[i * 3 + k]); } }
    const to = new Map(); for (const [r, c] of box) to.set(r, name in GLASS ? 'glass' : inside ? (steerAt(c, name) ? 'steer' : c.hi[0] < 1.05 ? 'inside+' : 'inside') : anyWheel(c) ? (wheelAt(c) ? 'wheel' : null) : 'body');
    const m = pr.getMaterial(), key = name + inside; if (!matId.has(key)) { matId.set(key, mats.length); const cc = m.getExtension('KHR_materials_clearcoat'); mats.push({ n: name, c: m.getBaseColorFactor().slice(0, 3).map((v) => +v.toFixed(3)), r: +m.getRoughnessFactor().toFixed(2), m: +m.getMetallicFactor().toFixed(2), k: +(cc?.getClearcoatFactor() || 0).toFixed(2), e: KIND[name] || 0, ...(name in GLASS ? { a: GLASS[name] } : {}) }); }
    for (const key2 of new Set(to.values())) {
      if (!key2) continue; const t = key2.replace('+', ''), I = []; for (let i = 0; i < ix.length; i += 3) if (to.get(find(w[ix[i]])) === key2) I.push(ix[i], ix[i + 1], ix[i + 2]); if (!I.length) continue;
      const at = new Float32Array(N * 6); for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { at[i * 6 + k] = Q[i * 3 + k]; at[i * 6 + 3 + k] = C[i * 3 + k]; }
      // 面を減らす。許す誤差(m): 近景と遠景の2段
      const E = { body: [.0011, .014], glass: [.001, .012], inside: key2 === 'inside+' ? [.0013, .03] : [.0032, .03], wheel: [.0011, .010], steer: [.0012, .012] }[t], nw = key2 === 'inside+' ? .008 : t === 'inside' ? .012 : t === 'wheel' ? .005 : .009, red = (er, k) => S.simplifyWithAttributes(Uint32Array.from(I), P, 3, at, 6, [nw, nw, nw, .006, .006, .006].map((v) => v * k), null, 0, er, ['ErrorAbsolute', 'Prune', 'Permissive'])[0];
      const a = red(E[0], 1), b = red(E[1], .5), D = part(t), A0 = area(P, I), A1 = area(P, a); if (Math.abs(A1 / A0 - 1) > .08 && A0 > .02) console.log('  面積が変わった', t, name, A0.toFixed(3), '→', A1.toFixed(3), 'm2'); const used = new Map(), id = matId.get(key), v = (i) => { if (!used.has(i)) { used.set(i, D.m.length); for (let k = 0; k < 3; k++) { D.p.push(P[i * 3 + k]); D.n.push(Q[i * 3 + k]); D.c.push(C[i * 3 + k]); } D.m.push(id); } return used.get(i); }; for (const i of a) D.i.push(v(i)); for (const i of b) D.i2.push(v(i));
    }
  }
}
// 位置は16ビット、法線と色は8ビットにして、meshoptimizerで詰める
const bufs = [], head = { mats, quads, parts: {} }; let off = 0; const put = (b) => { bufs.push(b); const o = [off, b.length]; off += b.length; return o; };
for (const [n, D] of Object.entries(parts)) {
  const N = D.m.length, c = n === 'wheel' ? [2.65, .308, .7075] : n === 'steer' ? SC : [0, 0, 0]; for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) D.p[i * 3 + k] -= c[k];
  // 近景と遠景は別々に並べ替え（混ぜると面が入れ替わる）、頂点は使う順に並べる
  const ord = (a) => { const t = Uint32Array.from(a), [m] = MeshoptEncoder.reorderMesh(t, true, true), inv = []; m.forEach((o, i) => { inv[o] = i; }); return t.map((i) => inv[i]); }, map = new Uint32Array(N).fill(0xffffffff); let nv = 0; const use = (a) => a.map((i) => map[i] === 0xffffffff ? map[i] = nv++ : map[i]), I1 = use(ord(D.i)), I2 = use(ord(D.i2));
  const lo = [0, 1, 2].map((k) => D.p.reduce((s, v, i) => i % 3 === k ? Math.min(s, v) : s, 9)), hi = [0, 1, 2].map((k) => D.p.reduce((s, v, i) => i % 3 === k ? Math.max(s, v) : s, -9)), sc = Math.max(...hi.map((v, k) => v - lo[k])) / 65535;
  const pm = new Uint16Array(nv * 4), nc = new Int8Array(nv * 4), col = new Uint8Array(nv * 4); for (let i = 0; i < N; i++) { const o = map[i]; if (o === 0xffffffff) continue; for (let k = 0; k < 3; k++) { pm[o * 4 + k] = Math.round((D.p[i * 3 + k] - lo[k]) / sc); nc[o * 4 + k] = Math.round(D.n[i * 3 + k] * 127); col[o * 4 + k] = Math.round(D.c[i * 3 + k] * 255); } pm[o * 4 + 3] = D.m[i]; }
  const enc = (a, st) => put(MeshoptEncoder.encodeVertexBuffer(new Uint8Array(a.buffer), nv, st)), idx = (a) => [...put(MeshoptEncoder.encodeIndexBuffer(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), a.length, 4)), a.length];
  head.parts[n] = { nv, lo: lo.map((v) => +v.toFixed(5)), sc, at: c, p: enc(pm, 8), n: enc(nc, 4), c: enc(col, 4), i: [idx(I1), idx(I2)] }; console.log(n.padEnd(7), 'verts', nv, 'tris', D.i.length / 3, '/ far', D.i2.length / 3);
}
const h = Buffer.from(JSON.stringify(head)), pad = (4 - h.length % 4) % 4, H = Buffer.concat([h, Buffer.alloc(pad, 32)]), L = Buffer.alloc(4); L.writeUInt32LE(H.length); const out = Buffer.concat([L, H, ...bufs]); writeFileSync(here + '../misono-map/data/camper.bin', out); console.log('camper.bin', (out.length / 1024).toFixed(0) + 'KB', 'header', H.length);
